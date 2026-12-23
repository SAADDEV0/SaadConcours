// Tirage d'un test d'entraînement au TAFEM (app/tafem/generateur). Module pur :
// mêmes réglages et même graine → même test, ce qui permet de partager le lien.
//
// Un test est une suite d'étapes : { epreuve, lecture?: textes, questions?, minutes }.
// L'épreuve de mémorisation en compte deux, la lecture puis les questions.
import { DUREES, EPREUVES, epreuveParCle, typesDe } from "./tafem.js";
import { MODELES, genererProbleme } from "./tafemProblemes.js";

function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
function melanger(liste, r) {
  const a = [...liste];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(r() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// Origine des questions. `calcul` : problèmes à nombres variables, sans fin.
export const ORIGINES = [
  { v: "tout", label: "Toutes les questions" },
  { v: "reel", label: "Vrais sujets seulement" },
  { v: "inedit", label: "Questions inédites" },
];

// Temps conseillé par question, calculé sur les durées officielles de 2024.
export const minutesPour = (epreuve, n) => {
  const e = epreuveParCle(epreuve);
  return Math.max(3, Math.round((e.minutes / e.nb) * n));
};

export function tirerQuestions({ epreuve, types, nombre, origine = "tout" }, banque, r) {
  const permis = typesDe(epreuve).map((t) => t.key).filter((k) => !types?.length || types.includes(k));
  const ordre = melanger(permis, r);
  const reserve = {};
  for (const t of ordre) {
    const fixes = banque.filter((q) => q.epreuve === epreuve && q.type === t && (origine === "tout" || (origine === "reel") === !!q.annee));
    reserve[t] = {
      // Les vraies questions d'abord mêlées aux inédites, dans un ordre tiré au sort.
      fixes: melanger(fixes, r),
      modeles: origine === "reel" ? [] : melanger(MODELES.filter((m) => m.type === t), r),
      i: 0,
      tour: Math.floor(r() * 2),
    };
  }
  // `groupe` : la même question tombée plusieurs années (posé par construire.mjs).
  // Un test n'en garde qu'une ; les autres sont écartées de tous les types.
  const retirer = (g) => {
    if (g) for (const t of ordre) reserve[t].fixes = reserve[t].fixes.filter((q) => q.groupe !== g);
  };
  const out = [];
  // Un type après l'autre, pour un test varié ; un type épuisé est sauté.
  while (out.length < nombre) {
    let pris = 0;
    for (const t of ordre) {
      if (out.length >= nombre) break;
      const x = reserve[t];
      const calcul = x.modeles.length && (!x.fixes.length || x.tour++ % 2 === 0);
      if (calcul) out.push(genererProbleme(x.modeles[x.i++ % x.modeles.length], r, out.length));
      else if (x.fixes.length) {
        const q = x.fixes.pop();
        retirer(q.groupe);
        out.push(q);
      } else continue;
      pris++;
    }
    if (!pris) break;
  }
  return melanger(out, r);
}

// Combien de questions différentes chaque type peut donner, par origine. Calculé au build
// (app/tafem/generateur/page.js) ; les modèles à nombres variables sont sans fin.
export function compterStock(questions) {
  const vus = new Set(), stock = {};
  for (const q of questions)
    for (const o of ["tout", q.annee ? "reel" : "inedit"]) {
      const s = (stock[q.type] ||= { tout: 0, reel: 0, inedit: 0 });
      const cle = `${o} ${q.groupe}`;
      if (q.groupe && vus.has(cle)) continue;
      vus.add(cle);
      s[o]++;
    }
  return stock;
}
export function maximum({ epreuve, types, origine = "tout" }, stock) {
  const cles = typesDe(epreuve).map((t) => t.key).filter((k) => !types?.length || types.includes(k));
  if (origine !== "reel" && MODELES.some((m) => cles.includes(m.type))) return Infinity;
  return cles.reduce((n, k) => n + (stock[k]?.[origine] || 0), 0);
}

function etapesMemo(textes, r, nombre, { lecture, minutes }) {
  const choisis = melanger(textes, r).slice(0, nombre);
  return [
    { epreuve: "memorisation", lecture: choisis, minutes: lecture },
    { epreuve: "memorisation", questions: choisis.flatMap((t) => t.questions.map((q) => ({ ...q, texte: t.titre }))), minutes },
  ];
}

// Réglages : { mode: "epreuve" | "complet" | "sujet", epreuve, types, nombre, origine, annee, graine }
export function construireTest(reglages, { banque = [], textes = [], sujet = null }) {
  const r = rng(reglages.graine);
  if (reglages.mode === "sujet") {
    const durees = DUREES.find((d) => d.annee === reglages.annee);
    const [lecture, reponses] = durees.memo.split(" + ").map(Number);
    // Épreuve absente du livret retrouvé (la mémorisation de 2025) : ni texte ni questions.
    const connues = EPREUVES.filter((e) => sujet.questions.some((q) => q.epreuve === e.key));
    return [
      ...(sujet.lectures.length ? [{ epreuve: "memorisation", lecture: sujet.lectures.map((t) => ({ ...t, annee: sujet.annee })), minutes: lecture }] : []),
      ...connues.map((e) => ({
        epreuve: e.key,
        minutes: e.key === "memorisation" ? reponses : durees[e.key],
        questions: sujet.questions.filter((q) => q.epreuve === e.key).map((q) => ({ ...q, annee: sujet.annee })),
      })),
    ];
  }
  if (reglages.mode === "complet") {
    return EPREUVES.flatMap((e) =>
      e.key === "memorisation"
        ? etapesMemo(textes, r, 2, { lecture: e.lecture, minutes: e.minutes })
        : [{ epreuve: e.key, minutes: e.minutes, questions: tirerQuestions({ epreuve: e.key, nombre: e.nb }, banque, r) }],
    );
  }
  if (reglages.epreuve === "memorisation") {
    const n = reglages.nombre >= 20 ? 2 : 1;
    const { origine = "tout" } = reglages;
    const permis = textes.filter((t) => origine === "tout" || (origine === "reel") === !!t.annee);
    return etapesMemo(permis, r, n, { lecture: n * 7, minutes: n * 7 });
  }
  const questions = tirerQuestions(reglages, banque, r);
  return [{ epreuve: reglages.epreuve, minutes: minutesPour(reglages.epreuve, questions.length), questions }];
}

// Barème officiel : +3, −1, 0. Détail par épreuve et par type. Une question sans réponse
// sûre (`bonne: null`) est neutralisée : ni point, ni place dans le total ou le maximum.
export function noter(questions, reponses) {
  const vide = () => ({ justes: 0, fausses: 0, vides: 0, neutres: 0, total: 0, points: 0 });
  const global = vide(), parEpreuve = {}, parType = {};
  for (const q of questions) {
    const rep = reponses[q.id];
    const etat = q.bonne === null ? "neutres" : rep === undefined || rep === null ? "vides" : rep === q.bonne ? "justes" : "fausses";
    for (const s of [global, (parEpreuve[q.epreuve] ||= vide()), (parType[q.type] ||= vide())]) {
      s[etat]++;
      if (etat !== "neutres") s.total++;
      s.points += etat === "justes" ? 3 : etat === "fausses" ? -1 : 0;
    }
  }
  return { ...global, max: 3 * global.total, parEpreuve, parType };
}

// Réglages ⇄ fragment d'adresse (#…) : rien n'est envoyé au serveur, et Google ne
// voit qu'une seule adresse pour le générateur.
export function versHash(r) {
  const p = new URLSearchParams();
  p.set("e", r.mode === "epreuve" ? r.epreuve : r.mode === "sujet" ? String(r.annee) : "complet");
  if (r.mode === "epreuve") {
    if (r.types?.length) p.set("t", r.types.join("."));
    if (r.nombre) p.set("n", String(r.nombre));
    if (r.origine && r.origine !== "tout") p.set("o", r.origine);
  }
  if (r.mode === "epreuve" && r.immediat) p.set("i", "1");
  if (r.chrono === false) p.set("c", "0");
  if (r.graine) p.set("s", String(r.graine));
  return `#${p}`;
}
export function depuisHash(hash) {
  const p = new URLSearchParams(String(hash || "").replace(/^#/, ""));
  const e = p.get("e");
  if (!e) return null;
  const graine = Number(p.get("s")) || 0;
  const chrono = p.get("c") !== "0";
  if (e === "complet") return { mode: "complet", chrono, graine };
  if (/^20\d\d$/.test(e)) return { mode: "sujet", annee: Number(e), chrono, graine };
  if (!epreuveParCle(e)) return null;
  const cles = typesDe(e).map((t) => t.key);
  const n = Number(p.get("n"));
  return {
    mode: "epreuve",
    epreuve: e,
    types: (p.get("t") || "").split(".").filter((t) => cles.includes(t)),
    nombre: [10, 20, 30, 40].includes(n) ? n : 20,
    origine: ORIGINES.some((o) => o.v === p.get("o")) ? p.get("o") : "tout",
    ...(p.get("i") === "1" ? { immediat: true } : {}),
    chrono,
    graine,
  };
}
