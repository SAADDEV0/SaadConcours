import { marked } from "marked";
import { renderMarkdownWithMath } from "./mathMarkdown";
import { slugifyTitre } from "../../lib/fsjesChapitres";

const ENTITES = { "&amp;": "&", "&#39;": "'", "&quot;": '"', "&lt;": "<", "&gt;": ">" };

// Ancres sur les <h2> du cours : sommaire du chapitre, liens « Aller à » de
// Google, et plan détaillé de la page du module (PlanDetaille.js). Une seule
// fonction pour les trois : une ancre calculée ailleurs ne tomberait plus juste.
export function avecAncres(html) {
  const sommaire = [];
  const vus = new Set();
  const out = html.replace(/<h2>([\s\S]*?)<\/h2>/g, (m, inner) => {
    const texte = inner
      .replace(/<[^>]+>/g, "")
      .replace(/&(amp|#39|quot|lt|gt);/g, (e) => ENTITES[e])
      .trim();
    let ancre = slugifyTitre(texte) || `section-${sommaire.length + 1}`;
    while (vus.has(ancre)) ancre = `${ancre}-${sommaire.length + 1}`;
    vus.add(ancre);
    sommaire.push({ ancre, texte });
    return `<h2 id="${ancre}">${inner}</h2>`;
  });
  return { html: out, sommaire };
}

// Les rubriques communes à tous les chapitres n'apprennent rien dans un plan.
const COMMUNES = /pi[èe]ges? à éviter|erreurs? (fréquentes|à éviter)|أخطاء شائعة|الأخطاء الشائعة|^introduction$/i;

// Sections d'un chapitre, lues dans les seuls titres « ## » de son Markdown :
// inutile de rendre tout le chapitre pour en dresser le plan.
export function sectionsDuCours(coursMd) {
  const titres = (String(coursMd || "").replace(/^```[\s\S]*?^```/gm, "").match(/^## .+$/gm) || []).join("\n\n");
  if (!titres) return [];
  return avecAncres(renderMarkdownWithMath(marked, titres)).sommaire.filter((s) => !COMMUNES.test(s.texte));
}
