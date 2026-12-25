// Droit Bancaire (S5, filière Banque et assurance, rangée en Techniques de banque et assurance) — compléments par chapitre : description SEO, résumé, exercices 2 et 3, QCM.
const md = String.raw;

const chapitres = {
1: {
titre: "Le droit bancaire et les opérations de banque",
description: "Droit bancaire marocain : sources, loi 103-12, opérations de banque, catégories d'établissements, monopole bancaire et banques participatives.",
resume: md`
## L'essentiel — Le droit bancaire et les opérations de banque

- Droit bancaire = droit **institutionnel** (accès, contrôle, sanctions) + droit des **opérations de banque** (contrats avec les clients).
- Sources : **loi 103-12** (2014, remplace la loi 34-03), loi 87-21 (résolution), Code de commerce (livre IV, titre VII), DOC, circulaires du wali **homologuées** par le ministre des finances et publiées au BO (art. 24).
- Établissement de crédit (art. 1) : **réception de fonds du public**, **opérations de crédit**, **moyens de paiement**, à titre de profession habituelle.
- Fonds reçus du public (art. 2) : droit d'en disposer + obligation de restituer ; exclus : comptes d'associés détenant au moins 5 %, dépôts du personnel jusqu'à 10 % des capitaux propres.
- Crédit (art. 3) : fonds mis à disposition **ou** engagement par signature, à titre onéreux ; crédit-bail, affacturage, pension assimilés.
- **Banques** seules pour les fonds à vue ou à 2 ans au plus (art. 12) ; sociétés de financement limitées à leur agrément ; établissements de paiement : comptes de paiement cantonnés (art. 17).
- **Monopole** (art. 18), avec exceptions : crédit commercial, prêts sociaux aux salariés, trésorerie de groupe, émission de titres.
- Exercice illégal : 6 mois à 3 ans et 100 000 à 5 000 000 DH (art. 183).
- **Banques participatives** (art. 54 à 70) : sans intérêt, avis conforme du Conseil supérieur des Ouléma ; mourabaha, ijara, moucharaka, moudaraba, salam, istisna'a ; dépôts d'investissement.
`,
exercices: md`
### Exercice 2 — Qualifier des opérations

Pour chaque situation, indiquez si l'opération relève du monopole bancaire et, si oui, quel type d'agrément elle exige.

1. Une coopérative laitière reçoit de ses adhérents des fonds remboursables à 6 mois, rémunérés à 3 %, et les prête à d'autres agriculteurs.
2. Une société mère prête 2 millions de DH à sa filiale à 100 %.
3. Une société propose au public une carte prépayée rechargeable utilisable chez tous les commerçants affiliés à un réseau de paiement.
4. Une société de financement souhaite ouvrir des comptes à vue à ses clients.

<details><summary>Voir le corrigé</summary>

1. La coopérative recueille des **fonds du public** (article 2) à 6 mois et fait des **opérations de crédit** à titre habituel : c'est une activité d'établissement de crédit. Les fonds étant à un terme inférieur à deux ans, seul un agrément de **banque** le permet (article 12). Sans agrément : délit d'exercice illégal (article 183).
2. **Opération de trésorerie** entre sociétés liées par un contrôle effectif : exception de l'article 18, **pas d'agrément**.
3. Une valeur stockée sur un support électronique, émise contre des fonds et acceptée par des tiers, est de la **monnaie électronique**, moyen de paiement (article 6). L'activité exige un agrément d'**établissement de paiement** (ou de banque).
4. **Impossible** : les fonds à vue sont réservés aux banques (article 12). Une société de financement peut seulement être autorisée à recevoir des fonds d'un terme **supérieur à un an** (article 14).

</details>

### Exercice 3 — Financer un équipement en finance participative

La société Fès Céramique veut acquérir un four de 900 000 DH par l'intermédiaire d'une banque participative.

1. Décrivez le montage en **mourabaha** et en **ijara montahia bi-tamlik**.
2. Dans une mourabaha, la banque achète le four 900 000 DH et le revend avec une marge convenue de 12 %, payable en 36 mensualités égales. Calculez le prix de revente et la mensualité.
3. Pourquoi ce montage n'est-il pas un prêt à intérêt ?

<details><summary>Voir le corrigé</summary>

1. **Mourabaha** : la banque achète le four, en devient propriétaire, puis le **revend** à Fès Céramique à son coût d'acquisition augmenté d'une **marge convenue d'avance**, payable à terme (article 58-a). **Ijara montahia bi-tamlik** : la banque achète le four et le **loue** à l'entreprise ; au terme de la location, la **propriété est transférée** au client selon les modalités convenues (article 58-b).
2. Prix de revente : $900\,000 \times 1{,}12 =$ **1 008 000 DH** ; mensualité : $1\,008\,000 / 36 =$ **28 000 DH**.
3. La banque ne prête pas de l'argent contre un intérêt : elle **achète et revend un bien** dont elle a été propriétaire et dont elle a supporté le risque. La marge est fixée une fois pour toutes dans le prix ; elle n'augmente pas avec le temps comme un intérêt. Le produit doit avoir reçu l'**avis conforme** du Conseil supérieur des Ouléma (articles 54 et 62).

</details>
`,
qcm: [
{ q: "La loi qui régit aujourd'hui les établissements de crédit au Maroc est la loi :", choix: ["103-12", "34-03", "17-99", "15-95"], bonne: 0, explication: "La loi 103-12 de 2014 a abrogé la loi 34-03 (article 196)." },
{ q: "Laquelle de ces activités n'est pas l'une des trois opérations de banque de l'article premier ?", choix: ["Le conseil en gestion de patrimoine", "La réception de fonds du public", "Les opérations de crédit", "La mise à disposition de moyens de paiement"], bonne: 0, explication: "Le conseil est un service d'investissement, opération connexe (articles 7 et 8)." },
{ q: "Seules les banques peuvent recevoir du public des fonds à vue ou d'un terme :", choix: ["Égal ou inférieur à deux ans", "Supérieur à cinq ans", "Égal ou inférieur à six mois", "Quelconque, sans limite"], bonne: 0, explication: "Article 12 de la loi 103-12." },
{ q: "Une caution accordée par une banque moyennant une commission est :", choix: ["Une opération de crédit par signature", "Un moyen de paiement", "Un dépôt", "Une opération interdite aux banques"], bonne: 0, explication: "L'article 3 vise l'engagement par signature pris à titre onéreux." },
{ q: "Un grossiste qui accorde 60 jours de délai de paiement à ses clients :", choix: ["Bénéficie d'une exception au monopole bancaire", "Doit être agréé comme société de financement", "Commet un délit d'exercice illégal", "Doit adhérer au fonds de garantie des dépôts"], bonne: 0, explication: "Le crédit commercial à ses contractants est permis par l'article 18." },
{ q: "Les fonds des comptes de paiement d'un établissement de paiement sont :", choix: ["Cantonnés sur un compte séparé et insaisissables par ses créanciers", "Librement utilisables pour financer ses crédits", "Versés à Bank Al-Maghrib", "Garantis par l'État sans plafond"], bonne: 0, explication: "Article 17 de la loi 103-12." },
{ q: "Les circulaires du wali de Bank Al-Maghrib prises en application de la loi 103-12 sont :", choix: ["Homologuées par arrêté du ministre des finances et publiées au Bulletin officiel", "Votées par le Parlement", "Applicables sans publication", "Approuvées par le Conseil de la concurrence"], bonne: 0, explication: "Article 24 de la loi 103-12." },
{ q: "Dans une banque participative, le contrat par lequel la banque achète un bien puis le revend au client avec une marge convenue d'avance est :", choix: ["La mourabaha", "La moudaraba", "Le salam", "L'ijara tachghilia"], bonne: 0, explication: "Article 58-a de la loi 103-12." },
{ q: "Les produits des banques participatives doivent recevoir l'avis conforme :", choix: ["Du Conseil supérieur des Ouléma", "Du Conseil de la concurrence", "De l'AMMC", "Du conseil national du crédit et de l'épargne"], bonne: 0, explication: "Articles 54 et 62 de la loi 103-12." },
{ q: "L'exercice habituel d'opérations de banque sans agrément est puni d'une amende pouvant atteindre :", choix: ["5 000 000 DH", "200 000 DH", "50 000 DH", "1 000 000 DH"], bonne: 0, explication: "Article 183 : 100 000 à 5 000 000 DH et 6 mois à 3 ans, ou l'une de ces peines." },
],
},
2: {
titre: "L'agrément, la gouvernance et le contrôle des établissements de crédit",
description: "Agrément bancaire par le wali de Bank Al-Maghrib, conditions d'exercice, seuils d'actionnariat, contrôle interne, mesures et sanctions, retrait d'agrément.",
resume: md`
## L'essentiel — Agrément, gouvernance et contrôle

- **Agrément** préalable du wali de Bank Al-Maghrib, après avis du **comité des établissements de crédit** (art. 34) ; liste publiée au BO (art. 48).
- Forme : SA à capital fixe ou coopérative à capital variable ; établissement de paiement : SA ou SARL (art. 35) ; **administrateurs indépendants** sans actions.
- **Capital minimum** libéré fixé par circulaire (art. 36) ; actif net au moins égal à ce minimum (art. 37).
- **Honorabilité** des fondateurs et dirigeants (art. 38) ; non-cumul des fonctions (art. 44).
- Nouvel agrément : fusion, absorption (art. 42), changement de nationalité, de contrôle ou d'activité (art. 43).
- Actionnariat : **5 %** déclaration sous 30 jours (art. 93) ; **10, 20, 30 %** accord préalable (art. 94).
- Contrôle interne, comité d'audit et comité des risques (art. 77-78) ; règles prudentielles (art. 76) ; 2 commissaires aux comptes approuvés par BAM (art. 99).
- Échelle : mise en garde (85), avertissement (88), injonction et plan de redressement (86), appel aux actionnaires (87), sanction pécuniaire ≤ **1/5 du capital minimum** (173).
- Sanctions de l'art. 178 si mise en garde ou avertissement sans effet : suspension de dirigeants, restriction d'opérations, administrateur provisoire, **retrait d'agrément**.
- Retrait (art. 52) : à la demande, non-usage 12 mois, inactivité 6 mois, conditions non remplies, situation irrémédiablement compromise, sanction.
`,
exercices: md`
### Exercice 2 — Le projet de la Banque Atlantique

Un groupe d'investisseurs veut créer la Banque Atlantique à Casablanca. On suppose que le capital minimum exigé des banques est de 200 millions de DH.

1. Quelle autorité délivre l'agrément ? Quelle instance est consultée ?
2. Les fondateurs proposent une SARL au capital de 150 millions de DH, libéré à moitié. Que leur répondez-vous ?
3. L'un des fondateurs a été condamné définitivement pour infraction à la législation des changes. Peut-il siéger au conseil ?
4. Deux ans après l'agrément, la banque n'a toujours ouvert aucune agence. Que risque-t-elle ?

<details><summary>Voir le corrigé</summary>

1. Le **wali de Bank Al-Maghrib**, après avis du **comité des établissements de crédit** (article 34).
2. Deux obstacles : la **forme** (une banque est une SA à capital fixe ou une coopérative à capital variable, article 35) et le **capital** (au moins égal au capital minimum, **intégralement libéré**, article 36). Il faut une SA au capital d'au moins 200 millions de DH entièrement libéré.
3. **Non** : la condamnation irrévocable pour infraction à la législation des changes est une cause d'interdiction (article 38-2). Passer outre est puni de 6 mois à 3 ans et de 100 000 à 1 000 000 de DH, ou de l'une de ces peines (article 185).
4. Une banque qui n'a pas fait usage de son agrément dans les **12 mois** de sa notification s'expose au **retrait d'agrément** (article 52), après avis de la commission de discipline, puis à la liquidation (article 144).

</details>

### Exercice 3 — Qui fait quoi ?

Associez chaque mesure à son fondement et à sa condition.

1. Bank Al-Maghrib interdit à une banque de verser un dividende.
2. Bank Al-Maghrib demande aux actionnaires détenant 8 % et siégeant au conseil d'apporter des fonds.
3. Le wali suspend le directeur général.
4. Bank Al-Maghrib adresse à une banque une mise en garde.

<details><summary>Voir le corrigé</summary>

1. **Article 91** : possible en cas de non-respect des règles comptables (71), prudentielles (76) ou de contrôle interne (77), au lieu ou en plus des sanctions disciplinaires.
2. **Article 87** : appel aux actionnaires d'au moins **5 %** membres des organes, quand les moyens de financement du **plan de redressement** (article 86) sont jugés insuffisants.
3. **Article 178** : sanction disciplinaire, possible si une **mise en garde ou un avertissement** sont restés sans effet, **après avis de la commission de discipline**.
4. **Article 85** : en cas de **manquement aux usages de la profession**, après avoir mis les dirigeants en demeure de s'expliquer.

</details>
`,
qcm: [
{ q: "L'agrément d'un établissement de crédit est délivré par :", choix: ["Le wali de Bank Al-Maghrib", "Le ministre de la justice", "Le Chef du gouvernement", "L'association professionnelle des banques"], bonne: 0, explication: "Après avis du comité des établissements de crédit (article 34)." },
{ q: "Un établissement de crédit ayant son siège au Maroc prend la forme :", choix: ["D'une société anonyme à capital fixe ou d'une coopérative à capital variable", "D'une SARL ou d'une société en nom collectif", "D'une association", "D'un groupement d'intérêt économique"], bonne: 0, explication: "Article 35, sauf statut particulier." },
{ q: "Une personne dont la participation atteint 5 % du capital d'une banque doit :", choix: ["Le déclarer à Bank Al-Maghrib et à la banque dans les 30 jours", "Obtenir un nouvel agrément", "Obtenir l'accord préalable du ministre", "Rien, seul le seuil de 50 % compte"], bonne: 0, explication: "Article 93 : déclaration par lettre recommandée (l'article 92 vise l'opposition à la nomination d'un dirigeant)." },
{ q: "L'accord préalable de Bank Al-Maghrib est requis pour franchir les seuils de :", choix: ["10 %, 20 % et 30 %", "5 % et 50 %", "25 % et 75 %", "33 % et 66 %"], bonne: 0, explication: "Article 94." },
{ q: "Un changement de contrôle d'un établissement de crédit exige :", choix: ["Un nouvel agrément", "Une simple déclaration", "L'accord des clients", "Une publication dans la presse uniquement"], bonne: 0, explication: "Article 43." },
{ q: "La sanction pécuniaire de l'article 173 est plafonnée au :", choix: ["Cinquième du capital minimum", "Dixième du total de bilan", "Double du bénéfice", "Capital social réel"], bonne: 0, explication: "Article 173 de la loi 103-12." },
{ q: "Le wali peut suspendre des dirigeants ou retirer l'agrément à titre de sanction lorsque :", choix: ["Une mise en garde ou un avertissement sont restés sans effet", "La banque change d'adresse", "Un client se plaint une fois", "Le bénéfice baisse de 10 %"], bonne: 0, explication: "Article 178, après avis de la commission de discipline." },
{ q: "Les établissements de crédit doivent instituer, au sein de leur conseil :", choix: ["Un comité d'audit et un comité des risques", "Un comité des rémunérations seulement", "Un comité d'entreprise", "Un comité de médiation"], bonne: 0, explication: "Article 78." },
{ q: "Un établissement qui n'a pas fait usage de son agrément dans un délai de 12 mois :", choix: ["Peut se voir retirer son agrément", "Voit son agrément prolongé automatiquement", "Doit payer une amende fixe de 1 000 DH", "Devient société de financement"], bonne: 0, explication: "Article 52." },
{ q: "Après deux mandats consécutifs de trois ans dans une banque, un commissaire aux comptes :", choix: ["Ne peut être renouvelé qu'après un délai de trois ans", "Est renouvelé automatiquement", "Devient administrateur", "Doit être remplacé par Bank Al-Maghrib elle-même"], bonne: 0, explication: "Article 101, sous réserve de l'approbation de Bank Al-Maghrib." },
],
},
3: {
titre: "Le compte bancaire",
description: "Le compte bancaire au Maroc : ouverture, droit au compte, compte à vue et effet novatoire, intérêts trimestriels, contre-passation, clôture et comptes inactifs.",
resume: md`
## L'essentiel — Le compte bancaire

- Compte **à vue** ou **à terme** (C. com. 487) ; convention **écrite** remise au client (loi 103-12, art. 151).
- Ouverture : vérification de l'identité et du domicile (CNI, carte de séjour, passeport) ou de la forme et des pouvoirs pour une société (art. 488).
- **Droit au compte** : refus par lettre recommandée → Bank Al-Maghrib désigne une banque, services limités possibles aux opérations de caisse (art. 150).
- Comptes d'un même client **indépendants** sauf stipulation (art. 489) ; comptes collectifs avec ou sans solidarité (art. 490).
- Compte à vue (art. 493) : relevé unique, créances réciproques, **solde provisoire** à tout instant.
- **Effet novatoire** : les créances inscrites perdent leur individualité ; sûretés éteintes sauf report convenu (art. 498).
- Solde débiteur occasionnel remboursable sans délai : pas de crédit sans accord (art. 499) ; découvert supprimé seulement avec écrit et préavis ≥ 60 jours (art. 501, 525).
- Intérêts de plein droit, arrêtés chaque **trimestre** et capitalisés (art. 495, 497) ; relevé au moins tous les **3 mois** (art. 491), preuve jusqu'à preuve contraire (loi 103-12, art. 156).
- **Contre-passation** d'un effet impayé : faculté, éteint la créance cambiaire, effet restitué (art. 502).
- Clôture : client sans préavis ; inactivité 1 an + notification + **60 jours** (art. 503) ; liquidation et solde définitif (art. 504) ; comptes sans opération depuis **10 ans** → CDG puis Trésor après 5 ans (loi 103-12, art. 152).
`,
exercices: md`
### Exercice 2 — Les intérêts débiteurs d'un trimestre

Le compte de la société Zagora Dattes a été débiteur de 200 000 DH pendant 30 jours, puis de 120 000 DH pendant 60 jours au cours du trimestre. Le taux débiteur convenu est de 9 % par an, sur une base de 360 jours.

1. Calculez les intérêts débiteurs du trimestre.
2. À quelle date et comment sont-ils portés en compte ? Quelle est la conséquence pour le trimestre suivant ?
3. Quelles mentions le relevé doit-il comporter ?

<details><summary>Voir le corrigé</summary>

1. Nombres : $200\,000 \times 30 + 120\,000 \times 60 = 6\,000\,000 + 7\,200\,000 = 13\,200\,000$. Intérêts : $13\,200\,000 \times 9 \% / 360 =$ **3 300 DH**.
2. La créance d'intérêts est **arrêtée en fin de trimestre** et portée **au débit** du compte (article 497). Elle s'ajoute au solde débiteur et **porte à son tour intérêt** au trimestre suivant : c'est une capitalisation trimestrielle.
3. Le relevé indique de façon apparente le **taux**, le **montant** et le **mode de calcul** des intérêts et des commissions (article 496).

</details>

### Exercice 3 — Refus d'ouverture de compte

Mme Ouazzani, auto-entrepreneuse à Oujda, s'est vu refuser l'ouverture d'un compte à vue par deux banques, sans motif.

1. Quelle démarche la loi lui offre-t-elle ? Quelle forme doit prendre sa demande initiale ?
2. Que peut décider Bank Al-Maghrib ? La banque désignée peut-elle limiter les services ?
3. La banque désignée ouvre le compte. Quelles vérifications doit-elle faire avant l'ouverture ?

<details><summary>Voir le corrigé</summary>

1. Le **droit au compte** (article 150 de la loi 103-12) : après avoir demandé l'ouverture par **lettre recommandée avec accusé de réception** et essuyé un refus, elle peut demander à **Bank Al-Maghrib** de désigner un établissement.
2. Si elle estime le refus **non fondé**, Bank Al-Maghrib **désigne** une banque, qui doit ouvrir le compte. Celle-ci peut limiter les services aux **opérations de caisse** (dépôts, retraits).
3. Elle vérifie l'**identité** et le **domicile** au vu de la carte nationale d'identité et enregistre les références des documents (article 488 du Code de commerce), et applique son dispositif de vigilance (connaissance du client, loi 43-05). Une **convention écrite** est signée et remise à la cliente (article 151).

</details>
`,
qcm: [
{ q: "Selon l'article 487 du Code de commerce, le compte en banque est :", choix: ["Soit à vue, soit à terme", "Toujours à terme", "Toujours collectif", "Soit civil, soit commercial"], bonne: 0, explication: "Le compte à vue permet les remises et retraits à tout moment." },
{ q: "Les créances inscrites dans un compte à vue :", choix: ["Perdent leur individualité et sont réputées payées", "Gardent toutes leurs sûretés", "Restent exigibles séparément", "Sont prescrites après un an"], bonne: 0, explication: "C'est l'effet novatoire (article 498)." },
{ q: "Un solde débiteur occasionnel non autorisé :", choix: ["Doit être remboursé sans délai, sauf accord de la banque", "Vaut ouverture de crédit à durée indéterminée", "Est automatiquement transformé en prêt à 5 ans", "Est interdit et nul"], bonne: 0, explication: "Article 499 du Code de commerce." },
{ q: "Les intérêts dus à la banque sur un compte à vue sont arrêtés :", choix: ["Tous les trimestres", "Tous les ans", "Tous les jours", "À la clôture seulement"], bonne: 0, explication: "Article 497 : ils sont reportés au débit et portent intérêt." },
{ q: "Après le retour d'un effet impayé, la contre-passation :", choix: ["Est une faculté de la banque qui éteint la créance cambiaire", "Est une obligation de la banque", "Permet de garder l'effet et le recours contre les signataires", "Est interdite par la loi 103-12"], bonne: 0, explication: "Article 502 : l'effet est restitué au client." },
{ q: "Une copie du relevé de compte doit être envoyée au client au moins :", choix: ["Tous les trois mois", "Tous les ans", "Toutes les semaines", "À sa demande seulement"], bonne: 0, explication: "Article 491 du Code de commerce." },
{ q: "En justice, les relevés de compte établis selon les règles de Bank Al-Maghrib font foi :", choix: ["Jusqu'à preuve du contraire", "De façon irréfutable", "Seulement s'ils sont signés par un notaire", "Jamais"], bonne: 0, explication: "Article 156 de la loi 103-12." },
{ q: "Si le client cesse d'alimenter son compte pendant un an à compter de la dernière opération créditrice (compte débiteur), la banque notifie la clôture et le compte est réputé clôturé faute de réponse dans :", choix: ["60 jours", "8 jours", "6 mois", "10 ans"], bonne: 0, explication: "Article 503 réécrit par la loi 134-12." },
{ q: "Les fonds d'un compte sans opération ni réclamation depuis 10 ans sont versés :", choix: ["À la Caisse de dépôt et de gestion", "Directement à l'État le jour même", "À Bank Al-Maghrib", "Au fonds de garantie des dépôts"], bonne: 0, explication: "Article 152 de la loi 103-12 ; après 5 ans de plus, ils sont acquis au Trésor." },
{ q: "Sauf stipulation contraire, plusieurs comptes d'un même client dans une même banque :", choix: ["Fonctionnent indépendamment les uns des autres", "Sont automatiquement fusionnés", "Se compensent chaque jour", "Doivent être clôturés"], bonne: 0, explication: "Article 489 du Code de commerce." },
],
},
4: {
titre: "Le secret bancaire et la lutte contre le blanchiment",
description: "Secret bancaire au Maroc (articles 180-181 de la loi 103-12, article 446 du Code pénal), centralisation des incidents de chèques, loi 43-05 et ANRF.",
resume: md`
## L'essentiel — Secret bancaire et lutte contre le blanchiment

- **Secret professionnel** (art. 180) : dirigeants, salariés, membres des instances, contrôleurs, toute personne connaissant des informations sur les établissements ; sanction : **article 446 du Code pénal**.
- Violation = délit pénal + faute civile de la banque (DOC, art. 77-78).
- **Inopposable** (art. 181) à Bank Al-Maghrib, à l'autorité judiciaire dans une **procédure pénale**, aux autorités étrangères liées par une convention d'échange d'informations **fiscales**, outre les cas prévus par la loi.
- Communications permises si nécessaires : agences de notation, opérations de crédit, cessions, prises de participation, externalisation, entités du groupe, et **avec l'accord du client** ; destinataires tenus à la confidentialité.
- Services de BAM (art. 160) : incidents de paiement de chèques (non régularisés gardés 10 ans, interdictions judiciaires 1 à 5 ans, infractions 5 ans) ; chèques irréguliers (oppositions, comptes clôturés).
- Blanchiment : placement, empilement, intégration.
- **Loi 43-05** modifiée par la **loi 12-18** (2021) : **ANRF** ; BAM veille au respect (art. 96) ; dispositif de vigilance obligatoire (art. 97).
- Obligations : connaissance du client et du **bénéficiaire effectif**, approche par les risques, surveillance, **déclaration de soupçon** sans délai, conservation des documents, organisation interne.
- La déclaration de soupçon lève légalement le secret ; ne jamais **prévenir** le client.
`,
exercices: md`
### Exercice 2 — Le secret face aux proches et aux autorités

Dites si la banque doit répondre, et pourquoi.

1. Bank Al-Maghrib, lors d'un contrôle sur place, demande la liste des 20 plus gros débiteurs de l'agence.
2. Le fils majeur d'un client hospitalisé demande le solde du compte de son père « pour payer la clinique ».
3. Le client lui-même a signé une autorisation permettant à son notaire d'obtenir ses relevés.
4. Une administration fiscale étrangère, liée au Maroc par une convention bilatérale d'échange d'informations fiscales, demande des informations sur un résident de son pays.

<details><summary>Voir le corrigé</summary>

1. **Oui** : le secret n'est pas opposable à Bank Al-Maghrib (article 181), qui contrôle sur place et sur documents (articles 80 et 82).
2. **Non** : le fils n'est ni titulaire, ni mandataire, ni autorité visée par la loi. Il peut obtenir une **procuration** de son père ou, à défaut, passer par les voies légales.
3. **Oui** : la banque peut communiquer les informations lorsque la personne concernée l'a **autorisé** (article 180).
4. **Oui**, dans le cadre de la convention : l'article 181 vise les autorités d'États ayant conclu avec le Maroc une convention bilatérale d'**échange d'informations en matière fiscale**.

</details>

### Exercice 3 — Repérer les signaux d'alerte

Pour chaque situation, dites si elle doit éveiller la vigilance de la banque et ce qu'elle doit faire.

1. Une société de négoce créée il y a deux mois, sans salarié, reçoit 4 millions de DH de virements de l'étranger et les renvoie aussitôt vers d'autres pays.
2. Un commerçant de Tanger dépose chaque soir sa recette en espèces, cohérente avec son chiffre d'affaires déclaré.
3. Un client refuse d'indiquer qui contrôle la société dont il ouvre le compte.
4. Un client fractionne systématiquement ses dépôts en espèces en montants juste inférieurs au seuil de contrôle interne de la banque.

<details><summary>Voir le corrigé</summary>

1. **Alerte forte** : flux sans rapport avec la taille et l'ancienneté de la société, transit rapide vers l'étranger (empilement). Analyse renforcée et, si le doute persiste, **déclaration de soupçon** à l'ANRF.
2. **Pas d'alerte** : opérations cohérentes avec le **profil** connu du client. La vigilance n'est pas la suspicion généralisée.
3. **Alerte** : la banque doit identifier le **bénéficiaire effectif**. Sans cette information, elle ne doit pas entrer en relation ; elle examine si une déclaration s'impose.
4. **Alerte** : le **fractionnement** pour échapper aux contrôles est un indice classique de placement de fonds illicites. Analyse et déclaration de soupçon si le doute est confirmé, sans prévenir le client.

</details>
`,
qcm: [
{ q: "Le secret professionnel bancaire est sanctionné par :", choix: ["L'article 446 du Code pénal", "L'article 77 du Code de commerce", "Une simple amende de Bank Al-Maghrib", "Aucune sanction"], bonne: 0, explication: "Article 180 de la loi 103-12." },
{ q: "Le secret bancaire est opposable :", choix: ["À l'épouse du client qui demande ses soldes", "À Bank Al-Maghrib", "Au juge pénal", "Aux autorités fiscales étrangères conventionnées"], bonne: 0, explication: "Les trois autres sont visés par l'article 181." },
{ q: "Le secret pèse :", choix: ["Sur tout le personnel de la banque et sur les contrôleurs", "Seulement sur le directeur général", "Seulement sur les administrateurs", "Seulement pendant le contrat de travail"], bonne: 0, explication: "Article 180 : toute personne qui participe à la gestion ou est employée." },
{ q: "La banque peut communiquer une information couverte par le secret à un tiers :", choix: ["Si le client l'y a autorisée", "Si le tiers est un ami du directeur", "Si l'information est ancienne", "Jamais, dans aucun cas"], bonne: 0, explication: "Article 180, dernier alinéa." },
{ q: "Les incidents de paiement de chèques non régularisés sont conservés par le service de centralisation pendant :", choix: ["10 ans", "1 an", "3 mois", "30 ans"], bonne: 0, explication: "Article 160 de la loi 103-12." },
{ q: "L'Autorité nationale du renseignement financier (ANRF) a été instituée par la réforme de la loi 43-05 opérée par la loi :", choix: ["12-18", "103-12", "31-08", "17-99"], bonne: 0, explication: "Loi 12-18 de 2021." },
{ q: "L'étape du blanchiment qui consiste à introduire de l'argent liquide dans le système financier est :", choix: ["Le placement", "L'intégration", "L'empilement", "La compensation"], bonne: 0, explication: "Puis l'empilement (brouiller la piste) et l'intégration (réinvestir)." },
{ q: "Le bénéficiaire effectif d'une société est :", choix: ["La personne physique qui la contrôle réellement", "Son commissaire aux comptes", "Sa banque principale", "Son plus gros client"], bonne: 0, explication: "La banque doit l'identifier dans le cadre de la connaissance du client." },
{ q: "Après une déclaration de soupçon, la banque :", choix: ["Ne doit pas en informer le client", "Doit prévenir le client par écrit", "Doit clôturer tous les comptes du client le jour même", "Doit publier la déclaration"], bonne: 0, explication: "Prévenir le client serait une faute grave." },
{ q: "Bank Al-Maghrib veille au respect, par les établissements qu'elle contrôle, des règles contre le blanchiment en vertu de :", choix: ["L'article 96 de la loi 103-12", "L'article 446 du Code pénal", "L'article 502 du Code de commerce", "L'article 17 de la loi 17-99"], bonne: 0, explication: "L'article 97 impose aussi un dispositif de vigilance et de veille interne." },
],
},
5: {
titre: "La protection de la clientèle et la responsabilité du banquier",
description: "Protection du client bancaire : convention, affichage des taux, TMIC, réclamation, médiation bancaire, rupture abusive de crédit, soutien abusif.",
resume: md`
## L'essentiel — Protection de la clientèle et responsabilité du banquier

- Transparence : convention écrite (art. 151), affichage des taux, commissions et **dates de valeur** (art. 154), relevé détaillé (C. com. 496), fermeture d'agence annoncée 2 mois avant (art. 155).
- Le maximum des intérêts du **dahir de 1913** ne s'applique pas aux banques (art. 153) ; le ministre des finances peut fixer par arrêté les **taux maximum des intérêts conventionnels** (art. 51).
- Le **TEG** intègre frais et assurances ; la loi 31-08 encadre le crédit au consommateur.
- Recours : **réclamation** à la banque (art. 157), **médiation** (art. 158, Centre marocain de médiation bancaire, gratuite sous 1 million de DH), saisine de **Bank Al-Maghrib** (art. 159), tribunal.
- **Rupture abusive** : découvert à durée indéterminée supprimé sans écrit ni préavis de 60 jours, hors cessation notoire des paiements ou faute lourde (C. com. 525).
- **Soutien abusif** : crédits maintenus à une entreprise irrémédiablement compromise ; action des autres créanciers (DOC, art. 77-78).
- Devoir de **vigilance** (anomalies apparentes) et de **non-ingérence** (pas de contrôle d'opportunité).
- Devoir de **mise en garde** envers l'emprunteur non averti.
- Intermédiaires en opérations de banque : mandat, personne morale, garantie financière, autorisation de BAM s'ils reçoivent des fonds (art. 161 à 171).
- Sanction pécuniaire possible pour manquement aux articles 152, 154, 155, 157 et 159 (art. 173).
`,
exercices: md`
### Exercice 2 — Le chèque falsifié

M. Idrissi découvre qu'un chèque de 48 000 DH a été débité de son compte. Sa signature a été grossièrement imitée : l'écriture est différente et le nom est mal orthographié. Le chèque a été payé au guichet à un inconnu.

1. Sur quel fondement M. Idrissi peut-il agir contre sa banque ?
2. La banque soutient qu'elle n'a pas à contrôler les opérations de ses clients. Que répondez-vous ?
3. Quelles démarches successives conseillez-vous ?

<details><summary>Voir le corrigé</summary>

1. La **responsabilité contractuelle** de la banque, dépositaire des fonds : elle a payé sur un ordre qui n'émanait pas de son client, et doit restituer les fonds débités à tort.
2. Le principe de **non-ingérence** interdit à la banque de juger l'**opportunité** des opérations, mais le **devoir de vigilance** l'oblige à vérifier leur **régularité apparente**. Une signature grossièrement imitée et un nom mal orthographié sont des anomalies décelables par un employé normalement attentif : la banque a commis une faute.
3. Opposition et plainte pour le vol ou la falsification ; **réclamation écrite** à la banque (article 157) ; à défaut de solution, **médiation bancaire** (gratuite, litige inférieur à un million de DH) ; saisine de **Bank Al-Maghrib** (article 159) ; enfin le **tribunal**.

</details>

### Exercice 3 — Le crédit à la consommation de Mme Ziani

Mme Ziani, vendeuse en CDD avec un salaire net de 4 500 DH, se voit proposer par une société de financement un crédit de 60 000 DH sur 48 mois. Elle rembourse déjà un crédit dont la mensualité est de 1 200 DH. La mensualité du nouveau crédit serait de 1 550 DH.

1. Calculez son taux d'endettement après le nouveau crédit.
2. Quel devoir pèse sur le prêteur envers une emprunteuse non avertie ?
3. Le contrat indique un taux nominal de 11 %, mais des frais de dossier et une assurance obligatoire s'ajoutent. Quel taux faut-il regarder pour vérifier le respect du taux maximum ?

<details><summary>Voir le corrigé</summary>

1. Mensualités totales : $1\,200 + 1\,550 = 2\,750$ DH ; taux d'endettement : $2\,750 / 4\,500 \approx$ **61,1 %**. Il lui resterait 1 750 DH par mois pour vivre : l'endettement est manifestement excessif.
2. Un devoir de **mise en garde** : vérifier les capacités de remboursement et alerter sur le risque d'endettement excessif. Accorder ce crédit sans mise en garde engagerait la responsabilité du prêteur.
3. Le **taux effectif global (TEG)**, qui intègre les frais et l'assurance obligatoire : c'est lui qui doit rester inférieur au **taux maximum des intérêts conventionnels** fixé par arrêté (article 51).

</details>
`,
qcm: [
{ q: "Le maximum des intérêts conventionnels fixé par le dahir du 9 octobre 1913 :", choix: ["Ne s'applique pas aux opérations de crédit des établissements de crédit", "S'applique à tous les crédits bancaires", "A été remplacé par la loi 17-99", "Ne concerne que les banques participatives"], bonne: 0, explication: "Article 153 de la loi 103-12." },
{ q: "Les taux maximum des intérêts conventionnels peuvent être fixés par :", choix: ["Arrêté du ministre chargé des finances", "Chaque banque librement", "Le Conseil de la concurrence", "Le tribunal de commerce"], bonne: 0, explication: "Article 51, après avis du comité des établissements de crédit." },
{ q: "Avant de saisir le Centre marocain de médiation bancaire, le client doit :", choix: ["Adresser une réclamation à sa banque", "Saisir le tribunal", "Obtenir l'accord de Bank Al-Maghrib", "Clôturer son compte"], bonne: 0, explication: "La réclamation préalable est obligatoire." },
{ q: "Selon Bank Al-Maghrib, la médiation bancaire institutionnelle est gratuite pour les litiges inférieurs à :", choix: ["Un million de DH", "10 000 DH", "100 millions de DH", "500 DH"], bonne: 0, explication: "Au-delà, une médiation conventionnelle payante est proposée." },
{ q: "Une ouverture de crédit à durée indéterminée ne peut être supprimée, hors faute lourde ou cessation notoire des paiements, qu'avec un préavis d'au moins :", choix: ["60 jours", "8 jours", "1 an", "24 heures"], bonne: 0, explication: "Article 525 du Code de commerce." },
{ q: "Le soutien abusif consiste à :", choix: ["Maintenir des crédits à une entreprise irrémédiablement compromise", "Refuser un crédit à une entreprise saine", "Divulguer le solde d'un client", "Facturer des frais de tenue de compte"], bonne: 0, explication: "Il crée une apparence de solvabilité qui trompe les autres créanciers." },
{ q: "Le devoir de non-ingérence signifie que la banque :", choix: ["N'a pas à juger l'opportunité des opérations de son client", "Ne doit jamais vérifier une signature", "Peut refuser tout virement sans motif", "Doit approuver chaque achat du client"], bonne: 0, explication: "Il est limité par le devoir de vigilance et par la lutte contre le blanchiment." },
{ q: "Toute personne lésée par un manquement d'une banque à la loi 103-12 peut saisir :", choix: ["Bank Al-Maghrib", "L'ACAPS", "L'AMMC", "La Cour des comptes"], bonne: 0, explication: "Article 159." },
{ q: "L'intermédiaire en opérations de banque doit notamment :", choix: ["Agir sur mandat d'une banque et être une personne morale", "Être une banque agréée", "Se porter ducroire", "Être un fonctionnaire"], bonne: 0, explication: "Articles 161, 163 et 165." },
{ q: "La fermeture d'une agence bancaire doit être annoncée à la clientèle au moins :", choix: ["Deux mois avant", "Une semaine avant", "Le jour même", "Un an avant"], bonne: 0, explication: "Article 155 : transfert ou clôture sans frais." },
],
},
6: {
titre: "Les difficultés des banques et la garantie des dépôts",
description: "Difficultés bancaires au Maroc : administrateur provisoire, fonds collectif de garantie des dépôts, plafond par déposant, liquidation, réforme de la loi 87-21.",
resume: md`
## L'essentiel — Difficultés des banques et garantie des dépôts

- Les établissements de crédit échappent à la prévention et au traitement des difficultés du livre V du Code de commerce (art. 113).
- Injonction et **plan de redressement** (art. 86), appel aux actionnaires ≥ 5 % (art. 87).
- **Administrateur provisoire** nommé par le wali (art. 89, 114 ; directement en urgence, art. 126) : organes suspendus, pouvoirs transférés, actions des dirigeants incessibles (art. 117).
- Nullité des paiements et sûretés suspects des **6 mois** précédents (art. 119, 148) ; pas de résiliation automatique des contrats (art. 122).
- Solutions (art. 115) : liquidation, cession totale ou partielle, structure ad hoc pour les actifs compromis, scission.
- **Fonds collectif de garantie des dépôts** (art. 128) et fonds des banques participatives (art. 67), gérés par une société gestionnaire (art. 132) : indemnisation et concours préventifs.
- Exclus (art. 131) : autres établissements de crédit, filiales, dirigeants, actionnaires ≥ **5 %** ; dépôts d'investissement exclus (art. 68).
- Plafond **par déposant**, fixé par Bank Al-Maghrib (art. 138) ; fonds subrogé ; privilège après le Trésor pour ses concours (art. 139).
- Liquidation : liquidateur nommé par le **wali** (art. 144-146), déposants dispensés de déclarer leurs créances (art. 147), règlements interbancaires non annulables (art. 149).
- Comité de coordination des risques systémiques (art. 108-111) ; **loi 87-21** (2026) : régime de résolution, autorité présidée par le wali, pertes d'abord supportées par les actionnaires.
`,
exercices: md`
### Exercice 2 — Indemniser une famille

**Le plafond d'indemnisation est de 80 000 DH par déposant** (circulaire 22/G/2006 de Bank Al-Maghrib). La banque de la famille Benjelloun est mise en liquidation.

| Titulaire | Dépôts |
|---|---|
| M. Benjelloun | Compte à vue 50 000 DH ; dépôt à terme 70 000 DH |
| Mme Benjelloun | Compte à vue 30 000 DH |
| Compte joint des époux | 40 000 DH |

Le compte joint est réparti à parts égales entre les époux pour le calcul de la garantie.

1. Calculez l'indemnité de chacun.
2. Combien la famille perd-elle provisoirement ?
3. Comment aurait-elle pu mieux se protéger ?

<details><summary>Voir le corrigé</summary>

1. M. Benjelloun : $50\,000 + 70\,000 + 20\,000 = 140\,000$ DH de dépôts couverts → indemnité **80 000 DH**. Mme Benjelloun : $30\,000 + 20\,000 = 50\,000$ DH → indemnité **50 000 DH**.
2. Dépôts totaux : $50\,000 + 70\,000 + 30\,000 + 40\,000 = 190\,000$ DH ; indemnités : 130 000 DH ; reste **60 000 DH**, qui devient une créance sur la liquidation (sans obligation de la déclarer, article 147).
3. Le plafond s'applique **par déposant et par établissement** : répartir ses avoirs entre plusieurs banques solides permet de rester sous le plafond dans chacune. Une partie de l'épargne peut aussi être placée en titres (OPCVM, bons du Trésor), qui ne sont pas des dépôts de la banque.

</details>

### Exercice 3 — L'administration provisoire de la Banque du Rif

Bank Al-Maghrib nomme un administrateur provisoire à la Banque du Rif.

1. Que deviennent le conseil d'administration et l'assemblée générale ?
2. Le président veut vendre ses actions la semaine suivante. Est-ce possible ?
3. Un client voit dans la nomination une raison de mettre fin à son crédit-bail avec la banque. A-t-il raison ?
4. L'administrateur provisoire veut vendre l'immeuble du siège. Que lui faut-il ?

<details><summary>Voir le corrigé</summary>

1. Leur fonctionnement est **suspendu** et tous leurs pouvoirs sont **transférés** à l'administrateur provisoire (article 117).
2. **Non** : à compter de la nomination, les actions des membres des organes d'administration et de direction sont **incessibles**, sous peine de nullité, et virées sur un compte bloqué (article 117).
3. **Non** : aucune résiliation ou annulation des contrats en cours ne peut résulter du **seul fait** de la mise sous administration provisoire (article 122).
4. L'**autorisation préalable** de Bank Al-Maghrib, requise pour acquérir ou aliéner des immeubles ou des titres de participation (article 121).

</details>
`,
qcm: [
{ q: "Les établissements de crédit en difficulté relèvent :", choix: ["D'un régime spécial piloté par Bank Al-Maghrib", "Du redressement judiciaire de droit commun du Code de commerce", "Du tribunal administratif", "De l'ACAPS"], bonne: 0, explication: "L'article 113 exclut les procédures du livre V du Code de commerce." },
{ q: "À compter de la nomination de l'administrateur provisoire :", choix: ["Les organes de la banque sont suspendus et leurs pouvoirs lui sont transférés", "Les dépôts sont gelés pendant 10 ans", "Tous les contrats sont résiliés", "La banque est automatiquement liquidée"], bonne: 0, explication: "Article 117." },
{ q: "Les paiements suspects peuvent être annulés s'ils ont été faits dans les :", choix: ["Six mois précédant la désignation de l'administrateur provisoire", "Dix ans précédents", "Quinze jours précédents", "Trois ans précédents"], bonne: 0, explication: "Article 119 (et article 148 pour le liquidateur)." },
{ q: "Le plafond d'indemnisation du fonds de garantie des dépôts s'apprécie :", choix: ["Par déposant", "Par compte", "Par agence", "Par famille"], bonne: 0, explication: "Article 138 : montant maximum par déposant, fixé par Bank Al-Maghrib." },
{ q: "Ne sont pas couverts par la garantie des dépôts les fonds reçus :", choix: ["D'un actionnaire disposant de 6 % des droits de vote", "D'un salarié ordinaire de l'entreprise cliente", "D'une PME cliente", "D'un retraité"], bonne: 0, explication: "Article 131 : exclusion des actionnaires d'au moins 5 %." },
{ q: "Dans une banque participative, les dépôts d'investissement :", choix: ["Sont exclus de la garantie des dépôts", "Sont garantis sans plafond", "Sont garantis par l'État", "Sont transformés en actions"], bonne: 0, explication: "Article 68 de la loi 103-12." },
{ q: "Le liquidateur d'une banque dont l'agrément a été retiré pour situation irrémédiablement compromise est nommé par :", choix: ["Le wali de Bank Al-Maghrib", "Le tribunal de commerce", "L'assemblée générale", "Les déposants"], bonne: 0, explication: "Article 145, par dérogation au Code de commerce." },
{ q: "Dans la liquidation d'un établissement de crédit, les déposants :", choix: ["Sont dispensés de déclarer leurs créances", "Doivent déclarer leurs créances sous 8 jours", "Perdent tous leurs droits", "Deviennent actionnaires"], bonne: 0, explication: "Article 147." },
{ q: "Le comité de coordination et de surveillance des risques systémiques est présidé par :", choix: ["Le wali de Bank Al-Maghrib", "Le ministre de la justice", "Le président de l'AMMC", "Le président de l'ACAPS"], bonne: 0, explication: "Article 110 : il réunit BAM, l'ACAPS et l'AMMC." },
{ q: "La loi 87-21 modifie la loi 103-12 pour :", choix: ["Instituer un régime de résolution des crises bancaires", "Créer les banques participatives", "Supprimer la garantie des dépôts", "Réglementer le chèque"], bonne: 0, explication: "Avec une autorité de résolution présidée par le wali de Bank Al-Maghrib." },
],
},
};

export default chapitres;
