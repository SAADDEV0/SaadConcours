import { NextResponse } from "next/server";
import { checkRateLimit, getClientIp, isBotRequest } from "@/lib/analytics";
import { addPending, checkFormToken, createFormToken, listPublished, normalizePath, validateComment } from "@/lib/comments";

// Public : le bloc de commentaires des pages (app/_shared/Commentaires.js).
// Volontairement hors de PROTECTED_PREFIXES (lib/adminAuth.js). Toutes les
// protections anti-spam sont décrites en tête de lib/comments.js.
export const dynamic = "force-dynamic";

const NO_STORE = { "Cache-Control": "private, no-store" };

// GET /api/comments?path=/cours/x/y → commentaires publiés + jeton du formulaire.
export async function GET(req) {
  const path = normalizePath(new URL(req.url).searchParams.get("path"));
  if (!path) return NextResponse.json({ error: "Page inconnue." }, { status: 400, headers: NO_STORE });

  const allowed = await checkRateLimit(`comments-read:${getClientIp(req)}`, 120, 600);
  if (!allowed) return NextResponse.json({ error: "Trop de requêtes." }, { status: 429, headers: NO_STORE });

  try {
    const [comments, token] = await Promise.all([listPublished(path), createFormToken(path)]);
    return NextResponse.json({ comments, token }, { headers: NO_STORE });
  } catch (err) {
    console.error("comments list error", err);
    return NextResponse.json({ comments: [], token: await createFormToken(path) }, { headers: NO_STORE });
  }
}

// POST { path, name, body, token, lang, site (piège), why (raison d'un 👎) }
export async function POST(req) {
  const fakeOk = () => NextResponse.json({ ok: true, pending: true }, { headers: NO_STORE });
  const fail = (error, status = 400) => NextResponse.json({ error }, { status, headers: NO_STORE });

  const body = await req.json().catch(() => null);
  if (!body || typeof body !== "object") return fail("Requête invalide.");

  // Robots et champ piège : réponse « ok », rien d'enregistré.
  if (isBotRequest(req)) return fakeOk();
  if (typeof body.site === "string" && body.site.trim()) return fakeOk();

  const path = normalizePath(body.path);
  if (!path) return fail("Page inconnue.");

  const tokenState = await checkFormToken(body.token, path);
  if (tokenState === "invalid") return fail("La page a expiré : recharge-la puis renvoie ton commentaire.");
  if (tokenState === "fast") return fail("Prends quelques secondes pour relire ton commentaire avant de l'envoyer.");

  const v = validateComment(body.name, body.body);
  if (v.error) return fail(v.error);

  const ip = getClientIp(req);
  const [shortOk, dayOk] = await Promise.all([
    checkRateLimit(`comments-post:${ip}`, 3, 600),
    checkRateLimit(`comments-post-day:${ip}`, 10, 86400),
  ]);
  if (!shortOk || !dayOk) return fail("Tu as envoyé beaucoup de commentaires : réessaie un peu plus tard.", 429);

  try {
    const r = await addPending({ path, name: v.name, body: v.body, lang: body.lang, ip, why: body.why });
    if (r.full) return fail("Les commentaires sont momentanément fermés, réessaie demain.", 503);
    if (r.duplicate) return NextResponse.json({ ok: true, pending: true }, { headers: NO_STORE });
    return NextResponse.json({ ok: true, pending: true, id: r.id }, { headers: NO_STORE });
  } catch (err) {
    console.error("comments add error", err);
    return fail("Erreur serveur, réessaie plus tard.", 500);
  }
}
