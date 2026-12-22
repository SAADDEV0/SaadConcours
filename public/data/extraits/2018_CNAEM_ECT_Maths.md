**Concours national d'accès aux écoles de management (CNAEM) — session 2018**
**Filière économique et commerciale, option technologique (ECT)**
**Épreuve de mathématiques — durée : 4 heures**

*L'usage de la calculatrice est interdit. Les candidats sont informés que la précision des raisonnements ainsi que le soin apporté à la rédaction et à la présentation des copies seront des éléments pris en compte dans la notation. Si un candidat repère ce qui peut lui sembler être une erreur d'énoncé, il le signale sur sa copie et poursuit sa composition en expliquant les raisons des initiatives qu'il est amené à prendre.*

*L'épreuve se compose de quatre exercices indépendants.*

---

## EXERCICE 1

On considère la fonction $f$ définie par $f(t)=\begin{cases}\dfrac{2e^t}{(1+e^t)^2}&\text{si }t\ge0\\0&\text{si }t<0\end{cases}$

### Partie I

Soit $\varphi$ la fonction définie par $\varphi(x)=\dfrac13\ln\left(\dfrac{1+e^x}2\right)$. On désigne par $C$ la courbe représentative de $\varphi$ dans un repère du plan.

**1.** Vérifier que $\varphi$ est bien définie sur $\mathbb{R}$.

**2.** Déterminer la limite de $\varphi$ en $-\infty$ puis en $+\infty$.

**3.** Montrer que, pour tout réel $x$, $\varphi'(x)=\dfrac{e^x}{3(1+e^x)}$.

**4.** Donner le tableau de variations de $\varphi$ sur $\mathbb{R}$.

**5.** Montrer que $\varphi$ est une bijection de $\mathbb{R}$ vers un intervalle $I$ à déterminer. On note $\varphi^{-1}$ la bijection réciproque de $\varphi$.

**6.** Déterminer, pour tout $x$ de $I$, $\varphi^{-1}(x)$.

### Partie II

Par la suite, toutes les variables aléatoires sont définies sur un même espace probabilisé $(\Omega, \mathcal{A}, P)$.

**1.** Montrer que $f$ est une densité d'une variable aléatoire réelle. Dans toute la suite de l'exercice, on note $X$ la variable aléatoire réelle de densité $f$.

**2.a)** Déterminer la fonction de répartition de $X$, notée $F_X$.

**2.b)** Montrer que, pour tout réel $x$, $0 \leq F_X(x) < 1$.

**2.c)** Déterminer $P(\ln(2) \leq X \leq \ln(3))$.

**3.a)** Montrer que, pour tout réel $A$ strictement positif, $\displaystyle\int_0^A\frac1{1+e^t}\,dt=\ln\left(\frac2{1+e^{-A}}\right)$.

**3.b)** Montrer que, pour tout réel $A$ strictement positif, $\displaystyle\int_0^At\,f(t)\,dt=\frac{-2A}{1+e^A}+2\ln\left(\frac2{1+e^{-A}}\right)$.

**3.c)** Vérifier que $\displaystyle\lim_{A\to+\infty}\frac A{1+e^A}=0$.

**3.d)** En déduire que $X$ admet une espérance et donner sa valeur $E(X)$.

**4.** On considère la variable aléatoire réelle $Y$ définie par $Y = \varphi(X)$.

**4.a)** Montrer que $P\left(Y\le\dfrac{-\ln(2)}3\right)=0$.

**4.b)** Déterminer la fonction de répartition $F_Y$ de $Y$.

**4.c)** Déterminer le réel $\alpha$ tel que $F_Y(\alpha)=\dfrac12$.

**5.** Soient $X_1$ et $X_2$ deux variables aléatoires réelles indépendantes et de même loi que $X$. On pose $Z_1 = \sup(X_1, X_2)$, $Z_2 = \sup(\varphi(X_1), \varphi(X_2))$, $Z_3 = \varphi(Z_1)$ et $Z_4 = \inf(X_1, X_2)$.

**5.a)** Déterminer les fonctions de répartition $F_{Z_1}$, $F_{Z_2}$ et $F_{Z_3}$ respectivement des variables aléatoires $Z_1$, $Z_2$ et $Z_3$.

