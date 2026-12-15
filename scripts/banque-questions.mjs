// Banque de questions du générateur de concours (/concours/generateur).
//
// Découpe les sujets de public/data/concours.json en questions autonomes,
// chacune avec son morceau de corrigé et un module :
//   - qcm      : une question à propositions lettrées (+ le contexte partagé
//                qui la précède : « Les questions 10 à 13 portent sur… ») ;
//   - question : une question ouverte courte d'une liste numérotée ;
//   - exercice : un cas / exercice / dossier entier (on ne coupe jamais un
//                exercice : ses questions dépendent de ses données).
// Un morceau n'entre dans la banque que si son corrigé est retrouvé sans
// ambiguïté (et, pour un QCM, si la lettre du corrigé existe dans ses
// propositions) : mieux vaut une question de moins qu'une question fausse.
//
// Sorties :
//   public/data/banque/index.json       modules + nombre de questions
//   public/data/banque/<module>.json    questions d'un module
// Usage : node scripts/banque-questions.mjs [--rapport <fichier>]
// Données publiques seulement : jamais le champ `source` (interne).
import fs from "node:fs";
import path from "node:path";

const ROOT = new URL("..", import.meta.url);
const read = (p) => fs.readFileSync(new URL(p, ROOT), "utf8");
const concours = JSON.parse(read("public/data/concours.json"));

