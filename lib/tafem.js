// Espace Post-bac : le TAFEM (test d'accès aux ENCG). Structure du test et
// méthode de chaque type de question. Module pur (ni fs ni réseau) : il sert aux
// pages (build) et au générateur (client).
//
// Les questions vivent dans public/data/tafem/*.json, fabriqués par
// scripts/tafem/construire.mjs à partir des fichiers scripts/tafem/*.txt.
// Le champ `type` de chaque question est une clé de TYPES ci-dessous.

// Durées du livret 2024, les plus récentes publiées (minutes). `lecture` : temps
// de lecture des textes de l'épreuve de mémorisation, avant les questions.
export const EPREUVES = [
  {
    key: "memorisation",
    slug: "memorisation",
    n: 1,
    label: "Mémorisation",
    court: "Mémorisation",
    icon: "eye",
    c: "sky",
    nb: 20,
    lecture: 15,
    minutes: 15,
    resume: "Deux textes à lire, puis à rendre : 10 questions sur chacun, de mémoire.",
  },
  {
    key: "problemes",
    slug: "resolution-de-problemes",
    n: 2,
    label: "Résolution de problèmes",
    court: "Problèmes",
    icon: "calculator",
    c: "orange",
    nb: 20,
    minutes: 50,
    resume: "Calcul, logique et suites, sans calculatrice ni brouillon.",
  },
  {
    key: "culture",
    slug: "culture-generale",
    n: 3,
    label: "Connaissances générales",
    court: "Culture générale",
    icon: "globe",
    c: "teal",
    nb: 30,
    minutes: 20,
    resume: "Maroc, économie, organisations, géographie, arts, sport et actualité.",
  },
  {
    key: "francais",
    slug: "linguistique",
    n: 4,
    label: "Compétences linguistiques",
    court: "Linguistique",
    icon: "languages",
    c: "rose",
    nb: 30,
    minutes: 20,
    resume: "Orthographe, accords, conjugaison, syntaxe, vocabulaire et expressions.",
  },
];

export const epreuveParCle = (key) => EPREUVES.find((e) => e.key === key);
export const epreuveParSlug = (slug) => EPREUVES.find((e) => e.slug === slug);

// « Réponse B. », ou « ? » dans la source : question sans réponse unique, ou introuvable.
export const reponseDe = (q) => (q.bonne === null ? "Pas de réponse sûre." : `Réponse ${LETTRES[q.bonne]}.`);

// Barème officiel.
export const POINTS = { juste: 3, faux: -1, vide: 0 };

// Durées imprimées sur les livrets, en minutes.
export const DUREES = [
  { annee: 2007, memo: "20 + 15", problemes: 70, culture: 20, francais: 30, total: "2 h 35" },
  { annee: 2008, memo: "15 + 15", problemes: 70, culture: 20, francais: 30, total: "2 h 30" },
  { annee: 2009, memo: "20 + 20", problemes: 60, culture: 20, francais: 30, total: "2 h 30" },
  { annee: 2010, memo: "20 + 15", problemes: 60, culture: 20, francais: 30, total: "2 h 25" },
  { annee: 2011, memo: "15 + 10", problemes: 45, culture: 20, francais: 30, total: "2 h" },
  { annee: 2012, memo: "20 + 15", problemes: 60, culture: 20, francais: 20, total: "2 h 15" },
  { annee: 2013, memo: "15 + 15", problemes: 50, culture: 20, francais: 20, total: "2 h" },
  { annee: 2014, memo: "15 + 15", problemes: 50, culture: 20, francais: 20, total: "2 h" },
  { annee: 2015, memo: "15 + 15", problemes: 40, culture: 15, francais: 20, total: "1 h 45" },
  { annee: 2016, memo: "20 + 15", problemes: 50, culture: 15, francais: 20, total: "2 h" },
  { annee: 2017, memo: "20 + 15", problemes: 50, culture: 15, francais: 20, total: "2 h" },
  { annee: 2018, memo: "20 + 15", problemes: 45, culture: 20, francais: 20, total: "2 h" },
  { annee: 2019, memo: "20 + 15", problemes: 45, culture: 20, francais: 20, total: "2 h" },
  { annee: 2021, memo: "20 + 15", problemes: 60, culture: 20, francais: 20, total: "2 h 15" },
  { annee: 2022, memo: "20 + 15", problemes: 60, culture: 20, francais: 20, total: "2 h 15" },
  { annee: 2023, memo: "20 + 15", problemes: 60, culture: 20, francais: 20, total: "2 h 15" },
  { annee: 2024, memo: "15 + 15", problemes: 50, culture: 20, francais: 20, total: "2 h" },
  { annee: 2025, memo: "15 + 15", problemes: 50, culture: 20, francais: 20, total: "2 h" },
];

