"use client";

import { useEffect, useMemo, useState } from "react";
import Icon from "../_ui/Icon";
import { Alert, Empty, ErrorState, Hero, Skeleton, Tabs } from "../_ui/kit";
import { useConfirm, useToast } from "../_ui/feedback";
import { api } from "../_lib/api";
import { dateTimeFr, matchQuery, num, plural } from "../_lib/format";

// Modération des commentaires publics (app/_shared/Commentaires.js,
// lib/comments.js). Rien n'est visible sur le site avant « Publier ».
// Répondre à un commentaire en attente le publie avec la réponse.

const SECTIONS = {
  cours: "Cours Licence",
  droit: "Cours Droit",
  bac: "Bac",
  prepa: "Prépa",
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

function CommentCard({ c, pending, busy, onApprove, onDelete, onReply }) {
  const [open, setOpen] = useState(false);
  const [text, setText] = useState(c.reply?.body || "");
  return (
    <article className="ax-card" style={{ display: "flex", flexDirection: "column", gap: 10 }}>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "4px 12px", alignItems: "baseline" }}>
        <strong dir="auto">{c.name}</strong>
        <span className="ax-muted">{dateTimeFr(c.at)}</span>
        <span className="ax-pill">{sectionOf(c.path)}</span>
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
      {!open && (
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
          {pending && (
            <button type="button" className="ax-btn primary" disabled={busy} onClick={() => onApprove([c.id])}>
              <Icon name="check" size="sm" /> Publier
            </button>
          )}
          <button type="button" className="ax-btn" disabled={busy} onClick={() => setOpen(true)}>
            <Icon name="edit" size="sm" /> {c.reply ? "Modifier la réponse" : "Répondre"}
          </button>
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
        Les questions des élèves sous les chapitres, sujets de concours, articles, cahiers et QCM. Rien n&apos;apparaît sur le site avant que tu cliques sur « Publier ».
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
            list.map((c) => <CommentCard key={c.id} c={c} pending={tab === "pending"} busy={busy} onApprove={approve} onDelete={remove} onReply={reply} />)
          )}
        </div>
      )}
    </>
  );
}