**5.b)** i) Déterminer $E(Z_1 + Z_4)$, l'espérance de la variable aléatoire $Z_1 + Z_4$. ii) Déterminer $V(Z_1 + Z_4)$, la variance de la variable aléatoire $Z_1 + Z_4$, en fonction de $V(X)$. iii) Déterminer la fonction de répartition $F_{Z_4}$ de la variable aléatoire $Z_4$.

---

## EXERCICE 2

On pose, pour tout entier naturel $n$ et pour tout réel $t$, $g_n(t)=\dfrac1{e^{nt}(1+e^t)}$ et $h_n(t)=\dfrac1{e^{nt}(1+e^t)^2}$.

On considère les deux suites $(I_n)_{n\geq0}$ et $(J_n)_{n\geq0}$ définies par $I_n=\displaystyle\int_0^{+\infty}g_n(t)\,dt$ et $J_n=\displaystyle\int_0^{+\infty}h_n(t)\,dt$.

**1.a)** Vérifier que, pour tout entier naturel $n$ et pour tout réel $x$, $0 < g_n(x) < e^{-nx}$ et $0 < h_n(x) < e^{-nx}$.

**1.b)** En déduire que, pour tout entier naturel non nul $n$, $I_n$ et $J_n$ sont deux intégrales convergentes.

**1.c)** Déterminer les valeurs de $\displaystyle\lim_{n\to+\infty}I_n$ et $\displaystyle\lim_{n\to+\infty}J_n$.

**1.d)** i) Déterminer la valeur de $I_0$ (on peut utiliser sans le démontrer le résultat suivant : pour tout réel $A$ strictement positif, $\displaystyle\int_0^A\frac1{1+e^t}\,dt=\ln\left(\frac2{1+e^{-A}}\right)$). ii) Déterminer les deux nombres réels $a$ et $b$ tels que $\forall t\in\mathbb{R},\ \dfrac1{(1+e^t)^2}=\dfrac a{1+e^t}+\dfrac{be^t}{(1+e^t)^2}$. iii) En déduire la valeur de $J_0$.

**2.a)** Déterminer, pour tout entier naturel $n$, $I_n + I_{n+1}$ en fonction de $n$.

**2.b)** En utilisant la formule trouvée dans la question 2.a), compléter les commandes Scilab suivantes afin qu'elles permettent le calcul de $I_n$, pour une valeur de l'entier naturel non nul $n$.
```
n=input('Donner une valeur de l''entier naturel non nul n: ')
I=.........
for k=.........
    I=.........
end
disp(..., 'la valeur de I est : ')
```

**2.c)** Montrer que la suite $(I_n)_{n\geq0}$ est décroissante.

**2.d)** Montrer que, pour tout entier naturel $n$, $\dfrac1{2(n+1)}\le I_n$.

**2.e)** En déduire la nature de la série $\displaystyle\sum_{n\ge0}I_n$. On pourra utiliser le fait que la série $\displaystyle\sum_{n\ge1}\frac1n$ est divergente et que $\displaystyle\sum_{n=1}^{+\infty}\frac1n=+\infty$.

**3.a)** Exprimer, pour tout entier naturel non nul $k$, $J_{k-1} + J_k$ en fonction de $I_k$.

**3.b)** Écrire un programme en Scilab qui calcule et affiche la valeur de l'intégrale $J_n$, l'entier naturel non nul $n$ étant donné par l'utilisateur.

**3.c)** Montrer que, pour tout entier naturel non nul $n$, $\displaystyle\sum_{k=1}^n(-1)^{k-1}I_k=J_0+(-1)^{n+1}J_n$.

**3.d)** En déduire que la série $\displaystyle\sum_{n\ge1}(-1)^{n-1}I_n$ est convergente et déterminer sa somme.

**3.e)** Écrire un programme en Scilab qui calcule et affiche la valeur de $S_n=\displaystyle\sum_{k=1}^n(-1)^{k-1}I_k$, l'entier naturel non nul $n$ étant donné par l'utilisateur.

---

## EXERCICE 3

On considère les matrices :

