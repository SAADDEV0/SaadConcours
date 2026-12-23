import { notFound } from "next/navigation";
import { marked } from "marked";
import { getAllMaster, getSettings } from "@/lib/store";
import { chromeHtml, footerHtml } from "../../../_shared/chrome";
import { renderMarkdownWithMath } from "../../../_shared/mathMarkdown";
import { breadcrumbJsonLd } from "../../../_shared/listingSchema";
import JsonLd from "../../../_shared/JsonLd";
import MathScripts from "../../../_shared/MathScripts";
import CoursDetailClient from "../../../cours/[id]/CoursDetailClient";
import AdSlot from "../../../_shared/AdSlot";
import ChaineWhatsapp from "../../../_shared/ChaineWhatsapp";
import { fitTitle, clampDescription } from "../../../_shared/seoText";
import { Icon } from "../../../_shared/icons";
import { MASTER_COURS_HREF, masterCoursModule, masterCoursHref, masterChapitreHref, masterCoursVisibles, masterPublic } from "../../../../lib/master";

const SITE_URL = "https://www.saadconcours.space";
const RESSOURCES = [
  { code: "cours", label: "Cours" },
  { code: "exercices", label: "Exercices" },
  { code: "resume", label: "Résumé" },
  { code: "qcm", label: "QCM" },
];

export const dynamic = "force-static";
export const revalidate = false;
// Une adresse hors de la liste est une 404, jamais un rendu par le Worker.
export const dynamicParams = false;

// Aucun cours avant le lancement de la section (MASTER_LANCE, lib/contenusPublies.mjs).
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

