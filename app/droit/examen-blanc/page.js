import fs from "node:fs";
import path from "node:path";
import { notFound } from "next/navigation";
import { chromeHtml, footerHtml } from "../../_shared/chrome";
import ChromeInit from "../../_shared/ChromeInit";
import MathScripts from "../../_shared/MathScripts";
import GuideHub from "../../_shared/GuideHub";
import ExamenModules from "../../_shared/ExamenModules";
import JsonLd from "../../_shared/JsonLd";
import { breadcrumbJsonLd } from "../../_shared/listingSchema";
import ExamenClient from "../../cours/examen-blanc/ExamenClient";
import { droitOuvert } from "../../../lib/droit";

// Examen blanc de Droit : même page cliente que celui de la Licence
// (app/cours/examen-blanc), sur la banque des cours de Droit en français et en
// arabe (scripts/banque-licence.mjs → public/data/banque-droit/). Ajouté le
// 2026-12-17, ouvert à Google le 2027-01-01 avec son propre guide (lib/guidesHubs.js).
export const dynamic = "force-static";
export const revalidate = false;

const PATH = "/droit/examen-blanc";

const TITRE = "Examen blanc Droit FSJES S1 à S6 : QCM et cas corrigés";
const DESCRIPTION = "Examen blanc de Droit, en français ou en arabe : choisis ton module et tes chapitres, QCM et exercices corrigés, note sur 20 et chapitres à revoir.";

export const metadata = {
  title: TITRE,
  description: DESCRIPTION,
  alternates: { canonical: PATH },
  openGraph: { title: TITRE, description: DESCRIPTION, url: PATH, images: ["/opengraph-image"] },
};

function lireIndex() {
  try {
    return JSON.parse(fs.readFileSync(path.join(process.cwd(), "public/data/banque-droit/index.json"), "utf8"));
  } catch {
    return { modules: [], questions: 0 };
  }
}

export default function DroitExamenBlancPage() {
  const { modules, questions } = lireIndex();
  if (!droitOuvert() || !modules.length) notFound();

  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Cours de Droit", path: "/droit" }, { name: "Examen blanc", path: PATH }])} />
      <MathScripts />
      <ChromeInit />
      <div dangerouslySetInnerHTML={{ __html: chromeHtml({ active: "droit" }) }} />

      <div className="bac-space">
        <div className="bac-wrap">
          <nav className="cd-back" aria-label="Fil d'Ariane">
            <a href="/droit">‹ Cours de Droit</a>
          </nav>

          <section className="bac-hero">
            <h1>Examen blanc Droit FSJES, en français et en arabe</h1>
            <p>
              Choisis ton module, en français ou en arabe, et le programme de ton examen (partiel ou final) : la page tire au hasard des QCM et
              des exercices corrigés du cours, et te donne ta note sur 20 avec les chapitres à revoir.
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

          <ExamenClient modules={modules} espace="droit" />

          <GuideHub path={PATH} />
          <ExamenModules modules={modules} />
        </div>
      </div>

      <div dangerouslySetInnerHTML={{ __html: footerHtml() }} />
    </>
  );
}
