import { notFound } from "next/navigation";
import { marked } from "marked";
import { getAllBoutique, getAllCours, getSettings, getPublicQuiz } from "@/lib/store";
import { serieDuCours } from "../../_shared/evalCard";
import { chromeHtml, footerHtml } from "../../_shared/chrome";
import { renderMarkdownWithMath } from "../../_shared/mathMarkdown";
import { breadcrumbJsonLd } from "../../_shared/listingSchema";
import JsonLd from "../../_shared/JsonLd";
import MathScripts from "../../_shared/MathScripts";
import CoursDetailClient from "./CoursDetailClient";
import ConcoursLies from "../../_shared/ConcoursLies";
import CahierCours, { CahierSide } from "../../_shared/CahierCours";
import PlanDetaille from "../../_shared/PlanDetaille";
import AdSlot from "../../_shared/AdSlot";
import ChaineWhatsapp, { ICONE_WHATSAPP, lienChaine } from "../../_shared/ChaineWhatsapp";
import { fitTitle, clampDescription, DESCRIPTION_MAX } from "../../_shared/seoText";
import { cahierDuCours, formatPrix } from "../../../lib/boutique";
import { coursCategoryInfo, licenceParcoursLabel, licenceFiliereLabel, licenceSemestreLabel } from "../../../lib/coursTaxonomy";
import { fsjesModule, fsjesChapitreHref, fsjesExamenHref } from "../../../lib/fsjesChapitres";
import { concoursDuModule } from "../../../lib/concoursParModule";
import { Icon } from "../../_shared/icons";
import { offreCahier, offreExamen } from "../../_shared/pdfPrepa";

const SITE_URL = "https://www.saadconcours.space";
const RESSOURCES = [
  { code: "cours", label: "Cours" },
  { code: "exercices", label: "Exercices" },
  { code: "resume", label: "Résumé" },
  { code: "qcm", label: "QCM" },
];

async function findCours(id) {
  const list = await getAllCours();
  return { c: list.find((x) => x.id === id) || null, list };
}

// « Microéconomie 1 » (S1) → « Microéconomie S1 », « Comptabilité Générale 2 »
// (S2) → « Comptabilité Générale S2 » : c'est ainsi que les étudiants cherchent.
// Un module sans numéro garde son nom, suivi du semestre.
function nomAvecSemestre(c) {
  const base = String(c.module || "").trim();
  if (!c.semestre) return base;
  return `${base.replace(/\s+\d$/, "")} ${c.semestre}`;
}

// Même semestre d'abord, puis même matière : maillage interne entre modules.
function getRelatedCours(list, current, limit = 4) {
  const autres = list.filter((x) => x.id !== current.id && x.available);
  const score = (x) => (x.semestre === current.semestre ? 2 : 0) + (x.category === current.category ? 1 : 0);
  return autres
    .filter((x) => score(x) > 0)
    .sort((a, b) => score(b) - score(a))
    .slice(0, limit);
}

