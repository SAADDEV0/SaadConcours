> **Erreur dans le sujet.** À la dernière question du problème 3 (partie 2, 2.e), le sujet demande de montrer que $(U_n)$ est une suite d'estimateurs « de $a$ ». C'est impossible : $E(U_n) \to 1$, quel que soit $a$. Il faut lire « estimateurs **de 1** », comme à la question 2.b). Les programmes sont donnés en Scilab, comme demandé, puis en Python.

## PROBLÈME 1

### Partie 1 : puissances de $A$

**1.a)** On calcule les images à partir des colonnes de $A$ :
$$A\begin{pmatrix}0\\-3\\7\end{pmatrix}=\begin{pmatrix}0\\-9\\21\end{pmatrix}=3\begin{pmatrix}0\\-3\\7\end{pmatrix},\quad A\begin{pmatrix}1\\8\\-27\end{pmatrix}=\begin{pmatrix}4\\32\\-108\end{pmatrix}=4\begin{pmatrix}1\\8\\-27\end{pmatrix},\quad A\begin{pmatrix}0\\0\\1\end{pmatrix}=\begin{pmatrix}0\\0\\6\end{pmatrix}=6\begin{pmatrix}0\\0\\1\end{pmatrix}$$
Ces vecteurs ne sont pas nuls : ce sont des **vecteurs propres** associés à $3$, $4$ et $6$.

**1.b)** Des vecteurs propres associés à des valeurs propres distinctes forment une famille libre. $\beta'$ compte 3 vecteurs et $\dim\mathbb{R}^3 = 3$ : c'est une **base** de $\mathbb{R}^3$.

**1.c)** $\beta'$ est une base formée de vecteurs propres de $f$ : $f$ est **diagonalisable**.

**1.d)** Les colonnes de $P$ sont les coordonnées de $e'_1, e'_2, e'_3$ dans $\beta$ : $P=\begin{pmatrix}0&1&0\\-3&8&0\\7&-27&1\end{pmatrix}$.

**1.e)** Dans $\beta'$, la matrice de $f$ est $D=\begin{pmatrix}3&0&0\\0&4&0\\0&0&6\end{pmatrix}$. La formule de changement de base donne $A = PDP^{-1}$.

**2.** Par récurrence, **$A^n = PD^nP^{-1}$**. C'est vrai pour $n = 0$ : $PIP^{-1} = I$. Si c'est vrai au rang $n$, alors $A^{n+1} = PD^nP^{-1}\,PDP^{-1} = PD^{n+1}P^{-1}$.

**3.** On effectue le produit :
$$PQ=\begin{pmatrix}3&0&0\\-24+24&3&0\\56-81+25&-7+7&3\end{pmatrix}=3I$$
Donc $P\left(\dfrac13Q\right) = I$ et $P^{-1}=\dfrac13Q=\dfrac13\begin{pmatrix}8&-1&0\\3&0&0\\25&7&3\end{pmatrix}$.

**4.** $D^n = \mathrm{diag}(3^n, 4^n, 6^n)$. On calcule $PD^n$, puis on multiplie par $P^{-1}$ :
$$A^n=\begin{pmatrix}4^n&0&0\\8(4^n-3^n)&3^n&0\\\dfrac{56\cdot3^n-81\cdot4^n+25\cdot6^n}3&\dfrac{7(6^n-3^n)}3&6^n\end{pmatrix}$$
**Contrôle** : $n = 0$ donne $I$. Pour $n = 1$, les coefficients de la première colonne sont $4$, $8$ et $\dfrac{168-324+150}3 = -2$, et $\dfrac{7\times3}3 = 7$ : on retrouve $A$.

**5.a)** Notons $n_{ij}$ les coefficients de $N$ et $d_1 = 3$, $d_2 = 4$, $d_3 = 6$. Le coefficient $(i, j)$ de $ND$ est $n_{ij}d_j$, celui de $DN$ est $d_in_{ij}$. Donc $ND = DN$ équivaut à $(d_j - d_i)n_{ij} = 0$ pour tous $i, j$. Les $d_i$ sont deux à deux distincts : cela équivaut à $n_{ij} = 0$ pour $i \neq j$, c'est-à-dire à $N$ **diagonale**.

**5.b)** $ND = N\times N^2 = N^3 = N^2\times N = DN$.

