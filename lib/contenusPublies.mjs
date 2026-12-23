// Contenus qui ouvrent un onglet d'espace (lib/espaces.js, champ `contenu`) :
// calculés une fois au démarrage de `next build` / `next dev` par
// next.config.mjs, qui les inscrit dans process.env.SC_CONTENUS. Le registre
// des espaces est lu par le navigateur (chrome.js) : il ne peut pas importer
// concours.json (4 Mo) pour savoir s'il y a des sujets de masters de droit.
//
// Publier le premier contenu d'un onglet depuis la console déclenche un
// déploiement, donc un build qui ouvre l'onglet : rien à retoucher dans le
// code. Les règles doivent rester celles des pages (isDroitPublie dans
// lib/droit.js, getPublicConcours dans lib/store.js).
//
// Le TAFEM a été rouvert le 2026-12-22 (espace Post-bac, /tafem) : le concours
// seulement, sans cours ENCG.
// Les espaces ENCG (cours S1 → S10, concours TAFEM) et Taalim (concours de
// l'enseignement), cachés depuis le 2026-10-17 et le 2026-10-25, ont été
// supprimés le 2026-10-29 : le site se concentre sur la FSJES (économie-
// gestion et droit) et les concours qui la suivent. Leurs anciennes adresses
// redirigent en 301 (public/_redirects).
import fs from "node:fs";
import path from "node:path";

// Espace Droit : construit en silence (2026-10-15). Tant que ce drapeau est
// à false, un build de production n'ouvre pas l'espace, même avec des modules
// publiés : aucune page /droit, aucun lien, rien dans le sitemap. `next dev`
// (aperçu) l'ouvre dès le premier module publié, pour relire les pages.
// Lancement : passer à true (BANQUE_PROMPTS, recette K5). Lancé le 2026-10-17.
export const DROIT_LANCE = true;

// Section Évaluation (/evaluation : concours blancs en QCM et, depuis le
// 2026-12-12, séries d'exercices corrigés) : cachée le 2026-10-28 à la demande
// de Saad, relancée le 2026-12-12 à sa demande avec la première série
// d'exercices (Comptabilité générale S1). À false, un build de production ne génère
// ni /evaluation ni les fiches des QCM, et rien ne les lie (header, menu, pied
// de page, accueil, recherche, sitemap) ; `next dev` les montre. Les adresses
// déjà en ligne redirigent en 302 (public/_redirects) et quiz.json n'est pas
// publié en asset (scripts/prerender-to-assets.mjs). Relancement : passer à
// true, retirer ces règles et rétablir les liens du blog (recette E1).
export const QCM_LANCE = true;

// Cours de Master (/master/cours, public/data/master.json) : construits en silence depuis le
// 2026-12-23 (PLAN_MASTER.md). À false, un build de production n'a aucune page /master, aucun
// lien, rien dans le sitemap ni la recherche, et master.json n'est pas publié en asset
// (scripts/prerender-to-assets.mjs) ; `next dev` montre les cours pour les relire. Lancement :
// passer à true (recette K7), une fois les 4 premiers cours et les pages CCA et Finance prêts.
export const MASTER_LANCE = false;

function lire(fichier) {
  try {
    return JSON.parse(fs.readFileSync(path.join(process.cwd(), "public", "data", fichier), "utf8"));
  } catch {
    return [];
  }
}

const CHAPITRE_RE = /^# CHAPITRE \d+\s*[—–-]\s*\S/m;

export function contenusPublies({ apercu = false } = {}) {
  const out = [];
  const publie = (c) => c.available && CHAPITRE_RE.test(c.content || "");
  const fsjes = new Set(lire("cours.json").filter((c) => c.available).map((c) => c.id));
  const concours = lire("concours.json");
  // Masters de droit : l'onglet de l'espace Master s'ouvre au premier sujet publié.
  if (concours.some((c) => c.niveau === "master_droit" && c.statut !== "brouillon")) out.push("concours-droit");
  // Sujets du CNAEM : l'espace Prépa ECT / ECS s'ouvre au premier sujet publié.
  if (concours.some((c) => c.niveau === "cnaem" && c.statut !== "brouillon")) out.push("concours-cnaem");
  // Cours de Droit : même règle (isDroitPublie et droitRenvois, lib/droit.js).
  if ((DROIT_LANCE || apercu) && lire("droit.json").some((c) => (c.renvoi ? c.available && String(c.renvoi).split(",").some((id) => fsjes.has(id.trim())) : publie(c)))) out.push("droit-cours");
  // Cours de la prépa (public/data/prepa.json, lib/prepa.js) : un onglet par option, ouvert au
  // premier cours publié de cette option. Même règle qu'isPrepaPublie.
  for (const o of ["ect", "ecs"]) if (lire("prepa.json").some((c) => c.option === o && publie(c))) out.push(`prepa-cours-${o}`);
  // Cours de Master : même règle qu'isMasterCoursPublie (lib/master.js).
  if ((MASTER_LANCE || apercu) && lire("master.json").some(publie)) out.push("master-cours");
  // QCM d'évaluation : la section s'ouvre au premier QCM disponible.
  if ((QCM_LANCE || apercu) && lire("quiz.json").some((q) => q.available)) out.push("qcm");
  // TAFEM (public/data/tafem/, fabriqué par scripts/tafem/construire.mjs).
  if (lire("tafem/banque.json").questions?.length) out.push("tafem");
  // Cahiers de préparation : l'onglet « Cahiers » (Licence, Master) s'ouvre au
  // premier cahier visible, même règle qu'isProduitVisible (lib/boutique.js).
  if (lire("boutique.json").some((p) => p && p.available && p.titre)) out.push("boutique");
  return out.join(",");
}
