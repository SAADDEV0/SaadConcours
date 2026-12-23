// Contrôle du générateur du TAFEM : recalcule la réponse de chaque modèle par une
// autre voie (essai de toutes les valeurs quand c'est possible) et vérifie les tirages.
//   node scripts/tafem/tester.mjs
import fs from "node:fs";
import { MODELES, genererProbleme, nb } from "../../lib/tafemProblemes.js";
import { compterStock, construireTest, maximum, noter, versHash, depuisHash } from "../../lib/tafemTirage.js";
import { typesDe, EPREUVES, DUREES } from "../../lib/tafem.js";

const D = new URL("../../public/data/tafem/", import.meta.url);
const lire = (f) => JSON.parse(fs.readFileSync(new URL(f, D), "utf8"));
let ko = 0;
const verifier = (ok, msg) => { if (!ok && ko++ < 20) console.error("KO", msg); };
const seul = (a, b, f) => { const l = []; for (let x = a; x <= b; x++) if (f(x)) l.push(x); return l.length === 1 ? l[0] : `${l.length} solutions`; };
const min = (f) => { let x = 1; while (!f(x)) x++; return x; };
const h = (m) => `${Math.floor(m / 60)} h${m % 60 ? ` ${String(m % 60).padStart(2, "0")}` : ""}`;