**5.c)** D'après 5.a) et 5.b), une solution $N$ est diagonale : $N = \mathrm{diag}(x, y, z)$ avec $x^2 = 3$, $y^2 = 4$, $z^2 = 6$. Ses valeurs propres sont $x, y, z$ ; elles sont positives pour une seule solution :
$$N=\begin{pmatrix}\sqrt3&0&0\\0&2&0\\0&0&\sqrt6\end{pmatrix}$$

**5.d)** Posons $N = P^{-1}MP$. Alors $M^2 = A$ équivaut à $N^2 = P^{-1}AP = D$. Comme $M$ et $N$ sont semblables, elles ont les mêmes valeurs propres. La seule solution à valeurs propres positives est donc $M = P\,\mathrm{diag}(\sqrt3, 2, \sqrt6)\,P^{-1}$. Le calcul est celui de la question 4, en remplaçant $3^n, 4^n, 6^n$ par $\sqrt3, 2, \sqrt6$ :
$$M=\begin{pmatrix}2&0&0\\8(2-\sqrt3)&\sqrt3&0\\\dfrac{56\sqrt3-162+25\sqrt6}3&\dfrac{7(\sqrt6-\sqrt3)}3&\sqrt6\end{pmatrix}$$

### Partie 2 : le mobile

**1.a)** Le mobile part du sommet 1 : $P(X_1 = 1) = \dfrac13$ et $P(X_1 = 2) = \dfrac23$. Donc $X_1(\Omega) = \{1, 2\}$.

**1.b)** $E(X_1) = \dfrac13 + \dfrac43 = \dfrac53$. $E(X_1^2) = \dfrac13 + \dfrac83 = 3$, donc $V(X_1) = 3 - \dfrac{25}9 = \dfrac29$.

**2.a)** Les évènements $[X_n = 1], [X_n = 2], [X_n = 3], [X_n = 4]$ forment un système complet d'évènements. On ne peut arriver au sommet 1 qu'en venant du sommet 1, avec la probabilité $\frac13$. La formule des probabilités totales donne $P([X_{n+1} = 1]) = \dfrac13P([X_n = 1])$.

**2.b)** On arrive au sommet 2 depuis le sommet 1 (probabilité $\frac23$) ou en restant au sommet 2 (probabilité $\frac14$) : $P([X_{n+1} = 2]) = \dfrac23P([X_n = 1]) + \dfrac14P([X_n = 2])$.

**2.c)** De la même façon :
$$P([X_{n+1}=3])=\frac34P([X_n=2])+\frac23P([X_n=3])+\frac16P([X_n=4])$$
$$P([X_{n+1}=4])=\frac13P([X_n=3])+\frac56P([X_n=4])$$

**2.d)** À tout instant, le mobile occupe un et un seul des quatre sommets : les quatre évènements forment un système complet, et la somme de leurs probabilités vaut 1.

**3.a)** On remplace $P([X_n = 4])$ par $1 - P([X_n=1]) - P([X_n=2]) - P([X_n=3])$ dans la troisième relation :
$$P([X_{n+1}=3])=-\frac16P([X_n=1])+\left(\frac34-\frac16\right)P([X_n=2])+\left(\frac23-\frac16\right)P([X_n=3])+\frac16$$
Les coefficients sont $-\dfrac16 = -\dfrac2{12}$, $\dfrac7{12}$ et $\dfrac12 = \dfrac6{12}$ : c'est la troisième ligne de $B = \dfrac1{12}A$. Les deux premières lignes, $\left(\dfrac4{12}, 0, 0\right)$ et $\left(\dfrac8{12}, \dfrac3{12}, 0\right)$, correspondent à 2.a) et 2.b). Donc **$U_{n+1} = BU_n + C$**.

**3.b)** En Scilab :
```
n=input('Entrer n : ')
A=[4,0,0;8,3,0;-2,7,6]
C=(1/6)*[0;0;1]
U=[1;0;0]
for i=1:n
    U=(1/12)*A*U+C
end
disp(U)
```
En Python :
```
import numpy as np
n = int(input("Entrer n : "))
A = np.array([[4, 0, 0], [8, 3, 0], [-2, 7, 6]])
C = np.array([0, 0, 1]) / 6
U = np.array([1, 0, 0])
for i in range(n):
    U = A @ U / 12 + C
print(U)
```

**3.c)** On cherche $L = (x, y, z)$ : $x = \dfrac x3$ donne $x = 0$ ; $y = \dfrac23x + \dfrac14y$ donne $y = 0$ ; $z = -\dfrac16x + \dfrac7{12}y + \dfrac12z + \dfrac16$ donne $z = \dfrac13$. Donc $L=\begin{pmatrix}0\\0\\1/3\end{pmatrix}$.

