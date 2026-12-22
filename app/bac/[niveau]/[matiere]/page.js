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
import ChaineWhatsapp from "../../../_shared/ChaineWhatsapp";
import { getSettings } from "@/lib/store";

const SITE_URL = "https://www.saadconcours.space";

export const dynamic = "force-static";
export const revalidate = false;
export const dynamicParams = false;

const RESSOURCES = ["Cours", "Exercices", "Résumé", "QCM"];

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

const points = (n) => `${String(n).replace(".", ",")} point${n >= 2 ? "s" : ""}`;

// Un chapitre pas encore rédigé n'a pas de page (voir generateStaticParams du
// chapitre) : titre seul, sans lien ni badge « Bientôt ».
function ListeChapitres({ m, chapitres, contenu }) {
  return (
    <ol className="bac-chap-list">
      {chapitres.map((c) => (
        <li key={c.slug}>
          {contenu[c.slug] ? (
            <a className="bac-chap-row" href={bacChapitreHref(m, c)}>
              <span className="bac-chap-num">{c.numero}</span>
              <span className="bac-chap-title">{c.titre}</span>
              <span className="bac-chap-res">
                {RESSOURCES.map((r) => (
                  <span key={r} className="bac-res-chip on">
                    {r}
                  </span>
                ))}
              </span>
            </a>
          ) : (
            <div className="bac-chap-row">
              <span className="bac-chap-num">{c.numero}</span>
              <span className="bac-chap-title">{c.titre}</span>
            </div>
          )}
        </li>
      ))}
    </ol>
  );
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
  const nbExamens = new Set(series.flatMap((s) => s.annees.flatMap((a) => [a.normale, a.rattrapage].filter(Boolean)))).size;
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

      <div className="bac-space" data-fil={m.plans ? "se" : undefined} suppressHydrationWarning>
        <div className="bac-wrap">
          <nav className="cd-breadcrumb">
            <a href="/">Accueil</a> <span>/</span> <a href={`/bac/${niveau}`}>Cours Bac · {niv.label}</a> <span>/</span>{" "}
            <span {...bacTextDir(m)}>{m.court}</span>
          </nav>

          <div className="bac-mat-hero">
            <div className="bac-mat-hero-body">
              <div className="bac-eyebrow">
                {niv.label} · {niv.filieres.map((f) => f.code.toUpperCase()).join(" & ")}
              </div>
              <h1 {...bacTextDir(m)}>{m.nom}</h1>
              <p {...bacTextDir(m)}>{m.description}</p>
              <div className="bac-hero-stats">
                {vues.map((v) => (
                  <span key={v.classe} className={`bac-stat ${v.classe}`}>
                    <strong>{v.chapitres.length}</strong> chapitres{v.f ? ` en ${v.f.court}` : ""}
                  </span>
                ))}
                {!m.plans && (
                  <span className="bac-stat">
                    <strong>{m.nbUnites}</strong> unité{m.nbUnites > 1 ? "s" : ""}
                  </span>
                )}
                {nbExamens > 0 &&
                  series.map((s) => (
                    <span key={s.filiere.code} className={`bac-stat${m.plans ? ` bac-fil-${s.filiere.code}` : ""}`}>
                      <strong>{s.annees.reduce((n, a) => n + (a.normale ? 1 : 0) + (a.rattrapage ? 1 : 0), 0)}</strong> {examen.pluriel.toLowerCase()}
                    </span>
                  ))}
              </div>
              {vues.map((v) => {
                const premier = v.chapitres.find((c) => contenu[c.slug]);
                return premier ? (
                  <div key={v.classe} className={`sp-hero-actions ${v.classe}`}>
                    {/* Devient « Reprendre : … » si l'élève a déjà lu un chapitre
                       de cette matière (chromeScript, progression locale). */}
                    <a className="sp-btn primary" href={bacChapitreHref(m, premier)} data-resume-link={bacMatiereHref(m)}>
                      Commencer le chapitre {premier.numero} <Icon name="arrow-right" size={18} />
                    </a>
                  </div>
                ) : null;
              })}
            </div>
          </div>

          {m.plans && <BacFiliereChoix filieres={niv.filieres.map(({ code, court, label }) => ({ code, court, label }))} defaut="se" />}

          <div className="bac-mat-layout">
            <aside className="bac-side">
              <div className="bac-side-card">
                <div className="bac-side-title">Sommaire</div>
                {m.plans
                  ? vues.map(({ f, classe }) =>
                      m.plans[f.code].map((p) => (
                        <a key={`${f.code}-${p.numero}`} href={`#${f.code}-${p.numero}`} className={`bac-side-link ${classe}`}>
                          {p.titre}
                          <span>{p.chapitres.length} ch.</span>
                        </a>
                      )),
                    )
                  : m.semestres.map((s) => (
                      <a key={s.code} href={`#${s.code}`} className="bac-side-link">
                        {s.label}
                        <span>{s.unites.reduce((n, u) => n + u.chapitres.length, 0)} ch.</span>
                      </a>
                    ))}
                {nbExamens > 0 && (
                  <a href="#examens" className="bac-side-link">
                    {examen.pluriel}
                    <span>{nbExamens}</span>
                  </a>
                )}
              </div>
            </aside>

            <main className="bac-main">
              {m.plans
                ? vues.map(({ f, classe }) => (
                    <section key={f.code} className={`bac-semestre ${classe}`} aria-label={`Programme ${f.label}`}>
                      <h2 className="bac-semestre-title">
                        <span className="bac-semestre-code">{f.court}</span>
                        Programme {f.label}
                      </h2>
                      <p className="bac-nat-note">
                        Parties et barème du cadre de référence de l&apos;examen national {f.court}, sur 20.{" "}
                        <a href={bacFiliereHref(niveau, f.code)}>Voir toutes les matières de la filière {f.court}</a>.
                      </p>
                      {m.plans[f.code].map((p) => (
                        <div key={p.numero} id={`${f.code}-${p.numero}`} className="bac-unite bac-partie">
                          <div className="bac-unite-head">
                            <span className="bac-unite-num">
                              Partie {p.numero}
                              {p.points && ` · ${points(p.points)}${p.avec ? ` (${p.avec})` : ""}`}
                            </span>
                            <h3>{p.titre}</h3>
                          </div>
                          <ListeChapitres m={m} chapitres={p.chapitres} contenu={contenu} />
                        </div>
                      ))}
                    </section>
                  ))
                : m.semestres.map((s) => (
                    <section key={s.code} id={s.code} className="bac-semestre">
                      <h2 className="bac-semestre-title">
                        <span className="bac-semestre-code">{s.code}</span>
                        {s.label}
                      </h2>

                      {s.unites.map((u) => (
                        <div key={u.numero} className="bac-unite" {...bacTextDir(m)}>
                          <div className="bac-unite-head">
                            {m.lang !== "ar" && <span className="bac-unite-num">Unité {u.numero}</span>}
                            <h3>{u.titre}</h3>
                          </div>
                          <ListeChapitres m={m} chapitres={u.chapitres} contenu={contenu} />
                        </div>
                      ))}
                    </section>
                  ))}

              {nbExamens > 0 && (
                <section id="examens" className="bac-semestre">
                  <h2 className="bac-semestre-title">
                    <span className="bac-semestre-code">
                    <Icon name="trophy" size={16} />
                  </span>
                    {examen.label}
                  </h2>
                  <p className="bac-nat-note">
                    Les sujets de l&apos;examen national des sessions précédentes, en PDF, avec leur corrigé quand il est
                    disponible. Traite le sujet en temps limité avant d&apos;ouvrir le corrigé.
                  </p>
                  {series.map((serie) => (
                    <div key={serie.filiere.code} className={`bac-nat-serie${m.plans ? ` bac-fil-${serie.filiere.code}` : ""}`}>
                      <h3 className="bac-nat-serie-title">
                        <span className="bac-nat-fil">{serie.filiere.court}</span> {serie.filiere.label}
                      </h3>
                      {serie.note && <p className="bac-nat-note">{serie.note}</p>}
                      <div className="bac-exam-grid bac-exam-grid-docs">
                        {serie.annees.map((a) => (
                          <div key={a.annee} className="bac-exam">
                            <div className="bac-exam-year">{a.annee}</div>
                            <div className="bac-exam-sessions">
                              {["normale", "rattrapage"].map((ses) =>
                                a[ses] ? (
                                  <div key={ses} className="bac-exam-ses">
                                    <div className="bac-exam-ses-label">{SESSION_LABEL[ses]}</div>
                                    <div className="bac-exam-ses-links">
                                      {a[ses].docs.map((d) => (
                                        <a
                                          key={d.file}
                                          href={bacNationalPdf(d)}
                                          target="_blank"
                                          rel="noopener"
                                          className="on"
                                          title={`${bacNationalDocLabel(d)} — ${m.court} ${a.annee}, session ${SESSION_LABEL[ses].toLowerCase()} (PDF)`}
                                        >
                                          {docCourt(d)}
                                        </a>
                                      ))}
                                    </div>
                                  </div>
                                ) : (
                                  <span key={ses}>{SESSION_LABEL[ses]} —</span>
                                )
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                  <p className="bac-nat-legend">Les sessions grisées ne sont pas publiées en ligne.</p>
                  <p className="bac-nat-source">
                    Sujets : Ministère de l&apos;Éducation nationale, Centre national des examens. PDF et corrigés
                    (éléments de réponse officiels ou corrigés d&apos;enseignants) :{" "}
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
      </div>

      <div dangerouslySetInnerHTML={{ __html: footerHtml() }} />
    </>
  );
}
