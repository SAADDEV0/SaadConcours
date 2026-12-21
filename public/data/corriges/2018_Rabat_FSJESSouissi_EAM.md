> Trois heures pour trois épreuves, chacune sur une feuille séparée. L'économie compte pour la moitié de la note : gardez-lui au moins 1 h 15. L'en-tête du scan est coupé et ne montre plus que « Rabat » ; le sujet est rattaché à la FSJES Souissi, qui porte le master Analyse Économique et Modélisation.

## I. Statistique

### Exercice 1 — Les pesées

**a) Moyenne et écart-type de l'échantillon**

$$\bar{x} = \frac{723{,}69}{10} = \mathbf{72{,}369 \text{ g}}$$

La somme des carrés des écarts est $\sum (x_i - \bar{x})^2 = 0{,}12369$.

$$s_e^2 = \frac{0{,}12369}{10} = 0{,}012369 \qquad s_e = \mathbf{0{,}1112 \text{ g}}$$

**b) Estimations ponctuelles pour la population**

- Moyenne : $\hat{\mu} = \bar{x} = \mathbf{72{,}369}$ g (estimateur sans biais).
- Écart-type : la variance de l'échantillon sous-estime celle de la population ; on la corrige par $\frac{n}{n-1}$ :

$$\hat{\sigma}^2 = \frac{0{,}12369}{9} = 0{,}013743 \qquad \hat{\sigma} = \mathbf{0{,}1172 \text{ g}}$$

**c) Intervalle de confiance au seuil de 5 %**

L'écart-type est inconnu et l'échantillon est petit (n = 10) : on utilise la loi de **Student** à 9 degrés de liberté, $t_{0{,}975} = 2{,}262$.

$$\bar{x} \pm t \frac{\hat{\sigma}}{\sqrt{n}} = 72{,}369 \pm 2{,}262 \times \frac{0{,}1172}{\sqrt{10}} = 72{,}369 \pm 0{,}0839$$

$$\mathbf{IC_{95\,\%} = [72{,}285 \;;\; 72{,}453]}$$

**Piège :** utiliser 1,96 (loi normale) donnerait un intervalle trop étroit.

**d) Taille d'échantillon pour [72,31 ; 72,43]**

Le centre est 72,37 (la moyenne arrondie) et la demi-largeur $e = \frac{72{,}43 - 72{,}31}{2} = 0{,}06$.

Avec l'approximation normale et $\hat{\sigma} = 0{,}1172$ :

$$n = \left(\frac{1{,}96 \times 0{,}1172}{0{,}06}\right)^2 = 14{,}67 \quad\Rightarrow\quad \mathbf{n = 15 \text{ pesées}}$$

**Pour affiner :** avec Student, le quantile dépend de $n$. Pour $n = 17$, la demi-largeur est de 0,0603 ; pour $n = 18$, elle est de 0,0583. Il faut donc 18 pesées pour respecter strictement 0,06. La réponse attendue au concours est celle de la formule normale, 15.

### Exercice 2 — La densité

Le sujet note F(x) la fonction, mais la question a) montre qu'il s'agit de la **densité** $f$.

**a) Valeur de k**

$$\int_0^2 k(x + 1)\,dx = k \left[\frac{x^2}{2} + x\right]_0^2 = 4k = 1 \quad\Rightarrow\quad \mathbf{k = \frac{1}{4}}$$

La fonction est bien positive sur [0, 2].

**b) Fonction de répartition**

$$F(x) = \begin{cases} 0 & \text{si } x < 0 \\ \dfrac{x^2 + 2x}{8} & \text{si } 0 \le x \le 2 \\ 1 & \text{si } x > 2 \end{cases}$$

Contrôle : $F(0) = 0$ et $F(2) = \frac{4 + 4}{8} = 1$.

**c) Caractéristiques de X**

- **Espérance :** $E(X) = \frac{1}{4}\int_0^2 (x^2 + x)\,dx = \frac{1}{4}\left(\frac{8}{3} + 2\right) = \mathbf{\frac{7}{6}} \approx 1{,}167$
- **Moment d'ordre 2 :** $E(X^2) = \frac{1}{4}\int_0^2 (x^3 + x^2)\,dx = \frac{1}{4}\left(4 + \frac{8}{3}\right) = \frac{5}{3}$
- **Variance :** $V(X) = \frac{5}{3} - \frac{49}{36} = \mathbf{\frac{11}{36}} \approx 0{,}306$
- **Écart-type :** $\sigma = \frac{\sqrt{11}}{6} \approx \mathbf{0{,}553}$
- **Médiane :** $x^2 + 2x = 4$, soit $x = \sqrt{5} - 1 \approx 1{,}236$
- **Mode :** la densité est croissante, le mode est $x = 2$.

La moyenne est inférieure à la médiane, elle-même inférieure au mode : la distribution est étalée vers la gauche.

## II. Mathématiques

### Exercice 1 — Extremums de $f(x, y) = x^3 + 2x^2 y + y^2$

**Conditions du premier ordre :**

$$f'_x = 3x^2 + 4xy = x(3x + 4y) = 0 \qquad f'_y = 2x^2 + 2y = 0 \Rightarrow y = -x^2$$

En remplaçant : $x(3x - 4x^2) = x^2(3 - 4x) = 0$, donc $x = 0$ ou $x = \frac{3}{4}$. Deux points critiques : $(0, 0)$ et $\left(\frac{3}{4}, -\frac{9}{16}\right)$.

**Conditions du second ordre :** $f''_{xx} = 6x + 4y$, $f''_{xy} = 4x$, $f''_{yy} = 2$.

