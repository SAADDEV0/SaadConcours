// Économie générale & Statistiques — 2ème Bac (chapitres 18 et 19 : statistiques).
// Définitions et formules : cadre de référence et corrigés officiels du national. Chiffres du Maroc : HCP, Bank Al-Maghrib,
// Office des changes, ministère de l'Économie et des Finances (données 2025 provisoires, relevées en décembre 2026).
const md = String.raw;

export default {
  "les-indices-statistiques": {
    cours: md`
## Introduction

Une épicière compare deux tickets. L'an dernier, elle achetait 100 litres d'huile à 15 DH et 50 kilos de sucre à 7 DH. Cette année, l'huile vaut 18 DH, le sucre 7,50 DH, et elle achète un peu moins d'huile et un peu plus de sucre. Ses dépenses ont augmenté, mais est-ce à cause des **prix** ou des **quantités** ? Et comment résumer deux hausses différentes en un seul nombre ?

Les **indices statistiques** ont été inventés pour cela. Au national, ils tombent sous trois formes : un **QCM** qui demande la bonne formule (Laspeyres ou Paasche, prix ou quantités), un **calcul** à partir d'un tableau, ou une **lecture**. Ce chapitre se travaille calculatrice en main.

> Un **indice** est un nombre sans unité qui mesure la variation d'une grandeur entre une période de **base** (indice 100) et une période **courante**.

## I. L'indice élémentaire

Il porte sur **une seule** grandeur : un prix, une quantité, un salaire.

$$I_{t/0} = \frac{V_t}{V_0} \times 100 \qquad \text{Taux de variation} = I_{t/0} - 100$$

**Exemple** : l'huile passe de 15 à 18 DH. I = 18 / 15 × 100 = **120**. **Lecture** : le prix du litre d'huile a augmenté de 20 %.

| Indice | Lecture |
|---|---|
| 120 | Hausse de 20 % |
| 100 | Aucun changement |
| 92 | Baisse de 8 % |
| 250 | Hausse de 150 % : multiplication par 2,5 |

## II. Les propriétés de l'indice simple

### 1. La réversibilité

$$I_{0/t} = \frac{100^2}{I_{t/0}}$$

Si l'indice de 2025 en base 2020 est 125, celui de 2020 en base 2025 est 10 000 / 125 = **80**. Une hausse de 25 % se compense par une baisse de 20 %, pas de 25 %.

### 2. La circularité (enchaînement)

$$I_{2/0} = \frac{I_{2/1} \times I_{1/0}}{100}$$

**Exemple** : +10 % puis +5 %. I = 105 × 110 / 100 = **115,5**. La hausse totale est de 15,5 %, et non de 15 %.

### 3. Le changement de base

$$I_{t/b} = \frac{I_{t/0}}{I_{b/0}} \times 100$$

**Exemple** : en base 2017, l'indice vaut 112 en 2023 et 114,8 en 2024. En base 2023, l'année 2024 vaut 114,8 / 112 × 100 = **102,5** : hausse de 2,5 % en un an.

## III. Les indices synthétiques

Un panier contient plusieurs biens. On ne peut pas additionner des litres et des kilos, mais on peut additionner des **valeurs** : prix × quantité. Pour isoler l'effet des prix, on garde les quantités **fixes** ; pour isoler l'effet des quantités, on garde les prix **fixes**. Toute la question est de savoir quelle année sert de référence.

> **Laspeyres** fixe la pondération à l'année de **base**. **Paasche** la fixe à l'année **courante**.

Notations : P0 et Q0 pour la base, Pt et Qt pour l'année courante.

| | Laspeyres (base) | Paasche (courante) |
|---|---|---|
| **Prix** | $\frac{\sum P_t Q_0}{\sum P_0 Q_0} \times 100$ | $\frac{\sum P_t Q_t}{\sum P_0 Q_t} \times 100$ |
| **Quantités** | $\frac{\sum Q_t P_0}{\sum Q_0 P_0} \times 100$ | $\frac{\sum Q_t P_t}{\sum Q_0 P_t} \times 100$ |

### Reconnaître une formule en deux questions

1. **Qu'est-ce qui change entre le haut et le bas ?** Si c'est P, c'est un indice de prix ; si c'est Q, un indice de quantités.
2. **Quelle est l'année de l'élément fixe ?** Année de base : Laspeyres. Année courante : Paasche.

**Astuce de mémoire** : **P**aasche comme **p**résent.

### L'indice de Fisher

$$F = \sqrt{L \times P}$$

C'est la **moyenne géométrique** des deux indices. Il se situe toujours entre eux.

## IV. Un calcul complet

Reprenons l'épicière (données fictives).

| Bien | P0 | Q0 | Pt | Qt |
|---|---|---|---|---|
| Huile | 15 | 100 | 18 | 90 |
| Sucre | 7 | 50 | 7,5 | 60 |

### 1. Le tableau des quatre sommes

| Bien | P0Q0 | PtQ0 | P0Qt | PtQt |
|---|---|---|---|---|
| Huile | 1 500 | 1 800 | 1 350 | 1 620 |
| Sucre | 350 | 375 | 420 | 450 |
| **Total** | **1 850** | **2 175** | **1 770** | **2 070** |

### 2. Les indices

| Indice | Application numérique | Résultat |
|---|---|---|
| Laspeyres-prix | 2 175 / 1 850 × 100 | 117,57 |
| Paasche-prix | 2 070 / 1 770 × 100 | 116,95 |
| Laspeyres-quantités | 1 770 / 1 850 × 100 | 95,68 |
| Paasche-quantités | 2 070 / 2 175 × 100 | 95,17 |
| Fisher-prix | √(117,57 × 116,95) | 117,26 |

### 3. Les lectures

- **Laspeyres-prix** : en gardant les quantités de l'année de base, les prix du panier ont augmenté de 17,57 %.
- **Laspeyres-quantités** : aux prix de l'année de base, les quantités achetées ont baissé de 4,32 %.

### 4. Pourquoi Laspeyres dépasse Paasche

L'huile a beaucoup renchéri, donc l'épicière en achète **moins**. Laspeyres garde l'ancien panier, avec beaucoup d'huile : la hausse y pèse davantage. Paasche utilise le nouveau panier, qui en contient moins. C'est l'effet de **substitution**.

## V. L'indice de valeur

$$V = \frac{\sum P_t Q_t}{\sum P_0 Q_0} \times 100 = \frac{L_P \times P_Q}{100} = \frac{P_P \times L_Q}{100}$$

Ici, V = 2 070 / 1 850 × 100 ≈ **111,89** : les dépenses ont augmenté de 11,89 %. Vérification : 117,57 × 95,17 / 100 ≈ 111,89. La hausse des prix l'emporte sur la baisse des quantités.

**Interpréter la décomposition.** Trois situations sont possibles quand la dépense augmente :

| Prix | Quantités | Conclusion |
|---|---|---|
| En hausse | En hausse | Le ménage paie plus cher et achète plus |
| En hausse | En baisse | Il dépense plus pour acheter moins : son niveau de vie recule |
| En baisse | En hausse | Il profite de la baisse des prix pour consommer davantage |

L'épicière se trouve dans le deuxième cas. Regarder seulement sa dépense (+11,89 %) donnerait une image trop favorable : son panier s'est réduit d'environ 4 %.

## VI. Les indices dans l'économie marocaine

### 1. L'IPC

L'indice des prix à la consommation du HCP suit un panier **fixé à l'avance** : il repose sur le principe de **Laspeyres**. Quand on connaît l'indice de chaque groupe et son **coefficient budgétaire**, on calcule une moyenne pondérée :

$$\text{IPC} = \frac{\sum (I_i \times c_i)}{\sum c_i}$$

Avec un indice alimentaire de 125 et un indice non alimentaire de 110, pondérés par 38,788 et 61,212 : (125 × 38,788 + 110 × 61,212) / 100 ≈ **115,82**.

### 2. Déflater : du nominal au réel

$$\text{Valeur réelle} = \frac{\text{Valeur nominale}}{\text{Indice des prix}} \times 100$$

Un salaire de 6 600 DH quand l'indice des prix vaut 110 correspond à 6 600 / 110 × 100 = **6 000 DH** de l'année de base.

### 3. Les autres usages

Les termes de l'échange nets sont un rapport de deux indices de prix. Le **MASI** est un indice de cours boursiers. Le PIB en volume s'appuie sur les mêmes idées : on valorise les quantités de l'année aux prix de l'année précédente.

## VII. Cas guidé : un QCM de national

**Question** : l'indice de Laspeyres des prix entre 2024 et 2025 s'écrit :

a. ΣP2025Q2025 / ΣP2024Q2025 × 100 ; b. ΣP2025Q2024 / ΣP2024Q2024 × 100 ; c. ΣP2024Q2025 / ΣP2024Q2024 × 100 ; d. ΣP2025Q2025 / ΣP2025Q2024 × 100.

**Raisonnement.** Indice de prix : seuls les prix changent, ce qui élimine c et d. Laspeyres : quantités de l'année de base, 2024. La bonne réponse est **b**. La réponse a est Paasche-prix, c est Laspeyres-quantités, d est Paasche-quantités.

## VIII. Cas guidé : un tableau à compléter

**Données fictives.** Un atelier achète deux matières. On connaît déjà les totaux : ΣP0Q0 = 40 000 ; ΣPtQ0 = 46 000 ; ΣP0Qt = 42 000 ; ΣPtQt = 48 300.

1. **Mesurez l'évolution des prix avec les quantités de la base.** C'est Laspeyres-prix : 46 000 / 40 000 × 100 = **115**. Les prix des matières ont augmenté de 15 %, à quantités de l'année de base.
2. **Mesurez l'évolution des quantités aux prix courants.** C'est Paasche-quantités : 48 300 / 46 000 × 100 = **105**. Les quantités ont augmenté de 5 %, aux prix de l'année courante.
3. **De combien la dépense a-t-elle varié ?** Valeur : 48 300 / 40 000 × 100 = **120,75**, soit +20,75 %. Vérification : 115 × 105 / 100 = 120,75.
4. **Interprétez.** La dépense de l'atelier a augmenté de 20,75 %. Les trois quarts environ de cette hausse viennent des prix, le reste d'achats plus importants. Si le gérant veut réduire ses coûts, il doit d'abord négocier ses tarifs ou changer de fournisseur.

Notez la démarche : on ne recalcule pas les sommes déjà données, on choisit la bonne paire, puis on **lit** chaque résultat avec sa pondération.

## IX. Trois questions que posent les élèves

**Dans quel ordre calculer ?** Toujours les quatre sommes d'abord. Les quatre indices en découlent en une minute, et une erreur se repère plus vite.

**Combien de décimales garder ?** Deux, sauf indication contraire. Gardez toutefois les valeurs exactes dans la calculatrice jusqu'au dernier calcul.

**Peut-on faire la moyenne simple des deux indices élémentaires ?** Ici, elle donnerait (120 + 107,14) / 2 = 113,57. Ce résultat donne le même poids à l'huile et au sucre, alors que l'huile représente 1 500 DH sur 1 850 : il est trompeur. Il faut **pondérer**.

**Pourquoi l'IPC utilise-t-il Laspeyres et non Paasche ?** Pour une raison pratique. Avec Laspeyres, le panier est connu une fois pour toutes : il suffit de relever les prix chaque mois. Avec Paasche, il faudrait refaire une enquête sur les quantités achetées à chaque publication. Le défaut de cette solution est que le panier vieillit. Un panier fixé en 2017 donne peu de place aux abonnements numériques d'aujourd'hui. C'est pourquoi le HCP change l'année de base de temps en temps.

## X. Les erreurs à éviter

- Lire un indice de 117,57 comme une hausse de 117,57 %.
- Additionner les taux au lieu de multiplier les indices.
- Mélanger les années dans une même formule.
- Calculer une moyenne simple quand les biens n'ont pas le même poids.
- Oublier de préciser la **pondération** dans la lecture.
- Diviser l'année de base par l'année courante.

## Conclusion

Un indice répond à une question simple : de combien une grandeur a-t-elle varié depuis la base ? L'indice élémentaire suit un seul bien ; Laspeyres, Paasche et Fisher résument un panier. Vous savez maintenant décrire une évolution passée. Le chapitre suivant apprend à dégager une **tendance** et à prévoir.
`,
    exercices: md`
### Exercice 1 — Indices élémentaires (données fictives)

| Année | 2021 | 2023 | 2025 |
|---|---|---|---|
| Production (tonnes) | 800 | 920 | 1 012 |

1. Calculez les indices de 2023 et de 2025 en base 2021 et lisez-les.
2. Calculez l'indice de 2025 en base 2023, de deux façons.
3. Calculez l'indice de 2021 en base 2025.

<details><summary>Voir le corrigé</summary>

1. 2023 : 920 / 800 × 100 = **115**, hausse de 15 % depuis 2021. 2025 : 1 012 / 800 × 100 = **126,5**, hausse de 26,5 % depuis 2021.
2. Par les valeurs : 1 012 / 920 × 100 = **110**. Par les indices : 126,5 / 115 × 100 = **110**.
3. 10 000 / 126,5 ≈ **79,05**.

</details>

### Exercice 2 — Les quatre indices (données fictives)

| Bien | P0 | Q0 | Pt | Qt |
|---|---|---|---|---|
| Pain | 1,5 | 400 | 1,8 | 380 |
| Lait | 7 | 100 | 7,7 | 110 |
| Œufs | 1,2 | 500 | 1,5 | 450 |

1. Calculez les quatre sommes.
2. Calculez Laspeyres et Paasche des prix et des quantités.
3. Lisez l'indice de Paasche des prix.

<details><summary>Voir le corrigé</summary>

1.

| Bien | P0Q0 | PtQ0 | P0Qt | PtQt |
|---|---|---|---|---|
| Pain | 600 | 720 | 570 | 684 |
| Lait | 700 | 770 | 770 | 847 |
| Œufs | 600 | 750 | 540 | 675 |
| **Total** | **1 900** | **2 240** | **1 880** | **2 206** |

2. Laspeyres-prix : 2 240 / 1 900 × 100 ≈ **117,89**. Paasche-prix : 2 206 / 1 880 × 100 ≈ **117,34**. Laspeyres-quantités : 1 880 / 1 900 × 100 ≈ **98,95**. Paasche-quantités : 2 206 / 2 240 × 100 ≈ **98,48**.
3. En utilisant les quantités de l'année courante, les prix du panier ont augmenté de 17,34 %.

</details>

### Exercice 3 — Indice de valeur et Fisher

Avec les résultats de l'exercice 2 :

1. Calculez l'indice de valeur et vérifiez sa décomposition.
2. Calculez l'indice de Fisher des prix.
3. La dépense a-t-elle augmenté à cause des prix ou des quantités ?

<details><summary>Voir le corrigé</summary>

1. 2 206 / 1 900 × 100 ≈ **116,11**. Vérification : 117,89 × 98,48 / 100 ≈ 116,1.
2. √(117,89 × 117,34) ≈ **117,62**.
3. À cause des **prix**, en hausse d'environ 17,6 %. Les quantités ont légèrement baissé.

</details>

### Exercice 4 — Reconnaître les formules

Nommez chaque indice entre 2023 et 2025 : a. ΣQ2025P2023 / ΣQ2023P2023 × 100. b. ΣP2025Q2025 / ΣP2023Q2025 × 100. c. ΣP2025Q2023 / ΣP2023Q2023 × 100. d. ΣQ2025P2025 / ΣQ2023P2025 × 100.

<details><summary>Voir le corrigé</summary>

a. **Laspeyres-quantités** : Q change, prix de base. b. **Paasche-prix** : P change, quantités courantes. c. **Laspeyres-prix** : P change, quantités de base. d. **Paasche-quantités** : Q change, prix courants.

</details>

### Exercice 5 — Salaire réel (données fictives)

Le salaire d'une technicienne est passé de 7 000 DH en 2021 à 8 120 DH en 2025. L'indice des prix, base 100 en 2021, vaut 114 en 2025.

1. Calculez l'indice du salaire nominal.
2. Calculez le salaire de 2025 en DH de 2021.
3. Calculez l'indice du pouvoir d'achat et concluez.

<details><summary>Voir le corrigé</summary>

1. 8 120 / 7 000 × 100 = **116**.
2. 8 120 / 114 × 100 ≈ **7 122,81 DH**.
3. 116 / 114 × 100 ≈ **101,75**. Son pouvoir d'achat a augmenté d'environ 1,75 % en quatre ans : l'essentiel de la hausse du salaire a compensé celle des prix.

</details>

### Exercice 6 — Enchaîner et changer de base (données fictives)

Un loyer augmente de 4 % en 2023, de 5 % en 2024, puis baisse de 2 % en 2025.

1. Calculez l'indice de 2025 en base 100 en 2022.
2. Lisez-le.
3. Quel taux de baisse ramènerait le loyer à son niveau de 2022 ?

<details><summary>Voir le corrigé</summary>

1. 1,04 × 1,05 × 0,98 × 100 ≈ **107,02**.
2. Entre 2022 et 2025, le loyer a augmenté de 7,02 %.
3. 10 000 / 107,02 ≈ 93,44, soit une baisse d'environ **6,56 %**, et non de 7,02 %.

</details>
`,
    resume: md`
## L'essentiel — Les indices statistiques

- **Indice élémentaire** : $I_{t/0} = \frac{V_t}{V_0} \times 100$ ; taux de variation = indice − 100.
- **Enchaînement** : $I_{2/0} = \frac{I_{2/1} \times I_{1/0}}{100}$ : les hausses se multiplient.
- **Changement de base** : $I_{t/b} = \frac{I_{t/0}}{I_{b/0}} \times 100$.
- **Laspeyres** : pondération de l'année de **base**. **Paasche** : année **courante** (« présent »).
- **Prix** : seuls les prix changent. **Quantités** : seules les quantités changent.
- **Fisher** : racine carrée du produit Laspeyres × Paasche.
- **Valeur** : $\frac{\sum P_t Q_t}{\sum P_0 Q_0} \times 100 = \frac{L_P \times P_Q}{100}$.
- **IPC** : principe de Laspeyres, moyenne pondérée par les coefficients budgétaires.
- **Valeur réelle** = valeur nominale / indice des prix × 100.
- **Méthode** : calculer d'abord les quatre sommes.
`,
    qcm: [
      { q: "Un indice de 92 (base 100) signifie :", choix: ["Une hausse de 92 %", "Une baisse de 8 %", "Une hausse de 8 %", "Une baisse de 92 %"], bonne: 1, explication: "92 − 100 = −8." },
      { q: "L'indice de Laspeyres des prix entre 2024 et 2025 est :", choix: ["ΣP25Q25 / ΣP24Q25 × 100", "ΣP24Q25 / ΣP24Q24 × 100", "ΣP25Q25 / ΣP25Q24 × 100", "ΣP25Q24 / ΣP24Q24 × 100"], bonne: 3, explication: "Les prix changent, les quantités restent celles de l'année de base." },
      { q: "L'indice de Paasche utilise la pondération :", choix: ["De l'année courante", "De l'année de base", "De la moyenne des années", "De l'IPC"], bonne: 0, explication: "Paasche comme présent." },
      { q: "Une hausse de 10 % suivie d'une hausse de 20 % donne :", choix: ["30 %", "200 %", "32 %", "15 %"], bonne: 2, explication: "110 × 120 / 100 = 132." },
      { q: "L'indice de Fisher est :", choix: ["La somme de Laspeyres et de Paasche", "La moyenne géométrique de Laspeyres et de Paasche", "La différence des deux", "Un indice de quantités seulement"], bonne: 1, explication: "On prend la racine carrée de leur produit." },
      { q: "Un indice vaut 150 en 2024 et 165 en 2025. En base 2024, 2025 vaut :", choix: ["115", "90,9", "247,5", "110"], bonne: 3, explication: "165 / 150 × 100 = 110." },
      { q: "ΣQtP0 / ΣQ0P0 × 100 est l'indice de :", choix: ["Laspeyres des quantités", "Paasche des quantités", "Laspeyres des prix", "Paasche des prix"], bonne: 0, explication: "Les quantités changent, les prix restent ceux de la base." },
      { q: "Salaire nominal 8 800 DH, indice des prix 110. Le salaire réel est de :", choix: ["9 680 DH", "8 690 DH", "8 000 DH", "800 DH"], bonne: 2, explication: "8 800 / 110 × 100 = 8 000." },
      { q: "L'IPC marocain repose sur le principe de :", choix: ["Paasche", "Laspeyres", "Fisher", "L'indice de valeur"], bonne: 1, explication: "Le panier est fixé à l'avance." },
      { q: "Si l'indice de 2025 en base 2020 est 125, celui de 2020 en base 2025 est :", choix: ["75", "125", "100", "80"], bonne: 3, explication: "10 000 / 125 = 80." },
      { q: "Laspeyres-prix = 120 et Paasche-quantités = 95. L'indice de valeur est :", choix: ["114", "215", "126,3", "107,5"], bonne: 0, explication: "120 × 95 / 100 = 114." },
      { q: "Dans un indice de prix synthétique, entre numérateur et dénominateur :", choix: ["Tout change", "Seules les quantités changent", "Seuls les prix changent", "Rien ne change"], bonne: 2, explication: "Les quantités restent fixes pour isoler l'effet des prix." },
    ],
  },

  "l-ajustement-lineaire": {
    cours: md`
## Introduction

Le gérant d'une librairie de Tétouan note chaque mois ce qu'il dépense en publicité et ce qu'il vend. Quand il dépense plus, il vend plus, sans que la règle soit parfaite. Il voudrait savoir combien rapporte, en moyenne, chaque millier de dirhams de publicité, et ce qu'il vendrait avec un budget de 20 000 DH.

L'**ajustement linéaire** résume cette relation par une **droite**, puis s'en sert pour prévoir. Au national, l'exercice est toujours le même, et c'est une chance : déterminer l'équation **par la méthode des moindres carrés**, **interpréter le signe de a**, faire une **prévision**. Une présentation propre et deux décimales suffisent pour prendre tous les points.

> L'**ajustement linéaire** consiste à remplacer un nuage de points par la droite d'équation **y = ax + b** qui passe au plus près de l'ensemble des points.

## I. La série statistique à deux variables

On observe deux grandeurs sur les mêmes périodes ou les mêmes individus :

- **x**, la variable **explicative** (la cause supposée) ;
- **y**, la variable **expliquée** (l'effet).

**Exemple suivi (données fictives, milliers de DH)** :

| Mois | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|
| Publicité (x) | 10 | 12 | 14 | 16 | 18 |
| Ventes (y) | 22 | 25 | 31 | 34 | 38 |

Pour choisir x et y, posez-vous une question : « laquelle dépend de l'autre ? » Les ventes dépendent de la publicité, donc y désigne les ventes. Souvent, l'énoncé le précise : « les ventes (y) **en fonction de** la publicité (x) ».

### Le nuage de points

Chaque mois devient un point de coordonnées (x ; y). La forme du nuage donne une première idée : si les points sont presque alignés, une droite convient.

<figure style="margin:1.2rem 0">
<svg viewBox="0 0 420 270" role="img" aria-label="Nuage de cinq points et droite d'ajustement y = 2,05x + 1,3" style="max-width:420px;width:100%;height:auto" fill="none" stroke="currentColor" font-size="14">
<path d="M50 15 V230 H405" stroke-width="1.5"/>
<path d="M60 184 L380 66" stroke="#0f766e" stroke-width="2.5"/>
<g fill="#c2410c" stroke="none"><circle cx="90" cy="172" r="5"/><circle cx="150" cy="156" r="5"/><circle cx="210" cy="123" r="5"/><circle cx="270" cy="107" r="5"/><circle cx="330" cy="85" r="5"/></g>
<path d="M210 230 V127 H50" stroke-dasharray="4 4"/>
<g fill="currentColor" stroke="none">
<text x="54" y="24">Ventes (y)</text><text x="318" y="264">Publicité (x)</text><text x="84" y="246">10</text><text x="144" y="246">12</text><text x="204" y="246">14</text><text x="264" y="246">16</text><text x="324" y="246">18</text><text x="26" y="132">30</text><text x="222" y="146">G (14 ; 30)</text><text x="290" y="56">y = 2,05x + 1,3</text>
</g>
</svg>
<figcaption>La droite passe au milieu du nuage et par le point moyen G.</figcaption>
</figure>

## II. La méthode des moindres carrés

> La méthode des **moindres carrés** choisit la droite pour laquelle la somme des carrés des écarts verticaux entre les points et la droite est la plus **petite** possible.

### 1. Les formules

$$a = \frac{\sum x_i y_i - n\,\bar{x}\,\bar{y}}{\sum x_i^2 - n\,\bar{x}^2} \qquad b = \bar{y} - a\,\bar{x}$$

avec n le nombre d'observations, $\bar{x}$ et $\bar{y}$ les moyennes. C'est la **méthode développée**. Il existe une seconde écriture, par les **écarts** :

$$a = \frac{\sum (x_i - \bar{x})(y_i - \bar{y})}{\sum (x_i - \bar{x})^2}$$

Les deux donnent le même résultat. Prenez celle que le sujet demande ; sinon, la première est plus rapide quand les moyennes ne sont pas entières.

### 2. Le tableau de calcul

| xi | yi | xi·yi | xi² |
|---|---|---|---|
| 10 | 22 | 220 | 100 |
| 12 | 25 | 300 | 144 |
| 14 | 31 | 434 | 196 |
| 16 | 34 | 544 | 256 |
| 18 | 38 | 684 | 324 |
| **70** | **150** | **2 182** | **1 020** |

### 3. Les étapes

1. **Moyennes** : $\bar{x}$ = 70 / 5 = 14 ; $\bar{y}$ = 150 / 5 = 30.
2. **Coefficient a** :

$$a = \frac{2\,182 - 5 \times 14 \times 30}{1\,020 - 5 \times 14^2} = \frac{82}{40} = 2{,}05$$

3. **Constante b** : b = 30 − 2,05 × 14 = **1,3**.
4. **Équation** : **y = 2,05x + 1,3**.

### 4. Vérifier par les écarts

| xi − $\bar{x}$ | yi − $\bar{y}$ | Produit | (xi − $\bar{x}$)² |
|---|---|---|---|
| −4 | −8 | 32 | 16 |
| −2 | −5 | 10 | 4 |
| 0 | 1 | 0 | 0 |
| 2 | 4 | 8 | 4 |
| 4 | 8 | 32 | 16 |
| **0** | **0** | **82** | **40** |

On retrouve 82 / 40 = 2,05. Deux contrôles utiles : la somme de chaque colonne d'écarts est **nulle**, et la droite passe par le **point moyen** : 2,05 × 14 + 1,3 = 30.

## III. Interpréter

### 1. Le signe de a

| Signe | Sens de la relation | Exemple |
|---|---|---|
| a > 0 | Les deux variables évoluent dans le **même sens** (relation croissante) | Publicité et ventes |
| a < 0 | Elles évoluent en **sens contraire** (relation décroissante) | Prix et quantité demandée |
| a proche de 0 | Pas de relation linéaire visible | Pointure et note en économie |

**La phrase attendue** : « a = 2,05 est positif : il existe une relation croissante entre la publicité et les ventes. Quand la publicité augmente, les ventes augmentent. »

### 2. La valeur de a

Quand x augmente d'**une unité**, y varie en moyenne de a unités. Ici, 1 000 DH de publicité en plus s'accompagnent d'environ 2 050 DH de ventes en plus.

### 3. La valeur de b

C'est la valeur théorique de y quand x est nul : 1 300 DH de ventes sans publicité. Elle n'a pas toujours un sens économique, car x = 0 est souvent loin des valeurs observées.

## IV. Prévoir

On remplace x par la valeur choisie. Avec 20 000 DH de publicité :

y = 2,05 × 20 + 1,3 = **42,3**, soit 42 300 DH de ventes.

On peut aussi chercher x pour atteindre un objectif. Pour vendre 50 000 DH : 50 = 2,05x + 1,3, donc x = 48,7 / 2,05 ≈ **23,76**, soit environ 23 760 DH de publicité.

**Prudence** : une prévision suppose que la tendance continue. Elle est fiable près des valeurs observées, fragile loin d'elles. Personne ne multipliera ses ventes par cent en multipliant sa publicité par cent.

## V. Quand x est le temps

Pour une série annuelle, on numérote les années : 1, 2, 3… C'est plus simple que d'utiliser 2021, 2022, et la droite est la même.

**Exemple réel** : consommation finale des ménages au Maroc, en milliards de DH à prix courants (HCP).

| Année | 2021 | 2022 | 2023 | 2024 | 2025 |
|---|---|---|---|---|---|
| Rang x | 1 | 2 | 3 | 4 | 5 |
| Consommation y | 751 | 817 | 895 | 944 | 968 |

- Moyennes : $\bar{x}$ = 3 ; $\bar{y}$ = 4 375 / 5 = 875.
- Σxy = 751 + 1 634 + 2 685 + 3 776 + 4 840 = 13 686 ; Σx² = 55.
- a = (13 686 − 5 × 3 × 875) / (55 − 5 × 9) = 561 / 10 = **56,1**.
- b = 875 − 56,1 × 3 = **706,7**.

**Équation** : y = 56,1x + 706,7. **Interprétation** : a est positif, la consommation des ménages suit une tendance croissante, d'environ 56,1 milliards de DH par an. **Prévision pour 2026** (rang 6) : 56,1 × 6 + 706,7 = **1 043,3 milliards de DH**.

Cette prévision prolonge une tendance marquée par une forte inflation en 2022 et 2023. Comme la hausse a ralenti en 2025, elle est probablement trop élevée : la formule calcule, l'économiste juge.

## VI. La présentation attendue

1. Écrire les **formules**.
2. Construire le **tableau**, avec les totaux.
3. Calculer les **moyennes**, puis a, puis b.
4. Écrire l'**équation** complète.
5. **Interpréter** le signe de a en citant les deux variables.
6. Faire la **prévision** avec son unité.

Si le document donne déjà Σxy, Σx² et les moyennes, ne refaites pas le tableau : passez directement à l'étape 3.

## VII. Cas guidé : un sujet de type national

**Énoncé (données fictives)** : le tableau donne le PIB (x) et les importations (y) d'un pays, en milliards de DH. « Déterminez, par la méthode développée, l'équation de la droite d'ajustement. Interprétez le signe de a. Prévoyez les importations pour un PIB de 330 milliards. »

| x | 200 | 220 | 250 | 270 | 310 |
|---|---|---|---|---|---|
| y | 30 | 34 | 37 | 42 | 47 |

**Réponse.**

- Moyennes : $\bar{x}$ = 1 250 / 5 = 250 ; $\bar{y}$ = 190 / 5 = 38.
- Σxy = 6 000 + 7 480 + 9 250 + 11 340 + 14 570 = 48 640.
- Σx² = 40 000 + 48 400 + 62 500 + 72 900 + 96 100 = 319 900.
- a = (48 640 − 5 × 250 × 38) / (319 900 − 5 × 62 500) = 1 140 / 7 400 ≈ **0,15**.
- b = 38 − 0,15 × 250 = **0,5**.
- Équation : **y = 0,15x + 0,5**.

**Interprétation.** a est positif : il existe une relation croissante entre le PIB et les importations. Quand le PIB augmente, le pays achète davantage de machines, d'énergie et de produits de consommation à l'étranger. En moyenne, 1 milliard de PIB en plus s'accompagne de 0,15 milliard d'importations en plus.

**Prévision.** 0,15 × 330 + 0,5 = **50 milliards de DH**.

**Remarque.** Avec a non arrondi, b vaudrait environ −0,51. La différence paraît grande, mais les prévisions restent proches : 0,15405 × 330 − 0,51 ≈ 50,33. Plus x est grand, plus l'arrondi de a pèse sur b. Annoncez donc toujours votre arrondi.

## VIII. Trois questions que posent les élèves

**Que faire si a n'est pas un nombre rond ?** Arrondir à deux décimales et utiliser cette valeur arrondie pour b, en le signalant. Un petit écart avec le corrigé est accepté.

**Une forte relation prouve-t-elle une cause ?** Non. Les ventes de glaces et les noyades augmentent ensemble en été, à cause de la chaleur. L'ajustement décrit une relation ; l'explication vient de l'économie.

**Peut-on inverser x et y ?** Non, on obtiendrait une autre droite. La variable expliquée est toujours y.

**Comment vérifier son résultat en dix secondes ?** Remplacez x par $\bar{x}$ dans l'équation trouvée : vous devez obtenir $\bar{y}$. Contrôlez aussi le signe de a en regardant le tableau : si y monte quand x monte, un coefficient négatif révèle une erreur de calcul.

## IX. Les erreurs à éviter

- Confondre Σx² (somme des carrés) et (Σx)² (carré de la somme).
- Oublier n dans n $\bar{x}$ $\bar{y}$.
- Calculer b avant a.
- Perdre le signe « moins » quand a est négatif : b = $\bar{y}$ − a $\bar{x}$ devient alors une **addition**.
- Écrire « a est positif » sans parler des variables.
- Donner la prévision sans unité.

## Conclusion

Un tableau de quatre colonnes, deux divisions et une soustraction suffisent pour transformer une série en tendance. La méthode est mécanique ; l'interprétation ne l'est pas. Ce chapitre clôt le programme de statistiques : associé aux indices, il vous donne les outils pour lire presque tous les documents chiffrés du national.
`,
    exercices: md`
### Exercice 1 — Ajuster et prévoir (données fictives)

Une coopérative observe la quantité d'engrais (x, en sacs) et la récolte (y, en quintaux) sur cinq parcelles.

| x | 2 | 3 | 5 | 6 | 9 |
|---|---|---|---|---|---|
| y | 5 | 8 | 11 | 14 | 20 |

1. Calculez les moyennes, Σxy et Σx².
2. Déterminez l'équation de la droite.
3. Prévoyez la récolte pour 7 sacs.

<details><summary>Voir le corrigé</summary>

1. $\bar{x}$ = 25 / 5 = **5** ; $\bar{y}$ = 58 / 5 = **11,6**. Σxy = 10 + 24 + 55 + 84 + 180 = **353**. Σx² = 4 + 9 + 25 + 36 + 81 = **155**.
2. a = (353 − 5 × 5 × 11,6) / (155 − 5 × 25) = 63 / 30 = **2,1**. b = 11,6 − 2,1 × 5 = **1,1**. Équation : **y = 2,1x + 1,1**.
3. 2,1 × 7 + 1,1 = **15,8 quintaux**.

</details>

### Exercice 2 — Une relation décroissante (données fictives)

Prix d'un billet (x, en dizaines de DH) et nombre de spectateurs (y) :

| x | 4 | 5 | 6 | 7 | 8 |
|---|---|---|---|---|---|
| y | 100 | 92 | 86 | 75 | 67 |

1. Déterminez l'équation par la méthode des écarts.
2. Interprétez le signe de a.
3. Combien de spectateurs prévoir pour un billet à 90 DH ?

<details><summary>Voir le corrigé</summary>

1. $\bar{x}$ = 6 ; $\bar{y}$ = 420 / 5 = 84. Écarts de x : −2, −1, 0, 1, 2. Écarts de y : 16, 8, 2, −9, −17. Produits : −32, −8, 0, −9, −34, somme −83. Carrés : 4 + 1 + 0 + 1 + 4 = 10. a = −83 / 10 = **−8,3**. b = 84 + 8,3 × 6 = **133,8**. Équation : **y = −8,3x + 133,8**.
2. a est négatif : relation décroissante. Quand le prix du billet augmente, le nombre de spectateurs diminue.
3. 90 DH correspond à x = 9 : −8,3 × 9 + 133,8 = 59,1, soit environ **59 spectateurs**.

</details>

### Exercice 3 — Utiliser des données résumées (données fictives)

On relie le revenu (x) et la consommation (y) de ménages, en milliers de DH : n = 8 ; $\bar{x}$ = 12 ; $\bar{y}$ = 10 ; Σxy = 1 040 ; Σx² = 1 252.

1. Calculez a et b.
2. Écrivez l'équation et interprétez a.
3. Estimez la consommation d'un ménage dont le revenu est de 15 000 DH.

<details><summary>Voir le corrigé</summary>

1. a = (1 040 − 8 × 12 × 10) / (1 252 − 8 × 144) = 80 / 100 = **0,8**. b = 10 − 0,8 × 12 = **0,4**.
2. **y = 0,8x + 0,4**. a est positif : la consommation augmente avec le revenu. Quand le revenu augmente de 1 000 DH, la consommation augmente en moyenne de 800 DH.
3. 0,8 × 15 + 0,4 = 12,4, soit **12 400 DH**.

</details>

### Exercice 4 — Une série dans le temps (données fictives)

Exportations d'une région, en millions de DH :

| Année | 2020 | 2021 | 2022 | 2023 | 2024 | 2025 |
|---|---|---|---|---|---|---|
| Rang x | 1 | 2 | 3 | 4 | 5 | 6 |
| y | 42 | 47 | 50 | 56 | 59 | 64 |

On donne Σxy = 1 189 et Σx² = 91.

1. Déterminez l'équation (a à deux décimales).
2. Prévoyez les exportations de 2027.

<details><summary>Voir le corrigé</summary>

1. $\bar{x}$ = 21 / 6 = 3,5 ; $\bar{y}$ = 318 / 6 = 53. a = (1 189 − 6 × 3,5 × 53) / (91 − 6 × 12,25) = 76 / 17,5 ≈ **4,34**. b = 53 − 4,34 × 3,5 = **37,81**. Équation : **y = 4,34x + 37,81**.
2. 2027 a le rang 8 : 4,34 × 8 + 37,81 = **72,53 millions de DH**.

</details>

### Exercice 5 — Taux d'intérêt et investissement (données fictives)

| Taux x (%) | 6 | 8 | 10 | 12 | 14 |
|---|---|---|---|---|---|
| Investissement y (milliards de DH) | 50 | 46 | 43 | 37 | 34 |

1. Déterminez l'équation de la droite.
2. Interprétez le signe de a.
3. Quel taux correspondrait à un investissement de 48 milliards ?

<details><summary>Voir le corrigé</summary>

1. $\bar{x}$ = 10 ; $\bar{y}$ = 210 / 5 = 42. Σxy = 300 + 368 + 430 + 444 + 476 = 2 018. Σx² = 540. a = (2 018 − 5 × 10 × 42) / (540 − 5 × 100) = −82 / 40 = **−2,05**. b = 42 + 2,05 × 10 = **62,5**. Équation : **y = −2,05x + 62,5**.
2. a est négatif : quand le taux d'intérêt augmente, l'investissement diminue. Le crédit devient plus cher pour les entreprises.
3. 48 = −2,05x + 62,5, donc x = 14,5 / 2,05 ≈ **7,07 %**.

</details>

### Exercice 6 — Trouver l'erreur

Un élève écrit, avec n = 4, $\bar{x}$ = 5, $\bar{y}$ = 20, Σxy = 430 et Σx² = 120 : « a = (430 − 5 × 20) / (120 − 25) = 330 / 95 ≈ 3,47 ».

1. Repérez l'erreur.
2. Corrigez le calcul et donnez l'équation.
3. Vérifiez que la droite passe par le point moyen.

<details><summary>Voir le corrigé</summary>

1. L'élève a oublié le facteur **n** au numérateur et au dénominateur.
2. a = (430 − 4 × 5 × 20) / (120 − 4 × 25) = 30 / 20 = **1,5**. b = 20 − 1,5 × 5 = **12,5**. Équation : **y = 1,5x + 12,5**.
3. 1,5 × 5 + 12,5 = 20 : la droite passe bien par (5 ; 20).

</details>
`,
    resume: md`
## L'essentiel — L'ajustement linéaire

- **But** : résumer un nuage de points par une droite y = ax + b, puis prévoir.
- **x** : variable explicative ; **y** : variable expliquée.
- **Moindres carrés** : $a = \frac{\sum x_i y_i - n\,\bar{x}\,\bar{y}}{\sum x_i^2 - n\,\bar{x}^2}$ et $b = \bar{y} - a\,\bar{x}$.
- **Par les écarts** : $a = \frac{\sum (x_i - \bar{x})(y_i - \bar{y})}{\sum (x_i - \bar{x})^2}$.
- La droite passe toujours par le **point moyen** ($\bar{x}$ ; $\bar{y}$).
- **a positif** : même sens. **a négatif** : sens contraire.
- a mesure la variation moyenne de y quand x augmente d'une unité.
- **Prévision** : remplacer x dans l'équation et donner l'unité.
- Une série annuelle se numérote 1, 2, 3…
- Une relation n'est pas une preuve de causalité.
`,
    qcm: [
      { q: "La droite des moindres carrés passe toujours par :", choix: ["L'origine", "Le premier point", "Le point moyen", "Le dernier point"], bonne: 2, explication: "Sa constante b est calculée pour que la droite passe par les deux moyennes." },
      { q: "Si a est négatif, les deux variables :", choix: ["Évoluent en sens contraire", "Évoluent dans le même sens", "Sont constantes", "Sont égales"], bonne: 0, explication: "Quand x augmente, y diminue." },
      { q: "La moyenne de x vaut 4, celle de y vaut 18 et a = 3. La constante b vaut :", choix: ["30", "15", "21", "6"], bonne: 3, explication: "18 − 3 × 4 = 6." },
      { q: "Avec y = 2,5x + 10, la prévision pour x = 8 est :", choix: ["20,5", "30", "28", "18"], bonne: 1, explication: "2,5 × 8 + 10 = 30." },
      { q: "La variable expliquée est notée :", choix: ["y", "x", "a", "n"], bonne: 0, explication: "Elle dépend de la variable explicative x." },
      { q: "Pour la série x = 1, 2, 3, la somme des carrés Σx² vaut :", choix: ["6", "36", "9", "14"], bonne: 3, explication: "1 + 4 + 9 = 14 ; 36 est le carré de la somme." },
      { q: "n = 5, moyenne de x = 3, moyenne de y = 10, Σxy = 170, Σx² = 55. Le coefficient a vaut :", choix: ["14", "3,09", "2", "0,5"], bonne: 2, explication: "(170 − 150) / (55 − 45) = 2." },
      { q: "Les « moindres carrés » désignent la minimisation :", choix: ["Du nombre de points", "De la somme des carrés des écarts", "De la moyenne", "De la valeur de b"], bonne: 1, explication: "Il s'agit des écarts verticaux entre les points et la droite." },
      { q: "La somme des écarts à la moyenne est toujours :", choix: ["Nulle", "Égale à n", "Positive", "Égale à la moyenne"], bonne: 0, explication: "Les écarts positifs et négatifs se compensent." },
      { q: "Ventes y = 4x + 20 avec x le numéro de l'année (2023 = 1). La prévision pour 2026 est :", choix: ["24", "32", "8 124", "36"], bonne: 3, explication: "2026 a le rang 4 : 4 × 4 + 20 = 36." },
      { q: "Avec y = 5x + 15, on obtient y = 50 pour :", choix: ["x = 10", "x = 13", "x = 7", "x = 265"], bonne: 2, explication: "(50 − 15) / 5 = 7." },
      { q: "Une prévision est plus fiable quand x est :", choix: ["Très loin des valeurs observées", "Proche des valeurs observées", "Négatif", "Égal à zéro"], bonne: 1, explication: "La tendance a moins de risques d'avoir changé." },
    ],
  },
};
