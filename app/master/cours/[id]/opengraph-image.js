import { getAllMaster } from "@/lib/store";
import { masterCoursVisibles, masterPublic } from "@/lib/master";
import { buildOgImage, ogImageSize, ogImageContentType } from "../../../_shared/ogImage";

export const size = ogImageSize;
export const contentType = ogImageContentType;
export const alt = "Cours de Master SaadConcours";

// Prérendue au build — voir app/concours/[id]/opengraph-image.js.
export const dynamic = "force-static";
export const revalidate = false;
export const dynamicParams = false;

async function publies() {
  return masterCoursVisibles(await getAllMaster());
}

export async function generateStaticParams() {
  try {
    return (await publies()).map((c) => ({ id: c.id }));
  } catch {
    return [];
  }
}

export default async function Image(props) {
  const { id } = await props.params;
  const c = (await publies()).find((x) => x.id === id);
  if (!c) return buildOgImage({ eyebrow: "SaadConcours", title: "Fiche introuvable" });
  return buildOgImage({ kind: "cours", eyebrow: `Cours de Master · ${masterPublic(c)}`, title: c.module });
}
