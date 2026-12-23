"use client";

import { useEffect, useMemo, useState } from "react";
import Icon from "../_ui/Icon";
import { Alert, Empty, ErrorState, Hero, Skeleton, Tabs } from "../_ui/kit";
import { useConfirm, useToast } from "../_ui/feedback";
import { RAISONS } from "@/lib/avisRaisons";
import { api } from "../_lib/api";
import { useJson } from "../_lib/content";
import { mutateJson } from "../_lib/repo";
import { dateTimeFr, matchQuery, num, plural } from "../_lib/format";

// Modération des commentaires publics (app/_shared/Commentaires.js,
// lib/comments.js). Rien n'est visible sur le site avant « Publier ».
// Répondre à un commentaire en attente le publie avec la réponse.
// « Ajouter à la FAQ » : une question publiée et répondue, sous un chapitre,
// devient une entrée de public/data/faq.json (un commit = un déploiement),
// affichée en texte dans la page statique (app/_shared/FaqChapitre.js).

const FAQ_PATH = "data/faq.json";
// Les pages qui affichent la FAQ : les chapitres (Licence, Droit, Bac, Prépa, Master).
const FAQ_PAGE_RE = /^\/(?:(?:cours|droit)\/[^/]+\/[^/]+|(?:bac|prepa)\/[^/]+\/[^/]+\/[^/]+|master\/cours\/[^/]+\/[^/]+)$/;
// Formules de politesse retirées de la réponse proposée pour la FAQ
// (« Merci… », « شكرًا… », « بالتوفيق… », « Bon courage… » sur leur ligne).
const POLITESSE_RE = /^(?:merci|شكر|بالتوفيق|bon courage|bonne révision)[^\n]*$/gimu;