// Modules du test (ajouter une entrée ici pour ouvrir un module au générateur).
// `titres` : intitulés qui, dans un titre de partie du sujet ou du corrigé,
// désignent le module. `mots` : vocabulaire propre au module, pour les
// questions sans titre ; les autres modules sont là pour départager.
const MODULES = [
  {
    slug: "analyse-financiere",
    label: "Analyse financière",
    publie: true,
    // Un sujet ne fournit des questions à ce module que si ses modules (fiche) en relèvent.
    famille: /analyse financ|finance d'entreprise|gestion financ|diagnostic financ|comptabilite et analyse|analyse financiere et comptable/,
    titres: [/analyse financi/, /diagnostic financier/, /bilan fonctionnel/, /equilibre financier/],
    mots: [
      "bilan fonctionnel", "bilan financier", "fonds de roulement", "frng", "frf", "bfr", "bfg", "bfe",
      "besoin de financement", "tresorerie nette", "ratio", "ratios", "ratio de liquidite", "liquidite generale",
      "liquidite immediate", "liquidite reduite", "liquidite-exigibilite", "solvabilite",
      "autonomie financiere", "capacite d'autofinancement", "caf", "autofinancement",
      "excedent de tresorerie d'exploitation", "ete", "excedent brut d'exploitation", "ebe",
      "valeur ajoutee", "soldes intermediaires", "sig", "etat des soldes de gestion", "esg",
      "tableau de financement", "tableau des flux", "effet de levier", "levier financier",
      "rentabilite financiere", "rentabilite economique", "rotation des stocks",
      "delai de recouvrement", "delai moyen", "endettement", "capacite de remboursement",
      "marge brute d'autofinancement", "financement permanent", "actif circulant",
      "equilibre financier", "flux de tresorerie", "rentabilite des capitaux", "taux de marge",
      "emplois stables", "ressources stables", "tresorerie actif", "tresorerie passif",
    ],
  },
  {
    slug: "comptabilite-des-societes",
    label: "Comptabilité des sociétés",
    publie: true,
    famille: /comptabilite des societes|comptabilite approfondie|droit des societes|comptabilite generale|travaux d'inventaire|comptabilite et analyse|analyse financiere et comptable/,
    titres: [/comptabilite des societes/, /operations sur (le )?capital/, /affectation (du|des) (resultat|benefice)/, /repartition (du|des) benefice/],
    mots: [
      "constitution de la societe", "constitution d'une societe", "constitution de la sa", "apport en nature", "apports en nature", "apport en numeraire", "apports en numeraire",
      "liberation", "capital souscrit", "capital appele", "augmentation de capital",
      "augmentation du capital", "reduction de capital", "reduction du capital",
      "droit preferentiel de souscription", "dps", "droit de souscription", "droit d'attribution",
      "prime d'emission", "prime d'apport", "prime de fusion", "actions gratuites",
      "incorporation de reserves", "affectation du resultat", "affectation des resultats",
      "repartition des benefices", "repartition du benefice", "dividende", "interet statutaire",
      "premier dividende", "superdividende", "super dividende", "reserve legale",
      "reserves statutaires", "report a nouveau", "benefice distribuable", "fusion", "absorption",
      "scission", "apport partiel d'actif", "boni de liquidation", "liquidation de la societe",
      "emprunt obligataire", "obligations convertibles", "actionnaire defaillant", "actionnaires defaillants",
      "compte courant d'associe", "valeur mathematique", "parite d'echange", "rompus",
      "capital appele non verse", "associes, capital", "actionnaires, capital", "4461", "4465", "1119", "3462", "1111", "1117",
    ],
  },
  // Modules qui départagent seulement (pas encore dans le générateur).
  {
    slug: "droit-des-societes", publie: false,
    titres: [/droit des societes/, /droit commercial/, /droit des affaires/],
    mots: ["gerant", "mandat", "revocation", "assemblee generale", "conseil d'administration", "statuts",
      "responsabilite des associes", "societe en nom collectif", "snc", "societe de capitaux", "societe de personnes",
      "capital minimum", "nombre d'actionnaires", "nombre d'associes", "loi 17-95", "loi 5-96", "registre du commerce",
      "commissaire aux comptes", "personnalite morale", "apport en industrie", "directoire", "conseil de surveillance"],
  },
  {
    slug: "finance-entreprise", publie: false,
    titres: [/finance d'entreprise/, /marches financiers/, /finance de marche/, /politique financiere/],
    mots: ["cmpc", "cout du capital", "cout moyen pondere", "medaf", "beta", "politique de dividende",
      "modigliani", "gordon", "cout des fonds propres", "portefeuille", "bourse", "opcvm", "action", "obligation",
      "coupon", "rendement", "risque systematique", "marche financier", "taux sans risque", "structure financiere"],
  },
  {
    slug: "comptabilite-analytique", publie: false,
    titres: [/comptabilite analytique/, /calcul des couts/],
    mots: ["cout de revient", "cout de production", "cout d'achat", "centre auxiliaire", "centres auxiliaires",
      "unite d'oeuvre", "repartition primaire", "repartition secondaire", "charges indirectes",
      "cout variable", "marge sur cout variable", "seuil de rentabilite", "imputation rationnelle",
      "cout marginal", "cout complet", "couts complets", "cout partiel", "en-cours", "point mort"],
  },
  {
    slug: "controle-de-gestion", publie: false,
    titres: [/controle de gestion/, /gestion budgetaire/],
    mots: ["budget", "ecart sur", "ecarts sur", "ecart de", "tableau de bord", "cout standard",
      "cout preetabli", "controle budgetaire", "centre de responsabilite", "prix de cession interne"],
  },
  {
    slug: "fiscalite", publie: false,
    titres: [/fiscalit/, /\bimpots?\b/],
    mots: ["tva", "impot sur les societes", "is ", "ir ", "impot sur le revenu", "cotisation minimale",
      "cgi", "deductible", "deductibilite", "reintegration", "reintegrations", "resultat fiscal",
      "taxe", "retenue a la source", "prorata", "credit de tva", "acomptes provisionnels", "irpp"],
  },
  {
    slug: "mathematiques-financieres", publie: false,
    titres: [/mathematiques financ/, /choix d'?investissement/],
    mots: ["interet compose", "interets composes", "taux actuariel", "valeur actuelle", "valeur acquise",
      "annuite", "annuites", "escompte", "van", "tri", "delai de recuperation", "indice de profitabilite",
      "capitalisation", "actualisation", "emprunt indivis", "amortissement constant", "taux equivalent"],
  },
  {
    slug: "comptabilite-generale", publie: false,
    titres: [/comptabilite generale/, /travaux d'inventaire/, /gestion comptable/],
    mots: ["journal", "ecriture", "ecritures", "debit", "credit", "balance", "plan comptable", "cgnc",
      "dotation", "amortissement", "provision", "inventaire", "regularisation", "charges constatees d'avance",
      "produits constates d'avance", "cession", "immobilisation", "stock", "effets de commerce", "facture"],
  },
  {
    slug: "audit", publie: false,
    titres: [/\baudit\b/],
    mots: ["audit", "commissaire aux comptes", "controle interne", "auditeur", "procedures d'audit",
      "certification", "assertion", "risque d'audit", "seuil de signification", "normes isa"],
  },
];

const norm = (s) =>
  (s || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[’`]/g, "'")
    .replace(/œ/g, "oe");

// ---------------------------------------------------------------- énoncé ---

// Début d'une partie : « ### DOSSIER 1 », « **Cas 2 :** … », « EXERCICE 3 ».
const SEC_RE =
  /^\s*(#{1,4}\s+|\*\*\s*)?(?:[IVX]+\s*[-.–—:)]\s*)?(dossier|partie|probl[eè]me|exercice|cas|[ée]tude de cas|application)\b\s*(?:n\s*°|no\.?|num[ée]ro)?\s*([0-9]+|[IVX]+\b)?/i;
// Une question numérotée : « **Question 3 :** », « **3.** », « **Q3.** », « 3. ».
const Q_RE = /^\s*(?:#{2,4}\s+)?(\*\*)?\s*(?:question\s*|q\s*)?(\d{1,3})\s*(?:\*\*)?\s*(?:[.)]|:|\s[-–—]\s)/i;
// Une proposition : « A. … », « - **a.** … », « b) … ».
const OPT_RE = /^\s*(?:[-*]\s+)?(?:\*\*)?\(?([a-hA-H])\s*(?:\*\*)?\s*[).:–-]\s*(?:\*\*)?\s*\S/;

const ROMAN = { i: 1, ii: 2, iii: 3, iv: 4, v: 5, vi: 6, vii: 7, viii: 8, ix: 9, x: 10 };
const numero = (s) => (s ? (/^\d+$/.test(s) ? Number(s) : ROMAN[s.toLowerCase()] || null) : null);

function sectionOf(line) {
  const m = line.match(SEC_RE);
  if (!m) return null;
  const prefixe = m[1];
  // Sans # ni ** devant, seule une ligne courte est un titre (« EXERCICE 1 : »).
  if (!prefixe && line.trim().length > 70) return null;
  let type = norm(m[2]).replace(/^etude de cas$/, "cas");
  if (type.startsWith("probl")) type = "probleme";
  const rang = ["dossier", "partie", "probleme"].includes(type) ? 1 : 2;
  return { type, num: numero(m[3]), rang, titre: line.replace(/[#*]/g, "").trim() };
}

// Propositions en ligne : « A. … ; B. … ; C. … » (au moins trois, à partir de A).
const INLINE_OPT_RE = /(?:^|[\s;:])\(?([A-Ha-h])\s*[.)]\s+(?=\S)/g;
function inlineOptions(l) {
  const lettres = [...l.matchAll(INLINE_OPT_RE)].map((m) => m[1].toLowerCase());
  const suite = [];
  for (const x of lettres) {
    if (x.charCodeAt(0) - 97 === suite.length) suite.push(x);
  }
  return suite.length >= 3 ? suite : [];
}

function optionsOf(lines) {
  const lettres = [];
  for (const l of lines) {
    if (/^\s*\|/.test(l) || NOTE_RE.test(l)) continue;
    const inl = inlineOptions(l);
    if (inl.length) { lettres.push(...inl); continue; }
    const m = l.match(OPT_RE);
    if (m) lettres.push(m[1].toLowerCase());
  }
  return lettres;
}

// Note de transcription en italique entre parenthèses (« *(NB : les cases … a. b. c. d. …)* ») :
// ni une proposition, ni du contexte.
const NOTE_RE = /^\s*\*\s*\(\s*(?:nb|n\.b\.|note|remarque)\b[\s\S]*\)\s*\*\s*$/i;

const clean = (lines) => lines.join("\n").replace(/^\s*-{3,}\s*$/gm, "").replace(/\n{3,}/g, "\n\n").trim();

// Découpe un énoncé en parties (titre + lignes), avec l'en-tête du sujet à part.
function parties(md) {
  const lines = md.split("\n");
  const out = [];
  let cur = { sec: null, lines: [] };
  for (const l of lines) {
    const sec = sectionOf(l);
    if (sec) {
      out.push(cur);
      cur = { sec, lines: [l] };
    } else cur.lines.push(l);
  }
  out.push(cur);
  // Parent (dossier) de chaque partie de rang 2, pour les clés et le contexte.
  let parent = null;
  for (const p of out) {
    if (p.sec?.rang === 1) parent = p;
    else if (p.sec?.rang === 2) p.parent = parent;
  }
  return out;
}

// Questions numérotées d'un bloc de lignes. Retourne null si le bloc n'en a pas assez.
function questionsOf(lines) {
  const qs = [];
  let intro = [];
  let cur = null;
  for (const l of lines) {
    const m = l.match(Q_RE);
    // « 1. » sans gras n'ouvre une question que si la précédente a fini ses options
    // ou s'il n'y a pas de question en cours (sinon c'est une sous-liste).
    if (m && (m[1] || /question|q\s*\d/i.test(l) || !cur || optionsOf(cur.lines).length >= 2)) {
      if (cur) qs.push(cur);
      cur = { num: Number(m[2]), lines: [l] };
    } else if (cur) cur.lines.push(l);
    else intro.push(l);
  }
  if (cur) qs.push(cur);
  return { intro, qs };
}

// Texte après la dernière proposition d'une question : contexte des suivantes.
function splitTrailing(q) {
  q = { ...q, lines: q.lines.filter((l) => !NOTE_RE.test(l)) };
  let last = -1;
  q.lines.forEach((l, i) => {
    if ((OPT_RE.test(l) || inlineOptions(l).length) && !/^\s*\|/.test(l)) last = i;
  });
  if (last < 0) return { body: q.lines, trailing: [] };
  const body = q.lines.slice(0, last + 1);
  const trailing = q.lines.slice(last + 1);
  return { body, trailing: trailing.some((l) => l.trim() && !/^\s*-{3,}\s*$/.test(l)) ? trailing : [] };
}

// --------------------------------------------------------------- corrigé ---

// Réponse d'un QCM dans le corrigé : « **Q12 — B.** », « 1. **b.** », « **3.** … »,
// « - **Q24** : … → d », « ### Q4 », ligne de tableau « | 12 | B | … | » et
// grille « | 6 | d | 27 | a | 48 | d* | ».
const CQ_RE = /^\s*(?:#{2,4}\s+|[-*]\s+)?(?:\*\*)?\s*(?:question\s*|q\s*)?(\d{1,3})\s*(?:\*\*)?\s*(?:[.)—–:-]|\s(?=\*\*[a-hA-H]))/i;
const CQ_TABLE_RE = /^\s*\|(.*)\|\s*$/;
const LETTRES_RE = /^[a-hA-H](?:\s*(?:\+|,|et|&)\s*[a-hA-H])*$/;
const cell = (c) => c.replace(/[*_]/g, "").trim();

function corrigeQcm(md) {
  const lines = md.split("\n");
  const rep = [];
  const grille = new Map(); // num → réponse venue d'une grille (les notes s'y ajoutent)
  let cur = null;
  let titre = "";
  const fin = () => {
    if (cur) rep.push(cur);
    cur = null;
  };
  for (const l of lines) {
    const t = l.match(CQ_TABLE_RE);
    if (t) {
      fin();
      const cells = t[1].split("|").map(cell);
      if (!/^(q\s*)?\d{1,3}$/i.test(cells[0] || "")) continue; // en-tête, séparateur, autre tableau
      // Grille : paires (numéro, lettres) répétées.
      const paires = [];
      for (let k = 0; k + 1 < cells.length; k += 2) {
        if (/^(q\s*)?\d{1,3}$/i.test(cells[k]) && LETTRES_RE.test(cells[k + 1])) paires.push([Number(cells[k].replace(/\D/g, "")), cells[k + 1]]);
        else break;
      }
      if (paires.length >= 2 || (paires.length === 1 && cells.filter(Boolean).length <= 2)) {
        for (const [num, l2] of paires) {
          const r = { num, lines: [`**Réponse : ${l2.toLowerCase()}**`], titre, grille: true };
          rep.push(r);
          grille.set(num, r);
        }
        continue;
      }
      const num = Number(cells[0].replace(/\D/g, ""));
      const rest = cells.slice(1).filter(Boolean);
      if (rest.length) rep.push({ num, lines: [`**Réponse : ${rest[0]}**${rest[1] ? ` — ${rest.slice(1).join(" — ")}` : ""}`], titre });
      continue;
    }
    if (/^\s*#{1,4}\s/.test(l) && !CQ_RE.test(l)) {
      fin();
      titre = l.replace(/[#*]/g, "").trim();
      continue;
    }
    const m = l.match(CQ_RE);
    if (m) {
      fin();
      const num = Number(m[1]);
      if (grille.has(num)) {
        // Note sous une grille (« **Q46** : … ») : complète la réponse de la grille.
        const g = grille.get(num);
        g.lines.push("", l.replace(/^\s*[-*]\s+/, ""));
        grille.delete(num);
        cur = { num, lines: [], titre, note: g };
        continue;
      }
      cur = { num, lines: [l], titre };
    } else if (cur?.note) cur.note.lines.push(l);
    else if (cur) cur.lines.push(l);
  }
  fin();
  return rep.filter((r) => !r.note);
}

// Lettres annoncées comme réponse par une réponse de corrigé (null si aucune).
function lettresReponse(text) {
  const first = text.split("\n")[0].replace(/^\s*(?:#{2,4}\s+|[-*]\s+)?(?:\*\*)?\s*(?:question\s*|q\s*)?\d{1,3}\s*(?:\*\*)?\s*[.)—–:-]?\s*/i, "");
  const head = cell(first.slice(0, 80));
  const m = head.match(/^(?:r[ée]ponses?(?:\(s\))?\s*:?\s*)?([a-hA-H](?:\s*(?:\+|,|et|&)\s*[a-hA-H])*)(?![\p{L}\p{N}'’])/iu);
  const fleche = text.match(/→\s*\**\s*([a-hA-H])\b/);
  const src = m ? m[1] : fleche ? fleche[1] : null;
  if (!src) return null;
  return src.split(/\s*(?:\+|,|et|&)\s*/).map((x) => x.toLowerCase());
}

// Parties du corrigé, par clé « dossier-1/cas-2 », « exercice-3 »…
function corrigeParties(md) {
  const lines = md.split("\n");
  const marks = [];
  lines.forEach((l, i) => {
    const sec = sectionOf(l);
    if (sec && sec.num != null) marks.push({ i, ...sec });
  });
  const res = new Map();
  let parent = null;
  marks.forEach((m, k) => {
    if (m.rang === 1) parent = m;
    // Fin : prochaine partie de rang ≤ au sien.
    let end = lines.length;
    for (let j = k + 1; j < marks.length; j++) if (marks[j].rang <= m.rang) { end = marks[j].i; break; }
    const text = clean(lines.slice(m.i, end));
    const court = `${m.type}-${m.num}`;
    const long = m.rang === 2 && parent ? `${parent.type}-${parent.num}/${court}` : court;
    for (const key of new Set([long, court])) {
      if (!res.has(key)) res.set(key, []);
      res.get(key).push(text);
    }
  });
  return res;
}

// ---------------------------------------------------------------- module ---

// Titres qui annoncent une matière hors des modules ci-dessus.
const AUTRE_TITRE =
  /culture|management|marketing|statisti|econom|droit(?! des societes)|anglais|english|ressources humaines|\bgrh\b|francais|langue|strateg|organisation|informatique|logistique|probabil|actualit|mathematiques(?! financ)|gestion de projet|entrepreneuriat|commerce/;

// Modules désignés par le premier titre parlant (corrigé, puis parties du sujet).
// null : aucun titre ne dit rien ; [] : le titre annonce une autre matière.
function modulesParTitre(...titres) {
  for (const t of titres) {
    const n = norm(t);
    if (!n) continue;
    const mods = MODULES.filter((mod) => mod.titres.some((re) => re.test(n))).map((m) => m.slug);
    const autre = AUTRE_TITRE.test(n.replace(/droit des societes/g, ""));
    if (mods.length || autre) return { mods, autre };
  }
  return null;
}

const REGEX_MOT = new Map();
function scoreMots(n, mod) {
  let s = 0;
  for (const w of mod.mots) {
    if (!REGEX_MOT.has(w)) REGEX_MOT.set(w, new RegExp(`(?<![a-z0-9])${w.trim().replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}(?![a-z0-9])`, "g"));
    const k = (n.match(REGEX_MOT.get(w)) || []).length;
    if (k) s += 1 + Math.log2(k); // un mot répété compte, mais moins qu'un mot de plus
  }
  return s;
}

// Module d'une question : le titre s'il désigne un seul module, sinon le vocabulaire
// de la question et de sa réponse (le contexte partagé compte peu : il sert souvent
// à plusieurs questions de matières différentes).
// multi : un exercice entier peut relever de plusieurs modules (constitution d'une SA
// passée au journal = comptabilité générale ET des sociétés) ; il les reçoit tous
// pourvu que chacun pèse au moins la moitié du premier.
function moduleDe({ titres, texte, contexte = "", eligibles, multi = false }) {
  // Le titre est un fort indice (+3), pas un verdict : une partie « Comptabilité
  // générale » peut porter sur la constitution d'une société. Un titre d'une autre
  // matière (culture générale, marketing…) ne laisse passer qu'un vocabulaire très net.
  const t = modulesParTitre(...titres);
  const n = ` ${norm(texte).replace(/[^a-z0-9']+/g, " ")} `;
  const nc = ` ${norm(contexte).replace(/[^a-z0-9']+/g, " ")} `;
  const scores = MODULES.map((mod) => {
    let sc = scoreMots(n, mod) + 0.3 * scoreMots(nc, mod);
    if (t?.mods.includes(mod.slug)) sc += t.mods.length === 1 && !t.autre ? 3 : 1.5;
    return { slug: mod.slug, s: sc };
  }).sort((x, y) => y.s - x.s);
  const [a, b = { s: 0 }] = scores;
  const seuil = t && !t.mods.length ? 4 : 2;
  if (multi) {
    if (a.s < Math.max(3, seuil)) return [];
    return scores.filter((x) => x.s >= Math.max(3, 0.5 * a.s) && eligibles.has(x.slug)).map((x) => x.slug);
  }
  if (a.s < seuil || a.s < 1.5 * b.s) return [];
  return eligibles.has(a.slug) ? [a.slug] : [];
}

function eligiblesDe(c) {
  const n = norm((c.modules || []).join(" | "));
  return new Set(MODULES.filter((m) => !m.publie || m.famille.test(n)).map((m) => m.slug));
}

// ------------------------------------------------------------- contexte ---

// Une question qui renvoie à des données posées ailleurs. FORT : le dit en toutes
// lettres ; FAIBLE : le laisse entendre (« cette entreprise », « CAF de 2014 »), sauf
// si la question apporte ses propres chiffres.
const FORT_RE =
  /ci-dessus|ci-dessous|pr[ée]c[ée]dente?s?\b|annexe|m[êe]mes? donn[ée]es|reprenons|selon les donn[ée]es|d'apr[èe]s les donn[ée]es|sur la base des (informations|donn[ée]es)|donn[ée]es (de l'|du |de la |des )?(exercice|cas|entreprise|soci[ée]t[ée]|bilan|tableau)/i;
const FAIBLE_RE =
  /cette (entreprise|soci[ée]t[ée])|de l'entreprise (pour|en|au)\b|\b(?:de|en|pour|au|du)\s+(?:l'(?:ann[ée]e|exercice)\s+)?(?:19|20)\d\d\b|l'entreprise «|la soci[ée]t[ée] «/i;
// Une entreprise nommée (« la société ALPHA ») que la question ne présente pas elle-même.
const NOM_RE = /(?:l'entreprise|la soci[ée]t[ée]|l'entité)\s+«?\s*([A-Z][A-Z0-9&-]{1,})\b/;
const RANGE_RE = /questions?\s*(?:n°\s*)?(\d{1,3})\s*(?:à|a|-|–|au)\s*(?:la\s*)?(?:q(?:uestion)?\s*)?(\d{1,3})/i;
const hasData = (t) => /^\s*\|/m.test(t) || (t.match(/\d[\d  .,]{2,}\d/g) || []).length >= 2;
const sansNumero = (t) => t.replace(/^\s*(?:#{2,4}\s+)?\**\s*(?:question\s*|q\s*)?\d{1,3}\s*\**\s*[.):]?/i, "");
const hasNumbers = (t) => /\d[\d  .,]{1,}\d|\d\s*%/.test(sansNumero(t));

// Énoncé d'une question sans ses propositions, et texte de ses propositions.
function enonceSeul(body) {
  return body.split("\n").filter((l) => !(OPT_RE.test(l) || inlineOptions(l).length)).join("\n");
}
function textesOptions(body) {
  const out = [];
  for (const l of body.split("\n")) {
    if (inlineOptions(l).length) out.push(...l.split(/(?:^|[\s;:])\(?[A-Ha-h]\s*[.)]\s+/).slice(1));
    else if (OPT_RE.test(l)) out.push(l.replace(OPT_RE, "").trim() || l);
  }
  return out;
}

// « fort » / « faible » : la question a besoin de données posées ailleurs ;
// « calcul » : question de calcul sans chiffres (« La CAF est de : a) 1 200 … »),
// qui prend les données générales du sujet s'il y en a ; null : autonome.
function depend(body) {
  const stem = enonceSeul(body);
  if (/^\s*\|/m.test(stem)) return null; // la question porte ses propres données
  if (FORT_RE.test(stem)) return "fort";
  if (hasData(sansNumero(stem))) return null;
  if (FAIBLE_RE.test(stem) || NOM_RE.test(stem)) return "faible";
  const opts = textesOptions(body);
  if (opts.length >= 2 && opts.filter((t) => /\d/.test(t)).length >= opts.length - 1 && !hasNumbers(stem)) return "calcul";
  return null;
}

// Un exercice qui reprend le précédent.
const SUITE_RE = /reprenons|m[êe]mes? (donn[ée]es|entreprise|soci[ée]t[ée])|(cas|exercice|dossier) pr[ée]c[ée]dent|suite (du|de l'|de la) (cas|exercice|dossier)/i;

// Données générales d'un sujet (bilan, CPC… avant les questions), sans l'en-tête administratif.
function donneesGenerales(intro) {
  const i = intro.findIndex((l) => /^\s*\|/.test(l) || /^\s*#{1,4}\s/.test(l) || /^\s*\*\*\s*(annexe|bilan|cpc|donn|informations|tableau|situation|enonc)/i.test(l));
  if (i < 0) return "";
  const t = clean(intro.slice(i).filter((l) => !/^\s*#{1,4}\s*(qcm|questions?)\b/i.test(l)));
  return hasData(t) ? t : "";
}

// ------------------------------------------------------------ découpage ---

const niveauOf = (c) => c.niveau || "master";

function sujetPublic(c) {
  return {
    concours: c.id,
    annee: c.annee || "",
    etablissement: c.etablissement || "",
    ville: c.ville || "",
    master: c.master_reel || c.filiere || "",
    niveau: niveauOf(c),
  };
}

function corrigeDe(c) {
  if (c.corrige_md) return c.corrige_md;
  try {
    return read(`public/data/corriges/${c.id}.md`);
  } catch {
    return "";
  }
}

function decouper(c) {
  const rapport = { id: c.id, qcm: 0, qcmOk: 0, ex: 0, exOk: 0, rejets: [] };
  const units = [];
  const enonce = c.enonce_md || "";
  const corrige = corrigeDe(c);
  if (!enonce || !corrige || c.langue === "ar") return { units, rapport };

  const reps = corrigeQcm(corrige);
  const repParNum = new Map();
  for (const r of reps) {
    if (!repParNum.has(r.num)) repParNum.set(r.num, []);
    repParNum.get(r.num).push(r);
  }
  const vus = new Map(); // num → nombre de fois vu dans l'énoncé (numérotation qui repart à 1)
  const cparts = corrigeParties(corrige);
  const eligibles = eligiblesDe(c);
  let globales = ""; // données en tête du sujet (bilan, CPC…), pour les questions qui y renvoient

  const parts = parties(enonce);
  let precedent = null; // dernier exercice vu, pour un cas qui en est la suite
  for (const p of parts) {
    const { intro, qs } = questionsOf(p.sec ? p.lines.slice(1) : p.lines);
    if (!p.sec && !globales) globales = donneesGenerales(intro);
    const avecOptions = qs.filter((q) => optionsOf(q.lines).length >= 2);
    const titrePartie = [p.parent?.sec?.titre, p.sec?.titre].filter(Boolean).join(" — ");

    if (avecOptions.length >= 3) {
      // ---- Partie QCM : une unité par question.
      // Bloc de données partagé : vaut pour les questions de sa plage (« questions 14 à 18 »),
      // sinon pour les suivantes tant que le corrigé reste dans la même partie et que les
      // questions restent chiffrées ou y renvoient.
      let bloc = null;
      const poserBloc = (lines) => {
        const t = clean(lines);
        if (!t || !(hasData(t) || RANGE_RE.test(t) || /suivant(e|es|s)?\b/i.test(t))) return;
        const r = t.match(RANGE_RE);
        bloc = { text: t, plage: r ? [Number(r[1]), Number(r[2])] : null, titre: undefined, fini: false };
      };
      if (p.sec) poserBloc(intro);
      else if (p.parent) poserBloc(p.parent.lines.slice(1));

      for (const q of qs) {
        const n = (vus.get(q.num) || 0) + 1;
        vus.set(q.num, n);
        const { body, trailing } = splitTrailing(q);
        const lettres = optionsOf(body);
        const rep = (repParNum.get(q.num) || [])[n - 1];
        const enonceQ = clean(body);
        rapport.qcm++;

        let contexte = "";
        if (bloc) {
          if (bloc.plage) {
            if (q.num >= bloc.plage[0] && q.num <= bloc.plage[1]) contexte = bloc.text;
          } else if (!bloc.fini) {
            if (bloc.titre === undefined) bloc.titre = rep?.titre ?? null;
            if ((rep?.titre ?? null) !== bloc.titre || !(hasNumbers(enonceQ) || depend(enonceQ))) bloc.fini = true;
            else contexte = bloc.text;
          }
        }
        if (trailing.length) poserBloc(trailing);

        if (lettres.length < 2) { rapport.rejets.push(`Q${q.num} : pas de propositions`); continue; }
        if (!rep) { rapport.rejets.push(`Q${q.num} : réponse absente du corrigé`); continue; }
        const dep = depend(enonceQ);
        if (!contexte && dep) {
          if (globales) contexte = globales;
          else if (dep !== "calcul") { rapport.rejets.push(`Q${q.num} : renvoie à des données introuvables`); continue; }
        }
        const texteRep = clean(rep.lines);
        const annonce = lettresReponse(texteRep);
        if (annonce && annonce.some((x) => !lettres.includes(x))) {
          rapport.rejets.push(`Q${q.num} : lettre ${annonce.join(",")} hors propositions ${lettres.join("")}`);
          continue;
        }
        const modules = moduleDe({
          titres: [rep.titre, p.sec?.titre, p.parent?.sec?.titre],
          texte: `${enonceQ}\n${texteRep}`,
          contexte,
          eligibles,
        });
        rapport.qcmOk++;
        units.push({
          id: `${c.id}~q${q.num}${n > 1 ? `-${n}` : ""}`,
          type: "qcm",
          modules,
          titre: `Question ${q.num}`,
          partie: titrePartie,
          contexte: contexte || null,
          enonce: enonceQ,
          corrige: texteRep,
          // Lettres justes, quand le corrigé les annonce : le générateur note la copie.
          reponses: annonce || null,
          ...sujetPublic(c),
        });
      }
      continue;
    }

    if (!p.sec || p.sec.num == null) continue;
    // Un dossier qui contient des cas : seuls les cas sont des unités (le texte du
    // dossier avant le premier cas leur sert de contexte).
    if (p.sec.rang === 1 && parts.some((x) => x.parent === p)) continue;

    // ---- Exercice / cas entier.
    rapport.ex++;
    const court = `${p.sec.type}-${p.sec.num}`;
    const long = p.parent?.sec?.num != null ? `${p.parent.sec.type}-${p.parent.sec.num}/${court}` : court;
    let cands = cparts.get(long) || [];
    if (!cands.length && long !== court) cands = cparts.get(court) || [];
    if (cands.length !== 1) {
      rapport.rejets.push(`${p.sec.titre.slice(0, 40)} : ${cands.length} corrigé(s) trouvé(s)`);
      continue;
    }
    const enonceEx = clean(p.lines);
    if (enonceEx.length < 200) { rapport.rejets.push(`${court} : trop court`); continue; }
    const parentIntro = p.parent ? clean(p.parent.lines.slice(1)) : "";
    let contexte = parentIntro.length > 120 ? parentIntro : "";
    const avant = precedent;
    precedent = { enonce: enonceEx, titre: p.sec.titre };
    // « Reprenons le cas de l'entreprise ALPHA… » : l'énoncé du cas d'avant vient avec.
    if (SUITE_RE.test(enonceEx.slice(0, 500))) {
      if (!avant) { rapport.rejets.push(`${court} : suite d'un cas absent`); continue; }
      contexte = [contexte, avant.enonce].filter(Boolean).join("\n\n");
    }
    const modules = moduleDe({ titres: [p.sec.titre, p.parent?.sec?.titre], texte: `${enonceEx}\n${cands[0]}`, contexte, eligibles, multi: true });
    rapport.exOk++;
    units.push({
      id: `${c.id}~${long.replace("/", "~")}`,
      type: "exercice",
      modules,
      titre: p.sec.titre.replace(/\s*:.*$/, "").slice(0, 60),
      partie: p.parent?.sec?.titre || "",
      contexte: contexte || null,
      enonce: enonceEx,
      corrige: cands[0],
      ...sujetPublic(c),
    });
  }
  return { units, rapport };
}

// ---------------------------------------------------------------- sortie ---

// Seulement de vrais sujets : pas les concours blancs conçus par SaadConcours (C7).
const blanc = (c) => /ConcoursBlanc/i.test(c.id) || /sujet original con[çc]u par saadconcours/i.test(c.source || "");
const publics = concours.filter((c) => c.statut !== "brouillon" && !blanc(c));
const toutes = [];
const rapports = [];
for (const c of publics) {
  const { units, rapport } = decouper(c);
  toutes.push(...units);
  if (rapport.qcm || rapport.ex) rapports.push(rapport);
}

const outDir = new URL("public/data/banque/", ROOT);
fs.mkdirSync(outDir, { recursive: true });
const index = { maj: new Date().toISOString().slice(0, 10), modules: [] };
for (const mod of MODULES.filter((m) => m.publie)) {
  const qs = toutes.filter((u) => u.modules.includes(mod.slug)).map(({ modules, ...u }) => u);
  fs.writeFileSync(new URL(`${mod.slug}.json`, outDir), JSON.stringify(qs));
  index.modules.push({
    slug: mod.slug,
    label: mod.label,
    total: qs.length,
    qcm: qs.filter((u) => u.type === "qcm").length,
    exercice: qs.filter((u) => u.type === "exercice").length,
    sujets: new Set(qs.map((u) => u.concours)).size,
  });
}
index.sujets = new Set(toutes.filter((u) => u.modules.some((m) => index.modules.some((x) => x.slug === m))).map((u) => u.concours)).size;
fs.writeFileSync(new URL("index.json", outDir), JSON.stringify(index, null, 2) + "\n");

// Rapport (pour relire le découpage).
const i = process.argv.indexOf("--rapport");
if (i > 0) {
  const parModule = {};
  for (const u of toutes) for (const m of u.modules.length ? u.modules : ["(aucun)"]) parModule[m] = (parModule[m] || 0) + 1;
  const lignes = [
    `Unités : ${toutes.length}`,
    `Par module : ${JSON.stringify(parModule)}`,
    "",
    ...rapports.map(
      (r) =>
        `${r.id}  QCM ${r.qcmOk}/${r.qcm}  exercices ${r.exOk}/${r.ex}` +
        (r.rejets.length ? `\n    ${r.rejets.slice(0, 8).join("\n    ")}${r.rejets.length > 8 ? `\n    … +${r.rejets.length - 8}` : ""}` : "")
    ),
  ];
  fs.writeFileSync(path.resolve(process.argv[i + 1]), lignes.join("\n"));
}
console.log(index.modules.map((m) => `${m.label} : ${m.total} (${m.qcm} QCM, ${m.exercice} exercices, ${m.sujets} sujets)`).join("\n"));
