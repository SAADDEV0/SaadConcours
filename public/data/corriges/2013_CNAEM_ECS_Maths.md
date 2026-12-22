> Chaque résultat a été recalculé. La calculatrice étant interdite, la valeur approchée demandée au problème I (2ème partie, question 5.b) est donnée avec la méthode de calcul et la valeur obtenue par ordinateur.

## PROBLÈME I

### 1ère partie : une matrice symétrique

**1.** $A$ est une matrice **symétrique à coefficients réels** : elle est diagonalisable (dans une base orthonormée de vecteurs propres).

**2.** On cherche les réels $\lambda$ pour lesquels $A - \lambda I$ n'est pas inversible :
$$\det(A-\lambda I)=(2-\lambda)\big[(-\lambda)(1-\lambda)-4\big]-(1-\lambda)=-(\lambda^3-3\lambda^2-3\lambda+9)=-(\lambda-3)(\lambda^2-3)$$
Les valeurs propres sont donc **$3$, $\sqrt3$ et $-\sqrt3$**. **Contrôle** : leur somme vaut 3, comme la trace de $A$.

**3.** On résout $AX = \lambda X$, c'est-à-dire $y = (\lambda-2)x$, $x + 2z = \lambda y$ et $2y + z = \lambda z$.

- Pour $\lambda = 3$ : $y = x$ et $z = y$. Vecteur propre : $v_1 = (1, 1, 1)$.
- Pour $\lambda = \sqrt3$ : avec $x = 1$, $y = \sqrt3-2$, puis $2z = \sqrt3y - 1 = 2 - 2\sqrt3$. Vecteur propre : $v_2 = (1,\ \sqrt3-2,\ 1-\sqrt3)$.
- Pour $\lambda = -\sqrt3$ : on remplace $\sqrt3$ par $-\sqrt3$. Vecteur propre : $v_3 = (1,\ -2-\sqrt3,\ 1+\sqrt3)$.

Ces trois vecteurs sont associés à des valeurs propres distinctes : ils forment une famille libre, donc une **base** de $\mathbb{R}^3$. Comme $A$ est symétrique, ses sous-espaces propres sont **deux à deux orthogonaux** : la base est orthogonale. **Contrôle** : $v_1\cdot v_2 = 1+\sqrt3-2+1-\sqrt3 = 0$ et $v_2\cdot v_3 = 1+(4-3)+(1-3) = 0$.

**4.** La base étant orthogonale, il est inutile d'inverser la matrice de passage. La matrice de la projection orthogonale sur $\mathrm{Vect}(v_i)$ est $E_i = \dfrac{V_i\,{}^tV_i}{\|v_i\|^2}$, et
$$A^n=3^nE_1+(\sqrt3)^nE_2+(-\sqrt3)^nE_3$$
Avec $\|v_1\|^2 = 3$, $\|v_2\|^2 = 12-6\sqrt3$ et $\|v_3\|^2 = 12+6\sqrt3$, on obtient :
$$E_1=\frac13\begin{pmatrix}1&1&1\\1&1&1\\1&1&1\end{pmatrix},\qquad E_2=\frac16\begin{pmatrix}2+\sqrt3&-1&-1-\sqrt3\\-1&2-\sqrt3&\sqrt3-1\\-1-\sqrt3&\sqrt3-1&2\end{pmatrix}$$
et $E_3$ s'obtient en changeant $\sqrt3$ en $-\sqrt3$ dans $E_2$. En séparant les cas selon la parité de $n$ :

$$A^{2p}=3^{2p}E_1+3^p\times\frac13\begin{pmatrix}2&-1&-1\\-1&2&-1\\-1&-1&2\end{pmatrix}$$

$$A^{2p+1}=3^{2p+1}E_1+3^p\begin{pmatrix}1&0&-1\\0&-1&1\\-1&1&0\end{pmatrix}$$

