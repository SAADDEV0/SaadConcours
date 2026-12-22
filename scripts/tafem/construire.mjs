// Fabrique public/data/tafem/*.json à partir des fichiers texte de ce dossier.
//   node scripts/tafem/construire.mjs
//
// Format d'une question :
//   @<n> <type> <lettre>[!]     « ! » : l'explication signale une réserve sur l'énoncé
//   @<n> <type> ?               aucune réponse, ou plusieurs : l'explication dit pourquoi
//   <énoncé>                    « // » = retour à la ligne
//   <A> | <B> | <C> | <D>
//   <explication>
// « %manquantes 31 32 » en tête d'un sujet : questions absentes de toutes les copies
// connues du livret. Jamais inventées, la page du sujet le dit.
// Sections « =memorisation », « =problemes », « =culture », « =francais ».
// Inédites (inedites.txt, textes.txt) : la bonne réponse est écrite en premier,
// les propositions sont mélangées ici, toujours de la même façon pour un même id.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { TYPES, EPREUVES } from "../../lib/tafem.js";

const ICI = path.dirname(fileURLToPath(import.meta.url));
const SORTIE = path.join(ICI, "../../public/data/tafem");
const TYPE = Object.fromEntries(TYPES.map((t) => [t.key, t]));
const PREFIXE = { memorisation: "m", problemes: "p", culture: "c", francais: "f" };
const erreurs = [];

