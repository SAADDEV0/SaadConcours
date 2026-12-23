import { getSettings } from "@/lib/store";
import { chromeHtml, footerHtml } from "../_shared/chrome";
import ChromeInit from "../_shared/ChromeInit";
import { breadcrumbJsonLd, collectionJsonLd } from "../_shared/listingSchema";
import JsonLd from "../_shared/JsonLd";
import ChaineWhatsapp from "../_shared/ChaineWhatsapp";
import Commentaires from "../_shared/Commentaires";
import { Icon } from "../_shared/icons";
import { DUREES, EPREUVES, TYPES, typesDe } from "../../lib/tafem";
import { SUJETS, frequences, lireSujet, nbQuestionsReelles } from "../../lib/tafemDonnees";
import { CalculPreselection, CalculScore } from "./Calculateurs";

export const dynamic = "force-static";
export const revalidate = false;

const PATH = "/tafem";
const TITRE = "TAFEM : réussir le concours des ENCG, méthode et sujets corrigés";
const ANNEES = `${Math.min(...SUJETS.map((s) => s.annee))} à ${Math.max(...SUJETS.map((s) => s.annee))}`;
const DESCRIPTION = `Le TAFEM expliqué : format, barème, durées, méthode pour chaque type de question, ${SUJETS.length} sujets corrigés de ${ANNEES} et générateur de tests.`;

export const metadata = {
  // absolute : le gabarit du site ajouterait son nom et dépasserait 65 caractères.
  title: { absolute: TITRE },
  description: DESCRIPTION,
  alternates: { canonical: PATH },
  openGraph: { title: TITRE, description: DESCRIPTION, url: PATH },
  twitter: { card: "summary_large_image", title: TITRE, description: DESCRIPTION },
};

const PROGRAMME = [
  ["De janvier à mai", "Le Bac d'abord, car il décide de la présélection. En plus, 20 à 30 minutes par jour : un article de presse lu crayon en main, cinq problèmes, dix questions de français."],
  ["Après l'examen national", "Une épreuve chronométrée par jour et un test complet par semaine. Chaque erreur est notée avec son type de question."],
  ["Les deux dernières semaines", "Un test complet tous les deux ou trois jours. On reprend surtout les types ratés, et l'actualité de mars à juin."],
  ["La veille", "Aucune nouvelle notion. On relit la fiche d'actualité et la liste de ses fautes, on prépare ses papiers et l'on dort."],
];

const FAQ = [
  ["Que veut dire TAFEM ?", "« Test d'Admission à la Formation en Management » sur les livrets du test. Certaines ENCG écrivent « Test d'Admissibilité ». C'est le même concours, commun à toutes les Écoles nationales de commerce et de gestion."],
  ["Faut-il répondre quand on hésite ?", "Oui, dès qu'une proposition est éliminée avec certitude : le gain moyen devient positif. Sans aucune idée, laisser vide ou répondre au hasard revient au même en moyenne, mais laisser vide fait gagner du temps."],
  ["Y a-t-il de l'anglais au TAFEM ?", `Les livrets de ${ANNEES} ne contiennent que du français dans l'épreuve de compétences linguistiques : orthographe, conjugaison, syntaxe et vocabulaire.`],
  ["Quel est le niveau en mathématiques ?", "Collège et tronc commun : pourcentages, fractions, moyennes, vitesses, ensembles. La difficulté vient du temps et de l'absence de calculatrice, pas du programme."],
  ["Peut-on revenir à une épreuve terminée ?", "Non. Chaque épreuve a son temps, et l'on ne peut ni revenir en arrière ni commencer la suivante en avance."],
  ["Le générateur est-il gratuit ?", "Oui, sans compte et sans inscription. Les réponses restent dans ton navigateur."],
];