| Point | $f''_{xx}$ | $f''_{xy}$ | $f''_{yy}$ | $D = f''_{xx} f''_{yy} - (f''_{xy})^2$ | Nature |
|---|---|---|---|---|---|
| (3/4 ; −9/16) | 9/4 | 3 | 2 | 4,5 − 9 = −4,5 | **point-selle** |
| (0 ; 0) | 0 | 0 | 2 | 0 | cas douteux |

**Étude de (0, 0) :** sur l'axe $y = 0$, $f(x, 0) = x^3$ est positive pour $x > 0$ et négative pour $x < 0$, alors que $f(0, 0) = 0$. La fonction change de signe autour du point : ce n'est pas un extremum.

**Conclusion : la fonction n'admet aucun extremum**, ni maximum ni minimum.

**Remarque sur la lecture du scan :** l'exposant du premier terme est pâle et se lit 3. S'il s'agissait de 4, on aurait $f = (x^2 + y)^2 \ge 0$ : le minimum serait 0, atteint en tout point de la parabole $y = -x^2$, sans maximum.

### Exercice 2 — La matrice A

**1. Déterminant.** On développe selon la deuxième colonne, qui n'a qu'un terme non nul :

$$\det A = 1 \times \begin{vmatrix} 1 & 1 \\ -1 & 1 \end{vmatrix} = 1 + 1 = \mathbf{2}$$

Le déterminant n'est pas nul : A est inversible.

**2. Inverse.** Par la transposée de la matrice des cofacteurs, divisée par 2 :

$$A^{-1} = \frac{1}{2}\begin{pmatrix} 1 & 0 & -1 \\ -1 & 2 & -1 \\ 1 & 0 & 1 \end{pmatrix}$$

Contrôle sur la première ligne du produit $A A^{-1}$ : $\frac{1}{2}(1 + 1 \;;\; 0 \;;\; -1 + 1) = (1 \;;\; 0 \;;\; 0)$.

**3. Système.**

$$\begin{pmatrix} x \\ y \\ z \end{pmatrix} = A^{-1} \begin{pmatrix} 1 \\ 1 \\ 1 \end{pmatrix} = \frac{1}{2}\begin{pmatrix} 0 \\ 0 \\ 2 \end{pmatrix} \quad\Rightarrow\quad \mathbf{x = 0,\; y = 0,\; z = 1}$$

## III. Économie — Le Maroc devrait-il changer de modèle de développement ?

**Introduction.**
- *Accroche* : le 13 octobre 2017, devant le Parlement, le Roi Mohammed VI juge que le modèle de développement national ne répond plus aux demandes des citoyens et appelle à le revoir.
- *Définition* : un modèle de développement est l'ensemble cohérent des choix qui organisent la création de richesses (moteurs de la croissance, rôle de l'État et du marché) et leur répartition (éducation, santé, territoires).
- *Problématique* : faut-il rompre avec le modèle suivi depuis les années 2000 ou en corriger les faiblesses ?
- *Annonce* : I. Un modèle qui a produit des résultats réels, mais qui s'essouffle ; II. Des changements nécessaires, à construire sur les acquis.

**I. Un modèle qui s'essouffle**
- A. *Des acquis à reconnaître* : croissance proche de 5 % par an dans les années 2000, pauvreté ramenée de 15,3 % en 2001 à 4,8 % en 2014, inflation maîtrisée, grandes infrastructures (Tanger Med, autoroutes, énergie solaire), nouveaux métiers mondiaux (automobile, aéronautique).
- B. *Une croissance plus lente et pauvre en emplois* : environ 3,5 % par an dans les années 2010, encore liée à la pluie. Le taux d'investissement, proche de 30 % du PIB, donne un faible rendement : il est porté par l'État et orienté vers les infrastructures et l'immobilier.
- C. *Des inégalités persistantes* : indice de Gini de 39,5 % en 2014, trois régions concentrent plus de la moitié de la richesse, activité des femmes d'environ 22 %, chômage des jeunes de 15 à 24 ans supérieur à 25 %.
- D. *Une transformation productive incomplète* : passage de l'agriculture vers les services peu productifs plutôt que vers l'industrie, poids de l'informel, déficit commercial durable.

**II. Quels changements ?**
- A. *Miser sur le capital humain* : école, formation professionnelle, santé et protection sociale. C'est la leçon des modèles de croissance endogène (Lucas, Romer) et de l'approche par les capacités (Sen).
- B. *Libérer l'initiative privée* : concurrence effective, lutte contre la rente, justice prévisible, financement des petites entreprises, recherche et innovation.
- C. *Répartir mieux* : fiscalité plus équitable, régionalisation avancée (loi organique 111-14), ciblage des aides sociales.
- D. *Améliorer la gouvernance* : reddition des comptes (article 1er de la Constitution de 2011), évaluation des politiques publiques, coordination des stratégies sectorielles (Plan Maroc Vert, Plan d'accélération industrielle), souvent menées en silos.
- E. *Garder ce qui marche* : stabilité macroéconomique, ouverture commerciale, projets structurants. Une rupture totale détruirait des acquis ; l'enjeu est de passer d'une croissance par l'accumulation du capital à une croissance par la **productivité et l'inclusion**.

**Conclusion.** Oui, le Maroc doit changer de modèle, mais par une réorientation et non par une table rase : moins de béton et plus de capital humain, moins de rente et plus de concurrence, moins de centralisme et plus de territoires. *Ouverture* : la Commission spéciale sur le modèle de développement a remis en mai 2021 un rapport qui va dans ce sens, avec l'objectif de doubler le PIB par habitant à l'horizon 2035.
