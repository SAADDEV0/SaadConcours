// Commentaires sous les chapitres, les sujets de concours, les articles,
// les cahiers et les pages du TAFEM (app/_shared/Commentaires.js).
//
// LE SITE RESTE STATIQUE
//   Les pages sont des assets prérendus ; le bloc de commentaires se charge
//   après coup, côté navigateur, quand le lecteur arrive en bas de la page
//   (IntersectionObserver) : un seul appel GET /api/comments au Worker
//   d'entrée, pas un par page vue. Les données vivent dans D1 (liaison
//   KV_DB, via lib/redis.js), comme les statistiques et les abonnés.
//
// STOCKAGE (dialecte Redis de lib/kvD1.js, un champ = une ligne D1)
//   comments:pub:<chemin>  hash  id → commentaire publié (ce que lit la page)
//   comments:published     hash  id → même commentaire (liste de la console)
//   comments:pending       hash  id → commentaire en attente de validation
//   Sans liaison D1 (`next dev`, script Node), tout reste en mémoire.
//
// ANTI-SPAM, dans l'ordre où POST /api/comments les applique
//   1. robots (user-agent, réseaux de centres de données : isBotRequest) ;
//   2. champ piège invisible (`site`) : rempli = robot ;
//   3. jeton signé remis par le GET : un script qui poste sans avoir ouvert
//      la page n'en a pas, et un formulaire envoyé moins de MIN_DELAY_MS
//      après son affichage est refusé ;
//   4. adresses de page autorisées seulement (PATH_RE) ;
//   5. limites par IP : 3 par 10 min, 10 par jour ;
//   6. contenu : longueurs, pas de liens, pas de numéros de téléphone, pas
//      de mots de spam connus, pas de doublon ;
//   7. file d'attente plafonnée (MAX_PENDING) : un spam distribué ne peut
//      pas remplir D1 ;
//   8. MODÉRATION : rien n'est publié avant validation dans /admin/commentaires.
//   Les rejets 1-2 répondent « ok » sans rien enregistrer : le robot ne
//   sait pas qu'il a été écarté.

import { kvConfigured, getKv } from "./redis";
import { anonymizeIp } from "./analytics";
import { RAISON_CODES } from "./avisRaisons";

export const NAME_MIN = 2;
export const NAME_MAX = 40;
export const BODY_MIN = 3;
export const BODY_MAX = 1500;
export const REPLY_MAX = 3000;
export const MIN_DELAY_MS = 4000;
const TOKEN_MAX_AGE_MS = 12 * 3600 * 1000;
const MAX_PENDING = 300;

const PUB_PREFIX = "comments:pub:";
const PUBLISHED = "comments:published";
const PENDING = "comments:pending";

// Les pages qui affichent le bloc : chapitres (cours, droit, bac, prépa, master),
// sujets de concours, articles, cahiers, QCM, TAFEM.
export const PATH_RE =
  /^\/(?:(?:cours|droit)\/[A-Za-z0-9%._~-]+\/[A-Za-z0-9%._~-]+|bac\/[A-Za-z0-9%._~-]+\/[A-Za-z0-9%._~-]+\/[A-Za-z0-9%._~-]+|prepa\/[A-Za-z0-9%._~-]+\/[A-Za-z0-9%._~-]+\/[A-Za-z0-9%._~-]+|master\/cours\/[A-Za-z0-9%._~-]+\/[A-Za-z0-9%._~-]+|(?:concours|blog|boutique|evaluation)\/[A-Za-z0-9%._~-]+|tafem(?:\/[a-z-]+|\/sujets\/20\d\d)?)$/;

export function normalizePath(raw) {
  if (typeof raw !== "string") return null;
  let p = raw.split("?")[0].split("#")[0];
  if (p.length > 1 && p.endsWith("/")) p = p.slice(0, -1);
  if (p.length > 300) return null;
  return PATH_RE.test(p) ? p : null;
}

/* ------------------------------- contenu ------------------------------- */

