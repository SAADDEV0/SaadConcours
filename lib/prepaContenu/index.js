// Compléments rédigés des cours de la prépa ECT / ECS, chapitre par chapitre (numéro du
// « # CHAPITRE N » dans public/data/prepa.json) : même format que lib/fsjesContenu (titre,
// description, resume, exercices, qcm). Clé = id du cours dans prepa.json. `titre` fixe l'URL du
// chapitre : ne pas le changer sur un chapitre publié.

import algebreEcs from "./algebre-ecs.js";
import algebreEct from "./algebre-ect.js";
import analyseEct from "./analyse-ect.js";
import economieEct from "./economie-ect.js";
import gestionEct from "./gestion-ect.js";
import informatiqueGestionEct from "./informatique-gestion-ect.js";
import probabilitesEct from "./probabilites-ect.js";

const SUPPLEMENTS = {
  "analyse-ect": analyseEct,
  "algebre-ect": algebreEct,
  "economie-ect": economieEct,
  "gestion-ect": gestionEct,
  "informatique-gestion-ect": informatiqueGestionEct,
  "probabilites-ect": probabilitesEct,
  "algebre-ecs": algebreEcs,
};

export function prepaSupplement(id) {
  return SUPPLEMENTS[id] || null;
}
