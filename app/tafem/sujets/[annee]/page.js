import { notFound } from "next/navigation";
import { getSettings } from "@/lib/store";
import { chromeHtml, footerHtml } from "../../../_shared/chrome";
import ChromeInit from "../../../_shared/ChromeInit";
import { breadcrumbJsonLd } from "../../../_shared/listingSchema";
import JsonLd from "../../../_shared/JsonLd";
import ChaineWhatsapp from "../../../_shared/ChaineWhatsapp";
import Commentaires from "../../../_shared/Commentaires";
import { Fragment } from "react";
import { Icon } from "../../../_shared/icons";
import { DUREES, EPREUVES, LETTRES } from "../../../../lib/tafem";
import { SUJETS, lecturesDe, lireSujet, manquantesDe } from "../../../../lib/tafemDonnees";
import Question from "../../Question";
import BoutonPdf from "../../BoutonPdf";
import MenuEpreuves from "../../MenuEpreuves";
import TeteEpreuve, { plageDe } from "../../TeteEpreuve";

export const dynamic = "force-static";
export const revalidate = false;
export const dynamicParams = false;

const SITE_URL = "https://www.saadconcours.space";
const sujetDe = (annee) => SUJETS.find((s) => String(s.annee) === annee);

export function generateStaticParams() {
  return SUJETS.map((s) => ({ annee: String(s.annee) }));
}

const titreDe = (s) => `Sujet TAFEM ${s.annee} corrigé : ${lireSujet(s.annee).length} questions expliquées`;
const descriptionDe = (s) => `TAFEM ${s.annee} (concours ENCG) : ${lireSujet(s.annee).length} questions avec réponse, explication et méthode. Textes de mémorisation : ${s.themes}.`;

