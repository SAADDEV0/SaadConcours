> **Précision sur le sujet.** Au problème 2, les questions 5.4, 5.7 et 5.8 oublient une hypothèse : la racine $0$ doit être exclue dès qu'elle est multiple. En effet, avec $P = X^2$, les solutions sont les suites nulles à partir du rang 2 (question 5.2) ; la suite $\varepsilon_1 = (0, 1, 0, 0, \dots)$ convient, mais elle n'est pas de la forme $\big(0^nR(n)\big)$. Le corrigé suppose donc $\mu \neq 0$ en 5.4 et $\lambda_k \neq 0$ en 5.7, puis traite la racine $0$ à part en 5.8. L'original contient aussi deux coquilles, rectifiées dans l'énoncé ci-dessus : l'indice $k$ des variables $X_k$ va de 1 à $n$ (exercice 1), et le sous-espace de l'exercice 2 est dans $\mathbb{R}^n$. Les programmes sont donnés en Scilab, comme demandé, puis en Python.

## Exercice 1

**1.** Le maximum de $n$ entiers compris entre 1 et $p$ est un entier compris entre 1 et $p$, et chaque valeur $k$ est atteinte quand tous les tirages valent $k$ : **$Y(\Omega) = \{1, \dots, p\}$**.

**2.** $Y = 1$ si, et seulement si, tous les tirages valent 1. Par indépendance, $P(Y=1) = \left(\dfrac1p\right)^n = \dfrac1{p^n}$.

**3.** $(Y \leq k) = (X_1 \leq k)\cap\dots\cap(X_n \leq k)$ et $P(X_i \leq k) = \dfrac kp$. Par indépendance :
$$P(Y\le k)=\left(\frac kp\right)^n$$
$Y$ étant à valeurs entières, $P(Y=k) = P(Y\le k) - P(Y\le k-1)$ (le second terme est nul pour $k = 1$) :
$$p_k=\frac{k^n-(k-1)^n}{p^n}$$
**Contrôle** : la somme des $p_k$ est télescopique et vaut $\dfrac{p^n}{p^n} = 1$.

**4.** En Scilab :
```
n=input("Entrer n : ")
p=input("Entrer p : ")
k=1:p
pk=(k.^n-(k-1).^n)/p^n
plot(k,pk)
```
En Python :
```
import numpy as np
import matplotlib.pyplot as plt
n = int(input("Entrer n : "))
p = int(input("Entrer p : "))
k = np.arange(1, p + 1)
pk = (k / p)**n - ((k - 1) / p)**n
plt.plot(k, pk)
plt.show()
```

