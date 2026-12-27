import { notFound } from "next/navigation";
import { marked } from "marked";
import { getPublicQuiz } from "@/lib/store";
import { chromeHtml, footerHtml } from "../../_shared/chrome";
import Commentaires from "../../_shared/Commentaires";
import EvaluationDetailClient from "./EvaluationDetailClient";
import ExercicesClient from "./ExercicesClient";
import MathScripts from "../../_shared/MathScripts";
import { estExercices, evalCompteLibelle } from "../../_shared/evalCard";
import { renderMarkdownWithMath } from "../../_shared/mathMarkdown";
import { fitTitle, clampDescription } from "../../_shared/seoText";

const SITE_URL = "https://www.saadconcours.space";

async function findQuiz(id) {
  const list = await getPublicQuiz();
  return { q: list.find((x) => x.id === id) || null, list };
}

// Same module first, for internal linking + more crawl paths into quizzes
// with no other inbound links — mirrors getRelatedCours / getRelatedConcours.
function getRelatedQuiz(list, current, limit = 4) {
  return list.filter((x) => x.id !== current.id && x.module === current.module && x.available).slice(0, limit);
}

// Les autres séries d'exercices, quel que soit le module : une série n'est
// sinon atteinte que depuis son cours et /evaluation.
function autresSeries(list, current) {
  return list.filter((x) => x.id !== current.id && x.available && estExercices(x));
}

const md = (texte) => renderMarkdownWithMath(marked, texte || "");
const ETOILES = { 1: "★", 2: "★★", 3: "★★★" };

export async function generateMetadata(props) {
  const params = await props.params;
  const { q } = await findQuiz(params.id);
  if (!q || !q.available) return {};

  if (estExercices(q)) {
    const nbExo = (q.exercices || []).length;
    const titleExo = fitTitle([q.seoTitle, q.title, `${q.module} : ${nbExo} exercices corrigés`]);
    const descriptionExo = clampDescription(q.description || `${nbExo} exercices corrigés pas à pas de ${q.module}.`);
    const urlExo = `${SITE_URL}/evaluation/${q.id}`;
    return {
      title: titleExo,
      description: descriptionExo,
      alternates: { canonical: urlExo },
      openGraph: { type: "article", title: titleExo, description: descriptionExo, url: urlExo },
      twitter: { card: "summary_large_image", title: titleExo, description: descriptionExo },
    };
  }

  const nb = (q.questions || []).length;

  // q.title (« Concours Blanc — Audit (100 Questions) ») répétait déjà le
  // module et le nombre de questions : 82 à 102 caractères.
  const title = fitTitle([
    `QCM ${q.module} : ${nb} questions corrigées (concours blanc)`,
    `QCM ${q.module} : ${nb} questions corrigées`,
    `QCM ${q.module} (${nb} questions)`,
  ]);
  const description = clampDescription(
    q.description ||
      `QCM d'auto-évaluation — ${q.module} : ${nb} questions corrigées et commentées pour t'entraîner avant les concours de Master au Maroc.`
  );
  const url = `${SITE_URL}/evaluation/${q.id}`;

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { type: "article", title, description, url },
    twitter: { card: "summary_large_image", title, description },
  };
}

// Prerendered at build time — see app/concours/[id]/page.js for why
// generateStaticParams alone leaves the route dynamic (the no-store read in
// lib/github.js) and why revalidate is false (deploys rebuild everything).
export const dynamic = "force-static";
export const revalidate = false;

export async function generateStaticParams() {
  try {
    const list = await getPublicQuiz();
    return list.filter((q) => q.available).map((q) => ({ id: q.id }));
  } catch {
    return [];
  }
}

export default async function EvaluationDetailPage(props) {
  const params = await props.params;
  const { q, list } = await findQuiz(params.id);
  if (!q || !q.available) notFound();
  if (estExercices(q)) return <SerieExercices q={q} related={getRelatedQuiz(list, q).filter((x) => !estExercices(x))} series={autresSeries(list, q)} />;

  const nb = (q.questions || []).length;
  const url = `${SITE_URL}/evaluation/${q.id}`;
  const related = getRelatedQuiz(list, q);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Quiz",
    name: q.title,
    description: q.description || `QCM d'auto-évaluation — ${q.module}`,
    url,
    educationalLevel: "Master",
    about: q.module,
    provider: { "@type": "Organization", name: "SaadConcours", url: SITE_URL },
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Accueil", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "Évaluation", item: `${SITE_URL}/evaluation` },
      { "@type": "ListItem", position: 3, name: q.title, item: url },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <div dangerouslySetInnerHTML={{ __html: chromeHtml({ active: "eval" }) }} />

      <div className="bac-space">
      <div className="bac-wrap sp-detail">
        <nav className="cd-breadcrumb">
          <a href="/">Accueil</a> <span>/</span> <a href="/evaluation">QCM</a> <span>/</span> <span>{q.title}</span>
        </nav>

        <div className="bac-chap-hero sp-detail-hero">
          <div className="bac-eyebrow">QCM d'entraînement · Concours blanc</div>
          <h1>{q.title}</h1>
          <div className="bac-hero-stats">
            <span className="bac-stat">{q.module}</span>
            <span className="bac-stat">
              <strong>{nb}</strong> questions
            </span>
            {q.chapters && q.chapters.length > 0 && (
              <span className="bac-stat">
                <strong>{q.chapters.length}</strong> chapitres
              </span>
            )}
          </div>
        </div>

        <div className="cd-card">
          <h2>À propos de ce QCM</h2>
          <p className="enonce-content">
            {q.description ||
              `QCM d'auto-évaluation en conditions concours pour le module ${q.module}, avec correction détaillée à la fin.`}
          </p>
          {q.chapters && q.chapters.length > 0 && (
            <>
              <h2>Chapitres couverts</h2>
              <ol className="eval-chapters">
                {q.chapters.map((ch) => (
                  <li key={ch}>{ch}</li>
                ))}
              </ol>
            </>
          )}
        </div>

        <EvaluationDetailClient quiz={q} />

        <div className="cd-actions">
          <a
            className="reset-btn"
            style={{ width: "auto", textDecoration: "none", display: "inline-flex", alignItems: "center" }}
            href="/evaluation"
          >
            ← Tous les QCM
          </a>
        </div>

        <Commentaires type="qcm" />

        {related.length > 0 && (
          <section className="bac-group">
            <h2 className="bac-section-title">Autres QCM — {q.module}</h2>
            <div className="sp-rows">
              {related.map((r) => (
                <a key={r.id} className="sp-row" href={`/evaluation/${r.id}`}>
                  <span className="sp-row-main">
                    <span className="sp-row-title">{r.title}</span>
                    <span className="sp-row-meta">
                      <span>{r.module}</span>
                    </span>
                  </span>
                </a>
              ))}
            </div>
          </section>
        )}
      </div>
      </div>

      <div dangerouslySetInnerHTML={{ __html: footerHtml() }} />
    </>
  );
}

