> Chaque résultat a été recalculé. Les programmes sont donnés en Scilab, comme le demande le sujet, puis en Python, le langage du programme actuel des classes préparatoires.

## EXERCICE 1

### Partie I : étude de $\varphi$

**1.** Pour tout réel $x$, $e^x > 0$, donc $\dfrac{1+e^x}2 > 0$ : le logarithme est défini, et $\varphi$ est définie sur $\mathbb{R}$.

**2.** Quand $x \to -\infty$, $e^x \to 0$, donc $\displaystyle\lim_{x\to-\infty}\varphi(x) = \frac13\ln\frac12 = -\frac{\ln2}3$. Quand $x \to +\infty$, $\dfrac{1+e^x}2 \to +\infty$, donc $\displaystyle\lim_{x\to+\infty}\varphi(x) = +\infty$. La courbe $C$ a une asymptote horizontale d'équation $y = -\dfrac{\ln2}3$ en $-\infty$.

**3.** $\varphi(x) = \dfrac13\big[\ln(1+e^x) - \ln2\big]$. La dérivée de $\ln(1+e^x)$ est $\dfrac{e^x}{1+e^x}$, donc $\varphi'(x) = \dfrac{e^x}{3(1+e^x)}$.

**4.** $\varphi'(x) > 0$ pour tout $x$ : $\varphi$ est strictement croissante.

| $x$ | $-\infty$ | | $+\infty$ |
|---|---|---|---|
| $\varphi'(x)$ | | $+$ | |
| $\varphi(x)$ | $-\dfrac{\ln2}3$ | $\nearrow$ | $+\infty$ |

**5.** $\varphi$ est continue et strictement croissante sur $\mathbb{R}$. D'après le théorème de la bijection, c'est une bijection de $\mathbb{R}$ sur **$I = \left]-\dfrac{\ln2}3, +\infty\right[$**.

**6.** Soit $x \in I$. On résout $\varphi(y) = x$ : $\dfrac{1+e^y}2 = e^{3x}$, soit $e^y = 2e^{3x} - 1$. Comme $x > -\dfrac{\ln2}3$, $e^{3x} > \dfrac12$ et $2e^{3x} - 1 > 0$. Donc
$$\varphi^{-1}(x)=\ln\left(2e^{3x}-1\right)$$

### Partie II : la variable $X$

**1.** $f$ est positive sur $\mathbb{R}$ et continue sauf en 0. Une primitive de $\dfrac{2e^t}{(1+e^t)^2}$ est $\dfrac{-2}{1+e^t}$. Pour $A > 0$, $\displaystyle\int_0^Af(t)\,dt = \left[\frac{-2}{1+e^t}\right]_0^A = 1 - \frac2{1+e^A}$, qui tend vers 1 quand $A \to +\infty$. Donc $\displaystyle\int_{-\infty}^{+\infty}f(t)\,dt = 1$ : $f$ est une **densité**.

**2.a)** Si $x < 0$, $F_X(x) = 0$. Si $x \geq 0$, le calcul précédent donne
$$F_X(x)=1-\frac2{1+e^x}=\frac{e^x-1}{e^x+1}$$

**2.b)** Si $x < 0$, $F_X(x) = 0$. Si $x \geq 0$, $e^x - 1 \geq 0$ donc $F_X(x) \geq 0$, et $\dfrac2{1+e^x} > 0$ donc $F_X(x) < 1$.

**2.c)** $F_X(\ln2) = \dfrac{2-1}{2+1} = \dfrac13$ et $F_X(\ln3) = \dfrac{3-1}{3+1} = \dfrac12$. Donc $P(\ln2 \leq X \leq \ln3) = \dfrac12 - \dfrac13 = $ **$\dfrac16$**.

**3.a)** On multiplie en haut et en bas par $e^{-t}$ : $\dfrac1{1+e^t} = \dfrac{e^{-t}}{e^{-t}+1}$, de primitive $-\ln(1+e^{-t})$. Donc
$$\int_0^A\frac{dt}{1+e^t}=\left[-\ln(1+e^{-t})\right]_0^A=\ln2-\ln(1+e^{-A})=\ln\left(\frac2{1+e^{-A}}\right)$$