export async function generateMetadata(props) {
  const s = sujetDe((await props.params).annee);
  if (!s) return {};
  const title = titreDe(s);
  const description = descriptionDe(s);
  const url = `${SITE_URL}/tafem/sujets/${s.annee}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url },
    twitter: { card: "summary_large_image", title, description },
  };
}

export default async function SujetTafemPage(props) {
  const s = sujetDe((await props.params).annee);
  if (!s) notFound();
  const settings = await getSettings().catch(() => null);
  const questions = lireSujet(s.annee);
  const duree = DUREES.find((d) => d.annee === s.annee);
  const [minLecture, minReponses] = duree.memo.split(" + ").map(Number);
  const reserves = questions.filter((q) => q.reserve).map((q) => q.n);
  const manquantes = manquantesDe(s.annee);
  const manque = s.manque || "leur page est absente de toutes les copies du livret que nous avons trouvées";
  const lectures = lecturesDe(s.annee);
  const autres = SUJETS.filter((x) => x.annee !== s.annee);
  const parEpreuve = EPREUVES.map((e) => ({ ...e, questions: questions.filter((q) => q.epreuve === e.key) }));

  return (
    <>
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "LearningResource",
            name: titreDe(s),
            description: descriptionDe(s),
            url: `${SITE_URL}/tafem/sujets/${s.annee}`,
            inLanguage: "fr",
            learningResourceType: "Sujet de concours corrigé",
            educationalLevel: "Après le Bac",
            isAccessibleForFree: true,
          },
          breadcrumbJsonLd([{ name: "TAFEM", path: "/tafem" }, { name: `Sujet ${s.annee}`, path: `/tafem/sujets/${s.annee}` }]),
        ]}
      />
      <ChromeInit />
      <div dangerouslySetInnerHTML={{ __html: chromeHtml({ active: "tafem-sujets" }) }} />

      <div className="bac-space">
        <div className="bac-wrap">
          <nav className="cd-breadcrumb">
            <a href="/">Accueil</a> <span>/</span> <a href="/tafem">TAFEM</a> <span>/</span> <span>Sujet {s.annee}</span>
          </nav>

          <div className="bac-mat-hero">
            <div className="bac-mat-hero-body">
              <div className="bac-eyebrow">Concours d&apos;accès aux ENCG · Session {s.annee}</div>
              <h1>Sujet du TAFEM {s.annee} corrigé</h1>
              <p>
                {manquantes.length ? `${questions.length} des 100 questions` : "Les 100 questions"} du test, épreuve par épreuve, dans l&apos;ordre du livret. Réponds d&apos;abord, puis ouvre la réponse : elle donne
                l&apos;explication et la méthode du type de question. Durée de cette session : {duree.total}.
              </p>
              {s.note && <p>{s.note}</p>}
              {manquantes.length > 0 && (
                <p>
                  Il manque les questions {manquantes[0]} à {manquantes[manquantes.length - 1]} : {manque}.
                </p>
              )}
              <p>
                Déjà répondu sur papier ? Va directement à la <a href="#grille">grille des réponses</a>, en bas de page.
              </p>
              <div className="sp-hero-actions">
                <BoutonPdf
                  annee={s.annee}
                  duree={duree.total}
                  note={
                    manquantes.length
                      ? `Les questions ${manquantes[0]} à ${manquantes[manquantes.length - 1]} manquent : ${manque}.`
                      : ""
                  }
                />
                <a className="sp-btn" href={`/tafem/generateur#e=${s.annee}`}>
                  <Icon name="clock" size={18} />
                  Le refaire avec chrono et note
                </a>
              </div>
            </div>
          </div>

          <main className="bac-main">
            <MenuEpreuves epreuves={parEpreuve.map((e) => ({ slug: e.slug, court: e.court, c: e.c, plage: plageDe(e.questions) }))} />
            {parEpreuve.map((e) => (
              <section key={e.key} id={e.slug} className={`tf-type tf-ep esp-c-${e.c}`}>
                <TeteEpreuve e={e}>
                  {e.questions.length > 0 && `Questions ${plageDe(e.questions)} · `}
                  {e.key === "memorisation" ? `${minLecture} min de lecture + ${minReponses} min de réponses` : `${duree[e.key]} minutes`} ·{" "}
                  <a href={`/tafem/${e.slug}`}>Méthode de cette épreuve</a>
                </TeteEpreuve>
                {e.key === "memorisation" && (
                  <div className="cd-card tf-prose">
                    {!lectures.length ? (
                      <p>
                        Le jour du test : {minLecture} minutes de lecture, puis {minReponses} minutes pour répondre à {e.nb} questions. Les
                        deux textes portaient sur {s.textes[0].sujet}, et sur {s.textes[1].sujet}. Nous n&apos;avons pas ces questions.
                        Pour t&apos;exercer : <a href="/tafem/generateur#e=memorisation">un texte au hasard</a> ou{" "}
                        <a href={`/tafem/${e.slug}`}>la méthode de cette épreuve</a>.
                      </p>
                    ) : (
                      <>
                        <p>
                          Le jour du test : {minLecture} minutes pour lire deux textes, puis {minReponses} minutes pour répondre à{" "}
                          {e.nb} questions sans les revoir. Lis donc chaque texte ci-dessous, puis réponds sans remonter.
                        </p>
                        <p>
                          Les questions sont celles du concours. Les textes, eux, sont réécrits par nous à partir des faits demandés,
                          car les articles d&apos;origine sont protégés par le droit d&apos;auteur :
                        </p>
                        <ul>
                          {s.textes.map((t, i) => (
                            <li key={i}>
                              <strong>
                                Texte {i + 1} (questions {i * 10 + 1} à {i * 10 + 10}) :
                              </strong>{" "}
                              {t.journal ? <cite>{t.journal}</cite> : "journal non indiqué"}
                              {t.date ? `, ${t.date}` : ""}, sur {t.sujet}.
                            </li>
                          ))}
                        </ul>
                        <p>
                          Pour t&apos;exercer dans les vraies conditions, avec un texte qui disparaît :{" "}
                          <a href={`/tafem/generateur#e=${s.annee}`}>ce sujet avec chrono</a> ou{" "}
                          <a href="/tafem/generateur#e=memorisation">un texte au hasard</a>.
                        </p>
                      </>
                    )}
                  </div>
                )}
                {e.key !== "memorisation" && e.questions.length < e.nb && (
                  <p className="tf-note">
                    {e.questions.length} questions sur {e.nb} : les questions {manquantes[0]} à {manquantes[manquantes.length - 1]} sont introuvables.
                  </p>
                )}
                {e.key === "memorisation"
                  ? lectures.map((t, i) => (
                      <Fragment key={t.id}>
                        <div className="cd-card tf-prose tf-lecture" id={`texte-${i + 1}`}>
                          <h3>
                            Texte {i + 1}. {t.titre}
                          </h3>
                          {t.paragraphes.map((p) => (
                            <p key={p.slice(0, 40)}>{p}</p>
                          ))}
                          <p className="tf-note">
                            Questions {i * 10 + 1} à {i * 10 + 10}. Texte rédigé par SaadConcours, ce n&apos;est pas l&apos;article du
                            livret.
                          </p>
                        </div>
                        {e.questions
                          .filter((q) => (q.n <= 10 ? 0 : 1) === i)
                          .map((q) => (
                            <Question key={q.id} q={q} titre={`Question ${q.n}`} />
                          ))}
                      </Fragment>
                    ))
                  : e.questions.map((q) => <Question key={q.id} q={q} titre={`Question ${q.n}`} />)}
              </section>
            ))}

            <section id="grille" className="cd-card tf-prose tf-type">
              <h2>Grille des réponses</h2>
              {parEpreuve.filter((e) => e.questions.length).map((e) => (
                <div key={e.key} className="tf-grille-bloc">
                  <h3>
                    <a href={`#${e.slug}`}>{e.label}</a>
                  </h3>
                  <ol className="tf-grille">
                    {e.questions.map((q) => (
                      <li key={q.n}>
                        <a href={`#q${q.n}`}>
                          {q.n} <strong>{q.bonne === null ? "–" : LETTRES[q.bonne]}</strong>
                          {q.reserve ? "*" : ""}
                        </a>
                      </li>
                    ))}
                  </ol>
                </div>
              ))}
              {reserves.length > 0 && (
                <p className="tf-note">
                  * Questions {reserves.join(", ")} : l&apos;énoncé contient une imprécision, ou la réponse a changé depuis. Un tiret signale une question sans réponse sûre. Le détail
                  est dans la correction.
                </p>
              )}
            </section>

            <section className="bac-semestre">
              <h2 className="bac-semestre-title">Autres sujets du TAFEM</h2>
              <div className="sp-mod-cards">
                {autres.map((x) => (
                  <a key={x.annee} className="sp-row sp-row-module sp-row-ic" href={`/tafem/sujets/${x.annee}`}>
                    <span className="ico-badge esp-c-violet" aria-hidden="true">
                      <Icon name="file-pen" size={18} strokeWidth={2} />
                    </span>
                    <span className="sp-row-main">
                      <span className="sp-row-title">TAFEM {x.annee}</span>
                      <span className="sp-row-desc">Textes de mémorisation : {x.themes}.</span>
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
