import { notFound } from "next/navigation";
import { marked } from "marked";
import { getAllMaster, getSettings } from "@/lib/store";
import { chromeHtml, footerHtml } from "../../../../_shared/chrome";
import { renderMarkdownWithMath } from "../../../../_shared/mathMarkdown";
import { breadcrumbJsonLd } from "../../../../_shared/listingSchema";
import JsonLd from "../../../../_shared/JsonLd";
import MathScripts from "../../../../_shared/MathScripts";
import BacQcm from "../../../../bac/BacQcm";
import BacChapitreClient from "../../../../bac/BacChapitreClient";
import AdSlot from "../../../../_shared/AdSlot";
import Commentaires from "../../../../_shared/Commentaires";
import AvisUtile from "../../../../_shared/AvisUtile";
import FaqChapitre from "../../../../_shared/FaqChapitre";
import DateMaj, { dateMaj } from "../../../../_shared/DateMaj";
import { valeurChapitre } from "../../../../../lib/datesContenu";
import ChaineWhatsapp from "../../../../_shared/ChaineWhatsapp";
import { fitTitle, clampDescription } from "../../../../_shared/seoText";
import { Icon } from "../../../../_shared/icons";
import { slugifyTitre } from "../../../../../lib/fsjesChapitres";
import { MASTER_COURS_HREF, masterCoursModule, masterCoursHref, masterChapitreHref, masterCoursIcon, masterCoursVisibles, masterPublic } from "../../../../../lib/master";

const SITE_URL = "https://www.saadconcours.space";

export const dynamic = "force-static";
export const revalidate = false;
// Une adresse hors de la liste est une 404, jamais un rendu par le Worker.
export const dynamicParams = false;

// Mêmes onglets que les autres chapitres, seulement ceux qui ont du contenu
// (pas d'onglet « en préparation », BANQUE_PROMPTS §1.6).
const ONGLETS = [
  { code: "cours", label: "Cours", icon: "📖" },
  { code: "exercices", label: "Exercices", icon: "✏️" },
  { code: "resume", label: "Résumé", icon: "⚡" },
  { code: "qcm", label: "QCM", icon: "✅" },
];

// Aucun chapitre avant le lancement de la section (MASTER_LANCE, lib/contenusPublies.mjs).
async function publies() {
  return masterCoursVisibles(await getAllMaster());
}

async function findChapitre(id, slug) {
  const c = (await publies()).find((x) => x.id === id);
  if (!c) return null;
  const { chapitres } = masterCoursModule(c);
  const i = chapitres.findIndex((x) => x.slug === slug);
  if (i === -1) return null;
  return { c, i, chapitres, ch: chapitres[i], prev: chapitres[i - 1] || null, next: chapitres[i + 1] || null };
}

export async function generateStaticParams() {
  try {
    return (await publies()).flatMap((c) => masterCoursModule(c).chapitres.map((ch) => ({ id: c.id, chapitre: ch.slug })));
  } catch {
    return [];
  }
}

// La forme longue tant qu'elle tient en 65 caractères ; un titre trop long
// garde sa tête (avant les deux-points).
function titreSeo(c, ch) {
  const tete = ch.titre.split(/\s?:\s/)[0].trim();
  const court = tete.length >= 10 && tete !== ch.titre ? tete : null;
  return fitTitle([
    `${ch.titre} : cours et exercices — Master`,
    `${ch.titre} — Master`,
    court && `${court} : cours et exercices — Master`,
    court && `${court} — Master`,
    court || ch.titre,
  ]);
}

function descriptionSeo(c, ch) {
  if (ch.description) return clampDescription(ch.description);
  return clampDescription(`${c.module} (Master), chapitre ${ch.numero} : ${ch.titre}. Cours expliqué, exercices corrigés, résumé et QCM.`);
}

const ENTITES = { "&amp;": "&", "&#39;": "'", "&quot;": '"', "&lt;": "<", "&gt;": ">" };

