import { notFound } from "next/navigation";
import { chromeHtml, footerHtml } from "../../_shared/chrome";
import ChromeInit from "../../_shared/ChromeInit";
import { BAC_NIVEAUX, bacNiveauInfo, bacMatieres, bacMatiereHref, bacFiliereHref, bacChapitresFiliere, bacTextDir } from "../../../lib/bacProgramme";
import { breadcrumbJsonLd, collectionJsonLd } from "../../_shared/listingSchema";
import JsonLd from "../../_shared/JsonLd";
import { clampDescription } from "../../_shared/seoText";
import { Icon } from "../../_shared/icons";
import { contenuOuvert } from "../../../lib/espaces";
import { getBacMatiereEffectif } from "../../../lib/bacContenuEffectif";
import { bacNationauxSeries } from "../../../lib/bacNationaux";
import { MarquerFiliere } from "../BacFiliereChoix";
import { PastilleMatiere, partiePrincipale, pluriel, points } from "../BacUi";

export const dynamic = "force-static";
export const revalidate = false;

export function generateStaticParams() {
  return BAC_NIVEAUX.filter((n) => n.available).map((n) => ({ niveau: n.code }));
}

export async function generateMetadata(props) {
  const { niveau } = await props.params;
  const info = bacNiveauInfo(niveau);
  if (!info?.available) return {};
  return {
    title: `Cours ${info.label} Sciences Économiques & Gestion`,
    description: descriptionDe(info),
    alternates: { canonical: `/bac/${niveau}` },
  };
}

// Sans elle, la page reprenait la description générique de app/bac/layout.js.
function descriptionDe(info) {
  return clampDescription(
    `Cours ${info.label} Sciences Économiques (SE) et Gestion Comptable (SGC) : programme de chaque filière, exercices corrigés, QCM et examens nationaux.`,
  );
}

// Carte d'une matière. Quand son programme change avec la filière, une ligne
// par filière : ses chapitres et la partie la plus notée au national.
function MatiereCard({ m, nb, filieres }) {
  return (
    <a className={`b2-mat${m.plans ? " b2-mat-double" : ""}`} href={bacMatiereHref(m)}>
      <span className="b2-mat-tete">
        <PastilleMatiere m={m} />
        <span className="b2-mat-nom" {...bacTextDir(m)}>
          {m.nom}
        </span>
      </span>
      <span className="b2-mat-desc" {...bacTextDir(m)}>
        {m.description}
      </span>
      {m.plans ? (
        <span className="b2-mat-plans">
          {filieres.map((f) => {
            const forte = partiePrincipale(m.plans[f.code]);
            return (
              <span key={f.code} className="b2-mat-plan">
                <span className={`b2-code b2-code-${f.code}`}>{f.court}</span>
                <span>
                  <strong>{nb(m, f.code)} chapitres</strong>
                  <span>
                    Le plus noté : {forte.titre} ({points(forte.points)})
                  </span>
                </span>
              </span>
            );
          })}
        </span>
      ) : (
        <span className="b2-mat-pied">{pluriel(nb(m), "chapitre")}</span>
      )}
    </a>
  );
}

