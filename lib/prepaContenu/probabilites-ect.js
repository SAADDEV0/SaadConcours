// Prépa ECT — Mathématiques : Probabilités. Compléments par chapitre : description SEO, résumé,
// exercices 2 à 6, QCM. Écrit le 2026-12-21 d'après les programmes de première et de deuxième année
// ECT et les sujets CNAEM option ECT 2014 à 2019 (au moins un exercice de probabilités par sujet).
const md = String.raw;

const chapitres = {
  1: {
    titre: "Probabilités conditionnelles et lois finies",
    description: "Dénombrement, probabilités totales, formule de Bayes, espérance, variance, loi binomiale : cours de prépa ECT avec 6 exercices corrigés et un QCM.",
    resume: md`
## L'essentiel — Probabilités conditionnelles et lois finies

- $P(\overline{A}) = 1 - P(A)$ ; $P(A \cup B) = P(A) + P(B) - P(A \cap B)$.
- $\dbinom{n}{k} = \dfrac{n!}{k!(n - k)!}$ : choix de $k$ éléments parmi $n$, sans ordre ni répétition.
- $P_B(A) = \dfrac{P(A \cap B)}{P(B)}$, donc $P(A \cap B) = P(B)P_B(A)$.
- Probabilités totales : $P(A) = \sum P(B_i)P_{B_i}(A)$, avec un système complet d'événements.
- Bayes : $P_A(B_i) = \dfrac{P(B_i)P_{B_i}(A)}{P(A)}$ (de l'effet vers la cause).
- Indépendance : $P(A \cap B) = P(A)P(B)$. Ce n'est pas la même chose qu'incompatibles.
- $E(X) = \sum x_ip_i$ ; $E(g(X)) = \sum g(x_i)p_i$ ; $V(X) = E(X^2) - E(X)^2$.
- $E(aX + b) = aE(X) + b$ et $V(aX + b) = a^2V(X)$.
- Binomiale $\mathcal{B}(n, p)$ : $n$ épreuves identiques et indépendantes ; $E = np$, $V = np(1 - p)$.
- Uniforme sur $\{1, \dots, n\}$ : $E = \dfrac{n + 1}{2}$, $V = \dfrac{n^2 - 1}{12}$.
- « Au moins un » : passer par l'événement contraire.
`,
    exercices: md`
### Exercice 2 — Former un comité

Une association de Salé compte 6 femmes et 4 hommes. On tire au sort un comité de 4 personnes.
1. Combien de comités sont possibles ?
2. Quelle est la probabilité que le comité compte exactement 2 femmes ?
3. Quelle est la probabilité qu'il compte au moins un homme ?

<details><summary>Voir le corrigé</summary>

**1)** $\dbinom{10}{4} = \dfrac{10 \times 9 \times 8 \times 7}{24} = \mathbf{210}$ comités, tous équiprobables.

**2)** On choisit 2 femmes parmi 6 et 2 hommes parmi 4 : $\dbinom{6}{2}\dbinom{4}{2} = 15 \times 6 = 90$. La probabilité est $\dfrac{90}{210} = \mathbf{\dfrac{3}{7}} \approx 0{,}429$.

**3)** Le contraire est « aucun homme », donc 4 femmes : $\dbinom{6}{4} = 15$ comités. La probabilité est $1 - \dfrac{15}{210} = \mathbf{\dfrac{13}{14}} \approx 0{,}929$.

</details>

### Exercice 3 — Tirages sans remise

Une urne contient 5 boules rouges et 3 boules noires. On tire 3 boules successivement et **sans remise**. On note $R_i$ : « la boule $i$ est rouge » et $N_i$ : « la boule $i$ est noire ».
1. Calculez la probabilité que la première boule noire apparaisse au troisième tirage.
2. Calculez $P(N_2)$.
3. Sachant que la deuxième boule est noire, quelle est la probabilité que la première ait été rouge ?

<details><summary>Voir le corrigé</summary>

**1)** Probabilités composées : $P(R_1 \cap R_2 \cap N_3) = \dfrac{5}{8} \times \dfrac{4}{7} \times \dfrac{3}{6} = \dfrac{60}{336} = \mathbf{\dfrac{5}{28}}$.

**2)** $(R_1, N_1)$ est un système complet : $P(N_2) = \dfrac{5}{8} \times \dfrac{3}{7} + \dfrac{3}{8} \times \dfrac{2}{7} = \dfrac{15 + 6}{56} = \mathbf{\dfrac{3}{8}}$. C'est aussi $P(N_1)$ : sans information sur le premier tirage, le rang ne change rien.

**3)** Bayes : $P_{N_2}(R_1) = \dfrac{15/56}{21/56} = \mathbf{\dfrac{5}{7}}$.

</details>

### Exercice 4 — Espérance d'un gain

Le nombre $X$ de tapis vendus un jour donné dans une boutique d'Azrou suit la loi suivante (chiffres d'illustration).

| $k$ | 0 | 1 | 2 | 3 |
|---|---:|---:|---:|---:|
| $P(X = k)$ | 0,1 | 0,3 | 0,4 | 0,2 |

Chaque tapis rapporte 150 DH de marge et la boutique supporte 100 DH de frais par jour.
1. Calculez $E(X)$, $V(X)$ et $\sigma(X)$.
2. Exprimez le gain journalier $G$ et donnez son espérance et son écart-type.
3. Quelle est la probabilité de perdre de l'argent un jour donné ?

<details><summary>Voir le corrigé</summary>

**1)** $E(X) = 0{,}3 + 0{,}8 + 0{,}6 = \mathbf{1{,}7}$. $E(X^2) = 0{,}3 + 1{,}6 + 1{,}8 = 3{,}7$. Donc $V(X) = 3{,}7 - 2{,}89 = \mathbf{0{,}81}$ et $\sigma(X) = \mathbf{0{,}9}$.

**2)** $G = 150X - 100$. $E(G) = 150 \times 1{,}7 - 100 = \mathbf{155}$ DH et $\sigma(G) = 150 \times 0{,}9 = \mathbf{135}$ DH.

**3)** $G < 0 \iff X < \dfrac{100}{150}$, donc $X = 0$. La probabilité est **0,1**.

</details>

### Exercice 5 — Un dé puis une pièce

On lance un dé équilibré. Si le résultat est 5 ou 6, on lance deux fois une pièce équilibrée ; sinon, on la lance une seule fois. $Y$ est le nombre de Piles obtenus et $A$ l'événement « le dé donne 5 ou 6 ».
1. Déterminez la loi de $Y$.
2. Calculez $E(Y)$.
3. On n'a obtenu aucun Pile. Quelle est la probabilité que le dé ait donné 5 ou 6 ?

<details><summary>Voir le corrigé</summary>

**1)** $P(A) = \dfrac{1}{3}$, et $(A, \overline{A})$ est un système complet.
- $P(Y = 0) = \dfrac{2}{3} \times \dfrac{1}{2} + \dfrac{1}{3} \times \dfrac{1}{4} = \mathbf{\dfrac{5}{12}}$ ;
- $P(Y = 1) = \dfrac{2}{3} \times \dfrac{1}{2} + \dfrac{1}{3} \times \dfrac{1}{2} = \mathbf{\dfrac{1}{2}}$ ;
- $P(Y = 2) = \dfrac{1}{3} \times \dfrac{1}{4} = \mathbf{\dfrac{1}{12}}$.

Contrôle : $\dfrac{5 + 6 + 1}{12} = 1$.

**2)** $E(Y) = \dfrac{1}{2} + \dfrac{2}{12} = \mathbf{\dfrac{2}{3}}$.

**3)** Bayes : $P_{(Y = 0)}(A) = \dfrac{1/12}{5/12} = \mathbf{\dfrac{1}{5}}$. Avant l'observation, elle valait $\frac{1}{3}$ : ne voir aucun Pile rend moins probable qu'on ait lancé la pièce deux fois.

</details>

### Exercice 6 — Remboursement de microcrédits

Un organisme de microcrédit de Fès accorde 12 prêts. Chaque emprunteur rembourse à temps avec la probabilité 0,9, indépendamment des autres (chiffres d'illustration). $X$ est le nombre de remboursements à temps.
1. Donnez la loi de $X$, puis $E(X)$ et $V(X)$.
2. Calculez $P(X \ge 11)$.
3. Combien de prêts faut-il accorder pour que la probabilité d'avoir au moins un retard dépasse 0,99 ?

<details><summary>Voir le corrigé</summary>

**1)** 12 épreuves identiques et indépendantes, à deux issues : $\mathbf{X \sim \mathcal{B}(12 ; 0{,}9)}$. $E(X) = 10{,}8$ et $V(X) = 12 \times 0{,}9 \times 0{,}1 = 1{,}08$.

**2)** $P(X = 11) = 12 \times 0{,}9^{11} \times 0{,}1 \approx 0{,}377$ et $P(X = 12) = 0{,}9^{12} \approx 0{,}282$. Donc $P(X \ge 11) \approx \mathbf{0{,}659}$.

**3)** Pour $n$ prêts, $P(\text{au moins un retard}) = 1 - 0{,}9^n$. On veut $0{,}9^n < 0{,}01$, soit $n > \dfrac{\ln 0{,}01}{\ln 0{,}9} \approx 43{,}7$. Il faut **44 prêts**.

</details>
`,
    qcm: [
      { q: "Le nombre de façons de choisir 2 personnes parmi 5, sans ordre, est :", choix: ["20", "10", "25", "7"], bonne: 1, explication: "5 × 4 / 2 = 10." },
      { q: "P(A) = 0,5, P(B) = 0,4 et P(A ∩ B) = 0,2. Alors P(A ∪ B) vaut :", choix: ["0,9", "0,2", "0,7", "1,1"], bonne: 2, explication: "0,5 + 0,4 − 0,2 = 0,7." },
      { q: "« 3 % des câbles de la ligne 1 sont défectueux » donne :", choix: ["La probabilité de D sachant L₁", "La probabilité de L₁ sachant D", "P(D ∩ L₁)", "P(D)"], bonne: 0, explication: "On se place parmi les câbles de la ligne 1." },
      { q: "La formule des probabilités totales exige :", choix: ["Des événements indépendants", "Une loi binomiale", "Des événements équiprobables", "Un système complet d'événements"], bonne: 3, explication: "Les événements doivent être incompatibles deux à deux et couvrir tout l'univers." },
      { q: "La formule de Bayes sert à :", choix: ["Calculer une espérance", "Trouver la probabilité d'une cause connaissant l'effet", "Compter des combinaisons", "Vérifier une densité"], bonne: 1, explication: "Elle inverse le sens de la condition." },
      { q: "A et B sont incompatibles, de probabilités non nulles. Alors :", choix: ["Ils sont indépendants", "P(A ∩ B) = P(A)P(B)", "Ils ne sont pas indépendants", "P(A ∪ B) = 1"], bonne: 2, explication: "P(A ∩ B) = 0 alors que P(A)P(B) > 0." },
      { q: "Si V(X) = 4, alors V(3X + 2) vaut :", choix: ["36", "12", "14", "38"], bonne: 0, explication: "On multiplie par 3² = 9 ; la constante n'a pas d'effet." },
      { q: "X suit la loi B(20 ; 0,1). Son espérance et sa variance sont :", choix: ["2 et 2", "2 et 1,8", "20 et 0,1", "1,8 et 2"], bonne: 1, explication: "np = 2 et np(1 − p) = 1,8." },
      { q: "On lance 3 fois une pièce équilibrée. La probabilité d'obtenir au moins un Pile est :", choix: ["3/8", "1/2", "1/8", "7/8"], bonne: 3, explication: "1 − (1/2)³ = 7/8." },
      { q: "Des tirages sans remise dans une petite urne :", choix: ["Suivent une loi binomiale", "Sont indépendants", "Ne sont pas indépendants", "Sont impossibles"], bonne: 2, explication: "La composition de l'urne change à chaque tirage." },
      { q: "E(X) = 2 et E(X²) = 7. La variance de X vaut :", choix: ["3", "5", "11", "9"], bonne: 0, explication: "7 − 2² = 3." },
      { q: "X est uniforme sur {1, …, 6}. Son espérance est :", choix: ["3", "3,5", "4", "6"], bonne: 1, explication: "(6 + 1)/2 = 3,5." },
    ],
  },

  2: {
    titre: "Couples de variables aléatoires discrètes",
    description: "Loi conjointe, lois marginales et conditionnelles, indépendance, covariance, corrélation et variance d'une somme : cours ECT et 6 exercices corrigés.",
    resume: md`
## L'essentiel — Couples de variables discrètes

- Loi conjointe : tableau des $p_{ij} = P(X = x_i, Y = y_j)$, de somme 1.
- Remplir le tableau : $p_{ij} = P(X = x_i) \times P_{(X = x_i)}(Y = y_j)$.
- Lois marginales : sommes des lignes et des colonnes.
- Loi conditionnelle : diviser une ligne (ou une colonne) par sa somme.
- Indépendance : $p_{ij} = P(X = x_i)P(Y = y_j)$ pour **toutes** les cases ; une case nulle suffit souvent à la réfuter.
- $\mathrm{Cov}(X, Y) = E(XY) - E(X)E(Y)$.
- Indépendantes $\Rightarrow$ covariance nulle ; la réciproque est fausse.
- $\rho = \dfrac{\mathrm{Cov}(X, Y)}{\sigma(X)\sigma(Y)}$ et $-1 \le \rho \le 1$.
- $E(X + Y) = E(X) + E(Y)$ toujours ; $V(X + Y) = V(X) + V(Y) + 2\,\mathrm{Cov}(X, Y)$.
- $\mathcal{B}(n, p) + \mathcal{B}(m, p) = \mathcal{B}(n + m, p)$ si les variables sont indépendantes.
- Maximum : $(X \le k) \cap (Y \le k)$ ; minimum : $(X > k) \cap (Y > k)$.
`,
    exercices: md`
### Exercice 2 — Construire un tableau avec l'indépendance

$X$ prend les valeurs 1 et 2 avec les probabilités 0,4 et 0,6. $Y$ prend les valeurs 0, 1 et 2 avec les probabilités 0,5 ; 0,3 et 0,2. Les deux variables sont indépendantes.
1. Donnez la loi conjointe du couple.
2. Calculez $P(X + Y = 2)$ et $P(X > Y)$.
3. Calculez $E(XY)$ de deux façons.

<details><summary>Voir le corrigé</summary>

**1)** On multiplie les probabilités marginales.

| | $Y = 0$ | $Y = 1$ | $Y = 2$ | Loi de $X$ |
|---|---:|---:|---:|---:|
| $X = 1$ | 0,20 | 0,12 | 0,08 | **0,4** |
| $X = 2$ | 0,30 | 0,18 | 0,12 | **0,6** |
| Loi de $Y$ | **0,5** | **0,3** | **0,2** | **1** |

**2)** $P(X + Y = 2) = P(1, 1) + P(2, 0) = 0{,}12 + 0{,}30 = \mathbf{0{,}42}$. $P(X > Y) = P(1, 0) + P(2, 0) + P(2, 1) = 0{,}20 + 0{,}30 + 0{,}18 = \mathbf{0{,}68}$.

**3)** Avec le tableau : $1 \times 0{,}12 + 2 \times 0{,}08 + 2 \times 0{,}18 + 4 \times 0{,}12 = 0{,}12 + 0{,}16 + 0{,}36 + 0{,}48 = \mathbf{1{,}12}$. Par indépendance : $E(X)E(Y) = 1{,}6 \times 0{,}7 = 1{,}12$.

</details>

### Exercice 3 — Réduire le risque d'un portefeuille

Un épargnant place son argent en actions de deux sociétés cotées à la Bourse de Casablanca. Leurs rendements $R_1$ et $R_2$, en %, vérifient $V(R_1) = 4$, $V(R_2) = 9$ et $\rho(R_1, R_2) = -0{,}5$ (chiffres d'illustration).
1. Calculez $\mathrm{Cov}(R_1, R_2)$.
2. Il place la moitié dans chaque action : $R = 0{,}5R_1 + 0{,}5R_2$. Calculez $V(R)$.
3. Il place une part $a$ dans la première et $1 - a$ dans la seconde. Pour quelle valeur de $a$ le risque est-il minimal ?

<details><summary>Voir le corrigé</summary>

**1)** $\mathrm{Cov}(R_1, R_2) = \rho\,\sigma_1\sigma_2 = -0{,}5 \times 2 \times 3 = \mathbf{-3}$.

**2)** $V(R) = 0{,}25 \times 4 + 0{,}25 \times 9 + 2 \times 0{,}25 \times (-3) = 1 + 2{,}25 - 1{,}5 = \mathbf{1{,}75}$. Le risque est plus faible que celui de chaque action seule : c'est l'effet de la diversification.

**3)** $V(a) = 4a^2 + 9(1 - a)^2 - 6a(1 - a) = 19a^2 - 24a + 9$. La dérivée $38a - 24$ s'annule en $a = \mathbf{\dfrac{12}{19}} \approx 0{,}63$, et elle passe de négative à positive : c'est un minimum. La variance minimale est $9 - \dfrac{144}{19} = \mathbf{\dfrac{27}{19}} \approx 1{,}42$.

</details>

### Exercice 4 — Covariance nulle sans indépendance

$X$ suit la loi uniforme sur $\{-1, 0, 1\}$ et $Y = X^2$.
1. Donnez la loi conjointe du couple $(X, Y)$.
2. Calculez $\mathrm{Cov}(X, Y)$.
3. Les variables sont-elles indépendantes ? Que montre cet exemple ?

<details><summary>Voir le corrigé</summary>

**1)** Trois cases sont non nulles : $P(-1, 1) = P(0, 0) = P(1, 1) = \dfrac{1}{3}$. Les autres sont nulles.

**2)** $E(X) = 0$ et $E(XY) = E(X^3) = \dfrac{-1 + 0 + 1}{3} = 0$. Donc $\mathrm{Cov}(X, Y) = \mathbf{0}$.

**3)** $P(X = 0, Y = 1) = 0$, alors que $P(X = 0)P(Y = 1) = \dfrac{1}{3} \times \dfrac{2}{3} \ne 0$. Elles **ne sont pas indépendantes** : $Y$ est même entièrement déterminée par $X$. Une covariance nulle signale seulement l'absence de liaison **affine**.

</details>

### Exercice 5 — Deux tickets de tombola

Une tombola d'école à Nador contient 5 tickets, dont 2 gagnants. Un élève tire deux tickets **sans remise**. $X_1$ vaut 1 si le premier ticket est gagnant, 0 sinon. $X_2$ est définie de même pour le second.
1. Donnez la loi conjointe de $(X_1, X_2)$.
2. Montrez que $X_1$ et $X_2$ ont la même loi.
3. Calculez la covariance et le coefficient de corrélation.
4. Déduisez-en $E(S)$ et $V(S)$ pour $S = X_1 + X_2$.

<details><summary>Voir le corrigé</summary>

**1)** $P(1, 1) = \dfrac{2}{5} \times \dfrac{1}{4} = \dfrac{1}{10}$ ; $P(1, 0) = \dfrac{2}{5} \times \dfrac{3}{4} = \dfrac{3}{10}$ ; $P(0, 1) = \dfrac{3}{5} \times \dfrac{2}{4} = \dfrac{3}{10}$ ; $P(0, 0) = \dfrac{3}{5} \times \dfrac{2}{4} = \dfrac{3}{10}$. La somme vaut 1.

**2)** $P(X_1 = 1) = \dfrac{1 + 3}{10} = \dfrac{2}{5}$ et $P(X_2 = 1) = \dfrac{1 + 3}{10} = \dfrac{2}{5}$ : **même loi** $\mathcal{B}\left(\frac{2}{5}\right)$.

**3)** $E(X_1X_2) = \dfrac{1}{10}$, donc $\mathrm{Cov} = 0{,}10 - 0{,}16 = \mathbf{-0{,}06}$. Chaque variance vaut $0{,}4 \times 0{,}6 = 0{,}24$, donc $\rho = \dfrac{-0{,}06}{0{,}24} = \mathbf{-0{,}25}$. Gagner au premier tirage diminue les chances au second.

**4)** $E(S) = 0{,}4 + 0{,}4 = \mathbf{0{,}8}$ et $V(S) = 0{,}24 + 0{,}24 - 0{,}12 = \mathbf{0{,}36}$.

</details>

### Exercice 6 — Deux points de vente

Un opérateur contacte 5 clients à Rabat et 3 à Témara. Chacun accepte une offre avec la probabilité 0,2, indépendamment des autres. $X$ et $Y$ sont les nombres d'acceptations dans les deux villes.
1. Donnez les lois de $X$, de $Y$ et de $S = X + Y$.
2. Calculez $P(S = 0)$ et $P(S = 1)$.
3. Une seule offre a été acceptée. Quelle est la probabilité qu'elle vienne de Rabat ?

<details><summary>Voir le corrigé</summary>

**1)** $X \sim \mathcal{B}(5 ; 0{,}2)$ et $Y \sim \mathcal{B}(3 ; 0{,}2)$. Elles sont indépendantes et ont le même paramètre $p$, donc $\mathbf{S \sim \mathcal{B}(8 ; 0{,}2)}$.

**2)** $P(S = 0) = 0{,}8^8 \approx \mathbf{0{,}168}$ et $P(S = 1) = 8 \times 0{,}2 \times 0{,}8^7 \approx \mathbf{0{,}336}$.

**3)** $P_{(S = 1)}(X = 1) = \dfrac{P(X = 1)P(Y = 0)}{P(S = 1)} = \dfrac{5 \times 0{,}2 \times 0{,}8^4 \times 0{,}8^3}{8 \times 0{,}2 \times 0{,}8^7} = \mathbf{\dfrac{5}{8}}$. C'est la part des clients contactés à Rabat.

</details>
`,
    qcm: [
      { q: "La somme de toutes les cases d'une loi conjointe vaut :", choix: ["0", "E(X) + E(Y)", "1", "Le nombre de cases"], bonne: 2, explication: "Les événements (X = xᵢ, Y = yⱼ) forment un système complet." },
      { q: "La loi marginale de X s'obtient :", choix: ["En additionnant sur les valeurs de Y", "En multipliant les cases", "En divisant par P(Y = y)", "En dérivant"], bonne: 0, explication: "C'est la formule des probabilités totales." },
      { q: "Une case du tableau est nulle alors que ses deux marges ne le sont pas. Alors X et Y :", choix: ["Sont indépendantes", "Ne sont pas indépendantes", "Ont une covariance nulle", "Ont la même loi"], bonne: 1, explication: "Le produit des marges est non nul, donc différent de la case." },
      { q: "La covariance de X et Y est égale à :", choix: ["E(X)E(Y) − E(XY)", "V(X) + V(Y)", "E(XY)", "E(XY) − E(X)E(Y)"], bonne: 3, explication: "Pour Y = X, on retrouve la variance." },
      { q: "Si Cov(X, Y) = 0, alors :", choix: ["X et Y sont indépendantes", "X = Y", "On ne peut pas conclure à l'indépendance", "X est constante"], bonne: 2, explication: "L'exemple Y = X², avec X uniforme sur {−1, 0, 1}, le montre." },
      { q: "Le coefficient de corrélation est toujours :", choix: ["Compris entre −1 et 1", "Positif", "Supérieur à la covariance", "Entier"], bonne: 0, explication: "C'est une conséquence de l'inégalité de Cauchy-Schwarz." },
      { q: "V(X) = 2, V(Y) = 3 et Cov(X, Y) = −1. Alors V(X + Y) vaut :", choix: ["5", "3", "4", "7"], bonne: 1, explication: "2 + 3 + 2 × (−1) = 3." },
      { q: "L'égalité E(X + Y) = E(X) + E(Y) est vraie :", choix: ["Seulement si X et Y sont indépendantes", "Seulement si la covariance est nulle", "Toujours", "Jamais"], bonne: 2, explication: "L'espérance est linéaire." },
      { q: "X suit B(4 ; 0,3) et Y suit B(6 ; 0,3), indépendantes. X + Y suit :", choix: ["B(10 ; 0,6)", "B(24 ; 0,3)", "B(10 ; 0,09)", "B(10 ; 0,3)"], bonne: 3, explication: "On additionne les nombres d'épreuves, avec le même p." },
      { q: "Pour trouver la loi du maximum de X et Y, on part de l'événement :", choix: ["(max ≤ k) = (X ≤ k) ∩ (Y ≤ k)", "(max ≤ k) = (X ≤ k) ∪ (Y ≤ k)", "(max = k) = (X = k)", "(max > k) = (X > k) ∩ (Y > k)"], bonne: 0, explication: "Le plus grand est au plus k si les deux le sont." },
      { q: "P(X = 1) = 0,6 et P(X = 1, Y = 2) = 0,3. La probabilité de Y = 2 sachant X = 1 est :", choix: ["0,18", "0,5", "0,9", "2"], bonne: 1, explication: "0,3 / 0,6 = 0,5." },
      { q: "Cov(2X + 5, Y) est égale à :", choix: ["2 Cov(X, Y) + 5", "4 Cov(X, Y)", "2 Cov(X, Y)", "Cov(X, Y)"], bonne: 2, explication: "La constante disparaît et le coefficient sort." },
    ],
  },

  3: {
    titre: "Lois discrètes infinies : géométrique et Poisson",
    description: "Loi géométrique, absence de mémoire, loi de Poisson, somme et approximation d'une binomiale, avec Python : cours ECT et 6 exercices corrigés.",
    resume: md`
## L'essentiel — Lois géométrique et de Poisson

- Loi infinie : $p_k \ge 0$ et $\sum p_k = 1$ (série convergente).
- $\sum_{k \ge 0}q^k = \dfrac{1}{1 - q}$ et $\sum_{k \ge 1}kq^{k-1} = \dfrac{1}{(1 - q)^2}$ pour $\lvert q\rvert < 1$.
- Géométrique $\mathcal{G}(p)$ : rang du premier succès, $P(X = k) = (1 - p)^{k-1}p$ pour $k \ge 1$.
- $E(X) = \dfrac{1}{p}$ et $V(X) = \dfrac{1 - p}{p^2}$.
- $P(X > n) = (1 - p)^n$ ; la loi géométrique est sans mémoire.
- Poisson $\mathcal{P}(\lambda)$ : $P(X = k) = e^{-\lambda}\dfrac{\lambda^k}{k!}$ pour $k \ge 0$ ; $E(X) = V(X) = \lambda$.
- $P(X = k + 1) = \dfrac{\lambda}{k + 1}P(X = k)$.
- Somme de lois de Poisson **indépendantes** : on additionne les paramètres.
- $\mathcal{B}(n, p) \approx \mathcal{P}(np)$ si $n \ge 30$, $p \le 0{,}1$ et $np \le 15$.
- Le paramètre $\lambda$ est proportionnel à la durée étudiée.
`,
    exercices: md`
### Exercice 2 — Attendre le premier six

On lance un dé équilibré jusqu'à obtenir un 6. $X$ est le nombre de lancers effectués.
1. Donnez la loi de $X$ et son espérance.
2. Calculez $P(X = 3)$ et $P(X \le 4)$.
3. Combien de lancers faut-il prévoir pour obtenir au moins un 6 avec une probabilité supérieure ou égale à 0,9 ?

<details><summary>Voir le corrigé</summary>

**1)** Rang du premier succès dans des épreuves identiques et indépendantes : $\mathbf{X \sim \mathcal{G}\left(\frac{1}{6}\right)}$ et $E(X) = \mathbf{6}$.

**2)** $P(X = 3) = \left(\dfrac{5}{6}\right)^2 \times \dfrac{1}{6} = \mathbf{\dfrac{25}{216}} \approx 0{,}116$. $P(X \le 4) = 1 - \left(\dfrac{5}{6}\right)^4 \approx \mathbf{0{,}518}$.

**3)** $1 - \left(\dfrac{5}{6}\right)^n \ge 0{,}9 \iff n \ge \dfrac{\ln 0{,}1}{\ln(5/6)} \approx 12{,}6$. Il faut **13 lancers**.

</details>

### Exercice 3 — Erreurs dans des dossiers

Un service de Laâyoune traite 200 dossiers. Chacun contient une erreur avec la probabilité 0,01, indépendamment des autres (chiffres d'illustration). $X$ est le nombre de dossiers erronés.
1. Donnez la loi exacte de $X$.
2. Par quelle loi peut-on l'approcher ? Vérifiez les conditions.
3. Calculez, avec cette approximation, $P(X = 0)$ et $P(X \ge 2)$.

<details><summary>Voir le corrigé</summary>

**1)** $\mathbf{X \sim \mathcal{B}(200 ; 0{,}01)}$ : 200 épreuves identiques et indépendantes.

**2)** $n = 200 \ge 30$, $p = 0{,}01 \le 0{,}1$ et $np = 2 \le 15$. On approche par la loi $\mathbf{\mathcal{P}(2)}$.

**3)** $P(X = 0) \approx e^{-2} \approx \mathbf{0{,}135}$. $P(X \ge 2) = 1 - e^{-2}(1 + 2) = 1 - 3e^{-2} \approx \mathbf{0{,}594}$.

</details>

### Exercice 4 — Deux guichets

À la gare routière d'Agadir, le guichet A reçoit en moyenne 2 clients par minute et le guichet B en moyenne 3. Les arrivées suivent des lois de Poisson indépendantes. $S$ est le nombre total de clients en une minute.
1. Quelle est la loi de $S$ ?
2. Calculez $P(S \le 1)$ et $P(S = 4)$.
3. Quatre clients sont arrivés. Quelle est la probabilité qu'un seul soit allé au guichet A ?

<details><summary>Voir le corrigé</summary>

**1)** Somme de deux lois de Poisson indépendantes : $\mathbf{S \sim \mathcal{P}(5)}$.

**2)** $P(S \le 1) = e^{-5}(1 + 5) = 6e^{-5} \approx \mathbf{0{,}040}$. $P(S = 4) = e^{-5}\dfrac{5^4}{4!} = \dfrac{625}{24}e^{-5} \approx \mathbf{0{,}175}$.

**3)** $P_{(S = 4)}(A = 1) = \dfrac{P(A = 1)P(B = 3)}{P(S = 4)} = \dfrac{2e^{-2} \times \frac{27}{6}e^{-3}}{\frac{625}{24}e^{-5}} = \dfrac{9 \times 24}{625} = \mathbf{\dfrac{216}{625}} \approx 0{,}346$. On retrouve la loi binomiale $\mathcal{B}\left(4, \frac{2}{5}\right)$ : $4 \times \frac{2}{5} \times \left(\frac{3}{5}\right)^3 = \frac{216}{625}$.

</details>

### Exercice 5 — Une loi à reconnaître

$X$ est à valeurs dans $\mathbb{N}$ et $P(X = k) = c\left(\dfrac{1}{3}\right)^k$ pour tout $k \ge 0$.
1. Déterminez $c$.
2. On pose $Y = X + 1$. Quelle est la loi de $Y$ ?
3. Déduisez-en $E(X)$ et $V(X)$.
4. Calculez la probabilité que $X$ soit pair.

<details><summary>Voir le corrigé</summary>

**1)** $c \times \dfrac{1}{1 - 1/3} = \dfrac{3c}{2} = 1$, donc $\mathbf{c = \dfrac{2}{3}}$.

**2)** $Y$ prend les valeurs 1, 2, 3… et $P(Y = k) = P(X = k - 1) = \dfrac{2}{3}\left(\dfrac{1}{3}\right)^{k-1}$ : $\mathbf{Y \sim \mathcal{G}\left(\frac{2}{3}\right)}$.

**3)** $E(X) = E(Y) - 1 = \dfrac{3}{2} - 1 = \mathbf{\dfrac{1}{2}}$. $V(X) = V(Y) = \dfrac{1/3}{4/9} = \mathbf{\dfrac{3}{4}}$.

**4)** $\displaystyle\sum_{j=0}^{+\infty}\frac{2}{3}\left(\frac{1}{9}\right)^j = \frac{2}{3} \times \frac{9}{8} = \mathbf{\frac{3}{4}}$.

</details>

### Exercice 6 — Quel stock prévoir ?

La demande hebdomadaire $D$ d'un médicament dans une pharmacie de Béni Mellal suit la loi $\mathcal{P}(4)$ (modèle d'illustration). On donne $e^{-4} \approx 0{,}0183$.
1. Calculez $P(D \le 2)$.
2. On cherche le plus petit stock $s$ tel que $P(D \le s) \ge 0{,}95$. Les probabilités cumulées sont : $P(D \le 6) \approx 0{,}889$ ; $P(D \le 7) \approx 0{,}949$ ; $P(D \le 8) \approx 0{,}979$. Concluez.
3. Écrivez un programme Python qui trouve $s$ pour $\lambda$ et un niveau donnés.

<details><summary>Voir le corrigé</summary>

**1)** $P(D \le 2) = e^{-4}\left(1 + 4 + \dfrac{16}{2}\right) = 13e^{-4} \approx \mathbf{0{,}238}$.

**2)** Avec 7 boîtes, le niveau est 0,949, juste en dessous de 0,95. Il faut donc $\mathbf{s = 8}$ boîtes. Le risque de rupture n'est alors que de 2,1 %.

**3)** On utilise la relation $P(D = k + 1) = \dfrac{\lambda}{k + 1}P(D = k)$.

~~~python
import numpy as np

def stock(lam, niveau):
    k = 0
    p = np.exp(-lam)      # P(D = 0)
    cumul = p
    while cumul < niveau:
        k = k + 1
        p = p * lam / k   # P(D = k)
        cumul = cumul + p
    return k

print(stock(4, 0.95))     # affiche 8
~~~

</details>
`,
    qcm: [
      { q: "Le rang du premier succès dans des épreuves indépendantes suit une loi :", choix: ["Binomiale", "Géométrique", "De Poisson", "Uniforme"], bonne: 1, explication: "On compte les épreuves jusqu'au premier succès." },
      { q: "X suit la loi géométrique de paramètre 0,2. Son espérance vaut :", choix: ["0,2", "0,8", "4", "5"], bonne: 3, explication: "1/p = 5." },
      { q: "Si X suit G(p), alors P(X > n) vaut :", choix: ["(1 − p)ⁿ", "pⁿ", "1 − pⁿ", "(1 − p)ⁿ⁻¹ p"], bonne: 0, explication: "Les n premières épreuves sont des échecs." },
      { q: "La propriété d'absence de mémoire signifie que :", choix: ["La variance est nulle", "La loi change à chaque épreuve", "L'attente passée ne modifie pas l'attente restante", "Le succès est certain"], bonne: 2, explication: "P sachant X > n de (X > n + m) = P(X > m)." },
      { q: "X suit la loi de Poisson de paramètre 3. Alors P(X = 0) vaut :", choix: ["0", "e⁻³", "3e⁻³", "1/3"], bonne: 1, explication: "3⁰/0! = 1." },
      { q: "Pour une loi de Poisson, l'espérance et la variance sont :", choix: ["Égales", "Opposées", "Inverses", "Toujours entières"], bonne: 0, explication: "Elles valent toutes deux λ." },
      { q: "X suit P(2) et Y suit P(5), indépendantes. X + Y suit :", choix: ["P(10)", "P(3,5)", "P(7)", "Une loi binomiale"], bonne: 2, explication: "On additionne les paramètres." },
      { q: "On peut approcher B(100 ; 0,03) par :", choix: ["P(0,03)", "P(100)", "G(0,03)", "P(3)"], bonne: 3, explication: "np = 3, avec n grand et p petit." },
      { q: "Un standard reçoit en moyenne 2 appels par minute. Pour 5 minutes, λ vaut :", choix: ["2", "10", "2,5", "0,4"], bonne: 1, explication: "Le paramètre est proportionnel à la durée." },
      { q: "La somme des qᵏ pour k ≥ 0, avec |q| < 1, vaut :", choix: ["1/(1 − q)", "q/(1 − q)", "1/(1 − q)²", "1 − q"], bonne: 0, explication: "Série géométrique ; q/(1 − q) correspond au départ à k = 1." },
      { q: "Pour X de loi P(λ), P(X ≥ 2) est égale à :", choix: ["1 − e^(−λ)", "e^(−λ)λ²/2", "1 − e^(−λ)(1 + λ)", "e^(−λ)(1 + λ)"], bonne: 2, explication: "On retire P(X = 0) et P(X = 1)." },
      { q: "La plus petite valeur prise par une variable de loi géométrique est :", choix: ["0", "1", "p", "−1"], bonne: 1, explication: "Il faut au moins une épreuve pour obtenir un succès." },
    ],
  },

  4: {
    titre: "Variables à densité : uniforme, exponentielle, normale",
    description: "Densité, fonction de répartition, espérance et variance, lois uniforme, exponentielle et normale, table de Φ : cours ECT et 6 exercices corrigés.",
    resume: md`
## L'essentiel — Variables à densité

- Densité : $f \ge 0$, continue sauf en un nombre fini de points, d'intégrale 1 sur $\mathbb{R}$.
- $P(a \le X \le b) = \displaystyle\int_a^bf(t)\,dt$ et $P(X = a) = 0$.
- $F(x) = P(X \le x)$ ; $F' = f$ là où $f$ est continue ; $P(X > a) = 1 - F(a)$.
- $E(X) = \displaystyle\int tf(t)\,dt$ et $V(X) = E(X^2) - E(X)^2$, si les intégrales convergent.
- Uniforme sur $[a, b]$ : $E = \dfrac{a + b}{2}$ et $V = \dfrac{(b - a)^2}{12}$.
- Exponentielle $\mathcal{E}(\lambda)$ : $P(X > x) = e^{-\lambda x}$, $E = \dfrac{1}{\lambda}$, $V = \dfrac{1}{\lambda^2}$, sans mémoire.
- Normale $\mathcal{N}(m, \sigma^2)$ : centrer et réduire, $X^* = \dfrac{X - m}{\sigma}$.
- $\Phi(-x) = 1 - \Phi(x)$ et $P(-x \le X^* \le x) = 2\Phi(x) - 1$.
- Valeurs à retenir : $\Phi(1) \approx 0{,}841$ ; $\Phi(1{,}645) \approx 0{,}95$ ; $\Phi(1{,}96) \approx 0{,}975$.
- Loi de $g(X)$ : écrire la fonction de répartition, puis dériver.
`,
    exercices: md`
### Exercice 2 — Trouver la constante

Soit $f(x) = kx(2 - x)$ si $0 \le x \le 2$ et $f(x) = 0$ sinon.
1. Déterminez $k$ pour que $f$ soit une densité.
2. Déterminez la fonction de répartition $F$ et calculez $P(X \le 1)$ et $P(X \le 0{,}5)$.
3. Calculez $E(X)$ et $V(X)$.

<details><summary>Voir le corrigé</summary>

**1)** $\displaystyle\int_0^2(2x - x^2)\,dx = \left[x^2 - \frac{x^3}{3}\right]_0^2 = 4 - \frac{8}{3} = \frac{4}{3}$, donc $\mathbf{k = \dfrac{3}{4}}$. La fonction est alors positive sur $[0, 2]$ et continue sur $\mathbb{R}$.

**2)** $F(x) = 0$ si $x < 0$, $\mathbf{F(x) = \dfrac{3x^2 - x^3}{4}}$ si $0 \le x \le 2$, et $F(x) = 1$ si $x > 2$. $P(X \le 1) = \dfrac{2}{4} = \mathbf{0{,}5}$ et $P(X \le 0{,}5) = \dfrac{0{,}75 - 0{,}125}{4} = \mathbf{0{,}15625}$.

**3)** $E(X) = \dfrac{3}{4}\displaystyle\int_0^2(2x^2 - x^3)\,dx = \frac{3}{4}\left(\frac{16}{3} - 4\right) = \mathbf{1}$ (la densité est symétrique autour de 1). $E(X^2) = \dfrac{3}{4}\left(8 - \dfrac{32}{5}\right) = \dfrac{6}{5}$, donc $V(X) = \mathbf{\dfrac{1}{5}}$.

</details>

### Exercice 3 — Attendre le tramway

À une station de Casablanca, un tramway passe toutes les 12 minutes. Une voyageuse arrive au hasard. Son temps d'attente $T$, en minutes, suit la loi uniforme sur $[0, 12]$.
1. Donnez $E(T)$ et $V(T)$.
2. Calculez la probabilité d'attendre plus de 8 minutes.
3. Elle attend déjà depuis 5 minutes. Quelle est la probabilité que l'attente totale dépasse 8 minutes ? La loi est-elle sans mémoire ?

<details><summary>Voir le corrigé</summary>

**1)** $E(T) = \mathbf{6}$ minutes et $V(T) = \dfrac{144}{12} = \mathbf{12}$.

**2)** $P(T > 8) = \dfrac{12 - 8}{12} = \mathbf{\dfrac{1}{3}}$.

**3)** $P_{(T > 5)}(T > 8) = \dfrac{4/12}{7/12} = \mathbf{\dfrac{4}{7}} \approx 0{,}571$. Si la loi était sans mémoire, on trouverait $P(T > 3) = \dfrac{9}{12} = 0{,}75$. La loi uniforme **a donc une mémoire** : plus on a attendu, plus le tramway est proche.

</details>

### Exercice 4 — Garantie d'un appareil

La durée de vie $T$, en années, d'un chauffe-eau solaire vendu à Ouarzazate suit une loi exponentielle de moyenne 5 ans (modèle d'illustration).
1. Donnez $\lambda$, puis calculez $P(T > 5)$.
2. L'appareil a déjà fonctionné 5 ans. Quelle est la probabilité qu'il dépasse 8 ans ?
3. Calculez la médiane de $T$.
4. Quelle durée de garantie le vendeur doit-il proposer pour que 10 % au plus des appareils tombent en panne pendant la garantie ?

<details><summary>Voir le corrigé</summary>

**1)** $\lambda = \dfrac{1}{5} = \mathbf{0{,}2}$ et $P(T > 5) = e^{-1} \approx \mathbf{0{,}368}$.

**2)** La loi est sans mémoire : $P_{(T > 5)}(T > 8) = P(T > 3) = e^{-0{,}6} \approx \mathbf{0{,}549}$.

**3)** $e^{-0{,}2m} = 0{,}5$ donne $m = 5\ln 2 \approx \mathbf{3{,}47}$ ans. La moitié des appareils tombe en panne avant 3 ans et demi, alors que la moyenne est de 5 ans.

**4)** $1 - e^{-0{,}2t} \le 0{,}1 \iff t \le -5\ln 0{,}9 \approx 0{,}527$. La garantie doit être d'environ **6 mois** au plus.

</details>

### Exercice 5 — Régler une machine

Une machine d'une usine de Berrechid remplit des paquets de café. Le poids $X$, en grammes, suit la loi $\mathcal{N}(250 ; 5^2)$ (chiffres d'illustration).
1. Calculez $P(245 \le X \le 255)$ et $P(X < 240)$.
2. On veut que 2,5 % au plus des paquets pèsent moins de 245 g. Sur quelle moyenne $m$ faut-il régler la machine, avec le même écart-type ?
3. Avec $m = 250$, quel écart-type faudrait-il pour obtenir le même résultat ?

<details><summary>Voir le corrigé</summary>

**1)** On centre et on réduit. $P(245 \le X \le 255) = 2\Phi(1) - 1 \approx \mathbf{0{,}683}$. $P(X < 240) = \Phi(-2) = 1 - \Phi(2) \approx \mathbf{0{,}023}$.

**2)** $\Phi\left(\dfrac{245 - m}{5}\right) = 0{,}025$, donc $\dfrac{245 - m}{5} = -1{,}96$ et $m = 245 + 9{,}8 = \mathbf{254{,}8}$ g.

**3)** $\dfrac{245 - 250}{\sigma} = -1{,}96$, donc $\sigma = \dfrac{5}{1{,}96} \approx \mathbf{2{,}55}$ g. Une machine plus précise évite de donner 4,8 g de café de trop par paquet.

</details>

### Exercice 6 — De la loi exponentielle à la loi géométrique

$X$ suit la loi exponentielle de paramètre $\lambda = 0{,}5$. On pose $Y = 1 + \lfloor X\rfloor$, où $\lfloor X\rfloor$ est la partie entière de $X$.
1. Quelles sont les valeurs prises par $Y$ ?
2. Montrez que, pour $k \ge 1$, $P(Y = k) = P(k - 1 \le X < k)$, puis calculez cette probabilité.
3. Reconnaissez la loi de $Y$ et donnez son espérance.
4. *Application* : un parking de Tanger facture 6 DH par heure commencée, et la durée de stationnement, en heures, suit la loi de $X$. Quelle est la recette moyenne par voiture ?

<details><summary>Voir le corrigé</summary>

**1)** $X \ge 0$, donc $\lfloor X\rfloor \in \mathbb{N}$ et $Y$ prend les valeurs $\mathbf{1, 2, 3\dots}$

**2)** $Y = k \iff \lfloor X\rfloor = k - 1 \iff k - 1 \le X < k$. Donc $P(Y = k) = e^{-0{,}5(k-1)} - e^{-0{,}5k} = \mathbf{\left(e^{-0{,}5}\right)^{k-1}\left(1 - e^{-0{,}5}\right)}$.

**3)** $Y$ suit la **loi géométrique** de paramètre $p = 1 - e^{-0{,}5} \approx 0{,}393$. $E(Y) = \dfrac{1}{1 - e^{-0{,}5}} \approx \mathbf{2{,}54}$.

**4)** $Y$ est le nombre d'heures commencées. La recette moyenne est $6E(Y) \approx \mathbf{15{,}25}$ DH, alors que la durée moyenne n'est que de 2 heures.

</details>
`,
    qcm: [
      { q: "Une densité de probabilité doit vérifier :", choix: ["f(x) ≤ 1 pour tout x", "f positive et d'intégrale 1", "f croissante", "f(0) = 0"], bonne: 1, explication: "Une densité peut dépasser 1 ; c'est son aire totale qui vaut 1." },
      { q: "Si X est une variable à densité, P(X = 3) vaut :", choix: ["f(3)", "F(3)", "0", "1/3"], bonne: 2, explication: "L'intégrale de 3 à 3 est nulle." },
      { q: "Le lien entre densité et fonction de répartition est :", choix: ["F′ = f là où f est continue", "f′ = F", "F = 1 − f", "F = f²"], bonne: 0, explication: "F est l'intégrale de f de −∞ à x." },
      { q: "X est uniforme sur [2, 8]. P(X > 5) vaut :", choix: ["5/8", "3/8", "1/3", "1/2"], bonne: 3, explication: "(8 − 5)/(8 − 2) = 1/2." },
      { q: "La variance d'une loi uniforme sur [0, 6] est :", choix: ["36", "3", "6", "9"], bonne: 1, explication: "6²/12 = 3." },
      { q: "X suit une loi exponentielle de moyenne 4. Son paramètre λ vaut :", choix: ["0,25", "4", "16", "0,5"], bonne: 0, explication: "E(X) = 1/λ." },
      { q: "X suit E(λ). Alors P(X > x), pour x ≥ 0, vaut :", choix: ["1 − e^(−λx)", "λe^(−λx)", "e^(−λx)", "e^(λx)"], bonne: 2, explication: "C'est 1 − F(x)." },
      { q: "X suit N(100 ; 16). L'écart-type de X est :", choix: ["16", "4", "256", "10"], bonne: 1, explication: "16 est la variance." },
      { q: "Φ(−1) est égal à :", choix: ["−Φ(1)", "Φ(1)", "0", "1 − Φ(1)"], bonne: 3, explication: "La densité est symétrique par rapport à 0." },
      { q: "Pour X de loi N(m, σ²), la variable qui suit N(0, 1) est :", choix: ["(X − m)/σ", "(X − m)/σ²", "X/σ", "X − m"], bonne: 0, explication: "On centre, puis on divise par l'écart-type." },
      { q: "X et Y sont normales, indépendantes, d'écarts-types 3 et 4. L'écart-type de X + Y est :", choix: ["7", "25", "5", "12"], bonne: 2, explication: "Les variances s'ajoutent : 9 + 16 = 25, puis racine carrée." },
      { q: "Pour trouver la loi de Y = X², on commence par :", choix: ["Élever la densité au carré", "Écrire P(Y ≤ y) en fonction de X", "Calculer E(X)", "Remplacer x par x² dans f"], bonne: 1, explication: "On passe par la fonction de répartition, puis on dérive." },
    ],
  },

  5: {
    titre: "Convergence, approximation et estimation",
    description: "Markov, Bienaymé-Tchebychev, loi faible, théorème limite central, estimateur sans biais, intervalle de confiance : cours ECT et 6 exercices corrigés.",
    resume: md`
## L'essentiel — Convergence et estimation

- Markov ($X \ge 0$) : $P(X \ge a) \le \dfrac{E(X)}{a}$.
- Bienaymé-Tchebychev : $P(\lvert X - E(X)\rvert \ge \varepsilon) \le \dfrac{V(X)}{\varepsilon^2}$.
- Moyenne d'un échantillon : $E(\overline{X}_n) = m$ et $V(\overline{X}_n) = \dfrac{\sigma^2}{n}$.
- Loi faible des grands nombres : la moyenne (ou la fréquence) se rapproche de $m$ (ou de $p$).
- Théorème limite central : $\dfrac{\overline{X}_n - m}{\sigma/\sqrt{n}}$ suit à peu près $\mathcal{N}(0, 1)$ pour $n$ grand.
- $\mathcal{B}(n, p) \approx \mathcal{N}(np, np(1 - p))$ si $n \ge 30$, $np \ge 5$ et $n(1 - p) \ge 5$ ; correction de continuité de 0,5.
- Sans biais : $E(T_n) = \theta$ ; risque quadratique = variance + biais au carré.
- Entre deux estimateurs sans biais, choisir la plus petite variance.
- Intervalle à 95 % pour $p$ : $f \pm 1{,}96\sqrt{\dfrac{f(1 - f)}{n}}$.
- Intervalle à 95 % pour $m$ : $\overline{x} \pm 1{,}96\dfrac{\sigma}{\sqrt{n}}$.
- Marge $e$ garantie à 95 % : $n \ge \dfrac{1{,}96^2}{4e^2}$, arrondi vers le haut.
`,
    exercices: md`
### Exercice 2 — Deux majorations

La dépense $X$ d'un client dans une librairie de Tétouan est positive, de moyenne 200 DH et d'écart-type 20 DH (chiffres d'illustration).
1. Majorez $P(X \ge 300)$ avec l'inégalité de Markov.
2. Majorez $P(\lvert X - 200\rvert \ge 50)$ avec l'inégalité de Bienaymé-Tchebychev.
3. Améliorez la majoration de la question 1 avec cette seconde inégalité.

<details><summary>Voir le corrigé</summary>

**1)** $X \ge 0$, donc $P(X \ge 300) \le \dfrac{200}{300} = \mathbf{\dfrac{2}{3}}$.

**2)** $V(X) = 400$, donc la probabilité est au plus $\dfrac{400}{2500} = \mathbf{0{,}16}$.

**3)** $(X \ge 300) \subset (\lvert X - 200\rvert \ge 100)$, donc $P(X \ge 300) \le \dfrac{400}{10\,000} = \mathbf{0{,}04}$. La seconde inégalité utilise la variance : elle est ici bien plus précise.

</details>

### Exercice 3 — Combien de lancers ?

On lance $n$ fois un dé équilibré et $F_n$ est la fréquence du 6.
1. Donnez $E(F_n)$ et $V(F_n)$.
2. Avec l'inégalité de Bienaymé-Tchebychev, trouvez $n$ pour que $P\left(\left\lvert F_n - \frac{1}{6}\right\rvert < 0{,}02\right) \ge 0{,}95$.
3. Refaites le calcul avec le théorème limite central. Comparez.

<details><summary>Voir le corrigé</summary>

**1)** $nF_n \sim \mathcal{B}\left(n, \frac{1}{6}\right)$, donc $E(F_n) = \mathbf{\dfrac{1}{6}}$ et $V(F_n) = \mathbf{\dfrac{5}{36n}}$.

**2)** Il suffit que $\dfrac{5}{36n \times 0{,}0004} \le 0{,}05$, soit $n \ge \dfrac{5}{0{,}00072} \approx 6\,944{,}4$. On prend $\mathbf{n = 6\,945}$.

**3)** On veut $1{,}96\sqrt{\dfrac{5}{36n}} \le 0{,}02$, soit $n \ge \left(\dfrac{1{,}96}{0{,}02}\right)^2 \times \dfrac{5}{36} = 9\,604 \times \dfrac{5}{36} \approx 1\,333{,}9$. On prend $\mathbf{n = 1\,334}$. L'approximation normale demande environ cinq fois moins de lancers, car elle utilise la forme de la loi.

</details>

### Exercice 4 — Comparer des estimateurs

**Partie A.** $X_1$ et $X_2$ sont indépendantes, de même espérance $m$ et de même variance $\sigma^2 > 0$. On pose $T = \dfrac{X_1 + X_2}{2}$ et $U = \dfrac{X_1 + 2X_2}{3}$.
1. Montrez que $T$ et $U$ sont des estimateurs sans biais de $m$.
2. Lequel est préférable ?

**Partie B.** $(X_1, \dots, X_n)$ est un échantillon de la loi uniforme sur $[0, \theta]$, avec $\theta > 0$ inconnu.

3. Montrez que $W_n = 2\overline{X}_n$ est un estimateur sans biais de $\theta$ et calculez sa variance.
4. Montrez que $P(\lvert W_n - \theta\rvert \ge \varepsilon) \to 0$ pour tout $\varepsilon > 0$.

<details><summary>Voir le corrigé</summary>

**1)** $E(T) = \dfrac{m + m}{2} = m$ et $E(U) = \dfrac{m + 2m}{3} = m$ : **tous deux sans biais**.

**2)** $V(T) = \dfrac{\sigma^2 + \sigma^2}{4} = \dfrac{\sigma^2}{2}$ et $V(U) = \dfrac{\sigma^2 + 4\sigma^2}{9} = \dfrac{5\sigma^2}{9}$. Comme $\frac{1}{2} < \frac{5}{9}$, on préfère $\mathbf{T}$.

**3)** $E(\overline{X}_n) = \dfrac{\theta}{2}$, donc $E(W_n) = \theta$ : **sans biais**. $V(W_n) = 4 \times \dfrac{\theta^2}{12n} = \mathbf{\dfrac{\theta^2}{3n}}$.

**4)** D'après Bienaymé-Tchebychev, $0 \le P(\lvert W_n - \theta\rvert \ge \varepsilon) \le \dfrac{\theta^2}{3n\varepsilon^2}$, qui tend vers 0. **Par encadrement, la probabilité tend vers 0** : l'estimateur est convergent.

</details>

### Exercice 5 — La surréservation d'un vol

Une compagnie vend 210 billets pour un vol Casablanca–Dakhla de 205 places. Chaque passager se présente avec la probabilité 0,95, indépendamment des autres (chiffres d'illustration). $X$ est le nombre de passagers présents.
1. Donnez la loi de $X$, son espérance et son écart-type.
2. Vérifiez les conditions de l'approximation par une loi normale.
3. Estimez la probabilité qu'il manque des places. On donne $\Phi(1{,}90) \approx 0{,}971$.
4. Le calcul exact donne environ 0,019. Que peut-on dire de l'approximation ?

<details><summary>Voir le corrigé</summary>

**1)** $\mathbf{X \sim \mathcal{B}(210 ; 0{,}95)}$, $E(X) = \mathbf{199{,}5}$, $V(X) = 9{,}975$ et $\sigma(X) \approx \mathbf{3{,}16}$.

**2)** $n = 210 \ge 30$, $np = 199{,}5 \ge 5$ et $n(1 - p) = 10{,}5 \ge 5$ : **les conditions sont vérifiées**.

**3)** Il manque des places si $X \ge 206$, soit $X > 205{,}5$ avec la correction de continuité. $P \approx 1 - \Phi\left(\dfrac{205{,}5 - 199{,}5}{3{,}16}\right) \approx 1 - \Phi(1{,}90) \approx \mathbf{0{,}029}$.

**4)** L'ordre de grandeur est bon (2 à 3 %), mais l'erreur relative est importante. $p$ est proche de 1, donc la loi binomiale est dissymétrique, et on calcule une probabilité **loin du centre**. Dans ce cas, l'approximation normale reste une indication.

</details>

### Exercice 6 — Panier moyen d'un site de vente

Un site marocain de vente en ligne relève 100 commandes. Le panier moyen est de 320 DH et l'écart-type est estimé à 75 DH (chiffres d'illustration).
1. Donnez un intervalle de confiance à 95 % pour le panier moyen.
2. Même question à 99 %. Commentez.
3. Combien de commandes faut-il relever pour une marge d'erreur de 10 DH au plus, au niveau 95 % ?

<details><summary>Voir le corrigé</summary>

**1)** L'écart-type de la moyenne est $\dfrac{75}{\sqrt{100}} = 7{,}5$ DH. La marge est $1{,}96 \times 7{,}5 = 14{,}7$ DH. L'intervalle est $\mathbf{[305{,}3 ; 334{,}7]}$ DH.

**2)** La marge devient $2{,}576 \times 7{,}5 \approx 19{,}3$ DH, donc $\mathbf{[300{,}7 ; 339{,}3]}$ DH. Plus on exige de confiance, **plus l'intervalle est large**.

**3)** $1{,}96 \times \dfrac{75}{\sqrt{n}} \le 10 \iff \sqrt{n} \ge 14{,}7 \iff n \ge 216{,}09$. Il faut **217 commandes**.

</details>
`,
    qcm: [
      { q: "L'inégalité de Markov s'applique à une variable :", choix: ["Quelconque", "À valeurs positives ayant une espérance", "De loi normale seulement", "De variance nulle"], bonne: 1, explication: "La positivité est indispensable." },
      { q: "E(X) = 50 et V(X) = 25. Bienaymé-Tchebychev majore P(|X − 50| ≥ 10) par :", choix: ["0,25", "0,5", "2,5", "0,025"], bonne: 0, explication: "25/10² = 0,25." },
      { q: "La variance de la moyenne d'un échantillon de taille n est :", choix: ["σ²", "nσ²", "σ²/n", "σ/n"], bonne: 2, explication: "Les variables sont indépendantes et l'on divise la somme par n." },
      { q: "Pour diviser par 3 l'écart-type de la moyenne, il faut multiplier n par :", choix: ["3", "6", "1,7", "9"], bonne: 3, explication: "L'écart-type est σ/√n." },
      { q: "La loi faible des grands nombres dit que la moyenne empirique :", choix: ["Est égale à m dès n = 30", "Se rapproche de m en probabilité", "Suit exactement une loi normale", "Augmente avec n"], bonne: 1, explication: "La probabilité d'un écart fixé tend vers 0." },
      { q: "Le théorème limite central permet d'approcher la loi de la moyenne par :", choix: ["Une loi normale", "Une loi de Poisson", "Une loi uniforme", "Une loi géométrique"], bonne: 0, explication: "Quelle que soit la loi de départ, si elle a une variance." },
      { q: "Un estimateur T de θ est sans biais si :", choix: ["V(T) = 0", "T = θ", "E(T) = θ", "E(T) = 0"], bonne: 2, explication: "Il donne la bonne valeur en moyenne." },
      { q: "Le risque quadratique d'un estimateur est égal à :", choix: ["Sa variance moins son biais", "Son biais", "Son écart-type", "Sa variance plus le carré de son biais"], bonne: 3, explication: "Pour un estimateur sans biais, il se réduit à la variance." },
      { q: "Au niveau de confiance 95 %, le coefficient lu dans la table est :", choix: ["0,95", "1,96", "1,645", "2,576"], bonne: 1, explication: "2Φ(1,96) − 1 ≈ 0,95." },
      { q: "Quand on passe de 95 % à 99 % de confiance, l'intervalle :", choix: ["S'élargit", "Se rétrécit", "Ne change pas", "Devient vide"], bonne: 0, explication: "Le coefficient passe de 1,96 à 2,576." },
      { q: "f = 0,5 et n = 100. La marge d'erreur à 95 % est environ :", choix: ["0,05", "0,01", "0,098", "0,196"], bonne: 2, explication: "1,96 × √(0,25/100) = 1,96 × 0,05 = 0,098." },
      { q: "On peut approcher B(100 ; 0,4) par la loi normale :", choix: ["N(40 ; 0,4)", "N(100 ; 40)", "N(0,4 ; 24)", "N(40 ; 24)"], bonne: 3, explication: "np = 40 et np(1 − p) = 24." },
    ],
  },
};

export default chapitres;
