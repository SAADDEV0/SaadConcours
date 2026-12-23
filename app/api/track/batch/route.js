import { NextResponse } from "next/server";
import {
  trackAdEvent,
  trackShopEvent,
  trackConcoursView,
  trackPageview,
  trackPathView,
  trackPdfDownload,
  trackSearchMiss,
  trackEngagement,
  trackVote,
  trackVoteWhy,
  checkRateLimitBulk,
  checkRateLimitLocal,
  getClientIp,
  getClientGeo,
  isBotRequest,
  trackBotVisit,
} from "@/lib/analytics";

// One endpoint for every /api/track/* counter, so a visitor's whole session
// costs one function invocation instead of one per event. See the batching
// block in app/_shared/chrome.js for the client half and why it exists.
//
// The single-event routes are deliberately still in place: a visitor on an
// already-cached page keeps posting to them until they reload, and this
// endpoint is not a reason to start dropping those events on the floor.
//
// Validation and rate limits below are copied from those routes rather than
// relaxed — arriving in a batch must not buy an event weaker checks than it
// would have got arriving alone.

// Bounds the work a single request can ask for. The client flushes at 25.
const MAX_EVENTS = 40;

const SOURCE_RE = /^[a-z0-9._-]{1,32}$/;
const PATH_RE = /^\/[a-zA-Z0-9\-_/]{0,180}$/;
// Chapitres : /cours|droit/<module>/<chapitre>, /master/cours/<module>/<chapitre>,
// /bac/<niveau>/<matière>/<chapitre> et /prepa/<option>/<module>/<chapitre>.
const VOTE_PATH_RE = /^\/(?:(?:cours|droit|master\/cours)\/[^/]+\/[^/]+|(?:bac|prepa)\/[^/]+\/[^/]+\/[^/]+)$/;

function votePath(raw) {
  const path = sanitizePath(raw);
  return path && VOTE_PATH_RE.test(path) ? path : null;
}
const AD_TYPES = ["view", "click"];
const PDF_KINDS = ["concours", "cours", "evaluation"];
// Appareil de la première page de session : m = mobile, t = tablette, d = ordinateur.
const DEVICES = ["m", "t", "d"];

function sanitizeSource(raw) {
  if (typeof raw !== "string") return null;
  const s = raw.toLowerCase().trim();
  return SOURCE_RE.test(s) ? s : "autre";
}

function sanitizePath(raw) {
  if (typeof raw !== "string") return null;
  let p = raw.split("?")[0].split("#")[0];
  if (p.length > 1 && p.endsWith("/")) p = p.slice(0, -1);
  return PATH_RE.test(p) ? p : null;
}

// Temps passé (initEngagement dans _shared/chrome.js) : bornes identiques à
// celles du navigateur — 30 min par page vue, 60 pages par visite.
const SID_RE = /^[a-z0-9]{6,32}$/;
const PAGE_MAX_S = 30 * 60;
const MAX_PAGES = 60;

function sanitizeSeconds(raw) {
  const n = Math.round(Number(raw));
  return Number.isFinite(n) && n > 0 ? Math.min(PAGE_MAX_S, n) : 0;
}

function sanitizeEngage(e) {
  if (typeof e.sid !== "string" || !SID_RE.test(e.sid)) return null;
  const path = sanitizePath(e.path);
  if (!path || !Array.isArray(e.pages)) return null;
  const pages = [];
  for (const p of e.pages.slice(0, MAX_PAGES)) {
    const pp = Array.isArray(p) ? sanitizePath(p[0]) : null;
    if (pp) pages.push([pp, sanitizeSeconds(p[1])]);
  }
  if (!pages.length) return null;
  return {
    sid: e.sid,
    start: Number(e.start) || 0,
    path,
    s: sanitizeSeconds(e.s),
    n: e.n === 1 ? 1 : 0,
    src: e.src ? sanitizeSource(e.src) : null,
    dv: DEVICES.includes(e.dv) ? e.dv : null,
    pages,
  };
}

