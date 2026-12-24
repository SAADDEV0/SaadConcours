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
  // Dans la fenêtre « Ton PDF se prépare… » (app/_shared/pdfPrepa.js).
  invitePdf: { fr: "En attendant, découvre la chaîne en 1 minute", ar: "في الانتظار، اكتشف القناة في دقيقة" },
  titre: "من الباك للماستر: دروس وكونكورات بالدارجة",
  duree: "1:03",
  image: "/images/youtube/D5mQRY7xTDc.webp",
};

export const CHAINE_YOUTUBE = "https://www.youtube.com/@saadconcours";
export const LIEN_ABONNEMENT = `${CHAINE_YOUTUBE}?sub_confirmation=1`;
// Lecteur sans cookie, chargé seulement après un clic sur « Regarder ».
export const LECTEUR_VIDEO = `https://www.youtube-nocookie.com/embed/${VIDEO_ANNONCE.id}?autoplay=1&rel=0&playsinline=1`;

// Mémoire du navigateur, par vidéo : "vue" (regardée) ou "fermee" (croix).
const CLE_VUE = `sc_video_vue:${VIDEO_ANNONCE.id}`;
const CLE_PDF = `sc_video_pdf:${VIDEO_ANNONCE.id}`;
export const EVT_VIDEO_VUE = "sc-video-vue";

function lire(cle) {
  try {
    return localStorage.getItem(cle);
  } catch {
    return null;
  }
}
function ecrire(cle, valeur) {
  try {
    localStorage.setItem(cle, valeur);
  } catch {
    // Stockage indisponible : l'annonce reviendra à la page suivante.
  }
}

export const annonceDejaTraitee = () => Boolean(lire(CLE_VUE));
export const marquerVideoFermee = () => ecrire(CLE_VUE, "fermee");
export function marquerVideoVue() {
  ecrire(CLE_VUE, "vue");
  window.dispatchEvent(new Event(EVT_VIDEO_VUE));
}

// La vidéo n'est proposée qu'une fois par élève dans la fenêtre du PDF, et
// jamais à celui qui l'a déjà regardée. Renvoie true au premier appel seulement.
export function proposerVideoPdf() {
  if (!VIDEO_ANNONCE.actif || lire(CLE_VUE) === "vue" || lire(CLE_PDF)) return false;
  ecrire(CLE_PDF, "1");
  return true;
}
