// Contrats spéciaux (Droit S6) — compléments par chapitre : description SEO, résumé, exercices 2 et 3, QCM.
const md = String.raw;

const chapitres = {
  1: {
    titre: "Les contrats spéciaux : notion, sources et qualification",
    description: "Contrats nommés et innommés, livre II du DOC, lois spéciales (31-08, 39-08, 67-12), articulation droit commun et droit spécial, méthode de qualification.",
    resume: md`
## L'essentiel — Notion, sources et qualification

- **Contrat spécial (nommé)** : contrat qui porte un nom dans la loi et dont le régime propre complète ou écarte les règles générales (vente, louage, dépôt, prêt, mandat, cautionnement).
- **Contrat innommé** : valable (article 230 du DOC), soumis au droit commun et aux clauses ; le juge l'assimile souvent au contrat nommé le plus proche.
- **Sources** : livre II du DOC (à partir de l'article 478) et lois spéciales : 44-00 et 107-12 (VEFA), 21-18 (réserve de propriété), 31-08 (consommateur), 39-08 (droits réels), 67-12 (baux d'habitation), 49-16 (baux commerciaux).
- **Articulation** : le spécial déroge au général ; le droit commun s'applique à tout ce que le texte spécial ne règle pas (dol, erreur, capacité).
- **Familles** : contrats translatifs (vente, échange, prêt de consommation), de jouissance (bail, commodat), de service (entreprise, dépôt, mandat), de garantie et de règlement (cautionnement, transaction).
- **Qualification** : le juge n'est pas lié par le nom donné par les parties ; il cherche la prestation caractéristique.
- **Requalifications du DOC** : réméré-garantie → nantissement (600) ; dépôt avec usage → prêt de consommation (782) ; artisan qui fournit la matière → louage d'ouvrage (760).
- **Contrats mixtes** : méthode de l'accessoire ou méthode distributive.
- **Méthode du cas pratique** : qualifier, énoncer la règle, appliquer en calculant, conclure.
`,
    exercices: md`
### Exercice 2 — Vrai ou faux justifié

1) Un contrat que la loi ne nomme pas est nul. 2) Le délai de 365 jours de l'article 573 écarte la prescription de quinze ans pour les vices d'un immeuble. 3) Une « location » gratuite d'un appartement est un bail. 4) Le dol dans une vente est réglé par les articles propres à la vente. 5) Une vente au consommateur peut relever de délais différents de ceux du DOC.

<details><summary>Voir le corrigé</summary>

1) **Faux** : un contrat innommé valablement formé a force obligatoire (article 230). 2) **Vrai** : le texte spécial l'emporte sur l'article 387. 3) **Faux** : sans loyer, c'est un commodat (article 830). 4) **Faux** : la vente ne règle pas le dol ; on applique le droit commun (articles 39 et 52). 5) **Vrai** : l'article 65 de la loi 31-08 fixe deux ans pour un immeuble et un an pour un meuble.

</details>

### Exercice 3 — Le contrat de « gestion locative »

Une agence de Marrakech propose à des propriétaires un contrat par lequel elle cherche des locataires, signe les baux en leur nom, encaisse les loyers, fait réaliser les petites réparations et garde les clés. Qualifiez ce contrat et indiquez la méthode de qualification la plus adaptée.

<details><summary>Voir le corrigé</summary>

L'agence accomplit principalement des **actes juridiques** pour le compte des propriétaires (signer des baux, encaisser) : la prestation caractéristique est un **mandat** (article 879), rémunéré puisque l'agence est professionnelle (article 888). Les petites réparations (actes matériels) et la garde des clés sont **accessoires** : on peut appliquer la méthode de l'accessoire et soumettre l'ensemble au mandat. Si l'agence s'engageait à réaliser elle-même de gros travaux distincts, la méthode distributive conduirait à appliquer à ces travaux les règles du louage d'ouvrage (article 723).

</details>
`,
    qcm: [
      { q: "Le livre deuxième du DOC, consacré aux contrats déterminés, commence par :", choix: ["Le louage", "La vente", "Le mandat", "La société"], bonne: 1, explication: "L'article 478 définit la vente." },
      { q: "Un contrat innommé est :", choix: ["Nul faute de base légale", "Valable et soumis au droit commun des obligations", "Toujours requalifié en vente", "Valable seulement entre commerçants"], bonne: 1, explication: "L'article 230 donne force obligatoire aux conventions valablement formées." },
      { q: "Lorsqu'un texte spécial et le droit commun se contredisent :", choix: ["Le droit commun l'emporte", "Le texte le plus ancien l'emporte", "Le texte spécial l'emporte", "Le juge choisit librement"], bonne: 2, explication: "Les règles spéciales dérogent aux règles générales." },
      { q: "La vente d'immeuble en l'état futur d'achèvement est régie par :", choix: ["La loi 49-16", "Les articles 618-1 à 618-20 du DOC issus des lois 44-00 et 107-12", "La loi 67-12", "Le Code de commerce"], bonne: 1, explication: "La loi 44-00 a inséré cette section dans le DOC, refondue par la loi 107-12." },
      { q: "Une vente à réméré qui garantit en réalité un prêt est traitée comme :", choix: ["Une donation", "Un nantissement (gage ou hypothèque)", "Un bail", "Une vente ordinaire"], bonne: 1, explication: "Article 600 du DOC." },
      { q: "Le dépôt de choses fongibles avec autorisation d'en faire usage est régi par les règles :", choix: ["Du commodat", "Du prêt de consommation", "Du mandat", "Du bail"], bonne: 1, explication: "Article 782 du DOC." },
      { q: "Le contrat par lequel un artisan fabrique un meuble avec son propre bois est :", choix: ["Une vente", "Un louage d'ouvrage", "Un dépôt", "Un mandat"], bonne: 1, explication: "Article 760 du DOC." },
      { q: "Pour qualifier un contrat, on recherche d'abord :", choix: ["Le titre donné par les parties", "La prestation caractéristique", "Le montant du prix", "La nationalité des parties"], bonne: 1, explication: "Le juge n'est pas lié par la dénomination choisie par les parties." },
      { q: "Le dépôt est un contrat :", choix: ["Solennel", "Réel, parfait par la remise de la chose", "Purement consensuel", "Toujours rémunéré"], bonne: 1, explication: "Article 787 du DOC." },
      { q: "Dans une vente à un consommateur, le délai pour agir contre un vice d'un bien meuble est de :", choix: ["7 jours", "30 jours", "1 an après la livraison", "15 ans"], bonne: 2, explication: "Article 65 de la loi 31-08." },
    ],
  },
  2: {
    titre: "La vente : définition, formation et transfert de propriété",
    description: "Vente (articles 478 à 497 du DOC) : chose, prix déterminé, chose d'autrui, forme des ventes immobilières (loi 39-08), transfert de propriété et risques.",
    resume: md`
## L'essentiel — Définition, formation et transfert de propriété

- **Vente (article 478)** : transfert de la propriété d'une chose ou d'un droit contre un prix en argent ; contre une autre chose, c'est un échange (619).
- **Incapacités spéciales** : tuteurs, administrateurs, syndics (480), courtiers et experts (481), personnes interposées (482) ; vente en dernière maladie à un héritier soumise à l'accord des autres héritiers (479, 344).
- **Chose** : de genre si suffisamment déterminée (486) ; vente en bloc parfaite sans pesage (490) ; colonne d'air (483).
- **Chose d'autrui (485)** : valable si le propriétaire ratifie ou si le vendeur l'acquiert ; sinon résolution au profit de l'acheteur.
- **Prix déterminé (487)** : pas de fixation par un tiers ; référence possible à une mercuriale ou au prix moyen du marché.
- **Lésion** : pas de rescision entre majeurs sauf dol (55) ; possible pour un mineur ou un incapable au-delà du tiers (56).
- **Formation consensuelle (488)** ; immeubles : écrit à date certaine (489) et, à peine de nullité, acte authentique ou acte d'un avocat agréé près la Cour de cassation (loi 39-08, art. 4).
- **Transfert solo consensu (491)** ; limites : choses de genre (individualisation), immeuble immatriculé (inscription), réserve de propriété, VEFA.
- **Risques (493)** : à l'acheteur dès la perfection ; au vendeur pour les ventes au compte, à la mesure, à l'essai, sur description avant agrément (494) et pour les fruits avant maturité (497).
`,
    exercices: md`
### Exercice 2 — Le prix « fixé par l'expert »

Hassan vend à Rkia son fonds d'oliviers à Ouazzane « au prix que fixera l'expert désigné par la chambre d'agriculture ». Rkia se rétracte avant l'expertise. La vente était-elle formée ?

<details><summary>Voir le corrigé</summary>

Le prix doit être **déterminé** ; l'article 487 interdit d'en remettre la détermination à un tiers. Au moment de l'accord, aucun prix n'était fixé ni déterminable par une mercuriale ou un prix de marché. La vente n'était donc **pas parfaite** (article 488 : accord sur la chose et sur le prix) : Rkia peut se rétracter. Au surplus, s'agissant d'un immeuble, il fallait un acte dans la forme de l'article 4 de la loi 39-08.

</details>

### Exercice 3 — La vente consentie pendant la dernière maladie

Atteint d'une maladie dont il meurt trois mois plus tard, M. Alaoui vend à l'un de ses fils, pour 200 000 dirhams, un terrain qui en vaut 900 000. Les autres héritiers contestent. Quel est le régime applicable ?

<details><summary>Voir le corrigé</summary>

La vente faite pendant la **dernière maladie** à un **successible** dans l'intention de le favoriser (prix très inférieur à la valeur) est régie par l'article 344, sur renvoi de l'article 479 : elle n'est valable que si les **autres héritiers la ratifient**. Ici, ils contestent : la vente ne peut leur être imposée. Si l'acheteur avait été un tiers non héritier, l'article 345 aurait limité l'avantage au tiers de la succession nette.

</details>
`,
    qcm: [
      { q: "Selon l'article 478 du DOC, la vente transfère :", choix: ["La jouissance d'une chose", "La propriété d'une chose ou d'un droit contre un prix", "La détention d'une chose", "Un pouvoir de représentation"], bonne: 1, explication: "C'est le transfert de propriété qui distingue la vente du bail et du dépôt." },
      { q: "En droit marocain, la vente de la chose d'autrui est :", choix: ["Toujours nulle", "Valable si le propriétaire ratifie ou si le vendeur acquiert ensuite la chose", "Valable seulement entre commerçants", "Un délit civil sans effet contractuel"], bonne: 1, explication: "Article 485 du DOC." },
      { q: "Le prix de vente laissé à l'arbitrage d'un tiers :", choix: ["Est valable", "Est interdit par l'article 487", "Est valable si le tiers est notaire", "Rend la vente aléatoire"], bonne: 1, explication: "Le prix doit être déterminé ; on peut se référer à une mercuriale." },
      { q: "La lésion entre majeurs permet la rescision :", choix: ["Toujours", "Si elle dépasse le quart", "Seulement si elle est causée par le dol de l'autre partie", "Jamais, même en cas de dol"], bonne: 2, explication: "Article 55 du DOC." },
      { q: "Les actes de transfert de propriété immobilière doivent être dressés, à peine de nullité :", choix: ["Par tout écrit légalisé à la commune", "Par acte authentique ou par acte à date certaine d'un avocat agréé près la Cour de cassation", "Oralement devant deux témoins", "Par simple courrier électronique"], bonne: 1, explication: "Article 4 de la loi 39-08." },
      { q: "Selon l'article 491, l'acheteur devient propriétaire :", choix: ["À la livraison", "Au paiement complet", "Dès que le contrat est parfait par le consentement", "À l'enregistrement fiscal"], bonne: 2, explication: "Sous réserve des règles propres aux immeubles immatriculés." },
      { q: "Dans une vente parfaite d'un corps certain non encore livré, la perte fortuite est supportée par :", choix: ["Le vendeur", "L'acheteur", "Les deux à parts égales", "L'assureur obligatoirement"], bonne: 1, explication: "Article 493, sauf convention contraire." },
      { q: "Dans une vente à l'essai, avant agrément de l'acheteur, les risques sont :", choix: ["À l'acheteur", "Au vendeur", "Partagés", "Au transporteur"], bonne: 1, explication: "Article 494 du DOC." },
      { q: "La vente en bloc est parfaite :", choix: ["Après le pesage", "Dès l'accord sur l'objet et le prix", "À la livraison", "Au paiement"], bonne: 1, explication: "Article 490 du DOC." },
      { q: "Pour un immeuble immatriculé, le transfert de propriété à l'égard de tous résulte :", choix: ["De la remise des clés", "De l'inscription sur le titre foncier", "Du paiement du prix", "De la signature d'un compromis"], bonne: 1, explication: "Régime de l'immatriculation foncière, étudié en droit foncier." },
    ],
  },
  3: {
    titre: "Les obligations du vendeur et de l'acheteur",
    description: "Délivrance, garantie d'éviction, vices cachés (avis de 7 jours, délais de 365 et 30 jours, loi 31-08), paiement du prix et clause résolutoire.",
    resume: md`
## L'essentiel — Obligations du vendeur et de l'acheteur

- **Vendeur (498)** : délivrer et garantir ; **acheteur (576)** : payer le prix et prendre livraison.
- **Délivrance (499-500)** : dessaisissement qui met l'acheteur en mesure de prendre possession (clés, tradition, titres) ; avec les accessoires (518-519) ; au lieu où se trouvait la chose (502) ; retenue possible tant que le prix n'est pas offert (504).
- **Garantie due de plein droit (532)**, même si le vendeur est de bonne foi.
- **Éviction (534)** : fait personnel du vendeur et droits des tiers existant à la vente ; dénonciation obligatoire (537) ; restitution du prix, frais, dépens et dommages (538) ; éviction partielle (535, 542).
- **Clause de non-garantie (544)** : n'exonère que des dommages-intérêts, jamais de la restitution du prix ; sans effet en cas de fait personnel ou de dol.
- **Vices (549)** : défaut qui diminue sensiblement la valeur ou l'usage ; caché (569) et antérieur (552) ; avis dans les 7 jours pour un meuble (553).
- **Option (556)** : résolution ou conservation sans réduction de prix ; diminution seulement dans les cas légaux (564) ; dommages si le vendeur connaissait le vice (présumé pour le professionnel).
- **Délais (573)** : 365 jours (immeuble), 30 jours (meuble) depuis la délivrance ; consommateur : 2 ans et 1 an (loi 31-08, art. 65) ; vendeur de mauvaise foi : ni délai ni clause opposable (574).
- **Défaut de paiement** : résolution (259), clause résolutoire de plein droit (581, 260), revendication des meubles dans les 15 jours (582) ; rétention du prix en cas de trouble (583).
`,
    exercices: md`
### Exercice 2 — L'éviction de la parcelle de Settat

Brahim achète une parcelle agricole de 4 hectares près de Settat pour 800 000 dirhams, avec clause « sans aucune garantie ». Un tiers obtient en justice la restitution d'un hectare dont il était propriétaire avant la vente. Brahim n'aurait pas acheté sans cet hectare, qui contenait le puits. Quels sont ses droits ?

<details><summary>Voir le corrigé</summary>

Il s'agit d'une **éviction partielle** fondée sur un droit antérieur à la vente. La partie évincée étant si importante que Brahim n'aurait pas acheté sans elle (le puits), il peut **résilier la vente pour le tout** et obtenir la restitution du prix total (articles 535 et 542). La clause de non-garantie n'exonère le vendeur que des **dommages-intérêts** : elle ne le dispense jamais de **restituer le prix** (article 544). Si le vendeur savait que l'hectare appartenait à autrui, il y a dol : la clause est alors sans effet et il doit aussi les dommages (article 544).

</details>

### Exercice 3 — La revendication des tissus

Le 2 mai, un grossiste de Derb Omar livre au comptant des rouleaux de tissu à un détaillant, qui ne paie pas. Le 25 mai, le grossiste veut récupérer les rouleaux encore dans la boutique. Le peut-il ?

<details><summary>Voir le corrigé</summary>

Le vendeur qui n'a pas accordé de délai peut **revendiquer** les meubles encore entre les mains de l'acheteur, mais l'action n'est **plus recevable après quinze jours** à compter de la remise (article 582). Livraison le 2 mai : le délai expirait le 17 mai. Le 25 mai, la revendication est tardive. Il reste au grossiste l'action en paiement et la **résolution** judiciaire pour inexécution (article 259), ou de plein droit si une clause résolutoire avait été stipulée (articles 581 et 260).

</details>
`,
    qcm: [
      { q: "Les deux obligations principales du vendeur sont :", choix: ["Payer et livrer", "Délivrer et garantir", "Garantir et assurer", "Délivrer et entretenir"], bonne: 1, explication: "Article 498 du DOC." },
      { q: "La garantie due par le vendeur :", choix: ["Doit être stipulée pour exister", "Est due de plein droit, même s'il est de bonne foi", "N'existe qu'entre commerçants", "Ne concerne que les immeubles"], bonne: 1, explication: "Article 532 du DOC." },
      { q: "Une clause de non-garantie d'éviction :", choix: ["Dispense de restituer le prix", "Dispense seulement des dommages-intérêts", "Est toujours nulle", "Transfère la garantie à l'acheteur"], bonne: 1, explication: "Article 544 : le prix est toujours restitué." },
      { q: "Pour un meuble, l'acheteur doit notifier le vice apparent à l'examen dans :", choix: ["24 heures", "7 jours de la réception", "30 jours", "Un an"], bonne: 1, explication: "Article 553 du DOC." },
      { q: "Entre particuliers, l'action pour vice caché d'un immeuble doit être intentée dans :", choix: ["30 jours", "365 jours après la délivrance", "2 ans", "15 ans"], bonne: 1, explication: "Article 573 du DOC." },
      { q: "L'acheteur qui garde la chose atteinte d'un vice rédhibitoire :", choix: ["Obtient toujours une réduction du prix", "N'a pas droit, en principe, à une diminution du prix", "Perd tout recours, même en dommages", "Doit payer un supplément"], bonne: 1, explication: "Article 556 ; la diminution n'existe que dans les cas légaux (564)." },
      { q: "Le vendeur de mauvaise foi qui a caché le vice :", choix: ["Peut opposer le délai de 30 jours", "Ne peut opposer ni les délais ni une clause limitative", "Est seulement tenu de réparer", "Est déchargé si l'acheteur n'a pas agi en 7 jours"], bonne: 1, explication: "Article 574 du DOC." },
      { q: "Dans une vente d'un immeuble par un promoteur à un consommateur, le délai de garantie des vices est de :", choix: ["365 jours", "2 ans après la livraison", "10 ans", "30 jours"], bonne: 1, explication: "Article 65 de la loi 31-08." },
      { q: "La revendication des meubles vendus au comptant et non payés est possible :", choix: ["Sans limite de temps", "Dans les quinze jours de leur remise", "Dans le mois", "Seulement en cas de faillite"], bonne: 1, explication: "Article 582 du DOC." },
      { q: "L'acheteur menacé d'éviction par un titre antérieur peut :", choix: ["Retenir le prix jusqu'à la cessation du trouble", "Annuler seul la vente", "Exiger le double du prix", "Revendre la chose au tiers"], bonne: 0, explication: "Article 583, sauf caution suffisante du vendeur." },
    ],
  },
  4: {
    titre: "Les ventes particulières et l'échange",
    description: "VEFA (lois 44-00 et 107-12) : réservation, contrat préliminaire, échéancier, prénotation, pénalités ; réserve de propriété, réméré et échange.",
    resume: md`
## L'essentiel — Ventes particulières et échange

- **VEFA (618-1)** : le vendeur s'engage à construire dans un délai et à transférer la propriété contre un prix payé par tranches ; régime impératif à peine de nullité (618-2).
- **Permis de construire** préalable à toute réservation et à tout contrat préliminaire (618-3 ter, 618-5) ; paiement antérieur au contrat nul (618-8).
- **Réservation** : facultative, 6 mois au plus non renouvelables, rétractation dans un mois et restitution sous 7 jours, fonds sur compte spécial (618-3 quater).
- **Contrat préliminaire** : acte authentique ou acte à date certaine d'un professionnel agréé (618-3) ; mentions obligatoires (618-3 bis) ; garantie d'achèvement ou de remboursement (618-9).
- **Échéancier maximal (618-6)** : 5 % réservation, 5 % préliminaire (10 % sans réservation), 10 % lancement, 60 % en trois phases, 20 % au contrat définitif.
- **Protections** : prénotation au-delà de 50 % payés (618-10) ; prolongation de 6 mois au plus (618-7) ; pénalité de 1 % par mois, plafonnée à 10 % par an, un mois après mise en demeure (618-12) ; résiliation sans indemnité et 20 % des sommes en cas de retard du vendeur (618-14).
- **Achèvement** : permis d'habiter ou certificat de conformité (618-15) ; transfert au contrat définitif ou à son inscription (618-20).
- **Réserve de propriété (618-21 à 618-26, loi 21-18)** : écrite, inscrite au registre électronique des sûretés mobilières ; restitution ordonnée en référé.
- **Réméré (585-600)** : trois ans au plus, délai de rigueur ; requalification en sûreté (600). **Vente à option (601)** : faculté de se départir, expresse.
- **Échange (619-625)** : règles de la vente applicables ; garanties réciproques (623) ; frais partagés (622).
`,
    exercices: md`
### Exercice 2 — L'acompte versé au salon de l'immobilier

Lors d'un salon de l'immobilier, Karima verse 50 000 dirhams à un promoteur contre un simple bon de réservation, alors que le permis de construire n'est pas encore délivré. Six mois plus tard, le projet est abandonné. Que peut-elle obtenir ?

<details><summary>Voir le corrigé</summary>

Le contrat de réservation conclu **avant l'obtention du permis de construire** est **nul** (article 618-3 ter), et tout paiement avant la signature d'un contrat de réservation ou préliminaire régulier est **nul et non avenu** (article 618-8). Karima a droit à la **restitution intégrale** des 50 000 dirhams. Le promoteur ne peut opposer aucune indemnité de résiliation, puisque le contrat n'a jamais été valable.

</details>

### Exercice 3 — Le réméré de cinq ans

Pour obtenir un prêt de 300 000 dirhams, Abdellah « vend » sa maison de Safi, qui vaut 1 200 000 dirhams, à Mostafa avec faculté de rachat pendant cinq ans ; il reste dans la maison et paie chaque mois 4 000 dirhams de « loyer ». Analysez l'opération.

<details><summary>Voir le corrigé</summary>

D'abord, la faculté de rachat ne peut excéder **trois ans** ; un délai plus long est réduit à ce terme (article 586). Ensuite, les indices montrent une **garantie de prêt** déguisée : prix quatre fois inférieur à la valeur, vendeur resté dans les lieux, « loyer » qui ressemble à des intérêts (4 000 × 12 = 48 000 dirhams par an, soit 16 % du prêt). L'article 600 permet de **requalifier** l'opération en sûreté (hypothèque) : Mostafa ne devient pas propriétaire et ne peut garder la maison si Abdellah rembourse ; à l'égard des tiers, l'acte ne vaut que s'il respecte les formes de l'hypothèque.

</details>
`,
    qcm: [
      { q: "La VEFA a été insérée dans le DOC par :", choix: ["La loi 31-08", "La loi 44-00, refondue par la loi 107-12", "La loi 67-12", "La loi 49-16"], bonne: 1, explication: "Articles 618-1 à 618-20." },
      { q: "Un contrat de réservation conclu avant le permis de construire est :", choix: ["Valable", "Nul", "Valable si l'acompte est faible", "Suspendu jusqu'au permis"], bonne: 1, explication: "Article 618-3 ter." },
      { q: "Le droit de rétractation de l'acquéreur après une réservation s'exerce dans :", choix: ["7 jours", "Un mois", "Trois mois", "Six mois"], bonne: 1, explication: "Article 618-3 quater ; restitution dans les 7 jours." },
      { q: "Au contrat préliminaire, s'il y a eu réservation, le vendeur peut exiger au plus :", choix: ["5 % du prix", "10 % du prix", "20 % du prix", "50 % du prix"], bonne: 0, explication: "Article 618-6 : 10 % seulement en l'absence de réservation." },
      { q: "L'acquéreur peut demander une prénotation lorsque ses avances dépassent :", choix: ["20 % du prix", "30 % du prix", "50 % du prix", "80 % du prix"], bonne: 2, explication: "Article 618-10." },
      { q: "La pénalité de retard en VEFA est de :", choix: ["0,5 % par mois sans plafond", "1 % par mois dans la limite de 10 % par an", "2 % par mois", "10 % par mois"], bonne: 1, explication: "Article 618-12, après un mois suivant la mise en demeure." },
      { q: "L'immeuble vendu en VEFA est réputé achevé :", choix: ["À la fin du gros œuvre", "À l'obtention du permis d'habiter ou du certificat de conformité", "À la remise des clés", "Au paiement complet"], bonne: 1, explication: "Article 618-15." },
      { q: "La clause de réserve de propriété est opposable aux tiers par :", choix: ["Sa seule signature", "L'inscription au registre national électronique des sûretés mobilières", "La légalisation à la commune", "Le dépôt au greffe du tribunal de commerce uniquement"], bonne: 1, explication: "Article 618-21." },
      { q: "La faculté de rachat dans une vente à réméré ne peut excéder :", choix: ["Un an", "Deux ans", "Trois ans", "Cinq ans"], bonne: 2, explication: "Article 586 du DOC." },
      { q: "Les règles de la vente s'appliquent à l'échange :", choix: ["Jamais", "Dans la mesure où le permet la nature de l'échange", "Seulement pour les immeubles", "Seulement pour le prix"], bonne: 1, explication: "Article 625 du DOC." },
    ],
  },
  5: {
    titre: "Le louage de choses et le bail d'habitation",
    description: "Bail (DOC, articles 626 à 722) : obligations du bailleur et du preneur, sous-location, vente de la chose louée ; bail d'habitation (lois 67-12 et 07-03).",
    resume: md`
## L'essentiel — Louage de choses et bail d'habitation

- **Louage de choses (627)** : cession de la jouissance d'une chose pour un temps contre un prix ; consensuel (628), sans transfert de propriété.
- **Forme (629)** : écrit pour les baux d'immeubles de plus d'un an ; à défaut, durée indéterminée ; enregistrement pour l'opposabilité aux tiers.
- **Bailleur (635)** : délivrer, entretenir (638) et garantir la jouissance paisible et les défauts (643), y compris contre les troubles de ses autres locataires (644).
- **Preneur (663)** : payer le loyer (664), user de la chose selon sa destination, faire les seules réparations locatives (639), restituer selon l'état des lieux (676) ; pas de droit de rétention (681).
- **Perte fortuite (659)** : résolution sans indemnité, loyer au prorata de la jouissance ; clause contraire sans effet.
- **Résolution pour faute du preneur (692)** : changement de destination, négligence grave, loyer impayé.
- **Sous-location et cession** permises sauf interdiction (668) ; le preneur reste garant (670) ; la résolution du bail principal entraîne celle des sous-locations (699).
- **Fin** : de plein droit au terme (687), tacite reconduction si le preneur reste (689) ; pas de reprise pour habiter sous le DOC (693) ; le décès ne résout pas le bail (698).
- **Vente de l'immeuble (694)** : l'acquéreur est tenu des baux à date certaine antérieure ; sinon congé selon l'usage (695).
- **Loi 67-12** (habitation et usage professionnel) : écrit, état des lieux, garantie de deux mois au plus ; **loi 07-03** : révision après trois ans, 8 % (habitation), 10 % (autres) ; **loi 49-16** pour le bail commercial.
`,
    exercices: md`
### Exercice 2 — Le local transformé en atelier

Mme Chraïbi a loué à Ismaïl un appartement à usage d'habitation à Agadir. Elle découvre qu'Ismaïl y a installé un atelier de soudure, qui noircit les murs et inquiète les voisins. Que peut-elle faire ?

<details><summary>Voir le corrigé</summary>

Le preneur doit user de la chose suivant la destination fixée par le contrat (article 663). L'emploi de la chose louée à un autre usage et la négligence causant un dommage notable sont des causes de **résolution** au profit du bailleur, avec dommages-intérêts (article 692). Mme Chraïbi peut donc demander en justice la résolution du bail et la réparation des dégradations, en s'appuyant sur l'état des lieux d'entrée (article 676) et sur la procédure prévue par la loi 67-12 pour les locaux d'habitation.

</details>

### Exercice 3 — La hausse du loyer

Un bail d'habitation signé le 1er mars 2024 prévoit un loyer de 4 500 dirhams. Le 1er avril 2026, le bailleur réclame 5 000 dirhams. Est-ce possible ? Quel serait le maximum en mars 2027 ?

<details><summary>Voir le corrigé</summary>

La révision du loyer d'un local d'habitation relève de la **loi 07-03** : elle ne peut intervenir qu'après **trois ans** à compter de la conclusion du bail (ou de la dernière révision), et la hausse est plafonnée à **8 %**. Le 1er avril 2026, trois ans ne se sont pas écoulés : la demande est **prématurée**. À partir du 1er mars 2027, la hausse maximale serait de 4 500 × 8 % = 360 dirhams, soit un loyer de **4 860 dirhams** au plus ; les 5 000 dirhams demandés dépassent ce plafond.

</details>
`,
    qcm: [
      { q: "Le louage de choses est défini à l'article :", choix: ["478", "627", "723", "879"], bonne: 1, explication: "Cession de la jouissance d'une chose contre un prix." },
      { q: "Un bail d'immeuble de plus d'un an conclu oralement est :", choix: ["Nul", "Réputé fait pour une durée indéterminée", "Réputé fait pour un an", "Réputé fait pour trois ans"], bonne: 1, explication: "Article 629 du DOC." },
      { q: "Les réparations locatives sont à la charge du preneur :", choix: ["Toujours", "Si le contrat ou l'usage l'en charge", "Jamais", "Seulement pour les baux commerciaux"], bonne: 1, explication: "Article 639 du DOC." },
      { q: "Le bailleur répond des troubles causés par ses autres locataires :", choix: ["Non, jamais", "Oui, selon l'article 644", "Seulement s'il les a autorisés par écrit", "Seulement dans les baux ruraux"], bonne: 1, explication: "Il répond aussi des faits de jouissance de ses autres locataires." },
      { q: "Sous le DOC, si le contrat est muet, le preneur peut sous-louer :", choix: ["Non", "Oui, sauf interdiction expresse ou tirée de la nature de la chose", "Seulement avec l'accord écrit du bailleur", "Seulement pour moins d'un mois"], bonne: 1, explication: "Article 668 du DOC." },
      { q: "En cas de perte fortuite rendant le logement inhabitable :", choix: ["Le preneur doit tous les loyers jusqu'au terme", "Le bail est résolu sans indemnité, loyer au prorata", "Le bailleur doit des dommages-intérêts", "Le bail est suspendu jusqu'à la reconstruction"], bonne: 1, explication: "Article 659 du DOC." },
      { q: "La vente de l'immeuble loué :", choix: ["Met fin au bail", "Ne résout pas le bail à date certaine antérieure", "Oblige le preneur à racheter", "Double le loyer"], bonne: 1, explication: "Article 694 du DOC." },
      { q: "Le preneur peut-il garder les lieux jusqu'au remboursement de ses dépenses ?", choix: ["Oui, toujours", "Non, il n'a pas de droit de rétention", "Oui, si les dépenses dépassent un mois de loyer", "Oui, avec l'accord du juge des référés"], bonne: 1, explication: "Article 681 du DOC." },
      { q: "Le dépôt de garantie d'un bail d'habitation est plafonné, selon la loi 67-12, à :", choix: ["Un mois de loyer", "Deux mois de loyer", "Trois mois de loyer", "Six mois de loyer"], bonne: 1, explication: "Plafond fixé par la loi 67-12." },
      { q: "Le renouvellement d'un bail commercial relève de :", choix: ["La loi 67-12", "La loi 49-16", "La loi 07-03 seulement", "L'article 629 du DOC"], bonne: 1, explication: "Droit au renouvellement après deux ans de jouissance (article 4 de la loi 49-16)." },
    ],
  },
  6: {
    titre: "Le contrat d'entreprise, le dépôt et le prêt",
    description: "Louage d'ouvrage, garantie des vices, résiliation par le maître, responsabilité de l'article 769, dépôt gratuit ou salarié, commodat, prêt et intérêts.",
    resume: md`
## L'essentiel — Entreprise, dépôt et prêt

- **Louage d'ouvrage (723, 759)** : exécuter un ouvrage déterminé contre un prix, sans subordination ; reste un louage d'ouvrage si l'artisan fournit la matière (760).
- **Entrepreneur** : exécuter selon les règles de l'art ; avertir des vices des matériaux ou du sol (765) ; garantir les vices (767, renvoi aux articles 549, 553, 556) ; clause d'exclusion nulle (772) ; pas de garantie si le défaut vient d'instructions formelles du maître malgré l'avis contraire (770).
- **Article 769** : architecte et entrepreneur répondent de l'écroulement total ou partiel ou du danger évident d'écroulement (matériaux, construction, sol) pendant **dix ans** depuis la réception (texte arabe ; la traduction française est contradictoire) ; action dans les **30 jours** du fait.
- **Maître de l'ouvrage** : payer ; forfait sans augmentation sauf dépenses qu'il a causées et autorisées (777) ; résiliation à tout moment avec indemnité (762).
- **Droit de rétention** de l'entrepreneur jusqu'au paiement (779).
- **Dépôt (781)** : garde d'un meuble à restituer en nature ; contrat réel (787) ; diligence de ses propres affaires (791) ; responsabilité pour faute, clause contraire sans effet (806) ; aggravée pour le dépositaire salarié ou professionnel (807).
- **Commodat (830)** : prêt gratuit à usage, restitution de la chose même ; meubles ou immeubles (832).
- **Prêt de consommation (856)** : restitution de choses équivalentes ; propriété transférée dès l'accord (861).
- **Intérêts** : nuls entre musulmans et cause de nullité du contrat (870) ; sinon dus seulement s'ils sont stipulés par écrit, présumés si une partie est commerçante (871) ; capitalisation semestrielle en matière commerciale (873).
`,
    exercices: md`
### Exercice 2 — La résiliation du chantier

Mme Lahlou a confié à une entreprise la rénovation de sa cuisine pour 80 000 dirhams. Les travaux commencés, elle résilie. L'entreprise a acheté pour 25 000 dirhams de matériaux spécifiques et escomptait une marge de 12 000 dirhams. Que doit Mme Lahlou ?

<details><summary>Voir le corrigé</summary>

Le maître de l'ouvrage peut **résilier** à tout moment, même après le début des travaux (article 762), à condition de payer la **valeur des matériaux préparés** (25 000 dirhams) et **tout ce que l'entreprise aurait gagné** (12 000 dirhams), soit **37 000 dirhams** (s'y ajoute la valeur des travaux déjà réalisés, s'ils n'ont pas été payés). Le juge peut **réduire** cette indemnité selon les circonstances, par exemple si l'entreprise a pu réutiliser les matériaux sur un autre chantier.

</details>

### Exercice 3 — Commodat ou bail ?

Ahmed met gratuitement son tracteur à la disposition de son voisin pour les labours, à charge pour celui-ci de le rendre dans deux semaines ; le tracteur est endommagé par une mauvaise manœuvre. Qualifiez et dites qui supporte le dommage.

<details><summary>Voir le corrigé</summary>

La remise **gratuite** d'une chose pour un usage déterminé, avec obligation de rendre la **chose même**, est un **commodat** (article 830) ; le prêteur reste propriétaire. L'emprunteur doit veiller à la chose et l'utiliser pour l'usage convenu : le dommage causé par sa mauvaise manœuvre est une **faute** dont il répond. Il doit réparer le tracteur ou indemniser Ahmed. S'il avait payé une somme pour l'usage, le contrat aurait été un **bail** (article 627).

</details>
`,
    qcm: [
      { q: "Le contrat par lequel une personne s'engage à exécuter un ouvrage déterminé contre un prix est :", choix: ["Un louage de services", "Un louage d'ouvrage", "Un dépôt", "Un mandat"], bonne: 1, explication: "Article 723, alinéa 2, du DOC." },
      { q: "Le maître de l'ouvrage peut résilier le contrat en cours de travaux :", choix: ["Jamais", "Quand bon lui semble, en indemnisant l'entrepreneur", "Seulement pour faute grave", "Seulement avant le début des travaux"], bonne: 1, explication: "Article 762 du DOC." },
      { q: "Selon le texte arabe officiel de l'article 769, la responsabilité pour écroulement dure :", choix: ["Un an", "Cinq ans", "Dix ans à compter de la réception", "Quinze ans"], bonne: 2, explication: "La traduction française contient une coquille (« cinq années »)." },
      { q: "L'action fondée sur l'article 769 doit être intentée :", choix: ["Dans les 30 jours du fait qui y donne lieu", "Dans l'année", "Dans les 5 ans", "Sans délai particulier"], bonne: 0, explication: "Passé ce délai, elle n'est pas recevable." },
      { q: "Une clause qui exclut la garantie de l'entrepreneur pour les défauts de son ouvrage est :", choix: ["Toujours valable", "Nulle", "Valable entre commerçants", "Valable si elle est écrite"], bonne: 1, explication: "Article 772 du DOC." },
      { q: "Le dépôt est parfait :", choix: ["Par le seul accord", "Par l'accord et la remise de la chose", "Par l'écrit", "Par le paiement"], bonne: 1, explication: "Article 787 du DOC." },
      { q: "Le dépositaire salarié répond :", choix: ["Seulement de sa faute lourde", "Même des pertes contre lesquelles il pouvait se prémunir", "De rien si un panneau l'exonère", "Seulement du vol avec effraction"], bonne: 1, explication: "Article 807 du DOC." },
      { q: "Dans le commodat, l'emprunteur doit restituer :", choix: ["Une chose équivalente", "La chose même", "Sa valeur en argent", "Rien si l'usage est terminé"], bonne: 1, explication: "Article 830 du DOC." },
      { q: "Dans le prêt de consommation, la propriété des choses prêtées passe à l'emprunteur :", choix: ["Au remboursement", "Dès que le contrat est parfait par le consentement", "À la fin du délai", "Jamais"], bonne: 1, explication: "Article 861 du DOC." },
      { q: "Entre non-commerçants, hors le cas de l'article 870, les intérêts d'un prêt sont dus :", choix: ["De plein droit", "S'ils ont été stipulés par écrit", "Au taux légal automatiquement", "Jamais"], bonne: 1, explication: "Article 871 ; présumés si une partie est commerçante." },
    ],
  },
  7: {
    titre: "Le mandat, le cautionnement et la transaction",
    description: "Mandat spécial ou général, autorisation expresse (article 894), révocation ; cautionnement, discussion, solidarité, subrogation ; transaction.",
    resume: md`
## L'essentiel — Mandat, cautionnement et transaction

- **Mandat (879)** : accomplir un acte juridique licite pour le compte d'autrui ; le mandataire doit avoir le discernement (880) ; consensuel, exprès ou tacite (883).
- **Gratuité (888)** : de principe, mais non présumée pour un professionnel, entre commerçants ou si l'usage rémunère.
- **Étendue** : mandat spécial (891), mandat d'ester en justice (892), mandat général (893) ; **autorisation expresse** pour aliéner un immeuble, transiger, hypothéquer, faire une libéralité, céder un fonds de commerce (894).
- **Mandataire** : exécution exacte (895), diligence d'un homme attentif (903), reddition de compte ; **mandant** : fonds (913), remboursement et décharge (914), exécution des engagements pris dans les limites du mandat.
- **Fin (929)** ; révocation ad nutum, clause contraire sans effet, sauf mandat d'intérêt commun ou d'un tiers et mandataire ad litem quand la cause est en état (931) ; effet à la réception de la lettre (932) ; actes faits dans l'ignorance de la fin valables (939).
- **Cautionnement (1117)** : s'obliger à payer si le débiteur ne paie pas ; capacité de disposer à titre gratuit (1119) ; obligation principale valable (1120) ; engagement exprès (1123).
- **Effets** : action contre la caution si le débiteur est en demeure (1134) ; **bénéfice de discussion** (1136) perdu en cas de solidarité ou d'insolvabilité notoire (1137) ; solidarité seulement stipulée ou commerciale (1133) ; exceptions du débiteur opposables (1140).
- **Recours** : subrogation (1147), recours limité en cas de transaction (1146), action préventive (1141) ; extinction avec la dette principale (1150).
- **Transaction (1098)** : concessions réciproques ; pas sur l'état, l'ordre public (1100) ni les aliments futurs (1102) ; effet extinctif (1105) ; pas d'annulation pour erreur de droit ni lésion, sauf dol (1112) ; nullité du reçu qui fait renoncer le salarié à ses droits (Code du travail, art. 73).
`,
    exercices: md`
### Exercice 2 — Le mandat irrévocable

Pour être sûr d'être payé, un promoteur obtient de son client une procuration « irrévocable » l'autorisant à vendre l'appartement du client si celui-ci ne règle pas une dette envers le promoteur. Le client révoque la procuration. La révocation est-elle efficace ?

<details><summary>Voir le corrigé</summary>

En principe, le mandant peut révoquer à tout moment et la clause d'irrévocabilité est sans effet (article 931). Mais l'exception joue lorsque le mandat a été donné **dans l'intérêt du mandataire** : il ne peut alors être révoqué sans son accord (article 931, 1°). Ici, la procuration garantit la créance du promoteur : c'est un mandat d'intérêt commun, que le client ne peut révoquer seul. Il faut toutefois que la procuration contienne l'autorisation **expresse** de vendre l'immeuble (article 894).

</details>

### Exercice 3 — La transaction sur la pension alimentaire

Après leur divorce, Hicham propose à son ex-épouse de lui verser 30 000 dirhams en une fois « pour solde de toute pension alimentaire future des enfants », en échange de sa renonciation. L'accord est-il valable ?

<details><summary>Voir le corrigé</summary>

On ne peut pas transiger sur le **droit aux aliments** (article 1102) ; on peut seulement transiger sur le **mode de prestation** des aliments ou sur le paiement des **arrérages échus**. La renonciation à toute pension future des enfants est donc **nulle** ; le droit des enfants à la pension (Code de la famille) reste intact. Les 30 000 dirhams pourront s'imputer, selon l'accord, sur des arrérages échus ou valoir avance.

</details>
`,
    qcm: [
      { q: "Le mandat porte sur :", choix: ["Des actes matériels", "Des actes juridiques accomplis pour le compte du mandant", "La garde d'une chose", "La jouissance d'un bien"], bonne: 1, explication: "Article 879 du DOC." },
      { q: "Le mandataire doit au moins être :", choix: ["Majeur et capable", "Doué de discernement", "Commerçant", "Avocat"], bonne: 1, explication: "Article 880 du DOC." },
      { q: "Le mandat d'un professionnel est présumé :", choix: ["Gratuit", "Rémunéré", "Nul", "Irrévocable"], bonne: 1, explication: "Article 888 : la gratuité n'est pas présumée." },
      { q: "Pour aliéner un immeuble, le mandataire a besoin :", choix: ["D'un mandat général", "D'une autorisation expresse du mandant", "De l'accord du conservateur foncier", "D'aucune autorisation particulière"], bonne: 1, explication: "Article 894 du DOC." },
      { q: "Une clause rendant un mandat ordinaire irrévocable est :", choix: ["Valable", "Sans effet", "Valable entre commerçants", "Valable si elle est notariée"], bonne: 1, explication: "Article 931, sauf mandat dans l'intérêt du mandataire ou d'un tiers." },
      { q: "La révocation d'un mandat par lettre produit effet :", choix: ["À l'envoi", "À la réception par le mandataire", "Un mois après", "À sa publication"], bonne: 1, explication: "Article 932 du DOC." },
      { q: "L'engagement de la caution :", choix: ["Se présume", "Doit être exprès", "Doit être notarié", "Est toujours solidaire"], bonne: 1, explication: "Article 1123 du DOC." },
      { q: "La caution simple peut exiger que le créancier poursuive d'abord le débiteur grâce :", choix: ["Au bénéfice de division", "Au bénéfice de discussion", "À la subrogation", "À la compensation"], bonne: 1, explication: "Article 1136 du DOC." },
      { q: "La caution qui a payé la dette :", choix: ["N'a aucun recours", "Est subrogée dans les droits du créancier", "Devient propriétaire des biens du débiteur", "Peut réclamer le double"], bonne: 1, explication: "Article 1147 du DOC." },
      { q: "Une transaction peut être annulée pour lésion :", choix: ["Toujours", "Seulement en cas de dol", "Si la lésion dépasse le tiers", "Jamais, même en cas de dol"], bonne: 1, explication: "Article 1112 du DOC." },
    ],
  },
};

export default chapitres;
