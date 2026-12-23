"use client";

import { useEffect, useRef, useState } from "react";
import { PRECISION_MAX, RAISONS } from "../../lib/avisRaisons";
import { queueTrackEvent } from "./chrome";
import { ajouterMien, cleanPath } from "./Commentaires";

// « Ce chapitre t'a été utile ? 👍 / 👎 », une ligne discrète en bas d'un
// chapitre, une fois la lecture finie (rien ne s'ouvre tout seul : voir
// ChaineWhatsapp.js). Le vote part dans le lot des statistiques
// (/api/track/batch, lib/analytics.js › trackVote) : aucun appel au Worker en
// plus, et la page reste statique. Un vote par page et par navigateur, gardé
// dans localStorage ; changer d'avis déplace le vote au lieu d'en ajouter un.
//
// Un 👎 ouvre le pop-up « Pourquoi ? » (raisons : lib/avisRaisons.js). Le vote
// est déjà compté à ce moment-là : « Passer », Échap ou un clic à côté ferment
// sans rien perdre. Recliquer sur 👎 rouvre le pop-up tant qu'aucune raison
// n'a été donnée. La raison est un simple compteur (statistiques) ; le détail
// écrit est un COMMENTAIRE : il passe par /api/comments (mêmes protections) et
// n'est visible qu'après validation dans /admin/commentaires.

const TEXTES = {
  fr: { q: "Ce chapitre t'a été utile ?", up: "Oui", down: "Pas vraiment", merci: "Merci ! Ton avis aide à améliorer les cours.", pourquoi: "Pourquoi ?", aide: "Dis-nous ce qui ne va pas, on corrigera ce chapitre.", precision: "Ajouter un détail (facultatif)", note: "Ton détail sera relu, puis pourra être publié dans les commentaires, sans ton prénom.", anonyme: "Un élève", erreur: "Envoi impossible, vérifie ta connexion et réessaie.", passer: "Passer", envoyer: "Envoyer" },
  ar: { q: "هل كان هذا الدرس مفيدا لك؟", up: "نعم", down: "ليس كثيرا", merci: "شكرا! رأيك يساعدنا على تحسين الدروس.", pourquoi: "لماذا؟", aide: "أخبرنا بما لم يعجبك لنحسن هذا الدرس.", precision: "أضف تفصيلا (اختياري)", note: "ستتم مراجعة ما كتبته، وقد ينشر في التعليقات دون ذكر اسمك.", anonyme: "أحد الطلبة", erreur: "تعذر الإرسال، تحقق من اتصالك وأعد المحاولة.", passer: "تخطي", envoyer: "إرسال" },
};

const POUCE = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M7 10v11H4a1 1 0 0 1-1-1v-9a1 1 0 0 1 1-1h3Zm0 0 4-7a2.5 2.5 0 0 1 3 2.6L13.5 9H19a2 2 0 0 1 2 2.3l-1.2 7.5A2.5 2.5 0 0 1 17.3 21H7" />
  </svg>
);

function ecrire(cle, valeur) {
  try {
    if (valeur) localStorage.setItem(cle + location.pathname, valeur);
    else localStorage.removeItem(cle + location.pathname);
  } catch {}
}

const DELAI_JETON_MS = 4200;
const CLE_VOTE = "sc_vote:";
const CLE_RAISON = "sc_vote_why:";

