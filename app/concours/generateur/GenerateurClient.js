"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { marked } from "marked";
import { formatQCM, markQcmOptions } from "../../_shared/concoursFormat";
import { renderMarkdownWithMath, renderMathWhenReady } from "../../_shared/mathMarkdown";
import { Icon } from "../../_shared/icons";
import { buildConcoursPdf } from "../../_shared/concoursPdf";

// Générateur de concours (voir page.js). Le tirage est déterministe pour une
// graine donnée : l'URL (?m=…&n=…&s=…) redonne exactement le même sujet, ce qui
// permet de le partager ou de le refaire.

const TYPES = [
  { v: "tout", label: "QCM + exercices" },
  { v: "qcm", label: "QCM seulement" },
  { v: "exercice", label: "Exercices seulement" },
];
const NOMBRES = [10, 20, 30, 40];
// Barème : ce qu'une réponse fausse retire (beaucoup de concours FSJES pénalisent).
const BAREMES = [
  { v: "0", label: "Sans pénalité" },
  { v: "0.25", label: "−0,25 par erreur" },
  { v: "0.5", label: "−0,5 par erreur" },
  { v: "1", label: "−1 par erreur" },
];
// Icône de chaque groupe de modules (scripts/banque-questions.mjs, champ groupe).
const ICONES_GROUPE = {
  "Comptabilité et finance": "calculator",
  "Gestion et management": "briefcase",
  Économie: "trend",
  "Méthodes quantitatives": "chart",
  Droit: "scale",
  "Culture générale": "globe",
};
// Temps conseillé : 1 min 30 par QCM, la durée de l'exercice (ou 25 min).
const dureeMin = (qcm, ex) => Math.max(5, Math.round(qcm.length * 1.5 + ex.reduce((n, q) => n + (q.points ? q.points * 6 : 25), 0)));
const virgule = (x) => String(Math.round(x * 100) / 100).replace(".", ",");
const mmss = (ms) => {
  const t = Math.max(0, Math.round(ms / 1000));
  return `${Math.floor(t / 60)}:${String(t % 60).padStart(2, "0")}`;
};
const NIVEAUX = [
  { v: "tous", label: "Tous les concours" },
  { v: "master", label: "Master" },
  { v: "licence_excellence", label: "Licence d'excellence" },
  { v: "cnaem", label: "CNAEM (prépa)" },
];

// Générateur pseudo-aléatoire à graine (mulberry32).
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

function melanger(list, rand) {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// Rendu d'un morceau d'énoncé ou de corrigé, comme sur la fiche d'un concours.
// formatQCM n'encadre les propositions qu'à partir de 5 questions dans le même
// texte : une question seule est marquée ici (toute ligne lettrée est une proposition).
function rendu(md, { qcm = false } = {}) {
  let src = formatQCM(md || "");
  if (qcm) src = src.replace(/^([ \t]*- \*\*[a-jA-J][).:]\*\*)/gm, "$1<!--c-->");
  const html = markQcmOptions(renderMarkdownWithMath(marked, src, { breaks: true })).replace(
    /<(\/?)h([1-6])(?=[\s>])/g,
    (m, fin, n) => `<${fin}h${Math.min(6, Number(n) + 2)}`,
  );
  return html.includes("<table") ? tableaux(html) : html;
}

// Tableaux de données (bilan, CPC, annexes) lisibles comme dans un sujet imprimé :
// colonnes de montants calées à droite, séparation avant le « Passif » d'un bilan
// en deux colonnes, lignes de total mises en avant, défilement horizontal au besoin.
const NOMBRE_RE = /^[-−–+(]?\s*\d[\d\s\u00a0\u202f.,]*\s*(?:%|dh|mdh|kdh|€|\))?\s*$|^[–—-]$|^\?$/i;
const SEP_RE = /^(passif|ressources|produits|cr[ée]dit|recettes)\b/i;
const TOTAL_RE = /^(total|totaux|sous-total|r[ée]sultat|b[ée]n[ée]fice|perte|caf|ebe|valeur ajout[ée]e)\b/i;
function tableaux(html) {
  if (typeof DOMParser === "undefined") return html;
  const doc = new DOMParser().parseFromString(`<div>${html}</div>`, "text/html");
  for (const t of doc.querySelectorAll("table")) {
    const rows = [...t.rows];
    const corps = rows.filter((r) => r.parentElement.tagName !== "THEAD");
    const nbCols = Math.max(...rows.map((r) => r.cells.length));
    for (let c = 0; c < nbCols; c++) {
      const vals = corps.map((r) => r.cells[c]?.textContent.trim() || "").filter(Boolean);
      const num = vals.length > 0 && vals.filter((v) => NOMBRE_RE.test(v)).length / vals.length >= 0.7;
      const tete = rows[0]?.cells[c]?.textContent.trim() || "";
      for (const r of rows) {
        const cell = r.cells[c];
        if (!cell) continue;
        if (num) cell.classList.add("is-num");
        if (c > 0 && SEP_RE.test(tete)) cell.classList.add("is-sep");
      }
    }
    for (const r of corps) {
      const premiere = r.cells[0];
      const texte = premiere?.textContent.trim() || "";
      const gras = premiere && premiere.textContent.trim() && premiere.querySelector("strong")?.textContent.trim() === texte;
      if (gras || TOTAL_RE.test(texte)) r.classList.add("is-total");
    }
    // Indice affiché seulement si le tableau déborde (classe is-scroll, voir l'effet plus bas).
    const indice = doc.createElement("p");
    indice.className = "gen-table-hint";
    indice.textContent = "Fais glisser le tableau pour voir toutes les colonnes →";
    const enveloppe = doc.createElement("div");
    enveloppe.className = "gen-table";
    t.replaceWith(indice);
    indice.after(enveloppe);
    enveloppe.appendChild(t);
  }
  return doc.body.firstElementChild.innerHTML;
}