export default async function BacNiveauPage(props) {
  const { niveau } = await props.params;
  const info = bacNiveauInfo(niveau);
  if (!info?.available) notFound();

  const matieres = bacMatieres(niveau);
  // On ne compte que les chapitres rédigés, ceux qui ont une page.
  const contenus = Object.fromEntries(await Promise.all(matieres.map(async (m) => [m.slug, await getBacMatiereEffectif(niveau, m.slug)])));
  const nb = (m, filiere) => (filiere ? bacChapitresFiliere(m, filiere) : m.chapitres).filter((c) => contenus[m.slug][c.slug]).length;
  const totalChapitres = matieres.reduce((n, m) => n + nb(m), 0);
  const propres = matieres.filter((m) => m.plans);
  const communes = matieres.filter((m) => !m.plans);
  // Sujets de l'examen national : par matière, une série par filière (ou commune).
  const examens = matieres
    .map((m) => {
      const series = bacNationauxSeries(niveau, m.slug).map((serie) => ({
        filiere: serie.filiere,
        nb: serie.annees.reduce((n, a) => n + (a.normale ? 1 : 0) + (a.rattrapage ? 1 : 0), 0),
        annees: serie.annees.map((a) => Number(a.annee)),
      }));
      const annees = series.flatMap((x) => x.annees);
      return { m, series, de: Math.min(...annees), a: Math.max(...annees) };
    })
    .filter((x) => x.series.length);
  const nbSujets = (filiere) =>
    examens.reduce((n, x) => n + x.series.filter((serie) => !filiere || serie.filiere.code === filiere || serie.filiere.code === "commun").reduce((k, serie) => k + serie.nb, 0), 0);
  const niveauxPublies = BAC_NIVEAUX.filter((n) => n.available);

  return (
    <>
      <JsonLd
        data={[
          collectionJsonLd({
            name: `Cours ${info.label} Sciences Économiques & Gestion`,
            description: descriptionDe(info),
            path: `/bac/${niveau}`,
            items: matieres.map((m) => ({ name: m.nom, path: bacMatiereHref(m) })),
          }),
          breadcrumbJsonLd([{ name: `Cours Bac · ${info.label}`, path: `/bac/${niveau}` }]),
        ]}
      />
      <ChromeInit />
      <div dangerouslySetInnerHTML={{ __html: chromeHtml({ active: "bac" }) }} />

      <MarquerFiliere />
      <div className="bac-space b2">
        <div className="bac-wrap">
          <section className="b2-hero b2-hero-accueil">
            <div className="b2-hero-texte">
              <h1>Cours {info.label} Sciences Économiques & Gestion</h1>
              <p>
                Chaque matière est découpée en chapitres, comme en classe : le cours, des exercices corrigés, un résumé et un
                QCM. Et pour les matières du national, les sujets des sessions précédentes.
              </p>
              <div className="bac-hero-stats">
                <span className="bac-stat">
                  <strong>{matieres.length}</strong> matières
                </span>
                <span className="bac-stat">
                  <strong>{totalChapitres}</strong> chapitres
                </span>
                <a className="bac-stat" href="#examens">
                  <strong>{nbSujets()}</strong> sujets nationaux
                </a>
              </div>
            </div>

            {/* La 2ème Bac se divise en deux filières : on choisit d'abord la sienne. */}
            {info.filieres.length > 1 && (
              <div className="b2-filieres">
                <h2>Choisis ta filière</h2>
                {info.filieres.map((f) => (
                  <a key={f.code} className={`b2-filiere b2-filiere-${f.code}`} href={bacFiliereHref(niveau, f.code)}>
                    <span className="b2-filiere-code" aria-hidden="true">
                      {f.court}
                    </span>
                    <span className="b2-filiere-corps">
                      <strong>
                        {f.label} <em>Ta filière</em>
                      </strong>
                      <span>{f.accroche}</span>
                      <span className="b2-filiere-nb">
                        {matieres.reduce((n, m) => n + nb(m, f.code), 0)} chapitres · {nbSujets(f.code)} sujets nationaux
                      </span>
                    </span>
                    <Icon name="arrow-right" size={20} />
                  </a>
                ))}
              </div>
            )}
          </section>

          {/* Seuls les niveaux publiés : un onglet « Bientôt » est un marqueur de
             site en construction (voir BAC_NIVEAUX). */}
          {niveauxPublies.length > 1 && (
            <nav className="bac-year-tabs" aria-label="Année">
              {niveauxPublies.map((n) => (
                <a key={n.code} href={`/bac/${n.code}`} className={`bac-year-tab${n.code === niveau ? " active" : ""}`} aria-current={n.code === niveau ? "page" : undefined}>
                  {n.label}
                </a>
              ))}
            </nav>
          )}

          {propres.length > 0 && (
            <section className="b2-section">
              <h2>Les matières qui changent avec la filière</h2>
              <p className="b2-intro">Programme, barème et examen national différents en SE et en SGC.</p>
              <div className="b2-grille b2-grille-3">
                {propres.map((m) => (
                  <MatiereCard key={m.slug} m={m} nb={nb} filieres={info.filieres} />
                ))}
              </div>
            </section>
          )}

          <section className="b2-section">
            <h2>{propres.length > 0 ? "Les matières communes" : "Les matières"}</h2>
            {propres.length > 0 && <p className="b2-intro">Le même cours et les mêmes chapitres pour les deux filières.</p>}
            <div className="b2-grille b2-grille-4">
              {communes.map((m) => (
                <MatiereCard key={m.slug} m={m} nb={nb} filieres={info.filieres} />
              ))}
            </div>
          </section>

          {examens.length > 0 && (
            <section className="b2-section" id="examens">
              <h2>Examens nationaux</h2>
              <p className="b2-intro">
                Les sujets de {Math.min(...examens.map((x) => x.de))} à {Math.max(...examens.map((x) => x.a))}, sessions normale
                et de rattrapage, en PDF, avec leur corrigé quand il est disponible.
              </p>
              <ul className="b2-exam-liste">
                {examens.map(({ m, series, de, a }) => (
                  <li key={m.slug}>
                    <a href={`${bacMatiereHref(m)}#examens`}>
                      <PastilleMatiere m={m} size={20} />
                      <span className="b2-exam-nom">
                        <strong>{m.nom}</strong>
                        <span>
                          {de} à {a}
                        </span>
                      </span>
                      <span className="b2-exam-nb">
                        {series.map((serie) => (
                          <span key={serie.filiere.code}>
                            <span className={`b2-code b2-code-${serie.filiere.code}`}>{serie.filiere.court}</span> {serie.nb} sujets
                          </span>
                        ))}
                      </span>
                      <Icon name="chevron-right" size={18} />
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {contenuOuvert("tafem") && (
            <a className="gen-promo" href="/tafem">
              <span className="gen-promo-icon" aria-hidden="true">
                <Icon name="trophy" size={24} />
              </span>
              <span className="gen-promo-text">
                <strong>Après le Bac : préparer le TAFEM</strong>
                <span>Le concours d&apos;accès aux ENCG : méthode par type de question, sujets corrigés et générateur de tests.</span>
              </span>
            </a>
          )}
        </div>
      </div>

      <div dangerouslySetInnerHTML={{ __html: footerHtml() }} />
    </>
  );
}
