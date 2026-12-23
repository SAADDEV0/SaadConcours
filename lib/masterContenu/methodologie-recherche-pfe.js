// Master — Méthodologie de la recherche et projet de fin d'études (PFE). Compléments par chapitre :
// titre (fixe l'adresse), description SEO, résumé et lexique, exercices 2 à 6, QCM. Écrit le 2026-12-23.
// Exemples suivis dans tout le cours : Sebou Fournitures SARL (entreprise inventée), Imane et Yassine.
const md = String.raw;

const chapitres = {
  1: {
    titre: "La recherche en gestion et l'épistémologie",
    description: "Recherche scientifique, types de recherche, positivisme, interprétativisme, constructivisme, déduction et induction : cours de Master, exercices corrigés, QCM.",
    resume: md`
## L'essentiel — Recherche et épistémologie

- Une recherche = une **question**, une **méthode** explicite et un **ajout** aux connaissances.
- Le mémoire de recherche **explique** un phénomène ; le PFE en entreprise **résout** un problème. La rigueur est la même.
- Quatre buts : explorer, décrire, expliquer, prescrire.
- Étude **transversale** : une date. Étude **longitudinale** : plusieurs dates.
- **Positivisme** : réalité extérieure au chercheur, mesures et tests.
- **Interprétativisme** : sens donné par les acteurs, entretiens et observation.
- **Constructivisme** : solution construite avec les acteurs, recherche-action.
- **Déduction** : théorie → terrain. **Induction** : terrain → théorie. **Abduction** : fait surprenant → explication plausible.
- **Réfutabilité** (Popper) : on peut imaginer une observation qui contredit l'énoncé.
- Le jury juge la **cohérence** entre question, posture et méthode, pas la posture elle-même.

### Lexique français-anglais

| Français | English |
|---|---|
| Recherche | Research |
| Question de recherche | Research question |
| Positionnement épistémologique | Epistemological stance |
| Positivisme | Positivism |
| Interprétativisme | Interpretivism |
| Constructivisme | Constructivism |
| Déduction | Deduction, deductive reasoning |
| Induction | Induction, inductive reasoning |
| Abduction | Abduction |
| Réfutabilité | Falsifiability |
| Étude transversale | Cross-sectional study |
| Étude longitudinale | Longitudinal study |
`,
    exercices: md`
### Exercice 2 — Avis, étude ou recherche ?

Classez chaque document et justifiez en une phrase.
1. Un consultant écrit dans un journal que « les PME marocaines n'aiment pas les logiciels ».
2. Un cabinet interroge 200 clients d'un hypermarché de Rabat pour choisir l'emplacement d'une caisse.
3. Un article teste, sur 150 PME et à partir de travaux antérieurs, le lien entre l'âge du dirigeant et l'usage d'un logiciel de gestion.
4. Un étudiant raconte les tâches faites pendant son stage.

<details><summary>Voir le corrigé</summary>

**1)** **Avis** : aucune méthode, aucune donnée citée.

**2)** **Étude** : la méthode existe, mais elle répond à la commande d'une entreprise et ne discute pas de travaux antérieurs.

**3)** **Recherche** : une question, des travaux antérieurs, une méthode, un résultat que l'on peut généraliser avec prudence.

**4)** **Rapport de stage** : un récit d'activités. Il deviendrait un PFE avec un problème, un diagnostic et une solution.

</details>

### Exercice 3 — Reconnaître le raisonnement

Déduction, induction ou abduction ?
1. À partir de quinze entretiens, une chercheuse propose une typologie des artisans de Safi face à la vente en ligne.
2. D'après une théorie, les petites entreprises ont moins accès au crédit. On teste cette idée sur 200 entreprises.
3. Un magasin vend plus les jours de pluie. On cherche l'explication la plus probable, puis on la vérifie avec les tickets de caisse.

<details><summary>Voir le corrigé</summary>

**1)** **Induction** : on part d'observations pour construire une idée générale.

**2)** **Déduction** : on part de la théorie, on en tire une hypothèse et on la teste.

**3)** **Abduction** : un fait surprenant conduit à une explication plausible, qui est ensuite confrontée aux données.

</details>

### Exercice 4 — Réfutable ou non ?

Pour chaque phrase, dites si elle est réfutable. Si elle ne l'est pas, réécrivez-la.
1. « Les magasins ouverts le dimanche réalisent un chiffre d'affaires hebdomadaire plus élevé. »
2. « Un vrai leader réussit toujours, tôt ou tard. »
3. « La publicité peut parfois influencer certains clients. »

<details><summary>Voir le corrigé</summary>

**1)** **Réfutable** : on compare les chiffres d'affaires de deux groupes de magasins semblables.

**2)** **Non réfutable** : en cas d'échec, on dira qu'il n'était pas un « vrai » leader ou qu'il faut attendre. Réécriture : « Les équipes dont le chef fixe des objectifs hebdomadaires dépassent plus souvent leur objectif trimestriel. »

**3)** **Non réfutable** : « peut », « parfois » et « certains » rendent la phrase vraie dans tous les cas. Réécriture : « Les clients exposés à la publicité achètent plus souvent le produit dans la semaine que les clients non exposés. »

</details>

### Exercice 5 — Une question, trois regards

Le thème est l'absentéisme dans une usine textile de Tanger. Proposez une question positiviste, une question interprétativiste et une question constructiviste, avec une méthode pour chacune.

<details><summary>Voir le corrigé</summary>

| Posture | Question | Méthode |
|---|---|---|
| **Positiviste** | Quel est l'effet de la distance entre le domicile et l'usine sur le nombre de jours d'absence ? | Fichier du personnel, corrélation |
| **Interprétativiste** | Comment les ouvrières vivent-elles leurs absences et comment les expliquent-elles ? | Entretiens semi-directifs |
| **Constructiviste** | Quel système de remplacement l'atelier peut-il construire et adopter ? | Recherche-action avec les chefs d'atelier |

Les trois questions sont valables. Elles ne donnent pas le même type de réponse : un effet mesuré, une compréhension, une solution.

</details>

### Exercice 6 — Sujet de synthèse : défendre une posture

Un étudiant écrit : « Ma recherche est positiviste car je fais des statistiques. J'ai interrogé 12 directeurs d'agence sur leur manière de vivre la digitalisation, puis j'ai calculé que 75 % sont inquiets. J'ai donc prouvé que la digitalisation inquiète les banquiers marocains. »

1. Relevez quatre erreurs.
2. Quelle posture correspond vraiment à son terrain ?
3. Rédigez un paragraphe de positionnement correct (six à huit lignes).

<details><summary>Voir le corrigé</summary>

**1)** (4 points) Le nombre ne fait pas la posture : on peut compter sans être positiviste. Un pourcentage sur 12 personnes n'a pas de sens (75 % = 9 personnes). « Prouvé » est trop fort. La généralisation à tous « les banquiers marocains » n'est pas permise par un échantillon aussi petit et choisi.

**2)** (2 points) **Interprétativiste** : il cherche comment des personnes vivent un changement.

**3)** (4 points) « Cette recherche vise à comprendre comment des directeurs d'agence vivent la digitalisation de leur métier. Nous considérons que ce changement n'a pas le même sens pour chacun : il dépend du parcours, de l'agence et des relations avec le siège. Nous adoptons donc une posture interprétativiste et un raisonnement inductif. Douze entretiens semi-directifs ont été menés auprès de profils variés. La plupart des directeurs rencontrés expriment une inquiétude, dont nous cherchons les raisons. Ce choix ne permet pas de mesurer la part de directeurs inquiets dans l'ensemble du secteur. »

</details>
`,
    qcm: [
      { q: "Qu'est-ce qui distingue d'abord une recherche d'un avis d'expert ?", choix: ["Le nombre de pages","L'usage de l'anglais","La présence de graphiques","Une méthode explicite que l'on peut refaire"], bonne: 3, explication: "Un lecteur doit pouvoir suivre et refaire le chemin du chercheur." },
      { q: "« Quel est le délai client moyen par secteur au Maroc ? » Quel est le but de cette étude ?", choix: ["Décrire","Prescrire","Explorer un phénomène inconnu","Construire une solution"], bonne: 0, explication: "On mesure une situation, sans chercher encore de cause." },
      { q: "Une étude suit les mêmes 50 PME de 2020 à 2025. Elle est :", choix: ["transversale","expérimentale","longitudinale","documentaire"], bonne: 2, explication: "Plusieurs dates sur les mêmes entreprises : c'est un « film » et non une « photo »." },
      { q: "Pour le positivisme, la réalité étudiée :", choix: ["est créée par le chercheur seul","n'est jamais observable","dépend uniquement de la langue","existe en dehors du chercheur"], bonne: 3, explication: "Le chercheur observe à distance et cherche des régularités." },
      { q: "Un étudiant veut comprendre le sens que des artisans donnent à leur métier. Quelle posture convient ?", choix: ["Le positivisme","L'interprétativisme","L'absence de posture","Le constructivisme, dans tous les cas"], bonne: 1, explication: "Le mot « sens » renvoie au point de vue des acteurs." },
      { q: "Construire un outil avec une équipe et l'essayer sur place relève plutôt :", choix: ["du positivisme","de la seule statistique","du constructivisme","de la revue de littérature"], bonne: 2, explication: "La connaissance naît de l'action commune entre le chercheur et les acteurs." },
      { q: "Partir d'une théorie pour en tirer une hypothèse à tester, c'est :", choix: ["la déduction","l'induction","la saturation","la triangulation"], bonne: 0, explication: "Le chemin va de la théorie vers le terrain." },
      { q: "Selon Popper, un énoncé est scientifique s'il est :", choix: ["admis par tous","très ancien","réfutable","écrit avec des chiffres"], bonne: 2, explication: "On doit pouvoir imaginer une observation qui le contredirait." },
      { q: "Quelle phrase est réfutable ?", choix: ["« Les clients rappelés avant l'échéance paient plus tôt. »","« Un bon manager sait toujours décider. »","« Le marché finit par avoir raison. »","« La motivation peut parfois jouer. »"], bonne: 0, explication: "Il suffit de comparer les dates de paiement de deux groupes." },
      { q: "Le mot « paradigme » a été popularisé par :", choix: ["Marc Deloof","Rensis Likert","Lee Cronbach","Thomas Kuhn"], bonne: 3, explication: "Kuhn désigne ainsi les croyances et méthodes partagées par une communauté scientifique." },
      { q: "Quelle est la différence entre un rapport de stage et un PFE ?", choix: ["Le PFE est toujours plus court","Le PFE répond à un problème avec une méthode","Le rapport de stage exige des hypothèses","Il n'y en a aucune"], bonne: 1, explication: "Raconter des tâches ne suffit pas : il faut un problème, un diagnostic et une réponse." },
      { q: "Que regarde surtout le jury dans le positionnement épistémologique ?", choix: ["Le nombre d'auteurs cités","La cohérence avec la question et la méthode","Le choix du positivisme","La longueur de la partie"], bonne: 1, explication: "Aucune posture n'est meilleure en soi : c'est l'accord entre les choix qui compte." },
    ],
  },
  2: {
    titre: "Sujet et problématique du mémoire ou du PFE",
    description: "Trouver un sujet de mémoire ou de PFE au Maroc, tester sa faisabilité et rédiger la problématique : méthode en 5 étapes, 6 exercices corrigés et QCM.",
    resume: md`
## L'essentiel — Sujet et problématique

- **Thème** : un domaine. **Sujet** : un thème délimité. **Problématique** : une question née d'une tension.
- Les bons sujets viennent d'un problème d'entreprise, d'une nouvelle règle, d'une contradiction ou d'une limite annoncée par un auteur.
- L'entonnoir : quoi, qui, où, quand, comment.
- La faisabilité se teste sur cinq critères : données, temps, littérature, compétences, intérêt.
- La problématique en cinq étapes : **constat, tension, manque, question centrale, sous-questions**.
- « Dans quelle mesure » et « comment » ouvrent la réflexion ; « est-ce que » appelle oui ou non.
- En PFE, la question relie un **symptôme**, un **enjeu chiffré** et une **action**.
- Un objectif commence par un verbe précis : mesurer, comparer, identifier, concevoir.
- L'accès aux données se demande **avant** de rédiger, par écrit.
- Chaque objectif de l'introduction reçoit une réponse dans la conclusion.

### Lexique français-anglais

| Français | English |
|---|---|
| Thème | Topic |
| Sujet de recherche | Research subject |
| Problématique | Research problem |
| Question centrale | Main research question |
| Sous-question | Sub-question |
| Objectif | Objective, aim |
| Faisabilité | Feasibility |
| Terrain | Field, fieldwork |
| Encadrant | Supervisor |
| Tuteur en entreprise | Company supervisor |
| Projet de fin d'études | Final-year project |
| Mémoire de Master | Master's thesis |
`,
    exercices: md`
### Exercice 2 — Thème, sujet ou problématique ?

Classez chaque formule.
1. Le marketing digital.
2. L'usage d'Instagram par les coopératives d'argan de la région Souss-Massa en 2026.
3. Pourquoi des coopératives très suivies sur Instagram vendent-elles si peu en ligne ?
4. L'audit interne dans les établissements publics marocains.

<details><summary>Voir le corrigé</summary>

**1)** **Thème** : un domaine entier.

**2)** **Sujet** : l'aspect, la population, le lieu et la date sont fixés.

**3)** **Problématique** : une question née d'une contradiction (beaucoup d'abonnés, peu de ventes).

**4)** Encore un **thème**, même s'il est plus étroit : il manque l'aspect étudié, le type d'établissement et la période.

</details>

### Exercice 3 — Passer un thème dans l'entonnoir

Appliquez les cinq filtres au thème « la fidélisation des clients » pour une salle de sport de Casablanca qui a 600 abonnés et un fichier des renouvellements.

<details><summary>Voir le corrigé</summary>

| Filtre | Choix possible |
|---|---|
| **Quoi** | Le non-renouvellement de l'abonnement |
| **Qui** | Les abonnés dont l'abonnement annuel s'est terminé |
| **Où** | Une salle de sport de Casablanca |
| **Quand** | Janvier à juin 2026 |
| **Comment** | Fichier des renouvellements et entretiens courts |

Sujet obtenu : « Le non-renouvellement des abonnements annuels dans une salle de sport de Casablanca, janvier-juin 2026 ». D'autres choix sont acceptés s'ils sont précis et faisables.

</details>

### Exercice 4 — Noter la faisabilité

Un étudiant veut étudier « la rémunération des dirigeants des entreprises familiales de Fès ». Il n'a aucun contact, dispose de quatre mois, a trouvé sept articles, maîtrise les entretiens, et le sujet intéresse son encadrant et les entreprises. Notez les cinq critères de 0 à 2 et décidez.

<details><summary>Voir le corrigé</summary>

| Critère | Note | Raison |
|---|:--:|---|
| Données | 0 | Aucun contact, information très sensible |
| Temps | 1 | Quatre mois, c'est juste |
| Littérature | 1 | Sept articles |
| Compétences | 2 | Entretiens maîtrisés |
| Intérêt | 2 | Utile aux deux |
| **Total** | **6** | En dessous de 7 |

Le sujet doit être retravaillé. On garde les entreprises familiales, mais on choisit une question moins sensible : « Comment les entreprises familiales de Fès préparent-elles la transmission au successeur ? » Il faut trouver trois entreprises d'accord avant de valider.

</details>

### Exercice 5 — Chiffrer l'enjeu d'un PFE

Une entreprise de Mohammedia réalise 24 000 000 DH de CA TTC. Ses créances clients sont de 6 000 000 DH TTC. Ses concurrents sont payés en 60 jours.

1. Calculez le délai client.
2. Calculez les créances si l'entreprise était payée comme ses concurrents, puis la trésorerie libérée.
3. Rédigez la problématique du PFE.

<details><summary>Voir le corrigé</summary>

**1)** 6 000 000 ÷ 24 000 000 × 360 = **90 jours**.

**2)** 24 000 000 × 60 ÷ 360 = **4 000 000 DH**. Trésorerie libérée : 6 000 000 − 4 000 000 = **2 000 000 DH**.

**3)** « Les clients de l'entreprise paient en 90 jours, contre 60 chez ses concurrents, ce qui immobilise 2 000 000 DH. Comment organiser la facturation et la relance pour ramener ce délai à 60 jours sans perdre de clients ? »

</details>

### Exercice 6 — Sujet de synthèse : une problématique complète

Vous disposez de ces données fictives sur une école privée de Salé : 420 élèves en 2023, 455 en 2024, 460 en 2025 ; taux de réinscription de 88 %, 81 % et 74 % ; budget publicitaire de 60 000, 110 000 et 180 000 DH.

1. Calculez la hausse du nombre d'élèves et celle du budget publicitaire entre 2023 et 2025.
2. Rédigez le constat, la tension et le manque.
3. Rédigez la question centrale et trois sous-questions.
4. Dites pourquoi « En quoi la mauvaise qualité des professeurs fait-elle fuir les élèves ? » est une mauvaise question.

<details><summary>Voir le corrigé</summary>

**1)** (2 points) Élèves : (460 − 420) ÷ 420 = **+9,5 %**. Budget : (180 000 − 60 000) ÷ 60 000 = **+200 %**.

**2)** (3 points) **Constat** : le nombre d'élèves progresse peu, malgré un budget publicitaire multiplié par trois. **Tension** : l'école attire, mais elle garde de moins en moins : la réinscription passe de 88 % à 74 %. **Manque** : la direction connaît le nombre de départs, mais pas leurs raisons.

**3)** (3 points) « Pourquoi une école qui attire davantage de nouveaux élèves en perd-elle de plus en plus, et comment améliorer la réinscription ? » Sous-questions : à quel niveau les départs se concentrent-ils ? Quelles raisons les familles donnent-elles ? Quelles actions coûteraient moins que la publicité actuelle ?

**4)** (2 points) Elle contient déjà sa réponse. Elle suppose que les professeurs sont mauvais et qu'ils sont la cause des départs. Les causes possibles sont nombreuses : prix, transport, déménagement, relation avec l'administration.

</details>
`,
    qcm: [
      { q: "« Les délais de paiement au Maroc » est :", choix: ["une problématique","une hypothèse","un thème","un objectif"], bonne: 2, explication: "Rien n'est encore délimité et aucune question n'est posée." },
      { q: "Dans la construction de la problématique, la tension est :", choix: ["ce qui étonne ou se contredit","la liste des auteurs","le calendrier","la conclusion provisoire"], bonne: 0, explication: "Sans tension, on obtient une question dont la réponse est évidente." },
      { q: "Quelle question ouvre le mieux une recherche ?", choix: ["« Est-ce que la relance existe ? »","« La relance est-elle bonne ? »","« Dans quelle mesure la relance réduit-elle le délai ? »","« Qui a inventé la relance ? »"], bonne: 2, explication: "Elle est précise, ouverte et vérifiable par des données." },
      { q: "« En quoi le retard ruine-t-il les PME ? » Quel est le défaut ?", choix: ["La réponse est déjà dans la question","Elle est trop courte","Elle ne cite aucun auteur","Elle commence mal"], bonne: 0, explication: "On suppose que le retard ruine les PME au lieu de le vérifier." },
      { q: "Avec un CA TTC de 18 000 000 DH, une réduction de 27 jours du délai client libère :", choix: ["486 000 DH","2 700 000 DH","666 667 DH","1 350 000 DH"], bonne: 3, explication: "18 000 000 ÷ 360 × 27 = 1 350 000 DH." },
      { q: "Quand faut-il demander l'accès aux données d'une entreprise ?", choix: ["Après la rédaction du chapitre 1","Avant de valider le sujet","Pendant la soutenance","Une fois les hypothèses testées"], bonne: 1, explication: "Un refus tardif oblige à changer de sujet." },
      { q: "Quel verbe convient le mieux à un objectif de recherche ?", choix: ["Parler de","Mesurer","S'intéresser à","Évoquer"], bonne: 1, explication: "Un objectif doit dire une action dont on peut vérifier le résultat." },
      { q: "Combien de questions centrales un mémoire doit-il avoir ?", choix: ["Trois","Autant que de chapitres","Cinq au minimum","Une seule"], bonne: 3, explication: "Les sous-questions découpent la question centrale, elles ne la remplacent pas." },
      { q: "Un critère de faisabilité est noté 0 pour les données. Que faire ?", choix: ["Changer de terrain ou de question","Inventer des données plausibles","Allonger la partie théorique","Commencer et voir ensuite"], bonne: 0, explication: "Sans données, aucune hypothèse ne peut être vérifiée." },
      { q: "QQOQCP sert à :", choix: ["calculer un échantillon","présenter la bibliographie","délimiter le problème sans rien oublier","noter une soutenance"], bonne: 2, explication: "Qui, quoi, où, quand, comment, pourquoi : on fait le tour de la situation." },
      { q: "D'où un sujet peut-il venir directement ?", choix: ["Du sommaire d'un ancien mémoire recopié","Du hasard d'un moteur de recherche","De la seule envie d'aller vite","De la limite annoncée dans un article"], bonne: 3, explication: "Les auteurs terminent souvent par des pistes de recherche." },
      { q: "La problématique d'un PFE en entreprise relie :", choix: ["trois théories opposées","un symptôme, un enjeu et une action","l'histoire et l'organigramme","un auteur et une citation"], bonne: 1, explication: "L'entreprise attend une réponse utile à un problème chiffré." },
    ],
  },
  3: {
    titre: "La revue de littérature",
    description: "Trouver et trier les articles, remplir une matrice de lecture, rédiger la synthèse et citer en APA : méthode de Master, 6 exercices corrigés et un QCM.",
    resume: md`
## L'essentiel — Revue de littérature

- Une revue de littérature est une **synthèse organisée et critique**, pas une liste de résumés.
- Quatre fonctions : définir, situer, justifier les hypothèses, préparer la discussion.
- Thèses marocaines : Toubkal et Otrohati. Articles marocains : portail des revues IMIST. Monde : Google Scholar.
- Trois gestes : remonter les références, descendre les citations, traduire la question en anglais.
- Quatre passes de tri : titre, résumé, introduction et conclusion, texte entier.
- La **matrice** a une ligne par texte. On la lit **en colonnes** pour voir les accords, les désaccords et le manque.
- Un paragraphe part d'une **idée**, puis fait parler plusieurs auteurs.
- APA : (Auteur, année) ; citation exacte avec la page ; « et al. » à partir de trois auteurs.
- Source de seconde main : « B, cité par A » ; seul A entre en bibliographie.
- On ne cite **jamais** un texte que l'on n'a pas ouvert.

### Lexique français-anglais

| Français | English |
|---|---|
| Revue de littérature | Literature review |
| Article scientifique | Journal article |
| Comité de lecture | Peer review |
| Résumé d'article | Abstract |
| Mots-clés | Keywords |
| Matrice de lecture | Literature matrix |
| Manque dans la recherche | Research gap |
| Cadre théorique | Theoretical framework |
| Référence | Reference |
| Citation exacte | Direct quotation |
| Paraphrase | Paraphrase |
| Plagiat | Plagiarism |
`,
    exercices: md`
### Exercice 2 — Choisir la bonne source

Où cherchez-vous en premier ?
1. Une thèse soutenue à Fès sur la microfinance.
2. Le nombre de chômeurs diplômés au Maroc.
3. Un article américain sur la fidélité des clients.
4. Les comptes annuels d'une société cotée à Casablanca.

<details><summary>Voir le corrigé</summary>

**1)** **Toubkal ou Otrohati**, les catalogues de thèses marocaines.

**2)** Le **HCP**, qui publie les enquêtes sur l'emploi.

**3)** **Google Scholar**, avec des mots-clés en anglais : *customer loyalty*.

**4)** Le site de l'**AMMC** ou celui de la société : les sociétés cotées publient leurs états financiers.

</details>

### Exercice 3 — Corriger des références

Corrigez les erreurs dans le texte ou dans la bibliographie.
1. « Marc Deloof (2003, *Journal of Business Finance & Accounting*, pages 573-588) montre que… » (dans le texte)
2. « (Petersen, Rajan, Trade credit: Theories and evidence) » (dans le texte)
3. Vous avez lu une idée de Kuhn dans un manuel de 2014, et vous écrivez « (Kuhn, 1962) ».

<details><summary>Voir le corrigé</summary>

**1)** Dans le texte, le nom et l'année suffisent : « **Deloof (2003) montre que…** ». La revue et les pages vont en bibliographie.

**2)** Il faut l'année, pas le titre : « **(Petersen et Rajan, 1997)** ».

**3)** C'est une citation de seconde main. Écrivez « **Kuhn, cité par [auteur du manuel] (2014)** » et placez le manuel en bibliographie. Mieux : ouvrez l'ouvrage de Kuhn.

</details>

### Exercice 4 — Du catalogue à la synthèse

Trois textes fictifs portent sur le télétravail. T1 (2020) : il augmente la productivité des cadres. T2 (2021) : il isole les débutants. T3 (2023) : son effet est positif jusqu'à deux jours par semaine, puis négatif.

Rédigez un paragraphe de synthèse de quatre à six lignes, avec une idée directrice et un manque.

<details><summary>Voir le corrigé</summary>

« L'effet du télétravail dépend des personnes et de sa durée. Chez les cadres, il augmente la productivité (T1, 2020). Les débutants, eux, souffrent de l'isolement (T2, 2021). La durée peut expliquer cette différence : l'effet est positif jusqu'à deux jours par semaine, puis il s'inverse (T3, 2023). Aucun de ces trois textes n'étudie les centres de services marocains, où beaucoup de salariés débutent. »

**Points à vérifier** : la première phrase donne l'idée, les textes sont reliés entre eux, la dernière phrase annonce le manque.

</details>

### Exercice 5 — Suivre un tri

Une étudiante trouve 120 titres. Elle garde 45 % après lecture des titres, puis 50 % du reste après lecture des résumés, puis 14 textes après l'introduction et la conclusion.

1. Combien de textes reste-t-il à chaque étape ?
2. Quelle part du départ lira-t-elle en entier ?
3. Lire un texte complet lui prend trois heures. Combien de semaines faut-il à raison de 14 heures par semaine ?

<details><summary>Voir le corrigé</summary>

**1)** 120 × 45 % = **54** ; 54 × 50 % = **27** ; puis **14**.

**2)** 14 ÷ 120 = **11,7 %**.

**3)** 14 × 3 = 42 heures ; 42 ÷ 14 = **3 semaines**. Le tri n'est donc pas une perte de temps : lire les 120 textes demanderait 360 heures.

</details>

### Exercice 6 — Sujet de synthèse : critiquer une revue

Extrait d'un brouillon (fictif) : « Selon Wikipédia, la motivation est importante. Un auteur (2009) parle de motivation. Un autre (1998) aussi. Beaucoup de chercheurs sont d'accord. Au Maroc, il n'existe aucune étude. Nous allons donc étudier la motivation. »

1. Relevez cinq défauts.
2. Donnez un plan de recherche documentaire en quatre étapes pour corriger ce texte.
3. Rédigez la phrase de positionnement qui devrait terminer la revue, pour une étude sur la motivation des infirmiers dans les cliniques de Marrakech.

<details><summary>Voir le corrigé</summary>

**1)** (5 points) Wikipédia sert de source de définition ; les auteurs ne sont pas nommés ; les idées sont citées sans être expliquées ; « beaucoup de chercheurs » n'est pas une référence ; « aucune étude au Maroc » est affirmé sans dire où l'on a cherché. On peut ajouter que les sources sont anciennes.

**2)** (3 points) Définir la motivation avec un manuel reconnu ; chercher sur Google Scholar *nurses AND motivation AND hospital* ; chercher sur Toubkal et sur le portail des revues IMIST les travaux marocains sur les soignants ; remplir une matrice et la lire en colonnes.

**3)** (2 points) « Nous retenons la distinction entre motivation liée au travail lui-même et motivation liée à la récompense. Dans les bases consultées, les travaux trouvés portent surtout sur l'hôpital public ; notre étude s'intéresse aux infirmiers des cliniques privées de Marrakech. » La formule « dans les bases consultées » est prudente et vérifiable. Elle ne s'écrit qu'après une vraie recherche.

</details>
`,
    qcm: [
      { q: "Une revue de littérature est :", choix: ["une liste de résumés d'articles","une synthèse critique et organisée","la bibliographie finale","une histoire de l'entreprise"], bonne: 1, explication: "Elle fait dialoguer les auteurs autour d'idées." },
      { q: "Comment repère-t-on un manque dans une matrice de lecture ?", choix: ["En comptant les pages","En lisant les colonnes","En triant par ordre alphabétique","En lisant seulement la première ligne"], bonne: 1, explication: "La colonne « terrain » ou « méthode » montre ce qui n'a pas été étudié." },
      { q: "Où cherche-t-on une thèse marocaine ?", choix: ["L'AMMC","La Bourse de Casablanca","Le Bulletin officiel","Toubkal"], bonne: 3, explication: "Toubkal est le catalogue national des thèses, géré par l'IMIST." },
      { q: "En APA, comment cite-t-on un article de quatre auteurs dans le texte ?", choix: ["(Premier auteur et al., année)","(Titre de l'article, année)","(Les quatre prénoms)","(Revue, volume, pages)"], bonne: 0, explication: "À partir de trois auteurs, on écrit le premier nom suivi de « et al. »." },
      { q: "Une citation exacte exige :", choix: ["seulement l'année","l'accord écrit de l'auteur","des guillemets et le numéro de page","une traduction anglaise"], bonne: 2, explication: "Le lecteur doit pouvoir retrouver le passage." },
      { q: "Vous lisez A, qui cite B. Vous n'avez pas trouvé B. Que mettez-vous en bibliographie ?", choix: ["B","Ni l'un ni l'autre","Le moteur de recherche","A"], bonne: 3, explication: "On ne référence que ce que l'on a lu : « B, cité par A »." },
      { q: "Un étudiant trouve 64 titres et lit 16 textes en entier. Quelle est la part retenue ?", choix: ["16 %","25 %","40 %","48 %"], bonne: 1, explication: "16 ÷ 64 = 0,25." },
      { q: "Que signifie « Cité par » dans Google Scholar ?", choix: ["Les auteurs cités dans ce texte","Le nombre de pages","Les travaux publiés ensuite qui citent ce texte","Les membres du jury"], bonne: 2, explication: "C'est le moyen de trouver des travaux plus récents sur la même question." },
      { q: "Quel paragraphe est une synthèse ?", choix: ["Une idée appuyée par plusieurs auteurs reliés","Un auteur par phrase, sans lien","Trois citations à la suite","Une définition de dictionnaire"], bonne: 0, explication: "La synthèse part de l'idée et met les auteurs en relation." },
      { q: "Un outil d'IA vous propose une référence parfaite pour votre idée. Que faites-vous ?", choix: ["Je la cite, car elle est précise","Je change seulement l'année","Je cherche le texte et je l'ouvre avant de le citer","Je la place en annexe"], bonne: 2, explication: "Certaines références proposées n'existent pas." },
      { q: "Quel plan convient quand les auteurs s'opposent ?", choix: ["Un plan par débat","Un plan alphabétique","Un plan par nombre de pages","Un plan par éditeur"], bonne: 0, explication: "On présente les deux positions, puis ce qui les explique." },
      { q: "Deloof (2003) étudie de grandes entreprises belges. Que peut écrire un étudiant marocain ?", choix: ["Le résultat vaut pour toutes les entreprises","L'étude est inutilisable","L'étude prouve la situation au Maroc","Le résultat doit être vérifié sur des PME marocaines"], bonne: 3, explication: "Un résultat dépend de son contexte : c'est une bonne raison de le tester ailleurs." },
    ],
  },
  4: {
    titre: "Hypothèses, variables et modèle conceptuel",
    description: "Variable expliquée, explicative, médiatrice, modératrice, hypothèses testables et modèle conceptuel : cours de Master avec 6 exercices corrigés et un QCM.",
    resume: md`
## L'essentiel — Hypothèses et modèle

- Un **concept** est abstrait ; une **variable** prend des valeurs que l'on observe.
- **Y** : variable expliquée. **X** : variable explicative.
- **Médiateur** : il transporte l'effet (X → M → Y). **Modérateur** : il renforce ou affaiblit l'effet.
- **Variables de contrôle** : taille, secteur, âge, pour écarter d'autres explications.
- Une bonne hypothèse est fondée, claire, orientée, vérifiable et simple (une relation).
- Le paragraphe avant l'hypothèse suit le schéma : mécanisme → auteur → conséquence attendue.
- **H₀** dit qu'il n'y a pas d'effet ; le test cherche à la rejeter.
- En qualitatif : des **propositions**. En PFE : des **hypothèses de diagnostic**.
- Modèle : une boîte par variable, une flèche par hypothèse, cinq hypothèses au maximum.
- **Opérationnaliser** : concept → dimensions → indicateurs.
- Corrélation n'est pas causalité : pensez à la causalité inverse et à la troisième variable.

### Lexique français-anglais

| Français | English |
|---|---|
| Concept | Construct, concept |
| Variable expliquée | Dependent variable |
| Variable explicative | Independent variable |
| Médiateur | Mediator |
| Modérateur | Moderator |
| Variable de contrôle | Control variable |
| Hypothèse | Hypothesis |
| Hypothèse nulle | Null hypothesis |
| Modèle conceptuel | Conceptual model |
| Opérationnalisation | Operationalization |
| Indicateur | Indicator, item |
| Causalité | Causality |
`,
    exercices: md`
### Exercice 2 — Trouver X et Y

Donnez la variable explicative et la variable expliquée.
1. L'effet du prix sur la quantité vendue de jus à Berkane.
2. Les ventes d'un site dépendent du délai de livraison.
3. Les étudiants qui travaillent en groupe obtiennent-ils de meilleures notes ?

<details><summary>Voir le corrigé</summary>

**1)** X : le **prix**. Y : la **quantité vendue**.

**2)** X : le **délai de livraison**. Y : les **ventes**. L'ordre des mots ne compte pas : on cherche ce qui agit.

**3)** X : le **travail en groupe** (oui ou non). Y : la **note**.

</details>

### Exercice 3 — Réparer des hypothèses

Dites pourquoi chaque hypothèse est faible, puis corrigez-la.
1. « Le marketing est essentiel pour les coopératives. »
2. « Le prix et la qualité influencent la satisfaction et la fidélité. »
3. « Il y a peut-être un lien entre la formation et les erreurs de caisse. »

<details><summary>Voir le corrigé</summary>

**1)** C'est un jugement. → « Les coopératives présentes sur un salon professionnel vendent à un plus grand nombre de villes. »

**2)** Elle contient quatre relations. → « Plus la qualité perçue est élevée, plus la satisfaction est forte », puis une hypothèse pour chacune des autres.

**3)** Elle n'a pas de sens précis et ne peut pas être contredite. → « Les caissiers formés font moins d'erreurs de caisse que les autres. »

</details>

### Exercice 4 — Médiateur ou modérateur ?

1. La publicité améliore l'image de la marque, et l'image fait monter les ventes. Rôle de l'image ?
2. La publicité fait monter les ventes, surtout chez les jeunes. Rôle de l'âge ?
3. L'expérience du vendeur augmente les ventes parce qu'elle améliore l'écoute du client. Rôle de l'écoute ?

<details><summary>Voir le corrigé</summary>

**1)** **Médiateur** : l'effet passe par l'image.

**2)** **Modérateur** : l'âge rend l'effet plus fort ou plus faible.

**3)** **Médiateur** : « parce que » signale souvent le chemin de l'effet.

</details>

### Exercice 5 — Décomposer un effet

Dans une étude fictive de 110 hôtels, l'effet total de la formation du personnel sur la note des clients est de 0,50. L'effet direct est de 0,20. Le reste passe par la qualité de l'accueil.

1. Calculez l'effet indirect et sa part dans l'effet total.
2. La médiation est-elle partielle ou totale ?
3. Que conseiller à un directeur d'hôtel ?

<details><summary>Voir le corrigé</summary>

**1)** 0,50 − 0,20 = **0,30**, soit 0,30 ÷ 0,50 = **60 %** de l'effet total.

**2)** **Partielle** : il reste un effet direct de 0,20. Il faudrait vérifier que les deux effets sont significatifs.

**3)** La formation agit surtout en améliorant l'accueil. Le directeur doit donc choisir une formation à l'accueil, puis suivre cet indicateur, et pas seulement compter les heures de formation.

</details>

### Exercice 6 — Sujet de synthèse : du sujet au tableau de mesure

Sujet : « L'effet de la qualité du service après-vente sur la fidélité des clients d'un vendeur d'électroménager à Oujda ». Les lectures suggèrent que l'effet passe par la confiance et qu'il est plus fort pour les appareils chers.

1. Donnez le rôle de chaque variable.
2. Formulez quatre hypothèses.
3. Opérationnalisez la fidélité avec trois indicateurs, dont un tiré du fichier clients.
4. Le vendeur constate que les clients qui ont appelé le service après-vente rachètent moins. Doit-il fermer ce service ?

<details><summary>Voir le corrigé</summary>

**1)** (2 points) X : qualité du service après-vente. Y : fidélité. Médiateur : confiance. Modérateur : prix de l'appareil.

**2)** (3 points) **H1** : plus la qualité du service est élevée, plus la fidélité est forte. **H2** : plus la qualité est élevée, plus la confiance est forte. **H3** : plus la confiance est forte, plus la fidélité est forte. **H4** : l'effet de la qualité sur la fidélité est plus fort pour les appareils chers.

**3)** (2 points) Nombre d'achats en 24 mois (fichier clients) ; intention de racheter dans ce magasin (1 à 5) ; intention de le recommander (1 à 5).

**4)** (3 points) **Non.** Les clients qui appellent ont eu une panne : c'est la panne, une troisième variable, qui peut réduire le rachat. Il faut comparer des clients qui ont **tous** eu une panne, selon la qualité de la réponse reçue.

</details>
`,
    qcm: [
      { q: "Dans « l'effet du délai client sur la trésorerie », la variable expliquée est :", choix: ["le délai client","le secteur","la taille","la trésorerie"], bonne: 3, explication: "C'est elle que l'on cherche à expliquer." },
      { q: "Un médiateur :", choix: ["supprime la variable Y","transporte l'effet de X vers Y","mesure la taille de l'échantillon","remplace l'hypothèse nulle"], bonne: 1, explication: "X agit sur M, et M agit sur Y." },
      { q: "L'effet de la publicité est plus fort chez les jeunes. L'âge est :", choix: ["un médiateur","la variable expliquée","un modérateur","une hypothèse nulle"], bonne: 2, explication: "L'âge règle la force de la relation." },
      { q: "Effet total 0,41 et effet direct 0,19. L'effet indirect vaut :", choix: ["0,22","0,60","0,08","0,46"], bonne: 0, explication: "0,41 − 0,19 = 0,22." },
      { q: "Quelle hypothèse est correctement formulée ?", choix: ["« La livraison est un sujet important. »","« La livraison pourrait avoir un impact. »","« Plus le délai de livraison est long, plus la satisfaction est faible. »","« Prix et délai jouent sur ventes et image. »"], bonne: 2, explication: "Une seule relation, un sens clair, des variables mesurables." },
      { q: "L'hypothèse nulle affirme :", choix: ["l'absence d'effet ou de différence","que la recherche est inutile","que H1 est vraie","que l'échantillon est vide"], bonne: 0, explication: "Le test statistique cherche à la rejeter." },
      { q: "Passer du concept aux indicateurs s'appelle :", choix: ["la saturation","la triangulation","la bibliographie","l'opérationnalisation"], bonne: 3, explication: "On rend le concept observable." },
      { q: "« Petite, moyenne, grande entreprise » est une variable :", choix: ["quantitative continue","qualitative ordinale","qualitative nominale","impossible à classer"], bonne: 1, explication: "Les catégories ont un ordre, mais pas de distance chiffrée." },
      { q: "Dans une enquête qualitative, on parle plutôt de :", choix: ["valeurs critiques","propositions","degrés de liberté","variances"], bonne: 1, explication: "On explore, on ne teste pas statistiquement." },
      { q: "Les ventes de glaces et de lunettes de soleil montent ensemble. L'explication probable est :", choix: ["les glaces font acheter des lunettes","les lunettes font manger des glaces","une erreur de calcul","une troisième variable, la chaleur"], bonne: 3, explication: "Une cause commune crée la corrélation." },
      { q: "Pourquoi reprendre une échelle déjà publiée ?", choix: ["Elle a été testée et permet de comparer","Elle dispense de tout pré-test","Elle garantit que H1 est vraie","Elle évite de citer son auteur"], bonne: 0, explication: "Il faut quand même l'adapter, la tester et la citer." },
      { q: "Que doit avoir chaque flèche d'un modèle conceptuel ?", choix: ["Une couleur différente","Une annexe","Une hypothèse","Un entretien"], bonne: 2, explication: "Une flèche sans hypothèse est une affirmation non justifiée." },
    ],
  },
  5: {
    titre: "Le protocole de recherche",
    description: "Choisir entre qualitatif, quantitatif et mixte, assurer la validité, respecter la loi 09-08 et planifier : protocole de recherche de Master, exercices et QCM.",
    resume: md`
## L'essentiel — Protocole de recherche

- Le protocole dit ce que l'on fera **avant** de le faire ; il tient en quatre à six pages.
- **Qualitatif** : comment, pourquoi. **Quantitatif** : combien, quel effet. **Mixte** : les deux, si le temps le permet.
- Stratégies : enquête, étude de cas, données secondaires, recherche-action, expérimentation.
- **Validité** : mesurer ce que l'on veut mesurer. **Fiabilité** : obtenir le même résultat en recommençant.
- Validité **interne** : est-ce bien X ? Validité **externe** : peut-on généraliser ?
- **Triangulation** : vérifier une information par plusieurs sources.
- Commencer par les données **secondaires**, puis produire des données **primaires**.
- **Loi 09-08** : finalité, données non excessives, consentement, information, formalités auprès de la CNDP.
- **Anonyme** : personne ne peut retrouver l'auteur. **Confidentiel** : le chercheur le connaît, mais ne le nomme pas.
- Le calendrier se construit à partir de la date de dépôt, avec une marge et un plan de secours.
- Test final : question → posture → méthode → données → analyse.

### Lexique français-anglais

| Français | English |
|---|---|
| Protocole de recherche | Research proposal, research design |
| Méthode qualitative | Qualitative method |
| Méthode quantitative | Quantitative method |
| Méthode mixte | Mixed methods |
| Étude de cas | Case study |
| Recherche-action | Action research |
| Données primaires | Primary data |
| Données secondaires | Secondary data |
| Validité interne, externe | Internal, external validity |
| Fiabilité | Reliability |
| Triangulation | Triangulation |
| Consentement éclairé | Informed consent |
`,
    exercices: md`
### Exercice 2 — Choisir la méthode

Qualitative, quantitative ou mixte ?
1. Quelle part des étudiants de Meknès utilise une application bancaire ?
2. Comment les infirmières vivent-elles le travail de nuit ?
3. Quels freins empêchent les épiciers d'accepter la carte, et quel est le poids de chacun ?

<details><summary>Voir le corrigé</summary>

**1)** **Quantitative** : on cherche une proportion.

**2)** **Qualitative** : on cherche un vécu.

**3)** **Mixte** : des entretiens pour trouver les freins, puis un questionnaire pour mesurer leur poids.

</details>

### Exercice 3 — Valide ou fiable ?

1. Une horloge avance toujours de dix minutes.
2. Un questionnaire sur la « motivation » ne pose que des questions sur le salaire.
3. Deux enquêteurs notent la même agence, l'un 5 sur 10, l'autre 9 sur 10.

<details><summary>Voir le corrigé</summary>

**1)** **Fiable** (toujours la même erreur), mais **pas valide**.

**2)** Problème de **validité** : le salaire n'est qu'une partie de la motivation.

**3)** Problème de **fiabilité** : la grille n'est pas assez précise. Il faut décrire ce que vaut chaque note, puis former les enquêteurs.

</details>

### Exercice 4 — Appliquer la loi 09-08

Une étudiante prépare un questionnaire en ligne sur les soins dentaires. Elle demande : nom, téléphone, ville, âge, maladies chroniques et satisfaction.

1. Quelles données posent problème, et pourquoi ?
2. Que doit-elle changer pour que l'enquête soit anonyme ?
3. Rédigez le texte d'information.

<details><summary>Voir le corrigé</summary>

**1)** Le **nom** et le **téléphone** identifient la personne. Les **maladies** sont des données de santé, donc des données **sensibles**, soumises à une autorisation préalable (art. 12).

**2)** Supprimer le nom, le téléphone et la question sur les maladies. Remplacer l'âge exact par des tranches. Vérifier que l'outil n'enregistre pas l'adresse électronique.

**3)** « Étudiante en Master, je mène une enquête sur la satisfaction des patients des cabinets dentaires. Le questionnaire dure 4 minutes. Il est anonyme et facultatif : vous pouvez l'arrêter à tout moment. Les réponses servent uniquement à mon mémoire et seront supprimées après la soutenance. »

</details>

### Exercice 5 — Construire un calendrier

Le dépôt est fixé au 1er juin. L'étudiant prévoit : lectures 4 semaines, protocole 2 semaines, collecte 5 semaines, analyse 3 semaines, rédaction finale 3 semaines, relecture 1 semaine, marge 2 semaines.

1. Combien de semaines faut-il au total ?
2. À quelle date doit-il commencer, environ ?
3. L'entreprise n'ouvre ses données que huit semaines avant le dépôt. Le calendrier tient-il ? Que faire ?

<details><summary>Voir le corrigé</summary>

**1)** 4 + 2 + 5 + 3 + 3 + 1 + 2 = **20 semaines**.

**2)** 20 semaines avant le 1er juin, soit 140 jours : vers le **12 janvier**.

**3)** **Non.** À partir de la collecte, il faut 5 + 3 + 3 + 1 = 12 semaines, sans compter la marge. Il n'en a que 8. Solutions : obtenir une partie des données plus tôt, réduire la collecte à trois semaines sur un échantillon plus petit, ou rédiger les deux premiers chapitres avant l'ouverture. Il faut en parler tout de suite avec l'encadrant.

</details>

### Exercice 6 — Sujet de synthèse : rédiger un protocole d'une page

Sujet : « L'effet d'un message de rappel sur les rendez-vous manqués dans un centre de soins de Khouribga ». Le centre donne 200 rendez-vous par semaine ; 18 % sont manqués.

1. Calculez le nombre de rendez-vous manqués par semaine.
2. Proposez une stratégie de recherche et expliquez comment former deux groupes comparables.
3. Précisez les données à recueillir et les précautions de la loi 09-08.
4. Citez une menace pour la validité interne et une pour la validité externe.

<details><summary>Voir le corrigé</summary>

**1)** (1 point) 200 × 18 % = **36 rendez-vous**.

**2)** (3 points) Une **expérimentation** : pendant quatre semaines, chaque rendez-vous est tiré au sort. La moitié des patients reçoit un rappel la veille, l'autre non. Le tirage au sort rend les groupes comparables. On compare ensuite les deux taux d'absence.

**3)** (3 points) Seulement : groupe (rappel ou non), présence (oui ou non), service et tranche d'âge. Le centre envoie lui-même les messages ; l'étudiant reçoit un fichier sans nom, sans téléphone et sans motif médical. L'accord écrit du centre est nécessaire, et l'établissement précise les formalités auprès de la CNDP, car il s'agit de patients.

**4)** (3 points) **Interne** : un patient du groupe sans rappel est prévenu par un proche qui a reçu le message. **Externe** : un seul centre, dans une ville moyenne ; le résultat peut être différent à Casablanca.

</details>
`,
    qcm: [
      { q: "Quand choisir une méthode qualitative ?", choix: ["Pour comprendre comment et pourquoi","Pour estimer une proportion","Pour calculer une moyenne nationale","Pour éviter de lire des articles"], bonne: 0, explication: "Elle donne de la profondeur, pas des pourcentages." },
      { q: "Une balance ajoute toujours 2 kg. Elle est :", choix: ["valide mais non fiable","valide et fiable","ni valide ni fiable","fiable mais non valide"], bonne: 3, explication: "L'erreur est constante : le résultat se répète, mais il est faux." },
      { q: "La validité externe concerne :", choix: ["l'orthographe du questionnaire","la possibilité de généraliser","le calcul de l'alpha","la durée des entretiens"], bonne: 1, explication: "Elle dépend surtout de l'échantillon et du contexte." },
      { q: "Confronter entretiens, documents et observation s'appelle :", choix: ["la réfutation","la triangulation","la modération","la pagination"], bonne: 1, explication: "Plusieurs sources rendent la conclusion plus sûre." },
      { q: "Les bilans publiés par une société cotée sont des données :", choix: ["primaires","sensibles","qualitatives par nature","secondaires"], bonne: 3, explication: "Elles existent déjà, vous ne les avez pas produites." },
      { q: "Quelle loi marocaine protège les données personnelles ?", choix: ["La loi 09-08","La loi 69-21","La loi 17-95","La loi 15-95"], bonne: 0, explication: "La loi 69-21 traite des délais de paiement, la 17-95 des sociétés anonymes et la 15-95 du Code de commerce." },
      { q: "Un questionnaire est anonyme si :", choix: ["le chercheur garde les noms pour lui","seul l'encadrant connaît les noms","personne ne peut retrouver l'auteur de la réponse","les noms figurent en annexe"], bonne: 2, explication: "Si le chercheur connaît les noms, on parle de confidentialité." },
      { q: "Selon la loi 09-08, les données collectées doivent être :", choix: ["aussi nombreuses que possible","conservées sans limite","publiées avec les noms","pertinentes et non excessives"], bonne: 3, explication: "C'est l'article 3 : on demande seulement ce qui sert à l'objectif." },
      { q: "Pourquoi tirer au sort les deux groupes d'une expérimentation ?", choix: ["Pour réduire le questionnaire","Pour les rendre comparables","Pour supprimer l'hypothèse","Pour éviter le consentement"], bonne: 1, explication: "La différence observée vient alors probablement de l'action testée." },
      { q: "Quelle forme mixte sert à construire un bon questionnaire ?", choix: ["Un questionnaire, puis rien","Deux questionnaires identiques","Des entretiens, puis un questionnaire","Une bibliographie, puis une annexe"], bonne: 2, explication: "Les entretiens donnent les mots et les thèmes à mesurer." },
      { q: "Une posture interprétativiste avec 40 questions fermées est :", choix: ["incohérente","idéale","obligatoire en gestion","plus rapide, donc meilleure"], bonne: 0, explication: "On ne saisit pas un vécu avec des cases à cocher." },
      { q: "Comment construire le calendrier ?", choix: ["En commençant par la bibliographie finale","Sans marge, pour rester motivé","En partant de la date de dépôt","Après la collecte"], bonne: 2, explication: "On remonte les étapes et on garde une marge pour les imprévus." },
    ],
  },
  6: {
    titre: "L'enquête qualitative : entretiens, étude de cas et codage",
    description: "Guide d'entretien, saturation, étude de cas, codage thématique et kappa de Cohen : l'enquête qualitative en Master, 6 exercices corrigés et un QCM.",
    resume: md`
## L'essentiel — Enquête qualitative

- Le qualitatif montre un **mécanisme**, jamais un pourcentage.
- L'échantillon est **raisonné** : chaque personne apporte un point de vue différent.
- On s'arrête à la **saturation** : plus d'idée nouvelle. Un tableau de suivi le montre au jury.
- Le guide : une consigne, quatre à six thèmes, des questions ouvertes, des relances.
- Commencer par du concret, garder les sujets délicats pour la fin.
- Transcrire une heure d'entretien demande quatre à six heures.
- L'**étude de cas** croise paroles, documents et observation autour d'une question.
- Codage : **verbatim → code → catégorie → thème**. Un thème est une phrase, pas un mot.
- Chercher les **cas contraires** et les montrer.
- **Kappa** = (Po − Pe) ÷ (1 − Pe) : l'accord entre codeurs, une fois le hasard retiré.
- Rédiger : idée, verbatim court, interprétation, nuance.

### Lexique français-anglais

| Français | English |
|---|---|
| Entretien semi-directif | Semi-structured interview |
| Guide d'entretien | Interview guide |
| Relance | Probe, follow-up question |
| Échantillon raisonné | Purposive sample |
| Saturation | Saturation |
| Transcription | Transcript |
| Verbatim | Quote, verbatim |
| Codage | Coding |
| Thème | Theme |
| Analyse thématique | Thematic analysis |
| Accord entre codeurs | Inter-coder agreement |
| Cas multiples | Multiple-case design |
`,
    exercices: md`
### Exercice 2 — Améliorer des questions d'entretien

Réécrivez ces questions pour un entretien avec un artisan de Fès.
1. « Vous pensez que les touristes achètent moins, non ? »
2. « Utilisez-vous Internet ? »
3. « Quelle est votre stratégie de différenciation ? »

<details><summary>Voir le corrigé</summary>

**1)** Elle souffle la réponse. → « **Comment ont évolué vos ventes aux touristes depuis deux ans ?** »

**2)** Elle appelle oui ou non. → « **Racontez-moi comment un client vous trouve aujourd'hui.** »

**3)** C'est du jargon. → « **Pourquoi un client achète-t-il chez vous plutôt que chez votre voisin ?** »

</details>

### Exercice 3 — Lire la saturation

Une étudiante note les idées nouvelles par entretien : 8, 7, 4, 4, 2, 1, 0, 1, 0, 0.

1. Calculez le nombre total d'idées.
2. Après combien d'entretiens a-t-elle 90 % des idées ?
3. Peut-elle s'arrêter ?

<details><summary>Voir le corrigé</summary>

**1)** 8 + 7 + 4 + 4 + 2 + 1 + 0 + 1 + 0 + 0 = **27 idées**.

**2)** 90 % de 27 = 24,3. Cumul après cinq entretiens : 8 + 7 + 4 + 4 + 2 = 25. C'est donc **au cinquième**.

**3)** **Oui**, si les profils prévus sont tous couverts : les deux derniers entretiens n'apportent rien. L'idée apparue au huitième montre pourquoi il ne fallait pas s'arrêter au premier zéro.

</details>

### Exercice 4 — Décomposer un délai dans une étude de cas

Un hôpital privé de Casablanca suit 40 dossiers de remboursement. Durées moyennes : constitution du dossier 9 jours, signature 6 jours, envoi 3 jours, traitement par l'assureur 27 jours.

1. Calculez la durée totale et la part interne à l'hôpital.
2. Le directeur dit : « C'est la faute de l'assureur. » Que répondez-vous ?
3. Quelles autres sources ajouter pour comprendre les 9 jours de constitution ?

<details><summary>Voir le corrigé</summary>

**1)** 9 + 6 + 3 + 27 = **45 jours**. Part interne : 18 ÷ 45 = **40 %**.

**2)** L'assureur pèse le plus (60 %), mais **18 jours** dépendent de l'hôpital, et c'est la partie sur laquelle il peut agir tout de suite.

**3)** Une **observation** du service pendant deux jours, des **entretiens** avec la secrétaire et le médecin, et les **dossiers incomplets** avec la pièce manquante. On croise ainsi trois types de sources.

</details>

### Exercice 5 — Calculer un kappa

Deux codeurs classent 50 passages en « confiance » ou « autre ». Ils sont d'accord sur 24 passages « confiance » et 16 passages « autre ». Pour 6 passages, seul A dit « confiance » ; pour 4 passages, seul B dit « confiance ».

1. Calculez le taux d'accord.
2. Calculez le kappa.
3. Que faire des désaccords ?

<details><summary>Voir le corrigé</summary>

**1)** (24 + 16) ÷ 50 = **0,80**.

**2)** A : 30 « confiance », 20 « autre ». B : 28 « confiance », 22 « autre ». Pe = (30 × 28 + 20 × 22) ÷ 2 500 = (840 + 440) ÷ 2 500 = **0,512**. Kappa = (0,80 − 0,512) ÷ (1 − 0,512) = 0,288 ÷ 0,488 = **0,59**.

**3)** L'accord est moyen. Les codeurs relisent les 10 passages en désaccord, précisent la définition du code « confiance » avec un exemple et un contre-exemple, puis recodent.

</details>

### Exercice 6 — Sujet de synthèse : analyser un corpus court

Cinq extraits fictifs de jeunes diplômés d'Errachidia sur l'entrepreneuriat :

- **D1** : « La banque demande une garantie que je n'ai pas. »
- **D2** : « Mon père dit qu'un salaire, c'est plus sûr. »
- **D3** : « Le programme d'aide existe, mais personne ne m'a expliqué le dossier. »
- **D4** : « Si j'échoue, toute la famille va en parler. »
- **D5** : « J'ai ouvert avec 6 000 DH d'économies, sans banque. »

1. Donnez un code et une catégorie à chaque extrait.
2. Formulez trois thèmes.
3. Quel extrait est un cas contraire ? Qu'apporte-t-il ?
4. Rédigez un paragraphe de résultat sur la famille.

<details><summary>Voir le corrigé</summary>

**1)** (3 points)

| Extrait | Code | Catégorie |
|---|---|---|
| D1 | Garantie manquante | Accès à l'argent |
| D3 | Dossier non expliqué | Accès à l'information |
| D2 | Salaire plus sûr | Regard de la famille |
| D4 | Peur du jugement | Regard de la famille |
| D5 | Départ avec ses économies | Accès à l'argent |

**2)** (2 points) « La banque exclut ceux qui n'ont pas de garantie. » « L'aide existe, mais elle reste difficile à comprendre. » « La famille pousse vers le salariat. »

**3)** (2 points) **D5** : il a créé sans crédit. Il montre que le manque de banque n'est pas un obstacle absolu et invite à distinguer les projets qui demandent peu d'argent des autres.

**4)** (3 points) « La famille pèse sur le choix de deux manières. Elle conseille la sécurité, car "un salaire, c'est plus sûr" (D2). Elle rend aussi l'échec visible : "toute la famille va en parler" (D4). Le risque n'est donc pas seulement financier, il est social. Le corpus est court : il faudrait interroger des diplômés dont les parents sont eux-mêmes commerçants. »

</details>
`,
    qcm: [
      { q: "Sur 12 personnes interrogées, 9 citent le même frein. Comment l'écrire ?", choix: ["« La plupart des personnes rencontrées »","« 75 % des Marocains »","« 75 % de la population »","« Tout le monde »"], bonne: 0, explication: "Un petit échantillon choisi ne permet pas de donner des proportions générales." },
      { q: "La saturation est atteinte quand :", choix: ["on a fait exactement 30 entretiens","l'enregistreur est plein","les nouveaux entretiens n'apportent plus d'idée","le jury le décide"], bonne: 2, explication: "C'est le contenu, et non un nombre fixe, qui permet de s'arrêter." },
      { q: "Un entretien semi-directif :", choix: ["impose des réponses à cocher","n'a aucun thème prévu","se fait toujours par courriel","suit des thèmes préparés avec des réponses libres"], bonne: 3, explication: "L'ordre peut changer selon la conversation." },
      { q: "Quelle est la meilleure question ?", choix: ["« Vous relancez bien vos clients ? »","« Comment suivez-vous les factures en attente ? »","« Êtes-vous satisfait ? »","« Votre gestion est-elle mauvaise ? »"], bonne: 1, explication: "Elle est ouverte, concrète et neutre." },
      { q: "Dix entretiens de 45 minutes, à 4 heures de transcription par heure enregistrée, demandent :", choix: ["45 heures","18 heures","30 heures","7 h 30"], bonne: 2, explication: "10 × 0,75 = 7,5 heures d'enregistrement ; 7,5 × 4 = 30 heures." },
      { q: "Quel est le bon ordre du codage ?", choix: ["Verbatim, code, catégorie, thème","Thème, verbatim, code, catégorie","Catégorie, thème, code, verbatim","Code, thème, verbatim, catégorie"], bonne: 0, explication: "On part du texte et on monte vers l'idée générale." },
      { q: "Lequel est un vrai thème ?", choix: ["« Relation »","« Clients »","« La relance menace la relation »","« Divers »"], bonne: 2, explication: "Un thème est une idée complète, pas une rubrique." },
      { q: "Po = 0,80 et Pe = 0,50. Le kappa vaut :", choix: ["0,60","0,30","0,40","1,30"], bonne: 0, explication: "(0,80 − 0,50) ÷ (1 − 0,50) = 0,60." },
      { q: "Que mesure le kappa de plus que le taux d'accord ?", choix: ["Il compte les entretiens","Il mesure la durée","Il remplace l'analyse","Il retire l'accord dû au hasard"], bonne: 3, explication: "Deux codeurs peuvent tomber d'accord par chance." },
      { q: "Que faire d'un entretien qui contredit vos conclusions ?", choix: ["Le supprimer","Le présenter et l'expliquer","Le modifier légèrement","Le mettre en annexe sans le dire"], bonne: 1, explication: "Le cas contraire nuance le résultat et renforce la crédibilité." },
      { q: "Une étude de cas solide repose sur :", choix: ["un seul entretien avec le directeur","plusieurs sources croisées","la brochure de l'entreprise","un tirage au sort national"], bonne: 1, explication: "Paroles, documents et observation se vérifient entre eux." },
      { q: "Un entretien a été mené en darija. Que fait-on dans le mémoire ?", choix: ["On l'écarte","On invente une version en français soutenu","On cache la langue d'origine","On traduit fidèlement et on signale sa propre traduction"], bonne: 3, explication: "On garde entre parenthèses les mots difficiles à traduire." },
    ],
  },
  7: {
    titre: "L'enquête quantitative : questionnaire, alpha de Cronbach et tests",
    description: "Taille d'échantillon, alpha de Cronbach, khi-deux, test de Student, corrélation et discussion des résultats : enquête de Master, exercices corrigés et QCM.",
    resume: md`
## L'essentiel — Enquête quantitative

- Chaque question sert une variable du modèle ; le **pré-test** est obligatoire.
- Échantillon : n = 1,96² × p(1 − p) ÷ e² : **385** pour ± 5 points, **97** pour ± 10 points.
- Petite population : n' = n ÷ [1 + (n − 1) ÷ N].
- Avant les tests : nettoyer, inverser les items négatifs, décrire. Donner la moyenne **et** la médiane.
- **Alpha de Cronbach** : au-dessus de 0,70, l'échelle est jugée fiable. Fiable ne veut pas dire valide.
- Deux qualitatives : **khi-deux**. Deux moyennes : **Student**. Trois moyennes ou plus : **ANOVA**.
- Deux quantitatives : **corrélation et régression**.
- **p-value** : probabilité d'un résultat au moins aussi marqué si H₀ était vraie.
- **Significatif** n'est pas **important** : donner la taille d'effet (d, φ, r).
- Écrire « H1 est soutenue », jamais « H1 est prouvée ».
- Discuter : comparer, expliquer, nuancer, tirer une conséquence.

### Lexique français-anglais

| Français | English |
|---|---|
| Questionnaire | Questionnaire, survey |
| Pré-test | Pilot test |
| Taille d'échantillon | Sample size |
| Marge d'erreur | Margin of error |
| Taux de réponse | Response rate |
| Écart-type | Standard deviation |
| Fiabilité interne | Internal consistency |
| Test du khi-deux | Chi-square test |
| Test t de Student | Student's t-test |
| Régression | Regression |
| Significatif | Significant |
| Taille d'effet | Effect size |
`,
    exercices: md`
### Exercice 2 — Calculer un échantillon

Un étudiant interroge les 250 commerçants d'une galerie de Salé. Il accepte une marge de 8 points, au seuil de 95 %.

1. Calculez la taille d'échantillon sans correction.
2. Corrigez-la pour la population de 250.
3. Il prévoit un taux de réponse de 50 %. Combien de questionnaires doit-il distribuer ?

<details><summary>Voir le corrigé</summary>

**1)** 3,8416 × 0,25 ÷ 0,0064 = 150,06, soit **151**.

**2)** 150,06 ÷ [1 + (150,06 − 1) ÷ 250] = 150,06 ÷ 1,596 = 94,01, soit **95 réponses** (on arrondit toujours au-dessus).

**3)** 95 ÷ 0,50 = **190 questionnaires**.

</details>

### Exercice 3 — Choisir le test

1. Le salaire moyen est-il différent entre les hommes et les femmes ?
2. Le mode de paiement (espèces, carte) dépend-il de la ville ?
3. Le chiffre d'affaires dépend-il de la surface du magasin ?
4. La satisfaction moyenne varie-t-elle entre quatre agences ?

<details><summary>Voir le corrigé</summary>

**1)** **Test t de Student** : deux groupes, une moyenne.

**2)** **Khi-deux** : deux variables qualitatives.

**3)** **Corrélation et régression** : deux variables quantitatives.

**4)** **ANOVA** : quatre groupes, une moyenne.

</details>

### Exercice 4 — Interpréter un test de Student

Un professeur de Kénitra compare deux groupes de 25 étudiants. Groupe avec tutorat : moyenne 14,2, écart-type 3. Groupe sans tutorat : moyenne 12,6, écart-type 3,2. La valeur critique est de 2,01.

1. Calculez la variance commune, l'erreur standard et t.
2. Concluez.
3. Calculez la taille d'effet d. Que conseillez-vous ?

<details><summary>Voir le corrigé</summary>

**1)** Variance commune = (24 × 9 + 24 × 10,24) ÷ 48 = **9,62**. Erreur standard = √(9,62 × 2 ÷ 25) = **0,877**. t = 1,6 ÷ 0,877 = **1,82**.

**2)** 1,82 < 2,01 : la différence de 1,6 point **n'est pas significative** au seuil de 5 %.

**3)** d = 1,6 ÷ √9,62 = 1,6 ÷ 3,10 = **0,52**, un effet moyen. L'effet n'est pas négligeable, mais l'échantillon est petit. Il faut refaire l'étude avec des groupes plus grands avant d'abandonner ou d'étendre le tutorat.

</details>

### Exercice 5 — Corrélation et droite de régression

Six magasins de Tétouan : dépenses de publicité x (en milliers de DH) = 2, 4, 5, 7, 8, 10 ; ventes y (en milliers de DH) = 50, 60, 55, 75, 80, 100. On donne les moyennes 6 et 70, la somme des produits des écarts 260, et les sommes des carrés 42 et 1 750.

1. Calculez r.
2. Donnez l'équation de la droite.
3. Estimez les ventes pour 6 000 DH de publicité. Peut-on le faire pour 50 000 DH ?

<details><summary>Voir le corrigé</summary>

**1)** r = 260 ÷ √(42 × 1 750) = 260 ÷ 271,1 = **0,96**.

**2)** Pente = 260 ÷ 42 = **6,19**. Constante = 70 − 6,19 × 6 = **32,86**. Ventes = 32,86 + 6,19 × publicité.

**3)** Pour x = 6 : 32,86 + 37,14 = **70**, soit 70 000 DH. C'est normal : la droite passe par le point moyen. Pour x = 50, **non** : on sort de la zone observée (2 à 10), et rien ne dit que la relation reste droite. De plus, six magasins ne suffisent pas pour généraliser.

</details>

### Exercice 6 — Sujet de synthèse : du questionnaire à la discussion

Une étudiante de Rabat enquête auprès de 80 salariés sur l'effet d'un parcours d'accueil. 40 ont suivi un parcours organisé : 24 sont « bien intégrés ». Sur les 40 autres, 12 le sont. L'intégration est mesurée par trois items ; un pré-test sur 5 personnes donne les variances 2,5, 1,7 et 2,5, et une variance du total de 17,7.

1. Calculez l'alpha et interprétez.
2. Dressez le tableau croisé et calculez le khi-deux (valeur critique 3,84).
3. Calculez φ.
4. Rédigez la présentation du résultat, puis une discussion en trois phrases.

<details><summary>Voir le corrigé</summary>

**1)** (2 points) Somme = 6,7. α = (3 ÷ 2) × (1 − 6,7 ÷ 17,7) = 1,5 × 0,621 = **0,93**. L'échelle est fiable, mais un pré-test sur 5 personnes doit être confirmé sur les 80.

**2)** (3 points)

| | Bien intégré | Autre | Total |
|---|:--:|:--:|:--:|
| **Parcours** | 24 (attendu 18) | 16 (attendu 22) | 40 |
| **Sans parcours** | 12 (attendu 18) | 28 (attendu 22) | 40 |
| **Total** | 36 | 44 | 80 |

χ² = 36 ÷ 18 + 36 ÷ 22 + 36 ÷ 18 + 36 ÷ 22 = 2 + 1,64 + 2 + 1,64 = **7,27**. 7,27 > 3,84 : on rejette H₀.

**3)** (1 point) φ = √(7,27 ÷ 80) = **0,30**, un effet moyen.

**4)** (4 points) « Les salariés qui ont suivi un parcours d'accueil sont plus souvent bien intégrés (60 % contre 30 %). Cette différence est significative (χ²(1) = 7,27 ; p < 0,01 ; φ = 0,30). » Discussion : « Le parcours donne au nouveau salarié des repères et un contact dès les premiers jours, ce qui peut expliquer ce résultat. Toutefois, les services qui organisent un parcours sont peut-être aussi mieux dirigés. L'entreprise peut étendre le parcours à deux autres services et comparer avant et après. »

</details>
`,
    qcm: [
      { q: "Quelle taille d'échantillon pour une marge de 5 points au seuil de 95 % (p = 0,5) ?", choix: ["385","97","151","1 000"], bonne: 0, explication: "3,8416 × 0,25 ÷ 0,0025 = 384,2, arrondi à 385." },
      { q: "Pour diviser la marge d'erreur par deux, il faut un échantillon :", choix: ["deux fois plus grand","deux fois plus petit","quatre fois plus grand","identique"], bonne: 2, explication: "La marge est au carré dans la formule." },
      { q: "80 réponses pour 230 envois. Le taux de réponse est d'environ :", choix: ["35 %","80 %","29 %","65 %"], bonne: 0, explication: "80 ÷ 230 = 34,8 %." },
      { q: "Les délais sont 20, 30, 40, 50 et 360 jours. Quelle est la médiane ?", choix: ["100 jours","30 jours","360 jours","40 jours"], bonne: 3, explication: "C'est la valeur du milieu. La moyenne (100) est tirée par la valeur 360." },
      { q: "L'alpha de Cronbach vérifie :", choix: ["la taille de la population","la cohérence entre les items d'une échelle","la validité externe","la cause d'un phénomène"], bonne: 1, explication: "Il dit si les items varient ensemble." },
      { q: "Un alpha de 0,17 sur trois items signifie que :", choix: ["l'échelle est excellente","les items ne mesurent pas la même chose","l'échantillon est trop grand","H1 est rejetée"], bonne: 1, explication: "Il faut revoir l'échelle, souvent en retirant un item." },
      { q: "On compare le délai moyen de deux groupes de PME. Quel test choisir ?", choix: ["Le khi-deux","L'alpha de Cronbach","Le kappa","Le test t de Student"], bonne: 3, explication: "X est qualitative à deux groupes, Y est quantitative." },
      { q: "Un khi-deux de 1,8, pour une valeur critique de 3,84, conduit à :", choix: ["ne pas rejeter H₀","rejeter H₀","prouver H₀","refaire la bibliographie"], bonne: 0, explication: "L'écart observé peut venir du hasard. H₀ n'est pas prouvée pour autant." },
      { q: "r = −0,95 entre délai client et trésorerie signifie :", choix: ["aucune relation","une relation faible","une relation forte et de sens inverse","une erreur de signe"], bonne: 2, explication: "Quand le délai augmente, la trésorerie diminue nettement." },
      { q: "Une p-value de 0,03 veut dire :", choix: ["97 % de chances que H1 soit vraie","3 % des répondants sont d'accord","un effet important","des données peu probables si H₀ était vraie"], bonne: 3, explication: "Elle ne mesure ni la vérité de H1, ni la taille de l'effet." },
      { q: "Pourquoi donner la taille d'effet ?", choix: ["Pour remplacer l'échantillon","Pour savoir si l'écart compte en pratique","Pour cacher la p-value","Pour allonger le tableau"], bonne: 1, explication: "Avec beaucoup de réponses, un écart minuscule devient significatif." },
      { q: "Quelle phrase convient dans un mémoire ?", choix: ["« H1 est prouvée. »","« H1 est vraie pour toujours. »","« H1 est soutenue par les données. »","« H1 est parfaite. »"], bonne: 2, explication: "Un test apporte un appui, pas une preuve définitive." },
    ],
  },
  8: {
    titre: "Rédiger le mémoire ou le rapport de PFE",
    description: "Plan du mémoire et du rapport de PFE, introduction, recommandations chiffrées, normes et plagiat : exemples marocains, 6 exercices corrigés et QCM.",
    resume: md`
## L'essentiel — Rédaction

- **Mémoire** : littérature et hypothèses, méthode, résultats et discussion.
- **PFE** : le problème et l'entreprise, le diagnostic, les solutions chiffrées.
- Un titre donne une **idée**, pas une rubrique.
- L'introduction : contexte, problème, travaux, problématique, questions, méthode, plan. On la réécrit à la fin.
- Une idée par paragraphe, annoncée dans la première phrase.
- Tableau : **annoncer, montrer, commenter**. Numéro, titre, unité, source.
- Une recommandation dit quoi, qui, quand, combien, quel gain et comment vérifier.
- La conclusion répond d'abord à la problématique et n'apporte aucun résultat nouveau.
- Une limite se formule avec sa **conséquence**.
- Les normes changent selon la faculté : demander le document officiel avant la mise en forme.
- Traduction non signalée, paraphrase trop proche, ancien mémoire repris : tout cela est du **plagiat**.

### Lexique français-anglais

| Français | English |
|---|---|
| Mémoire | Thesis, dissertation |
| Rapport | Report |
| Introduction générale | General introduction |
| Résultats | Findings, results |
| Discussion | Discussion |
| Recommandation | Recommendation |
| Limites | Limitations |
| Conclusion | Conclusion |
| Résumé | Abstract |
| Annexe | Appendix |
| Table des matières | Table of contents |
| Bibliographie | References |
`,
    exercices: md`
### Exercice 2 — Des titres qui parlent

Réécrivez ces titres pour un PFE sur les retours de colis d'un site marocain (22 % de colis refusés à la livraison).
1. Chapitre 1 : Présentation générale.
2. Chapitre 2 : Étude pratique.
3. Chapitre 3 : Solutions.

<details><summary>Voir le corrigé</summary>

**1)** « Le paiement à la livraison, moteur des ventes et source de refus ».

**2)** « Pourquoi 22 % des colis reviennent : analyse des refus ».

**3)** « Confirmer avant d'expédier : trois actions pour réduire les refus ».

En lisant ces trois titres, on comprend déjà tout le raisonnement.

</details>

### Exercice 3 — Alléger des phrases

Réécrivez plus simplement.
1. « Il convient de noter que l'on assiste à une augmentation au niveau des ventes de l'ordre de 8 %. »
2. « La réalisation de l'analyse des données a été effectuée par nos soins. »
3. « De nos jours, depuis la nuit des temps, l'entreprise joue un rôle très important. »

<details><summary>Voir le corrigé</summary>

**1)** « **Les ventes ont augmenté de 8 %.** »

**2)** « **Nous avons analysé les données.** »

**3)** Phrase à **supprimer** : elle ne dit rien et se contredit. Commencez par un fait daté sur l'entreprise étudiée.

</details>

### Exercice 4 — Annoncer et commenter un tableau

Données fictives d'un magasin de Nador : réclamations en 2025 = livraison 90, produit abîmé 45, facturation 30, accueil 15.

1. Calculez le total et les pourcentages.
2. Rédigez la phrase d'annonce et le commentaire.
3. Quelle source indiquer sous le tableau ?

<details><summary>Voir le corrigé</summary>

**1)** Total : 90 + 45 + 30 + 15 = **180**. Livraison **50 %**, produit abîmé **25 %**, facturation **16,7 %**, accueil **8,3 %**.

**2)** Annonce : « Le tableau 3 classe les 180 réclamations de 2025 par motif. » Commentaire : « La livraison représente à elle seule la moitié des réclamations. Avec les produits abîmés, souvent pendant le transport, elle en explique jusqu'aux trois quarts. L'action doit donc commencer par le transporteur. »

**3)** « Registre des réclamations du magasin, 2025, calculs de l'auteur. »

</details>

### Exercice 5 — Chiffrer une recommandation

Une boulangerie industrielle de Témara jette 3 % de ses 2 000 000 de pains par an. Un pain coûte 0,90 DH. Un logiciel de prévision à 15 000 DH par an ramènerait les pertes à 1,8 %.

1. Calculez le coût actuel des pertes.
2. Calculez le gain net annuel.
3. Rédigez la recommandation avec un responsable, une date et un indicateur.

<details><summary>Voir le corrigé</summary>

**1)** 2 000 000 × 3 % = 60 000 pains ; 60 000 × 0,90 = **54 000 DH**.

**2)** Pains évités : 2 000 000 × 1,2 % = 24 000 ; 24 000 × 0,90 = 21 600 DH. Gain net : 21 600 − 15 000 = **6 600 DH**.

**3)** « Le responsable de production utilise le logiciel de prévision à partir du 1er avril, après un essai d'un mois sur une ligne. L'indicateur est le nombre de pains jetés par jour. Le gain net attendu est faible (6 600 DH par an) : la décision dépend donc du résultat de l'essai. » Dire qu'un gain est faible est une preuve d'honnêteté.

</details>

### Exercice 6 — Sujet de synthèse : introduction et résumé

Données fictives : une coopérative laitière de Beni Mellal collecte 12 000 litres par jour auprès de 300 éleveurs. En 2025, 45 éleveurs sont partis chez un concurrent. L'étudiant a mené 14 entretiens et analysé les fichiers de paiement. Résultat : les départs suivent les retards de paiement de plus de 10 jours, et non le prix du litre.

1. Calculez le taux de départ et la collecte moyenne par éleveur.
2. Rédigez une introduction courte (sept éléments, 12 à 15 lignes).
3. Rédigez un résumé de cinq phrases avec quatre mots-clés.
4. Formulez une limite avec sa conséquence.

<details><summary>Voir le corrigé</summary>

**1)** (2 points) 45 ÷ 300 = **15 %**. 12 000 ÷ 300 = **40 litres** par jour et par éleveur.

**2)** (4 points) « Une coopérative vit de la fidélité de ses éleveurs. À Beni Mellal, la coopérative étudiée collecte 12 000 litres par jour auprès de 300 éleveurs. Or 45 d'entre eux, soit 15 %, sont partis en 2025, alors que le prix du litre n'a pas baissé. Les travaux sur les coopératives insistent souvent sur le prix et sur la participation aux décisions ; ils parlent moins de la régularité du paiement. **Pourquoi des éleveurs quittent-ils la coopérative, et comment les retenir ?** Nous cherchons d'abord qui part, ensuite pour quelles raisons, enfin quelles actions sont possibles. Nous croisons 14 entretiens et les fichiers de paiement de l'année. Le premier chapitre présente la relation entre l'éleveur et la coopérative. Le deuxième analyse les départs. Le troisième propose un nouveau calendrier de paiement. » Dans un vrai mémoire, la phrase sur les travaux porte des références.

**3)** (2 points) « Ce travail étudie le départ des éleveurs d'une coopérative laitière de Beni Mellal. En 2025, 15 % des 300 éleveurs l'ont quittée. Nous avons croisé 14 entretiens et les fichiers de paiement. Les départs suivent surtout les retards de paiement de plus de dix jours, et non le prix du litre. Nous proposons un calendrier de paiement fixe et une alerte dès le cinquième jour de retard. » Mots-clés : coopérative, éleveurs, fidélité, délai de paiement.

**4)** (2 points) « Les entretiens portent sur une seule coopérative et sur une année. Le poids du prix peut être différent dans une région où les concurrents sont plus nombreux. »

</details>
`,
    qcm: [
      { q: "Dans un rapport de PFE, la présentation de l'entreprise doit être :", choix: ["la partie la plus longue","courte et liée au problème","copiée de la brochure","placée après la conclusion"], bonne: 1, explication: "Le jury attend le diagnostic et les solutions." },
      { q: "Quel titre est le plus parlant ?", choix: ["« Résultats »","« Partie pratique »","« Chapitre 3 »","« Le retard naît d'abord dans l'entreprise »"], bonne: 3, explication: "Il donne une idée, pas une rubrique." },
      { q: "Quand rédige-t-on la version finale de l'introduction ?", choix: ["À la fin","Avant de choisir le sujet","Pendant la soutenance","Jamais"], bonne: 0, explication: "Elle doit annoncer le mémoire réellement écrit." },
      { q: "La conclusion générale commence par :", choix: ["un nouveau tableau","les remerciements","la réponse à la problématique","une nouvelle hypothèse"], bonne: 2, explication: "C'est la première chose que le lecteur y cherche." },
      { q: "Un tableau placé dans le texte doit être :", choix: ["laissé sans titre","toujours en couleur","répété en annexe","annoncé et commenté"], bonne: 3, explication: "Annoncer, montrer, commenter." },
      { q: "CA de 18 000 000 DH et délai réduit de 10 jours. La trésorerie libérée est de :", choix: ["180 000 DH","500 000 DH","1 800 000 DH","50 000 DH"], bonne: 1, explication: "18 000 000 ÷ 360 × 10 = 500 000 DH." },
      { q: "Quelle recommandation est complète ?", choix: ["« Il faut mieux gérer. »","« La communication doit s'améliorer. »","« Le magasinier envoie la facture sous deux jours, dès mars ; suivi hebdomadaire. »","« L'entreprise devrait motiver ses équipes. »"], bonne: 2, explication: "Elle dit qui, quoi, quand et comment vérifier." },
      { q: "Selon le guide 2026 de la FSJES de Salé, le résumé compte au maximum :", choix: ["200 mots","50 mots","1 000 mots","5 pages"], bonne: 0, explication: "Il est demandé en français et en anglais." },
      { q: "Les normes de présentation d'un mémoire :", choix: ["sont identiques partout au Maroc","sont libres","varient selon l'établissement","dépendent du logiciel"], bonne: 2, explication: "L'interligne ou la place de la table des matières changent d'une faculté à l'autre." },
      { q: "Traduire un article anglais sans le citer est :", choix: ["un plagiat","une synthèse","une bonne pratique","permis en annexe"], bonne: 0, explication: "L'idée et le texte appartiennent à leur auteur, quelle que soit la langue." },
      { q: "Quelle est la meilleure formulation d'une limite ?", choix: ["« Nous avons manqué de temps. »","« Il n'y a aucune limite. »","« Le jury jugera. »","« L'enquête porte sur une région ; le résultat ne vaut pas pour tout le pays. »"], bonne: 3, explication: "Elle donne la limite et sa conséquence sur les résultats." },
      { q: "Un gain attendu vient d'une estimation. Que faut-il écrire ?", choix: ["Le présenter comme acquis","Le dire et proposer un essai","Le doubler par prudence","Le supprimer du rapport"], bonne: 1, explication: "Une estimation annoncée comme telle est crédible." },
    ],
  },
  9: {
    titre: "Réussir la soutenance de PFE ou de mémoire",
    description: "Diapositives, plan de 15 minutes, première phrase, questions du jury et réponses types : préparer la soutenance de Master, exercices corrigés et QCM.",
    resume: md`
## L'essentiel — Soutenance

- La soutenance a lieu après la validation des trois premiers semestres.
- Le jury compte au moins **trois intervenants** de la filière, dont l'encadrant (arrêté 1891-25).
- La durée et la grille viennent de votre filière : les demander au coordonnateur.
- **Dix diapositives** pour quinze minutes ; presque la moitié du temps pour les résultats et les solutions.
- Une idée par diapositive, écrite dans le titre ; trente mots au maximum.
- Environ **130 mots par minute** : 1 950 mots pour quinze minutes.
- Apprendre par cœur la première phrase, la transition vers les résultats et la dernière phrase.
- Répondre en trois temps : reformuler, répondre en une phrase, justifier.
- Quand on ne sait pas : le dire, donner ce que les données permettent, proposer une suite.
- Trois diapositives de réserve, trois répétitions, trois copies du fichier.
- Après : traiter les corrections dans un tableau et déposer la version finale.

### Lexique français-anglais

| Français | English |
|---|---|
| Soutenance | Thesis defense |
| Jury | Examination committee, jury |
| Président du jury | Committee chair |
| Examinateur | Examiner |
| Diapositive | Slide |
| Diapositive de réserve | Backup slide |
| Répétition | Rehearsal |
| Question du jury | Committee question |
| Contribution | Contribution |
| Corrections demandées | Required revisions |
| Version finale | Final version |
| Mention | Honours, distinction |
`,
    exercices: md`
### Exercice 2 — Calculer son temps de parole

1. Un texte de 1 560 mots, à 130 mots par minute, dure combien de temps ?
2. La faculté accorde 20 minutes. Combien de mots au maximum ?
3. Une étudiante a 2 990 mots pour 20 minutes. Combien doit-elle en couper ?

<details><summary>Voir le corrigé</summary>

**1)** 1 560 ÷ 130 = **12 minutes**.

**2)** 20 × 130 = **2 600 mots**.

**3)** 2 990 − 2 600 = **390 mots**. Elle garde en plus une minute de marge en coupant encore 130 mots.

</details>

### Exercice 3 — Améliorer des diapositives

Que changez-vous ?
1. Titre : « Résultats ». Contenu : douze lignes de texte.
2. Un tableau de 9 colonnes et 14 lignes, écrit en taille 10.
3. Un graphique sans unité ni titre.

<details><summary>Voir le corrigé</summary>

**1)** Mettre l'idée dans le titre (« La moitié des plaintes vient de la livraison ») et garder trente mots au plus.

**2)** Montrer seulement les deux lignes utiles, en taille 24 au moins. Le tableau complet devient une diapositive de réserve.

**3)** Ajouter un titre qui donne le message, l'unité, la période et la source.

</details>

### Exercice 4 — Répondre à trois questions

Le mémoire porte sur 60 clients d'une agence de voyages d'Agadir. Répondez en trois phrases au plus.
1. « Pourquoi seulement 60 clients ? »
2. « Vos résultats valent-ils pour toutes les agences ? »
3. « Quel est l'effet du taux de change sur vos clients ? » (point non étudié)

<details><summary>Voir le corrigé</summary>

**1)** « L'agence a servi 180 clients pendant la période, et 60 ont répondu, soit un tiers. La marge d'erreur est donc large, et je l'indique page 41. J'ai vérifié que l'âge et la destination des répondants ressemblent à ceux du fichier. »

**2)** « Non, pas directement. Ils décrivent une agence d'Agadir dont la clientèle est surtout familiale. La méthode, elle, peut être reprise ailleurs. »

**3)** « Je n'ai pas étudié ce point. Mes données montrent seulement que le prix total est le premier critère cité. Pour vous répondre, il faudrait comparer les réservations sur plusieurs mois. »

</details>

### Exercice 5 — Répartir le temps

Un étudiant dispose de 15 minutes. Il prévoit : remerciements 2 min, entreprise 5 min, théorie 3 min, méthode 2 min, résultats 2 min, solutions 1 min.

1. Calculez la part des résultats et des solutions.
2. Proposez une nouvelle répartition.
3. Vérifiez le total.

<details><summary>Voir le corrigé</summary>

**1)** 3 minutes sur 15 = **20 %**, alors que c'est le cœur du travail.

**2)** et **3)** Titre et salutations 0 min 30 ; problème et entreprise 2 min ; question 1 min ; travaux 1 min 30 ; méthode 2 min ; résultats 4 min ; solutions 2 min 30 ; limites et conclusion 1 min 30. **Total : 15 minutes.** Les résultats et les solutions prennent 6 min 30, soit **43 %**.

</details>

### Exercice 6 — Sujet de synthèse : une soutenance complète

Travail fictif : une étudiante de Meknès a réduit les erreurs de stock d'une pharmacie. Sur 1 000 références contrôlées, les erreurs passent de 80 à 30 après un comptage tournant de trois mois. Coût : 9 000 DH. Valeur moyenne d'une erreur : 220 DH.

1. Calculez le taux d'erreur avant et après, la baisse en pourcentage et le gain net sur ce contrôle.
2. Rédigez l'ouverture (quatre phrases au plus).
3. Donnez les titres parlants de cinq diapositives.
4. Répondez : « La baisse ne vient-elle pas simplement du fait que le personnel se savait observé ? »

<details><summary>Voir le corrigé</summary>

**1)** (3 points) Avant : 80 ÷ 1 000 = **8 %**. Après : **3 %**. Baisse : 50 ÷ 80 = **62,5 %**. Valeur des erreurs évitées : 50 × 220 = 11 000 DH. Gain net : 11 000 − 9 000 = **2 000 DH**.

**2)** (2 points) « Mesdames et messieurs les membres du jury, bonjour. Dans une pharmacie, une erreur de stock peut priver un patient de son médicament. Dans celle que j'ai étudiée, 8 références sur 100 étaient fausses. Mon travail montre comment ce taux est descendu à 3 %. »

**3)** (2 points) « 8 références sur 100 sont fausses » ; « Les erreurs naissent à la réception » ; « Compter un peu chaque jour plutôt que tout en décembre » ; « En trois mois, 62,5 % d'erreurs en moins » ; « Un gain modeste, à confirmer sur un an ».

**4)** (3 points) « C'est possible, et je le signale parmi les limites. L'effet de l'observation diminue en général avec le temps ; or le taux est resté bas au troisième mois. Pour trancher, il faudrait un contrôle surprise six mois après mon départ, ou une pharmacie comparable sans comptage tournant. » L'argument du troisième mois n'est utilisable que si les relevés mensuels le montrent.

</details>
`,
    qcm: [
      { q: "Selon l'arrêté 1891-25, le jury de soutenance du PFE compte au moins :", choix: ["un intervenant","trois intervenants","deux intervenants","cinq intervenants"], bonne: 1, explication: "L'encadrant en fait partie." },
      { q: "Quand la soutenance du PFE peut-elle avoir lieu ?", choix: ["Dès le premier semestre","Avant le dépôt du rapport","Après la validation des trois premiers semestres","Avant la fin du module de méthodologie"], bonne: 2, explication: "C'est la règle de la norme FL 5 du cahier des normes." },
      { q: "Où trouver les modalités d'évaluation de votre PFE ?", choix: ["Dans le descriptif de votre filière","Dans le Code de commerce","Dans un ancien mémoire","Sur un réseau social"], bonne: 0, explication: "Le texte national renvoie au descriptif de la filière accréditée." },
      { q: "À 130 mots par minute, 15 minutes correspondent à :", choix: ["1 300 mots","3 500 mots","1 950 mots","865 mots"], bonne: 2, explication: "15 × 130 = 1 950." },
      { q: "Quelle partie doit prendre le plus de temps ?", choix: ["Les résultats et les solutions","L'histoire de l'entreprise","Les remerciements","La lecture du plan"], bonne: 0, explication: "C'est ce que vous apportez de nouveau." },
      { q: "Quel est le meilleur titre de diapositive ?", choix: ["« Résultats 1 »","« Analyse »","« Suite »","« 14 jours perdus avant l'envoi de la facture »"], bonne: 3, explication: "Le message est compris en cinq secondes." },
      { q: "Le jury pose une question dont vous ignorez la réponse. Que faites-vous ?", choix: ["J'invente un chiffre","Je le dis et j'explique comment on pourrait y répondre","Je change de sujet","Je reste silencieux"], bonne: 1, explication: "L'honnêteté et la méthode sont appréciées ; une invention se voit." },
      { q: "Pourquoi numéroter les diapositives ?", choix: ["Pour en ajouter davantage","Pour que le jury puisse y revenir","Parce que la loi l'impose","Pour remplacer les titres"], bonne: 1, explication: "Un membre du jury dira : « revenez à la 6 »." },
      { q: "Une diapositive de réserve sert à :", choix: ["remplir le temps","remplacer la conclusion","présenter l'encadrant","répondre à une question avec un détail"], bonne: 3, explication: "On ne la montre que si le sujet est abordé." },
      { q: "Un membre du jury fait une critique juste. La meilleure réaction est de :", choix: ["la reconnaître et préciser sa portée","la refuser par principe","accuser l'entreprise","s'excuser longuement"], bonne: 0, explication: "On montre ce qui reste valable et ce qui est à vérifier." },
      { q: "Que faut-il préparer par cœur ?", choix: ["Tout le mémoire","La bibliographie","La première et la dernière phrase","Les annexes"], bonne: 2, explication: "Le reste se dit à partir de mots-clés, pour garder le contact avec le jury." },
      { q: "Dans un CV, comment présenter un résultat seulement prévu ?", choix: ["« Délai réduit à 75 jours »","« Meilleur PFE de la ville »","« Délai supprimé »","« Plan visant à réduire le délai à 75 jours »"], bonne: 3, explication: "On n'annonce pas comme obtenu un résultat qui est encore prévu." },
    ],
  },
};

export default chapitres;
