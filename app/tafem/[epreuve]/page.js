import { notFound } from "next/navigation";
import { getSettings } from "@/lib/store";
import { chromeHtml, footerHtml } from "../../_shared/chrome";
import ChromeInit from "../../_shared/ChromeInit";
import { breadcrumbJsonLd } from "../../_shared/listingSchema";
import JsonLd from "../../_shared/JsonLd";
import ChaineWhatsapp from "../../_shared/ChaineWhatsapp";
import Commentaires from "../../_shared/Commentaires";
import { Icon } from "../../_shared/icons";
import { EPREUVES, epreuveParSlug, typesDe } from "../../../lib/tafem";
import { SUJETS, frequences, lireSujet, lireTextes, nbQuestionsReelles } from "../../../lib/tafemDonnees";
import Question from "../Question";

// Page de méthode d'une épreuve : une fiche par type de question (reconnaître,
// étapes, exemple, pièges), suivie de vraies questions et d'un lien vers le
// générateur déjà réglé sur ce type.
export const dynamic = "force-static";
export const revalidate = false;
export const dynamicParams = false;

const SITE_URL = "https://www.saadconcours.space";

const PAGES = {
  memorisation: {
    titre: "Mémorisation au TAFEM : méthode et texte d'entraînement",
    description: "Épreuve de mémorisation du TAFEM : retenir chiffres, dates, sigles et idées de deux textes. Méthode en 4 fiches et un texte d'entraînement corrigé.",
    intro:
      "Deux articles de presse d'environ une page, un temps de lecture limité, puis le texte est retiré et 20 questions arrivent. Les sujets portent sur l'économie marocaine ou mondiale des mois qui précèdent le test : l'eau, l'inflation, la dette, l'emploi. Les questions demandent surtout des chiffres.",
    temps: [
      "Première lecture rapide : le sujet du texte et l'idée de chaque paragraphe.",
      "Deuxième lecture lente : relier chaque chiffre à une étiquette courte, quoi, qui et quelle année.",
      "Yeux fermés, réciter les paires chiffre et étiquette, puis relire seulement ce qui manque.",
      "Au moment des questions, commencer par le texte le mieux retenu, à raison de 45 secondes par question.",
    ],
  },
  problemes: {
    titre: "Problèmes du TAFEM : méthode pour chaque type de question",
    description: "Résolution de problèmes au TAFEM : 11 types de questions, de la vitesse aux suites logiques. Étapes, exemple traité, pièges et vraies questions corrigées.",
    intro:
      "Vingt questions de calcul et de logique, sans calculatrice ni brouillon. Le niveau ne dépasse pas le tronc commun : ce qui manque, c'est le temps, environ deux minutes et demie par question. Reconnaître le type en quelques secondes vaut mieux que savoir poser une longue équation.",
    temps: [
      "Premier passage : faire toutes les questions dont le type est reconnu tout de suite.",
      "Partir des réponses : tester une proposition du milieu est souvent plus rapide que résoudre.",
      "Écarter par l'ordre de grandeur, le dernier chiffre ou la divisibilité.",
      "Au bout de trois minutes sur une question, passer à la suivante et y revenir à la fin.",
    ],
  },
  culture: {
    titre: "Culture générale au TAFEM : thèmes, méthode et questions",
    description: "Connaissances générales au TAFEM : institutions, histoire, économie, organisations, arts, sciences, sport et actualité. Quoi apprendre et comment répondre.",
    intro:
      "Trente questions en vingt minutes, soit 40 secondes chacune. Plus d'un tiers portent sur le Maroc : ses institutions, son histoire, son économie, son sport. Certaines reviennent d'une année à l'autre, comme la tour Hassan ou le sigle CEDEAO. Le reste suit l'actualité de l'année.",
    temps: [
      "Répondre tout de suite à ce que l'on sait, sans relire dix fois.",
      "Sinon, rendre chaque proposition à sa vraie place (son auteur, son pays, son siècle) : la bonne réponse reste seule.",
      "Une seule proposition éliminée avec certitude suffit pour répondre.",
      "Tenir un carnet d'actualité de septembre à juillet, trois faits marocains et trois faits mondiaux par mois.",
    ],
  },
  francais: {
    titre: "Linguistique au TAFEM : méthode de français par type",
    description: "Épreuve linguistique du TAFEM : accords, conjugaison, syntaxe, homophones, vocabulaire. Une méthode par type, et de vraies questions corrigées.",
    intro:
      "Trente questions de français en vingt minutes. Le vocabulaire et la syntaxe occupent plus de 4 questions sur 10. Les autres vérifient des règles précises, qui reviennent chaque année : participe passé, subjonctif, homophones, nombres en lettres. Une vingtaine de règles couvre l'essentiel.",
    temps: [
      "Lire la consigne en entier : synonyme ou antonyme, forme correcte ou forme fautive.",
      "Nommer la règle avant de regarder les propositions.",
      "Quand il y a deux trous, éliminer d'abord avec le plus facile.",
      "Noter chaque faute avec sa règle dans un carnet, et le relire une fois par semaine.",
    ],
  },
};

