**Concours national d'accès aux écoles de management (CNAEM) — session 2020**
**Filière économique et commerciale, option scientifique (ECS)**
**Épreuve de mathématiques et informatique — durée : 4 heures**

*L'usage de la calculatrice est interdit. Les candidats sont informés que la précision des raisonnements ainsi que le soin apporté à la rédaction et à la présentation des copies seront pris en compte dans la notation. Si un candidat repère ce qui peut lui sembler être une erreur d'énoncé, il le signale sur sa copie et poursuit sa composition en expliquant les raisons des initiatives qu'il est amené à prendre.*

*L'épreuve se compose de trois problèmes indépendants.*

---

## PROBLÈME 1

On rappelle que $\mathcal{M}_3(\mathbb{R})$ est l'ensemble des matrices carrées réelles d'ordre trois et $\mathcal{M}_{3,1}(\mathbb{R})$ l'ensemble des matrices réelles à trois lignes et une colonne. Soit $E$ un espace vectoriel sur $\mathbb{R}$ et $\beta = (e_1, e_2, e_3)$ une base de $E$. Pour tous réels $a$ et $b$, on considère l'endomorphisme $f_{(a,b)}$ de $E$ dont la matrice dans la base $\beta$ est :

$$M_{(a,b)}=\begin{pmatrix}2a+7b&-2b&4b\\12b&2a-3b&8b\\-6b&2b&2a-3b\end{pmatrix}$$

On pose $F = \{M_{(a,b)}\,;\ (a,b)\in\mathbb{R}^2\}$. On considère les matrices suivantes :

$$A=\begin{pmatrix}7&-2&4\\12&-3&8\\-6&2&-3\end{pmatrix},\quad I=\begin{pmatrix}1&0&0\\0&1&0\\0&0&1\end{pmatrix}\quad\text{et}\quad O=\begin{pmatrix}0&0&0\\0&0&0\\0&0&0\end{pmatrix}$$

### Partie 1 : diagonalisation de la matrice A

**1.a)** Montrer que $F$ est un sous-espace vectoriel de $\mathcal{M}_3(\mathbb{R})$.
**1.b)** Vérifier que $(I, A)$ est une base de $F$.

**2.** On considère les vecteurs de $E$, dans la base $\beta$ : $e'_1 = (1, 2, -1)$, $e'_2 = (-1, 1, 2)$ et $e'_3 = (1, 1, -1)$.
**2.a)** Vérifier que $e'_1$ est un vecteur propre de l'endomorphisme $f_{(0,1)}$ associé à une valeur propre $\lambda_1$ que l'on précisera.
**2.b)** Vérifier que $e'_2$ et $e'_3$ sont deux vecteurs propres de $f_{(0,1)}$ associés à une valeur propre $\lambda_2$ que l'on précisera.

**3.** On pose $\beta' = (e'_1, e'_2, e'_3)$.
**3.a)** Vérifier que $\beta'$ est une base de $E$.
**3.b)** Montrer que l'endomorphisme $f_{(0,1)}$ est diagonalisable.
**3.c)** Déterminer $P$, la matrice de passage de la base $\beta$ à la base $\beta'$.
**3.d)** Montrer qu'il existe une matrice diagonale $D$, à préciser, telle que $A = PDP^{-1}$.

**4.a)** Montrer que, pour tous réels $a$ et $b$, il existe une matrice diagonale $D_{(a,b)}$, à préciser, telle que $M_{(a,b)} = PD_{(a,b)}P^{-1}$.
**4.b)** Déterminer une condition nécessaire et suffisante sur $a$ et $b$ pour que $M_{(a,b)}$ soit inversible.
**4.c)** Montrer que, dans le cas où $M_{(a,b)}$ est inversible, $M_{(a,b)}^{-1} = PD_{(a',b')}P^{-1}$, où $a'$ et $b'$ sont à préciser en fonction de $a$ et de $b$.

