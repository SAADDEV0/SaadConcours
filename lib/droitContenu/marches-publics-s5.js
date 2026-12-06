// Marchés publics (Droit S5) — compléments par chapitre : description SEO, résumé, exercices 2 et 3, QCM.
const md = String.raw;

const chapitres = {
  1: {
    titre: "Notion, sources et principes des marchés publics",
    description: "Marchés publics au Maroc : définition du marché (article 4 du décret 2-22-431), travaux, fournitures, services, principes de l'article 1er et acteurs.",
    resume: md`
## L'essentiel — Notion, sources et principes des marchés publics

- **Définition** (article 4 du décret n° 2-22-431) : contrat **à titre onéreux** entre un **maître d'ouvrage** public et un entrepreneur, fournisseur ou prestataire, pour des **travaux**, des **fournitures** ou des **services**.
- **Trois catégories** : travaux (construire, réparer, aménager), fournitures (acheter ou louer avec option d'achat), services (études, gardiennage, maintenance, formation).
- **Texte de référence** : le décret n° 2-22-431 du 8 mars 2023, en vigueur depuis le **1er septembre 2023** ; il abroge le décret n° 2-12-349 de 2013.
- **Autres sources** : article 36 de la Constitution, CCAG-Travaux (décret 2-14-394), décret 2-16-344 sur les délais de paiement, loi 112-13 sur le nantissement, décret 2-14-867 sur la CNCP, arrêtés du ministre chargé des finances.
- **Quatre principes** (article 1er) : liberté d'accès, égalité de traitement, garantie des droits des concurrents, transparence ; plus la probité et la bonne gouvernance.
- **Personnes soumises** (article 2) : l'État, les collectivités territoriales et leurs groupements, les établissements publics désignés ; un **régime unifié** depuis 2023.
- **Exclusions** (article 3) : contrats de droit commun (annexe 1), gestion déléguée, partenariat public-privé, prestations entre services de l'État, prestations à l'étranger.
- **Acteurs** : autorité compétente (approuve), maître d'ouvrage (prépare, passe, exécute), concurrent, **attributaire** (offre retenue), **titulaire** (après notification de l'approbation).
`,
    exercices: md`
### Exercice 2 — Marché public ou non ?

Qualifiez chacun des contrats suivants : 1) la commune de Berrechid confie à une société la distribution de l'eau, rémunérée par les factures des usagers ; 2) le CHU de Fès achète 4 000 boîtes de gants ; 3) une préfecture s'abonne à un quotidien national ; 4) un ministère confie à un bureau d'études la conception d'un barrage collinaire.

<details><summary>Voir le corrigé</summary>

1) **Gestion déléguée**, exclue du décret (article 3) : la société exploite le service à ses risques et se rémunère sur les usagers. 2) **Marché de fournitures** : achat de produits par un établissement public soumis au décret. 3) **Contrat de droit commun** de l'annexe 1 (abonnements) : exclu des procédures du décret. 4) **Marché de services** (étude), à passer selon le décret ; ce n'est pas un marché de travaux, car l'objet est la conception et non la construction.

</details>

### Exercice 3 — Attributaire ou titulaire ?

La société Atlas BTP a été retenue par la commission d'appel d'offres de la région de l'Oriental le 10 mars 2026. Le marché est approuvé le 30 mars et l'approbation lui est notifiée le 2 avril. Le 25 mars, Atlas BTP installe déjà son chantier. Quelle est sa qualité à chaque date ? L'installation du 25 mars est-elle régulière ?

<details><summary>Voir le corrigé</summary>

Du 10 mars au 2 avril, Atlas BTP est **attributaire** : son offre est retenue mais le marché n'est pas encore valable. Elle devient **titulaire** le 2 avril, à la **notification** de l'approbation. L'installation du 25 mars est **irrégulière** : le marché n'est valable qu'après approbation (article 142), et l'exécution commence par un **ordre de service** postérieur à la notification. Les dépenses engagées avant restent à ses risques.

</details>
`,
    qcm: [
      { q: "Quel texte régit aujourd'hui la passation des marchés publics au Maroc ?", choix: ["Le décret n° 2-12-349 de 2013","Le décret n° 2-22-431 du 8 mars 2023","La loi n° 86-12","Le dahir des obligations et contrats"], bonne: 1, explication: "Le décret de 2023, en vigueur depuis le 1er septembre 2023, a abrogé celui de 2013." },
      { q: "Les trois catégories de marchés publics sont :", choix: ["Travaux, fournitures et services","Travaux, concessions et études","Achats, ventes et locations","Fournitures, partenariats et services"], bonne: 0, explication: "Article 4 du décret n° 2-22-431." },
      { q: "Un marché public est un contrat :", choix: ["Toujours conclu avec une entreprise étrangère","Toujours conclu par l'État seul","Gratuit","À titre onéreux"], bonne: 3, explication: "Le maître d'ouvrage paie un prix en contrepartie de la prestation." },
      { q: "Lequel de ces contrats est exclu du décret sur les marchés publics ?", choix: ["L'achat de médicaments par un CHU","La construction d'une école par une commune","Un contrat de gestion déléguée de l'assainissement","Le gardiennage d'un tribunal"], bonne: 2, explication: "La gestion déléguée et le partenariat public-privé sont exclus par l'article 3." },
      { q: "Depuis 2023, les communes :", choix: ["Appliquent le CCAG-Travaux seulement","Ont leur propre décret sur les marchés","Appliquent le même décret que l'État, avec une commission propre","Ne passent plus de marchés"], bonne: 2, explication: "Le décret n° 2-22-431 a unifié le régime de l'État, des collectivités et des établissements publics." },
      { q: "Le concurrent dont l'offre est retenue, avant la notification de l'approbation, est :", choix: ["Le titulaire","L'attributaire","Le maître d'ouvrage délégué","Le mandataire"], bonne: 1, explication: "Il ne devient titulaire qu'à la notification de l'approbation." },
      { q: "L'autorité compétente est celle qui :", choix: ["Approuve le marché","Paie les factures","Contrôle les comptes","Exécute les travaux"], bonne: 0, explication: "C'est l'ordonnateur ou la personne qu'il délègue." },
      { q: "Lequel n'est pas un principe de l'article 1er du décret ?", choix: ["La liberté d'accès à la commande publique","L'égalité de traitement des concurrents","La transparence dans les choix du maître d'ouvrage","La préférence pour l'offre la plus chère"], bonne: 3, explication: "Le décret vise l'offre économiquement la plus avantageuse, jamais la plus chère." },
      { q: "Quel article de la Constitution vise les infractions liées à la passation des marchés publics ?", choix: ["Article 71","Article 118","Article 166","Article 36"], bonne: 3, explication: "L'article 36 impose de prévenir et réprimer ces infractions." },
      { q: "Le nantissement des marchés publics est régi par :", choix: ["La loi n° 31-08","Le décret n° 2-14-867","La loi n° 112-13","La loi n° 95-17"], bonne: 2, explication: "Il permet à l'entreprise de financer l'exécution du marché auprès d'une banque." },
    ],
  },
  2: {
    titre: "La préparation du marché : besoins, estimation, types et prix",
    description: "Préparer un marché public au Maroc : définition des besoins, estimation, marché-cadre, reconductible, à tranches, alloti, prix ferme, révisable ou provisoire.",
    resume: md`
## L'essentiel — La préparation du marché

- **Besoins** (article 5) : définis avant tout appel à la concurrence, avec précision ; spécifications sans marque, sauf mention **« ou son équivalent »** ; priorité aux **produits d'origine marocaine** et aux normes marocaines.
- **Foncier** : pour des travaux, l'assiette foncière doit être apurée avant le lancement.
- **Estimation** (article 6) : écrite, signée, conservée ; elle sert au choix de la procédure, au cautionnement provisoire, au **prix de référence** et au repérage des offres anormales.
- **Marché-cadre** (article 7) : quantités inconnues ; minimum et maximum, **maximum ≤ 2 × minimum** ; reconduction tacite dans la limite de 3 ou 5 ans.
- **Marché reconductible** (article 8) : quantités connues (gardiennage, nettoyage) ; prix annuel, reconduction tacite.
- **Tranches** (article 9) : tranche ferme + tranches conditionnelles ; **allotissement** (article 10), qui favorise les PME.
- **Montages particuliers** : conception-réalisation (article 11, autorisation préalable), dialogue compétitif (article 12), offre spontanée (article 13).
- **Forme des prix** : global, unitaires (bordereau des prix - détail estimatif), mixtes, au pourcentage.
- **Nature des prix** : ferme (sauf variation de la TVA), **révisable** (toujours pour les **travaux**, et pour les études de 3 mois ou plus), provisoire (seulement dans le cas d'urgence de l'article 89-II-7°).
`,
    exercices: md`
### Exercice 2 — Une clause de marque

Le CPS d'un marché de fournitures de l'université Ibn Zohr exige « 60 ordinateurs portables de marque X, modèle Y ». Un concurrent qui propose des ordinateurs équivalents d'une autre marque est écarté. Analysez.

<details><summary>Voir le corrigé</summary>

L'article 5 interdit de mentionner une **marque**, un fabricant ou une origine déterminée dans les spécifications techniques, sauf impossibilité de décrire autrement le besoin ; dans ce cas, la mention doit être suivie de **« ou son équivalent »**. La clause restreint la concurrence et viole l'égalité de traitement (article 1er). Le concurrent peut former une **réclamation** pour clause discriminatoire (article 163, b) ; le CPS doit être corrigé ou la procédure annulée.

</details>

### Exercice 3 — Prix ferme ou révisable ?

Pour chaque marché, dites si le prix peut être ferme : 1) construction d'un dispensaire de 9 mois ; 2) achat de 200 tables livrées en 2 mois ; 3) étude d'aménagement urbain de 8 mois ; 4) fourniture de gasoil à prix réglementé pendant 1 an.

<details><summary>Voir le corrigé</summary>

1) **Non** : les marchés de **travaux** sont toujours à prix révisables (article 15). 2) **Oui** : fournitures de courte durée, prix ferme possible. 3) **Non** : une étude dont le délai est de **3 mois ou plus** est à prix révisables. 4) Le prix peut être **ferme**, mais la variation du prix **réglementé** et celle de la TVA sont répercutées sur le prix du marché.

</details>
`,
    qcm: [
      { q: "La définition des besoins doit intervenir :", choix: ["Après l'ouverture des plis","Avant tout appel à la concurrence ou toute négociation","Après l'approbation","Pendant l'exécution"], bonne: 1, explication: "Article 5 du décret n° 2-22-431." },
      { q: "Une spécification technique peut citer une marque :", choix: ["Seulement si le besoin ne peut être décrit autrement, avec la mention « ou son équivalent »","Seulement pour les travaux","Toujours","Jamais, en aucun cas"], bonne: 0, explication: "Sinon la clause restreint la concurrence." },
      { q: "Dans un marché-cadre, le maximum :", choix: ["Ne peut pas dépasser le double du minimum","Ne peut pas dépasser le triple du minimum","Est égal au minimum","Est libre"], bonne: 0, explication: "Article 7 du décret." },
      { q: "Le marché-cadre convient lorsque :", choix: ["Le besoin est ponctuel","Le marché est urgent","Les quantités sont connues avec précision","La quantité et le rythme des prestations répétitives ne sont pas connus à l'avance"], bonne: 3, explication: "Quand les quantités sont connues, on choisit le marché reconductible." },
      { q: "Le marché à tranches conditionnelles comporte :", choix: ["Une phase de dialogue","Une seule tranche","Une tranche ferme et une ou plusieurs tranches conditionnelles","Plusieurs lots attribués à des titulaires différents"], bonne: 2, explication: "Article 9 du décret." },
      { q: "Les marchés de travaux sont passés :", choix: ["À prix ferme","À prix révisables","À prix provisoire","Au choix du titulaire"], bonne: 1, explication: "Article 15 : les travaux sont toujours à prix révisables." },
      { q: "Le prix provisoire est admis :", choix: ["Pour tout marché de plus d'un an","Dans le seul cas d'urgence du 7° du II de l'article 89","Pour les études","Pour les bons de commande"], bonne: 1, explication: "Il est ensuite régularisé par un marché à prix définitif." },
      { q: "L'estimation du maître d'ouvrage sert notamment à :", choix: ["Calculer le prix de référence des offres","Désigner le titulaire","Fixer le délai de garantie","Fixer la TVA"], bonne: 0, explication: "Article 44 : prix de référence et offres anormales." },
      { q: "L'allotissement est encouragé notamment parce qu'il :", choix: ["Évite l'estimation","Permet de choisir librement le titulaire","Supprime la publicité","Favorise la participation des petites entreprises et des coopératives"], bonne: 3, explication: "Article 10 du décret." },
      { q: "Le dialogue compétitif est réservé :", choix: ["Aux marchés des communes","Aux achats courants","Aux projets complexes ou innovants","Aux bons de commande"], bonne: 2, explication: "Article 12 : procédure créée en 2023." },
    ],
  },
  3: {
    titre: "Les modes de passation et la publicité de l'appel d'offres",
    description: "Appel d'offres ouvert, simplifié, restreint, national ou international au Maroc : avis, délai de 21 jours, cautionnement provisoire, offres et dossiers.",
    resume: md`
## L'essentiel — Modes de passation et publicité

- **Règle** (article 19) : appel d'offres, concours ou procédure négociée ; l'**appel d'offres ouvert** est la règle, les autres modes sont des exceptions à justifier.
- **Appel d'offres ouvert simplifié** : jusqu'à **1 000 000 DH HT**, publicité de **10 jours**, un seul journal.
- **Appel d'offres restreint** : moins de **5 000 000 DH HT**, nombre limité d'entreprises capables, **3 concurrents** au moins consultés, **certificat administratif**.
- **National ou international** : national lorsque seules les entreprises installées au Maroc sont admises.
- **Programme prévisionnel** (article 17) : publié au début de l'année budgétaire, avant la fin du premier trimestre.
- **Avis** (article 23) : portail des marchés publics + **deux journaux** nationaux, dont un en arabe ; **21 jours** au moins à compter du lendemain de la dernière publication ; **40 jours** au-delà de seuils fixés par arrêté.
- **Dossier** : avis, CPS, plans, bordereau, modèle d'acte d'engagement, **règlement de consultation** (article 21).
- **Cautionnement provisoire** (article 24) : en valeur, au plus **2 %** de l'estimation ; acquis en cas de retrait de l'offre pendant sa validité ; offres valables **60 jours** (article 36).
- **Attestations fiscale et CNSS** : exigées du seul **attributaire pressenti** (article 28).
`,
    exercices: md`
### Exercice 2 — Choisir la procédure

Une commune veut : 1) aménager un parc pour 850 000 DH HT ; 2) construire un marché couvert pour 12 000 000 DH HT ; 3) faire réaliser une étude très spécialisée que seules quatre entreprises au Maroc savent mener, estimée à 1 800 000 DH HT. Quelle procédure pour chacun ?

<details><summary>Voir le corrigé</summary>

1) **Appel d'offres ouvert simplifié** possible (montant ≤ 1 000 000 DH HT) : publicité de 10 jours dans un seul journal et sur le portail. 2) **Appel d'offres ouvert** ordinaire : 21 jours au moins, ou 40 jours si le montant dépasse le seuil fixé par arrêté ; deux journaux dont un en arabe. 3) **Appel d'offres restreint** possible : montant inférieur à 5 000 000 DH HT, nombre limité d'entreprises capables ; il faut un **certificat administratif** et consulter au moins **3** concurrents.

</details>

### Exercice 3 — Le calcul du délai de publicité

Un avis d'appel d'offres ouvert est publié dans un premier journal le 2 février 2026, dans un second le 4 février et sur le portail le 3 février. Le montant est sous le seuil des 40 jours. À partir de quelle date la séance d'ouverture des plis peut-elle se tenir ?

<details><summary>Voir le corrigé</summary>

Le délai court à partir du **lendemain de la dernière publication** (4 février), soit du 5 février. Il faut **21 jours** pleins : du 5 au 25 février inclus. La séance d'ouverture des plis peut se tenir au plus tôt le **26 février 2026**. Une visite des lieux éventuelle doit se situer dans le dernier tiers du délai et au moins 5 jours avant l'ouverture des plis.

</details>
`,
    qcm: [
      { q: "Le mode de passation de principe est :", choix: ["La procédure négociée","Le bon de commande","L'appel d'offres ouvert","Le concours"], bonne: 2, explication: "Les autres modes sont des exceptions à justifier." },
      { q: "L'appel d'offres ouvert simplifié est possible jusqu'à :", choix: ["500 000 DH TTC","1 000 000 DH HT","5 000 000 DH HT","10 000 000 DH HT"], bonne: 1, explication: "Avec une publicité de 10 jours dans un seul journal." },
      { q: "L'appel d'offres restreint exige :", choix: ["Un montant inférieur à 5 000 000 DH HT et un certificat administratif","L'accord du Chef du gouvernement","Un seul concurrent","Une urgence impérieuse"], bonne: 0, explication: "Au moins trois concurrents sont consultés." },
      { q: "Le délai minimal de publicité de l'appel d'offres ouvert ordinaire est de :", choix: ["60 jours","10 jours","15 jours","21 jours"], bonne: 3, explication: "40 jours au-delà des seuils fixés par arrêté." },
      { q: "Le délai de publicité court à partir :", choix: ["De la décision de lancer le marché","De la publication sur le portail seulement","De la première publication","Du lendemain de la dernière publication"], bonne: 3, explication: "C'est un délai en jours pleins." },
      { q: "L'avis d'appel d'offres ouvert ordinaire paraît :", choix: ["Uniquement par affichage","Dans un journal étranger","Sur le portail et dans deux journaux nationaux dont un en arabe","Au seul Bulletin officiel"], bonne: 2, explication: "Article 23 du décret." },
      { q: "Le cautionnement provisoire ne peut pas dépasser :", choix: ["1 % de l'estimation","2 % de l'estimation","3 % du montant du marché","10 % de l'offre"], bonne: 1, explication: "Il est fixé en valeur dans le CPS." },
      { q: "Les offres restent valables pendant :", choix: ["60 jours","90 jours","21 jours","30 jours"], bonne: 0, explication: "Article 36, à compter de l'ouverture des plis." },
      { q: "Les attestations fiscale et CNSS sont exigées :", choix: ["Du seul attributaire pressenti","Des seules entreprises étrangères","Jamais","De tous les concurrents dans l'enveloppe"], bonne: 0, explication: "Article 28 : simplification pour les candidats." },
      { q: "Un concurrent retire son offre pendant sa validité alors qu'un cautionnement provisoire a été exigé :", choix: ["Il paie une amende pénale","Rien ne se passe","Il récupère le cautionnement","Le cautionnement est acquis au maître d'ouvrage"], bonne: 3, explication: "Article 24 du décret." },
    ],
  },
  4: {
    titre: "La commission d'appel d'offres et le choix de l'offre",
    description: "Commission d'appel d'offres au Maroc : séance publique, offres excessives ou anormalement basses, prix de référence, offre retenue, infructuosité et annulation.",
    resume: md`
## L'essentiel — La commission et le choix de l'offre

- **Commission** (article 38) : présidée par le maître d'ouvrage ; composition selon l'organisme (Trésorerie générale pour l'État, comptable public pour les collectivités) ; elle **propose**, elle ne conclut pas.
- **Séance publique** (article 39) : ouverture des plis au lieu, jour et heure de l'avis ; les membres obligatoires doivent être présents.
- **Étapes** : dossiers administratifs, offres techniques (article 41), puis offres financières en séance publique (article 42).
- **Offre excessive** (article 44) : plus de **20 %** au-dessus de l'estimation.
- **Offre anormalement basse** : plus de **20 %** au-dessous pour les **travaux**, plus de **25 %** pour les fournitures et services ; elle est écartée.
- **Prix de référence** : P = (estimation + moyenne des offres admises) / 2 ; on retient l'offre **la plus proche de P par défaut** (sinon la plus proche par excès).
- **Égalité** : tirage au sort ; préférence aux **coopératives** et **auto-entrepreneurs** (article 43).
- **Résultats** : extrait du procès-verbal publié dans les **24 heures** et affiché **15 jours** (article 46) ; lettres aux concurrents dans les **3 jours** ; l'autorité compétente ne peut pas changer le choix (article 47).
- **Infructuosité** (article 45) ouvre la voie à la procédure négociée ; **annulation** (article 48) l'interdit.
`,
    exercices: md`
### Exercice 2 — Le prix de référence d'un marché de travaux

Travaux d'adduction d'eau, estimation 2 000 000 DH. Offres : A 1 550 000 ; B 1 820 000 ; C 1 900 000 ; D 2 450 000 DH. Déterminez l'offre à retenir.

<details><summary>Voir le corrigé</summary>

Seuil excessif : 2 000 000 × 1,20 = **2 400 000 DH** ; D (2 450 000) est **excessive** et écartée. Seuil anormalement bas (travaux, 20 %) : 2 000 000 × 0,80 = **1 600 000 DH** ; A (1 550 000) est **anormalement basse** et écartée. Offres admises : B et C ; moyenne = (1 820 000 + 1 900 000) / 2 = 1 860 000 DH. Prix de référence = (2 000 000 + 1 860 000) / 2 = **1 930 000 DH**. Offres sous P : B (écart 110 000) et C (écart 30 000). L'offre **C** est la plus proche par défaut : elle est retenue.

</details>

### Exercice 3 — Annuler pour mieux négocier ?

Après l'ouverture des plis d'un appel d'offres de fournitures, le maître d'ouvrage trouve toutes les offres trop chères. Il annule l'appel d'offres et veut passer directement un marché négocié avec l'un des concurrents. Est-ce régulier ?

<details><summary>Voir le corrigé</summary>

Non. L'**annulation** (article 48) est possible dans les cas prévus (par exemple modification substantielle des données ou offres excessives), par décision motivée publiée sur le portail. Mais après une annulation, le recours à la **procédure négociée** est **interdit** : il faut relancer une procédure de mise en concurrence. Seule une déclaration d'**appel d'offres infructueux** (article 45) permet la procédure négociée de l'article 89-I, sans modifier les conditions initiales et dans les 21 jours.

</details>
`,
    qcm: [
      { q: "La commission d'appel d'offres :", choix: ["Fixe le budget","Approuve le marché","Propose l'offre économiquement la plus avantageuse","Paie le titulaire"], bonne: 2, explication: "L'approbation revient à l'autorité compétente." },
      { q: "Une offre de travaux est anormalement basse lorsqu'elle est inférieure à l'estimation de plus de :", choix: ["15 %","20 %","25 %","10 %"], bonne: 1, explication: "Le seuil est de 25 % pour les fournitures et services." },
      { q: "Pour les fournitures et services, le seuil de l'offre anormalement basse est de :", choix: ["20 %","25 %","30 %","15 %"], bonne: 1, explication: "Article 44 du décret." },
      { q: "Une offre est excessive lorsqu'elle dépasse l'estimation de plus de :", choix: ["20 %","25 %","50 %","10 %"], bonne: 0, explication: "Elle est alors écartée." },
      { q: "Le prix de référence est :", choix: ["L'offre la plus basse","L'estimation seule","La moyenne des offres admises seule","La moyenne entre l'estimation et la moyenne des offres admises"], bonne: 3, explication: "P = (E + M) / 2, après élimination des offres hors seuils." },
      { q: "L'offre retenue est :", choix: ["La moins chère","La plus chère","La plus proche du prix de référence par défaut","Celle choisie par l'autorité compétente"], bonne: 2, explication: "À défaut d'offre inférieure, la plus proche par excès." },
      { q: "En cas d'égalité entre une société anonyme et une coopérative :", choix: ["L'appel d'offres est annulé","Tirage au sort entre les deux","L'offre de la coopérative est préférée","La société anonyme l'emporte"], bonne: 2, explication: "Article 43 : préférence aux coopératives, unions de coopératives et auto-entrepreneurs." },
      { q: "L'extrait du procès-verbal de la commission est publié :", choix: ["Au Bulletin officiel","Dans les 24 heures et affiché 15 jours","Dans les 60 jours","Seulement sur demande"], bonne: 1, explication: "Article 46 du décret." },
      { q: "L'autorité compétente peut-elle désigner un autre attributaire que celui proposé ?", choix: ["Non, elle peut seulement refuser d'approuver ou annuler","Oui, avec l'accord du trésorier","Oui, si l'offre est étrangère","Oui, librement"], bonne: 0, explication: "Article 47 : le choix de la commission ne peut pas être modifié." },
      { q: "Après l'annulation d'un appel d'offres, la procédure négociée est :", choix: ["Libre","Possible sans publicité","Obligatoire","Interdite"], bonne: 3, explication: "Article 48 ; seule l'infructuosité ouvre la procédure négociée." },
    ],
  },
  5: {
    titre: "Concours, procédure négociée et bons de commande",
    description: "Concours, procédure négociée (article 89 du décret 2-22-431), urgence impérieuse, bons de commande à 500 000 DH TTC et portail des marchés publics.",
    resume: md`
## L'essentiel — Concours, procédure négociée et bons de commande

- **Concours** : mise en compétition sur un **programme** pour une prestation exigeant des recherches particulières (technique, esthétique, financière) ; un jury classe les projets.
- **Procédure négociée** (article 87) : une commission de négociation négocie le prix, les délais et les conditions, **jamais l'objet** du marché.
- **Avec publicité** (89-I) : appel d'offres **infructueux** (avis dans les **21 jours**, conditions inchangées) ou défaillance du titulaire ; avis sur le portail et dans un journal, **10 jours** au moins.
- **Sans publicité** (89-II) : prestataire unique (technique, brevet, exclusivité), secret de défense, offre spontanée, **urgence impérieuse** imprévisible et non imputable au maître d'ouvrage, cérémonies officielles, prestations supplémentaires ≤ **10 %**.
- **Urgence** : se limite strictement aux besoins immédiats ; l'urgence créée par l'administration elle-même ne compte pas.
- **Bons de commande** (article 91) : **500 000 DH TTC** par an, par nature et par ordonnateur ; liste de l'annexe 4 ; avis de **48 heures** sur le portail ; l'**offre la moins disante** l'emporte.
- **Fractionnement** pour rester sous le plafond : irrégulier.
- **Dématérialisation** : portail géré par la **Trésorerie générale du Royaume** (article 134), dépôt électronique (article 135), base de données des entreprises (article 137), enchères électroniques inversées pour les fournitures (article 138).
`,
    exercices: md`
### Exercice 2 — Une urgence ?

Une commune n'a pas lancé à temps l'appel d'offres pour le transport scolaire de la rentrée de septembre. Le 1er septembre, elle conclut un marché négocié sans publicité en invoquant l'urgence impérieuse. Est-ce régulier ?

<details><summary>Voir le corrigé</summary>

Non. L'urgence impérieuse (article 89-II, 6°) suppose des circonstances **imprévisibles** pour le maître d'ouvrage et **non imputables** à son fait (séisme, inondation, épidémie). La rentrée scolaire est prévisible et le retard est imputable à la commune. Le marché est irrégulier : il aurait fallu programmer l'appel d'offres. Un concurrent peut réclamer pour vice de procédure (article 163), et l'ordonnateur engage sa responsabilité devant les juridictions financières.

</details>

### Exercice 3 — Les bons de commande d'une direction provinciale

Une direction provinciale achète dans l'année des fournitures de bureau : 180 000 DH TTC en mars, 190 000 DH en juin et 170 000 DH en octobre, par bons de commande. Analysez.

<details><summary>Voir le corrigé</summary>

Le plafond de **500 000 DH TTC** s'apprécie **par année budgétaire**, par prestations de **même nature** et par ordonnateur (article 91). Total : 540 000 DH, au-delà du plafond. Le dernier bon est irrégulier : c'est un **fractionnement**. Il fallait passer un marché (par exemple un marché-cadre de fournitures de bureau) par appel d'offres. Chaque bon devait aussi être précédé d'un avis de 48 heures sur le portail.

</details>
`,
    qcm: [
      { q: "Dans la procédure négociée, on ne peut jamais négocier :", choix: ["Les conditions d'exécution","Le prix","Les délais","L'objet et la consistance du marché"], bonne: 3, explication: "Article 87 du décret." },
      { q: "Après un appel d'offres infructueux, l'avis de procédure négociée doit être publié dans :", choix: ["L'année","Les 10 jours","Les 21 jours","Les 60 jours"], bonne: 2, explication: "Sans modifier les conditions initiales (article 89-I)." },
      { q: "La procédure négociée avec publicité exige un délai de publicité d'au moins :", choix: ["5 jours","10 jours","21 jours","48 heures"], bonne: 1, explication: "Article 88 : portail et un journal national au moins." },
      { q: "Lequel est un cas d'urgence impérieuse ?", choix: ["Un séisme qui détruit des routes","Une rentrée scolaire","La fin d'un exercice budgétaire","Un retard dans la préparation du budget"], bonne: 0, explication: "Circonstance imprévisible et non imputable au maître d'ouvrage." },
      { q: "Les prestations supplémentaires confiées sans publicité au titulaire ne dépassent pas :", choix: ["10 %","25 %","50 %","5 %"], bonne: 0, explication: "Du montant du marché initial (89-II, 9°)." },
      { q: "Le plafond des bons de commande est de :", choix: ["1 000 000 DH HT","5 000 000 DH HT","200 000 DH TTC","500 000 DH TTC"], bonne: 3, explication: "Relevé de 200 000 à 500 000 DH par le décret de 2023." },
      { q: "Ce plafond s'apprécie :", choix: ["Par mois","Par bon","Par an, par nature de prestations et par ordonnateur","Par fournisseur"], bonne: 2, explication: "Le fractionnement est irrégulier." },
      { q: "Le bon de commande est attribué :", choix: ["Au plus proche du prix de référence","À l'offre la moins disante","Par tirage au sort","Au fournisseur habituel"], bonne: 1, explication: "Après un avis de 48 heures sur le portail." },
      { q: "Le portail des marchés publics est géré par :", choix: ["Le Secrétariat général du gouvernement","La Trésorerie générale du Royaume","La Cour des comptes","Le ministère de l'Intérieur"], bonne: 1, explication: "Article 134 du décret." },
      { q: "Les enchères électroniques inversées concernent :", choix: ["Les marchés de fournitures bien définies","Les études","Les concours d'architecture","Les marchés de travaux"], bonne: 0, explication: "Article 138 : avis publié 10 jours au moins avant." },
    ],
  },
  6: {
    titre: "Approbation, préférence nationale, PME et recours",
    description: "Approbation du marché public, délai d'attente de 15 jours, préférence nationale de 15 %, réserve de 30 % aux PME, sous-traitance et réclamations à la CNCP.",
    resume: md`
## L'essentiel — Approbation, préférence nationale, PME et recours

- **Approbation** (article 142) : le marché n'est **valable** qu'après approbation par l'autorité compétente ; aucune exécution avant.
- **Délai d'attente** : **15 jours** après la fin des travaux de la commission ; prolongé de **15 jours** si un concurrent conteste son élimination devant l'autorité ou la CNCP.
- **Notification** (article 143) : dans les **60 jours** de l'ouverture des plis ; prorogation de l'offre de **30 jours** au plus ; sinon annulation et mainlevée du cautionnement en 48 heures.
- **Préférence nationale** (article 147) : ajustement de **15 %** de l'offre étrangère, pour le classement seulement ; pas pour un groupement dont la part marocaine atteint **30 %**.
- **PME** (article 148) : **30 %** du montant prévisionnel annuel réservé aux TPE, PME, jeunes entreprises innovantes, coopératives et auto-entrepreneurs ; main-d'œuvre locale jusqu'à **20 %** (article 149).
- **Groupements** (article 150) : conjoint (parties distinctes, mandataire solidaire) ou solidaire (tous engagés pour le tout).
- **Sous-traitance** (article 151) : **50 %** au plus du montant TTC, jamais la partie principale ; récusation dans les 15 jours ; le titulaire reste seul responsable.
- **Réclamations** (articles 163 et 164) : maître d'ouvrage (réponse en 5 jours), autorité supérieure (saisie en 5 jours, suspension ≤ 10 jours), **CNCP** saisie directement.
- **Contrôle** : rapport d'achèvement au-delà de 1 000 000 DH TTC ; audit obligatoire au-delà de 3 000 000 DH TTC (article 159) ; exclusion pour fraude ou corruption (article 152).
`,
    exercices: md`
### Exercice 2 — Préférence nationale et groupement

Prix de référence : 6 000 000 DH. Offres : groupement maroco-turc (part marocaine 35 %) 5 900 000 DH ; société marocaine Rif Bâtiment 5 700 000 DH. Le groupement subit-il l'ajustement de 15 % ? Quelle offre est retenue ?

<details><summary>Voir le corrigé</summary>

La préférence nationale ne s'applique pas à un **groupement** dont les membres installés au Maroc détiennent une part **égale ou supérieure à 30 %** (article 147) : ici 35 %. Pas d'ajustement. L'offre la plus proche du prix de référence **par défaut** est celle du groupement (écart de 100 000 DH contre 300 000 DH) : elle est retenue.

</details>

### Exercice 3 — Les délais de la réclamation

Les résultats d'un appel d'offres sont publiés sur le portail le 12 mai 2026. Le 20 mai, un concurrent découvre qu'un membre de la commission est l'associé de l'attributaire et réclame auprès du maître d'ouvrage. Sa réclamation est-elle recevable ? Que peut-il faire d'autre ?

<details><summary>Voir le corrigé</summary>

Le grief est un **conflit d'intérêts** (article 163, c). La réclamation devait être présentée au plus tard le **cinquième jour** suivant la publication des résultats, soit le **17 mai 2026**. Déposée le 20 mai, elle est **tardive** devant le maître d'ouvrage. Le concurrent peut toutefois saisir **directement la CNCP** (article 164), alerter l'autorité de contrôle, et le juge administratif reste compétent pour les actes détachables du contrat. Le membre concerné aurait dû se retirer (article 162).

</details>
`,
    qcm: [
      { q: "Un marché de l'État devient valable :", choix: ["À la réception provisoire","À la signature de l'attributaire","À l'ouverture des plis","Après son approbation par l'autorité compétente"], bonne: 3, explication: "Article 142 du décret." },
      { q: "Le délai d'attente avant l'approbation est de :", choix: ["5 jours","10 jours","15 jours","30 jours"], bonne: 2, explication: "Il laisse aux concurrents le temps de réclamer." },
      { q: "L'approbation doit être notifiée dans un délai maximal de :", choix: ["21 jours","30 jours","60 jours","90 jours"], bonne: 2, explication: "À compter de l'ouverture des plis (article 143)." },
      { q: "La préférence nationale consiste en un ajustement de :", choix: ["10 %","15 %","30 %","5 %"], bonne: 1, explication: "Article 147, pour le classement des offres." },
      { q: "La préférence nationale ne s'applique pas à un groupement dont la part marocaine est d'au moins :", choix: ["30 %","50 %","10 %","20 %"], bonne: 0, explication: "Part indiquée dans l'acte d'engagement." },
      { q: "Quelle part du montant prévisionnel annuel est réservée aux petites entreprises ?", choix: ["50 %","10 %","20 %","30 %"], bonne: 3, explication: "Article 148 : TPE, PME, coopératives, auto-entrepreneurs." },
      { q: "La sous-traitance ne peut pas dépasser :", choix: ["70 % du marché","20 % du marché","30 % du marché","50 % du marché"], bonne: 3, explication: "Et jamais la partie principale (article 151)." },
      { q: "Face au maître d'ouvrage, le sous-traitant :", choix: ["Remplace le titulaire","Est cotitulaire du marché","N'a aucun lien juridique ; le titulaire reste responsable","Est payé en priorité"], bonne: 2, explication: "Article 151 du décret." },
      { q: "Le maître d'ouvrage répond à une réclamation dans un délai de :", choix: ["48 heures","5 jours","15 jours","30 jours"], bonne: 1, explication: "Article 163 du décret." },
      { q: "La CNCP peut être saisie :", choix: ["Directement par tout concurrent","Seulement par l'administration","Seulement après la réception","Seulement après le juge"], bonne: 0, explication: "Article 164, en informant le maître d'ouvrage." },
    ],
  },
  7: {
    titre: "L'exécution du marché de travaux et son paiement",
    description: "Exécution d'un marché de travaux au Maroc (CCAG-T) : cautionnement de 3 %, retenue de garantie, pénalités, résiliation, réceptions et intérêts moratoires.",
    resume: md`
## L'essentiel — L'exécution du marché de travaux et son paiement

- **Textes** : CCAG-Travaux (décret 2-14-394, en vigueur le 1er octobre 2016), CPS du marché, décret 2-16-344 sur les délais de paiement.
- **Ordre de service** : instruction écrite du maître d'ouvrage ; l'ordre de commencer fait courir le délai d'exécution.
- **Cautionnement définitif** (article 15) : **3 %** du montant initial, constitué dans les **20 jours** de la notification de l'approbation, gardé jusqu'à la réception définitive.
- **Retenue de garantie** (article 64) : **1/10** de chaque acompte, plafonnée à **7 %** ; remplaçable par une caution bancaire.
- **Travaux supplémentaires** (article 55) : imprévus, complémentaires, ≤ **10 %** du montant initial, par avenant ; augmentation dans la masse ≤ **10 %** cumulée (article 57) ; diminution > **25 %** : indemnité (article 58).
- **Pénalités** (article 65) : **1/1000** par jour calendaire, sans déduire les jours fériés ; plafond **8 %**, puis résiliation possible.
- **Mesures coercitives** (article 79) : mise en demeure d'au moins **15 jours** ; décision dans les **30 jours** : résiliation, exécution directe, exclusion.
- **Réceptions** : provisoire (transfert de propriété et des risques, article 73) ; garantie de **12 mois** (article 75) ; définitive (fin du marché, article 76).
- **Paiement** : **60 jours** après le service fait (45 + 15) ; au-delà, **intérêts moratoires** de plein droit : montant × jours × taux / 365, taux = bons du Trésor à 3 mois + 1 point.
`,
    exercices: md`
### Exercice 2 — Le plafond des pénalités

Un marché de travaux de 2 500 000 DH TTC, sans avenant, devait s'achever le 31 mars 2026. Le titulaire n'a toujours pas terminé le 20 juin 2026. Calculez les pénalités au 20 juin. Le maître d'ouvrage peut-il résilier ?

<details><summary>Voir le corrigé</summary>

Retard du 1er avril au 20 juin : 30 + 31 + 20 = **81 jours** calendaires. Pénalité journalière : 2 500 000 / 1 000 = 2 500 DH. Total théorique : 81 × 2 500 = 202 500 DH. Plafond : 8 % × 2 500 000 = **200 000 DH**, atteint au 80e jour. Les pénalités sont donc limitées à **200 000 DH**. Le plafond étant atteint, l'autorité compétente **peut résilier** le marché selon l'article 79 : mise en demeure d'au moins 15 jours, puis décision dans les 30 jours (résiliation avec ou sans confiscation du cautionnement, ou nouveau marché aux frais et risques du titulaire).

</details>

### Exercice 3 — La retenue de garantie

Marché de 3 000 000 DH. Les acomptes successifs s'élèvent à 800 000, 900 000, 700 000 et 600 000 DH. Calculez la retenue sur chaque acompte. Quand sera-t-elle restituée ?

<details><summary>Voir le corrigé</summary>

Plafond : 7 % × 3 000 000 = **210 000 DH**. Retenues de 1/10 : 80 000 ; 90 000 (cumul 170 000) ; sur le troisième, 70 000 seraient dus mais seuls **40 000** sont prélevés pour atteindre le plafond de 210 000 ; **aucune** retenue sur le quatrième. La retenue est payée au titulaire à la date du procès-verbal de **réception définitive** (article 7 du décret n° 2-16-344) ; un retard ouvre droit à des intérêts moratoires.

</details>
`,
    qcm: [
      { q: "Le cautionnement définitif est égal à :", choix: ["3 % du montant initial","7 % du montant initial","1 % du montant initial","2 % de l'estimation"], bonne: 0, explication: "Article 15 du CCAG-Travaux, sauf CPS contraire." },
      { q: "Le cautionnement définitif est constitué dans les :", choix: ["30 jours","60 jours","10 jours","20 jours"], bonne: 3, explication: "À compter de la notification de l'approbation." },
      { q: "La retenue de garantie est plafonnée à :", choix: ["3 %","5 %","7 %","10 %"], bonne: 2, explication: "Du montant initial augmenté des avenants (article 64)." },
      { q: "Les travaux supplémentaires ne peuvent pas dépasser :", choix: ["5 % du montant initial","10 % du montant initial","25 % du montant initial","50 % du montant initial"], bonne: 1, explication: "Article 55 du CCAG-Travaux, par avenant." },
      { q: "Le titulaire a droit à une indemnité si la diminution de la masse des travaux dépasse :", choix: ["20 %","25 %","50 %","10 %"], bonne: 1, explication: "Pour le préjudice au-delà de 25 % (article 58)." },
      { q: "Le taux des pénalités de retard, sauf CPS contraire, est de :", choix: ["1/1000 par jour","1 % par mois","8 % par jour","1/100 par jour"], bonne: 0, explication: "Article 65 du CCAG-Travaux." },
      { q: "Pour le calcul des pénalités, les jours fériés :", choix: ["Comptent double","Suspendent le délai","Sont déduits","Ne sont pas déduits"], bonne: 3, explication: "On compte les jours calendaires." },
      { q: "La mise en demeure laisse au titulaire un délai d'au moins :", choix: ["5 jours","10 jours","15 jours","30 jours"], bonne: 2, explication: "Sauf urgence (article 79)." },
      { q: "Le transfert de propriété des ouvrages a lieu à :", choix: ["Le dernier paiement","L'ordre de service de commencer","La réception provisoire","La réception définitive"], bonne: 2, explication: "Article 73 du CCAG-Travaux." },
      { q: "Le délai global de paiement est de :", choix: ["45 jours","60 jours","90 jours","30 jours"], bonne: 1, explication: "45 jours d'ordonnancement et 15 jours de paiement (décret n° 2-16-344)." },
    ],
  },
};

export default chapitres;
