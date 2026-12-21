import { getPublicConcours, getAllCours, getAllDroit } from "@/lib/store";
import { droitOuvert, isDroitPublie } from "../../lib/droit";
import { licenceSemestreLabel } from "../../lib/coursTaxonomy";

// Titres des PDF téléchargeables, pour « Les plus téléchargés cette semaine »
// (app/_shared/topPdf.js) : « kind:id » → [titre, sous-titre, lien]. Calculé
// au build (fichier statique, aucune lecture au Worker) ; seuls les contenus
// publiés y sont, donc un sujet retiré disparaît aussi du classement.
export const dynamic = "force-static";
export const revalidate = false;

export async function GET() {
  const [concours, cours, droit] = await Promise.all([
    getPublicConcours().catch(() => []),
    getAllCours().catch(() => []),
    droitOuvert() ? getAllDroit().catch(() => []) : [],
  ]);
  const titres = {};
  for (const c of concours) {
    const master = c.master_fr || c.master_reel || c.filiere || "Sujet de concours";
    const annee = /\d/.test(c.annee || "") ? c.annee : "";
    titres[`concours:${c.id}`] = [master, ["Sujet", c.etablissement, annee].filter(Boolean).join(" · "), `/concours/${encodeURIComponent(c.id)}`];
  }
  for (const c of cours.filter((x) => x.available)) {
    titres[`cours:${c.id}`] = [c.module || c.title, ["Cours", c.semestre && licenceSemestreLabel(c.semestre)].filter(Boolean).join(" · "), `/cours/${encodeURIComponent(c.id)}`];
  }
  for (const c of droit.filter(isDroitPublie)) {
    titres[`cours:${c.id}`] = [c.module || c.title, ["Cours de droit", c.semestre].filter(Boolean).join(" · "), `/droit/${encodeURIComponent(c.id)}`];
  }
  return Response.json(titres);
}
