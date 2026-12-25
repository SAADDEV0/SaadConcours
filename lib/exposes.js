// Exposés sur commande (/boutique/exposes) : un service, pas un cahier.
//
// L'étudiant commande sur WhatsApp et paie en deux fois : la moitié avant la
// rédaction de la première partie, la moitié avant la seconde. Le prix change
// d'un sujet à l'autre : la page affiche le prix de base, réglé dans la console
// (Contenu › Boutique, clés expose* de settings.json), et le prix exact se fixe
// dans la conversation. Suivi des commandes : app EnvoiPdf, onglet « Exposés ».
import { WHATSAPP_NUMERO } from "./boutique";

export const EXPOSES_HREF = "/boutique/exposes";
export const EXPOSE_SETTING_KEYS = ["exposesActif", "exposePrix", "exposePages"];
const DEFAUT = { prix: 250, pages: 40 };

const positif = (v, defaut) => (Number(v) > 0 ? Math.round(Number(v)) : defaut);

// Prix et pages de base, coupés en deux. Un nombre impair donne la première
// moitié la plus grande : 255 DH → 128 + 127.
export function offreExposes(settings) {
  const prix = positif(settings?.exposePrix, DEFAUT.prix);
  const pages = positif(settings?.exposePages, DEFAUT.pages);
  const prix1 = Math.ceil(prix / 2);
  const pages1 = Math.ceil(pages / 2);
  return { actif: settings?.exposesActif !== false, prix, pages, prix1, prix2: prix - prix1, pages1, pages2: pages - pages1 };
}

// Message prêt à remplir. L'app EnvoiPdf relit ces intitulés (web/exposes.js,
// lireMessage) : les changer ici = les changer là-bas.
export function commandeExposeHref({ pages }, ar = false) {
  const message = ar
    ? `السلام عليكم، أريد طلب عرض.\nالموضوع: \nالكلية والمسلك: \nعدد الصفحات: ${pages}\nآخر أجل: \nالبريد الإلكتروني: `
    : `Bonjour, je veux commander un exposé.\nSujet : \nFaculté et filière : \nLangue : \nNombre de pages : ${pages}\nDate limite : \nE-mail : `;
  return `https://wa.me/${WHATSAPP_NUMERO}?text=${encodeURIComponent(message)}`;
}

// Six pages d'un exposé déjà fait, avec le filigrane du site.
export const EXPOSE_EXEMPLE = {
  titre: "العقوبات البديلة في القانون المغربي",
  pages: [
    ["Couverture", 1],
    ["Introduction et notes", 2],
    ["Tableau comparatif", 6],
    ["Rôles et procédure", 13],
    ["Bibliographie", 23],
    ["Table des matières", 25],
  ].map(([legende, page], i) => ({
    legende,
    page,
    image: `/images/exposes/exemple-v1-${i + 1}.webp`,
    mini: `/images/exposes/exemple-v1-${i + 1}-mini.webp`,
  })),
};
