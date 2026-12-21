> Chaque résultat a été recalculé. Le sujet contient une erreur : la troisième ligne de $A^k$ imprimée au problème 2 est fausse dès $k = 1$. Le corrigé donne l'expression exacte.

## EXERCICE 1

**1.** Par intégration par parties, $\displaystyle\int_0^{+\infty}\lambda xe^{-\lambda x}dx=\left[-xe^{-\lambda x}\right]_0^{+\infty}+\int_0^{+\infty}e^{-\lambda x}dx=\frac1\lambda$. De même $E(X^2)=\displaystyle\int_0^{+\infty}\lambda x^2e^{-\lambda x}dx=\frac2\lambda E(X)=\frac2{\lambda^2}$. Donc **$E(X)=\dfrac1\lambda$** et $V(X)=\dfrac2{\lambda^2}-\dfrac1{\lambda^2}$, soit **$V(X)=\dfrac1{\lambda^2}$**.

**2.** $F(x) = 0$ si $x \leq 0$ et $F(x)=\displaystyle\int_0^x\lambda e^{-\lambda t}dt=1-e^{-\lambda x}$ si $x > 0$.

**3.** $(Y \leq 0) = (\lfloor X\rfloor \leq -1) = (X < 0)$, de probabilité 0. Pour $k \in \mathbb{N}^*$, $(Y=k) = (\lfloor X\rfloor = k-1) = (k-1 \leq X < k)$, donc
$$P(Y=k)=F(k)-F(k-1)=e^{-\lambda(k-1)}-e^{-\lambda k}=(1-e^{-\lambda})\,e^{-\lambda(k-1)}$$
Avec $p = 1-e^{-\lambda}$, $P(Y=k) = p(1-p)^{k-1}$ : **$Y$ suit la loi géométrique de paramètre $1-e^{-\lambda}$**.

**4.1.** Le plus grand de deux nombres est inférieur ou égal à $x$ si, et seulement si, les deux le sont : $\{Z \leq x\} = \{X_1 \leq x\}\cap\{X_2 \leq x\}$.

**4.2.** Par indépendance, $F_Z(x) = F(x)^2$ : $F_Z(x) = 0$ si $x \leq 0$ et $F_Z(x) = (1-e^{-x})^2$ si $x > 0$. $F_Z$ est continue sur $\mathbb{R}$ et de classe $C^1$ sauf éventuellement en 0 : $Z$ est à densité, et une densité est $f_Z(x) = 2e^{-x}(1-e^{-x}) = 2e^{-x}-2e^{-2x}$ si $x > 0$, et $0$ sinon.

**4.3.** $E(Z)=2\displaystyle\int_0^{+\infty}xe^{-x}dx-\int_0^{+\infty}2xe^{-2x}dx=2\times1-\frac12$, donc **$E(Z)=\dfrac32$** (la seconde intégrale est l'espérance d'une loi $\mathcal{E}(2)$).

**5.1.** L'une des deux variables est le maximum, l'autre le minimum : **$Z+T = X_1+X_2$**.

