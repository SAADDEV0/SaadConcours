// Droit de la concurrence et de la consommation (Droit S5) — compléments par chapitre : description SEO, résumé, exercices 2 et 3, QCM.
const md = String.raw;

const chapitres = {
  1: {
    titre: "Les fondements du droit du marché",
    description: "Droit de la concurrence et de la consommation au Maroc : articles 35 et 166 de la Constitution, lois 104-12, 40-21, 20-13 et 31-08, liberté des prix.",
    resume: md`
## L'essentiel — Les fondements du droit du marché

- **Deux branches** : le droit de la concurrence protège le **marché** (ententes, abus, concentrations) ; le droit de la consommation protège la **partie faible** du contrat, le consommateur.
- **Constitution de 2011** : l'article **35** garantit la liberté d'entreprendre et la libre concurrence ; l'article **166** fait du **Conseil de la concurrence** une institution indépendante.
- **Textes** : loi **104-12** (2014) sur la liberté des prix et de la concurrence, réformée par la loi **40-21** (2022) ; loi **20-13** sur le Conseil ; décret **2-14-652** modifié en 2023 ; loi **31-08** (2011) et décret **2-12-503** (2013).
- **Champ de la loi 104-12** (article 1er) : toute personne, même sans siège au Maroc, dont les pratiques ont un **effet sur le marché marocain** ; les personnes publiques quand elles agissent comme **opérateurs économiques** ; les accords à l'exportation qui affectent le marché intérieur.
- **Notion d'entreprise** : toute entité qui exerce une activité économique, quelle que soit sa forme.
- **Liberté des prix** (article 2) : principe ; exceptions : liste réglementée, secteurs à concurrence limitée (article 3), mesures temporaires de **six mois prorogeables une fois** (article 4), homologation (article 5).
- **Trois corps de règles** : pratiques anticoncurrentielles et concentrations (Conseil) ; pratiques restrictives entre professionnels (juge pénal) ; protection du consommateur (loi 31-08).
- **Réflexe** : qualifier d'abord la relation (marché, partenaires professionnels, consommateur) pour choisir le texte.
`,
    exercices: md`
### Exercice 2 — Quel corps de règles ?

Indiquez le corps de règles applicable : 1) deux minoteries conviennent de ne pas vendre de farine dans la région de l'autre ; 2) un grossiste refuse de remettre une facture à un épicier ; 3) une agence de voyages refuse de rembourser un client après l'annulation de son séjour ; 4) un office public de transport fixe ses tarifs en accord avec une société privée concurrente.

<details><summary>Voir le corrigé</summary>

1) **Pratique anticoncurrentielle** : entente de répartition des marchés (article 6 de la loi 104-12), relevant du Conseil de la concurrence. 2) **Pratique restrictive** entre professionnels : obligation de facturation (article 58), sanctionnée par le juge pénal. 3) **Protection du consommateur** : loi 31-08, juge civil et, le cas échéant, sanctions pénales. 4) **Pratique anticoncurrentielle** : l'office agit ici comme **opérateur économique** et entre dans le champ de la loi 104-12 (article 1er) ; l'accord sur les tarifs est une entente.

</details>

### Exercice 3 — Une mesure temporaire

Le 15 avril 2026, à la suite d'inondations, le prix des tuyaux d'irrigation triple dans une région. Le ministre veut plafonner ce prix « jusqu'à nouvel ordre ». Est-ce possible ? Quelles conditions doit-il respecter ?

<details><summary>Voir le corrigé</summary>

L'article 4 permet des **mesures temporaires** contre des hausses excessives motivées par des circonstances exceptionnelles ou une calamité publique, **après consultation du Conseil de la concurrence**. Leur durée ne peut **excéder six mois**, prorogeable **une seule fois**. Un plafonnement « jusqu'à nouvel ordre » est donc illégal : la mesure peut durer au plus jusqu'au 15 octobre 2026, puis, après prorogation, jusqu'au 15 avril 2027. Au-delà, il faudrait recourir à la liste réglementée (article 2) ou à l'article 3, toujours après consultation du Conseil.

</details>
`,
    qcm: [
      { q: "Quel article de la Constitution garantit la liberté d'entreprendre et la libre concurrence ?", choix: ["Article 71","Article 35","Article 166","Article 6"], bonne: 1, explication: "L'article 35 garantit le droit de propriété, la liberté d'entreprendre et la libre concurrence." },
      { q: "Le Conseil de la concurrence est consacré par :", choix: ["L'article 166 de la Constitution","Le DOC","La loi 31-08","L'article 35 de la Constitution"], bonne: 0, explication: "L'article 166 en fait une institution indépendante." },
      { q: "La loi qui organise le statut du Conseil de la concurrence est :", choix: ["La loi 53-05","La loi 104-12","La loi 31-08","La loi 20-13"], bonne: 3, explication: "La loi 20-13 a été promulguée le même jour que la loi 104-12." },
      { q: "La loi 40-21 a :", choix: ["Créé le Conseil de la concurrence","Remplacé la loi 31-08","Modifié la loi 104-12, notamment les concentrations et la procédure","Abrogé la liberté des prix"], bonne: 2, explication: "Elle a réformé les seuils de concentration, la procédure et les sanctions." },
      { q: "Une entente conclue à l'étranger entre deux sociétés étrangères qui se répartissent le marché marocain :", choix: ["N'est sanctionnable que si les sociétés ont un siège au Maroc","Échappe à la loi marocaine","Tombe sous la loi 104-12 en raison de son effet au Maroc","Relève uniquement de la loi 31-08"], bonne: 2, explication: "L'article 1er retient le critère de l'effet sur le marché marocain." },
      { q: "Une personne morale de droit public est soumise à la loi 104-12 :", choix: ["Toujours","Quand elle agit comme opérateur économique","Seulement si elle a la forme d'une société","Jamais"], bonne: 1, explication: "Pas lorsqu'elle exerce des prérogatives de puissance publique ou une mission de service public." },
      { q: "Le principe posé par l'article 2 de la loi 104-12 est :", choix: ["La liberté des prix par le jeu de la libre concurrence","L'homologation obligatoire","Le prix unique","La fixation administrative des prix"], bonne: 0, explication: "La réglementation des prix est l'exception." },
      { q: "Une mesure temporaire de prix (article 4) dure au maximum :", choix: ["Deux ans","Trois mois","Six mois, sans prorogation","Six mois, prorogeable une fois"], bonne: 3, explication: "Soit douze mois au plus au total." },
      { q: "Le refus de délivrer une facture entre professionnels relève :", choix: ["De la loi 31-08","Du contrôle des concentrations","Des pratiques anticoncurrentielles","Des pratiques restrictives, sanctionnées pénalement"], bonne: 3, explication: "Article 58 de la loi 104-12, titre VI." },
      { q: "La loi 31-08 s'applique :", choix: ["Aux seules ventes en ligne","Aux contrats entre commerçants","Aux contrats entre un fournisseur et un consommateur","Aux ventes entre particuliers"], bonne: 2, explication: "Elle définit les relations entre consommateur et fournisseur (article 2)." },
    ],
  },
  2: {
    titre: "Les pratiques anticoncurrentielles et restrictives",
    description: "Marché pertinent, ententes (article 6), abus de position dominante et de dépendance économique (article 7), prix abusivement bas, exemptions, facturation.",
    resume: md`
## L'essentiel — Pratiques anticoncurrentielles et restrictives

- **Marché pertinent** : produits **substituables** pour les acheteurs, dans une **zone géographique** homogène ; c'est le préalable de toute analyse.
- **Entente** (article 6) : concours de volontés d'entreprises **autonomes** (contrat, accord verbal, décision d'association, échange d'informations) ayant pour **objet** ou pouvant avoir pour **effet** de fausser la concurrence ; quatre objets types : accès au marché, prix, production, répartition des marchés.
- **Abus de position dominante** (article 7) : la domination n'est pas interdite, l'**abus** l'est (refus de vente, ventes liées, discrimination, rupture injustifiée, prix de revente minimal imposé).
- **Abus de dépendance économique** : partenaire sans **autre alternative équivalente** ; l'auteur n'a pas besoin d'être dominant.
- **Prix abusivement bas** (article 8) : prix aux **consommateurs** inférieurs aux coûts, visant à éliminer un concurrent ; pas pour la **revente en l'état**.
- **Exemptions** (article 9) : pratiques résultant d'un texte, pratiques contribuant au **progrès économique** avec partie équitable du profit et restrictions indispensables, accords d'**importance mineure**.
- **Nullité** (article 10) de plein droit des engagements se rapportant à une pratique prohibée.
- **Pratiques restrictives** (titre VI) : **facture** conservée cinq ans (article 58), prix de revente minimum imposé interdit à tous (article 60), discrimination et refus de vente (article 61), **stockage clandestin** (articles 62 et 66).
- **Sanctions pénales** : 5 000 à 300 000 DH pour les articles 58 à 61 (article 78) ; 100 000 à 500 000 DH et deux mois à deux ans pour le stockage clandestin (article 79).
`,
    exercices: md`
### Exercice 2 — Entente ou non ?

Qualifiez : 1) trois boulangeries d'Agadir adoptent ensemble un « prix conseillé obligatoire » du pain spécial ; 2) une société mère interdit à sa filiale à 100 % de vendre dans le Nord ; 3) des transporteurs échangent chaque semaine leurs futurs tarifs par messagerie ; 4) deux PME s'associent pour répondre ensemble à un appel d'offres qu'aucune ne pouvait remporter seule.

<details><summary>Voir le corrigé</summary>

1) **Entente horizontale** sur les prix (article 6, 2°). 2) **Pas d'entente** : une filiale sans autonomie et sa mère forment une seule entreprise. 3) **Entente** : l'échange d'informations sur les **prix futurs** entre concurrents réduit l'incertitude et fausse la concurrence. 4) **Pas nécessairement prohibé** : un groupement qui permet de présenter une offre que chaque PME ne pouvait faire seule **accroît** la concurrence ; il peut aussi relever des accords d'importance mineure ou de l'exemption pour progrès économique (article 9). C'est l'**analyse** de l'objet et de l'effet qui décide.

</details>

### Exercice 3 — Le distributeur exclusif de pièces

Un importateur, seul distributeur au Maroc des pièces d'une marque de tracteurs (plus de 70 % du parc agricole), refuse de vendre des pièces aux garages indépendants pour réserver l'entretien à son propre réseau. Un garage de Meknès, qui réalise 60 % de son chiffre d'affaires sur ces tracteurs, porte plainte. Analysez.

<details><summary>Voir le corrigé</summary>

**Marché pertinent** : les pièces détachées de cette marque, sans substitut pour les réparateurs. L'importateur, seul distributeur, est en **position dominante** sur ce marché. Le **refus de vente** destiné à évincer les réparateurs indépendants du marché aval de l'entretien est un **abus** (article 7). Le garage peut aussi invoquer l'**abus de dépendance économique** s'il n'a aucune alternative équivalente. Le Conseil de la concurrence peut ordonner des mesures conservatoires et infliger une sanction jusqu'à 10 % du chiffre d'affaires ; la clause du contrat de distribution qui imposerait ce refus est **nulle** (article 10).

</details>
`,
    qcm: [
      { q: "Le marché pertinent se définit d'abord par :", choix: ["Le chiffre d'affaires des parties","La substituabilité des produits pour les acheteurs","Le nombre de salariés","Le siège social des entreprises"], bonne: 1, explication: "Il faut ajouter la dimension géographique." },
      { q: "Une entente suppose :", choix: ["Au moins deux entreprises autonomes","Une position dominante","Un dommage prouvé aux consommateurs","Un contrat écrit"], bonne: 0, explication: "Sa forme est indifférente." },
      { q: "Une entente est prohibée :", choix: ["Si elle a pour objet ou peut avoir pour effet de fausser la concurrence","Seulement si elle est écrite","Seulement entre concurrents étrangers","Seulement si elle a produit un effet"], bonne: 0, explication: "Article 6 de la loi 104-12." },
      { q: "La soumission concertée à un appel d'offres public est :", choix: ["Un abus de dépendance économique","Une concentration","Licite","Une entente de répartition des marchés"], bonne: 3, explication: "Article 6, 4° : répartir les marchés publics." },
      { q: "Selon la loi 104-12, une position dominante :", choix: ["Doit être autorisée par le Conseil","Est interdite en elle-même","N'est interdite que si elle est exploitée abusivement","Est présumée au-delà de 20 % de part de marché"], bonne: 2, explication: "C'est l'abus qui est sanctionné (article 7)." },
      { q: "L'abus de dépendance économique exige :", choix: ["Une position dominante de l'auteur","Un partenaire sans autre alternative équivalente","Une entente","Une concentration préalable"], bonne: 1, explication: "L'auteur n'a pas besoin d'être dominant." },
      { q: "L'article 8 sur les prix abusivement bas ne s'applique pas :", choix: ["Aux prestataires","À la revente en l'état","Aux prix aux consommateurs","Aux producteurs"], bonne: 1, explication: "Il vise les prix aux consommateurs, hors revente en l'état." },
      { q: "Les engagements se rapportant à une pratique prohibée sont :", choix: ["Nuls de plein droit","Réduits de moitié","Soumis à homologation","Valables"], bonne: 0, explication: "Article 10 de la loi 104-12." },
      { q: "Le prix de revente minimum imposé est interdit :", choix: ["Aux seuls importateurs","Seulement à l'exportation","Aux seules entreprises dominantes","À toute personne"], bonne: 3, explication: "Article 60." },
      { q: "Les factures entre professionnels sont conservées :", choix: ["Un an","Trois ans","Cinq ans","Dix ans"], bonne: 2, explication: "Article 58 de la loi 104-12." },
    ],
  },
  3: {
    titre: "Le contrôle des concentrations économiques",
    description: "Concentration et contrôle (article 11), seuils de 1,2 milliard, 400 millions et 40 %, notification, redevance, phases de 60 et 90 jours, sanctions de 5 %.",
    resume: md`
## L'essentiel — Le contrôle des concentrations

- **Concentration** (article 11) : fusion, **prise de contrôle** d'une entreprise ou création d'une entreprise commune de plein exercice ; les opérations successives sur **deux ans** entre les mêmes parties sont additionnées.
- **Contrôle** : possibilité d'exercer une **influence déterminante**, seul ou conjointement (droits de vote, droits de veto, contrats).
- **Seuils** (article 12 et décret, article 8) : 1,2 milliard de DH mondial + 50 millions au Maroc pour une partie ; ou 400 millions au Maroc + 50 millions pour deux parties ; ou plus de **40 %** d'un marché.
- **Notification** dès que le projet est suffisamment abouti, par l'acquéreur du contrôle ; **redevance** d'un pour mille (20 000 à 150 000 DH ; deux pour mille en procédure accélérée).
- **Effet suspensif** (article 14) : pas de réalisation avant l'autorisation, sauf **dérogation** motivée.
- **Phase 1** (article 15) : **60 jours**, prolongés de **20 jours** en cas d'engagements ; autorisation, hors champ, classement ou examen approfondi.
- **Phase 2** (article 17) : **90 jours** ; autorisation avec engagements ou injonctions, ou **interdiction**.
- **Évocation** par l'administration (article 18) pour des motifs d'**intérêt général** autres que la concurrence (industrie, emploi).
- **Caducité** de l'autorisation après **deux ans** sans réalisation (article 18 bis).
- **Sanction** (article 19) : jusqu'à **5 % du chiffre d'affaires réalisé au Maroc** ; 5 millions de DH pour une personne physique ; recours devant la **chambre administrative de la Cour de cassation** en 30 jours.
`,
    exercices: md`
### Exercice 2 — Faut-il notifier ?

Pour chaque opération, dites si la notification est obligatoire : 1) une société marocaine (chiffre d'affaires de 380 millions de DH au Maroc) acquiert 60 % d'une concurrente (90 millions au Maroc) ; 2) un groupe étranger (2 milliards de DH dans le monde, 70 millions au Maroc) prend le contrôle d'une start-up marocaine (5 millions de DH) ; 3) deux laiteries qui détiennent ensemble 45 % des ventes de lait frais au Maroc créent une entreprise commune de collecte de plein exercice.

<details><summary>Voir le corrigé</summary>

1) Seuil national : 380 + 90 = **470 millions** au Maroc (> 400) et deux parties dépassent chacune 50 millions : **notification obligatoire**. 2) Seuil mondial : le total mondial dépasse 1,2 milliard et une partie (le groupe) réalise plus de 50 millions au Maroc : **notification obligatoire**, même si la cible est petite. 3) Les parties dépassent **40 %** d'un marché national : le seuil de part de marché est atteint ; s'agissant d'une entreprise commune **de plein exercice**, c'est une concentration : **notification obligatoire**.

</details>

### Exercice 3 — Réaliser avant l'autorisation

Une enseigne de distribution signe le 1er mars 2026 l'acquisition d'un concurrent, opération notifiable, et prend immédiatement la direction des magasins, sans avoir notifié ni demandé de dérogation. Son chiffre d'affaires au Maroc est de 3 milliards de DH, celui de la cible de 500 millions. Quels risques encourt-elle ?

<details><summary>Voir le corrigé</summary>

L'opération est réalisée **sans notification** et **avant toute décision**, en violation de l'effet suspensif (article 14). Le Conseil peut enjoindre sous **astreinte** de notifier ou de revenir à l'état antérieur, et infliger une sanction de **5 %** du chiffre d'affaires réalisé au Maroc au dernier exercice clos par l'acquéreur, augmenté de celui de la cible : 5 % de 3,5 milliards = **175 millions de DH** au maximum (article 19). Le recours contre cette décision va devant la **chambre administrative de la Cour de cassation** dans les 30 jours.

</details>
`,
    qcm: [
      { q: "Le contrôle au sens de l'article 11 est :", choix: ["La détention d'une marque","La détention de 100 % du capital","La possibilité d'exercer une influence déterminante","La présidence du conseil d'administration"], bonne: 2, explication: "Il peut être exclusif ou conjoint, de droit ou de fait." },
      { q: "Le seuil mondial de notification est de :", choix: ["750 millions de DH","1,2 milliard de DH","5 milliards de DH","400 millions de DH"], bonne: 1, explication: "Avec plus de 50 millions de DH au Maroc pour au moins une partie." },
      { q: "Le seuil national exige :", choix: ["400 millions de DH au Maroc pour l'ensemble et 50 millions pour au moins deux parties","50 millions pour une seule partie","1 milliard au Maroc","40 millions pour chaque partie"], bonne: 0, explication: "Article 8 du décret modifié en 2023." },
      { q: "Le seuil de part de marché est de :", choix: ["50 %","25 %","30 %","40 %"], bonne: 3, explication: "Ventes, achats ou transactions sur un marché national ou une partie substantielle." },
      { q: "La redevance de notification ordinaire est de :", choix: ["1 % du montant","Un montant fixe de 50 000 DH","Gratuite","Un pour mille, de 20 000 à 150 000 DH"], bonne: 3, explication: "Deux pour mille, de 40 000 à 300 000 DH, en procédure accélérée." },
      { q: "La première phase d'examen dure :", choix: ["120 jours","30 jours","60 jours","90 jours"], bonne: 2, explication: "Prolongée de 20 jours en cas d'engagements (article 15)." },
      { q: "L'examen approfondi dure :", choix: ["60 jours","90 jours","Six mois","20 jours"], bonne: 1, explication: "Article 17, I." },
      { q: "L'administration peut évoquer une concentration pour des motifs :", choix: ["D'intérêt général autres que le maintien de la concurrence","Fiscaux","Personnels","De concurrence uniquement"], bonne: 0, explication: "Développement industriel, compétitivité, emploi (article 18)." },
      { q: "Une autorisation devient caduque si l'opération n'est pas réalisée dans :", choix: ["Deux ans","Cinq ans","Six mois","Un an"], bonne: 0, explication: "Article 18 bis." },
      { q: "Les recours en matière de concentration sont portés devant :", choix: ["La Cour constitutionnelle","La cour d'appel de Rabat","Le tribunal de commerce de Casablanca","La chambre administrative de la Cour de cassation"], bonne: 3, explication: "Dans les 30 jours (article 44)." },
    ],
  },
  4: {
    titre: "Le Conseil de la concurrence : procédure, sanctions et recours",
    description: "Saisine, prescription de 5 et 10 ans, instruction contradictoire, enquêtes, mesures conservatoires, transaction, clémence, sanction de 10 % et recours à Rabat.",
    resume: md`
## L'essentiel — Procédure, sanctions et recours

- **Institution** indépendante (article 166 de la Constitution, loi **20-13**) : fonctions contentieuse, de contrôle des concentrations et consultative.
- **Saisine** par les entreprises, l'administration, les organismes de l'article 5 de la loi 20-13, ou **d'office**.
- **Prescription** (article 23) : **5 ans** sans acte interruptif ; délai butoir de **10 ans** après la cessation de la pratique.
- **Recevabilité** dans les **deux mois** (article 26) : défaut d'intérêt, prescription, incompétence, éléments insuffisamment probants.
- **Instruction contradictoire** : griefs (deux mois pour répondre), rapport (deux mois), séance non publique, décision dans le mois.
- **Enquêtes** : simples (locaux professionnels, documents) ou **visites et saisies** sur autorisation du **procureur du Roi**, entre 6 h et 21 h ; obstruction jusqu'à 1 % du chiffre d'affaires.
- **Décisions** : mesures conservatoires (atteinte grave et immédiate), injonctions, **engagements**, **transaction** (griefs non contestés), **clémence** (ententes seulement).
- **Sanction** (article 39) : **10 %** du chiffre d'affaires mondial (national sans activité internationale) ; **4 millions de DH** pour un non-entreprise ; **doublement** en récidive dans les cinq ans ; astreinte de **5 %** du chiffre d'affaires journalier.
- **Recours** : **cour d'appel de Rabat** en **30 jours**, **non suspensif** sauf sursis ; concentrations : chambre administrative de la Cour de cassation.
- **Volet pénal** (article 75) : deux mois à un an et 10 000 à 500 000 DH pour la personne physique qui a joué un rôle personnel et déterminant.
`,
    exercices: md`
### Exercice 2 — Prescription et recevabilité

Une association de transporteurs saisit le Conseil le 2 février 2026 de faits d'entente entre trois compagnies maritimes ayant cessé en mars 2015 ; aucun acte de recherche n'a été accompli depuis. Une deuxième plainte, déposée par un concurrent, vise une entente encore en cours mais n'est accompagnée d'aucun document. Que peut décider le Conseil ?

<details><summary>Voir le corrigé</summary>

**Première plainte** : la pratique a cessé en mars 2015 ; plus de **dix ans** se sont écoulés depuis la cessation sans décision du Conseil : la prescription est acquise **en toute hypothèse** (délai butoir de l'article 23), et de toute façon cinq ans se sont écoulés sans acte interruptif. Saisine **irrecevable**. **Deuxième plainte** : la pratique n'est pas prescrite, mais faute d'éléments suffisamment probants, le Conseil peut la **rejeter** (article 26), après avoir éventuellement mis le plaignant en demeure de régulariser, ce qui suspend le délai de deux mois.

</details>

### Exercice 3 — Transaction ou contestation ?

Un fabricant d'emballages reçoit une notification de griefs pour entente sur les prix. Son chiffre d'affaires mondial le plus élevé sur la période est de 800 millions de DH. Il hésite entre contester et transiger. Exposez les deux voies et le plafond de sanction.

<details><summary>Voir le corrigé</summary>

**Plafond** : 10 % de 800 millions = **80 millions de DH** (article 39), doublé s'il était en récidive dans les cinq ans. **Contester** : il présente ses observations dans les **deux mois** de la notification des griefs, puis sur le rapport, et peut former un recours devant la cour d'appel de Rabat dans les **30 jours** de la décision. **Transiger** : s'il **ne conteste pas les griefs**, le rapporteur général peut lui proposer une transaction fixant un **minimum et un maximum** ; ses engagements de conformité peuvent être pris en compte ; le Conseil prononce ensuite la sanction **dans ces limites**, sans rapport préalable (article 37). La clémence n'est utile que s'il apporte des éléments nouveaux sur l'entente (article 41).

</details>
`,
    qcm: [
      { q: "Le Conseil ne peut être saisi de faits remontant à plus de cinq ans sans acte interruptif ; le délai butoir est de :", choix: ["Vingt ans","Sept ans","Dix ans depuis la cessation","Quinze ans"], bonne: 2, explication: "Article 23 de la loi 104-12." },
      { q: "Le Conseil se prononce sur la recevabilité d'une saisine dans :", choix: ["Un mois","Deux mois","Six mois","Quinze jours"], bonne: 1, explication: "Article 26." },
      { q: "Les parties disposent pour répondre à la notification des griefs de :", choix: ["Un mois","Deux mois","Trois mois","Quinze jours"], bonne: 1, explication: "Article 29." },
      { q: "Les visites et saisies supposent :", choix: ["Une autorisation motivée du procureur du Roi","L'accord de l'entreprise","Un jugement du tribunal de commerce","Une simple décision du rapporteur"], bonne: 0, explication: "Article 72, entre 6 h et 21 h." },
      { q: "La clémence peut être accordée pour :", choix: ["Une concentration non notifiée","Toute pratique","Un abus de position dominante","Une entente"], bonne: 3, explication: "Article 41 : pratiques de l'article 6." },
      { q: "La transaction suppose que l'entreprise :", choix: ["Ait demandé la clémence","Conteste les griefs","Ne conteste pas les griefs","Soit en récidive"], bonne: 2, explication: "Article 37." },
      { q: "Le plafond de sanction d'une entreprise est de :", choix: ["1 % du chiffre d'affaires","5 % du chiffre d'affaires","10 % du chiffre d'affaires","4 millions de DH"], bonne: 2, explication: "Article 39 ; doublé en récidive." },
      { q: "Le plafond pour un contrevenant qui n'est pas une entreprise est de :", choix: ["1 million de DH","4 millions de DH","10 millions de DH","500 000 DH"], bonne: 1, explication: "Par exemple une organisation professionnelle." },
      { q: "Le recours contre une sanction pour entente est porté devant :", choix: ["La cour d'appel de Rabat","La Cour de cassation directement","Le tribunal de commerce","Le tribunal administratif de Rabat"], bonne: 0, explication: "Dans les 30 jours ; il n'est pas suspensif." },
      { q: "Le recours contre une décision du Conseil sur une pratique anticoncurrentielle :", choix: ["Est impossible","Doit être formé dans un an","Suspend automatiquement la sanction","N'est pas suspensif, sauf sursis ordonné par la cour"], bonne: 3, explication: "Article 53." },
    ],
  },
  5: {
    titre: "Le consommateur, l'information et les clauses abusives",
    description: "Loi 31-08 : consommateur et fournisseur, information et prix TTC, abonnements, délai de livraison au-delà de 3 000 DH, clauses abusives et leur nullité.",
    resume: md`
## L'essentiel — Consommateur, information et clauses abusives

- **Loi 31-08** (BO du 7 avril 2011) et **décret 2-12-503** (2013) : cadre **complémentaire** ; les dispositions particulières plus favorables restent applicables (article 1er).
- **Consommateur** (article 2) : personne physique **ou morale** agissant pour des **besoins non professionnels** ; **fournisseur** : professionnel ; les délégataires de service public et les personnes publiques sont soumis aux obligations du fournisseur.
- **Information** (articles 3 à 6) : caractéristiques essentielles, origine, péremption, mode d'emploi **en arabe**, garantie ; **prix global TTC** ; étiquette en arabe ; facture ou ticket.
- **Abonnements** (article 7) : rappel écrit **un mois** avant ; à défaut, en cas de tacite reconduction, résiliation **à tout moment** sans pénalité.
- **Délai de livraison** (articles 12 à 14) : date écrite au-delà de **3 000 DH** ; retard de **7 jours** → résolution **sans juge** dans les **5 jours** ; remboursement en **7 jours**, puis intérêts au taux légal.
- **Délais francs** (article 203) : ni le jour de départ ni le jour d'échéance ne comptent.
- **Clause abusive** (article 15) : **déséquilibre significatif** au détriment du consommateur, quel que soit le support ; appréciation globale au jour du contrat (article 16).
- **Exclusion** (article 17) : ni l'objet principal ni l'adéquation du prix, si la clause est claire.
- **Liste indicative** de 18 clauses (article 18) ; **preuve du caractère non abusif à la charge du fournisseur**.
- **Sanction** : clause **nulle**, contrat maintenu (article 19) ; règles **d'ordre public** (article 20) ; amende de 2 000 à 5 000 DH pour le titre II (article 173).
`,
    exercices: md`
### Exercice 2 — Consommateur ou non ?

La loi 31-08 s'applique-t-elle ? 1) un médecin achète un ordinateur pour son cabinet ; 2) une association de quartier achète des chaises pour une fête familiale de ses membres auprès d'un magasin ; 3) un particulier vend sa voiture à un autre particulier ; 4) un abonné conteste une facture de la société délégataire de la distribution d'eau de sa ville.

<details><summary>Voir le corrigé</summary>

1) **Non** : l'achat répond à un besoin professionnel. 2) **Oui, en principe** : une personne morale peut être consommateur si elle agit pour des besoins non professionnels destinés à un usage personnel ou familial (article 2) ; le magasin est fournisseur. 3) **Non** : il n'y a pas de fournisseur professionnel ; le DOC s'applique. 4) **Oui** : la personne privée délégataire d'un service public est soumise aux obligations du fournisseur (article 2).

</details>

### Exercice 3 — Les conditions générales d'un club de sport

Le contrat d'un club de sport contient : a) « Le club peut modifier à tout moment ses horaires et ses tarifs sans préavis » ; b) « En cas de résiliation par l'adhérent, il paie l'intégralité des mois restants plus une pénalité de 50 % » ; c) « Le prix de l'abonnement annuel est de 3 600 DH ». Appréciez chaque clause.

<details><summary>Voir le corrigé</summary>

a) **Abusive** : modification unilatérale des termes du contrat sans raison valable spécifiée ni information (article 18, 12°) et augmentation de prix sans droit de rupture (article 18, 13°). b) **Abusive** : indemnité d'un montant **disproportionnellement élevé** ou cumul d'indemnités (article 18, 7°). c) **Non contrôlable** : elle porte sur le prix et est claire ; l'article 17 exclut le contrôle de l'adéquation du prix. Les clauses a) et b) sont **nulles** et le contrat subsiste sans elles (article 19) ; le club devra prouver leur caractère non abusif s'il les invoque (article 18, dernier alinéa).

</details>
`,
    qcm: [
      { q: "Le consommateur au sens de l'article 2 de la loi 31-08 est :", choix: ["Tout acheteur","Tout commerçant de détail","Uniquement une personne physique","Une personne physique ou morale agissant pour des besoins non professionnels"], bonne: 3, explication: "Usage personnel ou familial." },
      { q: "Le prix affiché doit être :", choix: ["Indiqué seulement sur demande","Hors taxes","Le prix global, TVA et services obligatoires compris","Négociable"], bonne: 2, explication: "Article 5." },
      { q: "Le mode d'emploi doit être rédigé :", choix: ["En français uniquement","Au moins en langue arabe","Dans la langue du fabricant","En anglais"], bonne: 1, explication: "Article 23 du décret 2-12-503." },
      { q: "Dans un abonnement à tacite reconduction, faute de rappel écrit, le consommateur :", choix: ["Peut résilier à tout moment à compter de la reconduction, sans pénalité","Doit payer une indemnité","Doit saisir le juge","Est engagé pour un an de plus"], bonne: 0, explication: "Article 7." },
      { q: "La date limite de livraison doit être écrite lorsque le prix dépasse :", choix: ["3 000 DH","5 000 DH","10 000 DH","1 000 DH"], bonne: 0, explication: "Article 28 du décret, pour l'article 12." },
      { q: "En cas de retard de livraison de plus de 7 jours, le consommateur peut résoudre le contrat :", choix: ["Dans un délai de 30 jours","Seulement si le contrat le prévoit","Seulement par le juge","Sans recours à la justice, dans les 5 jours"], bonne: 3, explication: "Article 13, nonobstant toute clause contraire." },
      { q: "Les délais de la loi 31-08 sont :", choix: ["Des délais indicatifs","Des délais de procédure ordinaires","Des délais francs","Des délais en heures"], bonne: 2, explication: "Article 203." },
      { q: "Le critère de la clause abusive est :", choix: ["Le prix élevé","Le déséquilibre significatif entre droits et obligations","L'absence de signature","La langue du contrat"], bonne: 1, explication: "Article 15." },
      { q: "En cas de litige sur une clause abusive, la preuve du caractère non abusif incombe :", choix: ["Au consommateur","Au fournisseur","À l'association","Au juge"], bonne: 1, explication: "Article 18, dernier alinéa." },
      { q: "La clause abusive est :", choix: ["Nulle, le contrat subsistant sans elle s'il le peut","Cause de nullité de tout le contrat","Réduite de moitié","Valable si elle a été signée"], bonne: 0, explication: "Article 19." },
    ],
  },
  6: {
    titre: "Les pratiques commerciales réglementées",
    description: "Loi 31-08 : publicité trompeuse et comparative, vente à distance et rétractation de 7 ou 30 jours, démarchage, soldes, primes, vente pyramidale, loteries.",
    resume: md`
## L'essentiel — Les pratiques commerciales réglementées

- **Publicité trompeuse** (article 21) : allégations fausses ou **de nature à** induire en erreur ; 50 000 à 250 000 DH, 50 000 à 1 000 000 DH pour une personne morale (article 174).
- **Publicité comparative** (article 22) : loyale, véridique, sur des caractéristiques **essentielles, pertinentes et vérifiables** de biens de même nature ; prix de produits **identiques**.
- **Identification** de la publicité et du fournisseur (article 23) ; droit d'opposition aux courriels publicitaires (article 24).
- **Vente à distance** : responsabilité **de plein droit** du fournisseur (article 26) ; information préalable et récapitulatif (article 29) ; **confirmation écrite** au plus tard à la livraison (article 32) ; preuve à la charge du fournisseur (article 34).
- **Rétractation** (article 36) : **7 jours** (30 jours sans confirmation écrite) à compter de la **réception** du bien, sans motif ni pénalité ; remboursement en **15 jours** (article 37) ; exclusions : biens personnalisés, périssables, logiciels descellés, presse (article 38).
- **Exécution** dans les **30 jours** (article 39) ; envoi forcé interdit, le silence ne vaut pas acceptation (article 33).
- **Démarchage** : contrat écrit avec **formulaire détachable** ; rétractation de **7 jours** à compter de la **commande** ; **aucun paiement** avant la fin du délai (articles 47 à 50).
- **Soldes** (article 54) : ancien prix barré au plus égal au **prix le plus bas des 30 derniers jours**.
- **Primes** interdites sauf produit identique, menus objets ou échantillons (article 56) ; **refus de vente** et ventes subordonnées interdits (article 57).
- **Vente pyramidale** (article 58), **abus de faiblesse** nul (article 59), **loteries** encadrées (articles 60 à 64) : sanctions des articles 183 à 185.
`,
    exercices: md`
### Exercice 2 — Le téléphone, la croisière et le magazine

Kenza achète en ligne, auprès de vendeurs professionnels : un téléphone (reçu le 3 avril), une croisière pour le mois d'août (réservée le 1er avril) et un abonnement à un magazine. Le site du téléphone ne lui a jamais envoyé de confirmation écrite des informations obligatoires. Pour quels achats peut-elle se rétracter, et dans quel délai ?

<details><summary>Voir le corrigé</summary>

**Téléphone** : contrat à distance ; faute de confirmation écrite des informations (articles 29 et 32), le délai est porté à **30 jours** à compter de la réception (article 36) ; en délai franc, elle peut agir jusqu'au **4 mai**. **Croisière** : service de loisirs fourni à une date déterminée : pas de droit de rétractation (article 42), mais, réservée par voie électronique, elle devait faire l'objet de l'information et de la confirmation des articles 29 et 32. **Magazine** : la fourniture de journaux et magazines est exclue de la rétractation, sauf accord contraire (article 38, 5°).

</details>

### Exercice 3 — Les soldes de la boutique

Du 1er au 31 janvier 2026, une boutique de Tanger vend une veste à 800 DH. Le 1er février, elle lance des « soldes » et affiche : « Prix barré 1 200 DH, prix soldé 700 DH, -42 % ». Elle offre aussi une paire de gants à tout acheteur d'une veste. Analysez.

<details><summary>Voir le corrigé</summary>

**Ancien prix** : le prix barré ne peut excéder le prix le plus bas pratiqué pendant les **30 jours** précédant les soldes, soit **800 DH** (article 54) ; afficher 1 200 DH est irrégulier, et la réduction réelle est de 12,5 %, non de 42 %. La boutique encourt **2 000 à 10 000 DH** (article 181) et, l'annonce trompant sur le prix, une poursuite pour **publicité trompeuse** (articles 21 et 174). **Gants offerts** : prime consistant en un produit **différent** de la veste : interdite, sauf si les gants sont de menus objets de faible valeur dans la limite fixée par arrêté (article 56) ; sanction de **1 200 à 10 000 DH** (article 182).

</details>
`,
    qcm: [
      { q: "Une publicité est trompeuse si elle est :", choix: ["Comparative","Diffusée à la télévision","Seulement fausse","Fausse ou de nature à induire en erreur"], bonne: 3, explication: "Article 21 : il n'est pas nécessaire de prouver qu'un consommateur a été trompé." },
      { q: "La publicité comparative portant sur les prix exige des produits :", choix: ["Importés","Similaires","Identiques, vendus dans les mêmes conditions","De la même marque"], bonne: 2, explication: "Article 22." },
      { q: "Le délai de rétractation d'un contrat à distance est en principe de :", choix: ["30 jours","3 jours","7 jours","15 jours"], bonne: 2, explication: "Article 36." },
      { q: "Le délai de rétractation passe à 30 jours lorsque :", choix: ["Le bien coûte plus de 3 000 DH","Le fournisseur n'a pas confirmé par écrit les informations obligatoires","Le consommateur habite loin","Le bien est importé"], bonne: 1, explication: "Article 36, second tiret." },
      { q: "Pour un bien vendu à distance, le délai de rétractation court à compter :", choix: ["De la réception du bien","Du paiement","De l'expédition","De la commande"], bonne: 0, explication: "Pour les services : de l'acceptation de l'offre." },
      { q: "Après une rétractation, le fournisseur rembourse au plus tard dans :", choix: ["30 jours","60 jours","7 jours","15 jours"], bonne: 3, explication: "Article 37 ; au-delà, intérêts au taux légal." },
      { q: "Le droit de rétractation est exclu pour :", choix: ["Un vêtement","Un livre","Un téléphone","Un bien nettement personnalisé"], bonne: 3, explication: "Article 38, 3°, sauf accord contraire." },
      { q: "En matière de démarchage, le délai de rétractation de 7 jours court à compter :", choix: ["De la mise en demeure","De la livraison","De la commande ou de l'engagement d'achat","Du paiement"], bonne: 2, explication: "Article 49." },
      { q: "L'ancien prix barré lors des soldes ne peut excéder :", choix: ["Le prix conseillé du fabricant","Le prix le plus bas pratiqué dans les 30 jours précédents","Le prix moyen de l'année","Le prix d'achat"], bonne: 1, explication: "Article 54." },
      { q: "La vente « à la boule de neige » est punie de :", choix: ["Un mois à un an d'emprisonnement et 20 000 à 40 000 DH","Cinq ans de prison","Une injonction seulement","Une simple amende de 1 200 DH"], bonne: 0, explication: "Article 183." },
    ],
  },
  7: {
    titre: "Garanties, crédit et action des consommateurs",
    description: "Loi 31-08 : garantie légale d'un an ou deux ans, garantie conventionnelle, crédit à la consommation et immobilier, caution, associations et sanctions.",
    resume: md`
## L'essentiel — Garanties, crédit et action des consommateurs

- **Garantie légale** (article 65) : articles 549 à 575 du DOC applicables ; clause de non-garantie (article 571, 2°) **écartée** ; action dans **2 ans** (immeuble) ou **1 an** (meuble) après la livraison, délais **non réductibles**.
- **Garantie conventionnelle** : supplémentaire, elle rappelle toujours la garantie légale (article 67) ; frais de transport à la charge du fournisseur (article 68) ; durée **prolongée** du temps d'immobilisation (article 73).
- **Crédit à la consommation** (articles 74 et 75) : prêteur habituel, consommateur ; exclus : prêts de **trois mois ou moins**, prêts professionnels, crédits immobiliers.
- **Offre préalable** écrite maintenue **7 jours** ; **rétractation de 7 jours** après l'acceptation ; aucun paiement avant la conclusion ; sans offre conforme, **déchéance des intérêts** (article 89).
- **Crédit affecté** : obligations de l'emprunteur à la **livraison** ; aucun paiement au vendeur avant la conclusion du crédit ; vente **résolue de plein droit** si le crédit est refusé ou rétracté (article 97).
- **Remboursement anticipé** toujours possible **sans indemnité** (article 103) ; défaillance après **trois mensualités** et mise en demeure (article 109) ; pénalités plafonnées à **4 %** (articles 104 et 105).
- **Action du prêteur** dans **2 ans** ; **médiation** préalable en cas de licenciement (article 111) ; **délai de grâce** judiciaire (article 149).
- **Crédit immobilier** : offre maintenue **15 jours**, acceptation après **10 jours** de réflexion (article 120), condition résolutoire de **4 mois** (article 122) ; caution protégée (articles 144 à 147).
- **Associations** : reconnues d'utilité publique ou munies d'une **autorisation spéciale** pour agir (article 157) ; action en représentation avec **mandat écrit d'au moins deux** consommateurs (article 158) ; injonction sous astreinte (article 162).
- **Compétence** : tribunal du domicile du consommateur ou du lieu du fait, **à son choix** (article 202).
`,
    exercices: md`
### Exercice 2 — Le crédit immobilier de Mehdi

Le 1er mars 2026, Mehdi reçoit l'offre de crédit immobilier de sa banque pour acheter un appartement. Pressé, il la renvoie signée le 4 mars. Le 5 mars, la banque lui demande de signer un chèque de 20 000 DH « pour frais ». La vente n'est finalement jamais conclue. Analysez.

<details><summary>Voir le corrigé</summary>

**Acceptation** : l'emprunteur ne peut accepter l'offre **qu'après un délai de 10 jours** à compter de sa réception (article 120) ; l'acceptation du 4 mars est **irrégulière**. **Chèque** : jusqu'à l'acceptation, l'emprunteur ne peut faire aucun versement ni signer aucun chèque (article 121) : la demande de la banque est illicite. **Vente non conclue** : l'offre est acceptée sous la **condition résolutoire** de la non-conclusion de la vente dans les **4 mois** (article 122) ; le prêt tombe, Mehdi rembourse les sommes éventuellement versées par la banque, qui ne peut retenir que des frais d'étude plafonnés par voie réglementaire et indiqués dans l'offre (article 124).

</details>

### Exercice 3 — L'action de l'association

Trente clients d'un opérateur internet ont été facturés pour une option jamais commandée. Une association de protection du consommateur, créée il y a trois ans et non reconnue d'utilité publique, veut agir en leur nom ; elle envisage de recruter d'autres victimes par une annonce radio. Conseillez-la.

<details><summary>Voir le corrigé</summary>

**Qualité pour agir** : non reconnue d'utilité publique, l'association doit obtenir une **autorisation spéciale** d'ester en justice (article 157) ; elle remplit la condition de **deux ans d'existence** et doit justifier d'une activité effective et d'un accord avec un avocat (article 35 du décret). **Action en représentation** : les préjudices individuels ont une **origine commune** et un **même fournisseur** ; elle peut agir au nom des clients si au moins **deux** d'entre eux lui donnent un **mandat écrit** (article 158). **Recrutement** : le mandat **ne peut pas être sollicité par appel radiophonique**, télévisé, affichage ou tract : l'annonce est interdite. Elle peut aussi demander au juge d'**enjoindre** à l'opérateur de cesser la pratique, sous astreinte (article 162).

</details>
`,
    qcm: [
      { q: "Dans une vente au consommateur, l'action en garantie des vices d'un bien meuble doit être intentée dans :", choix: ["1 an après la livraison","2 ans après la livraison","30 jours","6 mois"], bonne: 0, explication: "Article 65 ; 2 ans pour un immeuble." },
      { q: "La clause « vendu sans garantie » dans une vente au consommateur :", choix: ["Réduit la garantie à 30 jours","Doit être homologuée","Est valable","Est écartée"], bonne: 3, explication: "Le paragraphe 2 de l'article 571 du DOC ne s'applique pas (article 65)." },
      { q: "La garantie conventionnelle :", choix: ["Dure toujours deux ans","Remplace la garantie légale","S'ajoute à la garantie légale, qu'elle doit rappeler","Est obligatoire"], bonne: 2, explication: "Articles 66 et 67." },
      { q: "Sont exclus du régime du crédit à la consommation les prêts d'une durée :", choix: ["De plus de 10 000 DH","Inférieure ou égale à trois mois","Supérieure à un an","Supérieure à cinq ans"], bonne: 1, explication: "Article 75." },
      { q: "Le délai de rétractation de l'emprunteur après acceptation d'un crédit à la consommation est de :", choix: ["3 jours","7 jours","10 jours","15 jours"], bonne: 1, explication: "Article 85, avec formulaire détachable." },
      { q: "Le prêteur qui accorde un crédit sans offre préalable conforme :", choix: ["Est déchu du droit aux intérêts","Doit payer une indemnité de 4 %","N'encourt aucune sanction","Perd le capital"], bonne: 0, explication: "Article 89." },
      { q: "Le remboursement anticipé d'un crédit à la consommation :", choix: ["Coûte 3 % du capital","Suppose l'accord du prêteur","Est interdit","Est possible sans indemnité"], bonne: 3, explication: "Article 103 ; clause contraire nulle." },
      { q: "L'emprunteur est défaillant après :", choix: ["Un impayé","Deux impayés","Trois mensualités successives impayées et une mise en demeure sans réponse","Six impayés"], bonne: 2, explication: "Article 109." },
      { q: "En crédit immobilier, l'emprunteur ne peut accepter l'offre qu'après :", choix: ["3 jours","7 jours","10 jours","15 jours"], bonne: 2, explication: "Article 120 ; l'offre est maintenue 15 jours." },
      { q: "L'action d'une association au nom de plusieurs consommateurs exige un mandat écrit d'au moins :", choix: ["Un consommateur","Deux consommateurs","Dix consommateurs","Cent consommateurs"], bonne: 1, explication: "Article 158." },
    ],
  },
};

export default chapitres;