$$A=\frac15\begin{pmatrix}3&1&1\\1&3&1\\1&1&3\end{pmatrix},\quad P=\begin{pmatrix}1&1&0\\1&0&1\\1&-1&-1\end{pmatrix},\quad Q=\begin{pmatrix}1&1&1\\2&-1&-1\\-1&2&-1\end{pmatrix}\quad\text{et}\quad I=\begin{pmatrix}1&0&0\\0&1&0\\0&0&1\end{pmatrix}$$

Si $u$ et $v$ sont deux vecteurs de $\mathbb{R}^3$, on note $\mathrm{Vect}(u, v)$ le sous-espace vectoriel de $\mathbb{R}^3$ engendré par $u$ et $v$.

### Partie I

**1.a)** Vérifier que $PQ = 3I$.

**1.b)** En déduire que $P$ est inversible et déterminer son inverse $P^{-1}$.

**2.** On pose $F = \{(x, y, z) \in \mathbb{R}^3\ ;\ x + y + z = 0\}$ et $f_1 = (1, 1, 1)$.

**2.a)** Déterminer deux vecteurs $f_2$ et $f_3$ de $\mathbb{R}^3$ tels que $F = \mathrm{Vect}(f_2, f_3)$, avec $f_2 = (1, a, b)$ et $f_3 = (c, 1, d)$, où $a$, $b$, $c$ et $d$ sont à déterminer.

**2.b)** Montrer que la famille $(f_1, f_2, f_3)$ est une base de $\mathbb{R}^3$.

**3.a)** Vérifier que $A^2-\dfrac75A+\dfrac25I=O$, avec $O=\begin{pmatrix}0&0&0\\0&0&0\\0&0&0\end{pmatrix}$, la matrice nulle.

**3.b)** Montrer que $A$ est inversible et déterminer son inverse $A^{-1}$.

**3.c)** Déterminer le polynôme annulateur de $A$ de la forme $X^2 + \gamma X + \delta$, où $\gamma$ et $\delta$ sont deux réels à déterminer.

**3.d)** Déterminer les valeurs propres éventuelles de $A$, notées $\alpha$ et $\beta$, avec $\alpha > \beta$.

**3.e)** Vérifier que $A\begin{pmatrix}1\\1\\1\end{pmatrix}=\alpha\begin{pmatrix}1\\1\\1\end{pmatrix}$, $A\begin{pmatrix}1\\a\\b\end{pmatrix}=\beta\begin{pmatrix}1\\a\\b\end{pmatrix}$ et $A\begin{pmatrix}c\\1\\d\end{pmatrix}=\beta\begin{pmatrix}c\\1\\d\end{pmatrix}$.

**3.f)** Que peut-on conclure pour $\alpha$ et $\beta$ ? Justifier la réponse.

**4.a)** Vérifier que $A = PDP^{-1}$, avec $D=\begin{pmatrix}\alpha&0&0\\0&\beta&0\\0&0&\beta\end{pmatrix}$, où $\alpha$ et $\beta$ sont les deux valeurs déterminées à la question 3.d).

**4.b)** Montrer que, pour tout entier naturel $n$, $A^n = PD^nP^{-1}$.

**5.** Montrer que, pour tout entier naturel $n$ :

$$A^n=\frac13\begin{pmatrix}1+2\left(\frac25\right)^n&1-\left(\frac25\right)^n&1-\left(\frac25\right)^n\\1-\left(\frac25\right)^n&1+2\left(\frac25\right)^n&1-\left(\frac25\right)^n\\1-\left(\frac25\right)^n&1-\left(\frac25\right)^n&1+2\left(\frac25\right)^n\end{pmatrix}$$

### Partie II : application en probabilité

