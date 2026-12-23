import { EPREUVES, epreuveParSlug } from "@/lib/tafem";
import { buildOgImage, ogImageSize, ogImageContentType } from "../../_shared/ogImage";

export const size = ogImageSize;
export const contentType = ogImageContentType;
export const alt = "Méthode d'une épreuve du TAFEM, SaadConcours";

// Prérendue au build — voir app/concours/[id]/opengraph-image.js.
export const dynamic = "force-static";
export const revalidate = false;
export const dynamicParams = false;

export function generateStaticParams() {
  return EPREUVES.map((e) => ({ epreuve: e.slug }));
}

export default async function Image(props) {
  const { epreuve } = await props.params;
  const e = epreuveParSlug(epreuve);
  if (!e) return buildOgImage({ eyebrow: "SaadConcours", title: "Page introuvable" });
  return buildOgImage({ kind: "tafem", eyebrow: `Épreuve ${e.n} sur 4 · ${e.nb} questions`, title: e.label, subtitle: "Méthode par type et questions corrigées" });
}