// Titre et description écrits à la main quand la règle générale ci-dessous
// donne un mauvais résultat pour un module, d'après ses requêtes Search Console.
// Le titre est « absolu » : sans « | SaadConcours », il tient en 70 caractères.
//
// comptagen1 (02/12/2026, 28 jours) : 906 impressions, CTR 7,5 %, le plus
// faible des modules S1. Le nom est trop long pour la règle générale, qui
// retombait sur « … : cours et exercices corrigés », sans « FSJES » ni « PDF »,
// alors que les étudiants tapent « comptabilité générale s1 fsjes », « … pdf »,
// « … exercices corrigés pdf », « les chapitres de comptabilité générale s1 ».
// La description générale ne gardait que le chapitre « Introduction ».
const SEO_MODULE = {
  // mtu (22/12/2026, à la publication) : les étudiants tapent « méthodologie de travail
  // universitaire s1 pdf » ou « MTU s1 » ; le nom complet faisait tomber l'un des deux.
  mtu_cours: {
    title: "Méthodologie de Travail Universitaire S1 (MTU) FSJES : cours PDF",
    description:
      "Cours de MTU S1 FSJES en 9 chapitres : LMD et validation, modes d'enseignement, prise de notes, gestion du temps, recherche, raisonnements. PDF, exercices, QCM.",
  },
  comptagen1_cours: {
    title: "Comptabilité Générale S1 FSJES : cours PDF et exercices corrigés",
    description:
      "Comptabilité générale S1 FSJES en 10 chapitres : bilan, CPC, partie double, PCGE, TVA, factures et effets de commerce. Cours PDF, exercices corrigés, QCM.",
  },
  // droitbancaire et droitassurances (03/12/2026, à la publication) : titres de chapitre
  // trop longs, la description générale n'en gardait qu'un ; pour les assurances, le nom
  // du module faisait aussi perdre « FSJES » et « exercices corrigés » au titre. Les
  // étudiants cherchent « code des assurances », pas le nom complet du module.
  droitbancaire_cours: {
    title: "Droit Bancaire S5 FSJES : cours PDF et exercices corrigés",
    description:
      "Droit bancaire S5 FSJES en 6 chapitres : loi 103-12, agrément, compte, secret bancaire, protection du client, garantie des dépôts. Cours PDF, QCM.",
  },
  droitassurances_cours: {
    title: "Code des Assurances S5 FSJES : cours PDF et exercices corrigés",
    description:
      "Code des assurances (loi 17-99) S5 FSJES en 6 chapitres : contrat, prime, fausse déclaration, dommages, assurance-vie, automobile, ACAPS. Cours PDF, QCM.",
  },
};

