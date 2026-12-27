// Card markup for the server-rendered /evaluation grid (real
// <a href="/evaluation/[id]"> per module, crawlable on first load).

import { escapeHtml } from "./concoursCard";

// Deux sortes d'évaluations dans quiz.json : les concours blancs en QCM
// (`questions`, page interactive avec score) et, depuis le 2026-12-12, les
// séries d'exercices corrigés (`type: "exercices"`, `exercices` : énoncé et
// corrigé rédigés en Markdown, page statique, corrigé replié sous chaque
// exercice).
export function estExercices(q) {
  return q?.type === "exercices";
}

// « 12 exercices corrigés » ou « 100 questions » : nombre d'éléments de la
// série, pour les cartes, la recherche et l'image de partage.
export function evalCompte(q) {
  return estExercices(q) ? (q.exercices || []).length : (q.questions || []).length;
}

export function evalCompteLibelle(q) {
  const n = evalCompte(q);
  return estExercices(q) ? `${n} exercices corrigés` : `${n} questions`;
}

// La série d'exercices corrigés d'un module FSJES (champ `cours` de quiz.json), à
// lier depuis la page du module et ses chapitres : sans ces liens, la série
// n'est atteinte que depuis /evaluation.
export function serieDuCours(quiz, coursId) {
  return (quiz || []).find((q) => estExercices(q) && q.available && q.cours === coursId) || null;
}

// Numéros des exercices de la série qui portent sur un chapitre (leur lien « À revoir »).
export function exercicesDuChapitre(serie, href) {
  return (serie?.exercices || []).flatMap((e, i) => (e.revoir?.href === href ? [i + 1] : []));
}

// Une ligne par module (liste à filets .sp-rows), comme les sujets.
export function evalCardHtml(m) {
  const exercices = estExercices(m);
  const nbChapitres = exercices ? 0 : (m.chapters || []).length;
  // Le nombre de questions est déjà dans la ligne du bas : on le retire du
  // titre (« … (100 Questions) ») au lieu de l'écrire deux fois.
  const titre = String(m.title || "").replace(/\s*\(\s*\d+\s*questions?\s*\)\s*$/i, "");
  // Pas de badge « QCM corrigé » (vrai pour tous les modules) : la place sert
  // au meilleur score de l'élève, rempli par EvaluationExplorer depuis son
  // navigateur (vide au rendu serveur). Une série d'exercices n'a pas de score.
  const body = `
    <span class="sp-row-main">
      <span class="sp-row-title">${escapeHtml(m.module)}</span>
      <span class="sp-row-meta"><span>${escapeHtml(titre)}</span>${
        m.available ? `<span>${evalCompteLibelle(m)}</span>${nbChapitres ? `<span>${nbChapitres} chapitres</span>` : ""}` : "<span>Bientôt disponible</span>"
      }</span>
    </span>
    ${m.available && !exercices ? `<span class="sp-best" data-best="${escapeHtml(m.id)}" hidden></span>` : ""}`;
  if (!m.available) {
    return `<div class="sp-row sp-card disabled" data-id="${escapeHtml(m.id)}">${body}</div>`;
  }
  return `<a class="sp-row" href="/evaluation/${encodeURIComponent(m.id)}" data-id="${escapeHtml(m.id)}">${body}</a>`;
}
