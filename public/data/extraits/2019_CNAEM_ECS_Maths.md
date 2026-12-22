**Concours national d'accès aux écoles de management (CNAEM) — session 2019**
**Filière économique et commerciale, option scientifique (ECS)**
**Épreuve de mathématiques et informatique — durée : 4 heures**

*L'usage de la calculatrice est interdit. Les candidats sont informés que la précision des raisonnements ainsi que le soin apporté à la rédaction et à la présentation des copies seront des éléments pris en compte dans la notation. Si un candidat repère ce qui peut lui sembler être une erreur d'énoncé, il le signale sur sa copie et poursuit sa composition en expliquant les raisons des initiatives qu'il est amené à prendre.*

*L'épreuve se compose de trois problèmes indépendants.*

---

## PROBLÈME 1

On considère les matrices suivantes :

$$A=\begin{pmatrix}4&0&0\\8&3&0\\-2&7&6\end{pmatrix},\quad Q=\begin{pmatrix}8&-1&0\\3&0&0\\25&7&3\end{pmatrix}\quad\text{et}\quad I=\begin{pmatrix}1&0&0\\0&1&0\\0&0&1\end{pmatrix}$$

On note $\beta = (e_1, e_2, e_3)$ la base canonique de $\mathbb{R}^3$. Soit $f$ l'endomorphisme de $\mathbb{R}^3$ dont $A$ est la matrice relativement à la base $\beta$. On rappelle que $\mathcal{M}_3(\mathbb{R})$ est l'ensemble des matrices carrées d'ordre 3 à coefficients réels et $\mathcal{M}_{3,1}(\mathbb{R})$ est l'ensemble des matrices à 3 lignes et une seule colonne, à coefficients réels.

### Partie 1 : calcul des puissances de A

**1.** Posons $\beta' = (e'_1, e'_2, e'_3)$ la famille de vecteurs de $\mathbb{R}^3$ définie par : $e'_1 = -3e_2 + 7e_3$, $e'_2 = e_1 + 8e_2 - 27e_3$ et $e'_3 = e_3$.

**1.a)** Vérifier que $e'_1$, $e'_2$ et $e'_3$ sont des vecteurs propres de $f$ associés respectivement à $\lambda_1 = 3$, $\lambda_2 = 4$ et $\lambda_3 = 6$.

**1.b)** Montrer que $\beta'$ est une base de $\mathbb{R}^3$.

**1.c)** En déduire que l'endomorphisme $f$ est diagonalisable.

**1.d)** Déterminer la matrice $P$ de passage de la base $\beta$ à la base $\beta'$.

**1.e)** Montrer qu'il existe une matrice diagonale, notée $D$, à préciser, telle que $A = PDP^{-1}$.

**2.** Déterminer, pour tout entier naturel $n$, $A^n$ en fonction de $P$, $D$ et $n$ ; justifier la réponse.

**3.** Vérifier que $PQ = 3I$ et en déduire $P^{-1}$, l'inverse de la matrice $P$.

**4.** En déduire, pour tout entier naturel $n$, l'expression de $A^n$ sous la forme d'un tableau.

**5.** Dans cette question, on considère dans $\mathcal{M}_3(\mathbb{R})$ l'équation matricielle d'inconnue $N$ : $(E)\ :\ N^2 = D$.

**5.a)** Montrer qu'une matrice carrée $N$ d'ordre 3 à coefficients réels commute avec $D$ si, et seulement si, $N$ est une matrice diagonale.

**5.b)** Montrer que si $N$ est une matrice carrée d'ordre 3 à coefficients réels telle que $N^2 = D$, alors $N$ et $D$ commutent.

**5.c)** En déduire la solution de l'équation $(E)$ dont toutes les valeurs propres sont positives.

**5.d)** En déduire la solution dans $\mathcal{M}_3(\mathbb{R})$ de l'équation matricielle $M^2 = A$, d'inconnue $M$, dont toutes les valeurs propres sont positives.

### Partie 2 : application en probabilité

Un mobile se déplace à chaque unité de temps sur les quatre sommets d'un carré, numérotés 1, 2, 3 et 4. Au départ (à l'instant $n = 0$), le mobile se trouve sur le sommet 1. Ensuite, le mobile se déplace de la façon suivante :

