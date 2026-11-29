// Achats et Approvisionnements Internationaux (S5, filière Économie internationale et logistique) — compléments par chapitre : description SEO, résumé, exercices 2 et 3, QCM.
const md = String.raw;

const chapitres = {
1: {
titre: "La fonction achats et ses enjeux",
description: "Poids des achats, effet de levier sur le résultat, processus d'achat en neuf étapes, achats directs et indirects, organisation centralisée ou mixte.",
resume: md`
## L'essentiel — La fonction achats

- Fonction achats : obtenir auprès de tiers biens, services et travaux aux meilleures conditions de **coût, qualité, délai et risque**.
- **Achat** = choisir le fournisseur et fixer les conditions ; **approvisionnement** = faire venir les quantités au bon moment.
- Les achats pèsent souvent 50 à 70 % du chiffre d'affaires dans l'industrie.
- **Effet de levier** : un gain sur achats s'ajoute entièrement au résultat.
- Hausse de CA équivalente $= \frac{\text{gain sur achats}}{\text{taux de marge}}$.
- Processus : besoin fonctionnel, cahier des charges, sourcing, consultation, analyse et négociation, contrat et commande, suivi et réception, contrôle de la facture et paiement, évaluation.
- Rapprochement à trois voies : commande, bon de réception, facture.
- Achats **directs** (dans le produit), **indirects** (fonctionnement), **investissements**.
- Organisation centralisée, décentralisée ou **mixte** (contrats négociés au siège, commandes par les sites).
- Séparation des tâches et charte de déontologie contre la fraude et les conflits d'intérêts ; délais de paiement encadrés par la loi 69-21.
`,
exercices: md`
### Exercice 2 — Le levier d'une enseigne de distribution

Une enseigne de distribution de Marrakech réalise 80 millions de DH de chiffre d'affaires, avec 62 millions de DH d'achats de marchandises et un résultat d'exploitation de 2,4 millions de DH.

1. Calculez son taux de marge d'exploitation.
2. Quel est l'effet d'une baisse de 1,5 % du coût des marchandises sur le résultat ?
3. Quelle hausse des ventes donnerait le même gain ?

<details><summary>Voir le corrigé</summary>

1. $2{,}4 / 80 = $ **3 %**.
2. Gain : $62 \times 1{,}5 \% = 0{,}93$ million de DH ; le résultat passe à 3,33 millions de DH, soit $0{,}93 / 2{,}4 \approx$ **+ 38,8 %**.
3. $0{,}93 / 0{,}03 = 31$ millions de DH de ventes supplémentaires, soit **+ 38,75 %** du chiffre d'affaires. Dans la distribution, où les marges sont faibles, le levier des achats est encore plus fort.

</details>

### Exercice 3 — Classer les achats

Classez chaque dépense d'une usine agroalimentaire d'Agadir en achat direct, achat indirect ou investissement : (a) boîtes de conserve ; (b) contrat de nettoyage des locaux ; (c) nouvelle ligne de stérilisation ; (d) huile d'olive ; (e) licences de logiciel de gestion ; (f) étiquettes ; (g) transport des salariés.

<details><summary>Voir le corrigé</summary>

- Achats **directs** : (a) boîtes de conserve, (d) huile d'olive, (f) étiquettes (elles entrent dans le produit vendu).
- Achats **indirects** : (b) nettoyage, (e) licences de logiciel, (g) transport des salariés.
- **Investissement** : (c) ligne de stérilisation.

Les achats indirects (b, e, g) sont souvent passés par des services différents : les regrouper permet de mieux négocier.

</details>
`,
qcm: [
{ q: "L'approvisionnement consiste surtout à :", choix: ["Faire venir les quantités voulues au bon moment dans le cadre des contrats", "Choisir la stratégie d'achat de l'entreprise", "Fixer les prix de vente", "Recruter les acheteurs"], bonne: 0, explication: "L'achat fixe les conditions, l'approvisionnement les exécute." },
{ q: "Une entreprise a 5 % de marge et gagne 2 millions de DH sur ses achats. La hausse de CA équivalente est de :", choix: ["40 millions de DH", "10 millions de DH", "2 millions de DH", "100 millions de DH"], bonne: 0, explication: "2 / 0,05 = 40." },
{ q: "L'effet de levier des achats signifie que :", choix: ["Un gain sur achats s'ajoute directement au résultat", "Les achats augmentent toujours les ventes", "Les fournisseurs financent l'entreprise", "Les achats ne comptent pas dans le résultat"], bonne: 0, explication: "Il faudrait beaucoup plus de ventes pour le même gain." },
{ q: "Le rapprochement à trois voies compare :", choix: ["La commande, le bon de réception et la facture", "Trois offres de fournisseurs", "Le prix, la qualité et le délai", "Trois devises"], bonne: 0, explication: "Contrôle avant paiement." },
{ q: "Des emballages pour une usine de jus de fruits sont des achats :", choix: ["Directs", "Indirects", "D'investissement", "Hors exploitation"], bonne: 0, explication: "Ils entrent dans le produit vendu." },
{ q: "Un contrat de maintenance informatique est un achat :", choix: ["Indirect", "Direct", "D'investissement", "De marchandises"], bonne: 0, explication: "Il sert au fonctionnement de l'entreprise." },
{ q: "Exprimer un besoin de façon fonctionnelle permet surtout :", choix: ["D'ouvrir la concurrence entre fournisseurs", "D'imposer une marque", "D'éviter le cahier des charges", "De payer plus tard"], bonne: 0, explication: "On décrit ce que le produit doit faire, pas qui le fabrique." },
{ q: "L'organisation mixte des achats consiste à :", choix: ["Négocier les familles stratégiques au siège et laisser les sites commander", "Laisser chaque site tout négocier seul", "Tout acheter au siège sans les sites", "Confier tous les achats à un fournisseur unique"], bonne: 0, explication: "Elle combine volumes regroupés et réactivité." },
{ q: "La séparation des tâches dans les achats vise à :", choix: ["Limiter les risques de fraude et de conflit d'intérêts", "Accélérer les paiements", "Supprimer la négociation", "Réduire le nombre de fournisseurs"], bonne: 0, explication: "Celui qui choisit ne réceptionne pas et ne paie pas." },
{ q: "Au Maroc, les délais de paiement entre entreprises sont encadrés par la loi :", choix: ["69-21", "09-08", "15-18", "103-12"], bonne: 0, explication: "La loi 09-08 porte sur les données personnelles, la 15-18 sur le financement collaboratif." },
],
},
2: {
titre: "La segmentation des achats et la stratégie d'achat",
description: "Analyse ABC des dépenses d'achat, matrice de Kraljic (levier, stratégique, critique, simple), stratégies par famille et calcul du faire ou acheter.",
resume: md`
## L'essentiel — Segmenter les achats

- Famille d'achats : articles achetés sur le même marché fournisseur ; la segmentation adapte la stratégie à chaque famille.
- **ABC** : tri décroissant, pourcentages cumulés ; ici A jusqu'à 80 %, B jusqu'à 95 %, C au-delà.
- L'ABC ne mesure que l'argent : une petite famille peut être vitale.
- **Kraljic** : impact sur le résultat × risque d'approvisionnement.
- **Levier** (impact fort, risque faible) : mise en concurrence, globalisation des volumes.
- **Stratégique** (impact fort, risque élevé) : partenariat long, développement commun, plan de secours.
- **Critique** (impact faible, risque élevé) : sécuriser (stock, contrat long, second fournisseur, substitution).
- **Simple** (impact faible, risque faible) : simplifier le processus (catalogue, commande en ligne).
- Choix : fournisseur unique, double ou multi-sourcing ; local, nearshoring ou mondial ; durée des contrats ; analyse de la valeur.
- Faire ou acheter : $Q^{seuil} = \frac{\text{charges fixes supplémentaires}}{\text{prix d'achat} - \text{coût variable}}$ ; seules les charges **supplémentaires** comptent.
`,
exercices: md`
### Exercice 2 — Fabriquer ses connecteurs ?

Kénitra Câblage achète 400 000 connecteurs par an à 3,50 DH. Les fabriquer coûterait 2,60 DH de coût variable par unité et 300 000 DH de charges fixes supplémentaires par an.

1. Calculez le coût unitaire de fabrication et le gain annuel éventuel.
2. Calculez le volume à partir duquel fabriquer devient intéressant.
3. Que conseillez-vous si le volume tombe à 300 000 connecteurs ?

<details><summary>Voir le corrigé</summary>

1. $2{,}60 + 300\,000 / 400\,000 = 2{,}60 + 0{,}75 = $ **3,35 DH** ; gain : $(3{,}50 - 3{,}35) \times 400\,000 = $ **60 000 DH** par an.
2. $Q^{seuil} = \frac{300\,000}{3{,}50 - 2{,}60} \approx $ **333 333** connecteurs.
3. À 300 000 unités : $2{,}60 + 1{,}00 = 3{,}60$ DH > 3,50 DH : il vaut mieux **acheter**. La marge de sécurité est faible (le volume actuel ne dépasse le seuil que de 20 %) : avant d'investir, il faut s'assurer de la stabilité des volumes et de la capacité à tenir la qualité.

</details>

### Exercice 3 — Changer de case

Pour chaque situation, indiquez dans quelle case de la matrice de Kraljic la famille se trouve avant et après l'événement, et la conséquence pour l'acheteur.

1. Les gaines thermorétractables d'un câbleur étaient fabriquées par un seul fournisseur ; trois fabricants s'installent dans la zone franche de Tanger.
2. Le transport maritime des panneaux, assuré par plusieurs armateurs, devient très risqué après la fermeture d'une route maritime majeure.

<details><summary>Voir le corrigé</summary>

1. Avant : **critique** (petite dépense, fournisseur unique) ; après : **simple** ou **levier** selon le montant. L'acheteur peut mettre les fabricants en concurrence et réduire le stock de sécurité.
2. Avant : **levier** (forte dépense, concurrence entre armateurs) ; après : **stratégique** (risque élevé). L'acheteur doit sécuriser des capacités par des contrats plus longs, diversifier les routes et les ports, et augmenter les stocks pendant la crise.

</details>
`,
qcm: [
{ q: "Dans la matrice de Kraljic, un achat à fort impact et à risque élevé est :", choix: ["Stratégique", "Levier", "Critique", "Simple"], bonne: 0, explication: "Il appelle un partenariat de long terme." },
{ q: "Un achat à faible impact mais à fournisseur unique est :", choix: ["Critique", "Stratégique", "Levier", "Simple"], bonne: 0, explication: "Petite dépense, mais rupture possible." },
{ q: "La stratégie adaptée à un achat levier est :", choix: ["La mise en concurrence et la globalisation des volumes", "Le partenariat exclusif", "La sécurisation par un stock important", "La suppression de la fonction achats"], bonne: 0, explication: "L'acheteur est en position de force." },
{ q: "L'analyse ABC repose sur :", choix: ["La loi de Pareto appliquée aux dépenses", "La matrice BCG", "Le modèle de Wilson", "Les Incoterms"], bonne: 0, explication: "Peu de familles font l'essentiel de la dépense." },
{ q: "Avant de calculer les pourcentages cumulés d'une analyse ABC, il faut :", choix: ["Trier les familles par montant décroissant", "Trier par ordre alphabétique", "Diviser par le nombre de fournisseurs", "Classer par délai de livraison"], bonne: 0, explication: "Sinon les cumuls n'ont pas de sens." },
{ q: "La principale limite de l'analyse ABC est qu'elle :", choix: ["Ignore le risque d'approvisionnement", "Ne peut pas trier les familles", "Ne s'applique qu'aux services", "Demande un logiciel spécial"], bonne: 0, explication: "Elle ne regarde que le poids financier." },
{ q: "Fabriquer demande 200 000 DH de charges fixes supplémentaires et 6 DH de coût variable ; l'article s'achète 10 DH. Le volume seuil est de :", choix: ["50 000 unités", "20 000 unités", "33 333 unités", "12 500 unités"], bonne: 0, explication: "200 000 / (10 - 6)." },
{ q: "Dans un calcul de faire ou acheter, le loyer d'une usine déjà louée :", choix: ["N'est pas pris en compte", "Est ajouté au coût d'achat", "Est ajouté au coût de fabrication", "Est doublé"], bonne: 0, explication: "Seules les charges supplémentaires comptent." },
{ q: "Le double sourcing consiste à :", choix: ["Répartir une famille entre deux fournisseurs", "Acheter deux fois le même article", "Payer deux fois moins cher", "Utiliser deux Incoterms"], bonne: 0, explication: "Il combine volumes et sécurité." },
{ q: "L'analyse de la valeur cherche à :", choix: ["Supprimer les fonctions inutiles ou coûteuses du cahier des charges", "Augmenter le prix de vente", "Évaluer l'entreprise en bourse", "Mesurer la valeur ajoutée nationale"], bonne: 0, explication: "Elle réduit le coût sans dégrader le service rendu." },
],
},
3: {
titre: "Le sourcing international et la sélection des fournisseurs",
description: "Pourquoi acheter à l'étranger, choix d'une zone de sourcing, RFI, RFQ, RFP et appel d'offres, grille multicritère pondérée, audit et homologation.",
resume: md`
## L'essentiel — Sourcing et sélection

- **Sourcing** : rechercher, évaluer et sélectionner fournisseurs et zones d'approvisionnement.
- Raisons d'acheter à l'étranger : coût, indisponibilité locale, technologie, capacité, exigences du client.
- Inconvénients : délais, stock en transit, change, douane, contrôle à distance, culture.
- Choix d'une zone : coût total, délai, **accords de libre-échange** (origine), risque pays, devise, infrastructures, culture, exigences sociales.
- Le Maroc est lui-même une zone de **nearshoring** pour l'Europe.
- Sources : salons, plateformes B2B, chambres de commerce ; intermédiaires : agent, importateur, centrale d'achats.
- **RFI** (information, présélection), **RFQ** (prix d'un article défini), **RFP** (solution à un besoin ouvert), **appel d'offres** (procédure formalisée).
- Note globale $= \sum p_i n_i$, poids fixés **avant** les offres, somme des poids = 100 %.
- **Note éliminatoire** : un minimum non atteint écarte le fournisseur ; tester la **sensibilité** aux poids.
- Homologation : audit du site, certifications (ISO 9001, ISO 14001, IATF 16949), échantillons, présérie, inspection avant expédition.
`,
exercices: md`
### Exercice 2 — La matrice pays

Souss Électroménager cherche une nouvelle zone pour ses pièces plastiques techniques. Notes sur 10 :

| Critère | Poids | Chine | Turquie | Égypte |
|---|---|---|---|---|
| Coût de production | 40 % | 9 | 7 | 8 |
| Délai de transport | 25 % | 3 | 7 | 7 |
| Accord commercial avec le Maroc | 20 % | 4 | 9 | 9 |
| Risque pays et change | 15 % | 6 | 6 | 5 |

1. Calculez la note de chaque zone.
2. Pourquoi l'Égypte et la Turquie sont-elles bien notées sur le critère commercial ?

<details><summary>Voir le corrigé</summary>

1. Chine : $3{,}6 + 0{,}75 + 0{,}8 + 0{,}9 = $ **6,05** ; Turquie : $2{,}8 + 1{,}75 + 1{,}8 + 0{,}9 = $ **7,25** ; Égypte : $3{,}2 + 1{,}75 + 1{,}8 + 0{,}75 = $ **7,5**. L'Égypte arrive en tête, devant la Turquie.
2. Le Maroc a un accord de libre-échange avec la **Turquie** et appartient avec l'**Égypte** à l'**accord d'Agadir** : des produits originaires de ces pays, origine prouvée, peuvent entrer avec un droit d'importation réduit ou nul. La Chine n'a pas d'accord de ce type avec le Maroc.

</details>

### Exercice 3 — Quel document de consultation ?

Indiquez le document adapté (RFI, RFQ, RFP ou appel d'offres) :

1. Une commune de la région de Fès achète des bacs de collecte des déchets.
2. Atlas Meubles veut connaître les fabricants de panneaux capables de livrer 20 000 m³ par an, leurs certifications et leur santé financière.
3. Kénitra Câblage demande un prix pour 400 000 connecteurs d'une référence précise, livrés DAP Kénitra.
4. Un groupe de distribution cherche un prestataire pour concevoir et gérer toute sa logistique de commerce en ligne.

<details><summary>Voir le corrigé</summary>

1. **Appel d'offres** : un acheteur public doit appliquer la procédure des marchés publics.
2. **RFI** : il s'agit de connaître les fournisseurs avant de leur demander un prix.
3. **RFQ** : l'article, la quantité et l'Incoterm sont définis ; on demande un prix.
4. **RFP** : le besoin est ouvert ; on attend une solution complète.

</details>
`,
qcm: [
{ q: "La RFI sert principalement à :", choix: ["Recueillir des informations pour présélectionner les fournisseurs", "Demander un prix ferme", "Signer le contrat", "Payer le fournisseur"], bonne: 0, explication: "Request for information." },
{ q: "Pour un article parfaitement défini, on envoie :", choix: ["Une RFQ", "Une RFI", "Une RFP", "Une lettre de crédit"], bonne: 0, explication: "Request for quotation : demande de prix." },
{ q: "Une RFP est adaptée lorsque :", choix: ["Le besoin est ouvert et appelle une solution complète", "On connaît exactement l'article et la quantité", "On veut seulement la liste des fournisseurs", "On paie par crédit documentaire"], bonne: 0, explication: "Request for proposal." },
{ q: "Dans une grille multicritère, la somme des poids doit être égale à :", choix: ["100 %", "10 %", "50 %", "La note maximale"], bonne: 0, explication: "Les poids se répartissent l'importance totale." },
{ q: "Un fournisseur sous la note éliminatoire de qualité :", choix: ["Est écarté quelle que soit sa note globale", "Est retenu s'il est le moins cher", "Reçoit un bonus", "Voit son poids doublé"], bonne: 0, explication: "C'est le rôle de la note éliminatoire." },
{ q: "Les poids de la grille doivent être fixés :", choix: ["Avant de connaître les offres", "Après avoir vu les notes", "Par le fournisseur", "Au hasard"], bonne: 0, explication: "Sinon on fabrique le résultat voulu." },
{ q: "Avec des poids de 60 % et 40 % et des notes de 8 et 5, la note globale est :", choix: ["6,8", "6,5", "13", "5,6"], bonne: 0, explication: "0,6 × 8 + 0,4 × 5." },
{ q: "L'Égypte et le Maroc sont liés par :", choix: ["L'accord d'Agadir", "L'accord d'association avec l'Union européenne", "L'accord de libre-échange avec les États-Unis", "Aucun accord"], bonne: 0, explication: "Accord quadrilatéral entre le Maroc, la Tunisie, l'Égypte et la Jordanie." },
{ q: "L'inspection avant expédition consiste à :", choix: ["Contrôler les marchandises chez le fournisseur avant le chargement", "Contrôler la facture après paiement", "Inspecter l'entrepôt de l'acheteur", "Vérifier le stock de sécurité"], bonne: 0, explication: "On évite de recevoir un conteneur défectueux." },
{ q: "Un agent d'achat dans le pays du fournisseur :", choix: ["Réduit le risque et le travail contre une commission", "Supprime tout coût supplémentaire", "Remplace la douane", "Fixe le taux de change"], bonne: 0, explication: "Il connaît les usines et contrôle la production." },
],
},
4: {
titre: "Le coût total de possession et la comparaison des offres",
description: "Prix, coût rendu et coût total de possession d'un achat importé : droits selon l'origine, non-qualité, stock, acomptes, change, formule de révision de prix.",
resume: md`
## L'essentiel — Le coût total de possession

- Le prix de l'offre ne suffit pas : on compare des **coûts totaux**, ramenés au même lieu (l'usine).
- Coût rendu = prix + fret et assurance + droits et taxes non récupérables + transit et port + transport intérieur.
- DI et TPI (0,25 %) sur la **valeur en douane** (CIF) ; DI réduit ou nul si l'**origine** préférentielle est prouvée ; TVA récupérable exclue.
- TCO = coût rendu + non-qualité + coût du délai + financement des acomptes + couverture du change + autres coûts.
- Non-qualité = taux de défaut × coût de traitement d'un défaut.
- Coût du délai = coût rendu × taux de possession × jours de stock / 360.
- Coût de l'acompte = acompte × taux de financement × jours d'avance / 360.
- Le fournisseur le moins cher au prix est souvent le plus cher en coût total quand il est lointain.
- Révision : $P = P_0 (a + b\,M/M_0 + c\,S/S_0)$ avec $a + b + c = 1$ ; $a$ = partie fixe.
- Compléter le chiffrage par les risques non chiffrés : dépendance, réactivité, engagement social et environnemental.
`,
exercices: md`
### Exercice 2 — Réviser le prix des connecteurs

Le contrat de Kénitra Câblage prévoit un prix de base de 3,50 DH par connecteur et la formule $P = P_0 (0{,}10 + 0{,}70\,C/C_0 + 0{,}20\,S/S_0)$, où $C$ est l'indice du cuivre et $S$ l'indice des salaires du pays du fournisseur. La révision n'est appliquée que si le prix varie de plus de 3 %. Au trimestre suivant, l'indice du cuivre passe de 100 à 110 et celui des salaires de 100 à 104.

1. Calculez le prix révisé.
2. La révision s'applique-t-elle ?
3. Quel serait le prix si le cuivre baissait à 95 et les salaires restaient à 100 ?

<details><summary>Voir le corrigé</summary>

1. $P = 3{,}50 \times (0{,}10 + 0{,}70 \times 1{,}10 + 0{,}20 \times 1{,}04) = 3{,}50 \times 1{,}078 = $ **3,773 DH**.
2. Variation : $+ 7{,}8 \%$, supérieure au seuil de 3 % : la révision s'applique.
3. $3{,}50 \times (0{,}10 + 0{,}70 \times 0{,}95 + 0{,}20) = 3{,}50 \times 0{,}965 = 3{,}3775$ DH, soit $- 3{,}5 \%$ : la baisse dépasse aussi le seuil, et l'acheteur en profite. Une bonne formule joue dans les deux sens.

</details>

### Exercice 3 — Payer comptant contre escompte ?

Le fournisseur turc d'Atlas Meubles propose, au lieu du paiement à 60 jours, un escompte de 2 % pour paiement à la réception. L'entreprise se finance à 6 % par an.

1. Calculez le taux annuel équivalent de l'escompte.
2. Faut-il accepter ?

<details><summary>Voir le corrigé</summary>

1. Payer 98 au lieu de 100, 60 jours plus tôt, revient à gagner 2 sur 98 en 60 jours : $\frac{2}{98} \times \frac{360}{60} \approx $ **12,2 %** par an.
2. Oui : l'escompte rapporte 12,2 % par an alors que le financement coûte 6 %. L'entreprise a intérêt à emprunter pour payer comptant, à condition d'avoir la trésorerie ou une ligne de crédit disponible, et après avoir contrôlé la marchandise reçue.

</details>
`,
qcm: [
{ q: "Le coût total de possession comprend, en plus du coût rendu :", choix: ["La non-qualité, le coût du délai, des acomptes et du change", "Seulement la TVA", "Le prix de vente du produit fini", "Les dividendes"], bonne: 0, explication: "Ce sont les coûts cachés de l'achat." },
{ q: "Pour une entreprise assujettie, la TVA à l'importation :", choix: ["N'entre pas dans le coût d'achat", "S'ajoute au coût d'achat", "Remplace le droit d'importation", "Est payée par le fournisseur"], bonne: 0, explication: "Elle est récupérable ; elle ne pèse que sur la trésorerie." },
{ q: "Le droit d'importation se calcule en général sur :", choix: ["La valeur en douane, souvent CIF", "Le prix EXW", "Le prix de vente au Maroc", "Le prix TTC"], bonne: 0, explication: "Marchandise, fret et assurance jusqu'à la frontière." },
{ q: "Un taux de défaut de 2 % avec un coût de traitement de 500 DH donne un coût de non-qualité par unité de :", choix: ["10 DH", "2 DH", "25 DH", "100 DH"], bonne: 0, explication: "0,02 × 500." },
{ q: "Un coût rendu de 400 DH, un taux de possession de 12 % et 60 jours de stock donnent un coût du délai de :", choix: ["8 DH", "48 DH", "4 DH", "12 DH"], bonne: 0, explication: "400 × 0,12 × 60 / 360." },
{ q: "Un produit originaire de Turquie, origine prouvée, peut entrer au Maroc :", choix: ["Avec un droit d'importation réduit ou nul", "Toujours au taux maximal", "Sans aucune formalité douanière", "Sans TVA"], bonne: 0, explication: "Accord de libre-échange entre le Maroc et la Turquie." },
{ q: "Dans la formule de révision P = P0 (a + b M/M0 + c S/S0), le coefficient a représente :", choix: ["La partie fixe non révisable", "L'indice de la matière", "Le taux de change", "La remise"], bonne: 0, explication: "Avec a + b + c = 1." },
{ q: "Avec P0 = 100, a = 0,2, b = 0,8 et un indice matière qui passe de 100 à 110, le prix révisé est :", choix: ["108", "110", "102", "118"], bonne: 0, explication: "100 × (0,2 + 0,8 × 1,1)." },
{ q: "Pour comparer une offre FOB Shanghai et une offre DAP Agadir, il faut d'abord :", choix: ["Ramener les deux offres au même lieu de livraison", "Comparer directement les prix", "Convertir en euros", "Retenir la plus chère"], bonne: 0, explication: "Les Incoterms ne couvrent pas les mêmes frais." },
{ q: "Un acompte de 30 % versé longtemps avant la réception :", choix: ["Crée un coût de financement pour l'acheteur", "Réduit le prix de la marchandise", "Supprime le risque de change", "Est récupéré comme la TVA"], bonne: 0, explication: "L'acheteur avance de l'argent." },
],
},
5: {
titre: "La négociation et le contrat d'achat international",
description: "Préparer une négociation d'achat : solution de repli, point de rupture, zone d'accord, valeur des concessions, culture, clauses du contrat international.",
resume: md`
## L'essentiel — Négocier et contracter

- **Solution de repli** (MESORE, BATNA) : ce que fait l'acheteur si la négociation échoue ; elle fonde son pouvoir.
- Trois niveaux : position d'ouverture, objectif, **point de rupture** (prix maximal de l'acheteur).
- **Zone d'accord** = [prix plancher du vendeur ; point de rupture de l'acheteur] ; vide si le plancher dépasse le point de rupture.
- Point de rupture déduit du **coût total** de la solution de repli.
- Chiffrer chaque concession : délai de paiement $= \text{prix} \times \text{taux} \times \text{jours}/360$ ; une remise vaut souvent bien plus.
- Phases : ouverture, exploration, échange de concessions (« si… alors… »), conclusion écrite.
- **Distributive** pour les achats leviers ; **intégrative** pour les achats stratégiques.
- Cultures à contexte faible ou fort (Hall), dimensions de Hofstede : précautions, pas de clichés.
- Clauses : spécifications, prix et révision, Incoterm et lieu, transfert de propriété, délais et pénalités, réception, garantie, paiement, force majeure, confidentialité, durée, loi applicable et litiges.
- L'Incoterm ne règle ni la propriété ni la loi applicable ; arbitrage : Convention de New York (1958), loi marocaine **95-17**.
`,
exercices: md`
### Exercice 2 — Y a-t-il une zone d'accord ?

Dans chaque cas, déterminez la zone d'accord.

1. Point de rupture de l'acheteur : 52 DH ; plancher estimé du vendeur : 47 DH.
2. Point de rupture de l'acheteur : 52 DH ; plancher estimé du vendeur : 55 DH.
3. Dans le cas 2, comment l'acheteur pourrait-il rendre un accord possible ?

<details><summary>Voir le corrigé</summary>

1. Zone d'accord : **[47 ; 52] DH**. L'accord est possible ; chacun cherchera à le tirer vers son côté.
2. **Aucune zone d'accord** : le vendeur ne descend pas sous 55 DH, l'acheteur ne monte pas au-dessus de 52 DH. Il faut appliquer la solution de repli.
3. Agrandir le gain total au lieu de se battre sur le prix : proposer un volume plus grand ou un contrat plus long qui baisse le coût du vendeur, un Incoterm plus simple pour lui, une spécification moins coûteuse (analyse de la valeur), un paiement plus rapide. Si ces concessions abaissent le plancher du vendeur sous 52 DH, une zone d'accord apparaît.

</details>

### Exercice 3 — Appliquer une pénalité de retard

Le contrat de Souss Électroménager prévoit une pénalité de 0,5 % du montant de la livraison par semaine complète de retard, plafonnée à 5 %. Deux livraisons arrivent en retard : 1 200 000 DH avec 4 semaines de retard ; 800 000 DH avec 13 semaines de retard.

1. Calculez les pénalités.
2. À quoi sert le plafond ? Quel risque crée-t-il pour l'acheteur ?

<details><summary>Voir le corrigé</summary>

1. Première livraison : $1\,200\,000 \times 0{,}5 \% \times 4 = $ **24 000 DH** (2 %). Seconde : $13 \times 0{,}5 \% = 6{,}5 \%$, ramené au plafond de 5 % : $800\,000 \times 5 \% = $ **40 000 DH**.
2. Le plafond limite le risque du fournisseur, qui accepte plus facilement le contrat. Pour l'acheteur, une fois le plafond atteint, le fournisseur n'a plus d'incitation financière à accélérer : il faut prévoir une clause de résiliation ou d'achat de remplacement aux frais du fournisseur au-delà d'un certain retard.

</details>
`,
qcm: [
{ q: "La solution de repli d'un acheteur est :", choix: ["Ce qu'il fera si la négociation échoue", "Sa première demande", "Le prix plancher du vendeur", "La remise obtenue"], bonne: 0, explication: "MESORE en français, BATNA en anglais." },
{ q: "La zone d'accord possible se situe entre :", choix: ["Le plancher du vendeur et le point de rupture de l'acheteur", "Les deux positions d'ouverture", "Le prix FOB et le prix CIF", "Le prix de vente et le coût de revient"], bonne: 0, explication: "Si le plancher dépasse le point de rupture, pas d'accord." },
{ q: "Trente jours de paiement supplémentaires sur 600 DH, avec un taux de 6 % par an, valent :", choix: ["3 DH", "36 DH", "18 DH", "0,30 DH"], bonne: 0, explication: "600 × 0,06 × 30 / 360." },
{ q: "La négociation intégrative convient surtout aux achats :", choix: ["Stratégiques", "Simples", "Ponctuels sur un marché très concurrentiel", "De fournitures de bureau"], bonne: 0, explication: "On construit une relation durable et on agrandit le gain total." },
{ q: "Une bonne règle de négociation est de :", choix: ["Ne jamais faire une concession sans contrepartie", "Annoncer son point de rupture dès le début", "Faire des concessions de plus en plus grandes", "Éviter toute trace écrite"], bonne: 0, explication: "Si… alors…" },
{ q: "L'Incoterm d'un contrat règle :", choix: ["La répartition des frais, des risques et des formalités", "Le transfert de propriété", "La loi applicable", "Le prix de la marchandise"], bonne: 0, explication: "La propriété et la loi applicable demandent leurs propres clauses." },
{ q: "La Convention de New York de 1958 porte sur :", choix: ["La reconnaissance et l'exécution des sentences arbitrales étrangères", "Les règles Incoterms", "Le transport maritime", "Les droits de douane"], bonne: 0, explication: "Le Maroc l'a ratifiée." },
{ q: "Au Maroc, l'arbitrage et la médiation conventionnelle sont régis par la loi :", choix: ["95-17", "69-21", "31-08", "15-95"], bonne: 0, explication: "La loi 15-95 est le Code de commerce." },
{ q: "Une clause de force majeure :", choix: ["Suspend les obligations en cas d'événement imprévisible et irrésistible", "Fixe le prix en devises", "Interdit tout retard", "Impose l'arbitrage"], bonne: 0, explication: "Elle prévoit aussi une procédure de notification." },
{ q: "Dans une culture à contexte fort, le négociateur accorde beaucoup d'importance :", choix: ["À la relation et à la confiance", "Au seul texte du contrat", "À la rapidité de l'accord", "À l'absence de rencontre"], bonne: 0, explication: "Distinction proposée par Edward Hall." },
],
},
6: {
titre: "Le pilotage des approvisionnements et de la performance des fournisseurs",
description: "Délai d'approvisionnement international, suivi des commandes, stock en transit et position de stock, OTIF et PPM, risques fournisseurs, gains achats.",
resume: md`
## L'essentiel — Piloter les approvisionnements

- **Délai d'approvisionnement** : confirmation, fabrication, inspection, transport, dédouanement, réception ; long et variable à l'international.
- **Suivi des commandes** (relance) : apprendre un retard le plus tôt possible pour garder des solutions.
- Stock en transit = consommation journalière × durée du transport ; financé par l'acheteur dès le transfert des risques et le paiement.
- Position de stock = stock physique + commandes en cours − besoins réservés ; couverture = stock / consommation journalière.
- **OTIF** = livraisons à l'heure **et** complètes / total ; **PPM** = défauts / pièces livrées × $10^6$.
- Fiche d'évaluation pondérée, classes A, B, C ; plan de progrès pour les fournisseurs C.
- Risques : défaillance, géopolitique, logistique, change, conformité, cyber ; perte attendue = probabilité × impact.
- Réponses : double sourcing, stock stratégique, nearshoring, clauses, suivi financier, diversification.
- Gain achats = (prix de référence − nouveau prix) × volume ; distinguer gain réel et coût évité, raisonner en coût total.
- Achats responsables : ISO 20400, paiement dans les délais (loi 69-21), exigences carbone des clients européens.
`,
exercices: md`
### Exercice 2 — Faut-il commander ?

Souss Électroménager consomme 12 000 compresseurs par an (360 jours). Son point de commande pour le fournisseur turc est fixé à 2 000 compresseurs (position de stock). Aujourd'hui : stock physique 900, commandes en cours 1 200, compresseurs déjà réservés pour une commande spéciale 300.

1. Calculez la position de stock. Faut-il passer commande ?
2. Calculez la couverture du stock physique en jours.

<details><summary>Voir le corrigé</summary>

1. Position $= 900 + 1\,200 - 300 = $ **1 800** compresseurs, inférieure au point de commande de 2 000 : il faut **commander**. Regarder seulement le stock physique (900) ou seulement stock et commandes (2 100, qui dépasse 2 000) conduirait à une mauvaise décision.
2. $900 / (12\,000/360) = 900 / 33{,}3 = $ **27 jours** de production.

</details>

### Exercice 3 — Gain réel ou coût évité ?

Le fournisseur turc demande une hausse de 6 % du prix des compresseurs (410 DH, 12 000 unités par an) à cause de la hausse de l'acier. Après négociation, la hausse est limitée à 2 %.

1. Calculez le coût évité.
2. Calculez la variation réelle du coût par rapport à l'an dernier.
3. Comment présenter ce résultat à la direction ?

<details><summary>Voir le corrigé</summary>

1. Prix demandé : 434,60 DH ; prix obtenu : 418,20 DH. Coût évité : $(434{,}60 - 418{,}20) \times 12\,000 = $ **196 800 DH**.
2. Variation réelle : $(418{,}20 - 410) \times 12\,000 = $ **+ 98 400 DH** : le coût des achats **augmente**.
3. Présenter les deux chiffres séparément : la négociation a évité 196 800 DH, mais le budget achats augmente de 98 400 DH. Ajouter un coût évité aux gains réels donnerait une image fausse de la performance. Il est utile de comparer aussi avec l'évolution de l'indice de l'acier pour juger la hausse.

</details>
`,
qcm: [
{ q: "L'OTIF mesure la part des livraisons :", choix: ["À l'heure et complètes", "À l'heure seulement", "Sans défaut", "Payées à temps"], bonne: 0, explication: "On time in full." },
{ q: "120 pièces défectueuses sur 600 000 livrées représentent :", choix: ["200 PPM", "20 PPM", "2 000 PPM", "0,02 PPM"], bonne: 0, explication: "120 / 600 000 × 1 000 000." },
{ q: "Une entreprise consomme 50 unités par jour et le transport dure 20 jours. Le stock en transit est de :", choix: ["1 000 unités", "70 unités", "2,5 unités", "250 unités"], bonne: 0, explication: "50 × 20." },
{ q: "La position de stock est égale à :", choix: ["Stock physique + commandes en cours - besoins réservés", "Stock physique seul", "Commandes en cours seules", "Stock physique - commandes en cours"], bonne: 0, explication: "C'est elle qui déclenche la commande." },
{ q: "Un fournisseur classé C après évaluation reçoit en priorité :", choix: ["Un plan de progrès avec des objectifs datés", "Une augmentation de ses volumes", "Un contrat exclusif", "Une prime"], bonne: 0, explication: "S'il ne progresse pas, il est remplacé." },
{ q: "Un risque de probabilité 5 % et d'impact 4 millions de DH donne une perte attendue de :", choix: ["200 000 DH", "4 millions de DH", "20 000 DH", "800 000 DH"], bonne: 0, explication: "0,05 × 4 000 000." },
{ q: "Limiter une hausse de prix demandée par un fournisseur constitue :", choix: ["Un coût évité", "Un gain réel", "Une remise", "Un stock en transit"], bonne: 0, explication: "Le coût augmente quand même par rapport à l'an dernier." },
{ q: "La norme ISO 20400 porte sur :", choix: ["Les achats responsables", "La qualité des produits", "La sécurité informatique", "Le transport maritime"], bonne: 0, explication: "Lignes directrices publiées en 2017." },
{ q: "Le suivi (relance) des commandes vise surtout à :", choix: ["Détecter un retard le plus tôt possible", "Négocier le prix", "Choisir l'Incoterm", "Calculer les droits de douane"], bonne: 0, explication: "Il reste alors des solutions." },
{ q: "Le double sourcing répond principalement au risque :", choix: ["De rupture d'approvisionnement", "De change", "De taux d'intérêt", "Fiscal"], bonne: 0, explication: "Un second fournisseur homologué prend le relais." },
],
},
};

export default chapitres;
