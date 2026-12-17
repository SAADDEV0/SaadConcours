import fs from "node:fs";
import path from "node:path";
import { chromeHtml, footerHtml } from "../../_shared/chrome";
import ChromeInit from "../../_shared/ChromeInit";
import MathScripts from "../../_shared/MathScripts";
import GenerateurClient from "./GenerateurClient";

// Générateur de concours : l'étudiant choisit des modules, et la page tire au
// hasard des questions de vrais sujets (banque construite par
// scripts/banque-questions.mjs, public/data/banque/). Tout se passe dans le
// navigateur : page prérendue, servie depuis les assets, sans Worker.
//
// Phase de test (2026-12-15) : tous les modules de la banque, page non indexée
// et absente des menus tant qu'elle n'est pas validée.
export const dynamic = "force-static";
export const revalidate = false;

const PATH = "/concours/generateur";

export const metadata = {
  title: "Générateur de concours : un sujet au hasard tiré des vrais concours",
  description:
    "Choisis tes modules et génère un concours d'entraînement : des questions tirées au hasard des vrais sujets de Master, avec leur correction.",
  alternates: { canonical: PATH },
  robots: { index: false, follow: true },
};

function lireIndex() {
  try {
    return JSON.parse(fs.readFileSync(path.join(process.cwd(), "public/data/banque/index.json"), "utf8"));
  } catch {
    return { modules: [] };
  }
}

export default function GenerateurPage() {
  const index = lireIndex();
  // Tous les modules sont listés ; ceux qui n'ont pas encore assez de questions
  // sont montrés « bientôt » (actif: false) sans pouvoir être choisis.
  const modules = index.modules;
  const total = index.questions || 0;
  const sujets = index.sujets || 0;

  return (
    <>
      <MathScripts />
      <ChromeInit />
      <div dangerouslySetInnerHTML={{ __html: chromeHtml({ active: "concours-generateur" }) }} />

      <div className="bac-space">
        <div className="bac-wrap">
          <nav className="cd-back" aria-label="Fil d'Ariane">
            <a href="/concours">‹ Sujets de Master</a>
          </nav>

          <section className="bac-hero">
            <h1>Générateur de concours</h1>
            <p>
              Choisis tes modules : la page tire au hasard des questions des vrais concours (Master, Licence
              d&apos;excellence, CNAEM) et en fait un sujet d&apos;entraînement, avec la correction de chaque question.
            </p>
            <div className="bac-hero-stats">
              <span className="bac-stat">
                <strong>{total.toLocaleString("fr-FR")}</strong> questions
              </span>
              {sujets > 0 && (
                <span className="bac-stat">
                  tirées de <strong>{sujets}</strong> sujets réels
                </span>
              )}
              <span className="bac-stat">
                <strong>{modules.filter((m) => m.actif).length}</strong> modules
              </span>
            </div>
          </section>

          <GenerateurClient modules={modules} />
        </div>
      </div>

      <div dangerouslySetInnerHTML={{ __html: footerHtml() }} />
    </>
  );
}