export async function generateMetadata(props) {
  const params = await props.params;
  const { c } = await findCours(params.id);
  if (!c || !c.available) return {};
  const url = `${SITE_URL}/cours/${c.id}`;

  const sur = SEO_MODULE[c.id];
  if (sur) {
    return {
      title: { absolute: sur.title },
      description: sur.description,
      alternates: { canonical: url },
      openGraph: { type: "article", title: sur.title, description: sur.description, url },
      twitter: { card: "summary_large_image", title: sur.title, description: sur.description },
    };
  }

  // Titre dans les mots des étudiants (Search Console, 22/11/2026 : « microéconomie
  // s1 », « … s1 pdf », « cours … s1 fsjes », « … exercices corrigés pdf ») :
  // « Microéconomie S1 » plutôt que « Microéconomie 1 — Cours S1 », et « PDF »
  // puisque chaque module a son bouton « Cours complet en PDF ». 55 caractères
  // au plus : avec « | SaadConcours », le titre reste sous les 70 que Bing tolère.
  const nom = nomAvecSemestre(c);
  const title = fitTitle(
    [
      `${nom} FSJES : cours PDF, résumé et exercices corrigés`,
      `${nom} FSJES : cours PDF et exercices corrigés`,
      `${nom} : cours PDF et exercices corrigés`,
      `${nom} : cours et exercices corrigés`,
      `${nom} FSJES : cours PDF`,
      `${nom} : cours PDF`,
      `${nom} FSJES`,
    ],
    55
  );
  // Une description propre à chaque module : ses vrais chapitres, pas une
  // phrase gabarit répétée sur les 52 modules (règle §1.7 de BANQUE_PROMPTS).
  // Les chapitres entrent un à un tant que la description tient en 155
  // caractères : jamais de coupure au milieu, et ce que la page offre reste
  // à la fin de chaque description.
  // Le titre dit déjà le semestre et « FSJES » : le début reste court pour
  // laisser la place aux chapitres. Un chapitre trop long est sauté au profit
  // des suivants.
  const { chapitres } = fsjesModule(c);
  const debut = `${nom} (FSJES) en ${chapitres.length} chapitres`;
  const minuscule = (t) => (/^[A-ZÉÈÀ][a-zà-ÿ']/.test(t) ? t.charAt(0).toLowerCase() + t.slice(1) : t);
  const avecFin = (liste) => {
    const corps = liste.length ? `${debut} : ${liste.join(", ")}` : debut;
    return /[?!]$/.test(corps) ? `${corps} Cours, résumés, exercices corrigés, QCM et PDF.` : `${corps}. Cours, résumés, exercices corrigés, QCM et PDF.`;
  };
  const plan = [];
  for (const ch of chapitres) {
    const t = minuscule(ch.titre.replace(/\s*[:—–].*$/, "").trim());
    if (t && avecFin([...plan, t]).length <= DESCRIPTION_MAX) plan.push(t);
  }
  const description = clampDescription(avecFin(plan));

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
    const list = await getAllCours();
    return list.filter((c) => c.available).map((c) => ({ id: c.id }));
  } catch {
    return [];
  }
}

function groupesParPartie(chapitres) {
  const groupes = [];
  for (const ch of chapitres) {
    const cle = ch.partie ? ch.partie.numero : 0;
    let g = groupes.find((x) => x.cle === cle);
    if (!g) {
      g = { cle, partie: ch.partie, chapitres: [] };
      groupes.push(g);
    }
    g.chapitres.push(ch);
  }
  return groupes;
}

export default async function CoursModulePage(props) {
  const params = await props.params;
  const { c, list } = await findCours(params.id);
  if (!c || !c.available) notFound();

  const cat = coursCategoryInfo(c.category);
  const { chapitres, annexe } = fsjesModule(c);
  const url = `${SITE_URL}/cours/${c.id}`;
  const related = getRelatedCours(list, c);
  const sujets = concoursDuModule(c.id);
  const cahier = cahierDuCours(await getAllBoutique(), c.id);
  const serie = serieDuCours(await getPublicQuiz().catch(() => []), c.id);
  const nbExercices = chapitres.reduce((n, x) => n + x.nbExercices, 0);
  const nbQcm = chapitres.reduce((n, x) => n + x.qcm.length, 0);
  // Titres de l'annexe décalés d'un niveau quand elle commence en "# " : la
  // section a déjà son propre h2.
  const annexeMd = annexe.startsWith("# ") ? annexe.replace(/^## /gm, "### ").replace(/^# /gm, "## ") : annexe;
  const annexeHtml = annexe ? renderMarkdownWithMath(marked, annexeMd) : "";
  const settings = await getSettings().catch(() => null);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Course",
    name: c.module,
    description: c.description || `Cours de ${c.module} — Licence FSJES`,
    url,
    educationalLevel: "Licence",
    provider: { "@type": "Organization", name: "SaadConcours", url: SITE_URL },
    hasPart: chapitres.map((ch) => ({ "@type": "LearningResource", name: ch.titre, url: `${SITE_URL}${fsjesChapitreHref(c, ch)}` })),
  };

  return (
    <>
      {annexe && <MathScripts />}
      <JsonLd data={[jsonLd, breadcrumbJsonLd([{ name: "Cours", path: "/cours" }, { name: c.module, path: `/cours/${c.id}` }])]} />
      <div dangerouslySetInnerHTML={{ __html: chromeHtml({ active: "cours" }) }} />

      <div className="bac-space">
        <div className="bac-wrap">
          <nav className="cd-breadcrumb">
            <a href="/">Accueil</a> <span>/</span> <a href="/cours">Cours FSJES</a> <span>/</span> <span>{c.module}</span>
          </nav>

          <div className="bac-mat-hero">
            <div className="bac-mat-hero-body">
              <div className="bac-eyebrow">
                Licence FSJES{c.semestre ? ` · ${licenceSemestreLabel(c.semestre)}` : ""}
                {c.parcours ? ` · Parcours ${licenceParcoursLabel(c.parcours)}` : " · Tronc commun"}
              </div>
              {/* « Microéconomie S1 » : les mots que tapent les étudiants, comme le
                 titre de la page (nomAvecSemestre, voir generateMetadata). */}
              <h1>{nomAvecSemestre(c)}</h1>
              <p>{c.description}</p>
              <div className="bac-hero-stats">
                <span className="bac-stat">
                  <strong>{chapitres.length}</strong> chapitres
                </span>
                <span className="bac-stat">
                  <strong>{nbExercices}</strong> exercices corrigés
                </span>
                {nbQcm > 0 && (
                  <span className="bac-stat">
                    <strong>{nbQcm}</strong> questions de QCM
                  </span>
                )}
              </div>
              <div className="sp-hero-actions">
                {chapitres[0] && (
                  <a className="sp-btn primary" href={fsjesChapitreHref(c, chapitres[0])} data-resume-link={`/cours/${c.id}`}>
                    Commencer le chapitre 1 <Icon name="arrow-right" size={18} />
                  </a>
                )}
                <button type="button" className="sp-btn sp-btn-pdf" id="coursPdfBtn">
                  <span className="sp-btn-pdf-ic">
                    <Icon name="file-pdf" size={18} />
                  </span>
                  Télécharger le cours (PDF)
                </button>
                {cahier && (
                  <a className="sp-btn" href={`/boutique/${encodeURIComponent(cahier.id)}`}>
                    <Icon name="book-open" size={18} />
                    Cahier de préparation · {formatPrix(cahier.prix, cahier.devise)}
                  </a>
                )}
                {lienChaine(settings) && (
                  <a className="sp-btn sp-btn-wa" href={lienChaine(settings)} target="_blank" rel="noopener">
                    {ICONE_WHATSAPP}
                    Chaîne WhatsApp
                  </a>
                )}
              </div>
            </div>
          </div>

          <div className="bac-mat-layout">
            <aside className="bac-side">
              <CahierSide cahier={cahier} />
              <div className="bac-side-card">
                <div className="bac-side-title">Sommaire</div>
                <a href="#chapitres" className="bac-side-link">
                  Chapitres <span>{chapitres.length}</span>
                </a>
                <a href="#plan" className="bac-side-link">
                  Plan détaillé{" "}
                  <span>
                    <Icon name="book-open" size={16} />
                  </span>
                </a>
                {annexe && (
                  <a href="#formulaire" className="bac-side-link">
                    Formulaire & conseils{" "}
                    <span>
                      <Icon name="ruler" size={16} />
                    </span>
                  </a>
                )}
                {sujets.length > 0 && (
                  <a href="#concours" className="bac-side-link">
                    Sujets de concours <span>{sujets.length}</span>
                  </a>
                )}
              </div>
              <div className="bac-side-card">
                <div className="bac-side-title">Ce module</div>
                {c.semestre && (
                  <div className="sp-side-info">
                    Semestre <strong>{c.semestre}</strong>
                  </div>
                )}
                <div className="sp-side-info">
                  Parcours <strong>{c.parcours ? licenceParcoursLabel(c.parcours) : "Commun"}</strong>
                </div>
                {c.filiere && (
                  <div className="sp-side-info">
                    Filière <strong>{licenceFiliereLabel(c.filiere)}</strong>
                  </div>
                )}
                {cat && (
                  <div className="sp-side-info">
                    Matière <strong>{cat.label}</strong>
                  </div>
                )}
              </div>
            </aside>

            <main className="bac-main">
              <section id="chapitres" className="bac-semestre">
                <h2 className="bac-semestre-title">
                  <span className="bac-semestre-code">{c.semestre || <Icon name="book-open" size={16} />}</span>
                  Chapitres du module
                </h2>
                {groupesParPartie(chapitres).map((g) => (
                  <div key={g.cle} className="bac-unite">
                    {/* Un en-tête seulement pour les modules découpés en parties. */}
                    {g.partie && (
                      <div className="bac-unite-head">
                        <span className="bac-unite-num">Partie {g.partie.numero}</span>
                        <h3>{g.partie.titre}</h3>
                      </div>
                    )}
                    <ol className="bac-chap-list">
                      {g.chapitres.map((ch) => (
                        <li key={ch.slug}>
                          <a className="bac-chap-row" href={fsjesChapitreHref(c, ch)}>
                            <span className="bac-chap-num">{ch.numero}</span>
                            <span className="bac-chap-title">{ch.titre}</span>
                            <span className="bac-chap-res">
                              {RESSOURCES.map((r) => {
                                const v = ch[r.code];
                                const on = Array.isArray(v) ? v.length > 0 : Boolean(v);
                                return (
                                  <span key={r.code} className={`bac-res-chip${on ? " on" : ""}`}>
                                    {r.label}
                                  </span>
                                );
                              })}
                            </span>
                          </a>
                        </li>
                      ))}
                    </ol>
                  </div>
                ))}
                {serie && (
                  <a className="exb-lien-module" href={`/evaluation/${serie.id}`}>
                    <span className="exb-lien-ic" aria-hidden="true">
                      <Icon name="file-pen" size={18} />
                    </span>
                    <span className="exb-lien-body">
                      <strong>{serie.title}</strong>
                      <span>En plus des exercices des chapitres, avec le corrigé détaillé sous chaque énoncé</span>
                    </span>
                    <Icon name="arrow-right" size={17} />
                  </a>
                )}
                {/* Dernière étape du module : l'examen blanc (app/cours/examen-blanc). */}
                <a className="exb-lien-module" href={fsjesExamenHref(c)}>
                  <span className="exb-lien-ic" aria-hidden="true">
                    <Icon name="dice" size={18} />
                  </span>
                  <span className="exb-lien-body">
                    <strong>Examen blanc du module</strong>
                    <span>QCM et exercices tirés au hasard des {chapitres.length} chapitres, avec ta note sur&nbsp;20</span>
                  </span>
                  <Icon name="arrow-right" size={17} />
                </a>
              </section>

              <CahierCours cahier={cahier} module={c.module} />

              <AdSlot settings={settings} placement="cours_module" />

              {annexe && (
                <section id="formulaire" className="bac-semestre">
                  <h2 className="bac-semestre-title">
                    <span className="bac-semestre-code">
                    <Icon name="ruler" size={16} />
                  </span>
                    Synthèse du module
                  </h2>
                  <div className="sp-annexe">
                    <div className="cours-content bac-md" id="coursAnnexe" dangerouslySetInnerHTML={{ __html: annexeHtml }} />
                  </div>
                </section>
              )}

              <PlanDetaille chapitres={chapitres} hrefChapitre={(ch) => fsjesChapitreHref(c, ch)} />

              <ConcoursLies
                id="concours"
                titre={`Sujets de concours avec une épreuve de ${c.module}`}
                intro={`${sujets.length} sujet${sujets.length > 1 ? "s" : ""} réel${sujets.length > 1 ? "s" : ""} de concours d'accès au master ou à la licence d'excellence comportent une épreuve de ${c.module}. Chaque fiche donne l'énoncé complet et, pour la quasi-totalité, un corrigé détaillé : de quoi vérifier que ce module est acquis au niveau attendu le jour du concours.`}
                sujets={sujets}
              />

              {related.length > 0 && (
                <section className="bac-semestre">
                  <h2 className="bac-section-title">Autres modules</h2>
                  <div className="sp-related">
                    {related.map((r) => (
                      <a key={r.id} className="bac-mat-card" href={`/cours/${r.id}`}>
                        <span className="bac-mat-body">
                          <span className="bac-mat-name">{r.module}</span>
                          <span className="bac-mat-meta">
                            {r.semestre && <span>{r.semestre}</span>}
                            <span>{fsjesModule(r).chapitres.length} chapitres</span>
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

      {/* Sans le Markdown : il pèserait plus lourd que la page elle-même dans
          le HTML. Le bouton PDF le charge au clic. */}
      <CoursDetailClient cours={{ id: c.id, module: c.module, title: c.title, description: c.description }} offre={offreCahier(cahier) || offreExamen(fsjesExamenHref(c), chapitres.length)} />
      <div dangerouslySetInnerHTML={{ __html: footerHtml() }} />
    </>
  );
}
