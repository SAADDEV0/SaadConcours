// Prépa ECS — Mathématiques : Algèbre linéaire et réduction. Compléments par chapitre :
// description SEO, résumé, exercices 2 à 6, QCM. Écrit le 2026-12-21 d'après le programme de
// deuxième année ECS et les sujets CNAEM option ECS 2014, 2017 et 2020 : premier cours de l'option.
const md = String.raw;

const chapitres = {
  1: {
    titre: "Espaces vectoriels, applications linéaires, changement de base",
    description: "Sous-espaces, bases, somme directe, noyau, image, théorème du rang, matrice de passage et trace : cours de prépa ECS avec 6 exercices corrigés et un QCM.",
    resume: md`
## L'essentiel — Espaces vectoriels et changement de base

- Sous-espace vectoriel : contient $0$ et reste stable par $\lambda u + v$. Le plus rapide : l'écrire $\mathrm{Vect}(\dots)$.
- Base : famille libre et génératrice. En dimension $n$, une famille libre de $n$ vecteurs suffit.
- $\dim\mathbb{R}^n = n$ ; $\dim\mathcal{M}_{n,p}(\mathbb{R}) = np$ ; $\dim\mathbb{R}_n[X] = n + 1$.
- $\dim(F + G) = \dim F + \dim G - \dim(F \cap G)$.
- Supplémentaires : $F \cap G = \{0\}$ **et** $\dim F + \dim G = \dim E$.
- Théorème du rang : $\dim E = \dim\mathrm{Ker}\,f + \mathrm{rg}\,f$.
- $f$ injective $\iff \mathrm{Ker}\,f = \{0\}$ ; en dimension finie, un endomorphisme injectif est bijectif.
- Matrice de $f$ : la colonne $j$ contient les coordonnées de $f(e_j)$.
- Passage : $X = PX'$ et $A' = P^{-1}AP$ ; les colonnes de $P$ sont les nouveaux vecteurs.
- Trace : $\mathrm{tr}(AB) = \mathrm{tr}(BA)$ ; deux matrices semblables ont la même trace, la réciproque est fausse.
`,
    exercices: md`
### Exercice 2 — Sous-espace vectoriel ou non ?

Dites si chaque ensemble est un sous-espace vectoriel. Si oui, donnez une base et la dimension.
1. $F_1 = \{(x, y, z) \in \mathbb{R}^3 \,;\ x + 2y - z = 0\}$ ;
2. $F_2 = \{(x, y) \in \mathbb{R}^2 \,;\ x + y = 1\}$ ;
3. $F_3 = \{(x, y) \in \mathbb{R}^2 \,;\ xy = 0\}$ ;
4. $F_4$ : l'ensemble des matrices symétriques d'ordre 2.

<details><summary>Voir le corrigé</summary>

**1)** **Oui.** $z = x + 2y$, donc $(x, y, z) = x(1, 0, 1) + y(0, 1, 2)$. Les deux vecteurs ne sont pas colinéaires : c'est une base, et $\dim F_1 = \mathbf{2}$.

**2)** **Non.** Le vecteur nul ne vérifie pas l'équation, car $0 + 0 \ne 1$.

**3)** **Non.** $(1, 0)$ et $(0, 1)$ sont dans $F_3$, mais leur somme $(1, 1)$ n'y est pas, car $1 \times 1 \ne 0$.

**4)** **Oui.** Une matrice symétrique s'écrit $\begin{pmatrix}a & b\\b & c\end{pmatrix} = a\begin{pmatrix}1 & 0\\0 & 0\end{pmatrix} + b\begin{pmatrix}0 & 1\\1 & 0\end{pmatrix} + c\begin{pmatrix}0 & 0\\0 & 1\end{pmatrix}$. Ces trois matrices forment une famille libre, donc une base : $\dim F_4 = \mathbf{3}$.

</details>

### Exercice 3 — Base et coordonnées

Dans $\mathbb{R}^3$, on pose $u = (1, 1, 0)$, $v = (0, 1, 1)$ et $w = (1, 0, 1)$.
1. Montrez que $(u, v, w)$ est une base de $\mathbb{R}^3$.
2. Donnez les coordonnées de $(2, 3, 1)$ dans cette base.
3. La famille $(u, v, w')$, avec $w' = (1, 2, 1)$, est-elle une base ?

<details><summary>Voir le corrigé</summary>

**1)** Si $au + bv + cw = 0$, alors $a + c = 0$, $a + b = 0$ et $b + c = 0$. Donc $c = -a$, $b = -a$ et $b + c = -2a = 0$, d'où $a = b = c = 0$. La famille est libre et contient 3 vecteurs dans un espace de dimension 3 : **c'est une base**.

**2)** On résout $a + c = 2$, $a + b = 3$ et $b + c = 1$. La somme des trois équations donne $a + b + c = 3$. Donc $b = 1$, $c = 0$ et $a = 2$. Les coordonnées sont $\mathbf{(2, 1, 0)}$. Contrôle : $2u + v = (2, 3, 1)$.

**3)** **Non**, car $w' = u + v$ : la famille est liée.

</details>

### Exercice 4 — Noyau et image

Soit $f(x, y, z) = (x - y,\ y - z,\ z - x)$, endomorphisme de $\mathbb{R}^3$.
1. Déterminez $\mathrm{Ker}\,f$. L'application est-elle injective ?
2. Donnez le rang de $f$ et une équation de $\mathrm{Im}\,f$.
3. Le noyau et l'image sont-ils supplémentaires dans $\mathbb{R}^3$ ?

<details><summary>Voir le corrigé</summary>

**1)** $f(x, y, z) = 0$ équivaut à $x = y = z$. Donc $\mathrm{Ker}\,f = \mathbf{\mathrm{Vect}\big((1, 1, 1)\big)}$. Ce noyau n'est pas réduit à $\{0\}$ : $f$ **n'est pas injective**.

**2)** Théorème du rang : $\mathrm{rg}\,f = 3 - 1 = \mathbf{2}$. Si $(a, b, c) = f(x, y, z)$, alors $a + b + c = 0$. L'image est contenue dans ce plan et a la même dimension : $\mathrm{Im}\,f$ est le plan d'équation $\mathbf{a + b + c = 0}$.

**3)** Un vecteur $(t, t, t)$ de l'image vérifie $3t = 0$, donc $t = 0$. L'intersection est nulle et $1 + 2 = 3$ : **ils sont supplémentaires**. Ce n'est pas toujours le cas, il faut donc le vérifier.

</details>

### Exercice 5 — Les consommations d'une coopérative

Une coopérative d'Essaouira produit $a$ lots de cosmétiques et $b$ lots d'huile alimentaire. La consommation d'emballages, d'heures de travail et d'énergie est donnée par $g(a, b) = (2a + b,\ a + 3b,\ 4a + 2b)$ (chiffres d'illustration).
1. Écrivez la matrice de $g$. L'application est-elle injective ? surjective ?
2. Quelle production correspond aux consommations $(40, 45, 80)$ ?
3. Les consommations $(40, 45, 90)$ sont-elles possibles ? Interprétez.

<details><summary>Voir le corrigé</summary>

**1)** $G = \begin{pmatrix}2 & 1\\1 & 3\\4 & 2\end{pmatrix}$. Les deux colonnes ne sont pas colinéaires, donc $\mathrm{rg}\,g = 2$. D'après le théorème du rang, le noyau est nul : $g$ est **injective**. L'image est de dimension $2 < 3$ : $g$ **n'est pas surjective**.

**2)** $2a + b = 40$ et $a + 3b = 45$. On tire $b = 40 - 2a$, puis $a + 120 - 6a = 45$, donc $a = \mathbf{15}$ et $b = \mathbf{10}$. La troisième équation est vérifiée : $60 + 20 = 80$.

**3)** **Non.** Dans l'image, la troisième composante est toujours le double de la première. Or $90 \ne 2 \times 40$. L'énergie consommée ne correspond à aucune production : il y a une erreur de relevé ou un gaspillage à chercher.

</details>

### Exercice 6 — Changer de base et comparer deux matrices

Soit $A = \begin{pmatrix}1 & 2\\2 & 1\end{pmatrix}$, matrice de $f$ dans la base canonique de $\mathbb{R}^2$.
1. Montrez que $e'_1 = (1, 1)$ et $e'_2 = (1, -1)$ forment une base et écrivez $P$ et $P^{-1}$.
2. Calculez $A' = P^{-1}AP$.
3. $A$ est-elle semblable à $B = \begin{pmatrix}2 & 0\\0 & 1\end{pmatrix}$ ?

<details><summary>Voir le corrigé</summary>

**1)** Les deux vecteurs ne sont pas colinéaires : c'est une base de $\mathbb{R}^2$. $P = \begin{pmatrix}1 & 1\\1 & -1\end{pmatrix}$ et $P^{-1} = \dfrac{1}{2}\begin{pmatrix}1 & 1\\1 & -1\end{pmatrix}$.

**2)** $f(e'_1) = (3, 3) = 3e'_1$ et $f(e'_2) = (-1, 1) = -e'_2$. Donc $A' = \mathbf{\begin{pmatrix}3 & 0\\0 & -1\end{pmatrix}}$, sans calcul de produit.

**3)** $\mathrm{tr}(A) = 2$ et $\mathrm{tr}(B) = 3$. Deux matrices semblables ont la même trace, donc $A$ et $B$ **ne sont pas semblables**.

</details>
`,
    qcm: [
      { q: "La dimension de l'espace des polynômes de degré au plus 3 est :", choix: ["3", "4", "5", "Infinie"], bonne: 1, explication: "Une base est (1, X, X², X³), qui contient 4 polynômes." },
      { q: "Dans R³, une famille libre de trois vecteurs est :", choix: ["Toujours une base", "Jamais génératrice", "Une base seulement si elle est orthogonale", "Forcément la base canonique"], bonne: 0, explication: "Le nombre de vecteurs est égal à la dimension : libre suffit." },
      { q: "L'ensemble des (x, y) tels que x + y = 1 n'est pas un sous-espace vectoriel car :", choix: ["Il est infini", "Il est de dimension 1", "Il ne contient pas le vecteur nul", "Il contient (1, 0)"], bonne: 2, explication: "0 + 0 = 0, et non 1." },
      { q: "F et G sont supplémentaires dans E si et seulement si :", choix: ["F ∩ G = {0}", "dim F + dim G = dim E", "F ∪ G = E", "F ∩ G = {0} et dim F + dim G = dim E"], bonne: 3, explication: "Il faut les deux conditions, en dimension finie." },
      { q: "f est un endomorphisme de R⁴ dont le noyau est de dimension 1. Son rang vaut :", choix: ["1", "2", "3", "4"], bonne: 2, explication: "Théorème du rang : 4 − 1 = 3." },
      { q: "Une application linéaire f est injective si et seulement si :", choix: ["Son noyau est réduit au vecteur nul", "Son rang est nul", "Son image est réduite au vecteur nul", "f(0) = 0"], bonne: 0, explication: "f(0) = 0 est vrai pour toute application linéaire et ne prouve rien." },
      { q: "Les colonnes de la matrice de f contiennent :", choix: ["Les vecteurs du noyau", "Les coordonnées des images des vecteurs de la base", "Les valeurs propres", "Les coordonnées des vecteurs de la base"], bonne: 1, explication: "La colonne j donne f(e_j)." },
      { q: "P est la matrice de passage de B à B'. La relation entre les coordonnées d'un vecteur est :", choix: ["X' = PX", "X = P⁻¹X'", "X = PX'", "X = X'P"], bonne: 2, explication: "P donne les anciennes coordonnées en fonction des nouvelles." },
      { q: "Si A' = P⁻¹AP, alors :", choix: ["A et A' ont la même trace", "A = A'", "A' est toujours diagonale", "A et A' ont les mêmes coefficients diagonaux"], bonne: 0, explication: "tr(P⁻¹AP) = tr(APP⁻¹) = tr(A)." },
      { q: "Deux matrices ont la même trace. On peut conclure que :", choix: ["Elles sont semblables", "Elles sont égales", "Elles ont le même rang", "Rien de tout cela"], bonne: 3, explication: "L'égalité des traces est nécessaire, pas suffisante." },
      { q: "F et G sont deux plans distincts de R³ passant par l'origine. Leur intersection est de dimension :", choix: ["0", "1", "2", "3"], bonne: 1, explication: "dim(F ∩ G) = 2 + 2 − 3 = 1 : c'est une droite." },
      { q: "Un endomorphisme injectif en dimension finie est :", choix: ["Nul", "Jamais surjectif", "Bijectif", "Une projection"], bonne: 2, explication: "Noyau nul, donc rang égal à la dimension, donc surjectif." },
    ],
  },

  2: {
    titre: "Valeurs propres et diagonalisation",
    description: "Valeurs propres, sous-espaces propres, polynôme annulateur, critères de diagonalisation et rédaction au CNAEM : cours ECS et 6 exercices corrigés.",
    resume: md`
## L'essentiel — Valeurs propres et diagonalisation

- $AX = \lambda X$ avec $X \ne 0$ ; $E_\lambda = \mathrm{Ker}(A - \lambda I)$.
- $\lambda$ valeur propre $\iff A - \lambda I$ non inversible ; $0$ valeur propre $\iff A$ non inversible.
- Ordre 2 : $\lambda^2 - \mathrm{tr}(A)\lambda + (ad - bc) = 0$.
- Matrice triangulaire : les valeurs propres sont sur la diagonale.
- Polynôme annulateur : toute valeur propre en est une racine, mais une racine n'est pas toujours valeur propre.
- Des vecteurs propres associés à des valeurs propres distinctes forment une famille libre.
- Diagonalisable $\iff$ la somme des dimensions des sous-espaces propres vaut $n$.
- $n$ valeurs propres distinctes : condition suffisante, pas nécessaire.
- Une seule valeur propre $\lambda$ et $A \ne \lambda I$ : $A$ n'est pas diagonalisable.
- Contrôles : trace = somme des valeurs propres avec leur dimension ; $AP = PD$.
- $A^2 = aA + bI$ avec $b \ne 0$ donne $A^{-1} = \dfrac{1}{b}(A - aI)$.
`,
    exercices: md`
### Exercice 2 — Une matrice d'ordre 2

Soit $A = \begin{pmatrix}5 & -3\\6 & -4\end{pmatrix}$.
1. Déterminez les valeurs propres de $A$.
2. Donnez une base de chaque sous-espace propre.
3. Écrivez $A = PDP^{-1}$ et contrôlez avec la trace.

<details><summary>Voir le corrigé</summary>

**1)** $\lambda^2 - (5 - 4)\lambda + (-20 + 18) = \lambda^2 - \lambda - 2 = (\lambda - 2)(\lambda + 1)$. Les valeurs propres sont $\mathbf{2}$ et $\mathbf{-1}$.

**2)** Pour 2 : $3x - 3y = 0$, donc $E_2 = \mathrm{Vect}\big((1, 1)\big)$. Pour $-1$ : $6x - 3y = 0$, donc $E_{-1} = \mathrm{Vect}\big((1, 2)\big)$.

**3)** $P = \begin{pmatrix}1 & 1\\1 & 2\end{pmatrix}$, $D = \begin{pmatrix}2 & 0\\0 & -1\end{pmatrix}$ et $P^{-1} = \begin{pmatrix}2 & -1\\-1 & 1\end{pmatrix}$. Contrôle : $\mathrm{tr}(A) = 1 = 2 - 1$.

</details>

### Exercice 3 — Diagonalisable ou non ?

1. Soit $T = \begin{pmatrix}2 & 0 & 1\\0 & 2 & 0\\0 & 0 & 2\end{pmatrix}$. Est-elle diagonalisable ?
2. Pour quels réels $a$ la matrice $M_a = \begin{pmatrix}1 & a & 0\\0 & 1 & 0\\0 & 0 & 2\end{pmatrix}$ est-elle diagonalisable ?

<details><summary>Voir le corrigé</summary>

**1)** $T$ est triangulaire : sa seule valeur propre est 2. Si elle était diagonalisable, on aurait $T = P(2I)P^{-1} = 2I$. Or $T \ne 2I$, donc $T$ **n'est pas diagonalisable**.

**2)** $M_a$ est triangulaire : $\mathrm{Sp}(M_a) = \{1, 2\}$. On a $\dim E_2 = 1$. Pour la valeur propre 1, $(M_a - I)X = 0$ équivaut à $ay = 0$ et $z = 0$.
- Si $a = 0$ : $z = 0$ seulement, donc $\dim E_1 = 2$ et la somme vaut 3. La matrice est diagonalisable (elle est même diagonale).
- Si $a \ne 0$ : $y = z = 0$, donc $\dim E_1 = 1$ et la somme vaut $2 < 3$.

$M_a$ est diagonalisable **si, et seulement si, $a = 0$**.

</details>

### Exercice 4 — Utiliser un polynôme annulateur

Soit $A = \begin{pmatrix}1 & 3\\1 & -1\end{pmatrix}$.
1. Calculez $A^2$ et donnez un polynôme annulateur.
2. Déduisez-en les valeurs propres possibles, puis les valeurs propres.
3. Montrez que $A$ est inversible et donnez $A^{-1}$ sans pivot.
4. $A$ est-elle diagonalisable ?

<details><summary>Voir le corrigé</summary>

**1)** $A^2 = \begin{pmatrix}4 & 0\\0 & 4\end{pmatrix} = 4I$. Le polynôme $X^2 - 4 = (X - 2)(X + 2)$ est annulateur.

**2)** Les valeurs propres possibles sont $2$ et $-2$. Pour 2 : $-x + 3y = 0$ admet la solution non nulle $(3, 1)$. Pour $-2$ : $3x + 3y = 0$ admet $(1, -1)$. Donc $\mathrm{Sp}(A) = \mathbf{\{-2, 2\}}$.

**3)** $A \times \dfrac{1}{4}A = I$, donc $A$ est inversible et $A^{-1} = \mathbf{\dfrac{1}{4}A}$.

**4)** $A$ est d'ordre 2 et a deux valeurs propres distinctes : elle est **diagonalisable**.

</details>

### Exercice 5 — Un endomorphisme de polynômes

Sur $E = \mathbb{R}_2[X]$, on pose $\varphi(P) = (X + 1)P'$.
1. Montrez que $\varphi$ est un endomorphisme de $E$.
2. Écrivez sa matrice dans la base $(1, X, X^2)$.
3. Déterminez ses valeurs propres. Est-il diagonalisable ?
4. Vérifiez que $1$, $X + 1$ et $(X + 1)^2$ sont des vecteurs propres.

<details><summary>Voir le corrigé</summary>

**1)** $\varphi(\lambda P + Q) = (X + 1)(\lambda P' + Q') = \lambda\varphi(P) + \varphi(Q)$ : $\varphi$ est linéaire. Si $\deg P \le 2$, alors $\deg P' \le 1$ et $\deg\varphi(P) \le 2$. Donc $\varphi$ est bien un **endomorphisme** de $E$.

**2)** $\varphi(1) = 0$, $\varphi(X) = 1 + X$ et $\varphi(X^2) = 2X(X + 1) = 2X + 2X^2$. La matrice est $\mathbf{\begin{pmatrix}0 & 1 & 0\\0 & 1 & 2\\0 & 0 & 2\end{pmatrix}}$.

**3)** Elle est triangulaire : les valeurs propres sont $\mathbf{0, 1, 2}$. Il y en a trois, distinctes, en dimension 3 : $\varphi$ est **diagonalisable**.

**4)** $\varphi(1) = 0 \times 1$. $\varphi(X + 1) = (X + 1) \times 1 = 1 \times (X + 1)$. $\varphi\big((X + 1)^2\big) = (X + 1) \times 2(X + 1) = 2(X + 1)^2$. Ces trois polynômes sont non nuls : ce sont des vecteurs propres pour 0, 1 et 2.

</details>

### Exercice 6 — Tourisme et artisanat à Marrakech

L'activité du tourisme $x_n$ et de l'artisanat $y_n$ d'une zone de Marrakech évolue ainsi (chiffres d'illustration) :
$$x_{n+1} = 1{,}1x_n + 0{,}1y_n \qquad\text{et}\qquad y_{n+1} = 0{,}2x_n + y_n.$$
1. Écrivez la matrice $T$ du modèle et trouvez ses valeurs propres.
2. Donnez un vecteur propre pour chacune.
3. Quelle répartition entre les deux activités reste constante dans le temps ? Quel est alors le taux de croissance ?

<details><summary>Voir le corrigé</summary>

**1)** $T = \begin{pmatrix}1{,}1 & 0{,}1\\0{,}2 & 1\end{pmatrix}$. L'équation est $\lambda^2 - 2{,}1\lambda + (1{,}1 - 0{,}02) = \lambda^2 - 2{,}1\lambda + 1{,}08 = 0$. Le discriminant vaut $4{,}41 - 4{,}32 = 0{,}09$, donc $\lambda = \dfrac{2{,}1 \pm 0{,}3}{2}$, soit $\mathbf{1{,}2}$ et $\mathbf{0{,}9}$.

**2)** Pour 1,2 : $-0{,}1x + 0{,}1y = 0$, donc $\mathbf{(1, 1)}$. Pour 0,9 : $0{,}2x + 0{,}1y = 0$, donc $\mathbf{(1, -2)}$.

**3)** Une activité étant positive, seul le vecteur $(1, 1)$ a un sens économique. Si $x_0 = y_0$, les deux activités restent égales et sont multipliées par 1,2 à chaque période : le taux de croissance commun est de **20 %**. La valeur propre se lit donc comme un coefficient de croissance équilibrée.

</details>
`,
    qcm: [
      { q: "Un vecteur propre est par définition :", choix: ["Nul", "De norme 1", "Non nul", "Orthogonal aux autres"], bonne: 2, explication: "Le vecteur nul vérifie toujours AX = λX : il est exclu." },
      { q: "0 est valeur propre de A si et seulement si :", choix: ["A = 0", "A n'est pas inversible", "A est diagonale", "tr(A) = 0"], bonne: 1, explication: "A − 0·I = A n'est pas inversible." },
      { q: "Les valeurs propres de la matrice de lignes (4, −2) et (1, 1) sont :", choix: ["4 et 1", "2 et 3", "−2 et 1", "1 et 6"], bonne: 1, explication: "Leur somme vaut 5 et leur produit vaut 6." },
      { q: "Si A² = 3A − 2I, les valeurs propres possibles de A sont :", choix: ["1 et 2", "−1 et −2", "3 et −2", "0 et 3"], bonne: 0, explication: "X² − 3X + 2 = (X − 1)(X − 2)." },
      { q: "Une racine d'un polynôme annulateur de A :", choix: ["Est toujours valeur propre de A", "N'est jamais valeur propre de A", "Est valeur propre de A⁻¹", "Peut ne pas être valeur propre de A"], bonne: 3, explication: "Pour A = I, X² − X est annulateur, mais 0 n'est pas valeur propre." },
      { q: "Une matrice d'ordre 3 qui a trois valeurs propres distinctes :", choix: ["Est diagonalisable", "Est symétrique", "N'est pas inversible", "Est triangulaire"], bonne: 0, explication: "C'est la condition suffisante de diagonalisation." },
      { q: "Une matrice d'ordre 3 a deux valeurs propres, avec des sous-espaces propres de dimensions 1 et 2 :", choix: ["Elle n'est pas diagonalisable", "On ne peut pas conclure", "Elle est diagonalisable", "Elle est nulle"], bonne: 2, explication: "1 + 2 = 3, l'ordre de la matrice." },
      { q: "A est diagonalisable et sa seule valeur propre est 5. Alors :", choix: ["A est nulle", "A = 5I", "A est triangulaire non diagonale", "C'est impossible"], bonne: 1, explication: "A = P(5I)P⁻¹ = 5I." },
      { q: "Les valeurs propres d'une matrice triangulaire sont :", choix: ["Toutes nulles", "Ses coefficients diagonaux", "Les sommes de ses lignes", "Impossibles à lire"], bonne: 1, explication: "A − λI est triangulaire : elle est non inversible si un terme diagonal est nul." },
      { q: "Si λ ≠ 0 est valeur propre d'une matrice inversible A, alors A⁻¹ a pour valeur propre :", choix: ["−λ", "λ", "1/λ", "λ²"], bonne: 2, explication: "AX = λX donne A⁻¹X = (1/λ)X." },
      { q: "La somme des dimensions des sous-espaces propres d'une matrice d'ordre n est :", choix: ["Toujours égale à n", "Au plus égale à n", "Au moins égale à n", "Égale au rang"], bonne: 1, explication: "Ils sont en somme directe dans un espace de dimension n." },
      { q: "Pour vérifier A = PDP⁻¹ sans calculer P⁻¹, on contrôle que :", choix: ["AP = PD", "PA = DP", "AD = DA", "P = D"], bonne: 0, explication: "En multipliant à droite par P, on obtient AP = PD." },
    ],
  },

  3: {
    titre: "Puissances de matrices, suites et chaînes de Markov",
    description: "Calcul de A^n, polynôme annulateur, binôme, systèmes de suites, matrice de transition et état stable, avec Python : cours ECS et 6 exercices corrigés.",
    resume: md`
## L'essentiel — Puissances, suites et chaînes de Markov

- $A = PDP^{-1} \Rightarrow A^n = PD^nP^{-1}$ (récurrence à rédiger).
- Polynôme annulateur $Q$ : $A^n = R_n(A)$, où $R_n$ est le reste de la division de $X^n$ par $Q$.
- Binôme : seulement si $BC = CB$ ; très utile pour $\lambda I + N$ avec $N$ nilpotente.
- Toujours contrôler la formule de $A^n$ pour $n = 0$ et $n = 1$.
- $u_{n+2} = au_{n+1} + bu_n$ : racines de $r^2 = ar + b$ ; $\alpha r_1^n + \beta r_2^n$, ou $(\alpha + \beta n)r^n$ si la racine est double.
- $X_{n+1} = AX_n + B$ : point fixe $U = AU + B$, puis $X_n = U + A^n(X_0 - U)$.
- Si $A$ est diagonalisable avec des valeurs propres dans $]-1, 1[$, alors $X_n \to U$.
- Chaîne de Markov : $m_{ij} = P(X_{n+1} = j \mid X_n = i)$ ; chaque ligne a pour somme 1.
- $\pi_{n+1} = \pi_nM$ et $\pi_n = \pi_0M^n$.
- État stable : $\pi M = \pi$, coefficients positifs de somme 1. La convergence doit être prouvée.
`,
    exercices: md`
### Exercice 2 — Puissance n-ième par diagonalisation

On reprend $A = \begin{pmatrix}5 & -3\\6 & -4\end{pmatrix} = PDP^{-1}$, avec $P = \begin{pmatrix}1 & 1\\1 & 2\end{pmatrix}$, $D = \begin{pmatrix}2 & 0\\0 & -1\end{pmatrix}$ et $P^{-1} = \begin{pmatrix}2 & -1\\-1 & 1\end{pmatrix}$.
1. Calculez $A^n$ pour $n \in \mathbb{N}$.
2. Contrôlez pour $n = 0$ et $n = 1$.
3. La formule reste-t-elle vraie pour $n = -1$ ?

<details><summary>Voir le corrigé</summary>

**1)** $PD^n = \begin{pmatrix}2^n & (-1)^n\\2^n & 2(-1)^n\end{pmatrix}$, puis en multipliant par $P^{-1}$ :
$$\mathbf{A^n = \begin{pmatrix}2 \cdot 2^n - (-1)^n & -2^n + (-1)^n\\2 \cdot 2^n - 2(-1)^n & -2^n + 2(-1)^n\end{pmatrix}}.$$

**2)** $n = 0$ : $\begin{pmatrix}1 & 0\\0 & 1\end{pmatrix}$. $n = 1$ : $\begin{pmatrix}5 & -3\\6 & -4\end{pmatrix}$. Les deux contrôles sont bons.

**3)** Pour $n = -1$, la formule donne $B = \begin{pmatrix}2 & -\frac{3}{2}\\3 & -\frac{5}{2}\end{pmatrix}$. On calcule $AB = \begin{pmatrix}10 - 9 & -\frac{15}{2} + \frac{15}{2}\\12 - 12 & -9 + 10\end{pmatrix} = I$. **Oui**, car $D$ est inversible et $A^{-1} = PD^{-1}P^{-1}$.

</details>

### Exercice 3 — Une matrice non diagonalisable

Soit $T = \begin{pmatrix}2 & 1 & 0\\0 & 2 & 1\\0 & 0 & 2\end{pmatrix}$ et $N = T - 2I$.
1. Calculez $N^2$ et $N^3$.
2. Déduisez-en $T^n$ pour $n \ge 2$.
3. La formule est-elle encore valable pour $n = 0$ et $n = 1$ ?

<details><summary>Voir le corrigé</summary>

**1)** $N = \begin{pmatrix}0 & 1 & 0\\0 & 0 & 1\\0 & 0 & 0\end{pmatrix}$, $N^2 = \begin{pmatrix}0 & 0 & 1\\0 & 0 & 0\\0 & 0 & 0\end{pmatrix}$ et $\mathbf{N^3 = 0}$.

**2)** $2I$ et $N$ commutent. La formule du binôme donne $T^n = 2^nI + n2^{n-1}N + \dfrac{n(n-1)}{2}2^{n-2}N^2$, soit
$$\mathbf{T^n = \begin{pmatrix}2^n & n2^{n-1} & n(n-1)2^{n-3}\\0 & 2^n & n2^{n-1}\\0 & 0 & 2^n\end{pmatrix}}.$$

**3)** **Oui** : pour $n = 0$, on trouve $I$, et pour $n = 1$, le coefficient $n(n - 1)$ est nul et l'on retrouve $T$.

</details>

### Exercice 4 — Suite récurrente d'ordre 2

Soit $u_0 = 1$, $u_1 = 5$ et $u_{n+2} = u_{n+1} + 2u_n$.
1. Exprimez $u_n$ en fonction de $n$.
2. Contrôlez avec $u_2$.
3. Déterminez la limite de $\dfrac{u_{n+1}}{u_n}$.

<details><summary>Voir le corrigé</summary>

**1)** L'équation $r^2 - r - 2 = 0$ a pour racines 2 et $-1$. Donc $u_n = \alpha 2^n + \beta(-1)^n$ avec $\alpha + \beta = 1$ et $2\alpha - \beta = 5$. On trouve $\alpha = 2$ et $\beta = -1$ : $\mathbf{u_n = 2^{n+1} - (-1)^n}$.

**2)** La récurrence donne $u_2 = 5 + 2 = 7$ ; la formule donne $8 - 1 = 7$.

**3)** $\dfrac{u_{n+1}}{u_n} = \dfrac{2^{n+2} + (-1)^n}{2^{n+1} - (-1)^n}$. En divisant par $2^{n+1}$, le rapport tend vers $\mathbf{2}$, la valeur propre de plus grande valeur absolue.

</details>

### Exercice 5 — Les stocks de deux dépôts

Un distributeur a un dépôt à Fès (stock $x_n$) et un à Meknès (stock $y_n$). Chaque semaine (chiffres d'illustration) :
$$x_{n+1} = 0{,}5x_n + 0{,}2y_n + 50 \qquad\text{et}\qquad y_{n+1} = 0{,}3x_n + 0{,}6y_n + 40.$$
Au départ, $x_0 = 100$ et $y_0 = 150$.
1. Écrivez le système sous la forme $X_{n+1} = AX_n + B$ et trouvez le point fixe $U$.
2. Déterminez les valeurs propres de $A$ et des vecteurs propres.
3. Exprimez $x_n$ et $y_n$, puis donnez les limites et interprétez.

<details><summary>Voir le corrigé</summary>

**1)** $A = \begin{pmatrix}0{,}5 & 0{,}2\\0{,}3 & 0{,}6\end{pmatrix}$ et $B = \begin{pmatrix}50\\40\end{pmatrix}$. Le point fixe vérifie $0{,}5x - 0{,}2y = 50$ et $-0{,}3x + 0{,}4y = 40$. En ajoutant le double de la première équation à la seconde : $0{,}7x = 140$. Donc $x = 200$, puis $y = 250$ : $\mathbf{U = (200, 250)}$.

**2)** $\lambda^2 - 1{,}1\lambda + 0{,}24 = 0$ a pour discriminant $1{,}21 - 0{,}96 = 0{,}25$. Donc $\lambda = \mathbf{0{,}8}$ ou $\mathbf{0{,}3}$. Vecteurs propres : $(2, 3)$ pour 0,8 et $(1, -1)$ pour 0,3.

**3)** $X_0 - U = (-100, -100) = a(2, 3) + b(1, -1)$ donne $5a = -200$, donc $a = -40$ et $b = -20$. Comme $X_n - U = A^n(X_0 - U)$ :
$$\mathbf{x_n = 200 - 80 \times 0{,}8^n - 20 \times 0{,}3^n} \qquad\text{et}\qquad \mathbf{y_n = 250 - 120 \times 0{,}8^n + 20 \times 0{,}3^n}.$$
Contrôle pour $n = 1$ : $200 - 64 - 6 = 130$, et la récurrence donne $50 + 30 + 50 = 130$. Les stocks tendent vers **200 et 250**, quel que soit le départ : c'est la place à prévoir dans les deux dépôts.

</details>

### Exercice 6 — Fidélité des clients d'un assureur

Chaque année, 85 % des clients d'un assureur de Rabat lui restent fidèles, et 10 % des clients de ses concurrents viennent chez lui (chiffres d'illustration). Sa part de marché de départ est $a_0 = 0{,}2$.
1. Écrivez la matrice de transition et la relation entre $a_{n+1}$ et $a_n$.
2. Exprimez $a_n$ et donnez sa limite.
3. À partir de quelle année la part dépasse-t-elle 35 % ? Écrivez un programme Python qui répond.

<details><summary>Voir le corrigé</summary>

**1)** $M = \begin{pmatrix}0{,}85 & 0{,}15\\0{,}10 & 0{,}90\end{pmatrix}$. D'après les probabilités totales, $a_{n+1} = 0{,}85a_n + 0{,}10(1 - a_n) = \mathbf{0{,}75a_n + 0{,}10}$.

**2)** Le point fixe vérifie $0{,}25\ell = 0{,}10$, soit $\ell = 0{,}4$. Donc $\mathbf{a_n = 0{,}4 - 0{,}2 \times 0{,}75^n}$, qui tend vers **40 %**.

**3)** $a_n > 0{,}35 \iff 0{,}75^n < 0{,}25 \iff n > \dfrac{\ln 0{,}25}{\ln 0{,}75} \approx 4{,}82$. La réponse est la **5ᵉ année** ($a_5 \approx 0{,}353$).

~~~python
a, n = 0.2, 0
while a <= 0.35:
    a = 0.75 * a + 0.10
    n = n + 1
print(n)   # affiche 5
~~~

</details>
`,
    qcm: [
      { q: "Si A = PDP⁻¹, alors A³ est égale à :", choix: ["P³D³P⁻³", "PD³P⁻¹", "3PDP⁻¹", "P⁻¹D³P"], bonne: 1, explication: "Les produits P⁻¹P se simplifient." },
      { q: "La formule du binôme pour (B + C)ⁿ exige :", choix: ["Que B et C soient inversibles", "Que B et C soient diagonales", "Que BC = CB", "Que BC = 0"], bonne: 2, explication: "Sans commutation, (B + C)² = B² + BC + CB + C²." },
      { q: "N est nilpotente avec N² = 0. Alors (I + N)ⁿ est égale à :", choix: ["I + Nⁿ", "I + nN", "nI + N", "I"], bonne: 1, explication: "Les termes du binôme contenant N² ou plus sont nuls." },
      { q: "Si A² = A + 2I, alors A³ est égale à :", choix: ["3A + 2I", "A + 4I", "2A + 3I", "A³ ne s'exprime pas"], bonne: 0, explication: "A³ = A² + 2A = (A + 2I) + 2A = 3A + 2I." },
      { q: "Le terme général d'une suite d'ordre 2 dont l'équation caractéristique a une racine double r est :", choix: ["αrⁿ + βrⁿ", "α + βrⁿ", "(α + βn)rⁿ", "αn + r"], bonne: 2, explication: "Il faut le facteur n pour avoir deux suites indépendantes." },
      { q: "Pour X(n+1) = AXn + B, le point fixe U vérifie :", choix: ["U = AU + B", "AU = B", "U = B", "AU = 0"], bonne: 0, explication: "Un point fixe reste inchangé par la relation." },
      { q: "Dans une matrice de transition écrite en lignes :", choix: ["La somme de chaque colonne vaut 1", "La somme de chaque ligne vaut 1", "La diagonale vaut 1", "Tous les coefficients sont égaux"], bonne: 1, explication: "Depuis un état, le système va forcément dans l'un des états." },
      { q: "La loi après n étapes est :", choix: ["π₀ + nM", "Mπ₀", "π₀Mⁿ", "π₀ⁿM"], bonne: 2, explication: "On applique n fois π(n+1) = πn M." },
      { q: "Un état stable π vérifie :", choix: ["πM = 0", "πM = π", "πM = 1", "M = π"], bonne: 1, explication: "La loi ne change plus d'une étape à la suivante." },
      { q: "On a a(n+1) = 0,75 a(n) + 0,10. La limite de la suite est :", choix: ["0,10", "0,75", "0,25", "0,40"], bonne: 3, explication: "0,25 ℓ = 0,10 donne ℓ = 0,40." },
      { q: "A est diagonalisable, avec des valeurs propres 0,8 et 0,3. Quand n tend vers l'infini, Aⁿ tend vers :", choix: ["La matrice nulle", "L'identité", "A", "L'infini"], bonne: 0, explication: "0,8ⁿ et 0,3ⁿ tendent vers 0." },
      { q: "En Python, la puissance n-ième d'une matrice carrée M s'obtient avec :", choix: ["M ** n", "n * M", "al.matrix_power(M, n)", "M ^ n"], bonne: 2, explication: "M ** n élève chaque coefficient à la puissance n, ce qui est différent." },
    ],
  },

  4: {
    titre: "Produit scalaire, projection et matrices symétriques",
    description: "Produit scalaire, Cauchy-Schwarz, Gram-Schmidt, projection orthogonale, moindres carrés et théorème spectral : cours ECS et 6 exercices corrigés.",
    resume: md`
## L'essentiel — Produit scalaire et matrices symétriques

- Produit scalaire : symétrique, bilinéaire, défini positif. $\lVert u\rVert = \sqrt{\langle u, u\rangle}$.
- Cauchy-Schwarz : $\lvert\langle u, v\rangle\rvert \le \lVert u\rVert\lVert v\rVert$ ; égalité si les vecteurs sont colinéaires.
- Pythagore : $u \perp v \iff \lVert u + v\rVert^2 = \lVert u\rVert^2 + \lVert v\rVert^2$.
- Une famille orthogonale de vecteurs non nuls est libre.
- Base orthonormée : $u = \sum\langle u, e_i\rangle e_i$ et $\lVert u\rVert^2 = \sum\langle u, e_i\rangle^2$.
- Gram-Schmidt : retirer les projections sur les vecteurs déjà construits, puis diviser par la norme.
- $p_F(u) = \sum\langle u, e_i\rangle e_i$, avec une base **orthonormée** de $F$ ; c'est le vecteur de $F$ le plus proche de $u$.
- Projection sur une droite dirigée par $n$ : $\dfrac{\langle u, n\rangle}{\lVert n\rVert^2}n$.
- Droite de régression : $a = \dfrac{\sum(x_i - \bar x)(y_i - \bar y)}{\sum(x_i - \bar x)^2}$ et $b = \bar y - a\bar x$.
- $A$ symétrique réelle : diagonalisable en base orthonormée, $A = QD\,{}^tQ$ avec $Q^{-1} = {}^tQ$.
- Signe de $^tXAX$ : donné par le signe des valeurs propres de $A$.
`,
    exercices: md`
### Exercice 2 — Une base orthonormée de l'espace

Dans $\mathbb{R}^3$ muni du produit scalaire canonique, on pose $u = (1, 2, 2)$ et $v = (2, 1, -2)$.
1. Calculez $\lVert u\rVert$, $\lVert v\rVert$ et $\langle u, v\rangle$.
2. Trouvez un vecteur $w$ orthogonal à $u$ et à $v$, puis une base orthonormée.
3. Donnez les coordonnées de $x = (3, 0, 3)$ dans cette base.

<details><summary>Voir le corrigé</summary>

**1)** $\lVert u\rVert = \sqrt{1 + 4 + 4} = \mathbf{3}$, $\lVert v\rVert = \sqrt{4 + 1 + 4} = \mathbf{3}$ et $\langle u, v\rangle = 2 + 2 - 4 = \mathbf{0}$.

**2)** $w = (a, b, c)$ vérifie $a + 2b + 2c = 0$ et $2a + b - 2c = 0$. La somme donne $3a + 3b = 0$, soit $b = -a$, puis $c = \dfrac{a}{2}$. On choisit $\mathbf{w = (2, -2, 1)}$, de norme 3. La base orthonormée est $\left(\dfrac{u}{3}, \dfrac{v}{3}, \dfrac{w}{3}\right)$.

**3)** $\left\langle x, \frac{u}{3}\right\rangle = \dfrac{3 + 6}{3} = 3$ ; $\left\langle x, \frac{v}{3}\right\rangle = \dfrac{6 - 6}{3} = 0$ ; $\left\langle x, \frac{w}{3}\right\rangle = \dfrac{6 + 3}{3} = 3$. Coordonnées : $\mathbf{(3, 0, 3)}$. Contrôle : $u + w = (3, 0, 3) = x$ et $3^2 + 0^2 + 3^2 = 18 = \lVert x\rVert^2$.

</details>

### Exercice 3 — Cauchy-Schwarz et répartition d'une production

1. Montrez que, pour tous réels $x, y, z$ : $(x + y + z)^2 \le 3(x^2 + y^2 + z^2)$.
2. Une entreprise de Tétouan doit produire 90 tonnes dans trois ateliers. Le coût est $x^2 + y^2 + z^2$ (en centaines de DH). Quelle répartition minimise le coût ?
3. Montrez que, pour $a, b, c > 0$ : $(a + b + c)\left(\dfrac{1}{a} + \dfrac{1}{b} + \dfrac{1}{c}\right) \ge 9$.

<details><summary>Voir le corrigé</summary>

**1)** On applique Cauchy-Schwarz à $(x, y, z)$ et $(1, 1, 1)$ : $\lvert x + y + z\rvert \le \sqrt{x^2 + y^2 + z^2} \times \sqrt{3}$. On élève au carré.

**2)** $x + y + z = 90$ donne $x^2 + y^2 + z^2 \ge \dfrac{8\,100}{3} = 2\,700$. L'égalité a lieu si $(x, y, z)$ est colinéaire à $(1, 1, 1)$, donc pour $\mathbf{x = y = z = 30}$. Le coût minimal est de 2 700 centaines de DH, soit **270 000 DH**.

**3)** Avec $u = (\sqrt{a}, \sqrt{b}, \sqrt{c})$ et $v = \left(\frac{1}{\sqrt{a}}, \frac{1}{\sqrt{b}}, \frac{1}{\sqrt{c}}\right)$, on a $\langle u, v\rangle = 3$. Donc $9 = \langle u, v\rangle^2 \le \lVert u\rVert^2\lVert v\rVert^2$, qui est l'inégalité demandée.

</details>

### Exercice 4 — Projection sur un plan

Soit $F = \mathrm{Vect}(u, v)$ avec $u = (1, 1, 0)$ et $v = (0, 1, 1)$, et $x = (1, 2, 3)$.
1. On cherche $p = au + bv$, la projection orthogonale de $x$ sur $F$. Écrivez les deux conditions d'orthogonalité.
2. Calculez $p$.
3. Déduisez-en la distance de $x$ à $F$.

<details><summary>Voir le corrigé</summary>

**1)** $\langle x - p, u\rangle = 0$ et $\langle x - p, v\rangle = 0$. Or $\lVert u\rVert^2 = \lVert v\rVert^2 = 2$, $\langle u, v\rangle = 1$, $\langle x, u\rangle = 3$ et $\langle x, v\rangle = 5$. On obtient $\mathbf{2a + b = 3}$ et $\mathbf{a + 2b = 5}$.

**2)** $a = \dfrac{1}{3}$ et $b = \dfrac{7}{3}$. Donc $\mathbf{p = \left(\dfrac{1}{3}, \dfrac{8}{3}, \dfrac{7}{3}\right)}$.

**3)** $x - p = \left(\dfrac{2}{3}, -\dfrac{2}{3}, \dfrac{2}{3}\right)$. Ce vecteur est bien orthogonal à $u$ et à $v$. La distance vaut $\sqrt{3 \times \dfrac{4}{9}} = \mathbf{\dfrac{2\sqrt{3}}{3}} \approx 1{,}155$.

</details>

### Exercice 5 — Approcher un polynôme

Sur $\mathbb{R}_2[X]$, on pose $\langle P, Q\rangle = \displaystyle\int_0^1 P(t)Q(t)\,dt$.
1. Construisez une base orthogonale de $\mathbb{R}_1[X]$ à partir de $(1, X)$.
2. Déterminez la projection orthogonale de $X^2$ sur $\mathbb{R}_1[X]$.
3. Quelle est la valeur minimale de $\displaystyle\int_0^1 (t^2 - at - b)^2\,dt$ ?

<details><summary>Voir le corrigé</summary>

**1)** $\lVert 1\rVert^2 = 1$ et $\langle X, 1\rangle = \dfrac{1}{2}$. Le deuxième vecteur est $X - \dfrac{1}{2}$. La base orthogonale est $\mathbf{\left(1, X - \dfrac{1}{2}\right)}$, avec $\left\lVert X - \dfrac{1}{2}\right\rVert^2 = \displaystyle\int_0^1\left(t - \frac{1}{2}\right)^2dt = \frac{1}{12}$.

**2)** $\langle X^2, 1\rangle = \dfrac{1}{3}$ et $\left\langle X^2, X - \dfrac{1}{2}\right\rangle = \dfrac{1}{4} - \dfrac{1}{6} = \dfrac{1}{12}$. Donc
$$p = \frac{1}{3} + \frac{1/12}{1/12}\left(X - \frac{1}{2}\right) = \mathbf{X - \frac{1}{6}}.$$

**3)** Le minimum est le carré de la distance de $X^2$ à $\mathbb{R}_1[X]$, atteint pour $a = 1$ et $b = -\dfrac{1}{6}$. D'après Pythagore, il vaut $\lVert X^2\rVert^2 - \lVert p\rVert^2 = \dfrac{1}{5} - \left(\dfrac{1}{3} - \dfrac{1}{6} + \dfrac{1}{36}\right) = \dfrac{1}{5} - \dfrac{7}{36} = \mathbf{\dfrac{1}{180}}$.

</details>

### Exercice 6 — Régression et forme quadratique

**Partie A.** Une boulangerie de Safi observe trois semaines : dépenses de promotion $x = (1, 2, 3)$ et ventes supplémentaires $y = (2, 4, 3)$, en milliers de DH (chiffres d'illustration).
1. Calculez la droite des moindres carrés $y = ax + b$.
2. Vérifiez que le vecteur des écarts est orthogonal à $(1, 1, 1)$ et à $x$.

**Partie B.** Soit $q(x, y) = 2x^2 + 2xy + 2y^2$.

3. Écrivez la matrice symétrique de $q$ et trouvez ses valeurs propres.
4. Déduisez-en le signe de $q$ et la nature de l'extremum en $(0, 0)$.

<details><summary>Voir le corrigé</summary>

**1)** $\bar x = 2$ et $\bar y = 3$. Numérateur : $(-1)(-1) + 0 \times 1 + 1 \times 0 = 1$. Dénominateur : $1 + 0 + 1 = 2$. Donc $a = 0{,}5$ et $b = 3 - 1 = 2$ : $\mathbf{y = 0{,}5x + 2}$.

**2)** Les valeurs ajustées sont 2,5 ; 3 ; 3,5 et les écarts $(-0{,}5 ; 1 ; -0{,}5)$. Leur somme est nulle, et $-0{,}5 + 2 - 1{,}5 = 0$ : **les deux orthogonalités sont vérifiées**. Avec trois points seulement, cette droite reste une simple indication.

**3)** $S = \begin{pmatrix}2 & 1\\1 & 2\end{pmatrix}$ : le coefficient de $xy$ se partage en deux. Les valeurs propres vérifient $\lambda^2 - 4\lambda + 3 = 0$, donc $\mathbf{1}$ et $\mathbf{3}$.

**4)** Les deux valeurs propres sont strictement positives, donc $q(x, y) > 0$ pour $(x, y) \ne (0, 0)$ : $q$ admet en $(0, 0)$ un **minimum global**, égal à 0.

</details>
`,
    qcm: [
      { q: "Le produit scalaire canonique de (1, 2, 2) et (2, 1, −2) vaut :", choix: ["8", "0", "−4", "9"], bonne: 1, explication: "2 + 2 − 4 = 0 : les vecteurs sont orthogonaux." },
      { q: "L'inégalité de Cauchy-Schwarz s'écrit :", choix: ["|⟨u, v⟩| ≤ ‖u‖ ‖v‖", "⟨u, v⟩ ≥ ‖u‖ ‖v‖", "‖u + v‖ = ‖u‖ + ‖v‖", "⟨u, v⟩ = 0"], bonne: 0, explication: "L'égalité correspond aux vecteurs colinéaires." },
      { q: "Une famille orthogonale de vecteurs non nuls est :", choix: ["Toujours orthonormée", "Liée", "Libre", "Toujours une base"], bonne: 2, explication: "Elle n'est une base que si elle contient assez de vecteurs." },
      { q: "Dans une base orthonormée, la coordonnée de u sur e_i est :", choix: ["‖u‖", "⟨u, e_i⟩", "⟨e_i, e_i⟩", "‖u‖ × ‖e_i‖"], bonne: 1, explication: "C'est l'intérêt principal d'une base orthonormée." },
      { q: "La projection orthogonale de u sur F est :", choix: ["Un vecteur orthogonal à F", "Le vecteur de F le plus proche de u", "Toujours nulle", "Le vecteur de F de plus grande norme"], bonne: 1, explication: "u − p(u) est orthogonal à F et la distance est minimale." },
      { q: "Les valeurs propres possibles d'une projection sont :", choix: ["0 et 1", "−1 et 1", "0 et 2", "Tous les réels"], bonne: 0, explication: "p ∘ p = p, donc X² − X est annulateur." },
      { q: "La projection de (3, 4, 5) sur la droite dirigée par (1, 1, 1) est :", choix: ["(3, 4, 5)", "(1, 1, 1)", "(4, 4, 4)", "(−1, 0, 1)"], bonne: 2, explication: "12/3 = 4, multiplié par (1, 1, 1)." },
      { q: "Une matrice symétrique réelle est :", choix: ["Toujours inversible", "Toujours diagonalisable", "Toujours positive", "Toujours diagonale"], bonne: 1, explication: "C'est le théorème spectral." },
      { q: "Q est une matrice de passage entre deux bases orthonormées. Son inverse est :", choix: ["−Q", "Q", "I", "Sa transposée"], bonne: 3, explication: "La transposée de Q multipliée par Q donne I." },
      { q: "La matrice symétrique de q(x, y) = 3x² + 4xy + y² a pour coefficient hors diagonale :", choix: ["4", "2", "8", "1"], bonne: 1, explication: "Le coefficient de xy se partage en deux." },
      { q: "Si toutes les valeurs propres d'une matrice symétrique A sont strictement positives, la forme associée est :", choix: ["Strictement positive hors de 0", "Négative", "Nulle", "De signe variable"], bonne: 0, explication: "C'est une somme de carrés à coefficients positifs." },
      { q: "La droite des moindres carrés passe toujours par :", choix: ["L'origine", "Le premier point", "Le point moyen", "Tous les points"], bonne: 2, explication: "b = ȳ − a x̄, donc ȳ = a x̄ + b." },
    ],
  },
};

export default chapitres;
