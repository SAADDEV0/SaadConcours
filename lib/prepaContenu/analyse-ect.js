// Prépa ECT — Mathématiques : Analyse. Compléments par chapitre : description SEO, résumé,
// exercices 2 à 6, QCM. Écrit le 2026-11-21 pour l'exercice d'analyse de l'épreuve de mathématiques
// du CNAEM option ECT ; d'abord publié comme chapitres 9 à 12 de maths_cours (FSJES), puis séparé
// le même jour (les cours de prépa ne se mélangent pas aux cours de licence, lib/prepa.js).
const md = String.raw;

const chapitres = {
  1: {
    titre: "Primitives et calcul intégral",
    description: "Primitives usuelles, intégrale et aire, Chasles, intégration par parties, changement de variable, coût total, surplus et valeur actuelle : cours et exercices.",
    resume: md`
## L'essentiel — Primitives et calcul intégral

- $F$ est une primitive de $f$ si $F' = f$ ; les autres primitives sont $F + C$.
- Formes à reconnaître : $u'u^n \to \dfrac{u^{n+1}}{n+1}$ ; $\dfrac{u'}{u} \to \ln\lvert u\rvert$ ; $u'e^u \to e^u$ ; $e^{ax} \to \dfrac{1}{a}e^{ax}$.
- $\displaystyle\int_a^b f(x)\,dx = F(b) - F(a)$ ; si $f \ge 0$, c'est l'aire sous la courbe.
- Linéarité, Chasles $\int_a^c = \int_a^b + \int_b^c$, positivité et croissance (pour encadrer).
- Valeur moyenne : $\mu = \dfrac{1}{b - a}\displaystyle\int_a^b f$.
- IPP : $\displaystyle\int_a^b uv' = \big[uv\big]_a^b - \int_a^b u'v$ ; dériver $x^n$ ou $\ln x$, intégrer l'exponentielle.
- Primitive de $\ln x$ : $x\ln x - x$.
- Changement de variable : $\displaystyle\int_a^b g(u(x))\,u'(x)\,dx = \int_{u(a)}^{u(b)} g(t)\,dt$ (changer les bornes).
- $CT(Q) = CF + \displaystyle\int_0^Q C_m$ ; $SC = \displaystyle\int_0^{q_0} D - p_0q_0$ ; $SP = p_0q_0 - \displaystyle\int_0^{q_0} S$.
- Flux continu : $VA = \displaystyle\int_0^T Re^{-rt}\,dt = \frac{R}{r}\left(1 - e^{-rT}\right)$.
`,
    exercices: md`
### Exercice 2 — Trois intégrales types

Calculez :
1. $A = \displaystyle\int_0^2 \frac{2x + 1}{x^2 + x + 1}\,dx$ ;
2. $B = \displaystyle\int_0^1 x^2 e^{x}\,dx$ (deux intégrations par parties) ;
3. $C = \displaystyle\int_0^1 \frac{dx}{2x + 1}$.

<details><summary>Voir le corrigé</summary>

**1)** Le numérateur est la dérivée du dénominateur (qui est strictement positif) : $A = \big[\ln(x^2 + x + 1)\big]_0^2 = \ln 7 - \ln 1 = \mathbf{\ln 7} \approx 1{,}946$.

**2)** Première IPP avec $u = x^2$, $v' = e^x$ : $B = \big[x^2e^x\big]_0^1 - \displaystyle\int_0^1 2xe^x\,dx = e - 2\int_0^1 xe^x\,dx$. Le cours a établi $\int_0^1 xe^x\,dx = 1$ (seconde IPP avec $u = x$). Donc $B = \mathbf{e - 2} \approx 0{,}718$.

**3)** Forme $\dfrac{1}{2}\cdot\dfrac{u'}{u}$ avec $u = 2x + 1 > 0$ : $C = \dfrac{1}{2}\big[\ln(2x + 1)\big]_0^1 = \mathbf{\dfrac{\ln 3}{2}} \approx 0{,}549$.

</details>

### Exercice 3 — Surplus sur le marché de la tomate

Sur un marché de gros de la région du Souss, la demande inverse de tomates est $D(q) = 70 - 2q$ et l'offre inverse $S(q) = 10 + q$ ($q$ en centaines de tonnes, prix en centaines de DH la tonne ; chiffres d'illustration).

1. Déterminez l'équilibre.
2. Calculez le surplus des consommateurs et celui des producteurs.
3. Quel est le surplus total ? Que représente-t-il ?

<details><summary>Voir le corrigé</summary>

**1)** $70 - 2q = 10 + q$ donne $q_0 = \mathbf{20}$ et $p_0 = \mathbf{30}$.

**2)** $SC = \displaystyle\int_0^{20} (70 - 2q)\,dq - 30 \times 20 = \big[70q - q^2\big]_0^{20} - 600 = 1\,000 - 600 = \mathbf{400}$.
$SP = 30 \times 20 - \displaystyle\int_0^{20} (10 + q)\,dq = 600 - \left[10q + \frac{q^2}{2}\right]_0^{20} = 600 - 400 = \mathbf{200}$.

**3)** Surplus total : $400 + 200 = \mathbf{600}$ (en unités de prix × quantité, soit 600 × 100 × 100 = 6 millions de DH). C'est le gain que l'échange procure à l'ensemble des acheteurs et des vendeurs ; il est maximal à l'équilibre concurrentiel, ce qui permet de mesurer la perte sèche d'une taxe.

</details>

### Exercice 4 — Changement de variable

Calculez les intégrales suivantes :
1. $I = \displaystyle\int_0^1\frac{x}{(1 + x^2)^2}\,dx$, avec $t = 1 + x^2$ ;
2. $J = \displaystyle\int_0^{\ln 2}\frac{e^x}{1 + e^x}\,dx$, avec $t = 1 + e^x$ ;
3. $K = \displaystyle\int_0^1\frac{dx}{1 + \sqrt{x}}$, avec $t = \sqrt{x}$.

<details><summary>Voir le corrigé</summary>

**1)** $dt = 2x\,dx$ ; les bornes 0 et 1 deviennent 1 et 2. $I = \dfrac{1}{2}\displaystyle\int_1^2\frac{dt}{t^2} = \frac{1}{2}\left[-\frac{1}{t}\right]_1^2 = \mathbf{\frac{1}{4}}$.

**2)** $dt = e^x\,dx$ ; les bornes deviennent 2 et 3. $J = \displaystyle\int_2^3\frac{dt}{t} = \mathbf{\ln\frac{3}{2}} \approx 0{,}405$.

**3)** $x = t^2$, donc $dx = 2t\,dt$, et les bornes restent 0 et 1. $K = \displaystyle\int_0^1\frac{2t}{1 + t}\,dt = 2\int_0^1\left(1 - \frac{1}{1 + t}\right)dt = \mathbf{2 - 2\ln 2} \approx 0{,}614$.

</details>

### Exercice 5 — Du coût marginal au bénéfice

Une entreprise de Settat produit $q$ tonnes d'un engrais. Son coût marginal est $C_m(q) = 3q^2 - 12q + 20$, en milliers de DH par tonne, et ses coûts fixes sont de 100 milliers de DH.
1. Déterminez le coût total $C(q)$.
2. Calculez la valeur moyenne du coût marginal entre 2 et 6 tonnes.
3. Le prix de vente est de 56 milliers de DH la tonne. Pour quelle quantité le bénéfice est-il maximal ? Que vaut-il ?

<details><summary>Voir le corrigé</summary>

**1)** $C(q) = C(0) + \displaystyle\int_0^qC_m(t)\,dt = \mathbf{q^3 - 6q^2 + 20q + 100}$.

**2)** $\dfrac{1}{6 - 2}\displaystyle\int_2^6C_m(t)\,dt = \dfrac{C(6) - C(2)}{4} = \dfrac{220 - 124}{4} = \mathbf{24}$ milliers de DH par tonne.

**3)** $B(q) = 56q - C(q)$ et $B'(q) = 56 - C_m(q) = -3q^2 + 12q + 36 = -3(q - 6)(q + 2)$. Sur $[0, +\infty[$, $B'$ est positive avant 6 et négative après : le bénéfice est maximal pour $\mathbf{q = 6}$ tonnes. Il vaut $336 - 220 = \mathbf{116}$ milliers de DH.

</details>

### Exercice 6 — Une fonction définie par une intégrale

Pour $x \ge 1$, on pose $F(x) = \displaystyle\int_1^x\frac{\ln t}{t^2}\,dt$.
1. Justifiez que $F$ est dérivable, calculez $F'(x)$ et donnez le sens de variation de $F$.
2. Calculez $F(x)$ par une intégration par parties.
3. Déterminez $F(e)$ et la limite de $F$ en $+\infty$. Interprétez.

<details><summary>Voir le corrigé</summary>

**1)** $t \mapsto \dfrac{\ln t}{t^2}$ est continue sur $[1, +\infty[$, donc $F$ est la primitive qui s'annule en 1 : elle est dérivable et $\mathbf{F'(x) = \dfrac{\ln x}{x^2}} \ge 0$. $F$ est **croissante**.

**2)** On pose $u(t) = \ln t$ et $v'(t) = \dfrac{1}{t^2}$, donc $v(t) = -\dfrac{1}{t}$. $F(x) = \left[-\dfrac{\ln t}{t}\right]_1^x + \displaystyle\int_1^x\frac{dt}{t^2} = \mathbf{1 - \frac{1 + \ln x}{x}}$.

**3)** $F(e) = \mathbf{1 - \dfrac{2}{e}} \approx 0{,}264$. Par croissances comparées, $\dfrac{\ln x}{x} \to 0$, donc $F(x) \to \mathbf{1}$ : l'aire sous la courbe, prolongée à l'infini, est finie. C'est une intégrale convergente (chapitre 3).

</details>
`,
    qcm: [
      { q: "Une primitive de 6x² est :", choix: ["12x", "6x³", "2x³", "3x²"], bonne: 2, explication: "La dérivée de 2x³ est 6x²." },
      { q: "Deux primitives d'une même fonction sur un intervalle :", choix: ["Diffèrent d'une constante", "Sont égales", "Sont opposées", "N'ont aucun lien"], bonne: 0, explication: "Leur différence a une dérivée nulle." },
      { q: "Une primitive de 2x/(x² + 1) est :", choix: ["(x² + 1)²", "1/(x² + 1)", "2 ln x", "ln(x² + 1)"], bonne: 3, explication: "Forme u'/u." },
      { q: "L'intégrale de 0 à 1 de x e^x vaut :", choix: ["e", "1", "e − 1", "1/2"], bonne: 1, explication: "IPP : [x e^x] − ∫ e^x = e − (e − 1)." },
      { q: "Une primitive de ln x sur ]0, +∞[ est :", choix: ["x ln x − x", "x ln x", "1/x", "ln² x"], bonne: 0, explication: "Sa dérivée vaut ln x + 1 − 1." },
      { q: "La relation de Chasles permet d'écrire l'intégrale de a à c comme :", choix: ["Le produit de deux intégrales", "La différence des bornes", "La somme des intégrales de a à b et de b à c", "L'intégrale de c à a"], bonne: 2, explication: "Additivité par rapport à l'intervalle." },
      { q: "La valeur moyenne de x² sur [0, 3] vaut :", choix: ["1", "4,5", "9", "3"], bonne: 3, explication: "(1/3) × 27/3 = 3." },
      { q: "Le coût total s'obtient à partir du coût marginal :", choix: ["En l'intégrant et en ajoutant le coût fixe", "En le dérivant", "En le multipliant par Q", "En le divisant par Q"], bonne: 0, explication: "CT est la primitive de Cm qui vaut CF en 0." },
      { q: "Avec D(q) = 100 − 2q et un prix de 40, le surplus du consommateur vaut :", choix: ["1 200", "900", "2 100", "600"], bonne: 1, explication: "Triangle de base 30 et de hauteur 60." },
      { q: "Lors d'un changement de variable t = u(x), il faut aussi :", choix: ["Dériver deux fois", "Multiplier par x", "Supprimer la constante", "Changer les bornes"], bonne: 3, explication: "Les bornes deviennent u(a) et u(b)." },
      { q: "La dérivée de F(x) = intégrale de 0 à x de e^(−t²) dt est :", choix: ["−2x e^(−x²)", "e^(−x²)", "e^(−x²) − 1", "On ne peut pas la calculer"], bonne: 1, explication: "F est la primitive de t ↦ e^(−t²) qui s'annule en 0." },
      { q: "L'intégrale de −2 à 2 de x³ vaut :", choix: ["8", "4", "16", "0"], bonne: 3, explication: "La fonction est impaire et l'intervalle est symétrique." },
    ],
  },

  2: {
    titre: "Fonctions de deux variables : dérivées partielles et optimisation",
    description: "Dérivées partielles, élasticités, Cobb-Douglas et Euler, hessienne, critère rt − s², optimisation sous contrainte et lagrangien : exercices corrigés.",
    resume: md`
## L'essentiel — Fonctions de deux variables

- Courbe de niveau : $f(x, y) = c$ (isoquante, courbe d'indifférence).
- $f'_x$ : dériver par rapport à $x$, $y$ constant ; c'est une grandeur **marginale** (productivité marginale, utilité marginale).
- TMS ou TMST : $\dfrac{f'_x}{f'_y}$.
- Élasticité partielle : $e_{f/x} = \dfrac{x f'_x}{f}$ ; Cobb-Douglas $AK^\alpha L^\beta$ : élasticités $\alpha$ et $\beta$.
- Homogène de degré $k$ : $f(tx, ty) = t^kf(x, y)$ ; Euler : $xf'_x + yf'_y = kf$ ; rendements d'échelle selon $\alpha + \beta$ comparé à 1.
- Schwarz : $f''_{xy} = f''_{yx}$ ; notations $r = f''_{xx}$, $s = f''_{xy}$, $t = f''_{yy}$.
- Point critique : $f'_x = f'_y = 0$.
- $rt - s^2 > 0$ et $r < 0$ : maximum ; $r > 0$ : minimum ; $rt - s^2 < 0$ : point-selle ; $= 0$ : pas de conclusion.
- Sous contrainte $g = c$ : substitution, ou $\mathcal{L} = f + \lambda(c - g)$ et $\mathcal{L}'_x = \mathcal{L}'_y = \mathcal{L}'_\lambda = 0$.
- $\lambda$ = gain de l'optimum pour une unité de contrainte en plus (utilité marginale du revenu, coût marginal, valeur d'une unité de capacité).
`,
    exercices: md`
### Exercice 2 — Minimiser le coût d'une production donnée

Une conserverie de Safi produit selon $Q = K^{0{,}5}L^{0{,}5}$. Le prix d'une unité de capital est de 4 (milliers de DH) et celui d'une unité de travail de 9. Elle doit produire $Q = 60$.

1. Écrivez le lagrangien du problème de minimisation du coût $C = 4K + 9L$.
2. Déterminez la combinaison optimale et le coût minimal.
3. Calculez $\lambda$ et interprétez-le.

<details><summary>Voir le corrigé</summary>

**1)** $\mathcal{L} = 4K + 9L + \lambda\left(60 - K^{0{,}5}L^{0{,}5}\right)$.

**2)** $\mathcal{L}'_K = 4 - 0{,}5\lambda K^{-0{,}5}L^{0{,}5} = 0$ et $\mathcal{L}'_L = 9 - 0{,}5\lambda K^{0{,}5}L^{-0{,}5} = 0$. Le rapport des deux donne $\dfrac{L}{K} = \dfrac{4}{9}$, soit $K = \dfrac{9}{4}L$. Dans la contrainte : $\sqrt{\frac{9}{4}L^2} = 1{,}5L = 60$, d'où $L = \mathbf{40}$ et $K = \mathbf{90}$. Coût minimal : $4 \times 90 + 9 \times 40 = \mathbf{720}$ milliers de DH.

**3)** $4 = 0{,}5\lambda\sqrt{40/90} = 0{,}5\lambda \times \frac{2}{3} = \frac{\lambda}{3}$, donc $\lambda = \mathbf{12}$ : c'est le **coût marginal**. Une unité produite en plus coûte environ 12 milliers de DH. Les rendements étant constants, le coût est proportionnel : $C(Q) = 12Q$, et l'on retrouve $12 \times 60 = 720$.

</details>

### Exercice 3 — Minimum ou point-selle ?

Déterminez et classez les points critiques de :
1. $f(x, y) = x^2 + xy + y^2 - 3x - 6y$ ;
2. $g(x, y) = xy - x - y$.

<details><summary>Voir le corrigé</summary>

**1)** $f'_x = 2x + y - 3 = 0$ et $f'_y = x + 2y - 6 = 0$. On obtient $x = 0$ et $y = 3$. $r = 2$, $s = 1$, $t = 2$ : $rt - s^2 = 3 > 0$ et $r > 0$, **minimum** local, $f(0, 3) = 9 - 18 = \mathbf{-9}$.

**2)** $g'_x = y - 1 = 0$ et $g'_y = x - 1 = 0$ : point critique $(1, 1)$. $r = 0$, $s = 1$, $t = 0$ : $rt - s^2 = -1 < 0$, **point-selle**. En effet $g(1 + h, 1 + k) = -1 + hk$ est tantôt supérieur, tantôt inférieur à $g(1, 1) = -1$ selon le signe de $hk$.

</details>

### Exercice 4 — Approcher une petite variation

Soit $f(x, y) = x^2y + 3xy^2$.
1. Calculez les dérivées partielles de $f$.
2. Donnez leurs valeurs au point $(1, 2)$.
3. Déduisez-en une valeur approchée de $f(1{,}01 ; 1{,}98)$, sans calculatrice.

<details><summary>Voir le corrigé</summary>

**1)** $f'_x(x, y) = \mathbf{2xy + 3y^2}$ et $f'_y(x, y) = \mathbf{x^2 + 6xy}$.

**2)** $f'_x(1, 2) = 4 + 12 = \mathbf{16}$ et $f'_y(1, 2) = 1 + 12 = \mathbf{13}$.

**3)** $f(1, 2) = 2 + 12 = 14$. Pour de petites variations, $\Delta f \approx f'_x\,\Delta x + f'_y\,\Delta y = 16 \times 0{,}01 + 13 \times (-0{,}02) = -0{,}10$. Donc $f(1{,}01 ; 1{,}98) \approx \mathbf{13{,}90}$. Le calcul exact donne 13,8986 : l'erreur est d'environ 0,001.

</details>

### Exercice 5 — Une entreprise à deux produits

Une coopérative de Berkane vend $x$ tonnes de clémentines et $y$ tonnes d'oranges. Les prix, en centaines de DH, dépendent des quantités : $p_1 = 60 - 2x$ et $p_2 = 50 - y$. Le coût total est $C(x, y) = 10x + 10y + 2xy$ (chiffres d'illustration).
1. Écrivez le bénéfice $B(x, y)$.
2. Déterminez son point critique.
3. Vérifiez que c'est un maximum et calculez les prix et le bénéfice.

<details><summary>Voir le corrigé</summary>

**1)** $B(x, y) = (60 - 2x)x + (50 - y)y - 10x - 10y - 2xy = \mathbf{-2x^2 - y^2 - 2xy + 50x + 40y}$.

**2)** $B'_x = -4x - 2y + 50 = 0$ et $B'_y = -2y - 2x + 40 = 0$. Par différence, $-2x + 10 = 0$, donc $x = 5$, puis $y = 15$. Le point critique est $\mathbf{(5, 15)}$.

**3)** $r = -4$, $s = -2$ et $t = -2$, donc $rt - s^2 = 8 - 4 = 4 > 0$ et $r < 0$ : c'est un **maximum**. Les prix sont $p_1 = 50$ et $p_2 = 35$ centaines de DH. $B(5, 15) = -50 - 225 - 150 + 250 + 600 = \mathbf{425}$ centaines de DH, soit 42 500 DH.

</details>

### Exercice 6 — Le multiplicateur, une information utile

Un étudiant de Meknès consacre un budget $R = 80$ DH à deux biens de prix 4 DH et 2 DH. Son utilité est $U(x, y) = xy$.
1. Trouvez les quantités optimales par substitution.
2. Retrouvez-les avec le lagrangien et donnez $\lambda$.
3. Exprimez l'utilité maximale en fonction de $R$ et vérifiez l'interprétation de $\lambda$.

<details><summary>Voir le corrigé</summary>

**1)** $4x + 2y = 80$ donne $y = 40 - 2x$. On maximise $g(x) = 40x - 2x^2$ : $g'(x) = 40 - 4x$ s'annule en $x = 10$, en passant de positif à négatif. L'optimum est $\mathbf{x = 10, y = 20}$ et $U = 200$.

**2)** $L = xy + \lambda(80 - 4x - 2y)$. $L'_x = y - 4\lambda = 0$ et $L'_y = x - 2\lambda = 0$, donc $y = 2x$. La contrainte donne $8x = 80$ : on retrouve $(10, 20)$, avec $\mathbf{\lambda = 5}$.

**3)** Avec un budget $R$ : $x = \dfrac{R}{8}$ et $y = \dfrac{R}{4}$, donc $U^*(R) = \mathbf{\dfrac{R^2}{32}}$. Sa dérivée est $\dfrac{R}{16}$, qui vaut 5 pour $R = 80$ : c'est bien $\lambda$. Un dirham de budget en plus augmente l'utilité d'environ 5.

</details>
`,
    qcm: [
      { q: "La dérivée partielle de x³y² par rapport à y est :", choix: ["3x²y²", "2x³y", "6x²y", "x³"], bonne: 1, explication: "x est traité comme une constante." },
      { q: "Pour Q = 4K^0,5 L^0,5 avec K = 25 et L = 16, la productivité marginale du travail vaut :", choix: ["2,5", "1,6", "80", "5"], bonne: 0, explication: "2 × 5 / 4." },
      { q: "Dans une Cobb-Douglas A K^α L^β, l'élasticité de la production au travail vaut :", choix: ["α", "α + β", "β", "A"], bonne: 2, explication: "Les exposants sont les élasticités." },
      { q: "Une Cobb-Douglas avec α + β = 1,2 présente des rendements d'échelle :", choix: ["Décroissants", "Constants", "Nuls", "Croissants"], bonne: 3, explication: "Homogène de degré supérieur à 1." },
      { q: "L'identité d'Euler pour une fonction homogène de degré k s'écrit :", choix: ["x f'x + y f'y = k f", "f'x = f'y", "f(tx, ty) = t f", "r t − s² = k"], bonne: 0, explication: "Somme des dérivées pondérées par les variables." },
      { q: "Au point critique, rt − s² > 0 et r < 0 : on a :", choix: ["Un minimum", "Un maximum", "Un point-selle", "Rien de certain"], bonne: 1, explication: "Critère de Monge." },
      { q: "Au point critique, rt − s² < 0 : on a :", choix: ["Un minimum", "Un maximum", "Un extremum global", "Un point-selle"], bonne: 3, explication: "Ni maximum ni minimum." },
      { q: "Le théorème de Schwarz affirme que :", choix: ["f''xx = f''yy", "f'x = f'y", "f''xy = f''yx", "rt = s²"], bonne: 2, explication: "Les dérivées croisées sont égales." },
      { q: "À l'optimum du consommateur, le TMS est égal :", choix: ["Au revenu", "Au rapport des prix", "À l'utilité", "À λ"], bonne: 1, explication: "Ux/Uy = px/py." },
      { q: "Dans une minimisation du coût sous contrainte de production, λ représente :", choix: ["Le coût fixe", "Le prix du capital", "Le coût marginal", "La production"], bonne: 2, explication: "Coût d'une unité produite en plus." },
      { q: "En un point, f′x = 3 et f′y = −1. Si x augmente de 0,1 et y de 0,2, f varie d'environ :", choix: ["+0,5", "+0,1", "−0,1", "+0,3"], bonne: 1, explication: "3 × 0,1 − 1 × 0,2 = 0,1." },
      { q: "Une courbe de niveau de f est l'ensemble des points (x, y) où :", choix: ["f(x, y) est constante", "f est maximale", "Les dérivées partielles sont nulles", "x = y"], bonne: 0, explication: "Les isoquantes et les courbes d'indifférence sont des courbes de niveau." },
    ],
  },

  3: {
    titre: "Intégrales généralisées et suites d'intégrales",
    description: "Intégrales généralisées, Riemann, critères de comparaison, densités, suites d'intégrales et récurrences par IPP : le niveau du CNAEM ECT, exercices corrigés.",
    resume: md`
## L'essentiel — Intégrales généralisées et suites d'intégrales

- $\displaystyle\int_a^{+\infty} f$ converge si $\displaystyle\lim_{A \to +\infty}\int_a^A f$ existe et est finie ; même idée en une borne où $f$ n'est pas définie.
- $\displaystyle\int_0^{+\infty}e^{-ax}dx = \frac{1}{a}$ ($a > 0$) ; $\displaystyle\int_0^{+\infty}x^ne^{-x}dx = n!$.
- Riemann : $\displaystyle\int_1^{+\infty}\frac{dx}{x^\alpha}$ converge ssi $\alpha > 1$ ; $\displaystyle\int_0^1\frac{dx}{x^\alpha}$ converge ssi $\alpha < 1$.
- Fonctions **positives** : comparaison ($0 \le f \le g$), négligeabilité ($f = o(g)$), équivalence ($f \sim g$ : même nature).
- Croissances comparées : $x^ne^{-ax} \to 0$ en $+\infty$, donc $x^ne^{-ax} = o(1/x^2)$.
- Densité : $f \ge 0$, continue sauf en un nombre fini de points, $\int_{\mathbb{R}} f = 1$ ; $E(X) = \int xf$, $V(X) = E(X^2) - E(X)^2$.
- Récurrence entre intégrales : IPP sur $[0, A]$, puis $A \to +\infty$.
- Monotonie de $(I_n)$ : signe de $I_{n+1} - I_n$ écrite comme **une** intégrale.
- Limite : encadrer l'intégrande, intégrer (croissance de l'intégrale), gendarmes.
- $I_n = \int_0^1 \frac{x^n}{1 + x}dx$ : $I_n + I_{n+1} = \frac{1}{n + 1}$, $I_n \to 0$, $\sum_{k=1}^n\frac{(-1)^{k-1}}{k} \to \ln 2$.
`,
    exercices: md`
### Exercice 2 — La suite $K_n = \int_0^1 x^ne^x\,dx$

1. Calculez $K_0$.
2. Montrez par une IPP que $K_{n+1} = e - (n + 1)K_n$ pour tout $n$. Calculez $K_1$ et $K_2$.
3. Montrez que $0 \le K_n \le \dfrac{e}{n + 1}$ et déduisez-en la limite de $(K_n)$.

<details><summary>Voir le corrigé</summary>

**1)** $K_0 = \big[e^x\big]_0^1 = \mathbf{e - 1}$.

**2)** Avec $u = x^{n+1}$, $v' = e^x$ : $K_{n+1} = \big[x^{n+1}e^x\big]_0^1 - (n + 1)\displaystyle\int_0^1 x^ne^x dx = e - (n + 1)K_n$. Donc $K_1 = e - (e - 1) = \mathbf{1}$ et $K_2 = e - 2 \approx \mathbf{0{,}718}$ (on retrouve l'exercice 2 du chapitre 1).

**3)** Sur $[0, 1]$, $0 \le x^ne^x \le ex^n$, donc $0 \le K_n \le e\displaystyle\int_0^1 x^ndx = \frac{e}{n + 1}$. Par le théorème des gendarmes, $\mathbf{K_n \to 0}$.

</details>

### Exercice 3 — Une densité sans variance

Soit $f(x) = \dfrac{2}{(1 + x)^3}$ pour $x \ge 0$ et $f(x) = 0$ pour $x < 0$.

1. Montrez que $f$ est une densité de probabilité.
2. Soit $X$ de densité $f$. Montrez que $E(X)$ existe et vaut 1 (on pourra écrire $\frac{x}{(1+x)^3} = \frac{1}{(1+x)^2} - \frac{1}{(1+x)^3}$).
3. $X$ admet-elle une variance ?

<details><summary>Voir le corrigé</summary>

**1)** $f$ est positive, continue sauf en 0. $\displaystyle\int_0^A \frac{2}{(1 + x)^3}dx = \left[-\frac{1}{(1 + x)^2}\right]_0^A = 1 - \frac{1}{(1 + A)^2} \to 1$. C'est une densité.

**2)** $\displaystyle\int_0^A \frac{2x}{(1 + x)^3}dx = \int_0^A \frac{2}{(1 + x)^2}dx - \int_0^A \frac{2}{(1 + x)^3}dx = \left(2 - \frac{2}{1 + A}\right) - \left(1 - \frac{1}{(1 + A)^2}\right) \to 2 - 1 = 1$. Donc $\mathbf{E(X) = 1}$.

**3)** $x^2f(x) = \dfrac{2x^2}{(1 + x)^3} \sim \dfrac{2}{x}$ en $+\infty$ ; ces fonctions sont positives et $\int_1^{+\infty}\frac{dx}{x}$ diverge : $E(X^2)$ n'existe pas, $X$ **n'a pas de variance**. Une espérance finie n'entraîne pas une variance finie.

</details>

### Exercice 4 — Convergence et calcul

Dites si chaque intégrale converge. Si oui, calculez-la.
1. $\displaystyle\int_1^{+\infty}\frac{dx}{x(x + 1)}$
2. $\displaystyle\int_2^{+\infty}\frac{dx}{x\ln x}$
3. $\displaystyle\int_0^1\ln x\,dx$
4. $\displaystyle\int_0^{+\infty}\frac{x}{1 + x^2}\,dx$

<details><summary>Voir le corrigé</summary>

**1)** $\dfrac{1}{x(x + 1)} = \dfrac{1}{x} - \dfrac{1}{x + 1}$, donc $\displaystyle\int_1^A = \ln\frac{A}{A + 1} + \ln 2 \to \mathbf{\ln 2}$. L'intégrale **converge**.

**2)** $\displaystyle\int_2^A\frac{dx}{x\ln x} = \ln(\ln A) - \ln(\ln 2) \to +\infty$. L'intégrale **diverge**.

**3)** Le problème est en 0. $\displaystyle\int_a^1\ln x\,dx = [x\ln x - x]_a^1 = -1 - a\ln a + a \to \mathbf{-1}$. L'intégrale **converge**.

**4)** $\displaystyle\int_0^A\frac{x}{1 + x^2}\,dx = \frac{1}{2}\ln(1 + A^2) \to +\infty$. L'intégrale **diverge**, bien que la fonction tende vers 0.

</details>

### Exercice 5 — La valeur d'un parking

Un parking d'Oujda rapporte 12 000 DH par an, de façon continue. Avec un taux continu de 5 %, un revenu reçu à la date $t$ vaut aujourd'hui $12\,000\,e^{-0{,}05t}$ (chiffres d'illustration).
1. Calculez la valeur actuelle des revenus sur $T$ années, puis à l'infini.
2. En combien d'années obtient-on la moitié de cette valeur totale ?
3. Que devient la valeur totale si le revenu augmente de façon continue de 2 % par an ?

<details><summary>Voir le corrigé</summary>

**1)** $V(T) = \displaystyle\int_0^T12\,000\,e^{-0{,}05t}\,dt = \mathbf{240\,000\left(1 - e^{-0{,}05T}\right)}$, qui tend vers **240 000 DH**.

**2)** $1 - e^{-0{,}05T} = 0{,}5$ donne $T = \dfrac{\ln 2}{0{,}05} \approx \mathbf{13{,}9}$ ans.

**3)** On intègre $12\,000\,e^{0{,}02t}e^{-0{,}05t} = 12\,000\,e^{-0{,}03t}$. La valeur devient $\dfrac{12\,000}{0{,}03} = \mathbf{400\,000}$ DH. L'intégrale ne converge que si la croissance du revenu reste inférieure au taux d'actualisation.

</details>

### Exercice 6 — Une famille d'intégrales et une densité

Pour $n \in \mathbb{N}$, on pose $J_n = \displaystyle\int_0^{+\infty}x^ne^{-2x}\,dx$. On admet que ces intégrales convergent.
1. Calculez $J_0$ et montrez que $J_{n+1} = \dfrac{n + 1}{2}J_n$.
2. Déduisez-en $J_n$ en fonction de $n$.
3. Pour quelle valeur de $c$ la fonction $f(x) = cx^2e^{-2x}$ si $x \ge 0$, nulle sinon, est-elle une densité ?
4. Calculez l'espérance et la variance d'une variable $X$ de densité $f$.

<details><summary>Voir le corrigé</summary>

**1)** $J_0 = \dfrac{1}{2}$. Sur $[0, A]$, on intègre par parties avec $u(x) = x^{n+1}$ et $v'(x) = e^{-2x}$ : $\displaystyle\int_0^Ax^{n+1}e^{-2x}\,dx = -\frac{A^{n+1}e^{-2A}}{2} + \frac{n + 1}{2}\int_0^Ax^ne^{-2x}\,dx$. Quand $A \to +\infty$, le crochet tend vers 0 par croissances comparées, d'où le résultat.

**2)** Par récurrence, $\mathbf{J_n = \dfrac{n!}{2^{n+1}}}$ : c'est vrai pour $n = 0$, et $\dfrac{n + 1}{2} \times \dfrac{n!}{2^{n+1}} = \dfrac{(n + 1)!}{2^{n+2}}$.

**3)** $f$ est positive si $c \ge 0$, continue, et son intégrale vaut $cJ_2 = \dfrac{c}{4}$. Donc $\mathbf{c = 4}$.

**4)** $E(X) = 4J_3 = 4 \times \dfrac{6}{16} = \mathbf{1{,}5}$. $E(X^2) = 4J_4 = 4 \times \dfrac{24}{32} = 3$, donc $V(X) = 3 - 2{,}25 = \mathbf{0{,}75}$.

</details>
`,
    qcm: [
      { q: "L'intégrale de 0 à +∞ de e^(−2x) vaut :", choix: ["2", "Elle diverge", "1", "1/2"], bonne: 3, explication: "1/a avec a = 2." },
      { q: "L'intégrale de 1 à +∞ de 1/x^α converge si et seulement si :", choix: ["α > 1", "α > 0", "α < 1", "α = 1"], bonne: 0, explication: "Intégrale de Riemann en +∞." },
      { q: "L'intégrale de 0 à 1 de 1/√x :", choix: ["Diverge", "Vaut 2", "Vaut 1", "Vaut 1/2"], bonne: 1, explication: "[2√x] de 0 à 1." },
      { q: "L'intégrale de 0 à +∞ de x³ e^(−x) vaut :", choix: ["3", "1", "9", "6"], bonne: 3, explication: "n! avec n = 3." },
      { q: "Les critères de comparaison s'appliquent à des fonctions :", choix: ["Quelconques", "Croissantes", "Positives", "Bornées"], bonne: 2, explication: "La positivité est indispensable." },
      { q: "Pour établir une relation de récurrence sur une intégrale jusqu'à +∞, on fait l'IPP :", choix: ["Directement sur [0, +∞[", "Sur [0, A] puis A tend vers +∞", "Sur [1, 2]", "On n'utilise jamais d'IPP"], bonne: 1, explication: "Rédaction attendue au concours." },
      { q: "Une fonction est une densité si elle est positive et si son intégrale sur R vaut :", choix: ["0", "Son espérance", "1", "+∞"], bonne: 2, explication: "Normalisation à 1." },
      { q: "Pour In = intégrale de 0 à 1 de x^n/(1 + x), In + I(n+1) vaut :", choix: ["1/(n + 1)", "ln 2", "1/n", "0"], bonne: 0, explication: "Intégrale de x^n sur [0, 1]." },
      { q: "Pour montrer qu'une suite d'intégrales est décroissante, on étudie le signe de :", choix: ["I0", "La borne supérieure", "La primitive", "I(n+1) − In"], bonne: 3, explication: "Écrite comme une seule intégrale." },
      { q: "Si 0 ≤ In ≤ 1/(n + 1) pour tout n, alors :", choix: ["In tend vers 1", "In tend vers 0", "In diverge", "On ne peut rien dire"], bonne: 1, explication: "Théorème des gendarmes." },
      { q: "L'intégrale de 0 à +∞ de x e^(−x²) vaut :", choix: ["1", "+∞", "1/2", "0"], bonne: 2, explication: "Une primitive est −e^(−x²)/2." },
      { q: "f est continue et tend vers 0 en +∞. L'intégrale de 1 à +∞ de f :", choix: ["Converge toujours", "Diverge toujours", "Vaut 0", "Peut converger ou diverger"], bonne: 3, explication: "1/x² donne une intégrale convergente, 1/x une intégrale divergente." },
    ],
  },

  4: {
    titre: "Suites récurrentes et séries numériques",
    description: "Suites un+1 = f(un), point fixe, accroissements finis, séries géométriques et exponentielle, comparaison, espérance de la loi géométrique : exercices corrigés.",
    resume: md`
## L'essentiel — Suites récurrentes et séries numériques

- $u_{n+1} = f(u_n)$ : montrer que l'intervalle $I$ est **stable** ($f(I) \subset I$), par récurrence.
- Monotonie : $f$ croissante (comparer $u_0$ et $u_1$) ou signe de $f(x) - x$ sur $I$.
- Monotone et bornée : converge ; si $f$ continue, la limite vérifie $\ell = f(\ell)$ (point fixe compatible avec les bornes).
- Accroissements finis : $\lvert f'\rvert \le k$ sur $I$ donne $\lvert u_n - \ell\rvert \le k^n\lvert u_0 - \ell\rvert$.
- Série : suite des sommes partielles $S_n$ ; converge si $S_n$ a une limite finie.
- Si $\sum u_n$ converge, alors $u_n \to 0$ ; la réciproque est fausse (série harmonique).
- $\sum_{n \ge 0}q^n = \frac{1}{1 - q}$, $\sum_{n \ge 1}nq^{n-1} = \frac{1}{(1 - q)^2}$, $\sum_{n \ge 2}n(n - 1)q^{n-2} = \frac{2}{(1 - q)^3}$ pour $\lvert q\rvert < 1$.
- $\sum_{n \ge 0}\frac{x^n}{n!} = e^x$ ; Riemann $\sum\frac{1}{n^\alpha}$ converge ssi $\alpha > 1$.
- Termes positifs : comparaison, équivalents, négligeabilité.
- Loi géométrique : $E(X) = \frac{1}{p}$ ; rente perpétuelle : $\frac{C}{t}$.
`,
    exercices: md`
### Exercice 2 — Sommes et natures de séries

1. Calculez $A = \displaystyle\sum_{n \ge 0}\frac{n + 1}{3^n}$.
2. Calculez $B = \displaystyle\sum_{n \ge 0}\frac{n\,2^n}{n!}$.
3. Donnez la nature de $\displaystyle\sum_{n \ge 0}\frac{n + 1}{n^3 + 1}$ et de $\displaystyle\sum_{n \ge 0}\frac{n}{2n + 1}$.

<details><summary>Voir le corrigé</summary>

**1)** Avec $q = \frac{1}{3}$ et le changement d'indice $m = n + 1$ : $A = \displaystyle\sum_{m \ge 1}m\,q^{m-1} = \frac{1}{(1 - 1/3)^2} = \mathbf{\frac{9}{4}}$.

**2)** Le terme $n = 0$ est nul ; pour $n \ge 1$, $\frac{n}{n!} = \frac{1}{(n - 1)!}$. Donc $B = \displaystyle\sum_{n \ge 1}\frac{2^n}{(n - 1)!} = 2\sum_{m \ge 0}\frac{2^m}{m!} = \mathbf{2e^2} \approx 14{,}78$.

**3)** $\frac{n + 1}{n^3 + 1} \sim \frac{1}{n^2}$, termes positifs, Riemann avec $\alpha = 2 > 1$ : la première série **converge**. Pour la seconde, $\frac{n}{2n + 1} \to \frac{1}{2} \ne 0$ : elle **diverge grossièrement**.

</details>

### Exercice 3 — Une suite qui tend vers 0 et une somme télescopique

Soit $u_0 = \frac{1}{2}$ et $u_{n+1} = u_n - u_n^2$.

1. Montrez que $0 \le u_n \le \frac{1}{2}$ pour tout $n$ (on étudiera $f(x) = x - x^2$ sur $[0, \frac{1}{2}]$).
2. Montrez que $(u_n)$ est décroissante, qu'elle converge, et calculez sa limite.
3. Exprimez $u_n^2$ à l'aide de $u_n$ et $u_{n+1}$. En déduire que $\sum u_n^2$ converge et calculez sa somme.

<details><summary>Voir le corrigé</summary>

**1)** $f'(x) = 1 - 2x \ge 0$ sur $[0, \frac{1}{2}]$ : $f$ est croissante, $f(0) = 0$ et $f(\frac{1}{2}) = \frac{1}{4}$, donc $f([0, \frac{1}{2}]) \subset [0, \frac{1}{2}]$. Par récurrence, $\mathbf{0 \le u_n \le \frac{1}{2}}$.

**2)** $u_{n+1} - u_n = -u_n^2 \le 0$ : la suite est **décroissante** ; minorée par 0, elle converge vers $\ell \in [0, \frac{1}{2}]$ avec $\ell = \ell - \ell^2$, donc $\mathbf{\ell = 0}$.

**3)** $u_n^2 = u_n - u_{n+1}$ : la somme est télescopique, $\displaystyle\sum_{k=0}^{n}u_k^2 = u_0 - u_{n+1} \to \frac{1}{2} - 0$. La série converge et $\mathbf{\sum_{n \ge 0}u_n^2 = \frac{1}{2}}$.

</details>

### Exercice 4 — Un plan d'épargne

Une salariée de Khouribga place 20 000 DH au taux annuel de 4 %, puis verse 6 000 DH à la fin de chaque année (taux d'illustration). $u_n$ est le capital après $n$ années.
1. Écrivez la relation entre $u_{n+1}$ et $u_n$.
2. Trouvez le réel $\ell$ tel que $\ell = 1{,}04\ell + 6\,000$, puis exprimez $u_n$.
3. Calculez le capital après 10 ans.
4. Après combien d'années le capital dépasse-t-il 200 000 DH ?

<details><summary>Voir le corrigé</summary>

**1)** $u_0 = 20\,000$ et $\mathbf{u_{n+1} = 1{,}04u_n + 6\,000}$ : une suite arithmético-géométrique.

**2)** $\ell = \dfrac{-6\,000}{0{,}04} = -150\,000$. La suite $u_n - \ell$ est géométrique de raison 1,04, donc $\mathbf{u_n = 170\,000 \times 1{,}04^n - 150\,000}$.

**3)** $u_{10} \approx \mathbf{101\,641{,}53}$ DH.

**4)** $1{,}04^n > \dfrac{350\,000}{170\,000} \iff n > \dfrac{\ln(35/17)}{\ln 1{,}04} \approx 18{,}4$. Il faut **19 ans** : $u_{18} \approx 194\,389$ DH et $u_{19} \approx 208\,164$ DH.

</details>

### Exercice 5 — Une suite avec racine carrée

On pose $u_0 = 0$ et $u_{n+1} = \sqrt{2 + u_n}$.
1. Montrez que $0 \le u_n \le 2$ pour tout $n$.
2. Montrez que la suite est croissante, puis qu'elle converge vers une limite à déterminer.
3. Montrez que $\lvert u_{n+1} - 2\rvert \le \dfrac{1}{2}\lvert u_n - 2\rvert$, puis que $\lvert u_n - 2\rvert \le \left(\dfrac{1}{2}\right)^{n-1}$.
4. À partir de quel rang cette majoration garantit-elle une erreur inférieure à $10^{-3}$ ?

<details><summary>Voir le corrigé</summary>

**1)** Récurrence : $u_0 = 0$ convient. Si $0 \le u_n \le 2$, alors $2 \le 2 + u_n \le 4$, donc $0 \le \sqrt{2} \le u_{n+1} \le 2$.

**2)** $u_{n+1}^2 - u_n^2 = 2 + u_n - u_n^2 = (2 - u_n)(1 + u_n) \ge 0$. Les termes sont positifs, donc $u_{n+1} \ge u_n$ : la suite est **croissante**. Majorée par 2, elle converge vers $\ell \in [0, 2]$. Par continuité, $\ell = \sqrt{2 + \ell}$, donc $\ell^2 - \ell - 2 = 0$, soit $\ell = 2$ ou $\ell = -1$. Seule la valeur $\mathbf{\ell = 2}$ convient.

**3)** $u_{n+1} - 2 = \dfrac{u_n - 2}{\sqrt{2 + u_n} + 2}$, et le dénominateur est au moins égal à 2 : c'est la première inégalité. Comme $\lvert u_0 - 2\rvert = 2$, une récurrence donne $\lvert u_n - 2\rvert \le 2\left(\dfrac{1}{2}\right)^n = \left(\dfrac{1}{2}\right)^{n-1}$.

**4)** Il suffit que $2^{n-1} \ge 1\,000$. Comme $2^{10} = 1\,024$, on prend $\mathbf{n = 11}$.

</details>

### Exercice 6 — Reconnaître une série et la calculer

Donnez la nature de chaque série et, si elle converge, sa somme.
1. $\displaystyle\sum_{n \ge 1}\frac{n}{n^2 + 1}$
2. $\displaystyle\sum_{n \ge 0}\frac{2^n}{3^{n+1}}$
3. $\displaystyle\sum_{n \ge 0}\frac{n + 1}{n!}$
4. $\displaystyle\sum_{n \ge 1}\frac{n}{4^{n-1}}$

<details><summary>Voir le corrigé</summary>

**1)** Les termes sont positifs et $\dfrac{n}{n^2 + 1} \ge \dfrac{n}{2n^2} = \dfrac{1}{2n}$ pour $n \ge 1$. La série harmonique diverge, donc la série **diverge** par comparaison.

**2)** $\dfrac{1}{3}\displaystyle\sum\left(\frac{2}{3}\right)^n$ : série géométrique de raison $\dfrac{2}{3}$. Elle converge et sa somme est $\dfrac{1}{3} \times 3 = \mathbf{1}$.

**3)** $\dfrac{n + 1}{n!} = \dfrac{1}{(n - 1)!} + \dfrac{1}{n!}$ pour $n \ge 1$, et le terme de rang 0 vaut 1. La somme est $e + e = \mathbf{2e}$.

**4)** Série géométrique dérivée de raison $\dfrac{1}{4}$ : elle converge et sa somme est $\dfrac{1}{(1 - 1/4)^2} = \mathbf{\dfrac{16}{9}}$.

</details>
`,
    qcm: [
      { q: "Pour une suite un+1 = f(un) avec f continue, une limite éventuelle ℓ vérifie :", choix: ["f(ℓ) = 0", "ℓ = u0", "f'(ℓ) = 0", "f(ℓ) = ℓ"], bonne: 3, explication: "La limite est un point fixe." },
      { q: "Si f(x) − x ≥ 0 sur l'intervalle stable, la suite un+1 = f(un) est :", choix: ["Décroissante", "Constante", "Croissante", "Alternée"], bonne: 2, explication: "un+1 − un = f(un) − un ≥ 0." },
      { q: "Si |f'| ≤ k < 1 sur I, l'écart |un − ℓ| est majoré par :", choix: ["k |u0 − ℓ|", "k^n |u0 − ℓ|", "n k", "1/k^n"], bonne: 1, explication: "Inégalité des accroissements finis itérée." },
      { q: "La série harmonique de terme 1/n :", choix: ["Converge vers 1", "Converge vers ln 2", "Diverge", "Converge vers e"], bonne: 2, explication: "Ses sommes partielles se comportent comme ln n." },
      { q: "Si le terme général d'une série ne tend pas vers 0, la série :", choix: ["Diverge", "Converge", "Peut converger", "Vaut 0"], bonne: 0, explication: "Divergence grossière." },
      { q: "La somme de la série géométrique de raison 1/3, à partir de n = 0, vaut :", choix: ["1/3", "2/3", "3", "3/2"], bonne: 3, explication: "1/(1 − 1/3)." },
      { q: "La somme pour n ≥ 0 de 1/n! vaut :", choix: ["1", "e", "2", "+∞"], bonne: 1, explication: "Série exponentielle en x = 1." },
      { q: "La série de terme 1/n^α converge si et seulement si :", choix: ["α > 1", "α ≥ 1", "α > 0", "α < 1"], bonne: 0, explication: "Série de Riemann." },
      { q: "L'espérance d'une loi géométrique de paramètre p vaut :", choix: ["p", "1 − p", "1/p", "p/(1 − p)"], bonne: 2, explication: "Par la série géométrique dérivée." },
      { q: "Un titre qui rapporte 6 000 DH par an sans fin, au taux de 4 %, vaut :", choix: ["24 000 DH", "60 000 DH", "240 000 DH", "150 000 DH"], bonne: 3, explication: "Rente perpétuelle C/t." },
      { q: "La suite un+1 = 0,5un + 3 converge vers :", choix: ["3", "0", "6", "1,5"], bonne: 2, explication: "ℓ = 0,5ℓ + 3 donne ℓ = 6, et la raison 0,5 est comprise entre −1 et 1." },
      { q: "Un capital placé à 5 % par an double après au moins :", choix: ["15 ans", "20 ans", "10 ans", "5 ans"], bonne: 0, explication: "ln 2 / ln 1,05 ≈ 14,2, donc 15 années entières." },
    ],
  },
};

export default chapitres;