// Retire le numéro d'origine (« **Question 12 :** », « **12. … ?** ») : le sujet
// généré renumérote. Un gras ouvert avant le numéro n'est gardé que s'il se ferme
// plus loin sur la ligne.
function sansNumero(md) {
  const [first, ...rest] = md.split("\n");
  let l = first.replace(/^\s*(?:#{2,4}\s+)?(\*\*)?\s*(?:question\s*|q\s*)?\d{1,3}\s*(?:\*\*)?\s*[.):]?\s*(?:\*\*)?\s*/i, "$1");
  if ((l.match(/\*\*/g) || []).length % 2) l = l.replace(/^\*\*/, "");
  return [l, ...rest].join("\n");
}

// Même chose pour la correction d'un QCM (« **28.** B — … », « Q15 — A. … »,
// « Question 25. A — … ») ; un montant en tête (« 120 000 DH ») reste.
function corrSansNumero(md) {
  const [first, ...rest] = md.split("\n");
  const NUM = String.raw`(?:question\s*|q\s*)\d{1,3}(?:\s*[-–]\s*\d{1,3})?`;
  const l = first
    // « **Q34 — D.** … », « **Q37. A et B** — … » : le gras reste ouvert sur la réponse.
    .replace(new RegExp(String.raw`^\s*(?:[-*]\s+)?\*\*\s*${NUM}\s*(?:[.):—–-]\s*)?(\*\*\s*)?`, "i"), (m, ferme) => (ferme ? "" : "**"))
    // « Q16. **A, D** — … », « - **Q40** : … » déjà traité, « Question 25. A — … ».
    .replace(new RegExp(String.raw`^\s*(?:[-*]\s+)?${NUM}\s*[.):—–-]\s*`, "i"), "")
    // « **9. b)** — … » : numéro dans le gras de la réponse.
    .replace(/^\s*\*\*\s*\d{1,3}\s*[.)]\s+(?=[a-hA-H][.)]|r[ée]ponse)/i, "**")
    // « 28. **B** — … », « **29.** A — … ».
    .replace(/^\s*(?:[-*]\s+)?(?:\*\*\s*\d{1,3}\s*[.)—–-]?\s*\*\*|\d{1,3}\s*[.)—–-])\s+/, "");
  return [l, ...rest].join("\n");
}

