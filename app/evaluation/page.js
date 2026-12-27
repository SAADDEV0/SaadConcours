import { getPublicQuiz, getSettings } from "@/lib/store";
import AdSlot from "../_shared/AdSlot";
import GuideHub from "../_shared/GuideHub";
import { chromeHtml, footerHtml } from "../_shared/chrome";
import { evalCardHtml, estExercices } from "../_shared/evalCard";
import { breadcrumbJsonLd, collectionJsonLd } from "../_shared/listingSchema";
import JsonLd from "../_shared/JsonLd";
import EvaluationExplorer from "./EvaluationExplorer";

// Served as prerendered HTML revalidated hourly instead of rendered per
// request. lib/github.js reads the data JSON with `cache: "no-store"` (
// concours.json is 2.59MB, past Next's 2MB fetch-cache entry limit), and a
// no-store fetch in the render path opts the whole route out of static
// generation -- confirmed by building with and without GITHUB_TOKEN, where
// these routes flip between `o` and `f`.
//
// No revalidation window at all: freshness comes from deploys, not ISR.
// Every admin edit commits to GitHub, which triggers a redeploy that rebuilds
// every page -- so an hourly revalidate was re-rendering pages that were
// already current and billing Fluid CPU for it.
export const dynamic = "force-static";
export const revalidate = false;

// Server-rendered on first load (mirrors app/concours/page.js and
// app/cours/page.js) so every module already has a real
// <a href="/evaluation/[id]"> link in the raw HTML for crawlers. A card
// click is a plain navigation to that dedicated page, which now hosts the
// actual interactive quiz (see app/evaluation/[id]/EvaluationDetailClient.js)
// — exactly like a concours/cours card navigates to its own page.
// Section cachée (QCM_LANCE, lib/contenusPublies.mjs) : la page ne liste
// rien, n'est liée nulle part et /evaluation redirige vers /concours
// (public/_redirects). Hors de l'index.
export async function generateMetadata() {
  const quiz = await getPublicQuiz().catch(() => []);
  return quiz.length ? {} : { robots: { index: false, follow: true } };
}

export default async function EvaluationPage() {
  const quiz = await getPublicQuiz().catch(() => []);
  const settings = await getSettings().catch(() => null);
  const disponibles = quiz.filter((q) => q.available);
  const series = disponibles.filter(estExercices);
  const qcm = quiz.filter((q) => !estExercices(q));
  const nbQuestions = disponibles.reduce((n, q) => n + (q.questions || []).length, 0);
  const nbExercices = series.reduce((n, q) => n + (q.exercices || []).length, 0);

  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd([{ name: "Évaluation", path: "/evaluation" }]),
          collectionJsonLd({
            name: "QCM et exercices corrigés par module — Licence et concours Master Maroc",
            description:
              "Séries d'exercices corrigés pour les examens de licence et QCM corrigés par module pour s'entraîner aux épreuves d'accès aux Masters marocains.",
            path: "/evaluation",
            items: quiz
              .filter((q) => q.available)
              .map((q) => ({ name: q.title, path: `/evaluation/${encodeURIComponent(q.id)}` })),
          }),
        ]}
      />
      <div dangerouslySetInnerHTML={{ __html: chromeHtml({ active: "eval" }) }} />

      <div className="bac-space">
        <div className="bac-wrap">
          <section className="bac-hero">
            <h1>Évaluation par module</h1>
            <p>
              Des séries d'exercices corrigés pas à pas pour les examens de licence, et des concours blancs en QCM pour
              t'auto-évaluer en conditions de concours d'accès au Master. Chaque exercice a son corrigé détaillé ; chaque
              QCM affiche ton score et la correction à la fin.
            </p>
            <div className="bac-hero-stats">
              {nbExercices > 0 && (
                <span className="bac-stat">
                  <strong>{nbExercices}</strong> exercices corrigés
                </span>
              )}
              <span className="bac-stat">
                <strong>{nbQuestions}</strong> questions de QCM
              </span>
              <span className="bac-stat">
                <strong>100 %</strong> corrigé
              </span>
            </div>
          </section>

          {series.length > 0 && (
            <section className="bac-group">
              <h2 className="bac-section-title">Exercices corrigés par module</h2>
              <div className="sp-rows" dangerouslySetInnerHTML={{ __html: series.map(evalCardHtml).join("") }} />
            </section>
          )}

          <section className="bac-group">
            <h2 className="bac-section-title">Concours blancs en QCM par module</h2>
            <div className="sp-rows" id="evalModuleGrid" dangerouslySetInnerHTML={{ __html: qcm.map(evalCardHtml).join("") }} />
          </section>

          <AdSlot settings={settings} placement="list_bottom" />

          <section className="bac-group">
            <h2 className="bac-section-title">S'entraîner chapitre par chapitre</h2>
            <div className="bac-mat-grid">
              <a className="bac-mat-card" href="/cours">
                <span className="bac-mat-body">
                  <span className="bac-mat-name">QCM des cours de Licence FSJES</span>
                  <span className="bac-mat-desc">Un QCM corrigé à la fin de chaque chapitre, du S1 au S6 : comptabilité, finance, économie, gestion, droit.</span>
                </span>
              </a>
              <a className="bac-mat-card" href="/bac/2bac">
                <span className="bac-mat-body">
                  <span className="bac-mat-name">QCM du Bac Sciences Économiques & Gestion</span>
                  <span className="bac-mat-desc">Chaque chapitre du 2ᵉ Bac a son QCM corrigé, pour vérifier que la leçon est acquise.</span>
                </span>
              </a>
            </div>
          </section>

          <GuideHub path="/evaluation" />
        </div>
      </div>

      <div dangerouslySetInnerHTML={{ __html: footerHtml() }} />

      <EvaluationExplorer />
    </>
  );
}
