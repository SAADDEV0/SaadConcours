"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { renderMathWhenReady } from "../../_shared/mathMarkdown";
import { rng, melanger, rendu, marquerTableaux, nomFichier, virgule, mmss } from "../../_shared/genCommun";
import { Icon } from "../../_shared/icons";
import { buildConcoursPdf } from "../../_shared/concoursPdf";
import { coursCategoryInfo } from "../../../lib/coursTaxonomy";

// Examen blanc des cours (voir page.js), partagé par les espaces Licence
// (/cours/examen-blanc), Droit (/droit/examen-blanc) et Prépa
// (/prepa/<option>/examen-blanc) : chaque page passe `espace` (ESPACES plus bas),
// qui dit sa banque (scripts/banque-licence.mjs) et ses filtres. Même principe que le générateur de
// concours : tirage à graine, l'URL (?m=…&ch=…&s=…) redonne le même examen
// (?m=… seul présélectionne le module). Trois étapes : le module (semestre,
// parcours, recherche), le programme (tout le module ou des chapitres), l'épreuve.
// Les exercices sont notés par l'étudiant après la correction, et chaque
// erreur renvoie au chapitre du cours à revoir.

const SEMESTRES = ["S1", "S2", "S3", "S4", "S5", "S6"];
// Un espace : sa banque (public/data/<banque>/), son titre, ses semestres
// (aucun : une seule liste) et son second filtre (`cle` = champ du module dans
// index.json, `groupes` = titres des groupes, dans l'ordre). `stockage` : clés
// du navigateur (sc_<stockage>_sem…), celles de la Licence gardées telles quelles.
const ESPACES = {
  licence: {
    banque: "banque-licence",
    titre: "Examen blanc Licence",
    semestres: SEMESTRES,
    stockage: "exb",
    filtre: {
      cle: "parcours",
      label: "Parcours",
      options: [
        { v: "tous", label: "Tous" },
        { v: "economie", label: "Économie" },
        { v: "gestion", label: "Gestion" },
      ],
      groupes: { "": "Tronc commun", economie: "Parcours Économie", gestion: "Parcours Gestion" },
    },
  },
  droit: {
    banque: "banque-droit",
    titre: "Examen blanc Droit",
    semestres: SEMESTRES,
    stockage: "exb_droit",
    filtre: {
      cle: "langue",
      label: "Langue",
      options: [
        { v: "tous", label: "Les deux" },
        { v: "fr", label: "Français" },
        { v: "ar", label: "العربية" },
      ],
      groupes: { fr: "En français", ar: "بالعربية" },
    },
  },
  "prepa-ect": { banque: "banque-prepa-ect", titre: "Examen blanc Prépa ECT", niveau: "Prépa ECT", semestres: [], stockage: "exb_ect", filtre: null },
  "prepa-ecs": { banque: "banque-prepa-ecs", titre: "Examen blanc Prépa ECS", niveau: "Prépa ECS", semestres: [], stockage: "exb_ecs", filtre: null },
};
const FORMATS = [
  { v: "type", label: "Examen type", icone: "file-pen", aide: "Comme le jour de l'examen" },
  { v: "qcm", label: "QCM", icone: "check-circle", aide: "Questions de cours" },
  { v: "exercice", label: "Exercices", icone: "pen", aide: "Cas pratiques corrigés" },
];
const NB_QCM = [10, 20, 30, 40];
const NB_EX = [1, 2, 3];
const BAREMES = [
  { v: "0", label: "Sans pénalité" },
  { v: "0.25", label: "−0,25 par erreur" },
  { v: "0.5", label: "−0,5 par erreur" },
];
// Auto-correction d'un exercice : la part des points que l'étudiant s'accorde.
const AUTO = [
  { v: 1, label: "Tout juste" },
  { v: 0.75, label: "Presque tout" },
  { v: 0.5, label: "À moitié" },
  { v: 0, label: "Raté" },
];
const LETTRES = "abcdefgh";
const pluriel = (n, mot) => `${n} ${mot}${n > 1 ? "s" : ""}`;
const sansAccents = (s) =>
  s
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase();

// Composition et barème sur 20. Matière de calcul (scripts/banque-licence.mjs,
// champ calcul) : les exercices pèsent le plus, comme à l'examen ; sinon surtout des QCM.
function composition(format, n, mod) {
  if (format === "qcm") return { qcm: n, ex: 0, ptsQcm: 20, ptsEx: 0, minutes: Math.round(n * 1.5) };
  if (format === "exercice") return { qcm: 0, ex: n, ptsQcm: 0, ptsEx: 20, minutes: n * 30 };
  return mod?.calcul ? { qcm: 10, ex: 2, ptsQcm: 6, ptsEx: 14, minutes: 90 } : { qcm: 20, ex: 1, ptsQcm: 12, ptsEx: 8, minutes: 90 };
}

const compoTexte = (c, { points = true } = {}) =>
  [
    c.qcm && `${c.qcm} QCM${points && c.ptsEx ? ` (${c.ptsQcm} pts)` : ""}`,
    c.ex && `${pluriel(c.ex, "exercice")}${points && c.ptsQcm ? ` (${c.ptsEx} pts)` : ""}`,
  ]
    .filter(Boolean)
    .join(" + ");

