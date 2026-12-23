"use client";

import { useEffect, useRef, useState } from "react";

// Questions et commentaires en bas des chapitres (cours, droit, bac, prépa),
// des sujets de concours, des articles, des cahiers, des QCM et du TAFEM.
//
// La page reste statique : ce bloc n'appelle /api/comments (Worker + D1)
// que lorsque le lecteur approche du bas de la page, une seule fois. Les
// commentaires sont modérés (/admin/commentaires) : celui qu'on envoie
// s'affiche tout de suite pour son auteur, avec la mention « en attente »,
// gardée dans localStorage jusqu'à sa publication. Anti-spam : voir
// lib/comments.js.

const NAME_MAX = 40;
const BODY_MAX = 1500;
const MINE_TTL = 30 * 86400000;

const INVITES = {
  chapitre: "Une question sur ce chapitre, un passage pas clair, une erreur repérée ? Écris-la ici.",
  concours: "Une question sur ce sujet, une autre méthode de correction, une info sur ce concours ? Écris-la ici.",
  article: "Une question ou une expérience à partager sur ce sujet ? Écris-la ici.",
  tafem: "Une question sur le TAFEM, une réponse à discuter, une autre méthode ? Écris-la ici.",
  cahier: "Une question sur ce cahier (contenu, niveau, livraison) ? Écris-la ici.",
  qcm: "Une question sur une réponse de ce QCM ? Écris-la ici.",
};

const TEXTES = {
  fr: {
    titre: "Questions et commentaires",
    aucun: "Aucun commentaire pour l'instant. Sois le premier à poser ta question !",
    nom: "Ton prénom",
    texte: "Ton commentaire",
    envoyer: "Publier",
    envoi: "Envoi…",
    merci: "Merci ! Ton commentaire sera visible par tous après validation.",
    attente: "En attente de validation",
    equipe: "SaadConcours",
    regle: "Pas de liens ni de numéros de téléphone. Les commentaires sont relus avant publication.",
    erreur: "Envoi impossible, vérifie ta connexion et réessaie.",
    charge: "Chargement des commentaires…",
    locale: "fr-FR",
  },
  ar: {
    titre: "أسئلة وتعليقات",
    aucun: "لا توجد تعليقات بعد. كن أول من يطرح سؤاله!",
    nom: "اسمك",
    texte: "تعليقك",
    envoyer: "نشر",
    envoi: "جارٍ الإرسال…",
    merci: "شكرا! سيظهر تعليقك للجميع بعد المراجعة.",
    attente: "في انتظار المراجعة",
    equipe: "SaadConcours",
    regle: "يمنع وضع الروابط وأرقام الهاتف. تتم مراجعة التعليقات قبل نشرها.",
    erreur: "تعذر الإرسال، تحقق من اتصالك وأعد المحاولة.",
    charge: "جارٍ تحميل التعليقات…",
    locale: "ar-MA",
    invite: "عندك سؤال على هذا الدرس، فقرة غير واضحة أو خطأ؟ اكتبه هنا.",
  },
};

export function cleanPath() {
  let p = location.pathname;
  if (p.length > 1 && p.endsWith("/")) p = p.slice(0, -1);
  return p;
}

function readMine(path) {
  try {
    const all = JSON.parse(localStorage.getItem("sc_comments_mine") || "[]");
    return Array.isArray(all) ? all.filter((c) => c && c.path === path && Date.now() - c.at < MINE_TTL) : [];
  } catch {
    return [];
  }
}

function writeMine(update) {
  try {
    const all = JSON.parse(localStorage.getItem("sc_comments_mine") || "[]");
    const next = update(Array.isArray(all) ? all.filter((c) => c && Date.now() - c.at < MINE_TTL) : []);
    localStorage.setItem("sc_comments_mine", JSON.stringify(next.slice(-30)));
  } catch {}
}

// Détail écrit après un 👎 (AvisUtile.js) : même file de validation, affiché
// « en attente » pour son auteur comme un commentaire envoyé d'ici.
const MIEN_EVT = "sc-commentaire-mien";

export function ajouterMien(c) {
  writeMine((all) => [...all, c]);
  window.dispatchEvent(new Event(MIEN_EVT));
}

function initiale(name) {
  return (String(name || "?").trim()[0] || "?").toUpperCase();
}

function Commentaire({ c, t, pending }) {
  const date = new Date(c.at).toLocaleDateString(t.locale, { day: "numeric", month: "short", year: "numeric" });
  return (
    <li className={`com-item${pending ? " com-pending" : ""}`}>
      <span className="com-avatar" aria-hidden="true">
        {initiale(c.name)}
      </span>
      <div className="com-main">
        <div className="com-meta">
          <strong className="com-name" dir="auto">
            {c.name}
          </strong>
          <span className="com-date">{date}</span>
          {pending && <span className="com-badge">{t.attente}</span>}
        </div>
        <p className="com-body" dir="auto">
          {c.body}
        </p>
        {c.reply && (
          <div className="com-reply">
            <div className="com-meta">
              <strong className="com-name com-team">{t.equipe}</strong>
            </div>
            <p className="com-body" dir="auto">
              {c.reply.body}
            </p>
          </div>
        )}
      </div>
    </li>
  );
}