**3.b)** On intègre par parties avec $u(t) = t$, $u'(t) = 1$, $v'(t) = f(t)$ et $v(t) = \dfrac{-2}{1+e^t}$ (fonctions de classe $C^1$ sur $[0, A]$) :
$$\int_0^Atf(t)\,dt=\left[\frac{-2t}{1+e^t}\right]_0^A+2\int_0^A\frac{dt}{1+e^t}=\frac{-2A}{1+e^A}+2\ln\left(\frac2{1+e^{-A}}\right)$$

**3.c)** $0 \leq \dfrac A{1+e^A} \leq \dfrac A{e^A}$, et $\dfrac A{e^A} \to 0$ par croissances comparées. Par encadrement, la limite est **0**.

**3.d)** Quand $A \to +\infty$, $e^{-A} \to 0$, donc $\displaystyle\int_0^Atf(t)\,dt \to 0 + 2\ln2$. L'intégrale converge, et la fonction $t \mapsto tf(t)$ est positive : $X$ admet une espérance et **$E(X) = 2\ln2$**.

**4.a)** $\varphi$ prend ses valeurs dans $I = \left]-\dfrac{\ln2}3, +\infty\right[$. Donc $Y = \varphi(X) > -\dfrac{\ln2}3$ : l'évènement $\left(Y \leq -\dfrac{\ln2}3\right)$ est impossible, de probabilité **0**.

**4.b)** Si $y \leq -\dfrac{\ln2}3$, $F_Y(y) = 0$ d'après 4.a). Si $y > -\dfrac{\ln2}3$, $\varphi$ étant strictement croissante, $F_Y(y) = P(\varphi(X) \leq y) = P(X \leq \varphi^{-1}(y)) = F_X\big(\ln(2e^{3y}-1)\big)$.

- Si $-\dfrac{\ln2}3 < y < 0$, $2e^{3y} - 1 < 1$, donc $\varphi^{-1}(y) < 0$ et $F_Y(y) = 0$.
- Si $y \geq 0$, $F_Y(y) = 1 - \dfrac2{1+(2e^{3y}-1)} = 1 - \dfrac2{2e^{3y}} = 1 - e^{-3y}$.

En résumé, **$F_Y(y) = 0$ si $y < 0$ et $F_Y(y) = 1 - e^{-3y}$ si $y \geq 0$** : $Y$ suit la loi exponentielle de paramètre 3.

**4.c)** $1 - e^{-3\alpha} = \dfrac12$ équivaut à $e^{-3\alpha} = \dfrac12$, soit **$\alpha = \dfrac{\ln2}3$**. C'est la médiane de $Y$.

**5.a)** $(Z_1 \leq x) = (X_1 \leq x)\cap(X_2 \leq x)$. Par indépendance, $F_{Z_1}(x) = F_X(x)^2$ :
$$F_{Z_1}(x)=\left(\frac{e^x-1}{e^x+1}\right)^2\text{ si }x\ge0,\qquad F_{Z_1}(x)=0\text{ si }x<0$$
De même, $\varphi(X_1)$ et $\varphi(X_2)$ sont indépendantes et de même loi que $Y$, donc $F_{Z_2}(x) = F_Y(x)^2$ :
$$F_{Z_2}(x)=\left(1-e^{-3x}\right)^2\text{ si }x\ge0,\qquad F_{Z_2}(x)=0\text{ si }x<0$$
Enfin, $\varphi$ est croissante, donc $\varphi(\sup(X_1, X_2)) = \sup(\varphi(X_1), \varphi(X_2))$ : $Z_3 = Z_2$ et **$F_{Z_3} = F_{Z_2}$**.

**5.b)** i) La somme du plus grand et du plus petit de deux nombres est leur somme : $Z_1 + Z_4 = X_1 + X_2$. Par linéarité, $E(Z_1+Z_4) = 2E(X) = $ **$4\ln2$**.

ii) $X_1$ et $X_2$ étant indépendantes, $V(Z_1+Z_4) = V(X_1) + V(X_2) = $ **$2V(X)$**.

iii) $(Z_4 > x) = (X_1 > x)\cap(X_2 > x)$, donc $F_{Z_4}(x) = 1 - (1 - F_X(x))^2$ :
$$F_{Z_4}(x)=1-\frac4{(1+e^x)^2}\text{ si }x\ge0,\qquad F_{Z_4}(x)=0\text{ si }x<0$$

## EXERCICE 2

