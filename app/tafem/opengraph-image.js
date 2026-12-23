import { TYPES } from "@/lib/tafem";
import { SUJETS } from "@/lib/tafemDonnees";
import { buildOgImage, ogImageSize, ogImageContentType } from "../_shared/ogImage";

export const size = ogImageSize;
export const contentType = ogImageContentType;
export const alt = "Préparer le TAFEM avec SaadConcours";

// Prérendue au build — voir app/concours/[id]/opengraph-image.js.
export const dynamic = "force-static";
export const revalidate = false;

export default function Image() {
  return buildOgImage({
    kind: "tafem",
    eyebrow: "Accès aux ENCG après le Bac",
    title: "Réussir le TAFEM",
    subtitle: `${SUJETS.length} sujets corrigés, ${TYPES.length} fiches de méthode et un générateur de tests`,
  });
}