**5.** `rand()` donne un réel de $[0, 1[$, donc `floor(p*rand())+1` donne un entier uniforme entre 1 et $p$. En Scilab :
```
function y=maxi(n,p)
    X=floor(p*rand(1,n))+1
    y=max(X)
endfunction
```
On peut aussi écrire `X=grand(1,n,'uin',1,p)`. En Python :
```
import numpy as np
def maxi(n, p):
    X = np.random.randint(1, p + 1, n)
    return np.max(X)
```

## Exercice 2

### 1. Première méthode

**1.1.** $f$ est un polynôme en $\lambda$ et $\mu$ : elle est de classe $\mathcal{C}^2$ (et même $\mathcal{C}^\infty$) sur $\mathbb{R}^2$.

**1.2.** En dérivant terme à terme, et en notant que $s_0 = n$ :
$$\frac{\partial f}{\partial\lambda}(\lambda,\mu)=2\sum_{i=1}^nx_i(\lambda x_i+\mu-y_i)=2(\lambda s_2+\mu s_1-t_1)$$
$$\frac{\partial f}{\partial\mu}(\lambda,\mu)=2\sum_{i=1}^n(\lambda x_i+\mu-y_i)=2(\lambda s_1+\mu s_0-t_0)$$

**1.3.** Dans $\mathbb{R}^n$, posons $x = (x_1, \dots, x_n)$ et $e = (1, \dots, 1)$. Alors $s_0 = \|e\|^2$, $s_2 = \|x\|^2$ et $s_1 = \langle x, e\rangle$. L'**inégalité de Cauchy-Schwarz** donne $s_1^2 \leq s_0s_2$, avec égalité seulement si $x$ et $e$ sont colinéaires. Comme $e \neq 0$, cela voudrait dire $x = ce$, donc tous les $x_i$ égaux : c'est exclu. Donc **$s_0s_2 - s_1^2 > 0$**.

**1.4.** Un point critique est une solution du système
$$\begin{cases}s_2\lambda+s_1\mu=t_1\\s_1\lambda+s_0\mu=t_0\end{cases}$$
Son déterminant $s_0s_2 - s_1^2$ n'est pas nul : il y a **un seul point critique**, donné par
$$\lambda_0=\frac{s_0t_1-s_1t_0}{s_0s_2-s_1^2},\qquad\mu_0=\frac{s_2t_0-s_1t_1}{s_0s_2-s_1^2}$$
Pour montrer que le minimum est global, on calcule l'écart. Pour tous réels $h$ et $k$, en développant les carrés :
$$f(\lambda_0+h,\mu_0+k)=f(\lambda_0,\mu_0)+h\frac{\partial f}{\partial\lambda}(\lambda_0,\mu_0)+k\frac{\partial f}{\partial\mu}(\lambda_0,\mu_0)+\sum_{i=1}^n(hx_i+k)^2$$
Les deux dérivées sont nulles, donc $f(\lambda_0+h,\mu_0+k) - f(\lambda_0,\mu_0) = \displaystyle\sum_{i=1}^n(hx_i+k)^2 \geq 0$. Cette somme n'est nulle que si $hx_i + k = 0$ pour tout $i$. Si $h \neq 0$, tous les $x_i$ seraient égaux à $-k/h$, ce qui est exclu ; donc $h = 0$, puis $k = 0$. Le minimum est **global et strict**.

**Conclusion** : il existe un unique couple $(\lambda_0, \mu_0)$ qui rend la somme minimum. (C'est la droite de régression de $y$ en $x$ : $\lambda_0 = \dfrac{\mathrm{cov}(x,y)}{V(x)}$.)

### 2. Deuxième méthode

**2.1.** La $i$-ème coordonnée de $y - (\lambda x + \mu e)$ est $y_i - \lambda x_i - \mu$. Son carré est $(\lambda x_i + \mu - y_i)^2$, et la norme au carré est la somme des carrés des coordonnées.

**2.2.** Soit $F = \mathrm{Vect}(x, e)$ ; $x$ et $e$ ne sont pas colinéaires, donc $(x, e)$ est une base de $F$. La projection orthogonale $\lambda x + \mu e$ de $y$ sur $F$ est caractérisée par $y - (\lambda x + \mu e) \perp x$ et $y - (\lambda x + \mu e) \perp e$. Avec $\langle x, y\rangle = t_1$ et $\langle e, y\rangle = t_0$, on obtient $\lambda s_2 + \mu s_1 = t_1$ et $\lambda s_1 + \mu s_0 = t_0$ : c'est **le même système** qu'en 1.4. Donc
$$p_F(y)=\frac{s_0t_1-s_1t_0}{s_0s_2-s_1^2}\,x+\frac{s_2t_0-s_1t_1}{s_0s_2-s_1^2}\,e$$

**2.3.** La projection orthogonale $p_F(y)$ est l'unique vecteur de $F$ qui rend $\|y - w\|$ minimum pour $w \in F$. Comme $(x, e)$ est une base de $F$, ce vecteur s'écrit d'une seule façon $\lambda_0x + \mu_0e$. On retrouve l'existence et l'unicité du couple $(\lambda_0, \mu_0)$, avec les mêmes valeurs.

## Problème 1

### 1ère partie

**1.1.1.** Les trois colonnes de $M$ sont égales à $C = (a, b, c)$ : l'espace qu'elles engendrent est de dimension 1 au plus, donc $\mathrm{rg}\,M \leq 1 < 3$. **$M$ n'est pas inversible.**

**1.1.2.** Si $(a, b, c) = (0, 0, 0)$, $\mathrm{rg}\,M = 0$. Sinon, $C \neq 0$ et $\mathrm{rg}\,M = 1$.

**1.2.1.** Le théorème du rang donne $\dim\mathrm{Ker}\,u = 3 - \mathrm{rg}\,u$ : **3** si $(a, b, c) = (0, 0, 0)$, **2** sinon.

**1.2.2.** Si $a = b = c = 0$, $\mathrm{Ker}\,u = \mathbb{R}^3$ : la base canonique $(e_1, e_2, e_3)$ convient. Sinon, $u(x, y, z) = (x+y+z)(a, b, c)$, donc $\mathrm{Ker}\,u$ est le plan d'équation $x + y + z = 0$. Les vecteurs $e_1 - e_2 = (1, -1, 0)$ et $e_2 - e_3 = (0, 1, -1)$ sont dans ce plan et ne sont pas colinéaires : **$(e_1 - e_2, e_2 - e_3)$ est une base de $\mathrm{Ker}\,u$**.

**1.3.1.** Le coefficient de $M^2$ situé ligne 1 est $a\times a + a\times b + a\times c = as$ ; de même $bs$ en ligne 2 et $cs$ en ligne 3. Donc **$M^2 = sM$**.

**1.3.2.** $u$ est un projecteur si, et seulement si, $M^2 = M$, soit $(s-1)M = 0$, c'est-à-dire $s = 1$ ou $M = 0$, ou encore $s = 1$ ou $(a, b, c) = (0, 0, 0)$.

**1.4.1.** Si $s = 0$, $M^2 = 0$. Si $\lambda$ est valeur propre avec $V \neq 0$, alors $0 = M^2V = \lambda^2V$, donc $\lambda = 0$. De plus, $M$ n'est pas inversible, donc $0$ est bien valeur propre. C'est **la seule**.

**1.4.2.** Si $(a, b, c) = (0, 0, 0)$, $M$ est nulle, donc diagonale. Réciproquement, si $M$ est diagonalisable avec 0 pour seule valeur propre, $M = P\times0\times P^{-1} = 0$, donc $(a, b, c) = (0, 0, 0)$.

**1.5.1.** Dans la base canonique, le déterminant de $(f_1, f_2, f_3)$ est
$$\begin{vmatrix}1&0&a\\-1&1&b\\0&-1&c\end{vmatrix}=1\times(c+b)+a\times1=a+b+c=s\ne0$$
La famille est libre et compte 3 vecteurs : c'est une **base** de $\mathbb{R}^3$.

**1.5.2.** $f_1$ et $f_2$ sont dans $\mathrm{Ker}\,u$. Et $u(f_3) = (a+b+c)(a, b, c) = sf_3$. Donc
$$\Delta=\begin{pmatrix}0&0&0\\0&0&0\\0&0&s\end{pmatrix}$$

**1.5.3.** $\mathcal{B}_1$ est une base de vecteurs propres : $M$ est **diagonalisable** et ses valeurs propres sont les coefficients diagonaux de $\Delta$ : $\mathrm{Sp}(M) = \{0, s\}$.

**1.5.4.** (i) $P$ est la matrice de passage de $\mathcal{B}$ à $\mathcal{B}_1$ : $P=\begin{pmatrix}1&0&a\\-1&1&b\\0&-1&c\end{pmatrix}$, et $M = P\Delta P^{-1}$. Alors $K_\alpha = P\Delta P^{-1} - \alpha PP^{-1} = P(\Delta - \alpha I_3)P^{-1}$, donc
$$\Delta_\alpha=\begin{pmatrix}-\alpha&0&0\\0&-\alpha&0\\0&0&s-\alpha\end{pmatrix}$$

(ii) $K_\alpha$ est inversible si, et seulement si, $\Delta_\alpha$ l'est, c'est-à-dire **$\alpha \neq 0$ et $\alpha \neq s$**.

**1.6.** On cherche $\alpha$ tel que $A + \alpha I_3$ ait ses trois colonnes égales. Avec $\alpha = -1$ :
$$A-I_3=\begin{pmatrix}-1&-1&-1\\1&1&1\\-1&-1&-1\end{pmatrix}=M\quad\text{avec }a=-1,\ b=1,\ c=-1,\ s=-1$$
Donc $A = M + I_3 = K_{-1}$. Comme $s = -1 \neq 0$, la question 1.5.4 s'applique : $A$ est **diagonalisable**, semblable à $\Delta_{-1} = \mathrm{diag}(1, 1, s+1) = \mathrm{diag}(1, 1, 0)$. Ses valeurs propres sont **$1$ (double) et $0$**. Comme $\alpha = s = -1$, **$A$ n'est pas inversible**. **Contrôle** : la trace de $A$ vaut $0 + 2 + 0 = 2 = 1 + 1 + 0$.

### 2ème partie

**2.1.1.** $f$ est continue et positive sur $\mathbb{R}$. Une primitive de $f$ est $x \mapsto -e^{-\lambda e^x}$. Quand $x \to -\infty$, $e^x \to 0$ et la primitive tend vers $-1$. Quand $x \to +\infty$, elle tend vers 0. Donc $\displaystyle\int_{-\infty}^{+\infty}f(x)\,dx = 0 - (-1) = 1$ : $f$ est une **densité**.

**2.1.2.** $V = e^U$ est strictement positive : $F_V(v) = 0$ si $v \leq 0$. Si $v > 0$, $F_V(v) = P(e^U \leq v) = P(U \leq \ln v) = F_U(\ln v)$. Or $F_U(x) = 1 - e^{-\lambda e^x}$, donc $F_V(v) = 1 - e^{-\lambda v}$ pour $v > 0$. Cette fonction est continue sur $\mathbb{R}$ et de classe $\mathcal{C}^1$ sauf en 0 : $V$ est à densité. On reconnaît la **loi exponentielle de paramètre $\lambda$**.

**2.2.** $E(X) = \dfrac1\lambda$ et $V(X) = \dfrac1{\lambda^2}$.

**2.3.** Une variable de loi exponentielle vérifie $V = E^2$. Ici $E(X+Y) = \dfrac2\lambda$ et, par indépendance, $V(X+Y) = \dfrac2{\lambda^2}$, alors que $E(X+Y)^2 = \dfrac4{\lambda^2}$. L'égalité n'a pas lieu : **$X + Y$ ne suit pas une loi exponentielle**.

**2.4.1.** Pour $t \leq 0$, $f_U(t) = 0$, et pour $t \geq x$, $x - t \leq 0$ donc $f_V(x-t) = 0$. Si $x > 0$, il ne reste que l'intégrale de $0$ à $x$. Si $x \leq 0$, tout réel $t$ vérifie $t \leq 0$ ou $t \geq x$, donc $f_W(x) = 0$ ; et $\displaystyle\int_0^xf_U(t)f_V(x-t)\,dt = 0$ aussi, car $f_U$ est nulle entre $x$ et $0$. La formule est vraie dans tous les cas.

**2.4.2.** $X$ et $Y$ sont indépendantes, à densités nulles sur $\mathbb{R}^-$ (on peut prendre la valeur 0 en 0). Pour $x > 0$ :
$$f_{X+Y}(x)=\int_0^x\lambda e^{-\lambda t}\,\lambda e^{-\lambda(x-t)}\,dt=\lambda^2e^{-\lambda x}\int_0^xdt=\lambda^2xe^{-\lambda x}$$
$X + Y$ et $Z$ sont indépendantes (lemme des coalitions), de densités nulles sur $\mathbb{R}^-$. Donc $S = (X+Y) + Z$ est à densité et, pour $x > 0$ :
$$f_S(x)=\int_0^x\lambda^2te^{-\lambda t}\,\lambda e^{-\lambda(x-t)}\,dt=\lambda^3e^{-\lambda x}\int_0^xt\,dt=\lambda^3\frac{x^2}2e^{-\lambda x}$$
et $f_S(x) = 0$ pour $x \leq 0$.

**2.5.1.** D'après 1.4 et 1.5, $M_1$ n'est pas diagonalisable exactement quand $S = X + Y + Z = 0$ avec $(X, Y, Z) \neq (0, 0, 0)$. Cet évènement est inclus dans $(S = 0)$. Or $S$ est à densité, donc $P(S = 0) = 0$ : la probabilité cherchée est **nulle**.

**2.5.2.** Les valeurs propres de $M_1$ sont $0$ et $S$, et $S \geq 0$ presque sûrement. L'évènement cherché est donc $(S \geq 1)$. On intègre par parties deux fois, avec $\displaystyle\int_1^{+\infty}\lambda^3\frac{x^2}2e^{-\lambda x}dx$. Une primitive de $\lambda^3\dfrac{x^2}2e^{-\lambda x}$ est $-\left(1+\lambda x+\dfrac{\lambda^2x^2}2\right)e^{-\lambda x}$, ce qu'on vérifie en dérivant. D'où
$$P(S\ge1)=\left(1+\lambda+\frac{\lambda^2}2\right)e^{-\lambda}$$

## Problème 2

### 1ère partie : structure de $\mathcal{S}_P(\mathbb{K})$

**3.1.** La suite nulle vérifie $(\mathcal{R}_P)$. Si $(u_k)$ et $(v_k)$ la vérifient et si $\alpha \in \mathbb{K}$, alors $\alpha u_{n+r} + v_{n+r} = \displaystyle\sum_{q=0}^{r-1}a_q(\alpha u_{n+q} + v_{n+q})$ : la suite $\alpha u + v$ la vérifie aussi. C'est un **sous-espace vectoriel** de $E$.

**3.2.1.** $\Phi$ est linéaire, car les opérations sur les suites se font terme à terme. Soit $(\alpha_0, \dots, \alpha_{r-1}) \in \mathbb{K}^r$. Les conditions $u_0 = \alpha_0, \dots, u_{r-1} = \alpha_{r-1}$ et la relation $(\mathcal{R}_P)$ définissent de proche en proche **une et une seule** suite : chaque terme $u_{n+r}$ est calculé à partir des $r$ précédents. Tout élément de $\mathbb{K}^r$ a donc un antécédent unique : $\Phi$ est bijective. C'est un **isomorphisme**.

**3.2.2.** Deux espaces isomorphes ont la même dimension : $\dim\mathcal{S}_P(\mathbb{K}) = \dim\mathbb{K}^r = r = \deg P$.

**3.3.1.** $\mathcal{D}$ va de $E$ dans $E$, et $\mathcal{D}(\alpha u + v) = (\alpha u_{k+1} + v_{k+1})_k = \alpha\mathcal{D}(u) + \mathcal{D}(v)$ : c'est un **endomorphisme** de $E$.

**3.3.2.** Par récurrence sur $q$ : $\mathcal{D}^q\big((u_k)_{k\in\mathbb{N}}\big) = (u_{k+q})_{k\in\mathbb{N}}$. C'est vrai pour $q = 0$, et décaler une fois de plus fait passer de $u_{k+q}$ à $u_{k+q+1}$.

**3.3.3.** Le terme d'indice $n$ de $P(\mathcal{D})(u)$ est $u_{n+r} - \displaystyle\sum_{q=0}^{r-1}a_qu_{n+q}$. Donc $P(\mathcal{D})(u) = 0$ si, et seulement si, $(\mathcal{R}_P)$ est vraie pour tout $n$ : **$\mathcal{S}_P(\mathbb{K}) = \mathrm{Ker}\,P(\mathcal{D})$**.

### 2ème partie : le cas $P = (X-1)^r$

**4.1.1.** $\Delta(Q)$ est un polynôme, et $\Delta(\alpha Q + R) = \alpha Q(X+1) + R(X+1) - \alpha Q(X) - R(X) = \alpha\Delta(Q) + \Delta(R)$ : $\Delta$ est un endomorphisme de $\mathbb{K}[X]$.

**4.1.2.** Soit $Q = c_dX^d + \dots$ de degré $d \geq 1$. Par la formule du binôme, $(X+1)^j - X^j = jX^{j-1} + \dots$ est de degré $j - 1$ pour $j \geq 1$, et nul pour $j = 0$. Donc $\Delta(Q) = d\,c_dX^{d-1} + (\text{termes de degré} \leq d-2)$. Ainsi **$\deg\Delta(Q) = \deg Q - 1$** et le coefficient dominant est **$d\,c_d$** ($\neq 0$).

**4.1.3.** Si $Q \in \mathbb{K}_r[X]$ n'est pas constant, $\deg\Delta(Q) = \deg Q - 1 \leq r - 1$. Si $Q$ est constant, $\Delta(Q) = 0$. Donc $\Delta(\mathbb{K}_r[X]) \subset \mathbb{K}_{r-1}[X]$. Comme $\mathbb{K}_{r-1}[X] \subset \mathbb{K}_r[X]$, son image par $\Delta$ est contenue dans $\mathbb{K}_{r-1}[X]$ : il est **stable**.

**4.1.4.** Chaque application de $\Delta_r$ fait baisser le degré d'au moins 1. Pour $Q$ de degré $\leq r - 1$, $\Delta_r^{\,r-1}(Q)$ est constant, puis $\Delta_r^{\,r}(Q) = 0$. Donc **$\Delta_r^{\,r} = 0$**.

**4.2.1.** $\Psi$ est linéaire, car $(\alpha Q + R)(k) = \alpha Q(k) + R(k)$. Si $\Psi(Q) = 0$, alors $Q(k) = 0$ pour tout $k \in \mathbb{N}$ : $Q$ a une infinité de racines, donc $Q = 0$. $\Psi$ est **injective**.

**4.2.2.** $\Psi$ étant injective, $\dim\mathrm{Im}\,\Psi = \dim\mathbb{K}_{r-1}[X] = r$.

**4.3.1.** $\mathcal{D}(\Psi(Q)) - \Psi(Q) = \big(Q(k+1) - Q(k)\big)_k = \big(\Delta(Q)(k)\big)_k = \Psi(\Delta_r(Q))$.

**4.3.2.** Par récurrence, $(\mathcal{D} - id_E)^j\circ\Psi = \Psi\circ\Delta_r^{\,j}$ pour tout $j$ : on passe du rang $j$ au rang $j+1$ en composant à gauche par $\mathcal{D} - id_E$ et en appliquant 4.3.1. Pour $j = r$, $\Delta_r^{\,r} = 0$, donc $(\mathcal{D} - id_E)^r\circ\Psi = 0$. Toute suite de $\mathrm{Im}\,\Psi$ est donc dans $\mathrm{Ker}\,(\mathcal{D} - id_E)^r$. Et ce noyau est $\mathcal{S}_{(X-1)^r}(\mathbb{K})$ d'après 3.3.3, car $P(\mathcal{D}) = (\mathcal{D} - id_E)^r$ quand $P = (X-1)^r$ ($\mathcal{D}$ et $id_E$ commutent : la formule du binôme s'applique).

**4.3.3.** $\mathrm{Im}\,\Psi \subset \mathcal{S}_{(X-1)^r}(\mathbb{K})$ et les deux espaces sont de **même dimension** $r$ (4.2.2 et 3.2.2) : ils sont égaux. Or $\mathrm{Im}\,\Psi$ est l'ensemble des suites $\big(Q(k)\big)_k$ avec $Q \in \mathbb{K}_{r-1}[X]$.

**4.3.4.** $\Psi$ est un isomorphisme de $\mathbb{K}_{r-1}[X]$ sur $\mathcal{S}_{(X-1)^r}(\mathbb{K})$. Il transforme la base $(1, X, \dots, X^{r-1})$ en la famille $\big((1)_k, (k)_k, \dots, (k^{r-1})_k\big)$, qui est donc une **base**.

### 3ème partie : le cas général

**5.1.1.** Pour $P = X - \lambda$, on a $r = 1$ et $a_0 = \lambda$ : $(\mathcal{R}_P)$ s'écrit $u_{n+1} = \lambda u_n$.

**5.1.2.** Ce sont les suites géométriques de raison $\lambda$ : $u_n = u_0\lambda^n$, avec $a = u_0$ quelconque (et $\lambda^0 = 1$).

**5.2.1.** Pour $P = X^r$, tous les $a_q$ sont nuls : $(\mathcal{R}_P)$ s'écrit $u_{n+r} = 0$ pour tout $n \in \mathbb{N}$, soit $u_k = 0$ pour tout $k \geq r$.

**5.2.2.** Chaque $\varepsilon_j$ ($0 \leq j \leq r-1$) est nulle à partir du rang $r$ : elle est dans $\mathcal{S}_{X^r}(\mathbb{K})$. Si $u \in \mathcal{S}_{X^r}(\mathbb{K})$, alors $u = \displaystyle\sum_{j=0}^{r-1}u_j\varepsilon_j$, et cette écriture est unique. La famille est une **base**.

**5.3.1.** $(X-\lambda)^r = \displaystyle\sum_{j=0}^r\binom rj(-\lambda)^{r-j}X^j$.

**5.3.2.** On pose $v_k = \dfrac{u_k}{\lambda^k}$, c'est-à-dire $u_k = \lambda^kv_k$. Le terme d'indice $n$ de $(\mathcal{D} - \lambda id_E)^r(u)$ est
$$\sum_{j=0}^r\binom rj(-\lambda)^{r-j}u_{n+j}=\sum_{j=0}^r\binom rj(-1)^{r-j}\lambda^{r-j}\lambda^{n+j}v_{n+j}=\lambda^{n+r}\sum_{j=0}^r\binom rj(-1)^{r-j}v_{n+j}$$
La dernière somme est le terme d'indice $n$ de $(\mathcal{D} - id_E)^r(v)$. Comme $\lambda \neq 0$, l'un est nul si, et seulement si, l'autre l'est.

**5.3.3.** $u \in \mathcal{S}_{(X-\lambda)^r}(\mathbb{K})$ équivaut à $v \in \mathcal{S}_{(X-1)^r}(\mathbb{K})$, c'est-à-dire à $v_k = Q(k)$ avec $Q \in \mathbb{K}_{r-1}[X]$ (4.3.3), donc à $u_k = \lambda^kQ(k)$. (La formule reste vraie pour $r = 1$, d'après 5.1.2.)

**5.4.1.** Notons $T(Q) = \alpha Q(X+1) - Q(X)$. $T$ est linéaire et ne fait pas augmenter le degré : c'est un endomorphisme de $\mathbb{K}_r[X]$. Pour $0 \leq j \leq r$, $T(X^j) = \alpha(X+1)^j - X^j = (\alpha-1)X^j + (\text{termes de degré} < j)$. La matrice de $T$ dans la base canonique est donc **triangulaire supérieure**, avec $\alpha - 1 \neq 0$ partout sur la diagonale : elle est inversible, et $T$ est bijective. Le raisonnement vaut aussi dans $\mathbb{K}_{r-1}[X]$, ce qui sert en 5.4.3.

**5.4.2.** (On suppose $\mu \neq 0$.) $P(\mathcal{D}) = (\mathcal{D} - \mu id_E)^r\circ(\mathcal{D} - \lambda id_E)$, car ces endomorphismes sont des polynômes en $\mathcal{D}$ et commutent. Si $P(\mathcal{D})(u) = 0$, alors $(\mathcal{D} - \lambda id_E)(u) \in \mathrm{Ker}\,(\mathcal{D} - \mu id_E)^r = \mathcal{S}_{(X-\mu)^r}(\mathbb{K})$. D'après 5.3.3, il existe $Q \in \mathbb{K}_{r-1}[X]$ tel que $u_{n+1} - \lambda u_n = \mu^nQ(n)$ pour tout $n$.

**5.4.3.** Le polynôme $Q_1$ existe d'après 5.4.1 avec $\alpha = \dfrac\mu\lambda \neq 1$. Posons $w_n = u_n - \dfrac{\mu^n}\lambda Q_1(n)$. Alors
$$w_{n+1}=\lambda u_n+\mu^nQ(n)-\frac{\mu^{n+1}}\lambda Q_1(n+1)=\lambda u_n+\mu^n\left[Q(n)-\frac\mu\lambda Q_1(n+1)\right]=\lambda u_n-\mu^nQ_1(n)=\lambda w_n$$
Donc $w_n = \lambda^nw_0 = \lambda^n\left(u_0 - \dfrac{Q_1(0)}\lambda\right)$, ce qui donne la formule demandée.

**5.4.4.** Notons $G$ l'ensemble des suites $\big(\beta\lambda^k + \mu^kR(k)\big)_k$. La question 5.4.3 montre que $\mathcal{S}_P(\mathbb{K}) \subset G$, avec $\beta = u_0 - \dfrac{Q_1(0)}\lambda$ et $R = \dfrac{Q_1}\lambda$. De plus, $G$ est l'image de l'application linéaire $(\beta, R) \mapsto \big(\beta\lambda^k + \mu^kR(k)\big)_k$, définie sur $\mathbb{K}\times\mathbb{K}_{r-1}[X]$ : donc $\dim G \leq r + 1$. Or $\dim\mathcal{S}_P(\mathbb{K}) = \deg P = r + 1$. Les deux espaces sont **égaux**.

**5.4.5.** Une racine entière de $P_1$ divise le terme constant $-1$ : on teste $1$ et $-1$. $P_1(1) = 1+2-2-1 = 0$ et $P_1(-1) = 1-2+2-1 = 0$. Les racines entières sont **$1$ et $-1$**. On divise par $X^2 - 1$ : $P_1 = (X^2-1)(X^2+2X+1)$, donc
$$P_1=(X-1)(X+1)^3$$
On applique 5.4.4 avec $\lambda = 1$, $\mu = -1$ et $r = 3$ : les éléments de $\mathcal{S}_{P_1}(\mathbb{R})$ sont les suites
$$u_n=\beta+(-1)^n(an^2+bn+c),\qquad(\beta,a,b,c)\in\mathbb{R}^4$$

**5.5.** Si $\lambda \neq \mu$, on applique 5.4. Si $\lambda = \mu$, alors $P = (X-\lambda)^{r+1}$ avec $\lambda \neq 0$ et $r + 1 \geq 2$ : on applique 5.3 en remplaçant $r$ par $r + 1$. Les solutions sont les suites $\big(\lambda^kQ(k)\big)_k$ avec $Q \in \mathbb{K}_r[X]$.

**5.6.1.** Écrivons $Q = \displaystyle\sum_jq_jX^j$. Alors $P = \displaystyle\sum_jq_jX^{j+1} - \lambda\sum_jq_jX^j$, donc $P(\mathcal{D}) = \displaystyle\sum_jq_j\mathcal{D}^{j+1} - \lambda\sum_jq_j\mathcal{D}^j$. Comme $\mathcal{D}^{j+1} = \mathcal{D}^j\circ\mathcal{D} = \mathcal{D}\circ\mathcal{D}^j$, on peut mettre $\mathcal{D} - \lambda id_E$ en facteur à droite ou à gauche : $P(\mathcal{D}) = Q(\mathcal{D})\circ(\mathcal{D} - \lambda id_E) = (\mathcal{D} - \lambda id_E)\circ Q(\mathcal{D})$.

**5.6.2.** $u \in \mathcal{S}_P(\mathbb{K})$ équivaut à $P(\mathcal{D})(u) = 0$, c'est-à-dire $Q(\mathcal{D})\big((\mathcal{D} - \lambda id_E)(u)\big) = 0$, soit $(\mathcal{D} - \lambda id_E)(u) \in \mathrm{Ker}\,Q(\mathcal{D}) = \mathcal{S}_Q(\mathbb{K})$.

**5.7.1.** (On suppose tous les $\lambda_k$ non nuls.) On montre la propriété par récurrence sur $d = \deg P$, en autorisant aussi $r = 1$.

- **Initialisation** : si $d = 1$, $P = X - \lambda_1$ et c'est la question 5.1.2.
- **Hérédité** : supposons la propriété vraie pour le degré $d$ et soit $P$ de degré $d + 1$. On écrit $P = (X - \lambda_1)Q$, où $Q$ est de degré $d$ et a pour racines $\lambda_1$ (multiplicité $m_1 - 1$, éventuellement nulle) et $\lambda_2, \dots, \lambda_r$ (multiplicités $m_2, \dots, m_r$). Soit $u \in \mathcal{S}_P(\mathbb{K})$. D'après 5.6.2 et l'hypothèse de récurrence :
$$u_{n+1}-\lambda_1u_n=\sum_{k=1}^r\lambda_k^nT_k(n),\qquad\deg T_1\le m_1-2,\quad\deg T_k\le m_k-1\ (k\ge2)$$
(avec $T_1 = 0$ si $m_1 = 1$). On cherche une suite particulière de la forme $\displaystyle\sum_k\lambda_k^nR_k(n)$. Il suffit que, pour chaque $k$, $\lambda_kR_k(X+1) - \lambda_1R_k(X) = T_k(X)$.

  - Pour $k \geq 2$, on divise par $\lambda_1$ : $\alpha = \dfrac{\lambda_k}{\lambda_1} \neq 1$, et 5.4.1 donne une solution $R_k \in \mathbb{K}_{m_k-1}[X]$.
  - Pour $k = 1$, il faut $\Delta(R_1) = \dfrac{T_1}{\lambda_1}$. L'application $\Delta : \mathbb{K}_{m_1-1}[X] \to \mathbb{K}_{m_1-2}[X]$ a pour noyau les constantes (4.1.2) ; par le théorème du rang, son image est de dimension $m_1 - 1$ : elle est surjective, donc $R_1$ existe.

  La différence entre $u$ et cette suite particulière est dans $\mathrm{Ker}\,(\mathcal{D} - \lambda_1id_E)$ : elle vaut $\beta\lambda_1^n$, qu'on ajoute au terme $\lambda_1^nR_1(n)$. Donc $u$ a la forme voulue.

- **Réciproque** : la suite $\big(\lambda_k^nR_k(n)\big)_n$ est dans $\mathrm{Ker}\,(\mathcal{D} - \lambda_kid_E)^{m_k}$ d'après 5.3.3. Comme $(X-\lambda_k)^{m_k}$ divise $P$ et que les polynômes en $\mathcal{D}$ commutent, elle est dans $\mathrm{Ker}\,P(\mathcal{D})$. Une somme de telles suites aussi.

**5.7.2.** D'après 5.7.1, les suites $\big(\lambda_k^n\,n^j\big)_{n\in\mathbb{N}}$, avec $1 \leq k \leq r$ et $0 \leq j \leq m_k - 1$, engendrent $\mathcal{S}_P(\mathbb{K})$. Il y en a $m_1 + \dots + m_r = \deg P = \dim\mathcal{S}_P(\mathbb{K})$ : cette famille génératrice est une **base**.

**5.8.** **Théorème de d'Alembert-Gauss** : tout polynôme non constant de $\mathbb{C}[X]$ admet au moins une racine dans $\mathbb{C}$. Il en résulte que tout polynôme de $\mathbb{C}[X]$ est scindé. Un polynôme unitaire $P$ s'écrit donc $\displaystyle\prod_{k=1}^r(X-\lambda_k)^{m_k}$, avec des $\lambda_k$ deux à deux distincts.

- Si $P(0) \neq 0$, la question 5.7 s'applique directement (ou 5.3 si $r = 1$).
- Si $0$ est racine de multiplicité $m$, on écrit $P = X^mQ$ avec $Q(0) \neq 0$. Alors $u \in \mathcal{S}_P(\mathbb{C})$ si, et seulement si, la suite décalée $(u_{n+m})_n$ est dans $\mathcal{S}_Q(\mathbb{C})$. Les solutions ont la forme de 5.7 à partir du rang $m$, et leurs $m$ premiers termes sont quelconques : à la forme de 5.7, on ajoute une combinaison de $\varepsilon_0, \dots, \varepsilon_{m-1}$.

**5.9.** Comme 1 est racine triple, on divise $P_2$ par $(X-1)^3 = X^3 - 3X^2 + 3X - 1$. On trouve $P_2 = (X-1)^3(X^4+2X^2+1)$, donc
$$P_2=(X-1)^3(X^2+1)^2=(X-1)^3(X-i)^2(X+i)^2$$
Les racines sont $1$ (triple), $i$ et $-i$ (doubles). Les éléments de $\mathcal{S}_{P_2}(\mathbb{C})$ sont les suites
$$u_n=an^2+bn+c+i^n(dn+e)+(-i)^n(fn+g),\qquad(a,b,c,d,e,f,g)\in\mathbb{C}^7$$
On retrouve bien 7 paramètres, soit le degré de $P_2$.

## Ce que le jury attend

- **Exercices** : la loi du maximum passe par la fonction de répartition, jamais directement par $P(Y = k)$. Pour les moindres carrés, il faut prouver que le minimum est **global**, pas seulement local.
- **Problème 1** : reconnaître $A = M + I_3$ pour éviter tout calcul de valeurs propres, puis traduire « valeur propre $\geq 1$ en valeur absolue » par $S \geq 1$.
- **Problème 2** : l'argument de dimension (inclusion et dimensions égales) sert trois fois. Le citer clairement vaut mieux que de longs calculs. Signaler l'oubli du cas $\mu = 0$ montre une lecture attentive.
