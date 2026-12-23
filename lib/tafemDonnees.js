// Lecture des données du TAFEM au build (pages prérendues). Le navigateur, lui,
// télécharge les mêmes fichiers depuis /data/tafem/ (app/tafem/generateur).
import fs from "node:fs";
import path from "node:path";
import { TYPES } from "./tafem";

const DOSSIER = path.join(process.cwd(), "public", "data", "tafem");
const lire = (f) => JSON.parse(fs.readFileSync(path.join(DOSSIER, f), "utf8"));

// Une fiche par sujet publié : session, référence des deux textes de l'épreuve de
// mémorisation (articles de presse, jamais reproduits sur le site : l'élève lit nos propres
// textes, scripts/tafem/lectures.txt).
// `date` du texte absente : le livret ne la donne pas. `note` : phrase affichée sous le titre.
// `manque` : pourquoi des questions sont absentes, si ce n'est pas une page perdue du livret.
// `date_ajout` / `date_maj` : dates du sitemap, à changer avec le contenu.
export const SUJETS = [
  {
    annee: 2025,
    date_ajout: "2026-12-23",
    themes: "prévisions de croissance en Europe, Maroc et Banque africaine de développement",
    // Aucun scan trouvé : questions 21 à 100 prises dans une version ressaisie, recoupée avec
    // une seconde. Là où elles diffèrent, la question porte une réserve ou est neutralisée.
    note: "Le texte vient de versions ressaisies du livret, pas du scan d'origine.",
    manque: "nous n'avons trouvé aucune copie complète de l'épreuve de mémorisation de cette session",
    textes: [
      { sujet: "les prévisions de croissance de l'Union européenne pour 2025" },
      { sujet: "le partenariat entre le Maroc et la Banque africaine de développement" },
    ],
  },
  {
    annee: 2024,
    date_ajout: "2026-12-22",
    date_maj: "2026-12-23",
    themes: "chaleurs extrêmes, data centers et souveraineté numérique",
    // Aucun scan du livret trouvé : texte pris dans une version ressaisie (concoursmedecine.ma),
    // recoupée avec les durées officielles et les deux articles de presse.
    note: "Le texte vient d'une version ressaisie du livret, pas du scan d'origine.",
    textes: [
      { journal: "Le Figaro", date: "28 mai 2024", sujet: "les jours de chaleur extrême ajoutés par le changement climatique, selon le centre climatique de la Croix-Rouge" },
      { journal: "L'Opinion", date: "1er juin 2024", sujet: "les data centers et la souveraineté numérique du Maroc" },
    ],
  },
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
    annee: 2021,
    date_ajout: "2026-12-22",
    themes: "nouveau modèle de développement, investissements marocains en Afrique",
    // Le livret imprime pour le texte 2 « L'Économiste, 02/05/2018 », référence restée du
    // sujet 2018 : l'article est celui d'Aujourd'hui le Maroc du 27 mai 2021.
    textes: [
      { journal: "Aujourd'hui le Maroc", date: "27 mai 2021", sujet: "le rapport de la Commission spéciale sur le modèle de développement, remis au Roi à Fès" },
      { journal: "Aujourd'hui le Maroc", date: "27 mai 2021", sujet: "la place du Maroc parmi les premiers investisseurs en Afrique, selon un rapport de l'AMDIE et du cabinet Mazars" },
    ],
  },
  {
    annee: 2019,
    date_ajout: "2026-12-22",
    themes: "régionalisation avancée, zone de libre-échange africaine",
    textes: [
      { journal: "L'Économiste", date: "24 mai 2019", sujet: "la régionalisation avancée, le budget des régions et les plans de développement régional" },
      { journal: "L'Économiste", date: "3 juin 2019", sujet: "l'entrée en vigueur de la zone de libre-échange continentale africaine" },
    ],
  },
  {
    annee: 2018,
    date_ajout: "2026-12-22",
    date_maj: "2026-12-23",
    themes: "dette mondiale et flexibilité du dirham",
    textes: [
      { journal: "L'Économiste", date: "23 avril 2018", sujet: "l'alerte du FMI sur la dette mondiale et la dette publique du Maroc" },
      { journal: "L'Économiste", date: "2 mai 2018", sujet: "une enquête sur la flexibilisation du dirham et ce que le public en a compris" },
    ],
  },
  {
    annee: 2017,
    date_ajout: "2026-12-22",
    themes: "digital et présence du Maroc en Afrique",
    textes: [
      { journal: "Économie Entreprises", date: "janvier 2017", sujet: "le digital, ses effets sur l'emploi et sur le commerce" },
      { journal: "Bamada.net", sujet: "les échanges et les investissements du Maroc en Afrique subsaharienne" },
    ],
  },
  {
    annee: 2016,
    date_ajout: "2026-12-22",
    themes: "COP22 et relations Maroc-Chine",
    textes: [
      { journal: "La Tribune", date: "25 avril 2016", sujet: "la préparation de la COP22 à Marrakech" },
      { journal: "L'Économiste", date: "12 mai 2016", sujet: "les investisseurs chinois au Maroc et la visite royale en Chine" },
    ],
  },
  {
    annee: 2015,
    date_ajout: "2026-12-22",
    themes: "le Maroc en Afrique et le sommet du G7",
    textes: [
      { journal: "L'Économiste", date: "19 février 2015", sujet: "le Forum Afrique Développement et la stratégie du Maroc en Afrique" },
      { journal: "Le Point", date: "8 juin 2015", sujet: "le sommet du G7 de juin 2015" },
    ],
  },
  {
    annee: 2014,
    date_ajout: "2026-12-22",
    themes: "agriculture familiale et recherche de pétrole",
    note: "La fin du premier texte manque dans la copie du livret que nous avons : la question 7 reste donc sans réponse.",
    textes: [
      { sujet: "l'agriculture familiale et le Salon de l'agriculture de Meknès d'avril 2014" },
      { journal: "La Vie éco", date: "30 mai 2014", sujet: "l'exploration pétrolière au Maroc" },
    ],
  },
  {
    annee: 2013,
    date_ajout: "2026-12-22",
    date_maj: "2026-12-23",
    themes: "investisseurs du Golfe et production propre",
    textes: [
      { journal: "L'Économiste", date: "8 mai 2013", sujet: "le forum Gulfinvest de Tanger et les investissements arabes au Maroc" },
      { journal: "Le Matin", date: "23 mai 2013", sujet: "un partenariat entre la SFI et le Centre marocain de production propre" },
    ],
  },
  {
    annee: 2012,
    date_ajout: "2026-12-22",
    themes: "économie sociale et modernisation de la Chine",
    textes: [
      { journal: "Le Matin", date: "26 avril 2012", sujet: "le programme du Maroc pour l'économie sociale et solidaire et les coopératives" },
      { journal: "Le Monde", date: "16 avril 2012", sujet: "les quatre modernisations dont la Chine a besoin" },
    ],
  },
  {
    annee: 2011,
    date_ajout: "2026-12-22",
    themes: "régionalisation avancée et dialogue social",
    textes: [
      { journal: "La Vie éco", date: "21 mars 2011", sujet: "la régionalisation avancée au Maroc" },
      { journal: "Le Matin", date: "27 avril 2011", sujet: "l'accord du dialogue social et la compétitivité du textile" },
    ],
  },
  {
    annee: 2010,
    date_ajout: "2026-12-22",
    themes: "code de la route et crise financière",
    textes: [
      { journal: "L'Économiste", date: "6 avril 2010", sujet: "les amendes du nouveau code de la route" },
      { journal: "Le Monde diplomatique", date: "avril 2010", sujet: "les étapes de la crise financière" },
    ],
  },
  {
    annee: 2009,
    date_ajout: "2026-12-22",
    themes: "compétitivité du Maroc et récession mondiale",
    textes: [
      { journal: "L'Économiste", date: "2 février 2009", sujet: "la compétitivité du Maroc dans le classement du Forum économique mondial" },
      { journal: "L'Économiste", date: "5 janvier 2009", sujet: "la récession et l'aide aux pays pauvres" },
    ],
  },
  {
    annee: 2008,
    date_ajout: "2026-12-22",
    themes: "énergie au Maroc et sommets Afrique-Asie",
    textes: [
      { journal: "L'Économiste", date: "18 février 2008", sujet: "l'énergie au Maroc et les énergies renouvelables" },
      { journal: "Le Monde diplomatique", date: "31 mai 2008", sujet: "l'Afrique vue par la Chine, l'Inde et le Japon" },
    ],
  },
  {
    annee: 2007,
    date_ajout: "2026-12-22",
    themes: "climat et compétitivité de l'Afrique",
    textes: [
      { journal: "Le Matin", date: "26 juin 2007", sujet: "la réunion du GIEC sur le climat à Casablanca" },
      { journal: "L'Économiste", date: "18 juin 2007", sujet: "la compétitivité du Maroc et de l'Afrique" },
    ],
  },
];

export const lireSujet = (annee) => lire(`sujet-${annee}.json`).questions;
// Les deux textes à lire du sujet : { id, titre, paragraphes }, rédigés par nous.
export const lecturesDe = (annee) => lire(`sujet-${annee}.json`).lectures;
// Questions absentes de toutes les copies connues du livret (ligne « %manquantes »).
export const manquantesDe = (annee) => lire(`sujet-${annee}.json`).manquantes || [];
export const nbQuestionsReelles = (epreuve) =>
  SUJETS.reduce((n, s) => n + lireSujet(s.annee).filter((q) => !epreuve || q.epreuve === epreuve).length, 0);
export const lireBanque = () => lire("banque.json").questions;
export const lireTextes = () => lire("textes.json").textes;

// Combien de fois chaque type est tombé dans les sujets publiés.
export function frequences() {
  const n = Object.fromEntries(TYPES.map((t) => [t.key, 0]));
  for (const s of SUJETS) for (const q of lireSujet(s.annee)) n[q.type]++;
  return n;
}
