"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { mmss } from "../../_shared/genCommun";
import { Icon } from "../../_shared/icons";
import { EPREUVES, LETTRES, epreuveParCle, lienMethode, reponseDe, typeParCle, typesDe } from "../../../lib/tafem";
import { pdfTafem } from "../pdfTafem";
import TeteEpreuve, { plageDe } from "../TeteEpreuve";
import { avecFenetrePdf } from "../../_shared/pdfPrepa";
import { ORIGINES, construireTest, depuisHash, maximum, minutesPour, noter, versHash } from "../../../lib/tafemTirage";

// Générateur de tests TAFEM (voir page.js). Trois phases : les réglages, le test
// (une étape à la fois, sans retour), puis la correction. Un test en cours est
// gardé sur l'appareil : une page rechargée ne fait pas perdre deux heures.
const CLE = "sc_tafem";
const NOMBRES = [10, 20, 30, 40];
const DEFAUT = { mode: "epreuve", epreuve: "francais", types: [], nombre: 20, origine: "tout", immediat: true, chrono: false, graine: 0 };

const signe = (x) => (x > 0 ? `+${x}` : String(x).replace("-", "−"));
const lireSauvegarde = () => {
  try {
    const s = JSON.parse(localStorage.getItem(CLE) || "null");
    return s && depuisHash(s.hash) && Date.now() - s.t < 6 * 3600 * 1000 ? s : null;
  } catch {
    return null;
  }
};
const sauver = (s) => {
  try {
    if (s) localStorage.setItem(CLE, JSON.stringify(s));
    else localStorage.removeItem(CLE);
  } catch {
    /* stockage refusé : le test continue, sans reprise possible */
  }
};

function origineDe(q) {
  if (q.annee) return `TAFEM ${q.annee}, question ${q.n}`;
  if (q.modele) return "Nombres variables";
  if (q.texte) return `Texte : ${q.texte}`;
  return "Question inédite";
}

function Correction({ q, reponse }) {
  const type = typeParCle[q.type];
  const etat = reponse === undefined || q.bonne === null ? "vide" : reponse === q.bonne ? "juste" : "fausse";
  return (
    <div className={`tf-corr is-${etat}`}>
      <p>
        <strong>
          {etat === "juste" ? "Juste, +3." : etat === "fausse" ? "Faux, −1." : reponse === undefined ? "Sans réponse, 0." : "Question neutralisée, 0."} {reponseDe(q)}
        </strong>{" "}
        {q.explication}
      </p>
      <p className="tf-methode">
        <strong>Méthode.</strong> {type.reflexe}{" "}
        <a href={lienMethode(q.type)} target="_blank" rel="noopener">
          Fiche « {type.label} »
        </a>
      </p>
    </div>
  );
}

// Texte de mémorisation. `annee` : questions d'un vrai sujet, texte réécrit par nous.
function Texte({ t }) {
  return (
    <>
      <h3>{t.titre}</h3>
      {t.paragraphes.map((p) => (
        <p key={p.slice(0, 40)}>{p}</p>
      ))}
      <p className="tf-note">
        {t.annee
          ? `Questions du TAFEM ${t.annee}. Texte réécrit par SaadConcours à partir des faits demandés, ce n'est pas l'article du livret.`
          : "Noms et chiffres inventés pour l'exercice."}
      </p>
    </>
  );
}

function CarteQuestion({ q, n, reponse, corrige, choisir }) {
  return (
    <article className={`tf-q cd-card${corrige ? " is-done" : ""}`} data-qid={q.id}>
      <div className="tf-q-head">
        <h3 className="tf-q-num">Question {n}</h3>
        <span className="tf-q-type">{typeParCle[q.type].label}</span>
      </div>
      <p className="tf-q-src">{origineDe(q)}</p>
      <div className="tf-q-enonce">
        {q.enonce.split("\n").map((l, i) => (
          <p key={i}>{l}</p>
        ))}
      </div>
      <ol className="tf-opts">
        {q.options.map((o, i) => {
          const pris = reponse === i;
          const etat = corrige ? (i === q.bonne ? " is-good" : pris ? " is-bad" : "") : pris ? " is-picked" : "";
          return (
            <li key={i}>
              <button type="button" className={`tf-opt${etat}`} aria-pressed={pris} disabled={corrige} onClick={() => choisir(q.id, i)}>
                <span className="tf-lettre">{LETTRES[i]}</span>
                <span>{o}</span>
              </button>
            </li>
          );
        })}
      </ol>
      {corrige && <Correction q={q} reponse={reponse} />}
    </article>
  );
}

