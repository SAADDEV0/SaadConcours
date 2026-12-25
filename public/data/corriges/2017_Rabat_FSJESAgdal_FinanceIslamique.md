> Quatre exercices en une heure : comptez 15 minutes chacun. L'exercice 1 est du cours pur ; commencez par lui pour sécuriser des points.

## Exercice n° 1 : statistique descriptive

### a) Variance d'une somme et d'une différence

$$V(X+Y) = V(X) + V(Y) + 2\,Cov(X,Y)$$

$$V(X-Y) = V(X) + V(Y) - 2\,Cov(X,Y)$$

**Démonstration de la première formule.** L'écart à la moyenne de $X+Y$ vaut $(X-\bar{X}) + (Y-\bar{Y})$. En l'élevant au carré puis en prenant la moyenne, on obtient les deux variances et le double produit $2\,Cov(X,Y)$.

**Piège :** $V(X-Y)$ n'est pas égale à $V(X) - V(Y)$. Si la covariance est nulle, on a $V(X+Y) = V(X-Y) = V(X) + V(Y)$.

### b) Covariance

C'est la moyenne des produits des écarts à la moyenne :

$$Cov(X,Y) = \frac{1}{n}\sum_{i=1}^{n}(x_i - \bar{x})(y_i - \bar{y}) = \frac{1}{n}\sum_{i=1}^{n}x_i y_i - \bar{x}\,\bar{y}$$

Positive, elle indique que X et Y varient dans le même sens ; négative, en sens contraire.

### c) Indépendance dans un tableau de contingence

X et Y sont indépendantes si, **pour toutes les cases** du tableau, l'effectif est égal au produit des marges divisé par l'effectif total :

$$n_{ij} = \frac{n_{i\cdot}\times n_{\cdot j}}{n} \quad\Longleftrightarrow\quad f_{ij} = f_{i\cdot}\times f_{\cdot j}$$

Autrement dit, les distributions conditionnelles sont toutes identiques à la distribution marginale. Une **seule** case qui ne vérifie pas l'égalité suffit à prouver la dépendance.

Pour un échantillon, on calcule $\chi^2 = \sum\sum \frac{(n_{ij} - n^*_{ij})^2}{n^*_{ij}}$, où $n^*_{ij}$ est l'effectif théorique. Il est nul en cas d'indépendance parfaite.

**Piège :** une covariance nulle ne prouve pas l'indépendance ; elle montre seulement l'absence de lien *linéaire*.

### d) Coefficient de corrélation linéaire

$$r = \frac{Cov(X,Y)}{\sigma_X\,\sigma_Y}, \qquad -1 \le r \le 1$$

Plus $|r|$ est proche de 1, plus le lien linéaire est fort. Le signe donne le sens de la relation.

### e) Estimateurs des moindres carrés ordinaires

On minimise $\sum (y_i - a x_i - b)^2$, ce qui donne :

$$a = \frac{Cov(X,Y)}{V(X)} = \frac{\sum (x_i-\bar{x})(y_i-\bar{y})}{\sum (x_i-\bar{x})^2}, \qquad b = \bar{y} - a\,\bar{x}$$

La droite passe donc toujours par le point moyen $(\bar{x}, \bar{y})$.

## Exercice n° 2 : loi de Poisson

**Démarche.** Les arrivées sont aléatoires, indépendantes et de taux constant. Le nombre X d'arrivées par minute suit une loi de Poisson de paramètre $\lambda = 10$ :

$$P(X = k) = e^{-\lambda}\,\frac{\lambda^k}{k!}$$

### a) Aucune arrivée en une minute

$$P(X=0) = e^{-10} \approx \mathbf{0{,}0000454}$$

L'événement est presque impossible.

### b) Au plus trois arrivées en une minute

$$P(X \le 3) = e^{-10}\left(1 + 10 + \frac{10^2}{2!} + \frac{10^3}{3!}\right) = e^{-10}\,(1 + 10 + 50 + 166{,}67)$$

$$P(X \le 3) = 227{,}67 \times e^{-10} \approx \mathbf{0{,}0103}$$

Soit environ **1 %**.

### c) Aucune arrivée en 15 secondes

