// Sociologie des Organisations (S3) — compléments par chapitre : description SEO, résumé, exercices 2 à 6, QCM.
const md = String.raw;

const chapitres = {
  1: {
    titre: "La sociologie des organisations : objet, fondateurs et méthodes",
    description: "Organisation formelle et informelle, regard du sociologue, apports de Durkheim et de Weber, grands courants et méthodes d'enquête, avec cas corrigés.",
    resume: md`
## L'essentiel — Objet, fondateurs et méthodes

- **Organisation** : ensemble humain formalisé et durable, orienté vers des objectifs, où des acteurs coopèrent tout en poursuivant leurs propres stratégies.
- **Formel / informel** : la règle écrite d'un côté, les pratiques réelles de l'autre ; le sociologue étudie l'écart entre les deux.
- **Regard compréhensif** : comprendre pourquoi les gens agissent ainsi avant de chercher à améliorer.
- **Durkheim** : traiter les faits sociaux comme des choses (1895) ; *De la division du travail social* (1893).
- **Weber** : sociologie compréhensive, quatre types d'action (finalité, valeur, tradition, affect), type idéal, bureaucratie.
- Courants : fondateurs, relations humaines, fonctionnalisme critique (Merton), analyse stratégique (Crozier), identité (Sainsaulieu), néo-institutionnalisme, régulation (Reynaud).
- Méthodes : questionnaire (mesurer), entretien semi-directif (raisons d'agir), observation (pratiques réelles), analyse documentaire (règles officielles).
- **Observation participante** : Donald Roy et le freinage ouvrier, invisible dans les statistiques.
- **Fait social total** (Mauss, 1925) : l'organisation a quatre dimensions à lire ensemble, **économique, politique, sociale, symbolique**.
- **Enquête en six étapes** : question, hypothèses, échantillon, outil, terrain, analyse ; échantillon par catégories : effectif du groupe × taux de sondage.
`,
    exercices: md`
### Exercice 2 — Choisir une méthode d'enquête

Pour chaque question de recherche, proposez la méthode principale et justifiez :

1. Quelle part des salariés d'un groupe de distribution marocain souhaite travailler à distance au moins un jour par semaine ?
2. Pourquoi les infirmières d'un service d'urgences d'un CHU contournent-elles le logiciel de triage ?
3. Comment se déroule réellement une journée de travail sur une chaîne de câblage automobile à Kénitra ?
4. Quelles règles officielles encadrent l'avancement des fonctionnaires d'une commune ?

<details><summary>Voir le corrigé</summary>

**1)** Un **questionnaire** auprès d'un échantillon représentatif : la question porte sur une proportion, donc sur une mesure.

**2)** Des **entretiens semi-directifs** avec les infirmières (et les médecins) : on cherche des raisons d'agir, que seul un échange ouvert fait apparaître. Une observation de quelques gardes permettrait de vérifier les dires.

**3)** L'**observation**, éventuellement participante : seule la présence sur le terrain montre les gestes, les pauses, les arrangements entre opérateurs.

**4)** L'**analyse documentaire** : statut, textes réglementaires, notes internes. Elle décrit la règle officielle, qu'il faudrait ensuite confronter à la pratique.

</details>

### Exercice 3 — Durkheim ou Weber ?

Classez chaque affirmation selon qu'elle relève plutôt de la démarche de Durkheim ou de celle de Weber, et expliquez :

1. « Le taux d'absentéisme d'un service s'explique par des facteurs collectifs mesurables, indépendants des motivations de chaque salarié. »
2. « Pour comprendre pourquoi ce cadre refuse une promotion, il faut reconstituer le sens qu'il donne à sa carrière. »
3. « La spécialisation croissante des métiers dans l'entreprise crée une forme nouvelle de cohésion. »
4. « Cette administration se rapproche du type idéal de la bureaucratie. »

<details><summary>Voir le corrigé</summary>

**1)** **Durkheim** : approche holiste, fait social expliqué par d'autres faits sociaux, avec des données objectives.

**2)** **Weber** : sociologie compréhensive, l'explication passe par le sens que l'acteur donne à son action.

**3)** **Durkheim** : thèse de *De la division du travail social*, solidarité organique.

**4)** **Weber** : le type idéal est son outil de comparaison, et la bureaucratie son objet d'étude.

</details>

### Exercice 4 — L'échantillon de l'enquête à Settat

Une entreprise textile de Settat compte 750 salariés : 525 opératrices, 150 employés administratifs et 75 cadres. Une étudiante veut distribuer 150 questionnaires en respectant le poids de chaque catégorie. Elle reçoit 63 réponses d'opératrices, 24 d'employés et 12 de cadres.

1. Calculez le taux de sondage et le nombre de questionnaires par catégorie.
2. Calculez le taux de réponse global et celui de chaque catégorie.
3. Quelle précaution prendre avant de conclure ?

<details><summary>Voir le corrigé</summary>

**1)** Taux de sondage : $150 / 750 = 20\,\%$. Questionnaires : opératrices $525 \times 0{,}2 = 105$ ; employés $150 \times 0{,}2 = 30$ ; cadres $75 \times 0{,}2 = 15$. Total : $105 + 30 + 15 = 150$.

**2)** Réponses reçues : $63 + 24 + 12 = 99$, soit un taux global de $99 / 150 = 66\,\%$. Par catégorie : opératrices $63 / 105 = 60\,\%$ ; employés $24 / 30 = 80\,\%$ ; cadres $12 / 15 = 80\,\%$.

**3)** Les opératrices répondent moins que les autres. Elles forment 70 % de l'effectif, mais seulement $63 / 99 \approx 63{,}6\,\%$ des réponses. Il faut chercher la raison (langue du questionnaire, manque de temps, peur d'être identifiée) et compléter par des **entretiens** ou une **observation** dans l'atelier. Sinon, l'enquête donnera surtout la parole aux bureaux.

</details>

### Exercice 5 — Les quatre dimensions d'une association

L'association sportive Amal Oued Zem gère un club de 400 jeunes. Le nouveau trésorier veut porter la cotisation annuelle de 200 à 350 DH pour payer un entraîneur diplômé. Le président fondateur refuse : « Le club est né pour les enfants du quartier. » Deux entraîneurs bénévoles menacent de partir si l'on recrute un salarié. Les parents en discutent chaque soir au café voisin.

1. Calculez les recettes supplémentaires attendues si aucun jeune ne part, puis si 25 % des jeunes quittent le club.
2. Relevez une dimension économique, politique, sociale et symbolique du problème.
3. Pourquoi peut-on parler de « fait social total » ?

<details><summary>Voir le corrigé</summary>

**1)** Recettes actuelles : $400 \times 200 = 80\,000$ DH. Sans départ : $400 \times 350 = 140\,000$ DH, soit **+60 000 DH**. Avec 25 % de départs, il reste 300 jeunes : $300 \times 350 = 105\,000$ DH, soit **+25 000 DH** seulement.

**2)**
- **Économique** : financer un entraîneur, risque de perdre des adhérents.
- **Politique** : qui décide, le trésorier ou le fondateur ? Les bénévoles défendent leur place.
- **Sociale** : les liens du quartier, les discussions entre parents, l'entraide des bénévoles.
- **Symbolique** : la promesse d'origine, « un club pour les enfants du quartier ».

**3)** Une décision de tarif met en jeu en même temps l'argent, le pouvoir, les liens et les valeurs. L'étudier comme une simple question de budget ferait manquer la raison principale du refus. C'est le raisonnement de Mauss.

</details>

### Exercice 6 — Cas de synthèse : le turnover du centre d'appels Oriental Contact, Oujda

Oriental Contact emploie 300 téléconseillers. En un an, 150 sont partis, dont 90 pendant leurs six premiers mois. La direction affirme : « Les jeunes ne veulent plus travailler. » Une enquête par questionnaire indique que 78 % des salariés sont « satisfaits ou plutôt satisfaits ». Une étudiante en stage remarque pourtant que les nouveaux déjeunent seuls et que les anciens leur cachent les réponses aux appels difficiles.

1. Quelle part des départs a lieu pendant les six premiers mois ? Qu'en déduire ?
2. Critiquez la phrase de la direction du point de vue du sociologue.
3. Comment expliquer la contradiction entre le questionnaire et l'observation ?
4. Proposez une question de départ, deux hypothèses et un dispositif d'enquête.

<details><summary>Voir le corrigé</summary>

**1)** $90 / 150 = 60\,\%$ des départs ont lieu avant six mois. Le problème porte donc surtout sur l'**accueil et l'intégration**, et moins sur l'ensemble du métier.

**2)** La phrase est un **jugement** sur les personnes, pas une explication. Elle est d'ailleurs contredite par les faits : ces jeunes ont postulé et accepté le poste. Le sociologue demande dans quelle situation ils se trouvent et pourquoi partir leur semble la meilleure décision.

**3)** Le questionnaire interroge ceux qui sont **restés** : les insatisfaits sont déjà partis. De plus, un salarié peut cocher « satisfait » par prudence s'il doute de l'anonymat. L'observation montre des pratiques (isolement, rétention d'information) que personne ne déclare. Il faut **croiser les méthodes**.

**4)**
- **Question** : comment se passe l'intégration des nouveaux téléconseillers pendant leurs six premiers mois ?
- **Hypothèse 1** : les anciens retiennent l'information parce que leur prime dépend de leur classement individuel.
- **Hypothèse 2** : les nouveaux partent parce que la formation initiale ne prépare pas aux appels difficiles.
- **Dispositif** : lecture du règlement des primes et du programme de formation ; observation de deux équipes pendant deux semaines ; entretiens avec dix nouveaux, cinq anciens et cinq personnes déjà parties ; puis court questionnaire anonyme pour mesurer l'ampleur des faits observés.

</details>
`,
    qcm: [
      { q: "Pour le sociologue, l'organisation informelle désigne :", choix: ["L'organigramme officiel", "Les pratiques et relations réelles qui ne figurent pas dans les règles", "Les entreprises non déclarées", "Le règlement intérieur"], bonne: 1, explication: "Elle complète ou contredit l'organisation formelle." },
      { q: "La question typique du sociologue des organisations est :", choix: ["Pourquoi les acteurs agissent-ils ainsi ?", "Comment augmenter le chiffre d'affaires ?", "Quel est le coût de revient ?", "Quelle structure juridique choisir ?"], bonne: 0, explication: "C'est une démarche compréhensive, pas d'abord normative." },
      { q: "« Traiter les faits sociaux comme des choses » est une règle de :", choix: ["Weber", "Crozier", "Durkheim", "Taylor"], bonne: 2, explication: "Les Règles de la méthode sociologique, 1895." },
      { q: "La sociologie compréhensive est associée à :", choix: ["Durkheim", "Weber", "Marx", "Fayol"], bonne: 1, explication: "Expliquer une action, c'est comprendre le sens que l'acteur lui donne." },
      { q: "Agir par conviction, quelles qu'en soient les conséquences, correspond chez Weber à l'action :", choix: ["Rationnelle en finalité", "Traditionnelle", "Affective", "Rationnelle en valeur"], bonne: 3, explication: "L'acteur agit selon ses valeurs." },
      { q: "Le type idéal est :", choix: ["Le modèle d'organisation à atteindre", "Une moyenne statistique", "Une organisation sans défaut", "Un modèle simplifié qui accentue certains traits pour comparer avec la réalité"], bonne: 3, explication: "Ce n'est pas un idéal au sens moral." },
      { q: "Pour mesurer la proportion de salariés satisfaits dans un grand groupe, on choisit d'abord :", choix: ["L'observation participante", "Le questionnaire", "L'entretien libre", "L'analyse du règlement"], bonne: 1, explication: "Une proportion se mesure sur un échantillon par questionnaire." },
      { q: "Donald Roy a mis en évidence le freinage ouvrier grâce à :", choix: ["Un questionnaire", "L'analyse des bilans", "L'observation participante", "Une expérience de laboratoire"], bonne: 2, explication: "Il travaillait lui-même dans l'atelier." },
      { q: "Un écart entre la règle et la pratique est, pour le sociologue :", choix: ["Un indice du fonctionnement réel de l'organisation", "Une faute à sanctionner", "Une erreur de mesure", "Sans intérêt"], bonne: 0, explication: "Il révèle les stratégies et les contraintes des acteurs." },
      { q: "La sociologie des organisations s'est développée aux États-Unis surtout autour de :", choix: ["Taylor", "Merton et ses élèves", "Adam Smith", "Fayol"], bonne: 1, explication: "Merton, Selznick et Gouldner ont testé la théorie de Weber sur des cas réels." },
      { q: "La notion de « fait social total » vient de :", choix: ["Max Weber", "Michel Crozier", "Marcel Mauss", "Robert Merton"], bonne: 2, explication: "Essai sur le don, 1925 : un phénomène qui met en jeu toutes les dimensions de la société." },
      { q: "Une entreprise compte 600 salariés dont 120 cadres. Pour un échantillon de 100 personnes respectant les catégories, on interroge :", choix: ["20 cadres", "12 cadres", "17 cadres", "24 cadres"], bonne: 0, explication: "Taux de sondage : 100 / 600 = 1/6 ; 120 / 6 = 20 cadres." },
      { q: "Une hypothèse, dans une enquête sociologique, est :", choix: ["Une conclusion définitive", "Un avis personnel du chercheur", "Une question ouverte posée aux salariés", "Une réponse provisoire que le terrain peut démentir"], bonne: 3, explication: "Elle guide l'enquête et doit pouvoir être contredite par les faits." },
    ],
  },

  2: {
    titre: "Le travail et sa division : de Durkheim aux nouvelles formes d'emploi",
    description: "Solidarité mécanique et organique, anomie, aliénation, travail en miettes, déqualification, post-fordisme et plateformes au Maroc, avec exercices corrigés.",
    resume: md`
## L'essentiel — Le travail et sa division

- **Division sociale** (entre métiers) et **division technique** (entre postes) ; Adam Smith et la manufacture d'épingles (1776).
- **Durkheim** (1893) : la solidarité mécanique repose sur la ressemblance, la solidarité organique sur la complémentarité.
- Formes pathologiques : division **anomique** (règles insuffisantes) et division **contrainte** (places imposées).
- **Marx** : aliénation au produit, à l'activité, à l'espèce et aux autres ; la division du travail est un rapport de pouvoir.
- **Friedmann**, *Le Travail en miettes* (1956) : monotonie et perte de sens ; remèdes : rotation, élargissement, enrichissement.
- **Braverman** (1974) : déqualification par séparation de la conception et de l'exécution ; nuancée par la polarisation des emplois.
- Post-fordisme (toyotisme, Coriat) : flux tendus, polyvalence, contrôle par les indicateurs, intensification.
- Maroc : sous-traitance industrielle, auto-entrepreneur (loi 114-13), plateformes et management algorithmique.
- **Travail prescrit / travail réel** : la consigne ne prévoit jamais tout ; **Dejours** (1998) relie l'effort réel à la reconnaissance (jugement d'utilité, jugement de beauté).
- **Atkinson** (années 1980) : entreprise flexible, un **cœur** stable (flexibilité fonctionnelle) et une **périphérie** ajustable (flexibilité numérique), plus la flexibilité financière.
`,
    exercices: md`
### Exercice 2 — Solidarité mécanique ou organique ?

Pour chaque situation, indiquez le type de solidarité dominant et justifiez :

1. Une coopérative de femmes à Taliouine où toutes les membres récoltent, sèchent et trient le safran ensemble, selon les mêmes usages.
2. Un hôpital universitaire où chirurgiens, anesthésistes, infirmiers, techniciens et agents logistiques dépendent les uns des autres.
3. Une start-up de 300 salariés où, après une croissance rapide, plus personne ne sait qui valide les dépenses ni qui décide des priorités.

<details><summary>Voir le corrigé</summary>

**1)** **Solidarité mécanique** : les membres font les mêmes tâches et partagent les mêmes usages ; le lien repose sur la ressemblance.

**2)** **Solidarité organique** : chaque métier est spécialisé et complémentaire des autres ; personne ne peut soigner seul.

**3)** Division du travail **anomique** : la spécialisation a progressé plus vite que les règles qui organisent les relations entre fonctions. Le remède passe par la clarification des rôles et des procédures, et non par un retour en arrière.

</details>

### Exercice 3 — Élargir ou enrichir ?

Le centre d'appels Rif Contact, à Tétouan, emploie des téléconseillers qui ne traitent qu'un type de demande : le changement d'adresse. La direction étudie trois mesures :

- (a) faire alterner chaque semaine les conseillers entre le changement d'adresse, les réclamations et les ventes ;
- (b) confier à chaque conseiller les changements d'adresse, d'offre et de mode de paiement ;
- (c) permettre aux conseillers expérimentés de valider eux-mêmes des gestes commerciaux jusqu'à 300 DH et de former les nouveaux.

1. Qualifiez chaque mesure.
2. Laquelle répond le mieux à une perte de sens au travail ? Pourquoi ?

<details><summary>Voir le corrigé</summary>

**1)** (a) **rotation des postes** ; (b) **élargissement des tâches**, car les tâches ajoutées sont de même niveau ; (c) **enrichissement des tâches**, car on ajoute de la décision et de la transmission.

**2)** L'**enrichissement** (c) agit le plus sur le sens : il reconnaît l'expertise, donne une autonomie réelle et une responsabilité. La rotation et l'élargissement réduisent la monotonie sans changer la place du salarié dans l'organisation. Les trois mesures peuvent se combiner.

</details>

### Exercice 4 — Prescrit ou réel ?

Dans une boulangerie industrielle de Salé, la fiche de poste du fournier indique : « Cuisson : 22 minutes à 230 °C. » Hamid, fournier depuis quinze ans, sort le pain après 19 ou 25 minutes selon l'humidité de la farine. Le nouveau responsable qualité l'avertit par écrit. La semaine suivante, Hamid applique la fiche à la lettre : 8 % des pains sont jetés, contre 2 % d'habitude. L'usine produit 15 000 pains par jour ; un pain jeté coûte 0,90 DH.

1. Distinguez le travail prescrit et le travail réel.
2. Calculez le coût quotidien supplémentaire de l'application stricte de la fiche.
3. Analysez la situation avec Dejours.

<details><summary>Voir le corrigé</summary>

**1)** **Prescrit** : 22 minutes à 230 °C, toujours. **Réel** : une durée ajustée à l'humidité de la farine, grâce à un savoir-faire que la fiche ignore.

**2)** Pains jetés d'habitude : $15\,000 \times 2\,\% = 300$. Pains jetés avec la fiche : $15\,000 \times 8\,\% = 1\,200$. Supplément : 900 pains, soit $900 \times 0{,}90 = \mathbf{810}$ **DH par jour**.

**3)** L'avertissement nie l'effort invisible de Hamid : il lui retire le **jugement d'utilité** (la hiérarchie lui dit que son ajustement est une faute). En appliquant la fiche à la lettre, il montre ce que vaut son savoir. Le responsable devrait **reconnaître** cette compétence, puis l'intégrer à la règle, par exemple avec un tableau « humidité et durée » construit avec Hamid.

</details>

### Exercice 5 — Le cœur et la périphérie d'un hôtel d'Agadir

Un hôtel emploie 240 personnes en août : 150 permanents, 60 saisonniers et 30 salariés d'une société de nettoyage. En janvier, l'hôtel n'a besoin que de 168 personnes et garde tous ses permanents.

1. Calculez la part du cœur et de la périphérie en août.
2. De combien la périphérie diminue-t-elle en janvier, en nombre et en pourcentage ?
3. Quelles formes de flexibilité d'Atkinson l'hôtel utilise-t-il ?
4. Quel type de solidarité, au sens de Durkheim, peut s'affaiblir ?

<details><summary>Voir le corrigé</summary>

**1)** Cœur : $150 / 240 = 62{,}5\,\%$. Périphérie : $90 / 240 = 37{,}5\,\%$.

**2)** Périphérie en janvier : $168 - 150 = 18$ personnes. Baisse : $90 - 18 = 72$ personnes, soit $72 / 90 = \mathbf{80\,\%}$.

**3)** La flexibilité **numérique** : les effectifs suivent la saison, par les contrats saisonniers et la sous-traitance. Si les permanents changent de poste en hiver (un serveur aide à la réception), l'hôtel utilise aussi la flexibilité **fonctionnelle**.

**4)** La **solidarité organique** : les métiers dépendent les uns des autres, mais des équipes renouvelées chaque saison se connaissent mal. Si personne ne précise qui fait quoi entre l'hôtel et la société de nettoyage, on glisse vers une situation **anomique**.

</details>

### Exercice 6 — Cas de synthèse : le livreur et l'application

Yassine livre des repas à Casablanca avec le statut d'auto-entrepreneur. L'application lui attribue les courses, fixe le prix (16 DH par course) et le note. S'il refuse trois courses de suite, il reçoit moins de propositions. Un jour ordinaire, il fait 14 courses en 9 heures et dépense 50 DH d'essence. Il dit : « Je n'ai pas de patron. » Avec d'autres livreurs, il a créé un groupe de messagerie pour signaler les restaurants trop lents.

1. Calculez son gain net par jour et par heure, avant cotisations et impôt.
2. Est-il vraiment sans contrôle ? Utilisez la notion de management algorithmique.
3. Analysez sa situation avec Marx, puis avec Durkheim.
4. Que montre le groupe de messagerie ?

<details><summary>Voir le corrigé</summary>

**1)** Recette : $14 \times 16 = 224$ DH. Gain net : $224 - 50 = \mathbf{174}$ **DH par jour**, soit $174 / 9 \approx \mathbf{19{,}33}$ **DH par heure**, avant cotisations, impôt et usure de la moto.

**2)** Non. L'application attribue le travail, fixe le prix, évalue et sanctionne (moins de courses après trois refus). C'est un **management algorithmique** : les fonctions du chef existent toujours, mais elles sont exercées par un programme avec lequel on ne discute pas.

**3)** **Marx** : Yassine ne maîtrise ni le prix ni l'organisation de son activité ; il est dépossédé de la conduite de son travail (aliénation à l'activité) et dépend de celui qui possède la plateforme. **Durkheim** : la complémentarité existe entre restaurant, livreur et client, mais peu de règles communes encadrent leurs relations. C'est une division du travail en partie **anomique**.

**4)** Le groupe recrée du **collectif** là où l'application isole. Les livreurs partagent des informations et fixent leurs propres repères : c'est une forme d'organisation **informelle**, qui peut devenir une base de négociation avec la plateforme.

</details>
`,
    qcm: [
      { q: "Chez Durkheim, la solidarité organique repose sur :", choix: ["La ressemblance des individus", "La complémentarité des fonctions", "La contrainte de l'État", "La religion"], bonne: 1, explication: "La spécialisation rend les individus dépendants les uns des autres." },
      { q: "La division du travail anomique correspond à :", choix: ["Des places attribuées par la naissance", "Une absence de spécialisation", "Un excès de règles", "Des règles insuffisantes pour organiser les relations entre fonctions"], bonne: 3, explication: "Les individus ne savent plus quelles normes suivre." },
      { q: "Dans une société à solidarité mécanique, le droit dominant est :", choix: ["Restitutif", "Commercial", "International", "Répressif"], bonne: 3, explication: "Il punit l'atteinte à la conscience collective." },
      { q: "« Le Travail en miettes » (1956) est l'œuvre de :", choix: ["Marx", "Friedmann", "Braverman", "Coriat"], bonne: 1, explication: "Georges Friedmann, fondateur de la sociologie du travail en France." },
      { q: "Ajouter à un poste des tâches de même niveau de responsabilité s'appelle :", choix: ["Enrichissement", "Rotation", "Élargissement", "Déqualification"], bonne: 2, explication: "L'enrichissement, lui, ajoute des responsabilités." },
      { q: "La thèse de la déqualification est principalement associée à :", choix: ["Braverman", "Durkheim", "Weber", "Mayo"], bonne: 0, explication: "Labor and Monopoly Capital, 1974." },
      { q: "Chez Marx, l'aliénation désigne :", choix: ["La fatigue physique", "Le fait que le travailleur devient étranger à son produit et à son activité", "Le chômage", "La faible productivité"], bonne: 1, explication: "C'est une dépossession, pas seulement une pénibilité." },
      { q: "Le toyotisme se caractérise notamment par :", choix: ["La production de masse avec stocks", "Le travail à domicile", "Le juste-à-temps et la polyvalence", "L'absence d'indicateurs"], bonne: 2, explication: "Produire à partir de la demande, en flux tendus." },
      { q: "La polarisation des emplois désigne :", choix: ["La hausse des emplois très qualifiés et peu qualifiés et le recul des emplois intermédiaires", "La hausse des emplois intermédiaires", "La disparition des emplois de service", "La concentration des emplois dans le nord du pays"], bonne: 0, explication: "C'est une nuance apportée à la thèse de la déqualification." },
      { q: "Le statut d'auto-entrepreneur au Maroc a été créé par :", choix: ["La loi 65-99", "La loi 17-95", "La loi 09-08", "La loi 114-13"], bonne: 3, explication: "Loi de 2015 ; la loi 65-99 est le Code du travail." },
      { q: "Le travail réel désigne :", choix: ["La fiche de poste", "Ce que la personne fait effectivement pour atteindre le résultat", "Le travail déclaré à la CNSS", "La cadence fixée par le bureau des méthodes"], bonne: 1, explication: "La fiche de poste et la cadence relèvent du travail prescrit." },
      { q: "Chez Dejours, le jugement de beauté est porté par :", choix: ["Les collègues du même métier", "Le client", "La direction", "L'inspecteur du travail"], bonne: 0, explication: "Les pairs reconnaissent un travail bien fait ; la hiérarchie et le client jugent l'utilité." },
      { q: "Dans le modèle d'Atkinson, ajuster l'effectif avec l'intérim et la sous-traitance relève de la flexibilité :", choix: ["Fonctionnelle", "Financière", "Numérique", "Culturelle"], bonne: 2, explication: "La flexibilité fonctionnelle concerne la polyvalence des salariés du cœur." },
    ],
  },

  3: {
    titre: "La bureaucratie et ses dysfonctionnements",
    description: "Domination selon Weber, type idéal, déplacement des buts de Merton, Gouldner, cercle vicieux de Crozier, Michels et loi 55-19, avec cas corrigés.",
    resume: md`
## L'essentiel — La bureaucratie et ses dysfonctionnements

- **Domination** (Weber) : chance de trouver obéissance ; elle dure si elle est jugée **légitime**.
- Trois types : **traditionnelle** (coutume), **charismatique** (qualités d'une personne), **légale-rationnelle** (règles impersonnelles).
- Bureaucratie : compétences fixées par écrit, hiérarchie, recrutement sur qualification, carrière, séparation fonction-personne, impersonnalité ; techniquement supérieure, mais « cage d'acier ».
- **Merton** (1940) : déplacement des buts, la règle devient une fin ; incapacité entraînée face à l'imprévu.
- **Selznick** (1949) : la délégation crée des sous-objectifs ; cooptation de groupes extérieurs.
- **Gouldner** (1954) : bureaucratie simulée, représentative, punitive ; la règle fixe un minimum et relance la surveillance.
- **Crozier** (1963) : cercle vicieux = impersonnalité, centralisation, isolement des strates, pouvoirs parallèles ; on répond aux problèmes par plus de règles.
- Exemple clé : les ouvriers d'entretien du monopole industriel contrôlent les pannes, donc l'incertitude.
- **Michels** (1911), **loi d'airain de l'oligarchie** : même démocratique, une grande organisation concentre le pouvoir dans une minorité.
- **Lipsky** (1980) : les agents de guichet ont un **pouvoir discrétionnaire** et font la politique publique réelle.
- **Loi 55-19** (2020) : pas de copie certifiée conforme exigée, récépissé, délai maximal de 60 jours (30 jours pour l'investissement), silence valant accord pour les décisions listées par un texte.
`,
    exercices: md`
### Exercice 2 — Quel type de domination ?

Identifiez le type de domination dominant (au sens de Weber) et justifiez :

1. Dans une conserverie familiale d'Agadir, les ouvriers obéissent au fils aîné « parce que c'est lui qui succède au père, comme le veut l'usage ».
2. Dans une jeune entreprise de technologie de Casablanca, les salariés acceptent des horaires lourds parce qu'ils admirent la vision de la fondatrice.
3. Dans une préfecture, le chef de service applique une circulaire ministérielle que ses agents exécutent sans discuter.
4. À la mort de la fondatrice, l'entreprise de technologie crée un conseil d'administration et des procédures écrites. Comment Weber nomme-t-il ce processus ?

<details><summary>Voir le corrigé</summary>

**1)** **Traditionnelle** : la légitimité vient de la coutume de succession.

**2)** **Charismatique** : on obéit à une personne pour ses qualités exceptionnelles supposées.

**3)** **Légale-rationnelle** : on obéit à une règle impersonnelle établie selon une procédure.

**4)** La **routinisation du charisme** : pour durer, l'autorité charismatique se transforme en règles (ou en tradition).

</details>

### Exercice 3 — Quelle bureaucratie au sens de Gouldner ?

Dans une usine de pièces automobiles à Tanger, trois règles coexistent :

- (a) le port des chaussures de sécurité, décidé avec le comité d'hygiène et de sécurité ;
- (b) l'interdiction d'utiliser son téléphone dans les vestiaires, imposée par le siège européen et que personne ne respecte, chefs compris ;
- (c) un badge de pointage à chaque sortie de l'atelier, instauré après des retards, contesté par les salariés.

1. Classez chaque règle selon la typologie de Gouldner.
2. Quel risque la règle (c) fait-elle courir à l'usine ?

<details><summary>Voir le corrigé</summary>

**1)** (a) **représentative** : règle partagée et légitime ; (b) **simulée** : imposée de l'extérieur, ignorée par tous sans conflit ; (c) **punitive** : imposée par la direction aux salariés, elle crée des tensions.

**2)** La règle punitive fixe un **minimum** : les salariés respectent le pointage mais réduisent leur engagement au strict nécessaire. La direction risque de renforcer la surveillance, ce qui accroît les tensions : c'est le cercle décrit par Gouldner.

</details>

### Exercice 4 — Le bureau de la fédération

Une fédération professionnelle de Marrakech compte 2 500 membres. Lors des trois dernières assemblées, elle a réuni 400, puis 225, puis 100 participants. Le même bureau de sept personnes est en place depuis douze ans. Il présente des comptes de 140 pages, remis le matin même.

1. Calculez le taux de participation à chaque assemblée.
2. Quelle théorie explique cette situation ? Présentez-en le mécanisme.
3. Proposez trois mesures.

<details><summary>Voir le corrigé</summary>

**1)** $400 / 2\,500 = 16\,\%$ ; $225 / 2\,500 = 9\,\%$ ; $100 / 2\,500 = 4\,\%$. La participation est divisée par quatre.

**2)** La **loi d'airain de l'oligarchie** (Michels, 1911). Les dirigeants maîtrisent l'information (140 pages remises trop tard) ; les membres, qui ne comprennent plus les dossiers, se retirent ; le bureau est reconduit et sa maîtrise augmente encore. Le mouvement s'entretient de lui-même, sans qu'il soit nécessaire de supposer une fraude.

**3)** Limiter le nombre de mandats successifs ; envoyer quinze jours avant l'assemblée une synthèse de deux pages ; créer une commission de contrôle élue hors du bureau, ou permettre le vote à distance.

</details>

### Exercice 5 — Trois guichets, une même règle

Trois agents d'un même service de Khouribga reçoivent des usagers qui présentent une photocopie de la carte nationale non certifiée conforme.

- **Samira** refuse le dossier : « C'est comme ça depuis toujours. »
- **Driss** accepte le dossier, compare la copie avec l'original présenté et continue.
- **Khalid** accepte pour les usagers qu'il connaît et refuse pour les autres.

1. Que prévoit la loi 55-19 sur les copies certifiées conformes ?
2. Analysez chaque comportement avec un auteur du chapitre.
3. Quelle consigne le chef de service devrait-il donner ?

<details><summary>Voir le corrigé</summary>

**1)** L'article 7 interdit d'exiger des copies certifiées conformes. En cas de **doute** sur une copie, l'administration peut demander, une seule fois et en motivant sa demande, l'original ou une copie conforme.

**2)**
- **Samira** : **Merton**, déplacement des buts. L'habitude est devenue une fin, même contre la loi en vigueur.
- **Driss** : **Lipsky**, usage raisonnable de la marge d'appréciation. Il sert le but de la règle, vérifier l'identité.
- **Khalid** : **Lipsky** aussi, mais avec une dérive : son pouvoir discrétionnaire crée une inégalité entre usagers. Cela contredit l'impersonnalité de **Weber**.

**3)** Afficher la règle au guichet, rappeler que la copie simple suffit, écrire dans quels cas un doute peut être motivé, et suivre le nombre de dossiers refusés par motif. La règle claire protège l'usager et l'agent.

</details>

### Exercice 6 — Cas de synthèse : le délai des autorisations à Berkane

Un service instruit 1 200 demandes par an. Avant la réforme, 45 % des dossiers étaient refusés au guichet pour pièce manquante et le délai moyen était de 84 jours. Le directeur publie la liste des pièces, impose un récépissé et fixe un délai de 60 jours. Un an plus tard, le délai moyen est de 58 jours, mais les refus au guichet restent à 40 %. Les agents expliquent : « Si un dossier passe avec une erreur, c'est nous qui sommes convoqués. Pour un retard, personne ne dit rien. »

1. Calculez la baisse du délai moyen en pourcentage et le nombre de refus avant et après.
2. Pourquoi le délai baisse-t-il alors que les refus restent élevés ?
3. Reliez la phrase des agents à Merton et à Crozier.
4. Que recommandez-vous ?

<details><summary>Voir le corrigé</summary>

**1)** Délai : $(84 - 58) / 84 \approx \mathbf{31\,\%}$ de baisse. Refus : avant $1\,200 \times 45\,\% = 540$ ; après $1\,200 \times 40\,\% = 480$, soit seulement 60 refus de moins.

**2)** Le délai est désormais mesuré et suivi : les agents s'y adaptent. Le refus au guichet, lui, ne compte dans aucun indicateur. Il sert même à protéger le délai, puisqu'un dossier refusé n'est pas en retard.

**3)** **Merton** : les agents sont jugés sur la conformité, la pièce devient donc plus importante que le service rendu. **Crozier** : ce comportement est **rationnel** dans le système tel qu'il est. L'agent se protège d'un risque réel (la convocation) et évite un risque nul (le retard).

**4)** Suivre aussi le **taux de refus au guichet** et ses motifs ; distinguer l'erreur de bonne foi de la faute ; permettre de compléter un dossier au lieu de le refuser, avec une liste unique des pièces manquantes ; associer les agents à la liste des pièces ; publier les résultats par service. On modifie ainsi le jeu, pas seulement la règle.

</details>
`,
    qcm: [
      { q: "Pour Weber, une domination est durable quand elle est :", choix: ["Imposée par la force", "Jugée légitime par ceux qui obéissent", "Fondée sur l'argent", "Exercée par l'État"], bonne: 1, explication: "La croyance en la légitimité fonde l'obéissance." },
      { q: "La bureaucratie correspond à la domination :", choix: ["Traditionnelle", "Charismatique", "Légale-rationnelle", "Patrimoniale"], bonne: 2, explication: "Elle repose sur des règles impersonnelles." },
      { q: "Le déplacement des buts a été décrit par :", choix: ["Merton", "Weber", "Gouldner", "Taylor"], bonne: 0, explication: "Merton, 1940 : la règle devient une fin en soi." },
      { q: "Selon Weber, la bureaucratie est :", choix: ["Toujours inefficace", "Techniquement supérieure aux autres formes d'organisation", "Propre aux pays pauvres", "Fondée sur le charisme"], bonne: 1, explication: "Précision, rapidité, prévisibilité, continuité." },
      { q: "Selznick montre que la délégation d'autorité entraîne :", choix: ["La disparition des conflits", "La suppression de la hiérarchie", "L'apparition de sous-objectifs propres aux unités", "Une baisse des coûts"], bonne: 2, explication: "Chaque unité défend ses intérêts propres." },
      { q: "Chez Gouldner, une règle ignorée par tous sans conflit relève de la bureaucratie :", choix: ["Simulée", "Représentative", "Punitive", "Charismatique"], bonne: 0, explication: "Personne n'y croit et personne ne la fait respecter." },
      { q: "Le cercle vicieux bureaucratique est décrit dans :", choix: ["Économie et société", "Le Travail en miettes", "L'Acteur et le système", "Le Phénomène bureaucratique"], bonne: 3, explication: "Michel Crozier, 1963." },
      { q: "Dans le monopole industriel étudié par Crozier, les ouvriers d'entretien sont puissants parce qu'ils :", choix: ["Sont mieux payés", "Maîtrisent l'incertitude des pannes", "Sont plus nombreux", "Sont syndiqués"], bonne: 1, explication: "Ils contrôlent la seule zone non réglée." },
      { q: "Face à un problème, une organisation prise dans le cercle vicieux tend à :", choix: ["Ajouter des règles et centraliser davantage", "Décentraliser", "Supprimer la hiérarchie", "Consulter les usagers"], bonne: 0, explication: "C'est ce qui entretient le cercle." },
      { q: "La routinisation du charisme désigne :", choix: ["La disparition de l'organisation", "L'apparition d'un nouveau leader", "La transformation de l'autorité charismatique en règles ou en tradition", "Le passage à la bureaucratie punitive"], bonne: 2, explication: "Elle pose la question de la succession." },
      { q: "La loi d'airain de l'oligarchie a été formulée par :", choix: ["Max Weber", "Robert Michels", "Philip Selznick", "Michael Lipsky"], bonne: 1, explication: "Les Partis politiques, 1911 : « qui dit organisation dit oligarchie »." },
      { q: "Pour Lipsky, les agents de guichet :", choix: ["Appliquent la règle sans aucune marge", "N'ont aucune influence sur l'usager", "Fixent seuls les lois", "Interprètent la règle et disposent d'un pouvoir discrétionnaire"], bonne: 3, explication: "Street-Level Bureaucracy, 1980 : la politique réelle se fait au guichet." },
      { q: "Selon la loi 55-19, le délai maximal de traitement d'une demande est en principe de :", choix: ["15 jours", "30 jours", "90 jours", "60 jours"], bonne: 3, explication: "Article 16 ; il est réduit à 30 jours pour certaines décisions liées à l'investissement." },
    ],
  },

  4: {
    titre: "Acteurs, pouvoir et régulation dans l'organisation",
    description: "Analyse stratégique de Crozier et Friedberg : marge de liberté, pouvoir, zones d'incertitude, système d'action concret et régulation conjointe de Reynaud.",
    resume: md`
## L'essentiel — Acteurs, pouvoir et régulation

- *L'Acteur et le système* (Crozier et Friedberg, 1977) : trois postulats, **marge de liberté**, **rationalité limitée**, comportement **stratégique**.
- Stratégie **offensive** (saisir des opportunités) ou **défensive** (protéger sa marge de manœuvre).
- **Pouvoir** = relation, réciproque, déséquilibrée, liée à un enjeu ; est puissant celui dont le comportement est imprévisible pour l'autre.
- **Zone d'incertitude** : problème non réglé dont dépendent les autres.
- Quatre sources du pouvoir : **expertise**, **relations avec l'environnement** (marginal-sécant), **information et communication**, **usage des règles**.
- Grève du zèle : appliquer la règle à la lettre pour peser sur la hiérarchie.
- **Système d'action concret** : jeux stables entre acteurs, qui ne coïncident pas avec l'organigramme.
- **Reynaud** (1989) : régulation de contrôle (direction) + régulation autonome (exécutants) = **régulation conjointe**, toujours renégociée.
- **Boltanski et Thévenot** (1991) : six **mondes** (inspiré, domestique, opinion, civique, marchand, industriel) ; un conflit oppose souvent deux idées du juste, un **compromis** les combine.
- **Limites** de l'analyse stratégique : elle voit surtout les intérêts et oublie en partie les valeurs, l'histoire des acteurs, les inégalités et l'environnement.
`,
    exercices: md`
### Exercice 2 — Identifier les sources du pouvoir

Pour chaque acteur d'une entreprise d'import-export de Casablanca, indiquez la source principale de son pouvoir :

1. Le transitaire salarié qui connaît personnellement les agents de la douane du port et débloque les conteneurs.
2. Le contrôleur de gestion qui prépare seul le tableau de bord présenté chaque mois au directeur général.
3. La responsable informatique, seule à connaître le paramétrage du progiciel de gestion.
4. Le chef d'entrepôt qui décide s'il accepte ou non les heures supplémentaires demandées par ses magasiniers.

<details><summary>Voir le corrigé</summary>

**1)** **Relations avec l'environnement** : c'est un marginal-sécant, membre de l'entreprise et proche d'un acteur extérieur.

**2)** **Maîtrise de l'information** : il choisit ce qui remonte et sous quelle forme.

**3)** **Expertise** : compétence rare et difficile à remplacer à court terme.

**4)** **Usage des règles organisationnelles** : il peut appliquer la règle avec souplesse ou avec rigueur.

</details>

### Exercice 3 — Régulation de contrôle, autonome ou conjointe ?

Dans un hôtel de Marrakech :

- (a) la direction impose que chaque femme de chambre nettoie 16 chambres par jour ;
- (b) les femmes de chambre se répartissent entre elles les suites, plus longues à nettoyer, en tournant chaque semaine ;
- (c) la gouvernante ferme les yeux sur cette répartition tant que les 16 chambres sont faites, et les femmes de chambre acceptent en retour de dépanner lors des arrivées tardives.

1. Qualifiez chaque règle selon Reynaud.
2. Que risque la direction si elle impose une répartition des suites par logiciel ?

<details><summary>Voir le corrigé</summary>

**1)** (a) **régulation de contrôle** ; (b) **régulation autonome** ; (c) **régulation conjointe** : un compromis implicite entre les deux.

**2)** Elle détruirait une régulation autonome qui assure l'équité entre collègues et la souplesse lors des arrivées tardives. Les femmes de chambre pourraient se retirer de l'arrangement (c) et s'en tenir au strict minimum : la direction perdrait la coopération qu'elle obtenait gratuitement.

</details>

### Exercice 4 — Reconnaître les mondes

Dans une entreprise familiale de Fès qui fabrique du zellige, la direction réfléchit à une nouvelle collection. Rattachez chaque phrase à un monde de Boltanski et Thévenot :

1. « Mon père faisait déjà ce motif, on ne le change pas. »
2. « Avec un four électrique, le taux de casse passe de 12 % à 4 %. »
3. « Les hôtels de Marrakech demandent du blanc : faisons du blanc. »
4. « Un magazine de décoration va nous citer, soignons la photo. »
5. « Cette nuit, j'ai imaginé un motif que personne n'a jamais fait. »
6. « Tous les ateliers doivent voter avant de décider. »

<details><summary>Voir le corrigé</summary>

1. **Domestique** : la tradition et le père fondateur.
2. **Industriel** : la mesure et l'efficacité.
3. **Marchand** : la demande du client.
4. **De l'opinion** : la réputation.
5. **Inspiré** : la création.
6. **Civique** : l'égalité et la décision collective.

Un **compromis** possible : garder le motif du père dans une collection « signature » (domestique et opinion), et produire la gamme blanche au four électrique (industriel et marchand).

</details>

### Exercice 5 — La panne de la ligne d'embouteillage

Une usine d'embouteillage de Berrechid perd 18 000 DH par heure d'arrêt. La seule personne capable de régler la ligne est Mustapha, technicien depuis vingt ans. Le mois dernier, la ligne s'est arrêtée 14 heures ; 9 de ces heures ont été perdues à attendre Mustapha. Le chef de production lui demande d'écrire un mode d'emploi. Il répond toujours : « Je n'ai pas le temps. »

1. Calculez le coût total des arrêts et le coût de l'attente.
2. Quelle zone d'incertitude Mustapha contrôle-t-il ? Quelle est la source de son pouvoir ?
3. Expliquez sa réponse avec l'analyse stratégique.
4. Que peut négocier le chef de production ?

<details><summary>Voir le corrigé</summary>

**1)** Coût total : $14 \times 18\,000 = 252\,000$ DH. Coût de l'attente : $9 \times 18\,000 = 162\,000$ DH, soit $9/14 \approx 64\,\%$ du total.

**2)** Il contrôle la **panne** de la ligne, donc une incertitude dont dépend toute la production. La source est l'**expertise** : une compétence rare et non écrite.

**3)** Écrire le mode d'emploi supprimerait son pouvoir. Sa réponse n'est pas de la paresse : c'est une **stratégie défensive**. Il protège sa marge de liberté et sa place dans l'usine.

**4)** Donner à Mustapha un intérêt à partager : un statut reconnu de technicien référent, une prime de formation, deux apprentis à former. Il échange une incertitude contre une **reconnaissance** et une autre ressource. À 162 000 DH d'attente par mois, l'entreprise a de quoi financer cet échange.

</details>

### Exercice 6 — Cas de synthèse : les tournées de la société Atlas Froid, Meknès

Atlas Froid livre des produits surgelés avec 24 chauffeurs. Ceux-ci choisissent eux-mêmes l'ordre des livraisons : les anciens prennent les tournées courtes, les plus jeunes les tournées de montagne, avec la promesse de « monter » un jour. La direction installe un logiciel qui impose l'itinéraire. Deux mois plus tard, la consommation de carburant a baissé de 6 %, mais les livraisons en retard sont passées de 5 % à 14 % sur 3 000 livraisons mensuelles. Les chauffeurs suivent l'itinéraire à la lettre, même quand une route est coupée. Le directeur commercial dit : « Le client s'en va. » Le directeur technique répond : « Les chiffres du carburant sont bons. »

1. Calculez le nombre de retards avant et après.
2. Identifiez la régulation de contrôle, la régulation autonome et ce qu'est devenue la régulation conjointe.
3. Comment appelle-t-on le comportement des chauffeurs ? Est-il rationnel ?
4. Quels mondes s'opposent entre les deux directeurs ?
5. Proposez une solution.

<details><summary>Voir le corrigé</summary>

**1)** Avant : $3\,000 \times 5\,\% = 150$ retards. Après : $3\,000 \times 14\,\% = 420$ retards, soit **270 de plus par mois**.

**2)** **Régulation de contrôle** : l'itinéraire du logiciel. **Régulation autonome** : la répartition des tournées par ancienneté et le choix de l'ordre. La **régulation conjointe** ancienne reposait sur un échange : la direction laissait faire, les chauffeurs trouvaient des solutions sur la route. Le logiciel a rompu cet échange.

**3)** C'est une forme de **grève du zèle** : la règle appliquée à la lettre se retourne contre celui qui l'impose. Le comportement est rationnel : privés de leur marge et de la promesse de progression, les chauffeurs n'ont plus d'intérêt à corriger les défauts du logiciel.

**4)** Le directeur commercial parle le langage du monde **marchand** (le client), le directeur technique celui du monde **industriel** (la mesure). Chacun a raison dans son monde.

**5)** Garder le logiciel comme **proposition** et autoriser le chauffeur à changer l'ordre en indiquant un motif ; négocier une règle écrite et équitable de rotation des tournées de montagne ; suivre ensemble le carburant **et** les retards. Ce double indicateur est un compromis entre les deux mondes.

</details>
`,
    qcm: [
      { q: "L'Acteur et le système a été publié en 1977 par :", choix: ["Weber et Merton", "Crozier et Friedberg", "March et Simon", "Meyer et Rowan"], bonne: 1, explication: "C'est l'ouvrage fondateur de l'analyse stratégique." },
      { q: "Pour Crozier et Friedberg, le pouvoir est :", choix: ["Un attribut lié au grade", "Un droit de propriété", "Une relation réciproque et déséquilibrée", "Une qualité personnelle"], bonne: 2, explication: "Il naît de la dépendance mutuelle entre acteurs." },
      { q: "Une zone d'incertitude est :", choix: ["Un domaine non réglé dont dépendent les autres acteurs", "Un risque financier", "Une erreur de gestion", "Un service sans responsable"], bonne: 0, explication: "La maîtriser donne du pouvoir." },
      { q: "Le marginal-sécant tire son pouvoir de :", choix: ["Son expertise technique", "Son ancienneté", "Son salaire", "Sa position d'intermédiaire entre l'organisation et son environnement"], bonne: 3, explication: "Il appartient à plusieurs systèmes à la fois." },
      { q: "Une stratégie défensive vise à :", choix: ["Prendre la place du chef", "Protéger sa marge de liberté", "Quitter l'organisation", "Augmenter la production"], bonne: 1, explication: "L'offensive cherche à améliorer sa situation." },
      { q: "La grève du zèle consiste à :", choix: ["Appliquer les règles à la lettre", "Cesser le travail", "Travailler plus vite", "Démissionner collectivement"], bonne: 0, explication: "La règle est retournée contre la hiérarchie." },
      { q: "Le système d'action concret :", choix: ["Coïncide toujours avec l'organigramme", "Est un logiciel de gestion", "Désigne les jeux stables entre acteurs, qui peuvent dépasser les frontières de l'organisation", "Est fixé par la loi"], bonne: 2, explication: "C'est une construction sociale, pas une structure officielle." },
      { q: "Chez Reynaud, la régulation autonome est produite par :", choix: ["La direction", "Les exécutants", "L'État", "Les clients"], bonne: 1, explication: "Elle organise le travail de l'intérieur." },
      { q: "La régulation conjointe est :", choix: ["La règle imposée par la direction", "Une convention collective signée", "Un règlement intérieur", "Le compromis entre régulation de contrôle et régulation autonome"], bonne: 3, explication: "Elle est souvent implicite et toujours renégociée." },
      { q: "Selon l'analyse stratégique, l'acteur cherche une solution :", choix: ["Optimale", "Imposée", "Aléatoire", "Satisfaisante"], bonne: 3, explication: "Sa rationalité est limitée, comme l'a montré Simon." },
      { q: "« De la justification » (1991), qui présente les six mondes, est l'ouvrage de :", choix: ["Crozier et Friedberg", "Boltanski et Thévenot", "Meyer et Rowan", "Berger et Luckmann"], bonne: 1, explication: "Ils étudient les arguments par lesquels les acteurs disent ce qui est juste." },
      { q: "« Que disent les chiffres de rendement ? » est une phrase typique du monde :", choix: ["Domestique", "Inspiré", "Industriel", "Civique"], bonne: 2, explication: "Le monde industriel valorise la mesure et l'efficacité." },
      { q: "Une limite souvent reprochée à l'analyse stratégique est :", choix: ["De sous-estimer les valeurs et les croyances", "D'ignorer le pouvoir", "De nier la marge de liberté des acteurs", "De s'appliquer aux seules usines"], bonne: 0, explication: "Elle met l'accent sur les intérêts et le calcul." },
    ],
  },

  5: {
    titre: "Identités, culture et socialisation au travail",
    description: "Les quatre identités au travail de Sainsaulieu, Dubar, la culture selon Schein, Goffman et d'Iribarne, la socialisation des nouveaux : cours et cas corrigés.",
    resume: md`
## L'essentiel — Identités, culture et socialisation

- Le travail construit l'**identité** : reconnaissance de soi et par les autres à travers l'activité.
- **Sainsaulieu**, *L'Identité au travail* (1977) : l'accès au pouvoir détermine le rapport aux autres.
- Quatre modèles : **retrait** (travail = moyen), **fusion** (unité du groupe, chef charismatique), **négociation** (compétence, débat, alliances), **affinités** (projet de mobilité, relations sélectives).
- **Dubar** (1991) : identité = transaction **biographique** (pour soi) + transaction **relationnelle** (pour autrui) ; un écart crée une crise identitaire.
- **Schein** (1985) : culture en trois niveaux, **artefacts**, **valeurs affichées**, **présupposés de base** (implicites, décisifs).
- La culture intègre et guide, mais peut freiner l'adaptation ; des sous-cultures coexistent.
- **Socialisation organisationnelle** : formelle (intégration, tutorat) et informelle (collègues) ; tactiques de Van Maanen et Schein (1979).
- **Groupes informels** : normes propres, sanctions, protection ; ils font ou défont l'intégration.
- **Goffman** (1959) : le travail comme théâtre, avec une **scène**, une **façade** et des **coulisses** ; **institution totale** (*Asiles*, 1961).
- **D'Iribarne** (1989) : honneur (France), contrat (États-Unis), consensus (Pays-Bas) ; une méthode de gestion doit prendre sens dans la culture locale.
- **Intégration** en trois étapes : anticipation, confrontation (choc de réalité), intégration ; taux de départ précoce = départs / recrutements.
`,
    exercices: md`
### Exercice 2 — Quel niveau de culture ?

Classez chaque élément observé dans une société de transport de Casablanca selon les trois niveaux de Schein :

1. Les chauffeurs portent tous une veste aux couleurs de l'entreprise.
2. Le site internet affiche « la sécurité avant tout ».
3. Chacun sait, sans que ce soit écrit, qu'un chauffeur qui signale un défaut sur son car sera mal vu, car « on ne retarde pas un départ ».
4. Chaque année, une cérémonie récompense le « chauffeur de l'année ».
5. Quelle conséquence l'écart entre les points 2 et 3 peut-il avoir ?

<details><summary>Voir le corrigé</summary>

**1)** et **4)** **Artefacts** : éléments visibles (tenue, rituel).

**2)** **Valeur affichée**.

**3)** **Présupposé de base** : croyance implicite partagée, jamais discutée.

**5)** Le présupposé réel contredit la valeur affichée : les défauts ne seront pas signalés, ce qui crée un risque d'accident. La direction doit agir sur le présupposé (protéger et récompenser les signalements), pas seulement sur le slogan.

</details>

### Exercice 3 — La double transaction

Nadia, titulaire d'un master en finance, a été recrutée il y a deux ans comme « assistante comptable » dans une PME de Meknès. Elle se voit comme une future contrôleuse de gestion. Son responsable lui confie surtout de la saisie et la présente aux clients comme « la petite du service ».

1. Décrivez la transaction biographique et la transaction relationnelle de Nadia.
2. Quel risque court l'entreprise ? Quelles mesures proposer ?

<details><summary>Voir le corrigé</summary>

**1)** **Transaction biographique** (identité pour soi) : diplômée, elle se projette comme contrôleuse de gestion. **Transaction relationnelle** (identité pour autrui) : l'entreprise lui attribue une identité d'exécutante, renforcée par le vocabulaire employé. Les deux ne concordent pas : il y a crise identitaire.

**2)** Risque de **démotivation** puis de **départ** (défection), avec perte de la compétence. Mesures : lui confier des missions d'analyse (tableau de bord, budget), changer l'intitulé du poste, définir un parcours vers le contrôle de gestion, et corriger la manière dont on la présente.

</details>

### Exercice 4 — Scène et coulisses

Dans un restaurant de Rabat, les serveurs disposent d'une petite salle derrière la cuisine. Ils y rangent leurs affaires, plaisantent sur les clients et échangent les pourboires. Le gérant y installe une caméra et affiche : « Même ici, vous représentez la maison. » Un mois plus tard, les serveurs se retrouvent dans la ruelle, les pauses s'allongent et deux clients se plaignent d'un accueil « froid ».

1. Identifiez la scène, la façade et les coulisses.
2. À quoi servait la salle, selon Goffman ?
3. Pourquoi la mesure du gérant se retourne-t-elle contre lui ?
4. Quel texte marocain encadre l'installation de la caméra ?

<details><summary>Voir le corrigé</summary>

**1)** **Scène** : la salle du restaurant. **Façade** : la tenue, le sourire, le ton du service. **Coulisses** : la petite salle derrière la cuisine.

**2)** Elle permettait de relâcher le rôle, de décharger les tensions et d'entretenir la solidarité du groupe. C'est ce repos qui rend le sourire possible en salle.

**3)** La caméra transforme les coulisses en scène : les serveurs doivent jouer leur rôle sans interruption. Ils recréent donc des coulisses ailleurs (la ruelle), plus loin et plus longtemps. La fatigue du rôle se voit alors devant les clients.

**4)** La **loi 09-08** sur la protection des données personnelles, contrôlée par la CNDP : des images de salariés identifiables sont des données personnelles. Le gérant doit informer les personnes et justifier un but proportionné, ce qu'une surveillance de la salle de repos permet difficilement.

</details>

### Exercice 5 — Le coût du choc de réalité

Une société de sécurité de Casablanca recrute 120 agents par an. L'annonce promet « des horaires réguliers » ; en réalité, un agent sur deux travaille de nuit. 42 agents partent avant la fin du troisième mois. Chaque recrutement coûte 3 500 DH. L'entreprise envisage une annonce sincère et un parrainage payé 300 DH par nouvel agent. Elle espère ramener les départs précoces à 15 %.

1. Calculez le taux de départ précoce et son coût actuel.
2. Calculez le coût attendu avec la nouvelle politique, puis l'économie nette.
3. Sur quelles étapes de l'intégration agit chaque mesure ?

<details><summary>Voir le corrigé</summary>

**1)** Taux : $42 / 120 = 35\,\%$. Coût : $42 \times 3\,500 = \mathbf{147\,000}$ **DH**.

**2)** Départs attendus : $120 \times 15\,\% = 18$, soit $18 \times 3\,500 = 63\,000$ DH. Parrainage : $120 \times 300 = 36\,000$ DH. Total : 99 000 DH. **Économie nette** : $147\,000 - 99\,000 = \mathbf{48\,000}$ **DH par an**.

**3)** L'annonce sincère agit sur l'**anticipation** : l'image du poste se rapproche de la réalité. Le parrainage agit sur la **confrontation** : un collègue explique les règles non écrites et amortit le choc. Il prépare aussi la troisième étape, l'acceptation par le groupe.

</details>

### Exercice 6 — Cas de synthèse : une méthode venue du siège

Un groupe européen rachète une usine de confection à Tétouan (350 salariés). Il impose ses entretiens d'évaluation individuels : chaque chef note chaque ouvrière de 1 à 5 et lit les notes devant l'équipe. Les cheffes d'équipe, souvent issues du même quartier que les ouvrières, donnent 4 à tout le monde : sur 320 notes, 296 sont des 4. Les ouvrières disent : « Une cheffe juste ne fait pas honte à une collègue. » La directrice européenne conclut : « Elles ne comprennent pas la méthode. »

1. Quelle part des notes est un 4 ? Que révèle ce chiffre ?
2. Analysez la réaction des cheffes avec d'Iribarne, puis avec Sainsaulieu.
3. Distinguez dans ce cas artefact, valeur affichée et présupposé (Schein).
4. Proposez une évaluation mieux adaptée, sans renoncer à évaluer.

<details><summary>Voir le corrigé</summary>

**1)** $296 / 320 = 92{,}5\,\%$. La note ne distingue plus personne : la méthode est appliquée en apparence et vidée de son contenu. C'est une règle **simulée** au sens de Gouldner.

**2)** **D'Iribarne** : la méthode suppose une logique de contrat (une note individuelle, dite clairement). Ici, un bon chef protège la dignité de chacune ; lire une mauvaise note en public est vécu comme une humiliation. **Sainsaulieu** : les ouvrières relèvent plutôt du modèle **fusionnel**, qui défend l'unité du groupe et refuse ce qui sépare.

**3)** **Artefact** : la grille de notes et la lecture publique. **Valeur affichée** par le groupe : la performance individuelle, la transparence. **Présupposé** de l'atelier : « on ne fait pas honte à une collègue ». Les deux systèmes se heurtent au niveau le plus profond.

**4)** Garder l'évaluation, mais la mener en **entretien privé** ; ajouter un objectif d'**équipe** affiché, qui respecte la solidarité ; faire évaluer des faits (qualité, présence, aide aux nouvelles) plutôt qu'une note globale ; construire la grille avec les cheffes. La méthode devient ainsi compatible avec l'idée locale d'une cheffe juste.

</details>
`,
    qcm: [
      { q: "L'Identité au travail (1977) est l'œuvre de :", choix: ["Dubar", "Schein", "Crozier", "Sainsaulieu"], bonne: 3, explication: "Renaud Sainsaulieu." },
      { q: "Chez Sainsaulieu, le modèle d'identité dépend surtout :", choix: ["Du caractère de la personne", "De l'accès au pouvoir dans la situation de travail", "De l'âge", "Du salaire"], bonne: 1, explication: "Ce sont des situations, pas des traits psychologiques." },
      { q: "Le modèle fusionnel se caractérise par :", choix: ["Une forte solidarité de groupe et le refus des différences", "Des alliances changeantes", "Un investissement hors travail", "Un projet de mobilité individuelle"], bonne: 0, explication: "Le groupe fait la force de ceux qui ont peu de pouvoir individuel." },
      { q: "Le modèle de négociation concerne surtout :", choix: ["Les travailleurs temporaires", "Les salariés en fin de carrière", "Les salariés qui accèdent au pouvoir par leur compétence", "Les stagiaires"], bonne: 2, explication: "Techniciens, ouvriers professionnels, cadres." },
      { q: "Le modèle des affinités correspond à :", choix: ["Un groupe très uni", "Un projet de mobilité personnelle avec des relations sélectives", "Un désintérêt pour le travail", "Un conflit avec la direction"], bonne: 1, explication: "Exemple : autodidactes en promotion, jeunes cadres ambitieux." },
      { q: "Pour Dubar, l'identité professionnelle résulte :", choix: ["D'un test psychologique", "Du seul diplôme", "Du contrat de travail", "D'une transaction biographique et d'une transaction relationnelle"], bonne: 3, explication: "Identité pour soi et identité pour autrui." },
      { q: "Le niveau le plus profond de la culture selon Schein est :", choix: ["Les artefacts", "Les valeurs affichées", "Le logo", "Les présupposés de base"], bonne: 3, explication: "Ce sont des croyances implicites, rarement discutées." },
      { q: "Un séminaire d'intégration est un moyen de socialisation :", choix: ["Informel", "Formel", "Juridique", "Spontané"], bonne: 1, explication: "Il est organisé par l'entreprise." },
      { q: "Une culture d'organisation forte peut :", choix: ["Toujours faciliter le changement", "Supprimer les sous-cultures", "Freiner l'adaptation quand l'environnement change", "Remplacer la stratégie"], bonne: 2, explication: "Ses présupposés peuvent devenir inadaptés." },
      { q: "Un groupe informel :", choix: ["Fixe ses propres normes et sanctionne ceux qui s'en écartent", "Figure dans l'organigramme", "Est créé par la direction", "N'a aucune influence"], bonne: 0, explication: "Il joue un rôle clé dans l'intégration." },
      { q: "Chez Goffman, la salle de pause interdite aux clients représente :", choix: ["La scène", "Les coulisses", "La façade", "Le public"], bonne: 1, explication: "On y relâche le rôle joué devant le public." },
      { q: "Dans La Logique de l'honneur, d'Iribarne associe les États-Unis à une logique de :", choix: ["Honneur", "Consensus", "Contrat", "Tradition"], bonne: 2, explication: "Objectifs clairs et évaluation équitable ; l'honneur est associé à la France et le consensus aux Pays-Bas." },
      { q: "Un nouveau salarié découvre que le poste ne ressemble pas à l'annonce. Cette situation s'appelle :", choix: ["Le choc de réalité", "La double transaction", "Le découplage", "La routinisation"], bonne: 0, explication: "Il survient pendant l'étape de confrontation." },
    ],
  },

  6: {
    titre: "Attitudes et comportements au travail",
    description: "Attitude, conformisme, absentéisme, présentéisme, satisfaction et engagement au travail : définitions, taux calculés et cas marocains corrigés.",
    resume: md`
## L'essentiel — Attitudes et comportements au travail

- **Attitude** = disposition intérieure (cognitive, affective, conative) ; **comportement** = action observable ; l'écart crée une **dissonance cognitive** (Festinger, 1957).
- **Asch** (1951) : environ un tiers des réponses suivent l'erreur du groupe ; un seul allié fait chuter le **conformisme**.
- **Performance** : dans la tâche et contextuelle ; elle demande **savoir, vouloir et pouvoir** faire.
- **Taux d'absentéisme** = heures d'absence / heures théoriques × 100 ; lire aussi la durée, le jour et le lieu des absences.
- **Présentéisme** : être présent sans être en état de travailler ; une prime de présence peut l'aggraver.
- **Déviance** (Robinson et Bennett, 1995) : mineure ou grave, contre l'organisation ou contre des personnes ; la **cyberdéviance** en est la forme numérique (contrôle encadré par la loi 09-08).
- **Satisfaction** (Locke, 1976) : comparaison entre attentes et réalité ; lire les facettes avant la moyenne.
- **Meyer et Allen** (1991) : engagement **affectif** (je veux), **de continuité** (j'ai besoin), **normatif** (je dois).
- **Engagement au travail** (Schaufeli) : vigueur, dévouement, absorption ; il vise l'activité, pas l'employeur.
- **Citoyenneté organisationnelle** (Organ, 1988) : altruisme, esprit consciencieux, esprit sportif, courtoisie, vertu civique.
`,
    exercices: md`
### Exercice 2 — Attitude ou comportement ?

Classez chaque élément observé dans une agence de voyages de Marrakech. S'il s'agit d'une attitude, précisez la composante.

1. Leïla pense que les clients pressés achètent moins.
2. Omar arrive chaque matin avec quinze minutes d'avance.
3. Hanane se sent fière quand un client revient.
4. Zakaria compte demander un poste au siège.
5. Leïla abrège l'entretien avec un client pressé.

<details><summary>Voir le corrigé</summary>

1. **Attitude**, composante **cognitive** : une opinion.
2. **Comportement** : une action observable. On ne sait pas encore pourquoi il arrive tôt (goût du travail, horaire du bus).
3. **Attitude**, composante **affective** : une émotion.
4. **Attitude**, composante **conative** : une intention d'agir.
5. **Comportement**, cohérent ici avec l'attitude de la phrase 1.

</details>

### Exercice 3 — Trois raisons de rester

Trois salariés d'une même entreprise de Mohammedia refusent une offre concurrente. Identifiez le type d'engagement selon Meyer et Allen, puis dites lequel est le plus fragile.

1. Rachid : « Ici, on construit quelque chose, je ne me vois pas ailleurs. »
2. Siham : « Mon entreprise a financé mon master, partir maintenant serait ingrat. »
3. Abdelilah : « Je perdrais dix ans d'ancienneté et mon crédit à taux réduit. »

<details><summary>Voir le corrigé</summary>

1. **Affectif** : il reste parce qu'il le veut.
2. **Normatif** : elle reste par devoir.
3. **De continuité** : il reste parce que partir coûte trop cher.

Le plus fragile est l'engagement **de continuité** : il disparaît dès qu'un concurrent compense les avantages perdus. L'engagement normatif s'use avec le temps, une fois la dette morale jugée remboursée. L'engagement affectif est le plus solide, à condition que l'entreprise ne trahisse pas la confiance.

</details>

### Exercice 4 — Lire un taux d'absentéisme

Une plateforme logistique de Nouaceur compte deux équipes de 50 personnes. Chaque salarié doit 191 heures par mois.

| | Équipe A | Équipe B |
|---|---:|---:|
| Heures d'absence | 382 | 764 |
| Nombre d'arrêts | 4 | 76 |
| Part des absences le lundi | 20 % | 55 % |

1. Calculez le taux d'absentéisme de chaque équipe.
2. Calculez la durée moyenne d'un arrêt.
3. Interprétez la différence et proposez une action pour chaque équipe.

<details><summary>Voir le corrigé</summary>

**1)** Heures théoriques par équipe : $50 \times 191 = 9\,550$. Équipe A : $382 / 9\,550 = \mathbf{4\,\%}$. Équipe B : $764 / 9\,550 = \mathbf{8\,\%}$.

**2)** A : $382 / 4 = 95{,}5$ heures par arrêt, soit environ deux semaines et demie. B : $764 / 76 \approx 10{,}05$ heures, soit à peine plus d'une journée.

**3)** L'équipe A connaît **peu d'arrêts, mais longs** : la piste est la santé (accident, maladie). On vérifie les postes concernés avec le médecin du travail. L'équipe B connaît **beaucoup d'arrêts très courts**, plus d'une fois sur deux le lundi (une répartition égale sur cinq jours donnerait 20 %). La piste est l'organisation ou le climat : planning du week-end, encadrement, transport. On mène des entretiens avant toute sanction.

</details>

### Exercice 5 — La réunion où personne ne dit rien

Dans une entreprise de travaux publics de Laâyoune, le directeur ouvre la réunion : « Ce chantier sera fini en juin, tout le monde est d'accord ? » Les neuf chefs acquiescent. Or six d'entre eux ont écrit le matin même, dans leurs notes, que juin était impossible. Le chantier finit en septembre. Chaque mois de retard coûte 85 000 DH de pénalités.

1. Quelle part des chefs a caché son désaccord ? Quel est le coût du silence ?
2. Expliquez ce silence avec l'expérience d'Asch, puis avec la hiérarchie.
3. Proposez trois règles de réunion.

<details><summary>Voir le corrigé</summary>

**1)** $6 / 9 \approx 67\,\%$ des chefs. Retard de trois mois (juin à septembre) : $3 \times 85\,000 = \mathbf{255\,000}$ **DH**.

**2)** **Asch** : chacun voit les autres acquiescer et croit être seul à douter ; il s'aligne sur une majorité qui n'existe pas. La **hiérarchie** renforce l'effet : le directeur a parlé le premier et sa question appelle un oui. Contredire coûte cher tout de suite, se taire ne coûte rien sur le moment.

**3)** Le directeur parle **en dernier** ; chacun écrit son estimation **avant** la discussion, et on lit toutes les estimations ; une personne différente est chargée à chaque réunion de présenter les objections. Asch a montré qu'un seul allié suffit à libérer la parole.

</details>

### Exercice 6 — Cas de synthèse : les écrans de Medina Assur, Casablanca

Medina Assur emploie 60 gestionnaires de sinistres. Le service informatique mesure en moyenne 50 minutes par jour et par personne de navigation personnelle, sur 8 heures de travail. Le directeur veut bloquer tous les sites et lire les messageries. Une enquête donne les notes suivantes sur 5 : collègues 4,2 ; salaire 3,4 ; chef 3,1 ; contenu du travail 1,8. Les gestionnaires traitent toujours les mêmes dossiers, avec des pics de travail le matin et des heures creuses l'après-midi. Un salarié a par ailleurs envoyé 1 200 fiches clients sur son adresse privée.

1. Quelle part du temps la navigation représente-t-elle ? Combien d'heures par jour pour l'équipe ?
2. Calculez la satisfaction moyenne et montrez pourquoi elle est trompeuse.
3. Classez les deux conduites selon Robinson et Bennett.
4. Le projet du directeur est-il judicieux ? Proposez une alternative.

<details><summary>Voir le corrigé</summary>

**1)** $50 / 480 \approx \mathbf{10{,}4\,\%}$ du temps. Pour l'équipe : $60 \times 50 = 3\,000$ minutes, soit **50 heures par jour**.

**2)** Moyenne : $(4{,}2 + 3{,}4 + 3{,}1 + 1{,}8) / 4 = 12{,}5 / 4 \approx 3{,}13$. La note paraît acceptable, mais le **contenu du travail** n'obtient que 1,8. L'ennui et les heures creuses expliquent mieux la navigation qu'un manque de sérieux.

**3)** La navigation personnelle est une déviance **mineure** visant l'organisation. L'envoi de 1 200 fiches clients est une déviance **grave** : elle expose l'entreprise et les clients, et met en cause la protection des données (loi 09-08). Les deux conduites n'appellent pas la même réponse.

**4)** Bloquer tous les sites traite le symptôme. Lire les messageries porte atteinte à la vie privée et relève de la loi 09-08. Cela détruirait aussi la confiance. Alternative :
- traiter **immédiatement** la fuite de fichiers : enquête, procédure disciplinaire respectant le Code du travail, limitation des exports ;
- rédiger une **charte informatique** avec les salariés, qui admet un usage personnel raisonnable ;
- **enrichir** le travail : dossiers variés, suivi complet d'un sinistre, polyvalence l'après-midi ;
- lisser la charge entre matin et après-midi, puis mesurer de nouveau la satisfaction par facette.

</details>
`,
    qcm: [
      { q: "« Je pense que ce règlement est inutile » exprime la composante de l'attitude dite :", choix: ["Affective", "Conative", "Cognitive", "Collective"], bonne: 2, explication: "C'est une opinion ; l'émotion est affective et l'intention d'agir est conative." },
      { q: "Le malaise ressenti quand on agit contre ses convictions s'appelle :", choix: ["Le présentéisme", "La dissonance cognitive", "L'anomie", "La défection"], bonne: 1, explication: "Notion de Leon Festinger, 1957." },
      { q: "L'expérience d'Asch (1951) met en évidence :", choix: ["L'effet de l'éclairage", "L'effet du salaire", "Le rôle de la personnalité", "La pression du groupe sur le jugement individuel"], bonne: 3, explication: "Des participants donnent une réponse fausse pour s'aligner sur le groupe." },
      { q: "Dans l'expérience d'Asch, le conformisme chute lorsque :", choix: ["Le groupe est plus nombreux", "La réponse est donnée à voix haute", "Le chercheur quitte la salle", "Un seul autre participant donne la bonne réponse"], bonne: 3, explication: "Un allié suffit à rendre le désaccord possible." },
      { q: "100 salariés doivent chacun 191 heures par mois ; on relève 955 heures d'absence. Le taux d'absentéisme est de :", choix: ["2 %", "5 %", "9,5 %", "19 %"], bonne: 1, explication: "955 / 19 100 = 5 %." },
      { q: "Un salarié grippé vient travailler pour ne pas perdre sa prime. C'est un cas :", choix: ["D'absentéisme", "De citoyenneté organisationnelle", "De présentéisme", "De retrait au sens de Sainsaulieu"], bonne: 2, explication: "Il est présent sans être en état de travailler normalement." },
      { q: "Selon Meyer et Allen, rester parce que partir coûterait trop cher relève de l'engagement :", choix: ["De continuité", "Affectif", "Normatif", "Au travail"], bonne: 0, explication: "On reste par besoin, et non par attachement ou par devoir." },
      { q: "La vigueur, le dévouement et l'absorption décrivent :", choix: ["La satisfaction au travail", "L'engagement au travail", "L'engagement normatif", "La culture d'entreprise"], bonne: 1, explication: "Schaufeli et ses collègues, 2002 : l'engagement porte sur l'activité." },
      { q: "La citoyenneté organisationnelle désigne des comportements :", choix: ["Exigés par le contrat", "Sanctionnés par le règlement", "Volontaires et utiles, non exigés par le contrat", "Réservés aux délégués des salariés"], bonne: 2, explication: "Définition de Dennis Organ, 1988." },
      { q: "Copier un fichier de clients vers une adresse privée est, chez Robinson et Bennett, une déviance :", choix: ["Grave, qui vise l'organisation", "Mineure, qui vise l'organisation", "Mineure, qui vise une personne", "Une forme de performance contextuelle"], bonne: 0, explication: "Elle peut causer un dommage important à l'entreprise et à ses clients." },
      { q: "Beaucoup d'absences d'une journée, concentrées le lundi dans une seule équipe, orientent d'abord vers :", choix: ["Une épidémie", "Une erreur de calcul", "Un manque de formation", "Un problème d'organisation ou de climat dans l'équipe"], bonne: 3, explication: "La durée, le jour et le lieu des absences aident à trouver la cause." },
      { q: "Le lien entre satisfaction et performance est :", choix: ["Inexistant", "Modéré, et il joue dans les deux sens", "Automatique", "Toujours négatif"], bonne: 1, explication: "Réussir son travail peut aussi rendre satisfait." },
    ],
  },

  7: {
    titre: "Motivation et personnalité au travail",
    description: "Autodétermination de Deci et Ryan, score MPS de Hackman et Oldham, Big Five, Holland et MBTI : cours clair, calculs et exercices corrigés.",
    resume: md`
## L'essentiel — Motivation et personnalité au travail

- **Motivation** : direction, intensité et persistance de l'effort ; elle dépend de la situation et ne se confond pas avec la satisfaction.
- **Choisir la théorie** : besoins (Maslow, Herzberg), calcul (Vroom), justice (Adams), objectifs (Locke), liberté (Deci et Ryan), poste (Hackman et Oldham).
- **Deci et Ryan** : amotivation, régulations externe, introjectée, identifiée, intégrée, puis motivation **intrinsèque**.
- Trois besoins psychologiques : **autonomie, compétence, affiliation** ; une prime qui contrôle peut affaiblir le plaisir de faire (Deci, 1971).
- **Hackman et Oldham** : $MPS = \frac{V + I + S}{3} \times A \times F$, avec un maximum de 343 si l'on note de 1 à 7.
- **Personnalité** : manières de penser, de ressentir et d'agir relativement stables.
- **Big Five (OCEAN)** : ouverture, conscience, extraversion, agréabilité, névrosisme ; la conscience est liée à la performance dans tous les métiers étudiés (Barrick et Mount, 1991).
- **Holland (RIASEC)** : accord entre le type de la personne et celui du poste.
- **MBTI** : 16 types ; utile pour discuter, pas pour recruter.
- **Regard sociologique** : don et contre-don (Mauss), reconnaissance ; une démotivation massive a une cause collective. Droit : article 9 du Code du travail, loi 09-08.
`,
    exercices: md`
### Exercice 2 — Classer les motivations

Six salariés d'une radio de Casablanca expliquent pourquoi ils participent à la matinale. Classez chaque phrase selon Deci et Ryan, de la moins libre à la plus libre.

1. « La direction retire la prime à ceux qui refusent. »
2. « J'adore le direct, je le ferais presque gratuitement. »
3. « Franchement, je ne vois pas pourquoi on me le demande. »
4. « Si je refusais, je me sentirais coupable envers l'équipe. »
5. « C'est fatigant, mais cela m'apprend le métier. »
6. « Informer les gens tôt le matin, cela correspond à ce que je suis. »

<details><summary>Voir le corrigé</summary>

Dans l'ordre, de la moins libre à la plus libre :

- Phrase 3 : **amotivation**.
- Phrase 1 : régulation **externe** (sanction).
- Phrase 4 : régulation **introjectée** (culpabilité).
- Phrase 5 : régulation **identifiée** (utilité reconnue).
- Phrase 6 : régulation **intégrée** (accord avec ses valeurs).
- Phrase 2 : motivation **intrinsèque** (plaisir).

</details>

### Exercice 3 — Quelle théorie pour quelle plainte ?

Associez chaque plainte à la théorie la plus utile et proposez une action.

1. « J'ai atteint mon objectif trois fois, la prime n'est jamais arrivée. »
2. « Le nouveau gagne 500 DH de plus que moi pour le même poste. »
3. « On me dit seulement : fais de ton mieux. »
4. « Je visse le même capot 400 fois par jour. »

<details><summary>Voir le corrigé</summary>

1. **Vroom** : l'**instrumentalité** est nulle, la performance n'entraîne pas la récompense. Action : verser les primes dues et publier la règle.
2. **Adams** : sentiment d'**inéquité**. Action : vérifier les grilles de salaire, corriger ou expliquer l'écart.
3. **Locke** : le but est trop **vague**. Action : fixer avec la personne un objectif précis, difficile et accepté.
4. **Hackman et Oldham** : faible variété et faible identité de la tâche. Action : élargir ou enrichir le poste, organiser une rotation.

</details>

### Exercice 4 — Comparer deux postes

Une société de services informatiques de Technopolis (Salé) compare deux postes, notés de 1 à 7.

| Poste | V | I | S | A | F |
|---|---:|---:|---:|---:|---:|
| Assistance téléphonique | 5 | 3 | 7 | 2 | 6 |
| Développement | 5 | 6 | 4 | 6 | 5 |

1. Calculez le score MPS de chaque poste.
2. Pour l'assistance, on peut augmenter d'un point soit la variété, soit l'autonomie. Que choisir ?
3. Citez une mesure concrète pour ce choix.

<details><summary>Voir le corrigé</summary>

**1)** Assistance : $\frac{5+3+7}{3} \times 2 \times 6 = 5 \times 12 = \mathbf{60}$. Développement : $\frac{5+6+4}{3} \times 6 \times 5 = 5 \times 30 = \mathbf{150}$.

**2)** Variété à 6 : $\frac{6+3+7}{3} \times 2 \times 6 \approx 5{,}33 \times 12 = \mathbf{64}$. Autonomie à 3 : $5 \times 3 \times 6 = \mathbf{90}$. Il faut choisir l'**autonomie** : elle multiplie tout le score et c'est la note la plus faible.

**3)** Permettre à l'agent de résoudre seul les incidents courants sans suivre un script, ou de rappeler lui-même le client jusqu'à la solution. Cette dernière mesure améliore aussi l'identité de la tâche.

</details>

### Exercice 5 — Recruter sans enfermer

Une agence immobilière de Tanger recrute un négociateur. Le responsable reçoit deux profils sur l'échelle Big Five (de 0 à 100) :

| | Ouverture | Conscience | Extraversion | Agréabilité | Névrosisme |
|---|---:|---:|---:|---:|---:|
| Hajar | 60 | 82 | 55 | 70 | 35 |
| Mehdi | 65 | 38 | 90 | 60 | 40 |

Il conclut : « Mehdi, évidemment : un vendeur doit être extraverti. »

1. Discutez cette conclusion avec Barrick et Mount.
2. Quels autres éléments demander avant de décider ?
3. Rappelez deux précautions juridiques marocaines.

<details><summary>Voir le corrigé</summary>

**1)** L'extraversion est bien liée à la performance dans la vente, ce qui joue pour Mehdi. Mais le caractère **consciencieux** est lié à la performance dans tous les métiers étudiés, et Hajar a 82 contre 38. Or un négociateur doit suivre des dossiers, des délais, des pièces. De plus, 55 en extraversion n'est pas un score faible. La conclusion est donc trop rapide, d'autant que ces liens statistiques restent **modestes**.

**2)** L'expérience, une **mise en situation** (visite d'un bien, négociation simulée), un entretien structuré avec les mêmes questions pour les deux, la connaissance du marché de Tanger, les références vérifiées avec l'accord du candidat.

**3)** Ne retenir aucun critère **discriminatoire** (article 9 du Code du travail : sexe, situation conjugale, origine, religion, opinion, handicap…). Traiter les résultats du test selon la **loi 09-08** : informer le candidat du but, limiter l'accès, ne pas conserver sans raison.

</details>

### Exercice 6 — Cas de synthèse : les agents « démotivés » d'une régie

Dans une régie de distribution d'eau et d'électricité, 26 des 35 agents d'une agence sont jugés « démotivés » par leur nouveau chef. Avant lui, ils rappelaient les clients après une réparation et se remplaçaient en cas d'urgence. Le nouveau chef a interdit les appels non enregistrés, supprimé le repas annuel et déclaré : « Vous êtes payés pour travailler, je n'ai pas à dire merci. » Il propose une prime de 200 DH par mois aux « agents motivés », choisis par lui.

1. Quelle part des agents est jugée démotivée ? Que suggère ce chiffre ?
2. Analysez la situation avec le don et le contre-don.
3. Critiquez la prime avec Adams, puis avec Deci et Ryan. Calculez son coût annuel si dix agents la reçoivent.
4. Proposez un plan d'action.

<details><summary>Voir le corrigé</summary>

**1)** $26 / 35 \approx \mathbf{74\,\%}$. Trois agents sur quatre ne peuvent pas avoir perdu en même temps le goût du travail pour des raisons personnelles. La cause est **collective** : l'organisation ou la relation avec le chef.

**2)** Les agents **donnaient** plus que leur contrat (rappels, remplacements). Ils **recevaient** en retour de la confiance, un repas partagé, de la considération. Le chef a supprimé le contre-don et refuse même le remerciement. Les agents reprennent ce qu'ils donnaient et s'en tiennent au contrat. C'est un retrait logique, pas de la paresse.

**3)** **Adams** : une prime attribuée « à la tête du client » crée un sentiment d'injustice. Dix agents reçoivent, vingt-cinq se comparent et baissent leur effort. **Deci et Ryan** : elle ajoute une régulation externe et contrôlante, sans rétablir l'autonomie, la compétence ni l'affiliation. Coût : $10 \times 200 \times 12 = \mathbf{24\,000}$ **DH par an** pour un effet probablement négatif.

**4)**
- Reconnaître publiquement la qualité du service rendu avant son arrivée.
- Rétablir l'appel de suivi, avec une trace simple, puisque c'est lui qui donne le **retour d'information**.
- Rétablir un moment collectif ; il coûtera bien moins que 24 000 DH.
- Si une prime est maintenue, la rendre **collective** et fondée sur des critères connus (délai de réparation, réclamations).
- Former le chef à l'écoute et faire un bilan avec les agents après trois mois.

</details>
`,
    qcm: [
      { q: "La direction, l'intensité et la persistance de l'effort définissent :", choix: ["La satisfaction", "La personnalité", "La culture", "La motivation"], bonne: 3, explication: "Vers quoi, avec quelle force et pendant combien de temps on agit." },
      { q: "« Je le fais parce que c'est utile pour ma carrière » correspond, chez Deci et Ryan, à une régulation :", choix: ["Externe", "Identifiée", "Introjectée", "Nulle (amotivation)"], bonne: 1, explication: "L'utilité est reconnue par la personne elle-même." },
      { q: "Les trois besoins psychologiques de Deci et Ryan sont :", choix: ["Sécurité, estime, accomplissement", "Attente, instrumentalité, valence", "Autonomie, compétence, affiliation", "Pouvoir, argent, statut"], bonne: 2, explication: "Leur satisfaction rend la motivation plus libre et plus durable." },
      { q: "L'expérience de Deci (1971) suggère qu'une récompense peut :", choix: ["Affaiblir une motivation intrinsèque déjà présente", "Remplacer le salaire", "Supprimer tous les conflits", "Changer la personnalité"], bonne: 0, explication: "Une fois payés, les étudiants consacraient moins de temps libre à l'activité." },
      { q: "Un poste est noté V = 4, I = 4, S = 4, A = 3, F = 5. Son score MPS est de :", choix: ["20", "60", "48", "12"], bonne: 1, explication: "Moyenne de V, I et S : 4 ; puis 4 × 3 × 5 = 60." },
      { q: "Dans la formule de Hackman et Oldham, si l'autonomie est très faible :", choix: ["Le score ne change pas", "La variété la compense entièrement", "Le score reste faible, car l'autonomie est multipliée", "Le poste devient dangereux"], bonne: 2, explication: "L'autonomie et le retour d'information multiplient tout le résultat." },
      { q: "Le facteur des Big Five lié à la performance dans tous les groupes de métiers étudiés est :", choix: ["Le caractère consciencieux", "L'extraversion", "L'ouverture", "L'agréabilité"], bonne: 0, explication: "Barrick et Mount, 1991 ; le lien reste toutefois modeste." },
      { q: "Le sigle RIASEC désigne le modèle de :", choix: ["Jung", "Herzberg", "Schein", "Holland"], bonne: 3, explication: "Six types de personnes et d'environnements de travail." },
      { q: "La principale faiblesse du MBTI est :", choix: ["De comporter trop peu de questions", "De ranger dans des cases des personnes souvent proches du milieu", "D'être interdit au Maroc", "De mesurer le salaire"], bonne: 1, explication: "Un petit changement de réponse peut faire changer de type, et il prédit mal la performance." },
      { q: "« Mon collègue gagne plus pour le même travail » renvoie d'abord à la théorie de :", choix: ["Adams", "Maslow", "Hackman et Oldham", "Holland"], bonne: 0, explication: "Théorie de l'équité : on compare contributions et rétributions." },
      { q: "Pour Mauss, l'échange repose sur trois obligations :", choix: ["Prévoir, organiser, contrôler", "Retrait, fusion, négociation", "Donner, recevoir, rendre", "Dire, faire, vérifier"], bonne: 2, explication: "Au travail, un don jamais reconnu finit par être repris." },
      { q: "Si 30 agents sur 40 paraissent démotivés, le sociologue cherche d'abord une cause :", choix: ["Dans le caractère de chaque agent", "Dans l'organisation du travail et la relation d'encadrement", "Dans leur niveau d'études", "Dans leur âge"], bonne: 1, explication: "Un phénomène collectif a le plus souvent une cause collective." },
    ],
  },

  8: {
    titre: "Les organisations dans leur environnement : institutions et réseaux",
    description: "Néo-institutionnalisme : mythes rationnels et découplage, isomorphisme coercitif, mimétique et normatif, encastrement, liens faibles et trous structuraux.",
    resume: md`
## L'essentiel — Institutions et réseaux

- **Néo-institutionnalisme sociologique** : les organisations recherchent la **légitimité** autant que l'efficacité.
- **Meyer et Rowan** (1977) : **mythes rationnels** (structures jugées modernes, adoptées pour être reconnues) et **découplage** (affichage formel distinct de la pratique réelle).
- **DiMaggio et Powell** (1983) : **isomorphisme** des organisations d'un même champ.
- Isomorphisme **coercitif** (autorité dont on dépend), **mimétique** (imitation en situation d'incertitude), **normatif** (professions et formations communes).
- **Granovetter** (1985) : l'action économique est **encastrée** dans des relations sociales, source de confiance.
- **Force des liens faibles** (Granovetter, 1973) : les simples connaissances apportent des informations nouvelles.
- **Burt** (1992) : les **trous structuraux** ; celui qui relie deux groupes contrôle l'information.
- Limites : le néo-institutionnalisme explique mal le changement ; d'où la notion d'**entrepreneur institutionnel**.
- **Densité** : $D = 2L / (n(n-1))$ ; **centralité de degré** : liens d'un membre / $(n - 1)$ ; un membre trop central devient un goulot.
- **Capital social** : ressource inégale (**Bourdieu**), confiance dans un réseau fermé (**Coleman**), liens qui attachent ou qui relient (**Putnam**).
- **RSE** : exemple marocain des trois isomorphismes (client ou AMMC, label CGEM, profession) ; vérifier le découplage par les faits.
`,
    exercices: md`
### Exercice 2 — Quel isomorphisme ?

Identifiez le mécanisme d'isomorphisme en jeu :

1. Toutes les sociétés cotées à la Bourse de Casablanca publient des informations extra-financières à la suite d'une exigence du régulateur du marché (AMMC).
2. Un groupe de cliniques privées adopte le même logiciel de dossier patient que le leader du secteur, sans étude préalable.
3. Les directeurs financiers recrutés par les grandes entreprises, tous formés aux mêmes normes et dans les mêmes cursus, introduisent des outils de reporting identiques.
4. Un sous-traitant aéronautique de Nouaceur adopte les procédures qualité exigées par son donneur d'ordre.

<details><summary>Voir le corrigé</summary>

**1)** **Coercitif** : obligation venue du régulateur.

**2)** **Mimétique** : imitation du leader, typique d'une situation d'incertitude.

**3)** **Normatif** : diffusion par la profession et la formation.

**4)** **Coercitif** : pression d'un client dont l'entreprise dépend.

</details>

### Exercice 3 — Liens forts et liens faibles

Youssef, diplômé de licence à Oujda, cherche un emploi dans la logistique. Il a demandé l'aide de ses frères et de ses amis proches, sans succès. Il a finalement trouvé un poste à Tanger Med grâce à un ancien camarade de lycée, perdu de vue, qu'il a retrouvé sur un réseau social professionnel.

1. Expliquez ce résultat avec la théorie de Granovetter.
2. Quel conseil pratique en tirer pour un étudiant qui cherche un stage ?

<details><summary>Voir le corrigé</summary>

**1)** Les frères et amis proches sont des **liens forts** : ils vivent dans le même milieu et disposent des mêmes informations que Youssef. L'ancien camarade est un **lien faible** : il appartient à un autre milieu (Tanger, la logistique portuaire) et fait circuler une information nouvelle, une offre d'emploi que les proches ne connaissaient pas.

**2)** Entretenir et diversifier ses liens faibles : anciens camarades, enseignants, intervenants, contacts de stage, salons, réseaux professionnels. Ce sont eux qui ouvrent l'accès à des opportunités hors de son cercle habituel.

</details>

### Exercice 4 — Le réseau d'un cabinet d'architectes

Un cabinet de Rabat compte cinq personnes : Amine, Btissam, Chakib, Dounia et Elias. Les échanges réguliers sont : Amine-Btissam, Amine-Chakib, Btissam-Chakib, Chakib-Dounia et Dounia-Elias.

1. Calculez la densité du réseau.
2. Calculez la centralité de degré de chaque membre.
3. Qui occupe une position de pont ? Que se passe-t-il si Chakib démissionne ?

<details><summary>Voir le corrigé</summary>

**1)** Liens possibles : $5 \times 4 / 2 = 10$. Liens observés : 5. Densité : $5 / 10 = \mathbf{0{,}5}$.

**2)** Le maximum est $5 - 1 = 4$.

| Membre | Liens | Centralité |
|---|---:|---:|
| Amine | 2 | 0,50 |
| Btissam | 2 | 0,50 |
| Chakib | 3 | 0,75 |
| Dounia | 2 | 0,50 |
| Elias | 1 | 0,25 |

**3)** **Chakib** relie le groupe Amine-Btissam au groupe Dounia-Elias : il occupe un **trou structural** (Burt). Dounia joue le même rôle pour Elias. Si Chakib part, le réseau se coupe en deux groupes de deux personnes qui ne se parlent plus. Le cabinet doit créer au moins un lien direct entre les deux groupes, par exemple une réunion hebdomadaire Amine-Dounia.

</details>

### Exercice 5 — La tontine des commerçants

Douze commerçants de Derb Omar organisent une *daret* : chacun verse 2 500 DH par mois et l'un d'eux reçoit la totalité, à tour de rôle. Au quatrième mois, ils acceptent un treizième membre, recommandé par une simple connaissance. Il reçoit la somme le mois suivant, puis disparaît.

1. Quelle somme reçoit le bénéficiaire quand ils sont douze, puis treize ?
2. Expliquez avec Coleman pourquoi la *daret* fonctionnait.
3. Quelle forme de capital social (Putnam) protégeait le groupe ? Quelle erreur a été commise ?

<details><summary>Voir le corrigé</summary>

**1)** À douze : $12 \times 2\,500 = 30\,000$ DH. À treize : $13 \times 2\,500 = 32\,500$ DH.

**2)** Tous se connaissaient et se voyaient chaque jour. Celui qui aurait triché aurait perdu sa réputation, ses clients et ses fournisseurs. Pour Coleman, un réseau **fermé** rend la sanction facile et fonde la confiance, sans contrat.

**3)** Le capital social **qui attache** (*bonding*). Le treizième membre était extérieur au réseau : personne ne pouvait le sanctionner. Les liens faibles sont excellents pour obtenir une **information** (Granovetter), mais insuffisants pour garantir une **promesse** de remboursement. Il aurait fallu un garant du groupe ou lui donner le dernier tour.

</details>

### Exercice 6 — Cas de synthèse : le rapport RSE de Cuirs du Sebou, Fès

Cuirs du Sebou exporte des sacs. Son client principal, qui représente 14 MDH sur un chiffre d'affaires de 20 MDH, exige un audit social annuel. L'entreprise publie donc un rapport de 60 pages. Elle a repris le plan du rapport d'un grand groupe et confié la rédaction à un cabinet. Le rapport annonce « zéro accident ». Le registre de l'infirmerie en mentionne 11 sur l'année. Aucun ouvrier interrogé ne connaît la charte. En revanche, l'atelier de teinture a reçu une ventilation neuve, demandée par l'auditeur.

1. Calculez la part du client principal dans le chiffre d'affaires. Quel isomorphisme explique-t-elle ?
2. Relevez les deux autres formes d'isomorphisme.
3. Montrez qu'il y a découplage, mais pas total.
4. Quels risques et quelles recommandations ?

<details><summary>Voir le corrigé</summary>

**1)** $14 / 20 = 70\,\%$ du chiffre d'affaires. Une telle dépendance donne au client le pouvoir d'imposer ses règles : isomorphisme **coercitif**.

**2)** **Mimétique** : le plan copié sur un grand groupe. **Normatif** : le cabinet applique le modèle professionnel qu'il vend à tous ses clients.

**3)** Le rapport affirme « zéro accident », le registre en compte 11 ; la charte est inconnue des ouvriers : l'affichage et la pratique sont **découplés**. Mais la ventilation neuve est un changement réel. Une norme adoptée pour la légitimité peut donc finir par modifier une partie du travail.

**4)** Risques : perdre le client, donc 70 % des ventes, si l'auditeur découvre l'écart ; perdre la confiance des ouvriers ; laisser continuer des accidents que personne n'analyse. Recommandations : publier les vrais chiffres avec un plan d'action ; réunir le comité de sécurité et d'hygiène ; présenter la charte en darija dans l'atelier ; suivre trois indicateurs simples (accidents, formation, départs) ; chercher de nouveaux clients pour réduire la dépendance.

</details>
`,
    qcm: [
      { q: "Le néo-institutionnalisme sociologique explique la ressemblance des organisations par :", choix: ["La recherche de légitimité", "La recherche de la seule efficacité", "Le hasard", "La taille"], bonne: 0, explication: "Adopter les structures attendues rend l'organisation reconnue." },
      { q: "Les notions de mythe rationnel et de découplage viennent de :", choix: ["DiMaggio et Powell", "Meyer et Rowan", "Granovetter", "Crozier"], bonne: 1, explication: "Article de 1977." },
      { q: "Le découplage désigne :", choix: ["La séparation entre actionnaires et dirigeants", "La fin d'un contrat", "L'écart entre la structure formelle affichée et les activités réelles", "La division du travail"], bonne: 2, explication: "On affiche une structure, on travaille autrement." },
      { q: "Une entreprise qui imite le leader de son secteur faute de savoir quelle solution choisir illustre l'isomorphisme :", choix: ["Mimétique", "Coercitif", "Normatif", "Juridique"], bonne: 0, explication: "L'imitation répond à l'incertitude." },
      { q: "L'isomorphisme normatif passe surtout par :", choix: ["La loi", "Les prix", "Les syndicats", "Les professions et les formations communes"], bonne: 3, explication: "Les professionnels partagent les mêmes modèles." },
      { q: "Une norme imposée par un donneur d'ordre à ses sous-traitants relève de l'isomorphisme :", choix: ["Mimétique", "Coercitif", "Normatif", "Spontané"], bonne: 1, explication: "La pression vient d'un acteur dont on dépend." },
      { q: "Pour Granovetter, l'encastrement signifie que :", choix: ["L'action économique s'inscrit dans des relations sociales", "Les entreprises sont isolées", "Le marché remplace les relations", "Les prix suffisent à expliquer les échanges"], bonne: 0, explication: "Les relations sociales orientent et rendent possibles les échanges." },
      { q: "La force des liens faibles tient au fait qu'ils :", choix: ["Apportent plus de soutien affectif", "Sont plus nombreux dans la famille", "Font circuler des informations nouvelles venues d'autres milieux", "Remplacent les liens forts"], bonne: 2, explication: "Ils jouent le rôle de ponts entre groupes." },
      { q: "La notion de trou structural est associée à :", choix: ["Weber", "Burt", "Schein", "Friedmann"], bonne: 1, explication: "Ronald Burt, 1992." },
      { q: "Une limite du néo-institutionnalisme est de :", choix: ["Ignorer la légitimité", "Nier l'existence des normes", "Se limiter aux entreprises publiques", "Mal expliquer le changement et la diversité"], bonne: 3, explication: "D'où la notion d'entrepreneur institutionnel." },
      { q: "Un réseau de 5 personnes compte 4 liens. Sa densité est de :", choix: ["0,8", "0,2", "1", "0,4"], bonne: 3, explication: "Liens possibles : 5 × 4 / 2 = 10 ; 4 / 10 = 0,4." },
      { q: "Le capital social qui relie des personnes de milieux différents est appelé par Putnam :", choix: ["Bonding", "Bridging", "Voice", "Exit"], bonne: 1, explication: "Le bonding attache des personnes semblables ; le bridging relie des personnes différentes." },
      { q: "Pour Bourdieu, le capital social est :", choix: ["Le montant des actions d'une société", "Un droit garanti par la loi", "Une ressource inégalement répartie selon les milieux", "Une qualité psychologique"], bonne: 2, explication: "Les relations d'une famille contribuent à reproduire les écarts sociaux." },
    ],
  },

  9: {
    titre: "Le changement, l'innovation et les conflits dans les organisations",
    description: "Résistance au changement, Crozier, innovation ordinaire d'Alter, traduction de Callon et Latour, défection et prise de parole d'Hirschman, avec cas corrigés.",
    resume: md`
## L'essentiel — Changement, innovation et conflits

- Un changement **redistribue les zones d'incertitude** : la résistance est souvent une stratégie rationnelle, pas une peur irrationnelle.
- **Crozier**, *On ne change pas la société par décret* (1979) : changer, c'est apprendre collectivement de nouveaux jeux.
- Sources de résistance : pouvoir, identité, règles et arrangements, culture, coûts d'apprentissage.
- **Alter**, *L'Innovation ordinaire* (2000) : invention ≠ innovation ; cycle **incitation, appropriation, institutionnalisation** ; l'innovateur est d'abord un déviant.
- Tension permanente entre **ordre** et **mouvement**.
- **Conflit** : phénomène normal de la coopération ; **Coser** (1956) montre ses fonctions positives.
- Types : interpersonnel, entre services, social, de valeurs ; au Maroc : Code du travail (loi 65-99), loi organique 97-15 sur la grève (2025).
- **Hirschman** (1970) : **défection** (signal muet), **prise de parole** (signal riche), **loyauté** (retarde la défection).
- **Callon et Latour** : une innovation réussit en gagnant des alliés ; **problématisation, intéressement, enrôlement, mobilisation** ; les objets sont aussi des actants.
- **Courbe du changement** (d'après Kübler-Ross, 1969) : choc, déni, colère, marchandage, tristesse, acceptation ; elle ne doit pas servir à ignorer une objection de fond.
- **Argyris et Schön** (1978) : simple boucle (corriger l'action), double boucle (changer la règle) ; les **routines défensives** bloquent l'apprentissage.
`,
    exercices: md`
### Exercice 2 — Défection, prise de parole ou loyauté ?

Classez chaque comportement selon la grille d'Hirschman :

1. Un client mécontent d'un opérateur télécom résilie son abonnement et passe à la concurrence.
2. Les infirmiers d'un hôpital régional adressent une pétition à la direction sur le manque de matériel.
3. Un cadre très attaché à son entreprise familiale reste malgré une baisse de salaire et défend des propositions de redressement.
4. Pourquoi une entreprise a-t-elle intérêt à faciliter la prise de parole ?

<details><summary>Voir le corrigé</summary>

**1)** **Défection** : il quitte sans forcément dire pourquoi.

**2)** **Prise de parole** : protestation explicite et collective.

**3)** **Loyauté**, qui retarde la défection et nourrit la prise de parole.

**4)** La prise de parole donne une information précise sur les problèmes et laisse le temps de les corriger ; sans elle, l'entreprise ne perçoit que des départs, souvent ceux des meilleurs, qui ont le plus d'options ailleurs.

</details>

### Exercice 3 — Le cycle de l'innovation

Dans un réseau d'agences de voyage de Marrakech, la direction met à disposition un outil de réservation en ligne. Quelques agents l'utilisent pour proposer à leurs clients des circuits sur mesure qu'ils assemblent eux-mêmes, ce que l'outil ne prévoyait pas. Leurs collègues les jugent « hors procédure ». Deux ans plus tard, la direction crée une offre officielle de « circuits personnalisés » avec une grille de prix standard.

1. Identifiez les trois étapes du cycle d'Alter.
2. Que deviennent les agents innovateurs à la dernière étape ?

<details><summary>Voir le corrigé</summary>

**1)** **Incitation** : mise à disposition de l'outil par la direction. **Appropriation** : les agents en font un usage non prévu (circuits sur mesure), considéré comme déviant. **Institutionnalisation** : la direction transforme la pratique en offre officielle et en règles de prix.

**2)** Ils perdent l'avantage que leur donnait leur pratique originale : elle devient la règle commune. Ils peuvent être reconnus (promotion, rôle de formateur) ou se sentir dépossédés ; le cycle peut alors reprendre avec de nouvelles inventions.

</details>

### Exercice 4 — Quelle phase de la courbe ?

Une caisse de retraite de Rabat remplace ses archives papier par un système numérique. Associez chaque phrase à une phase, puis proposez une réponse du chef de service :

1. « On nous a déjà promis ça trois fois, rien ne changera. »
2. « Vingt ans de classement à la poubelle, merci pour le respect ! »
3. « Gardons au moins le papier pour les dossiers d'avant 2010. »
4. « Tu peux me montrer comment on cherche un dossier par numéro ? »
5. « Le numériseur efface une page sur trente, j'ai compté. » Est-ce une émotion ?

<details><summary>Voir le corrigé</summary>

1. **Déni** : donner un calendrier précis et montrer que le contrat est signé.
2. **Colère** : écouter, reconnaître la valeur du travail accompli, expliquer ce que deviendront les archives.
3. **Marchandage** : négocier une période où les deux systèmes coexistent, avec une date de fin.
4. **Acceptation** : former tout de suite et faire de cette personne un relais.
5. **Non** : c'est une **information vérifiable**. Une page perdue sur trente représente environ $1 / 30 \approx 3{,}3\,\%$ des pages, ce qui est grave pour des dossiers de retraite. Il faut contrôler le numériseur, pas « accompagner » l'agent. C'est la limite principale de la courbe.

</details>

### Exercice 5 — Traduire un projet de tri des déchets

Une commune de la région de Chefchaouen veut généraliser le tri des déchets. Première tentative : 3 000 bacs livrés sans explication ; après trois mois, 240 foyers trient. Seconde tentative : la commune réunit les commerçants, une association de femmes, les éboueurs et une coopérative de recyclage. Les éboueurs demandent des bacs à roulettes. L'association forme 60 familles relais. Après six mois, 1 350 foyers trient.

1. Calculez le taux de foyers trieurs à chaque tentative.
2. Retrouvez les quatre étapes de la traduction dans la seconde tentative.
3. Quel « actant » non humain joue un rôle ?

<details><summary>Voir le corrigé</summary>

**1)** Première tentative : $240 / 3\,000 = 8\,\%$. Seconde : $1\,350 / 3\,000 = 45\,\%$.

**2)**
- **Problématisation** : la commune réunit les acteurs autour d'un problème commun, la propreté de la ville et le coût des déchets.
- **Intéressement** : chacun y trouve un avantage (moins d'efforts pour les éboueurs, de la matière pour la coopérative, un rôle reconnu pour l'association).
- **Enrôlement** : les rôles sont acceptés ; l'association forme, la coopérative récupère, les éboueurs collectent.
- **Mobilisation** : les 60 familles relais entraînent les autres foyers.

**3)** Le **bac**. Sans roulettes, il rendait la collecte pénible et bloquait les éboueurs. Modifié à leur demande, il devient un allié du projet. La nouveauté a été transformée par ses usagers : on rejoint l'**appropriation** d'Alter.

</details>

### Exercice 6 — Cas de synthèse : la tablette des inspecteurs

Une société de contrôle technique de Kénitra équipe ses 45 inspecteurs d'une tablette. Prévision : gagner 12 minutes par véhicule. Après quatre mois, 18 inspecteurs l'utilisent. Les autres remplissent la fiche papier, puis recopient le soir. En réunion, tout le monde dit que « ça avance ». En privé, un inspecteur confie : « La tablette envoie l'heure de chaque contrôle au siège. » Deux inspecteuses ont toutefois inventé un usage : elles photographient les défauts et les montrent au client, qui conteste moins.

1. Calculez le taux d'adoption et le temps gagné chaque jour si les utilisateurs contrôlent 10 véhicules chacun.
2. Expliquez la résistance avec Crozier.
3. Quelle routine défensive repérez-vous ?
4. Analysez l'usage des deux inspecteuses avec Alter et avec Callon.
5. Proposez un plan en quatre actions.

<details><summary>Voir le corrigé</summary>

**1)** Adoption : $18 / 45 = 40\,\%$. Temps gagné : $18 \times 10 \times 12 = 2\,160$ minutes, soit **36 heures par jour** pour l'ensemble des utilisateurs.

**2)** La tablette supprime une **zone d'incertitude** : jusque-là, le siège ignorait le temps réel de chaque contrôle. Les inspecteurs protègent leur marge de liberté. La résistance porte sur la **surveillance**, pas sur l'outil.

**3)** En réunion, tous affirment que « ça avance » alors que 60 % n'utilisent pas la tablette. Le vrai sujet, l'envoi de l'heure au siège, n'est jamais dit. Argyris parlerait d'une **routine défensive** : l'organisation ne peut rien corriger, puisque le problème n'existe pas officiellement.

**4)** **Alter** : elles s'approprient la tablette pour un usage non prévu, la preuve par l'image ; c'est le début d'une innovation. **Callon** : elles élargissent le réseau, car le **client** devient un allié et la photo sert de porte-parole du défaut.

**5)**
1. Parler ouvertement de l'horodatage : à quoi sert-il, qui y a accès, pendant combien de temps ? Respecter la loi 09-08.
2. Négocier une règle : pas de sanction individuelle fondée sur la durée d'un contrôle.
3. Généraliser l'usage des photos en confiant la formation aux deux inspecteuses.
4. Supprimer la double saisie à une date annoncée, après correction des défauts signalés.

</details>
`,
    qcm: [
      { q: "Pour l'analyse stratégique, la résistance au changement est souvent :", choix: ["Une stratégie rationnelle de défense d'une position", "Une peur irrationnelle", "Un trouble psychologique", "Une faute disciplinaire"], bonne: 0, explication: "Le changement redistribue les zones d'incertitude." },
      { q: "« On ne change pas la société par décret » est un ouvrage de :", choix: ["Weber", "Alter", "Hirschman", "Crozier"], bonne: 3, explication: "Michel Crozier, 1979." },
      { q: "Chez Alter, l'innovation se distingue de l'invention parce qu'elle :", choix: ["Est toujours technologique", "Est le processus d'appropriation d'une invention par les acteurs", "Est décidée par la direction", "Ne crée pas de conflit"], bonne: 1, explication: "L'invention est l'idée, l'innovation son adoption transformée." },
      { q: "Les trois étapes du cycle de l'innovation selon Alter sont :", choix: ["Incitation, appropriation, institutionnalisation", "Dégel, déplacement, recristallisation", "Planifier, organiser, contrôler", "Retrait, fusion, négociation"], bonne: 0, explication: "Dégel et recristallisation sont de Lewin." },
      { q: "Pour Alter, l'innovateur est d'abord perçu comme :", choix: ["Un leader", "Un expert", "Un déviant", "Un syndicaliste"], bonne: 2, explication: "Il s'écarte des règles établies." },
      { q: "Lewis Coser a montré que le conflit :", choix: ["Est toujours destructeur", "Peut avoir des fonctions positives", "Disparaît dans les organisations modernes", "Ne concerne que les syndicats"], bonne: 1, explication: "Il révèle les problèmes et renforce la cohésion des groupes." },
      { q: "Dans la grille d'Hirschman, la défection est un signal :", choix: ["Riche en informations", "Positif", "Juridique", "Muet"], bonne: 3, explication: "On sait qu'on part, rarement pourquoi." },
      { q: "La loyauté, chez Hirschman :", choix: ["Accélère la défection", "Interdit la prise de parole", "Est une sanction", "Retarde la défection et favorise la prise de parole"], bonne: 3, explication: "L'attachement donne du temps pour corriger." },
      { q: "Un désaccord entre le service commercial et la production sur les délais est un conflit :", choix: ["Interpersonnel", "Entre services", "De valeurs", "International"], bonne: 1, explication: "Il porte sur des objectifs et des ressources." },
      { q: "Au Maroc, l'exercice du droit de grève est encadré depuis 2025 par :", choix: ["La loi 17-95", "La loi 31-08", "La loi organique 97-15", "La loi 114-13"], bonne: 2, explication: "Le Code du travail (loi 65-99) organise par ailleurs la conciliation et l'arbitrage." },
      { q: "Dans la sociologie de la traduction, l'étape où chacun trouve un avantage à rejoindre le projet est :", choix: ["L'intéressement", "La mobilisation", "L'institutionnalisation", "La recristallisation"], bonne: 0, explication: "Problématisation, intéressement, enrôlement, mobilisation (Callon, 1986)." },
      { q: "Remettre en cause la règle elle-même, et pas seulement l'erreur, correspond à :", choix: ["L'apprentissage en simple boucle", "L'apprentissage en double boucle", "La routine défensive", "La défection"], bonne: 1, explication: "Argyris et Schön, 1978." },
      { q: "La principale critique sociologique de la courbe du changement est qu'elle :", choix: ["Oublie les émotions", "Ne concerne que les dirigeants", "Traite une objection de fond comme une émotion passagère", "Impose une grève"], bonne: 2, explication: "Un refus peut être rationnel et contenir une information utile." },
    ],
  },

  10: {
    titre: "Conflits au travail et risques psychosociaux",
    description: "Types de conflits, conciliation, arbitrage et grève au Maroc, stress, burn-out, harcèlement et prévention : cours et cas pratiques corrigés.",
    resume: md`
## L'essentiel — Conflits au travail et risques psychosociaux

- **Conflit** : opposition perçue entre des acteurs qui dépendent les uns des autres ; niveaux : intrapersonnel, interpersonnel, intragroupe, intergroupe, collectif.
- **Jehn** (1995) : conflit de **tâche**, de **processus**, de **relation** ; surveiller le glissement vers la relation.
- **Pondy** (1967) : latent, perçu, ressenti, manifeste, suites ; agir tôt coûte moins cher.
- **Cinq styles** (Thomas et Kilmann) : rivalité, accommodation, évitement, compromis, collaboration.
- **Conflit collectif** : inspection du travail, commission provinciale, commission nationale, puis arbitrage **avec l'accord des parties**.
- **Grève** : article 29 de la Constitution et loi organique **97-15** ; négociation de 15 jours, préavis d'au moins 5 jours dans l'entreprise.
- **Karasek** (1979) : forte demande + faible latitude = travail tendu ; le manque de soutien l'aggrave.
- **Siegrist** (1996) : risque quand l'effort dépasse la récompense (ratio supérieur à 1).
- **Épuisement professionnel** (Maslach) : épuisement émotionnel, dépersonnalisation, perte d'accomplissement.
- **Harcèlement moral** : agissements répétés contre la dignité ou la santé ; article 24 du Code du travail, article 40 pour le harcèlement sexuel.
- **Prévention** : primaire (la cause), secondaire (les personnes), tertiaire (réparer).
`,
    exercices: md`
### Exercice 2 — Classer six conflits

Pour chaque situation, indiquez le niveau (intrapersonnel, interpersonnel, intragroupe, intergroupe, collectif) et, si possible, l'objet (tâche, processus, relation).

1. Deux architectes discutent du choix des matériaux d'une école à Errachidia.
2. Le magasin et l'atelier se renvoient la responsabilité d'un inventaire.
3. Une infirmière doit choisir entre finir ses soins et remplir les formulaires.
4. Un comptable refuse de saluer son collègue depuis une plaisanterie.
5. Dans une équipe de cinq, personne ne veut tenir la permanence du samedi.
6. Les salariés d'une usine réclament ensemble une hausse de salaire.

<details><summary>Voir le corrigé</summary>

| Situation | Niveau | Objet |
|---|---|---|
| 1 | Interpersonnel | Tâche |
| 2 | Intergroupe | Processus |
| 3 | Intrapersonnel (conflit de rôle) | Sans objet partagé |
| 4 | Interpersonnel | Relation |
| 5 | Intragroupe | Processus |
| 6 | Collectif | Conditions d'emploi (hors classement de Jehn) |

Seul le premier peut facilement devenir utile : comparer deux solutions techniques enrichit le projet, tant que la discussion reste sur les matériaux.

</details>

### Exercice 3 — Quelle étape de la procédure ?

Une verrerie de Casablanca et ses salariés s'opposent sur une prime. Répondez à l'aide du Code du travail et de la loi organique 97-15.

1. Devant qui commence la conciliation ?
2. Elle échoue le lundi. Que se passe-t-il ?
3. L'employeur peut-il imposer l'arbitrage aux salariés ?
4. L'arbitre a rendu sa sentence. Peut-on la contester ?
5. Les salariés décident une grève limitée à l'entreprise, à partir du 20 mai. Quand faut-il, au plus tard, donner le préavis ?

<details><summary>Voir le corrigé</summary>

1. Devant l'**agent chargé de l'inspection du travail**, car le conflit ne concerne qu'une entreprise (art. 552).
2. Le conflit est porté dans les **trois jours** devant la **commission provinciale** d'enquête et de conciliation, présidée par le gouverneur. En cas de nouvel échec, la commission nationale peut être saisie.
3. **Non** : l'arbitrage suppose l'**accord des parties** (art. 567).
4. Oui, mais uniquement devant la **chambre sociale de la Cour de cassation**, dans un délai de quinze jours.
5. Le préavis est d'au moins **5 jours** : il doit être donné au plus tard le **15 mai**. La négociation doit avoir eu lieu avant, dans les délais prévus par la loi organique.

</details>

### Exercice 4 — Le ratio de Siegrist

Un questionnaire comporte 3 questions sur l'effort et 7 sur la récompense, notées de 1 à 4. Trois salariés d'une agence de messagerie de Béni Mellal obtiennent :

| | Effort | Récompense |
|---|---:|---:|
| Ikram, tri | 6 | 21 |
| Hamza, livraison | 11 | 14 |
| Naïma, accueil | 9 | 21 |

1. Calculez le ratio effort-récompense de chacun.
2. Qui est en situation de risque ?
3. Proposez deux actions primaires pour cette personne.

<details><summary>Voir le corrigé</summary>

**1)** Le coefficient est $c = 3/7$.

- Ikram : $6 / (21 \times 3/7) = 6/9 \approx \mathbf{0{,}67}$.
- Hamza : $11 / (14 \times 3/7) = 11/6 \approx \mathbf{1{,}83}$.
- Naïma : $9 / (21 \times 3/7) = 9/9 = \mathbf{1}$.

**2)** **Hamza** : son ratio dépasse largement 1, l'effort n'est pas compensé. Naïma est à l'équilibre, donc à surveiller : une charge supplémentaire la ferait basculer. Ikram est dans une situation favorable.

**3)** Réduire l'effort : revoir le nombre de colis par tournée et la zone couverte. Augmenter la récompense : payer les heures supplémentaires, stabiliser le contrat, ouvrir une possibilité d'évolution vers un poste de coordinateur. Une prime seule ne suffirait pas si la tournée reste impossible à finir.

</details>

### Exercice 5 — Stress, épuisement ou harcèlement ?

Qualifiez chaque situation et justifiez.

1. Une auditrice dort mal pendant la semaine de clôture ; elle récupère ensuite.
2. Un éducateur, autrefois passionné, dit : « Je n'ai plus rien à donner. Les enfants sont des numéros. De toute façon, je ne sers à rien. »
3. Une cheffe reproche une fois, en privé et avec des faits, trois retards à un salarié.
4. Depuis cinq mois, un ingénieur n'est plus invité aux réunions, son bureau a été déplacé près des archives et ses dossiers ont été repris sans explication.

<details><summary>Voir le corrigé</summary>

1. **Stress ponctuel** : exigences élevées pendant une période courte, suivies d'une récupération. À surveiller si les clôtures s'enchaînent.
2. **Épuisement professionnel** : on retrouve les trois dimensions de Maslach, dans l'ordre : épuisement émotionnel, dépersonnalisation, perte d'accomplissement.
3. **Exercice normal de l'autorité** : fait unique, privé, fondé sur des faits. Ce n'est pas du harcèlement.
4. **Harcèlement moral** probable : agissements **répétés** pendant cinq mois (isolement, retrait des tâches), qui portent atteinte à la dignité. Il faut réunir les preuves : courriels, dates, témoins, certificat médical, puis alerter la direction, les délégués et l'inspection du travail.

</details>

### Exercice 6 — Cas de synthèse : la clinique vétérinaire du Souss

Une clinique vétérinaire emploie 16 personnes : 6 vétérinaires et 10 assistantes. Les rendez-vous sont passés de 40 à 58 par jour en un an, sans recrutement. Les vétérinaires demandent aux assistantes de prendre plus de clients ; la direction leur demande de passer plus de temps à l'accueil. Le premier désaccord portait sur le planning. Aujourd'hui, les vétérinaires disent « les assistantes sont paresseuses » et les assistantes « les docteurs nous méprisent ». Trois assistantes sont absentes. Un client a insulté l'une d'elles. La directrice répond : « Réglez cela entre vous. »

1. Calculez la hausse de l'activité et le nombre de rendez-vous par assistante avant, après, puis avec trois absentes.
2. Quel type de conflit intrapersonnel vivent les assistantes ?
3. Montrez le glissement du conflit entre les deux groupes.
4. Quel style de Thomas et Kilmann adopte la directrice ? Est-il adapté ?
5. Proposez un plan de prévention à trois niveaux.

<details><summary>Voir le corrigé</summary>

**1)** Hausse : $(58 - 40) / 40 = \mathbf{45\,\%}$. Par assistante : $40 / 10 = 4$ avant ; $58 / 10 = 5{,}8$ après ; avec sept présentes, $58 / 7 \approx \mathbf{8{,}3}$, soit plus du double du niveau de départ.

**2)** Un **conflit de rôle** : deux demandes contradictoires, plus de clients selon les vétérinaires, plus de temps par client selon la direction. Quoi qu'elles fassent, elles déçoivent quelqu'un.

**3)** Le désaccord portait sur le planning : un conflit de **processus**. Il est devenu un conflit de **relation**, avec des jugements sur les personnes (« paresseuses », « mépris »). La cause réelle, une activité en hausse de 45 % sans recrutement, a disparu des échanges.

**4)** Elle choisit l'**évitement**. Ce style convient à un sujet mineur. Ici, l'enjeu est fort, le conflit manifeste et la cause relève de **sa** décision : effectif et priorités. La **collaboration** est préférable.

**5)**
- **Primaire** : recruter ou limiter les rendez-vous ; fixer une seule priorité, écrite, pour l'accueil ; réunir les deux groupes autour des chiffres, pas des reproches.
- **Secondaire** : former l'équipe à l'accueil des clients agressifs ; afficher une règle claire sur les insultes ; tenir une réunion courte chaque semaine.
- **Tertiaire** : soutenir l'assistante insultée ; préparer le retour des trois absentes avec une charge adaptée.
- **Suivi** : rendez-vous par assistante, absences et incidents, relevés chaque mois.

</details>
`,
    qcm: [
      { q: "Un désaccord sur la répartition du travail est, chez Karen Jehn, un conflit :", choix: ["De processus", "De relation", "De valeurs", "De tâche"], bonne: 0, explication: "« Qui fait quoi ? » : le conflit de tâche porte sur le contenu du travail lui-même." },
      { q: "Un conflit entre le service commercial et la production est :", choix: ["Intrapersonnel", "Interpersonnel", "Intergroupe", "Intragroupe"], bonne: 2, explication: "Il oppose deux groupes de l'organisation." },
      { q: "Chez Pondy, le moment où le conflit devient visible est le stade :", choix: ["Latent", "Manifeste", "Perçu", "Ressenti"], bonne: 1, explication: "Latent, perçu, ressenti, manifeste, puis les suites." },
      { q: "Défendre fortement ses intérêts et ceux de l'autre correspond au style :", choix: ["Rivalité", "Évitement", "Accommodation", "Collaboration"], bonne: 3, explication: "C'est le style adapté à un enjeu fort et à une relation durable." },
      { q: "Au Maroc, l'arbitrage d'un conflit collectif du travail suppose :", choix: ["Une grève préalable", "La décision du gouverneur seul", "Un licenciement", "L'accord des parties"], bonne: 3, explication: "Article 567 du Code du travail." },
      { q: "Pour une grève limitée à une entreprise, la loi organique 97-15 prévoit un préavis d'au moins :", choix: ["24 heures", "5 jours", "30 jours", "60 jours"], bonne: 1, explication: "Au niveau national et dans le secteur public, il est de 7 jours au moins." },
      { q: "Chez Karasek, une forte demande et une faible latitude définissent un travail :", choix: ["Actif", "Détendu", "Tendu", "Passif"], bonne: 2, explication: "C'est la combinaison la plus risquée, surtout sans soutien social." },
      { q: "Le modèle de Siegrist explique le stress par :", choix: ["Le déséquilibre entre effort et récompense", "Le manque de sommeil", "Le conflit entre deux services", "Le type de personnalité"], bonne: 0, explication: "La récompense comprend le salaire, l'estime, la sécurité de l'emploi et la promotion." },
      { q: "La dépersonnalisation est une dimension :", choix: ["Du présentéisme", "De l'épuisement professionnel", "De la motivation intrinsèque", "De la satisfaction"], bonne: 1, explication: "Avec l'épuisement émotionnel et la perte d'accomplissement (Maslach)." },
      { q: "Ce qui distingue le harcèlement moral d'une dispute, c'est d'abord :", choix: ["La présence d'un syndicat", "Le montant du salaire", "La répétition des agissements", "Le lieu"], bonne: 2, explication: "Des agissements répétés dégradent les conditions de travail et atteignent la dignité ou la santé." },
      { q: "Réduire la charge de travail d'une équipe est une prévention :", choix: ["Primaire", "Tertiaire", "Secondaire", "Curative"], bonne: 0, explication: "Elle agit sur la cause du risque." },
      { q: "L'article 24 du Code du travail impose à l'employeur de :", choix: ["Verser une prime de présence", "Organiser un test de personnalité", "Interdire les conflits", "Veiller à la sécurité, à la santé et à la dignité des salariés"], bonne: 3, explication: "C'est un appui essentiel en matière de risques psychosociaux." },
    ],
  },
};

export default chapitres;
