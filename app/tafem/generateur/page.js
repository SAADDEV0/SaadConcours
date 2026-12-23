import { chromeHtml, footerHtml } from "../../_shared/chrome";
import ChromeInit from "../../_shared/ChromeInit";
import { breadcrumbJsonLd } from "../../_shared/listingSchema";
import JsonLd from "../../_shared/JsonLd";
import Commentaires from "../../_shared/Commentaires";
import { EPREUVES, typesDe } from "../../../lib/tafem";
import { MODELES } from "../../../lib/tafemProblemes";
import { compterStock } from "../../../lib/tafemTirage";
import { SUJETS, lireBanque, lireTextes, manquantesDe } from "../../../lib/tafemDonnees";
import TafemClient from "./TafemClient";

// Générateur de tests TAFEM : page prérendue, tirage et correction dans le
// navigateur (données statiques /data/tafem/), aucun appel au Worker.
export const dynamic = "force-static";
export const revalidate = false;

const PATH = "/tafem/generateur";
const TITRE = "Générateur TAFEM : test blanc et entraînement par épreuve";
const DESCRIPTION = "Génère un test TAFEM : linguistique, problèmes, culture générale, mémorisation ou test complet. Barème +3/−1, chrono et méthode à chaque question.";

export const metadata = {
  title: TITRE,
  description: DESCRIPTION,
  alternates: { canonical: PATH },
  openGraph: { title: TITRE, description: DESCRIPTION, url: PATH },
  twitter: { card: "summary_large_image", title: TITRE, description: DESCRIPTION },
};

export default function GenerateurTafemPage() {
  const banque = lireBanque();
  const textes = lireTextes();
  // Questions différentes en réserve par type (hors problèmes à nombres variables).
  const stock = compterStock([...banque, ...textes.flatMap((t) => t.questions)]);
  const total = Object.values(stock).reduce((n, s) => n + s.tout, 0);

  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "TAFEM", path: "/tafem" }, { name: "Générateur", path: PATH }])} />
      <ChromeInit />
      <div dangerouslySetInnerHTML={{ __html: chromeHtml({ active: "tafem-generateur" }) }} />

      <div className="bac-space">
        <div className="bac-wrap">
          <nav className="cd-back" aria-label="Fil d'Ariane">
            <a href="/tafem">‹ TAFEM</a>
          </nav>

          <section className="bac-hero">
            <h1>Générateur de tests TAFEM</h1>
            <p>
              Choisis une épreuve, par exemple la linguistique, et les types de questions à travailler. Ou lance un test complet dans
              les conditions du concours. Chaque correction donne l&apos;explication et la méthode.
            </p>
            <div className="bac-hero-stats">
              <span className="bac-stat">
                <strong>{total}</strong> questions différentes
              </span>
              <span className="bac-stat">
                <strong>{MODELES.length}</strong> modèles de problèmes à nombres variables
              </span>
              <span className="bac-stat">
                <strong>{textes.length}</strong> textes de mémorisation
              </span>
            </div>
          </section>

          <TafemClient stock={stock} annees={SUJETS.map((s) => s.annee)} manquantes={Object.fromEntries(SUJETS.map((s) => [s.annee, manquantesDe(s.annee)]))} />

          <section className="cd-card tf-prose">
            <h2>Comment s&apos;en servir</h2>
            <ol>
              <li>
                <strong>Apprendre un type.</strong> Choisis une épreuve, coche un seul type et demande la correction après chaque
                question. Lis d&apos;abord sa fiche de méthode.
              </li>
              <li>
                <strong>Prendre le rythme.</strong> Refais une épreuve entière avec le chrono : 30 questions de linguistique ou de
                culture en 20 minutes, 20 problèmes en 50 minutes.
              </li>
              <li>
                <strong>Se mettre en condition.</strong> Lance le test complet une fois par semaine : 100 questions, 2 heures, sans
                retour en arrière. Note ton score sur 300 et le type le plus faible.
              </li>
            </ol>
            <h2>D&apos;où viennent les questions</h2>
            <p>
              Des sujets de {[...SUJETS].map((s) => s.annee).sort().join(", ")}, avec leur année et leur numéro, et de questions
              inédites écrites sur les mêmes types. Les problèmes marqués « nombres variables » changent de valeurs à chaque tirage.
              Les textes de mémorisation sont tous écrits par nous. Ceux des vrais sujets reprennent les faits que les questions
              demandent ; dans les autres, les personnages et les chiffres sont inventés.
            </p>
            <h2>Les fiches de méthode</h2>
            <ul>
              {EPREUVES.map((e) => (
                <li key={e.key}>
                  <a href={`/tafem/${e.slug}`}>{e.label}</a> : {typesDe(e.key).map((t) => t.label.toLowerCase()).join(", ")}.
                </li>
              ))}
            </ul>
          </section>

          <Commentaires type="tafem" />
        </div>
      </div>

      <div dangerouslySetInnerHTML={{ __html: footerHtml() }} />
    </>
  );
}