**Contrôle** : pour $p = 0$, la première formule donne $I$. La seconde donne $\begin{pmatrix}1&1&1\\1&1&1\\1&1&1\end{pmatrix}+\begin{pmatrix}1&0&-1\\0&-1&1\\-1&1&0\end{pmatrix}=A$.

**5.a)** $q$ est définie par ${}^tXAX$ avec $A$ symétrique : c'est la **forme quadratique** associée à la forme bilinéaire symétrique $(X, X') \mapsto {}^tXAX'$. En développant :
$$q((x,y,z))=2x^2+z^2+2xy+4yz$$

**5.b)** Le signe de $q$ se lit sur les valeurs propres. Si $AV = \lambda V$, alors ${}^tVAV = \lambda\|V\|^2$. Donc $q(v_1) = 3\times3 = 9 > 0$ et $q(v_3) = -\sqrt3\,(12+6\sqrt3) < 0$. **La forme $q$ change de signe.** On peut aussi donner un exemple simple : $q((1,0,0)) = 2$ et $q((0,1,-1)) = 1-4 = -3$.

### 2ème partie : la somme des $\dfrac1{k\ln k}$

**1.** $x \mapsto x\ln x$ est dérivable sur $]1, +\infty[$, de dérivée $\ln x + 1 > 0$ : elle est strictement croissante et strictement positive. Son inverse $f$ est donc **strictement décroissante**, avec $\displaystyle\lim_{x\to1^+}f(x) = +\infty$ et $\displaystyle\lim_{x\to+\infty}f(x) = 0$. On a $f'(x) = -\dfrac{\ln x+1}{(x\ln x)^2}$.

**2.** Soit $k \geq 3$. Pour $x \in [k-1, k]$, avec $k - 1 \geq 2 > 1$, la décroissance de $f$ donne $f(k) \leq f(x) \leq f(k-1)$. On intègre sur un intervalle de longueur 1 : c'est l'encadrement demandé.

**3.a)** Pour $n \geq 3$, on additionne ces encadrements de $k = 3$ à $k = n$. La relation de Chasles donne $\displaystyle\sum_{k=3}^n f(k) \leq \int_2^nf(x)\,dx \leq \sum_{k=3}^nf(k-1)$.
La somme de gauche vaut $S_n - f(2) = S_n - \dfrac1{2\ln2}$. La somme de droite vaut $\displaystyle\sum_{k=2}^{n-1}f(k) = S_n - f(n)$. Pour $n = 2$, les trois termes sont nuls.

**3.b)** Une primitive de $f$ est $x \mapsto \ln(\ln x)$, car $f(x) = \dfrac{1/x}{\ln x}$. Donc $\displaystyle\int_2^nf(x)\,dx = \ln(\ln n) - \ln(\ln2)$.
L'inégalité de gauche de 3.a) donne $S_n \leq \ln(\ln n) - \ln(\ln2) + \dfrac1{2\ln2}$. Celle de droite donne $S_n \geq \ln(\ln n) - \ln(\ln2) + \dfrac1{n\ln n} \geq \ln(\ln n) - \ln(\ln2)$.

**3.c)** Pour $n \geq 3$, $\ln(\ln n) > 0$. On divise l'encadrement par $\ln(\ln n)$, qui tend vers $+\infty$ : les deux membres extrêmes tendent vers 1. Par encadrement, $\dfrac{S_n}{\ln(\ln n)} \to 1$, soit **$S_n \sim \ln(\ln n)$**. La série $\sum\dfrac1{k\ln k}$ est donc divergente, mais très lentement.

**4.** On utilise la question 2 avec $k = n + 1$ : $f(n+1) \leq \ln(\ln(n+1)) - \ln(\ln n) \leq f(n)$ pour $n \geq 2$.

