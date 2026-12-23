// Compléments rédigés des cours de Master, chapitre par chapitre (numéro du « # CHAPITRE N » dans
// public/data/master.json) : même format que lib/fsjesContenu (titre, description, resume,
// exercices, qcm). Le lexique français-anglais du chapitre est à la fin du résumé. Clé = id du
// cours. `titre` fixe l'URL du chapitre : ne pas le changer sur un chapitre publié.

import methodologieRecherchePfe from "./methodologie-recherche-pfe.js";

const SUPPLEMENTS = {
  "methodologie-recherche-pfe": methodologieRecherchePfe,
};

export function masterSupplement(id) {
  return SUPPLEMENTS[id] || null;
}
