// Prépa ECT — Mathématiques : Algèbre. Compléments par chapitre : description SEO, résumé,
// exercices 2 à 6, QCM. Écrit le 2026-12-22 d'après les programmes de première et de deuxième année
// ECT (pas de structure d'espace vectoriel, déterminant limité à l'ordre 2, matrices d'ordre 3 au
// plus) et les sujets CNAEM option ECT 2014, 2015, 2017 et 2019.
const md = String.raw;

const chapitres = {
  1: {
    titre: "Systèmes linéaires et pivot de Gauss",
    description: "Opérations sur les lignes, pivot de Gauss, solution unique, aucune ou infinité de solutions, mise en équation : cours ECT et 6 exercices corrigés.",
    resume: md`
## L'essentiel — Systèmes linéaires

- Une équation linéaire s'écrit $ax + by + cz = d$ ; ni produit d'inconnues, ni carré.
- Un système linéaire a zéro, une ou une infinité de solutions.
- Opérations permises : $L_i \leftrightarrow L_j$ ; $L_i \leftarrow \alpha L_i$ avec $\alpha \ne 0$ ; $L_i \leftarrow L_i + \lambda L_j$ avec $j \ne i$.
- Chaque opération s'applique aussi au second membre.
- Pivot de Gauss : éliminer $x$, puis $y$, obtenir un système triangulaire, puis remonter.
- Pivot nul : échanger deux lignes.
- $0 = 0$ : équation inutile ; on garde une inconnue auxiliaire et l'on exprime les autres.
- $0 = d$ avec $d \ne 0$ : système incompatible, aucune solution.
- Système homogène : $(0, 0, 0)$ est toujours solution.
- Système de Cramer : système carré à solution unique ; en Python, <code>al.solve(A, B)</code>.
- Problème concret : nommer les inconnues, traduire, résoudre, vérifier, conclure.
`,
    exercices: md`
### Exercice 2 — Trois systèmes pour s'entraîner

Résolvez :
1. $\begin{cases}2x - y = 5\\3x + 4y = 2\end{cases}$
2. $\begin{cases}2x + 4y = 6\\x + 2y = 5\end{cases}$
3. $\begin{cases}x - y + 2z = 5\\2x + y - z = -1\\3x + 2y + z = 0\end{cases}$

<details><summary>Voir le corrigé</summary>

**1)** $L_2 \leftarrow 2L_2 - 3L_1$ donne $11y = -11$, donc $y = -1$, puis $2x = 4$. La solution est $\mathbf{(2, -1)}$.

**2)** $L_1 \leftarrow L_1 - 2L_2$ donne $0 = -4$. Le système n'a **aucune solution** : les deux droites sont parallèles et distinctes.

**3)** $L_2 \leftarrow L_2 - 2L_1$ et $L_3 \leftarrow L_3 - 3L_1$ donnent $3y - 5z = -11$ et $5y - 5z = -15$. La différence donne $2y = -4$, donc $y = -2$. Puis $5z = 3y + 11 = 5$, donc $z = 1$, et $x = 5 + y - 2z = 1$. La solution est $\mathbf{(1, -2, 1)}$. Contrôle : $3 - 4 + 1 = 0$.

</details>

### Exercice 3 — Un système qui dépend du second membre

On considère le système $\begin{cases}x + y - 2z = 1\\2x + 3y + z = 4\\3x + 4y - z = d\end{cases}$
1. Résolvez-le pour $d = 5$.
2. Que se passe-t-il pour $d = 6$ ?
3. Pour $d = 5$, donnez la solution telle que $x = y$.

<details><summary>Voir le corrigé</summary>

**1)** $L_2 \leftarrow L_2 - 2L_1$ donne $y + 5z = 2$ et $L_3 \leftarrow L_3 - 3L_1$ donne $y + 5z = d - 3$. Pour $d = 5$, les deux équations sont identiques. Donc $y = 2 - 5z$ et $x = 1 - y + 2z = -1 + 7z$. L'ensemble des solutions est $\mathbf{\{(-1 + 7z,\ 2 - 5z,\ z) \,;\ z \in \mathbb{R}\}}$.

**2)** Pour $d = 6$, on aurait $y + 5z = 2$ et $y + 5z = 3$ : c'est impossible. Il n'y a **aucune solution**.

**3)** $-1 + 7z = 2 - 5z$ donne $z = \dfrac{1}{4}$, puis $x = y = \dfrac{3}{4}$. La solution est $\mathbf{\left(\dfrac{3}{4}, \dfrac{3}{4}, \dfrac{1}{4}\right)}$.

</details>

### Exercice 4 — Composer un mélange d'épices

Un commerçant de Marrakech prépare 10 kg d'un mélange avec trois épices qui coûtent 60, 80 et 120 DH le kilo (prix d'illustration). Le mélange doit coûter 800 DH au total et contenir deux fois plus de la deuxième épice que de la troisième.
1. Écrivez le système.
2. Trouvez les quantités.
3. Peut-on obtenir un mélange à 700 DH avec les mêmes règles ? Et à 500 DH ?

<details><summary>Voir le corrigé</summary>

**1)** En kilos : $x + y + z = 10$, $60x + 80y + 120z = 800$ et $y = 2z$.

**2)** On remplace $y$ par $2z$ : $x = 10 - 3z$. La deuxième équation devient $600 - 180z + 160z + 120z = 800$, soit $100z = 200$. Donc $z = 2$, $y = 4$ et $x = 4$ : **4 kg, 4 kg et 2 kg**.

**3)** Le coût est $600 + 100z$. Pour 700 DH, $z = 1$, $y = 2$ et $x = 7$ : **c'est possible**. Pour 500 DH, il faudrait $z = -1$ : le système a une solution, mais une quantité négative n'a pas de sens. **C'est impossible.**

</details>

### Exercice 5 — Deux marchés liés

Le thé et le café sont en partie substituables. Les quantités demandées et offertes, en tonnes, dépendent des prix $p_1$ (thé) et $p_2$ (café), en DH le kilo (chiffres d'illustration) :
- thé : demande $100 - 2p_1 + p_2$, offre $-20 + 4p_1$ ;
- café : demande $80 + p_1 - 3p_2$, offre $-45 + 2p_2$.

1. Écrivez le système qui traduit l'équilibre des deux marchés.
2. Trouvez les prix et les quantités d'équilibre.
3. Pourquoi ne peut-on pas étudier un marché sans l'autre ?

<details><summary>Voir le corrigé</summary>

**1)** À l'équilibre, demande = offre sur chaque marché : $\begin{cases}6p_1 - p_2 = 120\\-p_1 + 5p_2 = 125\end{cases}$

**2)** De la première équation, $p_2 = 6p_1 - 120$. La seconde donne $-p_1 + 30p_1 - 600 = 125$, soit $29p_1 = 725$. Donc $\mathbf{p_1 = 25}$ DH et $\mathbf{p_2 = 30}$ DH. Les quantités sont $-20 + 100 = \mathbf{80}$ tonnes de thé et $-45 + 60 = \mathbf{15}$ tonnes de café. Contrôle par la demande : $100 - 50 + 30 = 80$ et $80 + 25 - 90 = 15$.

**3)** La demande de thé contient le prix du café, et réciproquement. Si le prix du café monte, une partie des acheteurs se tourne vers le thé : **les deux prix se déterminent ensemble**.

</details>

### Exercice 6 — Retrouver une fonction de coût

Une savonnerie de Fès pense que son coût total, en milliers de DH, est de la forme $C(q) = aq^2 + bq + c$, où $q$ est en tonnes. Elle a observé $C(1) = 15$, $C(2) = 24$ et $C(3) = 37$ (chiffres d'illustration).
1. Écrivez le système vérifié par $a$, $b$ et $c$, puis résolvez-le.
2. Que représente $c$ ?
3. Écrivez les lignes de Python qui résolvent ce système.

<details><summary>Voir le corrigé</summary>

**1)** $\begin{cases}a + b + c = 15\\4a + 2b + c = 24\\9a + 3b + c = 37\end{cases}$ On élimine $c$, qui a partout le coefficient 1 : $L_2 - L_1$ donne $3a + b = 9$ et $L_3 - L_2$ donne $5a + b = 13$. Donc $2a = 4$, $a = 2$, $b = 3$ et $c = 10$. Ainsi $\mathbf{C(q) = 2q^2 + 3q + 10}$.

**2)** $c = C(0)$ : ce sont les **coûts fixes**, 10 000 DH, payés même sans production.

**3)**
~~~python
import numpy as np
import numpy.linalg as al

A = np.array([[1, 1, 1], [4, 2, 1], [9, 3, 1]])
B = np.array([15, 24, 37])
print(al.solve(A, B))     # [ 2.  3. 10.]
~~~

</details>
`,
    qcm: [
      { q: "Laquelle de ces équations est linéaire ?", choix: ["xy + z = 1", "x² − y = 0", "3x − y + 2z = 7", "1/x + y = 2"], bonne: 2, explication: "Les inconnues sont seulement multipliées par des nombres, puis additionnées." },
      { q: "Un système linéaire peut avoir exactement :", choix: ["Une solution", "Deux solutions", "Trois solutions", "Dix solutions"], bonne: 0, explication: "Les seuls cas sont zéro, une ou une infinité de solutions." },
      { q: "Quelle opération est interdite ?", choix: ["Échanger L₁ et L₂", "Remplacer L₂ par L₂ − 3L₁", "Diviser L₃ par 2", "Multiplier L₁ par 0"], bonne: 3, explication: "Multiplier par 0 efface une équation : le système n'est plus équivalent." },
      { q: "Le pivot conduit à la ligne 0 = 3. Le système :", choix: ["A une infinité de solutions", "N'a aucune solution", "A pour solution (0, 0, 3)", "Est homogène"], bonne: 1, explication: "L'égalité est fausse quelles que soient les inconnues." },
      { q: "Le pivot conduit à la ligne 0 = 0. On peut dire que :", choix: ["Le système n'a pas de solution", "La solution est nulle", "Cette équation n'apporte rien de plus", "Il y a une erreur de calcul"], bonne: 2, explication: "Il faut continuer avec les équations restantes." },
      { q: "x + y = 10 et x − y = 4 donnent :", choix: ["x = 7 et y = 3", "x = 3 et y = 7", "x = 6 et y = 4", "x = 14 et y = −4"], bonne: 0, explication: "En additionnant, 2x = 14." },
      { q: "Un système homogène a toujours :", choix: ["Une infinité de solutions", "Aucune solution", "Exactement une solution", "Au moins la solution nulle"], bonne: 3, explication: "Il suffit de remplacer toutes les inconnues par 0." },
      { q: "Pour éliminer x de 3x + y = 4 avec x + 2y = 3 comme L₁, on remplace L₂ par :", choix: ["L₂ + 3L₁", "L₂ − 3L₁", "L₂ − L₁", "3L₂ − L₁"], bonne: 1, explication: "3x − 3x = 0." },
      { q: "Deux droites parallèles et distinctes correspondent à un système :", choix: ["Sans solution", "À solution unique", "À une infinité de solutions", "De Cramer"], bonne: 0, explication: "Elles n'ont aucun point commun." },
      { q: "Les solutions d'un système sont (1 + 2z, 3 − z, z). La solution telle que z = 2 est :", choix: ["(3, 2, 1)", "(1, 3, 0)", "(5, 1, 2)", "(4, 1, 2)"], bonne: 2, explication: "1 + 4 = 5 et 3 − 2 = 1." },
      { q: "Le coefficient prévu comme pivot est nul. On doit :", choix: ["Conclure qu'il n'y a pas de solution", "Diviser par 0", "Supprimer la ligne", "Échanger deux lignes"], bonne: 3, explication: "On cherche plus bas une ligne dont le coefficient est non nul." },
      { q: "En Python, al.solve(A, B) résout :", choix: ["AB = X", "AX = B", "XA = B", "A + X = B"], bonne: 1, explication: "A contient les coefficients et B les seconds membres." },
    ],
  },

  2: {
    titre: "Calcul matriciel et matrices inversibles",
    description: "Produit de matrices, transposée, matrice inversible, formule d'ordre 2, inverse par le pivot ou par une relation : cours ECT et 6 exercices corrigés.",
    resume: md`
## L'essentiel — Calcul matriciel

- $AB$ existe si le nombre de colonnes de $A$ est égal au nombre de lignes de $B$ ; format $(n, p) \times (p, q) = (n, q)$.
- Coefficient $(i, j)$ de $AB$ : ligne $i$ de $A$ par colonne $j$ de $B$.
- En général $AB \ne BA$ ; un produit peut être nul sans facteur nul.
- $(A + B)^2 = A^2 + AB + BA + B^2$.
- Transposée : $^t(AB) = {}^tB\,{}^tA$ ; symétrique : $^tA = A$.
- $A$ inversible : il existe $B$ avec $AB = I$ ; alors $A^{-1} = B$.
- $(AB)^{-1} = B^{-1}A^{-1}$.
- Ordre 2 : $ad - bc \ne 0$ et $A^{-1} = \dfrac{1}{ad - bc}\begin{pmatrix}d & -b\\-c & a\end{pmatrix}$.
- Diagonale ou triangulaire : inversible si aucun coefficient diagonal n'est nul.
- Ordre 3 : résoudre $AX = Y$ avec $Y$ quelconque, ou utiliser une relation où figure $I$.
- $AX = 0$ avec $X \ne 0$ : $A$ n'est pas inversible.
`,
    exercices: md`
### Exercice 2 — Produits possibles et impossibles

Soit $A = \begin{pmatrix}1 & 2\\0 & -1\end{pmatrix}$, $B = \begin{pmatrix}3 & 1\\1 & 0\end{pmatrix}$ et $C = \begin{pmatrix}1 & 0 & 2\\-1 & 1 & 0\end{pmatrix}$.
1. Calculez $AB$ et $BA$. Que remarquez-vous ?
2. Les produits $AC$ et $CA$ existent-ils ? Calculez ceux qui existent.
3. Calculez $A^2$ et déduisez-en $A^{-1}$.
4. Écrivez la transposée de $C$.

<details><summary>Voir le corrigé</summary>

**1)** $AB = \begin{pmatrix}5 & 1\\-1 & 0\end{pmatrix}$ et $BA = \begin{pmatrix}3 & 5\\1 & 2\end{pmatrix}$ : $\mathbf{AB \ne BA}$.

**2)** $A$ a 2 colonnes et $C$ a 2 lignes : $\mathbf{AC}$ **existe** et $AC = \begin{pmatrix}-1 & 2 & 2\\1 & -1 & 0\end{pmatrix}$. $C$ a 3 colonnes et $A$ a 2 lignes : $\mathbf{CA}$ **n'existe pas**.

**3)** $A^2 = \begin{pmatrix}1 & 2 - 2\\0 & 1\end{pmatrix} = I$. Donc $A \times A = I$ et $\mathbf{A^{-1} = A}$.

**4)** $^tC = \begin{pmatrix}1 & -1\\0 & 1\\2 & 0\end{pmatrix}$ : trois lignes et deux colonnes.

</details>

### Exercice 3 — Un inverse donné, trois systèmes résolus

Soit $P = \begin{pmatrix}1 & 1 & 0\\0 & 1 & 1\\1 & 0 & 1\end{pmatrix}$ et $Q = \begin{pmatrix}1 & -1 & 1\\1 & 1 & -1\\-1 & 1 & 1\end{pmatrix}$.
1. Calculez $PQ$ et déduisez-en $P^{-1}$.
2. Écrivez sous la forme $PX = Y$ le système $x + y = 7$, $y + z = 9$ et $x + z = 8$, puis résolvez-le avec $P^{-1}$.
3. Résolvez de même le système de seconds membres $a$, $b$ et $c$. Quel est l'avantage de cette méthode ?

<details><summary>Voir le corrigé</summary>

**1)** $PQ = 2I$, donc $P \times \dfrac{1}{2}Q = I$ : $P$ est inversible et $\mathbf{P^{-1} = \dfrac{1}{2}Q}$.

**2)** $X = \dfrac{1}{2}Q\begin{pmatrix}7\\9\\8\end{pmatrix} = \dfrac{1}{2}\begin{pmatrix}7 - 9 + 8\\7 + 9 - 8\\-7 + 9 + 8\end{pmatrix} = \mathbf{\begin{pmatrix}3\\4\\5\end{pmatrix}}$.

**3)** $x = \dfrac{a - b + c}{2}$, $y = \dfrac{a + b - c}{2}$ et $z = \dfrac{-a + b + c}{2}$. Une fois l'inverse connu, **on résout tous les systèmes de même matrice** sans refaire le pivot.

</details>

### Exercice 4 — Calculer un inverse par le pivot

Soit $A = \begin{pmatrix}1 & 2 & 1\\2 & 5 & 3\\1 & 3 & 3\end{pmatrix}$.
1. Résolvez le système $AX = Y$, où $Y$ a pour coefficients $a$, $b$ et $c$.
2. Déduisez-en que $A$ est inversible et donnez $A^{-1}$.
3. Vérifiez la première ligne du produit $AA^{-1}$.

<details><summary>Voir le corrigé</summary>

**1)** $L_2 \leftarrow L_2 - 2L_1$ donne $y + z = b - 2a$. $L_3 \leftarrow L_3 - L_1$ donne $y + 2z = c - a$. Par différence, $z = a - b + c$. Puis $y = b - 2a - z = -3a + 2b - c$, et $x = a - 2y - z = 6a - 3b + c$.

**2)** Le système a une solution unique pour tout second membre, donc $A$ est **inversible** et
$$A^{-1} = \begin{pmatrix}6 & -3 & 1\\-3 & 2 & -1\\1 & -1 & 1\end{pmatrix}.$$

**3)** $(6 - 6 + 1,\ -3 + 4 - 1,\ 1 - 2 + 1) = \mathbf{(1, 0, 0)}$. On remarque que $A$ est symétrique et que son inverse l'est aussi.

</details>

### Exercice 5 — Un inverse par une relation

Soit $A = \begin{pmatrix}0 & 1 & 1\\1 & 0 & 1\\1 & 1 & 0\end{pmatrix}$.
1. Calculez $A^2$ et vérifiez que $A^2 = A + 2I$.
2. Montrez que $A$ est inversible et calculez $A^{-1}$.
3. Exprimez $A^3$ en fonction de $A$ et de $I$.
4. Une matrice $M$ vérifie $M^2 = 3M$ et $M \ne 3I$. Montrez que $M$ n'est pas inversible.

<details><summary>Voir le corrigé</summary>

**1)** $A^2 = \begin{pmatrix}2 & 1 & 1\\1 & 2 & 1\\1 & 1 & 2\end{pmatrix}$, et $A + 2I$ est la **même matrice**.

**2)** $A^2 - A = 2I$, soit $A \times \dfrac{1}{2}(A - I) = I$. Donc $A$ est inversible et $\mathbf{A^{-1} = \dfrac{1}{2}(A - I) = \dfrac{1}{2}\begin{pmatrix}-1 & 1 & 1\\1 & -1 & 1\\1 & 1 & -1\end{pmatrix}}$.

**3)** $A^3 = A \times A^2 = A^2 + 2A = (A + 2I) + 2A = \mathbf{3A + 2I}$.

**4)** Si $M$ était inversible, on multiplierait $M^2 = 3M$ par $M^{-1}$ et l'on obtiendrait $M = 3I$. C'est exclu par l'énoncé, donc $M$ **n'est pas inversible**.

</details>

### Exercice 6 — Marges de trois boutiques

Une marque d'uniformes scolaires vend des chemises et des pantalons à Rabat, Salé et Témara (chiffres d'illustration). Les quantités du mois sont dans $M$, une ligne par ville, et les marges unitaires en DH sont dans $U$ :
$$M = \begin{pmatrix}40 & 25\\30 & 50\\60 & 20\end{pmatrix}, \qquad U = \begin{pmatrix}15\\20\end{pmatrix}.$$

1. Calculez $MU$ et interprétez le résultat.
2. On pose $L = \begin{pmatrix}1 & 1 & 1\end{pmatrix}$. Que donne $LM$ ? Et $LMU$ ?
3. Le mois suivant, les ventes de chemises augmentent de 10 % et celles de pantalons baissent de 20 % dans chaque ville. Trouvez une matrice diagonale $K$ telle que les nouvelles quantités soient $MK$.
4. Calculez la nouvelle marge totale.

<details><summary>Voir le corrigé</summary>

**1)** $MU = \begin{pmatrix}600 + 500\\450 + 1\,000\\900 + 400\end{pmatrix} = \mathbf{\begin{pmatrix}1\,100\\1\,450\\1\,300\end{pmatrix}}$ : la **marge de chaque boutique**, en DH.

**2)** $LM = \begin{pmatrix}130 & 95\end{pmatrix}$ : le **total vendu de chaque article**. $LMU = 130 \times 15 + 95 \times 20 = \mathbf{3\,850}$ DH : la marge totale.

**3)** Multiplier à droite par une matrice diagonale multiplie les **colonnes** : $\mathbf{K = \begin{pmatrix}1{,}1 & 0\\0 & 0{,}8\end{pmatrix}}$ et $MK = \begin{pmatrix}44 & 20\\33 & 40\\66 & 16\end{pmatrix}$.

**4)** On vend 143 chemises et 76 pantalons : $143 \times 15 + 76 \times 20 = 2\,145 + 1\,520 = \mathbf{3\,665}$ DH. La marge totale baisse de 185 DH, malgré la hausse des ventes de chemises.

</details>
`,
    qcm: [
      { q: "A est de format (2, 3) et B de format (3, 4). Le produit AB est de format :", choix: ["(3, 3)", "(2, 4)", "(4, 2)", "Il n'existe pas"], bonne: 1, explication: "On garde les lignes de A et les colonnes de B." },
      { q: "Pour deux matrices carrées A et B, l'égalité AB = BA est :", choix: ["Toujours vraie", "Toujours fausse", "Vraie si A est inversible", "Fausse en général"], bonne: 3, explication: "On dit que A et B commutent quand elle est vraie." },
      { q: "det(A) pour A = (3 1 ; 4 2) vaut :", choix: ["2", "10", "−2", "5"], bonne: 0, explication: "3 × 2 − 1 × 4 = 2." },
      { q: "(A + B)² est égal à :", choix: ["A² + B²", "A² + 2AB + B²", "A² + AB + BA + B²", "(AB)²"], bonne: 2, explication: "On ne regroupe AB et BA que si les matrices commutent." },
      { q: "Si PQ = 3I, alors :", choix: ["P⁻¹ = 3Q", "P⁻¹ = Q/3", "P⁻¹ = Q", "P n'est pas inversible"], bonne: 1, explication: "P × (Q/3) = I." },
      { q: "(AB)⁻¹ est égal à :", choix: ["B⁻¹A⁻¹", "A⁻¹B⁻¹", "AB", "BA"], bonne: 0, explication: "AB × B⁻¹A⁻¹ = A I A⁻¹ = I." },
      { q: "Une matrice triangulaire de diagonale 2, 0, 5 est :", choix: ["Inversible", "Égale à I", "Symétrique", "Non inversible"], bonne: 3, explication: "Il y a un zéro sur la diagonale." },
      { q: "A² = 4I. Alors A⁻¹ est égal à :", choix: ["4A", "A − 4I", "A/4", "A²/4"], bonne: 2, explication: "A × (A/4) = I." },
      { q: "On factorise A² − 5A en :", choix: ["A(A − 5)", "A(A − 5I)", "5A(A − I)", "(A − 5)²"], bonne: 1, explication: "A − 5 n'a pas de sens : on soustrait une matrice." },
      { q: "Une matrice symétrique vérifie :", choix: ["A⁻¹ = A", "A² = A", "AX = X", "Sa transposée est égale à A"], bonne: 3, explication: "Les coefficients (i, j) et (j, i) sont égaux." },
      { q: "On trouve une colonne X non nulle telle que AX = 0. Alors :", choix: ["A n'est pas inversible", "A = 0", "A est inversible", "A = I"], bonne: 0, explication: "Si A était inversible, on aurait X = 0." },
      { q: "La solution de AX = Y, avec A inversible, est :", choix: ["X = YA⁻¹", "X = Y/A", "X = A⁻¹Y", "X = AY"], bonne: 2, explication: "On multiplie les deux membres par A⁻¹, à gauche." },
    ],
  },

  3: {
    titre: "Valeurs propres et matrices diagonalisables",
    description: "Vecteur propre, polynôme annulateur, valeurs propres d'une matrice d'ordre 2 ou triangulaire, égalité AP = PD : cours ECT et 6 exercices corrigés.",
    resume: md`
## L'essentiel — Valeurs propres et diagonalisation

- $\lambda$ valeur propre de $A$ : il existe $X \ne 0$ avec $AX = \lambda X$ ; $X$ est un vecteur propre.
- Tout multiple non nul d'un vecteur propre est un vecteur propre.
- Polynôme annulateur : $Q(A) = 0$, où la constante $c$ devient $cI$.
- Toute valeur propre est racine d'un polynôme annulateur ; la réciproque est fausse.
- Ordre 2 : $x^2 - (a + d)x + (ad - bc)$ ; ses racines réelles sont les valeurs propres.
- Triangulaire : les valeurs propres sont les coefficients diagonaux.
- Vecteur propre : résoudre $(A - \lambda I)X = 0$ et choisir une solution non nulle.
- Diagonalisable : $D = P^{-1}AP$ ; les colonnes de $P$ sont des vecteurs propres, dans l'ordre de $D$.
- En pratique : vérifier que $P$ est inversible et que $AP = PD$.
- $n$ valeurs propres distinctes pour une matrice d'ordre $n$ : elle est diagonalisable.
- Une seule valeur propre $\lambda$ et $A \ne \lambda I$ : $A$ n'est pas diagonalisable.
- $A$ est inversible si et seulement si 0 n'est pas valeur propre.
`,
    exercices: md`
### Exercice 2 — Trois matrices d'ordre 2

Pour chaque matrice, trouvez les valeurs propres, un vecteur propre pour chacune, et dites si la matrice est diagonalisable.
1. $A = \begin{pmatrix}5 & -2\\1 & 2\end{pmatrix}$
2. $B = \begin{pmatrix}1 & 2\\3 & 2\end{pmatrix}$
3. $C = \begin{pmatrix}3 & 1\\-1 & 1\end{pmatrix}$

<details><summary>Voir le corrigé</summary>

**1)** $x^2 - 7x + 12 = (x - 3)(x - 4)$ : valeurs propres **3 et 4**. Pour 3 : $2x - 2y = 0$, on choisit $\begin{pmatrix}1\\1\end{pmatrix}$. Pour 4 : $x - 2y = 0$, on choisit $\begin{pmatrix}2\\1\end{pmatrix}$. Deux valeurs propres distinctes à l'ordre 2 : $A$ est **diagonalisable**.

**2)** $x^2 - 3x - 4 = (x - 4)(x + 1)$ : valeurs propres **4 et −1**. Pour 4 : $-3x + 2y = 0$, on choisit $\begin{pmatrix}2\\3\end{pmatrix}$. Pour $-1$ : $2x + 2y = 0$, on choisit $\begin{pmatrix}1\\-1\end{pmatrix}$. $B$ est **diagonalisable**.

**3)** $x^2 - 4x + 4 = (x - 2)^2$ : une seule valeur propre, **2**. Le système $x + y = 0$ donne $\begin{pmatrix}1\\-1\end{pmatrix}$. Si $C$ était diagonalisable, on aurait $D = 2I$ et $C = P(2I)P^{-1} = 2I$, ce qui est faux. $C$ **n'est pas diagonalisable**.

</details>

### Exercice 3 — Une matrice triangulaire

Soit $A = \begin{pmatrix}1 & 1 & 1\\0 & 2 & 1\\0 & 0 & 3\end{pmatrix}$.
1. Donnez les valeurs propres de $A$ sans calcul. $A$ est-elle inversible ? Diagonalisable ?
2. Trouvez un vecteur propre pour chaque valeur propre.
3. Donnez $P$ et $D$, puis vérifiez que $AP = PD$.

<details><summary>Voir le corrigé</summary>

**1)** $A$ est triangulaire : ses valeurs propres sont **1, 2 et 3**. Aucune n'est nulle, donc $A$ est **inversible**. Elles sont distinctes, donc $A$ est **diagonalisable**.

**2)** Pour 1 : $y + z = 0$, $y + z = 0$ et $2z = 0$, donc $y = z = 0$ : $\begin{pmatrix}1\\0\\0\end{pmatrix}$. Pour 2 : $-x + y + z = 0$ et $z = 0$, donc $x = y$ : $\begin{pmatrix}1\\1\\0\end{pmatrix}$. Pour 3 : $-2x + y + z = 0$ et $-y + z = 0$, donc $x = y = z$ : $\begin{pmatrix}1\\1\\1\end{pmatrix}$.

**3)** $P = \begin{pmatrix}1 & 1 & 1\\0 & 1 & 1\\0 & 0 & 1\end{pmatrix}$ et $D = \begin{pmatrix}1 & 0 & 0\\0 & 2 & 0\\0 & 0 & 3\end{pmatrix}$. On trouve $AP = PD = \mathbf{\begin{pmatrix}1 & 2 & 3\\0 & 2 & 3\\0 & 0 & 3\end{pmatrix}}$. $P$ est inversible, car elle est triangulaire sans zéro sur la diagonale.

</details>

### Exercice 4 — Des vecteurs propres donnés par l'énoncé

Soit $A = \begin{pmatrix}3 & 1 & 1\\1 & 3 & 1\\1 & 1 & 3\end{pmatrix}$, $V_1 = \begin{pmatrix}1\\1\\1\end{pmatrix}$, $V_2 = \begin{pmatrix}1\\-1\\0\end{pmatrix}$ et $V_3 = \begin{pmatrix}1\\0\\-1\end{pmatrix}$.
1. Montrez que $V_1$, $V_2$ et $V_3$ sont des vecteurs propres de $A$.
2. Montrez que $A^2 = 7A - 10I$. Déduisez-en toutes les valeurs propres de $A$.
3. On note $P$ la matrice de colonnes $V_1$, $V_2$ et $V_3$. Vérifiez que $P^{-1} = \dfrac{1}{3}\begin{pmatrix}1 & 1 & 1\\1 & -2 & 1\\1 & 1 & -2\end{pmatrix}$ et concluez.
4. Exprimez $A^{-1}$ en fonction de $A$ et de $I$.

<details><summary>Voir le corrigé</summary>

**1)** $AV_1 = \begin{pmatrix}5\\5\\5\end{pmatrix} = 5V_1$, $AV_2 = \begin{pmatrix}2\\-2\\0\end{pmatrix} = 2V_2$ et $AV_3 = \begin{pmatrix}2\\0\\-2\end{pmatrix} = 2V_3$. Les valeurs propres associées sont **5, 2 et 2**.

**2)** $A^2 = \begin{pmatrix}11 & 7 & 7\\7 & 11 & 7\\7 & 7 & 11\end{pmatrix}$, et $7A - 10I$ donne la même matrice. Donc $x^2 - 7x + 10 = (x - 2)(x - 5)$ est annulateur : les seules valeurs propres possibles sont 2 et 5, et la question 1 les confirme. Les valeurs propres sont **2 et 5**.

**3)** $P = \begin{pmatrix}1 & 1 & 1\\1 & -1 & 0\\1 & 0 & -1\end{pmatrix}$. Le produit de $P$ par la matrice proposée donne $I$, donc $P$ est inversible. Comme $AP = PD$ avec $D = \begin{pmatrix}5 & 0 & 0\\0 & 2 & 0\\0 & 0 & 2\end{pmatrix}$, $A$ est **diagonalisable**, alors qu'elle n'a que deux valeurs propres.

**4)** $7A - A^2 = 10I$, donc $\mathbf{A^{-1} = \dfrac{1}{10}(7I - A)}$.

</details>

### Exercice 5 — Racine ou valeur propre ?

1. Soit $A = 2I$. Vérifiez que $(x - 2)(x - 5)$ est un polynôme annulateur de $A$. Le nombre 5 est-il une valeur propre de $A$ ?
2. Soit $B = \begin{pmatrix}2 & -2\\1 & -1\end{pmatrix}$. Montrez que $B^2 = B$. Quelles sont les valeurs propres possibles ?
3. Trouvez un vecteur propre pour chacune et diagonalisez $B$.
4. Que vaut $B^n$ pour $n \ge 1$ ?

<details><summary>Voir le corrigé</summary>

**1)** $(A - 2I)(A - 5I) = 0 \times (-3I) = 0$ : le polynôme est bien annulateur. Mais $AX = 2X$ pour toute colonne $X$, donc $AX = 5X$ impose $X = 0$. **5 n'est pas une valeur propre** : une racine n'est qu'une candidate.

**2)** $B^2 = \begin{pmatrix}4 - 2 & -4 + 2\\2 - 1 & -2 + 1\end{pmatrix} = B$. Le polynôme $x^2 - x = x(x - 1)$ est annulateur : valeurs possibles **0 et 1**.

**3)** Pour 0 : $2x - 2y = 0$, soit $\begin{pmatrix}1\\1\end{pmatrix}$. Pour 1 : $x - 2y = 0$, soit $\begin{pmatrix}2\\1\end{pmatrix}$. Donc $P = \begin{pmatrix}1 & 2\\1 & 1\end{pmatrix}$, dont le déterminant vaut $-1 \ne 0$, et $\mathbf{D = \begin{pmatrix}0 & 0\\0 & 1\end{pmatrix}}$.

**4)** $B^2 = B$, donc $B^3 = B^2 \times B = B^2 = B$, et ainsi de suite : $\mathbf{B^n = B}$ pour tout $n \ge 1$.

</details>

### Exercice 6 — Les racines carrées d'une matrice

Soit $A = \begin{pmatrix}-2 & 3\\-6 & 7\end{pmatrix}$, $P = \begin{pmatrix}1 & 1\\1 & 2\end{pmatrix}$ et $D = \begin{pmatrix}1 & 0\\0 & 4\end{pmatrix}$. On cherche les matrices $M$ telles que $M^2 = A$.
1. Calculez $P^{-1}$ et vérifiez que $A = PDP^{-1}$.
2. On pose $N = P^{-1}MP$. Montrez que $M^2 = A$ équivaut à $N^2 = D$.
3. Montrez que, si $N^2 = D$, alors $ND = DN$. Déduisez-en que $N$ est diagonale.
4. Combien l'équation $M^2 = A$ a-t-elle de solutions ? Calculez celle dont les valeurs propres sont positives.

<details><summary>Voir le corrigé</summary>

**1)** $\det(P) = 1$, donc $P^{-1} = \begin{pmatrix}2 & -1\\-1 & 1\end{pmatrix}$. $PD = \begin{pmatrix}1 & 4\\1 & 8\end{pmatrix}$ et $PDP^{-1} = \begin{pmatrix}2 - 4 & -1 + 4\\2 - 8 & -1 + 8\end{pmatrix} = \mathbf{A}$.

**2)** $N^2 = P^{-1}MPP^{-1}MP = P^{-1}M^2P$. Si $M^2 = A$, alors $N^2 = P^{-1}AP = D$. Réciproquement, si $N^2 = D$, alors $M^2 = PN^2P^{-1} = PDP^{-1} = A$.

**3)** $ND = N \times N^2 = N^3 = N^2 \times N = DN$. On note $N = \begin{pmatrix}a & b\\c & d\end{pmatrix}$ : $ND = \begin{pmatrix}a & 4b\\c & 4d\end{pmatrix}$ et $DN = \begin{pmatrix}a & b\\4c & 4d\end{pmatrix}$. Donc $4b = b$ et $c = 4c$, d'où $b = c = 0$ : $N$ est **diagonale**.

**4)** $N^2 = D$ donne $a^2 = 1$ et $d^2 = 4$, soit $a = \pm 1$ et $d = \pm 2$ : **4 solutions**. Pour $a = 1$ et $d = 2$ : $M = P\begin{pmatrix}1 & 0\\0 & 2\end{pmatrix}P^{-1} = \begin{pmatrix}1 & 2\\1 & 4\end{pmatrix}\begin{pmatrix}2 & -1\\-1 & 1\end{pmatrix} = \mathbf{\begin{pmatrix}0 & 1\\-2 & 3\end{pmatrix}}$. Contrôle : son carré est bien $A$. Le sujet de 2019 posait la même question avec $M^3 = A$.

</details>
`,
    qcm: [
      { q: "X est un vecteur propre de A si :", choix: ["AX = 0", "X est non nul et AX = λX pour un réel λ", "X = A", "AX = X + λ"], bonne: 1, explication: "La colonne nulle est toujours exclue." },
      { q: "Les valeurs propres de la matrice triangulaire (2 7 ; 0 −3) sont :", choix: ["2 et 7", "−6 et 1", "2 et −3", "7 et 0"], bonne: 2, explication: "On les lit sur la diagonale." },
      { q: "Pour A = (4 1 ; 2 3), un polynôme annulateur est :", choix: ["x² − 7x + 10", "x² + 7x + 10", "x² − 10x + 7", "x² − 7x − 10"], bonne: 0, explication: "a + d = 7 et ad − bc = 10." },
      { q: "A² − 5A + 6I = 0. Les valeurs propres possibles de A sont :", choix: ["5 et 6", "−2 et −3", "1 et 6", "2 et 3"], bonne: 3, explication: "x² − 5x + 6 = (x − 2)(x − 3)." },
      { q: "Une racine d'un polynôme annulateur de A est :", choix: ["Toujours une valeur propre", "Une valeur propre possible, à confirmer", "Jamais une valeur propre", "Un vecteur propre"], bonne: 1, explication: "Il faut trouver un vecteur propre pour conclure." },
      { q: "Si X est vecteur propre pour la valeur propre 3, alors 2X est vecteur propre pour :", choix: ["6", "5", "3", "3/2"], bonne: 2, explication: "A(2X) = 2AX = 3(2X)." },
      { q: "Dans D = P⁻¹AP, les colonnes de P sont :", choix: ["Des vecteurs propres de A", "Les valeurs propres de A", "Les lignes de A", "Des colonnes nulles"], bonne: 0, explication: "Elles sont rangées dans le même ordre que les valeurs propres de D." },
      { q: "0 est valeur propre de A. Alors A est :", choix: ["Nulle", "Diagonale", "Inversible", "Non inversible"], bonne: 3, explication: "Il existe X non nul avec AX = 0." },
      { q: "Une matrice d'ordre 3 a pour valeurs propres −1, 2 et 5. Elle est :", choix: ["Non inversible", "Diagonalisable", "Symétrique", "Triangulaire"], bonne: 1, explication: "Trois valeurs propres distinctes à l'ordre 3 suffisent." },
      { q: "La matrice (1 5 ; 0 1) :", choix: ["Est diagonale", "Est diagonalisable", "N'est pas diagonalisable", "N'est pas inversible"], bonne: 2, explication: "Sa seule valeur propre est 1 et elle est différente de I." },
      { q: "Si Q(x) = x² + 3, alors Q(A) est égal à :", choix: ["A² + 3", "A² + 3A", "(A + 3I)²", "A² + 3I"], bonne: 3, explication: "La constante devient un multiple de I." },
      { q: "Pour chercher un vecteur propre associé à λ, on résout :", choix: ["(A − λI)X = 0", "AX = I", "(A − λ)X = 1", "AX = 0"], bonne: 0, explication: "Le système doit avoir d'autres solutions que la colonne nulle." },
    ],
  },

  4: {
    titre: "Puissances de matrices, suites et chaînes de Markov",
    description: "Calcul de Aⁿ, récurrence, formule du binôme, systèmes de suites, suites d'ordre 2, chaînes de Markov avec Python : cours ECT et 6 exercices corrigés.",
    resume: md`
## L'essentiel — Puissances, suites et chaînes de Markov

- Matrice diagonale : on élève chaque coefficient diagonal à la puissance $n$.
- $A = PDP^{-1} \Rightarrow A^n = PD^nP^{-1}$, à démontrer par récurrence.
- Contrôle : $n = 0$ donne $I$ et $n = 1$ donne $A$.
- Binôme : $(A + B)^n = \sum\binom{n}{k}A^{n-k}B^k$, seulement si $AB = BA$.
- $N$ nilpotente ($N^2 = 0$) : $(aI + N)^n = a^nI + na^{n-1}N$ pour $n \ge 1$.
- $X_{n+1} = AX_n \Rightarrow X_n = A^nX_0$.
- $X_{n+1} = AX_n + B$ : trouver $U = AU + B$, puis $X_n = U + A^n(X_0 - U)$.
- $u_{n+2} = au_{n+1} + bu_n$ : racines de $r^2 = ar + b$, puis $u_n = \alpha r_1^n + \beta r_2^n$.
- Chaîne de Markov : le prochain état ne dépend que de l'état actuel.
- État stable : $X = AX$, avec une somme de probabilités égale à 1.
- $q^n \to 0$ si $\lvert q\rvert < 1$.
`,
    exercices: md`
### Exercice 2 — Une puissance n-ième complète

Soit $A = \begin{pmatrix}5 & -2\\1 & 2\end{pmatrix}$ et $P = \begin{pmatrix}1 & 2\\1 & 1\end{pmatrix}$.
1. Calculez $P^{-1}$ et vérifiez que $P^{-1}AP$ est une matrice diagonale $D$.
2. Montrez par récurrence que $A^n = PD^nP^{-1}$.
3. Calculez $A^n$ et contrôlez votre résultat pour $n = 0$ et $n = 1$.

<details><summary>Voir le corrigé</summary>

**1)** $\det(P) = -1$, donc $P^{-1} = \begin{pmatrix}-1 & 2\\1 & -1\end{pmatrix}$. $AP = \begin{pmatrix}3 & 8\\3 & 4\end{pmatrix}$, puis $P^{-1}AP = \begin{pmatrix}3 & 0\\0 & 4\end{pmatrix} = \mathbf{D}$.

**2)** *Initialisation* : $PD^0P^{-1} = I = A^0$. *Hérédité* : si $A^n = PD^nP^{-1}$, alors $A^{n+1} = AA^n = PDP^{-1}PD^nP^{-1} = PD^{n+1}P^{-1}$. La propriété est vraie pour tout $n \in \mathbb{N}$.

**3)** $PD^n = \begin{pmatrix}3^n & 2 \times 4^n\\3^n & 4^n\end{pmatrix}$, donc
$$A^n = \begin{pmatrix}2 \times 4^n - 3^n & 2 \times 3^n - 2 \times 4^n\\4^n - 3^n & 2 \times 3^n - 4^n\end{pmatrix}.$$
Pour $n = 0$ : $\begin{pmatrix}1 & 0\\0 & 1\end{pmatrix}$. Pour $n = 1$ : $\begin{pmatrix}5 & -2\\1 & 2\end{pmatrix}$. **Les deux contrôles sont bons.**

</details>

### Exercice 3 — Quand la matrice n'est pas diagonalisable

Soit $A = \begin{pmatrix}2 & 1\\0 & 2\end{pmatrix}$.
1. Expliquez pourquoi $A$ n'est pas diagonalisable.
2. On écrit $A = 2I + N$. Calculez $N^2$ et déduisez-en $A^n$ pour $n \ge 1$.
3. Les suites $(u_n)$ et $(v_n)$ vérifient $u_0 = 1$, $v_0 = 2$, $u_{n+1} = 2u_n + v_n$ et $v_{n+1} = 2v_n$. Exprimez-les en fonction de $n$.

<details><summary>Voir le corrigé</summary>

**1)** $A$ est triangulaire et sa seule valeur propre est 2. Si elle était diagonalisable, elle serait égale à $2I$, ce qui est faux.

**2)** $N = \begin{pmatrix}0 & 1\\0 & 0\end{pmatrix}$ et $N^2 = 0$. Les matrices $2I$ et $N$ commutent, donc le binôme s'applique et n'a que deux termes non nuls : $A^n = 2^nI + n2^{n-1}N = \mathbf{\begin{pmatrix}2^n & n2^{n-1}\\0 & 2^n\end{pmatrix}}$.

**3)** $X_{n+1} = AX_n$, donc $X_n = A^nX_0$ : $u_n = 2^n + 2n2^{n-1} = \mathbf{(n + 1)2^n}$ et $\mathbf{v_n = 2^{n+1}}$. Contrôle : $u_1 = 4$, et la définition donne $2 \times 1 + 2 = 4$.

</details>

### Exercice 4 — Une suite d'ordre 2 et sa matrice

On pose $u_0 = 2$, $u_1 = 1$ et, pour tout $n$, $u_{n+2} = u_{n+1} + 2u_n$.
1. Calculez $u_2$ et $u_3$.
2. Exprimez $u_n$ en fonction de $n$ avec l'équation caractéristique.
3. On pose $X_n = \begin{pmatrix}u_n\\u_{n+1}\end{pmatrix}$. Trouvez la matrice $A$ telle que $X_{n+1} = AX_n$ et ses valeurs propres.
4. Écrivez un programme Python qui affiche $u_n$ pour $n$ donné, avec $n \ge 1$.

<details><summary>Voir le corrigé</summary>

**1)** $u_2 = 1 + 4 = \mathbf{5}$ et $u_3 = 5 + 2 = \mathbf{7}$.

**2)** $r^2 - r - 2 = (r - 2)(r + 1)$ : racines 2 et $-1$. On résout $\alpha + \beta = 2$ et $2\alpha - \beta = 1$ : $\alpha = \beta = 1$. Donc $\mathbf{u_n = 2^n + (-1)^n}$. Contrôle : $u_3 = 8 - 1 = 7$.

**3)** $\mathbf{A = \begin{pmatrix}0 & 1\\2 & 1\end{pmatrix}}$. Son polynôme annulateur est $x^2 - x - 2$ : les valeurs propres sont **2 et −1**, les racines de l'équation caractéristique.

**4)**
~~~python
n = int(input("n = "))
u, v = 2, 1               # u_0 et u_1
for k in range(n - 1):
    u, v = v, v + 2 * u
print(v)                  # u_n
~~~
La ligne <code>u, v = v, v + 2 * u</code> met les deux variables à jour en même temps. Avec deux lignes séparées, il faudrait une variable auxiliaire.

</details>

### Exercice 5 — Les abonnés de deux salles de sport

Deux salles de sport de Nador appartiennent au même gérant (chiffres d'illustration). Chaque mois, 50 % des abonnés de la salle 1 y restent et 30 % passent en salle 2. Parmi les abonnés de la salle 2, 40 % y restent et 20 % passent en salle 1. Les autres se désabonnent. De plus, 24 nouveaux abonnés arrivent en salle 1 et 36 en salle 2. Au départ, la salle 1 compte 100 abonnés et la salle 2 vient d'ouvrir. On note $a_n$ et $b_n$ les effectifs après $n$ mois.
1. Écrivez la relation $X_{n+1} = AX_n + B$.
2. Trouvez la colonne $U$ telle que $U = AU + B$.
3. Les valeurs propres de $A$ sont 0,7 et 0,2, avec les vecteurs propres $\begin{pmatrix}1\\1\end{pmatrix}$ et $\begin{pmatrix}2\\-3\end{pmatrix}$. Vérifiez-le.
4. Écrivez $X_0 - U$ comme combinaison de ces deux vecteurs et déduisez-en $a_n$ et $b_n$.
5. Vers quels effectifs les salles tendent-elles ?

<details><summary>Voir le corrigé</summary>

**1)** $A = \begin{pmatrix}0{,}5 & 0{,}2\\0{,}3 & 0{,}4\end{pmatrix}$, $B = \begin{pmatrix}24\\36\end{pmatrix}$ et $X_0 = \begin{pmatrix}100\\0\end{pmatrix}$.

**2)** $(I - A)U = B$ s'écrit $0{,}5x - 0{,}2y = 24$ et $-0{,}3x + 0{,}6y = 36$. On multiplie la première équation par 3 et on l'ajoute à la seconde : $1{,}2x = 108$, donc $x = 90$ et $y = 105$. $\mathbf{U = \begin{pmatrix}90\\105\end{pmatrix}}$.

**3)** $A\begin{pmatrix}1\\1\end{pmatrix} = \begin{pmatrix}0{,}7\\0{,}7\end{pmatrix}$ et $A\begin{pmatrix}2\\-3\end{pmatrix} = \begin{pmatrix}0{,}4\\-0{,}6\end{pmatrix} = 0{,}2\begin{pmatrix}2\\-3\end{pmatrix}$.

**4)** $X_0 - U = \begin{pmatrix}10\\-105\end{pmatrix}$. On cherche $\alpha + 2\beta = 10$ et $\alpha - 3\beta = -105$ : $\beta = 23$ et $\alpha = -36$. Multiplier par $A^n$ revient à multiplier le premier vecteur par $0{,}7^n$ et le second par $0{,}2^n$. Donc
$$\mathbf{a_n = 90 - 36 \times 0{,}7^n + 46 \times 0{,}2^n, \qquad b_n = 105 - 36 \times 0{,}7^n - 69 \times 0{,}2^n.}$$
Contrôle pour $n = 1$ : $a_1 = 90 - 25{,}2 + 9{,}2 = 74$, et la définition donne $50 + 24 = 74$.

**5)** $0{,}7^n \to 0$ et $0{,}2^n \to 0$ : les effectifs tendent vers **90 et 105 abonnés**.

</details>

### Exercice 6 — Un livreur entre trois quartiers

Un livreur d'Agadir travaille dans trois quartiers. Après chaque livraison, il reste dans le même quartier avec la probabilité 0,6 et passe dans chacun des deux autres avec la probabilité 0,2 (chiffres d'illustration). Il commence dans le quartier 1. $X_n$ est la colonne des probabilités de présence dans les trois quartiers après $n$ livraisons.
1. Écrivez la matrice $A$ telle que $X_{n+1} = AX_n$.
2. On note $J$ la matrice d'ordre 3 dont tous les coefficients valent 1. Montrez que $A = 0{,}4I + 0{,}2J$.
3. Montrez par récurrence que $A^n = 0{,}4^nI + \dfrac{1 - 0{,}4^n}{3}J$.
4. Déduisez-en la probabilité $p_n$ que le livreur soit dans le quartier 1 après $n$ livraisons, puis sa limite.
5. Écrivez un programme Python qui simule 10 000 livraisons et affiche la part du temps passée dans chaque quartier.

<details><summary>Voir le corrigé</summary>

**1)** $A = \begin{pmatrix}0{,}6 & 0{,}2 & 0{,}2\\0{,}2 & 0{,}6 & 0{,}2\\0{,}2 & 0{,}2 & 0{,}6\end{pmatrix}$ : chaque colonne a pour somme 1.

**2)** Sur la diagonale : $0{,}4 + 0{,}2 = 0{,}6$. Ailleurs : $0 + 0{,}2 = 0{,}2$. L'égalité est vérifiée.

**3)** *Initialisation* : pour $n = 0$, on obtient $I + 0 \times J = I$. *Hérédité* : on pose $c_n = \dfrac{1 - 0{,}4^n}{3}$ et l'on utilise $J^2 = 3J$. Alors
$$A^{n+1} = (0{,}4I + 0{,}2J)(0{,}4^nI + c_nJ) = 0{,}4^{n+1}I + \left(0{,}4c_n + 0{,}2 \times 0{,}4^n + 0{,}6c_n\right)J.$$
La parenthèse vaut $c_n + 0{,}2 \times 0{,}4^n = \dfrac{1 - 0{,}4^n + 0{,}6 \times 0{,}4^n}{3} = \dfrac{1 - 0{,}4^{n+1}}{3} = c_{n+1}$. **La formule est vraie pour tout $n$.**

**4)** $p_n$ est le premier coefficient de la première colonne : $p_n = 0{,}4^n + \dfrac{1 - 0{,}4^n}{3} = \mathbf{\dfrac{1}{3} + \dfrac{2}{3} \times 0{,}4^n}$, qui tend vers $\mathbf{\dfrac{1}{3}}$. À long terme, les trois quartiers sont équiprobables et le point de départ ne compte plus.

**5)**
~~~python
import numpy as np
import numpy.random as rd

etat = 0
compte = np.zeros(3)
for k in range(10000):
    r = rd.random()
    if r > 0.8:
        etat = (etat + 1) % 3
    elif r > 0.6:
        etat = (etat + 2) % 3
    compte[etat] = compte[etat] + 1
print(compte / 10000)     # trois valeurs proches de 0,333
~~~

</details>
`,
    qcm: [
      { q: "D est diagonale de coefficients 2 et −1. Dⁿ a pour coefficients diagonaux :", choix: ["2n et −n", "2ⁿ et (−1)ⁿ", "2ⁿ et −1", "2 et −1"], bonne: 1, explication: "On élève chaque coefficient diagonal à la puissance n." },
      { q: "Si A = PDP⁻¹, alors Aⁿ est égal à :", choix: ["PⁿDⁿP⁻ⁿ", "nPDP⁻¹", "PDⁿP⁻¹", "PDP⁻ⁿ"], bonne: 2, explication: "Les produits P⁻¹P intermédiaires donnent I." },
      { q: "La formule du binôme pour (A + B)ⁿ exige que :", choix: ["A et B soient inversibles", "A et B soient diagonales", "A = B", "AB = BA"], bonne: 3, explication: "Sinon, on ne peut pas regrouper les termes." },
      { q: "N² = 0. Alors (I + N)ⁿ est égal à :", choix: ["I + nN", "I + Nⁿ", "nI + N", "I"], bonne: 0, explication: "Tous les termes à partir de N² sont nuls." },
      { q: "Xₙ₊₁ = AXₙ pour tout n. Alors :", choix: ["Xₙ = nAX₀", "Xₙ = AⁿX₀", "Xₙ = X₀Aⁿ", "Xₙ = A + nX₀"], bonne: 1, explication: "On le démontre par récurrence." },
      { q: "Pour uₙ₊₂ = 5uₙ₊₁ − 6uₙ, l'équation caractéristique est :", choix: ["r² + 5r − 6 = 0", "r² = 6r − 5", "r² − 6r + 5 = 0", "r² − 5r + 6 = 0"], bonne: 3, explication: "r² = 5r − 6." },
      { q: "Dans une chaîne de Markov, le prochain état dépend :", choix: ["De tout le passé", "Du premier état seulement", "Seulement de l'état actuel", "Du nombre d'étapes"], bonne: 2, explication: "C'est la définition d'une chaîne de Markov." },
      { q: "Un état stable X vérifie :", choix: ["X = AX, avec une somme égale à 1", "AX = 0", "X = 0", "A = I"], bonne: 0, explication: "La loi ne change plus d'une étape à la suivante." },
      { q: "aₙ = 3 + 2 × 0,5ⁿ. Sa limite est :", choix: ["5", "3", "0", "+∞"], bonne: 1, explication: "0,5ⁿ tend vers 0." },
      { q: "Pour contrôler une expression de Aⁿ, le plus rapide est de vérifier que :", choix: ["n = 0 donne A", "La trace est nulle", "Les coefficients sont entiers", "n = 0 donne I et n = 1 donne A"], bonne: 3, explication: "Ces deux contrôles repèrent la plupart des erreurs de calcul." },
      { q: "Xₙ₊₁ = AXₙ + B et U = AU + B. Alors Xₙ₊₁ − U est égal à :", choix: ["A(Xₙ − U)", "AXₙ − U", "Xₙ − U", "B"], bonne: 0, explication: "On soustrait les deux égalités : B disparaît." },
      { q: "En Python avec NumPy, le produit matriciel de A par B s'écrit :", choix: ["A * B", "A + B", "np.dot(A, B)", "A ** B"], bonne: 2, explication: "A * B multiplie les coefficients un à un." },
    ],
  },
};

export default chapitres;