- $v_{n+1} - v_n = f(n+1) - \big[\ln(\ln(n+1)) - \ln(\ln n)\big] \leq 0$ : $(v_n)$ est **décroissante**.
- $u_{n+1} - u_n = f(n+1) - \big[\ln(\ln(n+2)) - \ln(\ln(n+1))\big] \geq 0$ (question 2 avec $k = n+2$) : $(u_n)$ est **croissante**.
- $v_n - u_n = \ln\left(\dfrac{\ln(n+1)}{\ln n}\right)$. Or $\dfrac{\ln(n+1)}{\ln n} = 1 + \dfrac{\ln(1+1/n)}{\ln n} \to 1$, donc $v_n - u_n \to 0$.

Les suites sont **adjacentes** : elles convergent vers la même limite $\ell$.

**5.a)** Pour des suites adjacentes, $u_n \leq \ell \leq v_n$. Donc $0 \leq v_n - \ell \leq v_n - u_n = \displaystyle\int_n^{n+1}f(x)\,dx \leq f(n) = \dfrac1{n\ln n}$.

**5.b)** Il suffit que $n\ln n \geq 100$. Pour $n = 30$, $\ln30 \approx 3{,}401$ et $30\ln30 \approx 102 \geq 100$ : $v_{30}$ est une valeur approchée de $\ell$ par excès à $10^{-2}$ près. (Pour $n = 29$, $29\ln29 \approx 97{,}7$ : ce n'est pas suffisant.)

Le calcul donne $S_{30} \approx 2{,}0237$ et $\ln(\ln30) \approx 1{,}2241$, donc **$\ell \approx v_{30} \approx 0{,}80$ à $10^{-2}$ près par excès** (valeur plus précise : $v_{30} \approx 0{,}7995$). En programmant la somme pour un très grand $n$, on trouve $\ell \approx 0{,}7947$, ce qui confirme le résultat.

### 3ème partie : le quotient $Z = Y/X$

**1.** Une densité de $Y$ est $f_Y(t) = \lambda e^{-\lambda t}$ si $t \geq 0$ et $0$ sinon. $E(Y) = \dfrac1\lambda$ et $V(Y) = \dfrac1{\lambda^2}$.

**2.a)** Les évènements $(X = k)$, $k \in \mathbb{N}^*$, forment un **système complet d'évènements**. La formule des probabilités totales donne $P(Z \geq t) = \displaystyle\sum_{k=1}^{+\infty}P\big((X=k)\cap(Y/X \geq t)\big)$. Quand $X = k > 0$, l'évènement $(Y/X \geq t)$ s'écrit $(Y \geq tk)$. Par indépendance :
$$P(Z\ge t)=\sum_{k=1}^{+\infty}P(X=k)\,P(Y\ge tk)$$

**2.b)** Pour $t \geq 0$, $P(Y \geq tk) = e^{-\lambda tk}$ et $P(X = k) = pq^{k-1}$. Donc
$$P(Z\ge t)=\sum_{k=1}^{+\infty}pq^{k-1}e^{-\lambda tk}=pe^{-\lambda t}\sum_{k=1}^{+\infty}\left(qe^{-\lambda t}\right)^{k-1}=\frac{pe^{-\lambda t}}{1-qe^{-\lambda t}}$$
La série géométrique converge car $0 < qe^{-\lambda t} \leq q < 1$.

**2.c)** Pour $t \geq 0$, on a $P(Z = t) = \displaystyle\sum_kP(X=k)P(Y=tk) = 0$, donc $F_Z(t) = 1 - P(Z \geq t) = \dfrac{1-e^{-\lambda t}}{1-qe^{-\lambda t}}$ (on a utilisé $1 - q e^{-\lambda t} - pe^{-\lambda t} = 1 - e^{-\lambda t}$). Pour $t < 0$, $F_Z(t) = 0$.

