> Chaque résultat a été recalculé. Les programmes sont donnés en Scilab, comme le demande le sujet, puis en Python, le langage du programme actuel des classes préparatoires.

## PROBLÈME 1

### Partie 1 : diagonalisation de A

**1.a)** Pour tous réels $a, b$, on lit $M_{(a,b)} = 2a\,I + b\,A$. Donc $F = \{2aI + bA\} = \mathrm{Vect}(I, A)$ (quand $a$ décrit $\mathbb{R}$, $2a$ aussi) : c'est un **sous-espace vectoriel** de $\mathcal{M}_3(\mathbb{R})$.

**1.b)** $(I, A)$ engendre $F$. Elle est libre : si $\alpha I + \gamma A = O$, le coefficient (1,2) donne $-2\gamma = 0$, puis $\alpha = 0$. C'est donc une **base** de $F$, et $\dim F = 2$.

**2.a)** La matrice de $f_{(0,1)}$ est $A$. $A\begin{pmatrix}1\\2\\-1\end{pmatrix}=\begin{pmatrix}7-4-4\\12-6-8\\-6+4+3\end{pmatrix}=\begin{pmatrix}-1\\-2\\1\end{pmatrix}$. Donc $f_{(0,1)}(e'_1) = -e'_1$ avec $e'_1 \neq 0$ : **$\lambda_1 = -1$**.

**2.b)** $A\begin{pmatrix}-1\\1\\2\end{pmatrix}=\begin{pmatrix}-7-2+8\\-12-3+16\\6+2-6\end{pmatrix}=\begin{pmatrix}-1\\1\\2\end{pmatrix}$ et $A\begin{pmatrix}1\\1\\-1\end{pmatrix}=\begin{pmatrix}7-2-4\\12-3-8\\-6+2+3\end{pmatrix}=\begin{pmatrix}1\\1\\-1\end{pmatrix}$ : **$\lambda_2 = 1$**.

**3.a)** $e'_2$ et $e'_3$ ne sont pas colinéaires : ils forment une famille libre du sous-espace propre associé à 1. $e'_1$ appartient au sous-espace propre associé à $-1$. Des sous-espaces propres associés à des valeurs propres distinctes sont en somme directe, donc $(e'_1, e'_2, e'_3)$ est libre. Elle a 3 vecteurs et $\dim E = 3$ : c'est une **base** de $E$.

**3.b)** $\beta'$ est une base de $E$ formée de vecteurs propres de $f_{(0,1)}$ : l'endomorphisme est **diagonalisable**.

**3.c)** Les colonnes de $P$ sont les coordonnées de $e'_1, e'_2, e'_3$ dans $\beta$ :
$$P=\begin{pmatrix}1&-1&1\\2&1&1\\-1&2&-1\end{pmatrix}$$

**3.d)** Dans $\beta'$, la matrice de $f_{(0,1)}$ est $D=\begin{pmatrix}-1&0&0\\0&1&0\\0&0&1\end{pmatrix}$. La formule de changement de base donne $A = PDP^{-1}$.

**4.a)** $M_{(a,b)} = 2aI + bA = 2a\,PIP^{-1} + b\,PDP^{-1} = P(2aI + bD)P^{-1}$, donc
$$D_{(a,b)}=\begin{pmatrix}2a-b&0&0\\0&2a+b&0\\0&0&2a+b\end{pmatrix}$$

**4.b)** $P$ étant inversible, $M_{(a,b)}$ est inversible si, et seulement si, $D_{(a,b)}$ l'est, c'est-à-dire si aucun coefficient diagonal n'est nul : $2a - b \neq 0$ et $2a + b \neq 0$, soit **$b \neq 2a$ et $b \neq -2a$** ($4a^2 \neq b^2$).

**4.c)** Dans ce cas $M_{(a,b)}^{-1} = PD_{(a,b)}^{-1}P^{-1}$. On cherche $a', b'$ tels que $2a' - b' = \dfrac{1}{2a-b}$ et $2a' + b' = \dfrac{1}{2a+b}$. En ajoutant puis en retranchant :
$$a'=\frac{a}{4a^2-b^2},\qquad b'=\frac{-b}{4a^2-b^2}$$

