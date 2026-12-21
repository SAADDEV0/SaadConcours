> Chaque résultat a été recalculé (puissances de la matrice, suite matricielle, constantes du problème II).

## EXERCICE 1

**1.** Sachant $(X=n)$, chacune des $n$ personnes choisit le guichet 1 avec la probabilité $p$, indépendamment des autres : $Y$ suit alors la loi binomiale $\mathcal{B}(n,p)$. Donc $P(Y=k\,|\,X=n)=\dbinom nkp^kq^{n-k}$ si $0\leq k\leq n$, et $0$ si $k>n$.

**2.** $P(X=n, Y=k)=P(X=n)P(Y=k\,|\,X=n)$. Pour $0\leq k\leq n$ :
$$P(X=n,Y=k)=e^{-\lambda}\frac{\lambda^n}{n!}\cdot\frac{n!}{k!(n-k)!}p^kq^{n-k}=e^{-\lambda}\frac{(\lambda p)^k}{k!}\cdot\frac{(\lambda q)^{n-k}}{(n-k)!}$$
et $P(X=n, Y=k) = 0$ si $k>n$.

**3.** On somme sur $n$ (système complet $(X=n)_{n\in\mathbb{N}}$) :
$$P(Y=k)=e^{-\lambda}\frac{(\lambda p)^k}{k!}\sum_{n=k}^{+\infty}\frac{(\lambda q)^{n-k}}{(n-k)!}=e^{-\lambda}\frac{(\lambda p)^k}{k!}e^{\lambda q}=e^{-\lambda p}\frac{(\lambda p)^k}{k!}$$
car $\lambda-\lambda q=\lambda p$. **$Y$ suit la loi de Poisson $\mathcal{P}(\lambda p)$.** Exemple : 40 voyageurs par heure en moyenne et $p = 0{,}3$ donnent une loi $\mathcal{P}(12)$ au premier guichet.

## EXERCICE 2

**1.a)** Si $x<\theta$, $F(x)=0$ ; si $x\geq\theta$, $F(x)=\displaystyle\int_\theta^xe^{-(t-\theta)}dt=1-e^{-(x-\theta)}$. Pour $y\geq0$, $P(X-\theta\leq y)=F(\theta+y)=1-e^{-y}$ : **$X-\theta$ suit la loi exponentielle $\mathcal{E}(1)$**. Donc $E(X)=\theta+1$ et $V(X)=1$.

**1.b)** $E(Y_n)=E(X)=\theta+1$, donc $E(R_n)=\theta$ : estimateur **sans biais**.

**2.a)** $(Z_n>x)=\bigcap(X_i>x)$ et les $X_i$ sont indépendantes : $F_{Z_n}(x)=0$ si $x<\theta$, $F_{Z_n}(x)=1-e^{-n(x-\theta)}$ si $x\geq\theta$. Donc **$Z_n-\theta$ suit la loi $\mathcal{E}(n)$**.

**2.b)** $E(Z_n)=\theta+\dfrac1n$, donc $E(T_n)=\theta$ : estimateur **sans biais**.

**3.** $V(R_n)=V(Y_n)=\dfrac{V(X)}n=\dfrac1n$ (indépendance) et $V(T_n)=V(Z_n)=\dfrac1{n^2}$. Les deux variances tendent vers 0 : les deux estimateurs sont convergents (Bienaymé-Tchebychev). Comme $n\geq2$, $\dfrac1{n^2}<\dfrac1n$ : **$T_n$ est meilleur que $R_n$** (plus efficace).

**4.a)** $E(S_n)=(r_n+t_n)\theta$ doit valoir $\theta$ pour tout $\theta>0$ : **$r_n+t_n=1$**.

**4.b)** Comme $|\rho|\leq1$, $n+1-2\rho\sqrt n\geq n+1-2\sqrt n=(\sqrt n-1)^2>0$ (car $n\geq2$). $g$ est un trinôme de coefficient dominant strictement positif : il atteint son minimum en
$$x_n=\frac{1-\rho\sqrt n}{n+1-2\rho\sqrt n}$$

**4.c)** $\mathrm{Cov}(R_n,T_n)=\rho\,\sigma(R_n)\sigma(T_n)=\dfrac\rho{n\sqrt n}$. Avec $t_n=1-r_n$ :
$$V(S_n)=\frac{r_n^2}n+\frac{(1-r_n)^2}{n^2}+\frac{2\rho\,r_n(1-r_n)}{n\sqrt n}=\frac1{n^2}\Big[nr_n^2+(1-r_n)^2+2\rho\sqrt n\,r_n(1-r_n)\Big]$$
En développant le crochet, on trouve $(n+1-2\rho\sqrt n)r_n^2+2(\rho\sqrt n-1)r_n+1$, donc **$V(S_n)=\dfrac{g(r_n)}{n^2}$**.

