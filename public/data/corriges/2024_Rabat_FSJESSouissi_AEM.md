> Corrigé indicatif rédigé par SaadConcours, pas une correction officielle de la FSJES Souissi. Les calculs ont été refaits et arrondis à trois décimales, comme le demande le sujet. Le scan porte des annotations manuscrites d'un candidat autour de l'équation (2) : elles ne font pas partie du sujet.

## Partie I : la fonction de Cobb-Douglas $Q = A L^{1/4} K^{3/4}$

**1. Caractéristiques et utilité**
- Fonction de production **multiplicative**, à deux facteurs **substituables** (on peut produire la même quantité avec plus de capital et moins de travail), à élasticité de substitution constante et égale à 1.
- Productivités marginales positives et **décroissantes** pour chaque facteur.
- Elle est **homogène de degré** $\frac14 + \frac34 = 1$.
- Utilité : modéliser la production d'une entreprise ou d'une économie, mesurer la contribution des facteurs à la croissance (comptabilité de la croissance, modèle de Solow, résidu de Solow = progrès technique $A$), étudier la répartition du revenu entre facteurs ; sous forme logarithmique ($\ln Q = \ln A + \frac14 \ln L + \frac34 \ln K$), elle s'estime facilement par les moindres carrés.

**2. Les paramètres 1/4 et 3/4** : ce sont les **élasticités** de la production par rapport au travail et au capital. Sous concurrence parfaite, ils représentent aussi la **part du revenu** versée au travail (25 %) et au capital (75 %).

**3. Rendements d'échelle** : $Q(\lambda L, \lambda K) = A (\lambda L)^{1/4} (\lambda K)^{3/4} = \lambda^{1/4 + 3/4} Q = \lambda\, Q$.
La somme des exposants vaut 1 : rendements d'échelle **constants**. Si l'on double les deux facteurs, la production double.

**4. Productivité marginale du capital**

$$PmK = \frac{\partial Q}{\partial K} = \frac34 A L^{1/4} K^{-1/4} = \frac34 \cdot \frac{Q}{K} > 0$$

$$\frac{\partial^2 Q}{\partial K^2} = -\frac{3}{16} A L^{1/4} K^{-5/4} < 0$$

La productivité marginale du capital est positive et **décroissante** : chaque unité supplémentaire de capital, à travail donné, rapporte de moins en moins (loi des rendements factoriels décroissants).

**5. Élasticité de la production par rapport au capital**

$$e_{Q/K} = \frac{\partial Q}{\partial K} \cdot \frac{K}{Q} = \frac34 \cdot \frac{Q}{K} \cdot \frac{K}{Q} = 0{,}750$$

Une hausse de 1 % du capital augmente la production de 0,75 %, toutes choses égales par ailleurs.

## Partie II : le modèle de régression

**1. Équation (1) et équation (2)** : l'équation (1) est le **modèle théorique** : paramètres inconnus $\beta_0, \beta_1, \beta_2$ et terme d'erreur aléatoire $\varepsilon_i$ (non observable). L'équation (2) est le **modèle estimé** par les moindres carrés ordinaires sur l'échantillon de 25 entreprises : les coefficients sont des estimations $\hat\beta$ et $e_i$ est le **résidu**, écart entre la production observée et la production ajustée.

**Données du test** : $n = 25$, $k = 3$ paramètres, degrés de liberté $n - k = 22$ ; seuil de 5 % (t-critique = 2,07 ; F-critique = 3,44, valeur de $F(2 ; 22)$).

**2. Influence du capital** : $H_0 : \beta_1 = 0$. $|t_{calculé}| = 17{,}991 > 2{,}07$ : on rejette $H_0$. Le capital a une influence **significative** et positive sur la production.

**3. Influence du travail** : $|t_{calculé}| = 9{,}290 > 2{,}07$ : on rejette $H_0 : \beta_2 = 0$. Le travail est aussi **significatif**.

**4. Écarts types des paramètres** : $\hat\sigma_{\hat\beta} = \hat\beta / t$

| Paramètre | Estimation | t | Écart type |
|---|---|---|---|
| $\beta_0$ | 1,083 | 19,052 | **0,057** |
| $\beta_1$ (capital) | 0,638 | 17,991 | **0,035** |
| $\beta_2$ (travail) | 0,254 | 9,290 | **0,027** |

**5. Significativité globale (test de Fisher)** : $H_0 : \beta_1 = \beta_2 = 0$.

$$F = \frac{R^2 / (k-1)}{(1 - R^2)/(n - k)} = \frac{0{,}938 / 2}{0{,}062 / 22} = \frac{0{,}469}{0{,}002818} = 166{,}419$$

$F = 166{,}419 > 3{,}44$ : on rejette $H_0$, le modèle est **globalement significatif**.

**6. Coefficient de détermination ajusté**

$$\bar R^2 = 1 - (1 - R^2)\frac{n - 1}{n - k} = 1 - 0{,}062 \times \frac{24}{22} = 1 - 0{,}068 = 0{,}932$$

Le capital et le travail expliquent environ **93,2 %** de la variation de la production, après correction du nombre de variables. L'ajustement est très bon ; l'écart avec $R^2$ est faible car il n'y a que deux variables explicatives.

**7. Généralisation** : avec prudence. Les résultats valent pour **cet échantillon** de 25 entreprises **industrielles** : l'échantillon est petit et limité à un secteur, on ignore s'il est représentatif (tirage aléatoire ?). Il faudrait aussi vérifier les hypothèses des MCO (homoscédasticité, normalité et absence d'autocorrélation des erreurs, absence de multicolinéarité entre K et L) et la stabilité du modèle. Sans ces contrôles et sans un échantillon plus large couvrant les autres secteurs (services, agriculture), on ne peut pas étendre les résultats à toute l'économie.

## Partie III : l'utilité de la modélisation en analyse économique

### Introduction
- **Définition** : un modèle est une représentation **simplifiée** et formalisée (équations) de la réalité économique, qui retient les variables jugées essentielles et leurs relations.
- **Problématique** : en quoi la modélisation aide-t-elle à comprendre et à décider, et quelles en sont les limites ?

### I. Un outil indispensable
**A. Comprendre** : clarifier les mécanismes (offre et demande, IS-LM, modèle de Solow, Cobb-Douglas de la partie I), rendre les hypothèses explicites et vérifier la cohérence des raisonnements.

**B. Mesurer et tester** : l'économétrie confronte les théories aux données (comme le modèle de la partie II), mesure l'effet d'une variable (élasticités) et teste des hypothèses.

**C. Prévoir et décider** : prévisions de croissance, d'inflation, de recettes fiscales ; simulation des politiques publiques. Au Maroc, Bank Al-Maghrib, le HCP et la Direction des études et des prévisions financières utilisent des modèles macroéconomiques pour leurs prévisions et l'évaluation des politiques.

### II. Un outil à manier avec prudence
**A. Des hypothèses simplificatrices** : rationalité, concurrence parfaite, *ceteris paribus* ; un modèle n'est jamais la réalité.

**B. Des limites empiriques** : qualité des données, ruptures (crise de 2008, Covid-19) que les modèles n'ont pas prévues, critique de Lucas (les comportements changent quand la politique change).

**C. Des réponses** : modèles plus réalistes (DSGE, modèles à agents hétérogènes), recours à plusieurs modèles, analyse qualitative complémentaire.

### Conclusion
La modélisation est indispensable pour structurer la pensée économique, mesurer et prévoir ; mais elle reste une aide à la décision, à interpréter avec esprit critique.
