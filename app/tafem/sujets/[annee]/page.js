import { notFound } from "next/navigation";
import { getSettings } from "@/lib/store";
import { chromeHtml, footerHtml } from "../../../_shared/chrome";
import ChromeInit from "../../../_shared/ChromeInit";
import { breadcrumbJsonLd } from "../../../_shared/listingSchema";
import JsonLd from "../../../_shared/JsonLd";
import ChaineWhatsapp from "../../../_shared/ChaineWhatsapp";
import { Icon } from "../../../_shared/icons";
import { DUREES, EPREUVES, LETTRES } from "../../../../lib/tafem";
import { SUJETS, lireSujet, manquantesDe } from "../../../../lib/tafemDonnees";
import Question from "../../Question";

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
    openGraph: { title, description, url, images: ["/opengraph-image"] },
    twitter: { card: "summary_large_image", title, description },
  };
}

export default async function SujetTafemPage(props) {
  const s = sujetDe((await props.params).annee);
  if (!s) notFound();
  const settings = await getSettings().catch(() => null);
  const questions = lireSujet(s.annee);
  const duree = DUREES.find((d) => d.annee === s.annee);
  const reserves = questions.filter((q) => q.reserve).map((q) => q.n);
  const manquantes = manquantesDe(s.annee);
  const autres = SUJETS.filter((x) => x.annee !== s.annee);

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
                {manquantes.length ? `${questions.length} des 100 questions` : "Les 100 questions"} du test, dans l&apos;ordre du livret. Réponds d&apos;abord, puis ouvre la réponse : elle donne
                l&apos;explication et la méthode du type de question. Durée de cette session : {duree.total}.
              </p>
              {s.note && <p>{s.note}</p>}
              {manquantes.length > 0 && (
                <p>
                  Il manque les questions {manquantes[0]} à {manquantes[manquantes.length - 1]} : leur page est absente de toutes les
                  copies du livret que nous avons trouvées.
                </p>
              )}
              <div className="sp-hero-actions">
                <a className="sp-btn" href={`/tafem/generateur#e=${s.annee}`}>
                  <Icon name="clock" size={18} />
                  Le refaire avec chrono et note
                </a>
              </div>
            </div>
          </div>

          <main className="bac-main">
            <section className="cd-card tf-prose">
              <h2>Grille des réponses</h2>
              {EPREUVES.map((e) => (
                <div key={e.key} className="tf-grille-bloc">
                  <h3>
                    <a href={`#${e.slug}`}>{e.label}</a>
                  </h3>
                  <ol className="tf-grille">
                    {questions
                      .filter((q) => q.epreuve === e.key)
                      .map((q) => (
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

            {EPREUVES.map((e) => (
              <section key={e.key} id={e.slug} className="tf-type">
                <div className="cd-card tf-prose">
                  <h2>
                    Épreuve {e.n} : {e.label}
                  </h2>
                  {e.key === "memorisation" ? (
                    <>
                      <p>
                        {e.nb} questions, après {duree.memo.split(" + ")[0]} minutes de lecture. Les deux textes étaient des articles
                        de presse, que nous ne reproduisons pas. Les corrections redonnent les chiffres et les faits demandés.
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
                        <a href="/tafem/generateur#e=memorisation">générateur de mémorisation</a>.
                      </p>
                    </>
                  ) : (
                    <p>
                      {e.nb} questions en {duree[e.key]} minutes
                      {manquantes.length > 0 && questions.filter((q) => q.epreuve === e.key).length < e.nb
                        ? `, dont ${e.nb - manquantes.length} ici (page des questions ${manquantes[0]} à ${manquantes[manquantes.length - 1]} introuvable)`
                        : ""}
                      . <a href={`/tafem/${e.slug}`}>Méthode de cette épreuve</a>
                    </p>
                  )}
                </div>
                {questions
                  .filter((q) => q.epreuve === e.key)
                  .map((q) => (
                    <Question key={q.id} q={q} titre={`Question ${q.n}`} />
                  ))}
              </section>
            ))}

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
          </main>
        </div>
      </div>

      <div dangerouslySetInnerHTML={{ __html: footerHtml() }} />
    </>
  );
}