**5.2.** Par linéarité, $E(T) = E(X_1)+E(X_2)-E(Z) = 2-\dfrac32$, donc **$E(T)=\dfrac12$**. (C'est cohérent : $T \hookrightarrow \mathcal{E}(2)$.)

## EXERCICE 2

**1.** $g$ est continue ; si $u_n \to \ell$, alors $\ell = g(\ell)$. Or $g(x)-x=\dfrac{3x^2-12x+12}4=\dfrac34(x-2)^2$, qui ne s'annule qu'en 2. Donc **$\ell = 2$**.

**2.** On factorise $g(x)-2=\dfrac{3x^2-8x+4}4=\dfrac{(3x-2)(x-2)}4$. Si $x > 2$, $g(x) > 2$ : par récurrence, $u_n > 2$ pour tout $n$. Alors $u_{n+1}-u_n=\dfrac34(u_n-2)^2 > 0$ : la suite est **strictement croissante**. Si elle était majorée, elle convergerait vers 2 (question 1), ce qui est impossible puisque $u_n \geq \lambda > 2$. Croissante et non majorée, elle **diverge vers $+\infty$**.

**3.** $u_1 = 2 \iff g(\lambda) = 2 \iff (3\lambda-2)(\lambda-2) = 0$ : **$\lambda_1=\dfrac23$ et $\lambda_2=2$**.

**4.** Si $x \in\left]\frac23, 2\right[$, $(3x-2)(x-2) < 0$ donc $g(x) < 2$ ; de plus $g(x) \geq x > \frac23$ car $g(x)-x \geq 0$. L'intervalle $\left]\frac23, 2\right[$ est donc stable par $g$ et tous les $u_n$ y restent. La suite est croissante ($u_{n+1}-u_n \geq 0$) et majorée par 2 : elle **converge**, et sa limite est **2** (question 1).

**5.** Si $\lambda < \frac23$, les deux facteurs $3\lambda-2$ et $\lambda-2$ sont strictement négatifs : $u_1 = g(\lambda) > 2$. La suite, à partir du rang 1, vérifie les hypothèses de la question 2 : elle **diverge vers $+\infty$**.

**6.** Le terme initial est $u_0 = 1$ :
```
n=input('entrer la valeur de n')
u=1
for k=1:n
u=(3*u*u-8*u+12)/4
end
disp(u)
```

**7.** La boucle calcule les termes successifs tant que $u_n \leq 1{,}9999$ et compte les étapes. Le résultat affiché est **le plus petit entier $n$ tel que $u_n > 1{,}9999$**, c'est-à-dire le rang à partir duquel $u_n$ approche sa limite 2 à $10^{-4}$ près (la suite est croissante). Dans Scilab, la virgule décimale s'écrit avec un point : `1.9999`. L'exécution donne $n = 13\,322$ : la convergence est très lente, car $g'(2) = 1$.

## PROBLÈME 1

### 1ère partie

**1.1.** Si $0 < x < 1$ : $0 < x^2 < x < 1$, donc le segment $[x^2, x]$ est dans $]0, 1[$. Si $x > 1$ : $1 < x < x^2$, donc $[x, x^2]$ est dans $]1, +\infty[$.

**1.2.** $t \mapsto \dfrac1{\ln t}$ est continue sur $]0, 1[$ et sur $]1, +\infty[$ ($\ln$ ne s'annule qu'en 1). D'après 1.1, elle est continue sur le segment d'extrémités $x$ et $x^2$ : l'intégrale existe.

**1.3.1.** C'est la définition de l'intégrale à l'aide d'une primitive : $f(x) = \left[g(t)\right]_x^{x^2} = g(x^2)-g(x)$.

**1.3.2.** $g$ est de classe $C^1$ (sa dérivée $\frac1{\ln t}$ est continue) et $x \mapsto x^2$ est $C^1$ de $]0,1[$ dans $]0,1[$. Donc $f$ est $C^1$ et
$$f'(x)=2x\,g'(x^2)-g'(x)=\frac{2x}{\ln(x^2)}-\frac1{\ln x}=\frac{2x}{2\ln x}-\frac1{\ln x}=\frac{x-1}{\ln x}$$

**1.3.3.** Sur $]0, 1[$, $x-1 < 0$ et $\ln x < 0$ : **$f'(x) > 0$**.

**1.4.** Même raisonnement avec une primitive de $\frac1{\ln t}$ sur $]1, +\infty[$ : $f$ est $C^1$, $f'(x)=\dfrac{x-1}{\ln x}$, quotient de deux réels strictement positifs, donc **$f'(x) > 0$**.

### 2ème partie

**2.1.1.** Pour $x \in\,]0,1[$, $f(x)=\displaystyle\int_{x^2}^x\frac{-1}{\ln t}dt$. Sur $]0,1[$, $t \mapsto \dfrac{-1}{\ln t}$ est positive et croissante, donc
$$0\le f(x)\le(x-x^2)\times\frac{-1}{\ln x}\le\frac{-x}{\ln x}$$
Quand $x \to 0^+$, $\dfrac{-x}{\ln x} \to 0$ ; par encadrement $f(x) \to 0$ : $f$ est **prolongeable par continuité** en 0.

**2.1.2.** On pose **$f(0) = 0$**. Pour $x \in\,]0,1[$, $0\leq\dfrac{f(x)-f(0)}x\leq\dfrac{-1}{\ln x}\to0$ : $f$ est dérivable à droite en 0 et **$f'(0) = 0$**.

**2.2.1.** $\ln x=(x-1)-\dfrac{(x-1)^2}2+o\big((x-1)^2\big)$.

**2.2.2.** $\dfrac1{\ln x}=\dfrac1{x-1}\times\dfrac1{1-\frac{x-1}2+o(x-1)}=\dfrac1{x-1}\left(1+\dfrac{x-1}2+o(x-1)\right)=\dfrac1{x-1}+\dfrac12+o(1)$.

**2.2.3.** $f'(x)=\dfrac{x-1}{\ln x}=1+\dfrac{x-1}2+o(x-1)$ : **$f'(x) \to 1$**. Et $\dfrac1{\ln x}-\dfrac1{x-1}$ **tend vers $\dfrac12$**.

**2.3.1.** Notons $\delta(x)=\dfrac1{\ln x}-\dfrac1{x-1}$. Comme $\delta(x) \to \frac12$, la définition de la limite avec $\varepsilon = 1$ fournit $\alpha \in\,]0,1[$ tel que $\left|\delta(x)-\frac12\right|\leq1$ pour $x \in\,]1-\alpha, 1+\alpha[\,\setminus\{1\}$ ; alors $|\delta(x)|\leq\frac32$.

**2.3.2.** Pour $x \neq 1$ assez proche de 1, le segment d'extrémités $x$ et $x^2$ est contenu dans $]1-\alpha, 1+\alpha[$ (comme $x^2 \to 1$, il suffit de réduire $\alpha$ : l'énoncé omet cette précaution). De plus
$$\int_x^{x^2}\frac{dt}{t-1}=\ln|x^2-1|-\ln|x-1|=\ln(1+x)$$
Donc $|f(x)-\ln(1+x)|=\left|\displaystyle\int_x^{x^2}\delta(t)\,dt\right|\leq\frac32|x^2-x|$. Quand $x \to 1$, le majorant tend vers 0 : **$\displaystyle\lim_{x\to1}f(x)=\ln2$**.

