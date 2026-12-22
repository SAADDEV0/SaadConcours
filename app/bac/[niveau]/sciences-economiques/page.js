import { notFound } from "next/navigation";
import BacFilierePage, { metadataFiliere } from "../../BacFilierePage";

// /bac/2bac/sciences-economiques : segment statique, prioritaire sur [matiere].
export const dynamic = "force-static";
export const revalidate = false;
export const dynamicParams = false;

export function generateStaticParams() {
  return [{ niveau: "2bac" }];
}

export function generateMetadata() {
  return metadataFiliere("se");
}

export default async function Page(props) {
  const { niveau } = await props.params;
  if (niveau !== "2bac") notFound();
  return <BacFilierePage code="se" />;
}