**3.d)** $U_{n+1} - L = (BU_n + C) - (BL + C) = B(U_n - L)$.

**3.e)** Au rang 0, $U_0 - L = I(U_0 - L)$. Si $U_n - L = B^n(U_0 - L)$, alors $U_{n+1} - L = B(U_n - L) = B^{n+1}(U_0 - L)$.

**4.** $B^n = \dfrac1{12^n}A^n$ et $U_0 - L=\begin{pmatrix}1\\0\\-1/3\end{pmatrix}$. Avec la question 4 de la partie 1, et $\dfrac{4^n}{12^n} = \left(\dfrac13\right)^n$, $\dfrac{3^n}{12^n} = \left(\dfrac14\right)^n$, $\dfrac{6^n}{12^n} = \left(\dfrac12\right)^n$ :
$$P([X_n=1])=\left(\frac13\right)^n,\qquad P([X_n=2])=8\left[\left(\frac13\right)^n-\left(\frac14\right)^n\right]$$
$$P([X_n=3])=\frac13+\frac{56}3\left(\frac14\right)^n-27\left(\frac13\right)^n+8\left(\frac12\right)^n$$
**Contrôle** : pour $n = 0$, on trouve $1$, $0$ et $\dfrac13+\dfrac{56}3-27+8 = 0$. Pour $n = 1$ : $\dfrac13$, $\dfrac23$ et $\dfrac13+\dfrac{14}3-9+4 = 0$.

**5.** Toutes les suites géométriques ci-dessus tendent vers 0, donc $P([X_n = 1]) \to 0$, $P([X_n = 2]) \to 0$ et $P([X_n = 3]) \to \dfrac13$. D'après 2.d), **$\displaystyle\lim_{n\to+\infty}P([X_n = 4]) = 1 - \frac13 = \frac23$**. À long terme, le mobile ne circule plus qu'entre les sommets 3 et 4, et il est deux fois plus souvent en 4.

## PROBLÈME 2

### Partie 1 : une densité

**1.a)** $g$ est continue et positive sur $]0, +\infty[$. En 0, $g(t) \sim \dfrac1{\pi\sqrt t}$, intégrable car $\dfrac12 < 1$ (Riemann). En $+\infty$, $g(t) \sim \dfrac1{\pi t^{3/2}}$, intégrable car $\dfrac32 > 1$. Donc $I$ **converge**.

**1.b)** Le changement de variable $u = \sqrt t$, soit $t = u^2$ et $dt = 2u\,du$ (de classe $C^1$ et strictement croissant sur $]0, +\infty[$), donne
$$I=\int_0^{+\infty}\frac{2u\,du}{\pi u(1+u^2)}=\frac2\pi\int_0^{+\infty}\frac{du}{1+u^2}=\frac2\pi\times\frac\pi2=1$$

**1.c)** $g$ est positive, continue sur $\mathbb{R}$ sauf en 0, et $\displaystyle\int_{-\infty}^{+\infty}g(t)\,dt = I = 1$ : c'est une **densité de probabilité**.

**2.** Si $x \leq 0$, $F_X(x) = 0$. Si $x > 0$, le même changement de variable donne
$$F_X(x)=\int_0^xg(t)\,dt=\frac2\pi\int_0^{\sqrt x}\frac{du}{1+u^2}=\frac2\pi\arctan(\sqrt x)$$

