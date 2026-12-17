import fs from "node:fs";
import path from "node:path";
import { notFound } from "next/navigation";
import { chromeHtml, footerHtml } from "../../_shared/chrome";
import ChromeInit from "../../_shared/ChromeInit";
import MathScripts from "../../_shared/MathScripts";
import ExamenClient from "../../cours/examen-blanc/ExamenClient";
import { droitOuvert } from "../../../lib/droit";

// Examen blanc de Droit : même page cliente que celui de la Licence
// (app/cours/examen-blanc), sur la banque des cours de Droit en français et en
// arabe (scripts/banque-licence.mjs → public/data/banque-droit/). Ajouté le
// 2026-12-17 ; non indexé, comme celui de la Licence, tant qu'il n'est pas validé.
export const dynamic = "force-static";
export const revalidate = false;

const PATH = "/droit/examen-blanc";

export const metadata = {
  title: "Examen blanc Droit FSJES : un sujet corrigé tiré au hasard",
  description:
    "Choisis ton module de Droit (en français ou en arabe) et tes chapitres, et génère un examen blanc : QCM et exercices tirés des cours, avec la correction et ta note sur 20.",
  alternates: { canonical: PATH },
  robots: { index: false, follow: true },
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
      <MathScripts />
      <ChromeInit />
      <div dangerouslySetInnerHTML={{ __html: chromeHtml({ active: "droit" }) }} />

      <div className="bac-space">
        <div className="bac-wrap">
          <nav className="cd-back" aria-label="Fil d'Ariane">
            <a href="/droit">‹ Cours de Droit</a>
          </nav>

          <section className="bac-hero">
            <h1>Examen blanc Droit</h1>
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
        </div>
      </div>

      <div dangerouslySetInnerHTML={{ __html: footerHtml() }} />
    </>
  );
}
