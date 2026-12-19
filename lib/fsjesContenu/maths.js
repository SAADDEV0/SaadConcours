// Mathématiques (S1) — compléments par chapitre : description SEO, résumé, exercices 2 à 6, QCM.
// Cours refait le 2026-12-19 (programme du tronc commun national, polycopiés et TD des FSJES).
const md = String.raw;

const chapitres = {
  1: {
    titre: "Logique et raisonnement mathématique",
    description: "Logique mathématique : connecteurs, tables de vérité, négation, quantificateurs, contraposée, raisonnement par l'absurde et par récurrence, exercices corrigés.",
    resume: md`
## L'essentiel — Logique et raisonnement

- Connecteurs : non, et, ou (inclusif), $\Rightarrow$ (fausse seulement si V ⇒ F), $\Leftrightarrow$.
- $P \Rightarrow Q$ a la même table de vérité que « non $P$ ou $Q$ ».
- De Morgan : non(P et Q) = non P ou non Q ; non(P ou Q) = non P et non Q ; non(P ⇒ Q) = P et non Q.
- Contraposée (non Q ⇒ non P) équivalente à l'implication ; la réciproque ne l'est pas.
- Négation des quantificateurs : on échange $\forall$ et $\exists$ et on nie la propriété ; l'ordre des quantificateurs compte.
- Condition nécessaire : $Q \Rightarrow P$ ; condition suffisante : $P \Rightarrow Q$ ; nécessaire et suffisante : $P \Leftrightarrow Q$.
- Raisonnements : direct, contraposée, absurde, disjonction de cas, contre-exemple.
- Récurrence : initialisation, hérédité $P(n) \Rightarrow P(n+1)$, conclusion.
- Analyse-synthèse : conditions nécessaires d'abord, vérification ensuite ; élever au carré ne donne qu'une implication.
`,
    exercices: md`
### Exercice 2 — Par l'absurde

Montrez par l'absurde que $\sqrt{2}$ est irrationnel.

<details><summary>Voir le corrigé</summary>

Supposons $\sqrt{2} = p/q$ avec $p, q$ entiers sans diviseur commun. Alors $p^2 = 2q^2$ : $p^2$ est pair, donc $p$ est pair (chapitre 1.5), $p = 2k$. D'où $4k^2 = 2q^2$, $q^2 = 2k^2$ : $q$ est pair aussi. $p$ et $q$ auraient 2 comme diviseur commun : **contradiction**. Donc $\sqrt{2}$ est irrationnel.

</details>

### Exercice 3 — Récurrence et inégalité

Montrez que $\forall n \ge 1,\ 2^n \ge n + 1$.

<details><summary>Voir le corrigé</summary>

Initialisation : $2^1 = 2 \ge 2$ ✓. Hérédité : si $2^n \ge n + 1$, alors $2^{n+1} = 2 \times 2^n \ge 2(n + 1) = 2n + 2 \ge n + 2$ (car $n \ge 0$) ✓. Conclusion : vraie pour tout $n \ge 1$.

</details>

### Exercice 4 — Table de vérité de l'implication

Dressez la table de vérité de $P \Rightarrow Q$ et de « non $P$ ou $Q$ », puis concluez. Déduisez-en la négation de $P \Rightarrow Q$.

<details><summary>Voir le corrigé</summary>

| $P$ | $Q$ | $P \Rightarrow Q$ | non $P$ | non $P$ ou $Q$ |
|---|---|---|---|---|
| V | V | V | F | V |
| V | F | F | F | F |
| F | V | V | V | V |
| F | F | V | V | V |

Les deux dernières colonnes sont identiques : $P \Rightarrow Q$ est **équivalente** à « non $P$ ou $Q$ ». Par De Morgan, sa négation est non(non $P$ ou $Q$) = « $P$ et non $Q$ ». Exemple : la négation de « si le stock est inférieur à 100 unités, alors on commande » est « le stock est inférieur à 100 unités **et** on ne commande pas ».

</details>

### Exercice 5 — Récurrence sur une somme

Montrez que pour tout entier $n \ge 1$ : $1 + 3 + 5 + \dots + (2n - 1) = n^2$.

<details><summary>Voir le corrigé</summary>

Notons $P(n)$ la propriété.
**Initialisation** : pour $n = 1$, le membre de gauche vaut 1 et $1^2 = 1$. ✓
**Hérédité** : supposons $1 + 3 + \dots + (2n - 1) = n^2$. Alors
$$1 + 3 + \dots + (2n - 1) + (2n + 1) = n^2 + 2n + 1 = (n + 1)^2.$$
C'est $P(n+1)$, car le dernier terme ajouté est $2(n + 1) - 1 = 2n + 1$. ✓
**Conclusion** : la propriété est vraie pour tout $n \ge 1$. Vérification : $1 + 3 + 5 + 7 = 16 = 4^2$.

</details>

### Exercice 6 — Sujet d'examen : quantificateurs, contraposée et récurrence

Une coopérative du Souss compte des adhérents qui versent des cotisations.

1. Écrivez avec des quantificateurs : « tout adhérent a versé au moins une cotisation » ($A$ : ensemble des adhérents, $c(a)$ : nombre de cotisations versées par $a$). Écrivez sa négation et traduisez-la en français.
2. Énoncez la contraposée de « si $n^2$ est impair, alors $n$ est impair » et démontrez la propriété par contraposée.
3. Les réserves de la coopérative (en milliers de DH) vérifient $u_0 = 1$ et $u_{n+1} = 2u_n + 1$. Montrez par récurrence que $u_n = 2^{n+1} - 1$ et calculez $u_5$.

<details><summary>Voir le corrigé</summary>

1. $\forall a \in A,\ c(a) \ge 1$. Négation : $\exists a \in A,\ c(a) = 0$ (car $c(a)$ est un entier positif, « non $c(a) \ge 1$ » s'écrit $c(a) < 1$, soit $c(a) = 0$) : « il existe au moins un adhérent qui n'a versé aucune cotisation ».
2. Contraposée : « si $n$ est pair, alors $n^2$ est pair ». Preuve : si $n = 2k$, $n^2 = 4k^2 = 2(2k^2)$ est pair. La contraposée étant vraie, la propriété l'est aussi.
3. Initialisation : $2^{1} - 1 = 1 = u_0$. ✓ Hérédité : si $u_n = 2^{n+1} - 1$, alors $u_{n+1} = 2(2^{n+1} - 1) + 1 = 2^{n+2} - 2 + 1 = 2^{n+2} - 1$. ✓ Conclusion : $u_n = 2^{n+1} - 1$ pour tout $n$. Donc $u_5 = 2^6 - 1 = 63$, soit **63 000 DH** de réserves.

</details>
`,
    qcm: [
      { q: "L'implication P ⇒ Q est fausse lorsque :", choix: ["P et Q sont fausses", "P est vraie et Q fausse", "P est fausse et Q vraie", "P et Q sont vraies"], bonne: 1, explication: "C'est le seul cas." },
      { q: "La contraposée de P ⇒ Q est :", choix: ["Q ⇒ P", "non Q ⇒ non P", "non P ⇒ non Q", "P et non Q"], bonne: 1, explication: "Elle est équivalente à l'implication." },
      { q: "La négation de « P et Q » est :", choix: ["non P et non Q", "non P ou non Q", "P ou Q", "non P ⇒ Q"], bonne: 1, explication: "Loi de De Morgan." },
      { q: "La négation de « pour tout x, x > 0 » est :", choix: ["Pour tout x, x < 0", "Il existe x tel que x ≤ 0", "Il existe x tel que x > 0", "Pour tout x, x ≤ 0"], bonne: 1, explication: "On échange les quantificateurs et on nie." },
      { q: "Pour réfuter une propriété universelle, il suffit :", choix: ["D'une récurrence", "D'un contre-exemple", "D'un exemple qui la vérifie", "D'une contraposée"], bonne: 1, explication: "Un seul cas suffit." },
      { q: "Dans une récurrence, l'hérédité consiste à montrer :", choix: ["P(0)", "P(n) ⇒ P(n+1)", "P(n+1) ⇒ P(n)", "P(n) pour tout n directement"], bonne: 1, explication: "Après l'initialisation." },
      { q: "Le « ou » mathématique est :", choix: ["Exclusif", "Inclusif", "Toujours faux", "Une implication"], bonne: 1, explication: "Au moins une des deux est vraie." },
      { q: "La réciproque de « si x = 2 alors x² = 4 » est :", choix: ["Vraie", "Fausse", "Équivalente à la contraposée", "Indécidable"], bonne: 1, explication: "x = −2 est un contre-exemple." },
      { q: "Dire que P est une condition nécessaire pour Q signifie :", choix: ["P ⇒ Q", "Q ⇒ P", "P ⇔ Q", "non P ⇒ Q"], bonne: 1, explication: "Q ne peut être vraie sans P." },
      { q: "La somme 1 + 2 + … + 10 vaut :", choix: ["50", "55", "100", "45"], bonne: 1, explication: "10 × 11 / 2." },
      { q: "Pour résoudre une équation en élevant ses deux membres au carré, on doit ensuite :", choix: ["Rien faire de plus", "Vérifier les solutions trouvées dans l'équation de départ", "Diviser les solutions par deux", "Prendre seulement les solutions négatives"], bonne: 1, explication: "Le carré ne donne qu'une implication : c'est l'étape de synthèse." },
      { q: "L'implication P ⇒ Q est équivalente à :", choix: ["P ou Q", "non P ou Q", "P et non Q", "Q ⇒ P"], bonne: 1, explication: "Mêmes tables de vérité." },
      { q: "Dans un raisonnement par analyse-synthèse, l'analyse fournit :", choix: ["Des conditions suffisantes", "Des conditions nécessaires", "Un contre-exemple", "Une récurrence"], bonne: 1, explication: "La synthèse vérifie ensuite qu'elles suffisent." },
    ],
  },

  2: {
    titre: "Ensembles, relations et applications",
    description: "Ensembles et applications : opérations, cardinal, diagrammes de Venn, relations d'équivalence et d'ordre, injection, surjection, bijection et réciproque.",
    resume: md`
## L'essentiel — Ensembles et applications

- Notations : $\in$, $\subset$, $\emptyset$ ; $\mathcal{P}(E)$ a $2^n$ éléments si $|E| = n$.
- Opérations : réunion, intersection, complémentaire, différence, produit cartésien ; De Morgan : $\overline{A \cup B} = \bar A \cap \bar B$.
- Cardinal : $|A \cup B| = |A| + |B| - |A \cap B|$ ; pour trois ensembles, on ajoute $|A \cap B \cap C|$ après avoir retiré les intersections deux à deux.
- $|A \times B| = |A| \times |B|$.
- Relation d'équivalence (réflexive, symétrique, transitive) : elle découpe l'ensemble en classes disjointes.
- Relation d'ordre (réflexive, antisymétrique, transitive), totale ou partielle.
- Application : chaque $x$ a une unique image ; injective (au plus un antécédent), surjective (au moins un), bijective (exactement un).
- Image directe $f(A)$, image réciproque $f^{-1}(B)$ (existe toujours).
- Composée $g \circ f$ non commutative ; réciproque $f^{-1}$ d'une bijection (demande inverse).
`,
    exercices: md`
### Exercice 2 — Opérations

$E = \{1, 2, \dots, 10\}$, $A = \{1, 2, 3, 4, 5\}$, $B = \{2, 4, 6, 8, 10\}$. Déterminez $A \cup B$, $A \cap B$, $A \setminus B$, $\bar A$ et vérifiez $|A \cup B| = |A| + |B| - |A \cap B|$.

<details><summary>Voir le corrigé</summary>

$A \cup B = \{1, 2, 3, 4, 5, 6, 8, 10\}$ ; $A \cap B = \{2, 4\}$ ; $A \setminus B = \{1, 3, 5\}$ ; $\bar A = \{6, 7, 8, 9, 10\}$. $8 = 5 + 5 - 2$ ✓.

</details>

### Exercice 3 — Bijection affine

Montrez que $f : \mathbb{R} \to \mathbb{R}$, $f(x) = 5 - 4x$ est bijective et calculez $f^{-1}$. Application : la demande est $Q = 5 - 4P$ ; écrivez la demande inverse.

<details><summary>Voir le corrigé</summary>

$y = 5 - 4x \Leftrightarrow x = (5 - y)/4$ : pour tout $y$ réel, une unique solution : $f$ est bijective, $f^{-1}(y) = (5 - y)/4$. Demande inverse : $P = (5 - Q)/4$.

</details>

### Exercice 4 — Enquête sur trois réseaux sociaux

Sur 200 étudiants de la FSJES Agdal, 120 utilisent Facebook ($F$), 90 Instagram ($I$), 70 TikTok ($T$) ; 50 utilisent $F$ et $I$, 30 $F$ et $T$, 25 $I$ et $T$, et 15 les trois. Combien n'utilisent aucun des trois ? Combien utilisent Facebook seulement ?

<details><summary>Voir le corrigé</summary>

Formule du crible pour trois ensembles :
$$|F \cup I \cup T| = 120 + 90 + 70 - 50 - 30 - 25 + 15 = 190.$$
Aucun des trois : $200 - 190 = $ **10 étudiants**.
Facebook seulement : on retire de $F$ ceux qui sont aussi dans $I$ ou $T$ : $|F| - |F \cap I| - |F \cap T| + |F \cap I \cap T| = 120 - 50 - 30 + 15 = $ **55 étudiants** (les 15 qui utilisent les trois ont été retirés deux fois, on les rajoute une fois).

</details>

### Exercice 5 — Une relation d'équivalence

Sur $E = \{1, 2, \dots, 9\}$, on pose $x \mathcal{R} y$ si $x$ et $y$ ont le même reste dans la division par 3. Montrez que $\mathcal{R}$ est une relation d'équivalence et donnez ses classes.

<details><summary>Voir le corrigé</summary>

- Réflexive : $x$ a le même reste que lui-même.
- Symétrique : si $x$ et $y$ ont le même reste, $y$ et $x$ aussi.
- Transitive : si $x$ et $y$ ont le même reste $r$, et $y$ et $z$ aussi, alors $x$ et $z$ ont le reste $r$.

C'est une relation d'équivalence. Classes : reste 1 : $\{1, 4, 7\}$ ; reste 2 : $\{2, 5, 8\}$ ; reste 0 : $\{3, 6, 9\}$. Elles sont disjointes et leur réunion est $E$ : elles forment une **partition** de $E$.

</details>

### Exercice 6 — Sujet d'examen : applications et demande inverse

1. $f : \mathbb{R} \to \mathbb{R}$, $f(x) = x^2$. Est-elle injective ? surjective ? Déterminez $f([-1, 2])$ et $f^{-1}([4, 9])$.
2. Montrez que $f$ restreinte à $[0, +\infty[ \to [0, +\infty[$ est bijective et donnez sa réciproque.
3. $g(x) = 2x + 3$. Calculez $(g \circ f)(1)$ et $(f \circ g)(1)$. Conclusion ?
4. Sur un marché de Meknès, la demande de dattes est $Q = 900 - 30P$ ($P$ en DH le kilo, $0 \le P \le 30$). Écrivez la demande inverse et l'ensemble des prix pour lesquels la demande est comprise entre 300 et 600 kg.

<details><summary>Voir le corrigé</summary>

1. Non injective : $f(-2) = f(2) = 4$. Non surjective : $-1$ n'a pas d'antécédent. $f([-1, 2]) = [0, 4]$ (minimum 0 atteint en 0, maximum 4 en 2). $f^{-1}([4, 9]) = [-3, -2] \cup [2, 3]$.
2. Sur $[0, +\infty[$, $f$ est strictement croissante (injective) et tout $y \ge 0$ a pour antécédent $\sqrt{y}$ (surjective) : bijective, de réciproque $f^{-1}(y) = \sqrt{y}$.
3. $(g \circ f)(1) = g(1) = 5$ ; $(f \circ g)(1) = f(5) = 25$. La composition **n'est pas commutative**.
4. $Q = 900 - 30P \Leftrightarrow P = 30 - Q/30$ (demande inverse). $300 \le 900 - 30P \le 600 \Leftrightarrow 300 \le 30P \le 600 \Leftrightarrow 10 \le P \le 20$ : l'image réciproque de $[300, 600]$ est l'intervalle de prix **[10 DH ; 20 DH]**.

</details>
`,
    qcm: [
      { q: "Un ensemble à 4 éléments possède combien de parties ?", choix: ["4", "8", "16", "24"], bonne: 2, explication: "2 puissance 4." },
      { q: "|A| = 30, |B| = 20, |A ∩ B| = 5. |A ∪ B| vaut :", choix: ["50", "45", "55", "25"], bonne: 1, explication: "30 + 20 − 5." },
      { q: "Le complémentaire de A ∪ B est :", choix: ["Ā ∪ B̄", "Ā ∩ B̄", "A ∩ B", "A \\ B"], bonne: 1, explication: "Loi de De Morgan." },
      { q: "Une relation d'équivalence est :", choix: ["Réflexive, antisymétrique, transitive", "Réflexive, symétrique, transitive", "Symétrique seulement", "Transitive seulement"], bonne: 1, explication: "Elle crée des classes d'équivalence." },
      { q: "La relation ≤ sur les réels est une relation :", choix: ["D'équivalence", "D'ordre total", "D'ordre partiel", "Symétrique"], bonne: 1, explication: "Deux réels sont toujours comparables." },
      { q: "f(x) = x² de R dans R est :", choix: ["Injective", "Surjective", "Bijective", "Ni injective ni surjective"], bonne: 3, explication: "f(−1) = f(1) et −1 n'a pas d'antécédent." },
      { q: "Une application bijective est :", choix: ["Injective seulement", "Surjective seulement", "Injective et surjective", "Constante"], bonne: 2, explication: "Chaque image a exactement un antécédent." },
      { q: "Si f(x) = 2x + 3, alors f⁻¹(y) vaut :", choix: ["(y − 3) / 2", "2y + 3", "1 / (2y + 3)", "(y + 3) / 2"], bonne: 0, explication: "On résout y = 2x + 3." },
      { q: "Avec f(x) = x + 1 et g(x) = 2x, g ∘ f (x) vaut :", choix: ["2x + 1", "2x + 2", "x + 2", "2x"], bonne: 1, explication: "g(f(x)) = 2(x + 1)." },
      { q: "|A| = 3 et |B| = 4. |A × B| vaut :", choix: ["7", "12", "1", "64"], bonne: 1, explication: "Produit des cardinaux." },
      { q: "Pour f(x) = x², l'image directe de l'intervalle [−2, 3] est :", choix: ["[4, 9]", "[0, 9]", "[−4, 9]", "[0, 3]"], bonne: 1, explication: "Le minimum 0 est atteint en x = 0, le maximum 9 en x = 3." },
      { q: "L'image réciproque f⁻¹(B) d'un ensemble B :", choix: ["N'existe que si f est bijective", "Existe toujours, éventuellement vide", "Est toujours égale à B", "Est toujours un intervalle"], bonne: 1, explication: "C'est l'ensemble des x dont l'image tombe dans B." },
      { q: "Une relation d'équivalence sur un ensemble E :", choix: ["Range les éléments du plus petit au plus grand", "Découpe E en classes disjointes", "Est toujours antisymétrique", "N'a qu'une seule classe"], bonne: 1, explication: "Les classes d'équivalence forment une partition de E." },
    ],
  },

  3: {
    titre: "Les suites numériques",
    description: "Suites numériques : arithmétiques et géométriques, terme général, sommes, convergence, suites arithmético-géométriques et applications économiques corrigées.",
    resume: md`
## L'essentiel — Suites numériques

- Suite arithmétique : $u_{n} = u_0 + nr$ ; somme de termes consécutifs = nombre de termes × (premier + dernier) / 2.
- Suite géométrique : $u_n = u_0\, q^n$ ; somme $= u_0 \dfrac{1 - q^{n}}{1 - q}$ pour $n$ termes ($q \neq 1$).
- Limite de $q^n$ : 0 si $|q| < 1$, $+\infty$ si $q > 1$, 1 si $q = 1$, pas de limite si $q \le -1$.
- Arithmético-géométrique $u_{n+1} = a u_n + b$ : point fixe $\ell = b / (1 - a)$, et $v_n = u_n - \ell$ est géométrique de raison $a$.
- Monotonie : signe de $u_{n+1} - u_n$ (ou comparaison de $u_{n+1}/u_n$ à 1 si $u_n > 0$).
- Majoration ou minoration : se démontre souvent par récurrence.
- Limite monotone : croissante et majorée ⇒ convergente ; décroissante et minorée ⇒ convergente.
- La limite d'une suite $u_{n+1} = f(u_n)$ ($f$ continue) est un point fixe $\ell = f(\ell)$, une fois la convergence prouvée.
- Applications : salaires, épargne régulière, stocks, parcs d'équipements, populations.
`,
    exercices: md`
### Exercice 2 — Arithmétique

Une entreprise produit 500 unités le premier mois et augmente sa production de 40 unités par mois. Quelle production au 12e mois ? Production totale sur l'année ?

<details><summary>Voir le corrigé</summary>

$u_1 = 500$, $u_{12} = 500 + 11 \times 40 = \mathbf{940}$. Total $= 12 \times (500 + 940)/2 = \mathbf{8\,640}$ unités.

</details>

### Exercice 3 — Géométrique

La population d'une ville est de 250 000 habitants et croît de 2 % par an. Quelle sera-t-elle dans 10 ans ? Au bout de combien d'années dépassera-t-elle 300 000 habitants ?

<details><summary>Voir le corrigé</summary>

$250\,000 \times 1{,}02^{10} \approx \mathbf{304\,749}$ habitants. On cherche $n$ tel que $1{,}02^n > 1{,}2$ : $n > \ln 1{,}2 / \ln 1{,}02 \approx 9{,}2$, soit **10 ans**.

</details>

### Exercice 4 — Progression d'un salaire

Une cadre d'une banque de Rabat touche 72 000 DH la première année ; son salaire annuel augmente de 3 600 DH chaque année. Exprimez le salaire $u_n$ de la $n$-ième année, calculez $u_{10}$ et le total perçu sur 10 ans.

<details><summary>Voir le corrigé</summary>

Suite arithmétique de premier terme $u_1 = 72\,000$ et de raison $r = 3\,600$ : $u_n = 72\,000 + 3\,600\,(n - 1)$.
$u_{10} = 72\,000 + 3\,600 \times 9 = $ **104 400 DH**.
Total sur 10 ans : $S_{10} = 10 \times \dfrac{72\,000 + 104\,400}{2} = 10 \times 88\,200 = $ **882 000 DH**.

</details>

### Exercice 5 — Les abonnés d'une salle de sport

Une salle de sport de Tanger compte 500 abonnés en janvier. Chaque mois, 80 % des abonnés renouvellent et 150 nouveaux s'inscrivent : $a_{n+1} = 0{,}8\,a_n + 150$, $a_0 = 500$.
1. Calculez le point fixe $\ell$ et montrez que $v_n = a_n - \ell$ est géométrique.
2. Exprimez $a_n$ et calculez $a_5$. Quelle est la limite ?

<details><summary>Voir le corrigé</summary>

1. $\ell = 0{,}8\,\ell + 150 \Leftrightarrow 0{,}2\,\ell = 150 \Leftrightarrow \ell = 750$. $v_{n+1} = a_{n+1} - 750 = 0{,}8\,a_n + 150 - 750 = 0{,}8\,(a_n - 750) = 0{,}8\,v_n$ : suite géométrique de raison 0,8 et de premier terme $v_0 = 500 - 750 = -250$.
2. $v_n = -250 \times 0{,}8^n$, donc $a_n = 750 - 250 \times 0{,}8^n$. $a_5 = 750 - 250 \times 0{,}32768 = 668{,}08$, soit environ **668 abonnés**. Comme $0 < 0{,}8 < 1$, $0{,}8^n \to 0$ et $a_n \to$ **750 abonnés**.

</details>

### Exercice 6 — Sujet d'examen : suite définie par récurrence

On pose $u_0 = 0$ et $u_{n+1} = \dfrac{u_n + 4}{2}$.
1. Calculez $u_1$, $u_2$, $u_3$.
2. Montrez par récurrence que $u_n \le 4$ pour tout $n$.
3. Montrez que $(u_n)$ est croissante. Que peut-on en conclure ?
4. On pose $v_n = u_n - 4$. Montrez que $(v_n)$ est géométrique, exprimez $u_n$ et retrouvez la limite.

<details><summary>Voir le corrigé</summary>

1. $u_1 = 2$ ; $u_2 = 3$ ; $u_3 = 3{,}5$.
2. $u_0 = 0 \le 4$. Si $u_n \le 4$, alors $u_n + 4 \le 8$ et $u_{n+1} \le 4$. Donc $u_n \le 4$ pour tout $n$.
3. $u_{n+1} - u_n = \dfrac{4 - u_n}{2} \ge 0$ d'après 2. La suite est croissante et majorée par 4 : par le théorème de la limite monotone, elle **converge**. Sa limite vérifie $\ell = (\ell + 4)/2$, soit $\ell = 4$.
4. $v_{n+1} = \dfrac{u_n + 4}{2} - 4 = \dfrac{u_n - 4}{2} = \dfrac{1}{2} v_n$ : géométrique de raison $1/2$, $v_0 = -4$. Donc $u_n = 4 - 4 \left(\dfrac{1}{2}\right)^n$, qui tend bien vers 4.

</details>
`,
    qcm: [
      { q: "Une suite où l'on ajoute toujours 5 est :", choix: ["Géométrique de raison 5", "Arithmétique de raison 5", "Constante", "Arithmético-géométrique"], bonne: 1, explication: "u(n+1) = u(n) + 5." },
      { q: "u0 = 3 et raison géométrique q = 2 : u4 vaut :", choix: ["24", "48", "11", "16"], bonne: 1, explication: "3 × 2 puissance 4." },
      { q: "La somme 2 + 4 + 6 + … + 20 vaut :", choix: ["110", "100", "120", "220"], bonne: 0, explication: "10 termes × (2 + 20) / 2." },
      { q: "Une hausse de 4 % par an correspond à une suite géométrique de raison :", choix: ["0,04", "1,04", "4", "0,96"], bonne: 1, explication: "q = 1 + t." },
      { q: "La suite 0,5 puissance n :", choix: ["Tend vers +∞", "Tend vers 0", "Tend vers 1", "N'a pas de limite"], bonne: 1, explication: "Car |q| < 1." },
      { q: "Les intérêts composés correspondent à une suite :", choix: ["Arithmétique", "Géométrique", "Constante", "Décroissante"], bonne: 1, explication: "Le capital est multiplié par (1 + t)." },
      { q: "Pour u(n+1) = 0,5 u(n) + 10, le point fixe est :", choix: ["10", "20", "5", "0"], bonne: 1, explication: "10 / (1 − 0,5)." },
      { q: "De u0 à u9, combien y a-t-il de termes ?", choix: ["9", "10", "11", "8"], bonne: 1, explication: "n + 1 termes." },
      { q: "Une suite croissante et majorée :", choix: ["Diverge toujours", "Converge", "Tend vers +∞", "Est constante"], bonne: 1, explication: "Théorème de convergence monotone." },
      { q: "10 000 DH à 10 % d'intérêts composés pendant 2 ans donnent :", choix: ["12 000", "12 100", "11 000", "12 210"], bonne: 1, explication: "10 000 × 1,1²." },
      { q: "Une suite croissante et majorée :", choix: ["Tend vers +∞", "Converge", "Est constante", "N'a pas de limite"], bonne: 1, explication: "Théorème de la limite monotone." },
      { q: "Le point fixe de la suite u(n+1) = 0,5 u(n) + 10 est :", choix: ["10", "20", "5", "40"], bonne: 1, explication: "ℓ = 0,5ℓ + 10 donne ℓ = 20." },
      { q: "Pour montrer qu'une suite est croissante, on étudie :", choix: ["Le signe de u(n)", "Le signe de u(n+1) − u(n)", "La limite de u(n)", "Le premier terme"], bonne: 1, explication: "Ou le rapport u(n+1)/u(n) comparé à 1 si les termes sont positifs." },
    ],
  },

  4: {
    titre: "Fonctions d'une variable réelle : limites et continuité",
    description: "Limites et continuité : ensemble de définition, formes indéterminées, croissances comparées, asymptotes, continuité et théorème des valeurs intermédiaires.",
    resume: md`
## L'essentiel — Limites et continuité

- Ensemble de définition : pas de division par 0, racine d'un nombre $\ge 0$, logarithme d'un nombre $> 0$.
- Limites usuelles : $1/x \to 0$ en $\pm\infty$ ; polynôme en $\pm\infty$ = limite du terme de plus haut degré ; fraction rationnelle = quotient des termes de plus haut degré.
- Formes indéterminées : $\infty - \infty$, $0 \times \infty$, $\infty/\infty$, $0/0$ ; on factorise, on simplifie ou on multiplie par la quantité conjuguée.
- $\ln$ : $\ln(ab) = \ln a + \ln b$, $\ln x \to -\infty$ en $0^+$ ; $e^x > 0$, $e^x \to 0$ en $-\infty$.
- Croissances comparées : $e^x / x^n \to +\infty$, $\ln x / x^\alpha \to 0$, $x^\alpha \ln x \to 0$ en $0^+$ ($\alpha > 0$).
- Asymptotes : verticale ($x = a$ si limite infinie en $a$), horizontale ($y = b$), oblique ($y = ax + b$ si $f(x) - (ax + b) \to 0$).
- Continuité en $a$ : $\lim_{x \to a} f(x) = f(a)$ ; à tester aux points de raccord d'une fonction définie par morceaux ; prolongement par continuité.
- TVI : $f$ continue sur $[a, b]$ et $f(a)$, $f(b)$ de signes contraires ⇒ $f$ s'annule ; unicité si $f$ strictement monotone.
- Dichotomie : on divise l'intervalle par deux à chaque étape pour approcher la solution.
`,
    exercices: md`
### Exercice 2 — Formes indéterminées

Calculez : a) $\lim_{x \to 3} \frac{x^2 - 9}{x - 3}$ ; b) $\lim_{x \to +\infty} \frac{5x^3 - x}{2x^3 + 7}$ ; c) $\lim_{x \to +\infty} \frac{e^x}{x^3}$ ; d) $\lim_{x \to 0^+} x \ln x$.

<details><summary>Voir le corrigé</summary>

a) $(x - 3)(x + 3)/(x - 3) = x + 3 \to \mathbf{6}$. b) $5x^3 / 2x^3 \to \mathbf{5/2}$. c) Croissances comparées : $\mathbf{+\infty}$. d) Croissances comparées : $\mathbf{0}$.

</details>

### Exercice 3 — Coût moyen

$CT(Q) = 2Q + 400$. Écrivez le coût moyen, ses limites en $0^+$ et en $+\infty$ et interprétez les asymptotes.

<details><summary>Voir le corrigé</summary>

$CM(Q) = 2 + 400/Q$. En $0^+$ : $+\infty$ (asymptote verticale $Q = 0$ : le coût fixe pèse sur très peu d'unités). En $+\infty$ : $2$ (asymptote horizontale $y = 2$ : le coût moyen se rapproche du coût variable unitaire).

</details>

### Exercice 4 — Ensembles de définition

Déterminez l'ensemble de définition de : $f(x) = \ln(5 - x)$ ; $g(x) = \dfrac{\sqrt{x - 2}}{x - 4}$ ; $h(x) = \ln(x^2 - 4x + 3)$.

<details><summary>Voir le corrigé</summary>

- $f$ : $5 - x > 0 \Leftrightarrow x < 5$, donc $D_f = ]-\infty, 5[$.
- $g$ : $x - 2 \ge 0$ et $x - 4 \neq 0$, donc $D_g = [2, 4[ \cup ]4, +\infty[$.
- $h$ : $x^2 - 4x + 3 = (x - 1)(x - 3) > 0$. Le trinôme est positif à l'extérieur des racines : $D_h = ]-\infty, 1[ \cup ]3, +\infty[$.

</details>

### Exercice 5 — Croissances comparées

Calculez : (a) $\lim_{x \to +\infty} (e^x - x^3)$ ; (b) $\lim_{x \to +\infty} \dfrac{\ln x}{\sqrt{x}}$ ; (c) $\lim_{x \to 0^+} x^2 \ln x$ ; (d) $\lim_{x \to +\infty} \big(\ln(x + 1) - \ln x\big)$.

<details><summary>Voir le corrigé</summary>

(a) Forme $\infty - \infty$. On factorise : $e^x - x^3 = e^x \left(1 - \dfrac{x^3}{e^x}\right)$. Or $x^3 / e^x \to 0$ (croissances comparées), donc la parenthèse tend vers 1 et la limite est $+\infty$.
(b) $\sqrt{x} = x^{1/2}$ : $\ln x / x^{1/2} \to 0$.
(c) $x^2 \ln x \to 0$ (croissances comparées en $0^+$).
(d) $\ln(x + 1) - \ln x = \ln\left(1 + \dfrac{1}{x}\right)$ et $1 + 1/x \to 1$, donc la limite est $\ln 1 = 0$.

</details>

### Exercice 6 — Sujet d'examen : tarif par morceaux, continuité et TVI

Un transporteur d'Agadir facture un colis de $x$ kg : $f(x) = 2x + a$ si $0 < x \le 10$ et $f(x) = \dfrac{x^2}{5} + 10$ si $x > 10$ (en DH).
1. Déterminez $a$ pour que le tarif soit continu en 10.
2. Avec cette valeur, montrez que l'équation $f(x) = 50$ a une unique solution sur $]10, 20]$ et calculez-la.
3. Calculez $\lim_{x \to +\infty} f(x)/x$ et interprétez.

<details><summary>Voir le corrigé</summary>

1. $f(10) = 20 + a$ et $\lim_{x \to 10^+} f(x) = 100/5 + 10 = 30$. Continuité : $20 + a = 30$, donc **$a = 10$**.
2. Sur $]10, 20]$, $f$ est continue et strictement croissante ; $f(10) = 30 < 50$ et $f(20) = 80 + 10 = 90 > 50$. Par le TVI (et la stricte monotonie), l'équation a une unique solution. $x^2/5 + 10 = 50 \Leftrightarrow x^2 = 200 \Leftrightarrow x = \sqrt{200} \approx 14{,}14$ kg.
3. $f(x)/x = x/5 + 10/x \to +\infty$ : le prix au kilo augmente sans limite pour les gros colis ; ce tarif décourage les envois lourds.

</details>
`,
    qcm: [
      { q: "L'ensemble de définition de ln(x − 2) est :", choix: ["x > 0", "x > 2", "x ≥ 2", "Tous les réels"], bonne: 1, explication: "Argument strictement positif." },
      { q: "Parmi ces formes, laquelle est indéterminée ?", choix: ["∞ + ∞", "0 / 0", "1 / ∞", "∞ × ∞"], bonne: 1, explication: "Il faut transformer l'expression." },
      { q: "La limite de (4x² + 1) / (2x² − 3) en +∞ est :", choix: ["0", "2", "+∞", "4"], bonne: 1, explication: "Rapport des termes de plus haut degré." },
      { q: "La limite de (ln x) / x en +∞ est :", choix: ["+∞", "0", "1", "−∞"], bonne: 1, explication: "Croissances comparées." },
      { q: "f(x) = 1 / (x − 5) admet une asymptote :", choix: ["Verticale x = 5", "Horizontale y = 5", "Oblique y = x", "Aucune"], bonne: 0, explication: "Limite infinie en 5." },
      { q: "Une fonction continue sur [a, b] avec f(a) < 0 < f(b) :", choix: ["N'a pas de racine", "S'annule au moins une fois sur ]a, b[", "Est croissante", "Est constante"], bonne: 1, explication: "Théorème des valeurs intermédiaires." },
      { q: "Pour garantir l'unicité de la racine, il faut en plus :", choix: ["f dérivable", "f strictement monotone", "f positive", "f paire"], bonne: 1, explication: "Corollaire du TVI." },
      { q: "La limite de (x² − 1) / (x − 1) quand x tend vers 1 vaut :", choix: ["0", "1", "2", "+∞"], bonne: 2, explication: "Factorisation : x + 1." },
      { q: "La limite de e^x en −∞ est :", choix: ["−∞", "0", "1", "+∞"], bonne: 1, explication: "Asymptote horizontale y = 0." },
      { q: "Le coût moyen 5 + 100/Q tend, quand Q tend vers +∞, vers :", choix: ["0", "5", "100", "+∞"], bonne: 1, explication: "Le coût fixe par unité devient négligeable." },
      { q: "La limite de ln(x)/x quand x tend vers +∞ est :", choix: ["+∞", "0", "1", "Elle n'existe pas"], bonne: 1, explication: "Croissances comparées : x l'emporte sur ln x." },
      { q: "L'ensemble de définition de ln(x − 3) est :", choix: ["[3, +∞[", "]3, +∞[", "]−∞, 3[", "ℝ"], bonne: 1, explication: "L'argument du logarithme doit être strictement positif." },
      { q: "La solution de e^(2x) = 9 est :", choix: ["x = 4,5", "x = ln 3", "x = ln 9 / 3", "x = 3"], bonne: 1, explication: "2x = ln 9 = 2 ln 3, donc x = ln 3." },
    ],
  },

  5: {
    titre: "La dérivation et ses applications économiques",
    description: "Dérivation : nombre dérivé, dérivées usuelles, règles produit, quotient et composée, tangente, coût marginal, élasticité et taux de croissance, exercices.",
    resume: md`
## L'essentiel — Dérivation et applications économiques

- Nombre dérivé : $f'(a) = \lim_{h \to 0} \dfrac{f(a + h) - f(a)}{h}$ ; tangente $y = f(a) + f'(a)(x - a)$.
- Dérivées usuelles : $(x^n)' = n x^{n-1}$, $(\ln x)' = 1/x$, $(e^x)' = e^x$, $(\sqrt{x})' = 1/(2\sqrt{x})$.
- Règles : $(uv)' = u'v + uv'$ ; $(u/v)' = (u'v - uv')/v^2$ ; $(u^n)' = n u' u^{n-1}$ ; $(\ln u)' = u'/u$ ; $(e^u)' = u' e^u$.
- Coût marginal $C_m(q) = C'(q)$ : coût de la dernière unité ; recette marginale $R'(q)$.
- Élasticité : $e = f'(x) \dfrac{x}{f(x)}$ ; variation en % de $f$ pour 1 % de variation de $x$.
- Fonction puissance $k\,x^\alpha$ : élasticité constante égale à $\alpha$.
- Recette et élasticité-prix : $R'(p) = q\,(1 + e)$ ; la recette est maximale quand $e = -1$.
- Taylor à l'ordre 2 : $f(a + h) \approx f(a) + f'(a)h + f''(a)h^2/2$.
- DL en 0 : $e^x \approx 1 + x + x^2/2$ ; $\ln(1 + x) \approx x - x^2/2$ ; $(1 + x)^\alpha \approx 1 + \alpha x + \alpha(\alpha - 1)x^2/2$.
`,
    exercices: md`
### Exercice 2 — Dérivées

Dérivez : a) $f(x) = 4x^3 - 5x + 7$ ; b) $g(x) = e^{2x + 1}$ ; c) $h(x) = x \ln x$ ; d) $k(x) = \sqrt{3x + 4}$.

<details><summary>Voir le corrigé</summary>

a) $12x^2 - 5$. b) $2e^{2x + 1}$. c) $\ln x + x \times \frac{1}{x} = \ln x + 1$. d) $\frac{3}{2\sqrt{3x + 4}}$.

</details>

### Exercice 3 — Élasticité d'une fonction puissance

La demande est $Q = 500\,P^{-1{,}5}$. Calculez l'élasticité-prix. Si le prix augmente de 2 %, de combien varie la quantité ?

<details><summary>Voir le corrigé</summary>

$Q' = -750\,P^{-2{,}5}$ ; $e = Q' \times P / Q = -750 P^{-1{,}5} / (500 P^{-1{,}5}) = \mathbf{-1{,}5}$, constante. Une hausse de 2 % du prix réduit la quantité d'environ $1{,}5 \times 2 = \mathbf{3\,\%}$.

</details>

### Exercice 4 — Dérivées de fonctions composées

Calculez les dérivées de : $f(x) = \ln(x^2 + 1)$ ; $g(x) = x\,e^{2x}$ ; $h(x) = (3x + 1)^5$ ; $k(x) = \dfrac{e^{-x}}{x}$ ($x \neq 0$).

<details><summary>Voir le corrigé</summary>

- $f'(x) = \dfrac{2x}{x^2 + 1}$ (formule $(\ln u)' = u'/u$).
- $g'(x) = e^{2x} + x \times 2e^{2x} = (1 + 2x)\,e^{2x}$ (produit, puis $(e^u)' = u'e^u$).
- $h'(x) = 5 \times 3 \times (3x + 1)^4 = 15\,(3x + 1)^4$.
- $k'(x) = \dfrac{-e^{-x} \times x - e^{-x} \times 1}{x^2} = -\dfrac{(x + 1)\,e^{-x}}{x^2}$.

</details>

### Exercice 5 — Développements limités et approximations

1. Écrivez le DL à l'ordre 2 en 0 de $e^x$ et déduisez-en une valeur approchée de $e^{0{,}1}$.
2. Avec le DL de $\ln(1 + x)$, approchez $\ln 1{,}04$. Interprétez en taux de croissance.
3. Approchez $1{,}03^{4}$ à l'ordre 2 et comparez à la valeur exacte.

<details><summary>Voir le corrigé</summary>

1. $e^x \approx 1 + x + x^2/2$, donc $e^{0{,}1} \approx 1 + 0{,}1 + 0{,}005 = 1{,}105$ (valeur exacte : 1,10517).
2. $\ln 1{,}04 \approx 0{,}04 - 0{,}0008 = 0{,}0392$ (exacte : 0,03922). Une hausse de 4 % correspond à une variation du logarithme d'environ 0,039.
3. $1{,}03^4 \approx 1 + 4 \times 0{,}03 + \dfrac{4 \times 3}{2} \times 0{,}0009 = 1 + 0{,}12 + 0{,}0054 = 1{,}1254$. Valeur exacte : $1{,}12550881$. Écart inférieur à $1{,}1 \times 10^{-4}$.

</details>

### Exercice 6 — Sujet d'examen : demande exponentielle, élasticité et recette

Une enseigne de Marrakech vend un article dont la demande mensuelle est $q(p) = 12\,000\,e^{-0{,}05p}$ ($p$ en DH).
1. Calculez l'élasticité-prix de la demande. Pour quels prix la demande est-elle élastique ?
2. Écrivez la recette $R(p) = p\,q(p)$, calculez $R'(p)$ et le prix qui maximise la recette.
3. Calculez la recette maximale et vérifiez le lien avec l'élasticité.

<details><summary>Voir le corrigé</summary>

1. $q'(p) = -0{,}05 \times 12\,000\,e^{-0{,}05p}$, donc $e = q'(p)\dfrac{p}{q(p)} = -0{,}05\,p$. La demande est élastique si $|e| > 1$, soit **$p > 20$ DH**.
2. $R(p) = 12\,000\,p\,e^{-0{,}05p}$ ; $R'(p) = 12\,000\,e^{-0{,}05p}(1 - 0{,}05p)$. Comme l'exponentielle est strictement positive, $R'$ a le signe de $1 - 0{,}05p$ : positive avant 20, négative après. La recette est maximale en **$p = 20$ DH**.
3. $R(20) = 240\,000\,e^{-1} \approx $ **88 291 DH** (avec $q(20) = 12\,000\,e^{-1} \approx 4\,415$ articles). En $p = 20$, $e = -1$ : on retrouve la règle « recette maximale quand l'élasticité vaut −1 ».

</details>
`,
    qcm: [
      { q: "La dérivée de x⁵ est :", choix: ["5x⁴", "x⁴", "5x⁵", "4x⁵"], bonne: 0, explication: "n x puissance (n − 1)." },
      { q: "La dérivée de ln(x) est :", choix: ["ln x", "1 / x", "x", "e^x"], bonne: 1, explication: "Pour x > 0." },
      { q: "La dérivée de e^(3x) est :", choix: ["e^(3x)", "3e^(3x)", "3x e^(3x)", "e^3"], bonne: 1, explication: "Dérivée de la fonction intérieure." },
      { q: "La dérivée d'un produit uv est :", choix: ["u'v'", "u'v + uv'", "u'v − uv'", "(u'v − uv') / v²"], bonne: 1, explication: "Règle du produit." },
      { q: "Le coût marginal est :", choix: ["CT / Q", "La dérivée du coût total", "Le coût fixe", "Le coût moyen minimal"], bonne: 1, explication: "Coût approché d'une unité supplémentaire." },
      { q: "L'élasticité de f par rapport à x vaut :", choix: ["f'(x)", "f'(x) × x / f(x)", "f(x) / x", "x / f'(x)"], bonne: 1, explication: "Variation relative en %." },
      { q: "Pour Q = 120 − 3P, l'élasticité-prix à P = 20 vaut :", choix: ["−3", "−1", "−0,33", "0"], bonne: 1, explication: "−60 / 60." },
      { q: "La tangente à f en a a pour équation :", choix: ["y = f(a)x + f'(a)", "y = f'(a)(x − a) + f(a)", "y = f'(x)", "y = a x + f(a)"], bonne: 1, explication: "Pente f'(a), passe par (a, f(a))." },
      { q: "Pour Q = k P puissance α, l'élasticité-prix est :", choix: ["k", "α", "α − 1", "1 / α"], bonne: 1, explication: "Élasticité constante." },
      { q: "La dérivée de 1 / x est :", choix: ["1 / x²", "−1 / x²", "ln x", "−1 / x"], bonne: 1, explication: "Fonction inverse." },
      { q: "La dérivée de ln(x² + 1) est :", choix: ["1/(x² + 1)", "2x/(x² + 1)", "2x ln(x² + 1)", "1/(2x)"], bonne: 1, explication: "(ln u)' = u'/u." },
      { q: "À l'ordre 1, 1,02 à la puissance 5 est approché par :", choix: ["1,02", "1,10", "1,25", "1,01"], bonne: 1, explication: "(1 + x)^α ≈ 1 + αx = 1 + 5 × 0,02." },
      { q: "L'élasticité de la fonction f(x) = 3x^0,7 vaut :", choix: ["3", "0,7 en tout point", "2,1", "Elle dépend de x"], bonne: 1, explication: "Une fonction puissance a une élasticité constante égale à l'exposant." },
    ],
  },

  6: {
    titre: "Étude de fonctions et optimisation",
    description: "Étude de fonctions : variations, extremums, dérivée seconde, convexité, inflexion, profit maximal, coût moyen minimal, fonctions de deux variables.",
    resume: md`
## L'essentiel — Étude de fonctions et optimisation

- Sens de variation : $f' > 0$ ⇒ $f$ croissante, $f' < 0$ ⇒ décroissante ; tableau de variations.
- Condition nécessaire d'extremum en un point intérieur : $f'(a) = 0$ (point critique).
- Condition suffisante : $f'$ change de signe en $a$, ou $f''(a) < 0$ (maximum) / $f''(a) > 0$ (minimum).
- Convexité : $f'' > 0$ (convexe), $f'' < 0$ (concave) ; point d'inflexion là où $f''$ s'annule en changeant de signe.
- Plan d'étude : domaine, limites, dérivée, tableau, extremums, convexité, courbe.
- Profit maximal : $R'(q) = C'(q)$ (recette marginale = coût marginal) et $\pi'' < 0$.
- Coût moyen minimal : au point où coût marginal = coût moyen.
- Sur un intervalle fermé $[a, b]$ : comparer les valeurs aux points critiques et aux bornes.
- Deux variables (initiation) : dérivées partielles nulles ; $rt - s^2 > 0$ et $r < 0$ : maximum ; $r > 0$ : minimum ; $rt - s^2 < 0$ : point-selle.
- Optimum paramétré : $q^*(t)$ donné par $\pi'_q = 0$ ; sa dérivée $dq^*/dt$ mesure l'effet du paramètre (taxe, prix).
`,
    exercices: md`
### Exercice 2 — Profit cubique

$\pi(Q) = -Q^3 + 12Q^2 + 60Q - 100$ pour $Q \ge 0$. Trouvez la production optimale, le profit maximal et le point d'inflexion.

<details><summary>Voir le corrigé</summary>

$\pi'(Q) = -3(Q - 10)(Q + 2)$ : $Q = \mathbf{10}$ ; $\pi''(10) = -36 < 0$ : maximum ; $\pi(10) = \mathbf{700}$. $\pi''(Q) = -6Q + 24 = 0 \Rightarrow Q = 4$ : inflexion, $\pi(4) = -64 + 192 + 240 - 100 = 268$.

</details>

### Exercice 3 — Deux variables

Trouvez et caractérisez le point critique de $f(x, y) = x^2 + y^2 - 4x - 6y + 20$.

<details><summary>Voir le corrigé</summary>

$f'_x = 2x - 4 = 0 \Rightarrow x = 2$ ; $f'_y = 2y - 6 = 0 \Rightarrow y = 3$. $r = 2$, $s = 0$, $t = 2$ : $rt - s^2 = 4 > 0$ et $r > 0$ : **minimum**, $f(2, 3) = 4 + 9 - 8 - 18 + 20 = \mathbf{7}$.

</details>

### Exercice 4 — Étude de $f(x) = x\,e^{-x}$

Étudiez sur $[0, +\infty[$ la fonction $f(x) = x\,e^{-x}$ : variations, maximum, convexité, limite en $+\infty$.

<details><summary>Voir le corrigé</summary>

$f'(x) = e^{-x} - x e^{-x} = (1 - x)\,e^{-x}$ : positive sur $[0, 1[$, négative sur $]1, +\infty[$. Maximum en $x = 1$ : $f(1) = e^{-1} \approx 0{,}368$.
$f''(x) = -e^{-x} - (1 - x)\,e^{-x} = (x - 2)\,e^{-x}$ : $f$ est concave sur $[0, 2]$, convexe sur $[2, +\infty[$ ; point d'inflexion en $x = 2$, $f(2) = 2e^{-2} \approx 0{,}271$.
Limite : $x\,e^{-x} = x / e^x \to 0$ (croissances comparées) : asymptote horizontale $y = 0$.
Lecture : ce profil (montée rapide, pic, décroissance lente) est celui des ventes d'un produit de mode ou de la concentration d'un médicament.

</details>

### Exercice 5 — Coût moyen minimal

Une briqueterie de Settat a un coût total $C(q) = q^2 + 20q + 3\,600$ (en DH, $q$ en palettes). Trouvez la production qui minimise le coût moyen et vérifiez que coût moyen et coût marginal y sont égaux.

<details><summary>Voir le corrigé</summary>

$CM(q) = \dfrac{C(q)}{q} = q + 20 + \dfrac{3\,600}{q}$. $CM'(q) = 1 - \dfrac{3\,600}{q^2} = 0 \Leftrightarrow q^2 = 3\,600 \Leftrightarrow q = 60$ ($q > 0$). $CM''(q) = 7\,200/q^3 > 0$ : minimum.
$CM(60) = 60 + 20 + 60 = $ **140 DH par palette**. Coût marginal : $C'(q) = 2q + 20$, $C'(60) = 140$ DH. ✓ Le coût marginal coupe le coût moyen en son minimum.

</details>

### Exercice 6 — Sujet d'examen : étude complète avec logarithme

Soit $f(x) = x - 2\ln x$ sur $]0, +\infty[$.
1. Calculez les limites en $0^+$ et en $+\infty$.
2. Étudiez les variations et donnez le minimum. En déduire que $f(x) > 0$ pour tout $x > 0$.
3. Étudiez la convexité.
4. Résolvez $f'(x) = 1/2$ et interprétez avec la tangente.

<details><summary>Voir le corrigé</summary>

1. En $0^+$ : $-2 \ln x \to +\infty$, donc $f(x) \to +\infty$ (asymptote verticale $x = 0$). En $+\infty$ : $f(x) = x\left(1 - 2\dfrac{\ln x}{x}\right)$ et $\ln x / x \to 0$, donc $f(x) \to +\infty$.
2. $f'(x) = 1 - \dfrac{2}{x} = \dfrac{x - 2}{x}$ : négative sur $]0, 2[$, positive sur $]2, +\infty[$. Minimum $f(2) = 2 - 2\ln 2 \approx 0{,}614 > 0$. Comme c'est le minimum, $f(x) \ge 0{,}614 > 0$ pour tout $x > 0$.
3. $f''(x) = 2/x^2 > 0$ : $f$ est convexe sur tout son domaine (pas de point d'inflexion).
4. $1 - 2/x = 1/2 \Leftrightarrow 2/x = 1/2 \Leftrightarrow x = 4$. En $x = 4$, la tangente a pour pente 1/2 : $y = f(4) + \tfrac{1}{2}(x - 4)$, avec $f(4) = 4 - 4\ln 2 \approx 1{,}227$.

</details>
`,
    qcm: [
      { q: "Si f'(x) > 0 sur un intervalle, f y est :", choix: ["Décroissante", "Croissante", "Constante", "Convexe"], bonne: 1, explication: "Signe de la dérivée." },
      { q: "f'(a) = 0 et f''(a) < 0 : en a, f admet :", choix: ["Un minimum local", "Un maximum local", "Un point d'inflexion", "Rien"], bonne: 1, explication: "Condition du second ordre." },
      { q: "La fonction x³ en 0 :", choix: ["A un maximum", "A un minimum", "A une dérivée nulle sans extremum", "N'est pas dérivable"], bonne: 2, explication: "La dérivée ne change pas de signe." },
      { q: "Une fonction est convexe si :", choix: ["f'' ≥ 0", "f'' ≤ 0", "f' ≥ 0", "f ≥ 0"], bonne: 0, explication: "Courbe au-dessus de ses tangentes." },
      { q: "Un point d'inflexion correspond à :", choix: ["f' = 0", "Un changement de signe de f''", "Un maximum", "Une asymptote"], bonne: 1, explication: "Changement de convexité." },
      { q: "Le coût moyen est minimal lorsque :", choix: ["Cm = 0", "Cm = CM", "CT = 0", "CM = 0"], bonne: 1, explication: "CM' = 0." },
      { q: "Le profit est maximal lorsque :", choix: ["Rm = Cm et π'' < 0", "RT = CT", "Cm = 0", "Rm = 0"], bonne: 0, explication: "Condition du premier et du second ordre." },
      { q: "Pour CT = Q² + 4Q + 64, le coût moyen minimal est atteint en Q égal à :", choix: ["4", "8", "16", "64"], bonne: 1, explication: "1 − 64/Q² = 0." },
      { q: "Pour une fonction de deux variables, rt − s² < 0 indique :", choix: ["Un maximum", "Un minimum", "Un point-selle", "Une asymptote"], bonne: 2, explication: "Ni maximum ni minimum." },
      { q: "La dérivée partielle de x²y par rapport à x est :", choix: ["x²", "2xy", "2x", "y"], bonne: 1, explication: "y est traité comme une constante." },
      { q: "Si f'(a) = 0 et f''(a) < 0, alors f admet en a :", choix: ["Un minimum local", "Un maximum local", "Un point d'inflexion", "Rien de certain"], bonne: 1, explication: "Condition suffisante du second ordre." },
      { q: "Le coût moyen est minimal lorsque :", choix: ["Le coût total est nul", "Le coût marginal est égal au coût moyen", "Le coût fixe est nul", "La recette est maximale"], bonne: 1, explication: "La courbe de coût marginal coupe celle du coût moyen en son minimum." },
      { q: "Avec q*(t) = (180 − t)/6, une hausse de la taxe t de 6 DH fait varier q* de :", choix: ["+1", "−1", "−6", "0"], bonne: 1, explication: "dq*/dt = −1/6, donc 6 × (−1/6) = −1." },
    ],
  },

  7: {
    titre: "Matrices et calcul matriciel",
    description: "Matrices : types, transposée, somme, produit matriciel, déterminant d'ordre 2 et 3, inverse par la comatrice, rang et modèle de Leontief, exercices corrigés.",
    resume: md`
## L'essentiel — Matrices et calcul matriciel

- Matrice $m \times n$ : $m$ lignes, $n$ colonnes ; carrée si $m = n$ ; identité $I$, transposée $A^T$.
- Somme terme à terme (même taille) ; produit $AB$ possible si colonnes de $A$ = lignes de $B$.
- Coefficient $(AB)_{ij}$ = ligne $i$ de $A$ × colonne $j$ de $B$ ; en général $AB \neq BA$.
- Déterminant 2 × 2 : $ad - bc$ ; 3 × 3 : développement selon une ligne ou règle de Sarrus ; $\det(AB) = \det A \det B$.
- $A$ inversible ⇔ $\det A \neq 0$ ; $A^{-1} = \dfrac{1}{\det A}\,(\text{com}\,A)^T$.
- Vérifier une inverse : $A A^{-1} = I$.
- Rang : nombre maximal de lignes (ou colonnes) indépendantes.
- Leontief : production $X = (I - A)^{-1} D$ pour une demande finale $D$.
- Gestion : quantités × prix = chiffres d'affaires par ligne ; vecteur ligne de 1 pour les totaux par colonne.
`,
    exercices: md`
### Exercice 2 — Produit et transposée

$M = \begin{pmatrix} 1 & -1 \\ 2 & 0 \\ 3 & 1 \end{pmatrix}$ et $N = \begin{pmatrix} 2 & 1 & 0 \\ 1 & 3 & -1 \end{pmatrix}$. Calculez $MN$ (type ?) et $M^T$.

<details><summary>Voir le corrigé</summary>

$MN$ est de type $(3, 3)$ : $\begin{pmatrix} 1 & -2 & 1 \\ 4 & 2 & 0 \\ 7 & 6 & -1 \end{pmatrix}$. $M^T = \begin{pmatrix} 1 & 2 & 3 \\ -1 & 0 & 1 \end{pmatrix}$.

</details>

### Exercice 3 — Inversibilité

Pour quelles valeurs de $k$ la matrice $\begin{pmatrix} k & 2 \\ 3 & k - 1 \end{pmatrix}$ est-elle inversible ?

<details><summary>Voir le corrigé</summary>

$\det = k(k - 1) - 6 = k^2 - k - 6 = (k - 3)(k + 2)$. Inversible si et seulement si $k \neq 3$ et $k \neq -2$.

</details>

### Exercice 4 — Le produit n'est pas commutatif

$A = \begin{pmatrix} 1 & 2 \\ 3 & 4 \end{pmatrix}$, $B = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$. Calculez $AB$ et $BA$. Que fait $B$ ?

<details><summary>Voir le corrigé</summary>

$AB = \begin{pmatrix} 1 \times 0 + 2 \times 1 & 1 \times 1 + 2 \times 0 \\ 3 \times 0 + 4 \times 1 & 3 \times 1 + 4 \times 0 \end{pmatrix} = \begin{pmatrix} 2 & 1 \\ 4 & 3 \end{pmatrix}$ ; $BA = \begin{pmatrix} 3 & 4 \\ 1 & 2 \end{pmatrix}$.
$AB \neq BA$. Multiplier **à droite** par $B$ échange les colonnes de $A$ ; multiplier **à gauche** échange ses lignes.

</details>

### Exercice 5 — Inverse d'une matrice 3 × 3

$A = \begin{pmatrix} 1 & 0 & 2 \\ 0 & 1 & 1 \\ 1 & 1 & 4 \end{pmatrix}$. Calculez $\det A$, la comatrice et $A^{-1}$. Vérifiez.

<details><summary>Voir le corrigé</summary>

Développement selon la première ligne : $\det A = 1 \times (1 \times 4 - 1 \times 1) - 0 + 2 \times (0 \times 1 - 1 \times 1) = 3 - 2 = 1$. $A$ est inversible.
Cofacteurs : $C_{11} = 3$, $C_{12} = 1$, $C_{13} = -1$ ; $C_{21} = 2$, $C_{22} = 2$, $C_{23} = -1$ ; $C_{31} = -2$, $C_{32} = -1$, $C_{33} = 1$.
$$A^{-1} = \frac{1}{1}\,(\text{com}\,A)^T = \begin{pmatrix} 3 & 2 & -2 \\ 1 & 2 & -1 \\ -1 & -1 & 1 \end{pmatrix}.$$
Vérification (première ligne de $A$ × colonnes de $A^{-1}$) : $1 \times 3 + 0 + 2 \times (-1) = 1$ ; $1 \times 2 + 0 + 2 \times (-1) = 0$ ; $1 \times (-2) + 0 + 2 \times 1 = 0$. ✓ (les autres lignes se vérifient de même).

</details>

### Exercice 6 — Sujet d'examen : modèle de Leontief à deux secteurs

Une économie régionale comprend l'agriculture (secteur 1) et l'industrie agroalimentaire (secteur 2). Pour produire 1 DH, l'agriculture consomme 0,2 DH de sa propre production et 0,4 DH d'industrie ; l'industrie consomme 0,3 DH d'agriculture et 0,1 DH d'industrie.
1. Écrivez la matrice des coefficients techniques $A$ (colonne $j$ = consommations du secteur $j$).
2. Calculez $(I - A)^{-1}$.
3. La demande finale est de 150 millions de DH en produits agricoles et 60 millions en produits industriels. Calculez la production de chaque secteur.

<details><summary>Voir le corrigé</summary>

1. $A = \begin{pmatrix} 0{,}2 & 0{,}3 \\ 0{,}4 & 0{,}1 \end{pmatrix}$.
2. $I - A = \begin{pmatrix} 0{,}8 & -0{,}3 \\ -0{,}4 & 0{,}9 \end{pmatrix}$, $\det = 0{,}72 - 0{,}12 = 0{,}6$.
$(I - A)^{-1} = \dfrac{1}{0{,}6}\begin{pmatrix} 0{,}9 & 0{,}3 \\ 0{,}4 & 0{,}8 \end{pmatrix} = \begin{pmatrix} 1{,}5 & 0{,}5 \\ 2/3 & 4/3 \end{pmatrix}$.
3. $X = (I - A)^{-1} D$ : $x_1 = 1{,}5 \times 150 + 0{,}5 \times 60 = 255$ ; $x_2 = \tfrac{2}{3} \times 150 + \tfrac{4}{3} \times 60 = 100 + 80 = 180$. Production : **255 millions de DH** pour l'agriculture, **180 millions** pour l'industrie.
Vérification secteur 1 : consommations intermédiaires $0{,}2 \times 255 + 0{,}3 \times 180 = 51 + 54 = 105$, plus 150 de demande finale = 255. ✓

</details>
`,
    qcm: [
      { q: "Le produit AB est défini si :", choix: ["A et B sont carrées", "Le nombre de colonnes de A égale le nombre de lignes de B", "A et B ont le même type", "Toujours"], bonne: 1, explication: "Ligne × colonne." },
      { q: "Le déterminant de la matrice (3, 2 ; 1, 4) vaut :", choix: ["10", "14", "12", "5"], bonne: 0, explication: "3 × 4 − 2 × 1." },
      { q: "Une matrice carrée est inversible si et seulement si :", choix: ["Elle est diagonale", "Son déterminant est non nul", "Elle est symétrique", "Ses termes sont positifs"], bonne: 1, explication: "Critère du déterminant." },
      { q: "Le produit matriciel est en général :", choix: ["Commutatif", "Non commutatif", "Impossible", "Égal à la somme"], bonne: 1, explication: "AB diffère de BA." },
      { q: "Une matrice (2, 3) multipliée par une matrice (3, 4) donne une matrice :", choix: ["(2, 4)", "(3, 3)", "(4, 2)", "(2, 3)"], bonne: 0, explication: "Lignes de A, colonnes de B." },
      { q: "Si deux lignes d'une matrice sont égales, son déterminant est :", choix: ["1", "Nul", "Négatif", "Infini"], bonne: 1, explication: "Lignes dépendantes." },
      { q: "L'inverse de (2, 0 ; 0, 4) est :", choix: ["(0,5 ; 0 ; 0 ; 0,25)", "(2, 0 ; 0, 4)", "(−2, 0 ; 0, −4)", "Elle n'existe pas"], bonne: 0, explication: "Inverse des termes diagonaux." },
      { q: "Dans le modèle de Leontief, la production vaut :", choix: ["A d", "(I − A)⁻¹ d", "(I + A) d", "d − A"], bonne: 1, explication: "x = A x + d." },
      { q: "det(AB) est égal à :", choix: ["det A + det B", "det A × det B", "det A − det B", "0"], bonne: 1, explication: "Propriété multiplicative." },
      { q: "Le cofacteur C12 d'une matrice 3 × 3 porte le signe :", choix: ["+", "−", "Celui de a12", "Aucun"], bonne: 1, explication: "(−1) puissance (1 + 2)." },
      { q: "Le produit d'une matrice 3 × 3 par un vecteur colonne 3 × 1 est :", choix: ["Une matrice 3 × 3", "Un vecteur colonne 3 × 1", "Un vecteur ligne 1 × 3", "Un nombre"], bonne: 1, explication: "Lignes de la première, colonnes de la seconde." },
      { q: "Le déterminant de la matrice de lignes (2, 5) et (1, 3) vaut :", choix: ["11", "1", "−1", "6"], bonne: 1, explication: "2 × 3 − 5 × 1 = 1." },
      { q: "Une matrice carrée est inversible si et seulement si :", choix: ["Tous ses coefficients sont non nuls", "Son déterminant est non nul", "Elle est symétrique", "Sa trace est non nulle"], bonne: 1, explication: "Critère du déterminant." },
    ],
  },

  8: {
    titre: "Les systèmes d'équations linéaires",
    description: "Systèmes linéaires : écriture matricielle, méthode de Cramer, pivot de Gauss, méthode de l'inverse, discussion et applications économiques corrigées.",
    resume: md`
## L'essentiel — Systèmes d'équations linéaires

- Écriture matricielle $AX = B$ ; système de Cramer si $A$ est carrée et $\det A \neq 0$ : solution unique.
- Cramer : $x_i = \det A_i / \det A$, où $A_i$ remplace la colonne $i$ par $B$.
- Pivot de Gauss : combinaisons de lignes pour obtenir un système triangulaire, puis remontée.
- Méthode matricielle : $X = A^{-1} B$ ; toujours vérifier la solution dans toutes les équations.
- $\det A = 0$ : aucune solution ou une infinité ; on conclut par la compatibilité des équations.
- Discussion selon un paramètre : on étudie d'abord les valeurs qui annulent le déterminant.
- Équilibre de marchés liés : offre = demande sur chaque marché, système en prix.
- Prestations réciproques (comptabilité analytique) : système en coûts des centres.
- Interpolation : $n$ relevés déterminent une fonction à $n$ coefficients (ex. coût quadratique avec 3 relevés).
`,
    exercices: md`
### Exercice 2 — Cramer

Résolvez par Cramer : $3x + 2y = 16$ et $x - 4y = -4$.

<details><summary>Voir le corrigé</summary>

$\det = -12 - 2 = -14$. $x = \frac{16 \times (-4) - 2 \times (-4)}{-14} = \frac{-64 + 8}{-14} = \mathbf{4}$ ; $y = \frac{3 \times (-4) - 16 \times 1}{-14} = \frac{-28}{-14} = \mathbf{2}$. Vérification : $12 + 4 = 16$ ✓ ; $4 - 8 = -4$ ✓.

</details>

### Exercice 3 — Marchés liés

$Q_{d1} = 60 - 2P_1 + P_2$, $Q_{o1} = 3P_1 - 10$ ; $Q_{d2} = 50 + P_1 - 3P_2$, $Q_{o2} = 2P_2 - 5$. Trouvez les prix d'équilibre.

<details><summary>Voir le corrigé</summary>

Système : $5P_1 - P_2 = 70$ et $-P_1 + 5P_2 = 55$. $\det = 24$. $P_1 = (70 \times 5 + 55)/24 = 405/24 = \mathbf{16{,}875}$ ; $P_2 = (5 \times 55 + 70)/24 = 345/24 = \mathbf{14{,}375}$. Quantités : $Q_1 = 3 \times 16{,}875 - 10 = 40{,}625$ ; $Q_2 = 2 \times 14{,}375 - 5 = 23{,}75$.

</details>

### Exercice 4 — Pivot de Gauss 3 × 3

Résolvez : $x + y + z = 6$ ; $2x - y + z = 3$ ; $x + 2y - z = 2$.

<details><summary>Voir le corrigé</summary>

L2 ← L2 − 2 L1 : $-3y - z = -9$. L3 ← L3 − L1 : $y - 2z = -4$.
Avec la nouvelle L3 : $y = 2z - 4$. Dans L2 : $-3(2z - 4) - z = -9 \Leftrightarrow -7z + 12 = -9 \Leftrightarrow z = 3$. Puis $y = 2$, et $x = 6 - 2 - 3 = 1$.
Solution : $(x, y, z) = (1, 2, 3)$. Vérification : $2 - 2 + 3 = 3$ ✓ ; $1 + 4 - 3 = 2$ ✓. (Le déterminant du système vaut 7 : solution unique.)

</details>

### Exercice 5 — Discussion selon un paramètre

Discutez selon $m$ le système : $x + m y = 2$ ; $m x + 4 y = 4$.

<details><summary>Voir le corrigé</summary>

$\det = 1 \times 4 - m \times m = 4 - m^2 = (2 - m)(2 + m)$.
- Si $m \neq 2$ et $m \neq -2$ : solution unique. Cramer : $x = \dfrac{2 \times 4 - m \times 4}{4 - m^2} = \dfrac{4(2 - m)}{(2 - m)(2 + m)} = \dfrac{4}{2 + m}$ ; $y = \dfrac{1 \times 4 - m \times 2}{4 - m^2} = \dfrac{2}{2 + m}$.
- Si $m = 2$ : $x + 2y = 2$ et $2x + 4y = 4$ (la seconde est le double de la première) : **infinité** de solutions $\{(2 - 2y,\ y),\ y \in \mathbb{R}\}$.
- Si $m = -2$ : $x - 2y = 2$ et $-2x + 4y = 4$, soit $x - 2y = -2$ : contradiction, **aucune** solution.

</details>

### Exercice 6 — Sujet d'examen : plan de production d'un atelier de maroquinerie

Un atelier de Fès fabrique des sacs ($x$), des ceintures ($y$) et des portefeuilles ($z$). Un sac demande 3 dm² de cuir, 1 heure de coupe et 2 heures de couture ; une ceinture 1 dm², 2 heures de coupe, 1 heure de couture ; un portefeuille 1 dm², 1 heure de coupe, 1 heure de couture. Ce mois-ci, l'atelier dispose de 330 dm² de cuir, 310 heures de coupe et 280 heures de couture, qu'il veut utiliser entièrement.
1. Écrivez le système et sa forme matricielle.
2. Calculez le déterminant. Le plan est-il unique ?
3. Résolvez par le pivot de Gauss.

<details><summary>Voir le corrigé</summary>

1. $\begin{cases} 3x + y + z = 330 \\ x + 2y + z = 310 \\ 2x + y + z = 280 \end{cases}$, soit $AX = B$ avec $A = \begin{pmatrix} 3 & 1 & 1 \\ 1 & 2 & 1 \\ 2 & 1 & 1 \end{pmatrix}$.
2. $\det A = 3(2 - 1) - 1(1 - 2) + 1(1 - 4) = 3 + 1 - 3 = 1 \neq 0$ : le plan de production est **unique**.
3. L1 − L3 : $x = 50$. Puis dans L3 : $y + z = 280 - 100 = 180$ ; dans L2 : $2y + z = 310 - 50 = 260$. En soustrayant : $y = 80$, puis $z = 100$.
Plan : **50 sacs, 80 ceintures, 100 portefeuilles**. Vérification cuir : $150 + 80 + 100 = 330$ ✓ ; coupe : $50 + 160 + 100 = 310$ ✓.

</details>
`,
    qcm: [
      { q: "Un système est de Cramer si :", choix: ["det A = 0", "det A ≠ 0", "B = 0", "A est diagonale"], bonne: 1, explication: "Solution unique." },
      { q: "Dans la méthode de Cramer, x vaut :", choix: ["det A / det Ax", "det Ax / det A", "det A × det Ax", "B / A"], bonne: 1, explication: "Colonne de x remplacée par B." },
      { q: "Le système x + y = 3 et x − y = 1 a pour solution :", choix: ["(2 ; 1)", "(1 ; 2)", "(3 ; 0)", "(0 ; 3)"], bonne: 0, explication: "Addition des deux équations : 2x = 4." },
      { q: "Si det A = 0, le système :", choix: ["A toujours une solution unique", "A une infinité de solutions ou aucune", "N'a jamais de solution", "A deux solutions"], bonne: 1, explication: "À discuter par Gauss." },
      { q: "Le pivot de Gauss vise à obtenir un système :", choix: ["Diagonal par colonnes", "Triangulaire", "Sans second membre", "Symétrique"], bonne: 1, explication: "Puis remontée." },
      { q: "Une opération élémentaire autorisée est :", choix: ["Multiplier une ligne par 0", "Ajouter à une ligne un multiple d'une autre", "Supprimer une inconnue", "Changer le second membre seul"], bonne: 1, explication: "Elle conserve les solutions." },
      { q: "x + 2y = 4 et 2x + 4y = 9 :", choix: ["Solution unique", "Infinité de solutions", "Aucune solution", "x = 0"], bonne: 2, explication: "Droites parallèles distinctes." },
      { q: "Si A est inversible, la solution de AX = B est :", choix: ["X = BA⁻¹", "X = A⁻¹B", "X = AB", "X = B − A"], bonne: 1, explication: "L'ordre des facteurs compte." },
      { q: "Pour le système 2x + 3y = 12 et x − y = 1, det A vaut :", choix: ["5", "−5", "1", "−1"], bonne: 1, explication: "2 × (−1) − 3 × 1." },
      { q: "Après résolution, il faut toujours :", choix: ["Arrondir", "Vérifier la solution dans toutes les équations", "Calculer l'inverse", "Changer de méthode"], bonne: 1, explication: "Contrôle indispensable." },
      { q: "Un système carré dont le déterminant est nul :", choix: ["A toujours une solution unique", "N'a aucune solution ou en a une infinité", "A exactement deux solutions", "N'a jamais de solution"], bonne: 1, explication: "On conclut en étudiant la compatibilité des équations." },
      { q: "Pour déterminer une fonction de coût de la forme aq² + bq + c, il faut au minimum :", choix: ["Deux relevés", "Trois relevés distincts", "Quatre relevés", "Un seul relevé"], bonne: 1, explication: "Trois inconnues, trois équations." },
      { q: "Dans la méthode de Cramer, x vaut :", choix: ["det A / det Aₓ", "det Aₓ / det A", "det A × det Aₓ", "det Aₓ − det A"], bonne: 1, explication: "Aₓ : la colonne de x est remplacée par le second membre." },
    ],
  },
};

export default chapitres;