// Titre d'exercice en tête (« ### Dossier 2 (Comptabilité des sociétés) ») : déjà
// dans l'en-tête de la carte. Une ligne qui porte aussi l'énoncé reste.
const TITRE_EX = /^\s*(?:#{1,4}\s+[^\n]*|\**\s*(?:dossier|partie|exercice|cas|probl[eè]me|[ée]tude de cas|application)\b[^\n]{0,50})\n/i;

// « Master GFCF — FSJES Agdal 2024 », « Licence d'excellence CCA — … », « CNAEM … ».
const PREFIXE = { master: "Master", licence_excellence: "Licence d'excellence", cnaem: "CNAEM", master_droit: "Master" };
function source(q) {
  const prefixe = PREFIXE[q.niveau] || "Concours";
  const nom = (q.master || "").replace(/^(master|licence( parcours)? d'excellence|parcours d'excellence|licence)\s+/i, "").trim();
  const deja = new RegExp(`^${prefixe}\\b`, "i").test(q.master || "");
  const titre = !nom ? prefixe : deja ? q.master : `${prefixe} ${nom}`;
  return `${titre} — ${q.etablissement}${q.annee ? ` ${q.annee}` : ""}`;
}

// Tirage : autant de questions de chaque module (à tour de rôle), QCM d'abord,
// puis un exercice pour dix questions en mode mixte.
function tirer(banques, { mods, type, niveau, nombre, seed }) {
  const rand = rng(seed);
  const pris = new Set();
  const ok = (q) => niveau === "tous" || q.niveau === niveau;
  const piocher = (filtre, n) => {
    const pools = mods.map((m) => melanger((banques[m] || []).filter((q) => filtre(q) && ok(q)), rand));
    const out = [];
    let vide = false;
    while (out.length < n && !vide) {
      vide = true;
      for (let i = 0; i < pools.length && out.length < n; i++) {
        while (pools[i].length) {
          const q = pools[i].pop();
          if (pris.has(q.id)) continue;
          pris.add(q.id);
          out.push({ ...q, module: mods[i] });
          vide = false;
          break;
        }
      }
    }
    return out;
  };
  const nbEx = type === "exercice" ? Math.max(1, Math.round(nombre / 10)) : type === "tout" ? Math.round(nombre / 10) : 0;
  const nbQcm = type === "exercice" ? 0 : nombre - nbEx;
  const qcm = piocher((q) => q.type === "qcm", nbQcm);
  const ex = piocher((q) => q.type === "exercice", nbEx);
  // Les questions d'un même sujet qui partagent des données se suivent : les
  // données ne s'affichent qu'une fois.
  const ordre = (a, b) => mods.indexOf(a.module) - mods.indexOf(b.module) || a.concours.localeCompare(b.concours) || a.id.localeCompare(b.id, "fr", { numeric: true });
  return { qcm: qcm.sort(ordre), ex };
}

// Le sujet généré en markdown, pour le PDF (même moteur que les PDF des concours).
function sujetMarkdown(blocs, { avecCorrection }) {
  // Nom, modules, date : dans le cartouche du PDF (entete), pas répétés ici.
  const en = [];
  const co = [];
  if (blocs.qcm.length) {
    en.push("## Partie 1 — QCM", "", "*Entoure la ou les bonnes réponses.*", "");
    co.push("## Partie 1 — QCM", "");
    for (const q of blocs.qcm) {
      if (q.contexteHtml) en.push(`**Données (${source(q)}) :**`, "", q.contexte, "");
      en.push(`### Question ${q.n}`, `*${source(q)}*`, "", sansNumero(q.enonce), "");
      co.push(`### Question ${q.n}`, "", corrSansNumero(q.corrige), "");
    }
  }
  if (blocs.ex.length) {
    en.push(blocs.qcm.length ? "## Partie 2 — Exercices" : "## Exercices", "");
    co.push(blocs.qcm.length ? "## Partie 2 — Exercices" : "## Exercices", "");
    for (const q of blocs.ex) {
      const infos = [q.points && `${q.points} points`, q.minutes && `environ ${q.minutes} min`].filter(Boolean).join(", ");
      en.push(`### Exercice ${q.n}${infos ? ` (${infos})` : ""}`, `*${source(q)}*`, "");
      if (q.contexte) en.push("**Reprise du cas précédent :**", "", q.contexte, "");
      const taches = q.travail?.length ? q.travail : [];
      en.push("**Données :**", "", (taches.length ? q.donnees : q.enonce).replace(TITRE_EX, ""), "");
      if (taches.length) {
        en.push("**Travail à faire :**", "");
        taches.forEach((t) => en.push(t.label ? `**${t.label}.** ${t.md}` : t.md, ""));
      }
      co.push(`### Exercice ${q.n}`, "", q.corrige.replace(TITRE_EX, ""), "");
    }
  }
  return { enonce: en.join("\n"), corrige: avecCorrection ? co.join("\n") : "" };
}

// « Salma Bennani - Concours SaadConcours.pdf » : le nom tel qu'il est tapé,
// sans les caractères interdits dans un nom de fichier.
function nomFichier(nom) {
  const propre = nom.replace(/[\\/:*?"<>|\u0000-\u001f]+/g, " ").replace(/\s+/g, " ").trim().slice(0, 80);
  return `${propre || "Concours"} - Concours SaadConcours.pdf`;
}

function lireUrl(modules) {
  if (typeof window === "undefined") return null;
  const p = new URLSearchParams(window.location.search);
  const s = Number(p.get("s"));
  if (!s) return null;
  const slugs = new Set(modules.filter((m) => m.actif).map((m) => m.slug));
  const mods = (p.get("m") || "").split(",").filter((m) => slugs.has(m));
  if (!mods.length) return null;
  return {
    mods,
    type: TYPES.some((t) => t.v === p.get("t")) ? p.get("t") : "tout",
    niveau: NIVEAUX.some((t) => t.v === p.get("niv")) ? p.get("niv") : "tous",
    nombre: NOMBRES.includes(Number(p.get("n"))) ? Number(p.get("n")) : 20,
    bareme: BAREMES.some((b) => b.v === p.get("b")) ? p.get("b") : "0",
    chrono: p.get("c") === "1",
    seed: s,
  };
}

export default function GenerateurClient({ modules }) {
  const [mods, setMods] = useState(() => {
    const premier = modules.find((m) => m.actif);
    return premier ? [premier.slug] : [];
  });
  const [type, setType] = useState("tout");
  const [niveau, setNiveau] = useState("tous");
  const [nombre, setNombre] = useState(20);
  const [bareme, setBareme] = useState("0");
  // Sur téléphone, les groupes se replient (space.css) ; ouverts : ceux qu'on a dépliés.
  const [ouverts, setOuverts] = useState(() => new Set());
  const [chrono, setChrono] = useState(false);
  const [maintenant, setMaintenant] = useState(0); // horloge du chrono (mise à jour chaque seconde)
  const [sujet, setSujet] = useState(null); // { qcm, ex, reglages }
  const [chargement, setChargement] = useState(false);
  const [erreur, setErreur] = useState("");
  const [choix, setChoix] = useState({}); // id → Set de lettres cochées
  const [fini, setFini] = useState(false);
  const [copie, setCopie] = useState(false);
  // PDF : le nom saisi est gardé sur l'appareil (localStorage) pour la prochaine fois.
  const [pdfOuvert, setPdfOuvert] = useState(false);
  const [nom, setNom] = useState(() => {
    try {
      return typeof window === "undefined" ? "" : localStorage.getItem("sc_gen_nom") || "";
    } catch {
      return "";
    }
  });
  const [avecCorr, setAvecCorr] = useState(true);
  const [pdfEtat, setPdfEtat] = useState(""); // "" | "en-cours" | "erreur"
  const nomRef = useRef(null);
  const banques = useRef({});
  const zone = useRef(null);

  const generer = useCallback(
    async (reglages) => {
      setErreur("");
      setChargement(true);
      try {
        await Promise.all(
          reglages.mods.map(async (m) => {
            if (banques.current[m]) return;
            const r = await fetch(`/data/banque/${m}.json`);
            if (!r.ok) throw new Error(String(r.status));
            banques.current[m] = await r.json();
          }),
        );
        // Le formulaire reflète le sujet affiché (utile pour un lien partagé).
        setMods(reglages.mods);
        setType(reglages.type);
        setNiveau(reglages.niveau);
        setNombre(reglages.nombre);
        setBareme(reglages.bareme);
        setChrono(reglages.chrono);
        const res = tirer(banques.current, reglages);
        if (!res.qcm.length && !res.ex.length) {
          setErreur("Aucune question pour ces choix : élargis le niveau ou le type d'épreuve.");
          setSujet(null);
        } else {
          setSujet({ ...res, reglages, debut: Date.now() });
          setChoix({});
          setFini(false);
          const p = new URLSearchParams({ m: reglages.mods.join(","), t: reglages.type, niv: reglages.niveau, n: String(reglages.nombre), b: reglages.bareme, c: reglages.chrono ? "1" : "0", s: String(reglages.seed) });
          window.history.replaceState(null, "", `?${p}`);
          requestAnimationFrame(() => zone.current?.scrollIntoView({ behavior: "smooth", block: "start" }));
        }
      } catch {
        setErreur("Impossible de charger les questions. Vérifie ta connexion et réessaie.");
      } finally {
        setChargement(false);
      }
    },
    [],
  );

  // Lien partagé : on régénère le même sujet.
  useEffect(() => {
    const r = lireUrl(modules);
    // Après le premier rendu (l'adresse n'existe qu'au navigateur), hors du corps de l'effet.
    if (r) Promise.resolve().then(() => generer(r));
  }, [modules, generer]);

  const lancer = () => {
    if (!mods.length) return setErreur("Choisis au moins un module.");
    generer({ mods, type, niveau, nombre, bareme, chrono, seed: Math.floor(Math.random() * 2 ** 31) + 1 });
  };

  // HTML des questions, calculé une fois par sujet.
  const blocs = useMemo(() => {
    if (!sujet) return null;
    const qcm = sujet.qcm.map((q, i) => ({
      ...q,
      n: i + 1,
      contexteHtml: q.contexte && (i === 0 || sujet.qcm[i - 1].contexte !== q.contexte || sujet.qcm[i - 1].concours !== q.concours) ? rendu(q.contexte) : "",
      // Questions qui suivent et reposent sur les mêmes données (« questions 3 à 6 »).
      contexteFin: (() => {
        let k = i;
        while (k + 1 < sujet.qcm.length && sujet.qcm[k + 1].contexte === q.contexte && sujet.qcm[k + 1].concours === q.concours) k++;
        return k + 1;
      })(),
      enonceHtml: rendu(sansNumero(q.enonce), { qcm: true }),
      corrigeHtml: rendu(corrSansNumero(q.corrige)),
    }));
    const ex = sujet.ex.map((q, i) => {
      const travail = q.travail?.length ? q.travail : [];
      // Texte du corrigé avant la question 1 (rappel des données) : avec la 1re correction.
      const intro = `${q.corrigeIntro || ""}\n`.replace(TITRE_EX, "").trim();
      return {
        ...q,
        n: i + 1,
        contexteHtml: q.contexte ? rendu(q.contexte) : "",
        donneesHtml: rendu((travail.length ? q.donnees : q.enonce).replace(TITRE_EX, "")),
        taches: travail.map((t, k) => ({
          label: t.label,
          html: rendu(t.md),
          corrHtml: q.corriges ? rendu(k === 0 && intro ? `${intro}\n\n${q.corriges[0]}` : q.corriges[k]) : "",
        })),
        corrigeHtml: q.corriges ? "" : rendu(q.corrige.replace(TITRE_EX, "")),
        minutes: q.points ? Math.round((q.points * 6) / 5) * 5 : null,
      };
    });
    return { qcm, ex };
  }, [sujet]);

  useEffect(() => {
    if (blocs && zone.current) renderMathWhenReady(zone.current);
  }, [blocs]);

  // Tableau plus large que l'écran (téléphone) : on le signale (indice au-dessus).
  useEffect(() => {
    if (!blocs || !zone.current) return;
    const marquer = () => {
      for (const t of zone.current?.querySelectorAll(".gen-table") || []) t.classList.toggle("is-scroll", t.scrollWidth > t.clientWidth + 2);
    };
    marquer();
    window.addEventListener("resize", marquer);
    return () => window.removeEventListener("resize", marquer);
  }, [blocs]);

  // Cocher une proposition (délégation : les propositions viennent du HTML rendu).
  const cocher = (e) => {
    if (fini) return;
    const li = e.target.closest("li.qcm-opt");
    const carte = e.target.closest("[data-qid]");
    if (!li || !carte) return;
    const lettre = li.querySelector(".qcm-letter")?.textContent.trim().charAt(0).toLowerCase();
    if (!lettre) return;
    const id = carte.dataset.qid;
    setChoix((c) => {
      const s = new Set(c[id] || []);
      if (s.has(lettre)) s.delete(lettre);
      else s.add(lettre);
      return { ...c, [id]: s };
    });
  };

  // Reflète les choix et la correction sur les propositions.
  useEffect(() => {
    if (!zone.current || !blocs) return;
    for (const carte of zone.current.querySelectorAll("[data-qid]")) {
      const q = blocs.qcm.find((x) => x.id === carte.dataset.qid);
      const coches = choix[carte.dataset.qid] || new Set();
      for (const li of carte.querySelectorAll("li.qcm-opt")) {
        const l = li.querySelector(".qcm-letter")?.textContent.trim().charAt(0).toLowerCase();
        li.classList.toggle("is-picked", coches.has(l));
        li.classList.toggle("is-good", fini && !!q?.reponses?.includes(l));
        li.classList.toggle("is-bad", fini && coches.has(l) && !!q?.reponses && !q.reponses.includes(l));
      }
    }
  }, [choix, fini, blocs]);

  // Note : +1 par bonne réponse, − la pénalité choisie par réponse fausse, 0 sans
  // réponse ; ramenée sur 20. Détail par module pour savoir quoi réviser.
  const score = useMemo(() => {
    if (!blocs) return null;
    const penalite = Number(sujet.reglages.bareme) || 0;
    const parModule = new Map();
    let justes = 0;
    let fausses = 0;
    let vides = 0;
    const rates = [];
    for (const q of blocs.qcm.filter((x) => x.reponses)) {
      const c = choix[q.id] || new Set();
      const etat = !c.size ? "vide" : c.size === q.reponses.length && q.reponses.every((l) => c.has(l)) ? "juste" : "fausse";
      if (etat === "juste") justes++;
      else if (etat === "fausse") fausses++;
      else vides++;
      if (etat !== "juste") rates.push(q);
      const m = parModule.get(q.module) || { justes: 0, total: 0 };
      m.total++;
      if (etat === "juste") m.justes++;
      parModule.set(q.module, m);
    }
    const sur = justes + fausses + vides;
    const points = justes - penalite * fausses;
    return {
      justes,
      fausses,
      vides,
      sur,
      penalite,
      sur20: sur ? (Math.max(0, points) / sur) * 20 : 0,
      rates,
      modules: [...parModule.entries()].map(([slug, m]) => ({ slug, ...m, taux: m.justes / m.total })).sort((a, b) => a.taux - b.taux),
    };
  }, [blocs, choix, sujet]);

  const terminer = () => {
    setFini(true);
    requestAnimationFrame(() => zone.current?.querySelector(".gen-score")?.scrollIntoView({ behavior: "smooth", block: "center" }));
  };

  // Chrono : à zéro, le sujet se termine tout seul.
  const fin = sujet?.reglages.chrono ? sujet.debut + dureeMin(sujet.qcm, sujet.ex) * 60000 : 0;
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

  // Refaire mes erreurs : un sujet fait des seules questions ratées (non partageable).
  const refaire = () => {
    const qcm = score.rates;
    setSujet({ qcm, ex: [], reglages: { ...sujet.reglages, chrono: false, revision: true }, debut: Date.now() });
    setChoix({});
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

  const telecharger = async (e) => {
    e.preventDefault();
    const n = nom.trim();
    if (!n) return nomRef.current?.focus();
    try {
      localStorage.setItem("sc_gen_nom", n);
    } catch {
      /* stockage refusé : le nom servira quand même pour ce PDF */
    }
    setPdfEtat("en-cours");
    try {
      const modulesTxt = sujet.reglages.mods.map(labelDe).join(", ");
      const { enonce, corrige } = sujetMarkdown(blocs, { avecCorrection: avecCorr });
      const doc = await buildConcoursPdf({
        id: "",
        enonce_md: enonce,
        corrige_md: corrige || null,
        entete: {
          eyebrow: "Concours d'entraînement · SaadConcours",
          crumb: "Concours généré",
          titre: `Concours d'entraînement — ${n}`,
          page: `${n} — Concours d'entraînement`,
          cellules: [
            ["Candidat", n],
            ["Modules", modulesTxt],
            ["Épreuve", composition],
            ["Durée", `${dureeMin(sujet.qcm, sujet.ex)} min`],
            ["Date", new Date().toLocaleDateString("fr-FR")],
          ],
        },
      });
      doc.save(nomFichier(n));
      setPdfEtat("");
      setPdfOuvert(false);
    } catch {
      setPdfEtat("erreur");
    }
  };

  // Ouvre toutes les corrections d'un exercice (ou les referme si elles le sont déjà).
  const toutOuvrir = (e) => {
    const d = [...e.currentTarget.closest("article").querySelectorAll("details.gen-taf-corr")];
    const ouvrir = d.some((x) => !x.open);
    d.forEach((x) => (x.open = ouvrir));
  };

  const basculerGroupe = (slugs, retirer) =>
    setMods((m) => (retirer ? m.filter((x) => !slugs.includes(x)) : [...new Set([...m, ...slugs])]));
  const groupes = useMemo(() => {
    const g = new Map();
    for (const m of modules) g.set(m.groupe || "Autres", [...(g.get(m.groupe || "Autres") || []), m]);
    return [...g.entries()];
  }, [modules]);

  const basculer = (slug) => setMods((m) => (m.includes(slug) ? m.filter((x) => x !== slug) : [...m, slug]));
  const labelDe = (slug) => modules.find((m) => m.slug === slug)?.label || slug;
  const nbCoches = Object.values(choix).filter((s) => s.size).length;
  const composition = blocs
    ? [blocs.qcm.length && `${blocs.qcm.length} QCM`, blocs.ex.length && `${blocs.ex.length} exercice${blocs.ex.length > 1 ? "s" : ""}`].filter(Boolean).join(" + ")
    : "";

  return (
    <>
      <section className="gen-form cd-card" aria-label="Réglages du concours">
        <div className="gen-field">
          <div className="gen-mods-head">
            <span className="gen-label">Modules</span>
            {mods.length > 0 && (
              <button type="button" className="gen-lien" onClick={() => setMods([])}>
                Tout décocher
              </button>
            )}
          </div>
          <div className="gen-choisis" aria-live="polite">
            {mods.length ? (
              mods.map((slug) => (
                <button key={slug} type="button" className="gen-choisi" onClick={() => basculer(slug)} aria-label={`Retirer ${labelDe(slug)}`}>
                  {labelDe(slug)}
                  <Icon name="x" size={14} />
                </button>
              ))
            ) : (
              <span className="gen-choisis-vide">Aucun module choisi : coche au moins un module ci-dessous.</span>
            )}
          </div>
          <div className="gen-mods-grid">
            {groupes.map(([groupe, liste]) => {
              const actifs = liste.filter((m) => m.actif).map((m) => m.slug);
              const nb = actifs.filter((x) => mods.includes(x)).length;
              const tous = actifs.length > 0 && nb === actifs.length;
              const ouvert = nb > 0 || ouverts.has(groupe);
              return (
                <section key={groupe} className={`gen-gcard${ouvert ? " is-open" : ""}`} aria-label={groupe}>
                  <header className="gen-gcard-head">
                    <button
                      type="button"
                      className="gen-gtoggle"
                      aria-expanded={ouvert}
                      aria-label={`${ouvert ? "Replier" : "Déplier"} ${groupe}`}
                      onClick={() =>
                        setOuverts((o) => {
                          const n = new Set(o);
                          if (ouvert) n.delete(groupe);
                          else n.add(groupe);
                          return n;
                        })
                      }
                    />
                    <span className="gen-gicon">
                      <Icon name={ICONES_GROUPE[groupe] || "book"} size={17} />
                    </span>
                    <span className="gen-gname">{groupe}</span>
                    {nb > 0 && (
                      <span className="gen-gcount">
                        {nb}/{actifs.length}
                      </span>
                    )}
                    <span className="gen-gchev" aria-hidden="true">
                      <Icon name="chevron-down" size={16} />
                    </span>
                    {actifs.length > 1 && (
                      <button type="button" className="gen-lien gen-gtout" onClick={() => basculerGroupe(actifs, tous)}>
                        {tous ? "Aucun" : "Tout"}
                      </button>
                    )}
                  </header>
                  <ul className="gen-mlist">
                    {liste.map((m) => {
                      const on = mods.includes(m.slug);
                      return (
                        <li key={m.slug}>
                          {m.actif ? (
                            <button type="button" className={`gen-mrow${on ? " on" : ""}`} aria-pressed={on} onClick={() => basculer(m.slug)}>
                              <span className="gen-mbox" aria-hidden="true">
                                {on && <Icon name="check" size={13} />}
                              </span>
                              <span className="gen-mname">{m.label}</span>
                              <span className="gen-mcount">{m.total}</span>
                            </button>
                          ) : (
                            <span className="gen-mrow is-off" title="Pas encore assez de questions dans les concours publiés">
                              <span className="gen-mbox" aria-hidden="true" />
                              <span className="gen-mname">{m.label}</span>
                              <span className="gen-mcount">bientôt</span>
                            </span>
                          )}
                        </li>
                      );
                    })}
                  </ul>
                </section>
              );
            })}
          </div>
        </div>

        <div className="gen-row">
          <label className="gen-field">
            <span className="gen-label">Épreuve</span>
            <select value={type} onChange={(e) => setType(e.target.value)}>
              {TYPES.map((t) => (
                <option key={t.v} value={t.v}>
                  {t.label}
                </option>
              ))}
            </select>
          </label>
          <label className="gen-field">
            <span className="gen-label">{type === "exercice" ? "Longueur" : "Questions"}</span>
            <select value={nombre} onChange={(e) => setNombre(Number(e.target.value))}>
              {NOMBRES.map((n) => (
                <option key={n} value={n}>
                  {type === "exercice" ? `${Math.max(1, Math.round(n / 10))} exercice${Math.round(n / 10) > 1 ? "s" : ""}` : `${n} questions`}
                </option>
              ))}
            </select>
          </label>
          <label className="gen-field">
            <span className="gen-label">Barème</span>
            <select value={bareme} onChange={(e) => setBareme(e.target.value)}>
              {BAREMES.map((b) => (
                <option key={b.v} value={b.v}>
                  {b.label}
                </option>
              ))}
            </select>
          </label>
          <label className="gen-field">
            <span className="gen-label">Chrono</span>
            <select value={chrono ? "1" : "0"} onChange={(e) => setChrono(e.target.value === "1")}>
              <option value="0">Sans chrono</option>
              <option value="1">Temps limité</option>
            </select>
          </label>
          <label className="gen-field">
            <span className="gen-label">Concours</span>
            <select value={niveau} onChange={(e) => setNiveau(e.target.value)}>
              {NIVEAUX.map((t) => (
                <option key={t.v} value={t.v}>
                  {t.label}
                </option>
              ))}
            </select>
          </label>
        </div>

        <button type="button" className="sp-btn primary gen-go" onClick={lancer} disabled={chargement}>
          <Icon name="dice" size={18} />
          {chargement ? "Tirage…" : sujet ? "Générer un autre concours" : "Générer le concours"}
        </button>
        {erreur && <p className="gen-erreur">{erreur}</p>}
      </section>

      {blocs && (
        <div className="sp-detail gen-sujet" ref={zone} onClick={cocher}>
          <div className="gen-head">
            <div>
              <h2>{sujet.reglages.revision ? "Mes erreurs à refaire" : "Concours généré"}</h2>
              <p>
                {composition} · {sujet.reglages.mods.map(labelDe).join(", ")}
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
                <input
                  ref={nomRef}
                  type="text"
                  value={nom}
                  onChange={(e) => setNom(e.target.value)}
                  placeholder="Ex. : Salma Bennani"
                  maxLength={60}
                  autoComplete="name"
                  required
                />
              </label>
              <p className="gen-pdf-aide">
                Ton nom est écrit en haut du sujet et sur chaque page. Le fichier s&apos;appellera :{" "}
                <strong>{nomFichier(nom.trim() || "Ton nom")}</strong>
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
              <h3 className="gen-partie">Partie 1 — QCM</h3>
              {blocs.qcm[0] && (
                <p className="gen-consigne">
                  Clique sur la ou les bonnes réponses, puis termine pour voir ta note.
                  {Number(sujet.reglages.bareme) > 0 &&
                    ` Barème : +1 par bonne réponse, −${virgule(Number(sujet.reglages.bareme))} par réponse fausse, 0 sans réponse.`}
                  {sujet.reglages.chrono && !sujet.reglages.revision && ` Temps : ${dureeMin(sujet.qcm, sujet.ex)} min.`}
                </p>
              )}
              {blocs.qcm.map((q) => (
                <div key={q.id}>
                  {q.contexteHtml && (
                    <details className="gen-donnees" open>
                      <summary>
                        <Icon name="clipboard" size={16} />
                        <span>
                          Données {q.contexteFin > q.n ? `des questions ${q.n} à ${q.contexteFin}` : `de la question ${q.n}`}
                          <small>{source(q)}</small>
                        </span>
                      </summary>
                      <div className="enonce-content" dangerouslySetInnerHTML={{ __html: q.contexteHtml }} />
                    </details>
                  )}
                  <article className={`cd-card gen-q${fini ? " is-done" : ""}`} data-qid={q.id}>
                    <header className="gen-q-head">
                      <span className="gen-q-num">
                        Question {q.n}
                        {q.frequence > 1 && <span className="gen-freq">Posée dans {q.frequence} concours</span>}
                      </span>
                      <a className="gen-q-src" href={`/concours/${encodeURIComponent(q.concours)}`} target="_blank" rel="noopener">
                        {source(q)} · {q.titre}
                      </a>
                    </header>
                    <div className="enonce-content" dangerouslySetInnerHTML={{ __html: q.enonceHtml }} />
                    <details className="gen-corrige" open={fini || undefined}>
                      <summary>Voir la correction</summary>
                      <div className="enonce-content" dangerouslySetInnerHTML={{ __html: q.corrigeHtml }} />
                    </details>
                  </article>
                </div>
              ))}
            </>
          )}

          {blocs.ex.length > 0 && (
            <>
              <h3 className="gen-partie">{blocs.qcm.length ? "Partie 2 — Exercices" : "Exercices"}</h3>
              <p className="gen-consigne">Lis les données, réponds sur ta feuille, puis ouvre la correction question par question.</p>
              {blocs.ex.map((q) => (
                <article key={q.id} className="cd-card gen-ex">
                  <header className="gen-ex-head">
                    <div className="gen-ex-top">
                      <span className="gen-ex-num">Exercice {q.n}</span>
                      <span className="gen-ex-mod">{labelDe(q.module)}</span>
                      {q.points && <span className="gen-pill">{q.points} points</span>}
                      {q.minutes && <span className="gen-pill">≈ {q.minutes} min</span>}
                      {q.frequence > 1 && <span className="gen-freq">Posée dans {q.frequence} concours</span>}
                    </div>
                    <a className="gen-q-src" href={`/concours/${encodeURIComponent(q.concours)}`} target="_blank" rel="noopener">
                      {source(q)} · {q.titre}
                    </a>
                  </header>

                  <section className="gen-ex-bloc gen-ex-data">
                    <h4 className="gen-ex-h">
                      <Icon name="clipboard" size={16} /> Données
                    </h4>
                    {q.contexteHtml && (
                      <div className="gen-ex-ctx">
                        <p className="gen-ex-sub">Reprise du cas précédent</p>
                        <div className="enonce-content" dangerouslySetInnerHTML={{ __html: q.contexteHtml }} />
                      </div>
                    )}
                    <div className="enonce-content" dangerouslySetInnerHTML={{ __html: q.donneesHtml }} />
                  </section>

                  {q.taches.length > 0 && (
                    <section className="gen-ex-bloc gen-ex-taf">
                      <h4 className="gen-ex-h">
                        <Icon name="pen" size={16} /> Travail à faire
                      </h4>
                      <ol className="gen-taf">
                        {q.taches.map((t, k) => (
                          <li key={k} className={t.label ? "" : "is-seule"}>
                            {t.label && <span className="gen-taf-n">{t.label}</span>}
                            <div className="gen-taf-body">
                              <div className="enonce-content" dangerouslySetInnerHTML={{ __html: t.html }} />
                              {t.corrHtml && (
                                <details className="gen-corrige gen-taf-corr">
                                  <summary>Correction de la question {t.label}</summary>
                                  <div className="enonce-content" dangerouslySetInnerHTML={{ __html: t.corrHtml }} />
                                </details>
                              )}
                            </div>
                          </li>
                        ))}
                      </ol>
                    </section>
                  )}

                  {q.corrigeHtml ? (
                    <details className="gen-corrige gen-ex-corr">
                      <summary>Voir la correction complète</summary>
                      <div className="enonce-content" dangerouslySetInnerHTML={{ __html: q.corrigeHtml }} />
                    </details>
                  ) : (
                    <button type="button" className="sp-btn gen-ex-tout" onClick={toutOuvrir}>
                      <Icon name="eye" size={17} /> Afficher / masquer toutes les corrections
                    </button>
                  )}
                </article>
              ))}
            </>
          )}

          {blocs.qcm.length > 0 && fini && (
            <div className="gen-score cd-card">
              <div className="gen-note">
                <strong>{virgule(score.sur20)}</strong>
                <span>/ 20</span>
              </div>
              <div className="gen-note-detail">
                <p>
                  <b>{score.justes}</b> juste{score.justes > 1 ? "s" : ""} · <b>{score.fausses}</b> fausse{score.fausses > 1 ? "s" : ""} ·{" "}
                  <b>{score.vides}</b> sans réponse
                  {score.penalite > 0 && ` · barème −${virgule(score.penalite)} par erreur`}
                </p>
                {score.sur < blocs.qcm.length && (
                  <p className="gen-note-aide">
                    {blocs.qcm.length - score.sur} question{blocs.qcm.length - score.sur > 1 ? "s" : ""} sans réponse unique ne
                    compte{blocs.qcm.length - score.sur > 1 ? "nt" : ""} pas : lis leur correction.
                  </p>
                )}
                {sujet.reglages.chrono && !sujet.reglages.revision && restant <= 0 && <p className="gen-note-aide">Temps écoulé : le sujet s&apos;est terminé tout seul.</p>}
              </div>
              {score.modules.length > 1 && (
                <ul className="gen-mod-score">
                  {score.modules.map((m, k) => (
                    <li key={m.slug} className={k === 0 && m.taux < 0.5 ? "is-faible" : ""}>
                      <span className="gen-mod-label">
                        {labelDe(m.slug)}
                        {k === 0 && m.taux < 0.5 && <em>à revoir en priorité</em>}
                      </span>
                      <span className="gen-mod-bar" aria-hidden="true">
                        <span style={{ width: `${Math.round(m.taux * 100)}%` }} />
                      </span>
                      <span className="gen-mod-n">
                        {m.justes} / {m.total}
                      </span>
                    </li>
                  ))}
                </ul>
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
                  Nouveau concours
                </button>
              </div>
            </div>
          )}

          {blocs.qcm.length > 0 && !fini && (
            <div className="gen-barre">
              <span className="gen-barre-n">
                <b>{nbCoches}</b> / {blocs.qcm.length} répondues
              </span>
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