- si, à l'instant $n$ ($n \geq 0$), le mobile se trouve sur le sommet 1, il sera à l'instant $n + 1$ sur le sommet 1 avec la probabilité $\frac13$ et sur le sommet 2 avec la probabilité $\frac23$ ;
- si, à l'instant $n$ ($n \geq 1$), le mobile se trouve sur le sommet 2, il sera à l'instant $n + 1$ sur le sommet 2 avec la probabilité $\frac14$ et sur le sommet 3 avec la probabilité $\frac34$ ;
- si, à l'instant $n$ ($n \geq 1$), le mobile se trouve sur le sommet 3, il sera à l'instant $n + 1$ sur le sommet 3 avec la probabilité $\frac23$ et sur le sommet 4 avec la probabilité $\frac13$ ;
- si, à l'instant $n$ ($n \geq 1$), le mobile se trouve sur le sommet 4, il sera à l'instant $n + 1$ sur le sommet 3 avec la probabilité $\frac16$ et sur le sommet 4 avec la probabilité $\frac56$.

Pour tout entier naturel $n$, on note $X_n$ la variable aléatoire égale au numéro du sommet occupé par le mobile à l'instant $n$. On rappelle que $P([X_0 = 1]) = 1$.

**1.a)** Déterminer la loi de $X_1$.

**1.b)** Calculer l'espérance $E(X_1)$ et la variance $V(X_1)$ de $X_1$.

**2.a)** Montrer, en utilisant la formule des probabilités totales, que, pour tout entier naturel $n$, $P([X_{n+1} = 1]) = \dfrac13P([X_n = 1])$.

**2.b)** Montrer, en utilisant la formule des probabilités totales, que, pour tout entier naturel $n$, $P([X_{n+1} = 2]) = \dfrac23P([X_n = 1]) + \dfrac14P([X_n = 2])$.

**2.c)** Exprimer de même, pour tout entier naturel $n$, $P([X_{n+1} = 3])$ et $P([X_{n+1} = 4])$ en fonction de $P([X_n = 1])$, $P([X_n = 2])$, $P([X_n = 3])$ et $P([X_n = 4])$.

**2.d)** Justifier que, pour tout entier naturel $n$, $P([X_n = 1]) + P([X_n = 2]) + P([X_n = 3]) + P([X_n = 4]) = 1$.

**3.** On pose $B=\dfrac1{12}A$ et $C=\dfrac16\begin{pmatrix}0\\0\\1\end{pmatrix}$ et on note, pour tout entier naturel $n$, $U_n=\begin{pmatrix}P([X_n=1])\\P([X_n=2])\\P([X_n=3])\end{pmatrix}$.

**3.a)** Montrer que, pour tout entier naturel $n$, $U_{n+1} = BU_n + C$.

**3.b)** Recopier et compléter le programme Scilab suivant afin qu'il affiche $U_n$, l'entier $n$ étant donné par l'utilisateur.
```
n=input(.........)
A=.........
C=.........
U=.........
for i=.........
    U=.........
end
disp(.........)
```

**3.c)** Déterminer la matrice colonne $L$ de $\mathcal{M}_{3,1}(\mathbb{R})$ telle que $L = BL + C$.

**3.d)** Montrer que, pour tout entier naturel $n$, $U_{n+1} - L = B(U_n - L)$.

**3.e)** En déduire par récurrence que, pour tout entier naturel $n$, $U_n - L = B^n(U_0 - L)$.

**4.** Déterminer, pour tout entier naturel $n$, $P([X_n = 1])$, $P([X_n = 2])$ et $P([X_n = 3])$ en fonction de $n$.

**5.** En déduire $\displaystyle\lim_{n\to+\infty}P([X_n = 4])$.

---

## PROBLÈME 2

Soit $f$ la fonction réelle définie sur $\mathbb{R}\times\mathbb{R}$ par $f(t,x)=\begin{cases}0&\text{si }t\le0\\\dfrac1{\pi t^{\frac x2}(1+t)}&\text{si }t>0\end{cases}$

### Partie 1 : étude d'une densité

On pose, pour tout réel $t$, $g(t)=f(t,1)=\begin{cases}0&\text{si }t\le0\\\dfrac1{\pi\sqrt t(1+t)}&\text{si }t>0\end{cases}$

**1.a)** Justifier que l'intégrale $I=\displaystyle\int_0^{+\infty}g(t)\,dt$ converge.

**1.b)** Montrer que $I = 1$ ; on pourra utiliser le changement de variable $u = \sqrt t$.

**1.c)** Justifier que la fonction $g$ est une densité de probabilité.