**5.a)** $M_a = PD_aP^{-1}$ avec $D_a = \mathrm{diag}(a, 3a, 3a)$. Par récurrence, $M_a^n = PD_a^nP^{-1}$ : c'est vrai pour $n = 0$ ($I = PP^{-1}$) et, si c'est vrai au rang $n$, $M_a^{n+1} = PD_a^nP^{-1}PD_aP^{-1} = PD_a^{n+1}P^{-1}$.

**5.b)** i) On calcule $P^2=\begin{pmatrix}-2&0&-1\\3&1&2\\4&1&2\end{pmatrix}$ et $P^3=\begin{pmatrix}-1&0&-1\\3&2&2\\4&1&3\end{pmatrix}$, d'où $P^3 - P^2 = I$ : la relation est vérifiée. Elle s'écrit $P(P^2 - P) = I$, donc
$$P^{-1}=P^2-P=\begin{pmatrix}-3&1&-2\\1&0&1\\5&-1&3\end{pmatrix}$$

ii) En effectuant $PD_a^nP^{-1}$ avec $D_a^n = \mathrm{diag}(a^n, 3^na^n, 3^na^n)$ :
$$M_a^n=a^n\begin{pmatrix}4\cdot3^n-3&1-3^n&2\cdot3^n-2\\6\cdot3^n-6&2-3^n&4\cdot3^n-4\\3-3\cdot3^n&3^n-1&2-3^n\end{pmatrix}$$
**Contrôle** : pour $n = 0$ on trouve $I$ ; pour $n = 1$, $a\begin{pmatrix}9&-2&4\\12&-1&8\\-6&2&-1\end{pmatrix} = a(2I + A) = M_a$.

**5.c)** $M_a$ est inversible si, et seulement si, $a \neq 0$ ($b = a \neq \pm2a$). La formule précédente reste valable pour $n = -1$ (elle ne fait intervenir que $D_a^{-1}$) :
$$M_a^{-1}=\frac{1}{3a}\begin{pmatrix}-5&2&-4\\-12&5&-8\\6&-2&5\end{pmatrix}$$

### Partie 2 : système de suites

**1.** La matrice du système est $\begin{pmatrix}\frac94&-\frac12&1\\3&-\frac14&2\\-\frac32&\frac12&-\frac14\end{pmatrix}=\frac14\begin{pmatrix}9&-2&4\\12&-1&8\\-6&2&-1\end{pmatrix}=M_{\frac14}$. Donc **$a_0 = \frac14$**.

**2.** En Scilab :
```
n=input("Entrer n : ")
M=[9/4 -1/2 1; 3 -1/4 2; -3/2 1/2 -1/4]
B=[1/4; 3/2; 0]
X=[0; 2; 3]
for k=1:n
    X=M*X+B
end
disp(X)
```
En Python :
```
import numpy as np
n = int(input("Entrer n : "))
M = np.array([[9/4, -1/2, 1], [3, -1/4, 2], [-3/2, 1/2, -1/4]])
B = np.array([1/4, 3/2, 0])
X = np.array([0, 2, 3])
for k in range(n):
    X = M @ X + B
print(X)
```

**3.a)** $I - M_{a_0} = I - 2a_0I - a_0A = 2\left(\frac12 - a_0\right)I + (-a_0)A = M_{(\frac12 - a_0,\,-a_0)}$, soit $M_{(\frac14,\,-\frac14)}$.

**3.b)** Ici $a = \frac14$ et $b = -\frac14$ : $4a^2 - b^2 = \frac14 - \frac1{16} = \frac3{16} \neq 0$, donc la matrice est **inversible**. La question 4.c) donne $a' = \dfrac{1/4}{3/16} = \dfrac43$ et $b' = \dfrac{1/4}{3/16} = \dfrac43$ :
$$(I-M_{a_0})^{-1}=M_{(\frac43,\frac43)}=\frac43(2I+A)=\frac43\begin{pmatrix}9&-2&4\\12&-1&8\\-6&2&-1\end{pmatrix}$$

