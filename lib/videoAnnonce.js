// Vidéo YouTube annoncée sur toutes les pages (app/_shared/VideoAnnonce.js).
//
// Pour annoncer une autre vidéo : changer `id` (ce qui suit « watch?v= »), le
// titre, la durée et la miniature (560×315, WebP, public/images/youtube/<id>.webp).
// Un élève qui a fermé l'annonce ne la revoit pas pour cette vidéo, mais il
// verra la suivante : la mémoire du navigateur est rangée par `id`.
// Pour tout retirer : `actif: false`.
export const VIDEO_ANNONCE = {
  actif: true,
  id: "D5mQRY7xTDc",
  etiquette: "Nouveau sur YouTube",
  accroche: "SaadConcours a sa chaîne : cours et concours en darija",
  titre: "من الباك للماستر: دروس وكونكورات بالدارجة",
  duree: "1:03",
  image: "/images/youtube/D5mQRY7xTDc.webp",
};

export const CHAINE_YOUTUBE = "https://www.youtube.com/@saadconcours";
