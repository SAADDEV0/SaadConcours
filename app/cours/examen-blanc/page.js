import fs from "node:fs";
import path from "node:path";
import { chromeHtml, footerHtml } from "../../_shared/chrome";
import ChromeInit from "../../_shared/ChromeInit";
import MathScripts from "../../_shared/MathScripts";
import GuideHub from "../../_shared/GuideHub";
import ExamenModules from "../../_shared/ExamenModules";
import JsonLd from "../../_shared/JsonLd";
import { breadcrumbJsonLd } from "../../_shared/listingSchema";
import ExamenClient from "./ExamenClient";

// Examen blanc Licence : l'étudiant choisit un module et ses chapitres, et la
// page tire au hasard des QCM et des exercices corrigés de ce cours (banque
// construite par scripts/banque-licence.mjs, public/data/banque-licence/).
// Tout se passe dans le navigateur : page prérendue, sans Worker.
//
// 2026-12-17 : testée sur Comptabilité générale 1 et Microéconomie 1, puis
// ouverte à tous les modules de cours.json. Ouverte à Google le 2027-01-01, avec
// un guide (lib/guidesHubs.js) et la liste des modules dans le HTML.
export const dynamic = "force-static";
export const revalidate = false;

const PATH = "/cours/examen-blanc";

const TITRE = "Examen blanc FSJES S1 à S6 : QCM et exercices corrigés";
const DESCRIPTION = "Choisis ton module et tes chapitres : examen blanc de Licence FSJES tiré au hasard, QCM et exercices corrigés, note sur 20 et chapitres à revoir.";

export const metadata = {
  title: TITRE,
  description: DESCRIPTION,
  alternates: { canonical: PATH },
  openGraph: { title: TITRE, description: DESCRIPTION, url: PATH, images: ["/opengraph-image"] },
};

function lireIndex() {
  try {
    return JSON.parse(fs.readFileSync(path.join(process.cwd(), "public/data/banque-licence/index.json"), "utf8"));
  } catch {
    return { modules: [], questions: 0 };
  }
}

export default function ExamenBlancPage() {
  const { modules, questions } = lireIndex();

  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Cours FSJES", path: "/cours" }, { name: "Examen blanc", path: PATH }])} />
      <MathScripts />
      <ChromeInit />
      <div dangerouslySetInnerHTML={{ __html: chromeHtml({ active: "cours" }) }} />

      <div className="bac-space">
        <div className="bac-wrap">
          <nav className="cd-back" aria-label="Fil d'Ariane">
            <a href="/cours">‹ Cours FSJES</a>
          </nav>

          <section className="bac-hero">
            <h1>Examen blanc FSJES, Licence Économie et Gestion</h1>
            <p>
              Choisis ton module et le programme de ton examen (partiel ou final) : la page tire au hasard des QCM et des
              exercices corrigés du cours, et te donne ta note sur 20 avec les chapitres à revoir.
            </p>
            <div className="bac-hero-stats">
              <span className="bac-stat">
                <strong>{modules.length}</strong> modules, du S1 au S6
              </span>
              <span className="bac-stat">
                <strong>{(questions || 0).toLocaleString("fr-FR")}</strong> questions corrigées
              </span>
            </div>
          </section>

          <ExamenClient modules={modules} />

          <GuideHub path={PATH} />
          <ExamenModules modules={modules} />
        </div>
      </div>

      <div dangerouslySetInnerHTML={{ __html: footerHtml() }} />
    </>
  );
}