**4.d)** La variance est minimale pour $r_n=x_n$ :
$$r_n=\frac{1-\rho\sqrt n}{n+1-2\rho\sqrt n},\qquad t_n=1-r_n=\frac{n-\rho\sqrt n}{n+1-2\rho\sqrt n}$$
$g(r_n)$ étant le minimum de $g$, $g(r_n)\leq g(1)=n$ et $g(r_n)\leq g(0)=1$. Donc $V(S_n)\leq\dfrac n{n^2}=V(R_n)$ et $V(S_n)\leq\dfrac1{n^2}=V(T_n)$. En particulier $V(S_n)\to0$ : $S_n$ est convergent.

## PROBLÈME I

### 1ère partie

**1.a)** $\lambda$ est valeur propre si, et seulement si, $A-\lambda I$ n'est pas inversible, c'est-à-dire si $M=6A-\mu I$ ne l'est pas, avec $\mu=6\lambda$. On réduit $M=\begin{pmatrix}-\mu&3&3\\-4&6-\mu&4\\-2&3&5-\mu\end{pmatrix}$. En prenant la ligne $L_3$ comme pivot ($-2\neq0$) : $L_2\leftarrow L_2-2L_3$ donne $(0,\,-\mu,\,2\mu-6)$ et $L_1\leftarrow 2L_1-\mu L_3$ donne $(0,\,6-3\mu,\,\mu^2-5\mu+6)$, soit $(0,\,3(2-\mu),\,(\mu-2)(\mu-3))$. La matrice est non inversible si, et seulement si, ces deux lignes sont proportionnelles :
$$-\mu(\mu-2)(\mu-3)-3(2-\mu)(2\mu-6)=0\iff(\mu-2)(\mu-3)(6-\mu)=0$$
Les solutions sont $\mu=6, 3, 2$. En développant, $\mu^3-11\mu^2+36\mu-36=0$ ; avec $\mu=6\lambda$ et en divisant par 36, on obtient bien $6\lambda^3-11\lambda^2+6\lambda-1=0$. Les valeurs propres sont **$1$, $\frac12$ et $\frac13$**.

**1.b)** On résout $(6A-\mu I)X=0$ :
- $\lambda=1$ : $-6x+3y+3z=0$ et $-4x+4z=0$, d'où $x=y=z$. Base : $(1,1,1)$.
- $\lambda=\frac12$ : $-3x+3y+3z=0$ et $-4x+3y+4z=0$, d'où $x=z$ et $y=0$. Base : $(1,0,1)$.
- $\lambda=\frac13$ : $-2x+3y+3z=0$ et $-4x+4y+4z=0$, d'où $x=0$ et $y=-z$. Base : $(0,-1,1)$.

**1.c)** $P=\begin{pmatrix}1&1&0\\1&0&-1\\1&1&1\end{pmatrix}$ et $D=\begin{pmatrix}1&0&0\\0&\frac12&0\\0&0&\frac13\end{pmatrix}$. $P$ est inversible car ses colonnes sont des vecteurs propres associés à trois valeurs propres distinctes. On constate que $P=Q$ et $D=\Delta$ (2ème partie).

**2.a)** On résout $PX=Y$ : $x+y=a$, $x-z=b$, $x+y+z=c$. La différence de la troisième et de la première donne $z=c-a$ ; puis $x=b+z=-a+b+c$ et $y=a-x=2a-b-c$. Donc
$$P^{-1}=\begin{pmatrix}-1&1&1\\2&-1&-1\\-1&0&1\end{pmatrix}$$

**2.b)** Vrai pour $n=0$. Si $A^n=PD^nP^{-1}$, alors $A^{n+1}=PD^nP^{-1}PDP^{-1}=PD^{n+1}P^{-1}$.

**2.c)** En posant $u=\dfrac1{2^n}$ et $v=\dfrac1{3^n}$ :
$$A^n=\begin{pmatrix}2u-1&1-u&1-u\\v-1&1&1-v\\2u-v-1&1-u&1-u+v\end{pmatrix}$$
**Contrôle** : $n=0$ donne $I$ ; $n=1$ redonne $A$ (par exemple $2u-v-1=1-\frac13-1=-\frac13=\frac{-2}6$).

### 2ème partie

**3.** $Q^{-1}BQ=\begin{pmatrix}0&0&0\\0&1&-1\\0&0&1\end{pmatrix}$.