**3.** $X$ étant à densité, $P(X \geq m) = 1 - F_X(m)$ : on cherche $F_X(m) = \dfrac12$, soit $\arctan(\sqrt m) = \dfrac\pi4$ et $\sqrt m = 1$. **La médiane est $m = 1$.** (Elle est unique car $F_X$ est strictement croissante sur $[0, +\infty[$.)

**4.** On augmente $n$ tant que la condition n'est pas remplie. En Scilab :
```
n=0
while (2/%pi)*atan(sqrt(n))<1-10^(-6)
    n=n+1
end
disp(n)
```
La boucle est correcte, mais très longue. En effet, $F_X(n) \geq 1 - 10^{-6}$ équivaut à $\sqrt n \geq \tan\left(\dfrac\pi2 - \dfrac\pi210^{-6}\right) = \dfrac1{\tan\left(\frac\pi2\,10^{-6}\right)}$, donc $n$ est de l'ordre de $\dfrac4{\pi^2}\times10^{12}$, soit environ 405 milliards. La formule directe donne la réponse tout de suite :
```
n=ceil(1/tan(%pi/2*10^(-6))^2)
disp(n)
```
En Python :
```
from math import tan, pi, ceil
n = ceil(1 / tan(pi / 2 * 1e-6)**2)
print(n)
```
On trouve $n = 405\,284\,734\,569$.

### Partie 2 : la fonction $h$

**1.a)** $t^{\frac x2} = e^{\frac x2\ln t}$ et $t^{1-\frac x2} = e^{\left(1-\frac x2\right)\ln t}$ : ces fonctions de $x$ sont dérivables sur $]0, 2[$, de dérivées $\dfrac{\ln t}2t^{\frac x2}$ et $-\dfrac{\ln t}2t^{1-\frac x2}$. Leur somme est la formule demandée.

**1.b)** $t > 1$, donc $\ln t > 0$ et $s \mapsto t^s$ est strictement croissante. $\varphi'(x)$ a le signe de $\dfrac x2 - \left(1-\dfrac x2\right) = x - 1$. Donc **$\varphi$ est strictement décroissante sur $]0, 1]$ et strictement croissante sur $[1, 2[$**, avec un minimum $\varphi(1) = 2\sqrt t$.

**2.** La fonction $t \mapsto f(t, x)$ est continue et positive sur $]0, +\infty[$.

- En 0, $f(t, x) \sim \dfrac1{\pi t^{x/2}}$ : l'intégrale converge en 0 si, et seulement si, $\dfrac x2 < 1$, soit $x < 2$.
- En $+\infty$, $f(t, x) \sim \dfrac1{\pi t^{x/2+1}}$ : elle converge en $+\infty$ si, et seulement si, $\dfrac x2 + 1 > 1$, soit $x > 0$.

L'intégrale converge donc si, et seulement si, **$x \in \,]0, 2[$**.

**3.a)** Si $x \in \,]0, 2[$, alors $2 - x \in \,]0, 2[$. On pose $u = \dfrac1t$, soit $t = \dfrac1u$ et $dt = -\dfrac{du}{u^2}$ :
$$h(2-x)=\int_0^{+\infty}\frac{dt}{\pi t^{1-\frac x2}(1+t)}=\int_0^{+\infty}\frac{u^{1-\frac x2}}{\pi\left(1+\frac1u\right)}\,\frac{du}{u^2}=\int_0^{+\infty}\frac{u^{-\frac x2}}{\pi(u+1)}\,du=h(x)$$

**3.b)** Les deux points ont la même ordonnée, donc $(MM')$ est perpendiculaire à la droite verticale d'équation $x = 1$ (si $M \neq M'$). Le milieu de $[MM']$ a pour abscisse $\dfrac{x+(2-x)}2 = 1$ : il est sur cette droite. $M$ et $M'$ sont **symétriques** par rapport à elle.

**3.c)** Si $M(x, h(x))$ est sur $(C_h)$, son symétrique est $M'(2-x, h(x)) = M'(2-x, h(2-x))$ : il est aussi sur $(C_h)$. La droite $x = 1$ est un **axe de symétrie**.

**4.a)** Pour $t \geq 1$, $\dfrac1{t^{x/2}(t+1)} = \dfrac1{t^{x/2+1}}\times\dfrac t{t+1} = \dfrac1{t^{x/2+1}} - \dfrac1{t^{x/2+1}(t+1)}$. On coupe $h(x)$ en 1 (Chasles) et on remplace dans l'intégrale de 1 à $+\infty$ ; les deux intégrales obtenues convergent car $x > 0$. En passant la première à gauche, on obtient l'égalité.

**4.b)** Pour $t \in \,]0, 1]$ et $x \leq 1$, $t^{\frac x2} \geq t^{\frac12}$ et $t + 1 \geq 1$. Donc $0 \leq \dfrac1{t^{x/2}(t+1)} \leq \dfrac1{\sqrt t}$. On intègre sur $]0, 1]$, où $\displaystyle\int_0^1\frac{dt}{\sqrt t} = 2$ converge.

**4.c)** i) Pour $t \geq 1$, $1 + t \geq t > 0$, donc $t^{x/2+1}(1+t) \geq t^{x/2+2} > 0$. On prend l'inverse.

