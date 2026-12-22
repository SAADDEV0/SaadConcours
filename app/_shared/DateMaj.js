import DATES_CONTENU from "../../lib/datesContenu.json";
import { dateContenu } from "../../lib/datesContenu";
import { formatDateFr } from "./format";

// Date de dernière modification d'un chapitre (Licence, Droit, Bac, Prépa) :
// la même que le `lastmod` du sitemap (lib/datesContenu.json, tenu par
// `npm run dates:contenu`), ou null si elle n'est pas sûre. Elle sert au
// `dateModified` du JSON-LD et à la ligne « Mis à jour le » sous le titre :
// Google et les moteurs de réponse IA s'en servent pour juger la fraîcheur
// d'une page (audit du 2026-12-22). `valeur` : valeurChapitre(ch) ou
// valeurBac(contenu), comme dans app/sitemap.js.
export function dateMaj(path, valeur) {
  return dateContenu(DATES_CONTENU, path, valeur);
}

// Pas de date plutôt qu'une date inventée : rien ne s'affiche sans elle.
export default function DateMaj({ date }) {
  if (!date) return null;
  return (
    <div className="bac-chap-maj">
      Mis à jour le <time dateTime={date}>{formatDateFr(date)}</time>
    </div>
  );
}
