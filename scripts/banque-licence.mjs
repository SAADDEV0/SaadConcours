// Banques de questions des examens blancs, une par espace de cours :
//   - Licence FSJES   /cours/examen-blanc        public/data/banque-licence/
//   - Droit (fr + ar) /droit/examen-blanc        public/data/banque-droit/
//   - Prépa ECT / ECS /prepa/<option>/examen-blanc  public/data/banque-prepa-<option>/
// (2026-12-17 : Droit et Prépa ajoutés, « pour chaque module le générateur »).
// Les espaces restent séparés : une banque par espace, et par option pour la
// prépa (les cours ECT et ECS ne se mélangent pas).
//
// Reprend, chapitre par chapitre, ce que les cours publient déjà
// gratuitement (lib/fsjesChapitres.js, même découpage pour les trois espaces) :
//   - qcm      : les QCM du chapitre (lib/fsjesContenu, { q, choix, bonne, explication }) ;
//   - exercice : chaque « ### Exercice N » du chapitre avec son corrigé
//                (<details>…</details>). Un exercice sans corrigé est écarté ;
//   - exercice : les séries d'exercices de /evaluation (quiz.json, type "exercices",
//                recette E3), rangées sous le chapitre de leur lien « À revoir ».
// Jamais d'exercice des cahiers : ils restent exclusifs à la boutique.
//
// Sorties, dans chaque dossier :
//   index.json       modules, chapitres, comptes
//   <module>.json    questions d'un module
// Usage : node scripts/banque-licence.mjs
import fs from "node:fs";
import { fsjesModule, examenSlug } from "../lib/fsjesChapitres.js";
import { droitModule, droitModuleHref, droitRenvois, isDroitPublie } from "../lib/droit.js";
import { PREPA_OPTIONS, prepaModule, prepaModuleHref, prepaSlug, isPrepaPublie } from "../lib/prepa.js";
import { cahierDuCours } from "../lib/boutique.js";

const ROOT = new URL("..", import.meta.url);
const read = (p) => JSON.parse(fs.readFileSync(new URL(p, ROOT), "utf8"));
const lireListe = (p) => {
  try {
    return read(p);
  } catch {
    return [];
  }
};
const cours = read("public/data/cours.json");
// Séries d'exercices corrigés par module : `cours` = id du module, et le lien
// `revoir` de chaque exercice donne son chapitre (le dernier nécessaire).
const series = read("public/data/quiz.json").filter((q) => q.type === "exercices" && q.available !== false && q.cours);
const boutique = (() => {
  try {
    const b = read("public/data/boutique.json");
    return Array.isArray(b) ? b : b.produits || [];
  } catch {
    return [];
  }
})();

// Licence : tous les modules publiés de cours.json (2026-12-17, après le test
// sur Compta générale 1 et Microéconomie 1). Un module sans QCM ni exercice
// corrigé n'entre pas dans la banque.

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
// Prépa : les cours de mathématiques et de gestion chiffrée (adresse du cours, sans l'option).
const PREPA_CALCUL = /^(analyse|algebre|probabilites|mathematiques|statistiques|comptabilite|finance)/;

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

// Une banque : `fiches` = [{ cours, slug, mod (découpé), extra }] ; `extra`
// complète l'entrée du module dans index.json (semestre, href, calcul…).
function construire(dossier, fiches) {
  const OUT = new URL(`public/data/${dossier}/`, ROOT);
  // Espace sans cours publié (option ECS…) : pas de banque.
  if (!fiches.length) return fs.rmSync(OUT, { recursive: true, force: true });
  fs.mkdirSync(OUT, { recursive: true });
  const index = { modules: [], questions: 0 };
  // Un module retiré ne laisse pas son ancien fichier de questions.
  for (const f of fs.readdirSync(OUT)) if (f.endsWith(".json")) fs.rmSync(new URL(f, OUT));

  for (const { cours: c, slug, mod, extra } of fiches) {
    const questions = [];
    const chapitres = [];
    const serie = series.filter((s) => s.cours === c.id).flatMap((s) => s.exercices);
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
      serie.forEach((e, i) => {
        if (e.revoir?.href !== `${extra.href}/${ch.slug}`) return;
        questions.push({ id: `${slug}-c${ch.numero}-s${i + 1}`, type: "exercice", chap: ch.numero, titre: e.titre, enonce: e.enonce, corrige: e.corrige });
        ne++;
      });
      // Lien du chapitre : href du module + « / » + slug (fsjesChapitreHref et ses pareils).
      if (nq || ne) chapitres.push({ n: ch.numero, titre: ch.titre, slug: ch.slug, qcm: nq, ex: ne });
    }
    if (!questions.length) {
      console.warn(`${dossier} : ${c.id} sans QCM ni exercice corrigé, écarté`);
      continue;
    }
    const cahier = cahierDuCours(boutique, c.id);
    fs.writeFileSync(new URL(`${slug}.json`, OUT), JSON.stringify(questions));
    index.modules.push({
      slug,
      cours: c.id,
      label: c.module,
      semestre: "",
      parcours: "",
      categorie: "",
      calcul: false,
      ...extra,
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
  console.log(`${dossier} : ${index.modules.length} modules, ${somme("qcm")} QCM et ${somme("ex")} exercices corrigés`);
}

// Licence FSJES.
construire(
  "banque-licence",
  cours
    .filter((c) => c.available !== false)
    .map((c) => ({
      cours: c,
      slug: examenSlug(c.id),
      mod: fsjesModule(c),
      extra: {
        semestre: c.semestre || "",
        // "" : tronc commun (le module sert aux deux parcours).
        parcours: c.parcours || "",
        categorie: c.category || "",
        href: `/cours/${encodeURIComponent(c.id)}`,
        calcul: estCalcul(c),
      },
    }))
);

// Droit : modules publiés, français et arabe dans la même banque, plus les fiches
// en renvoi (2026-12-28, « ajoute tous les modules ») : un étudiant en Droit y
// cherche aussi son Droit commercial. Leurs questions et leurs liens « à revoir »
// viennent du cours FSJES visé (une entrée par cours si la fiche en vise plusieurs).
const droit = lireListe("public/data/droit.json");
const droitExtra = (c, href) => ({ semestre: c.semestre || "", langue: c.langue === "ar" ? "ar" : "fr", href });
construire("banque-droit", [
  ...droit.filter(isDroitPublie).map((c) => ({ cours: c, slug: c.id, mod: droitModule(c), extra: droitExtra(c, droitModuleHref(c)) })),
  ...droitRenvois(droit, cours).flatMap((c) =>
    c.cibles.map((cible, i) => ({
      cours: { id: cible.id, module: c.cibles.length > 1 ? cible.module : c.module },
      slug: c.cibles.length > 1 ? `${c.id}-${i + 1}` : c.id,
      mod: fsjesModule(cible),
      extra: droitExtra(c, `/cours/${encodeURIComponent(cible.id)}`),
    }))
  ),
]);

// Prépa : une banque par option.
const prepa = lireListe("public/data/prepa.json").filter(isPrepaPublie);
for (const o of PREPA_OPTIONS) {
  construire(
    `banque-prepa-${o.code}`,
    prepa
      .filter((c) => c.option === o.code)
      .map((c) => ({
        cours: c,
        slug: prepaSlug(c),
        mod: prepaModule(c),
        extra: { href: prepaModuleHref(c), calcul: PREPA_CALCUL.test(prepaSlug(c)) },
      }))
  );
}