**5.** On pose, pour tout réel $a$, $M_a = M_{(a,a)}$ et $D_a = D_{(a,a)}$.
**5.a)** Déterminer, pour tout entier naturel $n$, $M_a^n$ en fonction de $P$, $D_a$ et $n$ ; justifier la réponse.
**5.b)** i) Vérifier que $P^3 - P^2 - I = O$ et en déduire l'expression de la matrice $P^{-1}$. ii) En déduire, pour tout entier naturel $n$, l'expression de $M_a^n$ sous la forme d'un tableau en fonction de $a$ et de $n$.
**5.c)** Déterminer, dans le cas où $M_a$ est inversible, l'expression de $M_a^{-1}$ sous la forme d'un tableau en fonction de $a$.

### Partie 2 : application à un système de suites

On considère les suites $(x_n)$, $(y_n)$ et $(z_n)$ définies par $x_0 = 0$, $y_0 = 2$, $z_0 = 3$ et, pour tout entier naturel $n$ :

$$\begin{cases}x_{n+1}=\frac94x_n-\frac12y_n+z_n+\frac14\\ y_{n+1}=3x_n-\frac14y_n+2z_n+\frac32\\ z_{n+1}=-\frac32x_n+\frac12y_n-\frac14z_n\end{cases}$$

On pose $B=\begin{pmatrix}\frac14\\\frac32\\0\end{pmatrix}$ et, pour tout entier naturel $n$, $X_n=\begin{pmatrix}x_n\\y_n\\z_n\end{pmatrix}$.

**1.** Montrer qu'il existe un réel $a_0$, à préciser, tel que, pour tout entier naturel $n$, $X_{n+1} = M_{a_0}X_n + B$.
**2.** Écrire un programme Scilab qui affiche la matrice $X_n$, l'entier $n$ étant donné par l'utilisateur.
**3.** On se propose de trouver la matrice colonne $U$ de $\mathcal{M}_{3,1}(\mathbb{R})$ telle que $U = M_{a_0}U + B$.
**3.a)** Vérifier que $I - M_{a_0} = M_{(\frac12-a_0,\,-a_0)}$.
**3.b)** En déduire que la matrice $I - M_{a_0}$ est inversible et calculer son inverse.
**3.c)** En déduire la valeur de la matrice colonne $U$.
**4.a)** Montrer que, pour tout entier naturel $n$, $X_{n+1} - U = M_{a_0}(X_n - U)$.
**4.b)** En déduire par récurrence que, pour tout entier naturel $n$, $X_n - U = (M_{a_0})^n(X_0 - U)$.
**5.** Déterminer, pour tout entier naturel $n$, les expressions de $x_n$, $y_n$ et $z_n$ en fonction de $n$ (on utilisera l'expression de $M_a^n$ obtenue à la question 5.b) ii) de la partie 1).
**6.** Montrer que les suites $(x_n)$, $(y_n)$ et $(z_n)$ sont convergentes et déterminer la limite de chacune.

---

## PROBLÈME 2

Dans tout le problème, $a$ désigne un réel strictement positif et $f_a$ la fonction définie sur $\mathbb{R}$ par :

$$f_a(x)=\begin{cases}0&\text{si } x<0\\ \dfrac{2x}{a}\,e^{-\frac{x^2}{a}}&\text{si } x\ge0\end{cases}$$

On rappelle que $\displaystyle\int_0^{+\infty}e^{-x^2}\,dx=\frac{\sqrt\pi}{2}$.

### Partie 1 : étude d'une variable aléatoire à densité

**1.** Montrer que $f_a$ est une densité de probabilité. Par la suite, on considère la variable aléatoire $X_a$ admettant $f_a$ comme densité.
**2.** Déterminer la fonction de répartition $F_{X_a}$ de la variable aléatoire $X_a$.
**3.** On considère la suite $(u_k)_{k\ge1}$ définie, pour tout entier naturel non nul $k$, par $u_k = P\left(\sqrt{a\ln(k)}\le X_a\le\sqrt{a\ln(k+1)}\right)$.
**3.a)** Montrer que, pour tout entier naturel non nul $n$, $\displaystyle\sum_{k=1}^{n}u_k = 1-\frac{1}{n+1}$.
**3.b)** En déduire que $\sum u_n$ est une série convergente et déterminer sa somme.
**4.** Soit $Z_a$ la variable aléatoire réelle définie par $Z_a = X_a^2$.
**4.a)** Montrer que $Z_a$ suit une loi exponentielle de paramètre $\lambda$ à préciser en fonction de $a$.
**4.b)** Écrire un programme Scilab simulant la variable aléatoire $X_a$, qui renvoie une matrice à une ligne et mille colonnes contenant mille réalisations de $X_a$, le réel strictement positif $a$ étant donné par l'utilisateur. (On rappelle que la commande `rand(m, n, 'exp', 1/λ)` génère une matrice à $m$ lignes et $n$ colonnes dont les coefficients sont les réalisations d'une loi exponentielle de paramètre $\lambda$.)
**5.a)** Montrer que $\displaystyle\int_0^{+\infty}e^{-\frac{x^2}{a}}\,dx=\frac{\sqrt{a\pi}}{2}$ (on pourra faire un changement de variable convenable).
**5.b)** Montrer que, pour tout entier naturel $n \ge 2$ et pour tout réel positif $x$ :
$$\int_0^xt^ne^{-\frac{t^2}{a}}\,dt=\frac{-a}{2}x^{n-1}e^{-\frac{x^2}{a}}+(n-1)\frac a2\int_0^xt^{n-2}e^{-\frac{t^2}{a}}\,dt$$
**5.c)** En déduire que, pour tout entier naturel $n \ge 2$ : $\displaystyle\int_0^{+\infty}x^ne^{-\frac{x^2}{a}}\,dx=(n-1)\frac a2\int_0^{+\infty}x^{n-2}e^{-\frac{x^2}{a}}\,dx$.
**6.a)** Montrer que $X_a$ admet une espérance $E(X_a)$ que l'on déterminera en fonction de $a$.
**6.b)** Montrer que $X_a$ admet une variance $V(X_a)$ que l'on déterminera en fonction de $a$.

