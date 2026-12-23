// Icône et couleur de chaque matière (2026-12-03). Sert aux pastilles des
// listes de cours et de sujets : l'élève reconnaît la matière à l'icône avant
// de lire le titre. `couleur` est une classe .esp-c-* de globals.css.
import { iconHtml } from "./icons";

// Catégories des cours de Licence (lib/coursTaxonomy.js, COURS_CATEGORIES).
const COURS = {
  compta: { icone: "calculator", couleur: "teal" },
  finance: { icone: "coins", couleur: "gold" },
  economie: { icone: "trend", couleur: "sky" },
  quant: { icone: "chart", couleur: "violet" },
  management: { icone: "users", couleur: "orange" },
  marketing: { icone: "megaphone", couleur: "rose" },
  droit: { icone: "scale", couleur: "indigo" },
  methodo: { icone: "languages", couleur: "green" },
};

// Catégories des sujets de concours (lib/taxonomy.js, FILIERE_CATEGORIES).
const CONCOURS = {
  FCA: { icone: "calculator", couleur: "teal" },
  MRH: { icone: "users", couleur: "orange" },
  MCL: { icone: "megaphone", couleur: "rose" },
  EAPP: { icone: "trend", couleur: "sky" },
  EDMQ: { icone: "chart", couleur: "violet" },
  DRT: { icone: "scale", couleur: "indigo" },
  CPGE: { icone: "target", couleur: "gold" },
};

// Matières du 2ème Bac (lib/bacProgramme.js), par slug : même code de couleurs
// que la Licence (économie bleu, compta vert d'eau, management orange…).
const BAC = {
  "economie-generale-statistiques": { icone: "trend", couleur: "sky" },
  "economie-organisation-administrative-entreprises": { icone: "building", couleur: "orange" },
  "comptabilite-mathematiques-financieres": { icone: "calculator", couleur: "teal" },
  droit: { icone: "scale", couleur: "indigo" },
  "informatique-de-gestion": { icone: "laptop", couleur: "gold" },
  mathematiques: { icone: "ruler", couleur: "violet" },
  anglais: { icone: "languages", couleur: "rose" },
  philosophie: { icone: "bulb", couleur: "green" },
};

const DEFAUT = { icone: "book-open", couleur: "indigo" };

export function coursCatStyle(code) {
  return COURS[code] || DEFAUT;
}

export function bacMatStyle(slug) {
  return BAC[slug] || DEFAUT;
}

export function concoursCatStyle(code) {
  return CONCOURS[code] || { icone: "file-pen", couleur: "indigo" };
}

// Pastille HTML (chaînes du chrome et des lignes de sujets).
export function catBadgeHtml({ icone, couleur }, size = 18) {
  return `<span class="ico-badge esp-c-${couleur}" aria-hidden="true">${iconHtml(icone, { size, strokeWidth: 2 })}</span>`;
}