$F_Z$ est continue sur $\mathbb{R}$ (en 0, $F_Z(0) = 0$) et de classe $C^1$ sur $\mathbb{R}^*$ : **$Z$ admet une densité**. En dérivant :
$$f_Z(t)=\frac{\lambda e^{-\lambda t}(1-qe^{-\lambda t})-(1-e^{-\lambda t})\lambda qe^{-\lambda t}}{(1-qe^{-\lambda t})^2}=\frac{\lambda pe^{-\lambda t}}{(1-qe^{-\lambda t})^2}\ \text{ si }t\ge0,\qquad f_Z(t)=0\ \text{ si }t<0$$

## PROBLÈME II

### 1ère partie : coefficients binomiaux

**1.a)** On coupe la somme : $\displaystyle\sum_{i=0}^{2n}\binom{2n}i = \sum_{i=0}^n\binom{2n}i + \sum_{i=n+1}^{2n}\binom{2n}i$. Dans la seconde somme, on pose $j = 2n - i$ et on utilise la symétrie $\dbinom{2n}{2n-j} = \dbinom{2n}j$ : elle vaut $\displaystyle\sum_{j=0}^{n-1}\binom{2n}j = \sum_{j=0}^n\binom{2n}j - \binom{2n}n$. D'où l'égalité.

**1.b)** Par la même symétrie, $\dbinom{2n}{n+i} = \dbinom{2n}{n-i}$, donc $S_n = \displaystyle\sum_{i=0}^n\binom{2n}{n-i} = \sum_{j=0}^n\binom{2n}j$. La formule du binôme donne $\displaystyle\sum_{i=0}^{2n}\binom{2n}i = 2^{2n}$. La question 1.a) s'écrit $2^{2n} = 2S_n - \dbinom{2n}n$, soit
$$S_n=2^{2n-1}+\frac12\binom{2n}n$$

**2.a)** Par récurrence sur $p$. Pour $p = 1$ : $u_1 = \dfrac12 \leq \dfrac1{\sqrt3}$, car $\sqrt3 \leq 2$. Supposons $u_p \leq \dfrac1{\sqrt{2p+1}}$. Alors $u_{p+1} \leq \dfrac{2p+1}{2p+2}\times\dfrac1{\sqrt{2p+1}} = \dfrac{\sqrt{2p+1}}{2p+2}$. Il suffit de vérifier que $\dfrac{\sqrt{2p+1}}{2p+2} \leq \dfrac1{\sqrt{2p+3}}$, c'est-à-dire $(2p+1)(2p+3) \leq (2p+2)^2$. Or $(2p+1)(2p+3) = (2p+2)^2 - 1$ : c'est vrai, et la propriété passe au rang $p + 1$.

**2.b)** $u_p$ est un produit de facteurs positifs, donc $0 \leq u_p \leq \dfrac1{\sqrt{2p+1}}$. Par encadrement, **$\displaystyle\lim_{p\to+\infty}u_p = 0$**.

**2.c)** Par récurrence. Pour $p = 1$ : $\dfrac{\binom21}{4} = \dfrac12 = u_1$. Si la formule est vraie au rang $p$ :
$$\binom{2p+2}{p+1}=\frac{(2p+2)(2p+1)}{(p+1)^2}\binom{2p}p=\frac{2(2p+1)}{p+1}\binom{2p}p$$
donc $\dfrac{\binom{2p+2}{p+1}}{2^{2p+2}} = \dfrac{2(2p+1)}{4(p+1)}\,u_p = \dfrac{2p+1}{2p+2}\,u_p = u_{p+1}$.

### 2ème partie : le nombre d'abonnés

**3.a)** Si le nombre d'abonnés monte $y$ fois en 6 mois, il baisse $6 - y$ fois et $X_6 = 2y - 6$, avec $y \in \{0, \dots, 6\}$. $X_6$ prend les valeurs **$-6, -4, -2, 0, 2, 4, 6$**. Plus généralement, $X_{2n}$ prend les **valeurs paires de $-2n$ à $2n$**.