const ATTENDU = {
  "ens-aucun": (d) => seul(0, d.total, (x) => d.a - d.commun + (d.b - d.commun) + d.commun + x === d.total),
  "ens-un-seul": (d) => d.a - d.commun + d.b - d.commun,
  "ens-minimum": (d) => { let m = 100; for (let c = 0; c <= Math.min(d.a, d.b); c++) if (d.a + d.b - c <= 100) m = Math.min(m, c); return m; },
  "ens-tableau": (d) => d.garcons - (d.boursiers - d.fb),
  "pct-successifs": (d) => { let v = 100; v += (v * d.h) / 100; v -= (v * d.b) / 100; return `${nb(v)} %`; },
  "pct-depart": (d) => `${nb(seul(1, 3000, (x) => Math.abs(x - (x * d.p) / 100 - d.solde) < 1e-9))} DH`,
  "pct-reste": (d) => `${nb(((1000 - d.a * 10) * d.b) / 1000)} %`,
  "pct-interet": (d) => `${seul(1, 20, (t) => Math.abs((d.capital * t * d.jours) / 36000 - d.interet) < 1e-6)} %`,
  "part-bouteille": (d) => `${seul(1, 400, (x) => x % d.n === 0 && x - x / d.n === d.reste)} litres`,
  "part-proportion": (d) => `${nb((d.total * d.b) / (d.a + d.b))} DH`,
  "part-fractions": (d) => `${nb(seul(1, 40000, (x) => Math.abs(x - x / d.x - x / d.y - d.reste) < 1e-6))} DH`,
  "part-machines": (d) => nb((d.q / (d.m * d.j)) * (d.m / 2) * (d.j / 2)),
  "moy-manquante": (d) => seul(0, 20, (x) => (d.notes.reduce((a, b) => a + b, 0) + x) / d.n === d.moy),
  "moy-ecart": (d) => `${seul(1, 120, (x) => (x + x - d.e) / 2 === d.moy)} ans`,
  "mul-consecutifs": (d) => seul(1, 400, (x) => { let s = 0; for (let i = 0; i < d.k; i++) s += x - i; return s === d.s; }),
  "mul-rangee": (d) => `la ${Math.ceil(d.siege / d.p)}e`,
  "mul-ppcm": (d) => h(d.dep + min((x) => x % d.a === 0 && x % d.b === 0)),
  "mul-reste": (d) => seul(1, 900, (x) => Math.floor(x / d.d) === d.q && x % d.d === d.reste),
  "vit-travail": (d) => `${seul(1, 60, (t) => Math.abs(t / d.a + t / d.b - 1) < 1e-9)} heures`,
  "vit-croisement": (d) => { const t = seul(1, 24, (x) => x * d.v1 + x * d.v2 === d.dist); return `${t} heure${t > 1 ? "s" : ""}`; },
  "vit-poursuite": (d) => { const t = seul(1, 24, (x) => d.avance + d.v * x === (d.v + d.e) * x); return `${t} heure${t > 1 ? "s" : ""}`; },
  "vit-horaire": (d) => `${d.arrivee - d.lever - d.prep - d.dej} minutes`,
  "equ-age": (d) => `${seul(d.passe + 1, 200, (x) => x + d.futur === d.k * (x - d.passe))} ans`,
  "equ-tetes": (d) => seul(0, d.tetes, (l) => 4 * l + 2 * (d.tetes - l) === d.pattes),
  "equ-magasins": (d) => `${nb(seul(1, 2000, (x) => { let v = x; for (let i = 0; i < d.n; i++) { v -= v / 2 + d.p; if (v < 0) return false; } return Math.abs(v) < 1e-9; }))} DH`,
  "equ-cadeau": (d) => { const n = seul(d.k + 1, 100, (x) => x * d.p === (x - d.k) * d.q); return `${nb(n * d.p)} DH`; },
  "sui-ecarts": ({ s }) => { const e = s.slice(1).map((x, i) => x - s[i]); return s[4] + e[3] + (e[3] - e[2]); },
  "sui-double": ({ s }) => 2 * s[4] + (s[1] - 2 * s[0]),
  "sui-alternee": ({ s }) => s[4] + (s[2] - s[0]),
  "sui-croisement": null, // contrôlé à part : une seule proposition est un carré multiple de m
  "int-echelle": (d) => `${d.l / (d.n - 1)} cm`,
  "int-cloture": (d) => { const p = new Set(); let x = 0, y = 0; for (const [dx, dy, n] of [[1, 0, d.a], [0, 1, d.b], [-1, 0, d.a], [0, -1, d.b]]) for (let i = 0; i < n; i += d.e) { p.add(`${x},${y}`); x += dx * d.e; y += dy * d.e; } return p.size; },
  "int-escargot": (d) => { let pos = 0, j = 0; for (;;) { j++; pos += d.m; if (pos >= d.h) return `${j} jours`; pos -= d.desc; } },
  "int-tournoi": (d) => { let n = d.n, m = 0; while (n > 1) { m += Math.floor(n / 2); n = Math.ceil(n / 2); } return m; },
};
const rnd = (s) => () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646;
for (const m of MODELES) {
  verifier(m.id in ATTENDU, `${m.id} sans contrôle`);
  for (let g = 1; g <= 1500; g++) {
    const q = genererProbleme(m, rnd(g * 7919), g);
    const rep = q.options[q.bonne];
    verifier(q.options.length === 4 && new Set(q.options).size === 4, `${m.id} options ${q.options}`);
    verifier(!/NaN|undefined|Infinity|\d\.\d/.test(JSON.stringify(q)), `${m.id} texte ${JSON.stringify(q)}`);
    if (m.id === "sui-croisement") {
      const bons = q.options.map((o) => Number(o.replace(/\D/g, ""))).filter((x) => Number.isInteger(Math.sqrt(x)) && x % q.d.m === 0);
      verifier(bons.length === 1 && nb(bons[0]) === rep, `${m.id} ${q.options} m=${q.d.m}`);
    } else {
      const a = ATTENDU[m.id](q.d);
      verifier((typeof a === "number" ? nb(a) : a) === rep, `${m.id} attendu ${a}, rendu ${rep} : ${q.enonce}`);
    }
  }
}

