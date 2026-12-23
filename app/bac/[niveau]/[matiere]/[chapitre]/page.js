import { notFound } from "next/navigation";
import { marked } from "marked";
import { chromeHtml, footerHtml } from "../../../../_shared/chrome";
import { renderMarkdownWithMath } from "../../../../_shared/mathMarkdown";
import MathScripts from "../../../../_shared/MathScripts";
import { fitTitle } from "../../../../_shared/seoText";
import { descriptionChapitreBac } from "../../../../_shared/bacSeo";
import { breadcrumbJsonLd } from "../../../../_shared/listingSchema";
import JsonLd from "../../../../_shared/JsonLd";
import BacQcm from "../../../BacQcm";
import BacChapitreClient from "../../../BacChapitreClient";
import { BAC_MATIERES_PUBLIEES, bacNiveauInfo, findBacMatiere, findBacChapitre, bacMatiereHref, bacChapitreHref, bacChapitresFiliere, bacTextDir } from "../../../../../lib/bacProgramme";
import { getBacChapitreEffectif, getBacMatiereEffectif } from "../../../../../lib/bacContenuEffectif";
import { Icon } from "../../../../_shared/icons";
import BacFiliereChoix, { CentrerSommaire } from "../../../BacFiliereChoix";
import { PastilleMatiere, points } from "../../../BacUi";
import { bacMatStyle } from "../../../../_shared/categoryStyle";
import { bacNationauxMatiere } from "../../../../../lib/bacNationaux";
import ChaineWhatsapp from "../../../../_shared/ChaineWhatsapp";
import Commentaires from "../../../../_shared/Commentaires";
import AvisUtile from "../../../../_shared/AvisUtile";
import FaqChapitre from "../../../../_shared/FaqChapitre";
import DateMaj, { dateMaj } from "../../../../_shared/DateMaj";
import { valeurBac } from "../../../../../lib/datesContenu";
import { getSettings } from "@/lib/store";

const SITE_URL = "https://www.saadconcours.space";

export const dynamic = "force-static";
export const revalidate = false;
export const dynamicParams = false;

const ONGLETS = [
  { code: "cours", label: "Cours", icon: "📖" },
  { code: "exercices", label: "Exercices", icon: "✏️" },
  { code: "resume", label: "Résumé", icon: "⚡" },
  { code: "qcm", label: "QCM", icon: "✅" },
];

const rempli = (v) => Boolean(v) && (!Array.isArray(v) || v.length > 0);

