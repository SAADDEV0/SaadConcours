import { getPublicQuiz } from "@/lib/store";
import { estExercices, evalCompte } from "../../_shared/evalCard";
import { buildOgImage, ogImageSize, ogImageContentType } from "../../_shared/ogImage";

export const size = ogImageSize;
export const contentType = ogImageContentType;
export const alt = "QCM SaadConcours";

// Prérendue au build — voir app/concours/[id]/opengraph-image.js.
export const dynamic = "force-static";
export const revalidate = false;
export const dynamicParams = false;

export async function generateStaticParams() {
  try {
    const list = await getPublicQuiz();
    return list.filter((q) => q.available).map((q) => ({ id: q.id }));
  } catch {
    return [];
  }
}

export default async function Image(props) {
  const params = await props.params;
  const list = await getPublicQuiz();
  const q = list.find((x) => x.id === params.id && x.available);
  if (!q) {
    return buildOgImage({ eyebrow: "SaadConcours", title: "QCM introuvable" });
  }
  const nb = evalCompte(q);
  return buildOgImage({
    kind: "qcm",
    eyebrow: q.module,
    title: q.title,
    subtitle: estExercices(q) ? `${nb} exercices corrigés pas à pas` : `${nb} questions corrigées`,
  });
}