function reponseFaq(text) {
  return String(text || "")
    .replace(/[ \t]*\p{Extended_Pictographic}\uFE0F?/gu, "")
    .replace(POLITESSE_RE, "")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

const SECTIONS = {
  cours: "Cours Licence",
  droit: "Cours Droit",
  bac: "Bac",
  prepa: "Prépa",
  master: "Cours Master",
  tafem: "TAFEM",
  concours: "Concours",
  blog: "Blog",
  boutique: "Boutique",
  evaluation: "QCM",
};

function sectionOf(path) {
  return SECTIONS[String(path || "").split("/")[1]] || "Autre";
}

function pageLabel(path) {
  const parts = String(path || "").split("/").filter(Boolean).slice(1);
  try {
    return parts.map((p) => decodeURIComponent(p).replace(/-/g, " ")).join(" › ");
  } catch {
    return parts.join(" › ");
  }
}

function FaqForm({ c, busy, onSave, onCancel }) {
  const [q, setQ] = useState(c.body);
  const [a, setA] = useState(() => reponseFaq(c.reply?.body));
  return (
    <form
      onSubmit={async (e) => {
        e.preventDefault();
        if (await onSave(c, q, a)) onCancel();
      }}
      style={{ display: "flex", flexDirection: "column", gap: 8, padding: 12, border: "1px dashed var(--ax-line)", borderRadius: 8 }}
    >
      <div className="ax-muted" style={{ fontSize: 12 }}>
        Question et réponse telles qu&apos;elles s&apos;afficheront dans « Questions fréquentes », sans prénom. Reformule la question en vraie question si besoin ; Markdown accepté
        dans la réponse.
      </div>
      <input className="ax-input" dir="auto" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Question" required />
      <textarea className="ax-input" rows={6} dir="auto" value={a} onChange={(e) => setA(e.target.value)} placeholder="Réponse" required />
      <div style={{ display: "flex", gap: 8 }}>
        <button type="submit" className="ax-btn primary" disabled={busy || !q.trim() || !a.trim()}>
          <Icon name="plus" size="sm" /> Ajouter à la FAQ du chapitre
        </button>
        <button type="button" className="ax-btn ghost" onClick={onCancel}>
          Annuler
        </button>
      </div>
    </form>
  );
}

function CommentCard({ c, pending, busy, inFaq, onApprove, onDelete, onReply, onFaq }) {
  const [open, setOpen] = useState(false);
  const [faqOpen, setFaqOpen] = useState(false);
  const [text, setText] = useState(c.reply?.body || "");
  const faqPossible = !pending && c.reply && FAQ_PAGE_RE.test(c.path);
  return (
    <article className="ax-card" style={{ display: "flex", flexDirection: "column", gap: 10 }}>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "4px 12px", alignItems: "baseline" }}>
        <strong dir="auto">{c.name}</strong>
        <span className="ax-muted">{dateTimeFr(c.at)}</span>
        <span className="ax-pill">{sectionOf(c.path)}</span>
        {c.why && (
          <span className="ax-pill amber" title="Écrit dans le pop-up « Pourquoi ? » après un 👎 (raison visible ici seulement)">
            👎 {RAISONS.find((r) => r.code === c.why)?.court || c.why}
          </span>
        )}
        <a href={`${c.path}#commentaires`} target="_blank" rel="noreferrer" className="ax-muted" style={{ overflowWrap: "anywhere" }}>
          {pageLabel(c.path)} <Icon name="external" size="sm" />
        </a>
        {c.net && <span className="ax-muted" title="Réseau (adresse IP tronquée)">{c.net}</span>}
      </div>
      <p dir="auto" style={{ margin: 0, whiteSpace: "pre-wrap", overflowWrap: "anywhere", lineHeight: 1.55 }}>
        {c.body}
      </p>
      {c.reply && !open && (
        <div style={{ borderInlineStart: "3px solid var(--ax-accent)", paddingInlineStart: 12 }}>
          <div className="ax-muted" style={{ fontSize: 12 }}>Ta réponse</div>
          <p dir="auto" style={{ margin: 0, whiteSpace: "pre-wrap" }}>
            {c.reply.body}
          </p>
        </div>
      )}
      {open && (
        <form
          onSubmit={async (e) => {
            e.preventDefault();
            if (await onReply(c, text)) setOpen(false);
          }}
          style={{ display: "flex", flexDirection: "column", gap: 8 }}
        >
          <textarea className="ax-input" rows={4} dir="auto" placeholder="Ta réponse (vide = retirer la réponse)" value={text} onChange={(e) => setText(e.target.value)} autoFocus />
          <div style={{ display: "flex", gap: 8 }}>
            <button type="submit" className="ax-btn primary" disabled={busy}>
              <Icon name="send" size="sm" /> {pending ? "Répondre et publier" : "Enregistrer la réponse"}
            </button>
            <button type="button" className="ax-btn ghost" onClick={() => setOpen(false)}>
              Annuler
            </button>
          </div>
        </form>
      )}
      {faqOpen && <FaqForm c={c} busy={busy} onSave={onFaq} onCancel={() => setFaqOpen(false)} />}
      {!open && !faqOpen && (
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
          {pending && (
            <button type="button" className="ax-btn primary" disabled={busy} onClick={() => onApprove([c.id])}>
              <Icon name="check" size="sm" /> Publier
            </button>
          )}
          <button type="button" className="ax-btn" disabled={busy} onClick={() => setOpen(true)}>
            <Icon name="edit" size="sm" /> {c.reply ? "Modifier la réponse" : "Répondre"}
          </button>
          {faqPossible &&
            (inFaq ? (
              <span className="ax-pill" title="Cette question est dans « Questions fréquentes » du chapitre">
                <Icon name="check" size="sm" /> Dans la FAQ
              </span>
            ) : (
              <button type="button" className="ax-btn" disabled={busy} onClick={() => setFaqOpen(true)}>
                <Icon name="plus" size="sm" /> Ajouter à la FAQ
              </button>
            ))}
          <button type="button" className="ax-btn danger" disabled={busy} onClick={() => onDelete(c, pending)}>
            <Icon name="trash" size="sm" /> Supprimer
          </button>
        </div>
      )}
    </article>
  );
}