export function generateStaticParams() {
  return EPREUVES.map((e) => ({ epreuve: e.slug }));
}

export async function generateMetadata(props) {
  const { epreuve } = await props.params;
  const e = epreuveParSlug(epreuve);
  if (!e) return {};
  const { titre: title, description } = PAGES[e.key];
  const url = `${SITE_URL}/tafem/${e.slug}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url },
    twitter: { card: "summary_large_image", title, description },
  };
}

export default async function EpreuvePage(props) {
  const { epreuve } = await props.params;
  const e = epreuveParSlug(epreuve);
  if (!e) notFound();
  const page = PAGES[e.key];
  const settings = await getSettings().catch(() => null);
  const types = typesDe(e.key);
  const freq = frequences();
  const total = nbQuestionsReelles(e.key);
  const memo = e.key === "memorisation";
  // Trois vraies questions par type (les plus récentes, sans celles dont l'énoncé
  // est fautif) ; la mémorisation montre un texte inédit complet à la place.
  const reelles = SUJETS.flatMap((s) => lireSujet(s.annee).filter((q) => q.epreuve === e.key && !q.reserve).map((q) => ({ ...q, annee: s.annee })));
  const texte = memo ? lireTextes()[0] : null;
  const autres = EPREUVES.filter((x) => x.key !== e.key);

  return (
    <>
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "LearningResource",
            name: page.titre,
            description: page.description,
            url: `${SITE_URL}/tafem/${e.slug}`,
            inLanguage: "fr",
            learningResourceType: "Méthode et exercices corrigés",
            educationalLevel: "Après le Bac",
            isAccessibleForFree: true,
          },
          breadcrumbJsonLd([{ name: "TAFEM", path: "/tafem" }, { name: e.label, path: `/tafem/${e.slug}` }]),
        ]}
      />
      <ChromeInit />
      <div dangerouslySetInnerHTML={{ __html: chromeHtml({ active: "tafem" }) }} />

      <div className="bac-space">
        <div className="bac-wrap">
          <nav className="cd-breadcrumb">
            <a href="/">Accueil</a> <span>/</span> <a href="/tafem">TAFEM</a> <span>/</span> <span>{e.court}</span>
          </nav>

          <div className="bac-mat-hero">
            <div className="bac-mat-hero-body">
              <div className="bac-eyebrow">
                TAFEM · Épreuve {e.n} sur 4 · {e.nb} questions
              </div>
              <h1>{e.label} au TAFEM</h1>
              <p>{page.intro}</p>
              <div className="sp-hero-actions">
                <a className="sp-btn" href={`/tafem/generateur#e=${e.key}`}>
                  <Icon name="dice" size={18} />
                  M&apos;entraîner sur cette épreuve
                </a>
              </div>
            </div>
          </div>

          <main className="bac-main">
            <section className="cd-card tf-prose">
              <h2>Conduite de l&apos;épreuve</h2>
              <ol>
                {page.temps.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ol>
              <h2>Les types de questions</h2>
              <ul className="tf-sommaire">
                {types.map((t) => (
                  <li key={t.key}>
                    <a href={`#${t.key}`}>{t.label}</a>
                    <span>
                      {freq[t.key]} sur {total}
                    </span>
                  </li>
                ))}
              </ul>
              <p className="tf-note">
                Nombre de fois où chaque type est tombé dans les sujets de {SUJETS.map((s) => s.annee).sort().join(", ")}.
              </p>
            </section>

            {types.map((t, i) => {
              const exemples = memo ? [] : reelles.filter((q) => q.type === t.key).slice(0, 3);
              return (
                <section key={t.key} id={t.key} className="tf-type">
                  <div className="cd-card tf-prose">
                    <h2>
                      {i + 1}. {t.label}
                    </h2>
                    <p>
                      <strong>Comment le reconnaître.</strong> {t.reconnaitre}
                    </p>
                    <h3>La méthode</h3>
                    <ol>
                      {t.etapes.map((x) => (
                        <li key={x}>{x}</li>
                      ))}
                    </ol>
                    <p className="tf-exemple">
                      <strong>Exemple.</strong> {t.exemple}
                    </p>
                    <h3>Les pièges</h3>
                    <ul>
                      {t.pieges.map((x) => (
                        <li key={x}>{x}</li>
                      ))}
                    </ul>
                    {!memo && (
                      <a className="sp-btn" href={`/tafem/generateur#e=${e.key}&t=${t.key}&n=10&i=1&c=0`}>
                        <Icon name="dice" size={17} />
                        10 questions de ce type
                      </a>
                    )}
                  </div>
                  {exemples.map((q) => (
                    <Question key={q.id} q={q} titre={`TAFEM ${q.annee}, question ${q.n}`} methode={false} />
                  ))}
                </section>
              );
            })}

            {texte && (
              <section className="tf-type" id="texte">
                <div className="cd-card tf-prose">
                  <h2>S&apos;entraîner sur un texte</h2>
                  <p>
                    Lis ce texte en 7 minutes, fais défiler jusqu&apos;aux questions et n&apos;y reviens plus. Les personnes, les
                    organismes et les chiffres sont inventés pour l&apos;exercice. Le générateur en propose {lireTextes().length - 1} autres, la plupart avec les
                    questions d&apos;un vrai sujet : ils disparaissent à la fin du temps de lecture.
                  </p>
                  <h3>{texte.titre}</h3>
                  {texte.paragraphes.map((p) => (
                    <p key={p.slice(0, 40)}>{p}</p>
                  ))}
                </div>
                {texte.questions.map((q) => (
                  <Question key={q.id} q={q} titre={`Question ${q.n}`} />
                ))}
              </section>
            )}

            <section className="bac-semestre">
              <h2 className="bac-semestre-title">Les autres épreuves</h2>
              <div className="sp-mod-cards">
                {autres.map((x) => (
                  <a key={x.key} className="sp-row sp-row-module sp-row-ic" href={`/tafem/${x.slug}`}>
                    <span className={`ico-badge esp-c-${x.c}`} aria-hidden="true">
                      <Icon name={x.icon} size={18} strokeWidth={2} />
                    </span>
                    <span className="sp-row-main">
                      <span className="sp-row-title">
                        {x.n}. {x.label}
                      </span>
                      <span className="sp-row-desc">{x.resume}</span>
                    </span>
                    <span className="sp-row-chev" aria-hidden="true">
                      ›
                    </span>
                  </a>
                ))}
              </div>
            </section>

            <ChaineWhatsapp settings={settings} />
            <Commentaires type="tafem" />
          </main>
        </div>
      </div>

      <div dangerouslySetInnerHTML={{ __html: footerHtml() }} />
    </>
  );
}