**3.c)** $U = M_{a_0}U + B$ équivaut à $(I - M_{a_0})U = B$, donc
$$U=\frac43\begin{pmatrix}\frac94-3\\3-\frac32\\-\frac32+3\end{pmatrix}=\frac43\begin{pmatrix}-\frac34\\\frac32\\\frac32\end{pmatrix}=\begin{pmatrix}-1\\2\\2\end{pmatrix}$$

**4.a)** $X_{n+1} - U = (M_{a_0}X_n + B) - (M_{a_0}U + B) = M_{a_0}(X_n - U)$.

**4.b)** Au rang 0, $X_0 - U = I(X_0 - U)$. Si $X_n - U = (M_{a_0})^n(X_0 - U)$, alors $X_{n+1} - U = M_{a_0}(X_n - U) = (M_{a_0})^{n+1}(X_0 - U)$.

**5.** $X_0 - U = \begin{pmatrix}1\\0\\1\end{pmatrix}$. On ajoute les colonnes 1 et 3 de $M_{a_0}^n$ (avec $a_0^n = \frac1{4^n}$ et $3^na_0^n = \left(\frac34\right)^n$) :
$$x_n=-1+6\left(\tfrac34\right)^n-5\left(\tfrac14\right)^n,\quad y_n=2+10\left(\tfrac34\right)^n-10\left(\tfrac14\right)^n,\quad z_n=2-4\left(\tfrac34\right)^n+5\left(\tfrac14\right)^n$$
**Contrôle** : pour $n = 0$ : $(0, 2, 3)$. Pour $n = 1$ : $x_1 = -1 + \frac{18}4 - \frac54 = \frac94$ ; le système donne $x_1 = 0 - 1 + 3 + \frac14 = \frac94$.

**6.** $\left|\frac34\right| < 1$ et $\left|\frac14\right| < 1$, donc les deux suites géométriques tendent vers 0 : **$x_n \to -1$, $y_n \to 2$, $z_n \to 2$**. Les limites sont les coordonnées de $U$, point fixe du système.

## PROBLÈME 2

### Partie 1

**1.** $f_a$ est positive, continue sur $\mathbb{R}$ (en 0, les deux expressions valent 0). Pour $A > 0$, $\displaystyle\int_0^A\frac{2x}{a}e^{-\frac{x^2}a}\,dx=\left[-e^{-\frac{x^2}a}\right]_0^A=1-e^{-\frac{A^2}a}\xrightarrow[A\to+\infty]{}1$. Donc $\int_{-\infty}^{+\infty}f_a = 1$ : $f_a$ est une **densité**.

**2.** $F_{X_a}(x) = 0$ si $x < 0$, et $F_{X_a}(x) = 1 - e^{-\frac{x^2}a}$ si $x \geq 0$ (calcul précédent).

**3.a)** Pour $k \geq 1$, $\ln k \geq 0$ et $F_{X_a}\left(\sqrt{a\ln k}\right) = 1 - e^{-\ln k} = 1 - \frac1k$. $X_a$ étant à densité, $u_k = \left(1 - \frac1{k+1}\right) - \left(1 - \frac1k\right) = \frac1k - \frac1{k+1}$. La somme est télescopique : $\displaystyle\sum_{k=1}^nu_k = 1 - \frac1{n+1}$.

**3.b)** Les sommes partielles tendent vers 1 : la série **converge** et sa somme vaut **1**. (Les intervalles $[\sqrt{a\ln k}, \sqrt{a\ln(k+1)}]$ recouvrent $[0, +\infty[$ : on retrouve la probabilité totale.)

**4.a)** $Z_a$ est positive : $F_{Z_a}(z) = 0$ si $z < 0$. Si $z \geq 0$, comme $X_a \geq 0$ presque sûrement, $F_{Z_a}(z) = P(X_a \leq \sqrt z) = 1 - e^{-\frac za}$. C'est la fonction de répartition de la **loi exponentielle de paramètre $\lambda = \frac1a$**.

**4.b)** $X_a = \sqrt{Z_a}$ avec $Z_a \hookrightarrow \mathcal{E}(1/a)$ ; le dernier argument de `rand` est $1/\lambda = a$. En Scilab :
```
a=input("Entrer a : ")
Z=rand(1,1000,'exp',a)
X=sqrt(Z)
disp(X)
```
Dans les versions récentes de Scilab, on écrit `grand(1,1000,'exp',a)`. En Python :
```
import numpy as np
a = float(input("Entrer a : "))
X = np.sqrt(np.random.exponential(a, 1000))
print(X)
```

