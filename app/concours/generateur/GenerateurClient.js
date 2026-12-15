"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { marked } from "marked";
import { formatQCM, markQcmOptions } from "../../_shared/concoursFormat";
import { renderMarkdownWithMath, renderMathWhenReady } from "../../_shared/mathMarkdown";
import { Icon } from "../../_shared/icons";

// Générateur de concours (voir page.js). Le tirage est déterministe pour une
// graine donnée : l'URL (?m=…&n=…&s=…) redonne exactement le même sujet, ce qui
// permet de le partager ou de le refaire.

const TYPES = [
  { v: "tout", label: "QCM + exercices" },
  { v: "qcm", label: "QCM seulement" },
  { v: "exercice", label: "Exercices seulement" },
];
const NOMBRES = [10, 20, 30, 40];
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
  return markQcmOptions(renderMarkdownWithMath(marked, src, { breaks: true })).replace(
    /<(\/?)h([1-6])(?=[\s>])/g,
    (m, fin, n) => `<${fin}h${Math.min(6, Number(n) + 2)}`,
  );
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

function lireUrl(modules) {
  if (typeof window === "undefined") return null;
  const p = new URLSearchParams(window.location.search);
  const s = Number(p.get("s"));
  if (!s) return null;
  const slugs = new Set(modules.map((m) => m.slug));
  const mods = (p.get("m") || "").split(",").filter((m) => slugs.has(m));
  if (!mods.length) return null;
  return {
    mods,
    type: TYPES.some((t) => t.v === p.get("t")) ? p.get("t") : "tout",
    niveau: NIVEAUX.some((t) => t.v === p.get("niv")) ? p.get("niv") : "tous",
    nombre: NOMBRES.includes(Number(p.get("n"))) ? Number(p.get("n")) : 20,
    seed: s,
  };
}

