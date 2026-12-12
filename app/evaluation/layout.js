export const metadata = {
  // See app/concours/layout.js for why this is kept short — the root
  // template appends " | SaadConcours" on top of whatever's here.
  title: "Évaluation : QCM et exercices corrigés par module",
  description:
    "Concours blancs en QCM et séries d'exercices corrigés pas à pas, module par module, pour t'auto-évaluer avant les examens de licence et les concours de Master au Maroc.",
  alternates: { canonical: "/evaluation" },
  openGraph: { title: "Évaluation : QCM et exercices corrigés — SaadConcours", url: "/evaluation", images: ["/opengraph-image"] },
};

export default function EvaluationLayout({ children }) {
  return children;
}
