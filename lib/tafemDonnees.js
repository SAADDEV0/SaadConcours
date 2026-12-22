// Lecture des données du TAFEM au build (pages prérendues). Le navigateur, lui,
// télécharge les mêmes fichiers depuis /data/tafem/ (app/tafem/generateur).
import fs from "node:fs";
import path from "node:path";
import { TYPES } from "./tafem";

const DOSSIER = path.join(process.cwd(), "public", "data", "tafem");
const lire = (f) => JSON.parse(fs.readFileSync(path.join(DOSSIER, f), "utf8"));

// Une fiche par sujet publié : session, référence des deux textes de l'épreuve de
// mémorisation (articles de presse, jamais reproduits sur le site).
// `date_ajout` / `date_maj` : dates du sitemap, à changer avec le contenu.
export const SUJETS = [
  {
    annee: 2023,
    date_ajout: "2026-12-22",
    themes: "eau et dessalement, avenir du travail",
    textes: [
      { journal: "Le Matin", date: "22 mars 2023", sujet: "le stress hydrique au Maroc, le programme d'eau potable et d'irrigation et les stations de dessalement" },
      { journal: "ActuIA", date: "16 mai 2023", sujet: "le rapport du Forum économique mondial sur l'avenir du travail et l'intelligence artificielle" },
    ],
  },
  {
    annee: 2022,
    date_ajout: "2026-12-22",
    themes: "inflation, croissance et barrages",
    textes: [
      { journal: "Maroc Hebdo", date: "29 mars 2022", sujet: "la croissance, l'inflation et les finances publiques selon le gouverneur de Bank Al-Maghrib" },
      { journal: "Le Matin", date: "23 mai 2022", sujet: "la feuille de route du ministère de l'Équipement et de l'Eau face au manque d'eau" },
    ],
  },
  {
    annee: 2018,
    date_ajout: "2026-12-22",
    themes: "dette mondiale et flexibilité du dirham",
    textes: [
      { journal: "L'Économiste", date: "23 avril 2018", sujet: "l'alerte du FMI sur la dette mondiale et la dette publique du Maroc" },
      { journal: "L'Économiste", date: "2 mai 2018", sujet: "une enquête sur la flexibilisation du dirham et ce que le public en a compris" },
    ],
  },
];

export const lireSujet = (annee) => lire(`sujet-${annee}.json`).questions;
export const lireBanque = () => lire("banque.json").questions;
export const lireTextes = () => lire("textes.json").textes;

// Combien de fois chaque type est tombé dans les sujets publiés.
export function frequences() {
  const n = Object.fromEntries(TYPES.map((t) => [t.key, 0]));
  for (const s of SUJETS) for (const q of lireSujet(s.annee)) n[q.type]++;
  return n;
}
