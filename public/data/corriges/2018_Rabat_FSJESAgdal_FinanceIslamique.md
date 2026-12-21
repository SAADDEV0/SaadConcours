> Le sujet comprend une épreuve de statistique de trois quarts d'heure et un QCM de 18 questions sur le diagnostic financier. Le QCM ne dit pas qu'une seule réponse est juste, et plusieurs questions en ont clairement deux ou trois : toutes les bonnes lettres sont données.

## Épreuve de statistique

### Exercice 1 — Bénéfice et chiffre d'affaires

**1. Distributions marginales** (total : 10 entreprises)

| Chiffre d'affaires X | 2 | 4 | 6 | 8 | Total |
|---|---|---|---|---|---|
| Effectif | 1 | 1 | 3 | 5 | 10 |

| Bénéfice Y | 1 | 2 | 3 | Total |
|---|---|---|---|---|
| Effectif | 2 | 5 | 3 | 10 |

**2. Moyennes et écarts-types**

*Chiffre d'affaires :*

$$\bar{X} = \frac{2 + 4 + 18 + 40}{10} = \mathbf{6{,}4 \text{ MDh}}$$

$$V(X) = \frac{4 + 16 + 108 + 320}{10} - 6{,}4^2 = 44{,}8 - 40{,}96 = 3{,}84$$

$$\sigma_X = \sqrt{3{,}84} = \mathbf{1{,}96 \text{ MDh}}$$

*Bénéfice :*

$$\bar{Y} = \frac{2 + 10 + 9}{10} = \mathbf{2{,}1 \text{ MDh}}$$

$$V(Y) = \frac{2 + 20 + 27}{10} - 2{,}1^2 = 4{,}9 - 4{,}41 = 0{,}49$$

$$\sigma_Y = \mathbf{0{,}7 \text{ MDh}}$$

**3. Distribution de X sachant Y = 1**

| X | 2 | 4 | 6 | 8 | Total |
|---|---|---|---|---|---|
| Effectif | 1 | 0 | 1 | 0 | 2 |
| Fréquence | 0,5 | 0 | 0,5 | 0 | 1 |

$$\bar{X}_{Y=1} = \frac{2 + 6}{2} = \mathbf{4 \text{ MDh}}$$

$$\sigma_{X|Y=1} = \sqrt{\frac{4 + 36}{2} - 16} = \sqrt{4} = \mathbf{2 \text{ MDh}}$$

**Commentaire :** les entreprises au bénéfice le plus faible ont un chiffre d'affaires moyen de 4 MDh, inférieur à la moyenne générale de 6,4 MDh. La moyenne conditionnelle diffère de la moyenne marginale : **X et Y ne sont pas indépendantes**. La dispersion relative est aussi plus forte : coefficient de variation de $\frac{2}{4} = 50\,\%$ contre $\frac{1{,}96}{6{,}4} = 30{,}6\,\%$. Le groupe ne compte que deux entreprises, la conclusion reste donc fragile.

### Exercice 2 — Demande mensuelle

On vérifie d'abord que l'aire totale vaut 1 : $\frac{1}{2} + \frac{1}{3} + \frac{1}{6} = 1$.

**1) Demande moyenne et écart-type**

$$E(X) = \int_0^{1/3} (2x - 3x^2)\,dx + \int_{1/3}^{2/3} x\,dx + \int_{2/3}^{1} (3x - 3x^2)\,dx = \frac{2}{27} + \frac{1}{6} + \frac{7}{54} = \mathbf{\frac{10}{27}} \approx 0{,}370$$

**La demande moyenne est d'environ 370 unités par mois.**

$$E(X^2) = \frac{5}{324} + \frac{7}{81} + \frac{11}{108} = \frac{11}{54} \approx 0{,}2037$$

$$V(X) = 0{,}2037 - 0{,}3704^2 = 0{,}0665 \qquad \sigma = \mathbf{0{,}258} \text{, soit environ 258 unités}$$

**2) Fonction de répartition**

$$F(x) = \begin{cases} 0 & \text{si } x < 0 \\ 2x - \frac{3}{2}x^2 & \text{si } 0 \le x < \frac{1}{3} \\ x + \frac{1}{6} & \text{si } \frac{1}{3} \le x < \frac{2}{3} \\ 3x - \frac{3}{2}x^2 - \frac{1}{2} & \text{si } \frac{2}{3} \le x < 1 \\ 1 & \text{si } x \ge 1 \end{cases}$$

Contrôle de la continuité : $F(1/3) = \frac{1}{2}$, $F(2/3) = \frac{5}{6}$, $F(1) = 1$.

**3) Probabilités** (X est en milliers : 600 unités = 0,6 et 200 unités = 0,2)

