// Texte de la recherche du site (/recherche) : mêmes règles pour l'index, posé
// au build, et pour ce que l'étudiant tape, en français comme en arabe.

// Mots vides retirés de la requête : « management de commerce » doit
// trouver « Management du Commerce… » (même règle que ConcoursExplorer).
const MOTS_VIDES = new Set([
  "de", "du", "des", "le", "la", "les", "et", "un", "une", "au", "aux", "en", "d", "l",
  "في", "من", "على", "الي", "عن", "و", "او",
]);

// Sans accents ni majuscules. En arabe : sans tachkil ni tatweel, et les
// lettres que l'on tape l'une pour l'autre sont confondues (أ إ آ ا, ى ي, ة ه).
export function normaliser(s) {
  return String(s || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f\u0640\u064b-\u065f\u0670]/g, "")
    .toLowerCase()
    .replace(/\u0671/g, "\u0627")
    .replace(/\u0649/g, "\u064a")
    .replace(/\u0629/g, "\u0647");
}

// « القانون », « للقانون » et « والقانون » cherchent tous « قانون ».
function sansArticle(mot) {
  const m = mot.match(/^(?:[وفبك]?ال|و?لل)(.{3,})$/);
  return m ? m[1] : mot;
}

export function motsCherches(q) {
  return normaliser(q)
    .split(/[^\p{L}\p{N}]+/u)
    .filter((t) => t && !MOTS_VIDES.has(t))
    .map(sansArticle);
}

