// Probabilités (S3) — compléments par chapitre : description SEO, résumé, exercices 2 à 6, QCM.
// Cours refait le 2026-12-19 (programme du tronc commun national, polycopiés et TD de la FSJES Aïn Chock).
// Les chapitres 2 et 3 viennent de l'ancien module « Statistiques et Probabilités » (S2) ;
// échantillonnage, estimation et tests sont dans echantillonnage.js (module du S4).
const md = String.raw;

const chapitres = {
  1: {
    titre: "L'analyse combinatoire",
    description: "Dénombrement : principes additif et multiplicatif, p-listes, arrangements, permutations, combinaisons, triangle de Pascal et binôme de Newton, corrigés.",
    resume: md`
## L'essentiel — Analyse combinatoire

- **Principe additif** : cas disjoints, on additionne ; $|E \cup F| = |E| + |F| - |E \cap F|$.
- **Principe multiplicatif** : choix en étapes successives, on multiplie $n_1 \times n_2 \times \dots \times n_k$.
- **p-listes** (ordre, répétition) : $n^p$ ; tirage successif **avec remise**.
- **Arrangements** (ordre, sans répétition) : $A_n^p = n!/(n - p)!$ ; tirage successif **sans remise**.
- **Permutations** : $n!$ rangements de $n$ objets distincts ; avec objets identiques : $n!/(n_1!\,n_2!\cdots n_k!)$ ; $0! = 1$.
- **Combinaisons** (sans ordre, sans répétition) : $C_n^p = n!/(p!\,(n - p)!) = A_n^p / p!$ ; tirage **simultané**.
- Propriétés : $C_n^p = C_n^{n-p}$ ; Pascal $C_n^p = C_{n-1}^{p-1} + C_{n-1}^p$ ; $\sum_p C_n^p = 2^n$.
- **Binôme de Newton** : $(a + b)^n = \sum_k C_n^k\,a^k\,b^{n-k}$.
- Combinaisons avec répétition : $C_{n+p-1}^p$ (objets indiscernables répartis entre $n$ types).
- « Au moins un » : total moins « aucun » ; composition imposée : produit de combinaisons.
- Étapes successives : on multiplie ; cas disjoints : on additionne ; « au moins un » : on passe au complémentaire.
`,
    exercices: md`
### Exercice 2 — Loterie et probabilités

Une loterie consiste à cocher 6 numéros sur une grille de 49. Le tirage désigne 6 numéros gagnants, sans ordre.

1. Combien de grilles différentes peut-on remplir ?
2. Quelle est la probabilité de trouver les 6 bons numéros avec une seule grille ?
3. Quelle est la probabilité d'avoir exactement 3 bons numéros ?

<details><summary>Voir le corrigé</summary>

**1)** Une grille est un ensemble de 6 numéros parmi 49 : $C_{49}^6 = \mathbf{13\,983\,816}$ grilles.

**2)** Une seule grille est gagnante : $P = 1 / 13\,983\,816 \approx \mathbf{7{,}2 \times 10^{-8}}$, soit environ une chance sur 14 millions.

**3)** On choisit 3 numéros parmi les 6 gagnants et 3 parmi les 43 perdants :

$$P = \frac{C_6^3 \times C_{43}^3}{C_{49}^6} = \frac{20 \times 12\,341}{13\,983\,816} = \frac{246\,820}{13\,983\,816} \approx \mathbf{0{,}0177}$$

Environ une grille sur 57 obtient exactement 3 bons numéros.

</details>

### Exercice 3 — Un championnat de football

Un championnat national compte 16 clubs.

1. Chaque club rencontre chaque autre club une fois à domicile et une fois à l'extérieur. Combien de matchs se jouent dans la saison ?
2. Combien de matchs faudrait-il si chaque paire de clubs ne se rencontrait qu'une fois ?
3. Combien de podiums (champion, deuxième, troisième) sont possibles ?
4. En fin de saison, 10 joueurs sélectionnés sont répartis en trois ateliers de 5, 3 et 2 joueurs. Combien de répartitions sont possibles ?
5. Développez $(a + b)^5$ à l'aide du triangle de Pascal.

<details><summary>Voir le corrigé</summary>

**1)** Un match est un couple ordonné (club qui reçoit, club visiteur) de deux clubs distincts : $A_{16}^2 = 16 \times 15 = \mathbf{240}$ matchs.

**2)** Sans ordre : $C_{16}^2 = 240 / 2 = \mathbf{120}$ matchs.

**3)** L'ordre compte et un club ne peut occuper deux places : $A_{16}^3 = 16 \times 15 \times 14 = \mathbf{3\,360}$ podiums.

**4)** On choisit les 5 joueurs du premier atelier ($C_{10}^5 = 252$), puis les 3 du deuxième parmi les 5 restants ($C_5^3 = 10$) ; les 2 derniers forment le troisième : $252 \times 10 = \mathbf{2\,520}$, ce qui est bien $10!/(5!\,3!\,2!)$.

**5)** Ligne 5 du triangle : 1, 5, 10, 10, 5, 1.

$$(a + b)^5 = a^5 + 5a^4 b + 10a^3 b^2 + 10a^2 b^3 + 5a b^4 + b^5$$

</details>

### Exercice 4 — Codes d'accès

Le code d'accès d'un bâtiment de la FSJES Aïn Chock est formé de 2 lettres (parmi 26) suivies de 3 chiffres.
1. Combien de codes possibles ?
2. Combien de codes ont des chiffres tous différents ?
3. Combien de codes contiennent au moins une fois le chiffre 0 ?

<details><summary>Voir le corrigé</summary>

1. Principe multiplicatif (5 étapes, répétitions permises) : $26^2 \times 10^3 = 676 \times 1\,000 = $ **676 000 codes**.
2. Chiffres distincts : arrangement $A_{10}^3 = 10 \times 9 \times 8 = 720$, donc $676 \times 720 = $ **486 720 codes**.
3. Complémentaire : codes sans 0 : $676 \times 9^3 = 676 \times 729 = 492\,804$. Avec au moins un 0 : $676\,000 - 492\,804 = $ **183 196 codes**.

</details>

### Exercice 5 — Commission d'un conseil communal

Reprenez le conseil de 10 élus de la majorité et 6 de l'opposition. On forme une commission de 5 membres.
1. Combien de commissions possibles ?
2. Combien comprennent exactement 2 élus de l'opposition ?
3. Combien comprennent au moins un élu de l'opposition ?
4. On désigne en plus un président et un rapporteur parmi les 5 membres. Combien de commissions « avec fonctions » ?

<details><summary>Voir le corrigé</summary>

1. $C_{16}^5 = 4\,368$.
2. $C_6^2 \times C_{10}^3 = 15 \times 120 = $ **1 800**.
3. $C_{16}^5 - C_{10}^5 = 4\,368 - 252 = $ **4 116**.
4. Pour chaque commission, président et rapporteur forment un arrangement $A_5^2 = 20$ : $4\,368 \times 20 = $ **87 360**.

</details>

### Exercice 6 — Sujet d'examen : QCM à propositions multiples

Indiquez les propositions vraies et justifiez.
1. Un ensemble de $n$ éléments possède $2^n$ parties.
2. $C_n^p = C_n^{n-p}$.
3. Le nombre d'anagrammes du mot « RABAT » est $5! = 120$.
4. Le coefficient de $x^3$ dans $(1 + x)^7$ vaut 35.
5. Le nombre de façons de ranger 3 dossiers identiques dans 4 tiroirs vaut $C_6^3 = 20$.

<details><summary>Voir le corrigé</summary>

1. **Vrai** : chaque élément est dans la partie ou non, $2 \times 2 \times \dots = 2^n$.
2. **Vrai** : choisir les $p$ éléments retenus revient à choisir les $n - p$ éléments écartés.
3. **Faux** : le A est répété deux fois, on divise par $2!$ : $5!/2! = $ **60 anagrammes**.
4. **Vrai** : formule du binôme, coefficient $C_7^3 = 35$.
5. **Vrai** : combinaisons avec répétition, $C_{n + p - 1}^{p} = C_{4 + 3 - 1}^{3} = C_6^3 = 20$.
Propositions vraies : 1, 2, 4 et 5.

</details>
`,
    qcm: [
      { q: "Un menu propose 3 entrées, 4 plats et 2 desserts. Le nombre de menus complets est :", choix: ["9", "24", "12", "36"], bonne: 1, explication: "Principe multiplicatif : 3 × 4 × 2." },
      { q: "Le nombre de codes de 3 lettres (26 lettres, répétition permise) est :", choix: ["78", "15 600", "17 576", "2 600"], bonne: 2, explication: "26 puissance 3." },
      { q: "A(8, 3) vaut :", choix: ["56", "336", "512", "24"], bonne: 1, explication: "8 × 7 × 6 = 336." },
      { q: "C(10, 4) vaut :", choix: ["210", "5 040", "40", "151 200"], bonne: 0, explication: "5 040 / 4! = 210." },
      { q: "Choisir un président et un secrétaire parmi 20 membres se dénombre par :", choix: ["C(20, 2) = 190", "A(20, 2) = 380", "20² = 400", "2 × 20 = 40"], bonne: 1, explication: "L'ordre compte car les fonctions sont différentes." },
      { q: "Le nombre d'anagrammes du mot ANANAS est :", choix: ["720", "120", "60", "36"], bonne: 2, explication: "6! / (3! × 2!) : trois A et deux N." },
      { q: "C(n, p) est égal à :", choix: ["C(n, n − p)", "A(n, p)", "n × p", "C(n − p, p)"], bonne: 0, explication: "Choisir les retenus revient à choisir les exclus." },
      { q: "Un ensemble de 5 éléments possède combien de sous-ensembles ?", choix: ["25", "32", "10", "120"], bonne: 1, explication: "2 puissance 5." },
      { q: "Un tirage simultané de p boules parmi n se dénombre avec :", choix: ["Des p-listes", "Des arrangements", "Des combinaisons", "Des permutations"], bonne: 2, explication: "Ni ordre, ni répétition." },
      { q: "Dans le développement de (a + b)⁴, le coefficient de a²b² est :", choix: ["4", "6", "2", "8"], bonne: 1, explication: "C(4, 2) = 6." },
      { q: "Un étudiant choisit un module d'anglais parmi 6, un d'espagnol parmi 5 et un d'allemand parmi 3. Nombre de programmes possibles :", choix: ["14", "90", "56", "27"], bonne: 1, explication: "Principe multiplicatif : 6 × 5 × 3." },
      { q: "Pour compter les tirages contenant « au moins une » boule rouge, le plus simple est souvent de :", choix: ["Additionner tous les cas un par un", "Retirer du total les tirages sans boule rouge", "Multiplier par le nombre de boules rouges", "Diviser par deux"], bonne: 1, explication: "Passage au complémentaire." },
      { q: "Le nombre d'anagrammes du mot RABAT est :", choix: ["120", "60", "24", "30"], bonne: 1, explication: "5!/2! car la lettre A est répétée." },
    ],
  },

  2: {
    titre: "Les fondements du calcul des probabilités",
    description: "Univers, événements, axiomes, formule de Poincaré, probabilité conditionnelle, indépendance, arbre pondéré, probabilités totales et formule de Bayes.",
    resume: md`
## L'essentiel — Calcul des probabilités

- **Univers** $\Omega$, événements, contraire $\bar{A}$, réunion, intersection, incompatibilité, système complet.
- Dénombrement (chapitre 1) : compter cas favorables et cas possibles avec le **même modèle** de tirage ($n^p$, $A_n^p$ ou $C_n^p$).
- Équiprobabilité : $P(A) = $ cas favorables / cas possibles.
- $P(\bar{A}) = 1 - P(A)$ ; $P(A \cup B) = P(A) + P(B) - P(A \cap B)$ ; De Morgan : $\overline{A \cup B} = \bar{A} \cap \bar{B}$ ; formule de Poincaré pour trois événements.
- $P(A \mid B) = P(A \cap B) / P(B)$ ; indépendance : $P(A \cap B) = P(A)\,P(B)$ (à ne pas confondre avec incompatibilité).
- **Probabilités totales** : $P(A) = \sum P(B_i)\,P(A \mid B_i)$ ; **Bayes** : $P(B_j \mid A) = P(B_j)\,P(A \mid B_j) / P(A)$.
- Outil clé : l'**arbre pondéré** ; « au moins un » se calcule par le contraire.
- Indépendance mutuelle : la probabilité de l'intersection est le produit des probabilités.
- Fiabilité en série : produit des fiabilités ; en parallèle : $1 - \prod (1 - p_i)$.
- Incompatibles (probabilités non nulles) ⇒ jamais indépendants.
`,
    exercices: md`
### Exercice 2 — Tirages dans une urne

Une urne contient 5 boules rouges et 3 boules vertes. On tire 2 boules.

1. Tirage simultané (sans remise) : calculez la probabilité d'obtenir 2 boules rouges, puis une boule de chaque couleur.
2. Tirage successif avec remise : calculez la probabilité d'obtenir 2 boules rouges.
3. Expliquez la différence.

<details><summary>Voir le corrigé</summary>

**1)** $C_8^2 = 28$ tirages. Deux rouges : $C_5^2 / 28 = 10 / 28 \approx \mathbf{0{,}357}$. Une de chaque : $(5 \times 3) / 28 = 15 / 28 \approx \mathbf{0{,}536}$.

**2)** Tirages indépendants : $(5/8)^2 = 25 / 64 \approx \mathbf{0{,}391}$.

**3)** Sans remise, le premier tirage d'une boule rouge réduit la proportion de rouges pour le second ($4/7$ au lieu de $5/8$) : les tirages ne sont pas indépendants. Avec remise, la composition de l'urne est la même à chaque tirage.

</details>

### Exercice 3 — Détection de fraude

Une banque estime que 1 % des transactions par carte sont frauduleuses. Son système d'alerte détecte 95 % des fraudes, mais déclenche aussi une alerte pour 3 % des transactions normales.

1. Calculez la probabilité qu'une transaction déclenche une alerte.
2. Une alerte est déclenchée : quelle est la probabilité que la transaction soit réellement frauduleuse ?
3. Commentez ce résultat.

<details><summary>Voir le corrigé</summary>

**1)** $P(A) = 0{,}01 \times 0{,}95 + 0{,}99 \times 0{,}03 = 0{,}0095 + 0{,}0297 = \mathbf{0{,}0392}$.

**2)** Bayes : $P(F \mid A) = 0{,}0095 / 0{,}0392 \approx \mathbf{0{,}242}$.

**3)** Moins d'une alerte sur quatre correspond à une vraie fraude, alors que le système semble performant : comme la fraude est **rare**, les fausses alertes sur les nombreuses transactions normales sont plus nombreuses que les vraies. C'est l'erreur classique qui consiste à confondre $P(A \mid F)$ et $P(F \mid A)$.

</details>

### Exercice 4 — Deux projets communaux

Dans une commune de Casablanca, 30 % des habitants sont favorables à un centre commercial ($A$), 40 % à une piscine municipale ($B$), et 58 % à au moins un des deux projets.
1. Calculez $P(A \cap B)$, puis la probabilité d'être favorable au centre commercial seulement.
2. Les événements $A$ et $B$ sont-ils indépendants ? incompatibles ?
3. Quelle est la probabilité d'être favorable à exactement un des deux projets ?

<details><summary>Voir le corrigé</summary>

1. $P(A \cup B) = P(A) + P(B) - P(A \cap B)$, donc $P(A \cap B) = 0{,}3 + 0{,}4 - 0{,}58 = $ **0,12**. Centre commercial seulement : $P(A \setminus B) = P(A) - P(A \cap B) = 0{,}18$.
2. $P(A) \times P(B) = 0{,}12 = P(A \cap B)$ : **indépendants**. Pas incompatibles, car $P(A \cap B) \neq 0$.
3. Exactement un : $P(A \cup B) - P(A \cap B) = 0{,}58 - 0{,}12 = $ **0,46**.

</details>

### Exercice 5 — Bayes : trois usines

Un équipementier automobile produit une pièce dans trois usines : Tanger (50 % de la production, 2 % de défauts), Kénitra (30 %, 3 % de défauts) et Casablanca (20 %, 5 % de défauts). On tire une pièce au hasard.
1. Calculez la probabilité que la pièce soit défectueuse.
2. La pièce est défectueuse. Quelle est la probabilité qu'elle vienne de chaque usine ?

<details><summary>Voir le corrigé</summary>

1. Probabilités totales (système complet : les trois usines) : $P(D) = 0{,}5 \times 0{,}02 + 0{,}3 \times 0{,}03 + 0{,}2 \times 0{,}05 = 0{,}010 + 0{,}009 + 0{,}010 = $ **0,029**.
2. Bayes : $P(T \mid D) = 0{,}010 / 0{,}029 \approx 0{,}345$ ; $P(K \mid D) = 0{,}009 / 0{,}029 \approx 0{,}310$ ; $P(C \mid D) = 0{,}010 / 0{,}029 \approx 0{,}345$. Somme : 1 ✓.
Lecture : Casablanca ne fait que 20 % de la production mais autant de pièces défectueuses que Tanger ; c'est là qu'il faut agir en priorité.

</details>

### Exercice 6 — Sujet d'examen : trois candidats indépendants

Trois candidats passent le concours d'un master à la FSJES. Leurs probabilités d'admission sont 0,7, 0,6 et 0,5, et on admet que leurs résultats sont indépendants. $X$ désigne le nombre d'admis.
1. Calculez la probabilité que les trois soient admis, puis qu'aucun ne le soit.
2. Déterminez la loi de $X$ et vérifiez que la somme des probabilités vaut 1.
3. Calculez $E(X)$ et retrouvez-la autrement.

<details><summary>Voir le corrigé</summary>

1. $P(X = 3) = 0{,}7 \times 0{,}6 \times 0{,}5 = 0{,}21$ ; $P(X = 0) = 0{,}3 \times 0{,}4 \times 0{,}5 = 0{,}06$.
2. $P(X = 1) = 0{,}7 \times 0{,}4 \times 0{,}5 + 0{,}3 \times 0{,}6 \times 0{,}5 + 0{,}3 \times 0{,}4 \times 0{,}5 = 0{,}14 + 0{,}09 + 0{,}06 = 0{,}29$ ;
$P(X = 2) = 0{,}7 \times 0{,}6 \times 0{,}5 + 0{,}7 \times 0{,}4 \times 0{,}5 + 0{,}3 \times 0{,}6 \times 0{,}5 = 0{,}21 + 0{,}14 + 0{,}09 = 0{,}44$.
Somme : $0{,}06 + 0{,}29 + 0{,}44 + 0{,}21 = 1$ ✓.
3. $E(X) = 0 \times 0{,}06 + 1 \times 0{,}29 + 2 \times 0{,}44 + 3 \times 0{,}21 = 0{,}29 + 0{,}88 + 0{,}63 = $ **1,8**. Autre méthode : $X$ est la somme de trois variables de Bernoulli, $E(X) = 0{,}7 + 0{,}6 + 0{,}5 = 1{,}8$ ✓. (Ce n'est pas une loi binomiale : les probabilités d'admission diffèrent.)

</details>
`,
    qcm: [
      { q: "Un lot de 10 pièces contient 3 défectueuses. On en tire 2 simultanément. La probabilité que les deux soient défectueuses est :", choix: ["1/15", "9/100", "3/10", "1/5"], bonne: 0, explication: "C(3, 2) / C(10, 2) = 3 / 45." },
      { q: "Le contraire de l'événement « A ou B » est :", choix: ["« non A et non B »", "« non A ou non B »", "« A et B »", "« A et non B »"], bonne: 0, explication: "Loi de De Morgan." },
      { q: "A et B sont indépendants, avec P(A) = 0,5 et P(B) = 0,3. P(A et B) vaut :", choix: ["0,8", "0,15", "0,2", "0,65"], bonne: 1, explication: "Produit des probabilités : 0,5 × 0,3." },
      { q: "P(A) = 0,5 ; P(B) = 0,4 ; P(A et B) = 0,2. P(A ou B) vaut :", choix: ["0,9", "0,7", "0,2", "0,1"], bonne: 1, explication: "0,5 + 0,4 − 0,2." },
      { q: "Deux événements A et B sont indépendants si :", choix: ["P(A et B) = 0", "P(A et B) = P(A) × P(B)", "P(A) = P(B)", "P(A ou B) = 1"], bonne: 1, explication: "La réalisation de l'un n'informe pas sur l'autre." },
      { q: "Deux événements incompatibles de probabilités non nulles sont :", choix: ["Indépendants", "Dépendants", "Certains", "Complémentaires toujours"], bonne: 1, explication: "Si l'un se réalise, l'autre ne peut pas se réaliser." },
      { q: "P(A et B) = 0,12 et P(B) = 0,4. P(A sachant B) vaut :", choix: ["0,048", "0,3", "0,52", "0,28"], bonne: 1, explication: "0,12 / 0,4." },
      { q: "La formule de Bayes permet de calculer :", choix: ["La probabilité d'une cause sachant l'effet observé", "Le nombre de combinaisons", "La moyenne d'une série", "Une probabilité de réunion"], bonne: 0, explication: "Elle inverse le conditionnement." },
      { q: "La probabilité d'obtenir au moins un 6 en lançant deux dés est :", choix: ["1/3", "11/36", "1/36", "25/36"], bonne: 1, explication: "1 − (5/6)² = 11/36." },
      { q: "Une urne contient 4 boules rouges sur 10. Avec remise, la probabilité de tirer deux fois une rouge est :", choix: ["0,16", "0,4", "0,133", "0,8"], bonne: 0, explication: "Tirages indépendants : 0,4 × 0,4." },
      { q: "Deux événements incompatibles de probabilités non nulles sont :", choix: ["Toujours indépendants", "Jamais indépendants", "Indépendants une fois sur deux", "Complémentaires"], bonne: 1, explication: "Si A se produit, B ne peut plus se produire : P(B sachant A) = 0." },
      { q: "Trois machines en série, chacune fiable à 0,9, donnent un système fiable à :", choix: ["0,9", "0,729", "0,999", "0,27"], bonne: 1, explication: "Produit des fiabilités : 0,9 au cube." },
      { q: "Si P(A) = 0,3, P(B) = 0,4 et P(A ∪ B) = 0,58, alors P(A ∩ B) vaut :", choix: ["0,7", "0,12", "0,28", "0,18"], bonne: 1, explication: "0,3 + 0,4 − 0,58." },
    ],
  },

  3: {
    titre: "Variables aléatoires et lois usuelles",
    description: "Variables aléatoires discrètes, espérance, variance, lois de Bernoulli, binomiale, hypergéométrique, géométrique, de Poisson et normale, exercices corrigés.",
    resume: md`
## L'essentiel — Variables aléatoires et lois usuelles

- Discrète : $P(X = x_i) = p_i$ ; continue : densité, $P(X = a) = 0$ ; fonction de répartition $F(x) = P(X \le x)$.
- $E(X) = \sum x_i p_i$ ; $V(X) = E(X^2) - E(X)^2$ ; $E(aX + b) = aE(X) + b$ ; $V(aX + b) = a^2 V(X)$ ; variances additives si indépendance.
- **Binomiale** $\mathcal{B}(n, p)$ : $C_n^k p^k (1 - p)^{n - k}$, $E = np$, $V = np(1 - p)$.
- **Hypergéométrique** (tirage sans remise) : $E = np$, $V = np(1 - p)(N - n)/(N - 1)$ ; **géométrique** (rang du premier succès) : $(1 - p)^{k-1}p$, $E = 1/p$.
- **Poisson** $\mathcal{P}(\lambda)$ : $e^{-\lambda} \lambda^k / k!$, $E = V = \lambda$ (événements rares).
- **Normale** : $Z = (X - \mu)/\sigma \sim \mathcal{N}(0, 1)$ ; $\Phi(-z) = 1 - \Phi(z)$ ; 68 % à $\pm\sigma$, 95 % à $\pm 1{,}96\sigma$.
- Approximations : binomiale par Poisson ($p$ petit) ou par la normale ($np \ge 5$ et $n(1 - p) \ge 5$), avec **correction de continuité**.
- Fonction de répartition discrète : en escalier, croissante, de 0 à 1 ; $P(a < X \le b) = F(b) - F(a)$.
- $E(aX + b) = aE(X) + b$ ; $V(aX + b) = a^2 V(X)$ ; la variable centrée réduite a pour espérance 0 et variance 1.
`,
    exercices: md`
### Exercice 2 — Contrôle qualité et loi de Poisson

Une usine de Kénitra produit des pièces dont 2 % sont défectueuses. On prélève un lot de 150 pièces.

1. Quelle est la loi exacte du nombre $X$ de pièces défectueuses ?
2. Justifiez une approximation par une loi de Poisson et calculez $P(X = 0)$ et $P(X \le 2)$.
3. Comparez avec la valeur exacte de $P(X = 0)$.

<details><summary>Voir le corrigé</summary>

**1)** $X \sim \mathcal{B}(150 ; 0{,}02)$.

**2)** $n$ est grand, $p$ petit et $np = 3$ : $X \approx \mathcal{P}(3)$. $P(X = 0) \approx e^{-3} \approx \mathbf{0{,}050}$ ; $P(X \le 2) \approx e^{-3}(1 + 3 + 4{,}5) \approx \mathbf{0{,}423}$.

**3)** Valeur exacte : $0{,}98^{150} \approx 0{,}048$ ; l'approximation est très bonne (de même, $P(X \le 2)$ exact vaut environ 0,421).

</details>

### Exercice 3 — Conditionnement et loi normale

Le poids des paquets de thé remplis par une machine suit la loi $\mathcal{N}(250 ; 4)$ en grammes.

1. Quelle proportion de paquets pèse moins de 245 g ?
2. Quelle proportion pèse entre 246 et 254 g ?
3. Le règlement impose qu'au plus 2 % des paquets pèsent moins de 245 g. Sans changer l'écart-type, sur quelle moyenne faut-il régler la machine ? (On donne $\Phi(2{,}054) = 0{,}98$.)

<details><summary>Voir le corrigé</summary>

**1)** $P(X < 245) = \Phi(-1{,}25) = 1 - \Phi(1{,}25) \approx 1 - 0{,}8944 = \mathbf{0{,}106}$, soit environ 10,6 % des paquets.

**2)** $P(246 < X < 254) = 2\,\Phi(1) - 1 \approx \mathbf{0{,}683}$.

**3)** On veut $(245 - \mu) / 4 = -2{,}054$, soit $\mu = 245 + 2{,}054 \times 4 \approx \mathbf{253{,}2}$ g. Réduire l'écart-type (machine plus précise) permettrait de viser une moyenne plus proche de 250 g.

</details>

### Exercice 4 — Le tramway de Rabat-Salé

Aux heures creuses, il passe en moyenne un tramway toutes les 8 minutes à une station. On admet que le nombre de passages en 40 minutes suit une loi de Poisson.
1. Quel est son paramètre ?
2. Probabilité qu'aucun tramway ne passe en 40 minutes ? qu'il en passe au moins 3 ?

<details><summary>Voir le corrigé</summary>

1. En 40 minutes, on attend en moyenne $40 / 8 = 5$ passages : $X \sim \mathcal{P}(5)$.
2. $P(X = 0) = e^{-5} \approx $ **0,0067**. $P(X \ge 3) = 1 - e^{-5}\left(1 + 5 + \dfrac{5^2}{2}\right) = 1 - 18{,}5\,e^{-5} \approx 1 - 0{,}1247 = $ **0,8753**.

</details>

### Exercice 5 — Hypergéométrique ou binomiale ?

Dans un quartier de 100 habitants, 30 sont favorables à un projet. On interroge 10 habitants au hasard, sans remise. $X$ = nombre de favorables interrogés.
1. Quelle est la loi de $X$ ? Écrivez $P(X = 5)$ et calculez-la.
2. Calculez $E(X)$.
3. Comparez avec l'approximation binomiale. Quand est-elle légitime ?

<details><summary>Voir le corrigé</summary>

1. Tirage sans remise dans une population à deux catégories : loi hypergéométrique $\mathcal{H}(N = 100,\ n = 10,\ p = 0{,}3)$. $P(X = 5) = \dfrac{C_{30}^5\,C_{70}^5}{C_{100}^{10}} \approx $ **0,0996**.
2. $E(X) = n p = 10 \times 0{,}3 = 3$.
3. Binomiale $\mathcal{B}(10;\ 0{,}3)$ : $P(X = 5) = C_{10}^5\,0{,}3^5\,0{,}7^5 \approx 0{,}1029$. L'écart est faible (0,003) car le taux de sondage $n/N = 10 \%$ est petit ; on admet l'approximation quand $n/N \le 0{,}1$.

</details>

### Exercice 6 — Sujet d'examen : loi géométrique dans un centre d'appels

Une téléconseillère d'un centre d'appels de Casablanca réussit une vente à chaque appel avec la probabilité 0,2, indépendamment des autres appels. $X$ = rang du premier appel qui aboutit à une vente.
1. Quelle est la loi de $X$ ? Calculez $P(X = 3)$.
2. Calculez $E(X)$ et $V(X)$. Interprétez $E(X)$.
3. Calculez $P(X > 5)$.
4. Elle a déjà passé 5 appels sans vente. Probabilité que la première vente n'arrive qu'après le 8e appel ?

<details><summary>Voir le corrigé</summary>

1. Loi géométrique de paramètre $p = 0{,}2$ : $P(X = k) = 0{,}8^{k-1} \times 0{,}2$. $P(X = 3) = 0{,}64 \times 0{,}2 = $ **0,128**.
2. $E(X) = 1/p = 5$ : il faut en moyenne 5 appels pour une vente. $V(X) = \dfrac{1 - p}{p^2} = \dfrac{0{,}8}{0{,}04} = 20$.
3. $P(X > 5)$ = probabilité d'échouer aux 5 premiers appels $= 0{,}8^5 \approx $ **0,328**.
4. Absence de mémoire : $P(X > 8 \mid X > 5) = P(X > 3) = 0{,}8^3 = $ **0,512**. Les échecs passés ne changent pas les chances futures.

</details>
`,
    qcm: [
      { q: "X prend 0, 1, 2 avec les probabilités 0,2 ; 0,5 ; 0,3. E(X) vaut :", choix: ["1", "1,1", "0,5", "1,5"], bonne: 1, explication: "0 + 0,5 + 0,6 = 1,1." },
      { q: "Si E(X) = 10 et V(X) = 4, alors V(3X + 5) vaut :", choix: ["12", "36", "17", "41"], bonne: 1, explication: "V(aX + b) = a² V(X) = 9 × 4." },
      { q: "Le nombre de succès en n épreuves indépendantes de même probabilité suit une loi :", choix: ["De Poisson", "Binomiale", "Normale", "Uniforme"], bonne: 1, explication: "C'est la définition de la loi binomiale." },
      { q: "L'espérance de la loi binomiale B(20 ; 0,4) vaut :", choix: ["4,8", "8", "12", "0,4"], bonne: 1, explication: "np = 20 × 0,4." },
      { q: "Pour une loi de Poisson de paramètre 4, la variance vaut :", choix: ["2", "4", "16", "0,25"], bonne: 1, explication: "Espérance et variance sont égales à λ." },
      { q: "X suit N(100 ; 20). P(X < 120) vaut environ :", choix: ["0,5", "0,8413", "0,9772", "0,1587"], bonne: 1, explication: "Φ(1)." },
      { q: "Pour Z suivant N(0 ; 1), P(Z > 1,96) vaut :", choix: ["0,975", "0,025", "0,05", "0,95"], bonne: 1, explication: "1 − 0,975." },
      { q: "Pour une variable continue, P(X = a) vaut :", choix: ["f(a)", "0", "F(a)", "1"], bonne: 1, explication: "Seuls les intervalles ont une probabilité non nulle." },
      { q: "B(200 ; 0,5) peut être approchée par :", choix: ["P(100)", "N(100 ; 7,07)", "N(200 ; 0,5)", "B(100 ; 0,5)"], bonne: 1, explication: "np = 100 et racine de npq ≈ 7,07." },
      { q: "La correction de continuité consiste à remplacer P(X ≤ k) par :", choix: ["P(Y ≤ k − 1)", "P(Y ≤ k + 0,5)", "P(Y ≥ k)", "P(Y ≤ 2k)"], bonne: 1, explication: "On passe d'une loi discrète à une loi continue." },
      { q: "La variable centrée réduite T = (X − E(X))/σ(X) a pour espérance et variance :", choix: ["1 et 0", "0 et 1", "0 et 0", "1 et 1"], bonne: 1, explication: "On centre (espérance 0) puis on réduit (variance 1)." },
      { q: "Il passe en moyenne un bus toutes les 10 minutes. Le nombre de bus en une heure suit une loi de Poisson de paramètre :", choix: ["10", "6", "1/6", "60"], bonne: 1, explication: "60/10 = 6 passages attendus." },
      { q: "Un tirage sans remise de n individus dans une population à deux catégories suit une loi :", choix: ["Binomiale", "Hypergéométrique", "De Poisson", "Géométrique"], bonne: 1, explication: "Sans remise, les tirages ne sont pas indépendants." },
    ],
  },

  4: {
    titre: "Les variables aléatoires continues",
    description: "Densité, fonction de répartition, espérance, médiane, lois uniforme, exponentielle et normale, khi-deux, Student et Fisher : cours et exercices corrigés.",
    resume: md`
## L'essentiel — Variables aléatoires continues

- **Densité** : $f \ge 0$ et $\int f = 1$ ; $P(a \le X \le b) = \int_a^b f(x)\,dx$ ; $P(X = a) = 0$ ; $f(x)$ n'est pas une probabilité.
- **Fonction de répartition** : $F(x) = \int_{-\infty}^x f$ ; $P(a < X \le b) = F(b) - F(a)$ ; $f = F'$.
- $E(X) = \int x f(x)\,dx$ ; $V(X) = \int x^2 f(x)\,dx - E(X)^2$ ; **médiane** : $F(m) = 0{,}5$ ; quantile : $F(x_\alpha) = \alpha$.
- **Uniforme** $\mathcal{U}[a ; b]$ : $f = 1/(b - a)$, $E = (a + b)/2$, $V = (b - a)^2/12$.
- **Exponentielle** $\mathcal{E}(\lambda)$ : $F(x) = 1 - e^{-\lambda x}$, $P(X > x) = e^{-\lambda x}$, $E = 1/\lambda$, $V = 1/\lambda^2$, **absence de mémoire**.
- **Normale** : $aX + b \sim \mathcal{N}(a\mu + b ; |a|\sigma)$ ; somme de normales indépendantes : moyennes et **variances** s'additionnent.
- Seuils : $\mu + 1{,}645\,\sigma$ (5 % au-dessus), $\mu \pm 1{,}96\,\sigma$ (95 % au centre).
- **Khi-deux** $\chi^2(n)$ : somme de $n$ carrés de $\mathcal{N}(0 ; 1)$, $E = n$, $V = 2n$.
- **Student** $T(n) = Z / \sqrt{\chi^2(n)/n}$ : symétrique, plus étalée que la normale ; **Fisher** : rapport de deux khi-deux divisés par leurs ddl.
- Fonction de répartition donnée par morceaux : paramètre par continuité, densité $f = F'$, médiane par $F(m_e) = 1/2$.
`,
    exercices: md`
### Exercice 2 — Attente au tramway et au guichet

**A.** Un tramway passe toutes les 10 minutes. Le temps d'attente $X$ d'un voyageur arrivant au hasard suit la loi $\mathcal{U}[0 ; 10]$.
1. Calculez $E(X)$, $V(X)$ et $\sigma(X)$.
2. Calculez $P(X > 7)$ et $P(2 \le X \le 5)$.

**B.** Au guichet d'une agence, le temps $T$ (en minutes) entre deux arrivées de clients suit une loi exponentielle de moyenne 2 minutes.
3. Calculez $P(T < 1)$ et la durée médiane entre deux arrivées.

<details><summary>Voir le corrigé</summary>

**1)** $E(X) = (0 + 10)/2 = \mathbf{5}$ min ; $V(X) = 10^2 / 12 \approx \mathbf{8{,}33}$ ; $\sigma(X) \approx \mathbf{2{,}89}$ min.

**2)** $P(X > 7) = (10 - 7)/10 = \mathbf{0{,}3}$ ; $P(2 \le X \le 5) = 3/10 = \mathbf{0{,}3}$ : pour une loi uniforme, seule la longueur de l'intervalle compte.

**3)** $\lambda = 1/2 = 0{,}5$ par minute. $P(T < 1) = 1 - e^{-0{,}5} \approx \mathbf{0{,}393}$. Médiane : $1 - e^{-0{,}5\,m} = 0{,}5$, soit $m = \ln 2 / 0{,}5 \approx \mathbf{1{,}39}$ min. La médiane est inférieure à la moyenne (2 min) : la loi exponentielle est étalée à droite.

</details>

### Exercice 3 — Ventes hebdomadaires et lecture des tables

Les ventes journalières d'une boutique de Tétouan, ouverte 5 jours par semaine, suivent chacune la loi $\mathcal{N}(20\,000 ; 3\,000)$ en DH, et sont indépendantes d'un jour à l'autre.

1. Quelle est la loi des ventes hebdomadaires $S$ ?
2. Calculez $P(S > 110\,000)$.
3. Quel montant hebdomadaire n'est dépassé que dans 5 % des semaines ?
4. Lecture de tables : donnez le quantile d'ordre 0,975 de la loi de Student à 15 ddl ($2{,}131$ dans la table) et comparez-le à celui de la loi normale. Pourquoi est-il plus grand ?

<details><summary>Voir le corrigé</summary>

**1)** Somme de 5 lois normales indépendantes : $E(S) = 5 \times 20\,000 = 100\,000$ DH ; $V(S) = 5 \times 3\,000^2$, d'où $\sigma(S) = 3\,000\sqrt{5} \approx 6\,708$ DH. Donc $S \sim \mathcal{N}(100\,000 ; 6\,708)$. (Et non $5 \times 3\,000 = 15\,000$ DH.)

**2)** $P(S > 110\,000) = 1 - \Phi\left(\frac{10\,000}{6\,708}\right) = 1 - \Phi(1{,}49) \approx 1 - 0{,}9319 = \mathbf{0{,}068}$.

**3)** $s = 100\,000 + 1{,}645 \times 6\,708 \approx \mathbf{111\,035}$ DH.

**4)** $t_{15 ;\, 0{,}975} = 2{,}131$ contre $z_{0{,}975} = 1{,}96$ pour la loi normale. La loi de Student est plus étalée, car elle intègre l'incertitude supplémentaire due à l'estimation de l'écart-type sur un petit échantillon ; l'écart disparaît quand le nombre de ddl devient grand.

</details>

### Exercice 4 — Retrouver la densité à partir de F

La durée $X$ (en heures) d'une coupure d'électricité dans un quartier a pour fonction de répartition $F(x) = 0$ si $x < 0$, $F(x) = 1 - (1 - x/3)^2$ si $0 \le x \le 3$, $F(x) = 1$ si $x > 3$.
1. Vérifiez que $F$ est continue. Déterminez la densité.
2. Calculez la médiane.
3. Calculez $P(1 < X \le 2)$.

<details><summary>Voir le corrigé</summary>

1. En 0 : $1 - 1 = 0$ ✓ ; en 3 : $1 - 0 = 1$ ✓. $f(x) = F'(x) = 2\,(1 - x/3) \times \dfrac{1}{3} = \dfrac{2}{3}\left(1 - \dfrac{x}{3}\right)$ sur $[0, 3]$, nulle ailleurs ; elle est positive et décroissante.
2. $1 - (1 - m/3)^2 = 1/2 \Leftrightarrow (1 - m/3)^2 = 1/2 \Leftrightarrow 1 - m/3 = 1/\sqrt{2}$ (racine positive car $m \le 3$) $\Leftrightarrow m = 3\left(1 - \dfrac{1}{\sqrt{2}}\right) \approx $ **0,879 h** (environ 53 minutes).
3. $F(2) - F(1) = \left[1 - \tfrac{1}{9}\right] - \left[1 - \tfrac{4}{9}\right] = \dfrac{3}{9} = \dfrac{1}{3}$.

</details>

### Exercice 5 — Loi exponentielle et absence de mémoire

La durée de vie (en années) d'un compteur intelligent installé à Meknès suit une loi exponentielle de moyenne 5 ans.
1. Donnez le paramètre $\lambda$ et la probabilité qu'un compteur dure plus de 5 ans.
2. Un compteur fonctionne depuis 3 ans. Probabilité qu'il dure encore au moins 5 ans ?
3. Calculez la durée de vie médiane.

<details><summary>Voir le corrigé</summary>

1. $E(X) = 1/\lambda = 5$, donc $\lambda = 0{,}2$. $P(X > 5) = e^{-0{,}2 \times 5} = e^{-1} \approx $ **0,368**.
2. Absence de mémoire : $P(X > 8 \mid X > 3) = P(X > 5) = e^{-1} \approx 0{,}368$. L'âge du compteur ne change pas sa durée de vie restante (modèle des pannes accidentelles, sans usure).
3. $1 - e^{-0{,}2 m} = 0{,}5 \Leftrightarrow m = \dfrac{\ln 2}{0{,}2} \approx $ **3,47 ans** : la médiane est inférieure à la moyenne (loi étalée à droite).

</details>

### Exercice 6 — Sujet d'examen : les salaires d'une entreprise

Le salaire mensuel net des employés d'une société de Kénitra suit une loi normale de moyenne 6 500 DH et d'écart-type 1 200 DH.
1. Quelle proportion gagne moins de 5 000 DH ?
2. Quelle proportion gagne entre 5 000 et 8 000 DH ?
3. Quel salaire est dépassé par 10 % des employés seulement ?
4. Si l'entreprise augmente tous les salaires de 4 %, quelle est la nouvelle loi ?

<details><summary>Voir le corrigé</summary>

1. $T = (X - 6\,500)/1\,200$. $P(X < 5\,000) = P(T < -1{,}25) = 1 - \Phi(1{,}25) = 1 - 0{,}8944 = $ **0,1056**, soit environ 10,6 %.
2. Par symétrie ($8\,000$ correspond à $T = 1{,}25$) : $P = 1 - 2 \times 0{,}1056 = $ **0,7888**.
3. On cherche $s$ tel que $P(X > s) = 0{,}10$, soit $\Phi\left(\dfrac{s - 6\,500}{1\,200}\right) = 0{,}90$ ; la table donne $1{,}28$. $s = 6\,500 + 1{,}28 \times 1\,200 = $ **8 036 DH**.
4. $Y = 1{,}04\,X$ suit une loi normale de moyenne $6\,760$ DH et d'écart-type $1\,248$ DH (une transformation affine d'une variable normale reste normale).

</details>
`,
    qcm: [
      { q: "Pour une variable continue X, P(X = 3) vaut :", choix: ["f(3)", "F(3)", "0", "1/3"], bonne: 2, explication: "Une valeur isolée a une probabilité nulle ; seuls les intervalles comptent." },
      { q: "Une densité de probabilité doit vérifier :", choix: ["f(x) ≤ 1 partout", "Une intégrale totale égale à 1 et f positive", "f(0) = 0", "f croissante"], bonne: 1, explication: "Une densité peut dépasser 1 sur un intervalle court." },
      { q: "La densité f d'une variable continue se déduit de sa fonction de répartition F par :", choix: ["f = 1 − F", "f = F'", "f = F²", "f = 1 / F"], bonne: 1, explication: "La densité est la dérivée de la fonction de répartition." },
      { q: "X suit la loi uniforme sur [2 ; 8]. E(X) vaut :", choix: ["4", "5", "6", "3"], bonne: 1, explication: "(2 + 8) / 2 = 5." },
      { q: "X suit la loi uniforme sur [0 ; 12]. V(X) vaut :", choix: ["6", "12", "36", "144"], bonne: 1, explication: "(12 − 0)² / 12 = 12." },
      { q: "Une loi exponentielle de moyenne 5 ans a pour paramètre :", choix: ["5", "0,2", "25", "0,5"], bonne: 1, explication: "E(X) = 1 / λ, donc λ = 1 / 5." },
      { q: "La propriété d'absence de mémoire caractérise la loi :", choix: ["Normale", "Uniforme", "Exponentielle", "De Student"], bonne: 2, explication: "P(X > s + t sachant X > s) = P(X > t)." },
      { q: "X et Y indépendantes, d'écarts-types 3 et 4. L'écart-type de X + Y vaut :", choix: ["7", "5", "12", "1"], bonne: 1, explication: "Les variances s'additionnent : racine de 9 + 16." },
      { q: "La somme de n carrés de lois normales centrées réduites indépendantes suit une loi :", choix: ["De Student", "Du khi-deux à n ddl", "De Fisher", "Normale"], bonne: 1, explication: "Son espérance vaut n et sa variance 2n." },
      { q: "Par rapport à la loi normale centrée réduite, la loi de Student à peu de ddl est :", choix: ["Plus concentrée", "Plus étalée", "Asymétrique", "Identique"], bonne: 1, explication: "Ses quantiles sont plus grands ; elle tend vers la normale quand les ddl augmentent." },
      { q: "La fonction de répartition d'une variable aléatoire continue est :", choix: ["Toujours dérivable", "Continue sur ℝ", "En escalier", "Décroissante"], bonne: 1, explication: "Elle peut avoir des points anguleux, mais jamais de saut." },
      { q: "Pour une variable continue X, P(X = 2) vaut :", choix: ["F(2)", "0", "f(2)", "1/2"], bonne: 1, explication: "Un point isolé a une probabilité nulle." },
      { q: "La médiane d'une variable continue est la valeur m telle que :", choix: ["f(m) = 1/2", "F(m) = 1/2", "E(X) = m", "F(m) = 0"], bonne: 1, explication: "La moitié des valeurs sont en dessous de m." },
    ],
  },

  5: {
    titre: "Les couples de variables aléatoires",
    description: "Loi conjointe, lois marginales et conditionnelles, indépendance, covariance, corrélation, variance d'une somme et portefeuille de deux titres, corrigés.",
    resume: md`
## L'essentiel — Couples de variables aléatoires

- **Loi conjointe** : $p_{ij} = P(X = x_i \text{ et } Y = y_j)$, présentée en tableau à double entrée, $\sum p_{ij} = 1$.
- **Lois marginales** : totaux des lignes $p_{i\cdot}$ et des colonnes $p_{\cdot j}$.
- **Loi conditionnelle** : $P(X = x_i \mid Y = y_j) = p_{ij} / p_{\cdot j}$ ; espérance conditionnelle $E(X \mid Y = y_j)$.
- **Indépendance** : $p_{ij} = p_{i\cdot}\,p_{\cdot j}$ pour **toutes** les cases ; une case différente suffit à conclure à la dépendance.
- $cov(X, Y) = E(XY) - E(X)E(Y)$, avec $E(XY) = \sum \sum x_i y_j p_{ij}$ ; $\rho = cov / (\sigma_X \sigma_Y) \in [-1 ; 1]$.
- Indépendance $\Rightarrow$ covariance nulle ; la réciproque est **fausse** (exemple : $Y = X^2$ avec $X$ symétrique).
- $E(aX + bY) = aE(X) + bE(Y)$ ; $V(aX + bY) = a^2V(X) + b^2V(Y) + 2ab\,cov(X, Y)$.
- Portefeuille : $\sigma_P^2 = w^2\sigma_A^2 + (1 - w)^2\sigma_B^2 + 2w(1 - w)\rho\,\sigma_A\sigma_B$ ; diversification dès que $\rho < 1$.
- Sommes indépendantes : binomiales de même $p$, Poisson ($\lambda_1 + \lambda_2$), normales (variances additives).
- Loi de $g(X, Y)$ : on parcourt toutes les cases et on additionne les probabilités des cases qui donnent la même valeur.
`,
    exercices: md`
### Exercice 2 — Le portefeuille de deux actions

Un investisseur hésite entre deux actions cotées à la Bourse de Casablanca. L'action A a un rendement annuel espéré de 8 % et un écart-type de 12 % ; l'action B, un rendement espéré de 5 % et un écart-type de 6 %. Le coefficient de corrélation de leurs rendements vaut $- 0{,}2$.

1. Calculez le rendement espéré et le risque (écart-type) d'un portefeuille investi à 60 % en A et 40 % en B.
2. Comparez ce risque à la moyenne pondérée des écarts-types. Expliquez.
3. Quelle proportion $w$ investie en A minimise le risque ? Donnez le rendement et le risque de ce portefeuille. (On admet $w^* = \dfrac{\sigma_B^2 - cov}{\sigma_A^2 + \sigma_B^2 - 2\,cov}$.)

<details><summary>Voir le corrigé</summary>

**1)** $E(R_P) = 0{,}6 \times 8 + 0{,}4 \times 5 = \mathbf{6{,}8\,\%}$. La covariance vaut $- 0{,}2 \times 12 \times 6 = - 14{,}4$ (en %²).

$$\sigma_P^2 = 0{,}36 \times 144 + 0{,}16 \times 36 + 2 \times 0{,}6 \times 0{,}4 \times (-14{,}4) = 51{,}84 + 5{,}76 - 6{,}912 = 50{,}688$$

$\sigma_P \approx \mathbf{7{,}12\,\%}$.

**2)** Moyenne pondérée des écarts-types : $0{,}6 \times 12 + 0{,}4 \times 6 = 9{,}6\,\%$. Le risque du portefeuille (7,12 %) est bien plus faible : les deux titres ne varient pas ensemble (corrélation négative), leurs fluctuations se compensent en partie. C'est l'effet de **diversification**.

**3)** $w^* = (36 + 14{,}4) / (144 + 36 + 28{,}8) = 50{,}4 / 208{,}8 \approx \mathbf{0{,}241}$ : 24,1 % en A et 75,9 % en B. Rendement : $0{,}241 \times 8 + 0{,}759 \times 5 \approx \mathbf{5{,}72\,\%}$ ; variance $\approx 23{,}83$, soit un risque $\approx \mathbf{4{,}88\,\%}$, **inférieur** à celui de B seul (6 %) avec un rendement supérieur.

</details>

### Exercice 3 — Indépendance et lois conditionnelles

Une enquête auprès des clients d'un hypermarché de Casablanca relève $X$ = nombre d'enfants du ménage (0, 1 ou 2) et $Y$ = mode de paiement (0 : espèces, 1 : carte). Les probabilités sont :

| | $Y = 0$ | $Y = 1$ |
|---|:--:|:--:|
| $X = 0$ | 0,12 | 0,18 |
| $X = 1$ | 0,16 | 0,24 |
| $X = 2$ | 0,12 | 0,18 |

1. Calculez les lois marginales.
2. Montrez que $X$ et $Y$ sont indépendantes.
3. Que vaut $cov(X, Y)$ ? Donnez $E(X \mid Y = 1)$ sans calcul supplémentaire.

<details><summary>Voir le corrigé</summary>

**1)** Loi de $X$ : $P(X = 0) = 0{,}30$ ; $P(X = 1) = 0{,}40$ ; $P(X = 2) = 0{,}30$. Loi de $Y$ : $P(Y = 0) = 0{,}40$ ; $P(Y = 1) = 0{,}60$.

**2)** On vérifie les six cases : $0{,}30 \times 0{,}40 = 0{,}12$ ✔ ; $0{,}30 \times 0{,}60 = 0{,}18$ ✔ ; $0{,}40 \times 0{,}40 = 0{,}16$ ✔ ; $0{,}40 \times 0{,}60 = 0{,}24$ ✔ ; et de même pour $X = 2$ ✔. Toutes les cases vérifient $p_{ij} = p_{i\cdot}\,p_{\cdot j}$ : les variables sont **indépendantes**.

**3)** L'indépendance entraîne $cov(X, Y) = \mathbf{0}$. La loi conditionnelle de $X$ sachant $Y = 1$ est égale à sa loi marginale, donc $E(X \mid Y = 1) = E(X) = 0{,}40 + 2 \times 0{,}30 = \mathbf{1}$ enfant : le mode de paiement n'apprend rien sur la taille du ménage.

</details>

### Exercice 4 — Loi de la somme de deux variables indépendantes

Deux guichets d'une agence de Tétouan reçoivent chacun 0 ou 1 réclamation par heure : $X \sim \mathcal{B}(0{,}3)$ et $Y \sim \mathcal{B}(0{,}4)$, indépendantes.
1. Dressez le tableau de la loi conjointe.
2. Déterminez la loi de $S = X + Y$ et calculez $E(S)$ et $V(S)$.

<details><summary>Voir le corrigé</summary>

1. Par indépendance, $p_{ij} = P(X = x_i)\,P(Y = y_j)$ : (0, 0) : $0{,}7 \times 0{,}6 = 0{,}42$ ; (1, 0) : $0{,}3 \times 0{,}6 = 0{,}18$ ; (0, 1) : $0{,}7 \times 0{,}4 = 0{,}28$ ; (1, 1) : $0{,}3 \times 0{,}4 = 0{,}12$.
2. $P(S = 0) = 0{,}42$ ; $P(S = 1) = 0{,}18 + 0{,}28 = 0{,}46$ ; $P(S = 2) = 0{,}12$. $E(S) = 0{,}46 + 0{,}24 = 0{,}7 = 0{,}3 + 0{,}4$ ✓. Par indépendance, $V(S) = V(X) + V(Y) = 0{,}3 \times 0{,}7 + 0{,}4 \times 0{,}6 = 0{,}21 + 0{,}24 = $ **0,45** (vérification : $E(S^2) = 0{,}46 + 0{,}48 = 0{,}94$ et $0{,}94 - 0{,}49 = 0{,}45$ ✓).

</details>

### Exercice 5 — Chiffre d'affaires de deux agences corrélées

Le chiffre d'affaires mensuel de l'agence de Rabat a une espérance de 120 000 DH et un écart-type de 20 000 DH ; celui de l'agence de Salé, 80 000 DH et 15 000 DH. Le coefficient de corrélation vaut 0,4.
1. Calculez la covariance.
2. Calculez l'espérance et l'écart-type du chiffre d'affaires total.
3. Que deviendrait l'écart-type si les deux chiffres étaient indépendants ?

<details><summary>Voir le corrigé</summary>

1. $\text{Cov} = \rho\,\sigma_X\,\sigma_Y = 0{,}4 \times 20\,000 \times 15\,000 = 120\,000\,000$.
2. $E(X + Y) = 200\,000$ DH. $V(X + Y) = 20\,000^2 + 15\,000^2 + 2 \times 120\,000\,000 = 400 + 225 + 240 = 865$ millions, $\sigma \approx $ **29 411 DH**.
3. Sans corrélation : $V = 625$ millions, $\sigma = 25\,000$ DH. La corrélation positive **augmente** le risque global : les deux agences ont tendance à avoir de bons et de mauvais mois en même temps.

</details>

### Exercice 6 — Sujet d'examen : couple avec paramètre

On reprend la loi conjointe de la section 5.8, mais la case $(X = 1, Y = 1)$ est notée $a$.
1. Déterminez $a$.
2. Donnez les lois marginales. $X$ et $Y$ sont-elles indépendantes ?
3. Déterminez la loi conditionnelle de $X$ sachant $Y = 1$ et calculez $E(X \mid Y = 1)$.
4. Calculez le coefficient de corrélation. Conclusion ?

<details><summary>Voir le corrigé</summary>

1. La somme des cases vaut 1 : $0{,}20 + 0{,}15 + 0{,}05 + 0{,}30 + a + 0{,}10 = 1$, donc **$a = 0{,}20$**.
2. $X$ : 0,50 ; 0,35 ; 0,15. $Y$ : 0,40 ; 0,60. Non indépendantes : $P(X = 1, Y = 0) = 0{,}15 \neq 0{,}35 \times 0{,}40 = 0{,}14$.
3. $P(X = x \mid Y = 1) = p_{x1} / 0{,}60$ : $X = 0$ : $0{,}30/0{,}60 = 0{,}5$ ; $X = 1$ : $0{,}20/0{,}60 = 1/3$ ; $X = 2$ : $0{,}10/0{,}60 = 1/6$. $E(X \mid Y = 1) = 1/3 + 2/6 = 2/3 \approx 0{,}667$ (contre $E(X) = 0{,}65$).
4. $\rho = \dfrac{0{,}01}{\sqrt{0{,}5275 \times 0{,}24}} \approx $ **0,028**. Liaison linéaire quasi nulle, alors que les variables ne sont pas indépendantes : la corrélation ne mesure que la liaison **linéaire**.

</details>
`,
    qcm: [
      { q: "Dans le tableau de la loi conjointe d'un couple (X, Y), la somme de toutes les cases vaut :", choix: ["0", "1", "Le nombre de cases", "E(X) + E(Y)"], bonne: 1, explication: "C'est une loi de probabilité." },
      { q: "La loi marginale de X s'obtient en :", choix: ["Additionnant les probabilités de chaque ligne", "Multipliant les cases", "Divisant par le total de colonne", "Prenant la diagonale"], bonne: 0, explication: "P(X = xi) est la somme des pij sur j." },
      { q: "P(X = 1 et Y = 0) = 0,15 et P(Y = 0) = 0,5. P(X = 1 sachant Y = 0) vaut :", choix: ["0,075", "0,3", "0,65", "0,15"], bonne: 1, explication: "0,15 / 0,5 = 0,3." },
      { q: "Pour montrer que X et Y ne sont pas indépendantes, il suffit :", choix: ["De vérifier toutes les cases", "De trouver une case où pij est différent de pi. × p.j", "De calculer E(X)", "Que la covariance soit positive ou nulle"], bonne: 1, explication: "L'indépendance exige l'égalité dans toutes les cases." },
      { q: "E(XY) = 2, E(X) = 1 et E(Y) = 1,5. La covariance vaut :", choix: ["0,5", "3,5", "− 0,5", "2"], bonne: 0, explication: "2 − 1 × 1,5 = 0,5." },
      { q: "Si cov(X, Y) = 0, alors :", choix: ["X et Y sont forcément indépendantes", "Il n'y a pas de liaison linéaire, mais une autre liaison est possible", "X = Y", "V(X) = 0"], bonne: 1, explication: "Contre-exemple classique : Y = X² avec X symétrique autour de 0." },
      { q: "V(X) = 4, V(Y) = 9, cov(X, Y) = 2. V(X + Y) vaut :", choix: ["13", "17", "15", "9"], bonne: 1, explication: "4 + 9 + 2 × 2 = 17." },
      { q: "V(X) = 4, V(Y) = 9, X et Y indépendantes. V(X − Y) vaut :", choix: ["− 5", "5", "13", "36"], bonne: 2, explication: "V(X − Y) = V(X) + V(Y) : les variances s'ajoutent toujours." },
      { q: "X suit P(2) et Y suit P(3), indépendantes. X + Y suit :", choix: ["P(6)", "P(5)", "B(5 ; 0,5)", "N(5 ; 5)"], bonne: 1, explication: "Les paramètres des lois de Poisson indépendantes s'additionnent." },
      { q: "Dans un portefeuille de deux titres, la diversification réduit le risque dès que :", choix: ["La corrélation est égale à 1", "La corrélation est inférieure à 1", "Les rendements sont égaux", "Les écarts-types sont nuls"], bonne: 1, explication: "Le risque est alors inférieur à la moyenne pondérée des écarts-types." },
      { q: "Pour obtenir la loi de X + Y à partir du tableau conjoint, on :", choix: ["Multiplie les lois marginales", "Additionne les probabilités des cases qui donnent la même somme", "Additionne les espérances", "Prend la diagonale du tableau"], bonne: 1, explication: "Chaque case donne une valeur de X + Y." },
      { q: "E(X + Y) = E(X) + E(Y) est vraie :", choix: ["Seulement si X et Y sont indépendantes", "Toujours", "Seulement si la covariance est nulle", "Jamais"], bonne: 1, explication: "La linéarité de l'espérance ne demande aucune hypothèse." },
      { q: "Une covariance nulle entre X et Y :", choix: ["Prouve l'indépendance", "Ne suffit pas à prouver l'indépendance", "Est impossible", "Prouve que X = Y"], bonne: 1, explication: "L'indépendance implique une covariance nulle, pas l'inverse." },
    ],
  },

  6: {
    titre: "Théorème central limite et approximations de lois",
    description: "Inégalité de Bienaymé-Tchebychev, loi des grands nombres, théorème central limite, approximations binomiale, Poisson, normale et correction de continuité.",
    resume: md`
## L'essentiel — Théorèmes limites et approximations

- **Markov** ($X \ge 0$) : $P(X \ge a) \le E(X)/a$. **Bienaymé-Tchebychev** : $P(|X - \mu| \ge t) \le \sigma^2 / t^2$, valable pour **toute** loi, mais grossière.
- **Loi des grands nombres** : la fréquence $F_n$ converge en probabilité vers $p$, la moyenne $\bar{X}_n$ vers $\mu$ ; fondement de l'assurance et de l'approche fréquentiste.
- **TCL** : pour $n \ge 30$ variables indépendantes de même loi, $S_n \approx \mathcal{N}(n\mu ; \sigma\sqrt{n})$ et $\bar{X}_n \approx \mathcal{N}(\mu ; \sigma/\sqrt{n})$, quelle que soit la loi de départ.
- Hypergéométrique $\to$ binomiale si $n/N \le 0{,}1$.
- Binomiale $\to$ Poisson $\mathcal{P}(np)$ si $n \ge 30$, $p \le 0{,}1$, $np < 15$.
- Binomiale $\to$ normale $\mathcal{N}(np ; \sqrt{np(1 - p)})$ si $np \ge 5$ et $n(1 - p) \ge 5$.
- Poisson $\to$ normale $\mathcal{N}(\lambda ; \sqrt{\lambda})$ si $\lambda \ge 20$.
- **Correction de continuité** : $P(X \le k) \approx P(Y < k + 0{,}5)$ ; $P(X \ge k) \approx P(Y > k - 0{,}5)$ ; $P(X = k) \approx P(k - 0{,}5 < Y < k + 0{,}5)$.
- Toujours écrire les conditions vérifiées et garder la même espérance et la même variance que la loi exacte.
- Dimensionnement par le TCL : $Q = n\mu + z\,\sigma\sqrt{n}$ (z = 1,645 à 95 %, 2,33 à 99 %).
`,
    exercices: md`
### Exercice 2 — Loi des grands nombres et taille d'un sondage

Un institut veut estimer la proportion $p$ de ménages équipés d'une connexion internet fixe, avec une erreur inférieure à 3 points, et une probabilité d'au plus 5 % de dépasser cette erreur. On ne sait rien de $p$.

1. Quelle taille d'échantillon garantit ce résultat d'après l'inégalité de Bienaymé-Tchebychev ? (On utilisera $p(1 - p) \le 0{,}25$.)
2. Quelle taille suffit d'après le théorème central limite ?
3. Commentez l'écart entre les deux résultats.

<details><summary>Voir le corrigé</summary>

**1)** $P(|F_n - p| \ge 0{,}03) \le \dfrac{p(1 - p)}{n \times 0{,}03^2} \le \dfrac{0{,}25}{0{,}0009\,n}$. On veut $\dfrac{0{,}25}{0{,}0009\,n} \le 0{,}05$, soit $n \ge 5\,555{,}6$ : **5 556 ménages**.

**2)** Par le TCL, $F_n \approx \mathcal{N}(p ; \sqrt{p(1 - p)/n})$ ; on veut $1{,}96\sqrt{0{,}25/n} \le 0{,}03$, soit $n \ge 1{,}96^2 \times 0{,}25 / 0{,}0009 \approx 1\,067{,}1$ : **1 068 ménages**.

**3)** Tchebychev demande cinq fois plus d'observations, car il ne suppose rien sur la loi de $F_n$. Le TCL, qui exploite la forme normale de la loi de la fréquence, donne la taille réellement suffisante : c'est lui qu'utilisent les instituts de sondage.

</details>

### Exercice 3 — Choisir la bonne approximation

Pour chaque situation, donnez la loi exacte, l'approximation justifiée et la probabilité demandée.

1. Un lot de 5 000 pièces contient 4 % de pièces défectueuses. On en prélève 50 sans remise. Probabilité d'avoir au plus une pièce défectueuse ?
2. Un centre d'appels passe 900 appels par jour ; chacun aboutit à une vente avec la probabilité 0,1, indépendamment. Probabilité de réaliser au moins 100 ventes ?
3. Le nombre d'accidents du travail déclarés chaque mois dans une zone industrielle suit une loi de Poisson de paramètre 36. Probabilité d'en compter plus de 45 ?

<details><summary>Voir le corrigé</summary>

**1)** Loi exacte : hypergéométrique. Comme $50/5\,000 = 1\,\% \le 10\,\%$, on l'approche par $\mathcal{B}(50 ; 0{,}04)$ ; puis, $n \ge 30$, $p \le 0{,}1$ et $np = 2$, par $\mathcal{P}(2)$ : $P(X \le 1) \approx e^{-2}(1 + 2) \approx \mathbf{0{,}406}$ (la binomiale donne 0,400).

**2)** $X \sim \mathcal{B}(900 ; 0{,}1)$, avec $np = 90$ et $n(1 - p) = 810$ : $X \approx \mathcal{N}(90 ; \sqrt{81} = 9)$. $P(X \ge 100) \approx P(Y > 99{,}5) = 1 - \Phi(1{,}06) \approx \mathbf{0{,}145}$ (valeur exacte 0,146).

**3)** $X \sim \mathcal{P}(36)$ avec $\lambda \ge 20$ : $X \approx \mathcal{N}(36 ; 6)$. « Plus de 45 » signifie $X \ge 46$ : $P(Y > 45{,}5) = 1 - \Phi(1{,}58) \approx \mathbf{0{,}057}$ (valeur exacte 0,061 : pour une loi de Poisson, l'approximation reste un peu optimiste dans la queue droite, qui est asymétrique).

</details>

### Exercice 4 — Binomiale exacte ou loi normale ?

Douze clients entrent dans une boutique ; chacun achète avec la probabilité 1/2, indépendamment. $X$ = nombre d'acheteurs. Calculez $P(4 \le X \le 7)$ : (a) avec la loi binomiale ; (b) avec l'approximation normale et la correction de continuité.

<details><summary>Voir le corrigé</summary>

(a) $X \sim \mathcal{B}(12;\ 0{,}5)$ : $P(4 \le X \le 7) = \dfrac{C_{12}^4 + C_{12}^5 + C_{12}^6 + C_{12}^7}{2^{12}} = \dfrac{495 + 792 + 924 + 792}{4\,096} = \dfrac{3\,003}{4\,096} \approx $ **0,7332**.
(b) $\mu = np = 6$, $\sigma = \sqrt{npq} = \sqrt{3} \approx 1{,}732$. Avec la correction de continuité : $P(3{,}5 < X < 7{,}5) = \Phi\left(\dfrac{1{,}5}{1{,}732}\right) - \Phi\left(\dfrac{-2{,}5}{1{,}732}\right) = \Phi(0{,}87) - \Phi(-1{,}44) \approx 0{,}8078 - 0{,}0749 = $ **0,733**.
L'approximation est excellente même avec $n = 12$, car $p = 0{,}5$ rend la loi symétrique.

</details>

### Exercice 5 — Approximation de Poisson

Une machine d'une usine textile de Casablanca produit 1 % de pièces défectueuses. On prélève 300 pièces. $X$ = nombre de pièces défectueuses.
1. Quelle est la loi exacte de $X$ ? Par quelle loi peut-on l'approcher et pourquoi ?
2. Calculez $P(X \le 2)$ avec l'approximation, puis avec la loi exacte.

<details><summary>Voir le corrigé</summary>

1. $X \sim \mathcal{B}(300;\ 0{,}01)$. Comme $n \ge 30$, $p \le 0{,}1$ et $np = 3 < 15$ (conditions usuelles), on l'approche par $\mathcal{P}(3)$.
2. Poisson : $P(X \le 2) = e^{-3}\left(1 + 3 + \dfrac{9}{2}\right) = 8{,}5\,e^{-3} \approx $ **0,4232**. Loi exacte : $0{,}99^{300} + 300 \times 0{,}01 \times 0{,}99^{299} + C_{300}^2\,0{,}01^2\,0{,}99^{298} \approx $ **0,4221**. Écart de 0,001 : l'approximation est très bonne.

</details>

### Exercice 6 — Sujet d'examen : l'encaisse d'un guichet automatique

Un guichet automatique d'une banque de Marrakech sert 400 retraits par jour. Le montant d'un retrait a une moyenne de 800 DH et un écart-type de 500 DH ; les retraits sont indépendants.
1. Quelle est la loi approximative du montant total retiré dans la journée ? Justifiez.
2. Quelle somme faut-il charger le matin pour que le guichet ne soit pas vide en fin de journée avec une probabilité de 99 % ?
3. Avec l'inégalité de Bienaymé-Tchebychev, quelle somme garantirait au moins 99 % sans hypothèse de normalité ? Comparez.

<details><summary>Voir le corrigé</summary>

1. $S$ est la somme de 400 variables indépendantes de même loi : par le TCL, $S \approx \mathcal{N}(400 \times 800,\ 500\sqrt{400}) = \mathcal{N}(320\,000,\ 10\,000)$.
2. $Q = 320\,000 + 2{,}33 \times 10\,000 = $ **343 300 DH**.
3. Bienaymé-Tchebychev : $P(|S - 320\,000| \ge k) \le \dfrac{10\,000^2}{k^2}$. Pour avoir au plus 1 % : $k^2 \ge 10^{10} \Rightarrow k \ge 100\,000$ DH, donc charger **420 000 DH**. L'inégalité est valable pour toute loi mais beaucoup plus prudente : le TCL fait économiser 76 700 DH d'encaisse immobilisée.

</details>
`,
    qcm: [
      { q: "L'inégalité de Bienaymé-Tchebychev donne P(|X − μ| ≥ 2σ) au plus égale à :", choix: ["0,05", "0,25", "0,5", "0,75"], bonne: 1, explication: "1 / k² avec k = 2." },
      { q: "L'intérêt principal de l'inégalité de Bienaymé-Tchebychev est :", choix: ["Elle donne une probabilité exacte", "Elle vaut quelle que soit la loi de X", "Elle ne s'applique qu'à la loi normale", "Elle remplace le TCL"], bonne: 1, explication: "Elle ne demande que l'espérance et la variance." },
      { q: "La loi des grands nombres affirme que la fréquence observée d'un événement :", choix: ["Est toujours égale à p", "Converge vers p quand n augmente", "Suit une loi de Poisson", "Diminue avec n"], bonne: 1, explication: "C'est une convergence en probabilité." },
      { q: "D'après le TCL, la moyenne de n variables indépendantes de même loi (μ, σ) suit approximativement :", choix: ["N(μ ; σ)", "N(μ ; σ / racine de n)", "N(nμ ; σ)", "P(μ)"], bonne: 1, explication: "Pour n ≥ 30, quelle que soit la loi de départ." },
      { q: "La somme de 100 variables indépendantes d'espérance 5 et d'écart-type 2 suit approximativement :", choix: ["N(500 ; 20)", "N(500 ; 200)", "N(5 ; 0,2)", "N(500 ; 2)"], bonne: 0, explication: "Espérance 100 × 5 ; écart-type 2 × racine de 100." },
      { q: "B(200 ; 0,01) peut être approchée par :", choix: ["P(2)", "N(2 ; 1,41)", "P(200)", "N(200 ; 0,01)"], bonne: 0, explication: "n grand, p petit, np = 2 : loi de Poisson." },
      { q: "B(400 ; 0,5) peut être approchée par :", choix: ["P(200)", "N(200 ; 10)", "N(200 ; 100)", "N(400 ; 0,5)"], bonne: 1, explication: "np = 200 et racine de npq = racine de 100 = 10." },
      { q: "Avec la correction de continuité, P(X ≥ 30) pour X binomiale devient P(Y > …) avec :", choix: ["29,5", "30,5", "30", "31"], bonne: 0, explication: "La valeur 30 occupe l'intervalle de 29,5 à 30,5." },
      { q: "Une loi hypergéométrique peut être approchée par une binomiale lorsque :", choix: ["n / N ≤ 10 %", "n > N", "p > 0,5", "N < 30"], bonne: 0, explication: "Le tirage sans remise se comporte alors comme un tirage avec remise." },
      { q: "Le théorème central limite rend normale :", choix: ["Chaque variable Xi", "La somme ou la moyenne des Xi", "La plus grande des Xi", "La variance des Xi"], bonne: 1, explication: "Les Xi gardent leur loi ; c'est leur somme qui se normalise." },
      { q: "L'écart-type de la somme de n variables indépendantes de même écart-type σ est :", choix: ["nσ", "σ√n", "σ/n", "σ/√n"], bonne: 1, explication: "La variance est nσ², l'écart-type σ√n." },
      { q: "Le stock de sécurité qui couvre la demande totale à 95 % vaut :", choix: ["0,95 × nμ", "1,645 × σ√n", "1,96 × nσ", "2,33 × σ"], bonne: 1, explication: "Q = nμ + z σ√n avec z = 1,645." },
      { q: "On approche une loi binomiale B(n, p) par une loi de Poisson lorsque :", choix: ["p est proche de 0,5", "n est grand et p petit", "n est petit", "np est supérieur à 100"], bonne: 1, explication: "Événements rares : paramètre λ = np." },
    ],
  },
};

export default chapitres;