export default function Commentaires({ lang = "fr", type = "chapitre" }) {
  const ar = lang === "ar";
  const t = TEXTES[ar ? "ar" : "fr"];
  const invite = ar ? t.invite : INVITES[type] || INVITES.chapitre;
  const ref = useRef(null);
  const [state, setState] = useState({ loaded: false, comments: [], token: null, error: false });
  const [mine, setMine] = useState([]);
  const [name, setName] = useState("");
  const [body, setBody] = useState("");
  const [site, setSite] = useState("");
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState(null);

  // Chargement au moment où le bloc approche de l'écran, pas avant.
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const path = cleanPath();
    try {
      setName(localStorage.getItem("sc_comment_name") || "");
    } catch {}
    let done = false;
    function load() {
      if (done) return;
      done = true;
      fetch(`/api/comments?path=${encodeURIComponent(path)}`)
        .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
        .then((d) => {
          const comments = Array.isArray(d.comments) ? d.comments : [];
          const published = new Set(comments.map((c) => c.id));
          writeMine((all) => all.filter((c) => !published.has(c.id)));
          setMine(readMine(path));
          setState({ loaded: true, comments, token: d.token || null, error: false });
        })
        .catch(() => setState({ loaded: true, comments: [], token: null, error: true }));
    }
    if (!("IntersectionObserver" in window)) {
      load();
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          io.disconnect();
          load();
        }
      },
      { rootMargin: "600px 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const maj = () => setMine(readMine(cleanPath()));
    window.addEventListener(MIEN_EVT, maj);
    return () => window.removeEventListener(MIEN_EVT, maj);
  }, []);

  async function envoyer(e) {
    e.preventDefault();
    if (busy) return;
    setBusy(true);
    setMsg(null);
    const path = cleanPath();
    try {
      const r = await fetch("/api/comments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ path, name, body, token: state.token, lang, site }),
      });
      const d = await r.json().catch(() => ({}));
      if (!r.ok) {
        setMsg({ tone: "err", text: d.error || t.erreur });
        return;
      }
      try {
        localStorage.setItem("sc_comment_name", name.trim());
      } catch {}
      if (d.id) {
        const c = { id: d.id, path, name: name.trim(), body: body.trim(), at: Date.now() };
        writeMine((all) => [...all, c]);
        setMine(readMine(path));
      }
      setBody("");
      setMsg({ tone: "ok", text: t.merci });
    } catch {
      setMsg({ tone: "err", text: t.erreur });
    } finally {
      setBusy(false);
    }
  }

  const total = state.comments.length;

  return (
    <section ref={ref} className="com" id="commentaires" dir={ar ? "rtl" : undefined} lang={ar ? "ar" : undefined} aria-labelledby="com-titre">
      <h2 className="com-titre" id="com-titre">
        {t.titre}
        {total > 0 && <span className="com-count">{total}</span>}
      </h2>
      <p className="com-invite">{invite}</p>

      {!state.loaded ? (
        <p className="com-vide">{t.charge}</p>
      ) : state.error && mine.length === 0 ? (
        <p className="com-vide">{t.erreur}</p>
      ) : total + mine.length === 0 ? (
        <p className="com-vide">{t.aucun}</p>
      ) : (
        <ul className="com-list">
          {state.comments.map((c) => (
            <Commentaire key={c.id} c={c} t={t} />
          ))}
          {mine.map((c) => (
            <Commentaire key={c.id} c={c} t={t} pending />
          ))}
        </ul>
      )}

      <form className="com-form" onSubmit={envoyer}>
        <input
          className="com-input"
          type="text"
          name="prenom"
          autoComplete="given-name"
          placeholder={t.nom}
          aria-label={t.nom}
          required
          minLength={2}
          maxLength={NAME_MAX}
          value={name}
          onChange={(e) => setName(e.target.value)}
          dir="auto"
        />
        {/* Piège à robots : invisible pour un humain, rempli par un robot. */}
        <div className="com-hp" aria-hidden="true">
          <label>
            Site web
            <input type="text" name="site" tabIndex={-1} autoComplete="off" value={site} onChange={(e) => setSite(e.target.value)} />
          </label>
        </div>
        <textarea
          className="com-input com-textarea"
          name="commentaire"
          placeholder={t.texte}
          aria-label={t.texte}
          required
          minLength={3}
          maxLength={BODY_MAX}
          rows={4}
          value={body}
          onChange={(e) => setBody(e.target.value)}
          dir="auto"
        />
        <div className="com-actions">
          <span className="com-regle">{t.regle}</span>
          <span className="com-compteur" aria-live="polite">
            {body.length > BODY_MAX - 200 ? `${body.length}/${BODY_MAX}` : ""}
          </span>
          <button type="submit" className="com-btn" disabled={busy || !state.token}>
            {busy ? t.envoi : t.envoyer}
          </button>
        </div>
        {msg && (
          <p className={`com-msg com-msg-${msg.tone}`} role={msg.tone === "err" ? "alert" : "status"}>
            {msg.text}
          </p>
        )}
      </form>
    </section>
  );
}
