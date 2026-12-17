// Macroéconomie 1 (S1) — compléments par chapitre : description SEO, résumé, exercices 2 à 6, QCM. Cours refait le 2026-12-17 à partir des supports de la FSJES Aïn Chock (Pr Afilal, Pr Tahri), du chapitre « production » de la FSJES Tanger et des comptes nationaux 2025 du HCP.
const md = String.raw;

const chapitres = {
  1: {
    titre: "Introduction à la macroéconomie et comptabilité nationale",
    description: "Objet de la macroéconomie, carré magique, secteurs institutionnels, opérations, circuit économique, stocks et flux, comptabilité nationale du HCP.",
    resume: md`
## L'essentiel — Introduction et comptabilité nationale

- **Macroéconomie** : étude des grandeurs agrégées (production, emploi, prix, échanges extérieurs) ; **carré magique** de Kaldor : croissance, plein emploi, stabilité des prix, équilibre extérieur.
- Courants : classiques, Keynes (1936), monétaristes, nouveaux classiques, nouveaux keynésiens.
- Conceptions de la production : Quesnay (la terre), Smith (biens matériels), Say (utilité, services compris), Marx (plus-value), néoclassiques (valeur de marché) ; le SCN retient une définition large.
- **Production marchande** (prix couvrant au moins la moitié du coût) et **non marchande** (gratuite ou quasi gratuite, évaluée au coût) ; la première n'est pas toujours vendue, la seconde pas toujours gratuite.
- Secteurs institutionnels : SNF, SF, APU, ménages, ISBLSM, reste du monde ; **résident** = centre d'intérêt sur le territoire depuis au moins un an.
- Opérations : sur biens et services, de répartition, financières.
- **Circuit** : flux réels et flux monétaires de sens contraire ; flux = grandeur par période, stock = grandeur à une date.
- Maroc 2025 (HCP) : PIB 1 720,2 milliards de DH ; sociétés 44,7 % du PIB mais 15,7 % du revenu disponible, ménages 28,6 % du PIB et 62,5 % du revenu disponible.
`,
    exercices: md`
### Exercice 2 — Secteurs, opérations, résidence

Pour chaque opération, indiquez le ou les secteurs institutionnels concernés, la catégorie d'opération et, s'il y a lieu, l'intervention du reste du monde :
1. Une famille de Meknès achète un réfrigérateur.
2. Un transfert d'argent d'un Marocain résidant en France vers sa famille à Nador.
3. Une banque accorde un crédit d'équipement à une PME de Tanger.
4. L'État verse des aides sociales directes aux ménages.
5. Une association de quartier organise des cours de soutien gratuits.
6. Une entreprise marocaine achète une machine en Allemagne.

<details><summary>Voir le corrigé</summary>

1. Ménages ; opération sur biens et services (**consommation finale**).
2. Reste du monde (le Marocain résidant en France est non résident) vers les ménages ; opération de **répartition** (transfert courant reçu de l'extérieur).
3. Sociétés financières et SNF ; opération **financière** (crédit), qui financera une FBCF.
4. APU vers ménages ; opération de **répartition** (prestation sociale).
5. ISBLSM ; production de services **non marchands** au profit des ménages.
6. SNF et reste du monde ; **FBCF** et **importation** (opérations sur biens et services).

</details>

### Exercice 3 — Circuit avec l'extérieur

Dans une économie ouverte (milliards de DH) : $C = 600$, $I = 250$, $G = 200$, $X = 300$, $M = 350$, $T = 180$.

1. Calculez le PIB.
2. Calculez l'épargne privée $S$ sachant que $Y = C + S + T$.
3. Vérifiez l'égalité $(S - I) + (T - G) = X - M$ et interprétez.

<details><summary>Voir le corrigé</summary>

**1)** $Y = 600 + 250 + 200 + 300 - 350 = \mathbf{1\,000}$.

**2)** $S = 1\,000 - 600 - 180 = \mathbf{220}$.

**3)** $(220 - 250) + (180 - 200) = -30 - 20 = -50$ et $X - M = 300 - 350 = -50$ ✔. Le secteur privé (besoin de 30) et l'État (déficit de 20) ont ensemble un besoin de financement de 50, couvert par le reste du monde : c'est le **déficit extérieur**.

</details>

### Exercice 4 — Marchand ou non marchand ?

Classez chaque production (marchande ou non marchande) et indiquez le secteur institutionnel : a) les cours d'une école publique de Tiznit ; b) les consultations d'une clinique privée de Casablanca ; c) les tomates qu'un agriculteur du Gharb vend au souk ; d) celles qu'il garde pour sa famille ; e) l'aide aux devoirs gratuite d'une association de quartier ; f) un logement loué par un particulier à Rabat.

<details><summary>Voir le corrigé</summary>

a) Non marchande, APU. b) Marchande, SNF. c) Marchande, ménages (entrepreneur individuel). d) Marchande par nature mais **autoconsommée** : elle est comptée dans la production (évaluée au prix du marché) sans être vendue. e) Non marchande, ISBLSM. f) Marchande, ménages (service de logement).

</details>

### Exercice 5 — Évaluer une production non marchande

Un hôpital public régional emploie 420 personnes pour une masse salariale de 63 millions de DH par an. Il achète pour 21 millions de DH de médicaments, d'énergie et de fournitures ; la consommation de capital fixe (usure des bâtiments et des équipements) est estimée à 6 millions de DH. Il perçoit 4 millions de DH de participations des patients.

1. Calculez la production de l'hôpital et sa valeur ajoutée.
2. La production est-elle marchande ? Justifiez.

<details><summary>Voir le corrigé</summary>

**1)** Production non marchande évaluée au coût : $63 + 21 + 6 = 90$ millions de DH. Valeur ajoutée : $90 - 21 = 69$ millions de DH (salaires 63 + consommation de capital fixe 6).

**2)** Les recettes (4 millions de DH) couvrent $4 / 90 \approx 4{,}4\,\%$ du coût, bien moins de la moitié : la production est **non marchande**, même si elle n'est pas entièrement gratuite.

</details>

### Exercice 6 — Sujet d'examen : lire les comptes des secteurs

Les comptes 2025 du HCP indiquent : PIB 1 720,2 milliards de DH ; parts dans le PIB : SNF 40,1 %, SF 4,6 %, APU 14,9 %, ménages 28,3 %, ISBLSM 0,3 %, impôts nets sur les produits et les importations 11,8 %.

1. Calculez la valeur ajoutée de chaque secteur en milliards de DH.
2. Vérifiez que la somme des valeurs ajoutées et des impôts nets donne le PIB.
3. Pourquoi les impôts nets sur les produits s'ajoutent-ils aux valeurs ajoutées pour obtenir le PIB ?

<details><summary>Voir le corrigé</summary>

**1)** SNF : $0{,}401 \times 1\,720{,}2 \approx 689{,}8$ ; SF : $0{,}046 \times 1\,720{,}2 \approx 79{,}1$ ; APU : $0{,}149 \times 1\,720{,}2 \approx 256{,}3$ ; ménages : $0{,}283 \times 1\,720{,}2 \approx 486{,}8$ ; ISBLSM : $0{,}003 \times 1\,720{,}2 \approx 5{,}2$ ; impôts nets : $0{,}118 \times 1\,720{,}2 \approx 203{,}0$ milliards de DH.

**2)** Les parts font $40{,}1 + 4{,}6 + 14{,}9 + 28{,}3 + 0{,}3 + 11{,}8 = 100\,\%$ : la somme redonne 1 720,2 milliards de DH (aux arrondis près ; le HCP publie 1 517,7 milliards de valeur ajoutée aux prix de base et 202,5 milliards d'impôts nets sur les produits).

**3)** Les valeurs ajoutées sont mesurées **aux prix de base**, c'est-à-dire sans les impôts sur les produits (TVA, droits de douane, taxes intérieures de consommation) et en ajoutant les subventions sur les produits. Le PIB est mesuré aux prix du marché : il faut donc ajouter ces impôts nets des subventions.

</details>
`,
    qcm: [
      { q: "La macroéconomie étudie principalement :", choix: ["Le choix d'un consommateur","Les grandeurs agrégées de l'économie","La gestion d'une entreprise","Le prix d'un seul bien"], bonne: 1, explication: "PIB, inflation, chômage, commerce extérieur." },
      { q: "Au Maroc, les comptes nationaux sont établis par :", choix: ["Bank Al-Maghrib","Le Haut-Commissariat au Plan","La Direction générale des impôts","L'Office des changes"], bonne: 1, explication: "Le HCP applique le SCN 2008." },
      { q: "Parmi ces grandeurs, laquelle est un stock ?", choix: ["Le PIB annuel","La consommation mensuelle","La dette publique au 31 décembre","Les exportations du trimestre"], bonne: 2, explication: "Elle est mesurée à une date donnée." },
      { q: "Le carré magique de Kaldor ne comprend pas :", choix: ["La croissance","Le plein emploi","L'équilibre extérieur","L'équilibre du budget de l'État"], bonne: 3, explication: "Les quatre objectifs sont croissance, emploi, prix et équilibre extérieur." },
      { q: "Le critère retenu pour classer une unité dans l'économie nationale est :", choix: ["La nationalité","La résidence","La langue","La taille"], bonne: 1, explication: "Centre d'intérêt économique sur le territoire depuis au moins un an." },
      { q: "Une association de quartier appartient au secteur :", choix: ["Des administrations publiques","Des ISBLSM","Des sociétés non financières","Des ménages"], bonne: 1, explication: "Institutions sans but lucratif au service des ménages." },
      { q: "Le versement d'un dividende est une opération :", choix: ["Sur biens et services","De répartition","Financière","De production"], bonne: 1, explication: "C'est un revenu de la propriété." },
      { q: "Dans une économie fermée sans État, l'égalité comptable est :", choix: ["S = I","S = C","I = C","Y = S"], bonne: 0, explication: "Y = C + I et Y = C + S." },
      { q: "C = 500, I = 200, G = 150, X = 250, M = 300. Le PIB vaut :", choix: ["800","1 400","1 100","850"], bonne: 0, explication: "500 + 200 + 150 + 250 − 300 = 800." },
      { q: "La macroéconomie moderne est généralement associée à :", choix: ["Adam Smith","John Maynard Keynes","Léon Walras","Alfred Marshall"], bonne: 1, explication: "La Théorie générale, publiée en 1936." },
      { q: "Pour les physiocrates, seule crée un produit net :", choix: ["L'industrie","La terre","Le commerce","La banque"], bonne: 1, explication: "Quesnay, Tableau économique." },
      { q: "Adam Smith considère comme improductif le travail :", choix: ["De l'ouvrier","Des services qui ne se fixent pas dans un objet","Du paysan","De l'artisan"], bonne: 1, explication: "Seul le travail qui se fixe dans un bien matériel est productif chez Smith." },
      { q: "Une production est non marchande si son prix couvre :", choix: ["Plus de la moitié du coût","Moins de la moitié du coût","Exactement le coût","Le coût plus une marge"], bonne: 1, explication: "Prix non économiquement significatif." },
      { q: "La production non marchande est évaluée :", choix: ["Au prix de vente","Au coût de production","À zéro","Au prix mondial"], bonne: 1, explication: "Salaires, consommations intermédiaires, consommation de capital fixe." },
      { q: "En 2025, au Maroc, les ménages et ISBLSM disposent d'environ :", choix: ["15 % du revenu disponible","22 % du revenu disponible","45 % du revenu disponible","62 % du revenu disponible"], bonne: 3, explication: "62,5 % du RNBD selon le HCP." },
    ],
  },

  2: {
    titre: "Les agrégats de production et de revenu",
    description: "Valeur ajoutée, PIB selon les optiques production, revenus et dépenses, RNB, RNDB, PIB réel, déflateur et croissance, avec exercices corrigés.",
    resume: md`
## L'essentiel — Les agrégats

- **Valeur ajoutée** = production − consommations intermédiaires ; additionner les productions crée des doubles comptes.
- **PIB** : optique de la production (somme des VA + impôts nets sur les produits), des revenus (rémunérations + impôts nets sur la production + EBE), des dépenses (C + FBCF + ΔS + X − M).
- Prix de base (sans impôts sur les produits), prix du producteur, prix d'acquisition (avec marges et TVA).
- **RNB** = PIB + revenus primaires reçus du reste du monde − revenus versés ; **RNBD** = RNB + transferts courants nets (transferts des MRE).
- Répartition **primaire** (revenus-prix) puis **secondaire** (impôts, cotisations, prestations) ; revenu disponible = revenus primaires + transferts − prélèvements.
- Indices : valeur = volume × prix (relation multiplicative) ; croissance réelle = indice de volume − 100.
- Maroc 2025 (HCP) : PIB 1 720,2 milliards de DH (+6,5 % en valeur, +4,9 % en volume), déflateur environ +1,5 %.
- Limites du PIB : production domestique, informel, environnement, répartition, bien-être.
`,
    exercices: md`
### Exercice 2 — Le PIB par l'optique des revenus

Une économie présente les données suivantes (milliards de DH) : rémunération des salariés 520 ; excédent brut d'exploitation et revenu mixte 610 ; impôts sur la production et les importations 180 ; subventions 30.

1. Calculez le PIB.
2. Sachant que $C = 750$, $G = 230$, $FBCF = 350$, $\Delta S = 10$ et $X = 380$, calculez les importations.
3. Calculez la part des salaires dans le PIB et commentez.

<details><summary>Voir le corrigé</summary>

**1)** $PIB = 520 + 610 + 180 - 30 = \mathbf{1\,280}$.

**2)** $M = 750 + 230 + 350 + 10 + 380 - 1\,280 = \mathbf{440}$.

**3)** $520 / 1\,280 \approx$ **40,6 %**. Une part des salaires relativement faible s'explique notamment par le poids des **revenus mixtes** des entrepreneurs individuels (agriculture, commerce, artisanat), inclus dans l'EBE et revenu mixte.

</details>

### Exercice 3 — PIB en valeur et en volume

Une économie produit deux biens :

| Bien | Quantité N | Prix N | Quantité N+1 | Prix N+1 |
|---|---:|---:|---:|---:|
| Blé (tonnes) | 100 | 3 000 | 90 | 3 500 |
| Téléphones | 50 | 2 000 | 60 | 2 100 |

1. Calculez le PIB nominal de N et de N+1.
2. Calculez le PIB de N+1 aux prix de N et la croissance en volume.
3. Calculez le déflateur de N+1 (base 100 en N) et l'inflation mesurée par ce déflateur.

<details><summary>Voir le corrigé</summary>

**1)** $PIB_N = 100 \times 3\,000 + 50 \times 2\,000 = 400\,000$ ; $PIB_{N+1} = 90 \times 3\,500 + 60 \times 2\,100 = 315\,000 + 126\,000 = 441\,000$.

**2)** Aux prix de N : $90 \times 3\,000 + 60 \times 2\,000 = 390\,000$. Croissance en volume : $390\,000 / 400\,000 - 1 = \mathbf{-2{,}5\,\%}$ (la baisse de la récolte de blé l'emporte).

**3)** Déflateur : $441\,000 / 390\,000 \times 100 \approx \mathbf{113{,}08}$, soit une hausse des prix de **13,08 %**. La croissance nominale ($+10{,}25\,\%$) masque une baisse de la production : $1{,}1025 = 0{,}975 \times 1{,}1308$.

</details>

### Exercice 4 — Décomposer une croissance

Le PIB d'un pays passe de 1 400 à 1 512 milliards de DH à prix courants. Le déflateur du PIB a augmenté de 3 %.

1. Calculez l'indice de valeur, l'indice de volume et le taux de croissance réel.
2. Comparez avec le calcul approché par soustraction.

<details><summary>Voir le corrigé</summary>

**1)** $I_{va} = 1\,512 / 1\,400 \times 100 = 108$. $I_{vo} = 1{,}08 / 1{,}03 \times 100 \approx 104{,}85$. Croissance réelle : environ **4,85 %**.

**2)** Par soustraction : $8 - 3 = 5\,\%$. L'écart de 0,15 point vient du produit croisé ; la soustraction n'est acceptable que pour de petits taux et doit être signalée comme approximation.

</details>

### Exercice 5 — Des prix de base au PIB

Une économie compte trois branches. Valeurs ajoutées aux prix de base : agriculture 180, industrie 420, services 900 (milliards de DH). Impôts sur les produits : 190 ; subventions sur les produits : 15.

1. Calculez le PIB.
2. Quelle est la part de chaque branche dans la valeur ajoutée totale ?

<details><summary>Voir le corrigé</summary>

**1)** Somme des VA : $180 + 420 + 900 = 1\,500$. PIB $= 1\,500 + 190 - 15 = 1\,675$ milliards de DH.

**2)** Agriculture $180 / 1\,500 = 12\,\%$ ; industrie $28\,\%$ ; services $60\,\%$.

</details>

### Exercice 6 — Sujet d'examen : de la production au revenu disponible des ménages

Dans une économie (en milliards de DH) : rémunération des salariés versée 700, revenu mixte des entrepreneurs individuels 520, revenus de la propriété nets reçus par les ménages 60, prestations sociales reçues 140, autres transferts nets reçus (dont transferts des MRE) 150, impôts sur le revenu 65, cotisations sociales 150. Les ménages consomment 1 000.

1. Calculez le revenu primaire des ménages, puis leur revenu disponible.
2. Calculez leur épargne et leur taux d'épargne.
3. Distinguez dans ce calcul les revenus-prix et les revenus de transfert.

<details><summary>Voir le corrigé</summary>

**1)** Revenu primaire : $700 + 520 + 60 = 1\,280$. Revenu disponible : $1\,280 + 140 + 150 - 65 - 150 = 1\,355$ milliards de DH.

**2)** Épargne : $1\,355 - 1\,000 = 355$ ; taux d'épargne : $355 / 1\,355 \approx 26{,}2\,\%$.

**3)** Revenus-prix (répartition primaire) : salaires (prix du travail), revenu mixte, intérêts et dividendes. Revenus de transfert (répartition secondaire) : prestations sociales et autres transferts, sans contrepartie productive ; les impôts et cotisations sont des prélèvements de cette même répartition secondaire.

</details>
`,
    qcm: [
      { q: "La valeur ajoutée est égale à :", choix: ["Production + CI","Production − consommations intermédiaires","Chiffre d'affaires − salaires","Production − impôts"], bonne: 1, explication: "Elle mesure la richesse réellement créée." },
      { q: "Additionner les productions de toutes les entreprises conduit à :", choix: ["Le PIB exact","Des doubles comptes","Le RNB","La FBCF"], bonne: 1, explication: "Les consommations intermédiaires seraient comptées plusieurs fois." },
      { q: "Dans l'optique des dépenses, les importations sont :", choix: ["Ajoutées","Retranchées","Ignorées","Multipliées par deux"], bonne: 1, explication: "PIB = C + FBCF + ΔS + G + X − M." },
      { q: "Le RNB est égal au PIB augmenté :", choix: ["Des transferts des MRE","Des revenus primaires nets reçus du reste du monde","Des impôts","De la consommation de capital fixe"], bonne: 1, explication: "Les transferts courants interviennent dans le RNDB." },
      { q: "Les transferts des Marocains résidant à l'étranger augmentent :", choix: ["Le PIB","Le revenu national disponible brut","La valeur ajoutée agricole","La FBCF"], bonne: 1, explication: "Ce sont des transferts courants, pas une production." },
      { q: "PIB nominal + 8 %, prix + 5 %. La croissance en volume est d'environ :", choix: ["13 %","2,86 %","3,5 %","8 %"], bonne: 1, explication: "1,08 / 1,05 − 1 ≈ 2,86 %." },
      { q: "Le produit intérieur net s'obtient en retranchant du PIB :", choix: ["Les impôts","La consommation de capital fixe","Les importations","Les subventions"], bonne: 1, explication: "C'est l'usure du capital pendant l'année." },
      { q: "Le revenu mixte est le revenu :", choix: ["Des sociétés","Des entrepreneurs individuels","De l'État","Des banques"], bonne: 1, explication: "Il rémunère à la fois leur travail et leur capital." },
      { q: "Somme des VA 900, impôts sur les produits 120, subventions 20. Le PIB vaut :", choix: ["1 040","1 000","900","800"], bonne: 1, explication: "900 + 120 − 20 = 1 000." },
      { q: "Pourquoi suit-on le PIB non agricole au Maroc ?", choix: ["Parce que l'agriculture est exclue du PIB","Parce que la VA agricole fluctue fortement avec la pluviométrie","Parce qu'il est plus élevé","Parce qu'il inclut les transferts des MRE"], bonne: 1, explication: "Il reflète mieux la tendance de l'économie." },
      { q: "Le prix de base exclut :", choix: ["Les salaires","Les impôts sur les produits","Les consommations intermédiaires","Le profit"], bonne: 1, explication: "Et ajoute les subventions sur les produits." },
      { q: "Si l'indice de valeur est 108,5 et l'indice de volume 102,6, l'indice de prix est environ :", choix: ["105,9","105,8","111,3","106,0"], bonne: 1, explication: "1,085 / 1,026 = 1,0575." },
      { q: "Le salaire est un revenu-prix parce qu'il :", choix: ["Est versé par l'État","Rémunère une participation à la production","Est imposable","Est mensuel"], bonne: 1, explication: "Il est le prix du travail." },
      { q: "Une prestation familiale est un revenu :", choix: ["Primaire","De transfert","Mixte","De la propriété"], bonne: 1, explication: "Répartition secondaire." },
      { q: "Selon le HCP, la croissance réelle du PIB marocain en 2025 est de :", choix: ["2,4 %","3,2 %","4,9 %","6,5 %"], bonne: 2, explication: "6,5 % est la hausse en valeur." },
    ],
  },

  3: {
    titre: "L'équilibre emplois-ressources",
    description: "Équilibre emplois-ressources : équation macroéconomique fondamentale, TRE, taux de couverture et d'ouverture, épargne nationale et solde courant.",
    resume: md`
## L'essentiel — L'équilibre emplois-ressources

- Ressources = emplois : $Y + M = C + I + G + X$ (ou $PIB + M = CF + FBCF + \Delta S + X$).
- TRE : ressources (production, importations, impôts nets) et emplois (CI, consommation finale, FBCF, ΔS, exportations) par produit.
- Ouverture : $(X + M) / 2 \div PIB$ ; dépendance $M / PIB$ ; couverture $X / M$ ; toujours préciser la formule.
- $S_n - I = X - M$ (solde courant, aux revenus et transferts près) : capacité si $S > I$, besoin si $S < I$.
- **Position financière** de chaque secteur = épargne − investissement : ménages en capacité, sociétés et APU en besoin.
- Maroc 2025 (HCP) : besoin de financement de la nation 42 milliards de DH, 2,4 % du PIB (1,2 % en 2024) ; SNF −39,0, SF −15,2, APU −22,5, ménages +34,6.
- Épargne nationale 535,6 milliards de DH (environ 31 % du PIB) ; FBCF 482 milliards (28 %).
- Structure marocaine : déficit commercial en biens compensé en partie par les services et les transferts des MRE.
`,
    exercices: md`
### Exercice 2 — Retrouver les inconnues

Dans une économie (milliards de DH) : $PIB = 1\,500$, $C = 900$, $G = 270$, $FBCF = 420$, $X = 450$, $M = 560$.

1. Calculez la variation des stocks.
2. Calculez la demande intérieure et le taux de pénétration des importations.
3. Le taux de couverture passe l'année suivante à 85 % avec des importations de 600. Calculez les exportations et le solde commercial.

<details><summary>Voir le corrigé</summary>

**1)** $\Delta S = 1\,500 + 560 - 900 - 270 - 420 - 450 = \mathbf{20}$.

**2)** Demande intérieure : $900 + 270 + 420 + 20 = \mathbf{1\,610}$ (supérieure au PIB : déficit commercial de 110). Taux de pénétration : $560 / 1\,610 \approx$ **34,8 %**.

**3)** $X = 0{,}85 \times 600 = \mathbf{510}$ ; solde commercial $= 510 - 600 = \mathbf{-90}$ : le déficit se réduit.

</details>

### Exercice 3 — Déficits jumeaux

Dans une économie, l'épargne privée est de 280, l'investissement de 300, les recettes fiscales de 250 et les dépenses publiques de 290 (milliards de DH). On néglige les revenus et transferts avec l'extérieur.

1. Calculez le solde du secteur privé, le solde budgétaire et le solde extérieur.
2. Le gouvernement réduit son déficit de 30 ; si le comportement privé est inchangé, quel est le nouveau solde extérieur ?

<details><summary>Voir le corrigé</summary>

**1)** Secteur privé : $280 - 300 = -20$ ; budget : $250 - 290 = -40$ ; solde extérieur : $X - M = -20 - 40 = \mathbf{-60}$.

**2)** Nouveau solde budgétaire $-10$ : $X - M = -20 - 10 = \mathbf{-30}$. La réduction du déficit public améliore le solde extérieur du même montant, toutes choses égales par ailleurs (thèse des déficits jumeaux). En pratique, la baisse de la demande peut aussi modifier l'épargne et l'investissement privés.

</details>

### Exercice 4 — Positions financières

Dans une économie (en milliards de DH) : épargne des ménages 160 et leur investissement 90 ; épargne des entreprises 210 et leur investissement 300 ; épargne des APU 40 et leur investissement 75.

1. Calculez la position financière de chaque secteur et celle de la nation.
2. Comment la nation finance-t-elle son besoin ?

<details><summary>Voir le corrigé</summary>

**1)** Ménages : $160 - 90 = +70$ (capacité). Entreprises : $210 - 300 = -90$ (besoin). APU : $40 - 75 = -35$ (besoin). Nation : $70 - 90 - 35 = -55$ milliards de DH : **besoin de financement**.

**2)** L'épargne des ménages finance une partie des besoins des entreprises et de l'État (par les banques et les marchés) ; il reste 55 milliards à emprunter au reste du monde ou à couvrir par des investissements étrangers. Le solde courant est déficitaire du même montant.

</details>

### Exercice 5 — Taux d'épargne et d'investissement

Une économie a un PIB de 1 500 milliards de DH, une épargne nationale de 420 milliards, une FBCF de 435 milliards et une variation des stocks de 15 milliards. On néglige les transferts en capital.

1. Calculez le taux d'épargne nationale et le taux d'investissement.
2. Calculez le solde et dites s'il s'agit d'une capacité ou d'un besoin de financement, en % du PIB.

<details><summary>Voir le corrigé</summary>

**1)** Taux d'épargne : $420 / 1\,500 = 28\,\%$. Investissement total : $435 + 15 = 450$, soit $450 / 1\,500 = 30\,\%$ du PIB.

**2)** Solde : $420 - 450 = -30$ milliards de DH, soit $-2\,\%$ du PIB : **besoin de financement**, qui correspond à un déficit du compte courant.

</details>

### Exercice 6 — Sujet d'examen : le financement de l'économie marocaine

À partir des comptes 2025 du HCP (en millions de DH) : SNF −39 028 ; SF −15 154 ; APU −22 465 ; ménages et ISBLSM +34 628 ; PIB 1 720 201.

1. Calculez le besoin de financement de la nation et son poids dans le PIB.
2. Commentez la position de chaque secteur.
3. Pourquoi un besoin de financement n'est-il pas forcément mauvais pour un pays comme le Maroc ?

<details><summary>Voir le corrigé</summary>

**1)** $-39\,028 - 15\,154 - 22\,465 + 34\,628 = -42\,019$ millions de DH, soit $42\,019 / 1\,720\,201 \approx 2{,}4\,\%$ du PIB.

**2)** Les **ménages** dégagent une capacité (34,6 milliards) : leur épargne dépasse leurs investissements en logement. Les **sociétés non financières** ont le plus gros besoin (39 milliards) : elles investissent fortement (la FBCF des sociétés a augmenté de 13,3 % en 2025). Les **administrations** restent en besoin (déficit public) mais celui-ci s'est réduit de 10 milliards. Les **sociétés financières** sont aussi en besoin cette année.

**3)** Un besoin de financement signifie que la nation investit plus qu'elle n'épargne. Si cet investissement est productif (usines, infrastructures, énergie), il augmente la production future et les exportations, qui permettront de rembourser. Le risque apparaît quand le besoin finance surtout la consommation ou devient durablement élevé (dette extérieure lourde). À 2,4 % du PIB, il reste modéré.

</details>
`,
    qcm: [
      { q: "L'équation macroéconomique fondamentale s'écrit :", choix: ["PIB = C + I","PIB + M = C + G + FBCF + ΔS + X","PIB = X − M","PIB + X = C + M"], bonne: 1, explication: "Ressources finales = emplois finals." },
      { q: "Les consommations intermédiaires disparaissent de l'équilibre lorsque :", choix: ["On raisonne en PIB","On raisonne en production","Il n'y a pas d'importations","Les stocks sont nuls"], bonne: 0, explication: "PIB = production − CI." },
      { q: "Exportations 400, importations 500. Le taux de couverture est :", choix: ["125 %","80 %","20 %","90 %"], bonne: 1, explication: "400 / 500 × 100 = 80 %." },
      { q: "Si la demande intérieure dépasse le PIB :", choix: ["Il y a un excédent commercial","Il y a un déficit commercial","Les stocks sont négatifs","Le PIB augmente"], bonne: 1, explication: "PIB = demande intérieure + (X − M)." },
      { q: "L'épargne nationale se calcule à partir :", choix: ["Du PIB","Du RNDB","De la production","Des exportations"], bonne: 1, explication: "Sn = RNDB − C − G." },
      { q: "Si l'épargne nationale est inférieure à l'investissement, la nation a :", choix: ["Une capacité de financement","Un besoin de financement","Un excédent courant","Un budget excédentaire"], bonne: 1, explication: "Elle doit recourir à des capitaux étrangers." },
      { q: "Le solde courant comprend, en plus du solde commercial :", choix: ["Les investissements directs","Les revenus primaires et les transferts courants","Les emprunts","Les réserves de change"], bonne: 1, explication: "Les IDE et les emprunts relèvent du compte financier." },
      { q: "La thèse des déficits jumeaux relie :", choix: ["Déficit budgétaire et déficit extérieur","Inflation et chômage","Épargne et consommation","Import et export"], bonne: 0, explication: "(S − I) + (T − G) = solde courant." },
      { q: "Au Maroc, le déficit commercial est en partie compensé par :", choix: ["Les importations d'énergie","Le tourisme et les transferts des MRE","Les achats de céréales","La dette intérieure"], bonne: 1, explication: "Excédent des services et transferts courants." },
      { q: "PIB 1 000, X 300, M 340. Le taux d'ouverture (X + M) / (2 PIB) vaut :", choix: ["64 %","32 %","34 %","30 %"], bonne: 1, explication: "640 / 2 000 = 32 %." },
      { q: "Un secteur dont l'épargne dépasse l'investissement dégage :", choix: ["Un besoin de financement","Une capacité de financement","Un déficit courant","Une inflation"], bonne: 1, explication: "Il peut prêter aux autres secteurs." },
      { q: "Le secteur habituellement en capacité de financement est :", choix: ["Les sociétés non financières","Les ménages","Les administrations publiques","Le reste du monde"], bonne: 1, explication: "Grâce à l'épargne de nombreux ménages qui n'investissent pas." },
      { q: "Pour les sociétés, l'épargne est égale au revenu disponible car elles :", choix: ["Ne paient pas d'impôts","N'ont pas de consommation finale","N'investissent pas","Ne versent pas de salaires"], bonne: 1, explication: "Leur consommation est intermédiaire, déjà déduite." },
      { q: "En 2025, le besoin de financement du Maroc représente environ :", choix: ["0,5 % du PIB","1,2 % du PIB","2,4 % du PIB","6,5 % du PIB"], bonne: 2, explication: "42 milliards de DH selon le HCP." },
    ],
  },

  4: {
    titre: "La consommation, l'épargne et l'investissement",
    description: "Fonction de consommation keynésienne, propensions moyennes et marginales, revenu permanent, cycle de vie, investissement, EMC et accélérateur.",
    resume: md`
## L'essentiel — Consommation, épargne, investissement

- **Keynes** : $C = c\,Y_d + C_0$ ; $0 < c < 1$ (PmC) ; propension moyenne $C / Y_d$ décroissante ; $S = Y_d - C$, PmS $= 1 - c$.
- Autres théories : revenu relatif (Duesenberry, effet de cliquet), revenu permanent (Friedman), cycle de vie (Modigliani).
- Loi d'**Engel** : la part de l'alimentation baisse quand le revenu augmente ; élasticité-revenu $e < 1$ nécessité, $e > 1$ bien supérieur.
- Maroc 2025 (HCP) : revenu disponible brut des ménages 1 130,2 milliards de DH, consommation 85,6 %, taux d'épargne 14,9 %, pouvoir d'achat +3,5 %.
- Épargne : motifs de précaution, de transaction, de patrimoine ; dépend du revenu, du taux d'intérêt, de l'âge et de la protection sociale.
- Investissement : renouvellement, capacité, productivité ; matériel ou immatériel ; investissement net = FBCF − consommation de capital fixe.
- Déterminants : demande anticipée, taux d'intérêt (comparé à la rentabilité), profits, coût relatif du capital et du travail.
- **Accélérateur** : $I_t = v\,(Y_t - Y_{t-1})$, où $v$ est le coefficient de capital ; une variation de la demande provoque une variation plus forte de l'investissement.
`,
    exercices: md`
### Exercice 2 — Estimer une fonction de consommation

On observe deux années : revenu disponible 800 et consommation 700 ; puis revenu disponible 1 000 et consommation 860 (milliards de DH).

1. Déterminez la fonction de consommation linéaire $C = c_0 + c\,Y_d$.
2. Déduisez-en la fonction d'épargne et le seuil d'épargne.
3. Calculez la PMC pour un revenu disponible de 1 200 et comparez-la à la PmC.

<details><summary>Voir le corrigé</summary>

**1)** $c = (860 - 700) / (1\,000 - 800) = \mathbf{0{,}8}$ ; $c_0 = 700 - 0{,}8 \times 800 = \mathbf{60}$ : $C = 60 + 0{,}8\,Y_d$.

**2)** $S = -60 + 0{,}2\,Y_d$ ; seuil : $Y_d = 60 / 0{,}2 = \mathbf{300}$.

**3)** $C = 60 + 960 = 1\,020$ ; $PMC = 1\,020 / 1\,200 = \mathbf{0{,}85}$, supérieure à la PmC (0,8) : c'est toujours le cas lorsque $c_0 > 0$.

</details>

### Exercice 3 — Choix d'investissement et taux d'intérêt

Une entreprise étudie trois projets de même coût (1 000 000 DH), dont les taux de rentabilité interne (EMC) sont : A = 11 %, B = 7,5 %, C = 5 %.

1. Quels projets réalise-t-elle si le taux d'intérêt est de 6 % ? de 8 % ?
2. Représentez l'investissement de l'entreprise en fonction du taux d'intérêt et concluez.
3. Un projet coûte 500 000 DH et rapporte 300 000 DH à la fin de chacune des deux années suivantes. Est-il réalisé avec un taux de 10 % ?

<details><summary>Voir le corrigé</summary>

**1)** À 6 % : A et B (investissement de 2 000 000 DH). À 8 % : A seulement (1 000 000 DH).

**2)** L'investissement vaut 3 000 000 DH si $r < 5\,\%$, 2 000 000 DH si $5\,\% \le r < 7{,}5\,\%$, 1 000 000 DH si $7{,}5\,\% \le r < 11\,\%$ et 0 au-delà : c'est une **fonction décroissante** du taux d'intérêt, qui justifie la forme $I = I_0 - b\,r$.

**3)** Valeur actuelle des recettes à 10 % : $300\,000 / 1{,}1 + 300\,000 / 1{,}21 \approx 272\,727 + 247\,934 = 520\,661$ DH > 500 000 DH : la VAN est positive (+ 20 661 DH), le projet est réalisé (son EMC, environ 13,07 %, dépasse 10 %).

</details>

### Exercice 4 — Loi d'Engel

Un ménage de Larache dépense, pour un revenu mensuel de 5 000 DH : alimentation 2 250 DH, logement 1 000 DH, transport 400 DH, autres 1 350 DH. Son revenu passe à 6 000 DH ; les dépenses deviennent : alimentation 2 475 DH, logement 1 200 DH, transport 560 DH, autres 1 765 DH.

1. Calculez les coefficients budgétaires avant et après.
2. Calculez l'élasticité-revenu de chaque poste et classez-les.

<details><summary>Voir le corrigé</summary>

**1)** Avant : alimentation 45 %, logement 20 %, transport 8 %, autres 27 %. Après : alimentation $2\,475 / 6\,000 = 41{,}25\,\%$, logement 20 %, transport $9{,}33\,\%$, autres $29{,}42\,\%$.

**2)** Revenu +20 %. Alimentation $+10\,\%$ : $e = 0{,}5$ (nécessité) ; logement $+20\,\%$ : $e = 1$ ; transport $+40\,\%$ : $e = 2$ (bien supérieur) ; autres $1\,765 / 1\,350 - 1 \approx +30{,}7\,\%$ : $e \approx 1{,}54$. La part de l'alimentation baisse : loi d'Engel vérifiée.

</details>

### Exercice 5 — Investissement brut et net

Une entreprise a un stock de capital de 800 millions de DH au 1er janvier. Le taux d'usure est de 10 % par an. Elle réalise une FBCF de 110 millions de DH.

1. Calculez la consommation de capital fixe, l'investissement net et le stock de capital au 31 décembre.
2. Quelle FBCF lui aurait seulement permis de maintenir son capital ?

<details><summary>Voir le corrigé</summary>

**1)** Consommation de capital fixe : $10\,\% \times 800 = 80$. Investissement net : $110 - 80 = 30$. Capital au 31 décembre : $800 + 30 = 830$ millions de DH.

**2)** Une FBCF de **80** millions (investissement de renouvellement seul) : investissement net nul, capital inchangé.

</details>

### Exercice 6 — Sujet d'examen : consommation, pouvoir d'achat et accélérateur

1. Le revenu disponible par habitant passe de 29 295 DH à 30 538 DH et les prix à la consommation augmentent de 0,7 %. Calculez la hausse du revenu par habitant en valeur et celle du pouvoir d'achat.
2. Une fonction de consommation est $C = 0{,}8\,Y_d + 40$ (milliards de DH). Calculez la consommation et l'épargne pour $Y_d = 1\,100$, puis la propension moyenne à consommer.
3. Dans une branche, le coefficient de capital vaut 3. La demande passe de 200 à 210 puis à 216 milliards de DH. Calculez l'investissement induit chaque année et commentez.

<details><summary>Voir le corrigé</summary>

**1)** En valeur : $30\,538 / 29\,295 - 1 \approx 4{,}2\,\%$. Pouvoir d'achat : $1{,}0424 / 1{,}007 - 1 \approx 3{,}5\,\%$.

**2)** $C = 0{,}8 \times 1\,100 + 40 = 920$ ; $S = 1\,100 - 920 = 180$ ; PmC $= 920 / 1\,100 \approx 0{,}84$ (supérieure à la PmC de 0,8 à cause de la consommation incompressible).

**3)** Première année : $I = 3 \times (210 - 200) = 30$. Deuxième : $I = 3 \times (216 - 210) = 18$. La demande continue de croître (+2,9 %) mais l'investissement **baisse** de 40 % : c'est l'effet d'accélération, qui rend l'investissement beaucoup plus instable que la consommation.

</details>
`,
    qcm: [
      { q: "Selon Keynes, lorsque le revenu augmente, la consommation :", choix: ["Diminue","Augmente moins que le revenu","Augmente plus que le revenu","Reste constante"], bonne: 1, explication: "C'est la loi psychologique fondamentale." },
      { q: "Avec C = 100 + 0,8 Yd, la propension marginale à épargner vaut :", choix: ["0,8","0,2","100","1"], bonne: 1, explication: "PmS = 1 − PmC." },
      { q: "Avec C = 100 + 0,8 Yd et Yd = 1 000, la PMC vaut :", choix: ["0,8","0,9","1","0,1"], bonne: 1, explication: "C = 900, donc 900 / 1 000." },
      { q: "Dans la fonction keynésienne, lorsque le revenu augmente, la PMC :", choix: ["Augmente","Diminue","Reste égale à la PmC","Devient négative"], bonne: 1, explication: "La part consommée baisse quand le revenu monte." },
      { q: "La théorie du revenu permanent est due à :", choix: ["Keynes","Friedman","Modigliani","Duesenberry"], bonne: 1, explication: "Milton Friedman, 1957." },
      { q: "L'effet de cliquet signifie que :", choix: ["La consommation baisse vite avec le revenu","Les ménages réduisent difficilement leur train de vie","L'épargne est nulle","Les prix ne baissent jamais"], bonne: 1, explication: "Théorie du revenu relatif de Duesenberry." },
      { q: "Selon la théorie du cycle de vie, les retraités :", choix: ["Épargnent le plus","Désépargnent","Ne consomment pas","S'endettent fortement"], bonne: 1, explication: "Ils consomment l'épargne accumulée." },
      { q: "Une entreprise investit tant que :", choix: ["L'EMC est inférieure au taux d'intérêt","L'EMC est supérieure au taux d'intérêt","Le taux d'intérêt augmente","La production baisse"], bonne: 1, explication: "Le projet rapporte plus qu'il ne coûte." },
      { q: "Avec un coefficient de capital de 3, la production passe de 200 à 210. L'investissement net vaut :", choix: ["630","30","10","3"], bonne: 1, explication: "I = v × ΔY = 3 × 10." },
      { q: "Selon l'accélérateur, un ralentissement de la croissance provoque :", choix: ["Une hausse de l'investissement","Une baisse de l'investissement","Aucun effet","Une hausse des stocks de capital"], bonne: 1, explication: "L'investissement dépend de la variation de la production." },
      { q: "Selon la loi d'Engel, quand le revenu augmente, la part de l'alimentation :", choix: ["Augmente","Diminue","Reste stable","Devient nulle"], bonne: 1, explication: "La dépense augmente moins vite que le revenu." },
      { q: "Un bien dont l'élasticité-revenu est supérieure à 1 est :", choix: ["Un bien de nécessité","Un bien supérieur","Un bien inférieur","Un bien gratuit"], bonne: 1, explication: "Sa part dans le budget augmente." },
      { q: "L'investissement de renouvellement :", choix: ["Augmente la capacité de production","Maintient la capacité de production","Réduit l'emploi","N'est pas compté dans la FBCF"], bonne: 1, explication: "Il compense l'usure." },
      { q: "Investissement net = FBCF moins :", choix: ["Les impôts","La consommation de capital fixe","L'épargne","Les importations"], bonne: 1, explication: "Seul l'investissement net accroît le capital." },
      { q: "En 2025, le taux d'épargne des ménages marocains publié par le HCP est de :", choix: ["5,3 %","14,9 %","28,9 %","45,6 %"], bonne: 1, explication: "La consommation absorbe 85,6 % du revenu disponible." },
    ],
  },

  5: {
    titre: "Classiques et keynésiens : deux visions de l'équilibre macroéconomique",
    description: "Loi de Say, marché du travail classique, fonds prêtables, théorie quantitative, neutralité de la monnaie, demande effective, paradoxe de l'épargne.",
    resume: md`
## L'essentiel — Classiques et keynésiens

- **Loi de Say** (1803) : les produits s'échangent contre des produits ; les revenus distribués sont entièrement dépensés, pas de surproduction générale durable.
- **Marché du travail classique** : demande de travail décroissante ($PmL = w = W/P$), offre croissante ; salaire réel flexible donc **plein emploi** ; chômage seulement volontaire, frictionnel ou **classique** (salaire trop élevé).
- **Fonds prêtables** : $S(r)$ croissante, $I(r)$ décroissante ; le taux d'intérêt égalise épargne et investissement, toute l'épargne est investie.
- **Théorie quantitative** : $M V = P Y$ ; avec $V$ stable et $Y$ de plein emploi, la monnaie ne fixe que $P$.
- **Dichotomie** et **neutralité** de la monnaie : sphère réelle et sphère monétaire séparées.
- **Keynes** (1936) : la **demande effective** anticipée fixe la production et l'emploi ; équilibre de **sous-emploi** possible, chômage **involontaire**.
- Chez Keynes, l'épargne dépend du **revenu**, le taux d'intérêt est le prix de la **liquidité**, le salaire nominal est rigide et sa baisse réduirait la demande.
- **Paradoxe de l'épargne** : vouloir épargner plus fait baisser le revenu sans augmenter l'épargne totale (égale à l'investissement).
- Politique : État minimal chez les classiques ; régulation de la demande chez Keynes (dépenses publiques, impôts, taux).
- Prolongements : synthèse IS-LM, monétaristes (Friedman), nouvelle économie classique (Lucas), nouveaux keynésiens.
`,
    exercices: md`
### Exercice 2 — Une hausse de l'épargne : deux lectures

Dans une économie au plein emploi ($Y = 1\,200$ milliards de DH), l'épargne et l'investissement s'écrivent, selon les classiques, $S = 120 + 12\,r$ et $I = 280 - 20\,r$ ($r$ en %).

1. Calculez le taux d'intérêt d'équilibre, l'épargne, l'investissement et la consommation.
2. Les ménages décident d'épargner 32 de plus à chaque taux : $S = 152 + 12\,r$. Calculez le nouvel équilibre et la nouvelle consommation. La production change-t-elle ?
3. Un keynésien décrit la même économie par $C = 100 + 0{,}8\,Y$ et $I = 140$. Calculez la production et l'épargne. Les ménages réduisent leur consommation autonome de 20 ($C = 80 + 0{,}8\,Y$) : calculez la nouvelle production et la nouvelle épargne.
4. Comparez les deux résultats.

<details><summary>Voir le corrigé</summary>

**1)** $120 + 12\,r = 280 - 20\,r$, soit $32\,r = 160$, $r = \mathbf{5\,\%}$ et $S = I = \mathbf{180}$. Consommation : $C = Y - S = 1\,200 - 180 = \mathbf{1\,020}$.

**2)** $152 + 12\,r = 280 - 20\,r$, soit $32\,r = 128$, $r = \mathbf{4\,\%}$ ; $S = I = \mathbf{200}$ ; $C = 1\,200 - 200 = \mathbf{1\,000}$. La production reste de 1 200 : la baisse du taux transforme l'épargne supplémentaire en investissement. La consommation baisse de 20, l'investissement augmente de 20.

**3)** $Y = 100 + 0{,}8\,Y + 140$ donne $Y = 240 / 0{,}2 = \mathbf{1\,200}$ et $S = 1\,200 - (100 + 960) = \mathbf{140} = I$. Après le choc : $Y = 220 / 0{,}2 = \mathbf{1\,100}$ et $S = 1\,100 - (80 + 880) = \mathbf{140}$.

**4)** Chez les classiques, épargner plus finance plus d'investissement sans perte de production. Chez Keynes, l'épargne totale ne bouge pas (elle reste égale à un investissement inchangé) mais le revenu chute de 100, soit cinq fois la baisse de la consommation autonome : c'est le **paradoxe de l'épargne**. La différence vient du rôle du taux d'intérêt : prix de l'épargne chez les classiques, prix de la liquidité chez Keynes.

</details>

### Exercice 3 — Classique ou keynésien ?

Attribuez chaque proposition à l'approche classique (C) ou keynésienne (K) et justifiez en une phrase :
1. « Une baisse des salaires réduit la consommation et peut aggraver le chômage. »
2. « La monnaie est un voile. »
3. « Le taux d'intérêt rémunère la renonciation à la liquidité. »
4. « Le chômage durable vient d'un salaire réel supérieur à la productivité marginale. »
5. « Les entrepreneurs produisent ce qu'ils pensent pouvoir vendre. »
6. « L'offre crée sa propre demande. »
7. « Une hausse de la masse monétaire de 5 % fait monter les prix de 5 %. »
8. « En période de crise, l'État doit augmenter ses dépenses, même au prix d'un déficit. »

<details><summary>Voir le corrigé</summary>

1. **K** : le salaire est aussi un revenu ; sa baisse réduit la demande effective.
2. **C** : la monnaie ne sert qu'aux échanges et n'influence pas la sphère réelle (dichotomie).
3. **K** : théorie de la préférence pour la liquidité.
4. **C** : c'est le chômage classique, lié à un coût du travail trop élevé.
5. **K** : principe de la demande effective.
6. **C** : loi des débouchés de Say.
7. **C** : théorie quantitative avec $V$ stable et production de plein emploi.
8. **K** : la dépense publique soutient la demande insuffisante ; les classiques prônent l'équilibre budgétaire.

</details>

### Exercice 4 — Calculer et interpréter un taux de chômage

Dans un pays : population en âge de travailler 26 millions, actifs occupés 11,0 millions, chômeurs 1,6 million.

1. Calculez la population active, le taux d'activité et le taux de chômage.
2. L'année suivante, 300 000 emplois sont créés mais 500 000 personnes entrent dans la population active. Que devient le taux de chômage ?

<details><summary>Voir le corrigé</summary>

**1)** Population active : $11{,}0 + 1{,}6 = 12{,}6$ millions. Taux d'activité : $12{,}6 / 26 \approx 48{,}5\,\%$. Taux de chômage : $1{,}6 / 12{,}6 \approx 12{,}7\,\%$.

**2)** Population active : $12{,}6 + 0{,}5 = 13{,}1$ millions ; actifs occupés : $11{,}3$ millions ; chômeurs : $13{,}1 - 11{,}3 = 1{,}8$ million. Taux de chômage : $1{,}8 / 13{,}1 \approx 13{,}7\,\%$. Le chômage augmente malgré les créations d'emplois, parce que la population active croît plus vite.

</details>

### Exercice 5 — Le paradoxe de l'épargne en chiffres

Dans une économie fermée sans État, $C = 0{,}75\,Y + 50$ et l'investissement vaut 100.

1. Calculez le revenu d'équilibre keynésien, la consommation et l'épargne.
2. Les ménages décident d'épargner davantage : $C = 0{,}75\,Y + 30$. Calculez le nouvel équilibre et l'épargne. Commentez.

<details><summary>Voir le corrigé</summary>

**1)** $Y = 0{,}75\,Y + 50 + 100$ donne $0{,}25\,Y = 150$, $Y = 600$. $C = 0{,}75 \times 600 + 50 = 500$ ; $S = 600 - 500 = 100 = I$.

**2)** $0{,}25\,Y = 130$, $Y = 520$. $C = 0{,}75 \times 520 + 30 = 420$ ; $S = 520 - 420 = 100$. Le revenu baisse de 80 et l'épargne totale **ne change pas** (elle reste égale à l'investissement) : vouloir épargner plus réduit la demande et la production, c'est le **paradoxe de l'épargne** de Keynes. Pour un classique, l'épargne supplémentaire aurait fait baisser le taux d'intérêt et augmenter l'investissement.

</details>

### Exercice 6 — Sujet d'examen : sécheresse, chômage et politique économique

Une année de sécheresse fait baisser la valeur ajoutée agricole de 12 % dans un pays où l'agriculture représente 11 % du PIB et 28 % de l'emploi. Le chômage rural augmente et la demande des ménages ruraux recule.

1. Calculez l'effet direct de la baisse agricole sur le PIB.
2. Expliquez comment un économiste classique et un économiste keynésien analysent la hausse du chômage.
3. Quelles mesures chacun recommande-t-il ? Illustrez par des mesures prises au Maroc.

<details><summary>Voir le corrigé</summary>

**1)** Effet direct : $-12\,\% \times 11\,\% \approx -1{,}3$ point de PIB.

**2)** **Classique** : le choc est un choc d'offre temporaire ; le marché du travail s'ajustera si les salaires sont flexibles et si la main-d'œuvre se déplace vers d'autres activités ; le chômage persistant viendrait de rigidités. **Keynésien** : la baisse des revenus ruraux réduit la consommation, donc la demande effective adressée aux autres secteurs (commerce, transport, BTP) ; le chômage devient **involontaire** et peut se diffuser par un effet multiplicateur à la baisse.

**3)** Classique : laisser jouer les prix, faciliter la mobilité, ne pas creuser le déficit. Keynésien : soutenir la demande par des dépenses publiques (travaux d'intérêt local, programmes d'eau et d'irrigation), des aides aux revenus ruraux. Au Maroc, les programmes de lutte contre les effets du déficit pluviométrique (aides aux éleveurs, subventions des aliments du bétail, emplois temporaires) relèvent plutôt de la logique keynésienne, tandis que les réformes du marché du travail et de la formation relèvent d'une logique d'offre.

</details>
`,
    qcm: [
      { q: "La loi des débouchés est due à :", choix: ["Keynes","Jean-Baptiste Say","Irving Fisher","Milton Friedman"], bonne: 1, explication: "Traité d'économie politique, 1803." },
      { q: "Selon la loi de Say :", choix: ["La demande crée sa propre offre","L'offre crée sa propre demande","L'épargne est une fuite","La monnaie détermine la production"], bonne: 1, explication: "Les revenus distribués par la production sont entièrement dépensés." },
      { q: "Dans le modèle classique, l'emploi dépend :", choix: ["Du salaire nominal","Du salaire réel","De la masse monétaire","De la demande effective"], bonne: 1, explication: "Les entreprises embauchent jusqu'à ce que la productivité marginale égale W/P." },
      { q: "Chez les classiques, ce qui égalise l'épargne et l'investissement est :", choix: ["Le revenu","Le taux d'intérêt","Le niveau des prix","Le salaire"], bonne: 1, explication: "Sur le marché des fonds prêtables." },
      { q: "M = 300, V = 4, Y = 1 200. Le niveau des prix est :", choix: ["0,25","1","4","16"], bonne: 1, explication: "P = MV/Y = 1 200 / 1 200." },
      { q: "La neutralité de la monnaie signifie qu'une hausse de la masse monétaire :", choix: ["Augmente la production","Ne modifie que les prix nominaux","Fait baisser les prix","Réduit le chômage"], bonne: 1, explication: "Les grandeurs réelles sont fixées hors de la sphère monétaire." },
      { q: "La Théorie générale de Keynes paraît en :", choix: ["1803","1936","1958","1973"], bonne: 1, explication: "Après la crise de 1929." },
      { q: "Chez Keynes, le niveau de production est fixé par :", choix: ["L'offre de travail","La demande effective anticipée","La masse monétaire","Le taux d'intérêt seul"], bonne: 1, explication: "Les entrepreneurs produisent ce qu'ils pensent vendre." },
      { q: "C = 80 + 0,75Y et I = 150. La production d'équilibre est :", choix: ["230","920","1 000","306,7"], bonne: 1, explication: "0,25Y = 230, donc Y = 920." },
      { q: "Le paradoxe de l'épargne signifie que :", choix: ["L'épargne totale augmente toujours","Vouloir épargner plus peut réduire le revenu sans accroître l'épargne","L'épargne finance toujours l'investissement","Le taux d'intérêt monte"], bonne: 1, explication: "L'épargne reste égale à l'investissement, le revenu baisse." },
      { q: "Le taux de chômage rapporte les chômeurs :", choix: ["À la population totale","À la population active","Aux actifs occupés","À la population en âge de travailler"], bonne: 1, explication: "Population active = actifs occupés + chômeurs." },
      { q: "Un chômeur découragé qui cesse de chercher un emploi :", choix: ["Reste chômeur au sens statistique","Sort de la population active","Devient actif occupé","Augmente le taux d'activité"], bonne: 1, explication: "Le taux de chômage baisse sans création d'emploi." },
      { q: "Pour Keynes, le chômage de masse est surtout :", choix: ["Volontaire","Involontaire","Frictionnel","Saisonnier"], bonne: 1, explication: "Il vient d'une demande effective insuffisante." },
      { q: "Selon le HCP, le taux de chômage au Maroc en 2025 est d'environ :", choix: ["6 %","9 %","13 %","20 %"], bonne: 2, explication: "37,2 % chez les 15-24 ans." },
      { q: "Le paradoxe de l'épargne signifie qu'une hausse du désir d'épargner peut :", choix: ["Augmenter le revenu","Réduire le revenu sans augmenter l'épargne totale","Baisser les impôts","Créer de l'inflation"], bonne: 1, explication: "L'épargne reste égale à l'investissement." },
      { q: "Le sous-emploi désigne :", choix: ["Le chômage des jeunes","Le fait de travailler moins ou en dessous de sa qualification","Le travail des fonctionnaires","Le chômage partiel indemnisé uniquement"], bonne: 1, explication: "Il n'apparaît pas dans le taux de chômage." },
    ],
  },
};

export default chapitres;
