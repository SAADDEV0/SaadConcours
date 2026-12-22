// Économie générale & Statistiques — 2ème Bac (chapitres 6 à 10 : inflation, chômage, politiques économique, monétaire et budgétaire).
// Définitions et formules : cadre de référence et corrigés officiels du national. Chiffres du Maroc : HCP, Bank Al-Maghrib,
// Office des changes, ministère de l'Économie et des Finances (données 2025 provisoires, relevées en décembre 2026).
const md = String.raw;

export default {
  "les-dysfonctionnements-du-marche-l-inflation": {
    cours: md`
## Introduction

En janvier 2022, une famille remplit son panier pour 1 000 DH. En décembre 2023, le même panier lui coûte environ 1 130 DH. Rien n'a changé dans le panier ; c'est l'argent qui achète moins. Au Maroc, les prix ont augmenté de 6,6 % en 2022 puis de 6,1 % en 2023, des niveaux que les lycéens d'aujourd'hui n'avaient jamais connus. En 2025, la hausse n'était plus que de 0,8 %.

Ce chapitre explique comment on mesure cette hausse, d'où elle vient et ce qu'elle provoque. Au national, il donne trois séries de points : **lire et calculer** à partir de l'IPC, **distinguer** l'inflation des notions voisines, et **relever ou expliquer** ses causes et ses conséquences.

> L'**inflation** est une hausse **générale**, **durable** et **auto-entretenue** du niveau des prix.

Les trois adjectifs comptent. La hausse du seul prix des tomates n'est pas une inflation : elle n'est pas générale. La flambée d'une semaine avant l'Aïd non plus : elle n'est pas durable. « Auto-entretenue » signifie que la hausse nourrit la hausse : les prix montent, les salariés demandent des augmentations, les entreprises répercutent ce coût, et les prix montent encore.

## I. La mesure de l'inflation

### 1. L'indice des prix à la consommation (IPC)

> L'**IPC** mesure l'évolution moyenne des prix d'un **panier fixe** de biens et services consommés par les ménages.

Au Maroc, il est calculé chaque mois par le **HCP**, avec 2017 pour année de base (IPC = 100). Chaque groupe de produits compte selon sa place dans le budget des ménages : c'est son **coefficient budgétaire**, ou pondération.

| Groupe | Pondération (base 2017) |
|---|---|
| Produits alimentaires | 38,788 % |
| Produits non alimentaires | 61,212 % |

$$\text{IPC général} = \frac{\sum (\text{Indice du groupe} \times \text{Coefficient})}{\sum \text{Coefficients}}$$

**Exemple (indices fictifs)** : indice alimentaire 130, indice non alimentaire 112.

$$\text{IPC} = \frac{130 \times 38{,}788 + 112 \times 61{,}212}{100} \approx 118{,}98$$

**Lecture** : les prix à la consommation ont augmenté de 18,98 % par rapport à 2017.

Un chiffre réel : en novembre 2025, l'IPC marocain était de **118,8**, et l'indice des produits alimentaires de **128,6** (HCP). En huit ans, l'alimentation a donc renchéri bien plus que la moyenne, ce qui pèse surtout sur les ménages modestes, dont le budget est plus tourné vers la nourriture.

### 2. Le taux d'inflation

$$\text{Taux d'inflation} = \frac{\text{IPC}_t - \text{IPC}_{t-1}}{\text{IPC}_{t-1}} \times 100$$

**Exemple** : l'IPC passe de 115 à 118,45. Taux = 3,45 / 115 × 100 = **3 %**.

On peut aussi remonter le temps :

$$\text{IPC}_{t-1} = \frac{\text{IPC}_t}{1 + \text{taux}}$$

Si l'IPC vaut 118,45 après une inflation de 3 %, l'indice précédent était 118,45 / 1,03 = 115.

**Le piège** : un IPC de 118,8 signifie +18,8 % **depuis 2017**, et non en un an.

### 3. Les taux récents au Maroc

| Année | 2022 | 2023 | 2024 | 2025 |
|---|---|---|---|---|
| Taux d'inflation (HCP) | 6,6 % | 6,1 % | 0,9 % | 0,8 % |

Les hausses se **cumulent** : 1,066 × 1,061 ≈ 1,131. En deux ans, de 2021 à 2023, les prix ont augmenté d'environ 13,1 %, et pas de 12,7 %.

## II. Les notions voisines

| Notion | Définition | Signe à repérer |
|---|---|---|
| **Inflation sous-jacente** | Inflation calculée hors produits à prix très variables et produits à prix réglementés | « hors produits volatils » |
| **Désinflation** | Ralentissement de la hausse des prix | 6,1 % puis 0,9 % |
| **Déflation** | Baisse générale et durable des prix | Taux négatif qui se prolonge |
| **Stagflation** | Inflation + stagnation de l'activité + chômage | Prix en hausse, croissance faible |

La confusion la plus fréquente concerne la **désinflation**. Entre 2023 et 2024, les prix n'ont pas baissé : ils ont augmenté **moins vite**. En novembre 2025, l'IPC a reculé de 0,3 % sur un an ; ce recul de quelques mois ne suffit pas pour parler de déflation, faute de durée.

## III. Les causes de l'inflation

### 1. L'inflation monétaire

Pour les monétaristes, trop de monnaie circule par rapport à la production. Leur raisonnement s'appuie sur l'équation :

$$M \times V = P \times Q$$

M est la quantité de monnaie, V sa vitesse de circulation, P le niveau des prix et Q la quantité produite. Si V et Q ne changent pas, une hausse de M entraîne une hausse de P.

**Exemple (données fictives)** : M = 500, V = 4, Q = 1 000. Alors P = 500 × 4 / 1 000 = 2. Si M passe à 550 sans que Q bouge, P = 550 × 4 / 1 000 = 2,2 : les prix ont augmenté de 10 %, comme la monnaie.

### 2. L'inflation par la demande

La demande globale dépasse l'offre, et la production ne suit pas. La cause peut être une hausse des salaires, du crédit, des dépenses publiques ou des exportations. C'est l'application de la loi de l'offre et de la demande à toute l'économie.

### 3. L'inflation par les coûts

Les entreprises répercutent la hausse de leurs charges : matières premières, énergie, salaires, transport. Quand la hausse vient de l'étranger, on parle d'**inflation importée**. En 2022, le renchérissement mondial du pétrole, des céréales et des engrais a joué ce rôle au Maroc.

### 4. L'inflation par les structures

Elle vient de l'organisation de l'économie : trop d'intermédiaires entre l'agriculteur et le consommateur, ententes entre vendeurs, faible concurrence, dépendance alimentaire. La **sécheresse** qui réduit l'offre agricole s'ajoute à ces rigidités.

## IV. Les conséquences de l'inflation

### 1. Des effets négatifs

- **Pouvoir d'achat** : il baisse si le revenu augmente moins vite que les prix.
- **Épargne** : un livret à 2,5 % avec une inflation de 6 % fait perdre de la valeur réelle à l'épargnant.
- **Compétitivité** : si les prix marocains montent plus vite que ceux des concurrents, les exportations reculent et les importations progressent.
- **Investissement** : l'incertitude et la hausse des taux d'intérêt le freinent.
- **Inégalités** : les revenus fixes (petites retraites, salaires peu négociés) perdent le plus.

### 2. Des effets positifs, si elle reste faible

- Elle **allège les dettes** : l'emprunteur rembourse avec une monnaie qui vaut moins.
- Une hausse modérée des prix encourage les entreprises à produire.

Pour ces raisons, les banques centrales visent souvent une inflation faible, autour de 2 %, plutôt que nulle.

## V. Le pouvoir d'achat

> Le **pouvoir d'achat** est la quantité de biens et services qu'un revenu permet d'acheter.

$$\text{Indice du pouvoir d'achat} = \frac{\text{Indice du revenu}}{\text{Indice des prix}} \times 100$$

**Exemple** : le salaire de Karim passe de 6 000 à 6 240 DH, soit un indice de 104. Les prix augmentent de 6 %. Indice = 104 / 106 × 100 ≈ 98,11. Son pouvoir d'achat a **baissé** d'environ 1,89 %, malgré l'augmentation.

En 2025, le pouvoir d'achat des ménages marocains a progressé de 3,5 % selon le HCP, parce que leurs revenus ont augmenté plus vite que les prix.

## VI. La lutte contre l'inflation

| Cause | Action possible |
|---|---|
| Monnaie, demande | Hausse du taux directeur, crédit plus cher |
| Demande | Réduction des dépenses publiques, hausse d'impôts |
| Coûts | Subvention, baisse des droits de douane sur les intrants |
| Structures | Contrôle des ententes, réforme des marchés de gros |

Bank Al-Maghrib a relevé son taux directeur de 1,5 % à 3 % entre septembre 2022 et mars 2023, puis l'a ramené à 2,25 % en mars 2025, une fois l'inflation retombée. Le détail de ces instruments se trouve dans le chapitre sur la politique monétaire.

## VII. Cas guidé

**Document (situation fictive)** : « L'indice des prix est passé de 116,4 à 121,1 en un an. Le renchérissement du gasoil a augmenté le coût du transport des légumes, et la forte reprise de la consommation a accentué la tension. Les petits retraités sont les premiers touchés. »

1. **Calculez le taux d'inflation et lisez-le.** (121,1 − 116,4) / 116,4 × 100 ≈ **4,04 %**. Le niveau général des prix a augmenté de 4,04 % en un an.
2. **Relevez deux causes.** Inflation par les **coûts** (« renchérissement du gasoil ») et par la **demande** (« forte reprise de la consommation »).
3. **Expliquez la conséquence sur les petits retraités.** Leur pension est fixe. Quand les prix montent, la même pension achète moins de biens : leur pouvoir d'achat baisse.

## VIII. Trois questions que posent les élèves

**Pourquoi mon panier augmente-t-il plus que l'IPC ?** L'IPC décrit un ménage **moyen**. Une famille qui consacre la moitié de son budget à la nourriture ressent davantage la hausse de l'alimentation que l'indice général. Avec un indice alimentaire de 128,6 et un indice général de 118,8, l'écart entre le vécu et la statistique s'explique sans que personne ne se trompe.

**Une hausse du SMIG crée-t-elle forcément de l'inflation ?** Pas forcément. Si la productivité augmente autant que les salaires, le coût d'une unité produite ne change pas. Le risque apparaît quand les salaires montent plus vite que la production : les coûts et la demande augmentent en même temps.

**Pourquoi la déflation est-elle redoutée, puisque les prix baissent ?** Parce que les ménages reportent leurs achats en attendant des prix plus bas. Les entreprises vendent moins, licencient, et les revenus reculent à leur tour. Les dettes, elles, ne diminuent pas : elles pèsent plus lourd. Une baisse de prix sur un produit est une bonne nouvelle ; une baisse générale et durable annonce souvent une crise.

**Comment rédiger une cause au national ?** Donnez d'abord son nom (« inflation par les coûts »), citez ensuite le passage du document, puis expliquez le lien avec les prix en une phrase. Le nom seul ne suffit pas quand la consigne dit « expliquez ».

## IX. Les erreurs à éviter

- Lire l'IPC comme un taux annuel.
- Dire que la désinflation est une baisse des prix.
- Soustraire deux indices sans diviser par le premier : 121,1 − 116,4 donne des **points**, pas des %.
- Additionner des taux successifs au lieu de multiplier.
- Définir l'inflation sans les mots « générale » et « durable ».

## Conclusion

L'inflation est un déséquilibre de la monnaie, de la demande, des coûts ou des structures, et souvent un mélange des quatre. Modérée, elle accompagne la croissance ; forte, elle ronge le pouvoir d'achat et la compétitivité. L'autre grand dysfonctionnement du marché, le **chômage**, fait l'objet du chapitre suivant.
`,
    exercices: md`
### Exercice 1 — Lire et calculer avec l'IPC (données fictives)

| Année | N−2 | N−1 | N |
|---|---|---|---|
| IPC (base 100 en 2017) | 110 | 114,4 | 116,1 |

1. Lisez l'indice de l'année N.
2. Calculez les taux d'inflation de N−1 et de N.
3. Nommez le phénomène observé entre N−1 et N.

<details><summary>Voir le corrigé</summary>

1. Entre 2017 et N, les prix à la consommation ont augmenté de **16,1 %**.
2. N−1 : (114,4 − 110) / 110 × 100 = **4 %**. N : (116,1 − 114,4) / 114,4 × 100 ≈ **1,49 %**.
3. Une **désinflation** : les prix continuent d'augmenter, mais moins vite.

</details>

### Exercice 2 — L'IPC par les coefficients budgétaires (données fictives)

| Groupe | Coefficient (%) | Indice |
|---|---|---|
| Alimentation | 40 | 125 |
| Logement et énergie | 20 | 110 |
| Transport | 15 | 118 |
| Autres | 25 | 108 |

1. Calculez l'IPC général et lisez-le.
2. Quel groupe contribue le plus à la hausse ?
3. Le transport passe à 128, le reste sans changement. Recalculez l'IPC et le taux d'inflation.

<details><summary>Voir le corrigé</summary>

1. (125 × 40 + 110 × 20 + 118 × 15 + 108 × 25) / 100 = (5 000 + 2 200 + 1 770 + 2 700) / 100 = 11 670 / 100 = **116,7**. Les prix ont augmenté de 16,7 % par rapport à l'année de base.
2. L'**alimentation** : sa contribution est de 25 × 40 / 100 = 10 points sur 16,7.
3. Nouvel IPC : 116,7 + 10 × 15 / 100 = **118,2**. Taux : (118,2 − 116,7) / 116,7 × 100 ≈ **1,29 %**.

</details>

### Exercice 3 — Retrouver un indice (données fictives)

En N, l'IPC est de 126 et le taux d'inflation de 5 %. En N+1, l'inflation prévue est de 2 %.

1. Retrouvez l'IPC de N−1.
2. Calculez l'IPC attendu en N+1.
3. Calculez la hausse cumulée des prix entre N−1 et N+1.

<details><summary>Voir le corrigé</summary>

1. 126 / 1,05 = **120**.
2. 126 × 1,02 = **128,52**.
3. (128,52 − 120) / 120 × 100 = **7,1 %**, et non 7 % : les taux se multiplient.

</details>

### Exercice 4 — Le pouvoir d'achat (données fictives)

Le salaire mensuel de Nadia passe de 5 000 DH à 5 300 DH pendant que les prix augmentent de 4 %. Celui de Hamid reste à 7 000 DH.

1. Calculez l'indice du salaire et l'indice du pouvoir d'achat de Nadia.
2. Faites de même pour Hamid.
3. Comparez les deux situations.

<details><summary>Voir le corrigé</summary>

1. Indice du salaire : 5 300 / 5 000 × 100 = 106. Pouvoir d'achat : 106 / 104 × 100 ≈ **101,92**, soit une hausse de 1,92 %.
2. Indice du salaire : 100. Pouvoir d'achat : 100 / 104 × 100 ≈ **96,15**, soit une baisse de 3,85 %.
3. L'inflation est la même pour les deux, mais Hamid n'a pas été augmenté : il s'appauvrit en termes réels. L'inflation touche donc davantage les **revenus fixes**.

</details>

### Exercice 5 — Identifier les causes

Indiquez le type d'inflation : a. « Le prix du blé importé a doublé. » b. « La masse monétaire a augmenté de 15 % pour une production stable. » c. « Entre le champ et l'étal, le produit passe par cinq intermédiaires. » d. « Les ménages, mieux payés, achètent plus que ce que les usines produisent. »

<details><summary>Voir le corrigé</summary>

a. Inflation par les **coûts**, ici importée. b. Inflation **monétaire** : dans M × V = P × Q, M augmente alors que Q est stable. c. Inflation par les **structures**. d. Inflation par la **demande**.

</details>

### Exercice 6 — Vrai ou faux, avec justification

1. Une hausse de 30 % du prix de l'oignon est une inflation.
2. La stagflation associe hausse des prix et ralentissement de l'activité.
3. L'inflation avantage toujours les prêteurs.
4. Si l'inflation passe de 6 % à 1 %, les prix baissent.

<details><summary>Voir le corrigé</summary>

1. **Faux** : l'inflation concerne le niveau **général** des prix.
2. **Vrai** : elle s'accompagne en plus d'un chômage élevé.
3. **Faux** : elle avantage plutôt les **emprunteurs**, qui remboursent avec une monnaie dépréciée.
4. **Faux** : ils augmentent encore, de 1 % ; c'est une désinflation.

</details>
`,
    resume: md`
## L'essentiel — L'inflation

- **Inflation** : hausse générale, durable et auto-entretenue des prix.
- **IPC** : calculé par le HCP, base 100 en 2017, panier pondéré par les coefficients budgétaires.
- **Taux d'inflation** = (IPC de t − IPC de t−1) / IPC de t−1 × 100.
- **IPC de 118,8** : prix en hausse de 18,8 % depuis 2017, pas en un an.
- **Désinflation** : hausse ralentie ; **déflation** : baisse durable ; **stagflation** : inflation et stagnation.
- **Inflation sous-jacente** : hors produits volatils et prix réglementés.
- **Causes** : monnaie (M × V = P × Q), demande, coûts, structures.
- **Conséquences** : pouvoir d'achat, épargne, compétitivité, inégalités ; allègement des dettes.
- **Indice du pouvoir d'achat** = indice du revenu / indice des prix × 100.
- **Maroc** : 6,6 % en 2022, 6,1 % en 2023, 0,9 % en 2024, 0,8 % en 2025.
`,
    qcm: [
      { q: "L'inflation est une hausse :", choix: ["Générale et durable des prix", "Du prix d'un seul produit", "Des salaires", "De la production"], bonne: 0, explication: "Elle concerne le niveau général des prix et s'installe dans le temps." },
      { q: "IPC de 124 en base 100 en 2017 signifie que :", choix: ["Les prix ont augmenté de 124 %", "Les prix ont augmenté de 24 % en un an", "Les prix ont augmenté de 24 % depuis 2017", "L'inflation est de 1,24 %"], bonne: 2, explication: "L'indice se lit par rapport à l'année de base." },
      { q: "L'IPC passe de 120 à 123. Le taux d'inflation est de :", choix: ["3 %", "2,5 %", "2,44 %", "23 %"], bonne: 1, explication: "3 / 120 × 100 = 2,5." },
      { q: "Le passage de 6,1 % à 0,9 % d'inflation est :", choix: ["Une déflation", "Une stagflation", "Une hyperinflation", "Une désinflation"], bonne: 3, explication: "Les prix augmentent encore, mais moins vite." },
      { q: "Dans M × V = P × Q, la lettre V désigne :", choix: ["La valeur ajoutée", "La vitesse de circulation de la monnaie", "Le volume des ventes", "La variation des stocks"], bonne: 1, explication: "C'est le nombre de fois où une unité de monnaie est utilisée pendant la période." },
      { q: "La hausse du prix du pétrole importé provoque une inflation :", choix: ["Par les coûts", "Monétaire", "Par la demande", "Sous-jacente"], bonne: 0, explication: "Elle augmente les charges des entreprises ; elle est ici importée." },
      { q: "Au Maroc, l'IPC est publié par :", choix: ["Bank Al-Maghrib", "Le ministère du Commerce", "L'Office des changes", "Le HCP"], bonne: 3, explication: "Le Haut-Commissariat au Plan le publie chaque mois." },
      { q: "Revenu +3 %, prix +5 %. Le pouvoir d'achat :", choix: ["Augmente de 8 %", "Augmente de 2 %", "Baisse d'environ 1,9 %", "Ne change pas"], bonne: 2, explication: "103 / 105 × 100 ≈ 98,1." },
      { q: "Prix en hausse, activité en panne et chômage élevé : c'est la", choix: ["Stagflation", "Désinflation", "Déflation", "Reprise"], bonne: 0, explication: "Le mot réunit stagnation et inflation." },
      { q: "Les coefficients budgétaires servent à :", choix: ["Calculer le PIB", "Fixer les salaires", "Mesurer le chômage", "Pondérer les groupes de produits dans l'IPC"], bonne: 3, explication: "Un groupe pèse selon sa part dans le budget des ménages." },
      { q: "Une inflation plus forte que celle des pays concurrents :", choix: ["Améliore les exportations", "Dégrade la compétitivité-prix", "Supprime les importations", "Augmente la valeur de l'épargne"], bonne: 1, explication: "Les produits nationaux deviennent relativement plus chers." },
      { q: "Deux hausses successives de 10 % et de 5 % donnent une hausse totale de :", choix: ["15 %", "50 %", "15,5 %", "5 %"], bonne: 2, explication: "1,10 × 1,05 = 1,155." },
    ],
  },

  "les-dysfonctionnements-du-marche-le-chomage": {
    cours: md`
## Introduction

Imane a 24 ans, une licence en gestion et douze candidatures envoyées ce mois-ci. Son voisin Driss, 52 ans, ouvrier dans une usine fermée l'an dernier, ne cherche plus. Sa cousine Hajar travaille quinze heures par semaine et voudrait en faire trente-cinq. Un seul des trois est **chômeur** au sens de la statistique : Imane.

Ce chapitre commence donc par une définition précise, car presque toutes les erreurs viennent de là. Il apprend ensuite à calculer et à lire les taux, à décrire le chômage marocain, puis à l'expliquer. Au national, attendez-vous à un calcul (« Retrouvez la population active »), à une lecture de donnée et à une question sur les **types** ou les **causes** du chômage.

> Le **chômage** est la situation des personnes sans emploi, disponibles pour travailler et à la recherche d'un emploi.

## I. Définir et mesurer

### 1. Qui est chômeur ?

Pour le Bureau international du travail (BIT) et le HCP, une personne est au chômage si elle remplit trois conditions :

1. elle est **sans emploi** ;
2. elle est **disponible** pour travailler ;
3. elle **cherche activement** un emploi.

Driss ne cherche plus : il est **inactif**. Hajar a un emploi : elle est **active occupée**, en situation de **sous-emploi**.

### 2. Les découpages de la population

| Population | Contenu | Maroc 2025 (HCP) |
|---|---|---|
| En âge d'activité | Personnes de 15 ans et plus | 28,732 millions |
| **Active** | Occupés + chômeurs | 12,488 millions |
| Active occupée | Personnes qui ont un emploi | 10,867 millions |
| Au chômage | Sans emploi, disponibles, en recherche | 1,621 million |
| Inactive | Ni emploi ni recherche (étudiants, retraités, personnes au foyer) | 16,244 millions |

### 3. Les taux

$$\text{Taux de chômage} = \frac{\text{Population au chômage}}{\text{Population active}} \times 100$$

$$\text{Taux d'activité} = \frac{\text{Population active}}{\text{Population en âge d'activité}} \times 100$$

$$\text{Taux d'emploi} = \frac{\text{Population active occupée}}{\text{Population en âge d'activité}} \times 100$$

Application au Maroc en 2025, en milliers :

| Taux | Application numérique | Résultat | Lecture |
|---|---|---|---|
| Chômage | 1 621 / 12 488 × 100 | 13 % | 13 % de la population active est au chômage |
| Activité | 12 488 / 28 732 × 100 | 43,5 % | 43,5 % des 15 ans et plus sont actifs |
| Emploi | 10 867 / 28 732 × 100 | 37,8 % | 37,8 % des 15 ans et plus ont un emploi |

**Le piège** : le taux de chômage se calcule sur la population **active**, jamais sur la population totale.

### 4. Retrouver une donnée

$$\text{Population active} = \frac{\text{Population au chômage}}{\text{Taux de chômage}}$$

**Exemple (données fictives)** : 480 000 chômeurs et un taux de 12 % donnent 480 000 / 0,12 = 4 000 000 d'actifs.

### 5. Une nouvelle enquête depuis 2026

Depuis 2026, le HCP utilise une nouvelle enquête sur la main-d'œuvre. Elle publie un taux de **chômage strict**, de **10,5 %** au troisième trimestre 2026, et y ajoute des indicateurs plus larges qui prennent en compte le sous-emploi et les personnes découragées ; le plus large atteint 19,6 %. Les définitions ont changé : on **ne compare pas** ce 10,5 % aux 13 % de 2025. Dans un devoir, suivez les chiffres du document fourni.

## II. Les caractéristiques du chômage au Maroc

| Critère | Groupe le plus touché | Taux 2025 | Groupe de comparaison | Taux 2025 |
|---|---|---|---|---|
| Milieu | Urbain | 16,4 % | Rural | 6,6 % |
| Sexe | Femmes | 20,5 % | Hommes | 10,8 % |
| Âge | 15-24 ans | 37,2 % | 45 ans et plus | 3,6 % |
| Diplôme | Diplômés | 19,1 % | Sans diplôme | 4,7 % |

(Source : HCP.)

Le chômage marocain est donc d'abord **urbain**, **féminin**, **jeune** et **diplômé**. Il est aussi de **longue durée** : en 2025, un chômeur cherchait depuis 33 mois en moyenne.

Le faible taux rural peut tromper. Il cache beaucoup de sous-emploi et d'aides familiales non rémunérées. De même, seules 19 % des femmes sont actives, contre 68,5 % des hommes : beaucoup ne cherchent pas d'emploi et n'apparaissent donc pas dans le chômage.

## III. Les types de chômage

| Type | Origine | Exemple |
|---|---|---|
| **Conjoncturel** | Ralentissement temporaire de l'activité, demande insuffisante | Usine de textile sans commandes pendant une crise |
| **Structurel** | Inadaptation durable entre l'offre et la demande de travail | Diplômés de filières sans débouchés |
| **Technologique** | Remplacement de l'homme par la machine | Caisses automatiques, robots de soudure |
| **Frictionnel** | Délai normal entre deux emplois | Une comptable qui change de ville |
| **Saisonnier** | Activité limitée à certaines périodes | Serveur d'une station balnéaire en hiver |

Pour identifier le type, cherchez la **cause** dans le texte. « Baisse des commandes » conduit au conjoncturel. « Formation qui ne correspond pas aux besoins » conduit au structurel.

## IV. Les explications théoriques

### 1. L'analyse classique et néoclassique

Pour ces économistes, le travail est une marchandise comme une autre. Si le salaire est libre, l'offre et la demande de travail s'équilibrent, et il ne reste qu'un chômage **volontaire** : celui des personnes qui refusent de travailler au salaire du marché.

Le chômage durable vient donc de ce qui empêche le salaire de baisser : **salaire minimum**, syndicats, charges sociales, allocations. Il est causé par un **salaire trop élevé**.

### 2. L'analyse keynésienne

Pour Keynes, l'emploi ne se décide pas sur le marché du travail, mais sur celui des **biens**. Les entreprises embauchent en fonction de ce qu'elles pensent vendre.

> La **demande effective** est la demande globale de biens de consommation et d'investissement **anticipée** par les entrepreneurs.

Si elle est faible, la production est faible, et une partie des travailleurs reste sans emploi, même s'ils acceptent un salaire plus bas. Le chômage est **involontaire**. Baisser les salaires aggraverait la situation, car les ménages consommeraient encore moins.

$$\text{Demande effective} \downarrow \; \Rightarrow \; \text{Production} \downarrow \; \Rightarrow \; \text{Emploi} \downarrow$$

### 3. Comparer les deux analyses

| | Classiques et néoclassiques | Keynésiens |
|---|---|---|
| Nature du chômage | Volontaire | Involontaire |
| Cause | Salaire trop élevé, rigidités | Demande effective insuffisante |
| Solution | Flexibilité des salaires, moins de charges | Relance par l'État |
| Rôle de l'État | Limité | Actif |

### 4. Les autres causes au Maroc

- la **pression démographique** : plus de jeunes arrivent sur le marché que d'emplois créés ;
- l'**inadéquation** entre la formation et les besoins des entreprises ;
- la **sécheresse**, qui détruit des emplois agricoles et pousse vers les villes ;
- le poids des très petites entreprises, qui embauchent peu de diplômés ;
- la mécanisation et le numérique.

En 2025, le Maroc a créé 193 000 emplois nets, après 82 000 en 2024 et une perte de 157 000 en 2023 (HCP). La croissance économique aide, mais son contenu en emplois reste limité.

## V. Les conséquences du chômage

**Conséquences économiques** : baisse du revenu et de la consommation, perte de production, recettes fiscales et cotisations plus faibles, dépenses sociales plus lourdes, gaspillage des années d'études financées par la collectivité.

**Conséquences sociales** : pauvreté, inégalités, dépendance envers la famille, perte de confiance, recul de l'âge du mariage, exode rural, émigration des compétences, économie informelle.

Un **cercle vicieux** peut s'installer : le chômage réduit la consommation, les entreprises vendent moins, elles réduisent l'emploi, et le chômage augmente encore.

## VI. Lutter contre le chômage

| Type | Action adaptée |
|---|---|
| Conjoncturel | Relance de la demande : investissement public, baisse des taux d'intérêt |
| Structurel | Réforme de la formation, orientation, aide à la création d'entreprise |
| Frictionnel | Information rapide sur les offres, services de l'ANAPEC |
| Technologique | Reconversion, formation aux nouveaux métiers |

Une action mal choisie échoue. Une relance n'apprend pas un métier à un diplômé mal orienté ; une réforme de la formation ne remplit pas un carnet de commandes vide.

## VII. Cas guidé

**Document (situation fictive)** : « La région compte 640 000 actifs, dont 96 000 sans emploi. La fermeture des ateliers s'explique par la chute des commandes européennes. Mais les entreprises d'aéronautique, elles, cherchent en vain des techniciens. »

1. **Calculez et lisez le taux de chômage.** 96 000 / 640 000 × 100 = **15 %**. Dans cette région, 15 % de la population active est au chômage.
2. **Relevez deux types de chômage et justifiez.** Conjoncturel (« chute des commandes européennes ») et structurel (« cherchent en vain des techniciens » : la qualification ne correspond pas).
3. **Expliquez, selon l'analyse keynésienne, la fermeture des ateliers.** Les commandes baissent, donc les entrepreneurs prévoient une demande plus faible. Cette baisse de la demande effective réduit la production, puis l'emploi. Le chômage qui en résulte est involontaire.

## VIII. Trois questions que posent les élèves

**Le chômage peut-il augmenter alors que l'économie crée des emplois ?** Oui, si la population active augmente plus vite que le nombre d'emplois. Créer 100 000 postes quand 150 000 jeunes arrivent sur le marché ajoute 50 000 chômeurs. C'est une situation fréquente dans les pays jeunes.

**Pourquoi les diplômés sont-ils plus touchés que les non-diplômés ?** Trois raisons se cumulent. L'économie marocaine crée beaucoup d'emplois peu qualifiés, dans le bâtiment, le commerce ou l'agriculture. Certaines filières forment plus de lauréats que le marché n'en demande. Enfin, une personne sans diplôme et sans soutien familial accepte plus vite un petit emploi, alors qu'un diplômé attend un poste à son niveau.

**Un taux de chômage qui baisse est-il toujours une bonne nouvelle ?** Non. Il baisse aussi quand des chômeurs découragés cessent de chercher : ils sortent de la population active. Regardez donc en même temps le **taux d'activité** et le nombre d'emplois créés. Entre 2024 et 2025, le chômage marocain a reculé de 13,3 % à 13 % avec un taux d'activité stable à 43,5 % : la baisse vient bien de l'emploi, pas du découragement.

## IX. Les erreurs à éviter

- Diviser le nombre de chômeurs par la population totale.
- Classer un étudiant ou un retraité parmi les chômeurs.
- Écrire que « 37,2 % des jeunes sont au chômage » : ce sont 37,2 % des jeunes **actifs**.
- Confondre chômage structurel et conjoncturel.
- Attribuer à Keynes l'idée d'un chômage volontaire.

## Conclusion

Le chômage est un déséquilibre du marché du travail, mais ses causes se trouvent souvent ailleurs : dans la demande, la formation ou la technique. Ni les prix ni l'emploi ne se stabilisent tout seuls. C'est ce constat qui justifie l'intervention de l'État par la **politique économique**, objet du chapitre suivant.
`,
    exercices: md`
### Exercice 1 — Actif, chômeur ou inactif

Classez chaque personne et justifiez.

1. Une étudiante à plein temps qui ne cherche pas d'emploi.
2. Un maçon licencié qui se présente chaque matin sur les chantiers.
3. Une infirmière en congé annuel.
4. Un ancien ouvrier qui a cessé de chercher depuis un an.

<details><summary>Voir le corrigé</summary>

1. **Inactive** : elle n'a pas d'emploi et n'en cherche pas.
2. **Chômeur** : sans emploi, disponible, en recherche active.
3. **Active occupée** : le congé ne supprime pas l'emploi.
4. **Inactif** (découragé) : la condition de recherche n'est plus remplie.

</details>

### Exercice 2 — Calculer les trois taux (données fictives)

Dans une région : population de 15 ans et plus 2 500 000 ; actifs occupés 1 012 000 ; chômeurs 138 000.

1. Calculez la population active et la population inactive.
2. Calculez et lisez les taux d'activité, d'emploi et de chômage.

<details><summary>Voir le corrigé</summary>

1. Active : 1 012 000 + 138 000 = **1 150 000**. Inactive : 2 500 000 − 1 150 000 = **1 350 000**.
2. Activité : 1 150 000 / 2 500 000 × 100 = **46 %** : 46 % des 15 ans et plus sont actifs. Emploi : 1 012 000 / 2 500 000 × 100 = **40,48 %** : 40,48 % des 15 ans et plus ont un emploi. Chômage : 138 000 / 1 150 000 × 100 = **12 %** : 12 % de la population active est au chômage.

</details>

### Exercice 3 — Retrouver des données (données fictives)

1. Un pays compte 900 000 chômeurs ; son taux de chômage est de 7,5 %. Calculez la population active.
2. Son taux d'activité est de 48 %. Calculez la population en âge d'activité.
3. L'année suivante, la population active augmente de 200 000 personnes et 150 000 emplois sont créés. Calculez le nouveau nombre de chômeurs et le nouveau taux.

<details><summary>Voir le corrigé</summary>

1. 900 000 / 0,075 = **12 000 000 d'actifs**.
2. 12 000 000 / 0,48 = **25 000 000 de personnes**.
3. Chômeurs : 900 000 + 200 000 − 150 000 = **950 000**. Population active : 12 200 000. Taux : 950 000 / 12 200 000 × 100 ≈ **7,79 %**. L'économie crée des emplois, mais moins que le nombre de nouveaux actifs : le chômage augmente.

</details>

### Exercice 4 — Identifier le type de chômage

a. Des guides touristiques sans travail de novembre à février. b. Des agents remplacés par des bornes automatiques. c. Un cadre qui a démissionné et commence un nouveau poste dans trois semaines. d. Une crise mondiale réduit les ventes de voitures et les effectifs. e. Des milliers de diplômés dans une spécialité que personne ne recrute.

<details><summary>Voir le corrigé</summary>

a. **Saisonnier**. b. **Technologique**. c. **Frictionnel**. d. **Conjoncturel**. e. **Structurel**.

</details>

### Exercice 5 — Lire le chômage marocain (HCP, 2025)

Taux de chômage : national 13 % ; femmes 20,5 % ; hommes 10,8 % ; 15-24 ans 37,2 % ; urbain 16,4 % ; rural 6,6 %.

1. Lisez le taux des 15-24 ans.
2. Calculez l'écart en points entre les femmes et les hommes.
3. Le rural connaît-il pour autant une bonne situation de l'emploi ?

<details><summary>Voir le corrigé</summary>

1. Au Maroc, en 2025, 37,2 % des actifs âgés de 15 à 24 ans sont au chômage.
2. 20,5 − 10,8 = **9,7 points**.
3. Pas nécessairement. Le taux faible s'accompagne de sous-emploi, de travail familial non rémunéré et de départs vers les villes. Le taux de chômage seul ne décrit pas la qualité de l'emploi.

</details>

### Exercice 6 — Expliquer par les théories

**Document (texte adapté pour l'exercice)** : « Pour les uns, le niveau du salaire minimum dissuade les petites entreprises d'embaucher. Pour les autres, ce sont les magasins vides qui expliquent les files d'attente devant les agences d'emploi. »

1. Reliez chaque phrase à un courant de pensée.
2. Expliquez la seconde phrase.
3. Proposez une mesure cohérente avec chaque analyse.

<details><summary>Voir le corrigé</summary>

1. La première phrase relève de l'analyse **classique et néoclassique** ; la seconde de l'analyse **keynésienne**.
2. « Les magasins vides » désignent une demande faible. Les entrepreneurs anticipent peu de ventes : la demande effective est insuffisante. Ils réduisent la production et donc l'emploi. Le chômage est involontaire.
3. Classique : alléger les charges sociales ou assouplir les salaires. Keynésienne : augmenter l'investissement public pour soutenir la demande.

</details>
`,
    resume: md`
## L'essentiel — Le chômage

- **Chômeur** : sans emploi, disponible et en recherche active.
- **Population active** = occupés + chômeurs.
- **Taux de chômage** = chômeurs / population active × 100.
- **Taux d'activité** = population active / population de 15 ans et plus × 100.
- **Maroc 2025 (HCP)** : 13 %, soit 1,621 million de chômeurs sur 12,488 millions d'actifs.
- **Caractéristiques** : urbain, féminin, jeune, diplômé, de longue durée.
- **Types** : conjoncturel, structurel, technologique, frictionnel, saisonnier.
- **Classiques** : chômage volontaire, salaire trop élevé.
- **Keynes** : chômage involontaire, demande effective insuffisante.
- **Conséquences** : moins de consommation, moins de recettes publiques, pauvreté, exclusion.
- Depuis 2026, le HCP publie un taux de **chômage strict**, non comparable aux taux antérieurs.
`,
    qcm: [
      { q: "Le taux de chômage est le rapport entre les chômeurs et :", choix: ["La population totale", "La population active occupée", "La population inactive", "La population active"], bonne: 3, explication: "On divise par l'ensemble des actifs, occupés et chômeurs." },
      { q: "Une personne sans emploi qui n'en cherche pas est :", choix: ["Au chômage", "Inactive", "En sous-emploi", "Active occupée"], bonne: 1, explication: "La recherche active est une condition du chômage." },
      { q: "Pour Keynes, le chômage vient surtout :", choix: ["D'une demande effective insuffisante", "D'un salaire trop élevé", "Du refus de travailler", "D'un excès de monnaie"], bonne: 0, explication: "Les entreprises embauchent selon les ventes qu'elles anticipent." },
      { q: "Un chômage dû au décalage entre formations et besoins des entreprises est :", choix: ["Frictionnel", "Saisonnier", "Structurel", "Conjoncturel"], bonne: 2, explication: "L'inadaptation est durable." },
      { q: "240 000 chômeurs et un taux de 8 % donnent une population active de :", choix: ["1,92 million", "3 millions", "19 200", "2,4 millions"], bonne: 1, explication: "240 000 / 0,08 = 3 000 000." },
      { q: "Au Maroc, en 2025, le taux de chômage le plus élevé touche :", choix: ["Les 45 ans et plus", "Les ruraux", "Les sans-diplôme", "Les 15-24 ans"], bonne: 3, explication: "37,2 % des actifs de 15 à 24 ans, selon le HCP." },
      { q: "Le chômage frictionnel correspond :", choix: ["Au remplacement par des machines", "À une crise mondiale", "Au délai normal entre deux emplois", "À une mauvaise saison touristique"], bonne: 2, explication: "Il existe même quand l'économie va bien." },
      { q: "Pour les néoclassiques, le chômage durable s'explique par :", choix: ["La rigidité des salaires à la baisse", "La faiblesse de la consommation", "La sécheresse", "Le progrès technique seul"], bonne: 0, explication: "Un salaire maintenu trop haut empêche l'équilibre du marché du travail." },
      { q: "12,5 millions d'actifs pour 25 millions de personnes de 15 ans et plus : le taux d'activité est de :", choix: ["12,5 %", "50 %", "25 %", "200 %"], bonne: 1, explication: "12,5 / 25 × 100 = 50." },
      { q: "Une salariée à temps partiel qui voudrait travailler plus est :", choix: ["Chômeuse", "Inactive", "Retraitée", "Active occupée en sous-emploi"], bonne: 3, explication: "Elle a un emploi, mais insuffisant par rapport à ses souhaits." },
      { q: "Une conséquence économique du chômage est :", choix: ["La baisse de la consommation des ménages", "La hausse des recettes fiscales", "La hausse des cotisations sociales", "L'augmentation du pouvoir d'achat"], bonne: 0, explication: "Les revenus baissent, donc les achats aussi." },
      { q: "La mesure la mieux adaptée au chômage conjoncturel est :", choix: ["La réforme de l'orientation", "Un site d'annonces plus rapide", "La relance de la demande", "La hausse des impôts"], bonne: 2, explication: "Ce chômage vient d'une demande temporairement trop faible." },
    ],
  },

  "la-politique-economique": {
    cours: md`
## Introduction

En 2022, les prix flambent : Bank Al-Maghrib rend le crédit plus cher, pendant que l'État subventionne les transporteurs et prépare de nouvelles routes et des barrages. Ces décisions ne viennent pas de la même institution, n'agissent pas à la même vitesse et peuvent même se contredire. Ensemble, elles forment la **politique économique**.

Ce chapitre est une charnière. Il répond à trois questions : **pourquoi** l'État intervient, **dans quel but**, et **avec quels moyens**. Les deux chapitres suivants détaillent les deux outils les plus demandés au national, la politique monétaire et la politique budgétaire. Ici, les questions portent sur l'**objectif visé**, le **type** de politique et l'**effet attendu**.

> La **politique économique** est l'ensemble des décisions prises par les pouvoirs publics pour atteindre des objectifs économiques et sociaux, à l'aide d'instruments choisis.

## I. Pourquoi l'État intervient

### 1. De l'État-gendarme à l'État-providence

| | État-gendarme | État-providence |
|---|---|---|
| Courant | Libéral (classiques) | Interventionniste (Keynes) |
| Période | Dominant au XIXe siècle | Surtout après la crise de 1929 |
| Rôle | Police, justice, défense, travaux que le marché ne fait pas | Relance, protection sociale, redistribution |
| Budget | Réduit et équilibré | Plus large, déficit accepté |

Pour les libéraux, le marché s'équilibre seul et l'État doit surtout ne pas gêner. La crise de 1929, avec ses millions de chômeurs, a montré que l'équilibre pouvait ne pas revenir. Keynes en a tiré l'idée que l'État doit **soutenir la demande** quand elle manque.

### 2. Les trois fonctions de l'État

- **Allocation des ressources** : produire ce que le marché néglige (routes, éclairage, école publique) et corriger les externalités.
- **Redistribution** : réduire les inégalités par l'impôt, les aides et les services gratuits.
- **Stabilisation** : lutter contre l'inflation, le chômage et le ralentissement de l'activité.

L'aide sociale directe versée aux familles marocaines modestes depuis décembre 2023 relève de la redistribution ; une hausse de l'investissement public pendant une crise relève de la stabilisation.

## II. Les objectifs : le carré magique

L'économiste Nicholas Kaldor a résumé les grands objectifs en un **carré magique** :

1. la **croissance économique** ;
2. le **plein-emploi** ;
3. la **stabilité des prix** ;
4. l'**équilibre extérieur**.

| Objectif | Indicateur | Maroc 2025 |
|---|---|---|
| Croissance | Taux de croissance du PIB en volume | 4,9 % |
| Plein-emploi | Taux de chômage | 13 % |
| Stabilité des prix | Taux d'inflation | 0,8 % |
| Équilibre extérieur | Solde du compte courant / PIB | −2,4 % |

(Sources : HCP et Bank Al-Maghrib.)

**Lecture** : en 2025, le Maroc réussit sur la croissance et les prix, mais reste loin du plein-emploi et connaît un déficit extérieur.

### Pourquoi « magique » ?

Parce qu'il est très difficile d'atteindre les quatre objectifs **en même temps**. Une relance réduit le chômage mais pousse les prix et les importations. Une politique qui freine les prix peut ralentir la croissance. Gouverner, c'est donc **arbitrer** : choisir un objectif prioritaire selon la situation.

La **courbe de Phillips** illustre un de ces dilemmes : dans plusieurs pays, on a observé que l'inflation tendait à être plus faible quand le chômage était élevé, et inversement. La stagflation des années 1970 a montré que cette relation n'est pas toujours vérifiée.

## III. Les types de politique économique

### 1. Selon la durée : conjoncturelle ou structurelle

| | Politique conjoncturelle | Politique structurelle |
|---|---|---|
| Horizon | Court terme | Moyen et long terme |
| But | Corriger un déséquilibre momentané | Transformer l'économie et ses structures |
| Instruments | Monnaie, budget, change, revenus | Réformes, plans sectoriels, éducation |
| Exemple | Hausse du taux directeur en 2022 | Plan d'accélération industrielle |

Au Maroc, les politiques structurelles récentes comprennent la nouvelle **Charte de l'investissement** (loi-cadre 03-22), la généralisation de la **protection sociale** (loi-cadre 09-21), la stratégie agricole Génération Green 2020-2030 et les grands ports.

### 2. Selon l'orientation : relance ou rigueur

> La **politique de relance** soutient la demande pour stimuler l'activité et l'emploi. La **politique de rigueur** freine la demande pour ralentir les prix et réduire les déficits.

| | Relance | Rigueur |
|---|---|---|
| Situation de départ | Croissance faible, chômage | Inflation, déficits |
| Dépenses publiques | Augmentent | Diminuent |
| Impôts | Diminuent | Augmentent |
| Taux d'intérêt | Baissent | Montent |
| Effet recherché | Production et emploi en hausse | Prix et importations freinés |
| Risque | Inflation, déficit, dette | Ralentissement, chômage |

## IV. Les instruments

### 1. Les instruments conjoncturels

- La **politique monétaire** : Bank Al-Maghrib agit sur le crédit et les taux d'intérêt.
- La **politique budgétaire** : le gouvernement agit sur les recettes et les dépenses de l'État, à travers la loi de finances.
- La **politique de change** : elle agit sur la valeur externe de la monnaie.
- La **politique des revenus** : relèvement du SMIG, augmentation des salaires publics, aides sociales.

### 2. Les instruments structurels

Plans sectoriels, investissements en infrastructures, réforme de l'éducation et de la formation, droit de la concurrence, privatisations ou, au contraire, participation publique dans un secteur.

### 3. Qui décide ?

| Acteur | Rôle |
|---|---|
| Gouvernement | Propose et exécute la politique budgétaire et les plans sectoriels |
| Parlement | Vote les lois, dont la loi de finances |
| Bank Al-Maghrib | Conduit la politique monétaire en toute indépendance |
| Régions et communes | Investissent sur leur territoire |

## V. Comment une relance agit : le multiplicateur

Keynes explique qu'une dépense publique supplémentaire augmente la production **plus** que son montant initial. L'État paie une entreprise 100 ; celle-ci verse des salaires ; les salariés dépensent une partie de leur revenu ; d'autres entreprises vendent plus, et ainsi de suite.

$$k = \frac{1}{1 - c}$$

où c est la **propension marginale à consommer**, c'est-à-dire la part de chaque dirham supplémentaire qui est consommée.

**Exemple (données fictives)** : c = 0,75 donne k = 1 / (1 − 0,75) = 4. Un investissement public de 5 milliards de DH pourrait augmenter le revenu de 5 × 4 = 20 milliards.

Dans une économie ouverte, l'effet réel est bien plus faible. Une partie du revenu part en **importations**, une autre en épargne et en impôts. Voilà pourquoi une relance réussit mieux quand elle porte sur des produits fabriqués dans le pays.

## VI. Coordonner : le policy mix

> Le **policy mix** est la combinaison de la politique monétaire et de la politique budgétaire.

Si le gouvernement dépense plus pendant que la banque centrale relève les taux, les deux mesures se neutralisent en partie. Si elles vont dans le même sens, l'effet se renforce. En 2025, au Maroc, la baisse du taux directeur à 2,25 % a accompagné une forte hausse de l'investissement : la FBCF a augmenté de 15,2 % à prix courants (HCP).

## VII. Les limites de la politique économique

- Les **délais** : une route se décide aujourd'hui et sert dans quatre ans.
- La **contrainte extérieure** : la demande stimulée peut profiter aux produits étrangers.
- La **contrainte financière** : la dette du Trésor représentait 66,6 % du PIB en 2025, ce qui limite les nouveaux déficits.
- L'**incertitude** : les ménages peuvent épargner l'aide reçue au lieu de la dépenser.
- Les **chocs** extérieurs ou climatiques : une sécheresse peut annuler plusieurs mois d'efforts.

## VIII. Cas guidé

**Document (situation fictive)** : « Face à un chômage de 16 % et à une croissance de 0,8 %, le gouvernement augmente de 30 % le budget des routes et réduit l'impôt sur le revenu. Il lance aussi une réforme de la formation professionnelle, dont les effets sont attendus dans huit ans. »

1. **Relevez l'objectif prioritaire.** La croissance et l'emploi : la croissance est de 0,8 % et le chômage de 16 %.
2. **Classez les mesures.** Budget des routes et baisse de l'impôt : politique **conjoncturelle de relance**. Réforme de la formation : politique **structurelle**.
3. **Expliquez l'effet attendu de la baisse de l'impôt.** Elle augmente le revenu disponible des ménages, donc leur consommation. Les entreprises vendent et produisent davantage, puis embauchent.
4. **Précisez un effet non souhaité.** Une hausse des importations si les produits demandés ne sont pas fabriqués localement, ou une aggravation du déficit budgétaire.

## IX. Répondre à « précisez l'effet éventuel »

C'est la formule la plus fréquente du national sur ce chapitre. Le correcteur attend une chaîne de deux ou trois liens, pas un mot isolé.

| Mesure | Réaction des agents | Effet éventuel |
|---|---|---|
| Hausse du SMIG | Les ménages consomment plus ; les coûts des entreprises montent | Activité soutenue, mais risque d'inflation |
| Hausse de l'investissement public | Les entreprises reçoivent des commandes | Production et emploi en hausse |
| Baisse de l'impôt sur les sociétés | Les entreprises gardent plus de bénéfices | Investissement encouragé |
| Baisse des subventions | Les prix de certains produits montent | Déficit réduit, pouvoir d'achat en baisse |
| Hausse du taux directeur | Le crédit coûte plus cher | Demande et prix freinés |

Le mot « éventuel » a un sens : l'effet dépend du comportement des agents. Une entreprise dont l'impôt baisse peut investir, mais aussi distribuer des dividendes. Écrivez donc « peut entraîner » plutôt que « entraîne ».

## X. Trois questions que posent les élèves

**Une même mesure peut-elle être conjoncturelle et structurelle ?** Oui. Construire un barrage crée des emplois tout de suite et augmente l'offre d'eau pendant des décennies.

**La politique monétaire est-elle décidée par le gouvernement ?** Non. Au Maroc, elle relève du Conseil de Bank Al-Maghrib.

**Pourquoi ne pas relancer sans arrêt ?** Parce que la dette, les prix et les importations finiraient par annuler les gains.

## XI. Les erreurs à éviter

- Confondre **objectif** (stabilité des prix) et **instrument** (taux directeur).
- Oublier l'équilibre extérieur dans le carré magique.
- Appeler « conjoncturelle » une réforme de l'éducation.
- Expliquer un effet sans enchaîner les étapes : mesure, comportement des agents, résultat.

## Conclusion

La politique économique cherche à corriger les insuffisances du marché, en choisissant entre des objectifs difficiles à concilier. À court terme, elle joue surtout sur la demande ; à long terme, elle transforme les structures. Les chapitres suivants entrent dans le détail des deux instruments les plus puissants : la monnaie et le budget.
`,
    exercices: md`
### Exercice 1 — Conjoncturelle ou structurelle

Classez chaque mesure et justifiez.

1. Baisse du taux directeur de 0,25 point.
2. Réforme de l'enseignement technique.
3. Prime exceptionnelle versée pendant trois mois.
4. Création d'un port en eau profonde.
5. Loi sur la liberté des prix et la concurrence.

<details><summary>Voir le corrigé</summary>

| Mesure | Type | Raison |
|---|---|---|
| 1 | Conjoncturelle | Effet recherché à court terme sur le crédit |
| 2 | Structurelle | Change durablement les qualifications |
| 3 | Conjoncturelle | Soutien temporaire de la demande |
| 4 | Structurelle | Augmente la capacité productive à long terme |
| 5 | Structurelle | Modifie les règles de fonctionnement du marché |

</details>

### Exercice 2 — Lire le carré magique (données fictives)

| Indicateur | Pays A | Pays B |
|---|---|---|
| Croissance | 5,5 % | 0,6 % |
| Chômage | 5 % | 14 % |
| Inflation | 9 % | 1 % |
| Solde courant / PIB | −7 % | +2 % |

1. Pour chaque pays, dites quels objectifs sont atteints.
2. Quelle orientation de politique économique conseiller à chacun ?

<details><summary>Voir le corrigé</summary>

1. Pays A : croissance et emploi satisfaisants, mais inflation forte et déficit extérieur. Pays B : prix stables et excédent extérieur, mais croissance faible et chômage élevé.
2. Pays A : **rigueur**, pour freiner la demande, les prix et les importations. Pays B : **relance**, pour soutenir l'activité et l'emploi ; il dispose d'une marge, car ses prix et ses comptes extérieurs sont sains.

</details>

### Exercice 3 — Objectif ou instrument

Séparez les objectifs des instruments : plein-emploi, taux directeur, dépenses publiques, stabilité des prix, SMIG, équilibre extérieur, impôt sur le revenu, croissance.

<details><summary>Voir le corrigé</summary>

| Objectifs | Instruments |
|---|---|
| Plein-emploi | Taux directeur |
| Stabilité des prix | Dépenses publiques |
| Équilibre extérieur | SMIG |
| Croissance | Impôt sur le revenu |

</details>

### Exercice 4 — Le multiplicateur (données fictives)

Dans une économie sans extérieur, les ménages consomment 60 % de tout revenu supplémentaire.

1. Calculez le multiplicateur.
2. L'État investit 8 milliards de DH de plus. Quelle est la hausse théorique du revenu ?
3. Pourquoi l'effet sera-t-il plus faible dans une économie ouverte ?

<details><summary>Voir le corrigé</summary>

1. k = 1 / (1 − 0,6) = 1 / 0,4 = **2,5**.
2. 8 × 2,5 = **20 milliards de DH**.
3. Une partie du revenu supplémentaire est dépensée en produits importés. Elle stimule la production étrangère et sort du circuit national.

</details>

### Exercice 5 — Expliquer des enchaînements

Complétez chaque enchaînement par les étapes manquantes.

1. Hausse des dépenses publiques → … → … → baisse du chômage.
2. Hausse des taux d'intérêt → … → … → ralentissement des prix.

<details><summary>Voir le corrigé</summary>

1. Hausse des dépenses publiques → hausse de la demande adressée aux entreprises → hausse de la production et des embauches → baisse du chômage.
2. Hausse des taux d'intérêt → baisse du crédit et des achats à crédit → baisse de la demande globale → ralentissement des prix.

</details>

### Exercice 6 — Vrai ou faux, avec justification

1. L'État-gendarme distribue des aides sociales.
2. La politique de rigueur peut augmenter le chômage.
3. Les quatre objectifs du carré magique sont faciles à atteindre ensemble.
4. Bank Al-Maghrib vote la loi de finances.

<details><summary>Voir le corrigé</summary>

1. **Faux** : il se limite à la police, la justice, la défense et quelques travaux publics. Les aides relèvent de l'État-providence.
2. **Vrai** : elle réduit la demande, donc la production et l'emploi.
3. **Faux** : ils sont souvent contradictoires, d'où le mot « magique ».
4. **Faux** : le Parlement la vote ; Bank Al-Maghrib conduit la politique monétaire.

</details>
`,
    resume: md`
## L'essentiel — La politique économique

- **Politique économique** : décisions des pouvoirs publics pour atteindre des objectifs à l'aide d'instruments.
- **État-gendarme** (libéral) et **État-providence** (interventionniste).
- **Fonctions de l'État** : allocation, redistribution, stabilisation.
- **Carré magique** : croissance, plein-emploi, stabilité des prix, équilibre extérieur.
- **Maroc 2025** : croissance 4,9 %, chômage 13 %, inflation 0,8 %, solde courant −2,4 % du PIB.
- **Conjoncturelle** : court terme. **Structurelle** : moyen et long terme.
- **Relance** : soutient la demande ; risque d'inflation et de déficit.
- **Rigueur** : freine la demande ; risque de chômage.
- **Multiplicateur** : k = 1 / (1 − c).
- **Policy mix** : combinaison du budget et de la monnaie.
- **Limites** : délais, importations, dette, chocs.
`,
    qcm: [
      { q: "Le carré magique ne comprend pas :", choix: ["La stabilité des prix", "Le plein-emploi", "L'équilibre budgétaire", "L'équilibre extérieur"], bonne: 2, explication: "Ses quatre sommets sont croissance, emploi, prix et équilibre extérieur." },
      { q: "Une politique structurelle agit :", choix: ["À moyen et long terme", "En quelques jours", "Seulement sur la monnaie", "Uniquement en période de crise"], bonne: 0, explication: "Elle transforme les structures de l'économie." },
      { q: "La politique de relance cherche d'abord à :", choix: ["Réduire les importations", "Freiner les prix", "Augmenter les impôts", "Soutenir la demande et l'emploi"], bonne: 3, explication: "Elle répond à une croissance faible et au chômage." },
      { q: "L'État-gendarme correspond à la vision :", choix: ["Keynésienne", "Libérale", "Protectionniste", "Structuraliste"], bonne: 1, explication: "L'État s'y limite à quelques fonctions." },
      { q: "Si la propension marginale à consommer est de 0,8, le multiplicateur vaut :", choix: ["5", "0,2", "1,25", "8"], bonne: 0, explication: "1 / (1 − 0,8) = 5." },
      { q: "Le SMIG est un instrument de la politique :", choix: ["De change", "Monétaire", "Des revenus", "Commerciale"], bonne: 2, explication: "Il agit directement sur les revenus du travail." },
      { q: "Réduire les inégalités par l'impôt et les aides relève de la fonction :", choix: ["D'allocation", "De redistribution", "De stabilisation", "De production"], bonne: 1, explication: "L'État corrige la répartition issue du marché." },
      { q: "Le policy mix désigne :", choix: ["Le mélange du public et du privé", "La somme des impôts", "Un accord commercial", "La combinaison des politiques monétaire et budgétaire"], bonne: 3, explication: "Les deux doivent être coordonnées pour être efficaces." },
      { q: "Un risque de la politique de rigueur est :", choix: ["La hausse du chômage", "La forte inflation", "L'excès de consommation", "La surproduction"], bonne: 0, explication: "En freinant la demande, elle ralentit l'activité." },
      { q: "Au Maroc, la politique monétaire est conduite par :", choix: ["Le Parlement", "Le ministère des Finances", "Bank Al-Maghrib", "Le HCP"], bonne: 2, explication: "La banque centrale la définit et la met en œuvre." },
      { q: "Une relance profite peu à l'économie nationale quand :", choix: ["Le chômage est élevé", "La demande se porte sur des produits importés", "Les entreprises ont des machines disponibles", "Les prix sont stables"], bonne: 1, explication: "La dépense stimule alors la production étrangère." },
      { q: "La Charte de l'investissement (loi-cadre 03-22) relève d'une politique :", choix: ["Conjoncturelle de rigueur", "Monétaire", "De change", "Structurelle"], bonne: 3, explication: "Elle vise à transformer durablement l'investissement." },
    ],
  },

  "la-politique-monetaire": {
    cours: md`
## Introduction

Le 18 mars 2025, les membres du Conseil de Bank Al-Maghrib, réunis à Rabat, ont changé un chiffre : 2,50 % est devenu 2,25 %. Le lendemain, rien n'avait bougé dans les magasins. Pourtant, cette décision a fini par toucher le crédit immobilier d'un couple d'Agadir, le découvert d'un imprimeur de Fès et le projet d'agrandissement d'une usine de Tanger. Ce chiffre est le **taux directeur**.

Pour comprendre ce lien, il faut suivre un chemin en quatre étapes : ce qu'est la monnaie, comment on la mesure, où elle circule, et comment la banque centrale agit sur elle. Au national, chacune de ces étapes donne une question : composantes de la masse monétaire, calcul d'un taux de liquidité ou de variation, marché des capitaux, effet d'une hausse du taux directeur.

> La **politique monétaire** est l'ensemble des actions de la banque centrale sur la quantité de monnaie et les taux d'intérêt, afin d'assurer d'abord la **stabilité des prix**.

## I. La monnaie

### 1. Les fonctions

| Fonction | Sens | Exemple |
|---|---|---|
| Intermédiaire des échanges | Elle remplace le troc | Payer un pain |
| Unité de compte | Elle mesure la valeur de tous les biens | Un vélo vaut 2 000 DH |
| Réserve de valeur | Elle permet de dépenser plus tard | Garder 5 000 DH pour l'été |

L'inflation abîme surtout la troisième fonction : 5 000 DH gardés deux ans achètent moins qu'au départ.

### 2. Les formes

- La monnaie **divisionnaire** : les pièces.
- La monnaie **fiduciaire** : les billets, émis par Bank Al-Maghrib seule. Leur valeur repose sur la confiance.
- La monnaie **scripturale** : les soldes des comptes à vue, qui circulent par chèque, virement ou carte.

Attention : le chèque et la carte ne sont pas de la monnaie. Ce sont des **instruments** qui font circuler la monnaie scripturale.

Pour la statistique, les pièces et les billets forment ensemble la **circulation fiduciaire**.

## II. La masse monétaire et ses contreparties

> La **masse monétaire** est l'ensemble des moyens de paiement détenus par les agents non financiers, et des placements facilement transformables en moyens de paiement.

### 1. Les agrégats de monnaie

| Agrégat | Composition | Fin 2025 (milliards de DH) |
|---|---|---|
| **M1** | Circulation fiduciaire (491) + monnaie scripturale (1 079,4) | 1 570,4 |
| **M2** | M1 + placements à vue, c'est-à-dire les comptes d'épargne (192,7) | 1 763,1 |
| **M3** | M2 + autres actifs monétaires : comptes à terme, OPCVM monétaires, dépôts en devises… (305,3) | 2 068,3 |

(Source : Bank Al-Maghrib, rapport annuel 2025 ; écart d'arrondi de 0,1.)

Les agrégats s'emboîtent, du plus **liquide** au moins liquide. La **masse monétaire** au sens large est **M3**.

**Calcul type** : M3 valait 1 892 milliards de DH fin 2024.

$$\frac{2\,068{,}3 - 1\,892}{1\,892} \times 100 \approx 9{,}32$$

**Lecture** : au Maroc, la masse monétaire a augmenté de 9,32 % en 2025. **Structure** : la circulation fiduciaire représente 491 / 2 068,3 × 100 ≈ 23,74 % de M3, une part élevée qui montre l'importance des paiements en espèces.

### 2. Les contreparties de M3

> Les **contreparties** sont les sources de la création monétaire : elles expliquent **pourquoi** la monnaie existe.

| Contrepartie | Ce qu'elle signifie | Fin 2025 (milliards de DH) |
|---|---|---|
| Créances sur l'économie | Crédits aux ménages et aux entreprises | 1 543,3 |
| Créances nettes sur l'administration centrale | Financement de l'État par les banques | 355,9 |
| Réserves officielles et autres créances nettes sur les non-résidents | Devises entrées dans le pays | 474,7 |

La première domine largement. La monnaie naît donc surtout du **crédit** : quand une banque prête 100 000 DH, elle inscrit cette somme sur le compte du client et crée de la monnaie. Quand il rembourse, cette monnaie est détruite.

## III. Le système de financement

### 1. Finance indirecte et finance directe

- **Finance indirecte** (intermédiée) : une banque collecte l'épargne et prête. En 2025, Bank Al-Maghrib supervisait 19 banques conventionnelles, 5 banques participatives et 30 sociétés de financement.
- **Finance directe** : l'agent qui a besoin d'argent s'adresse au **marché des capitaux**.

### 2. Le marché monétaire

C'est le marché des capitaux à **court et moyen terme**. Il comprend :

- le **marché interbancaire**, où les banques se prêtent des liquidités ;
- le marché des **titres de créances négociables** ;
- le marché des **bons du Trésor**.

| Titre | Émetteur |
|---|---|
| Certificat de dépôt | Banques |
| Billet de trésorerie | Sociétés non financières |
| Bon des sociétés de financement | Sociétés de financement |
| Bon du Trésor | État |

### 3. Le marché financier

C'est le marché des capitaux à **long terme**. Sur le marché **primaire**, on émet des titres nouveaux : il **finance** les entreprises et l'État. Sur le marché **secondaire**, la Bourse, on échange des titres déjà émis : il leur donne de la **liquidité**.

L'**AMMC** veille à la protection de l'épargne, la société gestionnaire de la Bourse organise les échanges, les sociétés de bourse exécutent les ordres et Maroclear conserve les titres.

| Indice | Ce qu'il suit |
|---|---|
| MASI | Toutes les actions cotées |
| MASI.20 | Les 20 valeurs les plus liquides |
| MASI.ESG | Les sociétés les mieux notées sur l'environnement, le social et la gouvernance |
| MASI Mid and Small Cap | Les petites et moyennes capitalisations |

Le MASI est passé de 14 773,2 points fin décembre 2024 à 18 846,4 fin décembre 2025, soit une hausse de 27,57 %.

## IV. La politique monétaire interne

### 1. Les objectifs

- **Objectif final** : la stabilité des prix, mission principale fixée par le statut de Bank Al-Maghrib. La banque centrale contribue aussi à la croissance, sans nuire à cet objectif.
- **Objectifs intermédiaires** : les variables qu'elle surveille en chemin, comme les taux d'intérêt, la masse monétaire et le taux de change.

### 2. Les instruments

| Instrument | Fonctionnement | Pour freiner la monnaie |
|---|---|---|
| **Taux directeur** | Taux des avances à 7 jours de la banque centrale aux banques | Le relever |
| **Réserve monétaire** | Part des dépôts que les banques gardent à Bank Al-Maghrib | La relever |
| **Open market** | Achat ou vente de titres publics aux banques | Vendre des titres |
| **Avances à 7 jours et pensions livrées** | Prêts de liquidité aux banques | En accorder moins |
| **Reprises de liquidité, facilité de dépôt** | Placement des excédents des banques à la banque centrale | En reprendre davantage |
| **Swaps de change** | Échange provisoire de devises contre des dirhams | En réduire le montant |

Le taux de la réserve monétaire est de **0 %** depuis juin 2020 ; il était de 2 % auparavant. Le taux directeur, lui, a beaucoup bougé :

| Date | Mars 2022 | Sept. 2022 | Déc. 2022 | Mars 2023 | Juin 2024 | Déc. 2024 | Mars 2025 |
|---|---|---|---|---|---|---|---|
| Taux | 1,50 % | 2 % | 2,50 % | 3 % | 2,75 % | 2,50 % | 2,25 % |

Il a été maintenu à 2,25 % le 15 décembre 2026.

### 3. Relance ou rigueur monétaire

| | Politique expansionniste | Politique restrictive |
|---|---|---|
| Situation | Activité faible, chômage | Inflation |
| Taux directeur | Baisse | Hausse |
| Crédit | Moins cher, plus abondant | Plus cher, plus rare |
| Demande | Stimulée | Freinée |
| Risque | Inflation | Ralentissement, chômage |

**L'enchaînement à rédiger** : hausse du taux directeur → les banques empruntent plus cher → elles augmentent leurs taux → ménages et entreprises demandent moins de crédits → consommation et investissement baissent → la demande globale recule → les prix ralentissent.

## V. La politique monétaire externe

| | Change **fixe** | Change **flottant** |
|---|---|---|
| Cours | Fixé par rapport à une référence | Formé par l'offre et la demande |
| Baisse de la valeur | **Dévaluation** (décidée) | **Dépréciation** (par le marché) |
| Hausse de la valeur | **Réévaluation** | **Appréciation** |

Le dirham est rattaché à un panier composé de 60 % d'euro et de 40 % de dollar. Depuis mars 2020, il peut varier de 5 % autour de son cours central : le régime est devenu plus flexible, par étapes.

Une dévaluation rend les exportations moins chères pour l'étranger et les importations plus chères pour les résidents. Elle peut réduire le déficit, si le pays a des produits à exporter et peut se passer d'une partie de ses importations. Sinon, elle alourdit surtout la facture.

> Une monnaie est **convertible** quand elle peut être échangée librement contre des devises. Au Maroc, la convertibilité est assurée pour les opérations courantes et partielle pour les capitaux.

## VI. Les limites

- Une baisse de taux ne crée pas de demande si les entreprises sont pessimistes : « on ne fait pas boire un âne qui n'a pas soif ».
- Les effets apparaissent avec retard, souvent après plus d'un an.
- L'usage des espèces et l'informel échappent en partie au canal du crédit.
- L'inflation importée ou climatique réagit peu au taux directeur.

## VII. Cas guidé

**Document (situation fictive)** : « L'inflation atteint 7 %. Le Conseil de la banque centrale relève son taux de 50 points de base, à 2,5 %. M1 vaut 900 milliards, les placements à vue 180 et les autres actifs monétaires 220. »

1. **Calculez M2 et M3.** M2 = 900 + 180 = 1 080 ; M3 = 1 080 + 220 = **1 300 milliards**.
2. **Quel était l'ancien taux ?** 50 points de base = 0,50 point : 2,5 − 0,5 = **2 %**.
3. **Identifiez la politique et son objectif.** Politique monétaire **restrictive** ; objectif final : la stabilité des prix.
4. **Montrez l'impact attendu sur les prix.** Le crédit devient plus cher, la demande recule et la hausse des prix ralentit.

## VIII. Les erreurs à éviter

- Dire que le chèque est une monnaie.
- Ajouter les comptes d'épargne à M1 : ils entrent dans **M2**.
- Confondre agrégats (**ce qu'est** la monnaie) et contreparties (**d'où** elle vient).
- Écrire « dévaluation » pour un change flottant : c'est une **dépréciation**.
- Attribuer le certificat de dépôt aux entreprises.

## Conclusion

La banque centrale ne fixe ni les prix ni le crédit : elle modifie le coût de l'argent et compte sur la réaction des banques, des ménages et des entreprises. Son action est rapide à décider, lente à produire ses effets. L'autre levier, le budget de l'État, agit plus directement ; c'est le sujet du chapitre suivant.
`,
    exercices: md`
### Exercice 1 — Calculer les agrégats (données fictives, milliards de DH)

Circulation fiduciaire 310 ; monnaie scripturale 690 ; placements à vue 150 ; comptes à terme et autres actifs monétaires 250. L'année précédente, M3 valait 1 320.

1. Calculez M1, M2 et M3.
2. Calculez le taux de variation de M3 et lisez-le.
3. Calculez la part de la monnaie scripturale dans M1.

<details><summary>Voir le corrigé</summary>

1. M1 = 310 + 690 = **1 000**. M2 = 1 000 + 150 = **1 150**. M3 = 1 150 + 250 = **1 400**.
2. (1 400 − 1 320) / 1 320 × 100 ≈ **6,06 %**. La masse monétaire a augmenté de 6,06 % en un an.
3. 690 / 1 000 × 100 = **69 %**. La monnaie scripturale représente 69 % de M1.

</details>

### Exercice 2 — Composante ou contrepartie

Classez : billets et pièces, crédits aux ménages, comptes sur carnet, réserves en devises, dépôts à vue, bons du Trésor détenus par les banques, comptes à terme.

<details><summary>Voir le corrigé</summary>

| Composantes | Contreparties |
|---|---|
| Billets et pièces (M1) | Crédits aux ménages (créances sur l'économie) |
| Dépôts à vue (M1) | Réserves en devises |
| Comptes sur carnet (M2) | Bons du Trésor détenus par les banques (créances sur l'administration centrale) |
| Comptes à terme (M3) | |

</details>

### Exercice 3 — Les marchés de capitaux

Associez chaque opération au marché et au compartiment concernés.

1. Une société cotée émet des actions nouvelles.
2. Un particulier vend des actions à un autre investisseur.
3. Une banque prête à une autre pour 24 heures.
4. Une entreprise industrielle émet un billet de trésorerie à trois mois.

<details><summary>Voir le corrigé</summary>

1. Marché **financier primaire** : il finance l'entreprise.
2. Marché **financier secondaire** (Bourse) : l'entreprise ne reçoit rien, le titre change de main.
3. Marché **monétaire**, compartiment **interbancaire**.
4. Marché **monétaire**, compartiment des **titres de créances négociables**.

</details>

### Exercice 4 — Taux directeur : retrouver et expliquer

Entre septembre 2022 et mars 2023, le taux directeur marocain est passé de 1,5 % à 3 %.

1. Calculez la hausse en points de pourcentage et en points de base.
2. Nommez le type de politique et son objectif.
3. Expliquez l'effet attendu sur l'investissement.

<details><summary>Voir le corrigé</summary>

1. 3 − 1,5 = **1,5 point**, soit **150 points de base**.
2. Politique monétaire **restrictive**, pour ramener l'inflation, supérieure à 6 % en 2022, vers la stabilité des prix.
3. Le crédit devient plus cher. Les entreprises renoncent aux projets dont la rentabilité ne couvre plus le coût de l'emprunt : l'investissement ralentit.

</details>

### Exercice 5 — Effets d'une dépréciation (données fictives)

Un produit marocain vaut 1 100 DH ; une machine européenne vaut 5 000 euros. L'euro passe de 10 DH à 11 DH.

1. Calculez le prix en euros du produit marocain, avant et après.
2. Calculez le prix en dirhams de la machine, avant et après.
3. Concluez sur les échanges.

<details><summary>Voir le corrigé</summary>

1. Avant : 1 100 / 10 = 110 euros. Après : 1 100 / 11 = **100 euros**.
2. Avant : 5 000 × 10 = 50 000 DH. Après : 5 000 × 11 = **55 000 DH**.
3. Le dirham s'est déprécié. Les exportations marocaines deviennent plus compétitives, les importations plus chères. Le déficit peut diminuer si les volumes réagissent suffisamment.

</details>

### Exercice 6 — Vrai ou faux, avec justification

1. Bank Al-Maghrib achète des titres aux banques pour réduire la liquidité.
2. L'octroi d'un crédit crée de la monnaie.
3. Le MASI.20 suit toutes les valeurs cotées.
4. Une politique monétaire expansionniste baisse le taux directeur.

<details><summary>Voir le corrigé</summary>

1. **Faux** : en achetant des titres, elle **injecte** de la liquidité ; pour la réduire, elle en vend.
2. **Vrai** : la banque inscrit la somme sur le compte du client.
3. **Faux** : il suit les 20 valeurs les plus liquides ; le MASI les suit toutes.
4. **Vrai** : le crédit devient moins cher et la demande est stimulée.

</details>
`,
    resume: md`
## L'essentiel — La politique monétaire

- **Fonctions de la monnaie** : intermédiaire des échanges, unité de compte, réserve de valeur.
- **M1** = circulation fiduciaire + monnaie scripturale.
- **M2** = M1 + placements à vue ; **M3** = M2 + autres actifs monétaires.
- **Contreparties** : créances sur l'économie, créances nettes sur l'administration centrale, réserves et créances nettes sur les non-résidents.
- **Marché monétaire** : court et moyen terme ; **marché financier** : long terme.
- **Objectif final** : stabilité des prix.
- **Instruments** : taux directeur, réserve monétaire, open market, avances, reprises, swaps.
- **Taux directeur** : 2,25 % depuis mars 2025 ; réserve monétaire : 0 % depuis juin 2020.
- **Restrictive** : hausse du taux, crédit freiné, prix ralentis. **Expansionniste** : l'inverse.
- **Change fixe** : dévaluation, réévaluation. **Change flottant** : dépréciation, appréciation.
`,
    qcm: [
      { q: "M1 comprend :", choix: ["La circulation fiduciaire et la monnaie scripturale", "Les comptes d'épargne", "Les comptes à terme", "Les actions cotées"], bonne: 0, explication: "Ce sont les moyens de paiement immédiats." },
      { q: "Le certificat de dépôt est émis par :", choix: ["L'État", "Les ménages", "Les sociétés non financières", "Les banques"], bonne: 3, explication: "Les sociétés non financières émettent des billets de trésorerie." },
      { q: "Pour freiner l'inflation, la banque centrale :", choix: ["Baisse le taux directeur", "Relève le taux directeur", "Achète des titres aux banques", "Supprime les impôts"], bonne: 1, explication: "Le crédit plus cher ralentit la demande." },
      { q: "M1 = 800, placements à vue = 120, autres actifs = 180. M3 vaut :", choix: ["920", "980", "1 100", "300"], bonne: 2, explication: "800 + 120 + 180 = 1 100." },
      { q: "En change flottant, une baisse de la valeur de la monnaie s'appelle :", choix: ["Une dévaluation", "Une réévaluation", "Une appréciation", "Une dépréciation"], bonne: 3, explication: "La dévaluation est une décision, en change fixe." },
      { q: "Les créances sur l'économie correspondent :", choix: ["Aux devises", "Aux crédits accordés aux ménages et aux entreprises", "Aux billets en circulation", "Aux impôts dus"], bonne: 1, explication: "C'est la principale contrepartie de M3 au Maroc." },
      { q: "Le marché primaire sert à :", choix: ["Émettre des titres nouveaux", "Revendre des titres déjà émis", "Échanger des devises", "Prêter pour 24 heures"], bonne: 0, explication: "Il apporte des capitaux à l'émetteur." },
      { q: "L'objectif final de Bank Al-Maghrib est :", choix: ["L'équilibre du budget", "La hausse du MASI", "La stabilité des prix", "La baisse des impôts"], bonne: 2, explication: "C'est sa mission principale, fixée par son statut." },
      { q: "En vendant des titres aux banques, la banque centrale :", choix: ["Injecte de la liquidité", "Retire de la liquidité", "Dévalue la monnaie", "Augmente les dépenses publiques"], bonne: 1, explication: "Les banques paient ces titres : leur liquidité diminue." },
      { q: "Le MASI est un indice qui suit :", choix: ["Toutes les actions cotées à Casablanca", "Les 20 plus grandes entreprises", "Les seules petites sociétés", "Les prix à la consommation"], bonne: 0, explication: "C'est l'indice général de la Bourse de Casablanca." },
      { q: "Une hausse du taux de la réserve monétaire :", choix: ["Augmente les crédits possibles", "Supprime les dépôts", "N'a aucun effet", "Réduit la capacité de prêt des banques"], bonne: 3, explication: "Une plus grande part des dépôts est bloquée à la banque centrale." },
      { q: "La garde de 3 000 DH pour des achats futurs illustre la fonction :", choix: ["D'unité de compte", "D'intermédiaire des échanges", "De réserve de valeur", "De crédit"], bonne: 2, explication: "La monnaie conserve un pouvoir d'achat dans le temps." },
    ],
  },

  "la-politique-budgetaire": {
    cours: md`
## Introduction

Chaque automne, un document de plusieurs centaines de pages arrive au Parlement : le projet de loi de finances. Celui de 2027 prévoit 470,1 milliards de DH de recettes ordinaires et un déficit de 58,7 milliards, soit 3 % du PIB. Derrière ces nombres, il y a des choix : construire un hôpital ou baisser un impôt, recruter des enseignants ou rembourser la dette.

La **politique budgétaire** consiste à se servir de ces choix pour agir sur l'économie. Au national, le chapitre donne souvent un **tableau de soldes à calculer**, puis une question sur la relance ou la rigueur, et parfois un sujet de synthèse. Le vocabulaire des soldes est précis : nous le prenons pas à pas.

> La **politique budgétaire** est l'utilisation des recettes et des dépenses publiques par l'État pour atteindre des objectifs économiques et sociaux.

## I. La loi de finances

> La **loi de finances** prévoit et autorise, pour chaque année budgétaire, l'ensemble des ressources et des charges de l'État.

| Type | Rôle |
|---|---|
| Loi **organique** | Fixe les règles de préparation et de vote (loi organique 130-13) |
| Loi de finances **de l'année** (initiale) | Prévoit et autorise le budget |
| Loi de finances **rectificative** | Modifie le budget en cours d'année, comme en 2020 |
| Loi de **règlement** | Constate les résultats définitifs |

## II. La composition du budget

Les ressources et les charges de l'État sont regroupées en trois ensembles :

- le **budget général (BG)** : l'essentiel des recettes et des dépenses ;
- les **services de l'État gérés de manière autonome (SEGMA)** : services qui se financent en partie par leurs propres recettes, comme certains hôpitaux ;
- les **comptes spéciaux du Trésor (CST)** : recettes affectées à une dépense précise, comme un fonds pour les routes.

### 1. Les ressources du budget général

| Catégorie | Contenu |
|---|---|
| **Recettes fiscales** | Impôts directs (IS, IR), impôts indirects (TVA, taxes intérieures de consommation), droits de douane, enregistrement et timbre |
| **Recettes non fiscales** | Monopoles et participations de l'État, domaine, recettes diverses |
| **Recettes d'emprunt**, dons et legs | Emprunts intérieurs et extérieurs |

Les recettes fiscales et non fiscales forment les **recettes ordinaires**. L'emprunt n'en fait pas partie, car il faudra le rembourser.

En 2025, les recettes ordinaires ont atteint 424,2 milliards de DH, dont 342,1 de recettes fiscales, soit 342 056 / 424 163 × 100 ≈ 80,64 %. L'État marocain vit donc surtout de l'impôt.

### 2. Les charges du budget général

| Catégorie | Contenu |
|---|---|
| **Dépenses de fonctionnement** | Personnel, matériel, subventions, charges communes |
| **Dépenses d'investissement** | Routes, barrages, écoles, équipements |
| **Dépenses de la dette** | Intérêts et commissions ; amortissement, c'est-à-dire le capital remboursé |

Les **dépenses ordinaires** comprennent le fonctionnement **et** les intérêts et commissions de la dette. Le remboursement du capital n'en fait pas partie.

### 3. Où va l'argent : le projet de budget 2027

| Dépenses ordinaires prévues | Milliards de DH | Part |
|---|---|---|
| Personnel | 195,7 | 46,9 % |
| Autres biens et services | 158 | 37,9 % |
| Intérêts de la dette | 43,9 | 10,5 % |
| Compensation (subventions des prix) | 19,5 | 4,7 % |
| **Total** | **417,2** | **100 %** |

(Source : rapport économique et financier du projet de loi de finances 2027 ; totaux arrondis.)

Près de la moitié des dépenses ordinaires paie des salaires. Voilà pourquoi un État a du mal à réduire vite son déficit : on ne supprime pas des postes d'enseignants ou d'infirmiers d'une année à l'autre. S'y ajoutent 117,6 milliards d'investissement, plus faciles à reporter, ce qui explique qu'ils soient souvent les premiers touchés par la rigueur.

## III. Les soldes budgétaires

### 1. Le solde ordinaire

$$\text{Solde ordinaire} = \text{Recettes ordinaires} - \text{Dépenses ordinaires}$$

Positif, il montre que l'État finance son fonctionnement et ses intérêts sans emprunter, et qu'il lui reste une **épargne publique** pour investir.

### 2. Le solde au sens du Trésor

$$\text{Solde budgétaire} = \text{Solde ordinaire} - \text{Dépenses d'investissement} + \text{Solde des CST}$$

Quand le sujet ne donne pas de solde des CST, on calcule seulement : solde ordinaire − dépenses d'investissement.

**Application au Maroc, 2025** (millions de DH, ministère de l'Économie et des Finances) :

| Étape | Application numérique | Résultat |
|---|---|---|
| Solde ordinaire | 424 163 − 348 668 | 75 495 |
| Après investissement | 75 495 − 125 341 | −49 846 |
| Solde budgétaire | −49 846 − 10 655 | −60 501 |
| En % du PIB | 60 501 / 1 720 201 × 100 | 3,52 % |

**Lecture** : au Maroc, en 2025, le budget de l'État présente un **déficit** de 60 501 millions de DH, soit 3,52 % du PIB. Le solde ordinaire est positif : l'État s'endette pour **investir**, pas pour payer ses salaires.

### 3. Le solde du budget général

$$\text{Solde du BG} = (\text{RO} + \text{Recettes d'emprunt et assimilées}) - (\text{DO} + \text{Amortissement de la dette} + \text{DI})$$

Ce solde inclut l'emprunt : il ne mesure donc pas le déficit au sens courant.

### 4. Les besoins de financement

$$\text{Besoin brut} = \text{Solde hors emprunt (en valeur absolue)} + \text{Amortissement de la dette}$$

Un État qui a un déficit de 60 et doit rembourser 90 de capital doit trouver 150 milliards.

## IV. Relance et rigueur budgétaires

### 1. La relance

| | Par les dépenses | Par les recettes |
|---|---|---|
| Actions | Hausse de l'investissement public, des salaires, des subventions | Baisse de l'IR, de l'IS ou de la TVA, exonérations |
| Effet direct | Commandes aux entreprises, revenus plus élevés | Revenu disponible et bénéfices en hausse |
| Résultat attendu | Demande, production et emploi en hausse | Consommation et investissement en hausse |

### 2. La rigueur

| | Par les dépenses | Par les recettes |
|---|---|---|
| Actions | Gel des recrutements, baisse des subventions, report de projets | Hausse des taux, nouveaux impôts, lutte contre la fraude |
| Effet direct | Moins de revenus distribués | Revenu disponible réduit |
| Résultat attendu | Déficit et prix ralentis | Recettes en hausse, demande freinée |

**Exemple au Maroc** : en 2025, les dépenses d'investissement du Trésor ont atteint 125,3 milliards de DH, contre 117,5 en 2024. La hausse est de 7 832 / 117 509 × 100 ≈ 6,67 %. C'est une relance **par les dépenses**.

## V. Les limites

### 1. Les limites de la relance

- L'**inflation**, si la production ne suit pas la demande.
- L'**effet d'éviction** : l'État emprunte beaucoup sur le marché des capitaux, les taux montent et les entreprises privées trouvent moins de financement.
- L'**effet boule de neige** : les intérêts augmentent la dette, qui augmente les intérêts.
- La **contrainte extérieure** : la demande supplémentaire se porte en partie sur des produits importés.

En 2025, la dette du Trésor représentait 66,6 % du PIB, contre 67 % en 2024 (Bank Al-Maghrib). Elle recule un peu parce que le PIB augmente plus vite qu'elle.

### 2. Les limites de la rigueur

- Le **ralentissement** de l'activité et la hausse du chômage.
- La baisse du **pouvoir d'achat**.
- Une **pression fiscale** trop forte peut décourager le travail et l'investissement, et encourager la fraude.

$$\text{Pression fiscale} = \frac{\text{Recettes fiscales}}{\text{PIB}} \times 100$$

En 2025 : 342 056 / 1 720 201 × 100 ≈ **19,88 %**. **Lecture** : au Maroc, en 2025, les recettes fiscales de l'État représentent 19,88 % du PIB. Le taux publié peut différer si l'on ajoute la part de TVA versée aux collectivités territoriales.

## VI. Deux visions du budget

| | Vision classique | Vision keynésienne |
|---|---|---|
| Budget | Équilibré et réduit | Outil de régulation |
| Déficit | À éviter | Accepté en période de crise |
| Impôt | Neutre | Instrument de redistribution et de relance |
| État | Gendarme | Providence |

## VII. Cas guidé : un tableau de national

**Données fictives, milliards de DH** : recettes fiscales 280 ; recettes non fiscales 40 ; dépenses de fonctionnement 250 ; intérêts et commissions 30 ; dépenses d'investissement 95 ; amortissement de la dette 60 ; recettes d'emprunt 120 ; PIB 1 400.

| Solde | Formule | Application numérique | Résultat |
|---|---|---|---|
| Solde ordinaire | RO − DO | (280 + 40) − (250 + 30) | 40 |
| Solde hors emprunt | SO − DI | 40 − 95 | −55 |
| Solde du BG | (RO + emprunts) − (DO + amort. + DI) | (320 + 120) − (280 + 60 + 95) | 5 |
| Pression fiscale | RF / PIB × 100 | 280 / 1 400 × 100 | 20 % |

**Lecture du deuxième solde** : hors emprunt, l'État connaît un déficit de 55 milliards de DH, soit 55 / 1 400 × 100 ≈ 3,93 % du PIB.

**Vérification** : besoin brut 55 + 60 = 115 ; emprunts 120 ; il reste bien 120 − 115 = 5, le solde du budget général.

## VIII. Trois questions que posent les élèves

**Un déficit est-il toujours mauvais ?** Non. Un ménage qui emprunte pour acheter un logement n'est pas dans la même situation que celui qui emprunte pour ses courses. De même, un déficit qui finance un port ou un hôpital prépare des revenus futurs. Le solde ordinaire permet de le voir : s'il est positif, l'emprunt sert à investir.

**Pourquoi le même déficit donne-t-il plusieurs chiffres dans les journaux ?** Parce que les périmètres changent. On peut inclure ou non les comptes spéciaux du Trésor, les cessions de participations ou la part de TVA des collectivités. Dans une copie, gardez la formule du sujet et ne mélangez pas deux sources.

**Comment un impôt réduit-il les inégalités ?** L'impôt sur le revenu est **progressif** : son taux augmente avec le revenu, et les plus bas revenus en sont exonérés. L'État finance ensuite des services gratuits et des aides. Les écarts sont donc plus faibles après l'intervention publique qu'avant. La TVA, elle, prend le même taux sur le même achat, quel que soit le revenu de l'acheteur : elle pèse davantage sur les ménages modestes, qui dépensent presque tout ce qu'ils gagnent.

## IX. Les erreurs à éviter

- Mettre l'emprunt dans les recettes ordinaires.
- Mettre l'amortissement de la dette dans les dépenses ordinaires : seuls les **intérêts et commissions** y figurent.
- Lire « déficit de −55 » : on écrit « un déficit de 55 ».
- Confondre **déficit** (écart d'une année) et **dette** (total accumulé).
- Classer la TVA dans les impôts directs.
- Expliquer l'éviction sans parler des taux d'intérêt.

## Conclusion

Le budget est à la fois un compte et un choix de société. Il peut soutenir l'activité, corriger les inégalités et préparer l'avenir, mais il se heurte à la dette, aux prix et aux importations. Bien coordonné avec la politique monétaire, il donne à l'État un vrai pouvoir de régulation.
`,
    exercices: md`
### Exercice 1 — Classer les opérations

Classez chaque élément en recette fiscale, recette non fiscale, recette d'emprunt, dépense de fonctionnement, dépense d'investissement ou dépense de la dette : TVA, salaires des enseignants, dividendes versés par une entreprise publique, construction d'un barrage, intérêts, impôt sur les sociétés, émission de bons du Trésor, achat de fournitures.

<details><summary>Voir le corrigé</summary>

| Élément | Catégorie |
|---|---|
| TVA | Recette fiscale (impôt indirect) |
| Impôt sur les sociétés | Recette fiscale (impôt direct) |
| Dividendes d'une entreprise publique | Recette non fiscale |
| Émission de bons du Trésor | Recette d'emprunt |
| Salaires, fournitures | Dépenses de fonctionnement |
| Barrage | Dépense d'investissement |
| Intérêts | Dépense de la dette |

</details>

### Exercice 2 — Les soldes de 2024 (Maroc, millions de DH)

Recettes ordinaires 371 297 ; dépenses ordinaires 309 489 ; dépenses d'investissement 117 509 ; solde des CST −5 776 ; PIB 1 614 569.

1. Calculez le solde ordinaire et lisez-le.
2. Calculez le solde budgétaire.
3. Exprimez-le en % du PIB et comparez avec 2025 (3,52 %).

<details><summary>Voir le corrigé</summary>

1. 371 297 − 309 489 = **61 808**. Au Maroc, en 2024, les recettes ordinaires dépassent les dépenses ordinaires de 61 808 millions de DH : l'État dégage une épargne.
2. 61 808 − 117 509 − 5 776 = **−61 477 millions de DH** : un déficit.
3. 61 477 / 1 614 569 × 100 ≈ **3,81 %**. Le poids du déficit a baissé d'environ 0,29 point entre 2024 et 2025.

</details>

### Exercice 3 — Solde du budget général (données fictives, milliards de DH)

Recettes fiscales 310 ; recettes non fiscales 35 ; dépenses de fonctionnement 270 ; intérêts et commissions 38 ; amortissement 70 ; investissement 105 ; emprunts 145.

1. Calculez le solde ordinaire, puis le solde hors emprunt et hors amortissement.
2. Calculez le besoin brut de financement.
3. Calculez le solde du budget général et vérifiez-le.

<details><summary>Voir le corrigé</summary>

1. Solde ordinaire : 345 − 308 = **37**. Solde hors emprunt : 37 − 105 = **−68**.
2. 68 + 70 = **138**.
3. (345 + 145) − (308 + 70 + 105) = 490 − 483 = **7**. Vérification : 145 − 138 = 7.

</details>

### Exercice 4 — Relance ou rigueur

Classez chaque action et précisez si elle passe par les recettes ou par les dépenses : a. baisse de l'IR ; b. gel des recrutements ; c. hausse de la TVA ; d. nouveau programme de routes ; e. réduction des subventions ; f. exonération d'IS pour les jeunes entreprises.

<details><summary>Voir le corrigé</summary>

| | Par les recettes | Par les dépenses |
|---|---|---|
| Relance | a, f | d |
| Rigueur | c | b, e |

</details>

### Exercice 5 — Expliquer une limite

**Document (texte adapté pour l'exercice)** : « Pour financer son plan de relance, le Trésor a multiplié les émissions. Les taux ont grimpé, et plusieurs entreprises ont renoncé à emprunter. »

1. Nommez la limite illustrée.
2. Expliquez le mécanisme.
3. Citez deux autres limites de la relance.

<details><summary>Voir le corrigé</summary>

1. L'**effet d'éviction**.
2. L'État emprunte massivement : la demande de capitaux augmente. Les taux d'intérêt montent. Le crédit devient trop cher pour certaines entreprises, qui renoncent à investir. La dépense publique prend en partie la place de l'investissement privé.
3. L'inflation et la contrainte extérieure ; on peut aussi citer l'effet boule de neige de la dette.

</details>

### Exercice 6 — Synthèse argumentée : introduction et plan

**Sujet** : « La politique budgétaire de relance soutient l'activité économique, mais son efficacité reste limitée. »

Rédigez l'introduction et le plan détaillé.

<details><summary>Voir le corrigé</summary>

**Introduction.** Face à un ralentissement de l'activité, l'État peut choisir de dépenser davantage au lieu d'attendre la reprise. Cette politique budgétaire de relance consiste à augmenter les dépenses publiques ou à réduire les impôts pour stimuler la demande. Dans quelle mesure soutient-elle l'activité, et quels obstacles rencontre-t-elle ? Nous étudierons d'abord ses effets sur la production et l'emploi, puis ses limites.

**Première partie : un soutien à l'activité.** Les actions par les dépenses (investissement public, salaires) créent des commandes et des revenus. Les actions par les recettes (baisse d'impôts) augmentent la consommation et l'investissement. L'effet multiplicateur amplifie l'impulsion.

**Seconde partie : une efficacité limitée.** Hausse des prix si l'offre ne suit pas ; éviction de l'investissement privé ; effet boule de neige de la dette ; fuite vers les importations.

**Conclusion.** La relance est utile quand l'économie dispose de capacités inemployées et que la dette reste maîtrisée. Sa réussite dépend aussi de sa coordination avec la politique monétaire.

</details>
`,
    resume: md`
## L'essentiel — La politique budgétaire

- **Loi de finances** : prévoit et autorise les ressources et les charges de l'État pour l'année.
- **Budget de l'État** : budget général, SEGMA, comptes spéciaux du Trésor.
- **Recettes ordinaires** = recettes fiscales + non fiscales ; l'emprunt en est exclu.
- **Dépenses ordinaires** = fonctionnement + intérêts et commissions de la dette.
- **Solde ordinaire** = RO − DO.
- **Solde budgétaire** = solde ordinaire − investissement + solde des CST.
- **Besoin brut** = déficit hors emprunt + amortissement de la dette.
- **Pression fiscale** = recettes fiscales / PIB × 100.
- **Relance** : dépenses en hausse ou impôts en baisse ; limites : inflation, éviction, boule de neige, importations.
- **Rigueur** : l'inverse ; limites : ralentissement, chômage, pouvoir d'achat.
- **Maroc 2025** : déficit de 60,5 milliards de DH, soit 3,5 % du PIB.
`,
    qcm: [
      { q: "Les recettes ordinaires comprennent :", choix: ["Les emprunts", "Les recettes fiscales et non fiscales", "L'amortissement de la dette", "Les dépenses de personnel"], bonne: 1, explication: "L'emprunt en est exclu, car il doit être remboursé." },
      { q: "RO 300, dépenses de fonctionnement 240, intérêts 25. Le solde ordinaire vaut :", choix: ["60", "85", "35", "−35"], bonne: 2, explication: "300 − (240 + 25) = 35." },
      { q: "La loi de finances rectificative :", choix: ["Modifie le budget en cours d'année", "Constate les résultats définitifs", "Fixe les règles générales", "Remplace la Constitution"], bonne: 0, explication: "Elle s'utilise quand les prévisions changent fortement." },
      { q: "L'effet d'éviction correspond à :", choix: ["La baisse des importations", "La fuite des salariés", "La hausse des exportations", "La baisse de l'investissement privé due à la hausse des taux"], bonne: 3, explication: "L'emprunt public concurrence l'emprunt privé." },
      { q: "La TVA est :", choix: ["Un impôt direct", "Une recette non fiscale", "Un impôt indirect", "Un emprunt"], bonne: 2, explication: "Elle est payée par le consommateur et reversée par l'entreprise." },
      { q: "Une baisse de l'impôt sur le revenu est une relance :", choix: ["Par les recettes", "Par les dépenses", "Monétaire", "Par le change"], bonne: 0, explication: "L'État agit sur ses recettes fiscales." },
      { q: "Recettes fiscales 250, PIB 1 000. La pression fiscale est de :", choix: ["4 %", "2,5 %", "75 %", "25 %"], bonne: 3, explication: "250 / 1 000 × 100 = 25." },
      { q: "L'amortissement de la dette désigne :", choix: ["Le paiement des intérêts", "Le remboursement du capital emprunté", "Une nouvelle émission de titres", "Une baisse d'impôt"], bonne: 1, explication: "Il n'entre pas dans les dépenses ordinaires." },
      { q: "Solde ordinaire +20, investissement 70, solde des CST −5. Le solde budgétaire est de :", choix: ["−50", "+45", "−45", "−55"], bonne: 3, explication: "20 − 70 − 5 = −55." },
      { q: "Les SEGMA sont :", choix: ["Des services de l'État gérés de manière autonome", "Des impôts locaux", "Des entreprises privées", "Des emprunts extérieurs"], bonne: 0, explication: "Ils se financent en partie par leurs propres recettes." },
      { q: "Un risque de la rigueur budgétaire est :", choix: ["L'éviction", "Le ralentissement de l'activité", "L'excès de demande", "La surchauffe des prix"], bonne: 1, explication: "Moins de dépenses et plus d'impôts freinent la demande." },
      { q: "Le déficit d'une année et la dette diffèrent car la dette est :", choix: ["Toujours plus petite", "Réservée aux ménages", "Le total accumulé des emprunts non remboursés", "Une recette fiscale"], bonne: 2, explication: "Chaque déficit s'ajoute à la dette existante." },
    ],
  },
};