**1.a)** Pour tout réel $x$, $1 + e^x > 1$, donc $0 < \dfrac1{1+e^x} < 1$ et $0 < \dfrac1{(1+e^x)^2} < 1$. On multiplie par $e^{-nx} > 0$ : on obtient les deux encadrements.

**1.b)** Pour $n \geq 1$, $\displaystyle\int_0^{+\infty}e^{-nt}\,dt$ converge et vaut $\dfrac1n$. Les fonctions $g_n$ et $h_n$ sont continues, positives et majorées par $e^{-nt}$ : par comparaison, **$I_n$ et $J_n$ convergent**.

**1.c)** En intégrant l'encadrement, $0 \leq I_n \leq \dfrac1n$ et $0 \leq J_n \leq \dfrac1n$. Par encadrement, **les deux limites valent 0**.

**1.d)** i) $\displaystyle\int_0^A\frac{dt}{1+e^t} = \ln\left(\frac2{1+e^{-A}}\right) \to \ln2$ quand $A \to +\infty$ : **$I_0 = \ln2$**.

ii) $\dfrac a{1+e^t} + \dfrac{be^t}{(1+e^t)^2} = \dfrac{a+(a+b)e^t}{(1+e^t)^2}$. Il faut $a = 1$ et $a + b = 0$ : **$a = 1$ et $b = -1$**.

iii) $\displaystyle\int_0^A\frac{e^t}{(1+e^t)^2}dt = \left[\frac{-1}{1+e^t}\right]_0^A = \frac12 - \frac1{1+e^A} \to \frac12$. Donc $J_0 = I_0 - \dfrac12$, soit **$J_0 = \ln2 - \dfrac12$**.

**2.a)** $g_n(t) + g_{n+1}(t) = \dfrac{e^{-nt}+e^{-(n+1)t}}{1+e^t} = \dfrac{e^{-(n+1)t}(e^t+1)}{1+e^t} = e^{-(n+1)t}$. Donc
$$I_n+I_{n+1}=\int_0^{+\infty}e^{-(n+1)t}\,dt=\frac1{n+1}$$

**2.b)** La formule s'écrit $I_k = \dfrac1k - I_{k-1}$, avec $I_0 = \ln2$. En Scilab :
```
n=input('Donner une valeur de l''entier naturel non nul n: ')
I=log(2)
for k=1:n
    I=1/k-I
end
disp(I, 'la valeur de I est : ')
```
En Python :
```
from math import log
n = int(input("Donner une valeur de l'entier naturel non nul n : "))
I = log(2)
for k in range(1, n + 1):
    I = 1/k - I
print("la valeur de I est :", I)
```

**2.c)** Pour $t \geq 0$, $e^{-(n+1)t} \leq e^{-nt}$, donc $g_{n+1}(t) \leq g_n(t)$. En intégrant, $I_{n+1} \leq I_n$ : la suite est **décroissante**.

**2.d)** Comme $I_{n+1} \leq I_n$, $\dfrac1{n+1} = I_n + I_{n+1} \leq 2I_n$, donc $\dfrac1{2(n+1)} \leq I_n$.

**2.e)** Pour tout $N$, $\displaystyle\sum_{n=0}^NI_n \geq \frac12\sum_{n=0}^N\frac1{n+1} = \frac12\sum_{k=1}^{N+1}\frac1k$, qui tend vers $+\infty$. La série $\sum I_n$ est **divergente**, bien que $I_n \to 0$.

**3.a)** $h_{k-1}(t) + h_k(t) = \dfrac{e^{-kt}(e^t+1)}{(1+e^t)^2} = \dfrac{e^{-kt}}{1+e^t} = g_k(t)$. En intégrant : **$J_{k-1} + J_k = I_k$**.

**3.b)** On calcule $I_k$ et $J_k$ dans la même boucle, avec $J_k = I_k - J_{k-1}$. En Scilab :
```
n=input('Donner n : ')
I=log(2)
J=log(2)-1/2
for k=1:n
    I=1/k-I
    J=I-J
end
disp(J)
```
En Python :
```
from math import log
n = int(input("Donner n : "))
I = log(2)
J = log(2) - 1/2
for k in range(1, n + 1):
    I = 1/k - I
    J = I - J
print(J)
```

