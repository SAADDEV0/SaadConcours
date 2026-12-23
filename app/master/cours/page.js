import { notFound } from "next/navigation";
import { getAllMaster, getSettings } from "@/lib/store";
import { chromeHtml, footerHtml } from "../../_shared/chrome";
import ChromeInit from "../../_shared/ChromeInit";
import { breadcrumbJsonLd } from "../../_shared/listingSchema";
import JsonLd from "../../_shared/JsonLd";
import ChaineWhatsapp from "../../_shared/ChaineWhatsapp";
import { fitTitle, clampDescription } from "../../_shared/seoText";
import { Icon } from "../../_shared/icons";
import { MASTER_COURS_HREF, masterCoursModule, masterCoursHref, masterCoursIcon, masterCoursVisibles, masterPublic } from "../../../lib/master";

const SITE_URL = "https://www.saadconcours.space";
// Couleur de pastille de chaque carte, dans l'ordre des cours.
const COULEURS = ["sky", "violet", "teal", "orange", "indigo", "gold"];

// Liste des cours de Master. Tant que la section n'est pas lancée (MASTER_LANCE,
// lib/contenusPublies.mjs), la page répond 404 et rien ne la lie.
export const dynamic = "force-static";
export const revalidate = false;

export async function generateMetadata() {
  const liste = masterCoursVisibles(await getAllMaster());
  if (!liste.length) return {};
  const title = fitTitle(["Cours de Master au Maroc : chapitres et exercices corrigés", "Cours de Master"]);
  const description = clampDescription(
    `Cours de Master pour les étudiants des FSJES et des ENCG au Maroc : ${liste.map((c) => c.module.toLowerCase()).join(", ")}. Exercices corrigés, résumés et QCM.`
  );
  const url = `${SITE_URL}${MASTER_COURS_HREF}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, images: ["/opengraph-image"] },
    twitter: { card: "summary_large_image", title, description },
  };
}

export default async function MasterCoursListe() {
  const liste = masterCoursVisibles(await getAllMaster());
  if (!liste.length) notFound();
  const settings = await getSettings().catch(() => null);
  const cartes = liste.map((c) => {
    const { chapitres } = masterCoursModule(c);
    return { c, chapitres, nbExercices: chapitres.reduce((n, x) => n + x.nbExercices, 0), nbQcm: chapitres.reduce((n, x) => n + x.qcm.length, 0) };
  });
  const nbChapitres = cartes.reduce((n, x) => n + x.chapitres.length, 0);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Cours de Master",
    url: `${SITE_URL}${MASTER_COURS_HREF}`,
    itemListElement: liste.map((c, i) => ({ "@type": "ListItem", position: i + 1, url: `${SITE_URL}${masterCoursHref(c)}`, name: c.module })),
  };

  return (
    <>
      <JsonLd data={[jsonLd, breadcrumbJsonLd([{ name: "Cours de Master", path: MASTER_COURS_HREF }])]} />
      <ChromeInit />
      <div dangerouslySetInnerHTML={{ __html: chromeHtml({ active: "master-cours" }) }} />

      <div className="bac-space">
        <div className="bac-wrap">
          <nav className="cd-breadcrumb">
            <a href="/">Accueil</a> <span>/</span> <span>Cours de Master</span>
          </nav>

          <div className="bac-mat-hero">
            <div className="bac-mat-hero-body">
              <div className="bac-eyebrow">Après la licence · FSJES et ENCG</div>
              <h1>Cours de Master</h1>
              <p>
                Des cours complets pour les étudiants de Master au Maroc : chaque chapitre part de ce que tu as vu en Licence, va plus
                loin avec des cas marocains, et se termine par des exercices corrigés, un résumé, un lexique français-anglais et un QCM.
              </p>
              <div className="bac-hero-stats">
                <span className="bac-stat">
                  <strong>{liste.length}</strong> cours
                </span>
                <span className="bac-stat">
                  <strong>{nbChapitres}</strong> chapitres
                </span>
              </div>
              <div className="sp-hero-actions">
                <a className="sp-btn" href="/concours">
                  <Icon name="file-pen" size={18} />
                  Sujets des concours Master
                </a>
              </div>
            </div>
          </div>

          <main className="bac-main">
            <section className="bac-semestre">
              <h2 className="bac-semestre-title">
                <span className="bac-semestre-code">
                  <Icon name="book-open" size={16} />
                </span>
                Les cours
              </h2>
              {/* Même grille de cartes que les cours de Licence (/cours) : une
                 pastille colorée par cours, le titre, la description, les chiffres. */}
              <div className="sp-mod-cards">
                {cartes.map(({ c, chapitres, nbExercices, nbQcm }, i) => (
                  <a key={c.id} className="sp-row sp-row-module sp-row-ic" href={masterCoursHref(c)}>
                    <span className={`ico-badge esp-c-${COULEURS[i % COULEURS.length]}`} aria-hidden="true">
                      <Icon e={masterCoursIcon(c, "📘")} size={18} strokeWidth={2} />
                    </span>
                    <span className="sp-row-main">
                      <span className="sp-row-title">{c.module}</span>
                      <span className="sp-row-desc">{c.description}</span>
                      <span className="sp-row-meta">
                        <span>{masterPublic(c)}</span>
                        <span>{chapitres.length} chapitres</span>
                        {nbExercices > 0 && <span>{nbExercices} exercices corrigés</span>}
                        {nbQcm > 0 && <span>{nbQcm} questions de QCM</span>}
                      </span>
                    </span>
                    <span className="sp-row-chev" aria-hidden="true">
                      ›
                    </span>
                  </a>
                ))}
              </div>
            </section>

            <section className="sp-about">
              <h2>Des cours qui commencent après la Licence</h2>
              <p>
                Une matière n&apos;a qu&apos;un seul cours, utile à plusieurs masters. Le haut de chaque cours donne les chapitres de Licence à
                revoir avant de commencer. Pour les bases, passe par les <a href="/cours">cours de la Licence FSJES</a> ; pour préparer
                l&apos;entrée en Master, par les <a href="/concours">sujets des concours</a>.
              </p>
            </section>

            <ChaineWhatsapp settings={settings} />
          </main>
        </div>
      </div>

      <div dangerouslySetInnerHTML={{ __html: footerHtml() }} />
    </>
  );
}