15 secondes représentent un quart de minute : le paramètre devient $\lambda' = 10 \times \frac{15}{60} = 2{,}5$.

$$P(Y=0) = e^{-2{,}5} \approx \mathbf{0{,}0821}$$

### d) Au moins une arrivée en 15 secondes

On passe par l'événement contraire :

$$P(Y \ge 1) = 1 - P(Y=0) = 1 - 0{,}0821 = \mathbf{0{,}9179}$$

**Piège :** garder $\lambda = 10$ aux questions c et d. Le paramètre doit toujours correspondre à la durée étudiée.

## Exercice n° 3 : loi continue

### a) Nom de la loi

X suit la **loi uniforme continue sur l'intervalle [0 ; 6]**, notée $U(0\,;6)$ : la densité est constante, donc deux intervalles de même longueur ont la même probabilité.

### b) Vérification de la densité

Deux conditions sont nécessaires :

- $f(x) \ge 0$ pour tout $x$ : vrai, car $f$ vaut 0 ou $\frac{1}{6}$ ;
- l'aire totale vaut 1 : $\displaystyle\int_{0}^{6}\frac{1}{6}\,dx = \left[\frac{x}{6}\right]_0^6 = 1$.

**Oui, $f$ est bien une densité de probabilité.**

### c) Fonction de répartition

$$F(x) = \int_{-\infty}^{x} f(t)\,dt = \begin{cases} 0, & \text{si } x < 0 \\ \dfrac{x}{6}, & \text{si } 0 \le x \le 6 \\ 1, & \text{si } x > 6 \end{cases}$$

Exemple : $P(X \le 2) = F(2) = \frac{1}{3}$.

### d) Espérance et dispersion

$$E(X) = \int_0^6 \frac{x}{6}\,dx = \left[\frac{x^2}{12}\right]_0^6 = \mathbf{3}$$

$$E(X^2) = \int_0^6 \frac{x^2}{6}\,dx = \left[\frac{x^3}{18}\right]_0^6 = 12$$

$$V(X) = E(X^2) - [E(X)]^2 = 12 - 9 = \mathbf{3}, \qquad \sigma = \sqrt{3} \approx \mathbf{1{,}73}$$

**Vérification par les formules de cours :** $E(X) = \frac{0+6}{2} = 3$ et $V(X) = \frac{(6-0)^2}{12} = 3$.

## Exercice n° 4 : échantillonnage et estimation

### a) Quasi-variance

La variance empirique $S^2$ divise par $n$ et sous-estime en moyenne la variance de la population. On la corrige en divisant par $n-1$ :

$$S_c^2 = \frac{n}{n-1}\,S^2 = \frac{88}{87}\times 2427 \approx \mathbf{2454{,}90}$$

La quasi-variance est toujours légèrement supérieure à la variance empirique. C'est un moyen simple de contrôler votre calcul.

### b) Taille de l'échantillon

L'écart type est connu et la population est normale. La marge d'erreur est :

$$e = Z_{1-\alpha/2}\times\frac{\sigma}{\sqrt{n}}$$

Avec $\alpha = 2\,\%$, on a $1 - \frac{\alpha}{2} = 0{,}99$ : le bon quantile est $Z_{0,99} = 2{,}3263$.

$$2{,}3263 \times \frac{15}{\sqrt{n}} < 5 \;\Longleftrightarrow\; \sqrt{n} > \frac{2{,}3263 \times 15}{5} = 6{,}9789 \;\Longleftrightarrow\; n > 48{,}70$$

**Il faut un échantillon d'au moins 49 observations.**

**Pièges :**

- $Z_{0,975} = 1{,}96$ correspond à un niveau de 95 %, pas de 98 %. Il donnerait $n = 35$, réponse fausse.
- On arrondit toujours à l'entier **supérieur** : avec 48, la marge dépasserait encore 5.

## Pour continuer

Le même master a donné d'autres épreuves corrigées sur le site : [Finance islamique 2018](/concours/2018_Rabat_FSJESAgdal_FinanceIslamique) et [Finance islamique 2023](/concours/2023_Rabat_FSJESAgdal_FinanceIslamique).