**3.c)** On remplace $I_k$ par $J_{k-1} + J_k$, et on obtient une somme télescopique :
$$\sum_{k=1}^n(-1)^{k-1}(J_{k-1}+J_k)=\sum_{k=1}^n\left[(-1)^{k-1}J_{k-1}-(-1)^kJ_k\right]=J_0-(-1)^nJ_n=J_0+(-1)^{n+1}J_n$$

**3.d)** $|(-1)^{n+1}J_n| = J_n \to 0$ d'après 1.c). Les sommes partielles tendent donc vers $J_0$ : la série **converge** et
$$\sum_{n=1}^{+\infty}(-1)^{n-1}I_n=J_0=\ln2-\frac12$$

**3.e)** On ajoute le terme $(-1)^{k-1}I_k$ à chaque tour. En Scilab :
```
n=input('Donner n : ')
I=log(2)
S=0
for k=1:n
    I=1/k-I
    S=S+(-1)^(k-1)*I
end
disp(S)
```
En Python :
```
from math import log
n = int(input("Donner n : "))
I = log(2)
S = 0
for k in range(1, n + 1):
    I = 1/k - I
    S = S + (-1)**(k - 1) * I
print(S)
```

## EXERCICE 3

### Partie I : puissances de $A$

**1.a)** On effectue le produit ligne par colonne. Première ligne : $1+2+0 = 3$, $1-1+0 = 0$, $1-1+0 = 0$. Deuxième ligne : $1+0-1 = 0$, $1+0+2 = 3$, $1+0-1 = 0$. Troisième ligne : $1-2+1 = 0$, $1+1-2 = 0$, $1+1+1 = 3$. Donc **$PQ = 3I$**.

**1.b)** $P\times\left(\dfrac13Q\right) = I$ : $P$ est inversible et
$$P^{-1}=\frac13Q=\frac13\begin{pmatrix}1&1&1\\2&-1&-1\\-1&2&-1\end{pmatrix}$$

**2.a)** $(x, y, z) \in F$ équivaut à $z = -x - y$, donc $(x, y, z) = x(1, 0, -1) + y(0, 1, -1)$. Ainsi $F = \mathrm{Vect}(f_2, f_3)$ avec **$f_2 = (1, 0, -1)$ et $f_3 = (0, 1, -1)$**, soit $a = 0$, $b = -1$, $c = 0$, $d = -1$. (Ce choix n'est pas unique, mais c'est celui qui redonne les colonnes de $P$.)

**2.b)** Les colonnes de $P$ sont exactement $f_1$, $f_2$ et $f_3$. $P$ étant inversible, $(f_1, f_2, f_3)$ est une **base** de $\mathbb{R}^3$.

**3.a)** $A^2=\dfrac1{25}\begin{pmatrix}11&7&7\\7&11&7\\7&7&11\end{pmatrix}$. Sur la diagonale : $\dfrac{11}{25} - \dfrac75\times\dfrac35 + \dfrac25 = \dfrac{11-21+10}{25} = 0$. Hors de la diagonale : $\dfrac7{25} - \dfrac75\times\dfrac15 = 0$. Donc $A^2 - \dfrac75A + \dfrac25I = O$.

**3.b)** On écrit $\dfrac75A - A^2 = \dfrac25I$, soit $A\left(\dfrac72I - \dfrac52A\right) = I$. $A$ est **inversible** et
$$A^{-1}=\frac72I-\frac52A=\frac12\begin{pmatrix}4&-1&-1\\-1&4&-1\\-1&-1&4\end{pmatrix}$$

**3.c)** D'après 3.a), le polynôme $X^2 - \dfrac75X + \dfrac25$ est annulateur de $A$ : **$\gamma = -\dfrac75$ et $\delta = \dfrac25$**.

**3.d)** Les valeurs propres éventuelles sont parmi les racines du polynôme annulateur. $\Delta = \dfrac{49}{25} - \dfrac85 = \dfrac9{25}$, donc les racines sont $\dfrac{7/5\pm3/5}2$ : **$\alpha = 1$ et $\beta = \dfrac25$**.

