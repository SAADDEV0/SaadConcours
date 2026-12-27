import { notFound } from "next/navigation";
import { marked } from "marked";
import { getAllBoutique, getAllCours, getSettings, getPublicQuiz } from "@/lib/store";
import { exercicesDuChapitre, serieDuCours } from "../../../_shared/evalCard";
import { chromeHtml, footerHtml } from "../../../_shared/chrome";
import { renderMarkdownWithMath } from "../../../_shared/mathMarkdown";
import { breadcrumbJsonLd } from "../../../_shared/listingSchema";
import { avecAncres } from "../../../_shared/ancresCours";
import JsonLd from "../../../_shared/JsonLd";
import MathScripts from "../../../_shared/MathScripts";
import BacQcm from "../../../bac/BacQcm";
import BacChapitreClient from "../../../bac/BacChapitreClient";
import { coursCategoryInfo, licenceSemestreLabel } from "../../../../lib/coursTaxonomy";
import { fsjesModule, fsjesModuleIcon, fsjesChapitreHref, fsjesExamenHref } from "../../../../lib/fsjesChapitres";
import { concoursDuModule, concoursDuChapitre } from "../../../../lib/concoursParModule";
import { cahierDuCours } from "../../../../lib/boutique";
import ConcoursLies from "../../../_shared/ConcoursLies";
import CahierCours, { CahierLien, CahierSide } from "../../../_shared/CahierCours";
import ChaineWhatsapp from "../../../_shared/ChaineWhatsapp";
import Commentaires from "../../../_shared/Commentaires";
import AvisUtile from "../../../_shared/AvisUtile";
import FaqChapitre from "../../../_shared/FaqChapitre";
import DateMaj, { dateMaj } from "../../../_shared/DateMaj";
import { valeurChapitre } from "../../../../lib/datesContenu";
import AdSlot from "../../../_shared/AdSlot";
import { fitTitle, clampDescription } from "../../../_shared/seoText";
import { Icon } from "../../../_shared/icons";

const SITE_URL = "https://www.saadconcours.space";

export const dynamic = "force-static";
export const revalidate = false;

// Mêmes onglets que l'espace Bac (app/bac/[niveau]/[matiere]/[chapitre]).
const ONGLETS = [
  { code: "cours", label: "Cours", icon: "📖", vide: "Le cours complet de ce chapitre : définitions, explications et exemples." },
  { code: "exercices", label: "Exercices", icon: "✏️", vide: "Des exercices d'application avec leurs corrigés détaillés." },
  { code: "resume", label: "Résumé", icon: "⚡", vide: "L'essentiel à retenir en une page, pour réviser vite avant un partiel." },
  { code: "qcm", label: "QCM", icon: "✅", vide: "Un QCM pour vérifier que le chapitre est bien acquis." },
];

async function findChapitre(id, slug) {
  const list = await getAllCours();
  const c = list.find((x) => x.id === id && x.available);
  if (!c) return null;
  const { chapitres } = fsjesModule(c);
  const i = chapitres.findIndex((x) => x.slug === slug);
  if (i === -1) return null;
  return { c, list, chapitres, i, ch: chapitres[i], prev: chapitres[i - 1] || null, next: chapitres[i + 1] || null };
}

export async function generateStaticParams() {
  try {
    const list = await getAllCours();
    return list.filter((c) => c.available).flatMap((c) => fsjesModule(c).chapitres.map((ch) => ({ id: c.id, chapitre: ch.slug })));
  } catch {
    return [];
  }
}

// Titre de résultat Google : la forme longue (« cours et exercices corrigés »,
// ce que tapent les étudiants) tant qu'elle tient en 65 caractères, puis des
// formes de plus en plus courtes (voir seoText.js). Un chapitre dont le titre
// existe aussi dans un autre module (« Les emprunts obligataires » en
// Comptabilité des sociétés et en Mathématiques financières) garde toujours
// le nom du module : deux pages ne doivent pas partager un titre.
// Comme pour le Droit (2026-10-28) : un titre de chapitre trop long (« Les
// opérations sur le fonds de commerce : vente, nantissement et
// location-gérance ») garde sa tête, avant les deux-points, plutôt que de
// dépasser 65 caractères. Un module au nom long dont un chapitre existe aussi
// ailleurs peut porter un « moduleCourt » (cours.json) pour ce titre (2026-12-17).
function titreSeo(c, ch, list = []) {
  const sem = c.semestre ? ` ${c.semestre}` : "";
  const partage = list.some((x) => x.available && x.id !== c.id && fsjesModule(x).chapitres.some((k) => k.titre === ch.titre));
  const teteDe = (t) => t.split(/\s?:\s/)[0].trim();
  const tete = teteDe(ch.titre);
  // Pas de tête partagée avec un autre chapitre du module (titres uniques).
  const unique = !fsjesModule(c).chapitres.some((k) => k.slug !== ch.slug && teteDe(k.titre) === tete);
  const court = tete.length >= 10 && tete !== ch.titre && unique ? tete : null;
  return fitTitle([
    ch.titreGoogle,
    `${ch.titre} : cours et exercices corrigés — ${c.module}${sem}`,
    !partage && `${ch.titre} : cours et exercices corrigés`,
    `${ch.titre} — ${c.module}${sem}`,
    !partage && `${ch.titre} : cours et exercices`,
    partage && c.moduleCourt && `${ch.titre} — ${c.moduleCourt}${sem}`,
    partage && `${ch.titre} — ${c.module}`,
    court && `${court} — ${c.module}${sem}`,
    court && `${court} : cours et exercices corrigés`,
    court || (partage ? `${ch.titre} — ${c.module}` : ch.titre),
  ]);
}

