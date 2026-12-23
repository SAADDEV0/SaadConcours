import { chromeHtml, footerHtml } from "../_shared/chrome";
import ChromeInit from "../_shared/ChromeInit";
import JsonLd from "../_shared/JsonLd";
import { breadcrumbJsonLd, collectionJsonLd } from "../_shared/listingSchema";
import { clampDescription } from "../_shared/seoText";
import { bacNiveauInfo, bacMatieres, bacMatiereHref, bacChapitresFiliere, bacFiliere, bacFiliereHref, bacTextDir } from "../../lib/bacProgramme";
import { bacNationauxMatiere } from "../../lib/bacNationaux";
import { getBacMatiereEffectif } from "../../lib/bacContenuEffectif";
import { Icon } from "../_shared/icons";
import { RetenirFiliere } from "./BacFiliereChoix";
import { Bareme, Chiffres, Partie, PastilleMatiere, pluriel } from "./BacUi";
import { bacMatStyle } from "../_shared/categoryStyle";

// Page d'une filière du 2ème Bac (/bac/2bac/sciences-economiques et
// /bac/2bac/sciences-gestion-comptable) : son programme, matière par matière,
// dans l'ordre et avec le barème de son cadre de référence. Les chapitres
// communs aux deux filières mènent à la même page de cours.

const NIVEAU = "2bac";

function descriptionDe(f) {
  return clampDescription(
    f.code === "se"
      ? "2ème Bac Sciences Économiques : programme de chaque matière, barème du national, cours, exercices corrigés, QCM et sujets d'examen SE."
      : "2ème Bac Sciences de Gestion Comptable : programme de chaque matière, barème du national, cours, exercices corrigés et sujets SGC.",
  );
}

export function metadataFiliere(code) {
  const f = bacFiliere(NIVEAU, code);
  return {
    title: `2ème Bac ${f.label} (${f.court}) : cours et examens`,
    description: descriptionDe(f),
    alternates: { canonical: bacFiliereHref(NIVEAU, code) },
  };
}