**5.a)** Le changement de variable $x = \sqrt a\,t$ (de classe $C^1$, strictement croissant) donne $dx = \sqrt a\,dt$ et $\displaystyle\int_0^{+\infty}e^{-\frac{x^2}a}dx=\sqrt a\int_0^{+\infty}e^{-t^2}dt=\frac{\sqrt{a\pi}}2$.

**5.b)** On intègre par parties en écrivant $t^ne^{-\frac{t^2}a} = t^{n-1}\times te^{-\frac{t^2}a}$ : $u(t) = t^{n-1}$, $v'(t) = te^{-\frac{t^2}a}$, $v(t) = -\frac a2e^{-\frac{t^2}a}$.
$$\int_0^xt^ne^{-\frac{t^2}a}dt=\left[-\frac a2t^{n-1}e^{-\frac{t^2}a}\right]_0^x+\frac a2(n-1)\int_0^xt^{n-2}e^{-\frac{t^2}a}dt$$
Le crochet vaut $-\frac a2x^{n-1}e^{-\frac{x^2}a}$ (la borne 0 donne 0 car $n - 1 \geq 1$).

**5.c)** Par croissances comparées, $x^{n-1}e^{-\frac{x^2}a} \to 0$ quand $x \to +\infty$. L'intégrale converge pour $n = 0$ (5.a) et pour $n = 1$ (elle vaut $\frac a2$) ; la relation 5.b) montre par récurrence qu'elle converge pour tout $n$, et le passage à la limite donne l'égalité demandée.

**6.a)** $E(X_a) = \displaystyle\int_0^{+\infty}\frac{2x^2}ae^{-\frac{x^2}a}dx = \frac2a\times(2-1)\frac a2\times\frac{\sqrt{a\pi}}2$, donc **$E(X_a) = \dfrac{\sqrt{a\pi}}2$**.

**6.b)** $E(X_a^2) = E(Z_a) = \dfrac1\lambda = a$. Par la formule de Kœnig-Huygens, $V(X_a) = a - \dfrac{a\pi}4$, soit **$V(X_a) = \dfrac{a(4-\pi)}4$**.

### Partie 2

**1.a)** Par linéarité, $E(S_n) = \dfrac4{n\sqrt\pi}\times n\times\dfrac{\sqrt{a\pi}}2 = \mathbf{2\sqrt a}$.

**1.b)** Les $Y_k$ sont indépendantes : $V(S_n) = \dfrac{16}{n^2\pi}\times n\times\dfrac{a(4-\pi)}4 = \mathbf{\dfrac{4a(4-\pi)}{n\pi}}$. Elle tend vers 0 : $S_n$ est un estimateur sans biais et convergent de $2\sqrt a$.

**2.a)** Pour $x \geq 0$, $(T_n > x) = \bigcap_{k=1}^n(Y_k > x)$. Par indépendance, $P(T_n > x) = \left(e^{-\frac{x^2}a}\right)^n = e^{-n\frac{x^2}a}$.

**2.b)** $F_{T_n}(x) = 0$ si $x < 0$ et $F_{T_n}(x) = 1 - e^{-n\frac{x^2}a}$ si $x \geq 0$.

**2.c)** En dérivant : $f_{T_n}(x) = 0$ si $x < 0$ et $f_{T_n}(x) = \dfrac{2nx}ae^{-n\frac{x^2}a}$ si $x \geq 0$. On reconnaît $f_{a/n}$ : **$T_n$ suit la même loi que $X_{a/n}$**.

**2.d)** En remplaçant $a$ par $\frac an$ : $E(T_n) = \dfrac12\sqrt{\dfrac{a\pi}n}$.