export default function TafemClient({ stock, annees, manquantes = {} }) {
  // Questions du livret retrouvé : « 1 à 100 », « 1 à 100, sauf 31 à 34 », « 21 à 100 ».
  const plage = (annee) => {
    const m = manquantes[annee] || [];
    const fin = m[m.length - 1];
    return !m.length ? "1 à 100" : m[0] === 1 ? `${fin + 1} à 100` : fin === 100 ? `1 à ${m[0] - 1}` : `1 à 100, sauf ${m[0]} à ${fin}`;
  };
  const [reg, setReg] = useState(DEFAUT);
  const [test, setTest] = useState(null); // { etapes, reglages, revision }
  const [etape, setEtape] = useState(0);
  const [fini, setFini] = useState(false);
  const [reponses, setReponses] = useState({}); // id → indice de la proposition
  const [fin, setFin] = useState(0); // heure de fin de l'étape, 0 sans chrono
  const [maintenant, setMaintenant] = useState(0);
  const [reprise, setReprise] = useState(null);
  const [chargement, setChargement] = useState(false);
  const [erreur, setErreur] = useState("");
  const [copie, setCopie] = useState(false);
  const [pdf, setPdf] = useState("");
  const donnees = useRef({});
  const zone = useRef(null);

  const maj = (x) => setReg((r) => ({ ...r, ...x }));
  const monter = () => requestAnimationFrame(() => zone.current?.scrollIntoView({ behavior: "smooth", block: "start" }));

  const charger = useCallback(async (nom) => {
    if (!donnees.current[nom]) {
      const r = await fetch(`/data/tafem/${nom}.json`);
      if (!r.ok) throw new Error(String(r.status));
      donnees.current[nom] = await r.json();
    }
    return donnees.current[nom];
  }, []);

  const demarrer = useCallback(
    async (reglages, sauvegarde = null) => {
      setErreur("");
      setChargement(true);
      try {
        const [banque, textes, sujet] = await Promise.all([
          reglages.mode === "sujet" || reglages.epreuve === "memorisation" ? { questions: [] } : charger("banque"),
          reglages.mode === "complet" || reglages.epreuve === "memorisation" ? charger("textes") : { textes: [] },
          reglages.mode === "sujet" ? charger(`sujet-${reglages.annee}`) : null,
        ]);
        const etapes = construireTest(reglages, { banque: banque.questions, textes: textes.textes, sujet });
        const i = Math.min(sauvegarde?.etape || 0, etapes.length - 1);
        const maintenantMs = Date.now();
        setReg((r) => ({ ...DEFAUT, ...r, ...reglages, immediat: !!reglages.immediat }));
        setTest({ etapes, reglages });
        setEtape(i);
        setReponses(sauvegarde?.reponses || {});
        setFin(reglages.chrono ? sauvegarde?.fin || maintenantMs + etapes[i].minutes * 60000 : 0);
        setMaintenant(maintenantMs);
        setFini(false);
        setReprise(null);
        window.history.replaceState(null, "", versHash(reglages));
        monter();
      } catch {
        setErreur("Les questions n'ont pas pu être chargées. Vérifie ta connexion, puis réessaie.");
      }
      setChargement(false);
    },
    [charger],
  );

  // Adresse avec réglages : #e=francais&t=accords règle le formulaire ; avec une
  // graine (lien partagé), le même test s'ouvre directement.
  useEffect(() => {
    const lire = () => {
      const s = lireSauvegarde();
      const r = depuisHash(window.location.hash);
      if (r?.mode === "sujet" && !annees.includes(r.annee)) return;
      if (s && s.hash === window.location.hash) return setReprise(s);
      if (r?.graine) return void demarrer(r);
      if (r) setReg({ ...DEFAUT, ...r, immediat: !!r.immediat });
      setReprise(s);
    };
    const t = setTimeout(lire, 0);
    window.addEventListener("hashchange", lire);
    return () => {
      clearTimeout(t);
      window.removeEventListener("hashchange", lire);
    };
  }, [annees, demarrer]);

  const courante = test?.etapes[etape];
  const questions = useMemo(() => test?.etapes.flatMap((e) => e.questions || []) || [], [test]);
  const textesLus = useMemo(() => test?.etapes.flatMap((e) => e.lecture || []) || [], [test]);
  const immediat = !!test?.reglages.immediat;

  // Étape suivante, ou correction après la dernière.
  const avancer = useCallback(() => {
    if (!test) return;
    if (etape + 1 < test.etapes.length) {
      const now = Date.now();
      setEtape(etape + 1);
      setMaintenant(now);
      setFin(test.reglages.chrono ? now + test.etapes[etape + 1].minutes * 60000 : 0);
    } else {
      setFini(true);
      setFin(0);
      sauver(null);
    }
    monter();
  }, [test, etape]);

  useEffect(() => {
    if (!fin || fini) return;
    const t = setInterval(() => {
      const now = Date.now();
      setMaintenant(now);
      if (now >= fin) avancer();
    }, 1000);
    return () => clearInterval(t);
  }, [fin, fini, avancer]);

  // Sauvegarde du test en cours.
  useEffect(() => {
    if (!test || fini || test.revision) return;
    sauver({ hash: versHash(test.reglages), etape, fin, reponses, t: Date.now() });
  }, [test, etape, fin, reponses, fini]);

  const choisir = (id, i) =>
    setReponses((r) => {
      if (immediat && r[id] !== undefined) return r;
      const n = { ...r };
      if (n[id] === i) delete n[id];
      else n[id] = i;
      return n;
    });

  const generer = (e) => {
    e.preventDefault();
    const graine = 1 + Math.floor(Math.random() * 2 ** 31);
    const base = { mode: reg.mode, chrono: reg.chrono, graine };
    demarrer(
      reg.mode === "complet"
        ? base
        : reg.mode === "sujet"
          ? { ...base, annee: reg.annee || annees[0] }
          : { ...base, epreuve: reg.epreuve, types: reg.epreuve === "memorisation" ? [] : reg.types, nombre: reg.nombre, origine: reg.origine, ...(reg.immediat ? { immediat: true } : {}) },
    );
  };

  const score = useMemo(() => (fini ? noter(questions, reponses) : null), [fini, questions, reponses]);

  const refaireErreurs = () => {
    const rates = questions.filter((q) => q.bonne !== null && reponses[q.id] !== q.bonne);
    if (!rates.length) return;
    // Une question de mémorisation ne se refait pas sans son texte : on le relit d'abord.
    const relire = textesLus.length > 0 && rates.some((q) => q.epreuve === "memorisation");
    const etapes = [...(relire ? [{ epreuve: "memorisation", lecture: textesLus, minutes: 0 }] : []), { epreuve: rates[0].epreuve, questions: rates, minutes: 0 }];
    setTest({ etapes, reglages: { ...test.reglages, chrono: false, immediat: true }, revision: true });
    setEtape(0);
    setReponses({});
    setFin(0);
    setFini(false);
    monter();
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

  const fabriquerPdf = async () => {
    const vrai = test.reglages.mode === "sujet" && !test.revision;
    const doc = await pdfTafem({
      etapes: test.etapes,
      revision: !!test.revision,
      ...(vrai ? { numero: (q) => q.n } : {}),
      entete: {
        eyebrow: "Test d'entraînement TAFEM · SaadConcours",
        crumb: "Test TAFEM généré",
        titre: "Test d'entraînement au TAFEM",
        page: "Test d'entraînement au TAFEM",
        cellules: [
          ["Épreuve", titreTest],
          ["Questions", String(questions.length)],
          ["Barème", "+3 / −1 / 0"],
          ["Date", new Date().toLocaleDateString("fr-FR")],
        ],
      },
    });
    doc.save("Test TAFEM - SaadConcours.pdf");
  };

  // Fenêtre sans suite proposée : l'élève est déjà dans son test.
  const telecharger = async () => {
    setPdf("en-cours");
    try {
      await avecFenetrePdf(fabriquerPdf, { video: false });
      setPdf("");
    } catch {
      setPdf("erreur");
    }
  };

  const titreTest = !test
    ? ""
    : test.revision
      ? "Mes erreurs à refaire"
      : test.reglages.mode === "complet"
        ? "Test complet"
        : test.reglages.mode === "sujet"
          ? `Sujet ${test.reglages.annee}, questions ${plage(test.reglages.annee)}`
          : epreuveParCle(test.reglages.epreuve).label;

  const memo = reg.mode === "epreuve" && reg.epreuve === "memorisation";
  const types = reg.mode === "epreuve" && !memo ? typesDe(reg.epreuve) : [];
  const basculerType = (k) => setReg((r) => ({ ...r, types: r.types.includes(k) ? r.types.filter((x) => x !== k) : [...r.types, k] }));
  // Questions différentes disponibles avec ces réglages : le test ne peut pas en avoir plus.
  const dispo = reg.mode === "epreuve" && !memo ? maximum(reg, stock) : Infinity;
  const nombre = Math.min(reg.nombre, dispo);
  const restant = fin ? fin - maintenant : 0;
  // Un vrai sujet garde les numéros du livret, même quand des questions manquent.
  const vraiSujet = test?.reglages.mode === "sujet" && !test.revision;
  const debut = test ? test.etapes.slice(0, etape).reduce((n, e) => n + (e.questions?.length || 0), 0) : 0;
  // Questions affichées, rangées par épreuve : la correction d'un sujet entier en compte 100.
  const affichees = !test ? [] : (fini ? questions : courante.questions || []).map((q, i) => ({ q, n: vraiSujet ? q.n : (fini ? 0 : debut) + i + 1 }));
  const groupes = EPREUVES.map((e) => ({ e, questions: affichees.filter(({ q }) => q.epreuve === e.key) })).filter((g) => g.questions.length);
  const nbFaits = (courante?.questions || []).filter((q) => reponses[q.id] !== undefined).length;
  const faibles = score ? Object.entries(score.parType).filter(([, s]) => s.total > 0).map(([k, s]) => ({ k, ...s, taux: s.justes / s.total })).sort((a, b) => a.taux - b.taux) : [];

  return (
    <>
      {reprise && !test && (
        <div className="tf-reprise cd-card">
          <span>
            <strong>Un test est en cours sur cet appareil.</strong> Tes réponses ont été gardées.
          </span>
          <button type="button" className="sp-btn primary" onClick={() => demarrer(depuisHash(reprise.hash), reprise)}>
            Reprendre
          </button>
          <button
            type="button"
            className="gen-lien"
            onClick={() => {
              sauver(null);
              setReprise(null);
            }}
          >
            Abandonner
          </button>
        </div>
      )}

      {(!test || fini) && (
        <form className="gen-form cd-card" aria-label="Réglages du test" onSubmit={generer}>
          <fieldset className="tf-choix">
            <legend className="gen-label">Que veux-tu travailler ?</legend>
            <div className="tf-epreuves">
              {EPREUVES.map((e) => {
                const on = reg.mode === "epreuve" && reg.epreuve === e.key;
                return (
                  <button key={e.key} type="button" className={`tf-carte esp-c-${e.c}${on ? " on" : ""}`} aria-pressed={on} onClick={() => maj({ mode: "epreuve", epreuve: e.key, types: [] })}>
                    <span className="ico-badge" aria-hidden="true">
                      <Icon name={e.icon} size={18} />
                    </span>
                    <strong>{e.court}</strong>
                    <span>{e.key === "memorisation" ? "Textes à retenir" : `${typesDe(e.key).length} types de questions`}</span>
                  </button>
                );
              })}
              <button type="button" className={`tf-carte esp-c-violet${reg.mode === "complet" ? " on" : ""}`} aria-pressed={reg.mode === "complet"} onClick={() => maj({ mode: "complet", chrono: true })}>
                <span className="ico-badge" aria-hidden="true">
                  <Icon name="trophy" size={18} />
                </span>
                <strong>Test complet</strong>
                <span>100 questions, 2 h</span>
              </button>
              <button type="button" className={`tf-carte esp-c-indigo${reg.mode === "sujet" ? " on" : ""}`} aria-pressed={reg.mode === "sujet"} onClick={() => maj({ mode: "sujet", chrono: true, annee: reg.annee || annees[0] })}>
                <span className="ico-badge" aria-hidden="true">
                  <Icon name="file-pen" size={18} />
                </span>
                <strong>Un vrai sujet</strong>
                <span>Questions {reg.mode === "sujet" ? plage(reg.annee || annees[0]) : "dans l'ordre du livret"}</span>
              </button>
            </div>
          </fieldset>

          {types.length > 0 && (
            <fieldset className="tf-choix">
              <legend className="gen-label">Types de questions {reg.types.length ? `(${reg.types.length} choisi${reg.types.length > 1 ? "s" : ""})` : "(tous)"}</legend>
              <div className="tf-types">
                {types.map((t) => {
                  const on = reg.types.includes(t.key);
                  return (
                    <button key={t.key} type="button" className={`tf-chip${on ? " on" : ""}`} aria-pressed={on} onClick={() => basculerType(t.key)}>
                      {t.label}
                      {stock[t.key]?.[reg.origine] ? <span>{stock[t.key][reg.origine]}</span> : null}
                    </button>
                  );
                })}
                {reg.types.length > 0 && (
                  <button type="button" className="gen-lien" onClick={() => maj({ types: [] })}>
                    Tous les types
                  </button>
                )}
              </div>
            </fieldset>
          )}

          <div className="gen-row">
            {reg.mode === "sujet" && (
              <label className="gen-field">
                <span className="gen-label">Session</span>
                <select value={reg.annee || annees[0]} onChange={(e) => maj({ annee: Number(e.target.value) })}>
                  {annees.map((a) => (
                    <option key={a} value={a}>
                      TAFEM {a}
                    </option>
                  ))}
                </select>
              </label>
            )}
            {reg.mode === "epreuve" && (
              <label className="gen-field">
                <span className="gen-label">Longueur</span>
                <select value={memo ? (reg.nombre >= 20 ? 20 : 10) : reg.nombre} onChange={(e) => maj({ nombre: Number(e.target.value) })}>
                  {memo ? (
                    <>
                      <option value={10}>1 texte, 10 questions</option>
                      <option value={20}>2 textes, 20 questions</option>
                    </>
                  ) : (
                    NOMBRES.map((n) => (
                      <option key={n} value={n}>
                        {n} questions
                      </option>
                    ))
                  )}
                </select>
              </label>
            )}
            {reg.mode === "epreuve" && (
              <label className="gen-field">
                <span className="gen-label">Origine</span>
                <select value={reg.origine} onChange={(e) => maj({ origine: e.target.value })}>
                  {ORIGINES.map((o) => (
                    <option key={o.v} value={o.v}>
                      {o.label}
                    </option>
                  ))}
                </select>
              </label>
            )}
            {reg.mode === "epreuve" && (
              <label className="gen-field">
                <span className="gen-label">Correction</span>
                <select value={reg.immediat ? "1" : "0"} onChange={(e) => maj({ immediat: e.target.value === "1" })}>
                  <option value="1">Après chaque question</option>
                  <option value="0">À la fin du test</option>
                </select>
              </label>
            )}
            <label className="gen-field">
              <span className="gen-label">Chrono</span>
              <select value={reg.chrono ? "1" : "0"} onChange={(e) => maj({ chrono: e.target.value === "1" })}>
                <option value="0">Sans chrono</option>
                <option value="1">{reg.mode === "epreuve" ? `Temps limité (${memo ? (reg.nombre >= 20 ? "14 + 14" : "7 + 7") : minutesPour(reg.epreuve, nombre)} min)` : "Durées du concours"}</option>
              </select>
            </label>
          </div>

          {nombre < reg.nombre && (
            <p className="tf-note" role="status">
              Avec ces réglages, il y a {nombre} questions différentes : le test en aura {nombre}. Pour en avoir plus, ajoute un type
              {reg.origine === "tout" ? "" : " ou choisis « Toutes les questions »"}.
            </p>
          )}

          <button type="submit" className="sp-btn primary gen-go" disabled={chargement}>
            <Icon name="dice" size={18} />
            {chargement ? "Tirage…" : fini ? "Générer un autre test" : "Générer le test"}
          </button>
          {erreur && (
            <p className="gen-erreur" role="alert">
              {erreur}
            </p>
          )}
        </form>
      )}

      {test && (
        <div className="gen-sujet tf-test" ref={zone}>
          <div className="gen-head">
            <div>
              <h2>{titreTest}</h2>
              <p>
                {fini
                  ? `Correction de ${questions.length} questions`
                  : test.etapes.length > 1
                    ? `Étape ${etape + 1} sur ${test.etapes.length} : ${test.revision && !courante.lecture ? "questions à refaire" : epreuveParCle(courante.epreuve).label}${courante.lecture ? ", lecture" : ""}`
                    : `${questions.length} questions`}
              </p>
            </div>
            <div className="gen-head-actions">
              {!test.revision && (
                <button type="button" className="sp-btn" onClick={partager}>
                  <Icon name={copie ? "check" : "link"} size={17} />
                  {copie ? "Lien copié" : "Partager ce test"}
                </button>
              )}
              <button type="button" className="sp-btn" onClick={telecharger} disabled={pdf === "en-cours"}>
                <Icon name="download" size={17} />
                {pdf === "en-cours" ? "Préparation…" : "PDF"}
              </button>
              {!fini && (
                <button
                  type="button"
                  className="sp-btn"
                  onClick={() => {
                    sauver(null);
                    setTest(null);
                    setFin(0);
                    window.history.replaceState(null, "", window.location.pathname);
                  }}
                >
                  <Icon name="x" size={17} />
                  Quitter
                </button>
              )}
            </div>
          </div>
          {pdf === "erreur" && (
            <p className="gen-erreur" role="alert">
              Le PDF n&apos;a pas pu être préparé. Réessaie dans un instant.
            </p>
          )}

          {score && (
            <section className="gen-score" aria-label="Résultat">
              <strong>
                {signe(score.points)} / {score.max}
              </strong>
              <span>
                {score.justes} juste{score.justes > 1 ? "s" : ""}, {score.fausses} fausse{score.fausses > 1 ? "s" : ""}, {score.vides} sans réponse{score.neutres > 0 ? `, ${score.neutres} neutralisée${score.neutres > 1 ? "s" : ""} (pas de réponse sûre, hors du total)` : ""}.
                {score.fausses > 0 && ` Les erreurs ont coûté ${score.fausses} point${score.fausses > 1 ? "s" : ""}.`}
              </span>
              {Object.keys(score.parEpreuve).length > 1 && (
                <ul className="tf-parts">
                  {EPREUVES.filter((e) => score.parEpreuve[e.key]).map((e) => (
                    <li key={e.key}>
                      {e.court} <strong>{signe(score.parEpreuve[e.key].points)}</strong> / {3 * score.parEpreuve[e.key].total}
                    </li>
                  ))}
                </ul>
              )}
              <ul className="gen-mod-score">
                {faibles.slice(0, 8).map((t) => (
                  <li key={t.k} className={t.taux < 0.5 ? "is-faible" : ""}>
                    <a href={lienMethode(t.k)} target="_blank" rel="noopener">
                      {typeParCle[t.k].label}
                    </a>
                    <span className="gen-mod-bar">
                      <span style={{ width: `${Math.max(4, 100 * t.taux)}%` }} />
                    </span>
                    <span>
                      {t.justes}/{t.total}
                    </span>
                  </li>
                ))}
              </ul>
              {score.justes < score.total && (
                <div className="gen-score-btns">
                  <button type="button" className="sp-btn primary" onClick={refaireErreurs}>
                    <Icon name="refresh" size={17} />
                    Refaire mes erreurs
                  </button>
                </div>
              )}
            </section>
          )}

          {!fini && courante.lecture && (
            <div className="cd-card tf-prose tf-lecture">
              <p className="tf-note">
                Lis et retiens. Dès que tu passes aux questions, le texte disparaît.
              </p>
              {courante.lecture.map((t) => (
                <section key={t.id}>
                  <Texte t={t} />
                </section>
              ))}
            </div>
          )}

          {fini &&
            textesLus.map((t) => (
              <details key={t.id} className="cd-card tf-prose tf-lecture">
                <summary>Relire le texte : {t.titre}</summary>
                <Texte t={t} />
              </details>
            ))}

          {groupes.map((g) => (
            <section key={g.e.key} className={`tf-ep esp-c-${g.e.c}`}>
              {(groupes.length > 1 || test.etapes.length > 1) && (
                <TeteEpreuve e={g.e}>
                  {g.questions.length > 1 ? `Questions ${plageDe(g.questions)}` : `Question ${g.questions[0].n}`}
                </TeteEpreuve>
              )}
              {g.questions.map(({ q, n }) => (
                <CarteQuestion key={q.id} q={q} n={n} reponse={reponses[q.id]} corrige={fini || (immediat && reponses[q.id] !== undefined)} choisir={choisir} />
              ))}
            </section>
          ))}

          {!fini && (
            <div className="gen-barre">
              {courante.questions && (
                <span className="gen-barre-n">
                  <b>{nbFaits}</b> / {courante.questions.length} répondues
                </span>
              )}
              {fin > 0 && (
                <span className={`gen-chrono${restant < 2 * 60000 ? " is-urgent" : ""}`} role="timer" aria-live="off">
                  <Icon name="clock" size={16} />
                  {mmss(restant)}
                </span>
              )}
              <button type="button" className="sp-btn primary" onClick={avancer}>
                <Icon name={etape + 1 < test.etapes.length ? "arrow-right" : "check-circle"} size={18} />
                {courante.lecture ? "Passer aux questions" : etape + 1 < test.etapes.length ? "Épreuve suivante" : "Terminer et voir ma note"}
              </button>
            </div>
          )}
        </div>
      )}
    </>
  );
}