ii) Pour $t \geq 1$ et $x > 0$, $\dfrac1{t^{x/2+2}} \leq \dfrac1{t^2}$. En intégrant, on obtient l'encadrement, avec $\displaystyle\int_1^{+\infty}\frac{dt}{t^2} = 1$.

**4.d)** $\displaystyle\int_1^{+\infty}\frac{dt}{\pi t^{x/2+1}} = \frac1\pi\left[-\frac2xt^{-\frac x2}\right]_1^{+\infty} = \frac2{\pi x}$. D'après 4.a), $h(x) - \dfrac2{\pi x} = \dfrac1\pi(\alpha - \beta)$ avec $0 \leq \alpha \leq 2$ et $0 \leq \beta \leq 1$. Par l'inégalité triangulaire :
$$\left|h(x)-\frac2{\pi x}\right|\le\frac{\alpha+\beta}\pi\le\frac3\pi$$

**4.e)** On divise par $\dfrac2{\pi x} > 0$ : $\left|\dfrac{h(x)}{2/(\pi x)} - 1\right| \leq \dfrac3\pi\times\dfrac{\pi x}2 = \dfrac{3x}2 \to 0$ quand $x \to 0^+$. Donc **$h(x) \sim \dfrac2{\pi x}$ en $0^+$**.

**4.f)** $\dfrac2{\pi x} \to +\infty$, donc **$\displaystyle\lim_{x\to0^+}h(x) = +\infty$**. Par symétrie, $h(x) \to +\infty$ aussi quand $x \to 2^-$.

**5.** Avec $u = \dfrac1t$ :
$$\int_0^1\frac{dt}{\pi t^{\frac x2}(t+1)}=\int_1^{+\infty}\frac{u^{\frac x2}}{\pi\left(\frac1u+1\right)}\,\frac{du}{u^2}=\int_1^{+\infty}\frac{u^{\frac x2}}{\pi u(u+1)}\,du$$
Et, pour $t \geq 1$, $\dfrac1{t^{x/2}(t+1)} = \dfrac{t^{1-x/2}}{t(t+1)}$. En ajoutant les deux morceaux de $h(x)$, on obtient la formule.

**6.** Pour chaque $t > 1$, le numérateur est $\varphi(x)$. Si $0 < x < y \leq 1$, la question 1.b) donne $\varphi(x) > \varphi(y)$ pour tout $t > 1$. On divise par $\pi t(t+1) > 0$ et on intègre des fonctions continues : $h(x) > h(y)$. Donc **$h$ est strictement décroissante sur $]0, 1]$** et, de même (ou par symétrie), **strictement croissante sur $[1, 2[$**. Son minimum est $h(1) = I = 1$.

| $x$ | $0$ | | $1$ | | $2$ |
|---|---|---|---|---|---|
| $h(x)$ | $+\infty$ | $\searrow$ | $1$ | $\nearrow$ | $+\infty$ |

## PROBLÈME 3

### Partie 1 : la loi exponentielle décalée

**1.** $f_a$ est positive et continue sauf en $a$. $\displaystyle\int_a^Ae^{-(t-a)}\,dt = 1 - e^{-(A-a)} \to 1$ quand $A \to +\infty$ : $f_a$ est une **densité**.

**2.** On pose $s = t - a$ et on utilise la loi exponentielle de paramètre 1 (espérance 1, moment d'ordre 2 égal à 2) :
$$E(X_a)=\int_0^{+\infty}(s+a)e^{-s}\,ds=1+a,\qquad E(X_a^2)=\int_0^{+\infty}(s+a)^2e^{-s}\,ds=2+2a+a^2$$
Donc $V(X_a) = 2+2a+a^2-(1+a)^2 = 1$ : **$E(X_a) = a+1$ et $V(X_a) = 1$**.

**3.** $F_{X_a}(x) = 0$ si $x < a$ et $F_{X_a}(x) = 1 - e^{-(x-a)}$ si $x \geq a$.

**4.** On cherche $F_{X_a}(m) = \dfrac12$ : $e^{-(m-a)} = \dfrac12$, soit **$m = a + \ln2$**.

**5.a)** $F_{Y_a}(y) = P(X_a \leq y + a) = F_{X_a}(y+a)$ : $0$ si $y < 0$, et $1 - e^{-y}$ si $y \geq 0$. $Y_a$ suit la **loi exponentielle de paramètre 1**.

**5.b)** $E(Y_a) = 1$ et $V(Y_a) = 1$.

**6.a)** Par linéarité, $E(S_n) = n(a+1)$. Par indépendance, $V(S_n) = n$.

