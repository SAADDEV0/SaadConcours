// Fintech et Innovations Financières (S6, filière Gestion financière et fiscale) — compléments par chapitre : description SEO, résumé, exercices 2 et 3, QCM.
const md = String.raw;

const chapitres = {
1: {
titre: "La fintech : définitions, modèles et écosystème",
description: "Définition et segments de la fintech, causes de son essor, seuil de rentabilité et coût d'acquisition, banques et plateformes, écosystème fintech au Maroc.",
resume: md`
## L'essentiel — La fintech

- **Fintech** : innovation financière permise par la technologie, qui crée de nouveaux services, processus ou modèles d'affaires ; aussi les entreprises qui la portent.
- Segments : paiements et transferts, financement, épargne et gestion, assurtech, banque numérique, infrastructures et données, crypto-actifs.
- Causes : smartphone, cloud et API, données, crise de 2008, attentes des clients, statuts réglementaires adaptés.
- Coûts fixes élevés, coût marginal faible : le volume décide du résultat.
- Seuil $= \frac{\text{coûts fixes}}{\text{revenu} - \text{coût variable par transaction}}$.
- Délai de récupération $= \frac{\text{coût d'acquisition}}{\text{marge mensuelle par client}}$.
- Banques et fintech : concurrence, partenariat, rachat, fourniture d'outils ; grandes plateformes = risque de concentration.
- Autorités : Bank Al-Maghrib (banques, établissements de paiement, prêt et don), AMMC (investissement), ACAPS (assurance).
- Loi **103-12** : établissements de paiement, premiers agréments en 2018 ; loi **15-18** : financement collaboratif.
- **Morocco Fintech Center** constitué le 15 janvier 2025 ; protocole Bank Al-Maghrib-BERD en février 2025.
`,
exercices: md`
### Exercice 2 — Le seuil d'une plateforme de transfert

Une fintech de transfert d'argent de la diaspora vers le Maroc supporte 18 millions de DH de coûts fixes par an. Elle facture 25 DH par transfert ; ses coûts variables (partenaires de paiement, conformité) s'élèvent à 13 DH par transfert.

1. Calculez le seuil de rentabilité.
2. La concurrence oblige à baisser le tarif à 20 DH. Que devient le seuil ? Commentez.

<details><summary>Voir le corrigé</summary>

1. Marge : $25 - 13 = 12$ DH ; seuil : $18\,000\,000 / 12 = $ **1,5 million de transferts** par an.
2. Marge : $20 - 13 = 7$ DH ; seuil : $18\,000\,000 / 7 \approx $ **2,57 millions** de transferts. Une baisse de 20 % du prix augmente le seuil de 71 % : avec des coûts fixes élevés, la guerre des prix favorise les acteurs qui ont déjà un très grand volume.

</details>

### Exercice 3 — Concurrence ou partenariat ?

Pour chaque situation, indiquez la relation entre la banque et la fintech.

1. Une banque propose dans son application la solution d'identification à distance développée par une jeune entreprise.
2. Une application de transfert prend à une banque une partie de sa clientèle de la diaspora grâce à des frais plus bas.
3. Un groupe bancaire acquiert la majorité du capital d'une fintech de paiement.

<details><summary>Voir le corrigé</summary>

1. **Fourniture de services** (ou partenariat) : la fintech vend un outil à la banque.
2. **Concurrence** : la fintech attaque un service rentable de la banque.
3. **Rachat** : la banque intègre l'innovation et l'équipe de la fintech.

</details>
`,
qcm: [
{ q: "Le mot fintech vient de la contraction de :", choix: ["Financial technology", "Finance technique", "Final technology", "Financement technique"], bonne: 0, explication: "Technologie financière." },
{ q: "Le modèle économique typique d'une fintech combine :", choix: ["Des coûts fixes élevés et un coût marginal faible", "Des coûts fixes nuls et un coût marginal élevé", "Des coûts uniquement variables", "Une absence de coûts de conformité"], bonne: 0, explication: "Le volume décide du résultat." },
{ q: "Avec 6 millions de DH de coûts fixes et 1,5 DH de marge par transaction, le seuil est de :", choix: ["4 millions de transactions", "9 millions de transactions", "6 millions de transactions", "1,5 million de transactions"], bonne: 0, explication: "6 000 000 / 1,5." },
{ q: "Un coût d'acquisition de 90 DH et une marge mensuelle de 6 DH par client donnent un délai de récupération de :", choix: ["15 mois", "6 mois", "90 mois", "54 mois"], bonne: 0, explication: "90 / 6." },
{ q: "Au Maroc, les établissements de paiement sont agréés par :", choix: ["Bank Al-Maghrib", "L'AMMC", "L'ACAPS", "L'Office des changes"], bonne: 0, explication: "Dans le cadre de la loi 103-12." },
{ q: "Le statut d'établissement de paiement a été créé par la loi :", choix: ["103-12", "15-18", "09-08", "17-99"], bonne: 0, explication: "Loi relative aux établissements de crédit et organismes assimilés." },
{ q: "Le Morocco Fintech Center a été constitué en :", choix: ["Janvier 2025", "Janvier 2015", "Juin 2020", "Décembre 2027"], bonne: 0, explication: "Le 15 janvier 2025, au siège de Bank Al-Maghrib." },
{ q: "Quel facteur n'explique pas l'essor des fintech ?", choix: ["La disparition des smartphones", "Le cloud et les interfaces de programmation", "Les attentes de simplicité des clients", "Les statuts réglementaires adaptés"], bonne: 0, explication: "Le smartphone est au contraire un moteur essentiel." },
{ q: "L'assurtech désigne :", choix: ["Les innovations technologiques dans l'assurance", "Une assurance obligatoire des banques", "Un type de crypto-actif", "Un fonds de garantie public"], bonne: 0, explication: "Souscription en ligne, assurance à l'usage ou paramétrique." },
{ q: "Les régulateurs surveillent l'entrée des grandes plateformes numériques dans la finance surtout en raison du risque :", choix: ["De concentration", "D'inflation", "De change", "De taux"], bonne: 0, explication: "Elles ont déjà des millions de clients et de données." },
],
},
2: {
titre: "Les paiements numériques et les établissements de paiement",
description: "Acteurs d'un paiement par carte, commission commerçant et interchange, coût de l'espèce, établissements de paiement, portefeuille mobile et inclusion.",
resume: md`
## L'essentiel — Les paiements numériques

- Acteurs : porteur, **émetteur** (banque du porteur), commerçant, **acquéreur** (établissement du commerçant), réseau.
- Étapes : autorisation (quelques secondes), compensation, règlement.
- Commission commerçant = interchange (à l'émetteur) + frais de réseau + marge de l'acquéreur.
- Acquisition longtemps assurée surtout par le CMI ; marché ouvert aux établissements de paiement et filiales bancaires depuis le **1er mai 2025**.
- L'espèce a un coût : temps, erreurs, vols, transport, ventes perdues, informalité.
- Comparer : coût du numérique − coût de l'espèce évité + marge sur ventes supplémentaires.
- **Établissement de paiement** (loi 103-12, agréé par Bank Al-Maghrib) : comptes de paiement, paiements, transferts ; ni dépôts ni crédit ; fonds des clients protégés.
- **13,8 millions** de comptes de paiement fin 2024 (+ 33 % sur un an), portés notamment par les aides sociales.
- Interopérabilité : payer ou envoyer de l'argent d'un établissement à un autre.
- Inclusion financière : compte, paiement, épargne, crédit, assurance à coût raisonnable ; stratégie nationale ; obstacles : habitude de l'espèce, méfiance, équipement, fraude.
`,
exercices: md`
### Exercice 2 — Partager une commission

Un client paie 2 400 DH dans un magasin d'électroménager. La commission commerçant est de 1,4 %, dont une interchange de 0,5 % et des frais de réseau de 0,15 % (taux hypothétiques).

1. Calculez la commission totale et la part de chaque acteur.
2. Combien le commerçant reçoit-il ?

<details><summary>Voir le corrigé</summary>

1. Commission : $2\,400 \times 1{,}4 \% = $ **33,60 DH** ; interchange (émetteur) : $2\,400 \times 0{,}5 \% = 12$ DH ; réseau : $2\,400 \times 0{,}15 \% = 3{,}60$ DH ; acquéreur : $33{,}60 - 12 - 3{,}60 = $ **18 DH** (0,75 %).
2. Le commerçant reçoit $2\,400 - 33{,}60 = $ **2 366,40 DH**.

</details>

### Exercice 3 — Envoyer 5 000 DH au Maroc

Un Marocain résidant en Europe envoie l'équivalent de 5 000 DH à sa famille. Une agence facture 60 DH et applique un taux de change moins favorable de 1,5 % que le cours de référence ; une application de transfert facture 20 DH avec un écart de change de 0,8 %.

1. Calculez le coût total de chaque solution.
2. Quel coût annuel économise une famille qui reçoit un transfert par mois ?

<details><summary>Voir le corrigé</summary>

1. Agence : $60 + 5\,000 \times 1{,}5 \% = 60 + 75 = $ **135 DH** (2,7 %) ; application : $20 + 5\,000 \times 0{,}8 \% = 20 + 40 = $ **60 DH** (1,2 %).
2. $(135 - 60) \times 12 = $ **900 DH** par an. L'écart de change est souvent un coût caché plus important que les frais affichés : il faut toujours le compter.

</details>
`,
qcm: [
{ q: "L'émetteur d'une carte est :", choix: ["L'établissement qui a délivré la carte au porteur", "L'établissement du commerçant", "Le réseau international", "Le commerçant"], bonne: 0, explication: "L'acquéreur est l'établissement du commerçant." },
{ q: "La commission d'interchange est versée :", choix: ["À l'émetteur", "Au commerçant", "Au porteur", "À l'État"], bonne: 0, explication: "Elle fait partie de la commission commerçant." },
{ q: "Les trois étapes d'un paiement par carte sont :", choix: ["Autorisation, compensation, règlement", "Émission, impression, distribution", "Commande, livraison, facture", "Ouverture, clôture, archivage"], bonne: 0, explication: "L'autorisation se fait en quelques secondes, le règlement ensuite." },
{ q: "Un établissement de paiement marocain peut :", choix: ["Ouvrir des comptes de paiement et exécuter des transferts", "Accorder des crédits immobiliers", "Collecter des dépôts à terme", "Émettre des actions en bourse pour ses clients"], bonne: 0, explication: "Il ne collecte pas de dépôts et n'accorde pas de crédit." },
{ q: "Selon Bank Al-Maghrib, le nombre de comptes de paiement atteignait à fin 2024 :", choix: ["13,8 millions", "1,38 million", "138 millions", "3,8 millions"], bonne: 0, explication: "En hausse de 33 % sur un an." },
{ q: "Depuis le 1er mai 2025, au Maroc :", choix: ["Le marché de l'acquisition est ouvert aux établissements de paiement et aux filiales bancaires", "Les paiements par carte sont interdits", "Les espèces ne sont plus acceptées", "Les cartes internationales sont supprimées"], bonne: 0, explication: "L'ouverture vise à faire baisser les prix." },
{ q: "Une commission de 1,2 % sur 50 000 DH de ventes par carte coûte :", choix: ["600 DH", "6 000 DH", "60 DH", "1 200 DH"], bonne: 0, explication: "50 000 × 0,012." },
{ q: "L'interopérabilité des portefeuilles mobiles permet :", choix: ["De payer ou d'envoyer de l'argent vers un client d'un autre établissement", "De convertir des crypto-actifs", "D'éviter toute identification", "De supprimer les frais de réseau"], bonne: 0, explication: "Condition essentielle de leur utilité." },
{ q: "L'inclusion financière vise :", choix: ["L'accès de tous à des services financiers adaptés à un coût raisonnable", "La fusion des banques", "La suppression des espèces par la loi", "La hausse des taux d'intérêt"], bonne: 0, explication: "Compte, paiement, épargne, crédit, assurance." },
{ q: "Pour le commerçant, le coût de l'espèce comprend notamment :", choix: ["Les erreurs de caisse, les vols et le transport des fonds", "La commission d'interchange", "Les frais de réseau", "La location du terminal"], bonne: 0, explication: "L'espèce semble gratuite mais ne l'est pas." },
],
},
3: {
titre: "Le financement alternatif : financement collaboratif et prêt en ligne",
description: "Financement collaboratif au Maroc (loi 15-18) : don, prêt, investissement, plafonds, rendement net des prêts, valorisation, dilution et paiement fractionné.",
resume: md`
## L'essentiel — Le financement alternatif

- Les plateformes mettent en relation porteurs de projets et nombreux contributeurs : **désintermédiation** ; le risque reste chez les contributeurs.
- Loi **15-18**, décret 2-21-158, circulaires de Bank Al-Maghrib et de l'AMMC : trois catégories, don, prêt, investissement.
- Agrément : **Bank Al-Maghrib** pour le don et le prêt, **AMMC** pour l'investissement ; plateformes gérées par des sociétés de financement collaboratif agréées.
- Plafonds par projet : don 450 000 DH, prêt 3 millions, investissement 5 millions.
- Plafonds par contributeur personne physique : 250 000, 300 000 et 500 000 DH ; cumul plafonné à 1 million ; investisseurs providentiels hors plafonds.
- Exclus : promotion immobilière, activités politiques ou religieuses ; sociétés faisant appel public à l'épargne ou en procédure collective.
- Rendement net attendu ≈ taux − probabilité de défaut × perte en cas de défaut − frais ; diversifier sur de nombreux projets.
- Valorisation après levée = avant levée + montant levé ; part des nouveaux = montant / valorisation après levée.
- **Dilution** : baisse du pourcentage, pas forcément de la valeur ; titres risqués et peu liquides.
- Crédit en ligne : données alternatives, activité réservée ; paiement fractionné : commission élevée pour le commerçant, risque de surendettement.
`,
exercices: md`
### Exercice 2 — Une levée en catégorie investissement

Une jeune entreprise d'agritech de Meknès lève 3 millions de DH sur une plateforme agréée, sur une valorisation avant levée de 9 millions de DH.

1. La levée respecte-t-elle le plafond par projet ?
2. Calculez la valorisation après levée, la part des contributeurs et celle des fondateurs.
3. Une contributrice, personne physique, souhaite investir 600 000 DH. Est-ce possible ?
4. Deux ans plus tard, l'entreprise lève 5 millions de DH auprès d'un fonds sur une valorisation avant levée de 20 millions. Quelle est la part et la valeur détenues par les contributeurs de la première levée ?

<details><summary>Voir le corrigé</summary>

1. Oui : le plafond de la catégorie investissement est de 5 millions de DH par projet.
2. Après levée : $9 + 3 = 12$ millions ; contributeurs : $3/12 = $ **25 %** ; fondateurs : **75 %**.
3. Non : le plafond par contributeur personne physique est de **500 000 DH**, sauf si elle remplit les conditions d'investisseur providentiel.
4. Le fonds prend $5 / 25 = 20 \%$. Les contributeurs gardent $25 \% \times 0{,}8 = $ **20 %**, d'une valeur de $20 \% \times 25 = $ **5 millions de DH**, contre 3 millions investis : ils sont dilués en pourcentage, mais leur part vaut davantage.

</details>

### Exercice 3 — Projets éligibles ?

Indiquez si chaque projet peut être financé par financement collaboratif au Maroc et dans quelle catégorie.

1. Une association culturelle de Tétouan collecte 300 000 DH de dons pour un festival.
2. Un promoteur cherche 2 millions de DH pour construire un immeuble.
3. Une société cotée à la Bourse de Casablanca veut lever 4 millions de DH auprès du public par une plateforme.
4. Une PME de menuiserie emprunte 800 000 DH pour acheter une machine.

<details><summary>Voir le corrigé</summary>

1. **Oui**, catégorie don (300 000 DH < 450 000 DH).
2. **Non** : la promotion immobilière est exclue.
3. **Non** : une société qui fait appel public à l'épargne ne peut pas utiliser le financement collaboratif.
4. **Oui**, catégorie prêt (800 000 DH < 3 millions de DH).

</details>
`,
qcm: [
{ q: "Au Maroc, le financement collaboratif est encadré par la loi :", choix: ["15-18", "103-12", "43-05", "31-08"], bonne: 0, explication: "Complétée par le décret 2-21-158." },
{ q: "Les plateformes de catégorie investissement sont agréées par :", choix: ["L'AMMC", "Bank Al-Maghrib", "L'ACAPS", "Le ministère de l'Intérieur"], bonne: 0, explication: "Bank Al-Maghrib agrée les catégories prêt et don." },
{ q: "Le plafond par projet en catégorie prêt est de :", choix: ["3 millions de DH", "450 000 DH", "5 millions de DH", "10 millions de DH"], bonne: 0, explication: "450 000 DH pour le don, 5 millions pour l'investissement." },
{ q: "Le cumul des contributions d'une personne physique est plafonné à :", choix: ["1 million de DH", "100 000 DH", "5 millions de DH", "Aucun plafond"], bonne: 0, explication: "Sauf investisseurs providentiels." },
{ q: "Quelle activité est exclue du financement collaboratif au Maroc ?", choix: ["La promotion immobilière", "L'agriculture", "L'artisanat", "Les services numériques"], bonne: 0, explication: "Ainsi que les activités politiques ou religieuses." },
{ q: "Des prêts à 10 %, avec 5 % de défaut, 60 % de perte en cas de défaut et 1 % de frais, rapportent environ :", choix: ["6 %", "10 %", "4 %", "9 %"], bonne: 0, explication: "10 - 5 × 0,6 - 1." },
{ q: "Une levée de 1 million sur une valorisation avant levée de 4 millions donne aux nouveaux investisseurs :", choix: ["20 %", "25 %", "40 %", "80 %"], bonne: 0, explication: "1 / (4 + 1)." },
{ q: "La dilution des fondateurs signifie que :", choix: ["Leur pourcentage du capital baisse", "Leur part perd forcément de la valeur", "Ils quittent l'entreprise", "Leur dette augmente"], bonne: 0, explication: "Si la valorisation monte, leur part peut valoir plus." },
{ q: "Diversifier ses prêts participatifs sur de nombreux projets permet :", choix: ["De rapprocher son rendement de la moyenne attendue", "De supprimer tout défaut", "D'augmenter le taux affiché", "D'éviter les frais"], bonne: 0, explication: "Un défaut isolé pèse peu." },
{ q: "Le principal risque du paiement fractionné pour le consommateur est :", choix: ["Le surendettement", "Le risque de change", "La dilution", "La perte de son compte bancaire"], bonne: 0, explication: "Plusieurs achats fractionnés se cumulent facilement." },
],
},
4: {
titre: "Blockchain, crypto-actifs et monnaies numériques de banque centrale",
description: "Blockchain (hachage, consensus), contrats intelligents, tokenisation, crypto-actifs et stablecoins, VaR, cadre marocain et monnaie numérique de banque centrale.",
resume: md`
## L'essentiel — Blockchain et crypto-actifs

- **Blockchain** : registre partagé, transactions en blocs liés par hachage ; une modification devient visible.
- Fiabilité : hachage (empreinte), distribution des copies, **consensus** (preuve de travail très énergivore, preuve d'enjeu).
- Blockchains publiques ou privées et de consortium.
- **Contrat intelligent** : programme qui s'exécute automatiquement ; **tokenisation** : un actif représenté par des jetons, qui suppose un cadre juridique.
- **Crypto-actif** : valeur numérique sur blockchain, sans émission ni garantie publique ; Bitcoin (2009, 21 millions d'unités au plus), très volatil.
- $VaR = z\,\sigma\,V$, $VaR_T = VaR_1 \sqrt{T}$ ($z = 2{,}326$ à 99 %).
- **Stablecoin** : jeton adossé à des réserves ; taux de couverture = réserves après décote / jetons ; risque de ruée.
- Maroc : en novembre 2017, transactions en monnaies virtuelles = infraction à la réglementation des changes ; mises en garde de Bank Al-Maghrib, du ministère et de l'AMMC.
- Projet de loi sur les crypto-actifs : AMMC (émissions, offres, négociation), Bank Al-Maghrib (jetons adossés, stablecoins) ; pas encore publié au Bulletin officiel à la rédaction du cours.
- **MNBC** : monnaie numérique émise par la banque centrale, cours légal ; de détail ou de gros ; risque de désintermédiation ; étudiée par Bank Al-Maghrib.
`,
exercices: md`
### Exercice 2 — Tokeniser un immeuble de bureaux

Une société propriétaire d'un immeuble de bureaux à Casablanca, évalué à 30 millions de DH, étudie sa tokenisation en 300 000 jetons. Les loyers nets s'élèvent à 1,8 million de DH par an.

1. Quelle est la valeur d'un jeton ? Quel est le rendement locatif ?
2. Un investisseur achète 50 jetons. Combien paie-t-il et quel revenu annuel peut-il attendre ?
3. Quelles conditions juridiques faut-il réunir pour que l'opération protège l'investisseur ?

<details><summary>Voir le corrigé</summary>

1. $30\,000\,000 / 300\,000 = $ **100 DH** par jeton ; rendement : $1{,}8 / 30 = $ **6 %** par an.
2. Il paie $50 \times 100 = 5\,000$ DH et peut attendre $5\,000 \times 6 \% = $ **300 DH** par an (avant frais et impôts, et si les locaux restent loués).
3. Le jeton doit donner un **droit opposable** sur l'immeuble ou sur la société qui le détient ; l'émission doit être autorisée par la réglementation (offre au public, contrôle de l'AMMC) ; il faut un dépositaire, une information complète et des règles de revente. Sans ce cadre, le jeton n'est qu'une inscription informatique.

</details>

### Exercice 3 — Classer les formes numériques de valeur

Classez chaque élément : crypto-actif non adossé, stablecoin, monnaie numérique de banque centrale, monnaie scripturale ou électronique classique.

1. Le solde d'un portefeuille mobile tenu par un établissement de paiement agréé.
2. Le Bitcoin.
3. Un jeton privé dont l'émetteur promet le remboursement à 1 dollar grâce à des réserves.
4. Un dirham numérique émis par Bank Al-Maghrib.

<details><summary>Voir le corrigé</summary>

1. **Monnaie électronique ou scripturale classique** : des dirhams détenus chez un établissement régulé.
2. **Crypto-actif** non adossé : aucune réserve ni garantie.
3. **Stablecoin** : sa solidité dépend des réserves de l'émetteur privé.
4. **MNBC** : émise par la banque centrale, cours légal.

</details>
`,
qcm: [
{ q: "Dans une blockchain, chaque bloc contient :", choix: ["L'empreinte (hachage) du bloc précédent", "Le mot de passe de tous les utilisateurs", "Le bilan de la banque centrale", "Une copie de tous les contrats papier"], bonne: 0, explication: "Modifier un ancien bloc changerait toutes les empreintes suivantes." },
{ q: "La preuve de travail consiste à :", choix: ["Résoudre un calcul coûteux pour ajouter un bloc", "Immobiliser des jetons en garantie", "Faire valider chaque transaction par la banque centrale", "Signer un contrat papier"], bonne: 0, explication: "Elle consomme beaucoup d'électricité." },
{ q: "Un contrat intelligent est :", choix: ["Un programme qui s'exécute automatiquement quand des conditions sont remplies", "Un contrat signé devant notaire", "Un contrat d'assurance-vie", "Un algorithme de prévision des prix"], bonne: 0, explication: "Il est inscrit sur une blockchain." },
{ q: "L'offre de Bitcoin est plafonnée à :", choix: ["21 millions d'unités", "1 million d'unités", "100 millions d'unités", "Aucun plafond"], bonne: 0, explication: "Son émission est programmée." },
{ q: "Une position de 50 000 DH sur un actif de volatilité quotidienne 5 % a une VaR à 99 % sur un jour d'environ :", choix: ["5 815 DH", "2 500 DH", "11 630 DH", "1 163 DH"], bonne: 0, explication: "2,326 × 0,05 × 50 000." },
{ q: "Un stablecoin est :", choix: ["Un jeton privé adossé à des réserves", "Une monnaie émise par la banque centrale", "Un crypto-actif sans aucune réserve", "Un compte de paiement"], bonne: 0, explication: "Sa solidité dépend de la qualité des réserves." },
{ q: "En 2017, l'Office des changes a considéré les transactions en monnaies virtuelles comme :", choix: ["Une infraction à la réglementation des changes", "Un placement garanti", "Une activité libre et encouragée", "Une opération exonérée d'impôt"], bonne: 0, explication: "Les autorités ont aussi mis le public en garde." },
{ q: "Selon le projet de loi marocain présenté publiquement, les stablecoins relèveraient surtout de :", choix: ["Bank Al-Maghrib", "L'ACAPS", "La CNDP", "La DGSSI"], bonne: 0, explication: "L'AMMC superviserait les émissions, offres et négociations de crypto-actifs." },
{ q: "Une monnaie numérique de banque centrale de détail serait :", choix: ["Accessible au public et aurait cours légal", "Réservée aux banques uniquement", "Émise par une entreprise privée", "Un jeton sans valeur fixe"], bonne: 0, explication: "La MNBC de gros est réservée aux établissements financiers." },
{ q: "Le principal risque d'une MNBC pour les banques commerciales est :", choix: ["La désintermédiation de leurs dépôts", "La hausse de leurs commissions", "La disparition de la monnaie", "Le risque de change"], bonne: 0, explication: "Les ménages pourraient transférer leurs dépôts vers la MNBC." },
],
},
5: {
titre: "Néobanques, banque ouverte, gestion automatisée et assurtech",
description: "Banque en ligne, néobanque et banque à la demande, API et banque ouverte, conseillers automatisés et effet des frais, assurance paramétrique et prime.",
resume: md`
## L'essentiel — Banque et assurance numériques

- **Banque en ligne** : offre numérique d'une banque ; **néobanque** : nouvel acteur numérique, parfois établissement de paiement ; **banque à la demande** : services bancaires loués à d'autres entreprises par des API.
- Résultat d'une néobanque = clients × (revenu − coût de service) − coûts fixes − nouveaux clients × coût d'acquisition.
- **API** : échange sécurisé et standardisé entre logiciels.
- **Banque ouverte** : accès de tiers agréés aux données ou initiation de paiements, avec le **consentement** du client ; obligatoire dans l'Union européenne depuis 2018 (deuxième directive sur les services de paiement).
- Conseiller automatisé : questionnaire, profil, allocation, rééquilibrage, frais faibles.
- Effet des frais capitalisés : $V_n = V_0 (1 + r - f)^n$.
- Assurtech : souscription en ligne, assurance à l'usage, microassurance, détection de la fraude.
- **Assurance paramétrique** : indemnité automatique quand un indice franchit un seuil ; rapide mais soumise au **risque de base**.
- Prime pure = probabilité × indemnité ; prime commerciale = prime pure / (1 − chargement).
- Données et IA : scoring, fraude, assistants ; enjeux de biais, d'explicabilité, de protection des données (loi 09-08, CNDP).
`,
exercices: md`
### Exercice 2 — Le coût des frais sur 20 ans

Une épargnante place 50 000 DH pour 20 ans à un rendement brut de 7 % par an. Elle compare un conseiller automatisé (frais de 0,8 % par an) et un fonds traditionnel (frais de 2,3 % par an).

1. Calculez la valeur finale dans les deux cas.
2. Quelle part du gain brut (sans frais) chaque solution laisse-t-elle à l'épargnante ?

<details><summary>Voir le corrigé</summary>

1. Automatisé : $50\,000 \times 1{,}062^{20} \approx $ **166 518 DH** ; traditionnel : $50\,000 \times 1{,}047^{20} \approx $ **125 286 DH**. Écart : environ 41 230 DH.
2. Sans frais : $50\,000 \times 1{,}07^{20} \approx 193\,484$ DH, soit un gain brut de 143 484 DH. Gain conservé : $116\,518 / 143\,484 \approx $ **81 %** avec le conseiller automatisé, $75\,286 / 143\,484 \approx $ **52 %** avec le fonds traditionnel. Sur une longue durée, les frais absorbent près de la moitié du gain.

</details>

### Exercice 3 — Une assurance contre les fortes chaleurs

Un assureur propose à des éleveurs de volailles une assurance paramétrique : indemnité de 30 000 DH si la température maximale dépasse 45 °C pendant au moins trois jours consécutifs à la station météorologique de référence. L'historique montre que cet événement se produit en moyenne 1 année sur 10. Le taux de chargement est de 30 %.

1. Calculez la prime pure et la prime commerciale.
2. Donnez un exemple de risque de base pour un éleveur.

<details><summary>Voir le corrigé</summary>

1. Prime pure : $10 \% \times 30\,000 = $ **3 000 DH** ; prime commerciale : $3\,000 / (1 - 0{,}30) \approx $ **4 286 DH**.
2. La station enregistre 44 °C seulement, alors que l'exploitation, située dans une cuvette plus chaude, subit 46 °C et perd une partie de ses volailles : l'éleveur n'est pas indemnisé. À l'inverse, il pourrait être indemnisé sans avoir subi de perte s'il a bien ventilé ses bâtiments.

</details>
`,
qcm: [
{ q: "Une néobanque est :", choix: ["Un établissement né sur le numérique, souvent sans agence", "Une banque centrale numérique", "Une agence bancaire rénovée", "Un fonds d'investissement"], bonne: 0, explication: "Elle peut avoir un statut d'établissement de paiement." },
{ q: "La banque à la demande (banking as a service) permet :", choix: ["À une entreprise non bancaire de proposer des comptes ou des cartes à sa marque", "À une banque de supprimer ses API", "Aux clients de se passer de toute identification", "À la banque centrale de prêter aux ménages"], bonne: 0, explication: "Un établissement agréé loue ses services par des interfaces." },
{ q: "Une API est :", choix: ["Une interface qui permet à des logiciels d'échanger des données ou des services", "Un indice boursier", "Une autorité de contrôle", "Un type de crédit"], bonne: 0, explication: "Application programming interface." },
{ q: "La banque ouverte suppose toujours :", choix: ["Le consentement du client", "La gratuité des comptes", "La fermeture des agences", "L'usage de crypto-actifs"], bonne: 0, explication: "Les tiers agréés accèdent aux données avec l'accord du client." },
{ q: "100 000 DH placés 2 ans à 5 % de rendement brut avec 1 % de frais valent environ :", choix: ["108 160 DH", "110 250 DH", "108 000 DH", "104 000 DH"], bonne: 0, explication: "100 000 × 1,04 au carré." },
{ q: "Dans une assurance paramétrique, l'indemnité dépend :", choix: ["D'un indice objectif qui franchit un seuil", "De l'expertise du dommage réel", "Du chiffre d'affaires de l'assuré", "Du taux directeur"], bonne: 0, explication: "Elle est versée automatiquement." },
{ q: "Le risque de base d'une assurance paramétrique est :", choix: ["L'écart entre l'indice et la perte réelle de l'assuré", "Le risque de change", "Le risque de taux", "Le risque de liquidité de l'assureur"], bonne: 0, explication: "L'indice peut ne pas refléter ce qui s'est passé sur l'exploitation." },
{ q: "Une prime pure de 4 000 DH avec un chargement de 20 % de la prime commerciale donne une prime commerciale de :", choix: ["5 000 DH", "4 800 DH", "3 200 DH", "4 200 DH"], bonne: 0, explication: "4 000 / (1 - 0,2)." },
{ q: "Au Maroc, la protection des données personnelles relève de la loi :", choix: ["09-08", "15-18", "103-12", "69-21"], bonne: 0, explication: "Contrôlée par la CNDP." },
{ q: "L'assurance à l'usage consiste à :", choix: ["Calculer la prime selon l'usage réel, par exemple les kilomètres parcourus", "Assurer seulement les objets usagés", "Supprimer la prime", "Rembourser tous les sinistres sans limite"], bonne: 0, explication: "Les données de conduite servent à la tarification." },
],
},
6: {
titre: "Risques, régulation et regtech",
description: "Risques des fintech, même activité mêmes règles, bac à sable, KYC et lutte contre le blanchiment (loi 43-05), lois 09-08, 05-20 et 31-08, fraude et regtech.",
resume: md`
## L'essentiel — Risques et régulation

- Risques : opérationnel et cyber, fraude, blanchiment, protection du consommateur, données, liquidité et solvabilité, concentration.
- Principes : **même activité, mêmes risques, mêmes règles** ; proportionnalité ; neutralité technologique ; coopération entre autorités.
- Outils : pôle d'innovation, **bac à sable réglementaire** (test limité sous surveillance, premier au Royaume-Uni en 2016), guichet unique (Morocco Fintech Center).
- **KYC** : identifier, vérifier, connaître l'objet et l'origine des fonds, surveiller ; approche fondée sur les risques ; e-KYC.
- Blanchiment : loi **43-05** modifiée par la loi **12-18** ; déclarations de soupçon à l'**ANRF** ; Maroc retiré de la liste grise du GAFI en février 2023.
- Données : loi **09-08**, **CNDP** ; cybersécurité : loi **05-20**, **DGSSI** ; consommateur : loi **31-08**.
- Taux de fraude (points de base) = fraude / volume × 10 000.
- **Regtech** (établissements) et **suptech** (autorités).
- Gain net d'un outil antifraude = fraude évitée − coût de l'outil − coût des faux positifs.
- Le seuil d'alerte arbitre entre fraudes bloquées et clients honnêtes bloqués.
`,
exercices: md`
### Exercice 2 — L'évolution de la fraude

Une néobanque a traité 1,5 milliard de DH de paiements l'année N, avec 450 000 DH de fraude, puis 2,4 milliards l'année N+1, avec 1 200 000 DH de fraude.

1. Calculez le taux de fraude de chaque année en points de base.
2. Commentez.

<details><summary>Voir le corrigé</summary>

1. N : $450\,000 / 1\,500\,000\,000 \times 10\,000 = $ **3 points de base** ; N+1 : $1\,200\,000 / 2\,400\,000\,000 \times 10\,000 = $ **5 points de base**.
2. Le volume a progressé de 60 %, mais la fraude a été multipliée par 2,67 : le taux de fraude s'est dégradé. La croissance rapide a probablement attiré des fraudeurs (ouvertures de comptes avec de fausses identités, hameçonnage) : il faut renforcer l'identification à distance et la surveillance des opérations.

</details>

### Exercice 3 — Quelle autorité, quel texte ?

Associez chaque situation à l'autorité ou au texte marocain concerné.

1. Une fintech constate qu'un client reçoit de nombreux petits transferts de l'étranger sans lien avec son activité déclarée.
2. Une application de crédit partage les contacts téléphoniques de ses clients avec un partenaire publicitaire.
3. Une plateforme de financement collaboratif en catégorie investissement veut lancer un nouveau service.
4. Un prestataire de cloud d'une banque subit une cyberattaque.

<details><summary>Voir le corrigé</summary>

1. Soupçon de blanchiment : déclaration à l'**ANRF** (loi 43-05).
2. Données personnelles : **loi 09-08**, contrôle de la **CNDP** (et, pour la publicité trompeuse ou les clauses abusives, loi 31-08).
3. **AMMC** (loi 15-18, catégorie investissement).
4. Sécurité des systèmes d'information : exigences de **Bank Al-Maghrib** pour la banque contrôlée et, selon les cas, **loi 05-20** et **DGSSI**.

</details>
`,
qcm: [
{ q: "Le principe « même activité, mêmes risques, mêmes règles » signifie que :", choix: ["Une fintech et une banque exerçant la même activité suivent les mêmes exigences", "Les fintech sont dispensées de règles", "Toutes les activités financières ont les mêmes règles", "Les banques sont exclues du paiement"], bonne: 0, explication: "Il évite un avantage fondé sur un contrôle plus faible." },
{ q: "Un bac à sable réglementaire permet à une fintech :", choix: ["De tester un produit auprès d'un nombre limité de clients sous surveillance", "D'exercer sans aucune règle pour toujours", "De ne jamais demander d'agrément", "De collecter des dépôts sans contrôle"], bonne: 0, explication: "Le test est limité dans le temps et en nombre de clients." },
{ q: "Au Maroc, la lutte contre le blanchiment de capitaux repose sur la loi :", choix: ["43-05", "09-08", "05-20", "31-08"], bonne: 0, explication: "Modifiée notamment par la loi 12-18." },
{ q: "Les déclarations de soupçon de blanchiment sont adressées à :", choix: ["L'ANRF", "La CNDP", "La DGSSI", "L'ACAPS"], bonne: 0, explication: "Autorité nationale du renseignement financier." },
{ q: "La CNDP contrôle :", choix: ["La protection des données personnelles", "La sécurité des systèmes d'information de l'État", "Le marché des capitaux", "Les assurances"], bonne: 0, explication: "Application de la loi 09-08." },
{ q: "La loi 05-20 porte sur :", choix: ["La cybersécurité", "Le financement collaboratif", "La protection du consommateur", "Les établissements de crédit"], bonne: 0, explication: "Sous l'autorité de la DGSSI." },
{ q: "1,2 million de DH de fraude sur 3 milliards de DH de paiements représentent :", choix: ["4 points de base", "40 points de base", "0,4 point de base", "12 points de base"], bonne: 0, explication: "1,2 / 3 000 × 10 000." },
{ q: "Un faux positif d'un outil antifraude est :", choix: ["Une opération légitime bloquée par erreur", "Une fraude non détectée", "Une fraude bloquée", "Un client fictif"], bonne: 0, explication: "Il coûte des ventes et de la satisfaction client." },
{ q: "La regtech désigne :", choix: ["Les technologies qui aident les établissements à respecter la réglementation", "Les technologies des banques centrales pour émettre la monnaie", "Les crypto-actifs régulés", "Les registres du commerce"], bonne: 0, explication: "Le suptech désigne les outils des autorités de supervision." },
{ q: "Le Maroc a été retiré de la liste des pays sous surveillance renforcée du GAFI en :", choix: ["Février 2023", "Janvier 2018", "Juin 2010", "Décembre 2026"], bonne: 0, explication: "Après le renforcement de son dispositif." },
],
},
};

export default chapitres;
