import { chromeHtml, footerHtml } from "../_shared/chrome";
import ChromeInit from "../_shared/ChromeInit";
import JsonLd from "../_shared/JsonLd";
import { breadcrumbJsonLd, collectionJsonLd } from "../_shared/listingSchema";
import { clampDescription } from "../_shared/seoText";
import { BAC_GROUPES, bacNiveauInfo, bacMatieres, bacMatiereHref, bacChapitreHref, bacChapitresFiliere, bacFiliere, bacFiliereHref, bacTextDir } from "../../lib/bacProgramme";
import { bacNationauxMatiere } from "../../lib/bacNationaux";
import { getBacMatiereEffectif } from "../../lib/bacContenuEffectif";
import { Icon } from "../_shared/icons";
import { RetenirFiliere } from "./BacFiliereChoix";

// Page d'une filière du 2ème Bac (/bac/2bac/sciences-economiques et
// /bac/2bac/sciences-gestion-comptable) : son programme, matière par matière,
// dans l'ordre et avec le barème de son cadre de référence. Les chapitres
// communs aux deux filières mènent à la même page de cours.

const NIVEAU = "2bac";

const points = (n) => `${String(n).replace(".", ",")} point${n >= 2 ? "s" : ""}`;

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

function LigneChapitre({ m, c, numero, redige, autre }) {
  const corps = (
    <>
      <span className="bac-chap-num">{numero}</span>
      <span className="bac-chap-title">{c.titre}</span>
      {!c.filieres.includes(autre.code) && <span className="bac-badge">Propre à la filière</span>}
    </>
  );
  return redige ? (
    <a className="bac-chap-row" href={bacChapitreHref(m, c)}>
      {corps}
    </a>
  ) : (
    <div className="bac-chap-row">{corps}</div>
  );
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

      <div className="bac-space">
        <div className="bac-wrap">
          <nav className="cd-breadcrumb">
            <a href="/">Accueil</a> <span>/</span> <a href={`/bac/${NIVEAU}`}>Cours Bac · {niv.label}</a> <span>/</span> <span>{f.court}</span>
          </nav>

          <div className="bac-mat-hero">
            <div className="bac-mat-hero-body">
              <div className="bac-eyebrow">
                {niv.label} · Filière {f.court}
              </div>
              <h1>2ème Bac {f.label}</h1>
              <p>{f.presentation}</p>
              <div className="bac-hero-stats">
                <span className="bac-stat">
                  <strong>{matieres.length}</strong> matières
                </span>
                <span className="bac-stat">
                  <strong>{nbChapitres}</strong> chapitres rédigés
                </span>
                <span className="bac-stat">
                  <strong>{nbSujets}</strong> sujets nationaux
                </span>
              </div>
            </div>
          </div>

          <nav className="bac-year-tabs" aria-label="Filière">
            {niv.filieres.map((x) => (
              <a key={x.code} href={bacFiliereHref(NIVEAU, x.code)} className={`bac-year-tab${x.code === code ? " active" : ""}`} aria-current={x.code === code ? "page" : undefined}>
                {x.label}
              </a>
            ))}
          </nav>

          <section className="bac-group">
            <h2 className="bac-section-title">Les matières propres à la filière {f.court}</h2>
            <p className="bac-nat-note">
              Ces trois matières ont un programme et un examen national différents de ceux de la filière {autre.label}. Le
              barème indiqué est celui du cadre de référence de l&apos;examen national, sur 20 ; la présentation de la copie
              compte pour un demi-point.
            </p>
            {propres.map(({ m, contenu, sujets }) => (
              <article key={m.slug} className="bac-fil-mat" id={m.slug}>
                <div className="bac-fil-mat-head">
                  <h3>
                    <a href={bacMatiereHref(m)}>{m.nom}</a>
                  </h3>
                  <span className="bac-mat-meta">
                    <span>{bacChapitresFiliere(m, code).length} chapitres</span>
                    <span className="bac-dot">·</span>
                    <a href={`${bacMatiereHref(m)}#examens`}>{sujets} sujets nationaux {f.court}</a>
                  </span>
                </div>
                {m.plans[code].map((p) => (
                  <div key={p.numero} className="bac-unite">
                    <div className="bac-unite-head">
                      <span className="bac-unite-num">
                        Partie {p.numero}
                        {p.points && ` · ${points(p.points)}${p.avec ? ` (${p.avec})` : ""}`}
                      </span>
                      <h4>{p.titre}</h4>
                    </div>
                    <ol className="bac-chap-list">
                      {p.chapitres.map((c) => (
                        <li key={c.slug}>
                          <LigneChapitre m={m} c={c} numero={c.numero} redige={Boolean(contenu[c.slug])} autre={autre} />
                        </li>
                      ))}
                    </ol>
                  </div>
                ))}
              </article>
            ))}
          </section>

          <section className="bac-group">
            <h2 className="bac-section-title">Les matières communes aux deux filières</h2>
            <div className="bac-mat-grid">
              {communes.map(({ m, sujets }) => (
                <a key={m.slug} className="bac-mat-card" href={bacMatiereHref(m)}>
                  <span className="bac-mat-body">
                    <span className="bac-mat-name" {...bacTextDir(m)}>
                      {m.nom}
                    </span>
                    <span className="bac-mat-desc" {...bacTextDir(m)}>
                      {m.description}
                    </span>
                    <span className="bac-mat-meta">
                      <span>{m.chapitres.length} chapitres</span>
                      <span className="bac-dot">·</span>
                      <span>{sujets > 0 ? `${sujets} sujets nationaux` : BAC_GROUPES.find((g) => g.code === m.groupe)?.label}</span>
                    </span>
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
