// Modes alternatifs de règlement des conflits (Droit S6) — compléments par chapitre : description SEO, résumé, exercices 2 et 3, QCM.
const md = String.raw;

const chapitres = {
  1: {
    titre: "Notion et panorama des modes alternatifs",
    description: "Modes alternatifs de règlement des conflits au Maroc : négociation, conciliation, médiation et arbitrage, loi 95-17, sulh et tahkim, avantages et limites.",
    resume: md`
## L'essentiel — Notion et panorama des modes alternatifs

- **MARC** : procédés de règlement d'un différend **hors du jugement étatique**, par l'accord des parties ou par la décision d'un juge privé choisi par elles.
- **Quatre modes** : **négociation** (sans tiers), **conciliation** (tiers qui rapproche, souvent prévu par un texte), **médiation** (tiers qui facilite l'accord, article 86 de la loi n° 95-17), **arbitrage** (tiers qui **juge**, article 1er).
- **Amiable / juridictionnel** : la solution vient de l'accord des parties, ou de la décision qui s'impose à elles (sentence).
- **Tradition** : le **sulh** (sourate 4, verset 128) et le **tahkim** entre époux (sourate 4, verset 35).
- **Loi n° 95-17** (dahir du 24 mai 2022) : arbitrage et médiation conventionnelle ; en vigueur le **14 juin 2022** ; abroge les articles 306 à 327-70 du Code de procédure civile.
- **Autres sources** : DOC (transaction), Code de la famille, Code du travail, Code de procédure pénale (loi n° 03-23), Constitution (articles 118 et 162), loi n° 14-16 sur le Médiateur.
- **Avantages** : rapidité (6 mois d'arbitrage, 3 mois de médiation), confidentialité, choix du tiers, souplesse.
- **Limites** : coût, déséquilibre entre parties, absence de pouvoir de contrainte, matières exclues.
`,
    exercices: md`
### Exercice 2 — Qualifier le mode

Qualifiez : 1) deux avocats échangent des propositions et signent un accord de paiement ; 2) un juge de la famille tente de réconcilier deux époux ; 3) un expert choisi par deux sociétés aide à rédiger un accord sans rien imposer ; 4) un ingénieur désigné par une clause condamne un entrepreneur à payer des pénalités.

<details><summary>Voir le corrigé</summary>

1) **Négociation** aboutissant à une **transaction** (article 1098 du DOC). 2) **Conciliation légale** obligatoire (articles 81 et 82 du Code de la famille). 3) **Médiation** : le médiateur facilite sans trancher (article 86 de la loi n° 95-17). 4) **Arbitrage** : l'ingénieur a reçu la mission de **juger** (article 1er) ; sa sentence a la force de la chose jugée.

</details>

### Exercice 3 — Le texte applicable

Une clause d'arbitrage a été signée le 15 mars 2021 et l'arbitrage a commencé le 10 janvier 2022. La sentence est rendue en septembre 2022. Quel texte s'applique ?

<details><summary>Voir le corrigé</summary>

La loi n° 95-17 est entrée en vigueur le **14 juin 2022**, mais l'article 103 maintient **transitoirement** les anciens articles du Code de procédure civile pour les conventions conclues **avant** cette date et pour les instances arbitrales **en cours**. La convention date de 2021 et l'instance a commencé avant juin 2022 : les **anciens articles 306 à 327-70** du Code de procédure civile s'appliquent jusqu'au règlement définitif et à l'épuisement des recours.

</details>
`,
    qcm: [
      { q: "Quel mode alternatif confie à un tiers la mission de juger le litige ?", choix: ["La médiation","L'arbitrage","La conciliation","La négociation"], bonne: 1, explication: "Article 1er de la loi n° 95-17." },
      { q: "Le médiateur a pour mission :", choix: ["De faciliter la conclusion d'une transaction","De prononcer un jugement exécutoire","De poursuivre l'auteur d'une infraction","De rendre une sentence"], bonne: 0, explication: "Article 86 de la loi n° 95-17." },
      { q: "La loi qui régit l'arbitrage et la médiation conventionnelle au Maroc est :", choix: ["La loi n° 14-16","La loi n° 03-23","La loi n° 08-05","La loi n° 95-17"], bonne: 3, explication: "Promulguée par le dahir du 24 mai 2022." },
      { q: "La loi n° 95-17 a abrogé :", choix: ["Le Code du travail","Le titre IX du DOC","Les articles 306 à 327-70 du Code de procédure civile","Le Code de la famille"], bonne: 2, explication: "Ces articles venaient de la loi n° 08-05." },
      { q: "La négociation se caractérise par :", choix: ["Un juge obligatoire","Une sentence","L'absence de tiers","Un tiers qui tranche"], bonne: 2, explication: "Les parties discutent directement ou par leurs représentants." },
      { q: "L'arbitrage est un mode :", choix: ["Amiable","Juridictionnel privé","Administratif","Pénal"], bonne: 1, explication: "Contractuel par sa source, juridictionnel par sa fonction." },
      { q: "Le tahkim entre époux trouve sa source dans :", choix: ["La sourate 4, verset 35","La loi n° 95-17","Le Code du travail","La Convention de New York"], bonne: 0, explication: "Un arbitre de la famille de chaque époux." },
      { q: "Quel article de la Constitution consacre le Médiateur ?", choix: ["Article 29","Article 35","Article 118","Article 162"], bonne: 3, explication: "Le Médiateur est une institution nationale indépendante." },
      { q: "Un arbitrage organisé par un centre permanent selon son règlement est :", choix: ["International","Judiciaire","Ad hoc","Institutionnel"], bonne: 3, explication: "Article 10 de la loi n° 95-17." },
      { q: "Lequel n'est pas un avantage habituel des MARC ?", choix: ["La confidentialité","La rapidité","Le pouvoir de contrainte direct du tiers","Le choix du tiers"], bonne: 2, explication: "L'arbitre n'a pas d'imperium : l'exécution forcée passe par l'exequatur." },
    ],
  },
  2: {
    titre: "La négociation et la transaction",
    description: "Négociation et transaction en droit marocain : concessions réciproques (article 1098 du DOC), capacité, objets interdits, effets et stabilité de l'accord.",
    resume: md`
## L'essentiel — La négociation et la transaction

- **Négociation** : échange de propositions sans tiers ; préparation, ouverture, discussion, concessions, conclusion.
- **Négociation raisonnée** : distinguer la **position** de l'**intérêt** ; comparer l'accord avec la meilleure solution de rechange.
- **Transaction** (article 1098 du DOC) : contrat qui **termine ou prévient** une contestation par des **concessions réciproques**.
- **Trois éléments** : une contestation, l'intention d'y mettre fin, des concessions réelles (pas forcément égales).
- **Capacité** (article 1099) : celle d'aliéner à titre onéreux ; pouvoir spécial pour un mandataire.
- **Objets interdits** (articles 1100 à 1102) : état des personnes, ordre public, droits hors commerce, **aliments futurs** ; mais on transige sur l'intérêt pécuniaire d'un délit.
- **Effets** (article 1105) : extinction définitive des droits visés ; transaction sur une dette = remise du reste ; effet relatif.
- **Stabilité** : pas d'annulation pour **erreur de droit** ni pour **lésion** ; annulation possible pour **dol** (article 1112).
- **Exécution** : la transaction sous seing privé n'est pas un titre exécutoire ; celle issue d'une médiation peut recevoir l'exequatur (article 100 de la loi n° 95-17).
`,
    exercices: md`
### Exercice 2 — Transaction ou non ?

Qualifiez : 1) un créancier renonce à toute sa créance par amitié ; 2) un locataire accepte de quitter les lieux contre l'abandon de 6 mois de loyers impayés ; 3) le demandeur retire sa requête sans contrepartie ; 4) un salarié signe un reçu par lequel il renonce à son indemnité de licenciement contre 2 000 DH.

<details><summary>Voir le corrigé</summary>

1) **Remise de dette** : abandon unilatéral, pas de concessions réciproques. 2) **Transaction** : le bailleur renonce aux loyers, le locataire renonce à son maintien dans les lieux. 3) **Désistement** : acte unilatéral. 4) Le reçu est **nul** : le Code du travail (article 73) interdit de faire renoncer le salarié à une somme due pour la rupture de son contrat, même sous couvert de l'article 1098.

</details>

### Exercice 3 — La pension de Nora

Après leur divorce, Hicham propose à son ex-épouse de verser une somme unique de 40 000 DH contre la renonciation définitive à toute pension pour leur fille Nora, 6 ans. Elle accepte par écrit. Deux ans plus tard, elle réclame une pension. Hicham invoque la transaction.

<details><summary>Voir le corrigé</summary>

On ne peut pas transiger sur le **droit aux aliments** futurs (article 1102 du DOC), seulement sur leurs modalités de paiement et sur les arrérages échus. La renonciation à la pension de Nora est **nulle** : la mère peut réclamer une pension, fixée par le juge selon les besoins de l'enfant et les ressources du père. Les 40 000 DH versés pourront être pris en compte comme une avance.

</details>
`,
    qcm: [
      { q: "La transaction est définie par :", choix: ["L'article 41 du Code du travail","L'article 1098 du DOC","L'article 62 du DOC","L'article 1er de la loi n° 95-17"], bonne: 1, explication: "Contrat qui termine ou prévient une contestation par des concessions réciproques." },
      { q: "Le critère décisif de la transaction est :", choix: ["L'existence de concessions réciproques","La forme authentique","L'égalité parfaite des concessions","L'intervention d'un juge"], bonne: 0, explication: "Les concessions doivent être réelles, pas égales." },
      { q: "Pour transiger, il faut :", choix: ["Avoir la capacité d'aliéner à titre onéreux","Être majeur de 25 ans","Être assisté d'un avocat","Être commerçant"], bonne: 0, explication: "Article 1099 du DOC." },
      { q: "On ne peut pas transiger sur :", choix: ["Des loyers échus","Le montant de dommages-intérêts","Une facture contestée","Le droit aux aliments futurs"], bonne: 3, explication: "Article 1102 : seulement les modalités et les arrérages échus." },
      { q: "La victime d'un délit peut-elle transiger ?", choix: ["Seulement avec le procureur","Jamais","Sur l'intérêt pécuniaire qui en résulte","Sur la peine"], bonne: 2, explication: "Article 1100 du DOC." },
      { q: "Une transaction sur une dette moyennant une partie de la somme vaut :", choix: ["Novation","Remise du reste","Délégation","Compensation"], bonne: 1, explication: "Article 1105 du DOC." },
      { q: "Une transaction peut être annulée pour :", choix: ["Erreur de droit","Dol","Simple regret","Lésion"], bonne: 1, explication: "Article 1112 du DOC." },
      { q: "L'abandon unilatéral d'une instance s'appelle :", choix: ["Désistement","Médiation","Compromis","Transaction"], bonne: 0, explication: "Il n'y a pas de concessions réciproques." },
      { q: "Une transaction sous seing privé est-elle un titre exécutoire ?", choix: ["Oui, après 7 jours","Oui, si elle est datée","Oui, toujours","Non, il faut passer par le juge"], bonne: 3, explication: "Seule la transaction issue d'une médiation peut recevoir l'exequatur en 7 jours." },
      { q: "Dans la négociation raisonnée, on travaille d'abord sur :", choix: ["Les preuves pénales","Les positions","Les intérêts","Les sanctions"], bonne: 2, explication: "Les intérêts révèlent des solutions que les positions masquent." },
    ],
  },
  3: {
    titre: "La médiation conventionnelle",
    description: "Médiation conventionnelle de la loi 95-17 : compromis et clause de médiation, médiateur, durée de 3 mois, confidentialité, document de transaction et exequatur.",
    resume: md`
## L'essentiel — La médiation conventionnelle

- **Définition** (article 86) : un médiateur désigné par les parties **facilite** la conclusion d'une transaction ; il n'impose rien.
- **Domaine** (article 87) : personnes capables, droits disponibles, limites de la transaction (articles 1099 à 1104 du DOC).
- **Trois formes** (article 88) : **compromis** (litige né, objet du litige à peine de nullité), **clause** (litiges futurs, mention expresse de la médiation conventionnelle), **convention en cours d'instance** (juge informé dans les **7 jours**).
- **Écrit** (article 89) : acte, échange de lettres ou de courriels, conclusions non contestées, renvoi à un document-type.
- **Effet sur le juge** (article 93) : irrecevabilité jusqu'au terme de la médiation, si une partie l'invoque.
- **Médiateur** (article 97) : mission exercée par une personne physique capable et honorable ; honoraires fixés dans la lettre d'acceptation ; indépendance, neutralité, impartialité ; secret professionnel (article 96).
- **Durée** (article 94) : **3 mois** depuis l'acceptation, plus **3 mois** de prolongation au maximum.
- **Confidentialité** (article 95) : échanges et concessions inopposables devant le juge.
- **Issue** (articles 99 et 100) : document de transaction signé par le médiateur et les parties, **force de chose jugée**, **exequatur en 7 jours** ; ou document de non-transaction.
`,
    exercices: md`
### Exercice 2 — Une clause mal rédigée

Un contrat de franchise prévoit : « En cas de difficulté, les parties essaieront de trouver une solution amiable. » Le franchiseur assigne le franchisé. Celui-ci invoque une « clause de médiation ». Que décide le juge ?

<details><summary>Voir le corrigé</summary>

À peine de nullité, la clause de médiation doit être écrite et **mentionner expressément** qu'il s'agit de la médiation conventionnelle régie par la loi n° 95-17 (article 91). La clause est une simple promesse de recherche amiable : ce n'est pas une clause de médiation valable au sens de la loi. Le juge ne peut pas déclarer l'action irrecevable sur le fondement de l'article 93 ; il examine l'affaire.

</details>

### Exercice 3 — La lettre d'acceptation

Un médiateur accepte sa mission par courriel, sans parler de ses honoraires. À la fin de la médiation réussie, il réclame 30 000 DH. Les parties refusent. Analysez.

<details><summary>Voir le corrigé</summary>

La lettre d'acceptation doit **obligatoirement** fixer le montant des honoraires ou leur mode de calcul et les modalités de paiement ; la convention entre le médiateur et les parties n'est conclue que lorsqu'ils s'accordent **par écrit** sur ces éléments (article 97). Faute d'accord écrit, le médiateur ne peut pas imposer 30 000 DH ; il devra négocier ou faire fixer une rémunération selon le droit commun. La transaction conclue entre les parties reste valable.

</details>
`,
    qcm: [
      { q: "La médiation conventionnelle vise à :", choix: ["Homologuer un divorce","Faire juger le litige par un tiers","Faciliter la conclusion d'une transaction","Poursuivre une infraction"], bonne: 2, explication: "Article 86 de la loi n° 95-17." },
      { q: "Le compromis de médiation doit, à peine de nullité :", choix: ["Être notarié","Déterminer l'objet du litige","Fixer la date du jugement","Désigner trois médiateurs"], bonne: 1, explication: "Article 90 de la loi n° 95-17." },
      { q: "La clause de médiation doit mentionner expressément :", choix: ["Qu'il s'agit de la médiation conventionnelle régie par la loi","Le nom du juge","La langue arabe","Le montant du litige"], bonne: 0, explication: "Article 91, à peine de nullité." },
      { q: "Une convention de médiation conclue en cours d'instance doit être portée à la connaissance du juge dans :", choix: ["15 jours","30 jours","48 heures","7 jours"], bonne: 3, explication: "Article 88, à peine de nullité." },
      { q: "La durée initiale maximale de la médiation est de :", choix: ["6 mois","1 an","1 mois","3 mois"], bonne: 3, explication: "À compter de l'acceptation du médiateur (article 94)." },
      { q: "La prolongation cumulée de la médiation ne peut pas dépasser :", choix: ["12 mois","1 mois","3 mois","6 mois"], bonne: 2, explication: "La médiation dure donc 6 mois au plus." },
      { q: "Une offre faite pendant la médiation peut-elle être produite devant le juge ?", choix: ["Oui, toujours","Non, sauf convention contraire des parties","Oui, si elle est écrite","Oui, si le médiateur l'autorise"], bonne: 1, explication: "Article 95 : confidentialité." },
      { q: "La mission de médiateur est exercée par :", choix: ["Une personne physique","Une société seulement","Un juge en fonction","Le greffier"], bonne: 0, explication: "Une personne morale peut être désignée, mais la mission est exercée par une personne physique (article 97)." },
      { q: "La transaction issue d'une médiation a, entre les parties :", choix: ["La force de la chose jugée","La valeur d'un avis","Aucune valeur sans jugement","La valeur d'un simple projet"], bonne: 0, explication: "Article 100 de la loi n° 95-17." },
      { q: "Le président de la juridiction compétente statue sur l'exequatur de la transaction dans :", choix: ["15 jours","30 jours","48 heures","7 jours"], bonne: 3, explication: "Article 100 de la loi n° 95-17." },
    ],
  },
  4: {
    titre: "La convention d'arbitrage et l'arbitrabilité",
    description: "Convention d'arbitrage au Maroc (loi 95-17) : compromis et clause compromissoire, écrit, autonomie de la clause, litiges arbitrables, personnes publiques.",
    resume: md`
## L'essentiel — La convention d'arbitrage et l'arbitrabilité

- **Arbitrage** (article 1er) : soumission d'un litige à un tribunal arbitral qui a la **mission de juger** ; nature **contractuelle** et **juridictionnelle**.
- **Formes** : ad hoc ou institutionnel (article 10) ; interne ou international (article 72) ; en droit ou en amiable composition sur mission expresse (articles 45 et 46).
- **Convention** (article 2) : litige né ou à naître, contractuel ou non ; **compromis** ou **clause**.
- **Compromis** (articles 4 et 5) : litige né, **objet du litige** à peine de nullité ; possible en cours d'instance.
- **Clause** (articles 6 et 7) : litiges futurs d'un contrat, écrite et **sans équivoque**.
- **Écrit** (article 3) : document signé, échanges, courriels, conclusions non contestées, renvoi à un contrat-type.
- **Autonomie** (articles 8 et 9) : la nullité du contrat n'atteint pas la clause ; l'arbitre juge la validité du contrat.
- **Arbitrabilité** (articles 14 à 17) : droits disponibles ; ni état ni capacité ; pas d'actes unilatéraux de puissance publique (mais compromis sur leurs effets pécuniaires, hors fiscal) ; contrats publics et établissements publics arbitrables.
- **Effet négatif** (article 18) : irrecevabilité devant le juge, soulevée avant le fond, jamais d'office ; **référé** toujours possible (article 19).
`,
    exercices: md`
### Exercice 2 — Compromis ou clause ?

1) Deux voisins en litige sur une servitude signent un acte confiant leur différend à un arbitre, sans préciser l'objet. 2) Un contrat de vente prévoit que « tout litige relatif au présent contrat sera tranché par arbitrage ». 3) Pendant un procès devant le tribunal de commerce, les parties décident de recourir à l'arbitrage. Qualifiez et appréciez la validité.

<details><summary>Voir le corrigé</summary>

1) **Compromis** (litige né), **nul** faute de déterminer l'objet du litige (article 5). 2) **Clause d'arbitrage** (article 6), valable si elle est écrite et sans équivoque (article 7). 3) **Compromis en cours d'instance** (article 4) : la juridiction renvoie les parties à l'arbitrage et dresse acte de leur accord, qui vaut convention écrite.

</details>

### Exercice 3 — L'arbitrage et l'administration fiscale

Une commune et une entreprise de transport veulent soumettre à l'arbitrage : 1) un litige sur l'exécution de leur contrat de transport scolaire ; 2) un redressement de taxe communale ; 3) l'indemnisation due après le retrait d'une autorisation de stationnement. Est-ce possible ?

<details><summary>Voir le corrigé</summary>

1) **Oui** : les litiges relatifs aux **contrats** des collectivités territoriales sont arbitrables, dans le respect des contrôles prévus (article 16). 2) **Non** : les contestations pécuniaires concernant l'application d'une **loi fiscale** sont exclues. 3) Le retrait de l'autorisation est un **acte unilatéral** non arbitrable, mais ses **conséquences pécuniaires** peuvent faire l'objet d'un **compromis** (article 16). La sentence devra être **motivée** (article 51) et son exequatur relèvera du tribunal administratif (article 68).

</details>
`,
    qcm: [
      { q: "La convention d'arbitrage prend la forme :", choix: ["D'une transaction","D'une ordonnance","D'un compromis ou d'une clause","D'un jugement"], bonne: 2, explication: "Article 2 de la loi n° 95-17." },
      { q: "Le compromis d'arbitrage concerne un litige :", choix: ["Futur","Déjà né","Pénal","Familial"], bonne: 1, explication: "Article 4 ; la clause vise les litiges futurs." },
      { q: "À peine de nullité, le compromis doit :", choix: ["Être notarié","Déterminer l'objet du litige","Désigner trois arbitres","Être rédigé en français"], bonne: 1, explication: "Article 5 de la loi n° 95-17." },
      { q: "Si le contrat principal est annulé, la clause d'arbitrage :", choix: ["Survit si elle est valable en elle-même","Devient un compromis","Est transmise au juge","Est annulée aussi"], bonne: 0, explication: "Autonomie de la clause, article 8." },
      { q: "Quelle matière n'est pas arbitrable ?", choix: ["L'exécution d'un marché","Un litige commercial","Une dette civile","La filiation"], bonne: 3, explication: "État et capacité des personnes exclus (article 15)." },
      { q: "Un acte unilatéral de puissance publique peut-il être soumis à l'arbitrage ?", choix: ["Oui, avec l'accord du wali","Oui","Non, seules ses conséquences pécuniaires peuvent l'être par compromis","Oui, s'il est fiscal"], bonne: 2, explication: "Article 16, sauf matière fiscale." },
      { q: "Les établissements publics peuvent-ils conclure une convention d'arbitrage ?", choix: ["Seulement pour les marchés de moins de 1 million","Non","Oui","Seulement à l'étranger"], bonne: 2, explication: "Article 17 de la loi n° 95-17." },
      { q: "Devant le juge saisi malgré une convention d'arbitrage, l'irrecevabilité :", choix: ["Est relevée d'office","Doit être soulevée par le défendeur avant le fond","Peut être soulevée en appel seulement","Est sans effet"], bonne: 1, explication: "Article 18 de la loi n° 95-17." },
      { q: "Malgré une convention d'arbitrage, une partie peut saisir :", choix: ["Le juge des référés pour une mesure provisoire","Le procureur","Le Médiateur","Le juge du fond"], bonne: 0, explication: "Article 19 de la loi n° 95-17." },
      { q: "L'arbitre ne statue en équité que :", choix: ["En matière familiale","Si le juge l'autorise","Toujours","Si les parties l'en chargent expressément"], bonne: 3, explication: "Amiable composition, article 46." },
    ],
  },
  5: {
    titre: "Le tribunal arbitral et l'instance arbitrale",
    description: "Tribunal arbitral au Maroc : qui peut être arbitre, nombre impair, désignation, récusation en 8 jours, compétence-compétence, procédure et délai de 6 mois.",
    resume: md`
## L'essentiel — Le tribunal arbitral et l'instance arbitrale

- **Arbitre** (article 11) : personne **physique** capable, expérimentée, honorable ; une personne morale ne fait qu'organiser.
- **Liste des arbitres** (articles 12 et 13) : obligatoire pour les arbitres professionnels, mais les parties peuvent choisir hors liste.
- **Nombre** (article 20) : libre ; **trois** à défaut d'accord ; nombre **impair** à peine de nullité.
- **Désignation** (article 23) : chaque partie désigne un arbitre, les deux choisissent le président ; à défaut dans les **15 jours**, le **président de la juridiction compétente** désigne, sans recours.
- **Récusation** (articles 24 et 26) : intérêt, parenté jusqu'au 4e degré, procès de moins de 2 ans, subordination, amitié ou inimitié notoire ; demande à l'arbitre dans les **8 jours**, puis au président (3 jours, décision en 10 jours).
- **Compétence-compétence** (article 32) : l'arbitre statue d'abord sur sa compétence ; recours de **15 jours** devant le président.
- **Procédure** (articles 33 à 42) : libre, égalité des parties, communication des pièces, avis de **5 jours** avant les audiences, langue **arabe** sauf accord.
- **Droit applicable** (articles 45 et 46) : règles choisies, sinon les plus proches du litige ; équité sur mission expresse.
- **Délai** (article 48) : **6 mois** depuis l'acceptation du dernier arbitre ; prorogation de même durée ; au-delà, fin de l'arbitrage.
`,
    exercices: md`
### Exercice 2 — Le tribunal de deux arbitres

Une clause prévoit que « chaque partie désigne un arbitre ». Le tribunal, composé de ces deux arbitres, rend une sentence. Le perdant demande son annulation. Que décidez-vous ?

<details><summary>Voir le corrigé</summary>

Lorsque les arbitres sont plusieurs, leur nombre doit être **impair** à peine de **nullité** de l'arbitrage (article 20). Si les parties désignent un nombre pair, le tribunal doit être **complété** par un troisième arbitre, choisi selon leurs prévisions ou par le président de la juridiction compétente (article 22). Le tribunal était **irrégulièrement composé** : la sentence encourt l'**annulation** (article 62).

</details>

### Exercice 3 — Le délai expiré

Le dernier arbitre accepte sa mission le 15 janvier 2026. La convention ne fixe aucun délai. Le 20 juillet 2026, la sentence n'est pas rendue et les parties ne s'entendent pas pour proroger. Que peut faire une partie ?

<details><summary>Voir le corrigé</summary>

Le délai légal de **6 mois** a expiré le **15 juillet 2026** (article 48). Faute d'accord, le président de la juridiction compétente pouvait le proroger de 6 mois, à la demande d'une partie ou du tribunal, mais avant l'expiration. Désormais, toute partie peut lui demander de **mettre fin** à l'arbitrage, par ordonnance sans recours, sauf si le retard lui est imputable ; les parties saisiront alors la juridiction compétente. Une sentence rendue hors délai encourrait l'**annulation** (article 62).

</details>
`,
    qcm: [
      { q: "La mission d'arbitre est confiée à :", choix: ["Une personne morale","Un juge en fonction","Un notaire seulement","Une personne physique"], bonne: 3, explication: "Article 11 ; une personne morale ne fait qu'organiser l'arbitrage." },
      { q: "À défaut d'accord des parties, le tribunal arbitral comprend :", choix: ["Un arbitre","Deux arbitres","Trois arbitres","Cinq arbitres"], bonne: 2, explication: "Article 20 de la loi n° 95-17." },
      { q: "Un tribunal de deux arbitres est :", choix: ["Valable","Nul, le nombre doit être impair","Valable en matière commerciale","Valable si le président est désigné par le juge"], bonne: 1, explication: "Article 20 : nombre impair à peine de nullité." },
      { q: "Si une partie ne désigne pas son arbitre dans les 15 jours, l'arbitre est désigné par :", choix: ["Le président de la juridiction compétente","Le procureur","Le ministre de la Justice","L'autre partie"], bonne: 0, explication: "Article 23, par ordonnance sans recours." },
      { q: "La demande de récusation est adressée d'abord :", choix: ["À l'arbitre concerné, dans les 8 jours","À la cour d'appel","Au centre d'arbitrage seulement","Au président de la juridiction"], bonne: 0, explication: "Article 26 de la loi n° 95-17." },
      { q: "N'est pas une cause de récusation :", choix: ["Un procès terminé depuis un an avec une partie","La parenté avec une partie","Une amitié notoire avec une partie","Les relations entre arbitres du même tribunal"], bonne: 3, explication: "Article 24, dernier alinéa." },
      { q: "Qui statue d'abord sur la compétence du tribunal arbitral ?", choix: ["Le ministère public","Le juge des référés","Le tribunal arbitral lui-même","La Cour de cassation"], bonne: 2, explication: "Principe compétence-compétence, article 32." },
      { q: "Sauf convention contraire, l'arbitrage se déroule en :", choix: ["Français","Arabe","Anglais","Langue du demandeur"], bonne: 1, explication: "Article 34 de la loi n° 95-17." },
      { q: "Les parties sont avisées des audiences au moins :", choix: ["48 heures avant","5 jours avant","15 jours avant","1 mois avant"], bonne: 1, explication: "Article 39 de la loi n° 95-17." },
      { q: "À défaut de délai conventionnel, la sentence doit être rendue dans :", choix: ["6 mois","1 an","2 ans","3 mois"], bonne: 0, explication: "Depuis l'acceptation du dernier arbitre (article 48)." },
    ],
  },
  6: {
    titre: "La sentence arbitrale, ses recours et l'arbitrage international",
    description: "Sentence arbitrale au Maroc : majorité, motivation, autorité de chose jugée, exequatur, recours en annulation en 15 jours et arbitrage international.",
    resume: md`
## L'essentiel — La sentence, ses recours et l'arbitrage international

- **Délibéré** (article 50) : majorité ; en cas de divergence, avis du **président** ; délibérations secrètes ; refus de signature mentionné.
- **Forme** (article 51) : écrite (papier ou électronique), mentions obligatoires ; **motivée** sauf accord contraire, toujours si une personne publique est partie.
- **Après la sentence** : copie aux parties en **7 jours** (article 54), dépôt au greffe en **15 jours** ; rectification (30 ou 15 jours), interprétation, sentence complémentaire (60 jours) (article 55).
- **Effets** : **autorité de la chose jugée** (article 53) ; exécution forcée après **exequatur** du président de la juridiction compétente (article 67), du tribunal administratif si une personne publique est partie (article 68).
- **Recours** : pas d'appel (article 58) ; **rétractation** (article 59) ; **tierce opposition** (article 60) ; **recours en annulation** devant la cour d'appel dans les **15 jours** de la notification, auquel on ne peut renoncer (article 61).
- **Cas d'annulation** (article 62) : convention absente ou nulle, délai expiré, composition irrégulière, mission non respectée, articles 50 à 52, droits de la défense, ordre public, procédure convenue.
- **Effets** : délai et recours **suspensifs** ; si annulation, la cour **juge le fond** (article 63) ; si rejet, exécution ordonnée et indemnité d'au moins **25 %** pour recours abusif (article 64).
- **International** (articles 72 à 85) : commerce international et partie à l'étranger ; **tribunal de commerce** et **cour d'appel de commerce** ; ordre public national ou international ; annulation écartable par convention ; pas de jugement du fond après annulation ; Convention de New York de 1958.
`,
    exercices: md`
### Exercice 2 — Une clause de renonciation

Un contrat entre deux sociétés marocaines prévoit : « Les parties renoncent à tout recours contre la sentence. » La sentence est rendue en violation des droits de la défense. Le perdant peut-il l'attaquer ? Et s'il s'agissait d'un arbitrage international ?

<details><summary>Voir le corrigé</summary>

En arbitrage **interne**, le recours en annulation est ouvert **nonobstant toute stipulation contraire** (article 61) : la renonciation est sans effet et la violation des droits de la défense est un cas d'annulation (article 62). En arbitrage **international**, le recours en annulation contre une sentence rendue au Maroc est ouvert « sauf convention contraire des parties » (article 82) : la renonciation serait efficace. Le perdant pourrait toutefois s'opposer à l'**exequatur** en faisant appel de l'ordonnance pour violation des droits de la défense (article 80).

</details>

### Exercice 3 — L'exécution d'une sentence rendue à Paris

Une sentence rendue à Paris condamne une société de Fès à payer 500 000 euros à une société française. Comment la faire exécuter au Maroc ?

<details><summary>Voir le corrigé</summary>

L'arbitrage est **international** (article 72). La société française demande la **reconnaissance et l'exequatur** au président du **tribunal de commerce de première instance du lieu d'exécution**, Fès, le siège étant à l'étranger (article 77). Elle produit l'original ou une copie certifiée de la sentence et de la convention, avec une **traduction en arabe** par un traducteur agréé (article 78). L'exequatur est refusé si la sentence est contraire à l'**ordre public national ou international**. L'ordonnance peut faire l'objet d'un appel devant la cour d'appel de commerce dans les 15 jours, dans les cinq cas de l'article 80. La Convention de New York de 1958, ratifiée par le Maroc, s'applique aussi (article 71).

</details>
`,
    qcm: [
      { q: "En cas de divergence entre arbitres, la sentence suit :", choix: ["L'avis du juge étatique","Un tirage au sort","L'avis du plus âgé","L'avis du président du tribunal arbitral"], bonne: 3, explication: "Article 50 de la loi n° 95-17." },
      { q: "Une sentence dans un litige avec une personne publique doit toujours être :", choix: ["Rendue par trois arbitres","Publiée","Motivée","Rendue en français"], bonne: 2, explication: "Article 51 de la loi n° 95-17." },
      { q: "Le tribunal arbitral remet une copie de la sentence aux parties dans :", choix: ["30 jours","48 heures","7 jours","15 jours"], bonne: 2, explication: "Article 54 de la loi n° 95-17." },
      { q: "L'exécution forcée d'une sentence suppose :", choix: ["Un appel","Une ordonnance d'exequatur","L'accord du perdant","Une publication au BO"], bonne: 1, explication: "Article 67 de la loi n° 95-17." },
      { q: "L'appel au fond contre une sentence arbitrale interne est :", choix: ["Exclu ; seuls l'annulation, la rétractation et la tierce opposition existent","Ouvert devant la Cour de cassation","Automatique","Ouvert dans 30 jours"], bonne: 0, explication: "Article 58 de la loi n° 95-17." },
      { q: "Le recours en annulation d'une sentence interne est formé dans :", choix: ["30 jours","2 mois","8 jours","15 jours de la notification"], bonne: 3, explication: "Article 61, devant la cour d'appel compétente." },
      { q: "En arbitrage interne, peut-on renoncer par avance au recours en annulation ?", choix: ["Oui, devant notaire","Oui, pour les commerçants","Oui","Non"], bonne: 3, explication: "Article 61 : nonobstant toute stipulation contraire." },
      { q: "Quand la cour d'appel annule une sentence interne, elle :", choix: ["Saisit la Cour de cassation","Renvoie toujours aux arbitres","Statue sur le fond dans les limites de la mission","Clôt l'affaire"], bonne: 2, explication: "Article 63, sauf absence ou nullité de la convention." },
      { q: "En cas de recours abusif, l'indemnité est d'au moins :", choix: ["10 %","25 %","50 %","5 %"], bonne: 1, explication: "Du montant fixé dans la sentence (article 64)." },
      { q: "L'exequatur d'une sentence internationale relève du président :", choix: ["Du tribunal de commerce de première instance","Du tribunal administratif","De la Cour de cassation","Du tribunal de première instance"], bonne: 0, explication: "Article 77 de la loi n° 95-17." },
    ],
  },
  7: {
    titre: "La conciliation en matière familiale, sociale et pénale",
    description: "Conciliation au Maroc : réconciliation des époux et chiqaq, conciliation devant l'inspecteur du travail, conflits collectifs et conciliation pénale (loi 03-23).",
    resume: md`
## L'essentiel — La conciliation en matière familiale, sociale et pénale

- **Conciliation légale** : prévue par un texte, menée par un juge, un procureur ou un agent public ; souvent obligatoire ou encadrée.
- **Famille** (articles 81 et 82 du Code de la famille) : tentative de réconciliation obligatoire, en chambre du conseil ; deux **arbitres** familiaux, conseil de famille ou personne qualifiée ; **deux tentatives à 30 jours** d'intervalle s'il y a des enfants.
- **Chiqaq** (articles 94 à 97) : réconciliation, puis divorce prononcé selon la responsabilité de chacun ; jugement en **6 mois**.
- **Arbitres familiaux** : des conciliateurs, pas des arbitres de la loi n° 95-17 ; l'état des personnes est non arbitrable.
- **Licenciement** (article 41 du Code du travail) : conciliation **facultative** devant l'agent de l'inspection du travail ; accord **définitif** ; action en justice dans les **90 jours** (article 65).
- **Solde de tout compte** (articles 73 à 76) : dénonçable dans les **60 jours** ; nul s'il fait renoncer à une somme due.
- **Conflits collectifs** (articles 549 et suivants) : inspecteur, commission provinciale présidée par le **gouverneur**, commission nationale présidée par le **ministre** ; puis arbitrage avec l'accord des parties, recours devant la chambre sociale de la Cour de cassation.
- **Pénal** (articles 41 et 41-1 du Code de procédure pénale, loi n° 03-23 en vigueur le **8 décembre 2025**) : conciliation devant le **procureur du Roi**, liste de délits élargie, procès-verbal sans homologation, amende transactionnelle ≤ moitié du maximum.
- **Autres** : justice de proximité (loi n° 42-10), conservateur foncier, **Médiateur** du Royaume (article 162 de la Constitution, loi n° 14-16), médiation bancaire.
`,
    exercices: md`
### Exercice 2 — Le conflit collectif de l'usine de Tanger

Le syndicat d'une usine automobile de Tanger réclame une hausse générale de 10 % des salaires. L'employeur refuse. Décrivez les étapes de règlement prévues par le Code du travail.

<details><summary>Voir le corrigé</summary>

Le conflit est **collectif** : il oppose un syndicat à l'employeur sur un intérêt professionnel collectif (article 549). 1) **Tentative de conciliation** par l'agent chargé de l'inspection du travail, le conflit concernant une seule entreprise (article 551). 2) En cas d'échec, **commission provinciale d'enquête et de conciliation**, présidée par le gouverneur, tripartite. 3) À défaut d'accord, **commission nationale**, présidée par le ministre chargé du travail. L'accord obtenu a les effets d'une convention collective. 4) En cas d'échec, **arbitrage** si les parties l'acceptent : s'agissant d'une revendication nouvelle, l'arbitre statue en **équité**. Le syndicat peut aussi recourir à la **grève** dans les conditions de la loi organique n° 97-15.

</details>

### Exercice 3 — La conciliation pénale inexécutée

Après un vol dans un magasin, l'auteur et le commerçant concluent devant le procureur du Roi une conciliation : remboursement de 8 000 DH en deux mois. L'auteur ne paie rien. Que peut faire le procureur ? Le commerçant ?

<details><summary>Voir le corrigé</summary>

La conciliation pénale (article 41 du Code de procédure pénale, modifié par la loi n° 03-23) n'arrête les poursuites que si l'auteur **exécute** ses engagements. Faute de paiement, le procureur peut **reprendre l'action publique** et engager des poursuites pour vol. Le commerçant peut se constituer **partie civile** pour obtenir réparation, et produire le procès-verbal de conciliation qui constate l'engagement de l'auteur.

</details>
`,
    qcm: [
      { q: "En présence d'enfants, combien de tentatives de réconciliation des époux sont organisées ?", choix: ["Deux, espacées d'au moins 30 jours","Trois","Aucune","Une"], bonne: 0, explication: "Articles 81 et 82 du Code de la famille." },
      { q: "Les arbitres familiaux désignés par le juge du divorce :", choix: ["Prononcent le divorce","Fixent la pension sans recours","Rendent une sentence","Sont des conciliateurs"], bonne: 3, explication: "Seul le tribunal prononce le divorce." },
      { q: "Le tribunal statue sur le divorce pour discorde dans un délai de :", choix: ["1 mois","3 mois","6 mois","1 an"], bonne: 2, explication: "À compter de la demande (articles 94 à 97 du Code de la famille)." },
      { q: "La conciliation préliminaire en cas de licenciement se tient devant :", choix: ["Le procureur","L'agent chargé de l'inspection du travail","Le gouverneur","Un arbitre privé"], bonne: 1, explication: "Article 41 du Code du travail." },
      { q: "L'accord signé devant l'inspecteur du travail est :", choix: ["Dénonçable dans 60 jours","Définitif","Soumis à homologation","Révocable à tout moment"], bonne: 1, explication: "Article 41 du Code du travail." },
      { q: "Le reçu pour solde de tout compte peut être dénoncé dans :", choix: ["60 jours","90 jours","15 jours","30 jours"], bonne: 0, explication: "Articles 73 à 76 du Code du travail." },
      { q: "La commission provinciale d'enquête et de conciliation est présidée par :", choix: ["Le ministre du travail","Le syndicat le plus représentatif","Le juge social","Le gouverneur"], bonne: 3, explication: "Conflits collectifs, articles 552 et suivants." },
      { q: "L'arbitrage des conflits collectifs du travail est régi par :", choix: ["Le Code de la famille","La loi n° 95-17","Le Code du travail","Le DOC"], bonne: 2, explication: "La loi n° 95-17 ne déroge pas aux arbitrages spéciaux (article 101)." },
      { q: "La conciliation pénale se tient devant :", choix: ["Le Médiateur","Le juge d'instruction","Le procureur du Roi","La cour d'appel"], bonne: 2, explication: "Article 41 du Code de procédure pénale." },
      { q: "La loi n° 03-23 réformant la procédure pénale est entrée en vigueur le :", choix: ["1er septembre 2023","8 décembre 2025","1er janvier 2026","14 juin 2022"], bonne: 1, explication: "Elle a élargi la conciliation pénale (article 41-1)." },
    ],
  },
};

export default chapitres;