// Notions repérées dans l'énoncé d'un sujet : [mots posés dans l'index, motif
// cherché dans l'énoncé normalisé]. Complète `notions_cles`, saisi à la main.
const NOTIONS = [
  ["tva taxe valeur ajoutee", /\btva\b|taxe sur la valeur ajoutee/],
  ["is impot societes", /impots? sur les societes|\bl'is\b/],
  ["ir impot revenu", /impots? sur le revenu|\bl'ir\b/],
  ["cotisation minimale", /cotisation minimale/],
  ["resultat fiscal", /resultat fiscal/],
  ["credit bail leasing", /credit[- ]bail|leasing/],
  ["van valeur actuelle nette", /\bvan\b|valeur actuelle nette/],
  ["tri taux interne rentabilite", /\btri\b|\btir\b|taux interne de rent/],
  ["cout capital cmpc", /cout (?:moyen pondere )?du capital|\bcmpc\b/],
  ["effet levier", /effet de levier/],
  ["emprunt obligataire obligations", /emprunts? obligataires?/],
  ["emprunt annuites", /\bannuites?\b/],
  ["interets composes", /interets? composes?/],
  ["escompte", /\bescompte/],
  ["amortissement", /\bamortissements?\b/],
  ["provision depreciation", /\bprovisions?\b|\bdepreciations?\b/],
  ["regularisation inventaire", /regularisations?|travaux d'inventaire/],
  ["rapprochement bancaire", /rapprochement bancaire/],
  ["cession immobilisation", /cessions? d(?:e l)?'(?:une )?immobilisation/],
  ["affectation resultat dividendes", /affectation d(?:u|es) (?:resultat|benefice)|\bdividendes?\b/],
  ["augmentation capital", /augmentations? d[eu] capital/],
  ["fusion", /\bfusions?\b/],
  ["consolidation", /\bconsolidation\b|comptes consolides/],
  ["bilan fonctionnel", /bilan fonctionnel/],
  ["bilan financier", /bilan financier/],
  ["fonds roulement fdr bfr besoin financement", /fonds de roulement|\bbfr\b|besoin en fonds/],
  ["esg etat soldes gestion", /\besg\b|soldes? de gestion/],
  ["caf capacite autofinancement", /\bcaf\b|capacite d'autofinancement/],
  ["tableau financement", /tableau de financement/],
  ["ratios", /\bratios?\b/],
  ["seuil rentabilite point mort", /seuil de rentabilite|point mort/],
  ["cout revient production", /couts? de (?:revient|production)/],
  ["cout marginal", /couts? marginal/],
  ["cout variable marge", /couts? variables?|marge sur couts?/],
  ["centres analyse sections homogenes", /centres? d'analyse|sections? homogenes?/],
  ["imputation rationnelle", /imputation rationnelle/],
  ["abc activites", /methode abc|activity based/],
  ["ecarts", /ecarts? (?:sur|de|global|total)/],
  ["budget budgetaire", /\bbudgets?\b|budgetaires?/],
  ["tableau bord", /tableaux? de bord/],
  ["stocks cmup fifo peps", /\bcmup\b|\bfifo\b|\bpeps\b|cout moyen unitaire/],
  ["controle interne", /controle interne/],
  ["commissaire comptes", /commissaires? aux comptes/],
  ["elasticite", /elasticites?/],
  ["inflation", /\binflation\b/],
  ["chomage", /\bchomage\b/],
  ["politique monetaire", /politiques? monetaires?/],
  ["politique budgetaire", /politiques? budgetaires?/],
  ["pib croissance", /\bpib\b|produit interieur brut/],
  ["multiplicateur", /multiplicateurs?/],
  ["regression econometrie", /regressions?|moindres carres/],
  ["loi normale probabilites", /loi normale|loi binomiale|loi de poisson/],
  ["test hypothese", /tests? d'hypotheses?/],
  ["matrice", /\bmatrices?\b/],
  ["mix marketing", /marketing[- ]mix|mix[- ]marketing|\b4 ?p\b/],
  ["segmentation ciblage positionnement", /segmentation|positionnement/],
  ["swot", /\bswot\b/],
  ["porter", /\bporter\b(?=.{0,40}(?:forces|concurren|strateg|modele|chaine))/],
  ["recrutement", /\brecrutements?\b/],
  ["gpec competences", /\bgpec\b|gestion previsionnelle des emplois/],
  ["motivation", /\bmotivations?\b/],
  ["supply chain logistique", /supply chain|chaine logistique/],
  ["incoterms", /\bincoterms?\b/],
  ["credit documentaire", /credits? documentaires?/],
  ["balance paiements", /balance des paiements/],
  ["taux change", /taux de change/],
];

const APOSTROPHES = /[\u2019\u02bc`]/g;
// Mots de `notions_cles` qui décrivent l'épreuve, pas son contenu.
const MOTS_EPREUVE = new Set([
  "master", "sujet", "sujets", "question", "questions", "epreuve", "epreuves", "heure", "heures", "minutes", "duree", "session",
  "sur", "par", "pour", "avec", "dans", "deux", "trois", "quatre", "puis", "ou", "ce", "ces", "sa", "son", "ses", "est", "sont",
  "que", "qui", "vs", "non", "type", "partie", "parties", "points", "choix", "annee", "langue", "ecrit", "ecrite",
]);

// Texte de recherche d'un sujet : ses notions, sans les mots déjà dans `deja`
// (titre, lieu, modules), une seule fois chacun.
export function notionsDuSujet(concours, deja = "") {
  const enonce = normaliser(concours.enonce_md).replace(APOSTROPHES, "'");
  const trouvees = NOTIONS.filter(([, motif]) => motif.test(enonce)).map(([mots]) => mots);
  const connus = new Set(normaliser(deja).split(/[^\p{L}\p{N}]+/u));
  const mots = normaliser([concours.notions_cles, ...trouvees].join(" "))
    .split(/[^\p{L}\p{N}]+/u)
    .filter((m) => m.length > 1 && !/^\d+$/.test(m) && !MOTS_VIDES.has(m) && !MOTS_EPREUVE.has(m) && !connus.has(m));
  return [...new Set(mots)].join(" ");
}

// Un mot cherché est-il dans ces notions ? Début de mot seulement, et mot entier
// jusqu'à 3 lettres : « van » ne doit pas ramener « avantage » ni « vannes ».
export function dansNotions(notions, mot) {
  if (!notions) return false;
  const texte = ` ${notions} `;
  if (mot.length <= 3) return texte.includes(` ${mot} `);
  return texte.includes(` ${mot}`) || (/[\u0600-\u06ff]/.test(mot) && notions.includes(mot));
}