// Tirage : les chapitres à tour de rôle (ordre mélangé), pour couvrir tout le
// programme choisi ; les propositions de chaque QCM sont mélangées (dans les
// cours, la bonne réponse est souvent la b), sauf celles qui se renvoient l'une à l'autre.
function tirer(questions, { chaps, qcm, ex, seed }) {
  const rand = rng(seed);
  const garder = new Set(chaps);
  const piocher = (type, n) => {
    const parChap = new Map();
    for (const q of questions) {
      if (q.type !== type || !garder.has(q.chap)) continue;
      parChap.set(q.chap, [...(parChap.get(q.chap) || []), q]);
    }
    const pools = melanger([...parChap.keys()], rand).map((c) => melanger(parChap.get(c), rand));
    const out = [];
    while (out.length < n && pools.some((p) => p.length)) {
      for (const p of pools) if (p.length && out.length < n) out.push(p.pop());
    }
    return out.sort((a, b) => a.chap - b.chap);
  };
  const qcms = piocher("qcm", qcm).map((q) => {
    const idx = q.choix.map((_, i) => i);
    const ordre = q.fixe ? idx : melanger(idx, rand);
    const bonne = LETTRES[ordre.indexOf(q.bonne)];
    return {
      ...q,
      enonce: `${q.q}\n\n${ordre.map((k, i) => `- **${LETTRES[i]})** ${q.choix[k]}`).join("\n")}`,
      reponses: [bonne],
      corrige: `**Réponse ${bonne})** ${q.choix[q.bonne]}${q.explication ? `\n\n${q.explication}` : ""}`,
    };
  });
  return { qcm: qcms, ex: piocher("exercice", ex) };
}

// Lien partagé (?m=…&s=…) : l'examen à refaire. ?m=… seul : module présélectionné.
function lireUrl(modules) {
  if (typeof window === "undefined") return null;
  const p = new URLSearchParams(window.location.search);
  const mod = modules.find((m) => m.slug === p.get("m"));
  if (!mod) return null;
  const tous = mod.chapitres.map((c) => c.n);
  const ch = (p.get("ch") || "")
    .split(",")
    .map(Number)
    .filter((n) => tous.includes(n));
  const s = Number(p.get("s"));
  // Sans graine : lien depuis un cours (module, et chapitres d'un partiel).
  if (!s) return { mod: mod.slug, chaps: ch };
  const format = FORMATS.some((f) => f.v === p.get("f")) ? p.get("f") : "type";
  const n = Number(p.get("n"));
  const nOk = format === "exercice" ? (NB_EX.includes(n) ? n : 2) : NB_QCM.includes(n) ? n : 20;
  return {
    mod: mod.slug,
    chaps: ch.length ? ch : tous,
    format,
    n: nOk,
    bareme: BAREMES.some((b) => b.v === p.get("b")) ? p.get("b") : "0",
    chrono: p.get("c") === "1",
    seed: s,
  };
}

const listeChaps = (chaps, mod) =>
  chaps.length === mod.chapitres.length ? "tout le module" : `${chaps.length > 1 ? "chapitres" : "chapitre"} ${[...chaps].sort((a, b) => a - b).join(", ")}`;

// Teinte douce de la matière (lib/coursTaxonomy.js) pour le point de couleur d'une carte.
const teinte = (m) => coursCategoryInfo(m.categorie)?.hue ?? 220;

function Etape({ n, titre, aide, children, id }) {
  return (
    <section className="exb-etape" aria-labelledby={id}>
      <header className="exb-etape-head">
        <span className="exb-etape-n" aria-hidden="true">
          {n}
        </span>
        <div>
          <h2 id={id} className="exb-etape-titre">
            {titre}
          </h2>
          {aide && <p className="exb-etape-aide">{aide}</p>}
        </div>
      </header>
      {children}
    </section>
  );
}

