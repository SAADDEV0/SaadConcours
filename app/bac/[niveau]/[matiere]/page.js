import { notFound } from "next/navigation";
import { chromeHtml, footerHtml } from "../../../_shared/chrome";
import ChromeInit from "../../../_shared/ChromeInit";
import { fitTitle, clampDescription } from "../../../_shared/seoText";
import { breadcrumbJsonLd } from "../../../_shared/listingSchema";
import JsonLd from "../../../_shared/JsonLd";
import { getBacMatiereEffectif } from "../../../../lib/bacContenuEffectif";
import { BAC_MATIERES_PUBLIEES, bacNiveauInfo, findBacMatiere, bacMatiereHref, bacChapitreHref, bacChapitresFiliere, bacFiliereHref, bacTextDir } from "../../../../lib/bacProgramme";
import { NATIONAL_SOURCES, bacNationauxSeries, bacNationalPdf, bacNationalDocLabel } from "../../../../lib/bacNationaux";
import { Icon } from "../../../_shared/icons";
import BacFiliereChoix from "../../BacFiliereChoix";
import { Bareme, Chiffres, Partie, PastilleMatiere } from "../../BacUi";
import { bacMatStyle } from "../../../_shared/categoryStyle";
import ChaineWhatsapp from "../../../_shared/ChaineWhatsapp";
import GuideHub from "../../../_shared/GuideHub";
import { getSettings } from "@/lib/store";

const SITE_URL = "https://www.saadconcours.space";

export const dynamic = "force-static";
export const revalidate = false;
export const dynamicParams = false;

export function generateStaticParams() {
  return BAC_MATIERES_PUBLIEES.map((m) => ({ niveau: m.niveau, matiere: m.slug }));
}

export async function generateMetadata(props) {
  const { niveau, matiere } = await props.params;
  const m = findBacMatiere(niveau, matiere);
  const niv = bacNiveauInfo(niveau);
  if (!m || !niv?.available) return {};
  return {
    title: fitTitle([`${m.nom} — ${niv.label} SE et SGC`, `${m.nom} — ${niv.label}`]),
    description: clampDescription(`${m.nom} ${niv.label} : ${m.description}`),
    alternates: { canonical: `/bac/${niveau}/${matiere}` },
  };
}

// Libellé court d'un PDF dans la grille des examens (« Sujet », « Corrigé AR »…).
function docCourt(d) {
  if (d.part === "Sujet et corrigé") return "Sujet + corrigé";
  return [d.type === "sujet" ? "Sujet" : "Corrigé", d.part, d.langue?.toUpperCase()].filter(Boolean).join(" ");
}

const SESSION_LABEL = { normale: "Normale", rattrapage: "Rattrapage" };

