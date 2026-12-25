// Mathématiques — 2ème Bac Sciences Économiques et SGC (semestre 1).
const md = String.raw;

export default {
  "limites-et-continuite": {
    cours: md`
## Introduction

Un parking de Rabat fait payer 5 DH jusqu'à une heure, puis 8 DH dès que l'heure est dépassée. Après 59 minutes, vous payez 5 DH ; après 61 minutes, 8 DH. Le prix **saute**. La température dehors, au contraire, passe de 20 à 25 degrés en prenant toutes les valeurs intermédiaires.

La **continuité** décrit cette différence, et la **limite** est l'outil qui permet de la calculer. À l'examen national, ce chapitre sert dans presque toute étude de fonction : la première question demande des limites, et l'une des suivantes demande souvent de montrer qu'une équation a une solution unique.

## I. Comprendre une limite

> Dire que $\lim_{x \to a} f(x) = \ell$, c'est dire que $f(x)$ se rapproche autant qu'on veut de $\ell$ quand $x$ se rapproche de $a$.

Avec $f(x) = \frac{1}{x}$ :

| $x$ | 1 | 10 | 100 | 1 000 |
|---|---|---|---|---|
| $f(x)$ | 1 | 0,1 | 0,01 | 0,001 |

Les valeurs s'approchent de $0$ sans jamais l'atteindre : $\lim_{x \to +\infty} \frac{1}{x} = 0$.

Près de $0$, tout dépend du **côté**. À droite, $f(0{,}001) = 1\,000$ ; à gauche, $f(-0{,}001) = -1\,000$. On écrit :

$$\lim_{x \to 0^+} \frac{1}{x} = +\infty \qquad \lim_{x \to 0^-} \frac{1}{x} = -\infty$$

### Les limites à connaître

Pour $n \geq 1$ :

$$\lim_{x \to +\infty} x^n = +\infty \qquad \lim_{x \to \pm\infty} \frac{1}{x^n} = 0 \qquad \lim_{x \to +\infty} \sqrt{x} = +\infty$$

En $-\infty$, $x^n$ tend vers $+\infty$ si $n$ est **pair** et vers $-\infty$ si $n$ est **impair**.

## II. Calculer une limite

### 1. En un point, sans problème

On remplace. $\lim_{x \to 2} (x^2 + 3x) = 4 + 6 = 10$.

### 2. Quotient dont le dénominateur tend vers 0

Si le numérateur tend vers un nombre non nul, la limite est infinie, et il faut étudier le **signe**. Pour $f(x) = \frac{x + 1}{x - 3}$ en $3^+$ : le numérateur tend vers $4$, le dénominateur tend vers $0$ en restant **positif**. Donc $\lim_{x \to 3^+} f(x) = +\infty$. À gauche de $3$, le dénominateur est négatif : la limite est $-\infty$.

### 3. Polynômes et fractions en l'infini

On garde les termes de **plus haut degré** :

$$\lim_{x \to -\infty} (2x^3 - 5x + 1) = \lim_{x \to -\infty} 2x^3 = -\infty$$

$$\lim_{x \to +\infty} \frac{3x^2 - x}{2x^2 + 5} = \lim_{x \to +\infty} \frac{3x^2}{2x^2} = \frac{3}{2}$$

Cette règle vaut **seulement en l'infini**. L'appliquer quand $x$ tend vers $2$ est une faute grave.

### 4. Les formes indéterminées

Quatre cas ne permettent pas de conclure directement :

$$\infty - \infty \qquad 0 \times \infty \qquad \frac{\infty}{\infty} \qquad \frac{0}{0}$$

« Indéterminée » ne veut pas dire « sans limite ». Cela veut dire : **transformez** l'expression.

| Situation | Outil | Exemple |
|---|---|---|
| $\frac{0}{0}$ avec des polynômes | Factoriser par $x - a$ | $\frac{x^2 - 9}{x - 3} = x + 3$, limite $6$ en $3$ |
| Racines carrées | Quantité conjuguée | $\sqrt{x + 1} - \sqrt{x} = \frac{1}{\sqrt{x + 1} + \sqrt{x}}$, limite $0$ |
| $\frac{\infty}{\infty}$ ou $\infty - \infty$ | Terme de plus haut degré | $x^2 - 5x = x^2(1 - \frac{5}{x})$, limite $+\infty$ |

### 5. Les limites et l'ordre

**Théorème des gendarmes** : si $g(x) \leq f(x) \leq h(x)$ et si $g$ et $h$ tendent vers le même réel $\ell$, alors $f$ tend vers $\ell$.

Exemple : pour $x > 0$, $-\frac{1}{x} \leq \frac{\cos x}{x} \leq \frac{1}{x}$. Les deux bornes tendent vers $0$ en $+\infty$, donc $\lim_{x \to +\infty} \frac{\cos x}{x} = 0$.

## III. La continuité

> $f$ est **continue en $a$** si elle est définie en $a$ et si $\lim_{x \to a} f(x) = f(a)$.

Graphiquement, la courbe se trace sans lever le crayon. Le tarif du parking n'est pas continu en $1$ : à gauche la limite est $5$, à droite elle est $8$.

Quand la formule change en $a$, on calcule les **deux** limites. $f$ est continue en $a$ si et seulement si :

$$\lim_{x \to a^-} f(x) = \lim_{x \to a^+} f(x) = f(a)$$

**Exemple.** $f(x) = x^2 + 1$ si $x \leq 2$ et $f(x) = 3x - 1$ si $x > 2$. On a $f(2) = 5$, la limite à gauche vaut $5$, la limite à droite $3 \times 2 - 1 = 5$. La fonction est continue en $2$.

Les polynômes, les fractions rationnelles, la racine carrée, $\ln$ et l'exponentielle sont continus **sur leur domaine**. Leurs sommes, produits, quotients et composées aussi.

## IV. Le théorème des valeurs intermédiaires (TVI)

> Si $f$ est **continue** sur $[a ; b]$, elle prend toutes les valeurs comprises entre $f(a)$ et $f(b)$.

Conséquence très utile : si de plus $f(a) \times f(b) < 0$, l'équation $f(x) = 0$ a **au moins une** solution dans $]a ; b[$. Si $f$ est aussi **strictement monotone**, cette solution est **unique**.

Une image : vous passez d'une rive à l'autre d'un oued par un chemin continu. À un moment, vous avez forcément traversé l'eau.

### La rédaction qui donne tous les points

Montrons que $x^3 + x - 1 = 0$ a une solution unique $\alpha$ dans $]0 ; 1[$.

1. **Continuité** : $f(x) = x^3 + x - 1$ est un polynôme, donc continue sur $[0 ; 1]$.
2. **Monotonie** : $f'(x) = 3x^2 + 1 > 0$, donc $f$ est strictement croissante sur $[0 ; 1]$.
3. **Signes** : $f(0) = -1$ et $f(1) = 1$, donc $f(0) \times f(1) < 0$.
4. **Conclusion** : d'après le TVI, l'équation $f(x) = 0$ admet une solution unique $\alpha$ dans $]0 ; 1[$.

Quatre lignes, quatre éléments. L'oubli de la continuité est la perte de points la plus fréquente.

### Encadrer la solution : la dichotomie

On coupe l'intervalle en deux et l'on garde la moitié où le signe change.

| Intervalle | Milieu $m$ | $f(m)$ | On garde |
|---|---|---|---|
| $[0 ; 1]$ | 0,5 | − 0,375 | $[0{,}5 ; 1]$ |
| $[0{,}5 ; 1]$ | 0,75 | 0,172 | $[0{,}5 ; 0{,}75]$ |
| $[0{,}5 ; 0{,}75]$ | 0,625 | − 0,131 | $[0{,}625 ; 0{,}75]$ |
| $[0{,}625 ; 0{,}75]$ | 0,6875 | 0,012 | $[0{,}625 ; 0{,}6875]$ |

Donc $0{,}625 < \alpha < 0{,}6875$.

## V. Image d'un intervalle

Si $f$ est continue et **strictement croissante** sur $[a ; b]$, alors $f([a ; b]) = [f(a) ; f(b)]$. Si elle est **strictement décroissante**, les bornes s'échangent : $f([a ; b]) = [f(b) ; f(a)]$. Quand une borne est ouverte, on remplace l'image par la limite.

**Exemple.** $f(x) = \frac{1}{x}$ est continue et strictement décroissante sur $]0 ; 2]$. La limite en $0^+$ est $+\infty$ et $f(2) = \frac{1}{2}$, donc $f(]0 ; 2]) = [\frac{1}{2} ; +\infty[$.

## VI. Une application : le seuil de rentabilité

Une coopérative estime son résultat, en milliers de DH, par $B(x) = 2x^3 + x - 40$, où $x$ est la production en centaines d'unités, entre $2$ et $3$. $B$ est continue, $B'(x) = 6x^2 + 1 > 0$, $B(2) = -22$ et $B(3) = 17$. Il existe donc un seul niveau $\alpha$ où le résultat est nul. Comme $B(2{,}6) \approx -2{,}25$ et $B(2{,}7) \approx 2{,}07$, la coopérative devient bénéficiaire entre 260 et 270 unités. Le théorème ne donne pas la valeur exacte ; il garantit qu'elle **existe**, et l'encadrement suffit pour décider.

## VII. Quatre réflexes

- Avant de calculer une limite, regardez **où** va $x$.
- Écrivez « forme indéterminée » avant de transformer.
- Devant $\frac{4}{0}$, étudiez le signe du dénominateur.
- Pour une solution **unique**, citez toujours la stricte monotonie.
`,
    exercices: md`
### Exercice 1 — Calculs de limites

Calculez :

1. $\lim_{x \to +\infty} (-2x^3 + 5x^2 - 7)$
2. $\lim_{x \to -\infty} \frac{4x^2 + 1}{x - 3}$
3. $\lim_{x \to 2} \frac{x^2 - 4}{x - 2}$
4. $\lim_{x \to +\infty} (\sqrt{x + 1} - \sqrt{x})$

<details><summary>Voir le corrigé</summary>

1. Terme de plus haut degré : $\lim_{x \to +\infty} -2x^3 = -\infty$.
2. $\lim_{x \to -\infty} \frac{4x^2}{x} = \lim_{x \to -\infty} 4x = -\infty$.
3. Forme $\frac{0}{0}$ : $\frac{x^2 - 4}{x - 2} = \frac{(x-2)(x+2)}{x - 2} = x + 2$ pour $x \neq 2$, donc la limite vaut $4$.
4. Forme $\infty - \infty$ : on multiplie par l'expression conjuguée :
   $\sqrt{x+1} - \sqrt{x} = \frac{(x+1) - x}{\sqrt{x+1} + \sqrt{x}} = \frac{1}{\sqrt{x+1} + \sqrt{x}}$, donc la limite vaut $0$.

</details>

### Exercice 2 — TVI

Soit $f(x) = x^3 + x - 1$.

1. Montrez que l'équation $f(x) = 0$ admet une unique solution $\alpha$ dans $[0 ; 1]$.
2. Vérifiez que $0{,}5 < \alpha < 0{,}75$.

<details><summary>Voir le corrigé</summary>

1. $f$ est un polynôme, donc **continue** sur $[0 ; 1]$ ; $f'(x) = 3x^2 + 1 > 0$, donc $f$ est **strictement croissante**. $f(0) = -1 < 0$ et $f(1) = 1 > 0$. D'après le TVI, l'équation $f(x) = 0$ admet une **unique** solution $\alpha \in ]0 ; 1[$.
2. $f(0{,}5) = 0{,}125 + 0{,}5 - 1 = -0{,}375 < 0$ et $f(0{,}75) = 0{,}421875 + 0{,}75 - 1 = 0{,}171875 > 0$, donc $0{,}5 < \alpha < 0{,}75$.

</details>

### Exercice 3 — Continuité en un point

Soit $f(x) = \frac{x^2 - 1}{x - 1}$ si $x \neq 1$ et $f(1) = m$. Déterminez $m$ pour que $f$ soit continue en 1.

<details><summary>Voir le corrigé</summary>

Pour $x \neq 1$, $f(x) = x + 1$, donc $\lim_{x \to 1} f(x) = 2$. $f$ est continue en 1 si et seulement si $f(1) = 2$, soit $m = 2$.

</details>

### Exercice 4 — Limites à gauche et à droite

Soit $f(x) = \frac{2x - 1}{x - 4}$.

1. Calculez les limites de $f$ en $4^+$ et en $4^-$.
2. Calculez ses limites en $+\infty$ et en $-\infty$.

<details><summary>Voir le corrigé</summary>

1. En $4$, le numérateur tend vers $7$, positif. En $4^+$, $x - 4 \to 0^+$ : la limite est $+\infty$. En $4^-$, $x - 4 \to 0^-$ : la limite est $-\infty$.
2. $\lim_{x \to \pm\infty} f(x) = \lim_{x \to \pm\infty} \frac{2x}{x} = 2$.

</details>

### Exercice 5 — Raccorder deux formules

Soit $f(x) = x^2 - 2x + 3$ si $x \leq 1$ et $f(x) = ax + 5$ si $x > 1$. Pour quelle valeur de $a$ la fonction est-elle continue en $1$ ?

<details><summary>Voir le corrigé</summary>

$f(1) = 1 - 2 + 3 = 2$, et la limite à gauche vaut aussi $2$. La limite à droite vaut $a + 5$. Il faut $a + 5 = 2$, donc $a = -3$. Pour cette valeur, la fonction est continue en $1$.

</details>

### Exercice 6 — Type examen : équation et encadrement

Soit $g(x) = x^3 + 3x - 5$ sur $\mathbb{R}$.

1. Montrez que $g$ est strictement croissante.
2. Montrez que l'équation $g(x) = 0$ admet une solution unique $\alpha$ dans $]1 ; 2[$.
3. Montrez que $1{,}1 < \alpha < 1{,}2$.
4. Déduisez-en le signe de $g(x)$ sur $\mathbb{R}$.

<details><summary>Voir le corrigé</summary>

1. $g'(x) = 3x^2 + 3 > 0$ pour tout réel $x$ : $g$ est strictement croissante.
2. $g$ est un polynôme, donc continue sur $[1 ; 2]$, et strictement croissante. $g(1) = -1$ et $g(2) = 9$ sont de signes contraires. D'après le TVI, l'équation a une solution unique $\alpha$ dans $]1 ; 2[$.
3. $g(1{,}1) = 1{,}331 + 3{,}3 - 5 = -0{,}369 < 0$ et $g(1{,}2) = 1{,}728 + 3{,}6 - 5 = 0{,}328 > 0$. Donc $1{,}1 < \alpha < 1{,}2$.
4. $g$ est croissante et s'annule en $\alpha$ : $g(x) < 0$ si $x < \alpha$, $g(\alpha) = 0$, $g(x) > 0$ si $x > \alpha$.

</details>
`,
    resume: md`
## L'essentiel — Limites et continuité

- **En l'infini** : un polynôme se comporte comme son terme de plus haut degré.
- **Fraction en l'infini** : quotient des termes de plus haut degré.
- **Nombre non nul sur 0** : limite infinie ; étudier le signe à gauche et à droite.
- **Formes indéterminées** : $\infty - \infty$, $0 \times \infty$, $\frac{\infty}{\infty}$, $\frac{0}{0}$.
- **Outils** : factoriser, simplifier, quantité conjuguée.
- **Gendarmes** : deux bornes de même limite $\ell$ entraînent $f$ vers $\ell$.
- **Continuité en $a$** : $\lim_{x \to a} f(x) = f(a)$.
- **TVI** : continue et $f(a) \times f(b) < 0$, au moins une solution.
- **Unicité** : ajouter la stricte monotonie.
- **Dichotomie** : couper l'intervalle en deux et garder le changement de signe.
`,
    qcm: [
      { q: "La limite en +∞ de (5x² − 3x) / (2x² + 1) est :", choix: ["0", "+∞", "5/2", "−3"], bonne: 2, explication: "Quotient des termes de plus haut degré." },
      { q: "Laquelle est une forme indéterminée ?", choix: ["0 × ∞", "∞ + ∞", "1 / ∞", "2 × ∞"], bonne: 0, explication: "Il faut transformer l'expression." },
      { q: "La limite en 3 de (x² − 9)/(x − 3) est :", choix: ["0", "3", "9", "6"], bonne: 3, explication: "Après simplification : x + 3, donc 6." },
      { q: "La limite de 1/(x − 2) quand x tend vers 2 par la gauche est :", choix: ["+∞", "−∞", "0", "1/2"], bonne: 1, explication: "Le dénominateur est négatif et tend vers 0." },
      { q: "f est continue en a si :", choix: ["f(a) = 0", "f est croissante", "sa limite en a est égale à f(a)", "f est positive"], bonne: 2, explication: "C'est la définition." },
      { q: "Pour obtenir une solution unique avec le TVI, on ajoute :", choix: ["la stricte monotonie", "la positivité", "la parité", "f(a) = f(b)"], bonne: 0, explication: "Sans elle, il peut y avoir plusieurs solutions." },
      { q: "f est continue, f(1) = −2 et f(4) = 3. Alors f(x) = 0 :", choix: ["n'a pas de solution", "a au moins une solution entre 1 et 4", "a une solution en 0", "a exactement deux solutions"], bonne: 1, explication: "Les signes sont contraires." },
      { q: "La limite en −∞ de x³ + x² est :", choix: ["+∞", "0", "1", "−∞"], bonne: 3, explication: "Elle suit x³, de degré impair." },
      { q: "Pour lever une forme indéterminée avec des racines carrées, on utilise souvent :", choix: ["la quantité conjuguée", "la dichotomie", "le TVI", "la parité"], bonne: 0, explication: "Elle fait disparaître la différence de racines." },
      { q: "f est continue et décroissante sur [0 ; 3], f(0) = 7 et f(3) = 1. L'image de [0 ; 3] est :", choix: ["[7 ; 1]", "[0 ; 7]", "[1 ; 7]", "[1 ; 3]"], bonne: 2, explication: "Les bornes s'échangent." },
      { q: "f(x) = 2x si x ≤ 1 et f(x) = x + k si x > 1. f est continue en 1 pour :", choix: ["k = 0", "k = 1", "k = 2", "k = −1"], bonne: 1, explication: "Il faut 1 + k = 2." },
      { q: "Si 2 − 1/x ≤ f(x) ≤ 2 + 1/x pour x > 0, alors f tend en +∞ vers :", choix: ["0", "1", "+∞", "2"], bonne: 3, explication: "Théorème des gendarmes." },
    ],
  },

  "derivation-et-etude-des-fonctions": {
    cours: md`
## Introduction

Le gérant d'une boulangerie de Salé observe ses chiffres. Quand il fait plus de pains, son bénéfice augmente, puis finit par baisser : le four tourne trop, il faut payer des heures en plus. Quel est le meilleur niveau de production ? La réponse se trouve là où la courbe du bénéfice cesse de monter. En mathématiques : là où la **dérivée** s'annule.

L'étude d'une fonction rapporte entre huit et onze points sur vingt à l'examen national. Elle suit toujours le même chemin, que ce chapitre décompose.

## I. Le nombre dérivé

> $f$ est **dérivable en $a$** si $\frac{f(a + h) - f(a)}{h}$ a une limite finie quand $h$ tend vers $0$. Cette limite est le **nombre dérivé** $f'(a)$.

C'est la **pente** de la courbe au point d'abscisse $a$ : positive si la courbe monte, négative si elle descend, nulle si elle est plate.

**Exemple avec la définition.** $f(x) = x^2$ en $3$ :

$$\frac{(3 + h)^2 - 9}{h} = \frac{6h + h^2}{h} = 6 + h$$

Quand $h$ tend vers $0$, on trouve $f'(3) = 6$.

### La tangente

$$y = f'(a)(x - a) + f(a)$$

Pour $f(x) = x^2$ en $3$ : $y = 6(x - 3) + 9 = 6x - 9$.

Une fonction **dérivable** en $a$ est **continue** en $a$. La réciproque est fausse : la valeur absolue est continue en $0$, mais sa courbe y fait un angle.

## II. Calculer une dérivée

| Fonction | Dérivée | Fonction | Dérivée |
|---|---|---|---|
| $k$ | $0$ | $u + v$ | $u' + v'$ |
| $x^n$ | $n x^{n-1}$ | $k u$ | $k u'$ |
| $\frac{1}{x}$ | $-\frac{1}{x^2}$ | $u v$ | $u'v + uv'$ |
| $\sqrt{x}$ | $\frac{1}{2\sqrt{x}}$ | $\frac{u}{v}$ | $\frac{u'v - uv'}{v^2}$ |
| $u^n$ | $n u' u^{n-1}$ | $\sqrt{u}$ | $\frac{u'}{2\sqrt{u}}$ |

**Trois calculs types.**

- $f(x) = 4x^3 - 5x + 2$ : $f'(x) = 12x^2 - 5$.
- $f(x) = \frac{2x + 1}{x - 3}$ : $u' = 2$, $v' = 1$, donc $f'(x) = \frac{2(x - 3) - (2x + 1)}{(x - 3)^2} = \frac{-7}{(x - 3)^2}$.
- $f(x) = (x^2 + 1)^3$ : $f'(x) = 3 \times 2x \times (x^2 + 1)^2 = 6x(x^2 + 1)^2$.

**Conseil** : ne développez jamais le dénominateur $v^2$. Il est positif, et le signe de $f'$ ne dépend alors que du numérateur, que l'on **factorise**.

## III. Du signe de la dérivée aux variations

- $f' > 0$ sur un intervalle : $f$ y est strictement **croissante** ;
- $f' < 0$ : $f$ y est strictement **décroissante** ;
- $f'$ s'annule **en changeant de signe** : $f$ admet un **extremum** local.

La condition sur le signe est essentielle. Pour $f(x) = x^3$, on a $f'(0) = 0$, mais $f'(x) = 3x^2$ reste positive : pas d'extremum.

## IV. Convexité et point d'inflexion

La dérivée seconde $f''$ indique le **sens de la courbure**.

- $f'' > 0$ : la courbe est **convexe**, comme un bol ;
- $f'' < 0$ : elle est **concave**, comme un parapluie ;
- $f''$ s'annule **en changeant de signe** en $a$ : le point d'abscisse $a$ est un **point d'inflexion**.

## V. Asymptotes et branches infinies

| Ce que l'on trouve | Ce que l'on écrit |
|---|---|
| $\lim_{x \to a} f(x) = \pm\infty$ | $x = a$ est asymptote **verticale** |
| $\lim_{x \to +\infty} f(x) = b$ | $y = b$ est asymptote **horizontale** |
| $\lim_{x \to +\infty} [f(x) - (ax + b)] = 0$ | $y = ax + b$ est asymptote **oblique** |

Si $f$ tend vers l'infini sans asymptote évidente, on calcule la limite de $\frac{f(x)}{x}$ :

- **infinie** : branche parabolique de direction l'axe des **ordonnées** ;
- **nulle** : branche parabolique de direction l'axe des **abscisses** ;
- **égale à $a \neq 0$** : on calcule la limite de $f(x) - ax$. Si elle vaut $b$, la droite $y = ax + b$ est asymptote.

« Donner une interprétation géométrique du résultat » signifie toujours : dites laquelle de ces situations vous avez trouvée.

## VI. Une étude complète

Soit $f(x) = \frac{x^2 - 3x + 3}{x - 1}$ sur $\mathbb{R} \setminus \{1\}$.

**1. Une autre écriture.** $f(x) = x - 2 + \frac{1}{x - 1}$. On vérifie : $(x - 2)(x - 1) + 1 = x^2 - 3x + 3$.

**2. Limites.** En $1^+$, $\frac{1}{x - 1} \to +\infty$, donc $f(x) \to +\infty$ ; en $1^-$, $f(x) \to -\infty$. La droite $x = 1$ est asymptote **verticale**. En $+\infty$ et en $-\infty$, $f(x) - (x - 2) = \frac{1}{x - 1} \to 0$ : la droite $y = x - 2$ est asymptote **oblique**.

**3. Dérivée.** $f'(x) = 1 - \frac{1}{(x - 1)^2} = \frac{(x - 1)^2 - 1}{(x - 1)^2} = \frac{x(x - 2)}{(x - 1)^2}$. Son signe est celui de $x(x - 2)$ : positif avant $0$ et après $2$, négatif entre les deux.

**4. Tableau de variations.**

| $x$ | $-\infty$ | | $0$ | | $1$ | | $2$ | | $+\infty$ |
|---|---|---|---|---|---|---|---|---|---|
| $f'(x)$ | | $+$ | $0$ | $-$ | ∥ | $-$ | $0$ | $+$ | |
| $f(x)$ | $-\infty$ | ↗ | $-3$ | ↘ $-\infty$ | ∥ | $+\infty$ ↘ | $1$ | ↗ | $+\infty$ |

**5. Position par rapport à l'oblique.** Le signe de $f(x) - (x - 2)$ est celui de $x - 1$ : la courbe est au-dessus de la droite si $x > 1$, au-dessous si $x < 1$.

**6. Convexité.** $f''(x) = \frac{2}{(x - 1)^3}$ : concave avant $1$, convexe après. Pas de point d'inflexion, car $1$ n'appartient pas au domaine.

## VII. Dériver pour décider : l'exemple de la boulangerie

Le coût de fabrication de $x$ centaines de pains est $C(x) = x^2 + 10x + 400$, en DH. Chaque centaine se vend 90 DH. Le bénéfice est :

$$B(x) = 90x - C(x) = -x^2 + 80x - 400$$

$B'(x) = -2x + 80$ s'annule en $x = 40$, en passant du positif au négatif : c'est un **maximum**. $B(40) = -1\,600 + 3\,200 - 400 = 1\,200$ DH. Le meilleur niveau est de 4 000 pains, pour 1 200 DH de bénéfice.

La dérivée du coût, $C'(x) = 2x + 10$, s'appelle le **coût marginal**. À l'optimum, $C'(40) = 90$ : il est égal au prix de vente. Vous retrouverez ce résultat en économie.

## VIII. Le plan d'une étude, à garder en tête

1. **Domaine** ; parité si elle est utile.
2. **Limites** aux bornes et interprétation géométrique.
3. **Dérivée**, factorisée ; signe.
4. **Tableau** de variations avec les valeurs.
5. **Tangente**, convexité, position relative.
6. **Courbe** : asymptotes d'abord, points remarquables ensuite, tracé en dernier.

Vérifiez la cohérence avant de tracer. Si une flèche monte de $3$ vers $-1$, une erreur s'est glissée dans le signe de $f'$ ou dans un calcul de valeur.

## IX. Lire une courbe sans aucun calcul

Les sujets donnent souvent la courbe et demandent de répondre « graphiquement ». Quatre lectures reviennent.

- **$f(2)$** : partez de $2$ sur l'axe des abscisses, montez jusqu'à la courbe, lisez l'ordonnée.
- **$f'(2)$** : prenez la tangente au point d'abscisse $2$ et calculez sa pente avec deux points faciles à lire. Si elle passe par $(2 ; 3)$ et $(4 ; 7)$, alors $f'(2) = \frac{7 - 3}{4 - 2} = 2$. Une tangente horizontale donne $f'(2) = 0$.
- **Résoudre $f(x) = m$** : tracez la droite horizontale $y = m$ et comptez les points communs avec la courbe.
- **Résoudre $f'(x) \geq 0$** : cherchez les intervalles où la courbe **monte**. Ne regardez pas si elle est au-dessus de l'axe : cela répond à $f(x) \geq 0$.

La confusion entre ces deux dernières questions coûte des points chaque année. Une courbe peut être située sous l'axe et monter ; dans ce cas $f$ est négative et $f'$ positive.

## X. Discuter selon un paramètre

Reprenons $f(x) = x - 2 + \frac{1}{x - 1}$, dont le tableau a été dressé plus haut, et cherchons le nombre de solutions de $f(x) = m$. On lit le tableau intervalle par intervalle.

| Valeur de $m$ | Nombre de solutions |
|---|---|
| $m < -3$ | 2, situées avant $1$ |
| $m = -3$ | 1, égale à $0$ |
| $-3 < m < 1$ | 0 |
| $m = 1$ | 1, égale à $2$ |
| $m > 1$ | 2, situées après $1$ |

Entre le maximum local $-3$ et le minimum local $1$, la droite horizontale passe entre les deux branches et ne rencontre pas la courbe. On remarque au passage que le « maximum » est ici plus petit que le « minimum » : ces mots sont **locaux**, ils décrivent ce qui se passe près d'un point.
`,
    exercices: md`
### Exercice 1 — Dérivées

Calculez la dérivée de : 1) $f(x) = 2x^3 - 5x^2 + 4x - 1$ ; 2) $g(x) = \frac{2x + 1}{x - 3}$ ; 3) $h(x) = (x^2 + 1)^4$ ; 4) $k(x) = \sqrt{3x + 1}$.

<details><summary>Voir le corrigé</summary>

1. $f'(x) = 6x^2 - 10x + 4$.
2. $g'(x) = \frac{2(x - 3) - (2x + 1) \times 1}{(x - 3)^2} = \frac{-7}{(x - 3)^2}$.
3. $h'(x) = 4 \times 2x \times (x^2 + 1)^3 = 8x(x^2 + 1)^3$.
4. $k'(x) = \frac{3}{2\sqrt{3x + 1}}$.

</details>

### Exercice 2 — Étude complète

Soit $f(x) = x^3 - 3x + 1$ définie sur $\mathbb{R}$.

1. Calculez les limites en $\pm\infty$.
2. Étudiez les variations de $f$ et dressez son tableau de variations.
3. Donnez l'équation de la tangente au point d'abscisse 0.
4. Étudiez la convexité et déterminez le point d'inflexion.

<details><summary>Voir le corrigé</summary>

1. $\lim_{x \to +\infty} f(x) = +\infty$ ; $\lim_{x \to -\infty} f(x) = -\infty$ (terme $x^3$).
2. $f'(x) = 3x^2 - 3 = 3(x - 1)(x + 1)$ : positive sur $]-\infty ; -1]$ et $[1 ; +\infty[$, négative sur $[-1 ; 1]$.
   $f(-1) = -1 + 3 + 1 = 3$ (maximum local) ; $f(1) = 1 - 3 + 1 = -1$ (minimum local).

| $x$ | $-\infty$ | | $-1$ | | $1$ | | $+\infty$ |
|---|---|---|---|---|---|---|---|
| $f'(x)$ | | $+$ | $0$ | $-$ | $0$ | $+$ | |
| $f$ | $-\infty$ | ↗ | $3$ | ↘ | $-1$ | ↗ | $+\infty$ |

3. $f'(0) = -3$ et $f(0) = 1$ : $y = -3x + 1$.
4. $f''(x) = 6x$ : négative sur $]-\infty ; 0]$ (concave), positive sur $[0 ; +\infty[$ (convexe). Point d'inflexion : $I(0 ; 1)$.

</details>

### Exercice 3 — Asymptote oblique

Soit $g(x) = x + 2 + \frac{1}{x - 1}$ sur $]1 ; +\infty[$. Montrez que la droite $(D) : y = x + 2$ est asymptote à la courbe en $+\infty$ et étudiez leur position relative.

<details><summary>Voir le corrigé</summary>

$g(x) - (x + 2) = \frac{1}{x - 1} \to 0$ quand $x \to +\infty$ : $(D)$ est **asymptote oblique**. Sur $]1 ; +\infty[$, $\frac{1}{x - 1} > 0$ : la courbe est **au-dessus** de $(D)$.

</details>

### Exercice 4 — Lire un tableau de variations

$f$ est définie sur $[-3 ; 5]$ : elle croît de $-2$ à $4$ sur $[-3 ; 1]$, puis décroît de $4$ à $-1$ sur $[1 ; 5]$. Elle est continue.

1. Donnez le maximum de $f$ et le signe de $f'$.
2. Combien l'équation $f(x) = 0$ a-t-elle de solutions ?
3. Même question pour $f(x) = -1{,}5$.

<details><summary>Voir le corrigé</summary>

1. Maximum : $4$, atteint en $1$. $f' \geq 0$ sur $[-3 ; 1]$ et $f' \leq 0$ sur $[1 ; 5]$.
2. **Deux** : $0$ est compris entre $-2$ et $4$, puis entre $-1$ et $4$. $f$ est continue et strictement monotone sur chaque intervalle.
3. **Une seule**, dans $[-3 ; 1]$ : sur $[1 ; 5]$, $f$ ne descend pas sous $-1$.

</details>

### Exercice 5 — Coût moyen minimal

Un atelier fabrique $x$ objets, avec $x$ dans $]0 ; 60]$. Son coût total est $C(x) = x^2 + 10x + 400$ DH. Le coût moyen est $M(x) = \frac{C(x)}{x}$.

1. Écrivez $M(x)$ sous forme d'une somme et calculez $M'(x)$.
2. Pour quelle production le coût moyen est-il minimal ? Quelle est sa valeur ?

<details><summary>Voir le corrigé</summary>

1. $M(x) = x + 10 + \frac{400}{x}$ et $M'(x) = 1 - \frac{400}{x^2} = \frac{(x - 20)(x + 20)}{x^2}$.
2. Sur $]0 ; 60]$, $M'$ est négative avant $20$ et positive après : minimum en $x = 20$. $M(20) = 20 + 10 + 20 = 50$ DH par objet.

</details>

### Exercice 6 — Type examen : fonction rationnelle

Soit $f(x) = x + 1 + \frac{4}{x + 1}$ sur $]-1 ; +\infty[$.

1. Calculez les limites en $-1^+$ et en $+\infty$ ; interprétez.
2. Montrez que $y = x + 1$ est asymptote en $+\infty$.
3. Montrez que $f'(x) = \frac{(x - 1)(x + 3)}{(x + 1)^2}$ et dressez le tableau de variations.
4. Donnez l'équation de la tangente au point d'abscisse $0$.

<details><summary>Voir le corrigé</summary>

1. En $-1^+$ : $\frac{4}{x + 1} \to +\infty$, donc $f(x) \to +\infty$ ; $x = -1$ est asymptote verticale. En $+\infty$ : $f(x) \to +\infty$.
2. $f(x) - (x + 1) = \frac{4}{x + 1} \to 0$ : $y = x + 1$ est asymptote oblique.
3. $f'(x) = 1 - \frac{4}{(x + 1)^2} = \frac{(x + 1)^2 - 4}{(x + 1)^2} = \frac{(x - 1)(x + 3)}{(x + 1)^2}$. Sur $]-1 ; +\infty[$, $x + 3 > 0$ : le signe est celui de $x - 1$. $f$ décroît sur $]-1 ; 1]$, croît sur $[1 ; +\infty[$, avec un minimum $f(1) = 4$.
4. $f(0) = 5$ et $f'(0) = -3$ : $y = -3x + 5$.

</details>
`,
    resume: md`
## L'essentiel — Dérivation et étude de fonctions

- **Nombre dérivé** : pente de la courbe en un point.
- **Tangente** : $y = f'(a)(x - a) + f(a)$.
- **Produit** : $u'v + uv'$ ; **quotient** : $\frac{u'v - uv'}{v^2}$ ; **puissance** : $n u' u^{n-1}$.
- **Variations** : $f' > 0$ croissante, $f' < 0$ décroissante.
- **Extremum** : $f'$ s'annule **en changeant de signe**.
- **Convexe** si $f'' > 0$, **concave** si $f'' < 0$.
- **Inflexion** : $f''$ s'annule en changeant de signe.
- **Asymptotes** : verticale $x = a$, horizontale $y = b$, oblique $y = ax + b$.
- **Branches paraboliques** : étudier la limite de $\frac{f(x)}{x}$.
- **Économie** : bénéfice maximal quand $B'$ s'annule ; coût marginal $C'$.
`,
    qcm: [
      { q: "La dérivée de 5x³ − 2x est :", choix: ["15x² − 2", "5x² − 2", "15x³ − 2", "15x²"], bonne: 0, explication: "3 × 5 = 15 et l'exposant diminue de 1." },
      { q: "La pente de la tangente à la courbe de f en a est :", choix: ["f(a)", "a", "f'(a)", "f''(a)"], bonne: 2, explication: "C'est le nombre dérivé." },
      { q: "f(x) = x². La tangente au point d'abscisse 1 est :", choix: ["y = x + 1", "y = 2x − 1", "y = 2x + 1", "y = x"], bonne: 1, explication: "y = 2(x − 1) + 1." },
      { q: "f' est négative sur un intervalle. Alors f y est :", choix: ["négative", "croissante", "constante", "décroissante"], bonne: 3, explication: "Le signe de f' donne les variations de f, pas son signe." },
      { q: "f'(a) = 0 garantit-il un extremum ?", choix: ["Non, f' doit aussi changer de signe", "Oui, toujours", "Oui, un maximum", "Oui, un minimum"], bonne: 0, explication: "Contre-exemple : x³ en 0." },
      { q: "La dérivée de 1/(x + 2) est :", choix: ["1/(x + 2)²", "−1/(x + 2)", "−1/(x + 2)²", "ln(x + 2)"], bonne: 2, explication: "Forme 1/v : −v'/v²." },
      { q: "f'' est positive sur I : la courbe y est :", choix: ["concave", "convexe", "décroissante", "une droite"], bonne: 1, explication: "Elle est au-dessus de ses tangentes." },
      { q: "f tend vers 3 en +∞ : la courbe admet pour asymptote :", choix: ["x = 3", "y = 3x", "y = x + 3", "y = 3"], bonne: 3, explication: "Asymptote horizontale." },
      { q: "f(x) = 2x − 1 + 5/x. L'asymptote oblique en +∞ est :", choix: ["y = 2x − 1", "y = 2x", "y = 5", "x = 0"], bonne: 0, explication: "La différence 5/x tend vers 0." },
      { q: "La limite de f(x)/x est +∞ quand x tend vers +∞ : branche parabolique de direction :", choix: ["l'axe des abscisses", "la droite y = x", "l'axe des ordonnées", "aucune"], bonne: 2, explication: "La courbe monte de plus en plus vite." },
      { q: "B(x) = −x² + 60x − 500 est maximal pour :", choix: ["x = 60", "x = 30", "x = 500", "x = 10"], bonne: 1, explication: "B'(x) = −2x + 60 s'annule en 30." },
      { q: "La dérivée de (3x + 1)² est :", choix: ["2(3x + 1)", "9x² + 1", "3(3x + 1)", "6(3x + 1)"], bonne: 3, explication: "n u' u^(n−1) = 2 × 3 × (3x + 1)." },
    ],
  },

  "suites-numeriques": {
    cours: md`
## Introduction

Deux employeurs font une offre à Meriem, avec le même salaire annuel de départ, 48 000 DH. Le premier promet 1 500 DH de plus chaque année ; le second, une hausse de 3 % par an. Quelle offre choisir ?

| Année | Offre A : + 1 500 DH | Offre B : + 3 % |
|---|---|---|
| 0 | 48 000 | 48 000 |
| 1 | 49 500 | 49 440 |
| 2 | 51 000 | 50 923 |
| 3 | 52 500 | 52 451 |
| 4 | 54 000 | 54 024 |

L'offre A est meilleure trois ans, puis B passe devant et ne sera plus jamais rattrapée. A est une suite **arithmétique**, B une suite **géométrique**. Ces deux familles, avec le raisonnement par **récurrence**, forment le premier exercice de presque tous les sujets nationaux : quatre à cinq points faciles à prendre, car les questions s'enchaînent toujours de la même façon.

## I. Définir une suite

- De façon **explicite** : $u_n = 3n + 1$. On calcule $u_{100}$ directement.
- Par **récurrence** : $u_0 = 2$ et $u_{n+1} = 2u_n - 1$. Il faut passer par tous les termes précédents.

## II. Le sens de variation

On étudie le signe de $u_{n+1} - u_n$ : positif, la suite est **croissante** ; négatif, elle est **décroissante**.

Une suite est **majorée** par $M$ si $u_n \leq M$ pour tout $n$, **minorée** par $m$ si $u_n \geq m$, **bornée** si elle est les deux.

## III. Le raisonnement par récurrence

On veut prouver une propriété pour **tous** les entiers. On ne peut pas les vérifier un par un. On fait donc comme avec des dominos : le premier tombe, et chacun fait tomber le suivant.

1. **Initialisation** : la propriété est vraie pour $n = 0$.
2. **Hérédité** : on la suppose vraie pour un entier $n$, on démontre qu'elle est vraie pour $n + 1$.
3. **Conclusion** : elle est vraie pour tout $n$.

### Exemple rédigé

$u_0 = 6$ et $u_{n+1} = \frac{3}{5}u_n + 1$. Montrons que $u_n > \frac{5}{2}$ pour tout $n$.

- **Initialisation** : $u_0 = 6 > \frac{5}{2}$. Vrai.
- **Hérédité** : supposons $u_n > \frac{5}{2}$. Alors $\frac{3}{5}u_n > \frac{3}{5} \times \frac{5}{2} = \frac{3}{2}$, donc $\frac{3}{5}u_n + 1 > \frac{5}{2}$, c'est-à-dire $u_{n+1} > \frac{5}{2}$.
- **Conclusion** : pour tout $n$ de $\mathbb{N}$, $u_n > \frac{5}{2}$.

Dans l'hérédité, partez de l'hypothèse et **reconstruisez** $u_{n+1}$ : multipliez, puis ajoutez.

## IV. Les suites arithmétiques

> On passe d'un terme au suivant en **ajoutant** toujours le même nombre $r$, la **raison** : $u_{n+1} = u_n + r$.

$$u_n = u_0 + nr \qquad u_n = u_p + (n - p)r$$

$$S = \text{nombre de termes} \times \frac{\text{premier} + \text{dernier}}{2}$$

De $u_0$ à $u_n$, il y a $n + 1$ termes, et non $n$. De $u_p$ à $u_n$, il y en a $n - p + 1$.

**Exemple.** Une salle de spectacle a 20 places au premier rang et 2 de plus à chaque rang suivant, sur 15 rangs. Dernier rang : $20 + 14 \times 2 = 48$ places. Total : $15 \times \frac{20 + 48}{2} = 510$ places.

## V. Les suites géométriques

> On passe d'un terme au suivant en **multipliant** par le même nombre $q$, la **raison** : $u_{n+1} = q\,u_n$.

$$u_n = u_0\,q^n \qquad u_n = u_p\,q^{n-p}$$

$$S = \text{premier terme} \times \frac{1 - q^{\text{nombre de termes}}}{1 - q} \quad (q \neq 1)$$

**Augmenter de $t$ %** revient à multiplier par $1 + \frac{t}{100}$ ; baisser de $t$ %, par $1 - \frac{t}{100}$. Un capital placé à intérêts composés est donc une suite géométrique : $C_n = C_0(1 + t)^n$.

**Exemple.** Une voiture achetée 160 000 DH perd 15 % de sa valeur par an. Après quatre ans : $160\,000 \times 0{,}85^4 \approx 83\,521$ DH.

## VI. La limite d'une suite

| Raison $q$ | Limite de $q^n$ |
|---|---|
| $q > 1$ | $+\infty$ |
| $q = 1$ | $1$ |
| $-1 < q < 1$ | $0$ |
| $q \leq -1$ | pas de limite |

Une suite qui a une limite **finie** est **convergente**.

> **Théorème.** Toute suite croissante et majorée est convergente. Toute suite décroissante et minorée est convergente.

La question « Dire pourquoi $(u_n)$ est convergente » attend exactement cette phrase. Attention : le théorème dit que la limite **existe**, pas qu'elle est égale au minorant trouvé.

## VII. L'exercice type, du début à la fin

Reprenons $u_0 = 6$ et $u_{n+1} = \frac{3}{5}u_n + 1$.

**1. Premiers termes.** $u_1 = \frac{18}{5} + 1 = \frac{23}{5}$ et $u_2 = \frac{69}{25} + 1 = \frac{94}{25}$.

**2. Variation.** $u_{n+1} - u_n = -\frac{2}{5}u_n + 1 = -\frac{2}{5}\left(u_n - \frac{5}{2}\right)$. Comme $u_n > \frac{5}{2}$, la différence est négative : la suite est **décroissante**.

**3. Convergence.** Décroissante et minorée par $\frac{5}{2}$, elle converge.

**4. Suite auxiliaire.** On pose $v_n = u_n - \frac{5}{2}$. Alors :

$$v_{n+1} = \frac{3}{5}u_n + 1 - \frac{5}{2} = \frac{3}{5}u_n - \frac{3}{2} = \frac{3}{5}\left(u_n - \frac{5}{2}\right) = \frac{3}{5}v_n$$

$(v_n)$ est géométrique de raison $\frac{3}{5}$ et de premier terme $v_0 = 6 - \frac{5}{2} = \frac{7}{2}$.

**5. Expression de $u_n$.** $v_n = \frac{7}{2}\left(\frac{3}{5}\right)^n$, donc $u_n = \frac{7}{2}\left(\frac{3}{5}\right)^n + \frac{5}{2}$. Contrôle avec $n = 0$ : $\frac{7}{2} + \frac{5}{2} = 6$. Juste.

**6. Limite.** $-1 < \frac{3}{5} < 1$, donc $\left(\frac{3}{5}\right)^n \to 0$ et $\lim u_n = \frac{5}{2}$.

### D'où vient le nombre 5/2 ?

Il vérifie $\ell = \frac{3}{5}\ell + 1$ : c'est le **point fixe** de la relation. Si l'énoncé ne donne pas la suite auxiliaire, vous pouvez le retrouver ainsi. C'est aussi un bon moyen de contrôler votre limite.

## VIII. Quand la relation est une fraction

Avec $u_{n+1} = \frac{4u_n - 2}{u_n + 1}$ et $u_0 = 3$, l'énoncé propose par exemple $v_n = \frac{u_n - 2}{u_n - 1}$. On remplace $u_{n+1}$, on réduit au même dénominateur, et les dénominateurs se simplifient :

$$v_{n+1} = \frac{(4u_n - 2) - 2(u_n + 1)}{(4u_n - 2) - (u_n + 1)} = \frac{2u_n - 4}{3u_n - 3} = \frac{2}{3}v_n$$

Pour revenir à $u_n$, on isole : $v_n(u_n - 1) = u_n - 2$ donne $u_n = \frac{v_n - 2}{v_n - 1}$. Comme $v_n \to 0$, la limite de $(u_n)$ est $2$.

## IX. Les pièges

- Confondre $u_{n+1}$ (le terme suivant) et $u_n + 1$ (le terme plus un).
- Écrire « géométrique » sans donner la raison **et** le premier terme.
- Vérifier trois termes et conclure « pour tout $n$ » : un contrôle n'est pas une preuve.
- Oublier les parenthèses dans $\left(\frac{3}{5}\right)^n$.

## X. Retrouver une raison à partir de deux termes

$(u_n)$ est géométrique, de raison positive, avec $u_2 = 12$ et $u_4 = 48$. On écrit $u_4 = u_2 \times q^{4 - 2}$, donc $q^2 = 4$ et $q = 2$. Puis $u_0 = \frac{u_2}{q^2} = 3$. Pour une suite arithmétique, on utiliserait de la même façon $u_4 = u_2 + 2r$. Dans les deux cas, c'est l'**écart entre les rangs** qui compte, pas les rangs eux-mêmes. Terminez toujours par une vérification : $3, 6, 12, 24, 48$.
`,
    exercices: md`
### Exercice 1 — Suite arithmétique

$(u_n)$ est arithmétique avec $u_3 = 11$ et $u_7 = 23$.

1. Calculez la raison et $u_0$.
2. Calculez $S = u_0 + u_1 + \dots + u_{20}$.

<details><summary>Voir le corrigé</summary>

1. $u_7 = u_3 + 4r$ donc $23 = 11 + 4r$, soit $r = 3$ ; $u_0 = u_3 - 3r = 11 - 9 = 2$.
2. $u_{20} = 2 + 20 \times 3 = 62$ ; $S = \frac{21 \times (2 + 62)}{2} = 672$.

</details>

### Exercice 2 — Suite récurrente (type examen)

On considère $u_0 = 2$ et $u_{n+1} = \frac{1}{2} u_n + 3$. On pose $v_n = u_n - 6$.

1. Montrez que $(v_n)$ est géométrique ; précisez sa raison et son premier terme.
2. Exprimez $v_n$ puis $u_n$ en fonction de $n$.
3. Calculez $\lim u_n$.
4. Calculez $S_n = v_0 + v_1 + \dots + v_{n-1}$.

<details><summary>Voir le corrigé</summary>

1. $v_{n+1} = u_{n+1} - 6 = \frac{1}{2} u_n + 3 - 6 = \frac{1}{2} u_n - 3 = \frac{1}{2}(u_n - 6) = \frac{1}{2} v_n$.
   $(v_n)$ est géométrique de raison $q = \frac{1}{2}$ et de premier terme $v_0 = 2 - 6 = -4$.
2. $v_n = -4 \left(\frac{1}{2}\right)^n$ et $u_n = 6 - 4\left(\frac{1}{2}\right)^n$.
3. $-1 < \frac{1}{2} < 1$ donc $\lim \left(\frac{1}{2}\right)^n = 0$ et $\lim u_n = 6$.
4. $S_n = -4 \times \frac{1 - \left(\frac{1}{2}\right)^n}{1 - \frac{1}{2}} = -8\left(1 - \left(\frac{1}{2}\right)^n\right)$.

</details>

### Exercice 3 — Intérêts composés

Un capital de 50 000 DH est placé à 4 % par an, intérêts composés.

1. Quel est le capital après 5 ans ?
2. Au bout de combien d'années dépasse-t-il 70 000 DH ?

<details><summary>Voir le corrigé</summary>

1. $C_5 = 50\,000 \times 1{,}04^5 \approx 60\,832{,}65$ DH.
2. On cherche $n$ tel que $1{,}04^n > 1{,}4$ : $n > \frac{\ln 1{,}4}{\ln 1{,}04} \approx 8{,}58$, donc **9 ans**.

</details>

### Exercice 4 — Récurrence et variation

$u_0 = 1$ et $u_{n+1} = \frac{1}{4}u_n + 3$.

1. Montrez par récurrence que $u_n < 4$ pour tout $n$.
2. Montrez que $(u_n)$ est croissante, puis qu'elle converge.

<details><summary>Voir le corrigé</summary>

1. $u_0 = 1 < 4$. Supposons $u_n < 4$ : alors $\frac{1}{4}u_n < 1$ et $\frac{1}{4}u_n + 3 < 4$, donc $u_{n+1} < 4$. La propriété est vraie pour tout $n$.
2. $u_{n+1} - u_n = 3 - \frac{3}{4}u_n = \frac{3}{4}(4 - u_n) > 0$ : la suite est croissante. Croissante et majorée par $4$, elle **converge**.

</details>

### Exercice 5 — Épargner chaque mois

Sami met 200 DH de côté en janvier, puis 25 DH de plus chaque mois que le mois précédent.

1. Combien met-il en décembre ?
2. Combien a-t-il épargné dans l'année ?

<details><summary>Voir le corrigé</summary>

1. Suite arithmétique, premier terme $u_1 = 200$, raison $25$ : $u_{12} = 200 + 11 \times 25 = 475$ DH.
2. $S = 12 \times \frac{200 + 475}{2} = 4\,050$ DH.

</details>

### Exercice 6 — Type examen : relation avec une fraction

$u_0 = 3$ et $u_{n+1} = \frac{4u_n - 2}{u_n + 1}$. On admet que $u_n > 2$ pour tout $n$. On pose $v_n = \frac{u_n - 2}{u_n - 1}$.

1. Calculez $u_1$, $v_0$ et $v_1$.
2. Vérifiez que $u_{n+1} - u_n = \frac{-(u_n - 1)(u_n - 2)}{u_n + 1}$ et déduisez-en la variation de $(u_n)$.
3. $(v_n)$ est géométrique de raison $\frac{2}{3}$ (démontré dans le cours). Exprimez $v_n$, puis $u_n$ en fonction de $n$, et donnez la limite.

<details><summary>Voir le corrigé</summary>

1. $u_1 = \frac{12 - 2}{4} = \frac{5}{2}$ ; $v_0 = \frac{1}{2}$ ; $v_1 = \frac{1/2}{3/2} = \frac{1}{3}$, soit bien $\frac{2}{3} \times \frac{1}{2}$.
2. $u_{n+1} - u_n = \frac{4u_n - 2 - u_n^2 - u_n}{u_n + 1} = \frac{-(u_n^2 - 3u_n + 2)}{u_n + 1} = \frac{-(u_n - 1)(u_n - 2)}{u_n + 1}$. Comme $u_n > 2$, la différence est négative : la suite est **décroissante**.
3. $v_n = \frac{1}{2}\left(\frac{2}{3}\right)^n$ et $u_n = \frac{v_n - 2}{v_n - 1}$. $v_n \to 0$, donc $\lim u_n = \frac{-2}{-1} = 2$.

</details>
`,
    resume: md`
## L'essentiel — Suites numériques

- **Croissante** : $u_{n+1} - u_n \geq 0$ ; **décroissante** : $u_{n+1} - u_n \leq 0$.
- **Récurrence** : initialisation, hérédité, conclusion.
- **Arithmétique** : $u_n = u_0 + nr$ ; somme = nombre de termes × moyenne des extrêmes.
- **Géométrique** : $u_n = u_0 q^n$ ; somme = premier terme × $\frac{1 - q^{N}}{1 - q}$, $N$ étant le nombre de termes.
- De $u_0$ à $u_n$ : $n + 1$ termes.
- **Limite de $q^n$** : $0$ si $-1 < q < 1$, $+\infty$ si $q > 1$.
- **Convergence** : croissante et majorée, ou décroissante et minorée.
- **Suite auxiliaire** : montrer $v_{n+1} = q\,v_n$, puis revenir à $u_n$.
- **Point fixe** : résoudre $\ell = f(\ell)$ pour contrôler la limite.
- **Hausse de $t$ %** : multiplier par $1 + \frac{t}{100}$.
`,
    qcm: [
      { q: "u₀ = 4 et uₙ₊₁ = uₙ + 3 : u₁₀ vaut :", choix: ["30", "34", "37", "40"], bonne: 1, explication: "4 + 10 × 3 = 34." },
      { q: "Une hausse de 8 % par an correspond à une suite géométrique de raison :", choix: ["0,08", "8", "1,8", "1,08"], bonne: 3, explication: "1 + 8/100." },
      { q: "Combien de termes y a-t-il de u₀ à u₂₀ ?", choix: ["21", "20", "19", "22"], bonne: 0, explication: "20 − 0 + 1 = 21." },
      { q: "La limite de (2/3)ⁿ est :", choix: ["2/3", "1", "0", "+∞"], bonne: 2, explication: "La raison est comprise entre −1 et 1." },
      { q: "Une suite croissante et majorée est :", choix: ["géométrique", "convergente", "nulle", "constante"], bonne: 1, explication: "Théorème de convergence monotone." },
      { q: "uₙ = 2 × 3ⁿ est une suite :", choix: ["géométrique de raison 3", "arithmétique de raison 3", "géométrique de raison 2", "arithmétique de raison 2"], bonne: 0, explication: "Chaque terme est multiplié par 3." },
      { q: "1 + 2 + 3 + … + 100 vaut :", choix: ["5 000", "10 100", "4 950", "5 050"], bonne: 3, explication: "100 × (1 + 100)/2." },
      { q: "La deuxième étape d'une récurrence est :", choix: ["l'initialisation", "la conclusion", "l'hérédité", "la limite"], bonne: 2, explication: "On suppose la propriété vraie au rang n et on la démontre au rang n + 1." },
      { q: "uₙ₊₁ = uₙ/2 + 5 converge vers :", choix: ["10", "5", "2", "0"], bonne: 0, explication: "Le point fixe vérifie L = L/2 + 5." },
      { q: "uₙ₊₁ − uₙ = −3 pour tout n : la suite est :", choix: ["croissante", "constante", "géométrique", "décroissante"], bonne: 3, explication: "C'est une suite arithmétique de raison −3." },
      { q: "vₙ = uₙ − 2 et vₙ = 5 × (1/4)ⁿ : alors uₙ =", choix: ["5 × (1/4)ⁿ − 2", "3 × (1/4)ⁿ", "5 × (1/4)ⁿ + 2", "(5/4)ⁿ + 2"], bonne: 2, explication: "uₙ = vₙ + 2." },
      { q: "10 000 DH placés à 5 % composés pendant 2 ans donnent :", choix: ["11 000 DH", "11 025 DH", "10 500 DH", "10 250 DH"], bonne: 1, explication: "10 000 × 1,05² = 11 025." },
    ],
  },

  "fonctions-logarithmiques": {
    cours: md`
## Introduction

Vous placez 10 000 DH à 6 % par an. Dans combien d'années aurez-vous 20 000 DH ? Il faut résoudre $1{,}06^n = 2$. L'inconnue se trouve dans l'**exposant**, et ni l'addition ni la division ne permettent de l'attraper. Le **logarithme** est l'outil qui fait descendre l'exposant.

On trouve $n = \frac{\ln 2}{\ln 1{,}06} \approx 11{,}9$ : il faudra douze ans.

Quatre sujets nationaux récents sur cinq contiennent une étude de fonction avec $\ln$. Trois choses suffisent pour réussir : le domaine, les limites de référence et la dérivée.

## I. La fonction ln

> La fonction **logarithme népérien**, notée $\ln$, est la primitive de $x \mapsto \frac{1}{x}$ sur $]0 ; +\infty[$ qui s'annule en $1$.

On en tire immédiatement :

- $\ln x$ n'existe que pour $x > 0$ ;
- $(\ln x)' = \frac{1}{x}$, toujours positive : $\ln$ est **strictement croissante** ;
- $\ln 1 = 0$ et $\ln e = 1$, avec $e \approx 2{,}718$.

| $x$ | $\frac{1}{e}$ | $1$ | $2$ | $e$ | $e^2$ | $10$ |
|---|---|---|---|---|---|---|
| $\ln x$ | $-1$ | $0$ | $0{,}69$ | $1$ | $2$ | $2{,}30$ |

La fonction croît très lentement : pour passer de $\ln x = 1$ à $\ln x = 10$, il faut aller de $2{,}7$ à plus de $22\,000$.

### Le signe de ln

- $\ln x < 0$ si $0 < x < 1$ ;
- $\ln x = 0$ si $x = 1$ ;
- $\ln x > 0$ si $x > 1$.

Ce petit tableau de signes sert dans la moitié des questions. Apprenez-le.

## II. Les règles de calcul

Pour $a > 0$ et $b > 0$ :

$$\ln(ab) = \ln a + \ln b \qquad \ln\frac{a}{b} = \ln a - \ln b$$

$$\ln(a^n) = n\ln a \qquad \ln\frac{1}{a} = -\ln a \qquad \ln\sqrt{a} = \frac{1}{2}\ln a$$

Le logarithme transforme les **produits en sommes**. En revanche, il n'existe **aucune** formule pour $\ln(a + b)$. Écrire $\ln(a + b) = \ln a + \ln b$ est l'erreur la plus répandue du chapitre.

**Exemple.** $\ln 72 = \ln(2^3 \times 3^2) = 3\ln 2 + 2\ln 3$.

## III. Équations et inéquations

$$\ln a = \ln b \iff a = b \qquad \ln x = k \iff x = e^k$$

$$\ln a < \ln b \iff a < b \qquad \ln x \leq k \iff 0 < x \leq e^k$$

### La méthode en trois temps

1. **Domaine** : chaque expression placée sous $\ln$ doit être strictement positive.
2. **Résolution** : regrouper en un seul $\ln$ de chaque côté, puis supprimer les $\ln$.
3. **Tri** : garder uniquement les solutions du domaine.

**Exemple.** $\ln(x) + \ln(x - 3) = \ln 4$. Domaine : $x > 3$. On obtient $x(x - 3) = 4$, soit $x^2 - 3x - 4 = 0$, donc $x = 4$ ou $x = -1$. Seul $4$ est dans le domaine : $S = \{4\}$.

**Avec un changement de variable.** $(\ln x)^2 - 5\ln x + 6 = 0$. On pose $X = \ln x$ : $X^2 - 5X + 6 = 0$ donne $X = 2$ ou $X = 3$, donc $x = e^2$ ou $x = e^3$.

## IV. Les limites de référence

$$\lim_{x \to 0^+} \ln x = -\infty \qquad \lim_{x \to +\infty} \ln x = +\infty$$

$$\lim_{x \to +\infty} \frac{\ln x}{x} = 0 \qquad \lim_{x \to 0^+} x\ln x = 0 \qquad \lim_{x \to 1} \frac{\ln x}{x - 1} = 1$$

Les deux du milieu se retiennent par une phrase : **face à une puissance de $x$, le logarithme perd toujours**. La dernière est le nombre dérivé de $\ln$ en $1$, que l'examen de 2023 demandait de retrouver.

**Lever une indétermination.** Pour $f(x) = x - \ln x$ en $+\infty$, on a la forme $\infty - \infty$. On met $x$ en facteur : $f(x) = x\left(1 - \frac{\ln x}{x}\right)$. La parenthèse tend vers $1$, donc $f(x) \to +\infty$.

## V. Dériver avec ln

$$(\ln u)' = \frac{u'}{u}$$

- $f(x) = \ln(3x + 1)$ : $f'(x) = \frac{3}{3x + 1}$.
- $f(x) = x\ln x - x$ : $f'(x) = \ln x + 1 - 1 = \ln x$. Retenez ce résultat : il donne une **primitive de $\ln$**.
- $f(x) = (\ln x)^2$ : forme $u^2$, donc $f'(x) = 2 \times \frac{1}{x} \times \ln x$.

## VI. Une étude de type national

Soit $f(x) = (\ln x)^2 - 2\ln x$ sur $]0 ; +\infty[$.

**1. Limites.** On écrit $f(x) = \ln x(\ln x - 2)$. En $0^+$, les deux facteurs tendent vers $-\infty$, donc $f(x) \to +\infty$ : la droite $x = 0$ est asymptote **verticale**. En $+\infty$, les deux tendent vers $+\infty$, donc $f(x) \to +\infty$.

**2. Dérivée.** $f'(x) = \frac{2\ln x}{x} - \frac{2}{x} = \frac{2(\ln x - 1)}{x}$. Comme $x > 0$, le signe est celui de $\ln x - 1$ : négatif si $x < e$, positif si $x > e$.

**3. Variations.** $f$ décroît sur $]0 ; e]$, croît sur $[e ; +\infty[$, avec un minimum $f(e) = 1 - 2 = -1$.

**4. Zéros.** $f(x) = 0 \iff \ln x = 0$ ou $\ln x = 2 \iff x = 1$ ou $x = e^2$. La courbe coupe l'axe des abscisses en deux points.

**5. Signe.** D'après le tableau : $f(x) > 0$ sur $]0 ; 1[$ et sur $]e^2 ; +\infty[$, et $f(x) < 0$ sur $]1 ; e^2[$.

**6. Branche infinie.** On admet que $\lim_{x \to +\infty} \frac{(\ln x)^2}{x} = 0$. Alors $\frac{f(x)}{x} \to 0$ : branche parabolique de direction l'axe des **abscisses**.

## VII. Le logarithme décimal

$$\log x = \frac{\ln x}{\ln 10} \qquad \log(10^n) = n$$

On l'utilise en chimie et pour mesurer les séismes. Quand la magnitude augmente d'une unité, l'amplitude des ondes est multipliée par dix.

## VIII. Résoudre une inéquation avec un exposant

Une machine de 90 000 DH perd 20 % de sa valeur chaque année. Quand vaudra-t-elle moins de 30 000 DH ?

$$90\,000 \times 0{,}8^n < 30\,000 \iff 0{,}8^n < \frac{1}{3} \iff n\ln 0{,}8 < -\ln 3$$

On divise par $\ln 0{,}8$, qui est **négatif** : le sens de l'inégalité **change**.

$$n > \frac{\ln 3}{-\ln 0{,}8} \approx 4{,}92$$

La réponse est la cinquième année. Contrôle : $90\,000 \times 0{,}8^5 \approx 29\,491$ DH, et l'année précédente $36\,864$ DH.

## IX. Avant de rendre la copie

- Le **domaine** est-il écrit au début ?
- Les solutions trouvées appartiennent-elles à ce domaine ?
- Ai-je changé le sens de l'inégalité en divisant par un logarithme négatif ?
- Ai-je confondu $(\ln x)^2$ et $\ln(x^2)$ ? Le premier est un carré ; le second vaut $2\ln x$ pour $x > 0$.

## X. Deux exemples pour ne plus confondre les écritures

**Calculer avec des valeurs données.** On sait que $\ln 2 \approx 0{,}7$ et $\ln 3 \approx 1{,}1$. Sans calculatrice :

- $\ln 12 = \ln(2^2 \times 3) = 2\ln 2 + \ln 3 \approx 1{,}4 + 1{,}1 = 2{,}5$ ;
- $\ln 1{,}5 = \ln\frac{3}{2} = \ln 3 - \ln 2 \approx 0{,}4$ ;
- $\ln\sqrt{6} = \frac{1}{2}(\ln 2 + \ln 3) \approx 0{,}9$.

On commence toujours par écrire le nombre avec des $2$ et des $3$, puis on applique les règles.

**Comparer quatre expressions voisines** en $x = e^2$ :

| Expression | Valeur |
|---|---|
| $\ln x$ | $2$ |
| $(\ln x)^2$ | $4$ |
| $\ln(x^2)$ | $4$ |
| $\ln x + 2$ | $4$ |

Les trois dernières coïncident, par hasard. Reprenez avec $x = e^3$ : on obtient $3$, $9$, $6$ et $5$. Un seul essai ne prouve donc jamais une égalité ; en revanche, un seul essai **suffit** pour montrer qu'une égalité est fausse. Servez-vous de cette idée quand vous doutez d'une formule.

## XI. La tangente à la courbe de ln

Au point d'abscisse $1$ : $\ln 1 = 0$ et la pente vaut $\frac{1}{1} = 1$, donc la tangente a pour équation $y = x - 1$. La dérivée seconde $-\frac{1}{x^2}$ est négative : la courbe est **concave**, elle reste sous ses tangentes. On obtient l'inégalité $\ln x \leq x - 1$ pour tout $x > 0$, que l'exercice 2 démontre d'une autre manière.
`,
    exercices: md`
### Exercice 1 — Simplifications et équations

1. Simplifiez $A = \ln 12 - \ln 3 + 2\ln 2$ et $B = \ln\sqrt{e} + \ln\frac{1}{e^2}$.
2. Résolvez $\ln(2x - 1) = \ln(x + 3)$.
3. Résolvez $\ln(x - 1) + \ln(x + 1) = \ln 3$.

<details><summary>Voir le corrigé</summary>

1. $A = \ln\frac{12}{3} + \ln 4 = \ln 4 + \ln 4 = \ln 16 = 4\ln 2$ ; $B = \frac{1}{2} - 2 = -\frac{3}{2}$.
2. Domaine : $2x - 1 > 0$ et $x + 3 > 0$, soit $x > \frac{1}{2}$. Alors $2x - 1 = x + 3 \iff x = 4$, qui convient : $S = \{4\}$.
3. Domaine : $x > 1$. $\ln((x-1)(x+1)) = \ln 3 \iff x^2 - 1 = 3 \iff x^2 = 4$ ; $x = 2$ (seule solution du domaine) : $S = \{2\}$.

</details>

### Exercice 2 — Étude de fonction (type examen)

Soit $f(x) = x - 1 - \ln x$ sur $]0 ; +\infty[$.

1. Calculez $\lim_{x \to 0^+} f(x)$ et $\lim_{x \to +\infty} f(x)$ (on écrira $f(x) = x\left(1 - \frac{1}{x} - \frac{\ln x}{x}\right)$).
2. Étudiez les variations de $f$.
3. Déduisez-en que pour tout $x > 0$, $\ln x \leq x - 1$.

<details><summary>Voir le corrigé</summary>

1. En $0^+$ : $\ln x \to -\infty$ donc $-\ln x \to +\infty$ et $\lim f(x) = +\infty$.
   En $+\infty$ : $\frac{1}{x} \to 0$ et $\frac{\ln x}{x} \to 0$, donc $f(x) = x(1 - \dots) \to +\infty$.
2. $f'(x) = 1 - \frac{1}{x} = \frac{x - 1}{x}$ : négative sur $]0 ; 1]$, positive sur $[1 ; +\infty[$. Minimum : $f(1) = 0$.
3. Le minimum de $f$ est $0$, donc $f(x) \geq 0$ pour tout $x > 0$, c'est-à-dire $\ln x \leq x - 1$.

</details>

### Exercice 3 — Dérivées

Calculez la dérivée de : 1) $g(x) = \ln(x^2 + 1)$ ; 2) $h(x) = x \ln x$ ; 3) $k(x) = \frac{\ln x}{x}$.

<details><summary>Voir le corrigé</summary>

1. $g'(x) = \frac{2x}{x^2 + 1}$.
2. $h'(x) = \ln x + x \times \frac{1}{x} = \ln x + 1$.
3. $k'(x) = \frac{\frac{1}{x} \times x - \ln x}{x^2} = \frac{1 - \ln x}{x^2}$.

</details>

### Exercice 4 — Domaines et inéquations

1. Donnez le domaine de $f(x) = \ln(5 - x)$ et de $g(x) = \ln(x^2 - 4)$.
2. Résolvez $\ln x \leq 3$ et $\ln(2x - 1) > 0$.

<details><summary>Voir le corrigé</summary>

1. $5 - x > 0$ donne $x < 5$ : $D_f = ]-\infty ; 5[$. $x^2 - 4 > 0$ donne $x < -2$ ou $x > 2$ : $D_g = ]-\infty ; -2[ \cup ]2 ; +\infty[$.
2. $\ln x \leq 3 \iff 0 < x \leq e^3$ : $S = ]0 ; e^3]$. Pour la seconde, domaine $x > \frac{1}{2}$ et $2x - 1 > 1$, donc $x > 1$ : $S = ]1 ; +\infty[$.

</details>

### Exercice 5 — Combien d'années ?

1. Une ville de 200 000 habitants croît de 2 % par an. Quand dépassera-t-elle 250 000 habitants ?
2. Un placement double en dix ans. Quel est son taux annuel ?

<details><summary>Voir le corrigé</summary>

1. $1{,}02^n > 1{,}25 \iff n > \frac{\ln 1{,}25}{\ln 1{,}02} \approx 11{,}27$ : la **douzième** année.
2. $(1 + t)^{10} = 2$ donne $1 + t = 2^{1/10} = e^{\frac{\ln 2}{10}} \approx 1{,}0718$ : environ **7,2 %** par an.

</details>

### Exercice 6 — Type examen : fonction auxiliaire

**Partie A.** $g(x) = x^2 - 1 + \ln x$ sur $]0 ; +\infty[$.

1. Montrez que $g$ est strictement croissante et calculez $g(1)$.
2. Déduisez-en le signe de $g(x)$.

**Partie B.** $f(x) = x - \frac{\ln x}{x}$ sur $]0 ; +\infty[$.

3. Calculez les limites aux bornes et montrez que $y = x$ est asymptote en $+\infty$.
4. Montrez que $f'(x) = \frac{g(x)}{x^2}$ et dressez le tableau de variations.
5. Étudiez la position de la courbe par rapport à la droite $y = x$.

<details><summary>Voir le corrigé</summary>

1. $g'(x) = 2x + \frac{1}{x} > 0$ sur $]0 ; +\infty[$ ; $g(1) = 0$.
2. $g(x) < 0$ sur $]0 ; 1[$ et $g(x) > 0$ sur $]1 ; +\infty[$.
3. En $0^+$ : $\ln x \to -\infty$ et $\frac{1}{x} \to +\infty$, donc $-\frac{\ln x}{x} \to +\infty$ et $f(x) \to +\infty$. En $+\infty$ : $\frac{\ln x}{x} \to 0$, donc $f(x) \to +\infty$ et $f(x) - x \to 0$ : $y = x$ est asymptote oblique.
4. $\left(\frac{\ln x}{x}\right)' = \frac{1 - \ln x}{x^2}$, donc $f'(x) = 1 - \frac{1 - \ln x}{x^2} = \frac{x^2 - 1 + \ln x}{x^2} = \frac{g(x)}{x^2}$. $f$ décroît sur $]0 ; 1]$ et croît sur $[1 ; +\infty[$, minimum $f(1) = 1$.
5. $f(x) - x = -\frac{\ln x}{x}$ : positif sur $]0 ; 1[$ (courbe au-dessus), nul en $1$, négatif sur $]1 ; +\infty[$ (courbe au-dessous).

</details>
`,
    resume: md`
## L'essentiel — Fonctions logarithmiques

- **Domaine** : $\ln x$ existe seulement si $x > 0$.
- $\ln 1 = 0$ ; $\ln e = 1$ ; $(\ln x)' = \frac{1}{x}$ ; $\ln$ est strictement croissante.
- **Signe** : négatif sur $]0 ; 1[$, positif sur $]1 ; +\infty[$.
- **Calcul** : $\ln(ab) = \ln a + \ln b$ ; $\ln(a^n) = n\ln a$ ; rien pour $\ln(a + b)$.
- **Équations** : domaine, résolution, tri ; $\ln x = k \iff x = e^k$.
- **Limites** : $-\infty$ en $0^+$, $+\infty$ en $+\infty$.
- **Croissances comparées** : $\frac{\ln x}{x} \to 0$ et $x\ln x \to 0$.
- **Dérivée** : $(\ln u)' = \frac{u'}{u}$ ; $x\ln x - x$ est une primitive de $\ln$.
- **Exposant inconnu** : prendre le $\ln$ des deux membres.
- Diviser par un logarithme **négatif** change le sens de l'inégalité.
`,
    qcm: [
      { q: "ln x existe pour :", choix: ["tout réel x", "x ≥ 0", "x > 0", "x ≠ 0"], bonne: 2, explication: "Le domaine est ]0 ; +∞[." },
      { q: "ln 6 est égal à :", choix: ["ln 2 + ln 3", "ln 2 × ln 3", "ln 4 + ln 2", "6 ln 1"], bonne: 0, explication: "6 = 2 × 3." },
      { q: "La solution de ln x = 2 est :", choix: ["2e", "100", "ln 2", "e²"], bonne: 3, explication: "ln x = k équivaut à x = e^k." },
      { q: "ln(0,5) est :", choix: ["positif", "négatif", "nul", "non défini"], bonne: 1, explication: "0,5 est compris entre 0 et 1." },
      { q: "La limite de (ln x)/x en +∞ est :", choix: ["0", "1", "+∞", "e"], bonne: 0, explication: "Croissance comparée." },
      { q: "La dérivée de ln(x² + 3) est :", choix: ["1/(x² + 3)", "2x ln(x² + 3)", "2x/(x² + 3)", "2x + 3"], bonne: 2, explication: "u'/u avec u = x² + 3." },
      { q: "Pour x > 0, ln(x²) est égal à :", choix: ["(ln x)²", "2 ln x", "ln x + 2", "x ln 2"], bonne: 1, explication: "ln(aⁿ) = n ln a." },
      { q: "La limite de ln x en 0⁺ est :", choix: ["0", "1", "+∞", "−∞"], bonne: 3, explication: "La droite x = 0 est asymptote verticale." },
      { q: "Une primitive de ln x sur ]0 ; +∞[ est :", choix: ["1/x", "(ln x)²/2", "x ln x − x", "x ln x"], bonne: 2, explication: "Sa dérivée est ln x + 1 − 1." },
      { q: "L'ensemble des solutions de ln x < 1 est :", choix: ["]0 ; e[", "]−∞ ; e[", "]0 ; 1[", "]e ; +∞["], bonne: 0, explication: "Il faut aussi x > 0." },
      { q: "0,9ⁿ < 0,5 équivaut à :", choix: ["n < ln 0,5 / ln 0,9", "n < 0,5/0,9", "n > ln 0,9 / ln 0,5", "n > ln 0,5 / ln 0,9"], bonne: 3, explication: "ln 0,9 est négatif : l'inégalité change de sens." },
      { q: "ln(e³) − ln(1/e) vaut :", choix: ["2", "4", "3", "e²"], bonne: 1, explication: "3 − (−1) = 4." },
    ],
  },
};