**4.** Notons $C=Q^{-1}BQ$ et $L'=(\ell_{ij})$. L'équation $L'=\Delta L'+C$ s'écrit ligne par ligne : $(1-\delta_i)\ell_{ij}=c_{ij}$ avec $\delta=(1,\frac12,\frac13)$. Ligne 1 : $0=0$, les coefficients sont libres, on les prend nuls. Ligne 2 : $\ell_{2j}=2c_{2j}$. Ligne 3 : $\ell_{3j}=\frac32c_{3j}$.
$$L'=\begin{pmatrix}0&0&0\\0&2&-2\\0&0&\frac32\end{pmatrix}$$

**5.** On multiplie à gauche par $Q$ et à droite par $Q^{-1}$ : $QL'Q^{-1}=Q\Delta Q^{-1}\,QL'Q^{-1}+B=A(QL'Q^{-1})+B$. Donc
$$L=QL'Q^{-1}=\begin{pmatrix}6&-2&-4\\\frac32&0&-\frac32\\\frac92&-2&-\frac52\end{pmatrix}$$

**6.a)** $Y_{n+1}=AX_n+B-(AL+B)=AY_n$, d'où, par récurrence, **$Y_n=A^nY_0$**.

**6.b)** **$X_n=A^n(X_0-L)+L$**.

**6.c)** $X_0-L=\begin{pmatrix}-5&1&7\\\frac12&4&\frac12\\-\frac32&7&\frac72\end{pmatrix}$. Après produit par $A^n$ et addition de $L$ :
$$X_n=\begin{pmatrix}10-\frac9{2^n}&8-\frac9{2^n}&-7+\frac{10}{2^n}\\\frac{11}2-\frac7{2\cdot3^n}&10-\frac6{3^n}&-\frac92+\frac7{2\cdot3^n}\\\frac{17}2-\frac9{2^n}+\frac7{2\cdot3^n}&8-\frac9{2^n}+\frac6{3^n}&-\frac{11}2+\frac{10}{2^n}-\frac7{2\cdot3^n}\end{pmatrix}$$
**Contrôle** : pour $n=0$, on retrouve $X_0$. Comme $\frac1{2^n}\to0$ et $\frac1{3^n}\to0$, chaque coefficient a une limite :
$$\lim_{n\to+\infty}X_n=\begin{pmatrix}10&8&-7\\\frac{11}2&10&-\frac92\\\frac{17}2&8&-\frac{11}2\end{pmatrix}$$

## PROBLÈME II

### 1ère partie

**1.** Pour $x>0$, $t\mapsto\dfrac{e^{-t}}{x+t}$ est continue et positive sur $[0,+\infty[$, et $\dfrac{e^{-t}}{x+t}\leq\dfrac{e^{-t}}x$. Or $\int_0^{+\infty}e^{-t}dt=1$ converge : par comparaison, l'intégrale **converge**.

**2.** La fonction intégrée est positive, donc $f(x)\geq\displaystyle\int_0^1\frac{e^{-t}}{x+t}dt\geq e^{-1}\int_0^1\frac{dt}{x+t}$ (car $e^{-t}\geq e^{-1}$ sur $[0,1]$). La dernière intégrale vaut $\ln\dfrac{x+1}x\to+\infty$ quand $x\to0^+$ : **$f(x)\to+\infty$**.

**3.** L'encadrement de la question 1 s'intègre : $0\leq f(x)\leq\dfrac1x\displaystyle\int_0^{+\infty}e^{-t}dt=\dfrac1x$. Par encadrement, **$f(x)\to0$** quand $x\to+\infty$.

**4.** $\displaystyle\int_0^Ate^{-t}dt=\left[-te^{-t}\right]_0^A+\int_0^Ae^{-t}dt=1-(A+1)e^{-A}\to1$ : l'intégrale **converge et vaut 1**.

**5.** $f(x)-\dfrac1x=\displaystyle\int_0^{+\infty}e^{-t}\left(\frac1{x+t}-\frac1x\right)dt=-\int_0^{+\infty}\frac{te^{-t}}{x(x+t)}dt$. Comme $x+t\geq x$, on obtient $\left|f(x)-\dfrac1x\right|\leq\dfrac1{x^2}\displaystyle\int_0^{+\infty}te^{-t}dt=\dfrac1{x^2}$. En multipliant par $x$ : $|xf(x)-1|\leq\dfrac1x\to0$, donc $f(x)\sim\dfrac1x$ en $+\infty$.

### 2ème partie

**6.a)** $0\leq\dfrac{e^{-t}}{(x+t)^2}\leq\dfrac{e^{-t}}{x^2}$ : convergence par comparaison.

**6.b)** On réduit : $\dfrac1h\left(\dfrac1{x+h+t}-\dfrac1{x+t}\right)=\dfrac{-1}{(x+h+t)(x+t)}$. En ajoutant $\dfrac1{(x+t)^2}$ :
$$\frac{-(x+t)+(x+h+t)}{(x+h+t)(x+t)^2}=\frac h{(x+h+t)(x+t)^2}$$
Or $x+h+t>\dfrac x2$ et $(x+t)^2\geq x^2$ : la valeur absolue est majorée par $\dfrac{|h|}{\frac x2\cdot x^2}=\dfrac{2|h|}{x^3}$.

