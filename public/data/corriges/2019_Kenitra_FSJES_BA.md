> Épreuve de 1 h 30 : la question 1 vaut 10 points sur 20, commencez par elle. Le piège du sujet est la **vente à découvert** : le poids du titre B est négatif, ce qui change le sens de l'effet de la corrélation.

## 1. Portefeuille de deux titres

### a) Rendement et écart-type avec ρ = 0,25 (3 points)

**Les poids.** La richesse propre est de 20 000. L'investisseur vend à découvert 20 000 de B et place 40 000 en A :

$$w_A = \frac{40\,000}{20\,000} = 2 \qquad w_B = \frac{-20\,000}{20\,000} = -1 \qquad w_A + w_B = 1$$

**Le rendement espéré :**

$$E(R_P) = 2 \times 13\,\% + (-1) \times 5\,\% = \mathbf{21\,\%}$$

**La variance** (en % au carré) :

$$\sigma_P^2 = w_A^2 \sigma_A^2 + w_B^2 \sigma_B^2 + 2\, w_A w_B\, \rho\, \sigma_A \sigma_B$$

$$\sigma_P^2 = 4 \times 100 + 1 \times 324 + 2 \times 2 \times (-1) \times 0{,}25 \times 10 \times 18 = 400 + 324 - 180 = 544$$

$$\sigma_P = \sqrt{544} = \mathbf{23{,}32\,\%}$$

**Lecture :** l'effet de levier porte le rendement espéré à 21 %, au-dessus de celui du meilleur titre (13 %), mais le risque passe de 10 % à 23,32 %.

### b) Avec ρ = − 0,25 (4 points)

Le rendement espéré ne dépend pas de la corrélation : **il reste de 21 %**.

$$\sigma_P^2 = 400 + 324 + 180 = 904 \qquad \sigma_P = \sqrt{904} = \mathbf{30{,}07\,\%}$$

**Constat : le risque augmente quand la corrélation baisse**, à l'inverse du résultat habituel de la diversification.

| | ρ = 0,25 | ρ = − 0,25 |
|---|---|---|
| Rendement espéré | 21 % | 21 % |
| Variance | 544 | 904 |
| Écart-type | 23,32 % | 30,07 % |

**Explication :** le terme de covariance $2 w_A w_B \rho \sigma_A \sigma_B$ est multiplié par un poids $w_B$ négatif. Avec une position acheteuse sur A et vendeuse sur B, une corrélation positive sert de couverture : quand A baisse, B a tendance à baisser aussi, et la vente à découvert de B gagne. Avec une corrélation négative, les deux positions perdent en même temps : A baisse pendant que B monte. La règle « moins de corrélation, moins de risque » ne vaut que pour des poids tous positifs.

### c) Protéger le portefeuille contre une baisse de A et de B (3 points)

La position sur B est **vendeuse** : une baisse de B est un gain, car le titre sera racheté moins cher. Seule la position acheteuse de 40 000 sur A est menacée par une baisse. La protection porte donc sur A :

