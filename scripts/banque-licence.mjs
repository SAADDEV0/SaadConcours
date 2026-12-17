// Banque de questions de l'examen blanc Licence (/cours/examen-blanc).
//
// Reprend, chapitre par chapitre, ce que les cours FSJES publient déjà
// gratuitement (lib/fsjesChapitres.js) :
//   - qcm      : les QCM du chapitre (lib/fsjesContenu, { q, choix, bonne, explication }) ;
//   - exercice : chaque « ### Exercice N » du chapitre avec son corrigé
//                (<details>…</details>). Un exercice sans corrigé est écarté.
// Jamais d'exercice des cahiers : ils restent exclusifs à la boutique.
//
// Sorties :
//   public/data/banque-licence/index.json       modules, chapitres, comptes
//   public/data/banque-licence/<module>.json    questions d'un module
// Usage : node scripts/banque-licence.mjs
import fs from "node:fs";
import { fsjesModule } from "../lib/fsjesChapitres.js";
import { cahierDuCours } from "../lib/boutique.js";

const ROOT = new URL("..", import.meta.url);
const read = (p) => JSON.parse(fs.readFileSync(new URL(p, ROOT), "utf8"));
const cours = read("public/data/cours.json");
const boutique = (() => {
  try {
    const b = read("public/data/boutique.json");
    return Array.isArray(b) ? b : b.produits || [];
  } catch {
    return [];
  }
})();

// Tous les modules publiés de cours.json (2026-12-17, après le test sur
// Compta générale 1 et Microéconomie 1). Un module sans QCM ni exercice corrigé
// n'entre pas dans la banque.
const MODULES = cours.filter((c) => c.available !== false).map((c) => c.id);

// Matières de calcul : l'examen type y met surtout des exercices ; les autres,
// surtout des QCM. Par catégorie, plus les modules d'économie et de fiscalité
// dont l'examen est fait de calculs ; l'audit, classé en compta, est un module de cours.
const CALCUL_CATEGORIES = new Set(["compta", "finance", "quant"]);
const CALCUL_PLUS = new Set([
  "micro_cours", "micro2_cours", "microapprof_cours", "macro1_cours", "macro_cours", "macroapprof_cours",
  "comptanat_cours", "fiscalite_cours", "fiscalite2_cours",
]);
const CALCUL_MOINS = new Set(["audit_cours"]);
const estCalcul = (c) => !CALCUL_MOINS.has(c.id) && (CALCUL_CATEGORIES.has(c.category) || CALCUL_PLUS.has(c.id));

const OUT = new URL("public/data/banque-licence/", ROOT);

function slugModule(id) {
  return id.replace(/_cours$/, "");
}

// « ### Exercice 3 — Titre\n\nénoncé\n\n<details><summary>…</summary>\n\ncorrigé\n\n</details> »
function exercices(md) {
  const out = [];
  for (const bloc of String(md || "").split(/^(?=### Exercice\b)/m)) {
    const m = bloc.match(/^### Exercice\s*(\d*)\s*(?:[—–-]\s*(.*))?\n([\s\S]*)$/);
    if (!m) continue;
    const corps = m[3];
    const d = corps.match(/<details>\s*<summary>[\s\S]*?<\/summary>([\s\S]*?)<\/details>/);
    if (!d) continue;
    const enonce = corps.slice(0, d.index).trim();
    const corrige = d[1].trim();
    if (!enonce || !corrige) continue;
    out.push({ titre: (m[2] || "").trim(), enonce, corrige });
  }
  return out;
}

// Une proposition qui renvoie aux autres (« Toutes les réponses », « a et b »)
// interdit de mélanger les propositions de la question.
const RENVOI = /^(toutes les (réponses|propositions)|aucune (des|de ces) (réponses|propositions)|les (deux|trois) (réponses|premières)|(les )?réponses? [a-d]\)? et [a-d]\b|[a-d]\)? et [a-d]\)?$|ni [a-d]\)? ni)/i;

fs.mkdirSync(OUT, { recursive: true });
const index = { modules: [], questions: 0 };

for (const id of MODULES) {
  const c = cours.find((x) => x.id === id);
  if (!c) {
    console.warn(`banque-licence : cours introuvable ${id}`);
    continue;
  }
  const mod = fsjesModule(c);
  const slug = slugModule(id);
  const questions = [];
  const chapitres = [];
  for (const ch of mod.chapitres) {
    let nq = 0;
    let ne = 0;
    ch.qcm.forEach((q, i) => {
      if (!q?.q || !Array.isArray(q.choix) || q.choix.length < 2) return;
      if (!(q.bonne >= 0 && q.bonne < q.choix.length)) return;
      // Propositions mélangées au tirage (la bonne réponse des cours est souvent la b).
      questions.push({
        id: `${slug}-c${ch.numero}-q${i + 1}`,
        type: "qcm",
        chap: ch.numero,
        q: q.q.trim(),
        choix: q.choix.map((x) => String(x).replace(/\n+/g, " ").trim()),
        bonne: q.bonne,
        explication: q.explication || "",
        fixe: q.choix.some((x) => RENVOI.test(String(x))) || undefined,
      });
      nq++;
    });
    exercices(ch.exercices).forEach((e, i) => {
      questions.push({ id: `${slug}-c${ch.numero}-e${i + 1}`, type: "exercice", chap: ch.numero, ...e });
      ne++;
    });
    // Lien du chapitre : href du module + « / » + slug (lib/fsjesChapitres.js, fsjesChapitreHref).
    if (nq || ne) chapitres.push({ n: ch.numero, titre: ch.titre, slug: ch.slug, qcm: nq, ex: ne });
  }
  if (!questions.length) {
    console.warn(`banque-licence : ${id} sans QCM ni exercice corrigé, écarté`);
    continue;
  }
  const cahier = cahierDuCours(boutique, id);
  fs.writeFileSync(new URL(`${slug}.json`, OUT), JSON.stringify(questions));
  index.modules.push({
    slug,
    cours: id,
    label: c.module,
    semestre: c.semestre || "",
    // "" : tronc commun (le module sert aux deux parcours).
    parcours: c.parcours || "",
    categorie: c.category || "",
    href: `/cours/${encodeURIComponent(id)}`,
    calcul: estCalcul(c),
    qcm: questions.filter((q) => q.type === "qcm").length,
    ex: questions.filter((q) => q.type === "exercice").length,
    chapitres,
    cahier: cahier ? { titre: cahier.titre, href: `/boutique/${cahier.id}`, prix: Number(cahier.prix) || 0 } : null,
  });
  index.questions += questions.length;
}

index.modules.sort((a, b) => a.semestre.localeCompare(b.semestre) || a.label.localeCompare(b.label, "fr"));
fs.writeFileSync(new URL("index.json", OUT), JSON.stringify(index));
const somme = (k) => index.modules.reduce((n, m) => n + m[k], 0);
console.log(`banque-licence : ${index.modules.length} modules, ${somme("qcm")} QCM et ${somme("ex")} exercices corrigés`);
