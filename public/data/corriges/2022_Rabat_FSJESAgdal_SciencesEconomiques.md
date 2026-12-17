> Épreuve de 2 heures en trois parties : définitions (4 points), économétrie (7 points), dissertation au choix (9 points). Gardez au moins 1 heure pour la dissertation, qui pèse le plus. Les six définitions sont données ci-dessous : à l'épreuve, n'en rédigez que quatre (les quatre premières traitées sont en général les seules lues).

## I. Définitions (4 points, 1 point chacune)

**a. Loi d'Okun.** Relation empirique établie par Arthur Okun (1962) entre la croissance du PIB et le chômage : quand la croissance dépasse son rythme potentiel, le taux de chômage baisse, et inversement. Forme usuelle : $\Delta u = -\beta (g - g^*)$, avec $g^*$ la croissance potentielle ; aux États-Unis, Okun estimait qu'un point de chômage en moins demandait environ 3 points de croissance en plus. Au Maroc, la relation est faible : le chômage dépend beaucoup de la campagne agricole et la croissance non agricole crée peu d'emplois (« croissance pauvre en emplois »).

**b. Taux marginal de substitution (TMS).** Quantité de bien 2 à laquelle le consommateur est prêt à renoncer pour obtenir une unité de plus de bien 1, à utilité constante. C'est la valeur absolue de la pente de la courbe d'indifférence : $TMS_{1,2} = -\frac{dx_2}{dx_1}\Big|_{U = cte} = \frac{U'_1}{U'_2}$. Il est décroissant si les préférences sont convexes. À l'optimum, il est égal au rapport des prix : $TMS = \frac{p_1}{p_2}$.

**c. Trappe à liquidité.** Situation décrite par Keynes (1936) : quand le taux d'intérêt est très bas, les agents anticipent sa remontée (donc une baisse du prix des obligations) et préfèrent garder toute monnaie supplémentaire. La demande de monnaie devient infiniment élastique au taux, la courbe LM est horizontale, et une hausse de l'offre de monnaie ne fait plus baisser le taux : la politique monétaire est inefficace, seule la politique budgétaire agit. Exemples : Japon des années 1990, zone euro après 2014 (taux nuls ou négatifs).

**d. Modèle IS/LM et effet d'éviction.** Modèle de Hicks (1937) et Hansen qui formalise Keynes en économie fermée à prix fixes : IS est l'ensemble des couples (Y, i) qui équilibrent le marché des biens ($Y = C + I(i) + G$), LM l'ensemble des couples qui équilibrent le marché de la monnaie ($\frac{M}{P} = L(Y, i)$). Leur intersection donne le revenu et le taux d'équilibre. L'**effet d'éviction** apparaît lorsqu'une hausse des dépenses publiques (IS vers la droite) fait monter le taux d'intérêt : l'investissement privé recule et le multiplicateur est amputé. Il est total si LM est verticale (vision classique), nul en trappe à liquidité.