**2.e)** De même, $V(T_n) = \dfrac{a(4-\pi)}{4n}$.

**3.** La condition $e^{-n\frac{x^2}a} \leq 10^{-5}$ se teste dans une boucle (il faut $x > 0$, sinon la probabilité reste égale à 1 et la boucle ne s'arrête pas). En Scilab :
```
a=input("Entrer a : ")
x=input("Entrer x > 0 : ")
n=1
while exp(-n*x^2/a)>10^(-5)
    n=n+1
end
disp(n)
```
En Python :
```
import math
a = float(input("Entrer a : "))
x = float(input("Entrer x > 0 : "))
n = 1
while math.exp(-n * x**2 / a) > 1e-5:
    n = n + 1
print(n)
```
**Contrôle** : la résolution directe donne $n \geq \dfrac{5a\ln10}{x^2}$ ; pour $a = x = 1$, $5\ln10 \approx 11{,}51$ et le programme affiche 12.

## PROBLÈME 3

### Partie 1

**1.a)** Série géométrique de raison $t$ avec $|t| < 1$ : elle converge et $\displaystyle\sum_{n=0}^{+\infty}t^n = \frac1{1-t}$.

**1.b)** Pour $t \in\,]-1, 1[$, $0 \leq |P(X=n)\,t^n| \leq |t|^n$ car une probabilité est inférieure ou égale à 1. La série $\sum|t|^n$ converge ; par comparaison, $\sum P(X=n)t^n$ converge absolument, donc **converge**.

**1.c)** Pour $t = 1$, la série est $\sum P(X=n)$ : elle **converge** et sa somme vaut 1, car les événements $(X=n)$, $n \in \mathbb{N}$, forment un système complet. Donc $G_X(1) = 1$.

**2.a)** $G_X(t) = (1-p) + pt$, pour tout $t \in \mathbb{R}$ (somme finie).

**2.b)** $G_X(t) = \displaystyle\sum_{k=0}^n\binom nk(pt)^k(1-p)^{n-k} = (1 - p + pt)^n$, pour tout $t \in \mathbb{R}$ (binôme de Newton).

**2.c)** $G_X(t) = \displaystyle\sum_{k=1}^{+\infty}p(1-p)^{k-1}t^k = pt\sum_{j=0}^{+\infty}\big((1-p)t\big)^j$. La série converge si, et seulement si, $|(1-p)t| < 1$ : $G_X(t) = \dfrac{pt}{1-(1-p)t}$ sur $\left]-\dfrac1{1-p}, \dfrac1{1-p}\right[$, intervalle qui contient $[-1, 1]$.

### Partie 2

**1.a)** La relation s'écrit $2kP(Y=k) = (k+a)P(Y=k-1)$. On somme de $1$ à $n$ et on pose $j = k-1$ :
$$2\sum_{k=1}^nkP(Y=k)=\sum_{j=0}^{n-1}(j+1+a)P(Y=j)=\sum_{j=0}^{n-1}jP(Y=j)+(1+a)\sum_{j=0}^{n-1}P(Y=j)$$
Or $\displaystyle\sum_{j=0}^{n-1}jP(Y=j) = \sum_{k=1}^nkP(Y=k) - nP(Y=n)$. En simplifiant, on obtient l'égalité demandée.

**1.b)** $nP(Y=n) \geq 0$ et $\sum_{k=0}^{n-1}P(Y=k) \leq 1$, donc $\displaystyle\sum_{k=1}^nkP(Y=k) \leq 1 + a$ : la suite est **majorée**.

**1.c)** La suite des sommes partielles est croissante (termes positifs) et majorée : la série $\sum kP(Y=k)$ converge (absolument), donc **$Y$ admet une espérance**. Son terme général $nP(Y=n)$ tend alors vers 0. En passant à la limite dans 1.a) : $E(Y) = (1+a)\times1 - 0$, soit **$E(Y) = 1 + a$**.

