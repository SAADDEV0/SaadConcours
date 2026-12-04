import { NextResponse } from "next/server";
import { trackPdfDownload, checkRateLimitLocal, getClientIp, getClientGeo, isBotRequest } from "@/lib/analytics";

const ALLOWED_KINDS = ["concours", "cours", "evaluation"];

// Public on purpose — this only increments a counter, same trust level as
// the existing public visitor-counter widget. Never fails the caller's
// download: a tracking error shouldn't be visible to a user just trying to
// get their PDF. Rate-limited per IP so it can't be spammed to inflate the
// admin's stats — 30 downloads/minute is well above any real user, even one
// batch-downloading a whole module's worth of concours.
export async function POST(req) {
  try {
    // Robots de centres de données : jamais comptés (voir isBotRequest).
    if (isBotRequest(req)) return NextResponse.json({ ok: true });
    const ip = getClientIp(req);
    const allowed = checkRateLimitLocal(`pdf:${ip}`, 1, 30, 60) > 0;
    if (!allowed) return NextResponse.json({ ok: true }); // silently drop, don't reveal the limiter to a caller probing it
    const { kind, id } = await req.json().catch(() => ({}));
    if (!ALLOWED_KINDS.includes(kind)) {
      return NextResponse.json({ error: "kind invalide" }, { status: 400 });
    }
    await trackPdfDownload(kind, id, { ip, ...getClientGeo(req) });
  } catch (err) {
    console.error("track pdf-download error", err);
  }
  return NextResponse.json({ ok: true });
}