function Pourquoi({ t, ar, onFermer, onEnvoyer }) {
  const ref = useRef(null);
  const [raison, setRaison] = useState("");
  const [txt, setTxt] = useState("");
  const [busy, setBusy] = useState(false);
  const [erreur, setErreur] = useState("");
  const jeton = useRef(null);

  useEffect(() => {
    if (!ref.current.open) ref.current.showModal();
  }, []);

  // close() rend le focus au bouton 👎, puis déclenche onClose.
  const fermer = () => ref.current.close();

  // Jeton du formulaire (lib/comments.js), demandé seulement si l'élève écrit.
  function demanderJeton() {
    jeton.current ||= fetch(`/api/comments?path=${encodeURIComponent(cleanPath())}`)
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => (d?.token ? { token: d.token, recu: Date.now() } : null))
      .catch(() => null);
    return jeton.current;
  }

  // Renvoie un message d'erreur, ou "" si le détail attend la validation.
  async function commenter(why, body) {
    const j = await demanderJeton();
    if (!j) {
      jeton.current = null;
      return t.erreur;
    }
    // Le serveur refuse un envoi moins de 4 s après le jeton (MIN_DELAY_MS) :
    // pour un détail très court, on attend au lieu d'afficher une erreur.
    const reste = DELAI_JETON_MS - (Date.now() - j.recu);
    if (reste > 0) await new Promise((ok) => setTimeout(ok, reste));
    const path = cleanPath();
    try {
      const r = await fetch("/api/comments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ path, name: t.anonyme, body, token: j.token, lang: ar ? "ar" : "fr", why }),
      });
      const d = await r.json().catch(() => ({}));
      if (!r.ok) return d.error || t.erreur;
      if (d.id) ajouterMien({ id: d.id, path, name: t.anonyme, body, at: Date.now() });
      return "";
    } catch {
      return t.erreur;
    }
  }

  async function envoyer(e) {
    e.preventDefault();
    if (busy) return;
    // Un détail écrit sans choisir de raison compte comme « Autre raison ».
    const why = raison || "autre";
    const body = txt.trim();
    if (body) {
      setBusy(true);
      setErreur("");
      const err = await commenter(why, body);
      setBusy(false);
      if (err) return setErreur(err);
    }
    // Fermé pendant l'envoi : la raison est quand même gardée.
    ref.current?.close();
    onEnvoyer(why);
  }

  return (
    <dialog ref={ref} className="avis-pq" aria-labelledby="avis-pq-t" onClose={onFermer} onClick={(e) => e.target === e.currentTarget && fermer()}>
      <form className="avis-pq-box" onSubmit={envoyer}>
        <h2 id="avis-pq-t" className="avis-pq-t">{t.pourquoi}</h2>
        <p className="avis-pq-aide">{t.aide}</p>
        <div className="avis-pq-choix" role="radiogroup" aria-labelledby="avis-pq-t">
          {RAISONS.map((r) => (
            <label key={r.code} className="avis-pq-raison">
              <input type="radio" name="avis-raison" value={r.code} checked={raison === r.code} onChange={() => setRaison(r.code)} />
              {ar ? r.ar : r.fr}
            </label>
          ))}
        </div>
        <textarea className="avis-pq-txt" rows={2} maxLength={PRECISION_MAX} dir="auto" placeholder={t.precision} aria-label={t.precision} value={txt} onFocus={demanderJeton} onChange={(e) => setTxt(e.target.value)} />
        {txt.trim() && <p className="avis-pq-note">{t.note}</p>}
        {erreur && <p className="avis-pq-err" role="alert">{erreur}</p>}
        <div className="avis-pq-bas">
          <button type="button" className="avis-pq-passer" onClick={fermer}>{t.passer}</button>
          <button type="submit" className="avis-pq-envoyer" disabled={busy || (!raison && !txt.trim())}>{t.envoyer}</button>
        </div>
      </form>
    </dialog>
  );
}

export default function AvisUtile({ lang = "fr" }) {
  const t = TEXTES[lang] || TEXTES.fr;
  const ar = lang === "ar";
  const [vote, setVote] = useState(null);
  const [merci, setMerci] = useState(false);
  const [raison, setRaison] = useState(null);
  const [demande, setDemande] = useState(false);

  useEffect(() => {
    try {
      const v = localStorage.getItem(CLE_VOTE + location.pathname);
      if (v === "up" || v === "down") setVote(v);
      setRaison(localStorage.getItem(CLE_RAISON + location.pathname));
    } catch {}
  }, []);

  function voter(v) {
    if (v === "down" && !raison) setDemande(true);
    if (v === vote) return;
    const prev = vote;
    setVote(v);
    setMerci(true);
    ecrire(CLE_VOTE, v);
    const evt = { t: "vote", path: location.pathname, v };
    if (prev) evt.prev = prev;
    // 👎 devenu 👍 : la raison donnée est retirée avec le vote.
    if (v === "up" && raison) {
      evt.why = raison;
      setRaison(null);
      ecrire(CLE_RAISON, null);
    }
    queueTrackEvent(evt);
  }

  function envoyerRaison(why) {
    setDemande(false);
    setRaison(why);
    ecrire(CLE_RAISON, why);
    queueTrackEvent({ t: "vote-why", path: location.pathname, why });
  }

  return (
    <div className="avis-utile" dir={ar ? "rtl" : undefined} lang={ar ? "ar" : undefined}>
      <span className="avis-utile-q">{merci ? t.merci : t.q}</span>
      <span className="avis-utile-btns">
        {["up", "down"].map((v) => (
          <button key={v} type="button" className={`avis-utile-btn avis-utile-${v}`} aria-pressed={vote === v} onClick={() => voter(v)}>
            {POUCE}
            {v === "up" ? t.up : t.down}
          </button>
        ))}
      </span>
      {demande && <Pourquoi t={t} ar={ar} onFermer={() => setDemande(false)} onEnvoyer={envoyerRaison} />}
    </div>
  );
}