- $P(X < 0{,}6) = 0{,}6 + \frac{1}{6} = \mathbf{0{,}767}$
- $P(X < 0{,}2) = 0{,}4 - 1{,}5 \times 0{,}04 = \mathbf{0{,}34}$
- $P(0{,}2 < X < 0{,}6) = 0{,}767 - 0{,}34 = \mathbf{0{,}427}$

**Piège :** oublier la conversion et chercher F(600).

### Exercice 3 — Taille de l'échantillon

$$n = \frac{z^2\, p(1 - p)}{e^2} = \frac{1{,}96^2 \times 0{,}25 \times 0{,}75}{0{,}05^2} = 288{,}12$$

On arrondit **toujours à l'entier supérieur** pour respecter la marge d'erreur : **n = 289 personnes**.

Sans enquête pilote, on prendrait $p = 0{,}5$, le cas le plus défavorable, et il faudrait 385 personnes. (95 % est le niveau de confiance ; le seuil de signification est de 5 %.)

## QCM — Diagnostic financier

**1 → C et D.** La société en nom collectif et la société en commandite simple reposent sur la personne des associés (*intuitu personae*). La SARL est une forme hybride, la SA une société de capitaux.

**2 → B.** L'outil technique (ou outil de production) désigne le matériel et les machines. Le personnel est le facteur humain.

**3 → B.** Les tendances de la demande se lisent sur les marchés : volume, croissance, saisonnalité. Le secteur renseigne sur la concurrence, la clientèle sur la solvabilité et la dépendance.

**4 → D.** L'analyse horizontale compare les mêmes postes d'une année à l'autre. Les propositions A et B décrivent l'analyse **verticale** (chaque poste en pourcentage du total).

**5 → D.** Le diagnostic croise les états comptables avec les informations internes (organisation, carnet de commandes) et externes (secteur, conjoncture).

**6 → A et B.** Le diagnostic cherche les causes des difficultés et propose des remèdes. La hausse de la rentabilité est le résultat des décisions prises ensuite ; D et E décrivent le diagnostic, ce ne sont pas des objectifs.

**7 → D.** Les soldes intermédiaires de gestion mesurent l'activité et la formation du résultat. Le compte de résultat (B) n'en est que la source.

**8 → A, D et E.** La valeur ajoutée est la richesse créée par l'entreprise : marge brute sur ventes en l'état + production de l'exercice − consommation de l'exercice. Le ratio valeur ajoutée / chiffre d'affaires mesure l'intégration. B est faux : l'EBE se calcule à partir de la valeur ajoutée, après les charges de personnel et les impôts et taxes.

**9 → A et D.** La CAF est une trésorerie **potentielle** : elle ne devient effective qu'après les décalages de paiement (variation du BFR). Les plus-values de cession en sont exclues, car la cession relève de l'investissement. Elle est plus globale que l'EBE, puisqu'elle inclut les éléments financiers, non courants et l'impôt.

**10 → B et C.** Autofinancement = CAF − dividendes distribués. Il mesure ce que l'entreprise garde pour financer sa croissance.

**11 → B et C.** $ETE = EBE - \Delta BFR$ d'exploitation. On retire aussi la production immobilisée, qui figure dans l'EBE sans donner d'encaissement.

**12 → A, C et E.** Par le haut du bilan : ressources stables − emplois stables, ou capitaux permanents − actif à plus d'un an. Par le bas du bilan : actif à moins d'un an − dettes à moins d'un an. Les deux calculs donnent le même montant.

**13 → A et D.** Le plan de financement, sur 3 à 5 ans, recense les besoins durables et vérifie qu'ils sont couverts par des ressources durables. Les besoins immédiats et les concours bancaires courants relèvent du plan de trésorerie.

**14 → A et D.** Le ratio de référence est dettes financières / CAF (D) : il indique en combien d'années la CAF rembourse la dette, avec un plafond usuel de 3 à 4 ans. Le rapport entre la capacité dégagée et les annuités (A) mesure la couverture des échéances.

**15 → A et E.** La CAF ne couvre pas les remboursements : il faut des ressources externes, sinon le fonds de roulement diminue.

**16 → C.** Le plan de trésorerie prévoit les encaissements et les décaissements, mois par mois : il permet de placer les excédents au mieux et d'anticiper les découverts. Les crédits **d'investissement** (E) relèvent du plan de financement.

**17 → D.** La synthèse réunit le diagnostic interne (forces, faiblesses) et le diagnostic externe (opportunités, contraintes). C'est la logique SWOT.

**18 → C.** Les dettes fournisseurs sont une ressource du cycle d'exploitation. Les rembourser réduit cette ressource : le BFR augmente et la trésorerie baisse d'autant. Le fonds de roulement ne change pas.
