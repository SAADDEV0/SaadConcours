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

const DEFAUT = { icone: "book-open", couleur: "indigo" };

export function coursCatStyle(code) {
  return COURS[code] || DEFAUT;
}

export function concoursCatStyle(code) {
  return CONCOURS[code] || { icone: "file-pen", couleur: "indigo" };
}

// Pastille HTML (chaînes du chrome et des lignes de sujets).
export function catBadgeHtml({ icone, couleur }, size = 18) {
  return `<span class="ico-badge esp-c-${couleur}" aria-hidden="true">${iconHtml(icone, { size, strokeWidth: 2 })}</span>`;
}