// Série d'exercices corrigés (`type: "exercices"`) : page entièrement
// statique, l'énoncé visible et le corrigé replié dans un <details> sous chaque
// exercice (dans le HTML, donc lu par les moteurs de recherche).
function SerieExercices({ q, related, series }) {
  const url = `${SITE_URL}/evaluation/${q.id}`;
  const exercices = q.exercices || [];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LearningResource",
    name: q.title,
    description: q.description,
    url,
    learningResourceType: "Exercices corrigés",
    educationalLevel: "Licence",
    about: q.module,
    inLanguage: "fr",
    ...(q.publishedAt ? { datePublished: q.publishedAt } : {}),
    ...(q.updatedAt || q.publishedAt ? { dateModified: q.updatedAt || q.publishedAt } : {}),
    provider: { "@type": "Organization", name: "SaadConcours", url: SITE_URL },
  };
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Accueil", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "Évaluation", item: `${SITE_URL}/evaluation` },
      { "@type": "ListItem", position: 3, name: q.title, item: url },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <div dangerouslySetInnerHTML={{ __html: chromeHtml({ active: "eval" }) }} />

      <div className="bac-space">
        <div className="bac-wrap sp-detail">
          <nav className="cd-breadcrumb">
            <a href="/">Accueil</a> <span>/</span> <a href="/evaluation">Évaluation</a> <span>/</span> <span>{q.title}</span>
          </nav>

          <div className="bac-chap-hero sp-detail-hero">
            <div className="bac-eyebrow">Évaluation · Exercices corrigés</div>
            <h1>{q.title}</h1>
            <div className="bac-hero-stats">
              <span className="bac-stat">{q.module}</span>
              <span className="bac-stat">{evalCompteLibelle(q)}</span>
            </div>
          </div>

          <article className="sp-article">
            <div className="enonce-content" dangerouslySetInnerHTML={{ __html: md(q.intro) }} />

            {exercices.map((e, i) => (
              <section key={i} className="eval-exo" id={`exercice-${i + 1}`}>
                {/* Le thème dans le h2 (ce que l'étudiant cherche), le nom du cas dessous. */}
                <h2>
                  Exercice {i + 1} : {e.theme || e.titre}
                </h2>
                <p className="eval-exo-meta">
                  {e.theme && <strong>{e.titre}</strong>}
                  {ETOILES[e.niveau] && <span>Niveau {ETOILES[e.niveau]}</span>}
                  {e.revoir && (
                    <span>
                      À revoir : <a href={e.revoir.href}>{e.revoir.label}</a>
                    </span>
                  )}
                </p>
                <div className="enonce-content" dangerouslySetInnerHTML={{ __html: md(e.enonce) }} />
                <details className="eval-corrige">
                  <summary>Voir le corrigé de l&apos;exercice {i + 1}</summary>
                  <div className="enonce-content" dangerouslySetInnerHTML={{ __html: md(e.corrige) }} />
                </details>
              </section>
            ))}

            <div className="enonce-content" dangerouslySetInnerHTML={{ __html: md(q.conclusion) }} />
          </article>

          <div className="cd-actions">
            <a
              className="reset-btn"
              style={{ width: "auto", textDecoration: "none", display: "inline-flex", alignItems: "center" }}
              href="/evaluation"
            >
              ← Toutes les évaluations
            </a>
          </div>

          <Commentaires type="qcm" />

          {[
            [`Autres évaluations — ${q.module}`, related],
            ["Exercices corrigés des autres modules", series],
          ].map(
            ([titre, liste]) =>
              liste.length > 0 && (
                <section key={titre} className="bac-group">
                  <h2 className="bac-section-title">{titre}</h2>
                  <div className="sp-rows">
                    {liste.map((r) => (
                      <a key={r.id} className="sp-row" href={`/evaluation/${r.id}`}>
                        <span className="sp-row-main">
                          <span className="sp-row-title">{r.title}</span>
                          <span className="sp-row-meta">
                            <span>{evalCompteLibelle(r)}</span>
                          </span>
                        </span>
                      </a>
                    ))}
                  </div>
                </section>
              )
          )}
        </div>
      </div>

      <div dangerouslySetInnerHTML={{ __html: footerHtml() }} />
      <MathScripts />
      <ExercicesClient />
    </>
  );
}
