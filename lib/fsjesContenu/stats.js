// Statistique descriptive (S2) — compléments par chapitre : description SEO, résumé, exercices 2 et suivants, QCM.
const md = String.raw;

const chapitres = {
  1: {
    titre: "Vocabulaire et tableaux statistiques",
    description: "Population, individu, caractère qualitatif ou quantitatif, effectifs, fréquences, cumuls, classes, densité et graphiques statistiques, exercices corrigés.",
    resume: md`
## L'essentiel — Vocabulaire et tableaux statistiques

- **Population**, **individu**, **échantillon**, **caractère**, **modalité** ; recensement (RGPH du HCP) ou enquête par sondage.
- Caractère **qualitatif** (nominal ou ordinal) ou **quantitatif** (discret ou continu).
- $f_i = n_i / N$ ; $\sum n_i = N$ ; $\sum f_i = 1$ ; cumuls **croissants** (au plus) et **décroissants** (au moins).
- Classes $[e_{i-1} ; e_i[$ : amplitude $a_i$, centre $c_i$, **densité** $d_i = n_i / a_i$ ; répartition supposée uniforme dans la classe.
- **Dépouillement** : nombre de classes $k \approx 1 + 3{,}322 \log_{10} N$ (Sturges) ou $\sqrt{N}$ ; amplitude $\approx$ étendue $/ k$, arrondie à une valeur commode.
- **Classe ouverte** : on la ferme avec l'amplitude de la classe voisine, en l'écrivant sur la copie.
- Graphiques : secteurs (angle $= 360° \times f_i$) ou tuyaux d'orgue (qualitatif), bâtons (discret), **histogramme en densités** (continu à amplitudes inégales).
- Effectif corrigé : $n_i \times a_{ref} / a_i$ ; il classe les intervalles dans le même ordre que la densité.
- **Fonction de répartition** : escalier (discret) ou segments (continu) ; cumul croissant placé à la borne **supérieure** ; proportion entre $a$ et $b$ : $F(b) - F(a)$.
- Règles de la somme : $\sum (a x_i + b) = a \sum x_i + n b$ ; $\sum x_i^2 \ne (\sum x_i)^2$.
`,
    exercices: md`
### Exercice 2 — Caractères et graphiques

Pour chaque caractère, précisez sa nature et le graphique adapté :
1. La région de résidence des étudiants d'une faculté.
2. Le nombre de voitures par ménage.
3. Le chiffre d'affaires annuel des PME d'une région.
4. La mention obtenue au baccalauréat.
5. La durée (en minutes) du trajet domicile-faculté.

<details><summary>Voir le corrigé</summary>

1. Qualitatif **nominal** : diagramme circulaire ou en tuyaux d'orgue.
2. Quantitatif **discret** : diagramme en bâtons.
3. Quantitatif **continu** : histogramme (en densités si les classes sont inégales).
4. Qualitatif **ordinal** : tuyaux d'orgue dans l'ordre des mentions.
5. Quantitatif **continu** : histogramme et polygone des fréquences cumulées.

</details>

### Exercice 3 — Densités et amplitudes inégales

L'âge des 400 clients d'une agence bancaire se répartit ainsi : [18 ; 25[ : 56 ; [25 ; 35[ : 120 ; [35 ; 45[ : 100 ; [45 ; 65[ : 104 ; [65 ; 80[ : 20.

1. Calculez les densités (clients par année d'âge).
2. Calculez les effectifs corrigés pour une amplitude de référence de 10 ans.
3. Quelle tranche est la plus représentée relativement à son amplitude ?

<details><summary>Voir le corrigé</summary>

| Classe | $n_i$ | $a_i$ | Densité | Effectif corrigé (10 ans) |
|---|---:|---:|---:|---:|
| [18 ; 25[ | 56 | 7 | 8 | 80 |
| [25 ; 35[ | 120 | 10 | 12 | 120 |
| [35 ; 45[ | 100 | 10 | 10 | 100 |
| [45 ; 65[ | 104 | 20 | 5,2 | 52 |
| [65 ; 80[ | 20 | 15 | 1,33 | 13,3 |

**3)** La classe **[25 ; 35[** (12 clients par année d'âge). La classe [45 ; 65[ a un effectif élevé (104) mais s'étend sur 20 ans : sa densité n'est que de 5,2.

</details>

### Exercice 4 — Dépouiller une liste brute

On a demandé à 30 ménages de Béni Mellal combien de smartphones ils possèdent :

1, 2, 2, 3, 4, 2, 1, 3, 3, 2, 5, 4, 2, 1, 3, 2, 4, 3, 2, 0, 1, 3, 2, 4, 2, 3, 5, 1, 2, 3.

1. Précisez la population, le caractère et sa nature.
2. Dressez le tableau des effectifs, des fréquences et des effectifs cumulés croissants et décroissants.
3. Combien de ménages ont au plus un smartphone ? Quelle proportion en a au moins trois ?
4. Quels graphiques construire ? Donnez la valeur de la fonction de répartition entre 2 et 3 smartphones.

<details><summary>Voir le corrigé</summary>

**1)** Population : les 30 ménages interrogés ; caractère : le nombre de smartphones ; nature : quantitatif **discret**.

**2)** On compte chaque valeur, puis on vérifie que le total fait bien 30.

| $x_i$ | $n_i$ | $f_i$ | Cumul croissant | Cumul décroissant |
|:--:|---:|---:|---:|---:|
| 0 | 1 | 3,3 % | 1 | 30 |
| 1 | 5 | 16,7 % | 6 | 29 |
| 2 | 10 | 33,3 % | 16 | 24 |
| 3 | 8 | 26,7 % | 24 | 14 |
| 4 | 4 | 13,3 % | 28 | 6 |
| 5 | 2 | 6,7 % | 30 | 2 |
| **Total** | **30** | **100 %** | | |

**3)** « Au plus un » se lit dans le cumul croissant : **6 ménages**. « Au moins trois » se lit dans le cumul décroissant : 14 ménages, soit $14 / 30 \approx$ **46,7 %**.

**4)** Un **diagramme en bâtons** pour les effectifs et une **courbe en escalier** pour les cumuls. Entre 2 et 3, la fonction est constante : $F = 16 / 30 \approx$ **53,3 %**, car aucun ménage ne possède 2,5 smartphones.

</details>

### Exercice 5 — Loyers et classes ouvertes

Une agence immobilière d'Agadir gère 250 appartements, répartis selon le loyer mensuel (en DH) :

| Loyer | moins de 1 500 | [1 500 ; 2 000[ | [2 000 ; 2 500[ | [2 500 ; 3 500[ | 3 500 et plus |
|---|---:|---:|---:|---:|---:|
| Effectif | 20 | 45 | 70 | 80 | 35 |

1. Fermez les deux classes ouvertes en justifiant votre choix.
2. Calculez les densités pour 500 DH. Quelle classe a le plus fort effectif ? Laquelle est la plus dense ?
3. Quelle proportion d'appartements a un loyer inférieur à 3 000 DH ?
4. Estimez le nombre d'appartements dont le loyer est compris entre 1 800 et 2 800 DH.

<details><summary>Voir le corrigé</summary>

**1)** On reprend l'amplitude de la classe voisine : la première devient **[1 000 ; 1 500[** (500 DH) et la dernière **[3 500 ; 4 500[** (1 000 DH).

**2)** Effectif corrigé pour $a_{ref} = 500$ DH : $n_i \times 500 / a_i$.

| Classe | $n_i$ | $a_i$ | Effectif pour 500 DH | $N_i$ |
|---|---:|---:|---:|---:|
| [1 000 ; 1 500[ | 20 | 500 | 20 | 20 |
| [1 500 ; 2 000[ | 45 | 500 | 45 | 65 |
| [2 000 ; 2 500[ | 70 | 500 | 70 | 135 |
| [2 500 ; 3 500[ | 80 | 1 000 | 40 | 215 |
| [3 500 ; 4 500[ | 35 | 1 000 | 17,5 | 250 |

Le plus fort effectif est celui de [2 500 ; 3 500[ (80), mais la classe la plus **dense** est **[2 000 ; 2 500[** (70 appartements pour 500 DH). C'est elle qui portera le rectangle le plus haut de l'histogramme.

**3)** 3 000 est au milieu de la classe [2 500 ; 3 500[ : $135 + 80 \times 500 / 1\,000 = 175$ appartements, soit $175 / 250 =$ **70 %**.

**4)** On additionne trois morceaux, par interpolation :
- de 1 800 à 2 000 : $45 \times 200 / 500 = 18$ ;
- de 2 000 à 2 500 : 70 ;
- de 2 500 à 2 800 : $80 \times 300 / 1\,000 = 24$.

Total : $18 + 70 + 24 =$ **112 appartements**, soit 44,8 % du parc.

</details>

### Exercice 6 — Reconstituer un tableau incomplet (type examen)

Une étude porte sur la superficie (en hectares) de 160 exploitations agricoles du Gharb. Le tableau a été abîmé ; on sait seulement que :
- les classes sont [0 ; 5[, [5 ; 10[, [10 ; 20[, [20 ; 50[ et [50 ; 100[ ;
- 25 % des exploitations ont moins de 5 ha ;
- 88 exploitations ont moins de 10 ha ;
- 36 exploitations ont entre 10 et 20 ha ;
- 5 % des exploitations ont 50 ha ou plus.

1. Reconstituez les effectifs, les fréquences et les cumuls croissants.
2. Calculez les densités par hectare et dites comment tracer l'histogramme.
3. Quelle proportion d'exploitations a moins de 15 ha ? Combien en ont au moins 30 ?
4. Un étudiant affirme : « la classe [20 ; 50[ compte trois fois et demie plus d'exploitations que [50 ; 100[, donc elle est trois fois et demie plus dense ». Corrigez-le.

<details><summary>Voir le corrigé</summary>

**1)** $n_1 = 0{,}25 \times 160 = 40$ ; $n_2 = 88 - 40 = 48$ ; $n_3 = 36$ ; $n_5 = 0{,}05 \times 160 = 8$ ; par différence, $n_4 = 160 - (40 + 48 + 36 + 8) = 28$.

| Superficie (ha) | $n_i$ | $f_i$ | $N_i$ | $F_i$ | $a_i$ | $d_i$ |
|---|---:|---:|---:|---:|---:|---:|
| [0 ; 5[ | 40 | 25 % | 40 | 25 % | 5 | 8 |
| [5 ; 10[ | 48 | 30 % | 88 | 55 % | 5 | 9,6 |
| [10 ; 20[ | 36 | 22,5 % | 124 | 77,5 % | 10 | 3,6 |
| [20 ; 50[ | 28 | 17,5 % | 152 | 95 % | 30 | 0,93 |
| [50 ; 100[ | 8 | 5 % | 160 | 100 % | 50 | 0,16 |

**2)** Les amplitudes sont inégales (5, 10, 30 et 50 ha) : on porte la **densité** en ordonnée. L'aire de chaque rectangle, $d_i \times a_i$, redonne l'effectif : par exemple $9{,}6 \times 5 = 48$.

**3)** Moins de 15 ha : $88 + 36 \times 5/10 = 106$ exploitations, soit $106/160 =$ **66,25 %**. Au moins 30 ha : $8 + 28 \times 20/30 \approx 26{,}7$, soit environ **27 exploitations** (17 %).

**4)** Le rapport des effectifs est bien $28 / 8 = 3{,}5$, mais les amplitudes diffèrent. Le rapport des densités est $0{,}933 / 0{,}16 \approx$ **5,8** : la classe [20 ; 50[ est presque six fois plus dense, parce que ses exploitations sont réparties sur 30 ha au lieu de 50.

</details>
`,
    qcm: [
      { q: "Le secteur d'activité d'une entreprise est un caractère :", choix: ["Quantitatif discret", "Quantitatif continu", "Qualitatif ordinal", "Qualitatif nominal"], bonne: 3, explication: "Ses modalités ne sont pas ordonnées." },
      { q: "Le degré de satisfaction (faible, moyen, élevé) est un caractère :", choix: ["Qualitatif ordinal", "Qualitatif nominal", "Quantitatif discret", "Quantitatif continu"], bonne: 0, explication: "Les modalités sont ordonnées." },
      { q: "Une modalité d'effectif 15 dans une population de 60 a une fréquence de :", choix: ["15 %", "4 %", "25 %", "40 %"], bonne: 2, explication: "15 / 60 = 0,25." },
      { q: "Le centre de la classe [20 ; 30[ est :", choix: ["20", "30", "10", "25"], bonne: 3, explication: "(20 + 30) / 2 = 25." },
      { q: "Quand les amplitudes sont inégales, l'histogramme utilise en ordonnée :", choix: ["Les densités", "Les effectifs", "Les fréquences cumulées", "Les centres"], bonne: 0, explication: "L'aire doit rester proportionnelle à l'effectif." },
      { q: "Un salaire de 5 000 DH appartient à la classe :", choix: ["[4 000 ; 5 000[", "[5 000 ; 6 000[", "Aux deux", "À aucune"], bonne: 1, explication: "La borne supérieure est exclue." },
      { q: "Dans un diagramme circulaire, une modalité de fréquence 25 % a un angle de :", choix: ["25°", "45°", "90°", "180°"], bonne: 2, explication: "360 × 0,25 = 90°." },
      { q: "Le recensement général de la population au Maroc est réalisé par :", choix: ["Bank Al-Maghrib", "Le HCP", "Le ministère de l'Intérieur seul", "L'ANAPEC"], bonne: 1, explication: "Le dernier RGPH date de 2024." },
      { q: "L'effectif cumulé décroissant d'une modalité indique le nombre d'individus :", choix: ["Au plus égal à cette modalité", "Égal à cette modalité", "Hors de la population", "Au moins égal à cette modalité"], bonne: 3, explication: "On cumule depuis les plus grandes valeurs." },
      { q: "Classe [6 000 ; 8 000[ de 40 individus. Combien sont estimés sous 6 500 ?", choix: ["10", "20", "30", "5"], bonne: 0, explication: "Répartition uniforme : 40 × 500 / 2 000 = 10." },
      { q: "Pour 100 observations, la règle de Sturges conseille environ :", choix: ["8 classes", "20 classes", "3 classes", "50 classes"], bonne: 0, explication: "1 + 3,322 × log10(100) = 1 + 6,644, soit environ 7,6, arrondi à 8." },
      { q: "Sur la courbe cumulative croissante d'une variable en classes, le cumul se place :", choix: ["Au centre de la classe", "À la borne inférieure de la classe", "À la borne supérieure de la classe", "À la densité de la classe"], bonne: 2, explication: "Ce n'est qu'à la borne supérieure que toute la classe est comptée." },
      { q: "Pour x = 1, 2 et 4, la somme des carrés vaut :", choix: ["49", "7", "14", "21"], bonne: 3, explication: "1 + 4 + 16 = 21, alors que le carré de la somme vaut 49." },
      { q: "Une classe ouverte « 10 000 DH et plus » suit la classe [8 000 ; 10 000[. Sans autre indication, on la ferme à :", choix: ["11 000 DH", "12 000 DH", "20 000 DH", "On ne peut jamais la fermer"], bonne: 1, explication: "On reprend l'amplitude de la classe voisine, ici 2 000 DH." },
    ],
  },

  2: {
    titre: "Les caractéristiques de tendance centrale",
    description: "Mode, médiane, moyenne arithmétique, géométrique et harmonique, quartiles et déciles : formules, interpolation linéaire et exercices corrigés.",
    resume: md`
## L'essentiel — Tendance centrale

- **Mode** : modalité la plus fréquente ; en classes, classe de plus forte **densité**, puis $M_o = e_{i-1} + a_i \, \Delta_1 / (\Delta_1 + \Delta_2)$.
- **Médiane** : partage l'effectif en deux ; en classes, $M_e = e_{i-1} + a_i \, (N/2 - N_{i-1}) / n_i$ ; peu sensible aux valeurs extrêmes.
- Si le rang $N/2$ tombe **exactement** sur un cumul, la médiane est la borne supérieure de la classe.
- **Moyenne** : $\bar{x} = \sum n_i x_i / N$ (centres des classes) ; linéaire ; $\sum n_i (x_i - \bar{x}) = 0$.
- **Moyenne de groupes** : pondérée par les effectifs, jamais la moyenne simple des moyennes.
- **Changement de variable** : $z_i = (c_i - c_0)/a$, puis $\bar{x} = c_0 + a\,\bar{z}$ (amplitudes égales).
- **Géométrique** pour les taux de croissance : moyenne des **coefficients multiplicateurs**, puis on retranche 1.
- **Harmonique** pour les vitesses, les cadences et les prix moyens à dépense fixe : $H = \sum n_i / \sum (n_i / x_i)$.
- Ordre des moyennes : $H \le G \le \bar{x} \le Q$.
- **Quartiles, déciles** : même formule que la médiane avec $N/4$, $3N/4$, $N/10$… ; rapport interdécile $D_9 / D_1$.
- Symétrie : $M_o = M_e = \bar{x}$ ; étalement à droite (salaires) : $M_o < M_e < \bar{x}$.
`,
    exercices: md`
### Exercice 2 — Série discrète de notes

Les notes de 20 étudiants à un contrôle sont :

| Note | 6 | 8 | 10 | 12 | 14 | 16 |
|---|--:|--:|--:|--:|--:|--:|
| Effectif | 2 | 3 | 5 | 6 | 3 | 1 |

1. Déterminez le mode et la médiane.
2. Calculez la moyenne.
3. Le professeur ajoute 1 point à toutes les notes. Que deviennent les trois caractéristiques ?

<details><summary>Voir le corrigé</summary>

**1)** Mode : **12** (6 étudiants). Médiane : $N = 20$ est pair ; les cumuls sont 2, 5, 10, 16, 19, 20 ; la 10ᵉ note vaut 10 et la 11ᵉ vaut 12 : $M_e = (10 + 12)/2 = \mathbf{11}$.

**2)** $\bar{x} = (12 + 24 + 50 + 72 + 42 + 16) / 20 = 216 / 20 = \mathbf{10{,}8}$.

**3)** Tout se décale de 1 point : mode 13, médiane 12, moyenne 11,8 (linéarité).

</details>

### Exercice 3 — Choisir la bonne moyenne

1. Un commerçant de Meknès achète pour 10 000 DH d'huile d'olive à 50 DH le litre en janvier, puis pour 10 000 DH à 40 DH le litre en février. Quel est le prix moyen du litre ?
2. Une population augmente de 1,2 %, puis de 1,0 %, puis de 0,8 %. Quel est le taux de croissance annuel moyen ?

<details><summary>Voir le corrigé</summary>

**1)** Les dépenses étant égales, on utilise la moyenne **harmonique** : $2 / (1/50 + 1/40) \approx \mathbf{44{,}44}$ DH. Vérification : 200 litres + 250 litres = 450 litres pour 20 000 DH, soit $20\,000 / 450 \approx 44{,}44$ DH (et non 45 DH).

**2)** Moyenne **géométrique** des coefficients : $\sqrt[3]{1{,}012 \times 1{,}010 \times 1{,}008} - 1 \approx \mathbf{1{,}00\,\%}$ par an.

</details>

### Exercice 4 — Factures d'électricité et changement de variable

Les factures mensuelles d'électricité de 150 ménages de Kénitra (en DH) se répartissent ainsi :

| Facture | [100 ; 200[ | [200 ; 300[ | [300 ; 400[ | [400 ; 500[ | [500 ; 600[ |
|---|---:|---:|---:|---:|---:|
| Effectif | 18 | 42 | 51 | 27 | 12 |

1. Calculez la facture moyenne à l'aide de la variable auxiliaire $z = (c - 350)/100$.
2. Déterminez la médiane et interprétez-la.
3. Déterminez le mode. Pourquoi peut-on travailler ici avec les effectifs ?
4. Le tarif augmente de 5 % et une taxe fixe de 10 DH est ajoutée. Donnez la nouvelle moyenne et la nouvelle médiane.

<details><summary>Voir le corrigé</summary>

**1)** Les $z_i$ valent − 2, − 1, 0, 1, 2 :

$$\bar{z} = \frac{-36 - 42 + 0 + 27 + 24}{150} = \frac{-27}{150} = -0{,}18 \qquad \bar{x} = 350 + 100 \times (-0{,}18) = \mathbf{332 \ DH}$$

**2)** Cumuls : 18, 60, 111, 138, 150. Le rang $N/2 = 75$ se trouve dans [300 ; 400[ :

$$M_e = 300 + 100 \times \frac{75 - 60}{51} \approx \mathbf{329{,}41 \ DH}$$

La moitié des ménages paie moins de 329,41 DH.

**3)** Les amplitudes sont **égales** : le classement des effectifs est aussi celui des densités. Classe modale : [300 ; 400[, avec $\Delta_1 = 51 - 42 = 9$ et $\Delta_2 = 51 - 27 = 24$ :

$$M_o = 300 + 100 \times \frac{9}{9 + 24} \approx \mathbf{327{,}27 \ DH}$$

Mode, médiane et moyenne sont très proches : la distribution est presque symétrique.

**4)** La transformation $y = 1{,}05\,x + 10$ s'applique aux deux : moyenne $1{,}05 \times 332 + 10 = \mathbf{358{,}60}$ DH ; médiane $1{,}05 \times 329{,}41 + 10 \approx \mathbf{355{,}88}$ DH.

</details>

### Exercice 5 — Quatre situations, quatre moyennes

1. Trois lignes d'une usine de Berrechid ont produit : ligne A, 2 400 pièces à 40 pièces par heure ; ligne B, 3 000 pièces à 50 pièces par heure ; ligne C, 1 800 pièces à 30 pièces par heure. Quelle est la cadence moyenne de l'usine ?
2. Un placement a rapporté + 10 %, − 4 %, + 7 % puis + 3 % sur quatre années. Quel est son rendement annuel moyen ?
3. Trois parcelles carrées ont des côtés de 4 m, 6 m et 12 m. Quel côté commun donnerait la même surface totale ?
4. Dans une promotion, 180 étudiants du groupe 1 ont 11,2 de moyenne et 120 étudiants du groupe 2 ont 12,7. Quelle est la moyenne générale ?

<details><summary>Voir le corrigé</summary>

**1) Harmonique.** Temps de travail : $2\,400/40 = 60$ h, $3\,000/50 = 60$ h, $1\,800/30 = 60$ h, soit 180 h pour 7 200 pièces : $H = 7\,200 / 180 = \mathbf{40}$ pièces par heure. La moyenne arithmétique pondérée par les pièces (41,67) surestime la cadence.

**2) Géométrique.** Produit des coefficients : $1{,}10 \times 0{,}96 \times 1{,}07 \times 1{,}03 \approx 1{,}1638$ ; $1{,}1638^{1/4} \approx 1{,}0387$, soit **3,87 % par an**. La moyenne arithmétique des taux (4 %) est trop optimiste.

**3) Quadratique.** Ce sont les carrés (les surfaces) qui s'additionnent : $Q = \sqrt{(16 + 36 + 144)/3} = \sqrt{65{,}33} \approx \mathbf{8{,}08}$ m, et non 7,33 m.

**4) Arithmétique pondérée.** $(180 \times 11{,}2 + 120 \times 12{,}7)/300 = (2\,016 + 1\,524)/300 = \mathbf{11{,}8}$.

</details>

### Exercice 6 — Retrouver deux effectifs (type examen)

On a chronométré le temps d'attente (en minutes) de 200 clients d'une agence bancaire d'Oujda. Deux effectifs manquent, mais on sait que la **médiane est de 24,5 minutes**.

| Attente | [0 ; 10[ | [10 ; 20[ | [20 ; 30[ | [30 ; 50[ | [50 ; 80[ |
|---|---:|---:|---:|---:|---:|
| Effectif | 24 | $n_2$ | $n_3$ | 40 | 16 |

1. Écrivez deux équations liant $n_2$ et $n_3$, puis résolvez-les.
2. Calculez le mode et la moyenne ; concluez sur la forme de la distribution.
3. Calculez $Q_1$, $Q_3$ et $D_9$ et interprétez $D_9$.
4. Le directeur annonce : « chez nous, on attend 24 minutes ». Sur quelle caractéristique s'appuie-t-il ? Est-ce honnête ?

<details><summary>Voir le corrigé</summary>

**1)** Total : $n_2 + n_3 = 200 - (24 + 40 + 16) = 120$. La médiane appartient à [20 ; 30[ :

$$24{,}5 = 20 + 10 \times \frac{100 - (24 + n_2)}{n_3} \ \Rightarrow \ 4{,}5\,n_3 = 760 - 10\,n_2$$

En remplaçant $n_2$ par $120 - n_3$ : $4{,}5\,n_3 = 10\,n_3 - 440$, donc $n_3 = 440 / 5{,}5 = \mathbf{80}$ et $n_2 = \mathbf{40}$.

**2)** Densités : 2,4 ; 4 ; 8 ; 2 ; 0,53. Classe modale [20 ; 30[ avec $\Delta_1 = 4$ et $\Delta_2 = 6$ : $M_o = 20 + 10 \times 4/10 = \mathbf{24}$ minutes.

$$\bar{x} = \frac{24 \times 5 + 40 \times 15 + 80 \times 25 + 40 \times 40 + 16 \times 65}{200} = \frac{5\,360}{200} = \mathbf{26{,}8 \ minutes}$$

$M_o = 24 < M_e = 24{,}5 < \bar{x} = 26{,}8$ : distribution **étalée à droite**, quelques clients attendent très longtemps.

**3)** Cumuls : 24, 64, 144, 184, 200.
- $Q_1$ (rang 50) $= 10 + 10 \times (50 - 24)/40 = \mathbf{16{,}5}$ minutes ;
- $Q_3$ (rang 150) $= 30 + 20 \times (150 - 144)/40 = \mathbf{33}$ minutes ;
- $D_9$ (rang 180) $= 30 + 20 \times (180 - 144)/40 = \mathbf{48}$ minutes : un client sur dix attend plus de 48 minutes.

**4)** Il cite le **mode**, la plus petite des trois valeurs. Le chiffre est exact mais flatteur : la moitié des clients attend plus de 24,5 minutes et l'attente moyenne approche 27 minutes. Une présentation honnête donnerait la médiane et le neuvième décile.

</details>
`,
    qcm: [
      { q: "La valeur qui partage une série ordonnée en deux effectifs égaux est :", choix: ["Le mode", "La moyenne", "L'étendue", "La médiane"], bonne: 3, explication: "50 % des individus de chaque côté." },
      { q: "En classes d'amplitudes inégales, la classe modale est celle qui a :", choix: ["Le plus grand effectif", "La plus grande amplitude", "Le plus grand centre", "La plus forte densité"], bonne: 3, explication: "Il faut neutraliser l'effet de l'amplitude." },
      { q: "Pour décrire des revenus très inégaux, on préfère :", choix: ["La médiane", "La moyenne", "Le maximum", "L'étendue"], bonne: 0, explication: "Elle est peu sensible aux valeurs extrêmes." },
      { q: "Pour un taux de croissance annuel moyen, on utilise la moyenne :", choix: ["Arithmétique", "Harmonique", "Géométrique", "Quadratique"], bonne: 2, explication: "Les taux se composent de façon multiplicative." },
      { q: "Groupe A : 30 étudiants, moyenne 12 ; groupe B : 10 étudiants, moyenne 8. La moyenne générale vaut :", choix: ["10", "11", "12", "9"], bonne: 1, explication: "(360 + 80) / 40 = 11." },
      { q: "Si tous les salaires augmentent de 10 %, la moyenne :", choix: ["Reste identique", "Augmente de 10 DH", "Double", "Augmente de 10 %"], bonne: 3, explication: "Linéarité de la moyenne." },
      { q: "Pour une distribution étalée à droite, on a en général :", choix: ["Mode < médiane < moyenne", "Moyenne < médiane < mode", "Mode = moyenne", "Médiane > moyenne"], bonne: 0, explication: "Les grandes valeurs tirent la moyenne vers le haut." },
      { q: "N = 200 ; cumul 80 avant la classe [5 000 ; 6 000[ d'effectif 60. La médiane vaut environ :", choix: ["5 000", "5 500", "5 333", "5 667"], bonne: 2, explication: "5 000 + 1 000 × 20 / 60." },
      { q: "Le premier quartile Q1 est la valeur telle que :", choix: ["25 % ont une valeur supérieure", "25 % des individus ont une valeur inférieure", "10 % ont une valeur inférieure", "50 % ont une valeur inférieure"], bonne: 1, explication: "Il se calcule au rang N / 4." },
      { q: "Aller à 60 km/h, retour à 90 km/h sur la même distance. La vitesse moyenne est :", choix: ["75 km/h", "70 km/h", "80 km/h", "72 km/h"], bonne: 3, explication: "Moyenne harmonique : 2 / (1/60 + 1/90)." },
      { q: "Avec c0 = 350, une amplitude de 100 et une moyenne de z égale à − 0,2, la moyenne de x vaut :", choix: ["348", "370", "330", "349,8"], bonne: 2, explication: "350 + 100 × (− 0,2) = 330." },
      { q: "N = 120 et le cumul atteint exactement 60 à la fin de la classe [300 ; 450[. La médiane vaut :", choix: ["375", "450", "300", "60"], bonne: 1, explication: "Le rang N / 2 est atteint à la borne supérieure de la classe." },
      { q: "Une machine produit 500 pièces à 25 par heure, puis 1 000 pièces à 40 par heure. Sa cadence moyenne est d'environ :", choix: ["33,3 pièces par heure", "35 pièces par heure", "32,5 pièces par heure", "40 pièces par heure"], bonne: 0, explication: "1 500 pièces en 20 + 25 = 45 heures." },
    ],
  },

  3: {
    titre: "Les caractéristiques de dispersion et de forme",
    description: "Étendue, intervalle interquartile, variance, écart-type, coefficient de variation, asymétrie, courbe de Lorenz et indice de Gini, exercices corrigés.",
    resume: md`
## L'essentiel — Dispersion, forme, concentration

- **Étendue** $x_{max} - x_{min}$ ; **intervalle interquartile** $Q_3 - Q_1$ : 50 % des individus, sans effet des extrêmes.
- **Boîte à moustaches** : valeurs atypiques hors de $[Q_1 - 1{,}5\,IQ \;;\; Q_3 + 1{,}5\,IQ]$.
- **Variance** (Koenig) : $V = \sum n_i x_i^2 / N - \bar{x}^2$ ; $\sigma = \sqrt{V}$, dans l'unité des données.
- **Transformation** : $V(a x + b) = a^2 V(x)$ et $\sigma(a x + b) = \lvert a \rvert\,\sigma(x)$.
- **Groupes** : $V = \sum f_j V_j + \sum f_j (\bar{x}_j - \bar{x})^2$ (intra + inter).
- **Comparer** deux séries : $CV = \sigma / \bar{x}$, ou $(Q_3 - Q_1)/M_e$ si la série a des valeurs extrêmes.
- **Asymétrie** : Pearson $(\bar{x} - M_o)/\sigma$, Yule $(Q_3 + Q_1 - 2M_e)/(Q_3 - Q_1)$, Fisher $\mu_3 / \sigma^3$ ; positif = étalée à droite.
- **Aplatissement** : $\beta_2 = \mu_4/\sigma^4$, égal à 3 pour la loi normale.
- **Lorenz** : points $(F_i, Q_i)$ avec $Q_i$ = part cumulée de la **masse** $n_i c_i$ ; diagonale = égalité parfaite.
- **Gini** : $G = 1 - \sum (F_i - F_{i-1})(Q_i + Q_{i-1})$, ou $(5\,000 - \sum S_i)/5\,000$ avec les trapèzes ; 40,5 % au Maroc en 2022 (HCP).
- **Médiale** : partage la masse en deux ; l'écart médiale − médiane rapporté à l'étendue mesure la concentration.
`,
    exercices: md`
### Exercice 2 — Variance d'une petite série

Les ventes quotidiennes (en milliers de DH) d'une boutique sur 5 jours sont : 8, 10, 12, 14, 16.

1. Calculez la moyenne, la variance et l'écart-type.
2. Le chiffre d'affaires est converti en DH puis on ajoute une commission fixe de 500 DH par jour. Donnez la moyenne et l'écart-type de la nouvelle série sans la recalculer.
3. Une seconde boutique a une moyenne de 40 et un écart-type de 5. Laquelle a les ventes les plus irrégulières ?

<details><summary>Voir le corrigé</summary>

**1)** $\bar{x} = 60 / 5 = \mathbf{12}$ ; $\sum x_i^2 = 64 + 100 + 144 + 196 + 256 = 760$ ; $V = 760 / 5 - 144 = \mathbf{8}$ ; $\sigma \approx \mathbf{2{,}83}$ milliers de DH.

**2)** $y = 1\,000\,x + 500$ : $\bar{y} = \mathbf{12\,500}$ DH et $\sigma_y = 1\,000 \times 2{,}83 \approx \mathbf{2\,828}$ DH (la constante n'agit pas sur la dispersion).

**3)** $CV_1 = 2{,}83 / 12 \approx 23{,}6\,\%$ ; $CV_2 = 5 / 40 = 12{,}5\,\%$ : la **première** boutique a des ventes plus irrégulières, bien que son écart-type soit plus faible.

</details>

### Exercice 3 — Concentration du chiffre d'affaires

Dans un secteur de 100 entreprises : 50 réalisent chacune 2 MDH de chiffre d'affaires, 30 réalisent 10 MDH, 15 réalisent 40 MDH et 5 réalisent 200 MDH.

1. Calculez la masse totale et construisez le tableau de Lorenz.
2. Calculez l'indice de Gini et interprétez.

<details><summary>Voir le corrigé</summary>

**1)** Masses : 100, 300, 600 et 1 000 MDH ; total **2 000 MDH**.

| Groupe | $F_i$ | $Q_i$ | $(F_i - F_{i-1})(Q_i + Q_{i-1})$ |
|---|---:|---:|---:|
| Petites | 0,50 | 0,05 | 0,025 |
| Moyennes | 0,80 | 0,20 | 0,075 |
| Grandes | 0,95 | 0,50 | 0,105 |
| Très grandes | 1,00 | 1,00 | 0,075 |
| **Total** | | | **0,280** |

**2)** $G = 1 - 0{,}28 = \mathbf{0{,}72}$ : **forte concentration**. La moitié des entreprises ne réalise que 5 % du chiffre d'affaires, alors que les 5 % les plus grandes en réalisent 50 %.

</details>

### Exercice 4 — Le panier moyen d'un supermarché

On a relevé le montant (en DH) des achats de 100 clients d'un supermarché de Témara :

| Montant | [0 ; 50[ | [50 ; 100[ | [100 ; 150[ | [150 ; 200[ | [200 ; 250[ |
|---|---:|---:|---:|---:|---:|
| Clients | 10 | 30 | 35 | 15 | 10 |

1. Avec $z = (c - 125)/50$, calculez la moyenne, la variance, l'écart-type et le coefficient de variation.
2. Calculez les trois quartiles et l'écart interquartile relatif.
3. Construisez la boîte à moustaches : y a-t-il des montants atypiques ?
4. Calculez le coefficient de Yule et concluez.

<details><summary>Voir le corrigé</summary>

**1)** $z_i$ : − 2, − 1, 0, 1, 2.

$$\sum n_i z_i = -20 - 30 + 0 + 15 + 20 = -15 \qquad \sum n_i z_i^2 = 40 + 30 + 0 + 15 + 40 = 125$$

$\bar{z} = -0{,}15$ et $V(z) = 1{,}25 - 0{,}15^2 = 1{,}2275$. On revient à $x = 125 + 50\,z$ :

$$\bar{x} = 125 - 7{,}5 = \mathbf{117{,}5 \ DH} \qquad V(x) = 50^2 \times 1{,}2275 = \mathbf{3\,068{,}75} \qquad \sigma \approx \mathbf{55{,}40 \ DH} \qquad CV \approx \mathbf{47{,}1\,\%}$$

**2)** Cumuls : 10, 40, 75, 90, 100.
- $Q_1$ (rang 25) $= 50 + 50 \times 15/30 = \mathbf{75}$ DH ;
- $M_e$ (rang 50) $= 100 + 50 \times 10/35 \approx \mathbf{114{,}29}$ DH ;
- $Q_3$ (rang 75) : le cumul atteint exactement 75 à la borne 150, donc $Q_3 = \mathbf{150}$ DH.

Écart relatif : $(150 - 75)/114{,}29 \approx \mathbf{65{,}6\,\%}$. Les achats sont très hétérogènes.

**3)** $IQ = 75$ ; bornes : $75 - 112{,}5 = -37{,}5$ et $150 + 112{,}5 = 262{,}5$. Tous les montants sont compris entre 0 et 250 DH : **aucune valeur atypique**. La boîte va de 75 à 150, coupée à 114,29, et les moustaches de 0 à 250.

**4)** Yule : $(150 + 75 - 2 \times 114{,}29)/75 \approx \mathbf{-0{,}05}$ : la partie centrale de la distribution est presque **symétrique**.

</details>

### Exercice 5 — Trois magasins, une seule variance

Une enseigne étudie le montant du ticket de caisse (en DH) dans trois magasins :

| Magasin | Tickets | Moyenne | Écart-type |
|---|---:|---:|---:|
| Rabat | 50 | 240 | 30 |
| Fès | 30 | 200 | 25 |
| Oujda | 20 | 180 | 40 |

1. Calculez le ticket moyen de l'enseigne.
2. Calculez les variances intra-magasins et inter-magasins, puis l'écart-type d'ensemble.
3. Quelle part de la dispersion s'explique par le magasin ?
4. Dans quel magasin les tickets sont-ils les plus homogènes ?

<details><summary>Voir le corrigé</summary>

**1)** $\bar{x} = 0{,}5 \times 240 + 0{,}3 \times 200 + 0{,}2 \times 180 = 120 + 60 + 36 = \mathbf{216 \ DH}$.

**2)** Intra : $0{,}5 \times 900 + 0{,}3 \times 625 + 0{,}2 \times 1\,600 = 450 + 187{,}5 + 320 = \mathbf{957{,}5}$.

Inter : $0{,}5 \times 24^2 + 0{,}3 \times (-16)^2 + 0{,}2 \times (-36)^2 = 288 + 76{,}8 + 259{,}2 = \mathbf{624}$.

Total : $957{,}5 + 624 = 1\,581{,}5$, d'où $\sigma \approx \mathbf{39{,}77 \ DH}$.

**3)** $624 / 1\,581{,}5 \approx \mathbf{39{,}5\,\%}$ : la localisation explique environ 40 % de la dispersion ; le reste vient des différences entre clients d'un même magasin.

**4)** On compare les coefficients de variation : Rabat $30/240 = 12{,}5\,\%$ ; Fès $25/200 = 12{,}5\,\%$ ; Oujda $40/180 \approx 22{,}2\,\%$. Rabat et Fès sont **aussi homogènes** l'un que l'autre, alors que leurs écarts-types diffèrent ; Oujda est le plus dispersé.

</details>

### Exercice 6 — La concentration foncière dans le Haouz (type examen)

500 exploitations agricoles sont classées selon leur superficie (en hectares) :

| Superficie | [0 ; 5[ | [5 ; 10[ | [10 ; 20[ | [20 ; 50[ | [50 ; 100[ |
|---|---:|---:|---:|---:|---:|
| Exploitations | 250 | 120 | 80 | 35 | 15 |

1. Calculez la superficie totale et la superficie moyenne.
2. Dressez le tableau de la courbe de Lorenz en pourcentages.
3. Calculez l'indice de Gini par la méthode des trapèzes.
4. Calculez la médiane, la médiale et l'écart $\Delta M$ rapporté à l'étendue. Commentez.

<details><summary>Voir le corrigé</summary>

**1) et 2)** Masse de chaque classe : $n_i\,c_i$.

| Classe | $n_i$ | $F_i$ (%) | $c_i$ | $n_i c_i$ | Masse cumulée | $Q_i$ (%) | $S_i$ |
|---|---:|---:|---:|---:|---:|---:|---:|
| [0 ; 5[ | 250 | 50 | 2,5 | 625 | 625 | 12,32 | 307,9 |
| [5 ; 10[ | 120 | 74 | 7,5 | 900 | 1 525 | 30,05 | 508,4 |
| [10 ; 20[ | 80 | 90 | 15 | 1 200 | 2 725 | 53,69 | 669,9 |
| [20 ; 50[ | 35 | 97 | 35 | 1 225 | 3 950 | 77,83 | 460,3 |
| [50 ; 100[ | 15 | 100 | 75 | 1 125 | 5 075 | 100 | 266,7 |
| **Total** | **500** | | | **5 075** | | | **2 213,3** |

Superficie totale : **5 075 ha** ; moyenne : $5\,075 / 500 = \mathbf{10{,}15 \ ha}$.

Exemple de trapèze : $S_2 = (74 - 50) \times (12{,}32 + 30{,}05)/2 \approx 508{,}4$.

**3)** $G = (5\,000 - 2\,213{,}3)/5\,000 \approx \mathbf{0{,}557}$ : concentration **forte**. La moitié des exploitations ne détient que 12,3 % des terres, tandis que les 3 % les plus grandes en détiennent plus de 22 %.

**4)** Médiane : le cumul atteint 250 $= N/2$ à la borne 5, donc $M_e = \mathbf{5 \ ha}$. Médiale : la moitié de la masse est $2\,537{,}5$ ha, dans la classe [10 ; 20[ :

$$Ml = 10 + 10 \times \frac{2\,537{,}5 - 1\,525}{1\,200} \approx \mathbf{18{,}44 \ ha}$$

$\Delta M = 18{,}44 - 5 = 13{,}44$ ha, soit 13,4 % de l'étendue (100 ha). La médiale vaut plus de trois fois et demie la médiane : la moitié des terres appartient à des exploitations de plus de 18 ha, alors que l'exploitation « du milieu » n'en compte que 5.

</details>
`,
    qcm: [
      { q: "La formule de Koenig donne la variance comme :", choix: ["Moyenne des écarts", "Moyenne des carrés moins carré de la moyenne", "Carré de l'écart-type moyen", "Étendue au carré"], bonne: 1, explication: "V = moyenne des x² − (moyenne)²." },
      { q: "L'écart-type s'exprime :", choix: ["Sans unité", "Dans l'unité au carré", "En pourcentage", "Dans l'unité des données"], bonne: 3, explication: "C'est la racine carrée de la variance." },
      { q: "Si l'on ajoute 100 DH à tous les salaires, l'écart-type :", choix: ["Ne change pas", "Augmente de 100", "Double", "Diminue"], bonne: 0, explication: "Une translation ne modifie pas la dispersion." },
      { q: "Si l'on multiplie toutes les valeurs par 3, la variance est multipliée par :", choix: ["3", "1", "9", "6"], bonne: 2, explication: "V(ax) = a² V(x)." },
      { q: "Pour comparer la dispersion de séries de niveaux différents, on utilise :", choix: ["L'écart-type", "Le coefficient de variation", "L'étendue", "La variance"], bonne: 1, explication: "Il est sans unité." },
      { q: "Moyenne 50, écart-type 10. Le coefficient de variation vaut :", choix: ["5 %", "500 %", "10 %", "20 %"], bonne: 3, explication: "10 / 50 = 20 %." },
      { q: "Un coefficient d'asymétrie de Yule positif indique une distribution :", choix: ["Étalée à droite", "Symétrique", "Étalée à gauche", "Bimodale"], bonne: 0, explication: "La queue de distribution est du côté des grandes valeurs." },
      { q: "Q1 = 20, Q3 = 50. Au-delà de quelle valeur une observation est-elle atypique ?", choix: ["80", "65", "95", "75"], bonne: 2, explication: "50 + 1,5 × 30 = 95." },
      { q: "Un indice de Gini égal à 0 signifie :", choix: ["Une concentration maximale", "Une égalité parfaite", "Une distribution normale", "Une erreur de calcul"], bonne: 1, explication: "La courbe de Lorenz est la diagonale." },
      { q: "La médiale partage en deux parts égales :", choix: ["Les individus", "Les classes", "L'étendue", "La masse du caractère"], bonne: 3, explication: "La médiane partage les individus." },
      { q: "Deux groupes de même effectif ont des moyennes de 10 et 14 et une variance de 5 chacun. La variance totale vaut :", choix: ["5", "7", "10", "9"], bonne: 3, explication: "Intra 5 + inter 4 (chaque moyenne est à 2 de la moyenne générale 12)." },
      { q: "Q1 = 40, médiane = 50, Q3 = 70. L'écart interquartile relatif vaut :", choix: ["60 %", "30 %", "140 %", "75 %"], bonne: 0, explication: "(70 − 40) / 50 = 0,60." },
      { q: "Dans un carré gradué de 0 à 100, l'aire sous la courbe de Lorenz vaut 3 000. L'indice de Gini est :", choix: ["0,60", "0,30", "0,40", "0,20"], bonne: 2, explication: "(5 000 − 3 000) / 5 000 = 0,40." },
    ],
  },

  4: {
    titre: "Les indices statistiques",
    description: "Indices élémentaires et synthétiques : Laspeyres, Paasche, Fisher, indice de valeur, changement de base, TCAM et déflation, avec exercices corrigés.",
    resume: md`
## L'essentiel — Les indices

- **Indice élémentaire** : $I_{t/0} = x_t / x_0 \times 100$ ; une différence d'indices s'exprime en **points**.
- **Réversibilité** $I_{0/t} = 100^2 / I_{t/0}$ ; **circularité** $I_{t/0} = I_{t/t-1} \times I_{t-1/0} / 100$.
- **Changement de base** : $I_{t/b} = I_{t/0} / I_{b/0} \times 100$ ; raccordement par une année commune.
- **Laspeyres** $L_p = \sum p_t q_0 / \sum p_0 q_0$ : quantités de base, moyenne **arithmétique** des indices élémentaires.
- **Paasche** $P_p = \sum p_t q_t / \sum p_0 q_t$ : quantités courantes, moyenne **harmonique** des indices élémentaires.
- **Fisher** $\sqrt{L_p P_p}$ : seul indice synthétique réversible des trois ; en général $L_p \ge P_p$ (effet de substitution).
- **Valeur** : $V = L_p \times P_q / 100 = P_p \times L_q / 100$.
- **En dirhams** : variation totale = effet prix + effet quantité + effet croisé.
- **IPC** (HCP) : Laspeyres enchaîné, base 100 en 2017 ; contribution d'un poste = poids × variation.
- **TCAM** $= (V_n / V_0)^{1/n} - 1$ ; doublement en environ $70 / t$ ans.
- **Déflater** : valeur réelle = valeur nominale / indice des prix × 100.
`,
    exercices: md`
### Exercice 2 — Raccorder deux séries d'indices

Un indice des prix (valeurs fictives) est publié en base 100 en 2017 jusqu'en 2020 : 2018 : 101,9 ; 2019 : 102,1 ; 2020 : 102,8. Un nouvel indice, base 100 en 2020, donne ensuite : 2021 : 101,4 ; 2022 : 108,1.

1. Exprimez les indices de 2021 et 2022 en base 100 en 2017.
2. Calculez l'inflation de 2022.
3. Exprimez l'indice de 2019 en base 100 en 2020.

<details><summary>Voir le corrigé</summary>

**1)** Coefficient de raccordement : 1,028. 2021 : $101{,}4 \times 1{,}028 \approx \mathbf{104{,}24}$ ; 2022 : $108{,}1 \times 1{,}028 \approx \mathbf{111{,}13}$.

**2)** $108{,}1 / 101{,}4 - 1 \approx \mathbf{6{,}61\,\%}$ (le même résultat quelle que soit la base).

**3)** $102{,}1 / 102{,}8 \times 100 \approx \mathbf{99{,}32}$.

</details>

### Exercice 3 — Salaire nominal et salaire réel

Un salaire mensuel passe de 5 000 DH en 2020 à 6 100 DH en 2025 ; l'indice des prix passe de 100 à 118 sur la même période.

1. Calculez le salaire de 2025 en DH de 2020 et l'évolution du pouvoir d'achat.
2. Calculez le TCAM du salaire nominal, du salaire réel et des prix.

<details><summary>Voir le corrigé</summary>

**1)** $6\,100 / 1{,}18 \approx \mathbf{5\,169{,}49}$ DH de 2020 : le pouvoir d'achat augmente de **3,39 %** seulement en cinq ans, contre 22 % pour le salaire nominal.

**2)** Salaire nominal : $(6\,100 / 5\,000)^{1/5} - 1 \approx \mathbf{4{,}06\,\%}$ ; prix : $1{,}18^{1/5} - 1 \approx \mathbf{3{,}37\,\%}$ ; salaire réel : $(5\,169{,}49 / 5\,000)^{1/5} - 1 \approx \mathbf{0{,}67\,\%}$ par an. On vérifie : $1{,}0406 / 1{,}0337 \approx 1{,}0067$.

</details>

### Exercice 4 — Calculer une inflation à partir des poids

Le panier d'un ménage type est réparti en quatre postes (poids et variations hypothétiques) :

| Poste | Poids | Variation des prix sur l'année |
|---|---:|---:|
| Alimentation | 40 % | + 6 % |
| Logement et énergie | 20 % | + 2 % |
| Transport | 15 % | − 3 % |
| Autres | 25 % | + 1,6 % |

1. Calculez la contribution de chaque poste, puis l'indice de Laspeyres.
2. Quelle part de l'inflation vient de l'alimentation ?
3. Quelle serait l'inflation hors alimentation ?
4. Pourquoi la moyenne simple des quatre variations est-elle fausse ?

<details><summary>Voir le corrigé</summary>

**1)** Contribution = poids × variation : alimentation $0{,}40 \times 6 = 2{,}40$ ; logement $0{,}20 \times 2 = 0{,}40$ ; transport $0{,}15 \times (-3) = -0{,}45$ ; autres $0{,}25 \times 1{,}6 = 0{,}40$. Total : **+ 2,75 points**, soit un indice $L_p = \mathbf{102{,}75}$.

**2)** $2{,}40 / 2{,}75 \approx \mathbf{87\,\%}$ de l'inflation vient de l'alimentation.

**3)** Les trois autres postes pèsent 60 % du panier : $(0{,}40 - 0{,}45 + 0{,}40)/0{,}60 = 0{,}35/0{,}60 \approx \mathbf{0{,}58\,\%}$. Le ménage perçoit une inflation bien plus forte que celle des biens non alimentaires.

**4)** La moyenne simple, $(6 + 2 - 3 + 1{,}6)/4 = 1{,}65\,\%$, donne au transport le même poids qu'à l'alimentation, alors que le ménage y consacre près de trois fois moins d'argent.

</details>

### Exercice 5 — Les achats d'une conserverie de Safi

| Matière | Prix 2024 (DH) | Quantité 2024 | Prix 2025 (DH) | Quantité 2025 |
|---|---:|---:|---:|---:|
| Sardine (tonne) | 3 000 | 50 | 3 600 | 45 |
| Huile (hectolitre) | 1 400 | 20 | 1 750 | 22 |
| Boîtes (millier) | 900 | 60 | 945 | 70 |

1. Calculez les indices élémentaires de prix.
2. Calculez les indices de prix de Laspeyres, de Paasche et de Fisher.
3. Calculez les indices de quantité de Laspeyres et de Paasche et l'indice de valeur ; vérifiez la décomposition.
4. Décomposez la hausse de la facture en dirhams et commentez.

<details><summary>Voir le corrigé</summary>

**1)** Sardine $3\,600/3\,000 = 120$ ; huile $1\,750/1\,400 = 125$ ; boîtes $945/900 = 105$.

**2) Sommes de base**

| Somme | Calcul | Valeur (DH) |
|---|---|---:|
| $\sum p_0 q_0$ | $150\,000 + 28\,000 + 54\,000$ | 232 000 |
| $\sum p_1 q_0$ | $180\,000 + 35\,000 + 56\,700$ | 271 700 |
| $\sum p_0 q_1$ | $135\,000 + 30\,800 + 63\,000$ | 228 800 |
| $\sum p_1 q_1$ | $162\,000 + 38\,500 + 66\,150$ | 266 650 |

$$L_p = \frac{271\,700}{232\,000} \times 100 \approx \mathbf{117{,}11} \qquad P_p = \frac{266\,650}{228\,800} \times 100 \approx \mathbf{116{,}54} \qquad F_p = \sqrt{L_p \times P_p} \approx \mathbf{116{,}83}$$

**3)**

$$L_q = \frac{228\,800}{232\,000} \times 100 \approx \mathbf{98{,}62} \qquad P_q = \frac{266\,650}{271\,700} \times 100 \approx \mathbf{98{,}14} \qquad V = \frac{266\,650}{232\,000} \times 100 \approx \mathbf{114{,}94}$$

Vérification : $117{,}11 \times 98{,}14 / 100 \approx 114{,}93$ et $116{,}54 \times 98{,}62 / 100 \approx 114{,}93$ (écart dû aux arrondis).

**4)** La facture augmente de $266\,650 - 232\,000 = \mathbf{34\,650 \ DH}$ :
- effet prix : $271\,700 - 232\,000 = \mathbf{+\,39\,700}$ DH ;
- effet quantité : $228\,800 - 232\,000 = \mathbf{-\,3\,200}$ DH ;
- effet croisé : $34\,650 - 39\,700 + 3\,200 = \mathbf{-\,1\,850}$ DH.

La conserverie paie plus cher à cause des **prix** seulement. Elle a limité la hausse en achetant moins de sardine, la matière qui pèse le plus dans sa facture.

</details>

### Exercice 6 — Croissance nominale, croissance réelle (type examen)

Une entreprise de textile de Tanger a réalisé les chiffres d'affaires suivants ; on donne aussi l'indice des prix de ses produits (base 100 en 2021).

| Année | 2021 | 2022 | 2023 | 2024 | 2025 |
|---|---:|---:|---:|---:|---:|
| CA (millions de DH) | 12,0 | 13,2 | 14,5 | 15,1 | 16,4 |
| Indice des prix | 100 | 105 | 112 | 114 | 116 |

1. Calculez le chiffre d'affaires réel, en millions de DH de 2021.
2. Calculez le TCAM nominal, le TCAM réel et le TCAM des prix entre 2021 et 2025. Quelle relation les lie ?
3. Exprimez l'indice des prix en base 100 en 2023 et calculez la hausse des prix de 2025.
4. Au rythme réel observé, combien d'années faudrait-il pour doubler l'activité ?

<details><summary>Voir le corrigé</summary>

**1)** CA réel = CA nominal / indice × 100.

| Année | 2021 | 2022 | 2023 | 2024 | 2025 |
|---|---:|---:|---:|---:|---:|
| CA réel | 12,00 | 12,57 | 12,95 | 13,25 | 14,14 |

Le chiffre d'affaires augmente de 36,7 % en valeur, mais de 17,8 % seulement en volume.

**2)** Quatre années séparent 2021 de 2025 :

$$t_{nominal} = \left(\frac{16{,}4}{12}\right)^{1/4} - 1 \approx \mathbf{8{,}12\,\%} \qquad t_{r\acute{e}el} = \left(\frac{14{,}14}{12}\right)^{1/4} - 1 \approx \mathbf{4{,}18\,\%} \qquad t_{prix} = 1{,}16^{1/4} - 1 \approx \mathbf{3{,}78\,\%}$$

Les coefficients se multiplient : $1{,}0418 \times 1{,}0378 \approx 1{,}0812$. La soustraction $8{,}12 - 3{,}78 = 4{,}34$ n'est qu'une approximation.

**3)** On divise par 1,12 : 2021 : 89,29 ; 2022 : 93,75 ; 2023 : 100 ; 2024 : 101,79 ; 2025 : 103,57. Hausse des prix de 2025 : $116/114 - 1 \approx \mathbf{1{,}75\,\%}$, identique dans les deux bases ($103{,}57/101{,}79$).

**4)** $n = \ln 2 / \ln 1{,}0418 \approx \mathbf{17 \ ans}$ (la règle des 70 donne $70 / 4{,}18 \approx 16{,}7$).

</details>
`,
    qcm: [
      { q: "Un prix passe de 40 à 50 DH. L'indice élémentaire (base 100 au départ) vaut :", choix: ["80", "110", "125", "150"], bonne: 2, explication: "50 / 40 × 100." },
      { q: "Si I(1/0) = 125, alors I(0/1) vaut :", choix: ["75", "125", "100", "80"], bonne: 3, explication: "Réversibilité : 10 000 / 125." },
      { q: "I(2/1) = 110 et I(1/0) = 105. I(2/0) vaut :", choix: ["115,5", "115", "215", "104,5"], bonne: 0, explication: "Circularité : 110 × 105 / 100." },
      { q: "L'indice de Laspeyres des prix est pondéré par :", choix: ["Les quantités de la période courante", "Les quantités de la période de base", "Les prix courants", "Aucune pondération"], bonne: 1, explication: "Paasche utilise les quantités courantes." },
      { q: "L'indice de Fisher est :", choix: ["La moyenne arithmétique de Laspeyres et Paasche", "Le produit des deux", "La moyenne géométrique de Laspeyres et Paasche", "Leur différence"], bonne: 2, explication: "F = racine de L × P." },
      { q: "En général, en présence d'effets de substitution :", choix: ["Laspeyres < Paasche", "Laspeyres = Paasche", "Paasche = 100", "Laspeyres ≥ Paasche"], bonne: 3, explication: "Les consommateurs achètent moins les produits devenus chers." },
      { q: "Indice de valeur 110 et Laspeyres des prix 105. Le Paasche des quantités vaut environ :", choix: ["104,76", "115,5", "5", "95,2"], bonne: 0, explication: "V = Lp × Pq / 100, donc Pq = 110 / 1,05." },
      { q: "Une grandeur passe de 100 à 121 en 2 ans. Le TCAM vaut :", choix: ["10,5 %", "21 %", "10 %", "11 %"], bonne: 2, explication: "Racine carrée de 1,21 = 1,10." },
      { q: "Un indice passe de 110 à 121. La hausse est de :", choix: ["11 % et 11 points", "10 % et 11 points", "11 % et 10 points", "10 % et 10 points"], bonne: 1, explication: "121 / 110 = 1,10 ; différence de 11 points." },
      { q: "Pour obtenir une série en volume à partir d'une série en valeur, on :", choix: ["Multiplie par l'indice des prix", "Ajoute l'inflation", "Calcule le TCAM", "Divise par l'indice des prix"], bonne: 3, explication: "C'est la déflation d'une série." },
      { q: "L'indice de Paasche des prix est une moyenne des indices élémentaires de type :", choix: ["Arithmétique, pondérée par les dépenses de base", "Harmonique, pondérée par les dépenses courantes", "Géométrique, sans pondération", "Quadratique, pondérée par les quantités"], bonne: 1, explication: "Laspeyres est la moyenne arithmétique pondérée par les dépenses de base." },
      { q: "Un poste pèse 25 % du panier et son prix augmente de 8 %. Sa contribution à l'inflation est de :", choix: ["8 points", "0,25 point", "32 points", "2 points"], bonne: 3, explication: "0,25 × 8 = 2 points." },
      { q: "L'IPC passe de 118,7 à 119,6. L'inflation est d'environ :", choix: ["0,8 %", "0,9 %", "19,6 %", "1,2 %"], bonne: 0, explication: "119,6 / 118,7 − 1 = 0,76 % ; 0,9 est la variation en points." },
    ],
  },

  5: {
    titre: "La statistique bivariée : corrélation et régression",
    description: "Tableau de contingence, covariance, coefficient de corrélation, droite des moindres carrés, R² et prévision, ajustement exponentiel, exercices corrigés.",
    resume: md`
## L'essentiel — Corrélation et régression

- **Tableau de contingence** : distributions marginales et conditionnelles ; indépendance si $n_{ij} = n_{i\cdot}\,n_{\cdot j} / N$.
- **Covariance** : $cov(x, y) = \sum x_i y_i / n - \bar{x}\,\bar{y}$ (sens de la liaison) ; avec un tableau, pondérer par $n_{ij}$.
- **Corrélation** : $r = cov / (\sigma_x \sigma_y)$, entre − 1 et 1, sans unité.
- **Prudence** : corrélation n'est pas causalité ; $r \approx 0$ n'exclut pas une liaison non linéaire.
- **Moindres carrés** : $a = cov(x, y) / V(x)$, $b = \bar{y} - a\,\bar{x}$ ; la droite passe par le point moyen ; somme des résidus nulle.
- **Deux droites** : $y$ en $x$ et $x$ en $y$ ; le produit des pentes vaut $r^2$.
- **Qualité** : $SCT = SCE + SCR$ ; $R^2 = SCE / SCT = r^2$.
- **Rapport de corrélation** : $\eta^2$ = variance des moyennes conditionnelles / variance totale ; $r^2 \le \eta^2 \le 1$, égalité si la liaison est linéaire.
- **Spearman** : $r_s = 1 - 6 \sum d_i^2 / (n(n^2 - 1))$ pour des classements.
- **Mayer** : droite passant par les points moyens des deux moitiés du nuage.
- **Prévision** $\hat{y}_0 = a\,x_0 + b$ ; prudence en cas d'extrapolation. Ajustement exponentiel : régression de $\ln y$ sur $x$.
`,
    exercices: md`
### Exercice 2 — Prix et quantité demandée

Un commerçant observe la quantité vendue $y$ (unités par jour) d'un produit selon son prix $x$ (DH) :

| $x_i$ | 10 | 12 | 14 | 16 | 18 |
|---|--:|--:|--:|--:|--:|
| $y_i$ | 50 | 46 | 41 | 38 | 35 |

1. Calculez $cov(x, y)$ et $r$.
2. Déterminez la droite de régression et interprétez la pente.
3. Quelle quantité peut-on prévoir pour un prix de 15 DH ?

<details><summary>Voir le corrigé</summary>

**1)** $\bar{x} = 14$, $\bar{y} = 42$ ; $\sum x_i^2 = 1\,020$, $\sum y_i^2 = 8\,966$, $\sum x_i y_i = 2\,864$. $V(x) = 204 - 196 = 8$ ; $V(y) = 1\,793{,}2 - 1\,764 = 29{,}2$ ; $cov = 572{,}8 - 588 = \mathbf{-15{,}2}$. $r = -15{,}2 / \sqrt{8 \times 29{,}2} \approx \mathbf{-0{,}995}$ : liaison **négative** très forte (loi de la demande).

**2)** $a = -15{,}2 / 8 = \mathbf{-1{,}9}$ ; $b = 42 + 1{,}9 \times 14 = \mathbf{68{,}6}$ : $\hat{y} = -1{,}9\,x + 68{,}6$. Chaque dirham de hausse du prix fait perdre en moyenne 1,9 unité vendue par jour.

**3)** $\hat{y} = -1{,}9 \times 15 + 68{,}6 = \mathbf{40{,}1}$ unités (interpolation : 15 DH est dans l'intervalle observé).

</details>

### Exercice 3 — Ajustement exponentiel

Le chiffre d'affaires d'une jeune entreprise (milliers de DH) a évolué ainsi : année 1 : 100 ; année 2 : 121 ; année 3 : 145 ; année 4 : 176 ; année 5 : 212.

1. Pourquoi un ajustement exponentiel est-il adapté ?
2. On pose $z = \ln y$. La régression de $z$ sur l'année $t$ donne $z = 0{,}1878\,t + 4{,}4177$. Déduisez-en le modèle $y = B\,A^t$ et le taux de croissance annuel moyen estimé.
3. Prévoyez le chiffre d'affaires de l'année 6.

<details><summary>Voir le corrigé</summary>

**1)** Les rapports successifs sont presque constants ($121/100 = 1{,}21$ ; $145/121 \approx 1{,}20$ ; $176/145 \approx 1{,}21$ ; $212/176 \approx 1{,}20$) : la croissance se fait à **taux constant**, ce qui correspond à un modèle exponentiel.

**2)** $A = e^{0{,}1878} \approx 1{,}2065$ et $B = e^{4{,}4177} \approx 82{,}9$ : $y \approx 82{,}9 \times 1{,}2065^t$, soit une croissance d'environ **20,65 %** par an.

**3)** $\hat{y}_6 \approx 82{,}9 \times 1{,}2065^6 \approx \mathbf{256}$ milliers de DH.

</details>

### Exercice 4 — Revenu et équipement bancaire

Une banque croise, pour 120 clients de Salé, le revenu mensuel $X$ (milliers de DH) et le nombre de produits détenus $Y$ :

| $X$ \ $Y$ | 1 | 2 | 3 |
|---|---:|---:|---:|
| 4 | 24 | 12 | 4 |
| 8 | 10 | 25 | 15 |
| 12 | 2 | 8 | 20 |

1. Donnez les distributions marginales et calculez $\bar{x}$, $\bar{y}$, $V(x)$ et $V(y)$.
2. $X$ et $Y$ sont-ils indépendants ? Justifiez avec une seule case.
3. Calculez les moyennes conditionnelles de $Y$, puis le rapport de corrélation $\eta^2$.
4. Calculez $r$ et $r^2$ ; comparez $r^2$ et $\eta^2$.

<details><summary>Voir le corrigé</summary>

**1)** Marges de $X$ : 40, 50, 30 ; marges de $Y$ : 36, 45, 39.

$$\bar{x} = \frac{160 + 400 + 360}{120} \approx \mathbf{7{,}667} \qquad V(x) = \frac{40 \times 16 + 50 \times 64 + 30 \times 144}{120} - 7{,}667^2 = 68 - 58{,}778 \approx \mathbf{9{,}222}$$

$$\bar{y} = \frac{36 + 90 + 117}{120} = \mathbf{2{,}025} \qquad V(y) = \frac{36 + 180 + 351}{120} - 2{,}025^2 = 4{,}725 - 4{,}1006 \approx \mathbf{0{,}624}$$

**2)** L'indépendance exigerait $n_{11} = 40 \times 36 / 120 = 12$. On observe 24 : les deux caractères sont **liés**. Les clients modestes sont deux fois plus nombreux que prévu à n'avoir qu'un produit.

**3)** $\bar{y}_1 = (24 + 24 + 12)/40 = 1{,}5$ ; $\bar{y}_2 = (10 + 50 + 45)/50 = 2{,}1$ ; $\bar{y}_3 = (2 + 16 + 60)/30 = 2{,}6$.

$$\eta^2 = \frac{[40 \times (1{,}5 - 2{,}025)^2 + 50 \times (2{,}1 - 2{,}025)^2 + 30 \times (2{,}6 - 2{,}025)^2]/120}{0{,}624} \approx \frac{0{,}1769}{0{,}6244} \approx \mathbf{0{,}283}$$

Le revenu explique 28 % de la dispersion du nombre de produits.

**4)** $\sum\sum n_{ij} x_i y_j = 4 \times 60 + 8 \times 105 + 12 \times 78 = 240 + 840 + 936 = 2\,016$, donc $cov = 16{,}8 - 7{,}667 \times 2{,}025 = \mathbf{1{,}275}$.

$$r = \frac{1{,}275}{\sqrt{9{,}222 \times 0{,}6244}} \approx \mathbf{0{,}531} \qquad r^2 \approx \mathbf{0{,}282}$$

$r^2$ est presque égal à $\eta^2$ : la liaison est positive, moyenne, et pratiquement **linéaire**.

</details>

### Exercice 5 — Points moyens ou moindres carrés ?

Une chaîne de supérettes compare la surface $x$ (m²) et le chiffre d'affaires mensuel $y$ (en milliers de DH) de huit points de vente :

| $x_i$ | 40 | 50 | 60 | 70 | 80 | 90 | 100 | 110 |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| $y_i$ | 30 | 38 | 41 | 50 | 54 | 63 | 66 | 74 |

On donne $\sum x_i^2 = 49\,200$, $\sum y_i^2 = 23\,242$ et $\sum x_i y_i = 33\,790$.

1. Déterminez la droite de Mayer.
2. Déterminez la droite des moindres carrés et le coefficient $r$.
3. Estimez, avec les deux droites, le chiffre d'affaires d'un magasin de 85 m², puis de 130 m². Quelle estimation est la plus sûre ?
4. Laquelle des deux droites s'ajuste le mieux ? Comment le savoir sans calcul ?

<details><summary>Voir le corrigé</summary>

**1)** Première moitié : $\bar{x}_1 = 55$, $\bar{y}_1 = 159/4 = 39{,}75$. Seconde moitié : $\bar{x}_2 = 95$, $\bar{y}_2 = 257/4 = 64{,}25$.

$$a = \frac{64{,}25 - 39{,}75}{95 - 55} = 0{,}6125 \qquad b = 39{,}75 - 0{,}6125 \times 55 = 6{,}0625 \qquad \mathbf{\hat{y} = 0{,}6125\,x + 6{,}0625}$$

**2)** $\bar{x} = 75$, $\bar{y} = 52$ ; $V(x) = 6\,150 - 5\,625 = 525$ ; $V(y) = 2\,905{,}25 - 2\,704 = 201{,}25$ ; $cov = 4\,223{,}75 - 3\,900 = 323{,}75$.

$$a = \frac{323{,}75}{525} \approx 0{,}6167 \qquad b = 52 - 0{,}6167 \times 75 = 5{,}75 \qquad \mathbf{\hat{y} = 0{,}6167\,x + 5{,}75} \qquad r = \frac{323{,}75}{\sqrt{525 \times 201{,}25}} \approx \mathbf{0{,}996}$$

**3)** 85 m² : Mayer 58,13 ; moindres carrés 58,17 milliers de DH. 130 m² : 85,69 et 85,92 milliers de DH. L'estimation à **85 m²** est la plus sûre : c'est une interpolation, alors que 130 m² dépasse la plus grande surface observée.

**4)** La droite des **moindres carrés**, par construction : aucune autre droite n'a une somme des carrés des résidus plus petite. Ici l'écart est minime (12,83 contre 12,91), car le nuage est presque aligné.

</details>

### Exercice 6 — Deux droites à partir des sommes (type examen)

Pour 10 agences de voyages, on a relevé la dépense publicitaire $x$ et les ventes $y$ (en milliers de DH). Les calculs préparatoires donnent :

$$\sum x = 120 \quad \sum y = 500 \quad \sum x^2 = 1\,690 \quad \sum y^2 = 27\,000 \quad \sum xy = 6\,500$$

1. Calculez les moyennes, les variances, la covariance et $r$.
2. Déterminez la droite de $y$ en $x$ et celle de $x$ en $y$. Vérifiez que le produit des pentes vaut $r^2$.
3. Décomposez la somme des carrés totale et interprétez $R^2$.
4. On exprime désormais $x$ en DH. Que deviennent $cov$, $r$ et la pente ?
5. Prévoyez les ventes pour 20 milliers de DH de publicité et jugez cette prévision.

<details><summary>Voir le corrigé</summary>

**1)** $\bar{x} = 12$ ; $\bar{y} = 50$ ; $V(x) = 169 - 144 = \mathbf{25}$ ; $V(y) = 2\,700 - 2\,500 = \mathbf{200}$ ; $cov = 650 - 600 = \mathbf{50}$.

$$r = \frac{50}{\sqrt{25 \times 200}} = \frac{50}{70{,}71} \approx \mathbf{0{,}707} : \text{liaison positive, moyenne}$$

**2)** $y$ en $x$ : $a = 50/25 = 2$ et $b = 50 - 24 = 26$, donc $\mathbf{\hat{y} = 2x + 26}$. $x$ en $y$ : $a' = 50/200 = 0{,}25$ et $b' = 12 - 12{,}5 = -0{,}5$, donc $\mathbf{\hat{x} = 0{,}25\,y - 0{,}5}$. Produit : $2 \times 0{,}25 = 0{,}5 = r^2$. Les deux droites se coupent au point moyen (12 ; 50).

**3)** $SCT = 10 \times 200 = 2\,000$ ; $SCE = R^2 \times SCT = 0{,}5 \times 2\,000 = 1\,000$ ; $SCR = 1\,000$. La publicité explique **la moitié** de la dispersion des ventes ; l'autre moitié tient à d'autres facteurs (emplacement, prix, saison).

**4)** $x$ est multiplié par 1 000 : la covariance est multipliée par 1 000 (50 000), $V(x)$ par $1\,000^2$, donc la pente est **divisée** par 1 000 (0,002). $r$ ne change pas : il n'a pas d'unité.

**5)** $\hat{y} = 2 \times 20 + 26 = \mathbf{66}$ milliers de DH. Avec $R^2 = 0{,}5$, la prévision reste imprécise : l'écart-type des résidus vaut $\sqrt{1\,000/10} = 10$ milliers de DH.

</details>

### Exercice 7 — Deux jurys sont-ils d'accord ?

Deux jurys classent huit projets d'étudiants. Rangs du jury A : 1, 2, 3, 4, 5, 6, 7, 8 ; rangs du jury B pour les mêmes projets : 3, 1, 2, 6, 4, 5, 8, 7. Calculez le coefficient de Spearman et concluez.

<details><summary>Voir le corrigé</summary>

Différences : − 2, 1, 1, − 2, 1, 1, − 1, 1 ; carrés : 4, 1, 1, 4, 1, 1, 1, 1, soit $\sum d_i^2 = 14$.

$$r_s = 1 - \frac{6 \times 14}{8 \times (64 - 1)} = 1 - \frac{84}{504} \approx \mathbf{0{,}83}$$

Les deux classements sont **fortement concordants** : les jurys apprécient les projets de façon proche, même s'ils ne s'accordent pas sur le premier.

</details>
`,
    qcm: [
      { q: "Une covariance négative indique que les deux variables :", choix: ["Sont indépendantes", "Varient dans le même sens", "Sont égales", "Varient en sens contraire"], bonne: 3, explication: "Quand l'une augmente, l'autre tend à diminuer." },
      { q: "Le coefficient de corrélation linéaire est toujours compris entre :", choix: ["0 et 1", "0 et 100", "− 100 et 100", "− 1 et 1"], bonne: 3, explication: "Il est sans unité." },
      { q: "r = 0 signifie :", choix: ["Aucune liaison d'aucune sorte", "Absence de liaison linéaire", "Liaison parfaite", "Causalité"], bonne: 1, explication: "Une liaison non linéaire reste possible." },
      { q: "La pente de la droite de régression de y en x vaut :", choix: ["cov(x, y) / V(x)", "cov(x, y) / V(y)", "r × V(x)", "V(y) / V(x)"], bonne: 0, explication: "Méthode des moindres carrés." },
      { q: "La droite des moindres carrés passe toujours par :", choix: ["L'origine", "Le premier point", "Le point moyen", "Le point le plus haut"], bonne: 2, explication: "b = moyenne de y − a × moyenne de x." },
      { q: "r = 0,9. Le coefficient de détermination vaut :", choix: ["0,9", "0,95", "0,1", "0,81"], bonne: 3, explication: "R² = r²." },
      { q: "Cov = 30, V(x) = 10, moyenne de x = 5, moyenne de y = 40. La droite est :", choix: ["y = 3x + 25", "y = 3x + 40", "y = 0,33x + 38", "y = 30x + 10"], bonne: 0, explication: "a = 3 ; b = 40 − 15 = 25." },
      { q: "Une forte corrélation entre deux variables prouve :", choix: ["Une causalité", "L'indépendance", "Une liaison statistique, pas forcément causale", "Une erreur de mesure"], bonne: 2, explication: "Un troisième facteur peut agir sur les deux." },
      { q: "Pour ajuster une croissance à taux constant, on fait une régression de :", choix: ["y sur x", "ln y sur x", "x sur y", "y² sur x"], bonne: 1, explication: "Le modèle exponentiel se linéarise par le logarithme." },
      { q: "Dans un tableau de contingence, deux caractères sont indépendants si :", choix: ["Les totaux sont égaux", "Toutes les cases sont nulles", "Le tableau est carré", "Les distributions conditionnelles sont identiques"], bonne: 3, explication: "Chaque case vaut produit des marges / N." },
      { q: "Le rapport de corrélation est nettement supérieur au carré de r. On conclut que la liaison est :", choix: ["Nulle", "Parfaitement linéaire", "Probablement non linéaire", "Négative"], bonne: 2, explication: "Les deux nombres sont égaux quand les moyennes conditionnelles sont alignées." },
      { q: "Les pentes des deux droites de régression sont 2 et 0,32. Le coefficient r vaut :", choix: ["0,64", "0,80", "1,16", "0,40"], bonne: 1, explication: "Le produit des pentes, 0,64, est le carré de r ; les pentes sont positives." },
      { q: "Deux classements de 5 candidats donnent une somme des carrés des écarts de rang égale à 4. Le coefficient de Spearman vaut :", choix: ["0,80", "0,20", "0,96", "0,40"], bonne: 0, explication: "1 − 6 × 4 / (5 × 24) = 1 − 0,2 = 0,80." },
    ],
  },

  6: {
    titre: "Les séries chronologiques",
    description: "Tendance, saisonnalité, modèles additif et multiplicatif, moindres carrés, moyennes mobiles, coefficients saisonniers, série CVS et prévision, avec corrigés.",
    resume: md`
## L'essentiel — Séries chronologiques

- Série chronologique $y_t$ : observations à dates régulières ; l'**ordre** des observations porte l'information. Premier réflexe : le **chronogramme**.
- Quatre composantes : **tendance** $T_t$, cycle, **saisonnalité** $S_t$, composante **accidentelle** $\varepsilon_t$ (en licence, tendance et cycle sont regroupés).
- **Additif** $y = T + S + \varepsilon$ : amplitude saisonnière constante. **Multiplicatif** $y = T \times S \times \varepsilon$ : amplitude proportionnelle au niveau (CV annuel stable).
- Tendance par les **moindres carrés** : $a = cov(t, y) / V(t)$, $b = \bar{y} - a\,\bar{t}$, avec $\bar{t} = (n + 1)/2$ et $V(t) = (n^2 - 1)/12$.
- **Points moyens (Mayer)** : droite passant par les points moyens des deux moitiés de la série.
- **Moyenne mobile centrée d'ordre 4** : $(\frac{1}{2}y_{t-2} + y_{t-1} + y_t + y_{t+1} + \frac{1}{2}y_{t+2}) / 4$ ; elle efface la saisonnalité mais perd les extrémités.
- Coefficients saisonniers : moyenne par trimestre des écarts ou des rapports à la tendance, puis **normalisation** (somme nulle, ou somme égale à 4 ; 12 en mensuel).
- Série **CVS** : $y - S$ (additif) ou $y / S$ (multiplicatif) ; elle permet de comparer des trimestres différents.
- **Prévision** : $(a\,t_0 + b) + S_j$ ou $(a\,t_0 + b) \times S_j$, fiable à court terme.
- **Lissage exponentiel** : $L_t = \theta\,y_t + (1 - \theta)\,L_{t-1}$ ; $\theta$ faible = lisse et lent, $\theta$ élevé = réactif.
- **Variation résiduelle** : $y - T - S$ ou $y / (T \times S)$ ; petite et sans forme régulière si le modèle est bon.
`,
    exercices: md`
### Exercice 2 — Moyennes mobiles et modèle additif

Un parc aquatique de Marrakech a enregistré le nombre d'entrées trimestrielles suivant (en milliers) :

| Année | T1 | T2 | T3 | T4 |
|---|---:|---:|---:|---:|
| 2023 | 43 | 58 | 71 | 49 |
| 2024 | 49 | 68 | 78 | 56 |
| 2025 | 59 | 75 | 88 | 63 |

Les écarts-types annuels (10,54 ; 11,12 ; 11,32) varient peu : on retient le modèle additif.

1. Calculez les moyennes mobiles centrées d'ordre 4. Pour quels trimestres ne peut-on pas les calculer ?
2. Calculez les écarts $y_t - MM_4(t)$, puis les coefficients saisonniers normalisés.
3. Calculez la fréquentation CVS de 2025 et commentez.

<details><summary>Voir le corrigé</summary>

**1)** Exemple pour T3 2023 ($t = 3$) : $(43/2 + 58 + 71 + 49 + 49/2) / 4 = 224 / 4 = 56$.

| $t$ | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| $MM_4$ | 56,000 | 58,000 | 60,125 | 61,875 | 64,000 | 66,125 | 68,250 | 70,375 |
| $y_t - MM_4$ | 15,000 | − 9,000 | − 11,125 | 6,125 | 14,000 | − 10,125 | − 9,250 | 4,625 |

Les deux premiers trimestres de 2023 et les deux derniers de 2025 n'ont pas de moyenne mobile centrée (il manque des observations de part et d'autre).

**2)** Moyennes des écarts par trimestre : T1 $(-11{,}125 - 9{,}25)/2 = -10{,}1875$ ; T2 $(6{,}125 + 4{,}625)/2 = 5{,}375$ ; T3 $(15 + 14)/2 = 14{,}5$ ; T4 $(-9 - 10{,}125)/2 = -9{,}5625$. Leur moyenne vaut 0,03125 : on la retranche.

| | T1 | T2 | T3 | T4 | Somme |
|---|---:|---:|---:|---:|---:|
| $S_j$ | **− 10,22** | **+ 5,34** | **+ 14,47** | **− 9,59** | 0 |

Au troisième trimestre, le parc accueille en moyenne 14 470 entrées de plus que sa tendance.

**3)** CVS 2025 ($y_t - S_j$) : T1 $59 + 10{,}22 = 69{,}22$ ; T2 $75 - 5{,}34 = 69{,}66$ ; T3 $88 - 14{,}47 = 73{,}53$ ; T4 $63 + 9{,}59 = 72{,}59$. La fréquentation de fond progresse sur l'année (de 69,2 à 72,6 milliers), avec un léger repli au dernier trimestre, que les données brutes (de 88 à 63) exagéraient fortement.

</details>

### Exercice 3 — Tendance par les points moyens et accident conjoncturel

Le chiffre d'affaires annuel d'une entreprise de matériaux de construction de Tanger (en millions de DH) a évolué ainsi :

| Année | 2018 | 2019 | 2020 | 2021 | 2022 | 2023 | 2024 | 2025 |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| $t$ | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
| CA | 420 | 445 | 390 | 470 | 505 | 530 | 560 | 590 |

1. Déterminez la droite de tendance par la méthode des points moyens (Mayer).
2. Quel écart l'année 2020 présente-t-elle par rapport à la tendance ? Comment l'interpréter ?
3. Prévoyez le chiffre d'affaires de 2026 et comparez avec la prévision des moindres carrés ($T_t = 26{,}43\,t + 369{,}82$).

<details><summary>Voir le corrigé</summary>

**1)** Première moitié : $\bar{t}_1 = 2{,}5$ et $\bar{y}_1 = (420 + 445 + 390 + 470)/4 = 431{,}25$. Seconde moitié : $\bar{t}_2 = 6{,}5$ et $\bar{y}_2 = (505 + 530 + 560 + 590)/4 = 546{,}25$.

$$a = \frac{546{,}25 - 431{,}25}{6{,}5 - 2{,}5} = \mathbf{28{,}75} \qquad b = 431{,}25 - 28{,}75 \times 2{,}5 = \mathbf{359{,}375} \qquad T_t = 28{,}75\,t + 359{,}375$$

**2)** Tendance 2020 : $28{,}75 \times 3 + 359{,}375 \approx 445{,}6$ millions ; écart $390 - 445{,}6 \approx$ **− 55,6 millions** (environ − 12,5 %). C'est une composante **accidentelle** : l'arrêt des chantiers pendant la crise sanitaire. Une série annuelle n'a pas de saisonnalité ; seuls la tendance et les accidents apparaissent.

**3)** Mayer : $28{,}75 \times 9 + 359{,}375 \approx$ **618,1 millions** de DH. Moindres carrés : $26{,}43 \times 9 + 369{,}82 \approx$ **607,7 millions**. Les deux méthodes sont proches ; l'écart vient du point de 2020, qui pèse différemment dans chaque calcul. Les moindres carrés restent la méthode de référence à l'examen, sauf si l'énoncé demande les points moyens.

</details>

### Exercice 4 — Une agence de voyages et le modèle additif

Une agence de Meknès a vendu les billets suivants (en centaines) :

| Année | T1 | T2 | T3 | T4 |
|---|---:|---:|---:|---:|
| 2023 | 52 | 70 | 95 | 60 |
| 2024 | 60 | 79 | 102 | 69 |
| 2025 | 68 | 86 | 111 | 76 |

On donne $\sum y_t = 928$ et $\sum t\,y_t = 6\,362$ pour $t = 1, \dots, 12$. Les écarts-types annuels sont 16,18 ; 15,66 et 16,18.

1. Pourquoi retient-on le modèle additif ?
2. Déterminez la droite de tendance par les moindres carrés.
3. Calculez les coefficients saisonniers. Faut-il les normaliser ?
4. Prévoyez les ventes des quatre trimestres de 2026.

<details><summary>Voir le corrigé</summary>

**1)** L'écart-type annuel reste stable (environ 16) alors que la moyenne passe de 69,25 à 85,25 : l'amplitude des saisons ne dépend pas du niveau. Modèle **additif**.

**2)** $\bar{t} = 6{,}5$ ; $\bar{y} = 928/12 \approx 77{,}333$ ; $V(t) = 143/12 \approx 11{,}917$.

$$cov = \frac{6\,362}{12} - 6{,}5 \times 77{,}333 = 530{,}167 - 502{,}667 = 27{,}5 \qquad a = \frac{27{,}5}{11{,}917} \approx \mathbf{2{,}308} \qquad b \approx \mathbf{62{,}33}$$

**3)** Écarts à la tendance $y_t - T_t$ :

| Année | T1 | T2 | T3 | T4 |
|---|---:|---:|---:|---:|
| 2023 | − 12,64 | 3,05 | 25,74 | − 11,56 |
| 2024 | − 13,87 | 2,82 | 23,51 | − 11,79 |
| 2025 | − 15,10 | 0,59 | 23,28 | − 14,03 |
| **$S_j$** | **− 13,87** | **2,15** | **24,18** | **− 12,46** |

La somme $-13{,}87 + 2{,}15 + 24{,}18 - 12{,}46$ est **nulle** : aucune normalisation n'est nécessaire. C'est toujours le cas avec les moindres carrés sur des années complètes en modèle additif, car la somme des écarts à la droite est nulle.

**4)** Tendance pour $t = 13$ à $16$ : 92,33 ; 94,64 ; 96,95 ; 99,26. On ajoute $S_j$ :

| 2026 | T1 | T2 | T3 | T4 |
|---|---:|---:|---:|---:|
| Prévision (centaines) | **78,5** | **96,8** | **121,1** | **86,8** |

</details>

### Exercice 5 — Quel coefficient de lissage choisir ?

La demande hebdomadaire d'un article (en unités) est : 200, 210, 190, 205, 260, 255, 265, 270. Un grand client est arrivé la cinquième semaine.

1. Calculez la série lissée avec $\theta = 0{,}2$, puis avec $\theta = 0{,}7$ (départ $L_1 = 200$).
2. La prévision pour la semaine $t$ est $L_{t-1}$. Calculez l'erreur absolue moyenne des semaines 2 à 8 dans les deux cas.
3. Quel coefficient retenir ici ? Et si la demande était restée stable autour de 200 ?

<details><summary>Voir le corrigé</summary>

**1)**

| $t$ | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| $y_t$ | 200 | 210 | 190 | 205 | 260 | 255 | 265 | 270 |
| $L_t$ ($\theta = 0{,}2$) | 200,0 | 202,0 | 199,6 | 200,7 | 212,5 | 221,0 | 229,8 | 237,9 |
| $L_t$ ($\theta = 0{,}7$) | 200,0 | 207,0 | 195,1 | 202,0 | 242,6 | 251,3 | 260,9 | 267,3 |

**2)** Erreurs absolues $\lvert y_t - L_{t-1} \rvert$ :
- $\theta = 0{,}2$ : 10 ; 12 ; 5,4 ; 59,3 ; 42,5 ; 44,0 ; 40,2, moyenne $\approx \mathbf{30{,}5}$ unités ;
- $\theta = 0{,}7$ : 10 ; 17 ; 9,9 ; 58,0 ; 12,4 ; 13,7 ; 9,1, moyenne $\approx \mathbf{18{,}6}$ unités.

**3)** Ici $\theta = 0{,}7$ : après le **changement de niveau** de la semaine 5, il rattrape la demande en deux semaines environ, alors que $\theta = 0{,}2$ reste encore 32 unités trop bas en semaine 8. Si la demande était restée stable, on préférerait $\theta = 0{,}2$ : sur les semaines 2 à 4, son erreur moyenne est plus faible (9,1 contre 12,3), car il ne réagit pas au simple bruit.

</details>

### Exercice 6 — Étude complète d'une série trimestrielle (type examen)

Le chiffre d'affaires trimestriel d'un grossiste de Fès (en milliers de DH) est :

| Année | T1 | T2 | T3 | T4 |
|---|---:|---:|---:|---:|
| 2023 | 90 | 110 | 130 | 105 |
| 2024 | 99 | 121 | 145 | 114 |
| 2025 | 108 | 133 | 157 | 126 |

On retient le modèle multiplicatif. On donne $\sum y_t = 1\,438$ et $\sum t\,y_t = 9\,809$.

1. Calculez les moyennes mobiles centrées d'ordre 4 et les rapports $y_t / MM_4$.
2. Déduisez-en les coefficients saisonniers normalisés.
3. Calculez la variation résiduelle des huit trimestres disponibles. Le modèle est-il satisfaisant ?
4. Déterminez la droite de tendance par les moindres carrés et prévoyez les ventes du premier trimestre 2026.

<details><summary>Voir le corrigé</summary>

**1)** Pour $t = 3$ : $(90/2 + 110 + 130 + 105 + 99/2)/4 = 439{,}5/4 = 109{,}875$.

| $t$ | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| Trimestre | T3 | T4 | T1 | T2 | T3 | T4 | T1 | T2 |
| $MM_4$ | 109,875 | 112,375 | 115,625 | 118,625 | 120,875 | 123,500 | 126,500 | 129,500 |
| $y_t / MM_4$ | 1,1832 | 0,9344 | 0,8562 | 1,0200 | 1,1996 | 0,9231 | 0,8538 | 1,0270 |

**2)** Moyennes : T1 0,8550 ; T2 1,0235 ; T3 1,1914 ; T4 0,9287 ; somme 3,9986. On multiplie par $4/3{,}9986$ :

| | T1 | T2 | T3 | T4 | Somme |
|---|---:|---:|---:|---:|---:|
| $S_j$ | **0,8553** | **1,0239** | **1,1918** | **0,9290** | 4 |

**3)** $e_t = (y_t / MM_4)/S_j$ :

| $t$ | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| $e_t$ | 0,993 | 1,006 | 1,001 | 0,996 | 1,007 | 0,994 | 0,998 | 1,003 |

Tous les résidus sont à moins de 1 % de la valeur 1 et changent de sens sans régularité : le modèle est **très satisfaisant**.

**4)** $\bar{y} = 1\,438/12 \approx 119{,}83$ ; $cov = 9\,809/12 - 6{,}5 \times 119{,}83 \approx 38{,}5$ ; $a = 38{,}5/11{,}917 \approx \mathbf{3{,}231}$ ; $b = 119{,}83 - 3{,}231 \times 6{,}5 \approx \mathbf{98{,}83}$.

T1 2026 ($t = 13$) : tendance $3{,}231 \times 13 + 98{,}83 \approx 140{,}83$, puis $140{,}83 \times 0{,}8553 \approx \mathbf{120{,}5}$ milliers de DH. Le chiffre est inférieur aux 126 du trimestre précédent, mais supérieur de 11,5 % à celui du premier trimestre 2025 (108) : c'est cette seconde comparaison qui a un sens.

</details>
`,
    qcm: [
      { q: "La composante d'une série qui se répète chaque année aux mêmes périodes est :", choix: ["La tendance", "Le cycle", "La composante accidentelle", "La saisonnalité"], bonne: 3, explication: "Par exemple le pic estival des ventes de glaces." },
      { q: "Si l'amplitude des variations saisonnières augmente avec le niveau de la série, on retient :", choix: ["Le modèle additif", "Le modèle multiplicatif", "Aucun modèle", "Une moyenne mobile d'ordre 3"], bonne: 1, explication: "Les variations sont proportionnelles à la tendance." },
      { q: "En modèle additif, la somme des quatre coefficients saisonniers trimestriels normalisés vaut :", choix: ["0", "4", "1", "100"], bonne: 0, explication: "La saisonnalité répartit l'activité sans l'augmenter." },
      { q: "En modèle multiplicatif, la somme des quatre coefficients saisonniers normalisés vaut :", choix: ["0", "1", "4", "12"], bonne: 2, explication: "Leur moyenne doit être égale à 1." },
      { q: "Pour des données trimestrielles, on élimine la saisonnalité avec une moyenne mobile centrée d'ordre :", choix: ["2", "4", "3", "12"], bonne: 1, explication: "L'ordre correspond à une année complète." },
      { q: "Pour t = 1 à 12, la moyenne des numéros de période vaut :", choix: ["6", "7", "12", "6,5"], bonne: 3, explication: "(n + 1) / 2 = 13 / 2." },
      { q: "Un coefficient saisonnier multiplicatif de 1,25 signifie que le trimestre est :", choix: ["25 % au-dessus de sa tendance", "25 unités au-dessus de sa tendance", "25 % au-dessous de sa tendance", "Égal à sa tendance"], bonne: 0, explication: "Le coefficient s'applique en proportion de la tendance." },
      { q: "En modèle multiplicatif, la série CVS s'obtient en :", choix: ["Soustrayant le coefficient saisonnier", "Multipliant par le coefficient saisonnier", "Divisant par le coefficient saisonnier", "Ajoutant la tendance"], bonne: 2, explication: "y CVS = y / S." },
      { q: "Tendance T = 5t + 100 et coefficient multiplicatif du trimestre 0,8. La prévision pour t = 20 vaut :", choix: ["200", "160", "199,2", "120"], bonne: 1, explication: "(5 × 20 + 100) × 0,8 = 160." },
      { q: "Un inconvénient de la méthode des moyennes mobiles est :", choix: ["Elle ne supprime pas la saisonnalité", "Elle impose une tendance linéaire", "Elle ne s'applique qu'aux séries annuelles", "Elle perd les premières et dernières valeurs de la série"], bonne: 3, explication: "Il manque des observations de part et d'autre aux extrémités." },
      { q: "Lissage exponentiel avec un coefficient de 0,25 : la dernière valeur lissée est 100 et la nouvelle observation 120. La nouvelle valeur lissée est :", choix: ["110", "115", "105", "125"], bonne: 2, explication: "0,25 × 120 + 0,75 × 100 = 105." },
      { q: "Avec des données mensuelles et un modèle multiplicatif, la somme des coefficients saisonniers vaut :", choix: ["0", "4", "1", "12"], bonne: 3, explication: "Il y a 12 coefficients dont la moyenne doit être égale à 1." },
      { q: "Pourquoi un coefficient saisonnier mensuel est-il délicat à calculer pour l'effet du Ramadan ?", choix: ["Parce qu'il avance d'environ 11 jours par an dans le calendrier civil", "Parce qu'il n'a aucun effet sur la consommation", "Parce qu'il dure tout un trimestre", "Parce que la tendance est alors nulle"], bonne: 0, explication: "Le mois concerné change d'une année à l'autre." },
    ],
  },
};

export default chapitres;