Dans toute la suite, $X$ désigne la variable aléatoire admettant $g$ pour densité.

**2.** Montrer, en utilisant le changement de variable $u = \sqrt t$, que la fonction de répartition de $X$ est la fonction notée $F_X$ définie sur $\mathbb{R}$ par $F_X(x)=\begin{cases}0&\text{si }x\le0\\\dfrac2\pi\arctan(\sqrt x)&\text{si }x>0\end{cases}$

**3.** Déterminer l'unique valeur $m$, appelée la médiane de $X$, telle que $P(X \leq m) = P(X \geq m)$.

**4.** Écrire un programme en Scilab qui détermine et affiche le plus petit entier naturel $n$ tel que $F_X(n) \geq 1 - 10^{-6}$.

### Partie 2 : étude d'une fonction définie par une intégrale

**1.** Soit $t \in \,]1, +\infty[$ et soit la fonction $\varphi$ définie sur $]0, 2[$ par $\varphi(x) = t^{\frac x2} + t^{1-\frac x2}$.

**1.a)** Vérifier que $\varphi$ est dérivable sur $]0, 2[$ et que sa dérivée, notée $\varphi'$, est définie sur $]0, 2[$ par $\varphi'(x)=\dfrac{\ln(t)}2\left(t^{\frac x2}-t^{1-\frac x2}\right)$.

**1.b)** En déduire les variations de $\varphi$.

**2.** Montrer que l'intégrale $\displaystyle\int_0^{+\infty}f(t,x)\,dt$ converge si, et seulement si, $x \in \,]0, 2[$.

Dans toute cette partie, on étudie la fonction $h$ définie sur $]0, 2[$ par $h(x)=\displaystyle\int_0^{+\infty}f(t,x)\,dt$ et on désigne par $(C_h)$ la courbe représentative de $h$ dans un repère orthonormé $(O, \vec i, \vec j)$ du plan.

**3.a)** Montrer que, pour tout réel $x$ dans $]0, 2[$, $h(2-x) = h(x)$ ; on peut faire le changement de variable $u = \dfrac1t$.

**3.b)** Montrer que, pour tout réel $x$ dans $]0, 2[$ et pour tout réel $y$, les deux points $M(x, y)$ et $M'(2-x, y)$ sont symétriques par rapport à la droite d'équation $x = 1$.

**3.c)** Justifier que la droite d'équation $x = 1$ est un axe de symétrie de la courbe représentative $(C_h)$.

**4.a)** Montrer que, pour tout réel $x$ dans $]0, 1]$ :
$$h(x)-\int_1^{+\infty}\frac{dt}{\pi t^{\frac x2+1}}=\int_0^1\frac{dt}{\pi t^{\frac x2}(t+1)}-\int_1^{+\infty}\frac{dt}{\pi t^{\frac x2+1}(t+1)}$$

**4.b)** Montrer que, pour tout réel $x$ dans $]0, 1]$, $0\le\displaystyle\int_0^1\frac{dt}{t^{\frac x2}(t+1)}\le\int_0^1\frac{dt}{\sqrt t}$.

**4.c)** i) Montrer que, pour tout réel $x$ dans $]0, 1]$ et pour tout réel $t$ dans $[1, +\infty[$, $0<\dfrac1{t^{\frac x2+1}(1+t)}\le\dfrac1{t^{\frac x2+2}}$. ii) En déduire que, pour tout réel $x$ dans $]0, 1]$, $0\le\displaystyle\int_1^{+\infty}\frac{dt}{t^{\frac x2+1}(t+1)}\le\int_1^{+\infty}\frac{dt}{t^2}$.

**4.d)** Montrer que, pour tout réel $x$ dans $]0, 1]$, $\left|h(x)-\dfrac2{\pi x}\right|\le\dfrac3\pi$.

**4.e)** En déduire que $h(x)$ est équivalent à $\dfrac2{\pi x}$ à droite de 0.

**4.f)** En déduire la limite de $h(x)$ quand $x$ tend vers 0 à droite.