**2.a)** Par récurrence sur $k$. Pour $k = 0$, c'est la définition de $\varphi_a$. Si la formule est vraie au rang $k$, on dérive ($(2-x)^{-m}$ a pour dérivée $m(2-x)^{-(m+1)}$) :
$$\varphi_a^{(k+1)}(x)=k!\,p_k\,(a+k+1)\,2^{a+k+1}(2-x)^{-(a+k+2)}$$
Or $p_{k+1} = \dfrac12\cdot\dfrac{k+1+a}{k+1}p_k$, donc $(a+k+1)p_k = 2(k+1)p_{k+1}$. On obtient $(k+1)!\,p_{k+1}\,2^{a+k+2}(2-x)^{-(a+k+2)}$ : la formule est vraie au rang $k+1$.

**2.b)** $\varphi_a$ est de classe $C^\infty$ sur $]-2, 2[$. La formule de Taylor avec reste intégral en 0 donne $\varphi_a(x) = \displaystyle\sum_{k=0}^n\frac{\varphi_a^{(k)}(0)}{k!}x^k + \int_0^x\frac{(x-t)^n}{n!}\varphi_a^{(n+1)}(t)\,dt$. D'après 2.a), $\varphi_a^{(k)}(0) = k!\,p_k\,2^{a+k+1}2^{-(a+k+1)} = k!\,p_k$, et $\dfrac{(n+1)!}{n!} = n+1$ : c'est l'égalité demandée.

**2.c)** Pour $0 \leq t \leq x \leq 1$ : $x - t \geq 0$ et $2 - t > 0$, donc le quotient est positif. De plus $\dfrac{x-t}{2-t} \leq \dfrac12 \iff 2x - 2t \leq 2 - t \iff 2x \leq 2 + t$, vrai car $x \leq 1$ et $t \geq 0$.

**2.d)** On écrit $(2-t)^{-(a+n+2)}(x-t)^n = \left(\dfrac{x-t}{2-t}\right)^n(2-t)^{-(a+2)}$, compris entre 0 et $\dfrac1{2^n}(2-t)^{-(a+2)}$ d'après 2.c). On intègre cet encadrement entre $0$ et $x$ ($0 \leq x$).

**3.a)** Le reste de 2.b) vérifie, pour $x \in [0, 1]$ :
$$0\le R_n(x)\le(n+1)p_{n+1}\,2^{a+n+2}\times\frac1{2^n}\int_0^x(2-t)^{-(a+2)}dt=2^{a+2}\,(n+1)p_{n+1}\int_0^x(2-t)^{-(a+2)}dt$$
Or $(n+1)p_{n+1} \to 0$ (terme général d'une série convergente, question 1.c). Donc $R_n(x) \to 0$ et $\displaystyle\sum_{k=0}^{+\infty}p_kx^k = \varphi_a(x)$, c'est-à-dire $G_Y(x) = p_0\,2^{a+1}(2-x)^{-(a+1)}$.

**3.b)** $G_Y(1) = 1$ donne $p_0\,2^{a+1} = 1$, donc **$p_0 = 2^{-(a+1)}$** et $G_Y(x) = (2-x)^{-(a+1)}$.

**3.c)** $G'_Y(x) = (a+1)(2-x)^{-(a+2)}$, donc $G'_Y(1) = a + 1 = E(Y)$.

**3.d)** Pour $a = 1$, $G_Y(x) = \dfrac1{(2-x)^2}$. En Scilab :
```
x=linspace(0,1,100)
y=(2-x).^(-2)
plot(x,y)
```
En Python :
```
import numpy as np
import matplotlib.pyplot as plt
x = np.linspace(0, 1, 100)
plt.plot(x, (2 - x)**(-2))
plt.show()
```

## Ce que le jury attend

- **Problème 1** : reconnaître $M_{(a,b)} = 2aI + bA$ dès la première question ; tout le reste (inverse, puissances, point fixe) en découle sans calcul lourd.
- **Problème 2** : citer les théorèmes (indépendance pour la variance, croissances comparées pour la convergence) et reconnaître que $T_n$ suit la loi de $X_{a/n}$, ce qui évite de refaire les intégrales.
- **Problème 3** : justifier que $nP(Y=n) \to 0$ ; c'est l'argument qui sert deux fois (espérance, puis reste de Taylor).
