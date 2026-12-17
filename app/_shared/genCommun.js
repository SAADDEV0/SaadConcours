// Outils communs aux générateurs de sujets : générateur de concours
// (app/concours/generateur) et examen blanc Licence (app/cours/examen-blanc).
// Tirage à graine, rendu Markdown des énoncés et corrigés, tableaux de données.
import { marked } from "marked";
import { formatQCM, markQcmOptions } from "./concoursFormat";
import { renderMarkdownWithMath } from "./mathMarkdown";

// Générateur pseudo-aléatoire à graine (mulberry32) : même graine, même sujet.
export function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function melanger(list, rand) {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export const virgule = (x) => String(Math.round(x * 100) / 100).replace(".", ",");

export const mmss = (ms) => {
  const t = Math.max(0, Math.round(ms / 1000));
  return `${Math.floor(t / 60)}:${String(t % 60).padStart(2, "0")}`;
};

// Rendu d'un morceau d'énoncé ou de corrigé, comme sur la fiche d'un concours.
// formatQCM n'encadre les propositions qu'à partir de 5 questions dans le même
// texte : une question seule est marquée ici (toute ligne lettrée est une proposition).
export function rendu(md, { qcm = false } = {}) {
  let src = formatQCM(md || "");
  if (qcm) src = src.replace(/^([ \t]*- \*\*[a-jA-J][).:]\*\*)/gm, "$1<!--c-->");
  const html = markQcmOptions(renderMarkdownWithMath(marked, src, { breaks: true })).replace(
    /<(\/?)h([1-6])(?=[\s>])/g,
    (m, fin, n) => `<${fin}h${Math.min(6, Number(n) + 2)}`,
  );
  return html.includes("<table") ? tableaux(html) : html;
}

// Tableaux de données (bilan, CPC, annexes) lisibles comme dans un sujet imprimé :
// colonnes de montants calées à droite, séparation avant le « Passif » d'un bilan
// en deux colonnes, lignes de total mises en avant, défilement horizontal au besoin.
const NOMBRE_RE = /^[-−–+(]?\s*\d[\d\s  .,]*\s*(?:%|dh|mdh|kdh|€|\))?\s*$|^[–—-]$|^\?$/i;
const SEP_RE = /^(passif|ressources|produits|cr[ée]dit|recettes)\b/i;
const TOTAL_RE = /^(total|totaux|sous-total|r[ée]sultat|b[ée]n[ée]fice|perte|caf|ebe|valeur ajout[ée]e)\b/i;
function tableaux(html) {
  if (typeof DOMParser === "undefined") return html;
  const doc = new DOMParser().parseFromString(`<div>${html}</div>`, "text/html");
  for (const t of doc.querySelectorAll("table")) {
    const rows = [...t.rows];
    const corps = rows.filter((r) => r.parentElement.tagName !== "THEAD");
    const nbCols = Math.max(...rows.map((r) => r.cells.length));
    for (let c = 0; c < nbCols; c++) {
      const vals = corps.map((r) => r.cells[c]?.textContent.trim() || "").filter(Boolean);
      const num = vals.length > 0 && vals.filter((v) => NOMBRE_RE.test(v)).length / vals.length >= 0.7;
      const tete = rows[0]?.cells[c]?.textContent.trim() || "";
      for (const r of rows) {
        const cell = r.cells[c];
        if (!cell) continue;
        if (num) cell.classList.add("is-num");
        if (c > 0 && SEP_RE.test(tete)) cell.classList.add("is-sep");
      }
    }
    for (const r of corps) {
      const premiere = r.cells[0];
      const texte = premiere?.textContent.trim() || "";
      const gras = premiere && premiere.textContent.trim() && premiere.querySelector("strong")?.textContent.trim() === texte;
      if (gras || TOTAL_RE.test(texte)) r.classList.add("is-total");
    }
    // Indice affiché seulement si le tableau déborde (classe is-scroll, voir marquerTableaux).
    const indice = doc.createElement("p");
    indice.className = "gen-table-hint";
    indice.textContent = "Fais glisser le tableau pour voir toutes les colonnes →";
    const enveloppe = doc.createElement("div");
    enveloppe.className = "gen-table";
    t.replaceWith(indice);
    indice.after(enveloppe);
    enveloppe.appendChild(t);
  }
  return doc.body.firstElementChild.innerHTML;
}

// Tableau plus large que l'écran (téléphone) : on le signale (indice au-dessus).
// Renvoie la fonction de nettoyage de l'écouteur.
export function marquerTableaux(zone) {
  const marquer = () => {
    for (const t of zone?.querySelectorAll(".gen-table") || []) t.classList.toggle("is-scroll", t.scrollWidth > t.clientWidth + 2);
  };
  marquer();
  window.addEventListener("resize", marquer);
  return () => window.removeEventListener("resize", marquer);
}

// « Salma Bennani - Concours SaadConcours.pdf » : le nom tel qu'il est tapé,
// sans les caractères interdits dans un nom de fichier.
export function nomFichier(nom, mot = "Concours") {
  const propre = nom.replace(/[\\/:*?"<>|\u0000-\u001f]+/g, " ").replace(/\s+/g, " ").trim().slice(0, 80);
  return `${propre || mot} - ${mot} SaadConcours.pdf`;
}
