// Mathématiques — 2ème Bac Sciences Économiques et SGC (semestre 2).
const md = String.raw;

export default {
  "fonctions-exponentielles": {
    cours: md`
## Introduction

Une rumeur part d'un lycée de Khouribga. Chaque élève qui la connaît la raconte à deux autres dans l'heure. Une personne, puis trois, neuf, vingt-sept… Après dix heures : plus de cinquante-neuf mille. Au début, il ne se passe presque rien ; ensuite, tout s'emballe. C'est la signature d'une croissance **exponentielle**.

La fonction exponentielle est la réciproque du logarithme. Si vous connaissez $\ln$, vous savez déjà la moitié de ce chapitre.

## I. Définition

> La fonction **exponentielle**, notée $x \mapsto e^x$, est la **réciproque** de $\ln$ :
> $$y = e^x \iff x = \ln y \quad (y > 0)$$

Quatre conséquences :

- $e^x$ existe pour **tout** réel $x$ ;
- $e^x > 0$, **toujours** ;
- $e^0 = 1$ et $e^1 = e$ ;
- $\ln(e^x) = x$ pour tout $x$, et $e^{\ln x} = x$ pour $x > 0$.

| $x$ | $-3$ | $-1$ | $0$ | $1$ | $2$ | $5$ |
|---|---|---|---|---|---|---|
| $e^x$ | $0{,}05$ | $0{,}37$ | $1$ | $2{,}72$ | $7{,}39$ | $148{,}4$ |

Les courbes de $\ln$ et de $\exp$ sont **symétriques** par rapport à la droite $y = x$ : le point $(0 ; 1)$ de l'une correspond au point $(1 ; 0)$ de l'autre.

## II. Règles de calcul

$$e^{a + b} = e^a \times e^b \qquad e^{a - b} = \frac{e^a}{e^b} \qquad e^{-a} = \frac{1}{e^a} \qquad (e^a)^n = e^{na}$$

Les sommes placées en exposant deviennent des **produits**. Comme pour $\ln$, il n'y a pas de formule pour $e^a + e^b$.

**Exemple.** $\frac{e^{3x} \times e^{2}}{e^{x}} = e^{3x + 2 - x} = e^{2x + 2}$.

## III. Équations et inéquations

$$e^a = e^b \iff a = b \qquad e^a < e^b \iff a < b$$

$$e^x = k \iff x = \ln k \quad (k > 0)$$

Si $k \leq 0$, l'équation $e^x = k$ n'a **aucune** solution, puisque l'exponentielle est strictement positive.

**Le changement de variable $X = e^x$.** Résolvons $e^{2x} + e^x - 6 = 0$. Comme $e^{2x} = (e^x)^2$, on obtient $X^2 + X - 6 = 0$, dont les solutions sont $2$ et $-3$. $e^x = 2$ donne $x = \ln 2$ ; $e^x = -3$ est impossible. Donc $S = \{\ln 2\}$. Écrivez explicitement pourquoi vous écartez $-3$ : ce mot de justification est noté.

## IV. Limites

$$\lim_{x \to -\infty} e^x = 0 \qquad \lim_{x \to +\infty} e^x = +\infty$$

$$\lim_{x \to +\infty} \frac{e^x}{x} = +\infty \qquad \lim_{x \to -\infty} x e^x = 0 \qquad \lim_{x \to 0} \frac{e^x - 1}{x} = 1$$

**Face à une puissance de $x$, l'exponentielle gagne toujours.** On en déduit aussi $\lim_{x \to +\infty} \frac{x}{e^x} = 0$, très utilisée dans les sujets.

**Composer.** Pour $\lim_{x \to 0^+} e^{1/x}$, on procède en deux temps : $\frac{1}{x} \to +\infty$, puis $e^X \to +\infty$. La limite est $+\infty$. En $0^-$, $\frac{1}{x} \to -\infty$, donc la limite est $0$.

**Lever une indétermination.** $f(x) = e^x - x$ en $+\infty$ donne $\infty - \infty$. On factorise par le plus fort : $f(x) = e^x\left(1 - \frac{x}{e^x}\right) \to +\infty$.

## V. Dérivée

$$(e^x)' = e^x \qquad (e^u)' = u' e^u$$

L'exponentielle est sa propre dérivée : elle croît d'autant plus vite qu'elle est déjà grande.

- $f(x) = e^{3x - 1}$ : $f'(x) = 3e^{3x - 1}$.
- $f(x) = x e^{-x}$ : $f'(x) = e^{-x} - x e^{-x} = (1 - x)e^{-x}$.
- $f(x) = \frac{e^x}{x}$ : $f'(x) = \frac{x e^x - e^x}{x^2} = \frac{(x - 1)e^x}{x^2}$.

**Réflexe** : factorisez par l'exponentielle. Elle est positive ; le signe de $f'$ est celui de l'autre facteur.

## VI. Une étude de type national

Soit $f(x) = (2 - x)e^x$ sur $\mathbb{R}$.

**1. Limite en $-\infty$.** $f(x) = 2e^x - x e^x$. Les deux termes tendent vers $0$, donc $f(x) \to 0$ : la droite $y = 0$ est asymptote **horizontale** en $-\infty$.

**2. Limite en $+\infty$.** $2 - x \to -\infty$ et $e^x \to +\infty$ : $f(x) \to -\infty$. De plus $\frac{f(x)}{x} = \left(\frac{2}{x} - 1\right)e^x \to -\infty$ : branche parabolique de direction l'axe des **ordonnées**.

**3. Dérivée.** $f'(x) = -e^x + (2 - x)e^x = (1 - x)e^x$. Elle a le signe de $1 - x$.

**4. Variations.** $f$ croît sur $]-\infty ; 1]$, décroît sur $[1 ; +\infty[$ ; maximum $f(1) = e$.

**5. Dérivée seconde.** $f''(x) = -e^x + (1 - x)e^x = -x e^x$. Elle s'annule en $0$ en changeant de signe : le point $I(0 ; 2)$ est un point d'**inflexion**.

**6. Tangente en $I$.** $f'(0) = 1$, donc $y = x + 2$.

**7. Intersection avec l'axe des abscisses.** $f(x) = 0 \iff 2 - x = 0 \iff x = 2$.

Avec l'asymptote, le maximum, le point d'inflexion et le zéro, la courbe se trace en cinq minutes.

## VII. Les exponentielles de base $a$

Pour $a > 0$ : $a^x = e^{x\ln a}$, de dérivée $(\ln a)\,a^x$. Si $a > 1$, la fonction est croissante ; si $0 < a < 1$, elle est décroissante. Une population qui augmente de 3 % par an suit $P(t) = P_0 \times 1{,}03^t = P_0\,e^{t\ln 1{,}03}$.

## VIII. Application : la valeur d'un camion

La valeur d'un camion, en DH, est modélisée par $V(t) = 120\,000\,e^{-0{,}2t}$, où $t$ est en années.

- **Prix d'achat** : $V(0) = 120\,000$ DH.
- **Après cinq ans** : $V(5) = 120\,000\,e^{-1} \approx 44\,146$ DH.
- **Quand perd-il la moitié de sa valeur ?** $e^{-0{,}2t} = \frac{1}{2} \iff t = \frac{\ln 2}{0{,}2} \approx 3{,}5$ ans.
- **Vitesse de la baisse** : $V'(t) = -24\,000\,e^{-0{,}2t}$. À l'achat, le camion perd 24 000 DH par an ; cinq ans plus tard, environ 8 829 DH par an.

La baisse est rapide au début et lente ensuite, exactement comme sur le marché de l'occasion.

## IX. Vérifier sans refaire le calcul

Trois contrôles prennent une minute.

1. **Le signe.** Une exponentielle seule n'est jamais négative ni nulle.
2. **Une valeur.** Remplacez $x$ par $0$ dans la fonction et dans la dérivée : $e^0 = 1$ rend le calcul immédiat.
3. **Les flèches.** La limite en $-\infty$, le maximum et la limite en $+\infty$ doivent s'enchaîner logiquement dans le tableau.

L'erreur la plus coûteuse reste d'oublier $u'$ : la dérivée de $e^{-x}$ est $-e^{-x}$, et non $e^{-x}$.

## X. Exponentielle et suite géométrique : deux visages d'une même croissance

Une suite géométrique avance par **bonds** : une valeur par an, par exemple. L'exponentielle remplit tous les instants entre deux bonds. Reprenons le placement à 6 % du chapitre sur le logarithme.

| Durée $t$ (années) | $1{,}06^t$ | $e^{0{,}06t}$ |
|---|---|---|
| 1 | 1,0600 | 1,0618 |
| 5 | 1,3382 | 1,3499 |
| 10 | 1,7908 | 1,8221 |

Les deux colonnes sont proches sans être égales, parce que $e^{0{,}06}$ est un peu plus grand que $1{,}06$. L'écriture exacte est $1{,}06^t = e^{t\ln 1{,}06}$, avec $\ln 1{,}06 \approx 0{,}0583$. Dans un exercice, ne remplacez donc jamais « 6 % par an » par $e^{0{,}06t}$, sauf si l'énoncé le propose.

## XI. Position de la courbe par rapport à ses tangentes

La dérivée seconde de $e^x$ est $e^x$, toujours positive : la courbe est **convexe** et reste au-dessus de toutes ses tangentes. En $0$, la tangente a pour équation $y = x + 1$. On obtient donc, pour tout réel $x$ :

$$e^x \geq x + 1$$

Une question classique demande de le prouver autrement. On étudie $g(x) = e^x - x - 1$. Sa dérivée $g'(x) = e^x - 1$ est négative avant $0$ et positive après ; $g$ a donc un minimum en $0$, égal à $0$. Ainsi $g(x) \geq 0$. Cette technique, étudier la **différence** pour comparer deux fonctions, fonctionne dans tous les chapitres d'analyse.
`,
    exercices: md`
### Exercice 1 — Équations

Résolvez dans $\mathbb{R}$ :

1. $e^{2x - 1} = e^{x + 3}$
2. $e^{2x} - 3e^x + 2 = 0$ (poser $X = e^x$)
3. $e^x > 5$

<details><summary>Voir le corrigé</summary>

1. $2x - 1 = x + 3 \iff x = 4$ : $S = \{4\}$.
2. $X^2 - 3X + 2 = 0 \iff (X - 1)(X - 2) = 0 \iff X = 1$ ou $X = 2$. Donc $e^x = 1 \iff x = 0$ et $e^x = 2 \iff x = \ln 2$ : $S = \{0 ; \ln 2\}$.
3. $x > \ln 5$ : $S = ]\ln 5 ; +\infty[$.

</details>

### Exercice 2 — Étude de fonction (type examen)

Soit $f(x) = (x - 1)e^x$ sur $\mathbb{R}$.

1. Calculez $\lim_{x \to -\infty} f(x)$ et $\lim_{x \to +\infty} f(x)$.
2. Calculez $f'(x)$ et dressez le tableau de variations.
3. Donnez l'équation de la tangente au point d'abscisse 1.

<details><summary>Voir le corrigé</summary>

1. En $-\infty$ : $f(x) = xe^x - e^x$ ; $\lim xe^x = 0$ et $\lim e^x = 0$, donc $\lim f(x) = 0$ (asymptote horizontale $y = 0$).
   En $+\infty$ : $(x - 1) \to +\infty$ et $e^x \to +\infty$, donc $\lim f(x) = +\infty$.
2. $f'(x) = 1 \times e^x + (x - 1)e^x = x e^x$ ; du signe de $x$ (car $e^x > 0$) : décroissante sur $]-\infty ; 0]$, croissante sur $[0 ; +\infty[$. Minimum : $f(0) = -1$.
3. $f(1) = 0$ et $f'(1) = e$ : $y = e(x - 1)$.

</details>

### Exercice 3 — Dérivées

Dérivez : 1) $g(x) = e^{x^2 + 1}$ ; 2) $h(x) = \frac{e^x}{x}$ sur $]0 ; +\infty[$.

<details><summary>Voir le corrigé</summary>

1. $g'(x) = 2x e^{x^2 + 1}$.
2. $h'(x) = \frac{e^x \times x - e^x \times 1}{x^2} = \frac{(x - 1)e^x}{x^2}$.

</details>

### Exercice 4 — Simplifier et résoudre

1. Simplifiez $A = \frac{e^{2x + 1}}{e^{x - 2}}$ et $B = e^{2\ln 3} + \ln(e^{-4})$.
2. Résolvez $e^{x + 2} \leq 1$ et $2e^x - 10 = 0$.

<details><summary>Voir le corrigé</summary>

1. $A = e^{2x + 1 - x + 2} = e^{x + 3}$. $B = e^{\ln 9} - 4 = 9 - 4 = 5$.
2. $e^{x + 2} \leq e^0 \iff x \leq -2$ : $S = ]-\infty ; -2]$. $e^x = 5 \iff x = \ln 5$ : $S = \{\ln 5\}$.

</details>

### Exercice 5 — Lancement d'une application

Le nombre d'utilisateurs d'une application, en milliers, est $N(t) = 50 - 40e^{-0{,}5t}$, $t$ étant en mois.

1. Calculez $N(0)$ et la limite de $N$ en $+\infty$. Interprétez.
2. Montrez que $N$ est croissante.
3. Quand l'application atteint-elle 40 000 utilisateurs ?

<details><summary>Voir le corrigé</summary>

1. $N(0) = 10$ : dix mille utilisateurs au départ. $e^{-0{,}5t} \to 0$, donc $N(t) \to 50$ : le nombre s'approche de cinquante mille sans les dépasser.
2. $N'(t) = 20e^{-0{,}5t} > 0$ : $N$ est strictement croissante.
3. $50 - 40e^{-0{,}5t} = 40 \iff e^{-0{,}5t} = \frac{1}{4} \iff t = 2\ln 4 \approx 2{,}77$ : au cours du **troisième mois**.

</details>

### Exercice 6 — Type examen : fonction avec un quotient

Soit $f(x) = x + 1 + x e^{-x}$ sur $\mathbb{R}$.

1. Calculez $\lim_{x \to +\infty} f(x)$ et montrez que $y = x + 1$ est asymptote en $+\infty$.
2. Calculez $\lim_{x \to -\infty} f(x)$.
3. Montrez que $f'(x) = 1 + (1 - x)e^{-x}$ et que $f''(x) = (x - 2)e^{-x}$.
4. Déduisez-en que $f'(x) > 0$ pour tout $x$.
5. Étudiez la position de la courbe par rapport à $y = x + 1$.

<details><summary>Voir le corrigé</summary>

1. $x e^{-x} = \frac{x}{e^x} \to 0$, donc $f(x) \to +\infty$ et $f(x) - (x + 1) \to 0$ : asymptote oblique.
2. En $-\infty$ : $e^{-x} \to +\infty$, donc $x e^{-x} \to -\infty$ et $f(x) \to -\infty$.
3. $(x e^{-x})' = e^{-x} - x e^{-x} = (1 - x)e^{-x}$, d'où $f'$. Puis $f''(x) = -e^{-x} - (1 - x)e^{-x} = (x - 2)e^{-x}$.
4. $f''$ est négative avant $2$ et positive après : $f'$ admet en $2$ un minimum, $f'(2) = 1 - e^{-2} \approx 0{,}86 > 0$. Donc $f'(x) > 0$ partout et $f$ est strictement croissante.
5. $f(x) - (x + 1) = x e^{-x}$ a le signe de $x$ : courbe au-dessous de la droite si $x < 0$, au-dessus si $x > 0$, intersection au point $(0 ; 1)$.

</details>
`,
    resume: md`
## L'essentiel — Fonctions exponentielles

- **Réciproque de $\ln$** : $y = e^x \iff x = \ln y$.
- $e^x > 0$ pour tout $x$ ; $e^0 = 1$ ; strictement croissante.
- **Calcul** : $e^{a+b} = e^a e^b$ ; $e^{-a} = \frac{1}{e^a}$ ; $(e^a)^n = e^{na}$.
- **Équations** : $e^x = k \iff x = \ln k$ si $k > 0$ ; aucune solution sinon.
- **Changement de variable** : $X = e^x$, avec $X > 0$.
- **Limites** : $0$ en $-\infty$, $+\infty$ en $+\infty$.
- **Croissances comparées** : $\frac{e^x}{x} \to +\infty$ en $+\infty$ ; $x e^x \to 0$ en $-\infty$.
- **Dérivée** : $(e^u)' = u'e^u$.
- **Signe de $f'$** : factoriser par l'exponentielle, qui est positive.
- $a^x = e^{x\ln a}$.
`,
    qcm: [
      { q: "e^x est :", choix: ["parfois négatif", "nul en 0", "toujours strictement positif", "défini pour x > 0 seulement"], bonne: 2, explication: "L'exponentielle ne s'annule jamais." },
      { q: "e^(ln 7) vaut :", choix: ["7", "ln 7", "e⁷", "1"], bonne: 0, explication: "Les deux fonctions sont réciproques." },
      { q: "e³ × e² est égal à :", choix: ["e⁶", "e", "2e⁵", "e⁵"], bonne: 3, explication: "On additionne les exposants." },
      { q: "L'équation e^x = −2 a :", choix: ["une solution, ln 2", "aucune solution", "une solution, −ln 2", "deux solutions"], bonne: 1, explication: "Une exponentielle est positive." },
      { q: "La dérivée de e^(5x) est :", choix: ["5e^(5x)", "e^(5x)", "5x e^(5x − 1)", "e⁵"], bonne: 0, explication: "u'e^u avec u = 5x." },
      { q: "La limite de e^x en −∞ est :", choix: ["−∞", "1", "0", "+∞"], bonne: 2, explication: "L'axe des abscisses est asymptote." },
      { q: "La limite de x/e^x en +∞ est :", choix: ["+∞", "0", "1", "e"], bonne: 1, explication: "L'exponentielle l'emporte." },
      { q: "e^x < e³ équivaut à :", choix: ["x > 3", "x < ln 3", "0 < x < 3", "x < 3"], bonne: 3, explication: "L'exponentielle est croissante." },
      { q: "La dérivée de x e^x est :", choix: ["(x + 1)e^x", "e^x", "x e^x", "(x − 1)e^x"], bonne: 0, explication: "Produit : e^x + x e^x." },
      { q: "Pour résoudre e^(2x) − 4e^x + 3 = 0, on pose :", choix: ["X = 2x", "X = ln x", "X = e^x", "X = x²"], bonne: 2, explication: "e^(2x) est le carré de e^x." },
      { q: "V(t) = 80 000 e^(−0,1t). V est divisée par 2 après environ :", choix: ["5 ans", "6,9 ans", "10 ans", "2 ans"], bonne: 1, explication: "t = ln 2 / 0,1." },
      { q: "f(x) = e^(−x). Alors f est :", choix: ["croissante", "constante", "négative", "décroissante"], bonne: 3, explication: "f'(x) = −e^(−x), négative." },
    ],
  },

  "fonctions-primitives": {
    cours: md`
## Introduction

Dériver, c'est partir d'une route et calculer la vitesse à chaque instant. Chercher une **primitive**, c'est faire le chemin inverse : le compteur indique la vitesse, et l'on veut retrouver la distance parcourue. Pour y arriver exactement, il manque une information : d'où est-on **parti** ? Cette information, c'est la fameuse constante $C$.

Ce chapitre est court, mais tout le calcul intégral repose dessus. Une seule compétence compte : **reconnaître des formes**.

## I. Définition

> $F$ est une **primitive** de $f$ sur un intervalle $I$ si $F$ est dérivable sur $I$ et si $F'(x) = f(x)$ pour tout $x$ de $I$.

**Exemple.** $F(x) = x^3$ est une primitive de $f(x) = 3x^2$. Mais $x^3 + 5$ et $x^3 - 12$ aussi, puisque la dérivée d'une constante est nulle.

Trois résultats à connaître :

- toute fonction **continue** sur $I$ possède des primitives sur $I$ ;
- si $F$ en est une, toutes les autres s'écrivent $F(x) + C$, avec $C$ réel ;
- une seule vérifie une condition donnée, comme $F(1) = 4$.

### Montrer que F est une primitive de f

C'est la question la plus simple de l'examen, et elle n'exige aucune recherche : on **dérive** $F$ et l'on trouve $f$.

*Montrez que $F(x) = x\ln x - x$ est une primitive de $\ln$ sur $]0 ; +\infty[$.* On calcule $F'(x) = \ln x + x \times \frac{1}{x} - 1 = \ln x$. C'est terminé.

## II. Le tableau des primitives usuelles

On lit le tableau des dérivées **à l'envers**.

| $f(x)$ | Une primitive | Intervalle |
|---|---|---|
| $k$ | $kx$ | $\mathbb{R}$ |
| $x^n$, $n \geq 1$ | $\frac{x^{n+1}}{n + 1}$ | $\mathbb{R}$ |
| $\frac{1}{x^2}$ | $-\frac{1}{x}$ | $]0 ; +\infty[$ |
| $\frac{1}{x}$ | $\ln x$ | $]0 ; +\infty[$ |
| $\frac{1}{\sqrt{x}}$ | $2\sqrt{x}$ | $]0 ; +\infty[$ |
| $e^x$ | $e^x$ | $\mathbb{R}$ |

La règle de $x^n$ se dit en une phrase : on **ajoute** un à l'exposant, puis on **divise** par le nouvel exposant.

Les sommes et les constantes suivent le mouvement : une primitive de $6x^2 - \frac{4}{x} + 3e^x$ sur $]0 ; +\infty[$ est $2x^3 - 4\ln x + 3e^x$.

### Transformer avant de chercher

Il n'existe **pas** de règle pour la primitive d'un produit ou d'un quotient. Il faut donc réécrire.

- $f(x) = x(x + 3) = x^2 + 3x$ : on développe, puis $F(x) = \frac{x^3}{3} + \frac{3x^2}{2}$.
- $f(x) = \frac{x^2 + 5}{x} = x + \frac{5}{x}$ : on sépare la fraction, puis $F(x) = \frac{x^2}{2} + 5\ln x$.
- $f(x) = \frac{2x + 3}{x + 1} = 2 + \frac{1}{x + 1}$ : on fait apparaître le dénominateur au numérateur, puis $F(x) = 2x + \ln(x + 1)$ sur $]-1 ; +\infty[$.

## III. Les formes composées

| Forme | Une primitive |
|---|---|
| $u'\,u^n$ | $\frac{u^{n+1}}{n + 1}$ |
| $\frac{u'}{u}$, avec $u > 0$ | $\ln u$ |
| $\frac{u'}{u^2}$ | $-\frac{1}{u}$ |
| $\frac{u'}{\sqrt{u}}$ | $2\sqrt{u}$ |
| $u'\,e^u$ | $e^u$ |

Si $u < 0$ sur l'intervalle, une primitive de $\frac{u'}{u}$ est $\ln(-u)$.

### La méthode

1. Choisissez $u$ : ce qui se trouve sous la puissance, sous la racine, au dénominateur ou dans l'exposant.
2. Calculez $u'$.
3. Comparez avec ce qui reste. S'il manque un **nombre**, corrigez en multipliant et en divisant par lui.
4. Vérifiez en dérivant.

**Exemple 1.** $f(x) = x(x^2 + 1)^3$. On prend $u = x^2 + 1$, $u' = 2x$. On n'a que $x$, soit $\frac{1}{2}u'$. Donc $F(x) = \frac{1}{2} \times \frac{(x^2 + 1)^4}{4} = \frac{(x^2 + 1)^4}{8}$.

**Exemple 2.** $f(x) = \frac{e^x}{e^x + 2}$. $u = e^x + 2$, $u' = e^x$ : la forme est exacte. $F(x) = \ln(e^x + 2)$.

**Exemple 3.** $f(x) = \frac{\ln x}{x}$. On écrit $\frac{1}{x} \times \ln x$ : c'est $u'u$ avec $u = \ln x$. $F(x) = \frac{(\ln x)^2}{2}$.

**Exemple 4.** $f(x) = e^{-3x}$. $u = -3x$, $u' = -3$. $F(x) = -\frac{1}{3}e^{-3x}$.

> On peut corriger un **nombre**, jamais une **variable**. $\int e^{x^2}$ ne s'obtient pas en divisant par $2x$ : si le facteur $x$ manque, la forme $u'e^u$ n'est tout simplement pas là.

## IV. La primitive qui vérifie une condition

*Trouvez la primitive $F$ de $f(x) = 6x^2 - 4x + 1$ telle que $F(1) = 5$.*

1. Toutes les primitives : $F(x) = 2x^3 - 2x^2 + x + C$.
2. La condition : $F(1) = 2 - 2 + 1 + C = 5$, donc $C = 4$.
3. Conclusion : $F(x) = 2x^3 - 2x^2 + x + 4$.

Graphiquement, les courbes des primitives sont toutes « parallèles » : on passe de l'une à l'autre par un glissement vertical. La condition choisit celle qui passe par le point donné.

## V. Du coût marginal au coût total

Un fabricant de tapis de Taznakht sait que produire une unité de plus coûte environ $C'(x) = 3x^2 - 8x + 20$, en centaines de DH, quand il en a déjà fabriqué $x$ dizaines. Ses charges fixes sont de 15 centaines de DH. Quel est son coût total ?

$C$ est une primitive de $C'$ : $C(x) = x^3 - 4x^2 + 20x + K$. Quand $x = 0$, le coût est égal aux charges fixes : $C(0) = K = 15$. Donc :

$$C(x) = x^3 - 4x^2 + 20x + 15$$

Pour $x = 5$ : $C(5) = 125 - 100 + 100 + 15 = 140$, soit 14 000 DH. La constante d'intégration n'est pas un détail technique : ici, elle représente le loyer et l'assurance.

## VI. Un tableau pour s'entraîner à reconnaître

Cachez la colonne de droite et essayez de la retrouver.

| Fonction | Forme reconnue | Primitive |
|---|---|---|
| $(3x - 1)^5$ | $\frac{1}{3}u'u^5$ | $\frac{(3x - 1)^6}{18}$ |
| $\frac{4x}{x^2 + 7}$ | $2\frac{u'}{u}$ | $2\ln(x^2 + 7)$ |
| $\frac{3}{(x + 2)^2}$ | $3\frac{u'}{u^2}$ | $-\frac{3}{x + 2}$ |
| $\frac{x}{\sqrt{x^2 + 1}}$ | $\frac{1}{2}\frac{u'}{\sqrt{u}}$ | $\sqrt{x^2 + 1}$ |
| $2x\,e^{x^2 - 1}$ | $u'e^u$ | $e^{x^2 - 1}$ |
| $\frac{(\ln x)^3}{x}$ | $u'u^3$ | $\frac{(\ln x)^4}{4}$ |

## VII. Ce qui fait perdre des points

- Oublier $C$ quand on demande **les** primitives.
- Écrire $\frac{x^0}{0}$ pour $\frac{1}{x}$ : ce cas particulier donne $\ln x$.
- Prendre la primitive de chaque facteur d'un produit : la primitive de $x e^x$ n'est pas $\frac{x^2}{2}e^x$. Il faudra une intégration par parties, au chapitre suivant.
- Ne pas indiquer l'**intervalle** lorsque $\ln$ ou une fraction intervient.
- Rendre une primitive sans l'avoir dérivée. Cette vérification prend dix secondes et repère presque toutes les fautes de coefficient.

## VIII. Deux raisonnements comparés

Voici deux copies qui cherchent une primitive de $f(x) = \frac{x + 1}{x^2 + 2x + 5}$ sur $\mathbb{R}$.

**Copie A** : « $F(x) = \frac{x^2/2 + x}{x^3/3 + x^2 + 5x}$. » L'élève a pris la primitive du haut, puis celle du bas. En dérivant, on ne retrouve pas $f$ : la réponse est fausse.

**Copie B** : « Je pose $u = x^2 + 2x + 5$, donc $u' = 2x + 2 = 2(x + 1)$. Le numérateur est $\frac{1}{2}u'$. De plus $u = (x + 1)^2 + 4 > 0$. Une primitive est $F(x) = \frac{1}{2}\ln(x^2 + 2x + 5)$. »

La copie B montre trois qualités : le choix de $u$ est **annoncé**, le coefficient est **justifié**, le signe de $u$ est **vérifié** avant d'écrire le logarithme. Même avec une faute de calcul ensuite, cette rédaction garde une partie des points.

## IX. Par où commencer devant une fonction inconnue ?

- Est-elle dans le tableau des fonctions usuelles ? Si oui, terminez tout de suite.
- Est-ce une somme ? Traitez chaque terme séparément.
- Y a-t-il une expression et, à côté, sa dérivée ? Cherchez une forme composée.
- Est-ce une fraction dont le numérateur a un degré égal ou supérieur à celui du dénominateur ? Séparez-la.
- Rien de tout cela ? L'énoncé donnera sûrement la primitive, et il suffira de la dériver.
`,
    exercices: md`
### Exercice 1 — Primitives usuelles

Déterminez une primitive de : 1) $f(x) = 3x^2 - 4x + 5$ ; 2) $g(x) = \frac{2}{x} + e^x$ sur $]0 ; +\infty[$ ; 3) $h(x) = \frac{1}{x^2} - \sqrt{x}$ sur $]0 ; +\infty[$ (on écrira $\sqrt{x} = x^{1/2}$).

<details><summary>Voir le corrigé</summary>

1. $F(x) = x^3 - 2x^2 + 5x$.
2. $G(x) = 2\ln x + e^x$.
3. $H(x) = -\frac{1}{x} - \frac{x^{3/2}}{3/2} = -\frac{1}{x} - \frac{2}{3}x\sqrt{x}$.

</details>

### Exercice 2 — Formes composées

Déterminez une primitive de : 1) $f(x) = \frac{2x}{x^2 + 1}$ ; 2) $g(x) = 3e^{3x - 2}$ ; 3) $h(x) = (2x + 1)^4$ ; 4) $k(x) = x e^{x^2}$.

<details><summary>Voir le corrigé</summary>

1. Forme $\frac{u'}{u}$ avec $u = x^2 + 1 > 0$ : $F(x) = \ln(x^2 + 1)$.
2. Forme $u'e^u$ : $G(x) = e^{3x - 2}$.
3. $h(x) = \frac{1}{2} \times 2(2x + 1)^4$ : $H(x) = \frac{1}{2} \times \frac{(2x + 1)^5}{5} = \frac{(2x + 1)^5}{10}$.
4. $k(x) = \frac{1}{2} \times 2x e^{x^2}$ : $K(x) = \frac{1}{2} e^{x^2}$.

</details>

### Exercice 3 — Condition initiale

Déterminez la primitive $F$ de $f(x) = 2x + 1$ qui vérifie $F(1) = 5$.

<details><summary>Voir le corrigé</summary>

$F(x) = x^2 + x + C$ ; $F(1) = 2 + C = 5$, donc $C = 3$ : $F(x) = x^2 + x + 3$.

</details>

### Exercice 4 — Réécrire avant de chercher

Donnez une primitive sur $]0 ; +\infty[$ de : (a) $f(x) = (x - 2)^2$ ; (b) $g(x) = \frac{x^3 - 2x + 1}{x^2}$ ; (c) $h(x) = \frac{3x + 5}{x + 1}$.

<details><summary>Voir le corrigé</summary>

(a) Forme $u'u^2$ avec $u = x - 2$ : $F(x) = \frac{(x - 2)^3}{3}$.

(b) $g(x) = x - \frac{2}{x} + \frac{1}{x^2}$ : $G(x) = \frac{x^2}{2} - 2\ln x - \frac{1}{x}$.

(c) $h(x) = \frac{3(x + 1) + 2}{x + 1} = 3 + \frac{2}{x + 1}$ : $H(x) = 3x + 2\ln(x + 1)$.

</details>

### Exercice 5 — Formes avec ln et exponentielle

Donnez une primitive de : (a) $\frac{(\ln x)^2}{x}$ sur $]0 ; +\infty[$ ; (b) $\frac{1}{x\ln x}$ sur $]1 ; +\infty[$ ; (c) $e^x(e^x + 1)^4$ ; (d) $(x + 1)e^{x^2 + 2x}$.

<details><summary>Voir le corrigé</summary>

(a) $u'u^2$, $u = \ln x$ : $\frac{(\ln x)^3}{3}$.

(b) $\frac{1/x}{\ln x}$ : forme $\frac{u'}{u}$ avec $u = \ln x > 0$ : $\ln(\ln x)$.

(c) $u'u^4$, $u = e^x + 1$ : $\frac{(e^x + 1)^5}{5}$.

(d) $u = x^2 + 2x$, $u' = 2(x + 1)$ : $\frac{1}{2}e^{x^2 + 2x}$.

</details>

### Exercice 6 — Type examen : primitive et coût

**1.** Montrez que $F(x) = (x - 2)e^x$ est une primitive de $f(x) = (x - 1)e^x$, puis donnez celle qui s'annule en $0$.

**2.** Le bénéfice marginal d'un atelier est $B'(x) = 30 - 0{,}4x$, en DH par objet. L'atelier perd 500 DH quand il ne produit rien. Déterminez $B(x)$, puis le bénéfice maximal.

<details><summary>Voir le corrigé</summary>

1. $F'(x) = e^x + (x - 2)e^x = (x - 1)e^x = f(x)$. Les primitives sont $(x - 2)e^x + C$. En $0$ : $-2 + C = 0$, donc $C = 2$ : la primitive cherchée est $(x - 2)e^x + 2$.

2. $B(x) = 30x - 0{,}2x^2 + C$ et $B(0) = -500$ donne $C = -500$. $B'$ s'annule en $x = 75$ en passant du positif au négatif : maximum. $B(75) = 2\,250 - 1\,125 - 500 = 625$ DH.

</details>
`,
    resume: md`
## L'essentiel — Fonctions primitives

- $F$ est une **primitive** de $f$ si $F' = f$.
- Toutes les primitives : $F(x) + C$ ; une **condition** fixe $C$.
- Toute fonction continue sur un intervalle a des primitives.
- $x^n \to \frac{x^{n+1}}{n+1}$ ; $\frac{1}{x} \to \ln x$ ; $\frac{1}{x^2} \to -\frac{1}{x}$ ; $e^x \to e^x$.
- $u'u^n \to \frac{u^{n+1}}{n+1}$ ; $\frac{u'}{u} \to \ln u$ si $u > 0$.
- $\frac{u'}{u^2} \to -\frac{1}{u}$ ; $\frac{u'}{\sqrt{u}} \to 2\sqrt{u}$ ; $u'e^u \to e^u$.
- On peut corriger un **nombre** manquant, pas une variable.
- Produit ou quotient : développer ou séparer d'abord.
- **Vérifier** en dérivant le résultat.
- Coût total = primitive du coût marginal ; la constante est la charge fixe.
`,
    qcm: [
      { q: "Une primitive de 4x³ est :", choix: ["12x²", "x⁴", "4x⁴", "x³/3"], bonne: 1, explication: "La dérivée de x⁴ est 4x³." },
      { q: "Deux primitives d'une même fonction sur un intervalle diffèrent :", choix: ["d'un facteur 2", "de x", "de rien", "d'une constante"], bonne: 3, explication: "F + C." },
      { q: "Une primitive de 1/x sur ]0 ; +∞[ est :", choix: ["ln x", "−1/x²", "x⁰/0", "1"], bonne: 0, explication: "Cas particulier à connaître." },
      { q: "Une primitive de e^(2x) est :", choix: ["2e^(2x)", "e^(2x)", "e^(2x)/2", "e^(2x + 1)"], bonne: 2, explication: "En dérivant e^(2x)/2, on retrouve e^(2x)." },
      { q: "La forme de 2x/(x² + 5) est :", choix: ["u'/u²", "u'/u", "u'e^u", "u'u²"], bonne: 1, explication: "u = x² + 5 et u' = 2x." },
      { q: "La primitive F de f(x) = 2x telle que F(3) = 10 est :", choix: ["x² + 1", "x² + 10", "2x + 4", "x² − 1"], bonne: 0, explication: "9 + C = 10, donc C = 1." },
      { q: "Pour montrer que F est une primitive de f, on :", choix: ["dérive f", "calcule F(0)", "résout F(x) = 0", "dérive F"], bonne: 3, explication: "On doit trouver F' = f." },
      { q: "Une primitive de 1/x² sur ]0 ; +∞[ est :", choix: ["ln(x²)", "1/x", "−1/x", "−2/x³"], bonne: 2, explication: "La dérivée de −1/x est 1/x²." },
      { q: "Une primitive de (x + 1)³ est :", choix: ["(x + 1)⁴/4", "3(x + 1)²", "(x + 1)⁴", "4(x + 1)⁴"], bonne: 0, explication: "Forme u'u³." },
      { q: "Une primitive de (ln x)/x est :", choix: ["ln(ln x)", "(ln x)²/2", "1/x²", "x ln x"], bonne: 1, explication: "Forme u'u avec u = ln x." },
      { q: "Le coût marginal est 2x + 5 et la charge fixe 40. Le coût total est :", choix: ["2x² + 5x + 40", "2 + 40", "x² + 5x", "x² + 5x + 40"], bonne: 3, explication: "La constante est le coût pour x = 0." },
      { q: "Quel facteur manquant peut-on corriger dans une forme composée ?", choix: ["x", "ln x", "un nombre", "e^x"], bonne: 2, explication: "Seule une constante sort de la primitive." },
    ],
  },

  "calcul-integral": {
    cours: md`
## Introduction

Comment mesurer la surface d'un champ dont un côté suit une rivière ? Pour un rectangle ou un triangle, une formule suffit. Pour un bord courbe, il faut une autre idée : découper le champ en bandes très fines, presque rectangulaires, et additionner leurs aires. L'**intégrale** fait cette addition d'un seul coup.

À l'examen national, l'intégrale arrive toujours en fin de problème, sous la même forme : « à l'aide d'une intégration par parties, montrer que… », puis « en déduire l'aire de la partie hachurée ». Deux questions, environ deux points, qui se préparent très bien.

## I. Définition

> Soit $f$ **continue** sur un intervalle contenant $a$ et $b$, et $F$ une primitive de $f$. L'**intégrale** de $f$ de $a$ à $b$ est le **nombre** :
> $$\int_a^b f(x)\,dx = \Big[F(x)\Big]_a^b = F(b) - F(a)$$

Le résultat ne dépend pas de la primitive choisie : la constante $C$ apparaît deux fois et disparaît dans la soustraction. Il est donc inutile de l'écrire.

**Exemples.**

- $\int_1^3 2x\,dx = \Big[x^2\Big]_1^3 = 9 - 1 = 8$.
- $\int_1^{e} \frac{1}{x}\,dx = \Big[\ln x\Big]_1^{e} = 1$.
- $\int_0^{\ln 2} e^x\,dx = \Big[e^x\Big]_0^{\ln 2} = 2 - 1 = 1$.

La principale source d'erreurs est le signe moins devant $F(a)$. Mettez des parenthèses : $F(b) - \big(F(a)\big)$.

## II. Propriétés

- $\int_a^a f(x)\,dx = 0$ et $\int_b^a f(x)\,dx = -\int_a^b f(x)\,dx$.
- **Linéarité** : on intègre une somme terme à terme et l'on sort les constantes.
- **Relation de Chasles** : $\int_a^b f(x)\,dx = \int_a^c f(x)\,dx + \int_c^b f(x)\,dx$.
- **Positivité** : si $a \leq b$ et $f \geq 0$ sur $[a ; b]$, l'intégrale est positive.
- **Ordre** : si $a \leq b$ et $f \leq g$, alors $\int_a^b f(x)\,dx \leq \int_a^b g(x)\,dx$.

La relation de Chasles est indispensable avec une valeur absolue. Pour calculer $\int_0^3 |x - 1|\,dx$, on coupe en $1$, là où l'expression change de signe :

$$\int_0^1 (1 - x)\,dx + \int_1^3 (x - 1)\,dx = \frac{1}{2} + 2 = \frac{5}{2}$$

## III. L'intégration par parties

> $$\int_a^b u'(x)v(x)\,dx = \Big[u(x)v(x)\Big]_a^b - \int_a^b u(x)v'(x)\,dx$$

Elle sert pour les produits qui ne sont pas de la forme $u'u^n$ ou $u'e^u$. Le but est de remplacer une intégrale difficile par une autre plus simple. Tout dépend du choix de $v$.

| Produit | On choisit $v(x)$ égal à | Parce que |
|---|---|---|
| polynôme × exponentielle | le **polynôme** | sa dérivée est plus simple |
| polynôme × $\ln$ | **$\ln x$** | on ne connaît pas directement sa primitive |
| $\ln x$ seul | $\ln x$, avec $u' = 1$ | même raison |

### Modèle 1 : avec une exponentielle

Calculons $I = \int_0^1 x e^{-x}\,dx$. On pose $v(x) = x$ et $u'(x) = e^{-x}$, donc $v'(x) = 1$ et $u(x) = -e^{-x}$.

$$I = \Big[-x e^{-x}\Big]_0^1 + \int_0^1 e^{-x}\,dx = -\frac{1}{e} + \Big[-e^{-x}\Big]_0^1 = -\frac{1}{e} - \frac{1}{e} + 1 = 1 - \frac{2}{e}$$

### Modèle 2 : avec un logarithme

Calculons $J = \int_1^2 \ln x\,dx$. On pose $v(x) = \ln x$ et $u'(x) = 1$, donc $v'(x) = \frac{1}{x}$ et $u(x) = x$.

$$J = \Big[x\ln x\Big]_1^2 - \int_1^2 1\,dx = 2\ln 2 - 1$$

La phrase qui rapporte des points : « $u$ et $v$ sont dérivables sur $[1 ; 2]$, à dérivées continues ». Écrivez-la avant la formule.

## IV. Intégrale et aire

L'**unité d'aire** (u.a.) est l'aire du rectangle construit sur les unités des deux axes. Dans un repère orthonormé d'unité 2 cm, 1 u.a. $= 4$ cm².

| Situation sur $[a ; b]$ | Aire en u.a. |
|---|---|
| $f \geq 0$ | $\int_a^b f(x)\,dx$ |
| $f \leq 0$ | $-\int_a^b f(x)\,dx$ |
| Entre deux courbes, $f \geq g$ | $\int_a^b \big(f(x) - g(x)\big)\,dx$ |

Une aire est toujours **positive**. Une intégrale peut être négative : c'est le cas quand la courbe est sous l'axe.

### Exemple : une parabole sous l'axe

$f(x) = x^2 - 4x + 3$ s'annule en $1$ et en $3$ et elle est négative entre les deux.

$$\int_1^2 f(x)\,dx = \left[\frac{x^3}{3} - 2x^2 + 3x\right]_1^2 = \frac{2}{3} - \frac{4}{3} = -\frac{2}{3}$$

L'aire comprise entre la courbe et l'axe, de $1$ à $2$, vaut $\frac{2}{3}$ u.a.

### Exemple : entre deux courbes

Sur $[1 ; 2]$, $\ln x \geq 0$ et $x^2 - 4x + 3 \leq 0$ : la courbe de $\ln$ est au-dessus de la parabole. L'aire entre les deux est :

$$\int_1^2 \ln x\,dx - \int_1^2 (x^2 - 4x + 3)\,dx = (2\ln 2 - 1) + \frac{2}{3} = 2\ln 2 - \frac{1}{3} \approx 1{,}05 \text{ u.a.}$$

L'énoncé du national 2024 suivait exactement ce chemin : une intégrale par parties, une intégrale directe, puis l'aire comme différence des deux.

## V. La valeur moyenne

$$\mu = \frac{1}{b - a}\int_a^b f(x)\,dx$$

C'est la hauteur du rectangle, de base $[a ; b]$, qui a la même aire que la partie située sous la courbe.

**Exemple.** La consommation d'électricité d'un atelier entre 8 h et 14 h est $p(t) = 12 + 4t - 0{,}5t^2$ kilowatts, $t$ étant le nombre d'heures depuis 8 h. La consommation moyenne est :

$$\mu = \frac{1}{6}\left[12t + 2t^2 - \frac{t^3}{6}\right]_0^6 = \frac{72 + 72 - 36}{6} = 18 \text{ kW}$$

L'intégrale elle-même, $108$, est l'énergie totale en kilowattheures : c'est elle qui figure sur la facture.

## VI. Du marginal au total

Si $C'$ est le coût marginal, $\int_a^b C'(x)\,dx = C(b) - C(a)$ donne le **coût supplémentaire** quand la production passe de $a$ à $b$. Avec $C'(x) = 0{,}2x + 15$ DH, passer de 100 à 150 objets coûte :

$$\Big[0{,}1x^2 + 15x\Big]_{100}^{150} = (2\,250 + 2\,250) - (1\,000 + 1\,500) = 2\,000 \text{ DH}$$

Aucune charge fixe n'intervient : elle a disparu dans la soustraction.

## VII. Contrôler son résultat

1. **Le signe** : fonction positive et $a < b$ ? Le résultat doit être positif.
2. **L'ordre de grandeur** : sur $[1 ; 2]$, $\ln x$ varie de $0$ à $0{,}69$. L'intégrale doit donc être comprise entre $0$ et $0{,}69$. On a trouvé $2\ln 2 - 1 \approx 0{,}39$ : c'est plausible.
3. **L'unité** : si l'énoncé demande des cm², multipliez par l'aire d'un carreau d'unité.
4. **La nature** : une intégrale est un nombre. S'il reste un $x$ dans la réponse, vous avez oublié de remplacer les bornes.

## VIII. Un problème d'aire rédigé de bout en bout

*Soit $f(x) = x + 1 + x e^{-x}$ et la droite $(D)$ d'équation $y = x + 1$. Calculer l'aire du domaine compris entre la courbe et $(D)$, pour $x$ entre $0$ et $1$. Unité : 2 cm sur chaque axe.*

**Étape 1 : qui est au-dessus ?** $f(x) - (x + 1) = x e^{-x}$, positif sur $[0 ; 1]$. La courbe est au-dessus de la droite. Sans cette ligne, le correcteur ne sait pas d'où vient le signe.

**Étape 2 : l'intégrale à calculer.** L'aire vaut $\int_0^1 x e^{-x}\,dx$ u.a. Les termes $x + 1$ ont disparu : on n'intègre que la **différence**.

**Étape 3 : le calcul.** D'après le modèle 1, cette intégrale est égale à $1 - \frac{2}{e}$.

**Étape 4 : l'unité.** Un carreau d'unité mesure $2 \times 2 = 4$ cm². L'aire vaut $4\left(1 - \frac{2}{e}\right) \approx 1{,}06$ cm².

**Étape 5 : le contrôle.** Sur $[0 ; 1]$, $x e^{-x}$ ne dépasse pas $\frac{1}{e} \approx 0{,}37$. L'aire est donc inférieure à $0{,}37$ u.a., soit $1{,}47$ cm² : le résultat est crédible.
`,
    exercices: md`
### Exercice 1 — Calculs directs

Calculez : 1) $I = \int_0^2 (3x^2 - 2x + 1)\,dx$ ; 2) $J = \int_1^e \frac{1}{x}\,dx$ ; 3) $K = \int_0^1 e^{2x}\,dx$.

<details><summary>Voir le corrigé</summary>

1. $I = \Big[x^3 - x^2 + x\Big]_0^2 = (8 - 4 + 2) - 0 = 6$.
2. $J = \Big[\ln x\Big]_1^e = \ln e - \ln 1 = 1$.
3. $K = \Big[\frac{1}{2}e^{2x}\Big]_0^1 = \frac{1}{2}(e^2 - 1)$.

</details>

### Exercice 2 — Intégration par parties

Calculez $L = \int_0^1 x e^x\,dx$.

<details><summary>Voir le corrigé</summary>

On pose $u'(x) = e^x$, $u(x) = e^x$ et $v(x) = x$, $v'(x) = 1$ :

$$L = \Big[x e^x\Big]_0^1 - \int_0^1 e^x\,dx = (e - 0) - \Big[e^x\Big]_0^1 = e - (e - 1) = 1$$

</details>

### Exercice 3 — Aire

Calculez l'aire du domaine limité par la courbe de $f(x) = x^2$, l'axe des abscisses et les droites $x = 1$ et $x = 3$ (unité : 2 cm sur chaque axe).

<details><summary>Voir le corrigé</summary>

$f \geq 0$ sur $[1 ; 3]$ : $A = \int_1^3 x^2\,dx = \Big[\frac{x^3}{3}\Big]_1^3 = 9 - \frac{1}{3} = \frac{26}{3}$ u.a.
Une u.a. $= 2 \times 2 = 4$ cm², donc $A = \frac{104}{3} \approx 34{,}67$ cm².

</details>

### Exercice 4 — Formes composées

Calculez : (a) $\int_0^1 \frac{2x}{x^2 + 1}\,dx$ ; (b) $\int_1^e \frac{\ln x}{x}\,dx$ ; (c) $\int_0^2 (x - 1)^3\,dx$.

<details><summary>Voir le corrigé</summary>

(a) $\Big[\ln(x^2 + 1)\Big]_0^1 = \ln 2$.

(b) $\left[\frac{(\ln x)^2}{2}\right]_1^e = \frac{1}{2}$.

(c) $\left[\frac{(x - 1)^4}{4}\right]_0^2 = \frac{1}{4} - \frac{1}{4} = 0$. L'intégrale est nulle, mais la fonction ne l'est pas : les parties négative et positive se compensent.

</details>

### Exercice 5 — Par parties avec ln

1. Calculez $K = \int_1^e x\ln x\,dx$.
2. Donnez la valeur moyenne de $x\ln x$ sur $[1 ; e]$, arrondie au centième.

<details><summary>Voir le corrigé</summary>

1. $v(x) = \ln x$, $u'(x) = x$ ; $v'(x) = \frac{1}{x}$, $u(x) = \frac{x^2}{2}$. $K = \left[\frac{x^2}{2}\ln x\right]_1^e - \int_1^e \frac{x}{2}\,dx = \frac{e^2}{2} - \left[\frac{x^2}{4}\right]_1^e = \frac{e^2}{2} - \frac{e^2}{4} + \frac{1}{4} = \frac{e^2 + 1}{4}$.
2. $\mu = \frac{e^2 + 1}{4(e - 1)} \approx 1{,}22$.

</details>

### Exercice 6 — Type examen : aire et exponentielle

Soit $f(x) = (2 - x)e^x$ (étudiée au chapitre précédent).

1. Déterminez le signe de $f$ sur $[0 ; 2]$.
2. À l'aide d'une intégration par parties, montrez que $\int_0^2 f(x)\,dx = e^2 - 3$.
3. Déduisez-en l'aire, en cm², du domaine limité par la courbe, l'axe des abscisses et les droites $x = 0$ et $x = 2$, l'unité étant de 1 cm en abscisse et de 2 cm en ordonnée.

<details><summary>Voir le corrigé</summary>

1. $e^x > 0$ et $2 - x \geq 0$ sur $[0 ; 2]$ : $f \geq 0$.
2. $v(x) = 2 - x$, $u'(x) = e^x$ ; $v'(x) = -1$, $u(x) = e^x$. $\int_0^2 f(x)\,dx = \Big[(2 - x)e^x\Big]_0^2 + \int_0^2 e^x\,dx = (0 - 2) + (e^2 - 1) = e^2 - 3$.
3. $f \geq 0$ : l'aire est $e^2 - 3$ u.a. Une unité d'aire vaut $1 \times 2 = 2$ cm². L'aire est $2(e^2 - 3) \approx 8{,}78$ cm².

</details>
`,
    resume: md`
## L'essentiel — Calcul intégral

- $\int_a^b f(x)\,dx = F(b) - F(a)$ : c'est un **nombre**.
- **Inversion des bornes** : le signe change.
- **Chasles** : couper l'intervalle, utile avec une valeur absolue.
- **Linéarité** : somme terme à terme, constantes sorties.
- **Par parties** : $\int u'v = [uv] - \int uv'$.
- **Choix de $v$** : le polynôme face à une exponentielle, $\ln$ face à un polynôme.
- **Aire** : intégrale si $f \geq 0$, opposé si $f \leq 0$.
- **Entre deux courbes** : intégrale de « celle du dessus moins celle du dessous ».
- **Valeur moyenne** : $\frac{1}{b - a}\int_a^b f(x)\,dx$.
- **Unité d'aire** en cm² : produit des unités des deux axes.
`,
    qcm: [
      { q: "L'intégrale de 0 à 2 de 3x² dx vaut :", choix: ["12", "6", "8", "4"], bonne: 2, explication: "[x³] entre 0 et 2 donne 8." },
      { q: "Si l'on échange les bornes d'une intégrale :", choix: ["elle change de signe", "elle ne change pas", "elle s'annule", "elle double"], bonne: 0, explication: "F(a) − F(b) est l'opposé de F(b) − F(a)." },
      { q: "f est négative sur [a ; b]. L'aire sous l'axe est :", choix: ["l'intégrale de f", "0", "le carré de l'intégrale", "l'opposé de l'intégrale de f"], bonne: 3, explication: "Une aire est positive." },
      { q: "Pour l'intégrale de x·e^x, on choisit v(x) =", choix: ["e^x", "x", "x·e^x", "ln x"], bonne: 1, explication: "La dérivée de x est 1, plus simple." },
      { q: "L'intégrale de 1 à e de 1/x dx vaut :", choix: ["1", "e", "0", "e − 1"], bonne: 0, explication: "ln e − ln 1 = 1." },
      { q: "La valeur moyenne de f(x) = 2x sur [0 ; 4] est :", choix: ["16", "8", "4", "2"], bonne: 2, explication: "16 divisé par 4." },
      { q: "Repère orthonormé d'unité 3 cm : 1 u.a. vaut :", choix: ["3 cm²", "9 cm²", "6 cm²", "1 cm²"], bonne: 1, explication: "3 × 3 = 9." },
      { q: "L'intégrale de 0 à 1 de f vaut 2, celle de 1 à 5 vaut 7. Celle de 0 à 5 vaut :", choix: ["5", "14", "3,5", "9"], bonne: 3, explication: "Relation de Chasles." },
      { q: "Pour l'intégrale de x·ln x, on choisit v(x) =", choix: ["ln x", "x", "x²", "1/x"], bonne: 0, explication: "Sa dérivée 1/x se simplifie avec x²/2." },
      { q: "Sur [a ; b], f est au-dessus de g. L'aire entre les courbes est l'intégrale de :", choix: ["f + g", "g − f", "f − g", "f × g"], bonne: 2, explication: "Celle du dessus moins celle du dessous." },
      { q: "Une intégrale nulle sur [a ; b], avec a < b, prouve que :", choix: ["f est nulle", "les parties positives et négatives se compensent, ou f est nulle", "f est positive", "a = b"], bonne: 1, explication: "Exemple : x³ sur [−1 ; 1]." },
      { q: "L'intégrale de 1 à 2 de ln x vaut :", choix: ["ln 2", "2 ln 2 + 1", "1/2", "2 ln 2 − 1"], bonne: 3, explication: "[x ln x − x] entre 1 et 2." },
    ],
  },

  "denombrement": {
    cours: md`
## Introduction

Votre téléphone est protégé par un code de quatre chiffres. Combien de codes existent ? Personne ne va les écrire un par un. **Dénombrer**, c'est compter sans faire la liste. La réponse, 10 000, se trouve en une ligne : dix choix pour chaque chiffre, quatre fois de suite.

Ce chapitre prépare directement les probabilités. Presque toutes les erreurs viennent d'une seule question mal posée : **l'ordre compte-t-il ?**

## I. Le principe multiplicatif

> Si une situation se construit en étapes successives, avec $n_1$ choix à la première, $n_2$ à la deuxième, etc., le nombre total de possibilités est le **produit** $n_1 \times n_2 \times \cdots$

**Exemple.** Un restaurant propose 4 entrées, 5 plats et 3 desserts : $4 \times 5 \times 3 = 60$ menus différents.

**Exemple.** Combien de nombres de trois chiffres sont pairs ? Centaines : 9 choix (pas zéro). Dizaines : 10. Unités : 5 (0, 2, 4, 6, 8). Total : $9 \times 10 \times 5 = 450$.

L'**arbre** des possibilités montre pourquoi on multiplie : chaque branche se divise à son tour en plusieurs branches.

### Et quand faut-il additionner ?

On **additionne** quand il y a plusieurs **cas séparés**, reliés par un « ou ». On **multiplie** quand il y a plusieurs **étapes**, reliées par un « et ». Un élève peut venir en bus (3 lignes) **ou** en train (2 horaires) : $3 + 2 = 5$ possibilités. S'il prend le bus **et** ensuite le train : $3 \times 2 = 6$.

## II. Trois outils

### 1. Les listes avec répétition

On choisit $p$ fois de suite parmi $n$ éléments, en remettant l'élément à chaque fois : $n^p$ résultats. C'est le cas du code : $10^4 = 10\,000$.

### 2. Les arrangements

On choisit $p$ éléments **différents** parmi $n$, dans un **ordre** précis :

$$A_n^p = n(n - 1)(n - 2)\cdots(n - p + 1) \qquad (p \text{ facteurs})$$

**Exemple.** Un club de 12 membres élit un président, un secrétaire et un trésorier : $A_{12}^3 = 12 \times 11 \times 10 = 1\,320$ bureaux possibles.

Quand on range **tous** les éléments, on obtient les **permutations** : $n! = n \times (n - 1) \times \cdots \times 1$. Cinq livres se rangent sur une étagère de $5! = 120$ façons. Par convention, $0! = 1$.

### 3. Les combinaisons

On choisit $p$ éléments parmi $n$ **sans ordre** :

$$C_n^p = \frac{A_n^p}{p!} = \frac{n!}{p!(n - p)!}$$

**Exemple.** Le même club choisit trois délégués, sans rôle particulier : $C_{12}^3 = \frac{12 \times 11 \times 10}{3 \times 2 \times 1} = 220$.

### Pourquoi divise-t-on par p! ?

Prenons Amal, Badr et Chama. Dans l'élection du bureau, ces trois personnes donnent $3! = 6$ résultats différents selon les rôles. Dans le choix des délégués, elles ne forment qu'un **seul** groupe. Chaque groupe a donc été compté six fois, et l'on corrige : $1\,320 \div 6 = 220$.

### Propriétés utiles

- $C_n^0 = C_n^n = 1$ et $C_n^1 = n$ ;
- $C_n^p = C_n^{n - p}$ : choisir 8 personnes sur 10, c'est choisir les 2 qui restent. $C_{10}^8 = C_{10}^2 = 45$ ;
- $C_n^p + C_n^{p+1} = C_{n+1}^{p+1}$, à la base du **triangle de Pascal**.

| $n$ | $p = 0$ | $1$ | $2$ | $3$ | $4$ |
|---|---|---|---|---|---|
| 1 | 1 | 1 | | | |
| 2 | 1 | 2 | 1 | | |
| 3 | 1 | 3 | 3 | 1 | |
| 4 | 1 | 4 | 6 | 4 | 1 |

Chaque nombre est la somme de celui qui est au-dessus et de son voisin de gauche.

## III. Choisir le bon outil

| Question | Avec ordre | Sans ordre |
|---|---|---|
| **Avec** répétition | $n^p$ | hors programme |
| **Sans** répétition | $A_n^p$ | $C_n^p$ |

Le vocabulaire des tirages dans une urne donne la réponse :

- tirage **successif avec remise** : $n^p$ ;
- tirage **successif sans remise** : $A_n^p$ ;
- tirage **simultané** : $C_n^p$.

Pour décider si l'ordre compte, échangez deux éléments. Si vous obtenez un résultat **différent**, l'ordre compte. « 1234 » et « 2134 » sont deux codes différents ; « Amal et Badr » et « Badr et Amal » forment la même équipe.

## IV. Une urne, plusieurs questions

Une urne contient 5 boules bleues, 3 rouges et 2 blanches. On tire **simultanément** 3 boules.

**Tous les tirages** : $C_{10}^3 = 120$.

**Une boule de chaque couleur** : une bleue **et** une rouge **et** une blanche, $5 \times 3 \times 2 = 30$.

**Trois boules de la même couleur** : trois bleues **ou** trois rouges, $C_5^3 + C_3^3 = 10 + 1 = 11$. Trois blanches : impossible, il n'y en a que deux.

**Exactement une blanche** : une blanche parmi 2, et deux boules parmi les 8 autres, $C_2^1 \times C_8^2 = 2 \times 28 = 56$.

**Au moins une blanche** : on passe par le **contraire**, « aucune blanche ». $C_{10}^3 - C_8^3 = 120 - 56 = 64$.

> Devant « **au moins un** », pensez toujours à l'événement contraire. Le calcul direct demanderait de traiter plusieurs cas.

## V. La même urne, avec un ordre

On tire maintenant **successivement et sans remise** 3 boules. Il y a $A_{10}^3 = 720$ tirages.

**Exactement deux rouges.** Il faut choisir deux rouges et une boule d'une autre couleur (7 boules), mais aussi la **place** de cette dernière : première, deuxième ou troisième.

$$3 \times (3 \times 2 \times 7) = 126$$

Le facteur $3$ est celui qu'on oublie. Avec des tirages successifs, demandez-vous toujours : dans combien de positions cela peut-il arriver ? Pour un tirage **simultané**, il n'y a pas de position : $C_3^2 \times C_7^1 = 21$.

On peut vérifier que les deux calculs concordent : $21 \times 3! = 126$.

## VI. Cardinal et ensembles

Le **cardinal** d'un ensemble est son nombre d'éléments. Pour deux ensembles :

$$\text{card}(A \cup B) = \text{card}(A) + \text{card}(B) - \text{card}(A \cap B)$$

Dans une classe de 40 élèves, 25 font du sport, 14 de la musique et 6 les deux. Font au moins une activité : $25 + 14 - 6 = 33$ élèves. N'en font aucune : $40 - 33 = 7$. On soustrait les 6 parce qu'ils ont été comptés deux fois.

## VII. Les anagrammes

Les lettres du mot MAROC sont toutes différentes : $5! = 120$ anagrammes. Dans SALAM, le A apparaît deux fois. Échanger les deux A ne change rien, donc on divise par $2!$ : $\frac{5!}{2!} = 60$.

## VIII. Les fautes à éviter

- Écrire $C_n^p$ dès qu'il y a une urne. Lisez d'abord « simultanément » ou « successivement ».
- Additionner des étapes, ou multiplier des cas.
- Oublier que le premier chiffre d'un nombre ne peut pas être zéro. Pour un **code**, il peut l'être.
- Trouver un nombre de cas plus grand que le total : c'est le signe certain d'une erreur.

## IX. Une question résolue de deux manières

*Dans une bibliothèque, 4 romans et 3 livres de comptabilité, tous différents, sont rangés sur une étagère. Combien de rangements laissent les 3 livres de comptabilité côte à côte ?*

**Première méthode : le bloc.** On attache les trois livres de comptabilité avec un élastique. Il reste cinq objets à ranger : quatre romans et un bloc, soit $5! = 120$ façons. À l'intérieur du bloc, les trois livres peuvent changer de place : $3! = 6$ façons. Total : $120 \times 6 = 720$.

**Seconde méthode : les positions.** L'étagère a sept places. Le groupe de trois peut commencer à la place 1, 2, 3, 4 ou 5 : cinq possibilités. On range ensuite les trois livres ($3! = 6$) et les quatre romans ($4! = 24$). Total : $5 \times 6 \times 24 = 720$.

Les deux raisonnements donnent le même nombre. C'est la meilleure vérification en dénombrement, où il n'existe pas de « preuve par la calculatrice ».

## X. Quatre énoncés, quatre outils

- *« On élit un délégué et son suppléant parmi 30 élèves. »* Deux rôles différents, une personne par rôle : $A_{30}^2 = 870$.
- *« On choisit deux élèves parmi 30 pour effacer le tableau. »* Aucun rôle : $C_{30}^2 = 435$.
- *« Chacun des 3 enfants choisit un parfum de glace parmi 8. »* Deux enfants peuvent prendre le même : $8^3 = 512$.
- *« 6 coureurs franchissent la ligne, sans ex æquo. »* On ordonne tout le monde : $6! = 720$.

Avant d'écrire une formule, reformulez l'énoncé à voix basse avec ces trois questions : combien d'objets, combien de choix, et est-ce que l'échange de deux choix donne un résultat nouveau ?
`,
    exercices: md`
### Exercice 1 — Calculs

Calculez : $5!$ ; $A_6^3$ ; $C_8^3$ ; $C_{10}^{8}$.

<details><summary>Voir le corrigé</summary>

$5! = 120$ ; $A_6^3 = 6 \times 5 \times 4 = 120$ ; $C_8^3 = \frac{8 \times 7 \times 6}{3!} = 56$ ; $C_{10}^8 = C_{10}^2 = \frac{10 \times 9}{2} = 45$.

</details>

### Exercice 2 — Tirages dans une urne

Une urne contient 5 boules rouges et 3 boules vertes. On tire 3 boules.

Pour chaque mode de tirage (simultané, successif sans remise, successif avec remise), calculez le nombre total de tirages et le nombre de tirages contenant exactement 2 boules rouges.

<details><summary>Voir le corrigé</summary>

**Simultané** : total $C_8^3 = 56$ ; exactement 2 rouges : $C_5^2 \times C_3^1 = 10 \times 3 = 30$.

**Successif sans remise** : total $A_8^3 = 336$ ; exactement 2 rouges : $A_5^2 \times A_3^1 \times 3 = 20 \times 3 \times 3 = 180$ (3 positions possibles pour la verte).

**Successif avec remise** : total $8^3 = 512$ ; exactement 2 rouges : $5^2 \times 3 \times 3 = 225$.

</details>

### Exercice 3 — Comité

Dans une classe de 20 élèves (12 filles, 8 garçons), on forme un comité de 4 élèves. Combien de comités comprennent au moins un garçon ?

<details><summary>Voir le corrigé</summary>

Total : $C_{20}^4 = 4\,845$. Comités sans garçon (4 filles) : $C_{12}^4 = 495$. Au moins un garçon : $4\,845 - 495 = 4\,350$.

</details>

### Exercice 4 — Codes et mots de passe

1. Combien de codes de quatre chiffres ont tous leurs chiffres différents ?
2. Combien commencent par un chiffre impair, les répétitions étant permises ?
3. Combien contiennent au moins un 7 ?

<details><summary>Voir le corrigé</summary>

1. $A_{10}^4 = 10 \times 9 \times 8 \times 7 = 5\,040$.
2. $5 \times 10 \times 10 \times 10 = 5\,000$.
3. Contraire : aucun 7, soit $9^4 = 6\,561$ codes. Donc $10\,000 - 6\,561 = 3\,439$.

</details>

### Exercice 5 — Former une équipe

Un service compte 7 femmes et 5 hommes. On forme un groupe de 4 personnes. Combien de groupes contiennent : (a) exactement 2 femmes ; (b) au moins un homme ; (c) un nombre égal de femmes et d'hommes, Mme Alaoui étant présente ?

<details><summary>Voir le corrigé</summary>

Total : $C_{12}^4 = 495$.

(a) $C_7^2 \times C_5^2 = 21 \times 10 = 210$.

(b) Contraire : que des femmes, $C_7^4 = 35$. Donc $495 - 35 = 460$.

(c) Deux femmes, dont Mme Alaoui : il reste une femme à choisir parmi 6. $6 \times C_5^2 = 60$.

</details>

### Exercice 6 — Type examen : trois modes de tirage

Un sac contient 4 jetons verts et 6 jetons jaunes. On tire 2 jetons. Pour chacun des trois modes de tirage (simultané ; successif sans remise ; successif avec remise), donnez le nombre total de tirages et celui des tirages contenant un jeton de chaque couleur.

<details><summary>Voir le corrigé</summary>

- **Simultané** : $C_{10}^2 = 45$ ; un de chaque : $4 \times 6 = 24$.
- **Sans remise** : $A_{10}^2 = 90$ ; vert puis jaune, ou jaune puis vert : $4 \times 6 + 6 \times 4 = 48$.
- **Avec remise** : $10^2 = 100$ ; de même, $48$.

Les proportions sont égales pour les deux premiers modes : $\frac{24}{45} = \frac{48}{90}$. Avec remise, on obtient $\frac{48}{100}$, une valeur différente.

</details>
`,
    resume: md`
## L'essentiel — Dénombrement

- **« Et », étapes** : on multiplie ; **« ou », cas séparés** : on additionne.
- **Avec ordre et répétition** : $n^p$ (tirages avec remise).
- **Avec ordre, sans répétition** : $A_n^p$ (tirages sans remise).
- **Sans ordre** : $C_n^p = \frac{n!}{p!(n-p)!}$ (tirage simultané).
- **Permutations** : $n!$ ; $0! = 1$.
- $C_n^p = C_n^{n-p}$ ; $C_n^1 = n$.
- **Test de l'ordre** : échanger deux éléments ; le résultat change-t-il ?
- **« Au moins un »** : total moins « aucun ».
- **Tirages successifs** : compter aussi les **positions**.
- $\text{card}(A \cup B) = \text{card}(A) + \text{card}(B) - \text{card}(A \cap B)$.
`,
    qcm: [
      { q: "5! est égal à :", choix: ["25", "120", "15", "60"], bonne: 1, explication: "5 × 4 × 3 × 2 × 1." },
      { q: "Le nombre de façons de choisir 2 délégués parmi 10 élèves est :", choix: ["90", "20", "100", "45"], bonne: 3, explication: "Sans ordre : (10 × 9)/2." },
      { q: "Pour un tirage simultané, on utilise :", choix: ["une combinaison", "un arrangement", "une puissance", "une factorielle seule"], bonne: 0, explication: "L'ordre n'intervient pas." },
      { q: "Combien de codes de 3 chiffres existe-t-il ?", choix: ["720", "30", "1 000", "900"], bonne: 2, explication: "10³, zéro étant permis au début." },
      { q: "3 chemises et 4 pantalons donnent combien de tenues ?", choix: ["7", "12", "81", "24"], bonne: 1, explication: "Une chemise et un pantalon : 3 × 4." },
      { q: "Le nombre de podiums (or, argent, bronze) avec 8 coureurs est :", choix: ["336", "56", "512", "24"], bonne: 0, explication: "Avec ordre : 8 × 7 × 6." },
      { q: "Le contraire de « au moins une boule rouge » est :", choix: ["une seule boule rouge", "toutes rouges", "deux boules rouges", "aucune boule rouge"], bonne: 3, explication: "On calcule ensuite total − aucun." },
      { q: "Le nombre de combinaisons de 9 éléments parmi 10 est :", choix: ["90", "9", "10", "1"], bonne: 2, explication: "Autant que de façons d'en laisser un de côté." },
      { q: "20 élèves font de l'anglais, 15 de l'espagnol, 5 les deux. Au moins une langue :", choix: ["30", "35", "40", "25"], bonne: 0, explication: "20 + 15 − 5." },
      { q: "Combien d'anagrammes du mot FES ?", choix: ["3", "6", "9", "27"], bonne: 1, explication: "3! = 6." },
      { q: "Tirage successif avec remise de 2 boules parmi 6 : nombre de tirages ?", choix: ["30", "15", "12", "36"], bonne: 3, explication: "6²." },
      { q: "On tire simultanément 2 boules parmi 3 rouges et 4 vertes. Tirages d'une seule couleur :", choix: ["12", "7", "9", "21"], bonne: 2, explication: "3 + 6 = 9." },
    ],
  },

  "probabilites": {
    cours: md`
## Introduction

Une usine de Mohammedia possède deux machines. La première fabrique 60 % des pièces et en rate 2 % ; la seconde en fabrique 40 % et en rate 5 %. Une pièce défectueuse arrive au contrôle. De quelle machine vient-elle, le plus probablement ? Beaucoup répondent : la première, puisqu'elle produit davantage. Le calcul dira l'inverse, avec 62,5 % contre 37,5 %.

Les probabilités servent à corriger ce genre d'intuition. À l'examen national, elles comptent pour trois à quatre points, avec une urne, un tableau ou des événements indépendants.

## I. Le vocabulaire

| Terme | Sens | Exemple avec un dé |
|---|---|---|
| **Univers** $\Omega$ | Ensemble des résultats possibles | $\{1, 2, 3, 4, 5, 6\}$ |
| **Événement** | Partie de l'univers | « pair » : $\{2, 4, 6\}$ |
| **Événement contraire** $\overline{A}$ | $A$ ne se réalise pas | « impair » |
| $A \cap B$ | $A$ **et** $B$ se réalisent | « pair et supérieur à 3 » : $\{4, 6\}$ |
| $A \cup B$ | $A$ **ou** $B$ se réalise | « pair ou supérieur à 3 » : $\{2, 4, 5, 6\}$ |
| **Incompatibles** | $A \cap B = \emptyset$ | « obtenir 1 » et « pair » |

## II. Calculer une probabilité

Quand tous les résultats ont la même chance (dé équilibré, boules « indiscernables au toucher ») :

$$p(A) = \frac{\text{nombre de cas favorables}}{\text{nombre de cas possibles}}$$

Les outils du chapitre précédent comptent les cas. Propriétés :

- $0 \leq p(A) \leq 1$ ; $p(\Omega) = 1$ ;
- $p(\overline{A}) = 1 - p(A)$ ;
- $p(A \cup B) = p(A) + p(B) - p(A \cap B)$.

**Exemple.** Une urne contient 5 boules bleues, 3 rouges et 2 blanches. On en tire 3 simultanément : 120 tirages possibles.

- Une de chaque couleur : $\frac{30}{120} = \frac{1}{4}$.
- Même couleur : $\frac{11}{120}$.
- Au moins une blanche : $1 - \frac{C_8^3}{120} = 1 - \frac{56}{120} = \frac{8}{15}$.

Donnez les résultats sous forme de **fractions simplifiées**, sauf si l'énoncé demande autre chose.

## III. La probabilité conditionnelle

> La probabilité de $B$ **sachant que** $A$ est réalisé est :
> $$p_A(B) = \frac{p(A \cap B)}{p(A)}$$

Savoir que $A$ est réalisé **réduit l'univers**. Prenons 100 jetons :

| | Blanc | Noir | Total |
|---|---|---|---|
| Chiffre 1 | 42 | 18 | 60 |
| Chiffre 2 | 28 | 12 | 40 |
| **Total** | 70 | 30 | 100 |

- Probabilité que le jeton porte un 2 : $\frac{40}{100}$.
- Probabilité qu'il soit blanc **et** porte un 2 : $\frac{28}{100}$.
- Probabilité qu'il porte un 2 **sachant** qu'il est blanc : on ne regarde que la colonne « Blanc », $\frac{28}{70} = \frac{2}{5}$.

Le mot « et » divise par le total général ; le mot « sachant » divise par le total de la colonne.

De la définition, on tire : $p(A \cap B) = p(A) \times p_A(B)$. C'est la règle des **arbres** : on multiplie le long d'un chemin.

## IV. Les probabilités totales

Revenons à l'usine. $M_1$ et $M_2$ désignent les machines, $D$ l'événement « pièce défectueuse ».

$$p(D) = p(M_1) \times p_{M_1}(D) + p(M_2) \times p_{M_2}(D) = 0{,}60 \times 0{,}02 + 0{,}40 \times 0{,}05 = 0{,}032$$

On **multiplie** le long de chaque chemin et l'on **additionne** les chemins qui mènent à $D$.

Pour savoir d'où vient la pièce, on remonte l'arbre :

$$p_D(M_2) = \frac{p(M_2 \cap D)}{p(D)} = \frac{0{,}020}{0{,}032} = 0{,}625$$

La seconde machine produit moins, mais elle est responsable de 62,5 % des défauts. C'est elle qu'il faut réparer.

## V. L'indépendance

> $A$ et $B$ sont **indépendants** si $p(A \cap B) = p(A) \times p(B)$.

Savoir que l'un est réalisé ne change rien à la probabilité de l'autre. Dans le tableau des jetons : $p(\text{blanc}) \times p(2) = 0{,}70 \times 0{,}40 = 0{,}28$, et $p(\text{blanc} \cap 2) = 0{,}28$. Les deux événements sont indépendants.

**Ne confondez pas** « indépendants » et « incompatibles ». Deux événements incompatibles, de probabilités non nulles, ne sont jamais indépendants : si l'un se réalise, l'autre devient impossible.

**Exercice type.** $A$ et $B$ sont indépendants, $p(A) = \frac{1}{3}$ et $p(A \cup B) = \frac{3}{5}$. Trouver $p(B)$. On pose $x = p(B)$ : $\frac{1}{3} + x - \frac{1}{3}x = \frac{3}{5}$, donc $\frac{2}{3}x = \frac{4}{15}$ et $x = \frac{2}{5}$.

## VI. La variable aléatoire

Une **variable aléatoire** $X$ associe un nombre à chaque résultat : un gain, un nombre de boules blanches, un nombre de pannes. Donner sa **loi**, c'est donner ses valeurs et leurs probabilités.

Avec l'urne précédente, soit $X$ le nombre de boules blanches parmi les trois tirées.

| $x_i$ | 0 | 1 | 2 |
|---|---|---|---|
| $p(X = x_i)$ | $\frac{56}{120} = \frac{7}{15}$ | $\frac{56}{120} = \frac{7}{15}$ | $\frac{8}{120} = \frac{1}{15}$ |

**Contrôle obligatoire** : la somme vaut $1$. Ici, $\frac{7 + 7 + 1}{15} = 1$.

L'**espérance** est la moyenne que l'on obtiendrait en répétant l'expérience un très grand nombre de fois :

$$E(X) = \sum x_i\,p(X = x_i) = 0 + \frac{7}{15} + \frac{2}{15} = \frac{3}{5}$$

La **variance** mesure la dispersion : $V(X) = E(X^2) - [E(X)]^2$, et l'**écart-type** est $\sigma = \sqrt{V(X)}$. Ici $E(X^2) = \frac{7}{15} + \frac{4}{15} = \frac{11}{15}$, donc $V(X) = \frac{11}{15} - \frac{9}{25} = \frac{28}{75}$.

## VII. La loi binomiale

On répète $n$ fois, de façon **indépendante**, une expérience à deux issues, succès (probabilité $p$) ou échec. Le nombre $X$ de succès suit une **loi binomiale** :

$$p(X = k) = C_n^k\,p^k(1 - p)^{n - k} \qquad E(X) = np \qquad V(X) = np(1 - p)$$

**Exemple.** Une commerciale appelle 4 clients. Chacun accepte avec une probabilité de 0,3.

- Exactement deux accords : $C_4^2 \times 0{,}3^2 \times 0{,}7^2 = 6 \times 0{,}09 \times 0{,}49 = 0{,}2646$.
- Au moins un : $1 - 0{,}7^4 = 0{,}7599$.
- En moyenne : $4 \times 0{,}3 = 1{,}2$ accord pour quatre appels.

Le coefficient $C_4^2$ compte les façons de placer les deux succès parmi les quatre appels.

## VIII. Décider avec l'espérance

Un organisateur vend 1 000 billets à 10 DH. Il y a un lot de 2 000 DH et dix lots de 200 DH. Pour l'acheteur, le gain moyen brut est $\frac{2\,000 + 10 \times 200}{1\,000} = 4$ DH. En retirant le prix du billet, l'espérance est de $4 - 10 = -6$ DH. Le jeu est **défavorable** au joueur : à long terme, il perd six dirhams par billet. Un jeu est **équitable** si l'espérance est nulle.

## IX. Les vérifications qui sauvent

- Une probabilité supérieure à $1$ ou négative est fausse : cherchez l'erreur avant de continuer.
- « Au moins un » : passez par le contraire.
- « Sachant que » : changez de dénominateur.
- Avant d'utiliser $p(A) \times p(B)$, vérifiez que l'indépendance est **donnée** ou **démontrée**.
- La somme des probabilités d'une loi est égale à $1$.

## X. Rédiger une question d'urne comme le correcteur l'attend

*Une urne contient 5 boules noires et 4 boules blanches, indiscernables au toucher. On tire simultanément 3 boules. Montrer que la probabilité d'obtenir exactement deux boules noires est $\frac{10}{21}$.*

1. **Justifier l'équiprobabilité** : « Les boules sont indiscernables au toucher, les tirages sont équiprobables. »
2. **Compter les cas possibles** : le tirage est simultané, donc $\text{card}(\Omega) = C_9^3 = 84$.
3. **Traduire l'événement** : « exactement deux noires » signifie deux noires **et** une blanche.
4. **Compter les cas favorables** : $C_5^2 \times C_4^1 = 10 \times 4 = 40$.
5. **Conclure** : $p = \frac{40}{84} = \frac{10}{21}$.

La troisième étape est souvent sautée. Or c'est elle qui évite l'erreur classique : écrire $C_5^2$ seul et oublier la troisième boule.

Quand l'énoncé donne le résultat (« montrer que »), profitez-en : si vous trouvez autre chose, vous savez qu'il faut chercher l'erreur. Et si vous ne la trouvez pas, utilisez quand même la valeur donnée dans les questions suivantes.
`,
    exercices: md`
### Exercice 1 — Tirage simultané (type examen)

Une urne contient 4 boules blanches et 6 boules noires. On tire simultanément 3 boules.

1. Calculez la probabilité des événements : $A$ « obtenir 3 boules noires » ; $B$ « obtenir exactement 2 blanches » ; $C$ « obtenir au moins une blanche ».
2. Soit $X$ le nombre de boules blanches tirées. Donnez la loi de $X$ et calculez $E(X)$.

<details><summary>Voir le corrigé</summary>

$\text{card}(\Omega) = C_{10}^3 = 120$.

1. $p(A) = \frac{C_6^3}{120} = \frac{20}{120} = \frac{1}{6}$ ; $p(B) = \frac{C_4^2 \times C_6^1}{120} = \frac{36}{120} = \frac{3}{10}$ ; $p(C) = 1 - p(A) = \frac{5}{6}$.
2. Loi de $X$ :

| $x_i$ | 0 | 1 | 2 | 3 |
|---|---|---|---|---|
| $p(X = x_i)$ | $\frac{20}{120}$ | $\frac{60}{120}$ | $\frac{36}{120}$ | $\frac{4}{120}$ |

($C_4^1 C_6^2 = 4 \times 15 = 60$ ; $C_4^3 = 4$ ; total $= 120$.)

$E(X) = \frac{0 \times 20 + 1 \times 60 + 2 \times 36 + 3 \times 4}{120} = \frac{144}{120} = 1{,}2$.

</details>

### Exercice 2 — Probabilités conditionnelles

Dans une entreprise, 60 % des salariés sont des hommes. 30 % des hommes et 50 % des femmes suivent une formation. On choisit un salarié au hasard.

1. Calculez la probabilité qu'il suive une formation.
2. Sachant qu'il suit une formation, quelle est la probabilité que ce soit une femme ?

<details><summary>Voir le corrigé</summary>

Notons $H$ « homme », $F$ « femme », $T$ « suit une formation ».

1. $p(T) = p(H) \, p(T/H) + p(F) \, p(T/F) = 0{,}6 \times 0{,}3 + 0{,}4 \times 0{,}5 = 0{,}18 + 0{,}2 = 0{,}38$.
2. $p(F/T) = \frac{p(F \cap T)}{p(T)} = \frac{0{,}2}{0{,}38} = \frac{10}{19} \approx 0{,}526$.

</details>

### Exercice 3 — Loi binomiale

Un QCM comporte 5 questions indépendantes à 4 propositions dont une seule est juste. Un élève répond au hasard. $X$ est le nombre de bonnes réponses.

1. Quelle est la loi de $X$ ?
2. Calculez $p(X = 2)$ et $p(X \geq 1)$.
3. Calculez $E(X)$.

<details><summary>Voir le corrigé</summary>

1. $X$ suit $\mathcal{B}(5 ; 0{,}25)$.
2. $p(X = 2) = C_5^2 (0{,}25)^2 (0{,}75)^3 = 10 \times 0{,}0625 \times 0{,}421875 \approx 0{,}264$.
   $p(X \geq 1) = 1 - p(X = 0) = 1 - 0{,}75^5 \approx 1 - 0{,}237 = 0{,}763$.
3. $E(X) = 5 \times 0{,}25 = 1{,}25$.

</details>

### Exercice 4 — Lire un tableau

Dans un lycée de 500 élèves, on compte 280 filles. 130 filles et 90 garçons pratiquent un sport. On choisit un élève au hasard.

1. Quelle est la probabilité qu'il ou elle fasse du sport ?
2. Quelle est la probabilité que ce soit une fille, sachant que l'élève fait du sport ?
3. Les événements « fille » et « sport » sont-ils indépendants ?

<details><summary>Voir le corrigé</summary>

1. $\frac{130 + 90}{500} = \frac{220}{500} = \frac{11}{25}$.
2. $\frac{130}{220} = \frac{13}{22}$.
3. $p(F) \times p(S) = \frac{280}{500} \times \frac{220}{500} = 0{,}2464$, alors que $p(F \cap S) = \frac{130}{500} = 0{,}26$. Les valeurs diffèrent : les événements **ne sont pas indépendants**.

</details>

### Exercice 5 — Deux fournisseurs

Un magasin achète 70 % de ses lampes chez A et 30 % chez B. 4 % des lampes de A et 10 % de celles de B sont défectueuses.

1. Calculez la probabilité qu'une lampe soit défectueuse.
2. Une lampe est défectueuse. Quelle est la probabilité qu'elle vienne de A ?

<details><summary>Voir le corrigé</summary>

1. $p(D) = 0{,}70 \times 0{,}04 + 0{,}30 \times 0{,}10 = 0{,}028 + 0{,}030 = 0{,}058$.
2. $p_D(A) = \frac{0{,}028}{0{,}058} = \frac{14}{29} \approx 0{,}48$. Le fournisseur A vend bien plus de lampes, mais il est à l'origine de moins de la moitié des défauts.

</details>

### Exercice 6 — Type examen : urne et variable aléatoire

Une urne contient 4 boules rouges et 3 boules vertes, indiscernables au toucher. On tire simultanément 3 boules. $X$ est le nombre de boules rouges tirées.

1. Calculez la probabilité de l'événement $A$ : « les trois boules sont de la même couleur ».
2. Donnez la loi de $X$ et vérifiez que la somme des probabilités vaut $1$.
3. Calculez $E(X)$.
4. On répète l'expérience trois fois en remettant les boules à chaque fois. Quelle est la probabilité que $A$ se réalise exactement une fois ?

<details><summary>Voir le corrigé</summary>

1. $C_7^3 = 35$. $p(A) = \frac{C_4^3 + C_3^3}{35} = \frac{4 + 1}{35} = \frac{1}{7}$.
2. $p(X = 0) = \frac{1}{35}$ ; $p(X = 1) = \frac{4 \times 3}{35} = \frac{12}{35}$ ; $p(X = 2) = \frac{6 \times 3}{35} = \frac{18}{35}$ ; $p(X = 3) = \frac{4}{35}$. Somme : $\frac{1 + 12 + 18 + 4}{35} = 1$.
3. $E(X) = \frac{12 + 36 + 12}{35} = \frac{60}{35} = \frac{12}{7}$.
4. Loi binomiale, $n = 3$, $p = \frac{1}{7}$ : $C_3^1 \times \frac{1}{7} \times \left(\frac{6}{7}\right)^2 = \frac{108}{343}$.

</details>
`,
    resume: md`
## L'essentiel — Probabilités

- **Équiprobabilité** : cas favorables divisés par cas possibles.
- **Contraire** : $p(\overline{A}) = 1 - p(A)$, à utiliser pour « au moins un ».
- **Réunion** : $p(A \cup B) = p(A) + p(B) - p(A \cap B)$.
- **Conditionnelle** : $p_A(B) = \frac{p(A \cap B)}{p(A)}$.
- **Arbre** : multiplier le long d'un chemin, additionner les chemins.
- **Indépendance** : $p(A \cap B) = p(A) \times p(B)$ ; différent d'incompatibles.
- **Loi de $X$** : la somme des probabilités vaut $1$.
- **Espérance** : $E(X) = \sum x_i p_i$.
- **Variance** : $V(X) = E(X^2) - [E(X)]^2$ ; écart-type : sa racine carrée.
- **Binomiale** : $p(X = k) = C_n^k p^k (1 - p)^{n-k}$ ; $E(X) = np$.
`,
    qcm: [
      { q: "p(A) = 0,35. La probabilité du contraire est :", choix: ["0,35", "0,65", "1,35", "0"], bonne: 1, explication: "1 − 0,35." },
      { q: "On lance un dé équilibré. La probabilité d'obtenir un multiple de 3 est :", choix: ["1/6", "1/2", "2/3", "1/3"], bonne: 3, explication: "Deux cas favorables : 3 et 6." },
      { q: "p(A) = 0,5, p(B) = 0,4, p(A ∩ B) = 0,2. Alors p(A ∪ B) =", choix: ["0,7", "0,9", "1,1", "0,2"], bonne: 0, explication: "0,5 + 0,4 − 0,2." },
      { q: "Avec les mêmes valeurs, la probabilité de B sachant A est :", choix: ["0,2", "0,5", "0,4", "0,8"], bonne: 2, explication: "0,2 / 0,5." },
      { q: "Toujours avec ces valeurs, A et B sont :", choix: ["incompatibles", "indépendants", "contraires", "certains"], bonne: 1, explication: "0,5 × 0,4 = 0,2 = p(A ∩ B)." },
      { q: "Deux événements incompatibles vérifient :", choix: ["p(A ∩ B) = 0", "p(A) = p(B)", "p(A ∩ B) = 1", "p(A ∪ B) = 0"], bonne: 0, explication: "Ils ne peuvent pas se réaliser ensemble." },
      { q: "X vaut 0, 1 ou 2 avec les probabilités 0,2 ; 0,5 ; a. Alors a =", choix: ["0,7", "0,2", "0,5", "0,3"], bonne: 3, explication: "La somme vaut 1." },
      { q: "Pour la même variable, E(X) =", choix: ["1", "0,8", "1,1", "3"], bonne: 2, explication: "0,5 + 2 × 0,3." },
      { q: "X suit la loi binomiale de paramètres 10 et 0,4. E(X) =", choix: ["4", "2,4", "0,4", "6"], bonne: 0, explication: "np = 4." },
      { q: "On lance 3 fois une pièce équilibrée. La probabilité d'obtenir au moins un pile est :", choix: ["1/8", "7/8", "1/2", "3/8"], bonne: 1, explication: "1 − (1/2)³." },
      { q: "Dans un arbre, le long d'un chemin, on :", choix: ["additionne", "soustrait", "divise", "multiplie"], bonne: 3, explication: "On additionne ensuite les chemins." },
      { q: "L'espérance de gain d'un jeu équitable est :", choix: ["positive", "négative", "nulle", "égale à 1"], bonne: 2, explication: "Aucun joueur n'est avantagé en moyenne." },
    ],
  },
};