export default async function BacFilierePage({ code }) {
  const niv = bacNiveauInfo(NIVEAU);
  const f = bacFiliere(NIVEAU, code);
  const autre = niv.filieres.find((x) => x.code !== code);
  const matieres = await Promise.all(
    bacMatieres(NIVEAU).map(async (m) => ({
      m,
      contenu: await getBacMatiereEffectif(NIVEAU, m.slug),
      sujets: bacNationauxMatiere(NIVEAU, m.slug).filter((e) => e.filiere === code || e.filiere === "commun").length,
    })),
  );
  const propres = matieres.filter(({ m }) => m.plans);
  const communes = matieres.filter(({ m }) => !m.plans);
  const nbChapitres = matieres.reduce((n, { m, contenu }) => n + bacChapitresFiliere(m, code).filter((c) => contenu[c.slug]).length, 0);
  const nbSujets = matieres.reduce((n, x) => n + x.sujets, 0);

  return (
    <>
      <JsonLd
        data={[
          collectionJsonLd({
            name: `2ème Bac ${f.label}`,
            description: descriptionDe(f),
            path: bacFiliereHref(NIVEAU, code),
            items: matieres.map(({ m }) => ({ name: m.nom, path: bacMatiereHref(m) })),
          }),
          breadcrumbJsonLd([
            { name: `Cours Bac · ${niv.label}`, path: `/bac/${NIVEAU}` },
            { name: f.label, path: bacFiliereHref(NIVEAU, code) },
          ]),
        ]}
      />
      <ChromeInit />
      <RetenirFiliere code={code} />
      <div dangerouslySetInnerHTML={{ __html: chromeHtml({ active: "bac" }) }} />

      <div className="bac-space b2">
        <div className="bac-wrap">
          <nav className="cd-breadcrumb" aria-label="Fil d'Ariane">
            <a href="/">Accueil</a> <span>/</span> <a href={`/bac/${NIVEAU}`}>Cours Bac · {niv.label}</a> <span>/</span> <span>{f.court}</span>
          </nav>

          <section className="b2-hero">
            <div className="b2-hero-texte">
              <div className="b2-hero-titre">
                <span className={`b2-filiere-code b2-filiere-code-${code}`} aria-hidden="true">
                  {f.court}
                </span>
                <h1>2ème Bac {f.label}</h1>
              </div>
              <p>{f.presentation}</p>
            </div>
            <div className="b2-panneau">
              <nav className="b2-choix" aria-label="Filière">
                {niv.filieres.map((x) => (
                  <a key={x.code} href={bacFiliereHref(NIVEAU, x.code)} className={`b2-choix-btn${x.code === code ? " active" : ""}`} aria-current={x.code === code ? "page" : undefined}>
                    <strong>{x.court}</strong>
                    <span>{x.label}</span>
                  </a>
                ))}
              </nav>
              <Chiffres
                items={[
                  [matieres.length, "matières"],
                  [nbChapitres, "chapitres"],
                  [nbSujets, "sujets nationaux"],
                ]}
              />
            </div>
          </section>

          <section className="b2-section">
            <h2>Les matières propres à la filière {f.court}</h2>
            <p className="b2-intro">
              Ces trois matières ont un programme et un examen national différents de ceux de la filière {autre.label}. Le
              barème est celui du cadre de référence de l&apos;examen national, sur 20.
            </p>
            {propres.map(({ m, contenu, sujets }) => (
              <article key={m.slug} className={`b2-programme esp-c-${bacMatStyle(m.slug).couleur}`} id={m.slug}>
                <header className="b2-programme-tete">
                  <PastilleMatiere m={m} />
                  <div>
                    <h3>
                      <a href={bacMatiereHref(m)}>{m.nom}</a>
                    </h3>
                    <span>{bacChapitresFiliere(m, code).length} chapitres</span>
                  </div>
                  {sujets > 0 && (
                    <a className="b2-lien" href={`${bacMatiereHref(m)}#examens`}>
                      <Icon name="file-pen" size={17} /> {sujets} sujets nationaux
                    </a>
                  )}
                </header>
                <Bareme parties={m.plans[code]} titre={`Barème du national ${f.court}, sur 20`} ancre={(p) => `#${m.slug}-${p.numero}`} />
                {m.plans[code].map((p) => (
                  <Partie
                    key={p.numero}
                    m={m}
                    id={`${m.slug}-${p.numero}`}
                    surtitre={`Partie ${p.numero}`}
                    titre={p.titre}
                    note={p.points}
                    avec={p.avec}
                    chapitres={p.chapitres}
                    contenu={contenu}
                    propre={(c) => !c.filieres.includes(autre.code) && `${f.court} seulement`}
                    Titre="h4"
                  />
                ))}
              </article>
            ))}
          </section>

          <section className="b2-section">
            <h2>Les matières communes aux deux filières</h2>
            <div className="b2-grille b2-grille-4">
              {communes.map(({ m, contenu, sujets }) => (
                <a key={m.slug} className="b2-mat" href={bacMatiereHref(m)}>
                  <span className="b2-mat-tete">
                    <PastilleMatiere m={m} />
                    <span className="b2-mat-nom" {...bacTextDir(m)}>
                      {m.nom}
                    </span>
                  </span>
                  <span className="b2-mat-desc" {...bacTextDir(m)}>
                    {m.description}
                  </span>
                  <span className="b2-mat-pied">
                    {pluriel(m.chapitres.filter((c) => contenu[c.slug]).length, "chapitre")}
                    {sujets > 0 && ` · ${sujets} sujets nationaux`}
                  </span>
                </a>
              ))}
            </div>
          </section>

          <a className="gen-promo" href={bacFiliereHref(NIVEAU, autre.code)}>
            <span className="gen-promo-icon" aria-hidden="true">
              <Icon name="book-open" size={24} />
            </span>
            <span className="gen-promo-text">
              <strong>Tu es en {autre.label} ?</strong>
              <span>Ouvre le programme de ta filière : les parties, les barèmes et les sujets ne sont pas les mêmes.</span>
            </span>
          </a>
        </div>
      </div>

      <div dangerouslySetInnerHTML={{ __html: footerHtml() }} />
    </>
  );
}