export default async function TafemPage() {
  const settings = await getSettings().catch(() => null);
  const freq = frequences();
  const nbQuestions = nbQuestionsReelles();

  return (
    <>
      <JsonLd
        data={[
          collectionJsonLd({
            name: TITRE,
            description: DESCRIPTION,
            path: PATH,
            items: [
              ...EPREUVES.map((e) => ({ name: `Méthode : ${e.label}`, path: `/tafem/${e.slug}` })),
              ...SUJETS.map((s) => ({ name: `Sujet TAFEM ${s.annee} corrigé`, path: `/tafem/sujets/${s.annee}` })),
              { name: "Générateur de tests TAFEM", path: "/tafem/generateur" },
            ],
          }),
          breadcrumbJsonLd([{ name: "TAFEM", path: PATH }]),
        ]}
      />
      <ChromeInit />
      <div dangerouslySetInnerHTML={{ __html: chromeHtml({ active: "tafem" }) }} />

      <div className="bac-space">
        <div className="bac-wrap">
          <nav className="cd-breadcrumb">
            <a href="/">Accueil</a> <span>/</span> <span>TAFEM</span>
          </nav>

          <div className="bac-mat-hero">
            <div className="bac-mat-hero-body">
              <div className="bac-eyebrow">Après le Bac · Accès aux ENCG</div>
              <h1>Réussir le TAFEM</h1>
              <p>
                Le TAFEM ouvre les portes des Écoles nationales de commerce et de gestion : 100 questions, quatre épreuves, deux
                heures environ. Ici, chaque type de question a sa méthode, et chaque réponse des vrais sujets est expliquée.
              </p>
              <div className="bac-hero-stats">
                <span className="bac-stat">
                  <strong>{nbQuestions}</strong> questions réelles expliquées
                </span>
                <span className="bac-stat">
                  <strong>{TYPES.length}</strong> fiches de méthode
                </span>
                <span className="bac-stat">
                  <strong>{SUJETS.length}</strong> sujets corrigés
                </span>
              </div>
            </div>
          </div>

          <main className="bac-main">
            <a className="gen-promo" href="/tafem/generateur">
              <span className="gen-promo-icon" aria-hidden="true">
                <Icon name="dice" size={26} />
              </span>
              <span className="gen-promo-text">
                <strong>Générateur de tests TAFEM</strong>
                <span>Une épreuve au choix ou un test blanc complet, avec le vrai barème, le chrono et la méthode de chaque question.</span>
              </span>
              <span className="sp-btn primary gen-promo-btn">
                S&apos;entraîner
                <Icon name="arrow-right" size={17} />
              </span>
            </a>

            <section className="bac-semestre">
              <h2 className="bac-semestre-title">Les quatre épreuves et leur méthode</h2>
              <div className="sp-mod-cards">
                {EPREUVES.map((e) => (
                  <a key={e.key} className="sp-row sp-row-module sp-row-ic" href={`/tafem/${e.slug}`}>
                    <span className={`ico-badge esp-c-${e.c}`} aria-hidden="true">
                      <Icon name={e.icon} size={18} strokeWidth={2} />
                    </span>
                    <span className="sp-row-main">
                      <span className="sp-row-title">
                        {e.n}. {e.label}
                      </span>
                      <span className="sp-row-desc">{e.resume}</span>
                      <span className="sp-row-meta">
                        <span>{e.nb} questions</span>
                        <span>{typesDe(e.key).length} types de questions</span>
                      </span>
                    </span>
                    <span className="sp-row-chev" aria-hidden="true">
                      ›
                    </span>
                  </a>
                ))}
              </div>
            </section>

            <section id="sujets" className="bac-semestre">
              <h2 className="bac-semestre-title">Sujets du TAFEM corrigés</h2>
              <div className="sp-mod-cards">
                {SUJETS.map((s) => (
                  <a key={s.annee} className="sp-row sp-row-module sp-row-ic" href={`/tafem/sujets/${s.annee}`}>
                    <span className="ico-badge esp-c-violet" aria-hidden="true">
                      <Icon name="file-pen" size={18} strokeWidth={2} />
                    </span>
                    <span className="sp-row-main">
                      <span className="sp-row-title">TAFEM {s.annee}</span>
                      <span className="sp-row-desc">{lireSujet(s.annee).length} questions, chaque réponse expliquée.</span>
                    </span>
                    <span className="sp-row-chev" aria-hidden="true">
                      ›
                    </span>
                  </a>
                ))}
              </div>
            </section>

            <section className="cd-card tf-prose">
              <h2>Le format du test</h2>
              <p>
                Toutes les ENCG font passer le même test, le même jour, sur un livret en français. Chaque question a quatre
                propositions et une seule bonne réponse. La calculatrice, le téléphone et la feuille de brouillon sont interdits :
                les calculs se font de tête ou dans les marges du livret. Chaque épreuve a sa durée, et l&apos;on ne revient jamais
                à une épreuve terminée.
              </p>
              <div className="tf-table">
                <table>
                  <caption>Durées imprimées sur les livrets, en minutes</caption>
                  <thead>
                    <tr>
                      <th scope="col">Session</th>
                      <th scope="col">Mémorisation (lecture + réponses)</th>
                      <th scope="col">Problèmes</th>
                      <th scope="col">Connaissances générales</th>
                      <th scope="col">Linguistique</th>
                      <th scope="col">Total</th>
                    </tr>
                  </thead>
                  <tbody>
                    {DUREES.map((d) => (
                      <tr key={d.annee}>
                        <th scope="row">{d.annee}</th>
                        <td>{d.memo}</td>
                        <td>{d.problemes}</td>
                        <td>{d.culture}</td>
                        <td>{d.francais}</td>
                        <td>{d.total}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p>
                Les durées changent d&apos;une session à l&apos;autre : celles qui comptent sont écrites sur le livret du jour. Le
                générateur utilise celles de 2024, sauf pour refaire un vrai sujet : il reprend alors les durées de sa session.
              </p>
              <p>
                Il n&apos;y a pas de sujet 2020 : à cause du Covid, le ministère a supprimé le test cette année-là et l&apos;admission
                s&apos;est faite sur les notes du Bac.
              </p>
            </section>

            <section className="cd-card tf-prose">
              <h2>Le barème : quand répondre, quand laisser vide</h2>
              <p>
                Une bonne réponse rapporte 3 points, une mauvaise en retire 1, une question vide ne change rien. Cocher deux cases
                compte comme une mauvaise réponse. Le maximum est de 300 points. Le calcul du gain moyen donne une règle simple.
              </p>
              <div className="tf-table">
                <table>
                  <thead>
                    <tr>
                      <th scope="col">Ce que tu sais</th>
                      <th scope="col">Chances d&apos;avoir juste</th>
                      <th scope="col">Gain moyen</th>
                      <th scope="col">Décision</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr><th scope="row">Aucune idée</th><td>1 sur 4</td><td>0 point</td><td>Laisser vide et avancer</td></tr>
                    <tr><th scope="row">Une proposition éliminée</th><td>1 sur 3</td><td>+0,33 point</td><td>Répondre</td></tr>
                    <tr><th scope="row">Deux propositions éliminées</th><td>1 sur 2</td><td>+1 point</td><td>Répondre</td></tr>
                    <tr><th scope="row">Réponse sûre</th><td>4 sur 4</td><td>+3 points</td><td>Répondre</td></tr>
                  </tbody>
                </table>
              </div>
              <p>
                <strong>La règle : dès qu&apos;une proposition est éliminée avec certitude, on répond.</strong> Attendre d&apos;être
                sûr aux trois quarts fait perdre des points sur toutes les questions où l&apos;on hésite entre deux réponses.
              </p>
              <CalculScore />
            </section>

            <section className="cd-card tf-prose">
              <h2>Ce qui tombe le plus</h2>
              <p>
                Comptage fait sur les {nbQuestions} questions des sujets de {SUJETS.map((s) => s.annee).sort().join(", ")}. Il montre
                où placer ton temps. Commence par le haut de chaque colonne.
              </p>
              <div className="tf-freqs">
                {EPREUVES.map((e) => {
                  const types = typesDe(e.key).sort((a, b) => freq[b.key] - freq[a.key]);
                  const max = freq[types[0].key];
                  return (
                    <div key={e.key}>
                      <h3>{e.label}</h3>
                      <ul>
                        {types.map((t) => (
                          <li key={t.key}>
                            <a href={`/tafem/${e.slug}#${t.key}`}>{t.label}</a>
                            <span className="tf-barre" aria-hidden="true">
                              <span style={{ width: `${(100 * freq[t.key]) / max}%` }} />
                            </span>
                            <strong>{freq[t.key]}</strong>
                          </li>
                        ))}
                      </ul>
                    </div>
                  );
                })}
              </div>
            </section>

            <section className="cd-card tf-prose">
              <h2>Programme de révision</h2>
              <dl className="tf-etapes">
                {PROGRAMME.map(([quand, quoi]) => (
                  <div key={quand}>
                    <dt>{quand}</dt>
                    <dd>{quoi}</dd>
                  </div>
                ))}
              </dl>
              <h3>Le jour du test</h3>
              <ul>
                <li>Apporter la carte nationale, la convocation et des stylos à bille bleus ou noirs. Pas de correcteur blanc.</li>
                <li>Lire les durées annoncées sur le livret avant de commencer : elles ont pu changer.</li>
                <li>Faire trois passages : les questions faciles, puis les moyennes, puis les longues. L&apos;ordre du livret n&apos;est pas celui de la difficulté.</li>
                <li>Reporter ses réponses au fur et à mesure, jamais dans la dernière minute.</li>
              </ul>
            </section>

            <section className="cd-card tf-prose">
              <h2>Inscription, présélection et date</h2>
              <p>
                L&apos;inscription se fait sur <a href="https://www.cursussup.gov.ma/" rel="noopener">cursussup.gov.ma</a>, la
                plateforme du ministère. Une présélection sur les notes du Bac décide qui peut passer le test. Le test a eu lieu le
                lundi 21 juillet en 2025 et le lundi 20 juillet en 2026 : il faut donc être prêt pour la mi-juillet, en suivant la
                date annoncée chaque année par les ENCG.
              </p>
              <p>
                La note de présélection le plus souvent indiquée compte l&apos;examen national pour 75 % et l&apos;examen régional
                pour 25 %. Les seuils changent chaque année et selon la série du Bac : ils sont publiés sur la plateforme.
              </p>
              <CalculPreselection />
            </section>

            <section className="cd-card tf-prose sp-le-faq">
              <h2>Questions fréquentes</h2>
              {FAQ.map(([q, r]) => (
                <div key={q} className="faq-item">
                  <h3 className="faq-question">{q}</h3>
                  <p className="faq-answer">{r}</p>
                </div>
              ))}
              <p>
                Tu es en classe préparatoire ? L&apos;accès aux ENCG passe alors par un autre concours :{" "}
                <a href="/concours/cnaem">les sujets du CNAEM corrigés</a>. Pour la présélection, revois aussi{" "}
                <a href="/bac/2bac">les cours du 2ᵉ Bac Économie et Gestion</a>.
              </p>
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
