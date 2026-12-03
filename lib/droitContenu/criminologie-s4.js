// Criminologie (Droit S4) — compléments par chapitre : description SEO, résumé, exercices 2 et 3, QCM.
const md = String.raw;

const chapitres = {
  1: {
    titre: "La criminologie : objet, méthodes et place parmi les sciences criminelles",
    description: "Criminologie : définition, objets (crime, criminel, victime, réaction sociale), branches, méthodes de recherche et différence avec le droit pénal.",
    resume: md`
## L'essentiel — Objet et méthodes de la criminologie

- **Criminologie** : science empirique et pluridisciplinaire du phénomène criminel ; terme popularisé par **Garofalo** (1885).
- Quatre objets : le **crime**, le **criminel**, la **victime**, la **réaction sociale** ; crime (acte) ≠ **criminalité** (ensemble des infractions).
- Définition légale du crime (Code pénal, article 3 : légalité) ; Garofalo : **délit naturel** ; étude aussi de la **déviance**.
- Sciences criminelles : droit pénal, procédure pénale, **criminalistique** (preuve), pénologie, **politique criminelle**.
- Branches : générale, **clinique**, sociologique, réaction sociale, **victimologie**, appliquée.
- Méthodes quantitatives : statistiques, **victimation**, **délinquance autodéclarée**, études **longitudinales**.
- Méthodes qualitatives : entretiens, observation, récits de vie, analyse de dossiers.
- Corrélation ≠ causalité ; éthique : consentement, anonymat, autorisations, données protégées (loi 09-08).
- Le juge utilise la criminologie pour **individualiser** la peine (Code pénal, article 141).
`,
    exercices: md`
### Exercice 2 — Criminologie ou criminalistique ?

Classez : 1) l'analyse ADN d'un cheveu trouvé sur une scène de crime à Fès ; 2) une étude sur l'influence du décrochage scolaire sur la délinquance des mineurs ; 3) le calcul du taux de récidive des détenus libérés en 2023 ; 4) l'examen balistique d'une arme ; 5) une enquête sur le sentiment d'insécurité des femmes dans les transports.

<details><summary>Voir le corrigé</summary>

1) et 4) **Criminalistique** : techniques de preuve au service d'une affaire. 2) **Criminologie** (étude du criminel et des facteurs). 3) **Criminologie** de la réaction sociale ou **pénologie** (efficacité de la peine). 5) **Victimologie** et criminologie de la réaction sociale (peur du crime).

</details>

### Exercice 3 — Dissertation : plan détaillé

Proposez un plan pour le sujet : « La criminologie, science autonome ou science auxiliaire du droit pénal ? »

<details><summary>Voir le corrigé</summary>

I. Une science autonome par son objet et ses méthodes : A. Un objet propre, le crime comme réalité (crime, criminel, victime, réaction sociale) ; B. Des méthodes empiriques empruntées aux sciences sociales et médicales. II. Une science au service de la justice pénale : A. Un apport au législateur (politique criminelle, peines alternatives de la loi 43-22) ; B. Un apport au juge et à l'administration (individualisation de la peine, expertise, réinsertion). Conclusion : une autonomie scientifique qui n'exclut pas une utilité pratique.

</details>
`,
    qcm: [
      { q: "Le terme « criminologie » a été popularisé par :", choix: ["Beccaria", "Garofalo", "Durkheim", "Montesquieu"], bonne: 1, explication: "Criminologia, 1885." },
      { q: "La criminalistique a pour objet :", choix: ["Les causes du crime", "Les techniques de preuve des infractions", "La politique pénale", "La victime"], bonne: 1, explication: "Empreintes, ADN, balistique, traces numériques." },
      { q: "La criminalité désigne :", choix: ["Un acte criminel isolé", "L'ensemble des infractions commises dans une société à une période donnée", "La personnalité du délinquant", "La peine prononcée"], bonne: 1, explication: "Elle s'étudie par les statistiques." },
      { q: "La notion de délit naturel est due à :", choix: ["Lombroso", "Garofalo", "Ferri", "Sutherland"], bonne: 1, explication: "Atteinte aux sentiments de pitié et de probité." },
      { q: "L'enquête qui interroge un échantillon de la population sur les infractions subies est :", choix: ["Une enquête de victimation", "Une enquête de délinquance autodéclarée", "Une expertise", "Une statistique judiciaire"], bonne: 0, explication: "Elle révèle une partie du chiffre noir." },
      { q: "Une étude longitudinale consiste à :", choix: ["Comparer deux pays à une date", "Suivre une même cohorte pendant plusieurs années", "Interroger un seul délinquant", "Analyser une loi"], bonne: 1, explication: "Elle repère les facteurs d'entrée et de sortie de la délinquance." },
      { q: "La criminologie clinique étudie :", choix: ["Les statistiques nationales", "Le délinquant individuellement pour un diagnostic et un pronostic", "Les preuves matérielles", "Les lois pénales"], bonne: 1, explication: "Elle évalue notamment le risque de récidive." },
      { q: "Le principe de légalité des délits et des peines figure à l'article :", choix: ["3 du Code pénal", "141 du Code pénal", "77 du DOC", "1 de la Constitution"], bonne: 0, explication: "Nul ne peut être condamné pour un fait non prévu par la loi." },
      { q: "Le juge individualise la peine en tenant compte de la gravité de l'infraction et :", choix: ["De l'avis de la victime seulement", "De la personnalité du délinquant", "De la presse", "Du nombre de témoins"], bonne: 1, explication: "Article 141 du Code pénal." },
      { q: "Une corrélation entre pauvreté et délinquance enregistrée prouve :", choix: ["Que la pauvreté cause la délinquance", "Seulement une association qui peut avoir d'autres explications", "Que les statistiques sont fausses", "Que la police est inutile"], bonne: 1, explication: "Corrélation n'est pas causalité." },
    ],
  },
  2: {
    titre: "Mesurer la criminalité : statistiques et chiffre noir",
    description: "Mesurer la criminalité : criminalité réelle, apparente et légale, chiffre noir, taux pour 100 000, enquêtes de victimation et sources marocaines.",
    resume: md`
## L'essentiel — Mesurer la criminalité

- **Criminalité réelle** (faits commis) > **apparente** (faits connus des autorités) > **légale** (condamnations) : un **entonnoir**.
- **Chiffre noir** = réelle − apparente ; **chiffre gris** = faits connus sans auteur identifié.
- Causes : pas de victime directe, victime qui ignore l'infraction, honte et peur, faible gravité, défiance, arrangement privé.
- Chiffre noir faible : homicides, vols de voitures ; fort : violences familiales, corruption, fraudes.
- Sources marocaines : **DGSN** et Gendarmerie, **Présidence du ministère public** (rapport annuel), **DGAPR** (plus de 100 000 détenus en 2023), **HCP**.
- HCP 2019 : **57 %** des femmes de 15 à 74 ans (plus de 7,6 millions) ont subi au moins une violence dans l'année.
- Taux = infractions / population × 100 000 ; taux de plainte ; taux d'élucidation.
- Estimation : infractions réelles = enregistrées / taux de plainte.
- Lecture critique : ce que mesure la source, changement de définition, dénominateur, comparabilité ; plus de plaintes ne veut pas dire plus de crimes.
`,
    exercices: md`
### Exercice 2 — Calcul d'un taux d'élucidation

Un commissariat enregistre 2 400 vols avec violence, dont 900 avec un auteur identifié. L'année suivante : 2 000 vols, dont 900 élucidés. Calculez les taux et commentez.

<details><summary>Voir le corrigé</summary>

Année 1 : 900 / 2 400 × 100 = **37,5 %**. Année 2 : 900 / 2 000 × 100 = **45 %**. Le taux d'élucidation progresse de 7,5 points, mais le nombre d'affaires élucidées est identique : la hausse vient de la baisse des affaires enregistrées (−16,7 %). Il faut vérifier si cette baisse traduit une baisse réelle des vols ou une baisse des plaintes.

</details>

### Exercice 3 — Interpréter une hausse

Après l'entrée en vigueur de la loi 103-13 et l'ouverture de cellules d'accueil des femmes victimes, les plaintes pour violences conjugales augmentent fortement dans une région. Faut-il conclure à une hausse des violences ?

<details><summary>Voir le corrigé</summary>

Pas nécessairement. La hausse peut traduire : de **nouvelles incriminations** (faits désormais comptés) ; une meilleure **confiance** des victimes grâce à l'accueil spécialisé ; des **campagnes** de sensibilisation. Ces facteurs réduisent le chiffre noir et font monter la criminalité apparente. Seule une **enquête de victimation** répétée (comme celle du HCP) permet de savoir si les violences réellement subies augmentent ou diminuent.

</details>
`,
    qcm: [
      { q: "La criminalité apparente correspond aux infractions :", choix: ["Réellement commises", "Portées à la connaissance des autorités", "Ayant donné lieu à condamnation", "Inventées par les médias"], bonne: 1, explication: "Plaintes, dénonciations, constatations." },
      { q: "La criminalité légale correspond aux infractions :", choix: ["Prévues par la loi", "Ayant donné lieu à une condamnation définitive", "Signalées par les victimes", "Commises par des fonctionnaires"], bonne: 1, explication: "Dernier niveau de l'entonnoir." },
      { q: "Le chiffre noir est la différence entre :", choix: ["Criminalité apparente et légale", "Criminalité réelle et apparente", "Plaintes et condamnations", "Crimes et délits"], bonne: 1, explication: "Infractions commises restées inconnues." },
      { q: "Le chiffre noir est le plus faible pour :", choix: ["Les violences conjugales", "Les homicides", "La corruption", "Les petits vols"], bonne: 1, explication: "La découverte du corps révèle l'infraction." },
      { q: "Une ville de 200 000 habitants enregistrant 1 000 vols a un taux de :", choix: ["200 pour 100 000", "500 pour 100 000", "1 000 pour 100 000", "5 000 pour 100 000"], bonne: 1, explication: "1 000 / 200 000 × 100 000 = 500." },
      { q: "Avec 3 000 vols enregistrés et un taux de plainte de 30 %, le nombre réel estimé est de :", choix: ["900", "3 900", "10 000", "30 000"], bonne: 2, explication: "3 000 / 0,30 = 10 000." },
      { q: "L'enquête du HCP de 2019 estime la part des femmes de 15 à 74 ans victimes d'au moins une violence dans l'année à :", choix: ["Environ 15 %", "Environ 30 %", "Environ 57 %", "Environ 90 %"], bonne: 2, explication: "Plus de 7,6 millions de femmes." },
      { q: "Le rapport annuel sur l'exécution de la politique pénale est publié par :", choix: ["Le HCP", "La Présidence du ministère public", "La CNDP", "Bank Al-Maghrib"], bonne: 1, explication: "Indépendante du ministère de la Justice depuis 2017." },
      { q: "Une hausse des plaintes après l'ouverture d'un accueil spécialisé des victimes traduit le plus probablement :", choix: ["Une explosion de la criminalité", "Une réduction du chiffre noir", "Une erreur statistique", "Une baisse de l'activité policière"], bonne: 1, explication: "Davantage de victimes osent signaler les faits." },
      { q: "Pour estimer la criminalité réelle, l'outil le plus adapté est :", choix: ["Le casier judiciaire", "L'enquête de victimation", "Le nombre de policiers", "Le nombre de jugements"], bonne: 1, explication: "Elle interroge la population sur les infractions subies." },
    ],
  },
  3: {
    titre: "Les grandes écoles : de Beccaria à la défense sociale",
    description: "Écoles criminologiques : Beccaria et Bentham, école néoclassique, Lombroso, Ferri, Garofalo, défense sociale de Marc Ancel et Code pénal marocain.",
    resume: md`
## L'essentiel — Les grandes écoles

- **Beccaria**, *Des délits et des peines* (1764) : légalité, proportionnalité, utilité ; peine **certaine et prompte** plutôt que sévère ; rejet de la torture.
- **Bentham** : utilitarisme (calcul plaisirs-peines), panoptique.
- École **classique** : libre arbitre, responsabilité morale, attention à l'**acte** ; limite : homme abstrait.
- École **néoclassique** (Rossi, Ortolan) : responsabilité **graduée**, circonstances atténuantes, mineurs, amendement.
- **Positivistes** : **Lombroso** (criminel-né, 1876), **Ferri** (facteurs anthropologiques, physiques, sociaux ; **substituts pénaux**), **Garofalo** (délit naturel, **témibilité**) ; déterminisme, **mesures de sûreté**.
- **Union internationale de droit pénal** (1889 : von Liszt, Prins, van Hamel) : peines et mesures de sûreté.
- Défense sociale : **Gramatica** (radicale, sans responsabilité) ; **Marc Ancel**, *La Défense sociale nouvelle* (1954) : resocialisation dans le respect de la légalité.
- Code pénal marocain **éclectique** : légalité (3), responsabilité (132), responsabilité partielle (135), circonstances atténuantes (146), **peines ou mesures de sûreté** (1er), relégation (63), individualisation (141).
`,
    exercices: md`
### Exercice 2 — Qui l'a dit ?

Attribuez chaque idée à son auteur : 1) « Mieux vaut prévenir les crimes que d'avoir à les punir » ; 2) le criminel présente des stigmates physiques d'atavisme ; 3) l'éclairage public et le logement décent valent mieux que la prison ; 4) la réaction sociale doit se mesurer à la témibilité du délinquant ; 5) la resocialisation doit respecter la légalité et la responsabilité.

<details><summary>Voir le corrigé</summary>

1) **Beccaria** (prévention, utilité de la peine). 2) **Lombroso**. 3) **Ferri** (substituts pénaux). 4) **Garofalo**. 5) **Marc Ancel** (défense sociale nouvelle).

</details>

### Exercice 3 — Dissertation : plan détaillé

Proposez un plan pour le sujet : « Le Code pénal marocain, un compromis entre les écoles criminologiques ».

<details><summary>Voir le corrigé</summary>

I. Un socle classique : A. La légalité des délits et des peines (article 3) ; B. La responsabilité morale de la personne saine d'esprit (article 132), graduée selon l'esprit néoclassique (articles 135, 139, 146). II. Des apports positivistes et de défense sociale : A. Les mesures de sûreté face à la dangerosité (articles 1er, 61 à 81 : relégation, internement, placement thérapeutique) ; B. L'individualisation et la resocialisation (article 141, mineurs, peines alternatives de la loi 43-22). Conclusion : un compromis qui évolue vers la défense sociale nouvelle.

</details>
`,
    qcm: [
      { q: "Le traité « Des délits et des peines » a été publié en :", choix: ["1689", "1764", "1876", "1954"], bonne: 1, explication: "Par Cesare Beccaria." },
      { q: "Pour Beccaria, ce qui dissuade le plus est :", choix: ["La sévérité extrême de la peine", "La certitude et la promptitude de la peine", "La peine de mort", "La torture"], bonne: 1, explication: "Une peine modérée mais certaine." },
      { q: "Le panoptique a été imaginé par :", choix: ["Bentham", "Ferri", "Durkheim", "Ancel"], bonne: 0, explication: "Prison où le surveillant voit tout sans être vu." },
      { q: "L'école positiviste fonde la réaction sociale sur :", choix: ["La faute morale", "La dangerosité du délinquant", "La volonté de la victime", "La coutume"], bonne: 1, explication: "Garofalo parle de témibilité." },
      { q: "Les « substituts pénaux » sont une idée de :", choix: ["Lombroso", "Ferri", "Garofalo", "Beccaria"], bonne: 1, explication: "Agir sur les causes sociales du crime." },
      { q: "L'Homme criminel de Lombroso date de :", choix: ["1764", "1876", "1889", "1954"], bonne: 1, explication: "Thèse du criminel-né." },
      { q: "La Défense sociale nouvelle est l'œuvre de :", choix: ["Gramatica", "Marc Ancel", "Von Liszt", "Garofalo"], bonne: 1, explication: "1954 : resocialisation dans le respect de la légalité." },
      { q: "Les circonstances atténuantes, héritage néoclassique, figurent à l'article :", choix: ["3 du Code pénal", "63 du Code pénal", "146 du Code pénal", "607-3 du Code pénal"], bonne: 2, explication: "Le juge adapte la peine excessive." },
      { q: "La dualité « peines ou mesures de sûreté » apparaît dès :", choix: ["L'article 1er du Code pénal", "L'article 141", "La Constitution", "Le Code de la famille"], bonne: 0, explication: "Trace de l'influence positiviste." },
      { q: "L'école classique s'intéresse surtout :", choix: ["À l'acte", "À la personnalité du délinquant", "À la victime", "Aux statistiques"], bonne: 0, explication: "Elle raisonne sur un homme abstrait, libre et rationnel." },
    ],
  },
  4: {
    titre: "Le passage à l'acte : approches biologiques et psychologiques",
    description: "Passage à l'acte : Lombroso et sa réfutation, hérédité, troubles mentaux et articles 134-135 du Code pénal, personnalité criminelle de Pinatel, De Greeff.",
    resume: md`
## L'essentiel — Le passage à l'acte

- **Lombroso** : criminel-né, stigmates d'atavisme ; **réfuté** par **Goring** (1913, plus de 3 000 détenus comparés à des non-délinquants).
- Typologies morphologiques (Kretschmer, **Sheldon**) critiquées ; hérédité : familles, **jumeaux**, **adoptés** → influence modeste, en interaction avec le milieu.
- Approche **bio-psycho-sociale** : facteurs de risque, jamais de « gène du crime ».
- Troubles mentaux : psychoses, troubles de l'humeur, troubles de la **personnalité**, addictions ; la plupart des malades ne sont pas délinquants.
- Code pénal : **134** irresponsabilité et internement (76) ; **135** responsabilité partielle (78) ; **80-81** placement thérapeutique des toxicomanes.
- **Pinatel** : noyau central = **égocentrisme**, **labilité**, **agressivité**, **indifférence affective** ; c'est l'intensité qui compte.
- **De Greeff** : assentiment **inefficace**, assentiment **formulé**, **crise** déclenchante.
- **État dangereux** : dangerosité psychiatrique ou criminologique ; facteurs **statiques** et **dynamiques**.
`,
    exercices: md`
### Exercice 2 — Jumeaux et hérédité

Une étude trouve que, lorsqu'un vrai jumeau est délinquant, l'autre l'est dans 50 % des cas, contre 20 % pour les faux jumeaux (données fictives). Peut-on conclure que la délinquance est héréditaire ?

<details><summary>Voir le corrigé</summary>

La concordance plus forte des vrais jumeaux suggère une **influence** génétique, mais pas une détermination : la moitié des vrais jumeaux, au patrimoine identique, ne sont pas concordants. De plus, les vrais jumeaux partagent un environnement plus semblable (même traitement par les parents, mêmes amis). Les études d'**adoption** permettent de mieux séparer hérédité et milieu. On conclut à une vulnérabilité qui s'exprime en interaction avec l'environnement.

</details>

### Exercice 3 — Irresponsable ou partiellement responsable ?

Une femme atteinte d'un délire de persécution, persuadée que sa voisine l'empoisonne sur ordre d'une puissance étrangère, la blesse au couteau. Une autre, très dépressive, vole des médicaments en pharmacie. Analysez.

<details><summary>Voir le corrigé</summary>

Dans le premier cas, si l'expertise établit que le délire a rendu **impossible** de comprendre ou de vouloir au moment des faits, l'article 134 s'applique : irresponsabilité, absolution et **internement judiciaire** (article 76). Dans le second, la dépression peut avoir **affaibli** ses facultés sans abolir son discernement : responsabilité **partielle** (article 135), avec peine adaptée et soins (article 78). Dans les deux cas, le juge statue après expertise médicale.

</details>
`,
    qcm: [
      { q: "La thèse du criminel-né a été réfutée notamment par :", choix: ["Goring", "Ferri", "Garofalo", "Beccaria"], bonne: 0, explication: "1913 : pas de type physique criminel." },
      { q: "Selon Lombroso, les stigmates du criminel-né traduisent :", choix: ["Une maladie contagieuse", "Un retour à un stade primitif (atavisme)", "Une mauvaise éducation", "La pauvreté"], bonne: 1, explication: "Thèse réfutée depuis." },
      { q: "Les études d'enfants adoptés permettent surtout de :", choix: ["Mesurer le chiffre noir", "Séparer l'influence de l'hérédité et celle du milieu", "Prouver le criminel-né", "Calculer un taux de récidive"], bonne: 1, explication: "On compare parents biologiques et adoptifs." },
      { q: "L'irresponsabilité pour troubles mentaux abolissant le discernement figure à l'article :", choix: ["132", "134", "141", "146"], bonne: 1, explication: "Absolution et internement judiciaire en matière de crime ou de délit." },
      { q: "La responsabilité partielle est prévue à l'article :", choix: ["133", "135", "139", "154"], bonne: 1, explication: "Affaiblissement des facultés mentales." },
      { q: "Le placement judiciaire dans un établissement thérapeutique concerne :", choix: ["Les mineurs", "Les auteurs dont la criminalité est liée à une intoxication chronique", "Les récidivistes", "Les victimes"], bonne: 1, explication: "Articles 80 et 81 du Code pénal." },
      { q: "Selon Pinatel, l'égocentrisme permet de franchir l'obstacle :", choix: ["De la menace de la peine", "De l'opprobre social", "Des difficultés matérielles", "De la souffrance de la victime"], bonne: 1, explication: "Le délinquant se justifie." },
      { q: "Selon Pinatel, la labilité permet de franchir l'obstacle :", choix: ["De la menace de la peine", "De l'opprobre social", "De la force de la victime", "De la loi civile"], bonne: 0, explication: "Le délinquant ne se projette pas dans l'avenir." },
      { q: "Chez De Greeff, la dernière phase du passage à l'acte est :", choix: ["L'assentiment inefficace", "L'assentiment formulé", "La crise", "Le remords"], bonne: 2, explication: "Un événement déclencheur précipite l'acte." },
      { q: "Parmi ces facteurs de risque, lequel est dynamique ?", choix: ["L'âge au premier délit", "Le nombre de condamnations passées", "La dépendance à une drogue", "Le sexe"], bonne: 2, explication: "Un accompagnement peut agir sur lui." },
    ],
  },
  5: {
    titre: "Les théories sociologiques de la délinquance",
    description: "Théories sociologiques du crime : Durkheim et l'anomie, Merton, école de Chicago, Sutherland, sous-cultures, étiquetage, Hirschi et activités routinières.",
    resume: md`
## L'essentiel — Théories sociologiques

- **Durkheim** (1895) : le crime est un fait social **normal** et utile ; un taux excessif est pathologique ; **anomie** = dérèglement des normes.
- **Merton** (1938) : tension entre **but** (réussite) et **moyens** légitimes ; adaptations : conformisme, **innovation**, ritualisme, évasion, rébellion ; **Agnew** : tension générale.
- **École de Chicago** (Shaw et McKay) : délinquance concentrée dans les zones de transition, **désorganisation sociale**.
- **Sutherland** : **association différentielle**, la délinquance s'apprend en groupe intime ; **criminalité en col blanc** (1949).
- **Cohen** (1955) : **sous-cultures** ; **Sykes et Matza** (1957) : **techniques de neutralisation**.
- **Lemert** : déviance **primaire** et **secondaire** ; **Becker** (*Outsiders*, 1963) : **étiquetage**, entrepreneurs de morale.
- **Hirschi** (1969) : liens sociaux = **attachement**, **engagement**, **implication**, **croyance**.
- **Choix rationnel** (Cornish et Clarke) ; **activités routinières** (Cohen et Felson, 1979) : délinquant motivé + cible attractive + absence de gardien.
- Aucune théorie ne suffit seule : les combiner, et avec les approches individuelles.
`,
    exercices: md`
### Exercice 2 — Quelle adaptation selon Merton ?

Classez : 1) un fonctionnaire qui applique scrupuleusement les procédures sans aucune ambition ; 2) un commerçant qui fraude le fisc pour s'enrichir ; 3) un sans-abri dépendant à l'alcool ; 4) un militant qui veut remplacer la société de consommation par un autre modèle ; 5) une étudiante qui prépare un master pour obtenir un bon emploi.

<details><summary>Voir le corrigé</summary>

1) **Ritualisme**. 2) **Innovation** (but accepté, moyens illégitimes ; c'est aussi de la criminalité en col blanc au sens de Sutherland). 3) **Évasion** (retrait). 4) **Rébellion**. 5) **Conformisme**.

</details>

### Exercice 3 — Les techniques de neutralisation

Identifiez la technique : 1) « Je n'ai pas cassé la vitrine, c'est le groupe qui m'a poussé » ; 2) « C'est une grande entreprise, elle ne sentira rien » ; 3) « Il m'avait insulté, il l'a mérité » ; 4) « Les policiers sont plus corrompus que nous » ; 5) « Je l'ai fait pour défendre mon quartier ».

<details><summary>Voir le corrigé</summary>

1) Négation de la **responsabilité**. 2) Négation du **dommage**. 3) Négation de la **victime**. 4) **Condamnation des censeurs**. 5) Appel à des **loyautés supérieures**.

</details>
`,
    qcm: [
      { q: "Pour Durkheim, le crime est :", choix: ["Toujours pathologique", "Un fait social normal", "Un phénomène héréditaire", "Une maladie mentale"], bonne: 1, explication: "Un taux anormalement élevé est pathologique." },
      { q: "L'anomie désigne :", choix: ["Une maladie du cerveau", "Un dérèglement des normes sociales", "Une technique de police", "Une peine alternative"], bonne: 1, explication: "Notion de Durkheim reprise par Merton." },
      { q: "Chez Merton, accepter le but de réussite mais rejeter les moyens légitimes correspond à :", choix: ["Conformisme", "Innovation", "Ritualisme", "Évasion"], bonne: 1, explication: "Exemple : le trafiquant." },
      { q: "Shaw et McKay expliquent la concentration de la délinquance par :", choix: ["L'origine ethnique des habitants", "La désorganisation sociale des quartiers", "Le climat", "L'hérédité"], bonne: 1, explication: "Les groupes se succèdent, la délinquance reste dans les mêmes zones." },
      { q: "La théorie de l'association différentielle est due à :", choix: ["Hirschi", "Sutherland", "Becker", "Durkheim"], bonne: 1, explication: "La délinquance s'apprend dans les groupes intimes." },
      { q: "La notion de criminalité en col blanc a été forgée par :", choix: ["Merton", "Sutherland", "Lombroso", "Felson"], bonne: 1, explication: "Infractions des personnes de statut élevé dans leur profession." },
      { q: "La distinction entre déviance primaire et secondaire est due à :", choix: ["Lemert", "Cohen", "Agnew", "Shaw"], bonne: 0, explication: "Théorie de la réaction sociale." },
      { q: "Selon Hirschi, l'investissement dans un projet d'études ou d'emploi correspond au lien :", choix: ["D'attachement", "D'engagement", "D'implication", "De croyance"], bonne: 1, explication: "Un délit compromettrait ce projet." },
      { q: "La théorie des activités routinières exige la rencontre d'un délinquant motivé, d'une cible attractive et :", choix: ["D'un complice", "De l'absence de gardien capable", "D'une arme", "D'un témoin"], bonne: 1, explication: "Cohen et Felson, 1979." },
      { q: "« Ils sont assurés, ils ne perdent rien » est une technique de neutralisation qui consiste à :", choix: ["Nier la victime", "Nier le dommage", "Condamner les censeurs", "Nier la responsabilité"], bonne: 1, explication: "Sykes et Matza." },
    ],
  },
  6: {
    titre: "La victimologie",
    description: "Victimologie : Mendelsohn et von Hentig, victimisation primaire, secondaire et répétée, droits de la victime au Maroc et loi 103-13 sur les violences.",
    resume: md`
## L'essentiel — La victimologie

- **Victimologie** : étude des victimes, de leur relation avec l'auteur, des conséquences et des réponses à leurs besoins.
- **Mendelsohn** : terme popularisé à la fin des années 1940 ; typologie selon la **contribution** de la victime (innocente → plus coupable que l'auteur).
- **Von Hentig** (1948) : interaction auteur-victime et **vulnérabilités** (âge, isolement, faiblesse, avidité) ; **Wolfgang** (1958) : homicides **précipités** par la victime.
- Danger : **blâmer la victime** ; expliquer n'est pas excuser.
- Victimisation **primaire** (infraction), **secondaire** (institutions, entourage), **tertiaire** (effets durables), **répétée**.
- Conséquences physiques, psychologiques (**stress post-traumatique**), économiques, sociales ; **peur du crime**.
- Procès pénal (loi 22-01) : plainte, **partie civile**, action civile, dommages-intérêts ; limite : auteur inconnu ou insolvable.
- **Loi 103-13** (2018) : violences physique, sexuelle, psychologique, **économique** ; harcèlement dans l'espace public, mariage forcé, expulsion du domicile ; **mesures de protection** ; **cellules de prise en charge**.
- HCP 2019 : **46 %** de violences dans le couple, environ **14 %** de cyberviolence.
`,
    exercices: md`
### Exercice 2 — Typologie de Mendelsohn

Classez selon Mendelsohn : 1) un nourrisson maltraité ; 2) un homme qui insulte et frappe un passant, lequel riposte et le blesse ; 3) un investisseur qui confie ses économies à un escroc promettant 50 % de rendement par mois ; 4) un enfant enlevé à la sortie de l'école.

<details><summary>Voir le corrigé</summary>

1) et 4) Victimes **entièrement innocentes**. 2) Victime **plus coupable que l'auteur** (agresseur initial ; le passant peut d'ailleurs invoquer la légitime défense). 3) Victime à **culpabilité mineure** ou partagée : son avidité a facilité l'escroquerie (catégorie de vulnérabilité soulignée par von Hentig), sans effacer la responsabilité pénale de l'escroc.

</details>

### Exercice 3 — Éviter la victimisation secondaire

Une adolescente de 15 ans victime d'agression sexuelle doit être entendue. Proposez quatre règles pour éviter une victimisation secondaire.

<details><summary>Voir le corrigé</summary>

1) **Audition unique**, enregistrée si possible, menée par un enquêteur formé, dans un lieu adapté. 2) Présence d'un parent ou d'une personne de confiance et d'un **soutien psychologique**. 3) **Pas de confrontation** imposée avec l'auteur ; protection de son identité et procédure à huis clos. 4) **Information** claire sur la procédure et ses droits, orientation vers la cellule de prise en charge et une association, suivi médical et scolaire.

</details>
`,
    qcm: [
      { q: "Le terme « victimologie » a été popularisé par :", choix: ["Mendelsohn", "Lombroso", "Durkheim", "Becker"], bonne: 0, explication: "À partir de la fin des années 1940." },
      { q: "« Le Criminel et sa victime » (1948) est l'œuvre de :", choix: ["Wolfgang", "Von Hentig", "Sutherland", "Pinatel"], bonne: 1, explication: "Interaction auteur-victime et vulnérabilités." },
      { q: "Wolfgang a montré qu'une partie des homicides étaient :", choix: ["Commis par des femmes", "Précipités par la victime", "Non élucidés", "Liés à l'hérédité"], bonne: 1, explication: "La victime a frappé ou menacé la première." },
      { q: "La victimisation secondaire est causée par :", choix: ["L'infraction elle-même", "La réaction des institutions ou de l'entourage", "Une nouvelle infraction", "L'assurance"], bonne: 1, explication: "Accueil inadapté, auditions répétées, procès long." },
      { q: "Une personne victime plusieurs fois de la même infraction illustre :", choix: ["La victimisation répétée", "La déviance secondaire", "Le chiffre gris", "L'anomie"], bonne: 0, explication: "Protéger vite les victimes déjà touchées est préventif." },
      { q: "La victime peut demander réparation devant la juridiction pénale en se constituant :", choix: ["Témoin", "Partie civile", "Ministère public", "Expert"], bonne: 1, explication: "Action civile du Code de procédure pénale." },
      { q: "La loi 103-13 porte sur :", choix: ["La traite des êtres humains", "Les violences faites aux femmes", "Les peines alternatives", "Les données personnelles"], bonne: 1, explication: "Promulguée en 2018." },
      { q: "Parmi les formes de violence définies par la loi 103-13 figure la violence :", choix: ["Économique", "Fiscale", "Électorale", "Commerciale"], bonne: 0, explication: "Avec les violences physique, sexuelle et psychologique." },
      { q: "Selon l'enquête du HCP de 2019, la part des femmes ayant subi des violences dans le cadre du couple est d'environ :", choix: ["10 %", "25 %", "46 %", "80 %"], bonne: 2, explication: "Mari, ex-mari, fiancé ou partenaire." },
      { q: "Le principal risque de la victimologie centrée sur le rôle de la victime est :", choix: ["D'oublier les statistiques", "De blâmer la victime", "D'alourdir les peines", "D'ignorer la police"], bonne: 1, explication: "Expliquer une vulnérabilité n'excuse pas l'auteur." },
    ],
  },
  7: {
    titre: "Politique criminelle : prévention, récidive et réinsertion",
    description: "Politique criminelle au Maroc : prévention sociale et situationnelle, récidive (articles 154 à 159 du Code pénal), prison, mineurs, désistance et réinsertion.",
    resume: md`
## L'essentiel — Politique criminelle

- **Politique criminelle** : prévenir, réprimer, réparer, réinsérer ; appuyée sur la criminologie et l'**évaluation**.
- Prévention **sociale**, **développementale**, **situationnelle** (Clarke : effort, risques, gains, provocations, excuses), **communautaire**.
- Prévention situationnelle : **déplacement** partiel, **diffusion des bénéfices**.
- Récidive **légale** (Code pénal 154) ≠ récidive **criminologique** (réitération).
- **155** crime après peine criminelle ; **156** crime ou délit moins de 5 ans après une peine criminelle de plus d'un an ; **157** même délit moins de 5 ans après : au moins le **double** de la peine précédente, au plus le **double du maximum** ; **158** délits assimilés ; **159** contravention dans les 12 mois.
- Prison : neutraliser, punir, dissuader, réinsérer ; effets pervers : désocialisation, contamination, étiquetage, **surpopulation** (plus de 100 000 détenus en 2023).
- **Loi 43-22** (en vigueur le 22 août 2025) : TIG, surveillance électronique, restriction de droits ou mesures de contrôle et de soins, jour-amende ; délits punis de 5 ans au plus ; **récidivistes exclus**.
- Mineurs : moins de 12 ans irresponsables (138), 12-18 ans excuse de minorité (139), majorité pénale 18 ans (140), livre III du Code de procédure pénale.
- **Désistance** (Sampson et Laub, Maruna) : tournants de vie ; réinsertion : formation, travail, liens familiaux, libération conditionnelle, réhabilitation, Fondation Mohammed VI pour la réinsertion des détenus (2002).
`,
    exercices: md`
### Exercice 2 — Récidive ou pas ?

Dites s'il y a récidive légale : 1) condamnée à 6 mois pour abus de confiance, peine terminée en janvier 2019, Leila émet un chèque sans provision en mars 2025 ; 2) condamné à 4 mois pour vol, peine terminée en juin 2023, Omar commet des blessures par imprudence en 2025 ; 3) condamné pour une contravention le 1er février 2025 (décision irrévocable), Ali commet la même contravention en décembre 2025.

<details><summary>Voir le corrigé</summary>

1) Abus de confiance et chèque sans provision sont assimilés (article 158, 1°), mais plus de **cinq ans** se sont écoulés depuis l'expiration de la peine (janvier 2019 → mars 2025) : pas de récidive légale au sens de l'article 157. 2) Vol et blessures par imprudence ne relèvent pas du même paragraphe de l'article 158 : pas de récidive de l'article 157 (même délit exigé). 3) Même contravention dans les **douze mois** du prononcé de la condamnation : récidive contraventionnelle (article 159).

</details>

### Exercice 3 — Dissertation : plan détaillé

Proposez un plan pour le sujet : « La prison prévient-elle la récidive ? »

<details><summary>Voir le corrigé</summary>

I. Les fonctions préventives attendues de la prison : A. Neutralisation et dissuasion (Beccaria, Bentham) ; B. Amendement et réinsertion (formation, travail, Fondation Mohammed VI pour la réinsertion des détenus). II. Des effets souvent contraires : A. Désocialisation, contamination et étiquetage, aggravés par la surpopulation ; B. La recherche d'autres réponses : peines alternatives de la loi 43-22, mesures éducatives pour les mineurs, accompagnement de la désistance. Conclusion : la prison prévient la récidive seulement si elle est réservée aux cas graves et accompagnée d'un vrai travail de réinsertion.

</details>
`,
    qcm: [
      { q: "La politique criminelle comprend :", choix: ["Seulement la répression", "La prévention, la répression, la réparation et la réinsertion", "Seulement la prévention", "Seulement la prison"], bonne: 1, explication: "Elle organise toute la réponse au crime." },
      { q: "Installer un meilleur éclairage dans une rue relève de la prévention :", choix: ["Sociale", "Développementale", "Situationnelle", "Juridique"], bonne: 2, explication: "Elle augmente les risques pour le délinquant." },
      { q: "La prévention situationnelle a été systématisée par :", choix: ["Clarke", "Durkheim", "Lombroso", "Mendelsohn"], bonne: 0, explication: "Effort, risques, gains, provocations, excuses." },
      { q: "La récidive légale est définie à l'article :", choix: ["134 du Code pénal", "154 du Code pénal", "607-3 du Code pénal", "3 du Code pénal"], bonne: 1, explication: "Après une condamnation irrévocable." },
      { q: "Selon l'article 157, le délai de la récidive délictuelle est de :", choix: ["1 an", "3 ans", "5 ans", "10 ans"], bonne: 2, explication: "À compter de l'expiration ou de la prescription de la peine." },
      { q: "Selon l'article 157, la nouvelle peine ne peut être inférieure :", choix: ["À la moitié de la précédente", "Au double de la précédente", "Au maximum légal", "À un an"], bonne: 1, explication: "Sans dépasser le double du maximum légal." },
      { q: "Pour la récidive, le vol et l'escroquerie sont :", choix: ["Des délits différents", "Considérés comme le même délit", "Des contraventions", "Des crimes"], bonne: 1, explication: "Article 158, 1°." },
      { q: "La majorité pénale au Maroc est fixée à :", choix: ["16 ans", "18 ans", "20 ans", "21 ans"], bonne: 1, explication: "Article 140 du Code pénal." },
      { q: "Les peines alternatives de la loi 43-22 sont exclues pour :", choix: ["Les primo-délinquants", "Les récidivistes", "Les femmes", "Les étudiants"], bonne: 1, explication: "Elles visent certains délits punis de 5 ans au plus." },
      { q: "Selon Sampson et Laub, la sortie de la délinquance est favorisée par :", choix: ["Des tournants de vie comme un emploi stable ou un mariage", "Des peines plus longues", "L'hérédité", "Le hasard seul"], bonne: 0, explication: "Processus de désistance." },
    ],
  },
};

export default chapitres;