const { questions: banque } = lire("banque.json");
const { textes } = lire("textes.json");
// La même question tombée deux années ne doit pas revenir dans un même test.
const sansReprise = (qs) => {
  const g = qs.map((q) => q.groupe).filter(Boolean);
  return new Set(g).size === g.length;
};
const stock = compterStock(banque);
for (let g = 1; g <= 300; g++) {
  const t = construireTest({ mode: "complet", graine: g }, { banque, textes });
  const qs = t.flatMap((e) => e.questions || []);
  verifier(qs.length === 100, `test complet : ${qs.length} questions`);
  verifier(new Set(qs.map((q) => q.id)).size === 100, `test complet ${g} : doublon`);
  verifier(sansReprise(qs), `test complet ${g} : la même question deux fois`);
  verifier(JSON.stringify(t) === JSON.stringify(construireTest({ mode: "complet", graine: g }, { banque, textes })), "tirage non reproductible");
  verifier(noter(qs, Object.fromEntries(qs.map((q) => [q.id, q.bonne]))).points === 300, "score parfait ≠ 300");
}
const mini = [];
for (const e of EPREUVES.slice(1)) for (const ty of [null, ...typesDe(e.key).map((t) => t.key)]) for (const origine of ["tout", "reel", "inedit"]) {
  const q = construireTest({ mode: "epreuve", epreuve: e.key, types: ty ? [ty] : [], nombre: 40, origine, graine: 5 }, { banque, textes })[0].questions;
  verifier(q.length > 0 && (!ty || q.every((x) => x.type === ty)), `${e.key} ${ty} ${origine} : ${q.length}`);
  verifier(new Set(q.map((x) => x.id)).size === q.length, `${e.key} ${ty} doublon`);
  const attendu = Math.min(40, maximum({ epreuve: e.key, types: ty ? [ty] : [], origine }, stock));
  for (let g = 1; g <= 25; g++) {
    const l = construireTest({ mode: "epreuve", epreuve: e.key, types: ty ? [ty] : [], nombre: 40, origine, graine: g }, { banque, textes })[0].questions;
    verifier(sansReprise(l), `${e.key} ${ty} ${origine} : la même question deux fois`);
    verifier(l.length === attendu, `${e.key} ${ty} ${origine} : ${l.length} questions, ${attendu} annoncées`);
  }
  if (q.length < 10) mini.push(`${ty}/${origine}:${q.length}`);
}
for (const origine of ["tout", "reel", "inedit"]) for (const nombre of [10, 20]) for (let g = 1; g <= 50; g++) {
  const [a, b] = construireTest({ mode: "epreuve", epreuve: "memorisation", nombre, origine, graine: g }, { textes });
  verifier(a.lecture.length === nombre / 10 && b.questions.length === nombre, `mémorisation ${origine} ${nombre}`);
  verifier(origine === "tout" || a.lecture.every((t) => !!t.annee === (origine === "reel")), `mémorisation, origine ${origine}`);
}
for (const f of fs.readdirSync(D).filter((x) => /^sujet-\d{4}\.json$/.test(x))) {
  const sujet = lire(f);
  const s = construireTest({ mode: "sujet", annee: sujet.annee, graine: 1 }, { sujet });
  const memo = sujet.questions.some((q) => q.epreuve === "memorisation");
  verifier(memo ? s[0].lecture?.length === 2 && s[0].lecture.every((t) => t.paragraphes.length >= 4) : s.length === 3 && s.every((e) => e.questions.length), `textes ${sujet.annee}`);
  verifier(s.flatMap((e) => e.questions || []).length === 100 - (sujet.manquantes?.length || 0), `sujet ${sujet.annee}`);
  // Tout juste = le maximum affiché, même avec des questions neutralisées.
  const parfait = noter(sujet.questions, Object.fromEntries(sujet.questions.map((q) => [q.id, q.bonne ?? 0])));
  verifier(parfait.points === parfait.max && parfait.justes === parfait.total, `maximum ${sujet.annee} : ${parfait.points} / ${parfait.max}`);
  const d = DUREES.find((x) => x.annee === sujet.annee);
  verifier(d && (!memo || `${s[0].minutes} + ${s[1].minutes}` === d.memo) && s.slice(memo ? 2 : 0).every((e) => e.minutes === d[e.epreuve]), `durées ${sujet.annee}`);
}
const reg = { mode: "epreuve", epreuve: "francais", types: ["accords", "syntaxe"], nombre: 30, origine: "reel", chrono: false, graine: 99 };
verifier(JSON.stringify(depuisHash(versHash(reg))) === JSON.stringify(reg), `lien : ${versHash(reg)}`);
const res = noter([{ id: 1, bonne: 0, epreuve: "x", type: "y" }, { id: 2, bonne: 1, epreuve: "x", type: "y" }, { id: 3, bonne: 1, epreuve: "x", type: "y" }], { 1: 0, 2: 3 });
verifier(res.points === 2 && res.justes === 1 && res.fausses === 1 && res.vides === 1, "barème");
console.log(`${MODELES.length} modèles × 1500 tirages, 300 tests complets. Moins de 10 questions : ${mini.join(" ") || "aucun"}`);
console.log(ko ? `${ko} erreur(s)` : "Tout est juste.");
process.exit(ko ? 1 : 0);
