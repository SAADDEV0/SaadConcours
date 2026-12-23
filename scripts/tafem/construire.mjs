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
// connues du livret (2025 : toute la mémorisation). Jamais inventées, la page du sujet le dit.
// Sections « =memorisation », « =problemes », « =culture », « =francais ».
// Deux contrôles de fond arrêtent la fabrication : une explication qui désigne une autre
// proposition que la lettre, et la même question rangée sous deux types selon l'année.
// `--groupes` : liste les questions tombées plusieurs fois.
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

// Contrôles de fond, sur les vrais sujets. ─────────────────────────────────────────────
// 1. L'explication ne doit pas désigner une autre proposition que la lettre choisie.
//    Cas réel (2024, question 34) : « Seul 54 ne donne pas 18 » avec la lettre de 92.
const plat = (s) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/(?<=\d)[\s\u00a0\u202f](?=\d{3}\b)/g, "").replace(/[^a-z0-9,]+/g, " ").trim();
const DESIGNE = [
  /\bseule?s? (?:la proposition |le mot |le nombre |la forme )?(.+?) (?:ne |n |est|sont|a |convient|donne|reste|respecte|s )/,
  /\b(?:la (?:bonne )?reponse|le resultat|l intrus) est (?:donc )?(?:la |le |l )?(.+?)(?: car| parce|$)/,
];
function contredite(q) {
  if (q.bonne === null) return null;
  const options = q.options.map(plat);
  for (const phrase of q.explication.split(/(?<=[.!?:;])\s/).map(plat))
    for (const r of DESIGNE) {
      const cite = phrase.match(r)?.[1];
      if (!cite) continue;
      const i = options.indexOf(cite);
      if (i >= 0 && i !== q.bonne && options[i] !== options[q.bonne]) return q.options[i];
      if (/^[a-d]$/.test(cite) && "abcd".indexOf(cite) !== q.bonne) return cite.toUpperCase();
    }
  return null;
}
// 2. La même question tombe plusieurs années : même type partout, et un numéro de `groupe`
//    commun, pour que le générateur n'en tire qu'une par test.
const jetons = (s) => new Set(plat(s).split(" ").filter((w) => w.length > 2 || /\d/.test(w)));
const proches = (a, b) => {
  let c = 0;
  for (const w of a) if (b.has(w)) c++;
  return c / (a.size + b.size - c || 1);
};
const valeur = (q) => plat(q.options[q.bonne]).replace(/\b(dirhams?|dh|le|la|les|l|un|une|des)\b/g, "").replace(/\s+/g, " ").trim();
function memeQuestion(a, b) {
  if (a.epreuve !== b.epreuve || valeur(a.q) !== valeur(b.q)) return false;
  return proches(a.tout, b.tout) >= 0.7 || (a.enonce.size >= 4 && proches(a.enonce, b.enonce) >= 0.7);
}
function grouper(questions) {
  const l = questions.map((q) => ({ q, epreuve: q.epreuve, enonce: jetons(q.enonce), tout: jetons(`${q.enonce} ${q.options.join(" ")}`) }));
  const chef = l.map((_, i) => i);
  const racine = (i) => (chef[i] === i ? i : (chef[i] = racine(chef[i])));
  for (let i = 0; i < l.length; i++) for (let j = i + 1; j < l.length; j++) if (memeQuestion(l[i], l[j])) chef[racine(j)] = racine(i);
  const groupes = {};
  l.forEach((x, i) => (groupes[racine(i)] ||= []).push(x.q));
  return Object.values(groupes).filter((g) => g.length > 1);
}

const lire = (f) => fs.readFileSync(path.join(ICI, f), "utf8").replace(/\r/g, "").split("\n");
const ecrire = (f, data) => fs.writeFileSync(path.join(SORTIE, f), JSON.stringify(data, null, 2) + "\n");
fs.mkdirSync(SORTIE, { recursive: true });