**5.** Montrer que, pour tout réel $x$ dans $]0, 2[$, $h(x)=\displaystyle\int_1^{+\infty}\frac{t^{\frac x2}+t^{1-\frac x2}}{\pi t(t+1)}\,dt$ ; on peut effectuer le changement de variable $u = \dfrac1t$ dans l'intégrale $\displaystyle\int_0^1\frac{dt}{\pi t^{\frac x2}(t+1)}$.

**6.** En déduire les variations de $h$ sur $]0, 2[$.

---

## PROBLÈME 3

Soit $a$ un nombre réel quelconque et soit $f_a$ la fonction définie sur $\mathbb{R}$ par :

$$f_a(t)=\begin{cases}0&\text{si }t<a\\e^{-(t-a)}&\text{si }t\ge a\end{cases}$$

### Partie 1 : étude de quelques variables aléatoires

**1.** Montrer que, pour tout réel $a$, $f_a$ est une densité de probabilité. Par la suite, on désigne par $X_a$ la variable aléatoire réelle de densité $f_a$.

**2.** Déterminer l'espérance $E(X_a)$ et la variance $V(X_a)$ de la variable aléatoire $X_a$.

**3.** Déterminer la fonction de répartition $F_{X_a}$ de $X_a$.

**4.** En déduire la valeur du réel $m$ tel que $P(X_a \leq m) = P(X_a \geq m)$.

**5.** On pose, pour tout réel $a$, la variable aléatoire $Y_a$ définie par $Y_a = X_a - a$.

**5.a)** Déterminer la fonction de répartition $F_{Y_a}$ de $Y_a$.

**5.b)** Déterminer l'espérance $E(Y_a)$ et la variance $V(Y_a)$ de la variable aléatoire $Y_a$.

**6.** On considère $n$ variables aléatoires $X'_1, X'_2, \dots, X'_n$, mutuellement indépendantes et de même loi que $X_a$ ($n$ est un entier supérieur ou égal à 2). On pose $S_n = X'_1 + \dots + X'_n$ et $T_n = \min(X'_1, \dots, X'_n)$.

**6.a)** Déterminer l'espérance $E(S_n)$ et la variance $V(S_n)$ de la variable aléatoire $S_n$.

**6.b)** Déterminer la fonction de répartition $F_{T_n}$ de $T_n$.

**6.c)** En déduire une densité $g_{n,a}$ de la variable aléatoire $T_n$.

**6.d)** Déterminer l'espérance $E(T_n)$ et la variance $V(T_n)$ de la variable aléatoire $T_n$.

**7.** Soit $U$ une variable aléatoire uniforme sur $[0, 1]$. On note, pour tout réel $a$, $Z_a = \exp(1-U) + a$. Écrire, en langage Scilab, une fonction `simulation`, de paramètres $m$, $n$ et $a$, qui renvoie une matrice à $m$ lignes et $n$ colonnes contenant $m\times n$ réalisations de $Z_a$ (on rappelle que la commande `rand(m,n)` renvoie une matrice à $m$ lignes et $n$ colonnes dont les entrées sont les réalisations d'une loi uniforme sur $[0, 1]$).

### Partie 2 : exemples d'estimations

On considère, pour tout entier naturel non nul $n$, la variable aléatoire $U_n = \dfrac{S_n}n - T_n$.

**1.a)** Déterminer le biais $b(T_n)$ de $T_n$ en tant qu'estimateur de $a$.

**1.b)** Déterminer le risque quadratique $r(T_n)$ de $T_n$ en tant qu'estimateur de $a$ (on rappelle que le risque quadratique est $r(T_n) = (b(T_n))^2 + V(T_n)$).

**1.c)** Montrer que $(T_n)_{n\geq1}$ est une suite d'estimateurs de $a$ asymptotiquement sans biais et convergente.

**2.a)** Déterminer, pour tout entier naturel non nul $n$, $E(U_n)$, l'espérance de $U_n$.

**2.b)** Déterminer le biais $b(U_n)$ de $U_n$ en tant qu'estimateur de 1.

**2.c)** Montrer que le risque quadratique $r(U_n)$ de $U_n$ est défini comme suit : $r(U_n)=\dfrac2{n^2}+\dfrac1n-\dfrac2n\mathrm{Cov}(S_n,T_n)$.

**2.d)** Montrer que $\mathrm{Cov}(S_n, T_n)$ tend vers 0 quand $n$ tend vers $+\infty$ (on pourra utiliser l'inégalité de Cauchy-Schwarz : $|\mathrm{Cov}(S_n,T_n)|\le\sqrt{V(S_n)}\sqrt{V(T_n)}$).

**2.e)** En déduire que $(U_n)_{n\geq1}$ est une suite d'estimateurs de $a$ asymptotiquement sans biais et convergente.