**2.3.3.** $f$ prolongée par $f(1) = \ln2$ est continue au voisinage de 1 et dérivable en tout $x \neq 1$. Pour $x \neq 1$, le théorème des accroissements finis donne $c_x$ strictement compris entre 1 et $x$ tel que $\dfrac{f(x)-f(1)}{x-1}=f'(c_x)$. Quand $x \to 1$, $c_x \to 1$ et $f'(c_x) \to 1$ : $f$ est **dérivable en 1 et $f'(1) = 1$**.

**2.4.** Pour $x > 1$ et $t \in [x, x^2]$, $\ln t\leq2\ln x$, donc $f(x)\geq\dfrac{x^2-x}{2\ln x}$ et $\dfrac{f(x)}x\geq\dfrac{x-1}{2\ln x}\to+\infty$. Ainsi $f(x) \to +\infty$ et $\dfrac{f(x)}x \to +\infty$ : **branche parabolique de direction l'axe des $y$**.

**2.5.** $f'(x) > 0$ pour $x > 0$ (avec $f'(1) = 1$) : $f$ est strictement croissante sur $[0, +\infty[$.

| $x$ | $0$ | | $1$ | | $+\infty$ |
|:--:|:--:|:--:|:--:|:--:|:--:|
| $f'(x)$ | $0$ | $+$ | $1$ | $+$ | |
| $f(x)$ | $0$ | croissante | $\ln2$ | croissante | $+\infty$ |

**2.6.** Pour $x \in\,]0,1[\,\cup\,]1,+\infty[$, $f''(x)=\dfrac{\ln x-\frac{x-1}x}{(\ln x)^2}=\dfrac{h(x)}{(\ln x)^2}$ avec $h(x)=\ln x+\dfrac1x-1$. $h'(x)=\dfrac{x-1}{x^2}$ : $h$ décroît sur $]0,1]$, croît sur $[1,+\infty[$ et $h(1) = 0$, donc $h(x) > 0$ pour $x \neq 1$. Comme $f'$ est continue sur $[0, +\infty[$ ($f'(x) \to 0$ en 0 et $f'(x) \to 1$ en 1), **$f'$ est strictement croissante**. Géométriquement, **$f$ est convexe** : son graphe est au-dessus de chacune de ses tangentes, en particulier de $y = 0$ en 0 et de $y = x-1+\ln2$ au point d'abscisse 1.

**2.7.** Valeurs utiles pour le tracé (unité 2 cm), avec la tangente horizontale à l'origine et la tangente de pente 1 au point $(1 ; 0{,}69)$ :

| $x$ | 0 | 0,25 | 0,5 | 0,75 | 1 | 1,25 | 1,5 | 2 |
|---|---|---|---|---|---|---|---|---|
| $f(x)$ | 0 | 0,10 | 0,26 | 0,46 | 0,69 | 0,96 | 1,25 | 1,92 |

### 3ème partie

**3.1.** $t \mapsto \dfrac{t-1}{\ln t}$ est continue sur $]0,1[$. En 0, $\ln t \to -\infty$ donc la fonction tend vers 0 ; en 1, elle tend vers 1 (question 2.2.3). Elle se prolonge en une fonction continue sur $[0,1]$ : l'intégrale est **convergente** (faussement impropre).

**3.2.** On pose $t = u^2$ ($C^1$ et strictement monotone sur $]0,1[$), $dt = 2u\,du$, $\ln t = 2\ln u$ : $\displaystyle\int_{y^2}^{x^2}\frac{dt}{\ln t}=\int_y^x\frac{2u}{2\ln u}du=\int_y^x\frac u{\ln u}du$. Avec la relation de Chasles :
$$f(x)-f(y)=\int_x^{x^2}\frac{dt}{\ln t}-\int_y^{y^2}\frac{dt}{\ln t}=\int_{y^2}^{x^2}\frac{dt}{\ln t}-\int_y^x\frac{dt}{\ln t}=\int_y^x\frac{t-1}{\ln t}dt=\int_x^y\frac{1-t}{\ln t}dt$$

**3.3.** On fait tendre $y$ vers 0 et $x$ vers 1 : $f(x)-f(y) \to \ln2-0$. Donc **$\displaystyle\int_0^1\frac{t-1}{\ln t}dt=\ln2$**.

## PROBLÈME 2

### 1ère partie

**1.1.1.** $A^2=\begin{pmatrix}\frac12&\frac14&\frac14\\\frac12&\frac14&0\\0&\frac12&\frac34\end{pmatrix}$ et $A^3=\begin{pmatrix}\frac14&\frac38&\frac38\\0&\frac14&\frac38\\\frac34&\frac38&\frac14\end{pmatrix}$.

**1.1.2.** $4A^3=\begin{pmatrix}1&\frac32&\frac32\\0&1&\frac32\\3&\frac32&1\end{pmatrix}=3A+I$.

**1.1.3.** $4A^3-3A-I = O$ : **$4x^3-3x-1$** est un polynôme annulateur de $A$.

**1.2.** $R(1) = 0$ et $R'(x) = 12x^2-3$, $R'(1) = 9 \neq 0$ : 1 est racine simple. On factorise $R(x) = (x-1)(4x^2+4x+1) = (x-1)(2x+1)^2$ : **$-\frac12$ est racine double**.

**1.3.** Une valeur propre est racine de tout polynôme annulateur : les seules possibles sont **$1$ et $-\frac12$**.

**1.4.** $AV_1=\begin{pmatrix}1+2\\2\\3+1\end{pmatrix}=V_1$ : valeur propre **1**. $AV_2=\begin{pmatrix}\frac12-\frac12\\-\frac12\\\frac12\end{pmatrix}=-\frac12V_2$ : valeur propre **$-\frac12$**.

**1.5.** Les deux valeurs possibles sont atteintes : $\mathrm{Sp}(A)=\left\{-\frac12, 1\right\}$. (Remarque : $A+\frac12I$ est de rang 2, donc chaque sous-espace propre est de dimension 1 ; leur somme vaut $2 < 3$ et $A$ n'est pas diagonalisable. C'est pourquoi on passe par la division euclidienne.)

### 2ème partie

**2.1.** C'est la division euclidienne de $x^n$ par $R$, de degré 3 : le reste est de degré inférieur ou égal à 2.

**2.2.1.** $R(1) = R\left(-\frac12\right) = 0$, donc $a_n+b_n+c_n = 1$ et $\dfrac{a_n}4-\dfrac{b_n}2+c_n=\left(-\dfrac12\right)^n$.

**2.2.2.** En dérivant : $nx^{n-1} = Q_n'(x)R(x)+Q_n(x)R'(x)+2a_nx+b_n$. Comme $-\frac12$ est racine double, $R'\left(-\frac12\right) = 0$, d'où $-a_n+b_n=n\left(-\dfrac12\right)^{n-1}=-2n\left(-\dfrac12\right)^n$.

**2.2.3.** Posons $q=\left(-\frac12\right)^n$. La résolution donne :
$$a_n=\frac49\big(1+(3n-1)q\big),\qquad b_n=\frac29\big(2-(3n+2)q\big),\qquad c_n=\frac19\big(1+(8-6n)q\big)$$
**Contrôle** : pour $n = 1$ ($q = -\frac12$) : $a_1 = 0$, $b_1 = 1$, $c_1 = 0$, ce qui redonne $x = x$.

**2.3.** On remplace $x$ par $A$ dans $(*)$ : $A^k = Q_k(A)R(A)+a_kA^2+b_kA+c_kI$ et $R(A) = O$. Avec $q=\left(-\frac12\right)^k$ :
$$A^k=\frac19\begin{pmatrix}3+6q&3-3q&3-3q\\2+(6k-2)q&2+(7-3k)q&2-(2+3k)q\\4-(6k+4)q&4+(3k-4)q&4+(3k+5)q\end{pmatrix}$$
Les deux premières lignes sont celles du sujet. **La troisième ligne imprimée est fausse** : pour $k = 1$, le coefficient (3,1) du sujet donnerait $\frac19\left(4-6\times\left(-\frac12\right)\right)=\frac79$ alors que celui de $A$ vaut 1 ; la formule ci-dessus donne $\frac19\left(4+10\times\frac12\right)=1$. Autre contrôle : la somme de chaque colonne de $A^k$ doit valoir 1, ce qui est le cas ici. Sur la copie, on signale l'erreur et on poursuit avec l'expression exacte.

### 3ème partie

**3.1.** La page 1 n'a qu'un lien, vers 3 : $p_{3,1} = 1$ et $p_{2,1} = 0$. La page 3 a deux liens, vers 1 et 2 : $p_{1,3} = p_{2,3} = \frac12$. Donc **$B = A$**.

**3.2.** La somme vaut **1** : sachant que l'internaute est sur la page $j$, il se trouve à l'instant suivant sur une, et une seule, des trois pages (système complet d'événements).

**3.3.** $(A_n(1), A_n(2), A_n(3))$ est un système complet d'événements de probabilités non nulles. La **formule des probabilités totales** donne $p_{n+1}(1)=\displaystyle\sum_{j=1}^3P_{A_n(j)}\big(A_{n+1}(1)\big)P(A_n(j))=p_{1,1}p_n(1)+p_{1,2}p_n(2)+p_{1,3}p_n(3)$.

**3.4.** $p_{n+1}(2)=\frac12p_n(3)$ et $p_{n+1}(3)=p_n(1)+\frac12p_n(2)$.

**3.5.1.** Les trois relations sont les trois lignes de $X_{n+1} = BX_n = AX_n$.

**3.5.2.** Vrai pour $n = 1$. Si $X_n = A^nX_0$, alors $X_{n+1} = AX_n = A^{n+1}X_0$.

**3.5.3.** Avec $q=\left(-\frac12\right)^n$ :
- $p_n(1)=\frac19\big[(3+6q)p_0(1)+(3-3q)p_0(2)+(3-3q)p_0(3)\big]$ ;
- $p_n(2)=\frac19\big[(2+(6n-2)q)p_0(1)+(2+(7-3n)q)p_0(2)+(2-(2+3n)q)p_0(3)\big]$ ;
- $p_n(3)=\frac19\big[(4-(6n+4)q)p_0(1)+(4+(3n-4)q)p_0(2)+(4+(3n+5)q)p_0(3)\big]$.

**3.6.1.** $\left|-\frac12\right| < 1$ : les deux suites tendent vers **0** (croissances comparées pour la seconde).

**3.6.2.** $p_0(1)+p_0(2)+p_0(3) = $ **1** : à l'instant 0, l'internaute est sur l'une des trois pages.

**3.6.3.** On passe à la limite et on factorise par la somme précédente : **$\ell_1=\dfrac39=\dfrac13$, $\ell_2=\dfrac29$, $\ell_3=\dfrac49$**. Ces limites ne dépendent pas de la page de départ.

**3.7.1.** $\frac49 > \frac39 > \frac29$ : la page **3** est la plus visitée, puis la page **1**, puis la page **2**.

**3.7.2.** Ce vecteur vaut $\frac19V_1$ : c'est le **vecteur propre de la matrice de transition associé à la valeur propre 1** dont la somme des coordonnées est 1, c'est-à-dire l'état stable (la loi stationnaire) de la marche aléatoire.

## Ce que le jury attend

- Repérer l'erreur de l'énoncé, la prouver par un cas simple ($k = 1$) et continuer : la consigne le demande, et la copie est valorisée.
- Nommer les théorèmes : probabilités totales, accroissements finis, encadrement, division euclidienne.
- Relier la fin du problème 2 au début : les limites sont proportionnelles au vecteur propre $V_1$ trouvé en 1.4.