### Partie 2 : étude de deux suites de variables aléatoires à densité

Soit $n$ un entier naturel non nul. On considère $n$ variables aléatoires indépendantes $Y_1, Y_2, \dots, Y_n$ qui suivent la même loi que $X_a$. On pose $S_n=\dfrac{4}{n\sqrt\pi}\displaystyle\sum_{k=1}^{n}Y_k$ et $T_n=\inf(Y_1, Y_2, \dots, Y_n)$.

**1.a)** Déterminer l'espérance $E(S_n)$ de la variable aléatoire $S_n$ en fonction de $a$.
**1.b)** Déterminer la variance $V(S_n)$ de la variable aléatoire $S_n$ en fonction de $n$ et de $a$.
**2.a)** Montrer que, pour tout réel $x$ positif, $P(T_n > x) = e^{-n\frac{x^2}{a}}$.
**2.b)** Déterminer la fonction de répartition de la variable aléatoire $T_n$.
**2.c)** En déduire une densité de la variable aléatoire $T_n$.
**2.d)** Déterminer l'espérance $E(T_n)$ de la variable aléatoire $T_n$ en fonction de $n$ et de $a$.
**2.e)** Déterminer la variance $V(T_n)$ de la variable aléatoire $T_n$ en fonction de $n$ et de $a$.
**3.** Écrire un programme Scilab qui détermine la plus petite valeur non nulle de $n$ telle que $P(T_n > x) \le 10^{-5}$, les réels positifs $a$ et $x$ étant donnés par l'utilisateur.

---

## PROBLÈME 3

Soit $(\Omega, \mathcal{A}, P)$ un espace probabilisé. On appelle fonction génératrice d'une variable aléatoire réelle $X$ à valeurs dans $\mathbb{N}$, lorsqu'elle existe, la fonction $G_X$ définie par : $G_X(t)=\displaystyle\sum_{k=0}^{+\infty}P(X=k)\,t^k$.

### Partie 1 : exemples classiques de fonctions génératrices

