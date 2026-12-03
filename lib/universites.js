// Universités publiques du Maroc dont le site publie des sujets : bande de
// logos animée de l'accueil (app/_shared/BandeUniversites.js).
//
// Logos officiels, téléchargés depuis le site de chaque université avec
// l'accord de Saad (2026-12-03) ou fournis par lui. Un logo par université
// dans public/images/universites/, nommé d'après sa clé : <key>.webp, .png,
// .jpg ou .svg (les nôtres : WebP de 168 px de haut, marges blanches
// rognées). Une université sans logo n'apparaît pas : la bande se remplit au
// fur et à mesure. Ce ne sont pas des partenaires : la bande dit d'où
// viennent les sujets (titre « Sujets des universités… », jamais « partenaires »).
//
//   ville  ville des sujets (champ `ville` de concours.json) : le logo mène au
//          hub de la ville quand il existe (lib/concoursHubs.js).
export const UNIVERSITES = [
  { key: "uh2c", nom: "Université Hassan II de Casablanca", ville: "Casablanca" },
  { key: "um5", nom: "Université Mohammed V de Rabat", ville: "Rabat" },
  { key: "usmba", nom: "Université Sidi Mohamed Ben Abdellah de Fès", ville: "Fès" },
  { key: "umi", nom: "Université Moulay Ismaïl de Meknès", ville: "Meknès" },
  { key: "uca", nom: "Université Cadi Ayyad de Marrakech", ville: "Marrakech" },
  { key: "uiz", nom: "Université Ibn Zohr d'Agadir", ville: "Agadir" },
  { key: "uit", nom: "Université Ibn Tofail de Kénitra", ville: "Kénitra" },
  { key: "uae", nom: "Université Abdelmalek Essaâdi de Tétouan", ville: "Tétouan" },
  { key: "ump", nom: "Université Mohammed Premier d'Oujda", ville: "Oujda" },
  { key: "uh1", nom: "Université Hassan 1er de Settat", ville: "Settat" },
  { key: "ucd", nom: "Université Chouaib Doukkali d'El Jadida", ville: "El Jadida" },
  { key: "usms", nom: "Université Sultan Moulay Slimane de Béni Mellal", ville: "Béni Mellal" },
];
