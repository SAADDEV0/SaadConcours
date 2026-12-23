// Cours de Master (cycle Master des FSJES et des ENCG) : public/data/master.json, une fiche par
// cours. Un cours par matière, partagé entre plusieurs masters (jamais « IFRS pour CCA » puis
// « IFRS pour Finance »), et qui commence là où s'arrête le cours de Licence : plan et règles dans
// PLAN_MASTER.md, recette K7 (recettes/cours-master.md).
// Même convention de Markdown que les autres cours (« # CHAPITRE N — TITRE », exercices, annexe :
// lib/fsjesChapitres.js), découpée par le même code.
//
// Fiche : { id, masters: ["cca", …] (vide = commun à tous les masters), semestre: "S1"…"S4",
// category, module, title, description, prerequis: [{ label, href }], available, content }.
// L'id sert d'adresse (/master/cours/<id>), de clé aux compléments (lib/masterContenu) et à
// l'historique des dates (scripts/dates-contenu.mjs).
import { decouperModule, fsjesModuleIcon } from "./fsjesChapitres.js";
import { masterSupplement } from "./masterContenu/index.js";
import { contenuOuvert } from "./espaces.js";

export const MASTERS = [
  { code: "cca", court: "CCA", long: "Comptabilité, contrôle et audit" },
  { code: "finance", court: "Finance", long: "Finance" },
];

export const MASTER_COURS_HREF = "/master/cours";

export function masterCoursModule(cours) {
  return decouperModule(cours, { ns: "master", supplement: masterSupplement });
}

// Un cours n'a de page que publié et découpé en chapitres (BANQUE_PROMPTS §1.6). Même règle
// dans lib/contenusPublies.mjs.
export function isMasterCoursPublie(cours) {
  return Boolean(cours?.available) && masterCoursModule(cours).chapitres.length > 0;
}

// Section lancée (MASTER_LANCE, lib/contenusPublies.mjs) et au moins un cours publié ?
export function masterOuvert() {
  return contenuOuvert("master-cours");
}

// Cours visibles : aucun tant que la section n'est pas lancée.
export function masterCoursVisibles(liste) {
  return masterOuvert() ? liste.filter(isMasterCoursPublie) : [];
}

// « Master CCA et Finance », ou « Tous les masters » pour un cours commun.
export function masterPublic(cours) {
  const noms = (cours.masters || []).map((m) => MASTERS.find((x) => x.code === m)?.court).filter(Boolean);
  if (!noms.length) return "Tous les masters";
  return `Master ${noms.length > 1 ? `${noms.slice(0, -1).join(", ")} et ${noms[noms.length - 1]}` : noms[0]}`;
}

export function masterCoursHref(cours) {
  return `${MASTER_COURS_HREF}/${encodeURIComponent(cours.id)}`;
}

export function masterChapitreHref(cours, chapitre) {
  return `${masterCoursHref(cours)}/${chapitre.slug}`;
}

export const masterCoursIcon = fsjesModuleIcon;