export default function ExamenClient({ modules, espace = "licence" }) {
  const cfg = ESPACES[espace] || ESPACES.licence;
  const semestres = cfg.semestres;
  const filtre = cfg.filtre;
  // Semestre du module, ou le niveau pour un espace sans semestres (prépa).
  const etiquette = (m) => m?.semestre || cfg.niveau || "";
  // Cours en arabe (Droit) : énoncés et corrections de droite à gauche.
  const dirDe = (m) => (m?.langue === "ar" ? "rtl" : undefined);
  const [sem, setSem] = useState(semestres[0] || "");
  const [parc, setParc] = useState("tous");
  const [recherche, setRecherche] = useState("");
  const [modSlug, setModSlug] = useState("");
  const mod = modules.find((m) => m.slug === modSlug);
  const [modeChap, setModeChap] = useState("tout"); // "tout" | "choix"
  const [chaps, setChaps] = useState([]);
  const [format, setFormat] = useState("type");
  const [n, setN] = useState(20);
  const [bareme, setBareme] = useState("0");
  const [chrono, setChrono] = useState(false);
  const [maintenant, setMaintenant] = useState(0);
  const [sujet, setSujet] = useState(null); // { qcm, ex, reglages, compo, debut }
  const [chargement, setChargement] = useState(false);
  const [erreur, setErreur] = useState("");
  const [choix, setChoix] = useState({}); // id QCM → lettre cochée
  const [auto, setAuto] = useState({}); // id exercice → part des points (0 à 1)
  const [fini, setFini] = useState(false);
  const [copie, setCopie] = useState(false);
  const [pdfOuvert, setPdfOuvert] = useState(false);
  const [nom, setNom] = useState(() => {
    try {
      return typeof window === "undefined" ? "" : localStorage.getItem("sc_gen_nom") || "";
    } catch {
      return "";
    }
  });
  const [avecCorr, setAvecCorr] = useState(true);
  const [pdfEtat, setPdfEtat] = useState("");
  const nomRef = useRef(null);
  const banques = useRef({});
  const zone = useRef(null);
  const etape2 = useRef(null);
  // La liste des modules ne change pas (page statique) : lue par generer() sans en dépendre.
  const modulesRef = useRef(modules);
  const [defilement, setDefilement] = useState(null); // { block } : aller à l'étape 2 après le rendu

  useEffect(() => {
    if (!defilement) return;
    const t = setTimeout(() => etape2.current?.scrollIntoView({ behavior: "smooth", block: defilement.block }), 80);
    return () => clearTimeout(t);
  }, [defilement]);

  const memoriser = (cle, val) => {
    try {
      localStorage.setItem(cle, val);
    } catch {
      /* stockage refusé : le choix vaut pour cette visite */
    }
  };
  const changerSem = (s) => {
    setSem(s);
    setRecherche("");
    memoriser(`sc_${cfg.stockage}_sem`, s);
  };
  const changerParc = (p) => {
    setParc(p);
    memoriser(`sc_${cfg.stockage}_parc`, p);
  };
  // `partiel` : chapitres déjà cochés (lien « examen blanc des chapitres 1 à N » d'un cours).
  const choisirModule = (slug, { defiler = "nearest", partiel = [] } = {}) => {
    const m = modulesRef.current.find((x) => x.slug === slug);
    if (!m) return;
    const tout = !partiel.length || partiel.length === m.chapitres.length;
    setModSlug(slug);
    setSem(m.semestre);
    setChaps(tout ? m.chapitres.map((c) => c.n) : partiel);
    setModeChap(tout ? "tout" : "choix");
    setErreur("");
    // Le défilement attend que l'étape 2 soit affichée (effet plus bas).
    if (defiler) setDefilement({ block: defiler });
  };
  const basculerChap = (c) => setChaps((l) => (l.includes(c) ? l.filter((x) => x !== c) : [...l, c].sort((a, b) => a - b)));
  // Partiel : on part d'une liste vide, l'étudiant coche les chapitres de son partiel.
  const changerModeChap = (v) => {
    if (v === modeChap || !mod) return;
    setModeChap(v);
    setChaps(v === "tout" ? mod.chapitres.map((c) => c.n) : []);
  };

  // Pas de useCallback : le compilateur React ne garde pas la mémoïsation ici
  // (trop de setters) ; generer() n'est appelée qu'au clic et au premier rendu.
  const generer = async (reglages) => {
    setErreur("");
    setChargement(true);
    try {
      if (!banques.current[reglages.mod]) {
        const r = await fetch(`/data/${cfg.banque}/${reglages.mod}.json`);
        if (!r.ok) throw new Error(String(r.status));
        banques.current[reglages.mod] = await r.json();
      }
      const m = modulesRef.current.find((x) => x.slug === reglages.mod);
      setModSlug(reglages.mod);
      setSem(m.semestre);
      setChaps(reglages.chaps);
      setModeChap(reglages.chaps.length === m.chapitres.length ? "tout" : "choix");
      setFormat(reglages.format);
      setN(reglages.n);
      setBareme(reglages.bareme);
      setChrono(reglages.chrono);
      const compo = composition(reglages.format, reglages.n, m);
      const res = tirer(banques.current[reglages.mod], { chaps: reglages.chaps, qcm: compo.qcm, ex: compo.ex, seed: reglages.seed });
      if (!res.qcm.length && !res.ex.length) {
        setErreur("Aucune question pour ces chapitres : coche d'autres chapitres ou un autre type d'épreuve.");
        setSujet(null);
      } else {
        setSujet({ ...res, reglages, compo, debut: Date.now() });
        setChoix({});
        setAuto({});
        setFini(false);
        const p = new URLSearchParams({ m: reglages.mod });
        if (reglages.chaps.length !== m.chapitres.length) p.set("ch", reglages.chaps.join(","));
        p.set("f", reglages.format);
        p.set("n", String(reglages.n));
        p.set("b", reglages.bareme);
        p.set("c", reglages.chrono ? "1" : "0");
        p.set("s", String(reglages.seed));
        window.history.replaceState(null, "", `?${p}`);
        requestAnimationFrame(() => zone.current?.scrollIntoView({ behavior: "smooth", block: "start" }));
      }
    } catch {
      setErreur("Impossible de charger les questions. Vérifie ta connexion et réessaie.");
    } finally {
      setChargement(false);
    }
  };

  // Au chargement : lien partagé (même examen) ou module présélectionné, sinon
  // le semestre et le parcours de la dernière visite.
  useEffect(() => {
    const r = lireUrl(modulesRef.current);
    Promise.resolve().then(() => {
      if (r?.seed) return generer(r);
      // Arrivée depuis un cours : le module est choisi, on montre directement le programme.
      if (r) return choisirModule(r.mod, { defiler: "start", partiel: r.chaps });
      try {
        const s = localStorage.getItem(`sc_${cfg.stockage}_sem`);
        const p = localStorage.getItem(`sc_${cfg.stockage}_parc`);
        if (semestres.includes(s)) setSem(s);
        if (filtre?.options.some((x) => x.v === p)) setParc(p);
      } catch {
        /* stockage refusé */
      }
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const lancer = () => {
    if (!mod) return setErreur("Choisis d'abord ton module.");
    if (!chaps.length) return setErreur("Coche au moins un chapitre.");
    generer({ mod: mod.slug, chaps, format, n, bareme, chrono, seed: Math.floor(Math.random() * 2 ** 31) + 1 });
  };

  // Modules affichés : ceux du semestre (et du parcours), rangés en groupes ;
  // une recherche porte sur tous les semestres.
  const parSemestre = useMemo(() => {
    const g = {};
    for (const m of modules) (g[m.semestre] ||= []).push(m);
    return g;
  }, [modules]);
  // Second filtre (parcours de la Licence, langue du Droit) : seulement s'il départage des modules.
  const cle = filtre?.cle;
  const aParcours = Boolean(cle) && (parSemestre[sem] || []).some((m) => m[cle]);
  const groupes = useMemo(() => {
    const q = sansAccents(recherche.trim());
    if (q) {
      const trouves = modules.filter((m) => sansAccents(m.label).includes(q));
      if (!semestres.length) return [["", trouves]].filter(([, l]) => l.length);
      return semestres.map((s) => [`Semestre ${s.slice(1)}`, trouves.filter((m) => m.semestre === s)]).filter(([, l]) => l.length);
    }
    const liste = (parSemestre[sem] || []).filter((m) => !cle || parc === "tous" || !m[cle] || m[cle] === parc);
    if (!cle || !liste.some((m) => m[cle])) return [["", liste]];
    return Object.entries(filtre.groupes)
      .map(([v, titre]) => [titre, liste.filter((m) => (m[cle] || "") === v)])
      .filter(([, l]) => l.length);
  }, [modules, parSemestre, sem, parc, recherche, semestres, cle, filtre]);

  const modSujet = sujet ? modules.find((m) => m.slug === sujet.reglages.mod) : null;
  const chapDe = (c) => {
    const ch = modSujet?.chapitres.find((x) => x.n === c);
    return ch ? { ...ch, href: `${modSujet.href}/${ch.slug}` } : null;
  };

  const blocs = useMemo(() => {
    if (!sujet) return null;
    return {
      qcm: sujet.qcm.map((q, i) => ({ ...q, n: i + 1, enonceHtml: rendu(q.enonce, { qcm: true }), corrigeHtml: rendu(q.corrige) })),
      ex: sujet.ex.map((q, i) => ({ ...q, n: i + 1, enonceHtml: rendu(q.enonce), corrigeHtml: rendu(q.corrige) })),
    };
  }, [sujet]);

  useEffect(() => {
    if (blocs && zone.current) renderMathWhenReady(zone.current);
  }, [blocs]);

  useEffect(() => {
    if (!blocs || !zone.current) return;
    return marquerTableaux(zone.current);
  }, [blocs]);

  // Une seule bonne réponse par QCM : cocher une proposition remplace la précédente.
  const cocher = (e) => {
    if (fini) return;
    const li = e.target.closest("li.qcm-opt");
    const carte = e.target.closest("[data-qid]");
    if (!li || !carte) return;
    const lettre = li.querySelector(".qcm-letter")?.textContent.trim().charAt(0).toLowerCase();
    if (!lettre) return;
    const id = carte.dataset.qid;
    setChoix((c) => ({ ...c, [id]: c[id] === lettre ? "" : lettre }));
  };

  useEffect(() => {
    if (!zone.current || !blocs) return;
    for (const carte of zone.current.querySelectorAll("[data-qid]")) {
      const q = blocs.qcm.find((x) => x.id === carte.dataset.qid);
      const coche = choix[carte.dataset.qid];
      for (const li of carte.querySelectorAll("li.qcm-opt")) {
        const l = li.querySelector(".qcm-letter")?.textContent.trim().charAt(0).toLowerCase();
        li.classList.toggle("is-picked", coche === l);
        li.classList.toggle("is-good", fini && !!q?.reponses.includes(l));
        li.classList.toggle("is-bad", fini && coche === l && !q?.reponses.includes(l));
      }
    }
  }, [choix, fini, blocs]);

  // Note sur 20 : partie QCM (+1 juste, − pénalité fausse, 0 sans réponse,
  // ramenée à ses points) + partie exercices (auto-correction). Bilan par
  // chapitre pour savoir quoi revoir dans le cours.
  const score = useMemo(() => {
    if (!blocs) return null;
    const { ptsQcm, ptsEx } = sujet.compo;
    const penalite = Number(sujet.reglages.bareme) || 0;
    const parChap = new Map();
    const noter = (chap, part) => {
      const c = parChap.get(chap) || { points: 0, total: 0 };
      c.points += part;
      c.total += 1;
      parChap.set(chap, c);
    };
    let justes = 0;
    let fausses = 0;
    let vides = 0;
    const rates = [];
    for (const q of blocs.qcm) {
      const c = choix[q.id];
      const etat = !c ? "vide" : q.reponses.includes(c) ? "juste" : "fausse";
      if (etat === "juste") justes++;
      else if (etat === "fausse") fausses++;
      else vides++;
      if (etat !== "juste") rates.push(q);
      noter(q.chap, etat === "juste" ? 1 : 0);
    }
    let exPoints = 0;
    let nonNotes = 0;
    for (const q of blocs.ex) {
      const a = auto[q.id];
      if (a === undefined) {
        nonNotes++;
        continue;
      }
      exPoints += a;
      noter(q.chap, a);
      if (a < 0.5) rates.push(q);
    }
    const nq = blocs.qcm.length;
    const ne = blocs.ex.length;
    const noteQcm = nq ? (Math.max(0, justes - penalite * fausses) / nq) * ptsQcm : 0;
    const noteEx = ne ? (exPoints / ne) * ptsEx : 0;
    return {
      justes,
      fausses,
      vides,
      noteQcm,
      noteEx,
      nonNotes,
      sur20: noteQcm + noteEx,
      rates,
      chapitres: [...parChap.entries()].map(([chap, c]) => ({ chap, ...c, taux: c.points / c.total })).sort((a, b) => a.taux - b.taux || a.chap - b.chap),
    };
  }, [blocs, choix, auto, sujet]);

  const terminer = () => {
    setFini(true);
    requestAnimationFrame(() => (zone.current?.querySelector(".exb-auto") || zone.current?.querySelector(".gen-score"))?.scrollIntoView({ behavior: "smooth", block: "center" }));
  };

  const fin = sujet?.reglages.chrono && !sujet.reglages.revision ? sujet.debut + sujet.compo.minutes * 60000 : 0;
  useEffect(() => {
    if (!fin || fini) return;
    const t = setInterval(() => {
      const now = Date.now();
      setMaintenant(now);
      if (now >= fin) {
        setFini(true);
        clearInterval(t);
      }
    }, 1000);
    return () => clearInterval(t);
  }, [fin, fini]);
  const restant = fin ? fin - (maintenant || sujet.debut) : 0;

  // Refaire mes erreurs : QCM ratés et exercices notés moins de la moitié (non partageable).
  const refaire = () => {
    const qcm = score.rates.filter((q) => q.type === "qcm");
    const ex = score.rates.filter((q) => q.type === "exercice");
    const deux = qcm.length && ex.length;
    const compo = {
      ...sujet.compo,
      qcm: qcm.length,
      ex: ex.length,
      ptsQcm: deux ? sujet.compo.ptsQcm : qcm.length ? 20 : 0,
      ptsEx: deux ? sujet.compo.ptsEx : ex.length ? 20 : 0,
    };
    setSujet({ qcm, ex, compo, reglages: { ...sujet.reglages, revision: true }, debut: Date.now() });
    setChoix({});
    setAuto({});
    setFini(false);
    requestAnimationFrame(() => zone.current?.scrollIntoView({ behavior: "smooth", block: "start" }));
  };

  const partager = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopie(true);
      setTimeout(() => setCopie(false), 2000);
    } catch {
      /* presse-papiers refusé : l'adresse reste dans la barre du navigateur */
    }
  };

  const ouvrirPdf = () => {
    setPdfOuvert((o) => !o);
    setPdfEtat("");
    requestAnimationFrame(() => nomRef.current?.focus());
  };

  const compoSujet = blocs ? compoTexte({ ...sujet.compo, qcm: blocs.qcm.length, ex: blocs.ex.length }) : "";

  // L'examen en Markdown pour le PDF (même moteur que les PDF des concours).
  const sujetMarkdown = () => {
    const en = [];
    const co = [];
    const { ptsQcm, ptsEx } = sujet.compo;
    if (blocs.qcm.length) {
      const titre = `## ${blocs.ex.length ? "Partie 1 — " : ""}QCM${blocs.ex.length ? ` (${ptsQcm} points)` : ""}`;
      en.push(titre, "", "*Une seule bonne réponse par question.*", "");
      co.push(titre, "");
      for (const q of blocs.qcm) {
        en.push(`### Question ${q.n}`, "", q.enonce, "");
        co.push(`### Question ${q.n}`, "", q.corrige, `*À revoir : chapitre ${q.chap} — ${chapDe(q.chap)?.titre || ""}*`, "");
      }
    }
    if (blocs.ex.length) {
      const titre = `## ${blocs.qcm.length ? "Partie 2 — " : ""}Exercices${blocs.qcm.length ? ` (${ptsEx} points)` : ""}`;
      en.push(titre, "");
      co.push(titre, "");
      for (const q of blocs.ex) {
        const t = `### Exercice ${q.n}${q.titre ? ` — ${q.titre}` : ""}`;
        en.push(t, "", q.enonce, "");
        co.push(t, "", q.corrige, "");
      }
    }
    // Le PDF n'a pas de liens : garder le texte seul (« [6. L'équilibre…](/cours/…) »).
    const sansLiens = (md) => md.replace(/\[([^\]]+)\]\((?:\/|#|https?:)[^)\s]*\)/g, "$1");
    return { enonce: sansLiens(en.join("\n")), corrige: avecCorr ? sansLiens(co.join("\n")) : "" };
  };

  const telecharger = async (e) => {
    e.preventDefault();
    const nm = nom.trim();
    if (!nm) return nomRef.current?.focus();
    memoriser("sc_gen_nom", nm);
    setPdfEtat("en-cours");
    try {
      const { enonce, corrige } = sujetMarkdown();
      const doc = await buildConcoursPdf({
        id: "",
        enonce_md: enonce,
        corrige_md: corrige || null,
        entete: {
          eyebrow: `Examen blanc · ${etiquette(modSujet)} · SaadConcours`,
          crumb: cfg.titre,
          titre: `Examen blanc — ${modSujet.label}`,
          page: `${nm} — Examen blanc ${modSujet.label}`,
          cellules: [
            ["Étudiant", nm],
            ["Module", `${modSujet.label} (${etiquette(modSujet)})`],
            ["Programme", listeChaps(sujet.reglages.chaps, modSujet)],
            ["Épreuve", compoSujet],
            ["Durée", `${sujet.compo.minutes} min`],
            ["Date", new Date().toLocaleDateString("fr-FR")],
          ],
        },
      });
      doc.save(nomFichier(nm, "Examen blanc"));
      setPdfEtat("");
      setPdfOuvert(false);
    } catch {
      setPdfEtat("erreur");
    }
  };

  const compoForm = composition(format, n, mod);
  const nbRepondues = Object.values(choix).filter(Boolean).length;
  const nbQuestionsChoisies = mod ? mod.chapitres.filter((c) => chaps.includes(c.n)).reduce((t, c) => ({ qcm: t.qcm + c.qcm, ex: t.ex + c.ex }), { qcm: 0, ex: 0 }) : null;

  return (
    <>
      <div className="exb-form">
        <Etape n={1} id="exb-e1" titre="Ton module" aide={semestres.length ? "Choisis ton semestre, puis le module de l'examen." : "Choisis le module de l'examen."}>
          <div className="exb-filtres">
            {semestres.length > 0 && (
              <div className="sp-seg" role="group" aria-label="Semestre">
                {semestres.map((s) => (
                  <button key={s} type="button" className={`sp-seg-btn${sem === s && !recherche ? " active" : ""}`} aria-pressed={sem === s && !recherche} onClick={() => changerSem(s)}>
                    {s}
                  </button>
                ))}
              </div>
            )}
            {aParcours && !recherche && (
              <div className="sp-seg exb-seg-parc" role="group" aria-label={filtre.label}>
                {filtre.options.map((p) => (
                  <button key={p.v} type="button" className={`sp-seg-btn${parc === p.v ? " active" : ""}`} aria-pressed={parc === p.v} onClick={() => changerParc(p.v)}>
                    {p.label}
                  </button>
                ))}
              </div>
            )}
            <label className="exb-recherche">
              <Icon name="search" size={16} />
              <input type="search" value={recherche} onChange={(e) => setRecherche(e.target.value)} placeholder="Chercher un module" aria-label="Chercher un module" />
            </label>
          </div>

          {groupes.length ? (
            groupes.map(([titre, liste]) => (
              <div key={titre || "tous"} className="exb-groupe">
                {titre && (
                  <h3 className="exb-groupe-titre" dir="auto">
                    {titre}
                  </h3>
                )}
                <ul className="exb-mods">
                  {liste.map((m) => {
                    const on = m.slug === modSlug;
                    return (
                      <li key={m.slug}>
                        <button type="button" className={`exb-mod${on ? " on" : ""}`} aria-pressed={on} onClick={() => choisirModule(m.slug)} style={{ "--h": teinte(m) }}>
                          <span className="exb-mod-dot" aria-hidden="true" />
                          <span className="exb-mod-body">
                            <span className="exb-mod-nom" dir="auto">
                              {m.label}
                            </span>
                            <span className="exb-mod-meta">
                              {pluriel(m.chapitres.length, "chapitre")} · {m.qcm + m.ex} questions
                            </span>
                          </span>
                          <span className="exb-mod-check" aria-hidden="true">
                            {on && <Icon name="check" size={14} />}
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))
          ) : (
            <p className="exb-vide">Aucun module ne correspond à « {recherche} ».</p>
          )}
        </Etape>

        <div ref={etape2} className="exb-suite">
          {mod ? (
            <>
              <Etape n={2} id="exb-e2" titre="Le programme" aide={`${mod.label} · ${etiquette(mod)}`}>
                <div className="sp-seg exb-seg-large" role="group" aria-label="Programme de l'examen">
                  <button type="button" className={`sp-seg-btn${modeChap === "tout" ? " active" : ""}`} aria-pressed={modeChap === "tout"} onClick={() => changerModeChap("tout")}>
                    Tout le module <span className="exb-seg-sous">final</span>
                  </button>
                  <button type="button" className={`sp-seg-btn${modeChap === "choix" ? " active" : ""}`} aria-pressed={modeChap === "choix"} onClick={() => changerModeChap("choix")}>
                    Choisir les chapitres <span className="exb-seg-sous">partiel</span>
                  </button>
                </div>
                {modeChap === "tout" ? (
                  <p className="exb-resume">
                    Les {mod.chapitres.length} chapitres du module : {mod.qcm} QCM et {mod.ex} exercices corrigés.
                  </p>
                ) : (
                  <>
                    <div className="exb-chaps-head">
                      <span>
                        {chaps.length} sur {mod.chapitres.length} chapitres
                        {nbQuestionsChoisies && chaps.length > 0 && ` · ${nbQuestionsChoisies.qcm} QCM, ${nbQuestionsChoisies.ex} exercices`}
                      </span>
                      <button type="button" className="gen-lien" onClick={() => setChaps(chaps.length ? [] : mod.chapitres.map((c) => c.n))}>
                        {chaps.length ? "Tout décocher" : "Tout cocher"}
                      </button>
                    </div>
                    <ul className="exb-chaps">
                      {mod.chapitres.map((c) => {
                        const on = chaps.includes(c.n);
                        return (
                          <li key={c.n}>
                            <button type="button" className={`exb-chap${on ? " on" : ""}`} aria-pressed={on} onClick={() => basculerChap(c.n)}>
                              <span className="exb-box" aria-hidden="true">
                                {on && <Icon name="check" size={12} />}
                              </span>
                              <span className="exb-chap-n">{c.n}</span>
                              <span className="exb-chap-titre" dir="auto">
                                {c.titre}
                              </span>
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                  </>
                )}
              </Etape>

              <Etape n={3} id="exb-e3" titre="L'épreuve" aide="Note sur 20, correction détaillée à la fin.">
                <div className="exb-formats" role="radiogroup" aria-label="Type d'épreuve">
                  {FORMATS.map((f) => {
                    const on = format === f.v;
                    const c = composition(f.v, f.v === "exercice" ? (format === "exercice" ? n : 2) : format === "qcm" ? n : 20, mod);
                    return (
                      <button
                        key={f.v}
                        type="button"
                        role="radio"
                        aria-checked={on}
                        className={`exb-format${on ? " on" : ""}`}
                        onClick={() => {
                          if (format === f.v) return;
                          setFormat(f.v);
                          setN(f.v === "exercice" ? 2 : 20);
                        }}
                      >
                        <span className="exb-format-ic">
                          <Icon name={f.icone} size={18} />
                        </span>
                        <span className="exb-format-nom">{f.label}</span>
                        <span className="exb-format-aide">{f.aide}</span>
                        <span className="exb-format-compo">
                          {f.v === "type" ? `${compoTexte(c)} · 1\u00a0h\u00a030` : f.v === "qcm" ? "10 à 40 questions" : "1 à 3 exercices"}
                        </span>
                      </button>
                    );
                  })}
                </div>

                <div className="exb-options">
                  {format !== "type" && (
                    <label className="exb-option">
                      <span>Longueur</span>
                      <select value={n} onChange={(e) => setN(Number(e.target.value))}>
                        {(format === "exercice" ? NB_EX : NB_QCM).map((x) => (
                          <option key={x} value={x}>
                            {format === "exercice" ? pluriel(x, "exercice") : `${x} questions`}
                          </option>
                        ))}
                      </select>
                    </label>
                  )}
                  {format !== "exercice" && (
                    <label className="exb-option">
                      <span>Barème des QCM</span>
                      <select value={bareme} onChange={(e) => setBareme(e.target.value)}>
                        {BAREMES.map((b) => (
                          <option key={b.v} value={b.v}>
                            {b.label}
                          </option>
                        ))}
                      </select>
                    </label>
                  )}
                  <label className="gen-check exb-chrono">
                    <input type="checkbox" checked={chrono} onChange={(e) => setChrono(e.target.checked)} />
                    Chrono : {compoForm.minutes} min
                  </label>
                </div>

                <div className="exb-go">
                  <p className="exb-go-resume">
                    <strong>{compoTexte(compoForm)}</strong>
                    <span>
                      {mod.label} · {modeChap === "tout" ? "tout le module" : chaps.length ? listeChaps(chaps, mod) : "aucun chapitre coché"} · note sur 20
                    </span>
                  </p>
                  <button type="button" className="sp-btn primary" onClick={lancer} disabled={chargement}>
                    <Icon name="dice" size={18} />
                    {chargement ? "Tirage…" : sujet ? "Générer un autre examen" : "Générer l'examen blanc"}
                  </button>
                </div>
                {erreur && <p className="gen-erreur">{erreur}</p>}
              </Etape>
            </>
          ) : (
            <p className="exb-attente">
              <Icon name="book" size={16} /> Choisis un module : le programme et l&apos;épreuve s&apos;afficheront ici.
            </p>
          )}
        </div>
      </div>

      {blocs && (
        <div className="sp-detail gen-sujet exb-sujet" ref={zone} onClick={cocher}>
          <div className="gen-head">
            <div>
              <h2>{sujet.reglages.revision ? "Mes erreurs à refaire" : `Examen blanc — ${modSujet.label}`}</h2>
              <p>
                {etiquette(modSujet)} · {listeChaps(sujet.reglages.chaps, modSujet)} · {compoSujet}
              </p>
            </div>
            <div className="gen-head-actions">
              <button type="button" className={`sp-btn${pdfOuvert ? " primary" : ""}`} onClick={ouvrirPdf} aria-expanded={pdfOuvert}>
                <Icon name="download" size={17} />
                Télécharger en PDF
              </button>
              {!sujet.reglages.revision && (
                <button type="button" className="sp-btn" onClick={partager}>
                  <Icon name={copie ? "check" : "link"} size={17} />
                  {copie ? "Lien copié" : "Copier le lien"}
                </button>
              )}
            </div>
          </div>

          {pdfOuvert && (
            <form className="gen-pdf cd-card" onSubmit={telecharger}>
              <label className="gen-field">
                <span className="gen-label">Ton nom</span>
                <input ref={nomRef} type="text" value={nom} onChange={(e) => setNom(e.target.value)} placeholder="Ex. : Salma Bennani" maxLength={60} autoComplete="name" required />
              </label>
              <p className="gen-pdf-aide">
                Ton nom est écrit en haut de l&apos;examen et sur chaque page. Le fichier s&apos;appellera : <strong>{nomFichier(nom.trim() || "Ton nom", "Examen blanc")}</strong>
              </p>
              <label className="gen-check">
                <input type="checkbox" checked={avecCorr} onChange={(e) => setAvecCorr(e.target.checked)} />
                Ajouter les corrections à la fin du PDF
              </label>
              <div className="gen-pdf-btns">
                <button type="submit" className="sp-btn primary" disabled={pdfEtat === "en-cours"}>
                  <Icon name="download" size={17} />
                  {pdfEtat === "en-cours" ? "Préparation du PDF…" : "Télécharger le PDF"}
                </button>
                <button type="button" className="sp-btn" onClick={() => setPdfOuvert(false)}>
                  Annuler
                </button>
              </div>
              {pdfEtat === "erreur" && <p className="gen-erreur">Le PDF n&apos;a pas pu être créé. Vérifie ta connexion et réessaie.</p>}
            </form>
          )}

          {blocs.qcm.length > 0 && (
            <>
              <h3 className="gen-partie">
                {blocs.ex.length ? "Partie 1 — " : ""}QCM{sujet.compo.ptsEx ? ` (${sujet.compo.ptsQcm} points)` : ""}
              </h3>
              <p className="gen-consigne">
                Une seule bonne réponse par question : clique dessus, puis termine pour voir ta note.
                {Number(sujet.reglages.bareme) > 0 && ` Une réponse fausse retire ${virgule(Number(sujet.reglages.bareme))} point, sans réponse : 0.`}
                {fin > 0 && ` Temps : ${sujet.compo.minutes} min pour tout l'examen.`}
              </p>
              {blocs.qcm.map((q) => {
                const ch = chapDe(q.chap);
                return (
                  <article key={q.id} className={`cd-card gen-q${fini ? " is-done" : ""}`} data-qid={q.id}>
                    <header className="gen-q-head">
                      <span className="gen-q-num">Question {q.n}</span>
                      {ch && (
                        <a className="gen-q-src" href={ch.href} target="_blank" rel="noopener">
                          Chapitre {ch.n} · <span dir="auto">{ch.titre}</span>
                        </a>
                      )}
                    </header>
                    <div className="enonce-content" dir={dirDe(modSujet)} dangerouslySetInnerHTML={{ __html: q.enonceHtml }} />
                    {fini && (
                      <details className="gen-corrige" open>
                        <summary>Correction</summary>
                        <div className="enonce-content" dir={dirDe(modSujet)} dangerouslySetInnerHTML={{ __html: q.corrigeHtml }} />
                      </details>
                    )}
                  </article>
                );
              })}
            </>
          )}

          {blocs.ex.length > 0 && (
            <>
              <h3 className="gen-partie">
                {blocs.qcm.length ? "Partie 2 — " : ""}Exercices{sujet.compo.ptsQcm ? ` (${sujet.compo.ptsEx} points)` : ""}
              </h3>
              <p className="gen-consigne">Réponds sur ta feuille. Quand tu as terminé, ouvre la correction et note-toi honnêtement : ta note sur 20 en tient compte.</p>
              {blocs.ex.map((q) => {
                const ch = chapDe(q.chap);
                const a = auto[q.id];
                return (
                  <article key={q.id} className="cd-card gen-ex">
                    <header className="gen-ex-head">
                      <div className="gen-ex-top">
                        <span className="gen-ex-num">Exercice {q.n}</span>
                        {q.titre && <span className="gen-ex-mod">{q.titre}</span>}
                        {sujet.compo.ptsEx > 0 && <span className="gen-pill">{virgule(sujet.compo.ptsEx / blocs.ex.length)} points</span>}
                      </div>
                      {ch && (
                        <a className="gen-q-src" href={ch.href} target="_blank" rel="noopener">
                          Chapitre {ch.n} · <span dir="auto">{ch.titre}</span>
                        </a>
                      )}
                    </header>
                    <section className="gen-ex-bloc gen-ex-data">
                      <div className="enonce-content" dir={dirDe(modSujet)} dangerouslySetInnerHTML={{ __html: q.enonceHtml }} />
                    </section>
                    <details className="gen-corrige gen-ex-corr" open={fini || undefined}>
                      <summary>{fini ? "Correction" : "Voir la correction"}</summary>
                      <div className="enonce-content" dir={dirDe(modSujet)} dangerouslySetInnerHTML={{ __html: q.corrigeHtml }} />
                    </details>
                    {fini && (
                      <div className="exb-auto" role="group" aria-label={`Ta note pour l'exercice ${q.n}`}>
                        <span className="exb-auto-q">Compare avec la correction : tu as réussi…</span>
                        <div className="exb-auto-btns">
                          {AUTO.map((o) => (
                            <button key={o.v} type="button" className={`sp-btn${a === o.v ? " primary" : ""}`} aria-pressed={a === o.v} onClick={() => setAuto((s) => ({ ...s, [q.id]: o.v }))}>
                              {o.label}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                  </article>
                );
              })}
            </>
          )}

          {fini && (
            <div className="gen-score cd-card">
              <div className="gen-note">
                <strong>{virgule(score.sur20)}</strong>
                <span>/ 20</span>
              </div>
              <div className="gen-note-detail">
                {blocs.qcm.length > 0 && (
                  <p>
                    QCM : <b>{virgule(score.noteQcm)}</b> / {sujet.compo.ptsQcm} — <b>{score.justes}</b> juste{score.justes > 1 ? "s" : ""} · <b>{score.fausses}</b> fausse
                    {score.fausses > 1 ? "s" : ""} · <b>{score.vides}</b> sans réponse
                  </p>
                )}
                {blocs.ex.length > 0 && (
                  <p>
                    Exercices : <b>{virgule(score.noteEx)}</b> / {sujet.compo.ptsEx}
                  </p>
                )}
                {score.nonNotes > 0 && (
                  <p className="gen-note-aide">
                    Note provisoire : {pluriel(score.nonNotes, "exercice")} pas encore noté{score.nonNotes > 1 ? "s" : ""}. Compare avec la correction et choisis ta note sous chaque
                    exercice.
                  </p>
                )}
                {fin > 0 && restant <= 0 && <p className="gen-note-aide">Temps écoulé : l&apos;examen s&apos;est terminé tout seul.</p>}
              </div>
              {score.chapitres.length > 0 && (
                <div className="exb-bilan">
                  {score.chapitres.some((c) => c.taux < 0.6) ? (
                    <>
                      <p className="exb-bilan-titre">À revoir dans le cours</p>
                      <ul className="exb-revoir">
                        {score.chapitres
                          .filter((c) => c.taux < 0.6)
                          .map((c) => {
                            const ch = chapDe(c.chap);
                            return (
                              <li key={c.chap}>
                                <a href={ch?.href} target="_blank" rel="noopener">
                                  <span className="exb-revoir-n">Ch. {c.chap}</span>
                                  <span className="exb-revoir-titre" dir="auto">
                                    {ch?.titre || `Chapitre ${c.chap}`}
                                  </span>
                                  <span className="exb-revoir-taux">{Math.round(c.taux * 100)} %</span>
                                  <Icon name="arrow-right" size={14} />
                                </a>
                              </li>
                            );
                          })}
                      </ul>
                    </>
                  ) : (
                    <p className="exb-bilan-titre">Aucun chapitre en dessous de 60 % : bravo.</p>
                  )}
                  {score.chapitres.some((c) => c.taux >= 0.6) && (
                    <p className="exb-bilan-ok">
                      <Icon name="check" size={14} /> Réussis :{" "}
                      {score.chapitres
                        .filter((c) => c.taux >= 0.6)
                        .sort((x, y) => x.chap - y.chap)
                        .map((c) => `ch. ${c.chap}`)
                        .join(", ")}
                    </p>
                  )}
                </div>
              )}
              <div className="gen-score-btns">
                {score.rates.length > 0 && (
                  <button type="button" className="sp-btn primary" onClick={refaire}>
                    <Icon name="refresh" size={18} />
                    Refaire mes erreurs ({score.rates.length})
                  </button>
                )}
                <button type="button" className={`sp-btn${score.rates.length ? "" : " primary"}`} onClick={lancer}>
                  <Icon name="dice" size={18} />
                  Nouvel examen blanc
                </button>
              </div>
              {modSujet.cahier && (
                <p className="exb-cahier">
                  Pour t&apos;entraîner encore : le <a href={modSujet.cahier.href}>{modSujet.cahier.titre.replace(/^Cahier de préparation\s*[—–-]\s*/, "cahier de préparation ")}</a>, avec des TD et des examens blancs
                  corrigés{modSujet.cahier.prix ? ` (${modSujet.cahier.prix} DH)` : ""}.
                </p>
              )}
            </div>
          )}

          {!fini && (
            <div className="gen-barre">
              {blocs.qcm.length > 0 && (
                <span className="gen-barre-n">
                  <b>{nbRepondues}</b> / {blocs.qcm.length} répondues
                </span>
              )}
              {fin > 0 && (
                <span className={`gen-chrono${restant < 5 * 60000 ? " is-urgent" : ""}`} role="timer" aria-live="off">
                  <Icon name="clock" size={16} />
                  {mmss(restant)}
                </span>
              )}
              <button type="button" className="sp-btn primary" onClick={terminer}>
                <Icon name="check-circle" size={18} />
                Terminer et voir ma note
              </button>
            </div>
          )}
        </div>
      )}
    </>
  );
}