**6.b)** $(T_n > x) = (X'_1 > x)\cap\dots\cap(X'_n > x)$. Par indépendance, $P(T_n > x) = (1 - F_{X_a}(x))^n$. Donc $F_{T_n}(x) = 0$ si $x < a$ et **$F_{T_n}(x) = 1 - e^{-n(x-a)}$ si $x \geq a$**.

**6.c)** $F_{T_n}$ est continue sur $\mathbb{R}$ et de classe $C^1$ sauf en $a$. En dérivant : $g_{n,a}(x) = ne^{-n(x-a)}$ si $x \geq a$, et $0$ si $x < a$.

**6.d)** $T_n - a$ a pour fonction de répartition $1 - e^{-nx}$ sur $[0, +\infty[$ : c'est la loi exponentielle de paramètre $n$. Donc **$E(T_n) = a + \dfrac1n$ et $V(T_n) = \dfrac1{n^2}$**.

**7.** On applique la formule à toute la matrice d'un coup. En Scilab :
```
function Z=simulation(m,n,a)
    U=rand(m,n)
    Z=exp(1-U)+a
endfunction
```
En Python :
```
import numpy as np
def simulation(m, n, a):
    U = np.random.rand(m, n)
    return np.exp(1 - U) + a
```
Remarque : $Z_a$ ne suit pas la loi de $X_a$. Pour simuler $X_a$ par inversion de la fonction de répartition, on utiliserait $-\ln(1-U) + a$.

### Partie 2 : estimations

**1.a)** $b(T_n) = E(T_n) - a = $ **$\dfrac1n$**.

**1.b)** $r(T_n) = \dfrac1{n^2} + \dfrac1{n^2} = $ **$\dfrac2{n^2}$**.

**1.c)** $b(T_n) \to 0$ : la suite est **asymptotiquement sans biais**. $r(T_n) \to 0$ : par l'inégalité de Markov, $P(|T_n - a| > \varepsilon) \leq \dfrac{r(T_n)}{\varepsilon^2} \to 0$ pour tout $\varepsilon > 0$. La suite est **convergente**.

**2.a)** $E(U_n) = \dfrac{E(S_n)}n - E(T_n) = (a+1) - \left(a+\dfrac1n\right) = $ **$1 - \dfrac1n$**.

**2.b)** $b(U_n) = E(U_n) - 1 = $ **$-\dfrac1n$**.

**2.c)** $V(U_n) = V\left(\dfrac{S_n}n\right) + V(T_n) - 2\,\mathrm{Cov}\left(\dfrac{S_n}n, T_n\right) = \dfrac1n + \dfrac1{n^2} - \dfrac2n\mathrm{Cov}(S_n, T_n)$. On ajoute $b(U_n)^2 = \dfrac1{n^2}$ :
$$r(U_n)=\frac2{n^2}+\frac1n-\frac2n\mathrm{Cov}(S_n,T_n)$$

**2.d)** $|\mathrm{Cov}(S_n, T_n)| \leq \sqrt n\times\dfrac1n = \dfrac1{\sqrt n} \to 0$. Par encadrement, **$\mathrm{Cov}(S_n, T_n) \to 0$**.

**2.e)** (Il faut lire « estimateurs de 1 ».) $b(U_n) = -\dfrac1n \to 0$ : $(U_n)$ est **asymptotiquement sans biais**. Les trois termes de $r(U_n)$ tendent vers 0, donc $r(U_n) \to 0$ : $(U_n)$ est une suite d'estimateurs **de 1, convergente**.

Comme estimateur de $a$, le biais serait $1 - \dfrac1n - a$, qui tend vers $1 - a$. L'énoncé ne serait donc vrai que pour $a = 1$.

## Ce que le jury attend

- **Problème 1** : contrôler $A^n$ pour $n = 0$ et $n = 1$ avant de s'en servir dans la partie 2, car toute la fin en dépend. Pour l'équation $M^2 = A$, bien justifier le passage de $M$ à $N$.
- **Problème 2** : préciser l'étude en 0 **et** en $+\infty$ pour chaque intégrale, et citer le changement de variable $u = 1/t$, utilisé deux fois.
- **Problème 3** : ramener toutes les lois à la loi exponentielle au lieu de recalculer les intégrales, et signaler l'erreur de la dernière question.
