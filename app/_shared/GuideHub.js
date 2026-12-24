import { marked } from "marked";
import { renderMarkdownWithMath } from "./mathMarkdown";
import { guideHub } from "../../lib/guidesHubs";

// Guide rédigé d'une page d'accueil de matière ou d'option (lib/guidesHubs.js) :
// comment la matière est évaluée, une méthode, des exemples. Rendu au build,
// aucun appel au Worker. Rien ne s'affiche pour une page sans guide.
export default function GuideHub({ path }) {
  const guide = guideHub(path);
  if (!guide) return null;
  return (
    <section id="guide" className="guide-hub">
      <div className="cours-content bac-md" dangerouslySetInnerHTML={{ __html: renderMarkdownWithMath(marked, guide) }} />
    </section>
  );
}
