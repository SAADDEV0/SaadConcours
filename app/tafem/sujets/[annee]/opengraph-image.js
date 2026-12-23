import { SUJETS, lireSujet } from "@/lib/tafemDonnees";
import { buildOgImage, ogImageSize, ogImageContentType } from "../../../_shared/ogImage";

export const size = ogImageSize;
export const contentType = ogImageContentType;
export const alt = "Sujet du TAFEM corrigé, SaadConcours";

// Prérendue au build — voir app/concours/[id]/opengraph-image.js.
export const dynamic = "force-static";
export const revalidate = false;
export const dynamicParams = false;

export function generateStaticParams() {
  return SUJETS.map((s) => ({ annee: String(s.annee) }));
}

export default async function Image(props) {
  const { annee } = await props.params;
  const s = SUJETS.find((x) => String(x.annee) === annee);
  if (!s) return buildOgImage({ eyebrow: "SaadConcours", title: "Sujet introuvable" });
  return buildOgImage({
    kind: "tafem",
    eyebrow: "Accès aux ENCG après le Bac",
    title: `Sujet du TAFEM ${s.annee} corrigé`,
    subtitle: `${lireSujet(s.annee).length} questions, chaque réponse expliquée`,
  });
}