// Titres de sections du cours (## et ###), pour `teaches` : ce que le chapitre
// enseigne vraiment, comme le sommaire des chapitres FSJES.
function sommaireDe(cours) {
  if (typeof cours !== "string") return [];
  return [...cours.matchAll(/^#{2,3}\s+(.+)$/gm)].map((x) => x[1].replace(/[*_`]/g, "").trim()).filter(Boolean);
}

// Seuls les chapitres rédigés ont une page. Un chapitre vide rendait quatre
// onglets « en préparation » : une page vide de plus aux yeux de la relecture
// AdSense, qui suit les liens qu'ils soient indexés ou non (le noindex ne
// suffisait pas).
export async function generateStaticParams() {
  const params = [];
  for (const m of BAC_MATIERES_PUBLIEES) {
    const contenu = await getBacMatiereEffectif(m.niveau, m.slug);
    for (const c of m.chapitres) if (contenu[c.slug]) params.push({ niveau: m.niveau, matiere: m.slug, chapitre: c.slug });
  }
  return params;
}

export async function generateMetadata(props) {
  const { niveau, matiere, chapitre } = await props.params;
  const m = findBacMatiere(niveau, matiere);
  const found = m && findBacChapitre(m, chapitre);
  if (!found) return {};
  const niv = bacNiveauInfo(niveau);
  const t = found.chapitre.titre;
  const title = fitTitle([`${t} — ${m.court} ${niv.label}`, `${t} — ${niv.label}`, t]);
  const contenu = await getBacChapitreEffectif(niveau, matiere, chapitre);
  return {
    title,
    description: descriptionChapitreBac(m, niv, t, contenu?.cours),
    alternates: { canonical: `/bac/${niveau}/${matiere}/${chapitre}` },
  };
}

function md(source) {
  return renderMarkdownWithMath(marked, source);
}

export default async function BacChapitrePage(props) {
  const { niveau, matiere, chapitre } = await props.params;
  const m = findBacMatiere(niveau, matiere);
  const found = m && findBacChapitre(m, chapitre);
  const niv = bacNiveauInfo(niveau);
  const contenu = found && niv?.available ? await getBacChapitreEffectif(niveau, matiere, chapitre) : null;
  if (!contenu) notFound();
  const settings = await getSettings().catch(() => null);
  const c = found.chapitre;
  // Sommaire et navigation limités aux chapitres rédigés : les autres n'ont
  // pas de page.
  const matiereContenu = await getBacMatiereEffectif(niveau, matiere);
  // Une vue par filière concernée quand SE et SGC n'ont pas le même plan : la
  // numérotation, le sommaire et « chapitre suivant » suivent la filière choisie.
  const vues = (m.plans ? niv.filieres.filter((f) => c.filieres.includes(f.code)) : [null]).map((f) => {
    const liste = (f ? bacChapitresFiliere(m, f.code) : m.chapitres).filter((x) => matiereContenu[x.slug]);
    const i = liste.findIndex((x) => x.slug === c.slug);
    // Sommaire de gauche : les chapitres rangés par partie (plan de la filière)
    // ou par unité.
    const groupes = [];
    for (const x of liste) {
      const titre = x.partieTitre || x.unite;
      if (groupes.at(-1)?.titre !== titre) groupes.push({ titre, chapitres: [] });
      groupes.at(-1).chapitres.push(x);
    }
    const partie = f ? m.plans[f.code][liste[i].partie - 1] : null;
    const sujets = bacNationauxMatiere(niveau, matiere).filter((e) => !f || e.filiere === f.code).length;
    return { f, classe: f ? `bac-fil-${f.code}` : "", liste, groupes, partie, sujets, ici: liste[i], prev: liste[i - 1] || null, next: liste[i + 1] || null };
  });
  const propre = m.plans && vues.length === 1 ? vues[0].f : null;
  const onglets = ONGLETS.filter((o) => rempli(contenu[o.code]));
  const sommaire = sommaireDe(contenu.cours);
  const maj = dateMaj(bacChapitreHref(m, c), valeurBac(contenu));

  // Même balisage que les chapitres FSJES (app/cours/[id]/[chapitre]/page.js) :
  // les pages Bac n'avaient que le balisage commun à tout le site.
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LearningResource",
    name: c.titre,
    headline: c.titre,
    description: descriptionChapitreBac(m, niv, c.titre, contenu.cours),
    url: `${SITE_URL}${bacChapitreHref(m, c)}`,
    // L'anglais est rédigé en anglais mais n'a pas de `lang` (réservé à l'arabe, qui change le sens d'écriture).
    inLanguage: m.lang || (m.slug === "anglais" ? "en" : "fr"),
    isAccessibleForFree: true,
    learningResourceType: onglets.map((o) => o.label),
    educationalLevel: `${niv.label} Sciences Économiques et Gestion`,
    teaches: sommaire.length ? sommaire : c.titre,
    audience: { "@type": "EducationalAudience", educationalRole: "student" },
    position: c.numero,
    isPartOf: { "@type": "Course", name: `${m.nom} — ${niv.label}`, url: `${SITE_URL}${bacMatiereHref(m)}` },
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
            { name: `Cours Bac · ${niv.label}`, path: `/bac/${niveau}` },
            { name: m.court, path: bacMatiereHref(m) },
            { name: c.titre, path: bacChapitreHref(m, c) },
          ]),
        ]}
      />
      <CentrerSommaire />
      <BacChapitreClient editId={`${niveau}/${matiere}/${chapitre}`} />
      <div dangerouslySetInnerHTML={{ __html: chromeHtml({ active: "bac" }) }} />

      <div className={`bac-space b2 b2-chapitre esp-c-${bacMatStyle(m.slug).couleur}`} data-fil={vues[0].f?.code} suppressHydrationWarning>
        <div className="bac-wrap">
          <nav className="cd-breadcrumb">
            <a href="/">Accueil</a> <span>/</span> <a href={`/bac/${niveau}`}>Cours Bac · {niv.label}</a> <span>/</span>{" "}
            <a href={bacMatiereHref(m)} {...bacTextDir(m)}>
              {m.court}
            </a> <span>/</span> 
            {vues.map((v) => (
              <span key={v.classe} className={v.classe}>
                Chapitre {v.ici.numero}
              </span>
            ))}
          </nav>

          <div className="bac-mat-layout">
            <aside className="bac-side">
              <div className="bac-side-card">
                <a href={bacMatiereHref(m)} className="bac-side-back">
                  <PastilleMatiere m={m} size={18} /> {m.court}
                </a>
                {vues.length > 1 && <BacFiliereChoix filieres={vues.map(({ f }) => ({ code: f.code, court: f.court, label: f.court }))} defaut={vues[0].f.code} />}
                {vues.map((v) => (
                  <div key={v.classe} className={`b2-side-scroll ${v.classe}`} {...bacTextDir(m)}>
                    {v.groupes.map((g) => (
                      <div key={g.titre} className="b2-side-groupe">
                        <div className="b2-side-titre">{g.titre}</div>
                        <ol className="bac-side-chaps">
                          {g.chapitres.map((x) => (
                            <li key={x.slug}>
                              <a href={bacChapitreHref(m, x)} className={x.slug === c.slug ? "active" : ""} aria-current={x.slug === c.slug ? "page" : undefined}>
                                <span>{x.numero}</span>
                                {x.titre}
                              </a>
                            </li>
                          ))}
                        </ol>
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </aside>

            <main className="bac-main">
              <div className="bac-chap-hero">
                {vues.map((v) => (
                  <div key={v.classe} className={`bac-eyebrow ${v.classe}`}>
                    {v.f
                      ? `${v.f.court} · Partie ${v.ici.partie} · Chapitre ${v.ici.numero} sur ${v.liste.length}`
                      : `Semestre ${c.semestre.slice(1)}${m.lang !== "ar" ? ` · Unité ${c.uniteNumero}` : ""} · Chapitre ${c.numero} sur ${v.liste.length}`}
                  </div>
                ))}
                <h1 {...bacTextDir(m)}>{c.titre}</h1>
                {vues.map((v) => (
                  <div key={v.classe} className={`b2-chap-infos ${v.classe}`} {...bacTextDir(m)}>
                    <span>{v.partie ? v.partie.titre : c.unite}</span>
                    {v.partie?.points && (
                      <span>
                        <strong>{points(v.partie.points)}</strong> au national
                      </span>
                    )}
                    {m.plans && <span>{propre ? `Filière ${propre.court} seulement` : "Commun SE et SGC"}</span>}
                  </div>
                ))}
                <DateMaj date={maj} />
              </div>

              <div className="bac-tabs">
                {onglets.map((o, k) => (
                  <input key={o.code} type="radio" name="bac-tab" id={`tab-${o.code}`} className="bac-tab-input" defaultChecked={k === 0} />
                ))}
                <div className="bac-tab-labels">
                  {onglets.map((o) => (
                    <label key={o.code} htmlFor={`tab-${o.code}`} className={`bac-tab-label bac-tab-label-${o.code}`}>
                      <Icon e={o.icon} size={17} /> {o.label}
                    </label>
                  ))}
                </div>
                {onglets.map((o) => {
                  const valeur = contenu[o.code];
                  let corps;
                  if (o.code === "qcm") {
                    corps = <BacQcm questions={valeur} lang={m.lang || "fr"} />;
                  } else {
                    corps = <div className="cours-content bac-md" {...bacTextDir(m)} dangerouslySetInnerHTML={{ __html: md(valeur) }} />;
                  }
                  return (
                    <section key={o.code} className={`bac-tab-panel bac-tab-panel-${o.code}`}>
                      {corps}
                    </section>
                  );
                })}
              </div>

              <FaqChapitre path={bacChapitreHref(m, c)} lang={m.lang === "ar" ? "ar" : "fr"} />

              <AvisUtile lang={m.lang === "ar" ? "ar" : "fr"} />

              {vues.map(
                (v) =>
                  v.sujets > 0 && (
                    <a key={v.classe} className={`b2-vers-examens ${v.classe}`} href={`${bacMatiereHref(m)}#examens`}>
                      <Icon name="file-pen" size={20} />
                      <span>
                        <strong>S&apos;entraîner sur les sujets du national</strong>
                        <span>
                          {m.court} : {v.sujets} sujets en PDF{v.f && `, filière ${v.f.court}`}
                        </span>
                      </span>
                      <Icon name="chevron-right" size={18} />
                    </a>
                  ),
              )}

              {vues.map(({ classe, prev, next }) => (
                <nav key={classe} className={`bac-pager ${classe}`}>
                  {prev ? (
                    <a href={bacChapitreHref(m, prev)} className="bac-pager-btn">
                      <span>← Chapitre précédent</span>
                      <strong {...bacTextDir(m)}>{prev.titre}</strong>
                    </a>
                  ) : (
                    <span />
                  )}
                  {next ? (
                    <a href={bacChapitreHref(m, next)} className="bac-pager-btn next">
                      <span>Chapitre suivant →</span>
                      <strong {...bacTextDir(m)}>{next.titre}</strong>
                    </a>
                  ) : (
                    <span />
                  )}
                </nav>
              ))}

              <Commentaires lang={m.lang === "ar" ? "ar" : "fr"} />

              <ChaineWhatsapp settings={settings} ar={m.lang === "ar"} />
            </main>
          </div>
        </div>
      </div>

      <div dangerouslySetInnerHTML={{ __html: footerHtml() }} />
    </>
  );
}
