import { notFound } from "next/navigation";
import { chromeHtml, footerHtml } from "../../_shared/chrome";
import ChromeInit from "../../_shared/ChromeInit";
import { BAC_NIVEAUX, BAC_GROUPES, bacNiveauInfo, bacMatieres, bacMatiereHref, bacFiliereHref, bacChapitresFiliere, bacTextDir } from "../../../lib/bacProgramme";
import { breadcrumbJsonLd, collectionJsonLd } from "../../_shared/listingSchema";
import JsonLd from "../../_shared/JsonLd";
import { clampDescription } from "../../_shared/seoText";
import { Icon } from "../../_shared/icons";
import { contenuOuvert } from "../../../lib/espaces";
import { getBacMatiereEffectif } from "../../../lib/bacContenuEffectif";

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

function MatiereCard({ m, nb }) {
  return (
    <a className="bac-mat-card" href={bacMatiereHref(m)}>
      <span className="bac-mat-body">
        <span className="bac-mat-name" {...bacTextDir(m)}>
          {m.nom}
        </span>
        <span className="bac-mat-desc" {...bacTextDir(m)}>
          {m.description}
        </span>
        <span className="bac-mat-meta">
          {m.plans ? (
            <span>
              {nb(m, "se")} chapitres en SE · {nb(m, "sgc")} en SGC
            </span>
          ) : (
            <span>{m.chapitres.length} chapitres · commun SE et SGC</span>
          )}
          {m.examen && <span className="bac-badge">{m.examen.badge}</span>}
        </span>
      </span>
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

      <div className="bac-space">
        <div className="bac-wrap">

          <section className="bac-hero">
            <h1>Cours {info.label} Sciences Économiques & Gestion</h1>
            <p>Chaque matière est découpée en chapitres, comme en classe. Pour chaque chapitre : le cours, des exercices, un résumé et un QCM, et pour les matières de l'examen national, les sujets des sessions précédentes.</p>
            <div className="bac-hero-stats">
              <span className="bac-stat">
                <strong>{matieres.length}</strong> matières
              </span>
              <span className="bac-stat">
                <strong>{totalChapitres}</strong> chapitres
              </span>
              <span className="bac-stat">
                <strong>{info.filieres.length}</strong> filière{info.filieres.length > 1 ? "s" : ""}
              </span>
            </div>
          </section>

          {/* Seuls les niveaux publiés : un onglet « Bientôt » est un marqueur de
             site en construction (voir BAC_NIVEAUX). */}
          {niveauxPublies.length > 1 && (
            <div className="bac-year-tabs" role="tablist" aria-label="Année">
              {niveauxPublies.map((n) => (
                <a key={n.code} href={`/bac/${n.code}`} className={`bac-year-tab${n.code === niveau ? " active" : ""}`} role="tab" aria-selected={n.code === niveau}>
                  {n.label}
                </a>
              ))}
            </div>
          )}

          {/* La 2ème Bac se divise en deux filières : on choisit d'abord la sienne. */}
          {info.filieres.length > 1 && (
            <section className="bac-group">
              <h2 className="bac-section-title">Choisis ta filière</h2>
              <div className="bac-mat-grid bac-fil-grid">
                {info.filieres.map((f) => (
                  <a key={f.code} className="bac-mat-card bac-fil-card" href={bacFiliereHref(niveau, f.code)}>
                    <span className="bac-mat-body">
                      <span className="bac-nat-fil">{f.court}</span>
                      <span className="bac-mat-name">{f.label}</span>
                      <span className="bac-mat-desc">{f.presentation}</span>
                      <span className="bac-mat-meta">
                        <span>
                          {matieres.length} matières · {matieres.reduce((n, m) => n + nb(m, f.code), 0)} chapitres
                        </span>
                      </span>
                    </span>
                  </a>
                ))}
              </div>
            </section>
          )}

          {BAC_GROUPES.map((g) => {
            const list = matieres.filter((m) => m.groupe === g.code);
            if (!list.length) return null;
            return (
              <section key={g.code} className="bac-group">
                <h2 className="bac-section-title">{g.label}</h2>
                <div className="bac-mat-grid">
                  {list.map((m) => (
                    <MatiereCard key={m.slug} m={m} nb={nb} />
                  ))}
                </div>
              </section>
            );
          })}

          {contenuOuvert("tafem") && (
            <a className="gen-promo" href="/tafem" style={{ marginTop: 28 }}>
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