1. **Acheter des options de vente (puts) sur A** pour une valeur de 40 000. Le put fixe un prix de vente minimal (le prix d'exercice). La perte est limitée, le gain reste possible si A monte ; le coût est la prime. C'est le *protective put*, la réponse la plus complète.
2. **Vendre des contrats à terme** sur A ou sur l'indice. La couverture ne demande pas de prime, mais elle supprime aussi le gain en cas de hausse. Nombre de contrats sur indice : $N = \beta_P \times \frac{V_P}{V_{contrat}}$.
3. **Financer le put par la vente d'un call** (tunnel ou *collar*) : le coût baisse, le gain est plafonné.
4. **Sans produit dérivé :** alléger la position sur A ou poser un ordre stop.

**Attention :** si l'investisseur détenait A et B à l'achat, il lui faudrait des puts sur les deux titres. Ici, le vrai danger sur B est une **hausse** ; il se couvre par l'achat d'un call sur B.

## 2. Le bêta d'un portefeuille (2 points)

Par définition, le bêta d'un actif $i$ est $\beta_i = \frac{Cov(R_i, R_M)}{Var(R_M)}$, avec $R_M$ le rendement du marché.

Le rendement du portefeuille est $R_P = \sum_{i=1}^{n} w_i R_i$, avec $\sum w_i = 1$. Alors :

$$\beta_P = \frac{Cov(R_P, R_M)}{Var(R_M)} = \frac{Cov\left(\sum w_i R_i,\, R_M\right)}{Var(R_M)}$$

La covariance est linéaire par rapport à son premier argument :

$$\beta_P = \frac{\sum w_i\, Cov(R_i, R_M)}{Var(R_M)} = \sum_{i=1}^{n} w_i \frac{Cov(R_i, R_M)}{Var(R_M)} = \mathbf{\sum_{i=1}^{n} w_i\, \beta_i}$$

**Le bêta du portefeuille est la moyenne des bêtas pondérée par les poids.** L'écart-type, lui, n'a pas cette propriété : il dépend des corrélations. C'est pourquoi la diversification réduit le risque spécifique, mais pas le risque systématique.

## 3. Prix d'introduction de Comanav (3 points)

Un investisseur prêt à payer 14 accepte aussi tout prix inférieur : il faut donc **cumuler les demandes** à partir du prix le plus élevé.

| Prix | Demande à ce prix | Demande cumulée | Comparée à l'offre (1 800 000) |
|---|---|---|---|
| 14,00 | 100 000 | 100 000 | insuffisante |
| 13,80 | 200 000 | 300 000 | insuffisante |
| 13,60 | 500 000 | 800 000 | insuffisante |
| **13,40** | 1 000 000 | **1 800 000** | **égale à l'offre** |
| 13,20 | 1 200 000 | 3 000 000 | excédentaire |
| 13,00 | 800 000 | 3 800 000 | excédentaire |
| 12,80 | 400 000 | 4 200 000 | excédentaire |

**Le prix d'introduction est de 13,40** : c'est le prix le plus élevé qui permet de placer tous les titres.

- Tous les ordres à 13,40 et plus sont servis en totalité (taux de service de 100 %) et **tous paient 13,40**, même ceux qui offraient 14.
- Les ordres inférieurs à 13,40 ne sont pas servis.
- Le montant levé est de $1\,800\,000 \times 13{,}40 = 24\,120\,000$.

**Piège :** choisir 13,20 parce que c'est le prix où la demande simple est la plus forte. À ce prix, la demande cumulée de 3 millions dépasse l'offre et il faudrait réduire les ordres.

## 4. Banques, assurances et autres secteurs (5 points)

**Introduction.** Banques et assurances sont des intermédiaires financiers : elles collectent des ressources auprès des agents à capacité de financement et les orientent vers ceux qui ont un besoin de financement. Elles ne vivent pas à part de l'économie : elles la financent, la protègent et subissent ses chocs. Comment cette relation fonctionne-t-elle dans les deux sens ?

**I. Un secteur au service des autres secteurs**
- **Financer.** Les banques accordent des crédits de trésorerie et d'équipement aux entreprises, des crédits immobiliers et à la consommation aux ménages, et souscrivent des bons du Trésor. Au Maroc, le financement des entreprises reste surtout bancaire.
- **Protéger.** L'assurance mutualise les risques (incendie, transport, responsabilité, accidents du travail, récolte). Elle rend possibles des investissements que l'entreprise n'oserait pas faire seule. L'assurance-crédit sécurise les exportateurs.
- **Investir à long terme.** Les primes sont placées en actions, obligations et immobilier : les compagnies d'assurance sont de grands investisseurs institutionnels à la Bourse de Casablanca.
- **Faciliter les échanges.** Moyens de paiement, change, crédit documentaire pour le commerce international.

**II. Une dépendance réciproque**
- **Du réel vers la finance.** Une sécheresse, une crise du tourisme ou de l'immobilier augmente les créances en souffrance des banques et les sinistres des assureurs.
- **De la finance vers le réel.** Une banque fragilisée resserre le crédit (*credit crunch*) et freine l'investissement : c'est la leçon de 2008, où l'assureur AIG a dû être sauvé à cause de ses garanties sur les crédits.
- **Entre banques et assurances.** La **bancassurance** distribue les contrats d'assurance dans les agences ; les groupes possèdent les deux métiers. Les synergies sont fortes, mais le risque de contagion aussi.

**III. D'où une régulation spécifique**
- Bank Al-Maghrib contrôle les banques (loi 103-12, normes de Bâle), l'ACAPS contrôle les assurances et la prévoyance sociale (loi 64-12), l'AMMC contrôle le marché des capitaux.
- Un comité commun de coordination surveille les risques systémiques.

**Conclusion.** L'interaction est circulaire : une économie saine fait la solidité des banques et des assurances, et un secteur financier solide soutient la croissance. Les nouveaux enjeux sont l'inclusion financière, la finance participative, l'assurance des risques climatiques et la concurrence des entreprises technologiques.