**e. Quantitative easing (assouplissement quantitatif).** Politique monétaire non conventionnelle : quand son taux directeur est proche de zéro, la banque centrale achète massivement des titres (obligations d'État, titres privés) sur le marché secondaire. Elle gonfle son bilan, fait baisser les taux longs, soutient le prix des actifs et le crédit. Exemples : Fed après 2008 (QE1 à QE3), BCE à partir de 2015, rachats massifs de 2020 pendant la crise du Covid-19. Risques : bulles d'actifs, difficulté de sortie.

**f. Rendements d'échelle.** Réaction de la production quand on multiplie tous les facteurs par $\lambda > 1$ : rendements **croissants** si $f(\lambda K, \lambda L) > \lambda f(K, L)$, **constants** si égalité, **décroissants** si inférieur. Pour une Cobb-Douglas $Y = A K^{\alpha} L^{\beta}$, ils sont croissants si $\alpha + \beta > 1$. Des rendements croissants expliquent les économies d'échelle, les monopoles naturels et le commerce intra-branche (Krugman).

## II.1 Régression linéaire simple (exercice)

Modèle : $y_i = a + b\,x_i + \varepsilon_i$, avec $n = 59$.

**Moyennes :**
$\bar{x} = \frac{6806{,}5}{59} = 115{,}3644$ ; $\bar{y} = \frac{328{,}07}{59} = 5{,}5605$.

**Sommes des carrés et des produits centrés :**

| Quantité | Calcul | Valeur |
|---|---|---|
| $S_{xx} = \sum x_i^2 - n\bar{x}^2$ | $891\,776 - 59 \times 115{,}3644^2$ | 106 548,17 |
| $S_{xy} = \sum x_i y_i - n\bar{x}\bar{y}$ | $35\,295{,}02 - 59 \times 115{,}3644 \times 5{,}5605$ | −2 552,58 |
| $S_{yy} = \sum y_i^2 - n\bar{y}^2$ | $1\,895{,}363 - 59 \times 5{,}5605^2$ | 71,127 |

**Estimateurs MCO :**
$$\hat{b} = \frac{S_{xy}}{S_{xx}} = \frac{-2\,552{,}58}{106\,548{,}17} = -0{,}02396$$
$$\hat{a} = \bar{y} - \hat{b}\,\bar{x} = 5{,}5605 + 0{,}02396 \times 115{,}3644 = 8{,}3243$$

**Droite estimée : $\hat{y} = 8{,}324 - 0{,}0240\,x$.** Une hausse de 10 points de l'indice de prix relatif réduit la consommation d'environ 0,24 gramme par adulte et par jour : le signe négatif est conforme à la loi de la demande.

**Décomposition de la variance :**
- somme des carrés expliquée : $SCE = \hat{b}\,S_{xy} = (-0{,}02396) \times (-2\,552{,}58) = 61{,}152$ ;
- somme des carrés des résidus : $SCR = S_{yy} - SCE = 71{,}127 - 61{,}152 = 9{,}975$.

**Estimateur sans biais de la variance des erreurs** (deux paramètres estimés, donc $n - 2$ degrés de liberté) :
$$\hat{\sigma}^2 = \frac{SCR}{n - 2} = \frac{9{,}975}{57} = 0{,}1750 \quad (\hat{\sigma} = 0{,}418)$$

**Coefficient de détermination :**
$$R^2 = \frac{SCE}{S_{yy}} = \frac{61{,}152}{71{,}127} = 0{,}860$$

**86 % de la variance de la consommation de tabac est expliquée par le prix relatif.** Le coefficient de corrélation vaut $r = -\sqrt{0{,}860} = -0{,}927$ (signe de $\hat{b}$).

Pour aller plus loin (non demandé) : écart-type de la pente $\hat{\sigma}_{\hat{b}} = \sqrt{\hat{\sigma}^2 / S_{xx}} = 0{,}00128$, d'où $t = -18{,}7$, très supérieur en valeur absolue à 2,00 (Student à 57 ddl, 5 %) : la pente est significativement négative. Piège : diviser SCR par n (estimateur biaisé) ou par n − 1 ; en régression simple, c'est **n − 2**.

## II.2 Propriétés des estimateurs MCO

**Propriétés algébriques** (vraies sur tout échantillon, découlent des équations normales) :
1. La somme des résidus est nulle : $\sum \hat{\varepsilon}_i = 0$ (s'il y a une constante).
2. Les résidus sont orthogonaux aux régresseurs : $\sum x_i \hat{\varepsilon}_i = 0$, et aux valeurs ajustées : $\sum \hat{y}_i \hat{\varepsilon}_i = 0$.
3. La droite passe par le point moyen $(\bar{x}, \bar{y})$, et la moyenne des $\hat{y}_i$ égale $\bar{y}$.
4. Décomposition de la variance : $SCT = SCE + SCR$, d'où $0 \le R^2 \le 1$.

**Propriétés statistiques** (sous les hypothèses du modèle linéaire classique : linéarité, $E(\varepsilon_i) = 0$, homoscédasticité $V(\varepsilon_i) = \sigma^2$, absence d'autocorrélation, régresseur non aléatoire ou exogène) :
1. **Linéarité** : $\hat{b} = \sum w_i y_i$ avec $w_i = \frac{x_i - \bar{x}}{S_{xx}}$.
2. **Absence de biais** : $E(\hat{a}) = a$, $E(\hat{b}) = b$.
3. **Variances** : $V(\hat{b}) = \frac{\sigma^2}{S_{xx}}$ et $V(\hat{a}) = \sigma^2 \left(\frac{1}{n} + \frac{\bar{x}^2}{S_{xx}}\right)$.
4. **Théorème de Gauss-Markov** : les MCO sont BLUE, les meilleurs estimateurs linéaires sans biais (variance minimale dans cette classe).
5. **Convergence** : $V(\hat{b}) \to 0$ quand $n \to \infty$ (si $S_{xx}$ croît avec n).
6. Si en plus $\varepsilon_i \sim N(0, \sigma^2)$ : les estimateurs suivent des lois normales, coïncident avec le maximum de vraisemblance, $\frac{(n-2)\hat{\sigma}^2}{\sigma^2} \sim \chi^2(n-2)$, ce qui fonde les tests de Student et de Fisher.

Limites à citer : hétéroscédasticité ou autocorrélation (MCO sans biais mais plus efficaces, écarts-types faux), endogénéité (MCO biaisés), données temporelles comme ici (1961-2019) avec risque de régression fallacieuse si les séries ne sont pas stationnaires.

## III. Dissertation (9 points) — un sujet au choix

### Sujet III.1 — Quelles sont les conséquences économiques de l'inflation ?

**Introduction.**
- *Accroche* : en 2022, l'inflation a atteint 6,6 % au Maroc (HCP), un niveau jamais vu depuis le début des années 1990, sous l'effet des prix de l'énergie et des produits alimentaires après la guerre en Ukraine ; Bank Al-Maghrib a relevé son taux directeur de 1,5 % à 2 % en septembre 2022, puis à 2,5 % en décembre.
- *Définitions* : l'inflation est la hausse durable et générale du niveau des prix (mesurée par l'IPC du HCP) ; elle se distingue de la hausse ponctuelle d'un prix. Inflation par la demande, par les coûts (importée), monétaire.
- *Problématique* : l'inflation est-elle seulement un mal qui appauvrit, ou peut-elle, à dose modérée, servir l'activité ?
- *Annonce* : I. Une inflation modérée peut soutenir l'activité ; II. Une inflation forte et instable a des coûts lourds, ce qui justifie la priorité donnée à la stabilité des prix.

**I. Des effets favorables tant qu'elle reste modérée et anticipée**
- A. *Allègement des dettes et soutien à l'investissement* : l'inflation réduit le taux d'intérêt réel (relation de Fisher $r = i - \pi$) et la valeur réelle des dettes ; « euthanasie des rentiers » (Keynes). Les États endettés en profitent (après 1945).
- B. *Arbitrage inflation-chômage* : courbe de Phillips (1958) et Samuelson-Solow (1960) : un peu plus d'inflation contre moins de chômage à court terme ; une inflation faible et positive (cible de 2 % des grandes banques centrales) évite la déflation et facilite l'ajustement des salaires réels (rigidité à la baisse des salaires nominaux).
- C. *Effet sur la demande* : anticiper une hausse des prix pousse à avancer les achats ; à l'inverse, la déflation japonaise montre le coût d'une baisse des prix (report des achats, dettes alourdies, Fisher 1933).

**II. Des coûts élevés quand elle s'accélère**
- A. *Redistribution et pouvoir d'achat* : les revenus fixes ou mal indexés perdent (salariés, retraités, épargnants) ; les ménages modestes sont les plus touchés car l'alimentation pèse lourd dans leur panier. Au Maroc, la hausse de 2022-2023 a surtout porté sur les produits alimentaires, d'où le soutien public au butane, au sucre et à la farine (caisse de compensation) et les aides aux transporteurs.
- B. *Perte de compétitivité et déséquilibre extérieur* : des prix plus élevés que chez les partenaires pénalisent les exportations ; pour un pays à change fixe ou à bande étroite comme le Maroc (panier euro-dollar), l'inflation importée pèse sur la balance commerciale.
- C. *Incertitude et mauvaise allocation* : coûts de catalogue (« menu costs »), coûts de « semelles usées », brouillage du signal-prix, raccourcissement de l'horizon des contrats ; spirale prix-salaires. À l'extrême, l'hyperinflation (Allemagne 1923, Zimbabwe 2008) détruit la monnaie.
- D. *La réponse de politique économique a elle-même un coût* : la désinflation passe par la hausse des taux (Volcker 1979-1982), qui freine le crédit et la croissance ; d'où l'indépendance des banques centrales (au Maroc, loi 40-17 de 2019 portant statut de Bank Al-Maghrib, qui fait de la stabilité des prix son objectif principal).

**Conclusion.** Les conséquences de l'inflation dépendent de son niveau, de sa source et de son caractère anticipé : modérée, elle lubrifie l'économie ; forte, elle redistribue de façon arbitraire et freine la croissance. *Ouverture* : la transition du Maroc vers un régime de change plus flexible et le ciblage d'inflation que prépare Bank Al-Maghrib.

### Sujet III.2 — Les pouvoirs publics doivent-ils s'efforcer de stabiliser l'économie ?

**Introduction.**
- *Accroche* : en 2020, face au Covid-19, le Maroc a créé un fonds spécial de gestion de la pandémie, puis annoncé un plan de relance de 120 milliards de dirhams et le Fonds Mohammed VI pour l'investissement.
- *Définitions* : stabiliser, c'est réduire l'amplitude des fluctuations conjoncturelles (production, emploi, prix) autour de la tendance, par la politique budgétaire et la politique monétaire. Fonction de stabilisation de Musgrave (avec l'allocation et la redistribution).
- *Problématique* : l'économie de marché revient-elle seule à l'équilibre, ou l'intervention publique est-elle nécessaire et efficace ?
- *Annonce* : I. Les arguments en faveur de la stabilisation ; II. Ses limites et les conditions de son efficacité.

**I. Pourquoi stabiliser : les marchés ne s'autorégulent pas toujours**
- A. *L'argument keynésien* : l'équilibre de sous-emploi est possible (insuffisance de la demande effective) ; le multiplicateur budgétaire $k = \frac{1}{1 - c}$ justifie la relance ; la politique monétaire agit par les taux (IS-LM).
- B. *Les stabilisateurs automatiques* : recettes fiscales qui baissent et dépenses sociales qui montent en récession amortissent le choc sans décision discrétionnaire.
- C. *L'expérience des crises* : la Grande Dépression des années 1930, la crise de 2008 (plans de relance, QE) et le Covid-19 (chômage partiel, indemnité forfaitaire de la CNSS au Maroc, garanties de crédit Damane Oxygène et Damane Relance) montrent qu'une intervention rapide limite les faillites et le chômage durable (effets d'hystérèse).

**II. Une stabilisation contestée et sous contraintes**
- A. *Les critiques théoriques* : monétaristes (Friedman : délais d'action longs et variables, mieux vaut une règle de croissance monétaire) ; anticipations rationnelles et critique de Lucas ; équivalence ricardienne (Barro) ; effet d'éviction ; nouvelle école classique : les cycles réels sont des réponses optimales à des chocs d'offre.
- B. *Les contraintes pratiques* : dette publique (au Maroc, la dette du Trésor a dépassé 70 % du PIB en 2020), contrainte extérieure d'une économie ouverte (une relance fuit en importations, Mundell-Fleming), incohérence temporelle (Kydland et Prescott), cycles politiques.
- C. *Une stabilisation encadrée* : règles budgétaires (solde structurel), banque centrale indépendante qui suit une règle de Taylor, policy-mix coordonné. La nouvelle synthèse admet la stabilisation à court terme, mais crédible et ciblée, en préservant la soutenabilité des finances publiques.

**Conclusion.** Oui, les pouvoirs publics doivent stabiliser, surtout lors de chocs profonds où le marché ne s'ajuste pas seul ; mais dans un cadre de règles crédibles et en tenant compte des marges budgétaires. *Ouverture* : la stabilisation face aux chocs climatiques (sécheresses répétées) dans une économie marocaine encore dépendante de l'agriculture.