export default async function BacMatierePage(props) {
  const { niveau, matiere } = await props.params;
  const m = findBacMatiere(niveau, matiere);
  const niv = bacNiveauInfo(niveau);
  if (!m || !niv?.available) notFound();
  const contenu = await getBacMatiereEffectif(niveau, matiere);
  const settings = await getSettings().catch(() => null);
  // Les examens nationaux sont listés ici, en liens directs vers les PDF.
  // Jusqu'au 2026-09-24, chaque session avait sa propre page
  // (/bac/.../examens/<id>) : 289 pages de ~90 mots autour d'un seul PDF,
  // le profil exact du « low value content » refusé par AdSense.
  const series = bacNationauxSeries(niveau, matiere);
  const sessions = (serie) => serie.annees.reduce((n, a) => n + (a.normale ? 1 : 0) + (a.rattrapage ? 1 : 0), 0);
  const nbExamens = series.reduce((n, serie) => n + sessions(serie), 0);
  const sourcesCorriges = [
    ...new Set(series.flatMap((s) => s.annees.flatMap((a) => [a.normale, a.rattrapage].filter(Boolean).flatMap((e) => e.docs.map((d) => d.src))))),
  ]
    .map((s) => NATIONAL_SOURCES[s])
    .filter(Boolean);
  const examen = m.examen || { label: "Examens nationaux corrigés", pluriel: "Examens nationaux" };
  // Une entrée par plan à afficher : SE et SGC quand leurs programmes diffèrent
  // (m.plans), un seul plan commun sinon.
  const vues = m.plans
    ? niv.filieres.map((f) => ({ f, classe: `bac-fil-${f.code}`, chapitres: bacChapitresFiliere(m, f.code) }))
    : [{ f: null, classe: "", chapitres: m.chapitres }];

  // Comme la page d'un module FSJES (app/cours/[id]/page.js) : la matière et
  // ses chapitres rédigés, les seuls qui ont une page.
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Course",
    name: `${m.nom} — ${niv.label}`,
    description: m.description,
    url: `${SITE_URL}${bacMatiereHref(m)}`,
    educationalLevel: `${niv.label} Sciences Économiques et Gestion`,
    isAccessibleForFree: true,
    provider: { "@type": "Organization", name: "SaadConcours", url: SITE_URL },
    hasPart: m.chapitres
      .filter((c) => contenu[c.slug])
      .map((c) => ({ "@type": "LearningResource", name: c.titre, url: `${SITE_URL}${bacChapitreHref(m, c)}` })),
  };

  return (
    <>
      <JsonLd
        data={[
          jsonLd,
          breadcrumbJsonLd([
            { name: `Cours Bac · ${niv.label}`, path: `/bac/${niveau}` },
            { name: m.court, path: bacMatiereHref(m) },
          ]),
        ]}
      />
      <ChromeInit />
      <div dangerouslySetInnerHTML={{ __html: chromeHtml({ active: "bac" }) }} />

      <div className={`bac-space b2 b2-matiere esp-c-${bacMatStyle(m.slug).couleur}`} data-fil={m.plans ? "se" : undefined} suppressHydrationWarning>
        <div className="bac-wrap">
          <nav className="cd-breadcrumb" aria-label="Fil d'Ariane">
            <a href="/">Accueil</a> <span>/</span> <a href={`/bac/${niveau}`}>Cours Bac · {niv.label}</a> <span>/</span>{" "}
            <span {...bacTextDir(m)}>{m.court}</span>
          </nav>

          <section className="b2-hero">
            <div className="b2-hero-texte">
              <div className="b2-hero-titre">
                <PastilleMatiere m={m} size={28} />
                <h1 {...bacTextDir(m)}>{m.nom}</h1>
              </div>
              <p {...bacTextDir(m)}>{m.description}</p>
            </div>
            <div className="b2-panneau">
              {m.plans && <BacFiliereChoix filieres={niv.filieres.map(({ code, court, label }) => ({ code, court, label }))} defaut="se" />}
              {vues.map((v) => {
                const premier = v.chapitres.find((c) => contenu[c.slug]);
                const nbSujets = series.filter((serie) => !v.f || serie.filiere.code === v.f.code).reduce((n, serie) => n + sessions(serie), 0);
                return (
                  <div key={v.classe} className={v.classe}>
                    <Chiffres
                      items={[
                        [v.chapitres.filter((c) => contenu[c.slug]).length, "chapitres"],
                        v.f ? [m.plans[v.f.code].length, "parties"] : [m.nbUnites, m.nbUnites > 1 ? "unités" : "unité"],
                        ...(nbSujets > 0 ? [[nbSujets, "sujets nationaux"]] : []),
                      ]}
                    />
                    <div className="b2-actions">
                      {/* Devient « Reprendre : … » si l'élève a déjà lu un chapitre
                         de cette matière (chromeScript, progression locale). */}
                      {premier && (
                        <a className="sp-btn primary" href={bacChapitreHref(m, premier)} data-resume-link={bacMatiereHref(m)}>
                          Commencer le chapitre {premier.numero} <Icon name="arrow-right" size={18} />
                        </a>
                      )}
                      {nbSujets > 0 && (
                        <a className="sp-btn" href="#examens">
                          <Icon name="file-pen" size={18} /> {examen.pluriel}
                        </a>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          <main>
            {m.plans
              ? vues.map(({ f, classe }) => (
                  <section key={f.code} className={`b2-section ${classe}`} aria-label={`Programme ${f.label}`}>
                    <h2>Programme {f.label}</h2>
                    <p className="b2-intro">
                      Parties et barème du cadre de référence de l&apos;examen national {f.court}.{" "}
                      <a href={bacFiliereHref(niveau, f.code)}>Voir toutes les matières de la filière {f.court}</a>
                    </p>
                    <div className="b2-programme">
                      <Bareme parties={m.plans[f.code]} titre={`Barème du national ${f.court}, sur 20`} ancre={(p) => `#${f.code}-${p.numero}`} />
                      {m.plans[f.code].map((p) => (
                        <Partie
                          key={p.numero}
                          m={m}
                          id={`${f.code}-${p.numero}`}
                          surtitre={`Partie ${p.numero}`}
                          titre={p.titre}
                          note={p.points}
                          avec={p.avec}
                          chapitres={p.chapitres}
                          contenu={contenu}
                          propre={(c) => c.filieres.length === 1 && `${f.court} seulement`}
                        />
                      ))}
                    </div>
                  </section>
                ))
              : m.semestres.map((s) => (
                  <section key={s.code} id={s.code} className="b2-section">
                    <h2>{s.label}</h2>
                    <div className="b2-programme">
                      {s.unites.map((u) => (
                        <Partie key={u.numero} m={m} surtitre={m.lang !== "ar" ? `Unité ${u.numero}` : null} titre={u.titre} chapitres={u.chapitres} contenu={contenu} />
                      ))}
                    </div>
                  </section>
                ))}

            <GuideHub path={bacMatiereHref(m)} />

            {nbExamens > 0 && (
              <section id="examens" className="b2-section">
                <h2>{examen.label}</h2>
                <p className="b2-intro">
                  Les sujets des sessions précédentes, en PDF, avec leur corrigé quand il est disponible. Traite le sujet en
                  temps limité avant d&apos;ouvrir le corrigé.
                </p>
                {series.map((serie) => (
                  <div key={serie.filiere.code} className={`b2-serie${m.plans ? ` bac-fil-${serie.filiere.code}` : ""}`}>
                    <h3>
                      <span className={`b2-code b2-code-${serie.filiere.code}`}>{serie.filiere.court}</span> {serie.filiere.label}
                    </h3>
                    {serie.note && <p className="b2-intro">{serie.note}</p>}
                    <ul className="b2-sujets">
                      {serie.annees.map((a) => (
                        <li key={a.annee}>
                          <strong className="b2-annee">{a.annee}</strong>
                          {["normale", "rattrapage"].map((ses) => (
                            <div key={ses} className="b2-session">
                              <span className="b2-session-nom">{SESSION_LABEL[ses]}</span>
                              {a[ses] ? (
                                a[ses].docs.map((d) => (
                                  <a
                                    key={d.file}
                                    href={bacNationalPdf(d)}
                                    target="_blank"
                                    rel="noopener"
                                    className={`b2-pdf${d.type === "sujet" ? "" : " corrige"}`}
                                    title={`${bacNationalDocLabel(d)} — ${m.court} ${a.annee}, session ${SESSION_LABEL[ses].toLowerCase()} (PDF)`}
                                  >
                                    {docCourt(d)}
                                  </a>
                                ))
                              ) : (
                                <span className="b2-absent">Non publiée en ligne</span>
                              )}
                            </div>
                          ))}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
                <p className="bac-nat-source">
                  Sujets : Ministère de l&apos;Éducation nationale, Centre national des examens. PDF et corrigés (éléments de
                  réponse officiels ou corrigés d&apos;enseignants) :{" "}
                  {sourcesCorriges.map((s, k) => (
                    <span key={s.nom}>
                      {k > 0 && ", "}
                      <a href={s.url} target="_blank" rel="noopener nofollow">
                        {s.nom}
                      </a>
                    </span>
                  ))}
                  .
                </p>
              </section>
            )}

            <ChaineWhatsapp settings={settings} ar={m.lang === "ar"} />
          </main>
        </div>
      </div>

      <div dangerouslySetInnerHTML={{ __html: footerHtml() }} />
    </>
  );
}
