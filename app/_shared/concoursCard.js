// Card markup shared between the server-rendered initial grid
// (app/concours/page.js, crawlable on first load) and the client-side
// re-render on filter/search changes (ConcoursExplorer.js) — one place to
// keep both in sync instead of two copies drifting apart. Same card
// component as the Bac / FSJES course spaces (bac-mat-card).

import { isLicenceExcellence } from "../../lib/concoursNiveaux";
import { iconHtml } from "./icons";
import { concoursCatStyle, catBadgeHtml } from "./categoryStyle";

// Cartes affichées d'emblée sur une liste de concours ; les suivantes
// arrivent par « Voir plus » (ConcoursExplorer). Toutes restent dans le HTML
// servi, en `hidden`, pour que les liens vers chaque fiche soient crawlés.
export const CONCOURS_PAGE_SIZE = 24;

// Ordre par défaut des listes : les sujets les plus récents d'abord (année,
// puis date d'ajout), au lieu de l'ordre du fichier qui commençait en 2010.
// Année non datée (« SD », vide) : rangée après toutes les années connues.
export function anneeNum(c) {
  const n = parseInt(c.annee, 10);
  return Number.isFinite(n) ? n : -1;
}

export function compareConcoursRecents(a, b) {
  return (
    anneeNum(b) - anneeNum(a) ||
    String(b.date_ajout || "").localeCompare(String(a.date_ajout || "")) ||
    String(a.master_reel || a.filiere || "").localeCompare(String(b.master_reel || b.filiere || ""), "fr")
  );
}

// Lettre arabe : sujets de droit en arabe, dont l'intitulé du master
// (`master_reel`) est écrit en arabe, le nom français étant dans `master_fr`.
export const ARABE_RE = /[؀-ۿ]/;

export function escapeHtml(s) {
  return String(s ?? "").replace(
    /[&<>"']/g,
    (m) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m])
  );
}

// Ce que lisent une carte et les filtres de /concours, et rien d'autre. La
// liste complète (énoncés et corrigés) partait dans le HTML de /concours pour
// hydrater ConcoursExplorer : 3,9 Mo de page. ConcoursExplorer charge
// désormais le texte des sujets à la demande (recherche dans les énoncés,
// PDF) depuis /data/concours.json, fichier statique.
export function concoursListItem(c) {
  return {
    id: c.id,
    annee: c.annee,
    ville: c.ville,
    etablissement: c.etablissement,
    filiere: c.filiere,
    master_reel: c.master_reel,
    ...(c.master_fr ? { master_fr: c.master_fr } : {}),
    categorie: c.categorie,
    modules: c.modules,
    difficulte: c.difficulte,
    ...(c.date_ajout ? { date_ajout: c.date_ajout } : {}),
    ...(c.niveau ? { niveau: c.niveau } : {}),
    hasImg: (c.images || []).length > 0,
    ...(c.scansMasques ? { scansMasques: true } : {}),
    hasCorrige: Boolean(c.corrige_md || c.corrige_from_github),
  };
}

// Une ligne par sujet (liste groupée .sp-rows, refonte 2026-12) : le titre
// du master, la faculté et la ville, l'année à droite et un chevron. La
// difficulté, le PDF et les matières sont sur la fiche : une ligne de liste
// ne dit que ce qu'il faut pour choisir. Seules les exceptions sont signalées
// (« Sans corrigé », « Sans scan »).
// `hidden` : ligne rendue mais masquée. `dl` : bouton PDF (désactivé par
// défaut depuis la refonte). `badgeNiveau` : mention « Licence d'excellence »
// sur les listes qui mêlent les deux niveaux. `nouveau` : surligné « Nouveau ».
// `annee` : false pour ne pas répéter l'année sous un titre de groupe.
export function concoursCardHtml(c, { hidden = false, dl = false, badgeNiveau = false, nouveau = false, annee = true } = {}) {
  const hasImg = c.hasImg ?? (c.images || []).length > 0;
  const hasCorrige = c.hasCorrige ?? Boolean(c.corrige_md || c.corrige_from_github);
  const masterLabel = c.master_reel || c.filiere || `${c.etablissement} — ${c.ville}`;
  // Sujet en arabe : l'intitulé arabe du master, isolé (<bdi>) pour que
  // l'écriture de droite à gauche ne déplace pas le reste de la ligne.
  const titre = ARABE_RE.test(masterLabel) ? `<bdi lang="ar">${escapeHtml(masterLabel)}</bdi>` : escapeHtml(masterLabel);
  // « FSJES Mohammedia, Mohammedia » : la ville n'est répétée que si le nom
  // de l'établissement ne la contient pas déjà.
  const lieu = [c.etablissement, c.ville && !String(c.etablissement || "").includes(c.ville) ? c.ville : ""].filter(Boolean).join(" · ");
  return `
  <a class="sp-row sp-row-ic" href="/concours/${encodeURIComponent(c.id)}" data-id="${escapeHtml(c.id)}"${hidden ? " hidden" : ""}>
    ${catBadgeHtml(concoursCatStyle(c.categorie))}
    <span class="sp-row-main">
      <span class="sp-row-title">${titre}${nouveau ? '<span class="home-new">Nouveau</span>' : ""}</span>
      <span class="sp-row-meta"><span>${escapeHtml(lieu)}</span>${
        badgeNiveau && isLicenceExcellence(c) ? `<span class="sp-le-badge">Licence d'excellence</span>` : ""
      }${hasCorrige ? "" : '<span class="sp-flag">Sans corrigé</span>'}${hasImg || c.scansMasques ? "" : '<span class="sp-flag">Sans scan</span>'}</span>
    </span>
    ${annee ? `<span class="sp-row-year">${escapeHtml(String(c.annee || "—"))}</span>` : ""}
    ${dl ? `<button type="button" class="card-dl sp-row-dl" title="Télécharger l'énoncé (PDF)" aria-label="Télécharger l'énoncé en PDF">${iconHtml("file-pdf", { size: 17 })}<span>PDF</span></button>` : ""}
    <span class="sp-row-chev" aria-hidden="true">›</span>
  </a>`;
}

// Libellé de groupe d'une année (« 2026 », « Sans date »).
export function anneeLabel(c) {
  return anneeNum(c) < 0 ? "Sans date" : String(c.annee);
}

// Lignes regroupées par année : un titre, puis une liste groupée. Sert aux
// listes de concours triées par année (ConcoursListing, ConcoursExplorer).
export function concoursGroupsHtml(list, opts = {}) {
  let html = "";
  let current = null;
  for (const c of list) {
    const label = anneeLabel(c);
    if (label !== current) {
      if (current !== null) html += "</div></section>";
      html += `<section class="sp-year-group" data-annee="${escapeHtml(label)}"><h3 class="sp-year">${escapeHtml(label)}</h3><div class="sp-rows">`;
      current = label;
    }
    html += concoursCardHtml(c, { ...opts, annee: false });
  }
  if (current !== null) html += "</div></section>";
  return html;
}