function hash(s) {
  let h = 2166136261;
  for (const c of s) h = Math.imul(h ^ c.codePointAt(0), 16777619);
  return h >>> 0;
}
function melangerFixe(liste, cle) {
  const a = [...liste];
  let h = hash(cle);
  for (let i = a.length - 1; i > 0; i--) {
    h = (Math.imul(h ^ (h >>> 15), 2246822519) + i) >>> 0;
    const j = h % (i + 1);
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function lireQuestions(lignes, { epreuve, id, inedit, ou }) {
  const out = [];
  let ep = epreuve;
  for (let i = 0; i < lignes.length; i++) {
    const l = lignes[i].trim();
    if (!l) continue;
    if (l.startsWith("=")) { ep = l.slice(1); continue; }
    const m = l.match(/^@(\d+) ([a-z]+) ([ABCD?])(!?)$/);
    if (!m) { erreurs.push(`${ou}: ligne inattendue « ${l.slice(0, 60)} »`); continue; }
    const [, n, type, lettre, reserve] = m;
    const enonce = lignes[++i].trim().replace(/\s*\/\/\s*/g, "\n");
    const options = lignes[++i].split("|").map((s) => s.trim());
    const explication = lignes[++i].trim();
    const nom = `${ou} @${n}`;
    if (!TYPE[type]) erreurs.push(`${nom}: type inconnu ${type}`);
    else if (TYPE[type].epreuve !== ep) erreurs.push(`${nom}: ${type} n'est pas un type de ${ep}`);
    if (options.length !== 4 || options.some((o) => !o)) erreurs.push(`${nom}: ${options.length} propositions`);
    if (explication.length < 25) erreurs.push(`${nom}: explication trop courte`);
    const q = { id: id(ep, n), n: Number(n), epreuve: ep, type, enonce, options, bonne: lettre === "?" ? null : "ABCD".indexOf(lettre), explication };
    if (reserve || lettre === "?") q.reserve = true;
    if (inedit) {
      if (lettre !== "A") erreurs.push(`${nom}: la bonne réponse doit être en premier`);
      if (new Set(options).size !== 4) erreurs.push(`${nom}: propositions identiques`);
      const bonne = options[0];
      q.options = melangerFixe(options, q.id);
      q.bonne = q.options.indexOf(bonne);
    }
    out.push(q);
  }
  return out;
}

const lire = (f) => fs.readFileSync(path.join(ICI, f), "utf8").replace(/\r/g, "").split("\n");
const ecrire = (f, data) => fs.writeFileSync(path.join(SORTIE, f), JSON.stringify(data, null, 2) + "\n");
fs.mkdirSync(SORTIE, { recursive: true });

// 1. Sujets réels : un fichier par année.
const reelles = [];
for (const f of fs.readdirSync(ICI).filter((x) => /^\d{4}\.txt$/.test(x)).sort()) {
  const annee = Number(f.slice(0, 4));
  const lignes = lire(f);
  const manquantes = lignes[0].startsWith("%manquantes ") ? lignes.shift().split(" ").slice(1).map(Number) : [];
  const questions = lireQuestions(lignes, { id: (ep, n) => `${annee}-${n}`, ou: f });
  const attendues = Array.from({ length: 100 }, (_, i) => i + 1).filter((n) => !manquantes.includes(n));
  if (questions.map((q) => q.n).join() !== attendues.join()) erreurs.push(`${f}: ${attendues.length} questions attendues dans l'ordre`);
  const bornes = { memorisation: [1, 20], problemes: [21, 40], culture: [41, 70], francais: [71, 100] };
  for (const q of questions) if (q.n < bornes[q.epreuve][0] || q.n > bornes[q.epreuve][1]) erreurs.push(`${f} @${q.n}: mauvaise épreuve ${q.epreuve}`);
  ecrire(`sujet-${annee}.json`, { annee, ...(manquantes.length ? { manquantes } : {}), questions });
  reelles.push(...questions.map((q) => ({ ...q, annee })));
}

// 2. Questions inédites.
const inedites = lireQuestions(lire("inedites.txt"), { id: (ep, n) => `${PREFIXE[ep]}${n}`, inedit: true, ou: "inedites.txt" });

// 3. Textes de mémorisation, avec leurs questions.
const textes = [];
for (const bloc of lire("textes.txt").join("\n").split(/^#/m).filter((b) => b.trim())) {
  const lignes = bloc.split("\n");
  const [id, titre] = lignes[0].split("|").map((s) => s.trim());
  const debut = lignes.findIndex((l) => l.startsWith("@"));
  const paragraphes = lignes.slice(1, debut).map((l) => l.trim()).filter(Boolean);
  const questions = lireQuestions(lignes.slice(debut), { epreuve: "memorisation", id: (ep, n) => `${PREFIXE[ep]}${n}`, inedit: true, ou: `textes.txt ${id}` });
  if (questions.length !== 10) erreurs.push(`textes.txt ${id}: ${questions.length} questions`);
  textes.push({ id, titre, mots: paragraphes.join(" ").split(/\s+/).length, paragraphes, questions });
}

// Banque du générateur : tout sauf la mémorisation des vrais sujets (elle n'a de
// sens qu'avec les articles de presse, que le site ne reproduit pas) et les
// questions avec réserve (énoncé fautif ou réponse périmée).
const banque = [...reelles.filter((q) => q.epreuve !== "memorisation" && !q.reserve), ...inedites].map(({ n, ...q }) => (q.annee ? { ...q, n } : q));
const ids = [...banque, ...textes.flatMap((t) => t.questions)].map((q) => q.id);
if (new Set(ids).size !== ids.length) erreurs.push("identifiants en double");
if (erreurs.length) {
  console.error(erreurs.join("\n"));
  process.exit(1);
}
ecrire("banque.json", { questions: banque });
ecrire("textes.json", { textes });

const compte = (liste, cle) => liste.reduce((o, q) => ((o[q[cle]] = (o[q[cle]] || 0) + 1), o), {});
for (const e of EPREUVES) console.log(e.key.padEnd(13), "réelles", JSON.stringify(compte(reelles.filter((q) => q.epreuve === e.key), "type")), "| inédites", JSON.stringify(compte([...inedites, ...textes.flatMap((t) => t.questions)].filter((q) => q.epreuve === e.key), "type")));
console.log("textes", textes.map((t) => `${t.id}:${t.mots}`).join(" "), "| réponses inédites", JSON.stringify(compte([...inedites, ...textes.flatMap((t) => t.questions)], "bonne")));