**3.b)** $Y_{2n}$ compte les succès (« le nombre monte », probabilité $p$) dans $2n$ épreuves indépendantes : $Y_{2n} \hookrightarrow \mathcal{B}(2n, p)$ et $E(Y_{2n}) = 2np$. De même, $Z_{2n} \hookrightarrow \mathcal{B}(2n, q)$ et $E(Z_{2n}) = 2nq$.

**3.c)** Chaque mois est une hausse ou une baisse : $Y_{2n} + Z_{2n} = 2n$. Le solde donne $X_{2n} = Y_{2n} - Z_{2n}$. Donc **$X_{2n} = 2Y_{2n} - 2n = 2(Y_{2n} - n)$**.

Par linéarité, $E(X_{2n}) = 4np - 2n = 2n(2p-1)$, soit aussi $2n(p-q)$. Si $p = \dfrac12$, $E(X_{2n}) = 0$ : en moyenne, le nombre d'abonnés reste stable.

$Y_{2n}$ prend toutes les valeurs de $0$ à $2n$, donc $k = Y_{2n} - n$ prend toutes les valeurs entières de $-n$ à $n$ : $X_{2n}(\Omega) = \{2k,\ k\in[\![-n,n]\!]\}$.

Pour $k \in [\![-n, n]\!]$, $(X_{2n} = 2k) = (Y_{2n} = n+k)$, donc
$$P(X_{2n}=2k)=\binom{2n}{n+k}p^{n+k}q^{2n-(n+k)}=\binom{2n}{n+k}p^{n+k}q^{n-k}$$

**3.d)** Avec $p = q = \dfrac12$, $P(X_{2n} = 2k) = \dbinom{2n}{n+k}\dfrac1{2^{2n}}$. Donc
$$p_n=P(X_{2n}\ge0)=\frac1{2^{2n}}\sum_{k=0}^n\binom{2n}{n+k}=\frac{S_n}{2^{2n}}=\frac12+\frac{\binom{2n}n}{2^{2n+1}}$$

| $n$ | $\dbinom{2n}n$ | $p_n$ |
|---|---|---|
| 1 | 2 | $\frac12+\frac28=\frac34$ |
| 2 | 6 | $\frac12+\frac6{32}=\frac{11}{16}$ |
| 3 | 20 | $\frac12+\frac{20}{128}=\frac{21}{32}$ |

On remarque que $p_n = \dfrac12 + \dfrac{u_n}2$. D'après la question 2.b), $u_n \to 0$, donc **$p_n \to \dfrac12$**. Quand $n$ devient grand, la probabilité de revenir exactement au point de départ tend vers 0 : hausse et baisse deviennent équiprobables.

## PROBLÈME III

### 1ère partie : deux estimateurs de $a$

**1.a)** Pour $t \in [0, 2a]$, $F_X(t) = \dfrac t{2a}$. Par indépendance, $F_{M_n}(t) = P(X_1 \leq t)\cdots P(X_n \leq t) = \left(\dfrac t{2a}\right)^n$ pour $t \in [0, 2a]$, $0$ avant et $1$ après. Cette fonction est continue sur $\mathbb{R}$ et de classe $C^1$ sauf en $0$ et $2a$ au plus. $M_n$ admet donc pour densité
$$f_{M_n}(t)=\frac{n\,t^{n-1}}{(2a)^n}\ \text{ si }t\in[0,2a],\qquad f_{M_n}(t)=0\ \text{ sinon}$$
On calcule ensuite :
$$E(M_n)=\int_0^{2a}\frac{n\,t^n}{(2a)^n}dt=\frac{2na}{n+1},\qquad E(M_n^2)=\int_0^{2a}\frac{n\,t^{n+1}}{(2a)^n}dt=\frac{4na^2}{n+2}$$
$$V(M_n)=4a^2\left(\frac n{n+2}-\frac{n^2}{(n+1)^2}\right)=\frac{4na^2}{(n+1)^2(n+2)}$$

