import { verifySessionToken, isSessionRevoked, SESSION_COOKIE } from "./session";

// Qui doit être connecté pour quoi. Partagé par middleware.js (next dev,
// Worker Next.js) et par le Worker d'entrée (worker/index.js), qui sert
// /admin et /api en production sans charger Next.js : une seule règle, deux
// portes.

// Données de la console : réservées à l'admin en lecture comme en écriture
// (audit du 2026-11-21). Le site public n'en lit aucune : il lit les copies
// statiques /data/*.json. Ouvertes à tous, ces lectures renvoyaient la base
// entière (5,6 Mo pour /api/concours) depuis le Worker, sans cache, lue sur
// GitHub à chaque appel : n'importe qui pouvait épuiser le quota du plan
// gratuit Cloudflare ou les 5 000 appels/heure du jeton GitHub, et la console
// ne pouvait plus enregistrer.
const PROTECTED_PREFIXES = [
  "/api/concours",
  "/api/cours",
  "/api/quiz",
  "/api/news",
  "/api/blog",
  "/api/settings",
];

// Tout /api/admin/* exige une session, quelle que soit la méthode — sauf ces
// deux-là. Avant, chaque route admin devait être ajoutée à la main dans deux
// listes (PROTECTED_API_ALWAYS et le matcher) : une route oubliée était
// publique sans que rien ne le signale.
const PUBLIC_ADMIN_API = ["/api/admin/login", "/api/admin/logout"];

// Morceaux décodés d'une adresse, sans les vides : /api//admin/x et
// /api/%61dmin/x donnent la même chose que /api/admin/x. L'aiguillage
// (worker/index.js) et le contrôle de connexion doivent lire l'adresse par
// cette seule fonction : jusqu'au 2026-12-24, le contrôle lisait l'adresse
// brute, et ces deux écritures ouvraient la console sans mot de passe.
export function pathSegments(pathname) {
  return pathname.split("/").filter(Boolean).map((s) => {
    try {
      return decodeURIComponent(s);
    } catch {
      return s;
    }
  });
}

export function canonicalPath(pathname) {
  return "/" + pathSegments(pathname).join("/");
}

export function isAdminPage(rawPathname) {
  const pathname = canonicalPath(rawPathname);
  return (pathname === "/admin" || pathname.startsWith("/admin/")) && pathname !== "/admin/login";
}

export function needsAuth(rawPathname) {
  const pathname = canonicalPath(rawPathname);
  if (pathname.startsWith("/api/admin/")) return !PUBLIC_ADMIN_API.includes(pathname);
  return PROTECTED_PREFIXES.some((p) => pathname === p || pathname.startsWith(p + "/"));
}

// Jeton signé et expirant (lib/session.js). Signature et expiration = CPU
// pur ; l'époque de révocation n'est relue dans KV qu'une fois par minute.
// `req` : NextRequest (ou la copie de worker/next-server.js).
export async function authorize(req) {
  try {
    const cookie = req.cookies.get(SESSION_COOKIE)?.value;
    const authHeader = req.headers.get("authorization") || "";
    const bearer = authHeader.startsWith("Bearer ") ? authHeader.slice(7).trim() : null;
    for (const token of [cookie, bearer]) {
      if (!token) continue;
      const payload = await verifySessionToken(token);
      if (payload && !(await isSessionRevoked(payload))) return true;
    }
  } catch (err) {
    console.error("authorize error", err);
  }
  return false;
}

// Page de connexion, avec retour à la page demandée.
export function loginUrl(req) {
  const url = new URL(req.url);
  const login = new URL("/admin/login", url);
  // Adresse nettoyée : « //admin.autre-site » ne doit pas devenir un renvoi externe.
  const pathname = canonicalPath(url.pathname);
  if (pathname !== "/admin") login.searchParams.set("next", pathname + url.search);
  return login;
}
