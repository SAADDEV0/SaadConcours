// « Pourquoi ? » après un 👎 en bas d'un chapitre (app/_shared/AvisUtile.js).
// Les codes sont enregistrés dans la base (lib/analytics.js › trackVoteWhy) :
// on peut changer un libellé, jamais un code déjà en ligne. `court` = libellé
// de la console (Statistiques › Avis, et Commentaires quand un détail est écrit).
export const RAISONS = [
  { code: "difficile", fr: "Difficile à comprendre", ar: "صعب الفهم", court: "difficile" },
  { code: "incomplet", fr: "Il manque des choses", ar: "ينقصه شيء", court: "incomplet" },
  { code: "exemples", fr: "Pas assez d'exemples ou d'exercices", ar: "الأمثلة أو التمارين قليلة", court: "peu d'exemples" },
  { code: "erreur", fr: "Il y a une erreur", ar: "يوجد خطأ", court: "erreur" },
  { code: "programme", fr: "Ce n'est pas ce que j'étudie", ar: "لا يوافق ما أدرسه", court: "hors programme" },
  { code: "autre", fr: "Autre raison", ar: "سبب آخر", court: "autre" },
];

export const RAISON_CODES = RAISONS.map((r) => r.code);

// Longueur maximale du détail écrit par l'élève (facultatif) : il devient un
// commentaire à valider dans /admin/commentaires (lib/comments.js).
export const PRECISION_MAX = 200;