// Ancres sur les <h2> du cours : sommaire du chapitre (même code que /cours et /droit).
function avecAncres(html) {
  const sommaire = [];
  const vus = new Set();
  const out = html.replace(/<h2>([\s\S]*?)<\/h2>/g, (m, inner) => {
    const texte = inner
      .replace(/<[^>]+>/g, "")
      .replace(/&(amp|#39|quot|lt|gt);/g, (e) => ENTITES[e])
      .trim();
    let ancre = slugifyTitre(texte) || `section-${sommaire.length + 1}`;
    while (vus.has(ancre)) ancre = `${ancre}-${sommaire.length + 1}`;
    vus.add(ancre);
    sommaire.push({ ancre, texte });
    return `<h2 id="${ancre}">${inner}</h2>`;
  });
  return { html: out, sommaire };
}

export async function generateMetadata(props) {
  const { id, chapitre } = await props.params;
  const found = await findChapitre(id, chapitre);
  if (!found) return {};
  const { c, ch } = found;
  const title = titreSeo(c, ch);
  const description = descriptionSeo(c, ch);
  const url = `${SITE_URL}${masterChapitreHref(c, ch)}`;
  const image = { url: `${masterCoursHref(c)}/opengraph-image`, width: 1200, height: 630, alt: `${c.module} — cours de Master SaadConcours` };
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { type: "article", title, description, url, images: [image] },
    twitter: { card: "summary_large_image", title, description, images: [image.url] },
  };
}

function md(source) {
  return renderMarkdownWithMath(marked, source);
}

function aDuContenu(v) {
  return Array.isArray(v) ? v.length > 0 : Boolean(v);
}

export default async function MasterChapitrePage(props) {
  const { id, chapitre } = await props.params;
  const found = await findChapitre(id, chapitre);
  if (!found) notFound();
  const { c, chapitres, ch, prev, next } = found;
  const moduleHref = masterCoursHref(c);
  const url = `${SITE_URL}${masterChapitreHref(c, ch)}`;
  const coursRendu = ch.cours ? avecAncres(md(ch.cours)) : null;
  const onglets = ONGLETS.filter((x) => aDuContenu(ch[x.code]));
  const settings = await getSettings().catch(() => null);
  const { annexe } = masterCoursModule(c);

  const maj = dateMaj(masterChapitreHref(c, ch), valeurChapitre(ch));
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LearningResource",
    name: ch.titre,
    headline: ch.titre,
    description: descriptionSeo(c, ch),
    url,
    inLanguage: "fr",
    isAccessibleForFree: true,
    learningResourceType: onglets.map((x) => ({ cours: "Cours", exercices: "Exercices corrigés", resume: "Résumé", qcm: "QCM" })[x.code]),
    educationalLevel: "Master",
    teaches: coursRendu?.sommaire.length ? coursRendu.sommaire.map((s) => s.texte) : ch.titre,
    audience: { "@type": "EducationalAudience", educationalRole: "student" },
    position: ch.numero,
    isPartOf: { "@type": "Course", name: c.module, url: `${SITE_URL}${moduleHref}` },
    provider: { "@type": "Organization", name: "SaadConcours", url: SITE_URL },
    author: { "@type": "Organization", name: "SaadConcours", url: SITE_URL },
    ...(maj ? { dateModified: maj } : {}),
  };

  return (
    <>
      <MathScripts />
      <JsonLd
        data={[
          jsonLd,
          breadcrumbJsonLd([
            { name: "Cours de Master", path: MASTER_COURS_HREF },
            { name: c.module, path: moduleHref },
            { name: ch.titre, path: masterChapitreHref(c, ch) },
          ]),
        ]}
      />
      <BacChapitreClient />
      <div dangerouslySetInnerHTML={{ __html: chromeHtml({ active: "master-cours" }) }} />

      <div className="bac-space">
        <div className="bac-wrap">
          <nav className="cd-breadcrumb">
            <a href="/">Accueil</a> <span>/</span> <a href={MASTER_COURS_HREF}>Cours de Master</a> <span>/</span> <a href={moduleHref}>{c.module}</a>{" "}
            <span>/</span> <span>Chapitre {ch.numero}</span>
          </nav>

          <div className="bac-mat-layout">
            <aside className="bac-side">
              <div className="bac-side-card">
                <a href={moduleHref} className="bac-side-back">
                  <Icon e={masterCoursIcon(c, "📘")} size={18} /> {c.module}
                </a>
                <ol className="bac-side-chaps">
                  {chapitres.map((x) => (
                    <li key={x.slug}>
                      <a href={masterChapitreHref(c, x)} className={x.slug === ch.slug ? "active" : ""} aria-current={x.slug === ch.slug ? "page" : undefined}>
                        <span>{x.numero}</span>
                        {x.titre}
                      </a>
                    </li>
                  ))}
                </ol>
              </div>
            </aside>

            <main className="bac-main">
              <div className="bac-chap-hero">
                <div className="bac-eyebrow">
                  Chapitre {ch.numero} · {masterPublic(c)} · {c.semestre}
                </div>
                <h1>{ch.titre}</h1>
                <div className="bac-chap-unite">{c.module}</div>
                <DateMaj date={maj} />
              </div>

              <div className="bac-tabs">
                {onglets.map((x, k) => (
                  <input key={x.code} type="radio" name="bac-tab" id={`tab-${x.code}`} className="bac-tab-input" defaultChecked={k === 0} />
                ))}
                {onglets.length > 1 && (
                  <div className="bac-tab-labels">
                    {onglets.map((x) => (
                      <label key={x.code} htmlFor={`tab-${x.code}`} className={`bac-tab-label bac-tab-label-${x.code}`}>
                        <Icon e={x.icon} size={18} /> {x.label}
                      </label>
                    ))}
                  </div>
                )}
                {onglets.map((x) => {
                  const valeur = ch[x.code];
                  let corps;
                  if (x.code === "qcm") {
                    corps = <BacQcm questions={valeur} lang="fr" />;
                  } else if (x.code === "cours" && coursRendu) {
                    corps = (
                      <>
                        {coursRendu.sommaire.length >= 3 && (
                          <nav className="fs-sommaire" aria-label="Sommaire du chapitre">
                            <div className="fs-sommaire-title">Au sommaire de ce chapitre</div>
                            <ol>
                              {coursRendu.sommaire.map((s) => (
                                <li key={s.ancre}>
                                  <a href={`#${s.ancre}`}>{s.texte}</a>
                                </li>
                              ))}
                            </ol>
                          </nav>
                        )}
                        <div className="cours-content bac-md" dangerouslySetInnerHTML={{ __html: coursRendu.html }} />
                      </>
                    );
                  } else {
                    corps = <div className="cours-content bac-md" dangerouslySetInnerHTML={{ __html: md(valeur) }} />;
                  }
                  return (
                    <section key={x.code} className={`bac-tab-panel bac-tab-panel-${x.code}`}>
                      {corps}
                    </section>
                  );
                })}
              </div>

              <FaqChapitre path={masterChapitreHref(c, ch)} />

              <AvisUtile lang="fr" />

              <AdSlot settings={settings} placement="cours_chapitre" />

              <nav className="bac-pager">
                {prev ? (
                  <a href={masterChapitreHref(c, prev)} className="bac-pager-btn">
                    <span>← Chapitre précédent</span>
                    <strong>{prev.titre}</strong>
                  </a>
                ) : (
                  <a href={moduleHref} className="bac-pager-btn">
                    <span>← Retour au cours</span>
                    <strong>{c.module}</strong>
                  </a>
                )}
                {next ? (
                  <a href={masterChapitreHref(c, next)} className="bac-pager-btn next">
                    <span>Chapitre suivant →</span>
                    <strong>{next.titre}</strong>
                  </a>
                ) : (
                  <a href={annexe ? `${moduleHref}#formulaire` : moduleHref} className="bac-pager-btn next">
                    <span>Fin du cours →</span>
                    <strong>{annexe ? "Sujet d'examen type et mémo" : c.module}</strong>
                  </a>
                )}
              </nav>

              <Commentaires />

              <ChaineWhatsapp settings={settings} />
            </main>
          </div>
        </div>
      </div>

      <div dangerouslySetInnerHTML={{ __html: footerHtml() }} />
    </>
  );
}