**1.b)** $E(U_n) = \dfrac{n+1}{2n}\times\dfrac{2na}{n+1} = a$ : $U_n$ est un **estimateur sans biais** de $a$.

**2.** $E(X) = \dfrac{0+2a}2 = a$, donc $E(V_n) = \dfrac1n\times na = a$ : $V_n$ est aussi un estimateur **sans biais** de $a$.

**3.** Entre deux estimateurs sans biais, on choisit celui dont la **variance** (ici égale au risque quadratique) est la plus faible.
$$V(U_n)=\left(\frac{n+1}{2n}\right)^2\frac{4na^2}{(n+1)^2(n+2)}=\frac{a^2}{n(n+2)},\qquad V(V_n)=\frac1n\times\frac{(2a)^2}{12}=\frac{a^2}{3n}$$
Comme $n + 2 \geq 3$, on a $V(U_n) \leq V(V_n)$, avec égalité seulement pour $n = 1$ (dans ce cas $U_1 = V_1 = X_1$). **On choisit $U_n$.** Sa variance décroît comme $\dfrac1{n^2}$, alors que celle de $V_n$ décroît seulement comme $\dfrac1n$.

### 2ème partie : limite d'une suite d'intégrales

**1.** La fonction $t \mapsto \dfrac1{1+t+t^n}$ est continue et positive sur $[0, +\infty[$. $J_n$ est l'intégrale d'une fonction continue sur un segment : elle existe. Pour $t \geq 1$, $0 \leq \dfrac1{1+t+t^n} \leq \dfrac1{t^n}$ et $\displaystyle\int_1^{+\infty}\frac{dt}{t^n}$ converge car $n \geq 2$ (Riemann). Donc $K_n$ converge, puis $I_n$ aussi. La relation de Chasles donne **$I_n = J_n + K_n$**.

**2.a)** On étudie l'écart :
$$L-J_n=\int_0^1\left(\frac1{1+t}-\frac1{1+t+t^n}\right)dt=\int_0^1\frac{t^n}{(1+t)(1+t+t^n)}\,dt$$
Le dénominateur est supérieur ou égal à 1, donc $0 \leq L - J_n \leq \displaystyle\int_0^1t^n\,dt = \frac1{n+1}$. Par encadrement, **$J_n - L \to 0$**.

**2.b)** $L = \big[\ln(1+t)\big]_0^1 = \ln2$, donc $J_n \to \ln2$.

**3.** Pour $t \geq 1$, $1 + t + t^n \geq t^n > 0$, donc $0 \leq \dfrac1{1+t+t^n} \leq \dfrac1{t^n}$. On intègre sur $[1, +\infty[$, les deux intégrales étant convergentes.

**4.** $\displaystyle\int_1^{+\infty}\frac{dt}{t^n} = \frac1{n-1} \to 0$. Par encadrement, **$K_n \to 0$**.

**5.** $I_n = J_n + K_n$, donc **$\displaystyle\lim_{n\to+\infty}I_n = \ln2$**. C'est logique : quand $n$ est grand, $t^n$ est négligeable sur $[0, 1[$ et écrase tout sur $]1, +\infty[$. Il ne reste que l'intégrale de $\dfrac1{1+t}$ sur $[0, 1]$.

## Ce que le jury attend

- **Problème I** : citer le théorème des matrices symétriques réelles, qui donne à la fois la diagonalisation et l'orthogonalité. Pour la série, partir de la décroissance de $f$ et traiter à part le cas $n = 2$.
- **Problème II** : voir que $p_n$ s'écrit avec $S_n$ et que la suite $(u_p)$ donne sa limite. Les deux parties sont construites pour se répondre.
- **Problème III** : comparer les variances avant de choisir un estimateur, et justifier la convergence des intégrales avant de les majorer.