// Une fiche par type : comment le reconnaître, quoi faire dans l'ordre, un
// exemple traité, les pièges. `reflexe` : la phrase courte du générateur.
export const TYPES = [
  // ───────────── Mémorisation
  {
    key: "chiffres",
    epreuve: "memorisation",
    label: "Chiffres et pourcentages",
    reconnaitre: "La question demande un montant, un taux, un nombre d'années ou une quantité. C'est le type le plus fréquent : la moitié des questions de mémorisation.",
    etapes: [
      "Pendant la lecture, donner une étiquette à chaque chiffre : « 4,7 %, inflation, 2022 ». Un chiffre sans étiquette ne sert à rien.",
      "Regrouper les chiffres qui vont ensemble : les trois taux d'inflation, les trois récoltes, l'avant et l'après.",
      "Relire uniquement les chiffres dans les deux dernières minutes, en cachant le reste de la phrase.",
      "Face à la question, repérer d'abord l'étiquette demandée (quelle année ? prévu ou réel ? total ou partie ?), puis chercher le nombre.",
    ],
    exemple: "Un texte annonce : « inflation de 1,4 % en 2021, prévue à 1,8 %, puis relevée à 4,7 % pour 2022 ». Les trois taux seront proposés. À la question « prévisions initiales ? », la réponse est 1,8 %, pas 4,7 %.",
    pieges: [
      "Les mauvaises réponses sont presque toujours d'autres chiffres du même texte.",
      "Le tout et la partie : 309 milliards de dette des ménages, dont 199 de crédit immobilier.",
      "Les chiffres inversés : 78 % et 87 %, 36 % et 63 %.",
    ],
    reflexe: "Retrouver l'étiquette du chiffre (quoi, quelle année, prévu ou réel) avant de choisir le nombre.",
  },
  {
    key: "dates",
    epreuve: "memorisation",
    label: "Dates et périodes",
    reconnaitre: "« En quelle année », « pour quelle période », « à quelle date ». Les propositions sont proches : 2020–2027, 2020–2030, 2020–2050.",
    etapes: [
      "Placer chaque date sur une ligne du temps mentale, de la plus ancienne à la plus récente.",
      "Associer une date à un événement connu : le 1er mai, la fête du Travail, pour un rapport sur l'emploi.",
      "Pour une période, retenir le début et la durée : « 2020, sur trente ans ».",
      "Vérifier si la question vise le début, la fin ou la date de publication.",
    ],
    exemple: "Le texte cite un programme 2020–2027 et un plan 2020–2050. Les deux commencent en 2020 : seule la fin les distingue, c'est donc elle qu'il faut retenir.",
    pieges: [
      "Une date du texte qui concerne un autre événement.",
      "La confusion entre la date de l'annonce et la date de réalisation.",
    ],
    reflexe: "Demander à quel événement se rapporte la date, puis vérifier si l'on parle du début ou de la fin.",
  },
  {
    key: "noms",
    epreuve: "memorisation",
    label: "Noms, sigles et lieux",
    reconnaitre: "La question porte sur le sens d'un sigle, une ville, un organisme ou l'auteur d'une étude.",
    etapes: [
      "Repérer les majuscules pendant la lecture : sigles, villes, institutions.",
      "Pour un sigle, retenir le premier mot exact (programme, plan, institut, banque) : c'est là que les propositions diffèrent.",
      "Pour une liste de villes, séparer celles où c'est fait de celles où c'est prévu.",
      "Noter la source de l'information : cabinet, ministère, banque centrale.",
    ],
    exemple: "« BRI » : Banque des Règlements Internationaux. Les autres propositions remplacent seulement « Règlements » par « Recouvrements » ou « Retraitements ».",
    pieges: [
      "Un seul mot change entre deux propositions.",
      "Une ville bien citée dans le texte, mais pour un autre projet.",
    ],
    reflexe: "Pour un sigle, comparer les propositions mot par mot ; pour un lieu, vérifier à quel projet il se rapporte.",
  },
  {
    key: "faits",
    epreuve: "memorisation",
    label: "Idées, causes et classements",
    reconnaitre: "La question demande une cause, un moyen, un public visé, ou qui arrive en premier.",
    etapes: [
      "Lire le titre et la première phrase de chaque paragraphe : ils portent les idées.",
      "Résumer chaque paragraphe en trois mots.",
      "Pour un classement, retenir l'ordre et pas seulement les noms.",
      "Éliminer les propositions qui disent le contraire du texte.",
    ],
    exemple: "Un texte dit que le public assimile la réforme du dirham à une dépréciation et à une hausse des prix. La proposition « une baisse du prix à la consommation » reprend le sujet mais inverse le sens.",
    pieges: [
      "Une proposition vraie dans la réalité, mais absente du texte.",
      "Un élément cité dans la liste opposée : les métiers qui créent des emplois au lieu de ceux qui en perdent.",
    ],
    reflexe: "Répondre avec le texte, jamais avec ce que l'on sait déjà.",
  },

  // ───────────── Résolution de problèmes
  {
    key: "ensembles",
    epreuve: "problemes",
    label: "Ensembles et tableaux croisés",
    reconnaitre: "Des personnes pratiquent A, d'autres B, certaines les deux. On demande combien en pratiquent au moins un, un seul ou aucun.",
    etapes: [
      "Au moins un des deux = A + B − les deux.",
      "Aucun = total − au moins un.",
      "Un seul = au moins un − les deux.",
      "Si deux critères se croisent (garçons ou filles, 6 ou 10 ans), dessiner un tableau à deux lignes et deux colonnes sur le livret.",
      "Minimum de la partie commune : A + B − total.",
    ],
    exemple: "28 élèves, 14 au tennis, 12 au volley, 8 aux deux. Au moins un sport : 14 + 12 − 8 = 18. Aucun : 28 − 18 = 10.",
    pieges: [
      "Oublier de retirer la partie commune, comptée deux fois.",
      "S'arrêter à « au moins un » alors que la question demande « aucun » : la valeur intermédiaire est souvent proposée.",
    ],
    reflexe: "A + B − les deux = au moins un ; total − au moins un = aucun.",
  },
  {
    key: "pourcentages",
    epreuve: "problemes",
    label: "Pourcentages et intérêts",
    reconnaitre: "Hausse, baisse, remise, taux de placement, part d'un revenu.",
    etapes: [
      "Transformer chaque variation en coefficient : +25 % → 1,25 ; −10 % → 0,90.",
      "Multiplier les coefficients, ne jamais additionner les pourcentages.",
      "Pour revenir à la valeur de départ, diviser par le coefficient.",
      "Sans valeur donnée, prendre 100 au départ.",
      "Intérêt simple : capital × taux × jours ÷ 360.",
    ],
    exemple: "Un prix monte de 25 %, puis baisse de 10 % : 1,25 × 0,90 = 1,125, soit 112,5 % du prix de départ, et non 115 %.",
    pieges: [
      "+5 % puis −5 % ne ramène pas au départ : 1,05 × 0,95 = 0,9975.",
      "« 30 % du reste » ne se calcule pas sur le total.",
    ],
    reflexe: "Un pourcentage devient un coefficient, et les coefficients se multiplient.",
  },
  {
    key: "partages",
    epreuve: "problemes",
    label: "Fractions, partages et proportions",
    reconnaitre: "Une somme répartie selon des fractions ou des parts, une bouteille en partie vidée, une production proportionnelle.",
    etapes: [
      "Additionner les fractions connues pour trouver la fraction qui manque.",
      "Relier cette fraction au nombre donné, puis calculer une seule part.",
      "Multiplier la part par ce qui est demandé.",
      "Avant de calculer, regarder les propositions : la bonne doit se diviser par les dénominateurs.",
    ],
    exemple: "On vide le quart d'une bouteille, il reste 54 cl. 54 cl = 3 quarts, donc un quart = 18 cl et la bouteille contient 72 cl.",
    pieges: [
      "Prendre la fraction du reste pour une fraction du total.",
      "Répondre par le total quand on demande une part.",
    ],
    reflexe: "Trouver la valeur d'une seule part, puis multiplier.",
  },
  {
    key: "moyennes",
    epreuve: "problemes",
    label: "Moyennes",
    reconnaitre: "Le mot « moyenne », avec une valeur manquante à retrouver.",
    etapes: [
      "Revenir à la somme : somme = moyenne × nombre de valeurs.",
      "Soustraire les valeurs connues.",
      "Pour deux valeurs dont on connaît l'écart : moyenne plus ou moins la moitié de l'écart.",
    ],
    exemple: "Six personnes, 70 kg de moyenne : total 420 kg. Deux pèsent 60 kg et trois 90 kg, soit 390 kg. La sixième pèse 30 kg.",
    pieges: [
      "Faire la moyenne des moyennes de groupes qui n'ont pas le même effectif.",
      "Oublier qu'une nouvelle valeur change aussi le nombre de valeurs.",
    ],
    reflexe: "Passer à la somme : moyenne × effectif.",
  },
  {
    key: "multiples",
    epreuve: "problemes",
    label: "Divisibilité, restes et PPCM",
    reconnaitre: "Des entiers consécutifs, un reste de division, un numéro de rangée, deux événements qui se répètent.",
    etapes: [
      "Trois entiers consécutifs : leur somme est 3 fois celui du milieu. Cinq entiers : 5 fois.",
      "Divisible par 3 ou par 9 : regarder la somme des chiffres.",
      "Deux événements qui se répètent se retrouvent au PPCM de leurs durées.",
      "Avec un quotient et un reste, remonter : nombre = diviseur × quotient + reste.",
    ],
    exemple: "Un mécanicien met 20 minutes par voiture, l'autre 18. PPCM = 180 minutes : partis à 8 h, ils finissent ensemble à 11 h.",
    pieges: [
      "Multiplier les deux durées au lieu de prendre le PPCM.",
      "Oublier d'ajouter le dernier rang : le siège 377 est après 15 rangées pleines, donc dans la 16e.",
    ],
    reflexe: "Somme des chiffres pour 3 et 9, entier du milieu pour les consécutifs, PPCM pour les rencontres.",
  },
  {
    key: "vitesse",
    epreuve: "problemes",
    label: "Vitesse, durées et travail commun",
    reconnaitre: "Des trajets, des trains qui se croisent, des horaires, deux personnes qui font le même travail ensemble.",
    etapes: [
      "Distance = vitesse × durée, avec les mêmes unités partout.",
      "En sens contraire, additionner les vitesses ; dans le même sens, les soustraire.",
      "Travail à deux : additionner les parts faites en un jour (1/6 + 1/3), puis inverser.",
      "Pour un horaire, avancer étape par étape et barrer les données inutiles.",
    ],
    exemple: "Un peintre met 6 jours, l'autre 3. Ensemble : 1/6 + 1/3 = 1/2 de la maison par jour, donc 2 jours.",
    pieges: [
      "Faire la moyenne des durées : à deux, on met toujours moins de temps que le plus rapide seul.",
      "Une distance donnée pour rien, alors que la question ne porte que sur l'heure.",
    ],
    reflexe: "Raisonner sur ce qui est fait en une heure ou en un jour.",
  },
  {
    key: "equations",
    epreuve: "problemes",
    label: "Âges et mises en équation",
    reconnaitre: "Un âge, un prix ou un nombre inconnu, décrit par plusieurs phrases.",
    etapes: [
      "Lire la question d'abord, pour savoir ce qui est cherché.",
      "Tester les propositions, en commençant par une valeur du milieu : c'est souvent plus rapide que l'équation.",
      "Sinon, poser une seule inconnue et traduire phrase par phrase.",
      "Pour les âges, l'écart entre deux personnes ne change jamais.",
      "Quand l'histoire se termine à zéro, repartir de la fin.",
    ],
    exemple: "« Dans 12 ans, un père aura le triple de l'âge qu'il avait il y a 20 ans. » On teste 36 : dans 12 ans, 48 ; il y a 20 ans, 16 ; 48 = 3 × 16.",
    pieges: [
      "Répondre par une valeur intermédiaire, comme le nombre de personnes au lieu du prix.",
      "L'ordre demandé : « enfants et chats » n'est pas « chats et enfants ».",
    ],
    reflexe: "Tester les réponses proposées avant de poser une équation.",
  },
  {
    key: "suites",
    epreuve: "problemes",
    label: "Suites et nombre manquant",
    reconnaitre: "Une liste à compléter, ou une case vide au croisement d'une ligne et d'une colonne.",
    etapes: [
      "Écrire les écarts entre les termes. S'ils ne disent rien, essayer les quotients.",
      "Séparer les termes de rang pair et impair si la suite monte et descend.",
      "Dans un croisement, chercher une règle pour la ligne et une autre pour la colonne.",
      "Règles à essayer : carrés, multiples, somme des chiffres, palindromes, chiffres qui se suivent.",
      "Garder la proposition qui respecte les deux règles.",
    ],
    exemple: "Colonne 36, 81, 121, ?, 64 : des carrés. Ligne 28, 84, ?, 98, 21 : des multiples de 7. Seul 49 est les deux à la fois.",
    pieges: [
      "S'arrêter à une règle vraie sur deux termes seulement.",
      "Ne vérifier que la ligne : plusieurs propositions la respectent.",
    ],
    reflexe: "Écarts, puis quotients, puis propriétés des nombres.",
  },
  {
    key: "intervalles",
    epreuve: "problemes",
    label: "Intervalles et comptages",
    reconnaitre: "Des piquets, des échelons, un escargot, un tournoi : on compte des objets et les espaces entre eux.",
    etapes: [
      "Ligne ouverte : nombre d'objets = intervalles + 1.",
      "Contour fermé : autant d'objets que d'intervalles.",
      "Tournoi à élimination directe : un match élimine un joueur, donc N − 1 matchs.",
      "Montée et descente : isoler le dernier jour, où l'on ne redescend plus.",
    ],
    exemple: "Une échelle a 15 échelons : cela fait 14 intervalles, pas 15.",
    pieges: [
      "Se tromper d'une unité : les deux valeurs sont toujours proposées.",
      "Appliquer la règle de la ligne ouverte à un champ entouré.",
    ],
    reflexe: "Faire un petit dessin avec 3 ou 4 objets, compter, puis généraliser.",
  },
  {
    key: "logique",
    epreuve: "problemes",
    label: "Logique et déductions",
    reconnaitre: "Une négation, une réciproque, un code secret, des affirmations à combiner.",
    etapes: [
      "Négation de « A ou B » : ni A ni B. Négation de « A et B » : non A ou non B.",
      "Négation de « tous » : au moins un ne… pas. Négation de « au moins un » : aucun.",
      "Réciproque de « si P alors Q » : « si Q alors P ». Contraposée : « si non Q alors non P ».",
      "Pour un code ou des indices, tester chaque proposition sur l'indice le plus strict.",
    ],
    exemple: "« Tous les candidats ont fini » : la négation est « au moins un candidat n'a pas fini », et non « aucun candidat n'a fini ».",
    pieges: [
      "Confondre réciproque et contraposée : les deux sont proposées.",
      "Prendre le contraire extrême pour la négation.",
    ],
    reflexe: "Seule la contraposée dit la même chose que la phrase de départ.",
  },
  {
    key: "suffisance",
    epreuve: "problemes",
    label: "Suffisance des informations",
    reconnaitre: "Une question, deux informations (1) et (2), et des propositions du type « (1) suffit seule ».",
    etapes: [
      "Oublier (2) et se demander si (1) suffit pour répondre avec certitude.",
      "Oublier (1) et faire la même chose avec (2).",
      "Seulement si aucune ne suffit, les prendre ensemble.",
      "Un « non » certain est une réponse : l'information suffit.",
      "Ne pas calculer la valeur : on demande seulement si l'on pourrait la trouver.",
    ],
    exemple: "« A-t-on x > 0 ? » avec (1) x³ < 0. On sait que x est négatif : la réponse est « non », donc (1) suffit.",
    pieges: [
      "Garder (1) en tête en étudiant (2).",
      "Croire qu'une réponse négative signifie que l'information ne suffit pas.",
    ],
    reflexe: "(1) seule, puis (2) seule, puis les deux ; un « non » certain compte comme une réponse.",
  },

  // ───────────── Connaissances générales
  {
    key: "institutions",
    epreuve: "culture",
    label: "Institutions du Maroc",
    reconnaitre: "Constitution, Parlement, Conseils, agences de régulation, régions, jours fériés.",
    etapes: [
      "Faire une fiche par institution : sigle, rôle en une ligne, nature (consultative, juridictionnelle, exécutive).",
      "Associer chaque régulateur à son secteur : ANRT télécommunications, HACA audiovisuel, AMMC marchés de capitaux.",
      "Retenir les nombres stables : 12 régions, 395 représentants, Constitution de 2011.",
    ],
    exemple: "« Qui certifie les comptes de l'État ? » On élimine la Cour de cassation, qui juge en droit, et le Conseil des ministres, qui décide. Reste la Cour des comptes.",
    pieges: [
      "Un opérateur proposé à la place du régulateur : Maroc Télécom au lieu de l'ANRT.",
      "L'ancien nom ou l'ancien nombre : 16 régions avant 2015, 12 depuis.",
    ],
    reflexe: "Chercher le rôle de chaque institution proposée, puis éliminer.",
  },
  {
    key: "histoire",
    epreuve: "culture",
    label: "Histoire et patrimoine du Maroc",
    reconnaitre: "Dynasties, batailles, monuments, fêtes nationales.",
    etapes: [
      "Apprendre l'ordre des dynasties : Idrissides, Almoravides, Almohades, Mérinides, Wattassides, Saadiens, Alaouites.",
      "Accrocher un monument et une bataille à chaque dynastie.",
      "Relier chaque fête nationale à sa date et à l'événement.",
    ],
    exemple: "Tour Hassan, Koutoubia et Giralda : trois monuments almohades. La question sur la tour Hassan est tombée en 2022 et en 2023.",
    pieges: [
      "Almoravides et Almohades : les premiers fondent Marrakech, les seconds construisent la tour Hassan.",
      "20 août et 21 août : Révolution du Roi et du Peuple, puis fête de la Jeunesse.",
    ],
    reflexe: "Situer le siècle, puis la dynastie.",
  },
  {
    key: "economie",
    epreuve: "culture",
    label: "Économie et entreprises",
    reconnaitre: "Secteurs, usines, monnaie, partenaires commerciaux, vocabulaire de l'entreprise.",
    etapes: [
      "Retenir les villes industrielles : Tanger et Kénitra pour l'automobile, Khouribga et Jorf Lasfar pour les phosphates, Ouarzazate pour le solaire.",
      "Savoir définir les mots courants : inflation, croissance, déficit, régime de change.",
      "Suivre les grandes annonces de l'année : une usine, un accord, une réforme.",
    ],
    exemple: "« Usine du groupe PSA » : Tanger attire, mais c'est Renault qui s'y trouve. La réponse est Kénitra.",
    pieges: [
      "La ville la plus connue du secteur, proposée à la place de la bonne.",
      "Premier exportateur (la Chine) et première économie (les États-Unis).",
    ],
    reflexe: "Associer entreprise, ville et secteur, toujours par trois.",
  },
  {
    key: "geographie",
    epreuve: "culture",
    label: "Géographie",
    reconnaitre: "Capitales, superlatifs (plus grand, plus long, plus peuplé), mers et groupes de pays.",
    etapes: [
      "Lire le critère du superlatif : superficie, population, longueur ou hauteur.",
      "Pour une capitale, se méfier de la ville la plus connue.",
      "Placer les pays autour des mers fermées : mer Noire, Baltique, Méditerranée.",
    ],
    exemple: "Capitale de l'Australie : Sydney est la plus peuplée, Canberra est la capitale.",
    pieges: [
      "Plus grand pays d'Afrique : l'Algérie par la superficie, le Nigéria par la population.",
      "Abidjan, Sydney, Istanbul, Lagos, New York : aucune n'est la capitale actuelle de son pays.",
    ],
    reflexe: "La ville la plus connue est rarement la réponse à une question de capitale.",
  },
  {
    key: "organisations",
    epreuve: "culture",
    label: "Organisations et sigles",
    reconnaitre: "ONU, OTAN, OMC, UA, CEDEAO : sens du sigle, siège, rôle, date.",
    etapes: [
      "Pour chaque sigle, retenir quatre éléments : développement, siège, date, rôle.",
      "Comparer les propositions mot par mot : communauté ou conseil, ouest ou orientale.",
      "Repérer les liens avec le Maroc : accord de Marrakech pour l'OMC, retour à l'Union africaine en 2017.",
    ],
    exemple: "CEDEAO, demandée en 2018 et en 2022 : Communauté Économique des États de l'Afrique de l'Ouest.",
    pieges: [
      "Un seul mot change entre les propositions.",
      "Le siège n'est pas toujours dans la capitale la plus évidente : l'OMS et l'OMC sont à Genève, l'UNESCO à Paris.",
    ],
    reflexe: "Développer le sigle mot par mot avant de regarder les réponses.",
  },
  {
    key: "arts",
    epreuve: "culture",
    label: "Littérature et arts",
    reconnaitre: "Une œuvre et son auteur, un personnage et son roman, un monument et sa ville.",
    etapes: [
      "Commencer par les œuvres du programme marocain : La Boîte à merveilles, Antigone, Le Dernier Jour d'un condamné, Il était une fois un vieux couple heureux, Candide, Le Père Goriot.",
      "Ajouter les auteurs marocains : Sefrioui, Chraïbi, Ben Jelloun, Khaïr-Eddine, Choukri.",
      "Apprendre par paires : œuvre et auteur, personnage et œuvre.",
    ],
    exemple: "Personnage principal du Père Goriot : on élimine Candide (Voltaire), Cosette (Hugo), Julien Sorel (Stendhal). Reste Rastignac.",
    pieges: [
      "Zola et Balzac, souvent proposés ensemble.",
      "Un personnage qui donne son nom au livre sans en être le héros.",
    ],
    reflexe: "Rendre chaque œuvre proposée à son auteur : la réponse reste seule.",
  },
  {
    key: "sciences",
    epreuve: "culture",
    label: "Sciences et technologies",
    reconnaitre: "Unités de mesure, inventeurs, planètes, santé, informatique, noms de peurs.",
    etapes: [
      "Apprendre les unités : force, newton ; tension, volt ; courant, ampère ; résistance, ohm ; puissance, watt.",
      "Associer invention et inventeur : téléphone, Bell ; vaccin contre la rage, Pasteur ; pénicilline, Fleming.",
      "Décomposer les mots savants : acro- hauteur, agora- place publique, claustro- lieu clos.",
    ],
    exemple: "Le volt mesure la tension. Le courant se mesure en ampères : les deux sont proposés.",
    pieges: [
      "Courant et tension.",
      "Une technologie récente décrite en anglais : traduire mot à mot aide (cloud, nuage).",
    ],
    reflexe: "Unité, grandeur, inventeur : retrouver la paire.",
  },
  {
    key: "sport",
    epreuve: "culture",
    label: "Sport",
    reconnaitre: "Coupe du monde, CAN, Jeux olympiques, champions marocains, clubs.",
    etapes: [
      "Retenir les éditions récentes et à venir : lieu, année, vainqueur.",
      "Connaître les champions olympiques marocains et leur épreuve.",
      "Réviser les résultats marocains des douze mois avant le concours.",
    ],
    exemple: "Soufiane El Bakkali : 3 000 mètres steeple. Les propositions sont d'autres distances de course.",
    pieges: [
      "L'année des Jeux de Tokyo : édition 2020, disputée en 2021.",
      "Le nombre d'équipes au Mondial : 32 jusqu'en 2022, 48 à partir de 2026.",
    ],
    reflexe: "Associer l'épreuve, l'année et la ville.",
  },
  {
    key: "actualite",
    epreuve: "culture",
    label: "Actualité et dates",
    reconnaitre: "« L'actuel président », « le dernier pays », « en 2023 », une journée mondiale.",
    etapes: [
      "Tenir une fiche par mois, de septembre à juillet : trois faits marocains, trois faits mondiaux.",
      "Noter le nom exact, la ville et la date.",
      "Relire la fiche la veille : les questions portent surtout sur les six derniers mois.",
      "Sur un ancien sujet, corriger d'abord la réponse à la date du sujet.",
    ],
    exemple: "En 2023, « le dernier pays entré dans l'OTAN » était la Finlande. Depuis mars 2024, c'est la Suède.",
    pieges: [
      "Apprendre par cœur la réponse d'un vieux sujet : elle a pu changer.",
      "La date prévue et la date réelle, comme pour le Brexit.",
    ],
    reflexe: "Vérifier l'année de la question avant de répondre.",
  },

  // ───────────── Linguistique
  {
    key: "orthographe",
    epreuve: "francais",
    label: "Orthographe des mots",
    reconnaitre: "« Quelle est la forme correcte ? » avec quatre écritures du même mot.",
    etapes: [
      "Chercher un mot de la même famille : commun, communal, intercommunalité.",
      "Découper le mot en préfixe, radical et suffixe.",
      "Adverbes : -ant donne -amment, -ent donne -emment ; sinon, on part du féminin de l'adjectif.",
      "Éliminer par une seule lettre sûre : deux propositions sur quatre tombent d'un coup.",
    ],
    exemple: "Méchant se termine par -ant : l'adverbe est « méchamment », avec deux m.",
    pieges: [
      "Les majuscules : un Marocain, mais l'hospitalité marocaine.",
      "Les mots qui se terminent par s au singulier : un héros, un corps, un temps.",
    ],
    reflexe: "Trouver un mot de la même famille, puis éliminer lettre par lettre.",
  },
  {
    key: "accords",
    epreuve: "francais",
    label: "Accord du participe passé",
    reconnaitre: "Des formes comme fait, faits, faite, ou une phrase dont on juge l'accord.",
    etapes: [
      "Avec être : accord avec le sujet.",
      "Avec avoir : chercher le COD. Placé avant, on accorde ; placé après ou absent, on n'accorde pas.",
      "Verbe pronominal : demander « à qui ? ». Si « se » veut dire « à soi », il est COI et ne commande pas l'accord.",
      "« Fait » suivi d'un infinitif est toujours invariable.",
    ],
    exemple: "« Elles se sont parlé » : on parle à quelqu'un, « se » est COI, donc pas d'accord. « Elles se sont lavées », mais « elles se sont lavé les mains ».",
    pieges: [
      "Les verbes sans COD : plaire, nuire, succéder, parler, téléphoner. « Ces discours nous ont plu. »",
      "« Les pièces que j'ai vu jouer » : les pièces ne font pas l'action de jouer.",
    ],
    reflexe: "Avoir : COD placé avant ? Être : accord avec le sujet. Pronominal : à qui ?",
  },
  {
    key: "conjugaison",
    epreuve: "francais",
    label: "Conjugaison et concordance des temps",
    reconnaitre: "Un verbe à compléter, un temps à choisir, un passage au style indirect.",
    etapes: [
      "Repérer le mot qui commande le mode : pour que, avant que, bien que, vouloir que demandent le subjonctif ; après que demande l'indicatif.",
      "Avec si : si + présent → futur ; si + imparfait → conditionnel présent ; si + plus-que-parfait → conditionnel passé.",
      "Style indirect au passé : présent → imparfait, passé composé → plus-que-parfait, futur → conditionnel.",
      "Vérifier la terminaison en remplaçant par un verbe simple : « que je fasse » signale le subjonctif.",
    ],
    exemple: "« Je vous préviendrai quand j'aurai pris ma décision » : l'action terminée la première se met au futur antérieur. Question posée en 2018, en 2021 et en 2023.",
    pieges: [
      "« Si j'aurais » n'existe pas.",
      "Résoudre donne je résous, sans d ; acquérir donne j'acquerrai, avec deux r.",
      "Impératif des verbes en -er : parle, sans s.",
    ],
    reflexe: "Trouver le mot qui commande le mode, puis l'ordre des actions.",
  },
  {
    key: "syntaxe",
    epreuve: "francais",
    label: "Syntaxe, pronoms et fonctions",
    reconnaitre: "Dont, que, auquel, en, y ; fonction d'un groupe ; voix passive ; préposition.",
    etapes: [
      "Remettre la phrase dans l'ordre simple : « on attache de l'importance à ces choses ».",
      "Lire la préposition : de → dont ou en ; à → auquel ou y ; aucune → que ou le.",
      "Pour une fonction : qui ou quoi (COD), à qui ou de quoi (COI), par qui au passif (complément d'agent).",
      "Au passif, « être » prend le temps du verbe actif : déracina → furent déracinés.",
      "Supprimer le doublon : pas de « dont » avec « en », ni de « où » avec « y ».",
    ],
    exemple: "« Un piège … on ne pourrait pas sortir » : on sort d'un piège, donc « dont ».",
    pieges: [
      "Nature et fonction : « pronom personnel » est une nature, « COI » une fonction.",
      "Un verbe sans COD ne se met pas au passif.",
      "« Pallier » se construit sans « à ».",
    ],
    reflexe: "Retrouver la préposition du verbe : de → dont, à → auquel, rien → que.",
  },
  {
    key: "homophones",
    epreuve: "francais",
    label: "Homophones et paronymes",
    reconnaitre: "Des mots qui se prononcent pareil (ce, se) ou presque (allocution, élocution).",
    etapes: [
      "Remplacer : ce → cela ; se → me ; ses → mes ; ces → ces choses-là ; a → avait ; ou → ou bien.",
      "Quel que en deux mots devant être ; quelque devant un nom.",
      "Pour les paronymes, chercher l'origine : exhausser contient « haut », exaucer veut dire satisfaire.",
      "Éliminer une colonne à la fois quand il y a deux ou trois trous.",
    ],
    exemple: "« Quelles qu'elles soient, les lois… » : devant être, « quel » s'accorde avec le sujet et s'écrit séparé de « que ».",
    pieges: [
      "Différend (désaccord) et différent (adjectif).",
      "Empreint de (marqué par) et emprunt (somme empruntée).",
      "Voie (chemin) et voix (parole, voix passive).",
    ],
    reflexe: "Remplacer le mot par un équivalent qui ne se confond pas.",
  },
  {
    key: "vocabulaire",
    epreuve: "francais",
    label: "Sens des mots et contraires",
    reconnaitre: "« Signifie », « antonyme », « le plus proche », « l'intrus ». C'est le type le plus fréquent de l'épreuve.",
    etapes: [
      "Entourer le mot de la consigne : synonyme, antonyme ou intrus.",
      "Découper le mot : in- (sans), re- (de nouveau), -phobie (peur), -manie (goût excessif), -fère (qui porte).",
      "Utiliser la phrase : le contexte donne souvent le ton, positif ou négatif.",
      "Remplacer le mot par chaque proposition et garder celle qui conserve le sens.",
    ],
    exemple: "Incurie = in- (sans) + -curie (soin, comme dans cure) : manque de soin, donc négligence.",
    pieges: [
      "Le synonyme placé parmi les réponses quand on demande l'antonyme.",
      "Deux propositions proches entre elles : elles s'éliminent souvent toutes les deux.",
    ],
    reflexe: "Relire la consigne, découper le mot, puis tester dans la phrase.",
  },
  {
    key: "expressions",
    epreuve: "francais",
    label: "Expressions et proverbes",
    reconnaitre: "Un proverbe à compléter, une expression imagée à expliquer, une formule de politesse.",
    etapes: [
      "Écarter la réponse qui prend les mots au pied de la lettre.",
      "Chercher la situation dans laquelle on emploie l'expression.",
      "Pour un proverbe à compléter, faire confiance à la rime ou au rythme.",
      "Apprendre cinq expressions par jour, avec leur sens en une ligne.",
    ],
    exemple: "« Rompre la glace » : mettre fin à la gêne. « Casser la vitre » et « briser le miroir » sont des pièges littéraux.",
    pieges: [
      "« Je vous saurais gré », jamais « je vous serais gré ».",
      "Deux proverbes proches par les mots mais pas par le sens.",
    ],
    reflexe: "Éliminer le sens littéral, garder le sens figuré.",
  },
  {
    key: "nombres",
    epreuve: "francais",
    label: "Genre, pluriel et nombres en lettres",
    reconnaitre: "Un nom masculin ou féminin, un pluriel, une couleur, un nombre écrit en lettres.",
    etapes: [
      "Vingt et cent prennent un s s'ils sont multipliés et placés à la fin : quatre-vingts, deux cents, mais deux cent dix.",
      "Mille est invariable ; million et milliard s'accordent : deux millions.",
      "Couleurs : l'adjectif simple s'accorde, le nom employé comme couleur (marron, orange) reste invariable, sauf rose et mauve.",
      "Mots composés : verbe et adverbe restent invariables (des haut-parleurs, des porte-clés).",
      "Pluriels en -aux : travail, corail, émail, bail, vitrail, soupirail.",
    ],
    exemple: "« Huit cents millions » : cent est multiplié, et million est un nom, donc cent garde son s. « Quatre-vingt mille » : mille est un nombre, donc vingt perd le sien.",
    pieges: [
      "Noms masculins trompeurs : un agrume, un éloge, un pétale, un haltère.",
      "Noms féminins trompeurs : une atmosphère, une épitaphe, une oasis.",
    ],
    reflexe: "Cent et vingt : multiplié et en dernier → s ; sinon, pas de s.",
  },
  {
    key: "coherence",
    epreuve: "francais",
    label: "Connecteurs et cohérence du texte",
    reconnaitre: "Un texte à trous avec trois ou quatre mots à placer en même temps.",
    etapes: [
      "Lire tout le passage avant les propositions.",
      "Trouver la relation entre les phrases : cause (car), conséquence (donc), opposition (cependant), ajout (de plus).",
      "Choisir le trou le plus facile et éliminer les propositions qui y échouent.",
      "Relire la phrase entière avec la réponse retenue.",
    ],
    exemple: "« La différence entre les deux est que le premier…, alors que le second… » : « alors que » annonce une opposition, donc ni « ressemblance » ni « élément commun » ne conviennent.",
    pieges: [
      "Commencer par le premier trou, souvent le plus ambigu.",
      "Une proposition juste sur trois trous et fausse sur le quatrième.",
    ],
    reflexe: "Commencer par le trou le plus facile et éliminer.",
  },
];

export const typeParCle = Object.fromEntries(TYPES.map((t) => [t.key, t]));
export const typesDe = (epreuve) => TYPES.filter((t) => t.epreuve === epreuve);
export const lienMethode = (type) => {
  const t = typeParCle[type];
  return t ? `/tafem/${epreuveParCle(t.epreuve).slug}#${t.key}` : "/tafem";
};

export const LETTRES = ["A", "B", "C", "D"];