**3.e)** $A\begin{pmatrix}1\\1\\1\end{pmatrix}=\dfrac15\begin{pmatrix}5\\5\\5\end{pmatrix}=1\begin{pmatrix}1\\1\\1\end{pmatrix}$ ; $A\begin{pmatrix}1\\0\\-1\end{pmatrix}=\dfrac15\begin{pmatrix}2\\0\\-2\end{pmatrix}=\dfrac25\begin{pmatrix}1\\0\\-1\end{pmatrix}$ ; $A\begin{pmatrix}0\\1\\-1\end{pmatrix}=\dfrac15\begin{pmatrix}0\\2\\-2\end{pmatrix}=\dfrac25\begin{pmatrix}0\\1\\-1\end{pmatrix}$.

**3.f)** Il existe des vecteurs **non nuls** tels que $AX = \alpha X$ et $AX = \beta X$ : $\alpha = 1$ et $\beta = \dfrac25$ sont donc bien des **valeurs propres** de $A$. Ce sont les seules, car une valeur propre est racine du polynôme annulateur.

**4.a)** Les égalités de 3.e) se lisent colonne par colonne : $AP = PD$. En multipliant à droite par $P^{-1}$, $A = PDP^{-1}$, avec $D=\begin{pmatrix}1&0&0\\0&\frac25&0\\0&0&\frac25\end{pmatrix}$.

**4.b)** Par récurrence. Au rang 0, $PD^0P^{-1} = PP^{-1} = I = A^0$. Si $A^n = PD^nP^{-1}$, alors $A^{n+1} = PD^nP^{-1}PDP^{-1} = PD^{n+1}P^{-1}$.

**5.** Posons $r = \left(\dfrac25\right)^n$. Alors $PD^n=\begin{pmatrix}1&r&0\\1&0&r\\1&-r&-r\end{pmatrix}$. On multiplie par $P^{-1} = \dfrac13Q$ :
$$A^n=\frac13\begin{pmatrix}1+2r&1-r&1-r\\1-r&1+2r&1-r\\1-2r+r&1+r-2r&1+r+r\end{pmatrix}=\frac13\begin{pmatrix}1+2r&1-r&1-r\\1-r&1+2r&1-r\\1-r&1-r&1+2r\end{pmatrix}$$
**Contrôle** : pour $n = 0$, $r = 1$ et on trouve $I$ ; pour $n = 1$, $\dfrac13\left(1+\dfrac45\right) = \dfrac35$ et $\dfrac13\left(1-\dfrac25\right) = \dfrac15$, les coefficients de $A$.

### Partie II : le mobile

**1.a)** $(A_n, B_n, C_n)$ est un système complet d'évènements. Le mobile reste sur place avec la probabilité $\dfrac35$ ; il va vers chacune des deux autres positions avec la probabilité $\dfrac12\times\dfrac25 = \dfrac15$. La formule des probabilités totales donne
$$a_{n+1}=P_{A_n}(A_{n+1})\,a_n+P_{B_n}(A_{n+1})\,b_n+P_{C_n}(A_{n+1})\,c_n=\frac35a_n+\frac15b_n+\frac15c_n$$

**1.b)** De même, $b_{n+1}=\dfrac15a_n+\dfrac35b_n+\dfrac15c_n$.

**1.c)** De même, $c_{n+1}=\dfrac15a_n+\dfrac15b_n+\dfrac35c_n$.

**2.** On reconnaît la matrice $A$ : $\begin{pmatrix}a_{n+1}\\b_{n+1}\\c_{n+1}\end{pmatrix}=A\begin{pmatrix}a_n\\b_n\\c_n\end{pmatrix}$.

**3.** Il faut 15 multiplications par $A$. En Scilab :
```
A=(1/5)*[3,1,1;1,3,1;1,1,3]
U=[1/2;1/3;1/6]
for i=1:15
    U=A*U
end
disp(U)
```
En Python :
```
import numpy as np
A = np.array([[3, 1, 1], [1, 3, 1], [1, 1, 3]]) / 5
U = np.array([1/2, 1/3, 1/6])
for i in range(15):
    U = A @ U
print(U)
```

**4.** Par récurrence, $\begin{pmatrix}a_n\\b_n\\c_n\end{pmatrix}=A^n\begin{pmatrix}1/2\\1/3\\1/6\end{pmatrix}$. Comme $a_0 + b_0 + c_0 = 1$, la première ligne donne $a_n = \dfrac13\big[(1-r)\times1 + 3r\,a_0\big] = \dfrac13 + r\left(a_0-\dfrac13\right)$, et de même pour $b_n$ et $c_n$ :
$$a_n=\frac13+\frac16\left(\frac25\right)^n,\qquad b_n=\frac13,\qquad c_n=\frac13-\frac16\left(\frac25\right)^n$$
**Contrôle** : la somme vaut 1, et $n = 0$ redonne $\dfrac12$, $\dfrac13$, $\dfrac16$.