const LINK_RE = /(?:https?:\/\/|www\.|\b[a-z0-9-]{2,}\.(?:com|net|org|info|biz|xyz|top|site|online|shop|store|live|click|link|ru|cn|io|me|ly|co|gg|tk)\b|t\.me\/|wa\.me\/|bit\.ly)/i;
// Numéros marocains (06…, 07…, 05…, +212…) : l'essentiel du spam de
// « cours particuliers » et de revente de sujets.
const PHONE_RE = /(?:\+\s?212|00\s?212|(?<!\d)0)[\s.-]?[5-7](?:[\s.-]?\d){8}(?!\d)/;
// Volontairement court : « sexe », « crypto », « forex », « bitcoin »
// apparaissent dans de vrais cours (droit du travail, finance). Le reste
// passe par la modération.
const SPAM_WORDS_RE = /\b(?:casino|viagra|porn|xxx|escort|1xbet|melbet|paris sportifs?|whats?app\s*:?\s*\+?\d)/i;
const REPEAT_RE = /(.)\1{9,}/;

function clean(s) {
  return String(s ?? "")
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F​-‏‪-‮⁦-⁩]/g, "")
    .replace(/\r\n?/g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

// Renvoie { name, body } nettoyés, ou { error } avec un message pour l'élève.
export function validateComment(rawName, rawBody) {
  const name = clean(rawName).replace(/\s+/g, " ");
  const body = clean(rawBody);
  if (name.length < NAME_MIN || name.length > NAME_MAX) return { error: `Ton prénom doit faire entre ${NAME_MIN} et ${NAME_MAX} caractères.` };
  if (body.length < BODY_MIN) return { error: "Ton commentaire est trop court." };
  if (body.length > BODY_MAX) return { error: `Ton commentaire dépasse ${BODY_MAX} caractères.` };
  if (LINK_RE.test(body) || LINK_RE.test(name)) return { error: "Les liens ne sont pas autorisés dans les commentaires." };
  if (PHONE_RE.test(body) || PHONE_RE.test(name)) return { error: "Les numéros de téléphone ne sont pas autorisés dans les commentaires." };
  if (SPAM_WORDS_RE.test(body) || SPAM_WORDS_RE.test(name)) return { error: "Ce commentaire ressemble à du spam." };
  if (REPEAT_RE.test(body)) return { error: "Ce commentaire ressemble à du spam." };
  return { name, body };
}

export function validateReply(raw) {
  const body = clean(raw);
  if (!body) return null;
  return body.slice(0, REPLY_MAX);
}

/* ------------------------------ jeton signé ----------------------------- */

const enc = new TextEncoder();
let keyPromise = null;
let keySecret = null;

function secret() {
  return process.env.ADMIN_SESSION_SECRET || process.env.ADMIN_PASSWORD || "saadconcours-commentaires-dev";
}

async function hmacKey() {
  const s = secret();
  if (!keyPromise || keySecret !== s) {
    keySecret = s;
    keyPromise = crypto.subtle.importKey("raw", enc.encode("comments:" + s), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  }
  return keyPromise;
}

function b64url(buf) {
  let bin = "";
  for (const b of new Uint8Array(buf)) bin += String.fromCharCode(b);
  return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

async function sign(ts, path) {
  return b64url(await crypto.subtle.sign("HMAC", await hmacKey(), enc.encode(`${ts}|${path}`)));
}

export async function createFormToken(path, now = Date.now()) {
  return `${now}.${await sign(now, path)}`;
}

// "ok" | "fast" (envoyé trop vite) | "invalid" (absent, faux ou expiré).
// `shownAt` : l'heure où le formulaire a été affiché, d'après le navigateur ;
// le délai minimal compte à partir du plus tardif des deux.
export async function checkFormToken(token, path, now = Date.now()) {
  if (typeof token !== "string") return "invalid";
  const [tsRaw, sig] = token.split(".");
  const ts = Number(tsRaw);
  if (!Number.isFinite(ts) || !sig) return "invalid";
  if (now - ts > TOKEN_MAX_AGE_MS || ts - now > 60000) return "invalid";
  const expected = await sign(ts, path);
  if (expected.length !== sig.length) return "invalid";
  let diff = 0;
  for (let i = 0; i < sig.length; i++) diff |= sig.charCodeAt(i) ^ expected.charCodeAt(i);
  if (diff) return "invalid";
  return now - ts < MIN_DELAY_MS ? "fast" : "ok";
}

/* -------------------------------- stockage ------------------------------ */

function mem() {
  if (!globalThis.__scCommentsMem) globalThis.__scCommentsMem = new Map();
  return globalThis.__scCommentsMem;
}

function memHash(key) {
  const m = mem();
  if (!m.has(key)) m.set(key, new Map());
  return m.get(key);
}

async function hgetall(key) {
  if (kvConfigured()) {
    const kv = await getKv();
    return Object.values((await kv.hgetall(key)) || {});
  }
  return [...memHash(key).values()].map((v) => JSON.parse(v));
}

async function hset(key, id, value) {
  if (kvConfigured()) {
    const kv = await getKv();
    return kv.hset(key, { [id]: value });
  }
  memHash(key).set(id, JSON.stringify(value));
}

async function hget(key, id) {
  if (kvConfigured()) {
    const kv = await getKv();
    return (await kv.hget(key, id)) || null;
  }
  const v = memHash(key).get(id);
  return v ? JSON.parse(v) : null;
}

async function hdel(key, id) {
  if (kvConfigured()) {
    const kv = await getKv();
    return kv.hdel(key, id);
  }
  memHash(key).delete(id);
}

async function hlen(key) {
  if (kvConfigured()) {
    const kv = await getKv();
    return kv.hlen(key);
  }
  return memHash(key).size;
}

function newId() {
  const b = new Uint8Array(9);
  crypto.getRandomValues(b);
  return Date.now().toString(36) + b64url(b).slice(0, 8);
}

const byDate = (a, b) => (a.at || 0) - (b.at || 0);

// Ce que voit le public : jamais l'adresse réseau ni la raison du 👎.
function publicView(c) {
  return { id: c.id, name: c.name, body: c.body, at: c.at, ...(c.reply ? { reply: c.reply } : {}) };
}

export async function listPublished(path) {
  return (await hgetall(PUB_PREFIX + path)).sort(byDate).map(publicView);
}

// { ok, id } | { full } (file pleine) | { duplicate }
// `why` : raison du 👎 quand le commentaire vient du pop-up « Pourquoi ? »
// (app/_shared/AvisUtile.js), montrée seulement dans la console.
export async function addPending({ path, name, body, lang, ip, why }) {
  const net = anonymizeIp(ip);
  const pending = await hgetall(PENDING);
  if (pending.length >= MAX_PENDING) return { full: true };
  if (pending.some((c) => c.path === path && c.body === body && c.net === net)) return { duplicate: true };
  const c = { id: newId(), path, name, body, lang: lang === "ar" ? "ar" : "fr", at: Date.now(), net, ...(RAISON_CODES.includes(why) ? { why } : {}) };
  await hset(PENDING, c.id, c);
  return { ok: true, id: c.id };
}

export async function pendingCount() {
  return hlen(PENDING);
}

export async function listForAdmin() {
  const [pending, published] = await Promise.all([hgetall(PENDING), hgetall(PUBLISHED)]);
  return { pending: pending.sort(byDate).reverse(), published: published.sort(byDate).reverse() };
}

export async function approve(id) {
  const c = await hget(PENDING, id);
  if (!c) return false;
  const pub = { ...c, approvedAt: Date.now() };
  await Promise.all([hset(PUB_PREFIX + c.path, id, pub), hset(PUBLISHED, id, pub), hdel(PENDING, id)]);
  return pub;
}

export async function reject(id) {
  const c = await hget(PENDING, id);
  if (!c) return false;
  await hdel(PENDING, id);
  return c;
}

export async function removePublished(id) {
  const c = await hget(PUBLISHED, id);
  if (!c) return false;
  await Promise.all([hdel(PUB_PREFIX + c.path, id), hdel(PUBLISHED, id)]);
  return c;
}

// Réponse de SaadConcours sous un commentaire. Sur un commentaire en
// attente, répondre le publie en même temps. Texte vide = réponse retirée.
export async function setReply(id, text) {
  const body = validateReply(text);
  let c = await hget(PUBLISHED, id);
  if (!c) {
    if (!body) return false;
    c = await approve(id);
    if (!c) return false;
  }
  const next = { ...c };
  if (body) next.reply = { body, at: Date.now() };
  else delete next.reply;
  await Promise.all([hset(PUB_PREFIX + c.path, id, next), hset(PUBLISHED, id, next)]);
  return next;
}