export default function GenerateurClient({ modules }) {
  const [mods, setMods] = useState(() => (modules[0] ? [modules[0].slug] : []));
  const [type, setType] = useState("tout");
  const [niveau, setNiveau] = useState("tous");
  const [nombre, setNombre] = useState(20);
  const [sujet, setSujet] = useState(null); // { qcm, ex, reglages }
  const [chargement, setChargement] = useState(false);
  const [erreur, setErreur] = useState("");
  const [choix, setChoix] = useState({}); // id → Set de lettres cochées
  const [fini, setFini] = useState(false);
  const [copie, setCopie] = useState(false);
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
        const res = tirer(banques.current, reglages);
        if (!res.qcm.length && !res.ex.length) {
          setErreur("Aucune question pour ces choix : élargis le niveau ou le type d'épreuve.");
          setSujet(null);
        } else {
          setSujet({ ...res, reglages });
          setChoix({});
          setFini(false);
          const p = new URLSearchParams({ m: reglages.mods.join(","), t: reglages.type, niv: reglages.niveau, n: String(reglages.nombre), s: String(reglages.seed) });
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
    generer({ mods, type, niveau, nombre, seed: Math.floor(Math.random() * 2 ** 31) + 1 });
  };

  // HTML des questions, calculé une fois par sujet.
  const blocs = useMemo(() => {
    if (!sujet) return null;
    const qcm = sujet.qcm.map((q, i) => ({
      ...q,
      n: i + 1,
      contexteHtml: q.contexte && (i === 0 || sujet.qcm[i - 1].contexte !== q.contexte || sujet.qcm[i - 1].concours !== q.concours) ? rendu(q.contexte) : "",
      enonceHtml: rendu(sansNumero(q.enonce), { qcm: true }),
      corrigeHtml: rendu(q.corrige),
    }));
    const ex = sujet.ex.map((q, i) => ({
      ...q,
      n: i + 1,
      contexteHtml: q.contexte ? rendu(q.contexte) : "",
      enonceHtml: rendu(q.enonce.replace(TITRE_EX, "")),
      corrigeHtml: rendu(q.corrige.replace(TITRE_EX, "")),
    }));
    return { qcm, ex };
  }, [sujet]);

  useEffect(() => {
    if (blocs && zone.current) renderMathWhenReady(zone.current);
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

  const score = useMemo(() => {
    if (!blocs) return null;
    const notees = blocs.qcm.filter((q) => q.reponses);
    const justes = notees.filter((q) => {
      const c = choix[q.id] || new Set();
      return c.size === q.reponses.length && q.reponses.every((l) => c.has(l));
    }).length;
    return { justes, sur: notees.length };
  }, [blocs, choix]);

  const terminer = () => {
    setFini(true);
    requestAnimationFrame(() => zone.current?.querySelector(".gen-score")?.scrollIntoView({ behavior: "smooth", block: "center" }));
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

  const basculer = (slug) => setMods((m) => (m.includes(slug) ? m.filter((x) => x !== slug) : [...m, slug]));
  const labelDe = (slug) => modules.find((m) => m.slug === slug)?.label || slug;
  const nbCoches = Object.values(choix).filter((s) => s.size).length;

  return (
    <>
      <section className="gen-form cd-card" aria-label="Réglages du concours">
        <div className="gen-field">
          <span className="gen-label">Modules</span>
          <div className="gen-chips">
            {modules.map((m) => (
              <button
                key={m.slug}
                type="button"
                className={`gen-chip${mods.includes(m.slug) ? " on" : ""}`}
                aria-pressed={mods.includes(m.slug)}
                onClick={() => basculer(m.slug)}
              >
                {mods.includes(m.slug) && <Icon name="check" size={15} />}
                {m.label}
                <span className="gen-chip-n">{m.total}</span>
              </button>
            ))}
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
              <h2>Concours généré</h2>
              <p>
                {blocs.qcm.length > 0 && `${blocs.qcm.length} QCM`}
                {blocs.qcm.length > 0 && blocs.ex.length > 0 && " + "}
                {blocs.ex.length > 0 && `${blocs.ex.length} exercice${blocs.ex.length > 1 ? "s" : ""}`}
                {" · "}
                {sujet.reglages.mods.map(labelDe).join(", ")}
              </p>
            </div>
            <button type="button" className="sp-btn" onClick={partager}>
              <Icon name={copie ? "check" : "link"} size={17} />
              {copie ? "Lien copié" : "Copier le lien"}
            </button>
          </div>

          <div className="corrige-disclaimer">
            <Icon name="alert" size={18} />
            <span>
              Questions tirées de vrais concours. Corrections rédigées par SaadConcours : ce ne sont pas les corrections
              officielles des facultés.
            </span>
          </div>

          {blocs.qcm.length > 0 && (
            <>
              <h3 className="gen-partie">Partie 1 — QCM</h3>
              {blocs.qcm[0] && <p className="gen-consigne">Clique sur la ou les bonnes réponses, puis termine pour voir ta note.</p>}
              {blocs.qcm.map((q) => (
                <div key={q.id}>
                  {q.contexteHtml && (
                    <details className="gen-donnees" open>
                      <summary>Données ({source(q)})</summary>
                      <div className="enonce-content" dangerouslySetInnerHTML={{ __html: q.contexteHtml }} />
                    </details>
                  )}
                  <article className={`cd-card gen-q${fini ? " is-done" : ""}`} data-qid={q.id}>
                    <header className="gen-q-head">
                      <span className="gen-q-num">Question {q.n}</span>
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
              {blocs.ex.map((q) => (
                <article key={q.id} className="cd-card gen-q">
                  <header className="gen-q-head">
                    <span className="gen-q-num">Exercice {q.n}</span>
                    <a className="gen-q-src" href={`/concours/${encodeURIComponent(q.concours)}`} target="_blank" rel="noopener">
                      {source(q)} · {q.titre}
                    </a>
                  </header>
                  {q.contexteHtml && <div className="enonce-content gen-ex-ctx" dangerouslySetInnerHTML={{ __html: q.contexteHtml }} />}
                  <div className="enonce-content" dangerouslySetInnerHTML={{ __html: q.enonceHtml }} />
                  <details className="gen-corrige">
                    <summary>Voir la correction</summary>
                    <div className="enonce-content" dangerouslySetInnerHTML={{ __html: q.corrigeHtml }} />
                  </details>
                </article>
              ))}
            </>
          )}

          {blocs.qcm.length > 0 &&
            (fini ? (
              <div className="gen-score cd-card">
                <strong>
                  {score.justes} / {score.sur}
                </strong>
                <span>
                  bonne{score.justes > 1 ? "s" : ""} réponse{score.justes > 1 ? "s" : ""}
                  {score.sur < blocs.qcm.length && ` (${blocs.qcm.length - score.sur} question${blocs.qcm.length - score.sur > 1 ? "s" : ""} sans réponse unique, à lire dans la correction)`}
                </span>
                <button type="button" className="sp-btn primary" onClick={lancer}>
                  <Icon name="dice" size={18} />
                  Nouveau concours
                </button>
              </div>
            ) : (
              <div className="gen-fin">
                <button type="button" className="sp-btn primary" onClick={terminer}>
                  <Icon name="check-circle" size={18} />
                  Terminer et voir ma note
                </button>
                <span>
                  {nbCoches} / {blocs.qcm.length} questions répondues
                </span>
              </div>
            ))}
        </div>
      )}
    </>
  );
}
