"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { renderMathWhenReady } from "../../_shared/mathMarkdown";
import {
  rng,
  melanger,
  rendu,
  marquerTableaux,
  nomFichier,
  virgule,
  mmss,
} from "../../_shared/genCommun";
import { Icon } from "../../_shared/icons";
import { buildConcoursPdf } from "../../_shared/concoursPdf";

// Examen blanc Licence (voir page.js). Même principe que le générateur de
// concours : tirage à graine, l'URL (?m=…&ch=…&s=…) redonne le même examen.
// Différences : un seul module, choix des chapitres (partiel ou final), les
// exercices sont notés par l'étudiant lui-même après la correction, et chaque
// erreur renvoie au chapitre du cours à revoir.

const FORMATS = [
  { v: "type", label: "Examen type (QCM + exercices)" },
  { v: "qcm", label: "QCM seulement" },
  { v: "exercice", label: "Exercices seulement" },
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

// Composition et barème sur 20. Matière de calcul (compta, finance, quanti) :
// les exercices pèsent le plus, comme à l'examen ; matière de cours : surtout des QCM.
function composition(format, n, mod) {
  if (format === "qcm")
    return {
      qcm: n,
      ex: 0,
      ptsQcm: 20,
      ptsEx: 0,
      minutes: Math.round(n * 1.5),
    };
  if (format === "exercice")
    return { qcm: 0, ex: n, ptsQcm: 0, ptsEx: 20, minutes: n * 30 };
  return mod?.calcul
    ? { qcm: 10, ex: 2, ptsQcm: 6, ptsEx: 14, minutes: 90 }
    : { qcm: 20, ex: 1, ptsQcm: 12, ptsEx: 8, minutes: 90 };
}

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
    const pools = melanger([...parChap.keys()], rand).map((c) =>
      melanger(parChap.get(c), rand),
    );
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

function lireUrl(modules) {
  if (typeof window === "undefined") return null;
  const p = new URLSearchParams(window.location.search);
  const s = Number(p.get("s"));
  const mod = modules.find((m) => m.slug === p.get("m"));
  if (!s || !mod) return null;
  const tous = mod.chapitres.map((c) => c.n);
  const ch = (p.get("ch") || "")
    .split(",")
    .map(Number)
    .filter((n) => tous.includes(n));
  const format = FORMATS.some((f) => f.v === p.get("f")) ? p.get("f") : "type";
  const n = Number(p.get("n"));
  return {
    mod: mod.slug,
    chaps: ch.length ? ch : tous,
    format,
    n:
      format === "exercice"
        ? NB_EX.includes(n)
          ? n
          : 2
        : NB_QCM.includes(n)
          ? n
          : 20,
    bareme: BAREMES.some((b) => b.v === p.get("b")) ? p.get("b") : "0",
    chrono: p.get("c") === "1",
    seed: s,
  };
}

const listeChaps = (chaps, mod) =>
  chaps.length === mod.chapitres.length
    ? "tout le module"
    : `chapitre${chaps.length > 1 ? "s" : ""} ${[...chaps].sort((a, b) => a - b).join(", ")}`;

export default function ExamenClient({ modules }) {
  const [modSlug, setModSlug] = useState(modules[0]?.slug || "");
  const mod = modules.find((m) => m.slug === modSlug);
  const [chaps, setChaps] = useState(() =>
    modules[0] ? modules[0].chapitres.map((c) => c.n) : [],
  );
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
      return typeof window === "undefined"
        ? ""
        : localStorage.getItem("sc_gen_nom") || "";
    } catch {
      return "";
    }
  });
  const [avecCorr, setAvecCorr] = useState(true);
  const [pdfEtat, setPdfEtat] = useState("");
  const nomRef = useRef(null);
  const banques = useRef({});
  const zone = useRef(null);
  // La liste des modules ne change pas (page statique) : lue par generer() sans en dépendre.
  const modulesRef = useRef(modules);

  const choisirModule = (slug) => {
    const m = modules.find((x) => x.slug === slug);
    setModSlug(slug);
    setChaps(m.chapitres.map((c) => c.n));
  };
  const basculerChap = (c) =>
    setChaps((l) =>
      l.includes(c)
        ? l.filter((x) => x !== c)
        : [...l, c].sort((a, b) => a - b),
    );

  // Pas de useCallback : le compilateur React ne garde pas la mémoïsation ici
  // (trop de setters) ; generer() n'est appelée qu'au clic et au premier rendu.
  const generer = async (reglages) => {
    setErreur("");
    setChargement(true);
    try {
      if (!banques.current[reglages.mod]) {
        const r = await fetch(`/data/banque-licence/${reglages.mod}.json`);
        if (!r.ok) throw new Error(String(r.status));
        banques.current[reglages.mod] = await r.json();
      }
      const m = modulesRef.current.find((x) => x.slug === reglages.mod);
      setModSlug(reglages.mod);
      setChaps(reglages.chaps);
      setFormat(reglages.format);
      setN(reglages.n);
      setBareme(reglages.bareme);
      setChrono(reglages.chrono);
      const compo = composition(reglages.format, reglages.n, m);
      const res = tirer(banques.current[reglages.mod], {
        chaps: reglages.chaps,
        qcm: compo.qcm,
        ex: compo.ex,
        seed: reglages.seed,
      });
      if (!res.qcm.length && !res.ex.length) {
        setErreur(
          "Aucune question pour ces chapitres : coche d'autres chapitres ou un autre type d'épreuve.",
        );
        setSujet(null);
      } else {
        setSujet({ ...res, reglages, compo, debut: Date.now() });
        setChoix({});
        setAuto({});
        setFini(false);
        const p = new URLSearchParams({
          m: reglages.mod,
          ch:
            reglages.chaps.length === m.chapitres.length
              ? ""
              : reglages.chaps.join(","),
          f: reglages.format,
          n: String(reglages.n),
          b: reglages.bareme,
          c: reglages.chrono ? "1" : "0",
          s: String(reglages.seed),
        });
        if (!p.get("ch")) p.delete("ch");
        window.history.replaceState(null, "", `?${p}`);
        requestAnimationFrame(() =>
          zone.current?.scrollIntoView({ behavior: "smooth", block: "start" }),
        );
      }
    } catch {
      setErreur(
        "Impossible de charger les questions. Vérifie ta connexion et réessaie.",
      );
    } finally {
      setChargement(false);
    }
  };

  // Lien partagé : on régénère le même examen, une seule fois au chargement.
  useEffect(() => {
    const r = lireUrl(modulesRef.current);
    if (r) Promise.resolve().then(() => generer(r));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const lancer = () => {
    if (!mod) return setErreur("Choisis un module.");
    if (!chaps.length) return setErreur("Coche au moins un chapitre.");
    generer({
      mod: mod.slug,
      chaps,
      format,
      n,
      bareme,
      chrono,
      seed: Math.floor(Math.random() * 2 ** 31) + 1,
    });
  };

  const modSujet = sujet
    ? modules.find((m) => m.slug === sujet.reglages.mod)
    : null;
  const chapDe = useCallback(
    (c) => modSujet?.chapitres.find((x) => x.n === c),
    [modSujet],
  );

  const blocs = useMemo(() => {
    if (!sujet) return null;
    return {
      qcm: sujet.qcm.map((q, i) => ({
        ...q,
        n: i + 1,
        enonceHtml: rendu(q.enonce, { qcm: true }),
        corrigeHtml: rendu(q.corrige),
      })),
      ex: sujet.ex.map((q, i) => ({
        ...q,
        n: i + 1,
        enonceHtml: rendu(q.enonce),
        corrigeHtml: rendu(q.corrige),
      })),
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
    const lettre = li
      .querySelector(".qcm-letter")
      ?.textContent.trim()
      .charAt(0)
      .toLowerCase();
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
        const l = li
          .querySelector(".qcm-letter")
          ?.textContent.trim()
          .charAt(0)
          .toLowerCase();
        li.classList.toggle("is-picked", coche === l);
        li.classList.toggle("is-good", fini && !!q?.reponses.includes(l));
        li.classList.toggle(
          "is-bad",
          fini && coche === l && !q?.reponses.includes(l),
        );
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
    const noteQcm = nq
      ? (Math.max(0, justes - penalite * fausses) / nq) * ptsQcm
      : 0;
    const noteEx = ne ? (exPoints / ne) * ptsEx : 0;
    return {
      justes,
      fausses,
      vides,
      penalite,
      noteQcm,
      noteEx,
      nonNotes,
      sur20: noteQcm + noteEx,
      rates,
      chapitres: [...parChap.entries()]
        .map(([chap, c]) => ({ chap, ...c, taux: c.points / c.total }))
        .sort((a, b) => a.taux - b.taux || a.chap - b.chap),
    };
  }, [blocs, choix, auto, sujet]);

  const terminer = () => {
    setFini(true);
    requestAnimationFrame(() =>
      (
        zone.current?.querySelector(".exb-auto") ||
        zone.current?.querySelector(".gen-score")
      )?.scrollIntoView({ behavior: "smooth", block: "center" }),
    );
  };

  const fin =
    sujet?.reglages.chrono && !sujet.reglages.revision
      ? sujet.debut + sujet.compo.minutes * 60000
      : 0;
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
    const compo = {
      ...sujet.compo,
      qcm: qcm.length,
      ex: ex.length,
      ptsQcm:
        qcm.length && ex.length ? sujet.compo.ptsQcm : qcm.length ? 20 : 0,
      ptsEx: qcm.length && ex.length ? sujet.compo.ptsEx : ex.length ? 20 : 0,
    };
    setSujet({
      qcm,
      ex,
      compo,
      reglages: { ...sujet.reglages, revision: true },
      debut: Date.now(),
    });
    setChoix({});
    setAuto({});
    setFini(false);
    requestAnimationFrame(() =>
      zone.current?.scrollIntoView({ behavior: "smooth", block: "start" }),
    );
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

  const compoTexte = blocs
    ? [
        blocs.qcm.length &&
          `${blocs.qcm.length} QCM${sujet.compo.ptsEx ? ` (${sujet.compo.ptsQcm} pts)` : ""}`,
        blocs.ex.length &&
          `${blocs.ex.length} exercice${blocs.ex.length > 1 ? "s" : ""}${sujet.compo.ptsQcm ? ` (${sujet.compo.ptsEx} pts)` : ""}`,
      ]
        .filter(Boolean)
        .join(" + ")
    : "";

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
        co.push(
          `### Question ${q.n}`,
          "",
          q.corrige,
          `*À revoir : chapitre ${q.chap} — ${chapDe(q.chap)?.titre || ""}*`,
          "",
        );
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
    return { enonce: en.join("\n"), corrige: avecCorr ? co.join("\n") : "" };
  };

  const telecharger = async (e) => {
    e.preventDefault();
    const nm = nom.trim();
    if (!nm) return nomRef.current?.focus();
    try {
      localStorage.setItem("sc_gen_nom", nm);
    } catch {
      /* stockage refusé : le nom servira quand même pour ce PDF */
    }
    setPdfEtat("en-cours");
    try {
      const { enonce, corrige } = sujetMarkdown();
      const doc = await buildConcoursPdf({
        id: "",
        enonce_md: enonce,
        corrige_md: corrige || null,
        entete: {
          eyebrow: `Examen blanc · ${modSujet.semestre} · SaadConcours`,
          crumb: "Examen blanc Licence",
          titre: `Examen blanc — ${modSujet.label}`,
          page: `${nm} — Examen blanc ${modSujet.label}`,
          cellules: [
            ["Étudiant", nm],
            ["Module", `${modSujet.label} (${modSujet.semestre})`],
            ["Programme", listeChaps(sujet.reglages.chaps, modSujet)],
            ["Épreuve", compoTexte],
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

  const semestres = useMemo(() => {
    const g = new Map();
    for (const m of modules)
      g.set(m.semestre || "Autres", [
        ...(g.get(m.semestre || "Autres") || []),
        m,
      ]);
    return [...g.entries()];
  }, [modules]);

  const compoForm = composition(format, n, mod);
  const nbRepondues = Object.values(choix).filter(Boolean).length;
  const examenFini = fini && blocs;

  return (
    <>
      <section
        className="gen-form cd-card"
        aria-label="Réglages de l'examen blanc"
      >
        <div className="gen-field">
          <span className="gen-label">Module</span>
          <div className="gen-mods-grid">
            {semestres.map(([sem, liste]) => (
              <section
                key={sem}
                className="gen-gcard is-open"
                aria-label={`Semestre ${sem}`}
              >
                <header className="gen-gcard-head">
                  <span className="gen-gicon">
                    <Icon name="book" size={17} />
                  </span>
                  <span className="gen-gname">
                    Semestre {sem.replace(/^S/, "")}
                  </span>
                </header>
                <ul className="gen-mlist">
                  {liste.map((m) => {
                    const on = m.slug === modSlug;
                    return (
                      <li key={m.slug}>
                        <button
                          type="button"
                          className={`gen-mrow exb-radio${on ? " on" : ""}`}
                          aria-pressed={on}
                          onClick={() => choisirModule(m.slug)}
                        >
                          <span className="gen-mbox" aria-hidden="true">
                            {on && <Icon name="check" size={13} />}
                          </span>
                          <span className="gen-mname">{m.label}</span>
                          <span className="gen-mcount">{m.qcm + m.ex}</span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </section>
            ))}
          </div>
        </div>

        {mod && (
          <div className="gen-field">
            <div className="gen-mods-head">
              <span className="gen-label">
                Chapitres de l&apos;examen ·{" "}
                {chaps.length === mod.chapitres.length
                  ? "final (tout le module)"
                  : chaps.length
                    ? `partiel (${chaps.length} sur ${mod.chapitres.length})`
                    : "aucun"}
              </span>
              <button
                type="button"
                className="gen-lien"
                onClick={() =>
                  setChaps(
                    chaps.length === mod.chapitres.length
                      ? []
                      : mod.chapitres.map((c) => c.n),
                  )
                }
              >
                {chaps.length === mod.chapitres.length
                  ? "Tout décocher"
                  : "Tout le module"}
              </button>
            </div>
            <ul className="gen-mlist exb-chaps">
              {mod.chapitres.map((c) => {
                const on = chaps.includes(c.n);
                return (
                  <li key={c.n}>
                    <button
                      type="button"
                      className={`gen-mrow${on ? " on" : ""}`}
                      aria-pressed={on}
                      onClick={() => basculerChap(c.n)}
                    >
                      <span className="gen-mbox" aria-hidden="true">
                        {on && <Icon name="check" size={13} />}
                      </span>
                      <span className="gen-mname">
                        <span className="exb-chn">Ch. {c.n}</span> {c.titre}
                      </span>
                      <span className="gen-mcount">
                        {c.qcm} QCM · {c.ex} ex.
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        )}

        <div className="gen-row">
          <label className="gen-field">
            <span className="gen-label">Épreuve</span>
            <select
              value={format}
              onChange={(e) => {
                const f = e.target.value;
                setFormat(f);
                setN(f === "exercice" ? 2 : 20);
              }}
            >
              {FORMATS.map((f) => (
                <option key={f.v} value={f.v}>
                  {f.label}
                </option>
              ))}
            </select>
          </label>
          {format !== "type" && (
            <label className="gen-field">
              <span className="gen-label">Longueur</span>
              <select value={n} onChange={(e) => setN(Number(e.target.value))}>
                {(format === "exercice" ? NB_EX : NB_QCM).map((x) => (
                  <option key={x} value={x}>
                    {format === "exercice"
                      ? `${x} exercice${x > 1 ? "s" : ""}`
                      : `${x} questions`}
                  </option>
                ))}
              </select>
            </label>
          )}
          {format !== "exercice" && (
            <label className="gen-field">
              <span className="gen-label">Barème des QCM</span>
              <select
                value={bareme}
                onChange={(e) => setBareme(e.target.value)}
              >
                {BAREMES.map((b) => (
                  <option key={b.v} value={b.v}>
                    {b.label}
                  </option>
                ))}
              </select>
            </label>
          )}
          <label className="gen-field">
            <span className="gen-label">Chrono</span>
            <select
              value={chrono ? "1" : "0"}
              onChange={(e) => setChrono(e.target.value === "1")}
            >
              <option value="0">Sans chrono</option>
              <option value="1">Temps limité ({compoForm.minutes} min)</option>
            </select>
          </label>
        </div>
        <p className="exb-compo">
          <Icon name="clipboard" size={16} />
          {[
            compoForm.qcm &&
              `${compoForm.qcm} QCM${compoForm.ptsEx ? ` sur ${compoForm.ptsQcm} points` : ""}`,
            compoForm.ex &&
              `${compoForm.ex} exercice${compoForm.ex > 1 ? "s" : ""}${compoForm.ptsQcm ? ` sur ${compoForm.ptsEx} points` : ""}`,
          ]
            .filter(Boolean)
            .join(" + ")}{" "}
          · note sur 20 · {compoForm.minutes} min conseillées
        </p>

        <button
          type="button"
          className="sp-btn primary gen-go"
          onClick={lancer}
          disabled={chargement}
        >
          <Icon name="dice" size={18} />
          {chargement
            ? "Tirage…"
            : sujet
              ? "Générer un autre examen"
              : "Générer l'examen blanc"}
        </button>
        {erreur && <p className="gen-erreur">{erreur}</p>}
      </section>

      {blocs && (
        <div className="sp-detail gen-sujet" ref={zone} onClick={cocher}>
          <div className="gen-head">
            <div>
              <h2>
                {sujet.reglages.revision
                  ? "Mes erreurs à refaire"
                  : `Examen blanc — ${modSujet.label}`}
              </h2>
              <p>
                {modSujet.semestre} ·{" "}
                {listeChaps(sujet.reglages.chaps, modSujet)} · {compoTexte}
              </p>
            </div>
            <div className="gen-head-actions">
              <button
                type="button"
                className={`sp-btn${pdfOuvert ? " primary" : ""}`}
                onClick={ouvrirPdf}
                aria-expanded={pdfOuvert}
              >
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
                Ton nom est écrit en haut de l&apos;examen et sur chaque page.
                Le fichier s&apos;appellera :{" "}
                <strong>
                  {nomFichier(nom.trim() || "Ton nom", "Examen blanc")}
                </strong>
              </p>
              <label className="gen-check">
                <input
                  type="checkbox"
                  checked={avecCorr}
                  onChange={(e) => setAvecCorr(e.target.checked)}
                />
                Ajouter les corrections à la fin du PDF
              </label>
              <div className="gen-pdf-btns">
                <button
                  type="submit"
                  className="sp-btn primary"
                  disabled={pdfEtat === "en-cours"}
                >
                  <Icon name="download" size={17} />
                  {pdfEtat === "en-cours"
                    ? "Préparation du PDF…"
                    : "Télécharger le PDF"}
                </button>
                <button
                  type="button"
                  className="sp-btn"
                  onClick={() => setPdfOuvert(false)}
                >
                  Annuler
                </button>
              </div>
              {pdfEtat === "erreur" && (
                <p className="gen-erreur">
                  Le PDF n&apos;a pas pu être créé. Vérifie ta connexion et
                  réessaie.
                </p>
              )}
            </form>
          )}

          {blocs.qcm.length > 0 && (
            <>
              <h3 className="gen-partie">
                {blocs.ex.length ? "Partie 1 — " : ""}QCM
                {sujet.compo.ptsEx ? ` (${sujet.compo.ptsQcm} points)` : ""}
              </h3>
              <p className="gen-consigne">
                Une seule bonne réponse par question : clique dessus, puis
                termine pour voir ta note.
                {Number(sujet.reglages.bareme) > 0 &&
                  ` Une réponse fausse retire ${virgule(Number(sujet.reglages.bareme))} point, sans réponse : 0.`}
                {fin > 0 &&
                  ` Temps : ${sujet.compo.minutes} min pour tout l'examen.`}
              </p>
              {blocs.qcm.map((q) => {
                const ch = chapDe(q.chap);
                return (
                  <article
                    key={q.id}
                    className={`cd-card gen-q${fini ? " is-done" : ""}`}
                    data-qid={q.id}
                  >
                    <header className="gen-q-head">
                      <span className="gen-q-num">Question {q.n}</span>
                      {ch && (
                        <a
                          className="gen-q-src"
                          href={ch.href}
                          target="_blank"
                          rel="noopener"
                        >
                          Chapitre {ch.n} · {ch.titre}
                        </a>
                      )}
                    </header>
                    <div
                      className="enonce-content"
                      dangerouslySetInnerHTML={{ __html: q.enonceHtml }}
                    />
                    {fini && (
                      <details className="gen-corrige" open>
                        <summary>Correction</summary>
                        <div
                          className="enonce-content"
                          dangerouslySetInnerHTML={{ __html: q.corrigeHtml }}
                        />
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
                {blocs.qcm.length ? "Partie 2 — " : ""}Exercices
                {sujet.compo.ptsQcm ? ` (${sujet.compo.ptsEx} points)` : ""}
              </h3>
              <p className="gen-consigne">
                Réponds sur ta feuille. Quand tu as terminé, ouvre la correction
                et note-toi honnêtement : ta note sur 20 en tient compte.
              </p>
              {blocs.ex.map((q) => {
                const ch = chapDe(q.chap);
                const a = auto[q.id];
                return (
                  <article key={q.id} className="cd-card gen-ex">
                    <header className="gen-ex-head">
                      <div className="gen-ex-top">
                        <span className="gen-ex-num">Exercice {q.n}</span>
                        {q.titre && (
                          <span className="gen-ex-mod">{q.titre}</span>
                        )}
                        {sujet.compo.ptsEx > 0 && (
                          <span className="gen-pill">
                            {virgule(sujet.compo.ptsEx / blocs.ex.length)}{" "}
                            points
                          </span>
                        )}
                      </div>
                      {ch && (
                        <a
                          className="gen-q-src"
                          href={ch.href}
                          target="_blank"
                          rel="noopener"
                        >
                          Chapitre {ch.n} · {ch.titre}
                        </a>
                      )}
                    </header>
                    <section className="gen-ex-bloc gen-ex-data">
                      <div
                        className="enonce-content"
                        dangerouslySetInnerHTML={{ __html: q.enonceHtml }}
                      />
                    </section>
                    <details
                      className="gen-corrige gen-ex-corr"
                      open={fini || undefined}
                    >
                      <summary>
                        {fini ? "Correction" : "Voir la correction"}
                      </summary>
                      <div
                        className="enonce-content"
                        dangerouslySetInnerHTML={{ __html: q.corrigeHtml }}
                      />
                    </details>
                    {fini && (
                      <div
                        className="exb-auto"
                        role="group"
                        aria-label={`Ta note pour l'exercice ${q.n}`}
                      >
                        <span className="exb-auto-q">
                          Compare avec la correction : tu as réussi…
                        </span>
                        <div className="exb-auto-btns">
                          {AUTO.map((o) => (
                            <button
                              key={o.v}
                              type="button"
                              className={`sp-btn${a === o.v ? " primary" : ""}`}
                              aria-pressed={a === o.v}
                              onClick={() =>
                                setAuto((s) => ({ ...s, [q.id]: o.v }))
                              }
                            >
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

          {examenFini && (
            <div className="gen-score cd-card">
              <div className="gen-note">
                <strong>{virgule(score.sur20)}</strong>
                <span>/ 20</span>
              </div>
              <div className="gen-note-detail">
                {blocs.qcm.length > 0 && (
                  <p>
                    QCM : <b>{virgule(score.noteQcm)}</b> / {sujet.compo.ptsQcm}{" "}
                    — <b>{score.justes}</b> juste{score.justes > 1 ? "s" : ""} ·{" "}
                    <b>{score.fausses}</b> fausse{score.fausses > 1 ? "s" : ""}{" "}
                    · <b>{score.vides}</b> sans réponse
                  </p>
                )}
                {blocs.ex.length > 0 && (
                  <p>
                    Exercices : <b>{virgule(score.noteEx)}</b> /{" "}
                    {sujet.compo.ptsEx}
                  </p>
                )}
                {score.nonNotes > 0 && (
                  <p className="gen-note-aide">
                    Note provisoire : {score.nonNotes} exercice
                    {score.nonNotes > 1 ? "s" : ""} pas encore noté
                    {score.nonNotes > 1 ? "s" : ""}. Compare avec la correction
                    et choisis ta note sous chaque exercice.
                  </p>
                )}
                {fin > 0 && restant <= 0 && (
                  <p className="gen-note-aide">
                    Temps écoulé : l&apos;examen s&apos;est terminé tout seul.
                  </p>
                )}
              </div>
              {score.chapitres.length > 0 && (
                <ul className="gen-mod-score">
                  {score.chapitres.map((c) => {
                    const ch = chapDe(c.chap);
                    const faible = c.taux < 0.6;
                    return (
                      <li key={c.chap} className={faible ? "is-faible" : ""}>
                        <span className="gen-mod-label">
                          {ch ? (
                            <a href={ch.href} target="_blank" rel="noopener">
                              Ch. {c.chap} · {ch.titre}
                            </a>
                          ) : (
                            `Chapitre ${c.chap}`
                          )}
                          {faible && <em>à revoir dans le cours</em>}
                        </span>
                        <span className="gen-mod-bar" aria-hidden="true">
                          <span
                            style={{ width: `${Math.round(c.taux * 100)}%` }}
                          />
                        </span>
                        <span className="gen-mod-n">
                          {Math.round(c.taux * 100)} %
                        </span>
                      </li>
                    );
                  })}
                </ul>
              )}
              <div className="gen-score-btns">
                {score.rates.length > 0 && (
                  <button
                    type="button"
                    className="sp-btn primary"
                    onClick={refaire}
                  >
                    <Icon name="refresh" size={18} />
                    Refaire mes erreurs ({score.rates.length})
                  </button>
                )}
                <button
                  type="button"
                  className={`sp-btn${score.rates.length ? "" : " primary"}`}
                  onClick={lancer}
                >
                  <Icon name="dice" size={18} />
                  Nouvel examen blanc
                </button>
              </div>
              {modSujet.cahier && (
                <p className="exb-cahier">
                  Pour t&apos;entraîner encore : le{" "}
                  <a href={modSujet.cahier.href}>
                    {modSujet.cahier.titre.replace(
                      /^Cahier de préparation\s*[—–-]\s*/,
                      "cahier de préparation ",
                    )}
                  </a>
                  , avec des TD et des examens blancs corrigés
                  {modSujet.cahier.prix ? ` (${modSujet.cahier.prix} DH)` : ""}.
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
                <span
                  className={`gen-chrono${restant < 5 * 60000 ? " is-urgent" : ""}`}
                  role="timer"
                  aria-live="off"
                >
                  <Icon name="clock" size={16} />
                  {mmss(restant)}
                </span>
              )}
              <button
                type="button"
                className="sp-btn primary"
                onClick={terminer}
              >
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