**5.** Comme $-1 < \dfrac25 < 1$, $\left(\dfrac25\right)^n \to 0$ : **les trois limites valent $\dfrac13$**. Après un grand nombre de déplacements, le mobile a la même chance d'être en $A$, en $B$ ou en $C$, quelle que soit sa position de départ.

## EXERCICE 4

**1.a)** Une ampoule vient de $A$ ou de $B$ : $(A, B)$ est un système complet d'évènements. $P(D) = P(A)P_A(D) + P(B)P_B(D) = 0{,}4\times0{,}05 + 0{,}6\times0{,}1 = 0{,}02 + 0{,}06 = $ **$0{,}08$**.

**1.b)** $P(D\cap A) = P(A)P_A(D) = 0{,}4\times0{,}05 = $ **$0{,}02$**.

**1.c)** Par la formule de Bayes, $P_D(A) = \dfrac{P(D\cap A)}{P(D)} = \dfrac{0{,}02}{0{,}08} = $ **$\dfrac14$**.

**2.a)** $P(X = k) = e^{-10}\dfrac{10^k}{k!}$. Pour une loi de Poisson, l'espérance et la variance sont égales au paramètre : **$E(X) = V(X) = 10$**.

**2.b)** i) Si $k > n$, il ne peut pas y avoir plus d'ampoules défectueuses que d'ampoules produites : $P(Y = k\,|\,X = n) = 0$.

ii) Si $k \leq n$, $Y$ compte les ampoules défectueuses parmi $n$ ampoules, chacune étant défectueuse avec la probabilité $0{,}05$, indépendamment des autres. Sachant $(X = n)$, $Y$ suit la loi $\mathcal{B}(n\,;\,0{,}05)$ :
$$P(Y=k\,|\,X=n)=\binom nk(0{,}05)^k(0{,}95)^{n-k}$$

**2.c)** Avec le système complet $(X = j)_{j\in\mathbb{N}}$, les termes $j < k$ sont nuls :
$$P(Y=k)=\sum_{j=k}^{+\infty}\binom jk(0{,}05)^k(0{,}95)^{j-k}\,e^{-10}\frac{10^j}{j!}$$
On simplifie $\dbinom jk\dfrac1{j!} = \dfrac1{k!(j-k)!}$, on écrit $10^j = 10^k\times10^{j-k}$ et on pose $i = j - k$ :
$$P(Y=k)=e^{-10}\frac{(0{,}05\times10)^k}{k!}\sum_{i=0}^{+\infty}\frac{(0{,}95\times10)^i}{i!}=e^{-10}\,\frac{(0{,}5)^k}{k!}\,e^{9{,}5}=e^{-0{,}5}\,\frac{(0{,}5)^k}{k!}$$
$Y$ suit la **loi de Poisson de paramètre $\beta = 0{,}5$**. En moyenne, la machine $A$ produit une ampoule défectueuse toutes les deux heures.

**2.d)** D'après 2.c), il suffit de simuler une loi de Poisson de paramètre $0{,}5$. En Scilab :
```
Y=grand(1,1000,'poi',0.5)
disp(Y)
```
En Python :
```
import numpy as np
Y = np.random.poisson(0.5, 1000)
print(Y)
```

## Ce que le jury attend

- **Exercice 1** : distinguer les cas $y < 0$ et $y \geq 0$ pour $F_Y$, et voir que $Z_1 + Z_4 = X_1 + X_2$, ce qui évite tout calcul de loi.
- **Exercice 2** : partir des égalités entre fonctions ($g_n + g_{n+1}$, $h_{k-1} + h_k$) avant d'intégrer, et justifier la convergence par comparaison.
- **Exercice 3** : expliquer pourquoi les racines du polynôme annulateur ne sont que des valeurs propres possibles tant qu'on n'a pas trouvé de vecteurs propres.
- **Exercice 4** : nommer le système complet d'évènements à chaque probabilité totale, et reconnaître la série exponentielle.
