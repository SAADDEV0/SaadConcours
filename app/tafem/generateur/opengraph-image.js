import { buildOgImage, ogImageSize, ogImageContentType } from "../../_shared/ogImage";

export const size = ogImageSize;
export const contentType = ogImageContentType;
export const alt = "Générateur de tests TAFEM, SaadConcours";

// Prérendue au build — voir app/concours/[id]/opengraph-image.js.
export const dynamic = "force-static";
export const revalidate = false;

export default function Image() {
  return buildOgImage({
    kind: "tafem",
    eyebrow: "Accès aux ENCG après le Bac",
    title: "Générateur de tests TAFEM",
    subtitle: "Barème +3 / −1, chrono et méthode à chaque question",
  });
}
