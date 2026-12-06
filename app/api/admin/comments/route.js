import { NextResponse } from "next/server";
import { approve, listForAdmin, pendingCount, reject, removePublished, setReply } from "@/lib/comments";
import { recordAudit } from "@/lib/auditLog";

// Modération des commentaires (/admin/commentaires). Protégé comme tout
// /api/admin/* (lib/adminAuth.js › needsAuth).
export const dynamic = "force-dynamic";

const NO_STORE = { "Cache-Control": "private, no-store" };

// GET → { pending, published } ; GET ?count=1 → { pending: n } (pastille du menu).
export async function GET(req) {
  if (new URL(req.url).searchParams.get("count")) {
    return NextResponse.json({ pending: await pendingCount() }, { headers: NO_STORE });
  }
  return NextResponse.json(await listForAdmin(), { headers: NO_STORE });
}

// POST { action: "approve" | "reject" | "delete", ids: [...] }
//      { action: "reply", id, body }   (body vide = réponse retirée)
export async function POST(req) {
  const body = await req.json().catch(() => null);
  const action = body?.action;

  if (action === "reply") {
    const id = String(body.id || "");
    const c = await setReply(id, body.body);
    if (!c) return NextResponse.json({ error: "Commentaire introuvable." }, { status: 404 });
    recordAudit({ action: "update", resource: "comments", id, label: `Réponse à ${c.name} (${c.path})` });
    return NextResponse.json({ ok: true, comment: c });
  }

  const ids = Array.isArray(body?.ids) ? body.ids.map(String).slice(0, 200) : [];
  if (!ids.length) return NextResponse.json({ error: "Aucun commentaire choisi." }, { status: 400 });
  const run = { approve, reject, delete: removePublished }[action];
  if (!run) return NextResponse.json({ error: "Action inconnue." }, { status: 400 });

  let done = 0;
  for (const id of ids) {
    const c = await run(id);
    if (!c) continue;
    done++;
    recordAudit({
      action: action === "approve" ? "update" : "delete",
      resource: "comments",
      id,
      label: `${action === "approve" ? "Commentaire publié" : "Commentaire supprimé"} : ${c.name} (${c.path})`,
    });
  }
  return NextResponse.json({ ok: true, done });
}