// limit: [limiter key prefix, max per window, window seconds] — same triples
// the individual routes use, so an IP's budget per counter is unchanged.
const HANDLERS = {
  pageview: {
    limit: ["pageview", 20, 60],
    run: (e) => trackPageview(sanitizeSource(e.source)),
  },
  "page-path": {
    limit: ["pagepath", 60, 60],
    run: (e, ctx) => {
      const path = sanitizePath(e.path);
      // first === false : page suivante de la même session → vue comptée,
      // mais pas de nouvelle entrée ville / journal des visiteurs.
      const first = e.first !== false;
      const device = first && DEVICES.includes(e.dv) ? e.dv : null;
      return path ? trackPathView(path, ctx, { first, source: first && e.source ? sanitizeSource(e.source) : null, device }) : null;
    },
  },
  ad: {
    limit: ["ad", 60, 60],
    run: (e) => {
      if (!e.id || typeof e.id !== "string" || e.id.length > 100) return null;
      if (!AD_TYPES.includes(e.type)) return null;
      return trackAdEvent(e.id, e.type);
    },
  },
  shop: {
    limit: ["shop", 60, 60],
    run: (e) => {
      if (!e.id || typeof e.id !== "string" || e.id.length > 120) return null;
      if (!AD_TYPES.includes(e.type)) return null;
      return trackShopEvent(e.id, e.type);
    },
  },
  "concours-view": {
    limit: ["view", 60, 60],
    run: (e) => (e.id ? trackConcoursView(e.id) : null),
  },
  "pdf-download": {
    limit: ["pdf", 30, 60],
    run: (e, ctx) => (PDF_KINDS.includes(e.kind) ? trackPdfDownload(e.kind, e.id, ctx) : null),
  },
  engage: {
    limit: ["engage", 60, 60],
    run: (e, ctx) => {
      const clean = sanitizeEngage(e);
      return clean ? trackEngagement(clean, ctx) : null;
    },
  },
  // 👍 / 👎 en bas d'un chapitre (AvisUtile.js). Un vote par page et par
  // navigateur côté client ; ici, 30 par heure et par IP au plus, pour qu'un
  // robot ne puisse ni fausser les avis ni vider le quota KV.
  // Seules les adresses de chapitre (là où AvisUtile est affiché) sont
  // acceptées : un script ne peut pas remplir l'onglet Avis de lignes inventées.
  vote: {
    limit: ["vote", 30, 3600],
    sharedLimit: true,
    run: (e) => {
      const path = votePath(e.path);
      return path ? trackVote(path, e.v, e.prev, e.why) : null;
    },
  },
  // Raison d'un 👎 (pop-up « Pourquoi ? »), mêmes limites que le vote.
  "vote-why": {
    limit: ["vote-why", 30, 3600],
    sharedLimit: true,
    run: (e) => {
      const path = votePath(e.path);
      return path ? trackVoteWhy(path, e.why) : null;
    },
  },
  "search-miss": {
    limit: ["search-miss", 20, 60],
    sharedLimit: true,
    run: (e) => (typeof e.query === "string" && e.query.trim() ? trackSearchMiss(e.query) : null),
  },
};

export async function POST(req) {
  try {
    // sendBeacon posts a Blob; req.json() still parses it, but a malformed
    // body must read as "nothing to record" rather than throw.
    const body = await req.json().catch(() => null);
    const events = Array.isArray(body?.events) ? body.events.slice(0, MAX_EVENTS) : [];
    if (!events.length) return NextResponse.json({ ok: true });

    const ip = getClientIp(req);

    // Robot (réseau de centre de données ou user-agent de robot, voir
    // isBotRequest) : rien n'est compté, sauf une ligne « visite de robot
    // écartée » par début de session, pour la note de la console.
    if (isBotRequest(req)) {
      const first = events.some((e) => e?.t === "page-path" && e.first !== false);
      if (first && checkRateLimitLocal(`bots:${ip}`, 1, 20, 60) > 0) await trackBotVisit();
      return NextResponse.json({ ok: true });
    }
    const ctx = { ip, ...getClientGeo(req) };

    // Grouped by kind so the window can be charged once per kind instead of
    // once per event. A visitor who opens five concours pages before the
    // queue flushes used to spend five KV commands on the limiter alone,
    // before a single counter moved; now that is one. The budget itself is
    // untouched — see checkRateLimitBulk.
    const byKind = new Map();
    for (const event of events) {
      if (!HANDLERS[event?.t]) continue;
      if (!byKind.has(event.t)) byKind.set(event.t, []);
      byKind.get(event.t).push(event);
    }

    // All at once, on purpose. These are counter increments whose order does
    // not matter, and the KV client (lib/kvD1.js) sends every command issued
    // in the same tick as ONE D1 batch: run one after the other, 25 events
    // were 25+ round trips, and D1's free plan stops a Worker invocation at
    // 50 queries. Concurrent, the whole request is a handful of batches.
    await Promise.all(
      [...byKind].map(async ([kind, group]) => {
        const [prefix, max, windowSeconds] = HANDLERS[kind].limit;
        // Per event, not per request: batching changes how events travel, not
        // how many a single IP is allowed to record.
        // Limiteur en mémoire du Worker (aucune commande KV) pour les compteurs
        // de visite ; dans la base KV seulement pour les votes et les
        // recherches, rares, qui doivent tenir quelle que soit l'instance
        // (`sharedLimit`).
        const allowed = HANDLERS[kind].sharedLimit
          ? await checkRateLimitBulk(`${prefix}:${ip}`, group.length, max, windowSeconds)
          : checkRateLimitLocal(`${prefix}:${ip}`, group.length, max, windowSeconds);
        await Promise.all(
          group.slice(0, allowed).map(async (event) => {
            try {
              await HANDLERS[kind].run(event, ctx);
            } catch (err) {
              // One bad event must not discard the rest of the batch.
              console.error(`track batch: ${kind} failed`, err);
            }
          })
        );
      })
    );
  } catch (err) {
    console.error("track batch error", err);
  }
  // Always 200, same contract as the routes this consolidates: a tracking
  // failure must never surface to a visitor.
  return NextResponse.json({ ok: true });
}