**1.** Soit $X$ une variable aléatoire à valeurs dans $\mathbb{N}$.
**1.a)** Montrer que, pour tout réel $t$ de l'intervalle $[0, 1[$, la série $\sum t^n$ est convergente et déterminer sa somme.
**1.b)** En déduire que, pour tout réel $t$ de l'intervalle $]-1, 1[$, la série $\sum P(X=n)\,t^n$ est convergente.
**1.c)** La série $\sum P(X=n)\,t^n$ est-elle convergente pour $t = 1$ ? Justifier la réponse.
**2.** Déterminer la fonction génératrice $G_X$, en précisant le domaine de définition, dans chacun des cas suivants :
**2.a)** $X$ suit la loi de Bernoulli de paramètre $p$, notée $\mathcal{B}(p)$, où $p \in [0, 1]$.
**2.b)** $X$ suit la loi binomiale de paramètres $n$, $p$, notée $\mathcal{B}(n, p)$, où $n \in \mathbb{N}^*$ et $p \in [0, 1]$.
**2.c)** $X$ suit la loi géométrique de paramètre $p$, notée $\mathcal{G}(p)$, où $p \in\, ]0, 1[$.

### Partie 2 : une propriété de la fonction génératrice sur un exemple

On définit la variable aléatoire réelle $Y$ à valeurs dans $\mathbb{N}$ par la relation suivante : $P(Y = 0) \ne 1$ et il existe un réel strictement positif $a$ tel que, pour tout entier naturel non nul $k$, $P(Y=k)=\frac12\left(1+\frac ak\right)P(Y=k-1)$.

**1.a)** Montrer que, pour tout entier naturel non nul $n$ : $\displaystyle\sum_{k=1}^{n}kP(Y=k)=(1+a)\sum_{k=0}^{n-1}P(Y=k)-nP(Y=n)$.
**1.b)** En déduire que la suite $\left(\displaystyle\sum_{k=1}^{n}kP(Y=k)\right)_{n\ge1}$ est majorée.
**1.c)** En déduire que $Y$ admet une espérance $E(Y)$ et préciser sa valeur en fonction de $a$.

**2.** Par la suite, on note, pour tout entier naturel $k$, $p_k = P(Y=k)$. Soit $\varphi_a$ la fonction définie sur $]-2, 2[$ par $\varphi_a(x)=p_0\,2^{a+1}(2-x)^{-(a+1)}$.
**2.a)** Montrer que, pour tout entier naturel $k$ et pour tout réel $x$ dans $]-2, 2[$, $\varphi_a^{(k)}(x)=k!\,p_k\,2^{a+k+1}(2-x)^{-(a+k+1)}$, où $\varphi_a^{(k)}$ désigne la dérivée $k$-ième de la fonction $\varphi_a$.
**2.b)** Montrer que, pour tout entier naturel $n$ et pour tout réel $x$ dans $]-2, 2[$ :
$$\varphi_a(x)=\sum_{k=0}^{n}p_kx^k+(n+1)2^{a+n+2}p_{n+1}\int_0^x(2-t)^{-(a+n+2)}(x-t)^n\,dt$$
**2.c)** Vérifier que, pour tout $x$ dans $[0, 1]$ et pour tout $t$ dans $[0, x]$, $0\le\dfrac{x-t}{2-t}\le\dfrac12$.
**2.d)** Montrer que, pour tout entier naturel $n$ et pour tout $x$ dans $[0, 1]$ :
$$0\le\int_0^x(2-t)^{-(a+n+2)}(x-t)^n\,dt\le\frac{1}{2^n}\int_0^x(2-t)^{-(a+2)}\,dt$$

**3.a)** Montrer que, pour tout réel $x$ dans $[0, 1]$, $G_Y(x)=p_0\,2^{a+1}(2-x)^{-(a+1)}$.
**3.b)** En déduire $p_0$ en fonction de $a$ (on pourra calculer $G_Y(1)$).
**3.c)** Vérifier que $G'_Y(1) = E(Y)$.
**3.d)** Écrire un programme Scilab, dans le cas où $a = 1$, permettant d'obtenir la courbe représentative de la fonction $G_Y$ sur $[0, 1]$.