function descriptionSeo(c, ch) {
  if (ch.description) return clampDescription(ch.description);
  return clampDescription(
    `${c.module} (Licence FSJES${c.semestre ? `, ${licenceSemestreLabel(c.semestre)}` : ""}), chapitre ${ch.numero} : ${ch.titre}. Cours, exercices corrigés, résumé et QCM.`
  );
}

export async function generateMetadata(props) {
  const { id, chapitre } = await props.params;
  const found = await findChapitre(id, chapitre);
  if (!found) return {};
  const { c, ch, list } = found;
  const title = titreSeo(c, ch, list);
  const description = descriptionSeo(c, ch);
  const url = `${SITE_URL}${fsjesChapitreHref(c, ch)}`;
  // L'image de partage du module (app/cours/[id]/opengraph-image.js) : un
  // openGraph posé ici remplace celui du parent en entier, images comprises,
  // si bien que les 177 chapitres n'en avaient aucune.
  const image = { url: `/cours/${c.id}/opengraph-image`, width: 1200, height: 630, alt: `${c.module} — cours SaadConcours` };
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

export default async function CoursChapitrePage(props) {
  const { id, chapitre } = await props.params;
  const found = await findChapitre(id, chapitre);
  if (!found) notFound();
  const { c, chapitres, i, ch, prev, next } = found;
  const cat = coursCategoryInfo(c.category);
  const nbSujets = concoursDuModule(c.id).length;
  const sujets = concoursDuChapitre(c.id, i);
  const cahier = cahierDuCours(await getAllBoutique(), c.id);
  const serie = serieDuCours(await getPublicQuiz().catch(() => []), c.id);
  const exosSerie = exercicesDuChapitre(serie, fsjesChapitreHref(c, ch));
  const url = `${SITE_URL}${fsjesChapitreHref(c, ch)}`;
  const coursRendu = ch.cours ? avecAncres(md(ch.cours)) : null;
  const settings = await getSettings().catch(() => null);

  const maj = dateMaj(fsjesChapitreHref(c, ch), valeurChapitre(ch));
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LearningResource",
    name: ch.titre,
    headline: ch.titre,
    description: descriptionSeo(c, ch),
    url,
    inLanguage: "fr",
    isAccessibleForFree: true,
    learningResourceType: ["Cours", "Exercices corrigés", "Résumé", "QCM"],
    educationalLevel: `Licence FSJES${c.semestre ? ` — ${licenceSemestreLabel(c.semestre)}` : ""}`,
    teaches: coursRendu?.sommaire.length ? coursRendu.sommaire.map((s) => s.texte) : ch.titre,
    audience: { "@type": "EducationalAudience", educationalRole: "student" },
    position: ch.numero,
    isPartOf: { "@type": "Course", name: c.module, url: `${SITE_URL}/cours/${c.id}` },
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
            { name: "Cours", path: "/cours" },
            { name: c.module, path: `/cours/${c.id}` },
            { name: ch.titre, path: fsjesChapitreHref(c, ch) },
          ]),
        ]}
      />
      <BacChapitreClient />
      <div dangerouslySetInnerHTML={{ __html: chromeHtml({ active: "cours" }) }} />

      <div className="bac-space">
        <div className="bac-wrap">
          <nav className="cd-breadcrumb">
            <a href="/">Accueil</a> <span>/</span> <a href="/cours">Cours FSJES</a> <span>/</span> <a href={`/cours/${c.id}`}>{c.module}</a> <span>/</span>{" "}
            <span>Chapitre {ch.numero}</span>
          </nav>

          <div className="bac-mat-layout">
            <aside className="bac-side">
              <CahierSide cahier={cahier} />
              <div className="bac-side-card">
                <a href={`/cours/${c.id}`} className="bac-side-back">
                  <Icon e={fsjesModuleIcon(c, cat?.emoji)} size={18} /> {c.module}
                </a>
                <ol className="bac-side-chaps">
                  {chapitres.map((x) => (
                    <li key={x.slug}>
                      <a href={fsjesChapitreHref(c, x)} className={x.slug === ch.slug ? "active" : ""} aria-current={x.slug === ch.slug ? "page" : undefined}>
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
                  Chapitre {ch.numero}
                  {c.semestre ? ` · ${licenceSemestreLabel(c.semestre)}` : ""}
                  {ch.partie ? ` · Partie ${ch.partie.numero}` : ""}
                </div>
                <h1>{ch.titre}</h1>
                <div className="bac-chap-unite">
                  {c.module}
                  {ch.partie ? ` — ${ch.partie.titre}` : ""}
                </div>
                <DateMaj date={maj} />
              </div>

              <CahierLien cahier={cahier} />

              <div className="bac-tabs">
                {ONGLETS.map((o, i) => (
                  <input key={o.code} type="radio" name="bac-tab" id={`tab-${o.code}`} className="bac-tab-input" defaultChecked={i === 0} />
                ))}
                <div className="bac-tab-labels">
                  {ONGLETS.map((o) => (
                    <label key={o.code} htmlFor={`tab-${o.code}`} className={`bac-tab-label bac-tab-label-${o.code}`}>
                      <Icon e={o.icon} size={18} /> {o.label}
                    </label>
                  ))}
                </div>
                {ONGLETS.map((o) => {
                  const valeur = ch[o.code];
                  let corps;
                  if (!valeur || (Array.isArray(valeur) && !valeur.length)) {
                    corps = (
                      <div className="bac-empty">
                        <div className="bac-empty-icon">
                          <Icon e={o.icon} size={40} strokeWidth={1.5} />
                        </div>
                        <div className="bac-empty-title">{o.label} en préparation</div>
                        <p>{o.vide}</p>
                      </div>
                    );
                  } else if (o.code === "qcm") {
                    // Après le QCM du chapitre : l'examen blanc du début du module jusqu'ici (partiel).
                    const jusquIci = chapitres.slice(0, i + 1).map((x) => x.numero);
                    corps = (
                      <>
                        <BacQcm questions={valeur} lang="fr" />
                        <a className="exb-lien-qcm" href={fsjesExamenHref(c, jusquIci)}>
                          <span className="exb-lien-ic" aria-hidden="true">
                            <Icon name="dice" size={18} />
                          </span>
                          <span className="exb-lien-body">
                            <strong>
                              Examen blanc {jusquIci.length > 1 ? `des chapitres ${jusquIci[0]} à\u00a0${ch.numero}` : `du chapitre\u00a0${ch.numero}`}
                            </strong>
                            <span>QCM et exercices tirés au hasard, comme un partiel, avec ta note sur&nbsp;20</span>
                          </span>
                          <Icon name="arrow-right" size={17} />
                        </a>
                      </>
                    );
                  } else if (o.code === "cours" && coursRendu) {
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
                    corps = (
                      <>
                        <div className="cours-content bac-md" dangerouslySetInnerHTML={{ __html: md(valeur) }} />
                        {/* Sous les exercices du chapitre : ceux de la série du module qui portent sur lui. */}
                        {o.code === "exercices" && exosSerie.length > 0 && (
                          <a className="exb-lien-qcm" href={`/evaluation/${serie.id}#exercice-${exosSerie[0]}`}>
                            <span className="exb-lien-ic" aria-hidden="true">
                              <Icon name="file-pen" size={18} />
                            </span>
                            <span className="exb-lien-body">
                              <strong>
                                {exosSerie.length > 1 ? `${exosSerie.length} autres exercices corrigés` : "Un autre exercice corrigé"} sur ce chapitre
                              </strong>
                              <span>{serie.title}</span>
                            </span>
                            <Icon name="arrow-right" size={17} />
                          </a>
                        )}
                      </>
                    );
                  }
                  return (
                    <section key={o.code} className={`bac-tab-panel bac-tab-panel-${o.code}`}>
                      {corps}
                    </section>
                  );
                })}
              </div>

              <FaqChapitre path={fsjesChapitreHref(c, ch)} />

              <AvisUtile />

              <CahierCours cahier={cahier} module={c.module} compact />

              <AdSlot settings={settings} placement="cours_chapitre" scope={c.id} />

              <ConcoursLies
                titre="S'entraîner sur des sujets réels"
                intro={`Des sujets réels de concours (master, licence d'excellence) avec une épreuve de ${c.module} : énoncé complet et corrigé détaillé.`}
                sujets={sujets}
                lienTous={
                  nbSujets > sujets.length
                    ? { href: `/cours/${c.id}#concours`, label: `Voir les ${nbSujets} sujets de concours en ${c.module}` }
                    : null
                }
              />

              <nav className="bac-pager">
                {prev ? (
                  <a href={fsjesChapitreHref(c, prev)} className="bac-pager-btn">
                    <span>← Chapitre précédent</span>
                    <strong>{prev.titre}</strong>
                  </a>
                ) : (
                  <a href={`/cours/${c.id}`} className="bac-pager-btn">
                    <span>← Retour au module</span>
                    <strong>{c.module}</strong>
                  </a>
                )}
                {next ? (
                  <a href={fsjesChapitreHref(c, next)} className="bac-pager-btn next">
                    <span>Chapitre suivant →</span>
                    <strong>{next.titre}</strong>
                  </a>
                ) : (
                  <a href={`/cours/${c.id}#formulaire`} className="bac-pager-btn next">
                    <span>Fin du module →</span>
                    <strong>Synthèse et formulaire final</strong>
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
