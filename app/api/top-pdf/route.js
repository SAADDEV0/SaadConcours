import { NextResponse } from "next/server";
import { getTopPdfSemaine } from "@/lib/analytics";

// Public : « Les plus téléchargés cette semaine » sur l'accueil
// (app/_shared/topPdf.js). Renvoie des identifiants bruts « kind:id » et leur
// nombre de téléchargements sur 7 jours ; c'est le navigateur qui les
// transforme en titres (/top-pdf-titres.json), pour que le Worker n'ait pas à
// charger concours.json.
//
// Réponse gardée une heure dans le cache de Cloudflare (Cache API) : une
// seule lecture D1 par heure et par centre de données, quel que soit le
// nombre de visiteurs. En local (pas de `caches`), lecture directe.
export const dynamic = "force-dynamic";

const TTL = 3600;

export async function GET(req) {
  const cache = typeof caches !== "undefined" && caches.default ? caches.default : null;
  const cle = new Request(new URL("/api/top-pdf", req.url).toString());
  if (cache) {
    const hit = await cache.match(cle).catch(() => null);
    if (hit) return hit;
  }

  let items = [];
  try {
    items = (await getTopPdfSemaine(40)).map(({ member, score }) => ({ k: member, n: score }));
  } catch (err) {
    console.error("top-pdf error", err);
    return NextResponse.json({ items: [] }, { headers: { "Cache-Control": "public, max-age=60" } });
  }

  const res = NextResponse.json({ items }, { headers: { "Cache-Control": `public, max-age=600, s-maxage=${TTL}` } });
  if (cache) await cache.put(cle, res.clone()).catch(() => {});
  return res;
}