// Textes de lecture des vrais sujets (lectures.txt) : « #<année>-<1 ou 2> | <titre> », puis
// un paragraphe par ligne. Rédigés par nous à partir des faits que les questions demandent ;
// jamais l'article de presse du livret.
const lectures = {};
// Espaces insécables : « 275 000 » et « 62 % » ne se coupent pas en fin de ligne.
const lier = (s) => s.replace(/(?<=\b\d{1,3}) (?=\d{3}\b)/g, "\u00a0").replace(/(?<=\d) (?=%|m³|DH\b|km²)/g, "\u00a0");
for (const bloc of lire("lectures.txt").join("\n").split(/^#/m).filter((b) => b.trim())) {
  const [tete, ...corps] = bloc.split("\n");
  const [id, titre] = tete.split("|").map((s) => s.trim());
  const [annee, n] = id.split("-").map(Number);
  (lectures[annee] ||= [])[n - 1] = { id: `t${id}`, titre, paragraphes: corps.map((l) => lier(l.trim())).filter(Boolean) };
}
const nombres = (s) => s.replace(/(?<=\d)[\u00a0\u202f\s](?=\d{3}\b)/g, "").match(/\d+(?:,\d+)?/g) || [];
const EN_LETTRES = { 2: "deux", 3: "trois", 4: "quatre", 5: "cinq" };
// Réponses à calculer ou à convertir : le nombre n'est pas écrit tel quel dans le texte.
const CALCULEES = ["2010-8", "2012-1", "2013-7"];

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
  const lus = lectures[annee] || [];
  const memo = questions.some((q) => q.epreuve === "memorisation");
  if (memo && lus.filter(Boolean).length !== 2) erreurs.push(`lectures.txt : deux textes attendus pour ${annee}`);
  // Chaque nombre d'une bonne réponse doit se retrouver dans le texte à lire.
  for (const q of questions.filter((x) => x.epreuve === "memorisation" && x.bonne !== null && !CALCULEES.includes(x.id))) {
    const t = lus[q.n <= 10 ? 0 : 1];
    const texte = t ? [t.titre, ...t.paragraphes].join(" ") : "";
    const vus = new Set(nombres(texte));
    const absents = nombres(q.options[q.bonne]).filter((x) => !vus.has(x) && !vus.has(String(Number(x))) && !(EN_LETTRES[x] && texte.toLowerCase().includes(EN_LETTRES[x])));
    if (absents.length) erreurs.push(`lectures.txt, question ${q.id} : ${absents} absent du texte (« ${q.enonce} » → ${q.options[q.bonne]})`);
  }
  ecrire(`sujet-${annee}.json`, { annee, ...(manquantes.length ? { manquantes } : {}), lectures: lus, questions });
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

// Les textes des vrais sujets rejoignent le tirage, sauf ceux dont une question porte une
// réserve : le vrai sujet, lui, les garde tous.
for (const annee of Object.keys(lectures).sort().reverse())
  lectures[annee].forEach((t, i) => {
    const questions = reelles.filter((q) => q.annee === Number(annee) && q.epreuve === "memorisation" && (q.n <= 10 ? 0 : 1) === i);
    if (questions.length === 10 && !questions.some((q) => q.reserve)) textes.push({ ...t, annee: Number(annee), mots: t.paragraphes.join(" ").split(/\s+/).length, questions });
  });

// Banque du générateur : tout sauf la mémorisation des vrais sujets (elle reste avec son
// texte, dans textes.json) et les questions avec réserve (énoncé fautif ou réponse périmée).
const banque = [...reelles.filter((q) => q.epreuve !== "memorisation" && !q.reserve), ...inedites].map(({ n, ...q }) => (q.annee ? { ...q, n } : q));
for (const q of [...reelles, ...inedites, ...textes.flatMap((t) => t.questions)]) {
  const autre = contredite(q);
  if (autre) erreurs.push(`${q.id}: l'explication désigne « ${autre} », la réponse donnée est « ${q.options[q.bonne]} »`);
}
const groupes = grouper(banque);
groupes.forEach((g, i) => {
  const types = new Set(g.map((q) => q.type));
  if (types.size > 1) erreurs.push(`même question, types différents : ${g.map((q) => `${q.id} ${q.type}`).join(", ")}`);
  for (const q of g) q.groupe = i + 1;
});
const ids = [...banque, ...textes.flatMap((t) => t.questions)].map((q) => q.id);
if (new Set(ids).size !== ids.length) erreurs.push("identifiants en double");
if (erreurs.length) {
  console.error(erreurs.join("\n"));
  process.exit(1);
}
ecrire("banque.json", { questions: banque });
ecrire("textes.json", { textes });

const compte = (liste, cle) => liste.reduce((o, q) => ((o[q[cle]] = (o[q[cle]] || 0) + 1), o), {});
for (const e of EPREUVES) console.log(e.key.padEnd(13), "réelles", JSON.stringify(compte(reelles.filter((q) => q.epreuve === e.key), "type")), "| inédites", JSON.stringify(compte([...inedites, ...textes.flatMap((t) => t.questions)].filter((q) => q.epreuve === e.key && !q.annee), "type")));
console.log("questions tombées plusieurs fois :", groupes.length, "groupes,", groupes.reduce((n, g) => n + g.length, 0), "questions");
if (process.argv.includes("--groupes")) for (const g of groupes) console.log(g.map((q) => q.id).join(" = "), "|", g[0].enonce.replace(/\n/g, " ").slice(0, 90), "→", g[0].options[g[0].bonne]);
console.log("textes", textes.map((t) => `${t.id}:${t.mots}`).join(" "), "| réponses inédites", JSON.stringify(compte([...inedites, ...textes.flatMap((t) => t.questions)].filter((q) => !q.annee), "bonne")));
