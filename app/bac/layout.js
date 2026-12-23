// Dessin propre à l'espace Bac (préfixe b2-), chargé sur ces pages seulement.
// Les composants communs restent dans bac.css et space.css (app/layout.js).
import "./b2.css";

export const metadata = {
  title: "Cours Bac Sciences Économiques & Gestion",
  description:
    "Cours, exercices, résumés et examens nationaux du Bac Sciences Économiques et Sciences de Gestion Comptable au Maroc, par matière et par chapitre.",
};

export default function BacLayout({ children }) {
  return children;
}
