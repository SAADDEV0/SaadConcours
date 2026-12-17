import fs from "node:fs";
import path from "node:path";
import { notFound } from "next/navigation";
import { chromeHtml, footerHtml } from "../../../_shared/chrome";
import ChromeInit from "../../../_shared/ChromeInit";
import MathScripts from "../../../_shared/MathScripts";
import ExamenClient from "../../../cours/examen-blanc/ExamenClient";
import { PREPA_OPTIONS, prepaOption, prepaOptionHref, prepaOptionOuverte } from "../../../../lib/prepa";

// Examen blanc d'une option de la prépa (ECT ou ECS, jamais mélangées) : même
// page cliente que celui de la Licence (app/cours/examen-blanc), sur la banque
// de l'option (scripts/banque-licence.mjs → public/data/banque-prepa-<option>/).
// Ajouté le 2026-12-17 ; non indexé, comme celui de la Licence.
export const dynamic = "force-static";
export const revalidate = false;
export const dynamicParams = false;

function lireIndex(code) {
  try {
    return JSON.parse(fs.readFileSync(path.join(process.cwd(), `public/data/banque-prepa-${code}/index.json`), "utf8"));
  } catch {
    return { modules: [], questions: 0 };
  }
}

// Une option n'a d'examen blanc qu'ouverte et avec au moins un cours dans sa banque.
const ouverte = (code) => Boolean(prepaOption(code)) && prepaOptionOuverte(code) && lireIndex(code).modules.length > 0;

export function generateStaticParams() {
  return PREPA_OPTIONS.filter((o) => ouverte(o.code)).map((o) => ({ option: o.code }));
}

export async function generateMetadata(props) {
  const { option } = await props.params;
  const o = prepaOption(option);
  if (!o) return {};
  return {
    title: `Examen blanc Prépa ${o.court} : un sujet corrigé tiré au hasard`,
    description: `Choisis ton cours de prépa ${o.court} et tes chapitres, et génère un examen blanc : QCM et exercices tirés des cours, avec la correction et ta note sur 20.`,
    alternates: { canonical: `${prepaOptionHref(o.code)}/examen-blanc` },
    robots: { index: false, follow: true },
  };
}

export default async function PrepaExamenBlancPage(props) {
  const { option } = await props.params;
  const o = prepaOption(option);
  if (!o || !ouverte(o.code)) notFound();
  const { modules, questions } = lireIndex(o.code);

  return (
    <>
      <MathScripts />
      <ChromeInit />
      <div dangerouslySetInnerHTML={{ __html: chromeHtml({ active: `prepa-${o.code}` }) }} />

      <div className="bac-space">
        <div className="bac-wrap">
          <nav className="cd-back" aria-label="Fil d'Ariane">
            <a href={prepaOptionHref(o.code)}>‹ Cours de prépa {o.court}</a>
          </nav>

          <section className="bac-hero">
            <h1>Examen blanc Prépa {o.court}</h1>
            <p>
              Choisis ton cours et le programme de ton devoir (quelques chapitres ou tout le cours) : la page tire au hasard des QCM et des
              exercices corrigés du cours, et te donne ta note sur 20 avec les chapitres à revoir.
            </p>
            <div className="bac-hero-stats">
              <span className="bac-stat">
                <strong>{modules.length}</strong> cours
              </span>
              <span className="bac-stat">
                <strong>{(questions || 0).toLocaleString("fr-FR")}</strong> questions corrigées
              </span>
            </div>
          </section>

          <ExamenClient modules={modules} espace={`prepa-${o.code}`} />
        </div>
      </div>

      <div dangerouslySetInnerHTML={{ __html: footerHtml() }} />
    </>
  );
}