export default function Comments() {
  const [data, setData] = useState(null);
  const [error, setError] = useState("");
  const [tab, setTab] = useState("pending");
  const [q, setQ] = useState("");
  const [busy, setBusy] = useState(false);
  const toast = useToast();
  const confirm = useConfirm();
  const faq = useJson(FAQ_PATH, { fallback: [] });
  const faqIds = useMemo(() => new Set((faq.data || []).map((x) => x.commentId).filter(Boolean)), [faq.data]);

  function load() {
    setError("");
    api("/api/admin/comments").then(setData).catch((e) => setError(e.message));
  }
  useEffect(load, []);

  const list = useMemo(
    () => (data?.[tab] || []).filter((c) => matchQuery(`${c.name} ${c.body} ${c.path} ${sectionOf(c.path)}`, q)),
    [data, tab, q]
  );

  async function post(body, ok) {
    setBusy(true);
    try {
      const r = await api("/api/admin/comments", { method: "POST", body });
      toast.success(ok(r));
      load();
      return true;
    } catch (err) {
      toast.error("Action impossible", err.message);
      return false;
    } finally {
      setBusy(false);
    }
  }

  const approve = (ids) => post({ action: "approve", ids }, (r) => (r.done > 1 ? `${plural(r.done, "commentaire publié", "commentaires publiés")}` : "Commentaire publié"));

  async function approveAll() {
    const ids = list.map((c) => c.id);
    const ok = await confirm({ title: `Publier ${plural(ids.length, "commentaire")} ?`, body: "Ils seront visibles par tous sur leurs pages.", confirmLabel: "Tout publier" });
    if (ok) approve(ids);
  }

  async function remove(c, pending) {
    const ok = await confirm({
      title: `Supprimer le commentaire de ${c.name} ?`,
      body: pending ? "Il ne sera jamais publié." : "Il disparaît de la page tout de suite.",
      confirmLabel: "Supprimer",
      tone: "danger",
    });
    if (ok) post({ action: pending ? "reject" : "delete", ids: [c.id] }, () => "Commentaire supprimé");
  }

  async function addToFaq(c, q, a) {
    setBusy(true);
    try {
      await mutateJson(
        FAQ_PATH,
        (list) => {
          if (list.some((x) => x.commentId === c.id)) return { data: null };
          const entry = {
            id: `com-${c.id}`,
            path: c.path,
            q: q.trim(),
            a: a.trim(),
            lang: c.lang === "ar" ? "ar" : "fr",
            source: "commentaire",
            commentId: c.id,
            at: new Date().toISOString().slice(0, 10),
          };
          return {
            data: [...list, entry],
            message: `FAQ : question d'élève ajoutée sous ${c.path}`,
            audit: { action: "create", resource: "faq", id: entry.id, label: `FAQ ${c.path}` },
          };
        },
        { fallback: [] }
      );
      toast.success("Ajouté à la FAQ du chapitre", "En ligne après le déploiement (3 à 5 min).");
      return true;
    } catch (err) {
      toast.error("Ajout impossible", err.message);
      return false;
    } finally {
      setBusy(false);
    }
  }

  const reply = (c, text) => post({ action: "reply", id: c.id, body: text }, () => (text.trim() ? "Réponse publiée" : "Réponse retirée"));

  const nPending = data?.pending?.length || 0;
  const nPublished = data?.published?.length || 0;

  return (
    <>
      <Hero
        icon="💬"
        eyebrow="Diffusion · Communauté"
        title="Commentaires"
        stats={data ? [{ value: num(nPending), label: "en attente" }, { value: num(nPublished), label: "publiés" }] : []}
      >
        Les questions des élèves sous les chapitres, sujets de concours, articles, cahiers et QCM, et les détails écrits après un 👎. Rien n&apos;apparaît sur le site avant que tu cliques sur « Publier ».
      </Hero>

      <Alert tone="info" title="Anti-spam déjà appliqué avant d'arriver ici">
        Robots et centres de données écartés, champ piège, délai minimal de 4 s, 3 commentaires / 10 min et 10 / jour par IP, liens, numéros de téléphone et doublons refusés, file d&apos;attente
        limitée à 300.
      </Alert>

      {error && <ErrorState error={error} onRetry={load} />}
      {!data && !error && <Skeleton rows={5} height={90} />}
      {data && (
        <div className="ax-stack">
          <Tabs
            tabs={[
              { key: "pending", label: "En attente", icon: "clock", count: nPending, tone: nPending ? "amber" : "" },
              { key: "published", label: "Publiés", icon: "check", count: nPublished },
            ]}
            value={tab}
            onChange={setTab}
          />
          <div className="ax-toolbar ax-mb0">
            <div className="ax-search">
              <Icon name="search" size="sm" />
              <input className="ax-input" placeholder="Rechercher un nom, un mot, une page…" value={q} onChange={(e) => setQ(e.target.value)} />
            </div>
            <button type="button" className="ax-btn" onClick={load} disabled={busy}>
              <Icon name="refresh" size="sm" /> Actualiser
            </button>
            {tab === "pending" && list.length > 1 && (
              <button type="button" className="ax-btn primary" onClick={approveAll} disabled={busy}>
                <Icon name="check" size="sm" /> Tout publier ({list.length})
              </button>
            )}
          </div>
          {!list.length ? (
            <Empty icon={tab === "pending" ? "check" : "mail"} title={q ? "Aucun commentaire ne correspond" : tab === "pending" ? "Aucun commentaire en attente" : "Aucun commentaire publié"} />
          ) : (
            list.map((c) => <CommentCard key={c.id} c={c} pending={tab === "pending"} busy={busy} inFaq={faqIds.has(c.id)} onApprove={approve} onDelete={remove} onReply={reply} onFaq={addToFaq} />)
          )}
        </div>
      )}
    </>
  );
}