export async function generateMetadata(props) {
  const { id } = await props.params;
  const c = (await publies()).find((x) => x.id === id);
  if (!c) return {};
  const title = fitTitle([`${c.module} : cours de Master par chapitre`, `${c.module} — Cours de Master`, `${c.module} — Master`]);
  const description = clampDescription(c.description);
  const url = `${SITE_URL}${masterCoursHref(c)}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { type: "article", title, description, url },
    twitter: { card: "summary_large_image", title, description },
  };
}

export default async function MasterCoursPage(props) {
  const { id } = await props.params;
  const list = await publies();
  const c = list.find((x) => x.id === id);
  if (!c) notFound();

  const { chapitres, annexe } = masterCoursModule(c);
  const href = masterCoursHref(c);
  const prerequis = c.prerequis || [];
  const related = list.filter((x) => x.id !== c.id).slice(0, 4);
  const nbExercices = chapitres.reduce((n, x) => n + x.nbExercices, 0);
  const nbQcm = chapitres.reduce((n, x) => n + x.qcm.length, 0);
  const annexeMd = annexe.startsWith("# ") ? annexe.replace(/^## /gm, "### ").replace(/^# /gm, "## ") : annexe;
  const annexeHtml = annexe ? renderMarkdownWithMath(marked, annexeMd) : "";
  const settings = await getSettings().catch(() => null);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Course",
    name: c.module,
    description: c.description,
    url: `${SITE_URL}${href}`,
    educationalLevel: "Master",
    inLanguage: "fr",
    ...(prerequis.length ? { coursePrerequisites: prerequis.map((p) => p.label) } : {}),
    provider: { "@type": "Organization", name: "SaadConcours", url: SITE_URL },
    hasPart: chapitres.map((ch) => ({ "@type": "LearningResource", name: ch.titre, url: `${SITE_URL}${masterChapitreHref(c, ch)}` })),
  };

  return (
    <>
      {annexe && <MathScripts />}
      <JsonLd data={[jsonLd, breadcrumbJsonLd([{ name: "Cours de Master", path: MASTER_COURS_HREF }, { name: c.module, path: href }])]} />
      <div dangerouslySetInnerHTML={{ __html: chromeHtml({ active: "master-cours" }) }} />

      <div className="bac-space">
        <div className="bac-wrap">
          <nav className="cd-breadcrumb">
            <a href="/">Accueil</a> <span>/</span> <a href={MASTER_COURS_HREF}>Cours de Master</a> <span>/</span> <span>{c.module}</span>
          </nav>

          <div className="bac-mat-hero">
            <div className="bac-mat-hero-body">
              <div className="bac-eyebrow">{masterPublic(c)} · {c.semestre}</div>
              <h1>{c.module}</h1>
              <p>{c.description}</p>
              <div className="bac-hero-stats">
                <span className="bac-stat">
                  <strong>{chapitres.length}</strong> chapitre{chapitres.length > 1 ? "s" : ""}
                </span>
                {nbExercices > 0 && (
                  <span className="bac-stat">
                    <strong>{nbExercices}</strong> exercice{nbExercices > 1 ? "s" : ""} corrigé{nbExercices > 1 ? "s" : ""}
                  </span>
                )}
                {nbQcm > 0 && (
                  <span className="bac-stat">
                    <strong>{nbQcm}</strong> questions de QCM
                  </span>
                )}
              </div>
              <div className="sp-hero-actions">
                <a className="sp-btn primary" href={masterChapitreHref(c, chapitres[0])} data-resume-link={href}>
                  Commencer le chapitre 1 <Icon name="arrow-right" size={18} />
                </a>
                <button type="button" className="sp-btn sp-btn-pdf" id="coursPdfBtn">
                  <span className="sp-btn-pdf-ic">
                    <Icon name="file-pdf" size={18} />
                  </span>
                  Télécharger le cours (PDF)
                </button>
              </div>
            </div>
          </div>

          <div className="bac-mat-layout">
            <aside className="bac-side">
              <div className="bac-side-card">
                <div className="bac-side-title">Sommaire</div>
                <a href="#chapitres" className="bac-side-link">
                  Chapitres <span>{chapitres.length}</span>
                </a>
                {annexe && (
                  <a href="#formulaire" className="bac-side-link">
                    Sujet d&apos;examen et mémo{" "}
                    <span>
                      <Icon name="ruler" size={16} />
                    </span>
                  </a>
                )}
              </div>
              <div className="bac-side-card">
                <div className="bac-side-title">Ce cours</div>
                <div className="sp-side-info">
                  Cycle <strong>Master, {c.semestre}</strong>
                </div>
                <div className="sp-side-info">
                  Public <strong>{masterPublic(c)}</strong>
                </div>
              </div>
            </aside>

            <main className="bac-main">
              {prerequis.length > 0 && (
                <section className="sp-about">
                  <h2>Ce qu&apos;il faut savoir avant</h2>
                  <p>
                    Ce cours commence après la Licence. Pour revoir les bases :{" "}
                    {prerequis.map((p, i) => (
                      <span key={p.href}>
                        {i > 0 && (i === prerequis.length - 1 ? " et " : ", ")}
                        <a href={p.href}>{p.label}</a>
                      </span>
                    ))}
                    .
                  </p>
                </section>
              )}

              <section id="chapitres" className="bac-semestre">
                <h2 className="bac-semestre-title">
                  <span className="bac-semestre-code">{c.semestre}</span>
                  Chapitres du cours
                </h2>
                <div className="bac-unite">
                  <ol className="bac-chap-list">
                    {chapitres.map((ch) => (
                      <li key={ch.slug}>
                        <a className="bac-chap-row" href={masterChapitreHref(c, ch)}>
                          <span className="bac-chap-num">{ch.numero}</span>
                          <span className="bac-chap-title">{ch.titre}</span>
                          <span className="bac-chap-res">
                            {RESSOURCES.filter((r) => (Array.isArray(ch[r.code]) ? ch[r.code].length > 0 : Boolean(ch[r.code]))).map((r) => (
                              <span key={r.code} className="bac-res-chip on">
                                {r.label}
                              </span>
                            ))}
                          </span>
                        </a>
                      </li>
                    ))}
                  </ol>
                </div>
              </section>

              <AdSlot settings={settings} placement="cours_module" />

              {annexe && (
                <section id="formulaire" className="bac-semestre">
                  <h2 className="bac-semestre-title">
                    <span className="bac-semestre-code">
                      <Icon name="ruler" size={16} />
                    </span>
                    Sujet d&apos;examen type et mémo
                  </h2>
                  <div className="sp-annexe">
                    <div className="cours-content bac-md" id="coursAnnexe" dangerouslySetInnerHTML={{ __html: annexeHtml }} />
                  </div>
                </section>
              )}

              {related.length > 0 && (
                <section className="bac-semestre">
                  <h2 className="bac-section-title">Autres cours de Master</h2>
                  <div className="sp-related">
                    {related.map((r) => (
                      <a key={r.id} className="bac-mat-card" href={masterCoursHref(r)}>
                        <span className="bac-mat-body">
                          <span className="bac-mat-name">{r.module}</span>
                          <span className="bac-mat-meta">
                            <span>{masterCoursModule(r).chapitres.length} chapitres</span>
                          </span>
                        </span>
                      </a>
                    ))}
                  </div>
                </section>
              )}

              <ChaineWhatsapp settings={settings} />
            </main>
          </div>
        </div>
      </div>

      <CoursDetailClient cours={{ id: c.id, module: c.module, title: c.title, description: c.description, niveau: "Master" }} source="/data/master.json" editHref="/admin" />
      <div dangerouslySetInnerHTML={{ __html: footerHtml() }} />
    </>
  );
}