**6.c)** On multiplie par $e^{-t}$ et on intègre sur $[0,+\infty[$ (toutes les intégrales convergent) ; comme $\int_0^{+\infty}e^{-t}dt=1$, on obtient l'inégalité demandée.

**7.** Quand $h\to0$, le majorant tend vers 0 : le taux d'accroissement a pour limite $-\displaystyle\int_0^{+\infty}\frac{e^{-t}}{(x+t)^2}dt$. Donc $f$ est **dérivable** et $f'(x)$ a la valeur annoncée.

**8.** Intégration par parties avec $u(t)=e^{-t}$ et $v'(t)=\dfrac1{(x+t)^2}$, $v(t)=-\dfrac1{x+t}$ :
$$\int_\varepsilon^A\frac{e^{-t}}{(x+t)^2}dt=\left[\frac{-e^{-t}}{x+t}\right]_\varepsilon^A-\int_\varepsilon^A\frac{e^{-t}}{x+t}dt$$

**9.** On fait tendre $A$ vers $+\infty$ et $\varepsilon$ vers 0 : $\displaystyle\int_0^{+\infty}\frac{e^{-t}}{(x+t)^2}dt=\frac1x-f(x)$. Avec la question 7, **$f'(x)=-\dfrac1x+f(x)$**.

**10.** $x\mapsto-\dfrac1x$ et $f$ sont dérivables, donc $f'$ l'est, et **$f''(x)=\dfrac1{x^2}+f'(x)$**.

**11.a)** $g'(x)=e^{-x}\big(f'(x)-f(x)\big)=-\dfrac{e^{-x}}x$.

**11.b)** Pour $t\geq x>0$, $0\leq\dfrac{e^{-t}}t\leq\dfrac{e^{-t}}x$ : convergence par comparaison.

**11.c)** Pour $A>x$, $g(x)-g(A)=-\displaystyle\int_x^Ag'(t)dt=\int_x^A\frac{e^{-t}}tdt$. Quand $A\to+\infty$, $g(A)=e^{-A}f(A)\to0$ : $g(x)=\displaystyle\int_x^{+\infty}\frac{e^{-t}}tdt$. En multipliant par $e^x$, $f(x)=e^x\displaystyle\int_x^{+\infty}\frac{e^{-t}}tdt$.

**11.d)** L'intégrale vaut $e^{-x}f(x)$ et $f(x)\sim\dfrac1x$ (question 5) : elle est équivalente à $\dfrac{e^{-x}}x$.

**11.e)** $n^2g(n)\sim n^2\cdot\dfrac{e^{-n}}n=ne^{-n}$. La série $\sum ne^{-n}$ converge (série géométrique dérivée de raison $e^{-1}$) ; par équivalence de séries à termes positifs, **$\sum n^2g(n)$ converge**.

**12.a)** $a=f(1)>0$, donc $h$ est positive ; elle est continue sauf en 0. $\displaystyle\int_{-\infty}^{+\infty}h(x)dx=\frac1a\int_0^{+\infty}\frac{e^{-x}}{1+x}dx=\frac{f(1)}a=1$ : $h$ est une **densité**.

**12.b)** $0\leq xh(x)\leq\dfrac1ae^{-x}$ : l'espérance existe. En écrivant $\dfrac x{x+1}=1-\dfrac1{x+1}$ :
$$E(X)=\frac1a\left(\int_0^{+\infty}e^{-x}dx-\int_0^{+\infty}\frac{e^{-x}}{x+1}dx\right)=\frac{1-a}a$$
**$E(X)=\dfrac1a-1$** (avec $a\approx0{,}596$, $E(X)\approx0{,}677$).

## Ce que le jury attend

- **Exercice 1** : la propriété de « filtrage » d'une loi de Poisson est un classique ; il faut savoir la refaire en quatre lignes.
- **Exercice 2** : comparer des estimateurs sans biais, c'est comparer leurs variances ; $S_n$ fait au moins aussi bien que les deux autres.
- **Problème I** : contrôler $A^n$ pour $n=0$ et $n=1$ avant de continuer.
- **Problème II** : à chaque étape, justifier la convergence par une majoration avant de calculer.