On considère trois positions $A$, $B$ et $C$ distinctes deux à deux se trouvant sur un cercle. Un mobile se déplace entre les positions $A$, $B$ et $C$ de la façon suivante : pour tout entier naturel $n$, si à l'instant $n$ il est à l'une des trois positions, alors à l'instant $n + 1$, soit il y reste avec une probabilité de $\dfrac35$, soit il se déplace vers l'une des deux autres positions de façon équiprobable (c'est-à-dire avec la même probabilité).

On note les évènements : $A_n$ « le mobile se trouve à la position $A$ à l'instant $n$ », $B_n$ « le mobile se trouve à la position $B$ à l'instant $n$ » et $C_n$ « le mobile se trouve à la position $C$ à l'instant $n$ ».

On pose $P(A_n) = a_n$, $P(B_n) = b_n$ et $P(C_n) = c_n$. Initialement, à l'instant $n = 0$, le mobile se trouve dans une des trois positions avec $a_0=\dfrac12$, $b_0=\dfrac13$ et $c_0=\dfrac16$.

**1.a)** Montrer que, pour tout entier naturel $n$, $a_{n+1}=\dfrac35a_n+\dfrac15b_n+\dfrac15c_n$.

**1.b)** Exprimer, pour tout entier naturel $n$, $b_{n+1}$ en fonction de $a_n$, $b_n$ et $c_n$.

**1.c)** Exprimer, pour tout entier naturel $n$, $c_{n+1}$ en fonction de $a_n$, $b_n$ et $c_n$.

**2.** Exprimer, pour tout entier naturel $n$, $\begin{pmatrix}a_{n+1}\\b_{n+1}\\c_{n+1}\end{pmatrix}$ en fonction de $\begin{pmatrix}a_n\\b_n\\c_n\end{pmatrix}$.

**3.** Recopier et compléter le programme Scilab suivant afin qu'il calcule et affiche les valeurs $a_{15}$, $b_{15}$ et $c_{15}$.
```
A=.........
U=.........
for i=.........
    U=.........
end
disp(.........)
```

**4.** Déterminer, pour tout entier naturel $n$, $a_n$, $b_n$ et $c_n$ en fonction de $n$.

**5.** En déduire les valeurs de $\displaystyle\lim_{n\to+\infty}a_n$, $\displaystyle\lim_{n\to+\infty}b_n$ et $\displaystyle\lim_{n\to+\infty}c_n$.

---

## EXERCICE 4

Une entreprise de construction d'ampoules utilise deux machines $A$ et $B$ distinctes qui fonctionnent indépendamment l'une de l'autre. On suppose que $A$ produit 40 % des ampoules et $B$ produit 60 % des ampoules. La probabilité pour qu'une ampoule construite par la machine $A$ soit défectueuse est $0{,}05$, alors que la probabilité pour qu'une ampoule construite par la machine $B$ soit défectueuse est $0{,}1$. On note l'évènement $D$ : « l'ampoule est défectueuse » et $P(D)$ est la probabilité de l'évènement $D$.

**1.a)** Déterminer $P(D)$.

**1.b)** Déterminer $P(D \cap A)$, la probabilité de l'évènement $D \cap A$.

**1.c)** On choisit au hasard une ampoule à la sortie de l'entreprise. On constate que cette ampoule est défectueuse. Calculer la probabilité de l'évènement « l'ampoule provient de la machine $A$ ».

**2.** On suppose de plus que le nombre d'ampoules produites en une heure par $A$ est une variable aléatoire $X$ qui suit la loi de Poisson de paramètre $\lambda = 10$. On considère la variable aléatoire $Y$ représentant le nombre d'ampoules défectueuses produites par la machine $A$ en une heure.

**2.a)** Pour tout entier naturel $k$, exprimer $P(X = k)$ en fonction de $k$, puis déterminer la valeur de l'espérance $E(X)$ de $X$ et la valeur de la variance $V(X)$ de $X$.

**2.b)** Soient $k$ et $n$ deux entiers naturels. Déterminer la probabilité $P(Y = k\,|\,X = n)$ (la probabilité de l'évènement $(Y = k)$ sachant l'évènement $(X = n)$), dans les cas suivants : i) $k > n$ ; ii) $k \leq n$.

**2.c)** En déduire, en utilisant le système complet d'évènements $(X = j)_{j\in\mathbb{N}}$, que $Y$ suit une loi de Poisson de paramètre $\beta$, à préciser.

**2.d)** Écrire un programme Scilab, en utilisant la fonction `grand`, qui renvoie une matrice à une ligne et 1000 colonnes, qui simule la variable aléatoire $Y$.
