// Économie d'entreprise (S1, parcours Économie) — compléments par chapitre :
// description SEO, résumé, exercices 2 à 6, QCM. Module ajouté le 2026-11-09,
// enrichi le 2026-12-21 (exercices 4 à 6, QCM, chiffres HCP et OMTPME).
const md = String.raw;

const chapitres = {
  1: {
    titre: "L'entreprise, agent économique",
    description: "Définition économique de l'entreprise, place dans le circuit et les SNF, fonctions économiques, entrepreneur selon Cantillon, Say, Schumpeter et Knight.",
    resume: md`
## L'essentiel — L'entreprise, agent économique

- **Entreprise (sens économique)** : unité autonome qui combine des facteurs de production pour produire des biens ou services **marchands**, en prenant un risque, dans le but de réaliser un profit.
- Trois critères : production **marchande**, **autonomie** de décision, **prise de risque**. Un hôpital public ou une association (production non marchande) n'en sont pas.
- En comptabilité nationale : **sociétés non financières** (SNF) ; banques et assurances = sociétés financières ; entrepreneurs individuels et auto-entrepreneurs = **ménages**.
- Dans le circuit, l'entreprise achète (travail, biens intermédiaires, équipements), vend et distribue des revenus ; les SNF ont habituellement un **besoin de financement**.
- Cinq fonctions : **produire**, **créer et répartir la valeur ajoutée**, **investir**, **employer**, **innover**.
- Trois modes de coordination : le **marché** (prix), l'**entreprise** (autorité), l'**État** (règle et impôt).
- Entrepreneur : **Cantillon** (risque, 1755), **Say** (combinaison des facteurs, 1803), **Schumpeter** (innovation, 1911), **Knight** (incertitude non assurable, 1921).
- Entrepreneur (décision et risque) ≠ capitaliste (apport des fonds).
- Tissu marocain : majorité de **TPME**, secteur **informel**, auto-entrepreneur (loi 114-13), grands groupes et holdings, entreprises publiques (OCP, ONEE, ONCF), filiales étrangères, coopératives.
- **Concentration du tissu** (OMTPME, données 2024) : 380 230 sociétés actives ; 94 % réalisent moins de 10 millions de DH de chiffre d'affaires ; les 0,5 % de grandes entreprises créent 64,7 % de la valeur ajoutée.
- **Profit économique** = profit comptable − coûts d'opportunité (salaire abandonné, intérêts perdus). Jeunes entreprises fragiles : apprentissage et sélection (Jovanovic, 1982).
`,
    exercices: md`
### Exercice 2 — L'entreprise dans le circuit

La société Souss Emballages, à Agadir, réalise les opérations suivantes au cours d'un mois. Pour chacune, indiquez le type de flux (réel ou monétaire), le sens (entrant ou sortant pour l'entreprise) et l'agent avec lequel l'opération est réalisée :
1. elle verse les salaires de ses 45 ouvriers ;
2. elle livre des caisses en carton à une coopérative d'agrumes ;
3. elle achète du papier kraft à un fournisseur portugais ;
4. elle paie la taxe professionnelle à la commune ;
5. elle rembourse une échéance d'emprunt à sa banque ;
6. elle reçoit le règlement de la coopérative.

<details><summary>Voir le corrigé</summary>

| Opération | Flux | Sens pour l'entreprise | Agent |
|---|---|---|---|
| 1. Salaires | Monétaire (contrepartie du flux réel de travail, entrant) | Sortant | Ménages |
| 2. Livraison de caisses | Réel | Sortant | Coopérative (SNF) |
| 3. Achat de papier | Réel entrant et monétaire sortant | Entrant (bien) | Reste du monde (importation) |
| 4. Taxe professionnelle | Monétaire | Sortant | Administrations publiques (collectivités territoriales) |
| 5. Remboursement d'emprunt | Monétaire (opération financière) | Sortant | Sociétés financières |
| 6. Règlement de la coopérative | Monétaire | Entrant | Coopérative (SNF) |

À chaque flux réel correspond un flux monétaire de sens inverse : la livraison (2) est la contrepartie du règlement (6). L'entreprise est à la fois acheteuse, vendeuse, employeuse, contribuable et emprunteuse.

</details>

### Exercice 3 — Chiffre d'affaires ou valeur ajoutée ?

Deux entreprises de Marrakech publient les données suivantes (en DH) :

| | Atelier Zellige (fabrication) | Medina Négoce (revente) |
|---|---:|---:|
| Chiffre d'affaires | 5 000 000 | 8 000 000 |
| Consommations intermédiaires | 3 500 000 | 7 200 000 |
| Effectif | 20 | 8 |

1. Calculez la valeur ajoutée, le rapport VA / CA et la valeur ajoutée par salarié de chaque entreprise.
2. Laquelle est la plus « grande » ? Discutez selon l'indicateur retenu.
3. Quelle conception de l'entrepreneur correspond le mieux au dirigeant de Medina Négoce, qui achète des lots d'artisanat sans savoir à quel prix il les revendra aux touristes ?

<details><summary>Voir le corrigé</summary>

**1)**

| | Atelier Zellige | Medina Négoce |
|---|---:|---:|
| Valeur ajoutée | 5 000 000 − 3 500 000 = **1 500 000** | 8 000 000 − 7 200 000 = **800 000** |
| VA / CA | **30 %** | **10 %** |
| VA par salarié | 1 500 000 / 20 = **75 000** | 800 000 / 8 = **100 000** |

**2)** Par le chiffre d'affaires, Medina Négoce est la plus grande (8 contre 5 millions). Mais l'Atelier Zellige **crée presque deux fois plus de richesse** (1,5 contre 0,8 million) et emploie plus de personnes. Le négociant revend surtout ce que d'autres ont produit : son taux de valeur ajoutée est faible. En revanche, sa VA par salarié est plus élevée, car il emploie peu de personnes. Aucun indicateur ne suffit seul.

**3)** **Cantillon** : l'entrepreneur achète à un prix certain pour revendre à un prix incertain ; il supporte le risque de l'opération.

</details>

### Exercice 4 — Le tissu productif d'une province

Une province fictive compte 2 000 sociétés actives, réparties ainsi :

| Catégorie | Nombre | Chiffre d'affaires total (millions de DH) |
|---|---:|---:|
| Petites | 1 860 | 1 200 |
| Moyennes | 120 | 2 400 |
| Grandes | 20 | 6 400 |

1. Calculez la part de chaque catégorie dans le nombre d'entreprises et dans le chiffre d'affaires.
2. Calculez le chiffre d'affaires moyen par entreprise dans chaque catégorie.
3. Comparez cette province au tissu national décrit au paragraphe 1.8. Quel risque court-elle ?

<details><summary>Voir le corrigé</summary>

**1)** Total : 2 000 entreprises et $1\,200 + 2\,400 + 6\,400 = 10\,000$ millions de DH.

| Catégorie | Part du nombre | Part du chiffre d'affaires |
|---|---:|---:|
| Petites | 1 860 / 2 000 = **93 %** | 1 200 / 10 000 = **12 %** |
| Moyennes | 120 / 2 000 = **6 %** | 2 400 / 10 000 = **24 %** |
| Grandes | 20 / 2 000 = **1 %** | 6 400 / 10 000 = **64 %** |

**2)** Chiffre d'affaires moyen : petites $1\,200 / 1\,860 \approx \mathbf{0{,}645}$ million de DH (environ 645 000 DH) ; moyennes $2\,400 / 120 = \mathbf{20}$ millions ; grandes $6\,400 / 20 = \mathbf{320}$ millions.

**3)** La structure est proche du tissu national : une masse de petites entreprises réalise une faible part des ventes, et une poignée de grandes en réalise près des deux tiers (64 % ici, 63,7 % au Maroc en 2024). Le risque est la **dépendance** : si l'une des 20 grandes entreprises ferme ou se délocalise, la province perd en moyenne 320 millions de DH de ventes, et les petites entreprises qui la fournissent sont touchées à leur tour.

</details>

### Exercice 5 — Naissances et disparitions d'entreprises

Dans une région fictive, on compte 4 500 sociétés au 1er janvier. Pendant l'année, 540 sont créées et 315 disparaissent, dont 189 avaient moins de cinq ans.

1. Calculez le taux de création, le taux de disparition et le nombre de sociétés au 31 décembre.
2. Calculez le taux de croissance net du stock d'entreprises.
3. Si ce taux net reste le même, combien y aura-t-il de sociétés trois ans après la date de départ ?
4. Quelle part des disparitions concerne les jeunes entreprises ? Expliquez ce résultat avec la thèse de Jovanovic.

<details><summary>Voir le corrigé</summary>

**1)** Taux de création : $540 / 4\,500 = \mathbf{12\ \%}$. Taux de disparition : $315 / 4\,500 = \mathbf{7\ \%}$. Stock final : $4\,500 + 540 - 315 = \mathbf{4\,725}$ sociétés.

**2)** Croissance nette : $4\,725 / 4\,500 - 1 = \mathbf{5\ \%}$, soit bien la différence entre 12 % et 7 %.

**3)** $4\,500 \times 1{,}05^3 = 4\,500 \times 1{,}157625 \approx \mathbf{5\,209}$ sociétés.

**4)** $189 / 315 = \mathbf{60\ \%}$ des disparitions touchent des entreprises de moins de cinq ans. Pour Jovanovic (1982), l'entrepreneur découvre son efficacité **après** la création. Pendant les premières années, beaucoup constatent que leurs coûts sont trop élevés et arrêtent ; celles qui passent ce cap sont en moyenne plus efficaces et disparaissent moins. S'y ajoutent, au Maroc, des causes financières : fonds propres faibles, accès difficile au crédit, retards de paiement des clients.

</details>

### Exercice 6 — Sujet d'examen : Salma quitte son emploi

Salma est ingénieure à Rabat, avec un salaire net de 15 000 DH par mois. Elle démissionne pour créer une entreprise de capteurs qui mesurent l'humidité des sols et avertissent l'agriculteur sur son téléphone. Aucun produit équivalent n'est vendu dans sa région. Elle y place 400 000 DH d'épargne, qui lui rapportaient 3 % par an.

| En DH | Année 1 | Année 2 |
|---|---:|---:|
| Chiffre d'affaires | 1 150 000 | 1 050 000 |
| Charges (hors rémunération de Salma) | 900 000 | 880 000 |

En année 2, un concurrent copie le produit et baisse les prix.

1. L'activité de Salma est-elle une entreprise au sens économique ? Justifiez avec trois critères.
2. Calculez le profit comptable de chaque année.
3. Calculez les coûts d'opportunité annuels, puis le profit économique de chaque année.
4. Quelle conception de l'entrepreneur explique le profit de l'année 1 ? Et sa baisse en année 2 ?
5. Salma doit-elle fermer son entreprise à la fin de l'année 2 ? Discutez.

<details><summary>Voir le corrigé</summary>

**1)** Oui : **production marchande** (les capteurs sont vendus), **autonomie de décision** (Salma choisit son produit, ses prix, ses clients) et **prise de risque** (elle engage son épargne et son temps sans certitude de vendre).

**2)** Profit comptable = chiffre d'affaires − charges.
- Année 1 : $1\,150\,000 - 900\,000 = \mathbf{250\,000 \text{ DH}}$.
- Année 2 : $1\,050\,000 - 880\,000 = \mathbf{170\,000 \text{ DH}}$.

**3)** Coûts d'opportunité : salaire abandonné $15\,000 \times 12 = 180\,000$ DH ; intérêts perdus $400\,000 \times 3\ \% = 12\,000$ DH ; total **192 000 DH** par an.
- Année 1 : $250\,000 - 192\,000 = \mathbf{+58\,000 \text{ DH}}$.
- Année 2 : $170\,000 - 192\,000 = \mathbf{-22\,000 \text{ DH}}$.

Le profit comptable reste positif en année 2, mais Salma gagne moins que si elle était restée salariée.

**4)** Année 1 : **Schumpeter**. Salma introduit un produit nouveau et obtient un **profit d'innovateur**, lié à son avance. Année 2 : toujours Schumpeter, ce profit est **temporaire** ; il disparaît quand les imitateurs arrivent. On peut ajouter **Knight** : la demande n'était pas probabilisable, le profit rémunérait cette incertitude.

**5)** Pas forcément. Un profit économique négatif est un **signal** : ses ressources seraient mieux rémunérées ailleurs. Mais la décision dépend de l'avenir : si Salma peut innover de nouveau (nouvelle version, abonnement, brevet) ou réduire ses coûts, elle peut retrouver un profit économique positif. S'il reste durablement négatif, elle a intérêt à arrêter. Une bonne copie distingue le résultat d'une année et la perspective de plusieurs années.

</details>
`,
    qcm: [
      { q: "Au sens économique, l'entreprise se distingue d'abord par :", choix: ["Sa forme juridique de société", "Sa production marchande destinée à la vente", "Le nombre de ses salariés", "L'existence d'un conseil d'administration"], bonne: 1, explication: "Elle produit pour le marché, de façon autonome et en prenant un risque." },
      { q: "En comptabilité nationale, un auto-entrepreneur est classé dans le secteur :", choix: ["Des sociétés non financières", "Des ménages", "Des sociétés financières", "Des ISBLSM"], bonne: 1, explication: "Les entrepreneurs individuels relèvent du secteur des ménages." },
      { q: "Pour Schumpeter, la fonction essentielle de l'entrepreneur est :", choix: ["Supporter le risque", "Apporter les capitaux", "Innover", "Surveiller les salariés"], bonne: 2, explication: "Il réalise de nouvelles combinaisons productives." },
      { q: "Frank Knight distingue le risque et l'incertitude. Le profit rémunère selon lui :", choix: ["Le risque assurable", "L'incertitude non probabilisable", "Le travail du dirigeant", "Le capital apporté"], bonne: 1, explication: "Risk, Uncertainty and Profit, 1921." },
      { q: "Quel auteur définit l'entrepreneur comme celui qui achète à un prix certain pour revendre à un prix incertain ?", choix: ["Cantillon", "Say", "Marx", "Keynes"], bonne: 0, explication: "Essai sur la nature du commerce en général, publié en 1755." },
      { q: "À l'intérieur de l'entreprise, la coordination des décisions passe principalement par :", choix: ["Les prix", "L'autorité", "Le vote des salariés", "L'impôt"], bonne: 1, explication: "C'est ce qui la distingue du marché." },
      { q: "Jean-Baptiste Say voit dans l'entrepreneur :", choix: ["Un innovateur", "Un organisateur qui combine les facteurs de production", "Un rentier", "Un salarié comme les autres"], bonne: 1, explication: "Le savant découvre, l'entrepreneur applique, l'ouvrier exécute." },
      { q: "Laquelle de ces organisations n'est pas une entreprise au sens économique ?", choix: ["Une coopérative qui vend son huile d'argan", "Une banque", "Une association qui donne des cours gratuits", "Une SARL de confection"], bonne: 2, explication: "Sa production est non marchande." },
      { q: "Le statut de l'auto-entrepreneur au Maroc a été créé par la loi :", choix: ["17-95", "114-13", "53-00", "104-12"], bonne: 1, explication: "Loi 114-13 de 2015." },
      { q: "Parmi les fonctions économiques de l'entreprise, on ne trouve pas :", choix: ["Produire", "Répartir la valeur ajoutée", "Émettre la monnaie fiduciaire", "Investir"], bonne: 2, explication: "L'émission des billets relève de la banque centrale." },
      { q: "Au Maroc, les grandes entreprises représentent environ 0,5 % des sociétés actives. Quelle part de la valeur ajoutée créent-elles (OMTPME, 2024) ?", choix: ["Environ 10 %", "Environ un quart", "Près des deux tiers", "Plus de 90 %"], bonne: 2, explication: "64,7 % en 2024 : le tissu productif est très concentré." },
      { q: "Bénéfice comptable de 200 000 DH, salaire abandonné de 150 000 DH, intérêts perdus de 20 000 DH. Le profit économique est de :", choix: ["200 000 DH", "50 000 DH", "30 000 DH", "370 000 DH"], bonne: 2, explication: "200 000 − 150 000 − 20 000 = 30 000 DH." },
      { q: "Pour Jovanovic, beaucoup de jeunes entreprises disparaissent parce que :", choix: ["La loi limite leur durée de vie", "L'entrepreneur découvre son efficacité réelle en produisant", "Elles paient plus d'impôts que les anciennes", "Elles ne peuvent pas embaucher"], bonne: 1, explication: "C'est un mécanisme d'apprentissage et de sélection (1982)." },
    ],
  },

  2: {
    titre: "Les théories économiques de la firme : de la boîte noire aux coûts de transaction",
    description: "Firme néoclassique boîte noire, Coase et coûts de transaction, Williamson, spécificité des actifs, marché, hiérarchie et formes hybrides, faire ou faire faire.",
    resume: md`
## L'essentiel — Les théories de la firme

- **Firme néoclassique** : fonction de production $Q = f(K, L)$, entrepreneur unique, information parfaite, maximisation du profit. C'est une **boîte noire** : ni organisation interne, ni frontières expliquées.
- **Coase (1937)** : la firme existe parce que l'utilisation du marché a un coût, les **coûts de transaction** (recherche, négociation, contrôle des contrats).
- L'entreprise remplace une multitude de contrats de marché par des contrats de long terme (contrat de travail) et l'**autorité**.
- **Limite de la firme** : elle grandit jusqu'à ce que le coût d'organiser une transaction en interne égale son coût sur le marché.
- **Williamson** (1975, 1985) : hypothèses de **rationalité limitée** et d'**opportunisme** ; contrats incomplets.
- Trois attributs : **spécificité des actifs** (site, physique, humaine, dédiés), **incertitude**, **fréquence**. La spécificité est décisive.
- Actif spécifique → dépendance mutuelle → risque de **hold-up** → intégration.
- Trois formes : **marché**, **formes hybrides** (sous-traitance, franchise, contrats longs), **hiérarchie**.
- Prolongements : **contrats incomplets** (Grossman, Hart, Moore : droits résiduels de contrôle) ; approches **évolutionniste** (Nelson et Winter) et par les **ressources** (Penrose).
- Faire ou faire faire : comparer coût interne + coûts d'organisation et prix d'achat + coûts de transaction.
- **Quasi-rente** (Klein, Crawford, Alchian, 1978) = gain de l'actif dans son emploi actuel − gain dans son meilleur autre emploi : elle mesure la somme exposée au hold-up.
- **Richardson (1972)** : activités complémentaires et dissemblables → coopération. **Aoki** : firme A (coordination verticale) et firme J (coordination horizontale, juste-à-temps).
`,
    exercices: md`
### Exercice 2 — Marché, hybride ou hiérarchie ?

Pour chaque transaction, appréciez la spécificité des actifs, l'incertitude et la fréquence, puis indiquez la forme de gouvernance la plus adaptée selon Williamson :
1. un cabinet comptable de Rabat achète ses ramettes de papier ;
2. un constructeur aéronautique de Casablanca a besoin de pièces usinées selon ses plans, livrées chaque semaine pendant dix ans ;
3. une chaîne de cafés veut s'implanter dans vingt villes en conservant une image de marque homogène ;
4. un groupe minier doit transporter chaque jour son minerai de la mine à l'usine voisine par une conduite construite pour ce seul usage ;
5. une PME organise une fois son déménagement.

<details><summary>Voir le corrigé</summary>

| Transaction | Spécificité | Incertitude | Fréquence | Forme adaptée |
|---|---|---|---|---|
| 1. Ramettes de papier | Nulle (produit standard) | Faible | Récurrente | **Marché** |
| 2. Pièces usinées sur plans | Forte (physique et humaine) | Moyenne | Élevée | **Forme hybride** (contrat de sous-traitance de long terme) ou intégration si la pièce est stratégique |
| 3. Réseau de cafés | Moyenne (marque, savoir-faire) | Moyenne | Élevée | **Forme hybride** : la **franchise** |
| 4. Conduite mine-usine | Très forte (spécificité de site et actif dédié) | Moyenne | Quotidienne | **Hiérarchie** (intégration) |
| 5. Déménagement unique | Nulle | Faible | Occasionnelle | **Marché** |

Plus la spécificité des actifs et la fréquence augmentent, plus on passe du marché à la hiérarchie, les formes hybrides occupant la position intermédiaire.

</details>

### Exercice 3 — La taille optimale selon Coase

Une entreprise peut réaliser elle-même $n$ transactions par mois. Le coût d'organisation de la $n$-ième transaction en interne (en milliers de DH) est $Cm_{org}(n) = 2 + 0{,}5n$. La même transaction réalisée sur le marché coûte 12 milliers de DH, coûts de transaction compris.

1. Calculez le coût interne de la 5ᵉ, de la 20ᵉ et de la 30ᵉ transaction. Comparez au coût du marché.
2. Jusqu'à combien de transactions l'entreprise a-t-elle intérêt à internaliser ?
3. Grâce à un nouveau logiciel de gestion, le coût d'organisation devient $Cm_{org}(n) = 2 + 0{,}4n$. Que devient la taille de l'entreprise ? Interprétez.
4. Le développement des plateformes numériques réduit les coûts de transaction sur le marché, qui passent à 8 milliers de DH. Avec la fonction de la question 1, que devient la taille de l'entreprise ?

<details><summary>Voir le corrigé</summary>

**1)** $Cm_{org}(5) = 2 + 2{,}5 = 4{,}5$ ; $Cm_{org}(20) = 2 + 10 = 12$ ; $Cm_{org}(30) = 2 + 15 = 17$. La 5ᵉ transaction coûte moins cher en interne qu'au marché (4,5 < 12) ; la 20ᵉ coûte autant ; la 30ᵉ coûte plus cher (17 > 12).

**2)** L'entreprise internalise tant que $2 + 0{,}5n \leq 12$, soit $n \leq \mathbf{20}$ transactions. C'est la règle de Coase : la firme s'étend jusqu'à l'égalité du coût marginal d'organisation et du coût du marché.

**3)** $2 + 0{,}4n = 12 \iff n = \mathbf{25}$ : la baisse des coûts d'organisation permet à l'entreprise de **grandir**. Les progrès de la gestion (informatique, contrôle de gestion) expliquent en partie la formation de très grandes entreprises.

**4)** $2 + 0{,}5n = 8 \iff n = \mathbf{12}$ : quand le marché devient moins coûteux à utiliser, l'entreprise a intérêt à **externaliser** davantage et sa taille diminue. C'est l'une des explications du développement de la sous-traitance et du travail via les plateformes.

</details>

### Exercice 4 — Calculer une quasi-rente

Emballages du Loukkos, à Larache, a installé une ligne qui fabrique des barquettes aux dimensions exigées par un seul client, un exportateur de fraises. Données annuelles :

| | Avec ce client | Avec d'autres clients |
|---|---:|---:|
| Recettes | 640 000 DH | 410 000 DH |
| Charges variables | 260 000 DH | 230 000 DH |

Le client achète 80 000 barquettes par an, au prix de 8 DH.

1. Calculez le gain net annuel de la ligne dans chaque cas, puis la quasi-rente.
2. De combien le client peut-il baisser le prix unitaire sans que le fournisseur ait intérêt à partir ? Exprimez cette baisse en DH et en pourcentage.
3. Le client exige une baisse de 2 DH par barquette. Le fournisseur accepte-t-il ? Comment s'appelle ce comportement ?
4. Proposez trois clauses que le fournisseur aurait dû négocier avant d'investir.

<details><summary>Voir le corrigé</summary>

**1)** Avec ce client : $640\,000 - 260\,000 = 380\,000$ DH. Avec d'autres clients : $410\,000 - 230\,000 = 180\,000$ DH.

$$\text{Quasi-rente} = 380\,000 - 180\,000 = \mathbf{200\,000 \text{ DH par an}}$$

**2)** Baisse maximale : $200\,000 / 80\,000 = \mathbf{2{,}50 \text{ DH}}$ par barquette, soit $2{,}50 / 8 = \mathbf{31{,}25\ \%}$ du prix. Au prix de 5,50 DH, le fournisseur gagne exactement 180 000 DH, autant qu'ailleurs.

**3)** Une baisse de 2 DH lui coûte $2 \times 80\,000 = 160\,000$ DH. Il lui reste $380\,000 - 160\,000 = 220\,000$ DH, plus que les 180 000 DH qu'il obtiendrait ailleurs : il **accepte**, à contrecœur. C'est un **hold-up** : le client profite, après l'investissement, de la dépendance du fournisseur.

**4)** Trois clauses possibles : une **durée** égale à la durée de vie de la ligne avec un volume minimal garanti ; une **formule de prix** indexée sur le coût des matières ; une **indemnité** en cas de rupture ou un financement de la ligne par le client.

</details>

### Exercice 5 — Marché, hybride ou hiérarchie : le seuil de spécificité

Une entreprise de Berrechid estime le coût annuel de gestion d'une transaction (en milliers de DH) en fonction du degré de spécificité $k$ de l'actif, noté de 0 à 20 :

$$C_{marché} = 40 + 12k \qquad C_{hybride} = 70 + 7k \qquad C_{hiérarchie} = 130 + 2k$$

1. Interprétez les constantes (40, 70, 130) et les pentes (12, 7, 2).
2. Quelle forme choisir pour $k = 4$, $k = 10$ et $k = 15$ ?
3. Déterminez les seuils de $k$ qui séparent les trois formes.
4. Une réforme accélère le règlement des litiges commerciaux : $C_{hybride} = 60 + 7k$. Que deviennent les seuils ? Commentez.

<details><summary>Voir le corrigé</summary>

**1)** La constante est le coût de mise en place, même sans actif spécifique : il est faible pour le marché et élevé pour la hiérarchie (encadrement, administration). La pente mesure la sensibilité au risque de hold-up : forte sur le marché, faible dans l'entreprise, où l'autorité règle les conflits.

**2)**

| $k$ | Marché | Hybride | Hiérarchie | Choix |
|---:|---:|---:|---:|---|
| 4 | **88** | 98 | 138 | Marché |
| 10 | 160 | **140** | 150 | Hybride |
| 15 | 220 | 175 | **160** | Hiérarchie |

**3)** Marché et hybride : $40 + 12k = 70 + 7k \iff 5k = 30 \iff k = \mathbf{6}$. Hybride et hiérarchie : $70 + 7k = 130 + 2k \iff 5k = 60 \iff k = \mathbf{12}$.

On choisit le marché si $k < 6$, la forme hybride si $6 < k < 12$, la hiérarchie si $k > 12$.

**4)** $40 + 12k = 60 + 7k \iff k = \mathbf{4}$ ; $60 + 7k = 130 + 2k \iff k = \mathbf{14}$. La zone des formes hybrides s'élargit de $[6\,;12]$ à $[4\,;14]$. Quand les contrats sont mieux protégés par la justice, les entreprises coopèrent davantage et ont moins besoin d'intégrer : la **qualité des institutions** influence la taille des entreprises.

</details>

### Exercice 6 — Sujet d'examen : dissertation

**Sujet** : « Pourquoi les entreprises existent-elles, et pourquoi ne grandissent-elles pas sans limite ? »

Rédigez une introduction, un plan détaillé en deux parties avec auteurs et exemples marocains, et une conclusion.

<details><summary>Voir le corrigé</summary>

**Introduction.** Dans une économie de marché, les prix coordonnent les décisions. Pourtant, une grande partie de la production est organisée dans des entreprises, où l'autorité remplace les prix. La théorie néoclassique, qui réduit la firme à une fonction de production, n'explique pas ce paradoxe. Depuis Coase (1937), les économistes le font en comparant deux coûts : celui d'utiliser le marché et celui d'organiser en interne. Nous verrons pourquoi l'entreprise existe (I), puis ce qui limite sa taille (II).

**I. L'entreprise existe parce que le marché a un coût**

*A. Les coûts de transaction (Coase, 1937).* Chercher un partenaire, négocier, contrôler : chaque contrat coûte. Le contrat de travail remplace une foule de petits contrats. Exemple : une conserverie d'Agadir emploie ses ouvrières à la saison plutôt que de négocier chaque jour le prix de chaque tâche.

*B. La spécificité des actifs (Williamson, 1975 et 1985).* Rationalité limitée et opportunisme rendent les contrats incomplets. Quand l'actif est très spécifique, la **quasi-rente** attire le hold-up ; l'intégration protège l'investissement. Exemple : une conduite qui relie une mine à une usine.

*C. La production en équipe et les compétences.* Alchian et Demsetz (1972) : il faut un contrôleur de l'équipe. Penrose (1959) : l'entreprise accumule des savoir-faire que le marché ne vend pas.

**II. L'entreprise ne grandit pas sans limite**

*A. Les coûts d'organisation augmentent.* Une direction surchargée décide moins bien et l'information se déforme entre les niveaux. La firme s'arrête quand le coût d'une transaction interne égale celui du marché.

*B. Les incitations s'affaiblissent.* Dans une grande structure, l'effort de chacun se voit moins et les coûts d'agence augmentent (chapitre 3).

*C. D'autres solutions existent.* Les formes hybrides, comme la franchise, la sous-traitance ou les écosystèmes automobiles de Tanger et de Kénitra, donnent une partie de la sécurité de la hiérarchie sans son poids. Richardson (1972) : les activités complémentaires mais dissemblables appellent la coopération.

**Conclusion.** L'entreprise existe parce que le marché coûte cher et s'arrête là où sa propre organisation coûte plus cher encore. Sa frontière n'est pas fixe : les plateformes numériques, qui réduisent les coûts de transaction, poussent à externaliser, tandis que les logiciels de gestion, qui réduisent les coûts d'organisation, permettent de grandir.

**Barème indicatif sur 20** : introduction et définitions 4 ; Coase 4 ; Williamson 4 ; limites de la firme 4 ; exemples marocains 2 ; conclusion et rédaction 2.

</details>
`,
    qcm: [
      { q: "On qualifie la firme néoclassique de boîte noire parce que :", choix: ["Elle ne réalise jamais de profit", "Son organisation interne n'est pas étudiée", "Elle est toujours en monopole", "Elle n'utilise pas de capital"], bonne: 1, explication: "Elle est réduite à une fonction de production." },
      { q: "L'article de Coase sur la nature de la firme date de :", choix: ["1776", "1937", "1975", "1991"], bonne: 1, explication: "The Nature of the Firm, 1937 ; prix Nobel en 1991." },
      { q: "Selon Coase, la firme existe parce que :", choix: ["Le marché est toujours inefficace", "L'utilisation du marché a un coût", "L'État l'impose", "Les salariés le demandent"], bonne: 1, explication: "Ce sont les coûts de transaction." },
      { q: "Pour Williamson, l'attribut décisif d'une transaction est :", choix: ["Son prix", "La spécificité des actifs", "Le nombre de concurrents", "La durée du travail"], bonne: 1, explication: "Un actif spécifique crée une dépendance et un risque de hold-up." },
      { q: "L'opportunisme désigne :", choix: ["Un aléa climatique", "La recherche de son intérêt avec ruse", "La capacité à saisir une occasion de marché", "La rationalité parfaite"], bonne: 1, explication: "C'est une hypothèse de comportement de Williamson." },
      { q: "Une usine installée à côté de son unique client illustre une spécificité :", choix: ["De site", "Humaine", "Temporelle", "De marque"], bonne: 0, explication: "Elle perd sa valeur si elle doit servir un autre client éloigné." },
      { q: "La franchise est, selon Williamson, une forme :", choix: ["De marché pur", "Hybride", "De hiérarchie", "De monopole"], bonne: 1, explication: "Elle combine indépendance juridique et contrat de long terme." },
      { q: "Selon Coase, la taille de la firme est limitée par :", choix: ["Les coûts d'organisation interne croissants", "Le salaire minimum", "La fiscalité", "Le taux de change"], bonne: 0, explication: "Elle s'arrête quand organiser en interne coûte autant que le marché." },
      { q: "Les droits résiduels de contrôle sont au cœur de la théorie :", choix: ["Des contrats incomplets", "Néoclassique", "Du cycle de vie du produit", "Keynésienne"], bonne: 0, explication: "Grossman et Hart (1986), Hart et Moore (1990)." },
      { q: "Williamson reprend à Herbert Simon l'hypothèse de :", choix: ["Rationalité parfaite", "Rationalité limitée", "Information gratuite", "Concurrence pure"], bonne: 1, explication: "Les agents ne peuvent pas tout prévoir : les contrats sont incomplets." },
      { q: "Un actif rapporte 300 000 DH avec le client actuel et 220 000 DH dans son meilleur autre emploi. La quasi-rente est de :", choix: ["520 000 DH", "300 000 DH", "80 000 DH", "220 000 DH"], bonne: 2, explication: "300 000 − 220 000 = 80 000 DH : c'est la somme exposée au hold-up." },
      { q: "Pour Richardson, deux activités complémentaires mais dissemblables appellent plutôt :", choix: ["La fusion immédiate", "La coopération entre entreprises", "L'intervention de l'État", "Le marché au comptant"], bonne: 1, explication: "Il faut coordonner les plans, mais les compétences sont différentes (1972)." },
      { q: "Dans la firme J décrite par Aoki, la coordination est surtout :", choix: ["Verticale et hiérarchique", "Horizontale entre les ateliers", "Assurée par les prix de marché", "Confiée aux actionnaires"], bonne: 1, explication: "Les ateliers s'ajustent entre eux à partir de la demande." },
    ],
  },

  3: {
    titre: "Propriété, pouvoir et objectifs de l'entreprise",
    description: "Séparation propriété et contrôle, technostructure, Baumol, Marris, théorie de l'agence, droits de propriété, Simon, Cyert et March, gouvernance d'entreprise.",
    resume: md`
## L'essentiel — Propriété, pouvoir et objectifs

- **Berle et Means (1932)** : dans les grandes sociétés à actionnariat dispersé, le pouvoir passe des propriétaires aux dirigeants : **séparation de la propriété et du contrôle**.
- **Galbraith (1967)** : le pouvoir appartient à la **technostructure** (experts, ingénieurs, cadres), qui vise sécurité et croissance.
- **Théories managériales** : **Baumol** (1959) maximise le chiffre d'affaires sous contrainte de profit minimal ; **Marris** (1964) maximise la croissance ; **Williamson** (1964) maximise l'utilité des managers (effectifs, avantages).
- Baumol : résoudre $\Pi(q) = \Pi_{min}$ et retenir la plus grande racine, si elle reste inférieure à la quantité qui maximise $RT$.
- **Agence** (Jensen et Meckling, 1976) : un **principal** délègue à un **agent** ; asymétrie d'information → **sélection adverse** (avant) et **aléa moral** (après).
- **Coûts d'agence** : surveillance (principal), obligation ou dédouanement (agent), **perte résiduelle**.
- **Droits de propriété** (Alchian et Demsetz, 1972) : production en équipe, tire-au-flanc, contrôleur rémunéré par le **revenu résiduel** ; *usus*, *fructus*, *abusus*.
- **Approche comportementale** : Simon (*satisficing*), **Cyert et March** (1963) : coalition de groupes, objectifs négociés, **slack organisationnel**.
- **Gouvernance** : conseil d'administration, assemblée générale, commissaire aux comptes, rémunération incitative, marché financier (OPA, AMMC), endettement.
- **Contrat incitatif** (Holmström, 1979) : prime minimale = coût de l'effort ÷ hausse de la probabilité de réussite. À comparer au résultat supplémentaire espéré par le principal.
- Une prime mal choisie déforme l'effort : une prime sur le chiffre d'affaires produit un dirigeant « à la Baumol », une prime sur le profit le rapproche des actionnaires.
`,
    exercices: md`
### Exercice 2 — Repérer la relation d'agence

Pour chaque situation, identifiez le principal, l'agent, et dites s'il s'agit d'un problème de sélection adverse ou d'aléa moral :
1. une banque accorde un crédit à une PME, qui utilise une partie des fonds pour un projet plus risqué que celui qu'elle avait présenté ;
2. une société recrute un directeur commercial dont elle ne peut vérifier les compétences réelles avant l'embauche ;
3. l'État nomme le directeur d'un office public, qui augmente les effectifs de son administration au-delà des besoins ;
4. un assureur ne sait pas, au moment de signer, si le transporteur qu'il assure est prudent ou non.

<details><summary>Voir le corrigé</summary>

| Situation | Principal | Agent | Problème |
|---|---|---|---|
| 1. Crédit détourné vers un projet risqué | Banque (créancier) | PME emprunteuse | **Aléa moral** (comportement après le contrat) |
| 2. Recrutement du directeur commercial | Société | Directeur | **Sélection adverse** (qualité cachée avant le contrat) |
| 3. Directeur d'office public | État | Directeur | **Aléa moral** ; illustre aussi le comportement discrétionnaire de Williamson (1964) |
| 4. Assurance d'un transporteur | Assureur | Transporteur | **Sélection adverse** |

Réponses possibles : clauses du contrat de prêt et garanties (1), période d'essai et références (2), contrat-programme et contrôle de la Cour des comptes (3), franchise et prime selon l'historique de sinistres (4).

</details>

### Exercice 3 — Baumol : un second cas

Une entreprise a une recette totale $RT = 60q - q^2$ et un coût total $CT = 100 + 20q$ (en milliers de DH).

1. Calculez la quantité, le profit et le chiffre d'affaires qui maximisent le profit.
2. Calculez la quantité qui maximise le chiffre d'affaires sans contrainte et le profit correspondant.
3. Les actionnaires exigent un profit d'au moins 275. Quelle quantité un dirigeant « à la Baumol » choisit-il ?
4. Si les actionnaires n'exigeaient qu'un profit de 150, quelle quantité serait choisie ? Pourquoi ?

<details><summary>Voir le corrigé</summary>

**1)** $\Pi = -q^2 + 40q - 100$ ; $\Pi' = -2q + 40 = 0 \iff q = \mathbf{20}$ ; $\Pi = -400 + 800 - 100 = \mathbf{300}$ ; $RT = 1\,200 - 400 = \mathbf{800}$.

**2)** $RT' = 60 - 2q = 0 \iff q = \mathbf{30}$ ; $RT = 900$ ; $\Pi = -900 + 1\,200 - 100 = \mathbf{200}$.

**3)** $-q^2 + 40q - 100 = 275 \iff q^2 - 40q + 375 = 0$ ; $\Delta = 1\,600 - 1\,500 = 100$ ; $q = (40 \pm 10)/2$, soit 15 ou 25. Le dirigeant retient $q = \mathbf{25}$ : $RT = 1\,500 - 625 = \mathbf{875}$ et $\Pi = 275$.

**4)** À $q = 30$, le profit (200) dépasse déjà 150 : la contrainte **n'est pas saturante**. Le dirigeant choisit directement la quantité qui maximise le chiffre d'affaires, $q = 30$.

</details>

### Exercice 4 — Calculer une prime incitative

Le propriétaire d'une concession automobile de Meknès veut motiver son directeur. Une année est bonne (résultat de 900 000 DH) ou moyenne (500 000 DH), avant toute rémunération. La probabilité d'une bonne année est de 75 % si le directeur fournit un effort élevé, de 50 % sinon. L'effort élevé lui coûte l'équivalent de 20 000 DH.

1. Pourquoi un salaire fixe ne garantit-il pas l'effort élevé ?
2. Calculez la prime minimale, versée les bonnes années, qui rend l'effort intéressant pour le directeur.
3. Cette prime est-elle rentable pour le propriétaire ?
4. Même question si l'effort coûte 40 000 DH au directeur. Concluez.

<details><summary>Voir le corrigé</summary>

**1)** L'effort n'est pas observable (**aléa moral**). Avec un salaire fixe, l'effort coûte 20 000 DH au directeur et ne change rien à son revenu.

**2)** $0{,}75p - 20\,000 \geq 0{,}50p \iff 0{,}25p \geq 20\,000 \iff p \geq \mathbf{80\,000 \text{ DH}}$.

**3)** Résultat espéré avec effort : $0{,}75 \times 900\,000 + 0{,}25 \times 500\,000 = 800\,000$ DH. Sans effort : $0{,}50 \times 900\,000 + 0{,}50 \times 500\,000 = 700\,000$ DH. Gain : 100 000 DH. Prime espérée : $0{,}75 \times 80\,000 = 60\,000$ DH. Le propriétaire gagne $100\,000 - 60\,000 = \mathbf{+40\,000 \text{ DH}}$ : la prime est rentable.

**4)** $p \geq 40\,000 / 0{,}25 = \mathbf{160\,000 \text{ DH}}$ ; prime espérée : $0{,}75 \times 160\,000 = 120\,000$ DH, plus que les 100 000 DH de résultat supplémentaire. Le propriétaire perdrait 20 000 DH : il préfère accepter l'effort faible. Il reste alors une **perte résiduelle** : l'incitation parfaite n'est pas toujours souhaitable, car elle a un coût.

</details>

### Exercice 5 — Quel niveau de surveillance choisir ?

Une société de Casablanca compare quatre dispositifs de contrôle de sa direction. Coûts annuels en milliers de DH :

| Dispositif | Surveillance | Obligation (rapports du dirigeant) | Perte résiduelle |
|---|---:|---:|---:|
| A. Aucun contrôle | 0 | 0 | 900 |
| B. Audit annuel | 120 | 40 | 520 |
| C. Audit et comité spécialisé | 260 | 60 | 300 |
| D. Contrôle permanent | 480 | 80 | 180 |

1. Définissez les trois composantes des coûts d'agence.
2. Calculez le coût d'agence total de chaque dispositif. Lequel faut-il retenir ?
3. Montrez, en comparant C et D, pourquoi la surveillance totale n'est pas la meilleure solution.

<details><summary>Voir le corrigé</summary>

**1)** **Surveillance** : dépenses du principal pour contrôler l'agent. **Obligation** : dépenses de l'agent pour prouver sa bonne foi. **Perte résiduelle** : perte de valeur qui subsiste malgré les contrôles.

**2)**

| Dispositif | Calcul | Coût d'agence total |
|---|---|---:|
| A | 0 + 0 + 900 | 900 |
| B | 120 + 40 + 520 | 680 |
| **C** | 260 + 60 + 300 | **620** |
| D | 480 + 80 + 180 | 740 |

On retient **C**, qui minimise le **total** et non une seule composante.

**3)** De C à D, la surveillance et l'obligation augmentent de $(480 + 80) - (260 + 60) = 240$, alors que la perte résiduelle ne baisse que de $300 - 180 = 120$. Chaque dirham de contrôle supplémentaire rapporte moins d'un dirham. Il existe donc un niveau **optimal** de contrôle : au-delà, surveiller coûte plus cher que ce que l'on évite.

</details>

### Exercice 6 — Sujet d'examen : Groupe Bahja, de la famille au directeur général

Le Groupe Bahja, à Safi, fabrique des emballages. Les héritiers du fondateur ne travaillent plus dans l'entreprise et ont confié la direction à un cadre extérieur. En milliers de DH, avec $q$ en milliers de tonnes :

$$RT = 160q - 2q^2 \qquad CT = 400 + 40q$$

1. Quelle thèse la situation du groupe illustre-t-elle ? Citez les auteurs et la date.
2. Calculez la quantité qui maximise le profit, le profit et le chiffre d'affaires.
3. Les héritiers exigent un profit d'au moins 1 350. Quelle quantité un dirigeant « à la Baumol » choisit-il ?
4. Le directeur touche une prime de 2 % du chiffre d'affaires. Comparez sa prime pour les deux quantités trouvées. Que choisit-il ?
5. On remplace cette prime par 5 % du profit. Refaites la comparaison et concluez.

<details><summary>Voir le corrigé</summary>

**1)** La **séparation de la propriété et du contrôle** (Berle et Means, 1932) : les héritiers possèdent, le directeur décide. La relation est une **relation d'agence** (Jensen et Meckling, 1976).

**2)** $\Pi = 160q - 2q^2 - 400 - 40q = -2q^2 + 120q - 400$. $\Pi' = -4q + 120 = 0 \iff q = \mathbf{30}$. $\Pi(30) = -1\,800 + 3\,600 - 400 = \mathbf{1\,400}$ ; $RT(30) = 4\,800 - 1\,800 = \mathbf{3\,000}$.

**3)** $-2q^2 + 120q - 400 = 1\,350 \iff q^2 - 60q + 875 = 0$ ; $\Delta = 3\,600 - 3\,500 = 100$ ; $q = 25$ ou $q = 35$. Le chiffre d'affaires est maximal pour $RT' = 160 - 4q = 0$, soit $q = 40$ : il augmente encore entre 25 et 35. Le dirigeant retient $q = \mathbf{35}$, avec $RT = 5\,600 - 2\,450 = 3\,150$ et $\Pi = 1\,350$.

**4)** Prime à $q = 30$ : $2\ \% \times 3\,000 = 60$. Prime à $q = 35$ : $2\ \% \times 3\,150 = \mathbf{63}$. Il choisit 35 : sa prime augmente de 3 pendant que le profit des héritiers baisse de 50.

**5)** Prime à $q = 30$ : $5\ \% \times 1\,400 = \mathbf{70}$. Prime à $q = 35$ : $5\ \% \times 1\,350 = 67{,}5$. Il choisit désormais 30, la quantité préférée des propriétaires. Le conflit ne venait pas de la malhonnêteté du dirigeant, mais du **contrat** : un bon indicateur aligne les intérêts. Il faut toutefois contrôler le profit déclaré (audit) et surveiller le long terme, qu'une prime annuelle peut faire négliger.

</details>
`,
    qcm: [
      { q: "La séparation de la propriété et du contrôle a été mise en évidence par :", choix: ["Coase", "Berle et Means", "Schumpeter", "Vernon"], bonne: 1, explication: "The Modern Corporation and Private Property, 1932." },
      { q: "Chez Baumol, les dirigeants cherchent à maximiser :", choix: ["Le profit", "Le chiffre d'affaires sous contrainte de profit minimal", "Les dividendes", "Le nombre d'actionnaires"], bonne: 1, explication: "Leur prestige et leur rémunération dépendent des ventes." },
      { q: "La technostructure est une notion de :", choix: ["Galbraith", "Marris", "Knight", "Hicks"], bonne: 0, explication: "Le Nouvel État industriel, 1967." },
      { q: "Dans la relation d'agence entre actionnaires et dirigeants, le principal est :", choix: ["Le dirigeant", "L'actionnaire", "Le salarié", "Le client"], bonne: 1, explication: "Il délègue le pouvoir de décision à l'agent." },
      { q: "L'aléa moral apparaît :", choix: ["Avant la signature du contrat", "Après la signature du contrat", "Uniquement dans les entreprises publiques", "Seulement en concurrence parfaite"], bonne: 1, explication: "L'effort de l'agent n'est pas observable." },
      { q: "Parmi les coûts d'agence, la perte résiduelle correspond à :", choix: ["Le coût de l'audit", "L'écart de valeur qui subsiste malgré la surveillance", "Les rapports produits par le dirigeant", "Les intérêts de la dette"], bonne: 1, explication: "L'agent ne gère jamais exactement comme le principal l'aurait voulu." },
      { q: "Pour Alchian et Demsetz, le propriétaire de l'entreprise est :", choix: ["Le créancier résiduel", "Le premier salarié", "Le banquier", "Le client principal"], bonne: 0, explication: "Il perçoit ce qui reste après rémunération des autres facteurs." },
      { q: "Le slack organisationnel est une notion de :", choix: ["Jensen et Meckling", "Cyert et March", "Berle et Means", "Dunning"], bonne: 1, explication: "Surplus de ressources qui apaise les conflits dans la coalition." },
      { q: "Selon Herbert Simon, le décideur à rationalité limitée cherche :", choix: ["La solution optimale", "Une solution satisfaisante", "La solution la moins chère", "La solution imposée par l'État"], bonne: 1, explication: "C'est le principe du satisficing." },
      { q: "Lequel de ces mécanismes n'est pas un mécanisme de gouvernance ?", choix: ["Le conseil d'administration", "Le commissaire aux comptes", "La rémunération incitative des dirigeants", "La taxe sur la valeur ajoutée"], bonne: 3, explication: "La TVA est un impôt, pas un contrôle des dirigeants." },
      { q: "La probabilité de réussite passe de 50 % à 70 % avec un effort qui coûte 10 000 DH à l'agent. La prime minimale en cas de réussite est de :", choix: ["10 000 DH", "20 000 DH", "50 000 DH", "14 286 DH"], bonne: 2, explication: "10 000 ÷ (0,70 − 0,50) = 50 000 DH." },
      { q: "Le niveau de contrôle optimal d'un dirigeant est celui qui :", choix: ["Annule la perte résiduelle", "Minimise la somme des coûts d'agence", "Supprime les coûts de surveillance", "Plaît au dirigeant"], bonne: 1, explication: "On additionne surveillance, obligation et perte résiduelle." },
    ],
  },

  4: {
    titre: "Mesurer l'activité : production, valeur ajoutée et partage",
    description: "Lire le CPC marocain, construire le tableau de formation des résultats, calculer VA et EBE, partage de la valeur ajoutée, taux de marge et productivité.",
    resume: md`
## L'essentiel — Production, valeur ajoutée et partage

- Le **chiffre d'affaires** mesure les ventes ; la **valeur ajoutée** mesure la richesse réellement créée.
- États de synthèse du **CGNC** : bilan, CPC, **ESG**, tableau de financement, ETIC.
- CPC en trois niveaux : **exploitation**, **financier**, **non courant** ; résultat courant = RE + RF ; RN = RC + RNC − impôt.
- **Marge brute** = ventes de marchandises − achats revendus ; **production de l'exercice** = ventes de produits ± variation de stocks + immobilisations produites.
- **Consommation de l'exercice** = achats consommés de matières et fournitures + autres charges externes.
- $VA = \text{Marge brute} + \text{Production} - \text{Consommation}$.
- $EBE = VA + \text{subventions d'exploitation} - \text{impôts et taxes} - \text{charges de personnel}$ : performance économique, avant amortissements et financement.
- Partage de la VA : salariés, État, prêteurs, actionnaires, entreprise (amortissements, réserves).
- Ratios : $VA/CA$ (intégration), charges de personnel$/VA$, $EBE/VA$ (taux de marge), $VA/\text{effectif}$ (productivité apparente du travail).
- Un ratio se commente par **comparaison** (dans le temps, avec le secteur).
- **SNF marocaines en 2025** (HCP, provisoire) : 690,2 milliards de DH de valeur ajoutée, 34,4 % pour les salariés, taux de marge de 64,3 %.
- **Surplus de productivité globale** = supplément de production − supplément de facteurs, aux prix de départ ; il se partage entre clients, salariés, fournisseurs et entreprise.
`,
    exercices: md`
### Exercice 2 — Le TFR d'une entreprise de négoce

Fès Distribution SARL revend en l'état des produits d'entretien et assure aussi des prestations de livraison. Données (en DH) : ventes de marchandises 6 000 000 ; achats revendus de marchandises 4 500 000 ; prestations de livraison facturées 200 000 ; autres charges externes 400 000 ; impôts et taxes 60 000 ; charges de personnel 700 000 ; dotations d'exploitation 140 000.

1. Calculez la marge brute, la production de l'exercice, la consommation de l'exercice, la valeur ajoutée, l'EBE et le résultat d'exploitation.
2. Calculez le taux de valeur ajoutée, la part des salariés et le taux de marge. Comparez le taux de valeur ajoutée à celui d'une entreprise industrielle.

<details><summary>Voir le corrigé</summary>

**1)**

| Rubrique | Calcul | Montant |
|---|---|---:|
| Marge brute | 6 000 000 − 4 500 000 | 1 500 000 |
| Production de l'exercice | prestations | 200 000 |
| Consommation de l'exercice | autres charges externes | 400 000 |
| **Valeur ajoutée** | 1 500 000 + 200 000 − 400 000 | **1 300 000** |
| **EBE** | 1 300 000 − 60 000 − 700 000 | **540 000** |
| Résultat d'exploitation | 540 000 − 140 000 | 400 000 |

**2)** $CA = 6\,000\,000 + 200\,000 = 6\,200\,000$ DH.

$$\frac{VA}{CA} = \frac{1\,300\,000}{6\,200\,000} = \mathbf{20{,}97\ \%} \qquad \frac{700\,000}{1\,300\,000} = \mathbf{53{,}85\ \%} \qquad \frac{EBE}{VA} = \frac{540\,000}{1\,300\,000} = \mathbf{41{,}54\ \%}$$

Le taux de valeur ajoutée est faible, ce qui est normal pour un négociant : l'essentiel de ce qu'il vend a été produit par d'autres. Une entreprise industrielle intégrée a souvent un taux bien plus élevé (Oasis Agro, dans l'exercice 1, atteint 34,82 %).

</details>

### Exercice 3 — Productivité et partage sur deux ans

Une entreprise de menuiserie industrielle de Meknès publie (en DH) :

| | Année N | Année N+1 |
|---|---:|---:|
| Valeur ajoutée | 2 000 000 | 2 310 000 |
| Charges de personnel | 1 200 000 | 1 320 000 |
| Effectif | 40 | 42 |

1. Calculez, pour chaque année, la productivité apparente du travail, le coût moyen d'un salarié et la part des salariés dans la valeur ajoutée.
2. Calculez les taux de variation de la productivité et du coût moyen par salarié.
3. Commentez l'évolution du partage de la valeur ajoutée.

<details><summary>Voir le corrigé</summary>

**1)**

| | Année N | Année N+1 |
|---|---:|---:|
| Productivité apparente ($VA$ / effectif) | 2 000 000 / 40 = **50 000** | 2 310 000 / 42 = **55 000** |
| Coût moyen par salarié | 1 200 000 / 40 = **30 000** | 1 320 000 / 42 ≈ **31 429** |
| Part des salariés | **60 %** | 1 320 000 / 2 310 000 ≈ **57,14 %** |

**2)** Productivité : $55\,000 / 50\,000 - 1 = \mathbf{+10\ \%}$. Coût moyen : $31\,429 / 30\,000 - 1 \approx \mathbf{+4{,}76\ \%}$.

**3)** La productivité a augmenté deux fois plus vite que le coût moyen d'un salarié. Les gains de productivité ont donc été partagés au profit de l'entreprise et de ses propriétaires : la part des salariés recule de 60 % à 57,14 %, celle qui reste pour l'EBE progresse. Cette situation renforce la capacité d'autofinancement (chapitre 6), mais peut nourrir des revendications salariales.

</details>

### Exercice 4 — Répartir la valeur ajoutée entre les bénéficiaires

Minoterie Chaouia SA (Settat) a créé 5 000 000 DH de valeur ajoutée. Sur l'exercice : charges de personnel 2 900 000 DH ; impôts et taxes 150 000 DH ; charges d'intérêts 250 000 DH ; impôt sur les sociétés 200 000 DH ; dividendes 300 000 DH ; dotations aux amortissements 700 000 DH. Il n'y a pas d'autre produit ni d'autre charge.

1. Calculez l'EBE, puis le résultat net.
2. Calculez le montant mis en réserve.
3. Dressez le tableau de partage de la valeur ajoutée entre les cinq bénéficiaires, en DH et en pourcentage.

<details><summary>Voir le corrigé</summary>

**1)** $EBE = 5\,000\,000 - 150\,000 - 2\,900\,000 = \mathbf{1\,950\,000 \text{ DH}}$.

Résultat net : $1\,950\,000 - 700\,000 - 250\,000 - 200\,000 = \mathbf{800\,000 \text{ DH}}$.

**2)** Mise en réserve : $800\,000 - 300\,000 = \mathbf{500\,000 \text{ DH}}$.

**3)**

| Bénéficiaire | Calcul | Montant (DH) | Part |
|---|---|---:|---:|
| Salariés | charges de personnel | 2 900 000 | 58 % |
| État et collectivités | 150 000 + 200 000 | 350 000 | 7 % |
| Prêteurs | intérêts | 250 000 | 5 % |
| Actionnaires | dividendes | 300 000 | 6 % |
| Entreprise | 700 000 + 500 000 | 1 200 000 | 24 % |
| **Total** | | **5 000 000** | **100 %** |

Le total retrouve la valeur ajoutée : c'est la vérification à faire. L'entreprise garde près d'un quart de la richesse créée pour renouveler ses équipements et grandir.

</details>

### Exercice 5 — Lire les comptes du HCP

À partir du tableau des sociétés non financières (paragraphe 4.7), utilisez les montants exacts du HCP, en millions de DH :

| | 2024 | 2025 |
|---|---:|---:|
| Valeur ajoutée | 660 064 | 690 187 |
| Rémunération des salariés | 225 274 | 237 490 |
| Autres impôts nets sur la production | 7 914 | 8 672 |

1. Calculez l'EBE des deux années.
2. Calculez les taux de croissance de la valeur ajoutée, de la rémunération des salariés et de l'EBE.
3. Le partage s'est-il déplacé en faveur des salariés ou des entreprises en 2025 ?
4. Peut-on en conclure que chaque salarié gagne davantage ?

<details><summary>Voir le corrigé</summary>

**1)** 2024 : $660\,064 - 225\,274 - 7\,914 = \mathbf{426\,876}$. 2025 : $690\,187 - 237\,490 - 8\,672 = \mathbf{444\,025}$ millions de DH.

**2)** Valeur ajoutée : $690\,187 / 660\,064 - 1 \approx \mathbf{4{,}56\ \%}$. Rémunération : $237\,490 / 225\,274 - 1 \approx \mathbf{5{,}42\ \%}$. EBE : $444\,025 / 426\,876 - 1 \approx \mathbf{4{,}02\ \%}$.

**3)** La rémunération des salariés a progressé plus vite que la valeur ajoutée : leur part passe de 34,13 % à 34,41 %, soit + 0,28 point, et le taux de marge recule de 64,67 % à 64,33 %. Le partage s'est **légèrement** déplacé en faveur des salariés.

**4)** Non. La masse salariale augmente aussi quand l'**effectif** augmente. Pour conclure, il faudrait diviser par le nombre de salariés, puis tenir compte de la hausse des prix. Une masse et une moyenne ne se confondent pas.

</details>

### Exercice 6 — Sujet d'examen : à qui profite le surplus ?

Câbles du Bouregreg, à Salé, communique les données suivantes :

| | Année N | Année N+1 |
|---|---:|---:|
| Production | 20 000 unités à 50 DH | 22 000 unités à 49 DH |
| Travail | 12 000 h à 30 DH | 12 500 h à 32 DH |
| Matières | 8 000 kg à 60 DH | 8 600 kg à 62 DH |

1. Calculez la productivité horaire du travail en volume (unités par heure) pour chaque année et son évolution.
2. Calculez le profit de chaque année (recettes − travail − matières).
3. Calculez le surplus de productivité globale.
4. Déterminez ce que reçoivent les clients, les salariés, les fournisseurs et l'entreprise. Vérifiez.
5. Le directeur affirme : « Nous sommes plus productifs, donc plus rentables. » Commentez.

<details><summary>Voir le corrigé</summary>

**1)** Année N : $20\,000 / 12\,000 \approx 1{,}667$ unité par heure. Année N+1 : $22\,000 / 12\,500 = 1{,}76$. Évolution : $1{,}76 / 1{,}6667 - 1 = \mathbf{+5{,}6\ \%}$.

**2)** Année N : $1\,000\,000 - 360\,000 - 480\,000 = \mathbf{160\,000 \text{ DH}}$. Année N+1 : $1\,078\,000 - 400\,000 - 533\,200 = \mathbf{144\,800 \text{ DH}}$.

**3)** $SPG = (2\,000 \times 50) - (500 \times 30) - (600 \times 60) = 100\,000 - 15\,000 - 36\,000 = \mathbf{49\,000 \text{ DH}}$.

**4)**

| Bénéficiaire | Calcul | Montant (DH) |
|---|---|---:|
| Clients | 22 000 × (50 − 49) | 22 000 |
| Salariés | 12 500 × (32 − 30) | 25 000 |
| Fournisseurs | 8 600 × (62 − 60) | 17 200 |
| Entreprise | 144 800 − 160 000 | − 15 200 |
| **Total** | | **49 000** |

Le total est bien égal au surplus.

**5)** L'affirmation est fausse. L'entreprise est plus productive (49 000 DH de surplus), mais elle a distribué **64 200 DH** aux clients, aux salariés et aux fournisseurs, c'est-à-dire plus que le surplus. Son profit baisse donc de 15 200 DH. La productivité mesure l'efficacité ; la rentabilité dépend aussi des **prix** négociés avec les partenaires. L'entreprise subit ici la concurrence (baisse du prix de vente) et la hausse du prix des matières.

</details>
`,
    qcm: [
      { q: "La valeur ajoutée se calcule comme :", choix: ["Chiffre d'affaires moins charges de personnel", "Marge brute plus production moins consommation de l'exercice", "Résultat net plus dotations", "Ventes moins impôts"], bonne: 1, explication: "C'est la quatrième ligne du TFR." },
      { q: "Les charges de personnel sont :", choix: ["Retranchées pour calculer la valeur ajoutée", "Prélevées sur la valeur ajoutée pour calculer l'EBE", "Comptées en charges financières", "Ajoutées à la production"], bonne: 1, explication: "Elles rémunèrent les salariés à partir de la VA." },
      { q: "L'EBE ne tient pas compte :", choix: ["Des charges de personnel", "Des impôts et taxes", "Des dotations aux amortissements", "Des subventions d'exploitation"], bonne: 2, explication: "Les dotations interviennent dans le résultat d'exploitation." },
      { q: "Le taux de marge se mesure par le rapport :", choix: ["EBE sur valeur ajoutée", "Valeur ajoutée sur chiffre d'affaires", "Résultat net sur capitaux propres", "Charges de personnel sur effectif"], bonne: 0, explication: "Part de la VA qui reste à l'entreprise." },
      { q: "Un négociant a généralement un taux de valeur ajoutée :", choix: ["Plus élevé qu'une industrie intégrée", "Plus faible qu'une industrie intégrée", "Toujours égal à 50 %", "Négatif"], bonne: 1, explication: "Il revend surtout ce que d'autres ont produit." },
      { q: "La variation de stocks de produits finis (stockage) :", choix: ["Est ajoutée à la production de l'exercice", "Est retranchée de la marge brute", "Est une charge financière", "N'apparaît pas dans le TFR"], bonne: 0, explication: "La production stockée est une richesse créée." },
      { q: "Les intérêts d'un emprunt sont classés en :", choix: ["Charges d'exploitation", "Charges financières", "Charges non courantes", "Consommation de l'exercice"], bonne: 1, explication: "Ils relèvent de la politique de financement." },
      { q: "On parle de productivité apparente du travail parce que :", choix: ["Elle est toujours surestimée par les entreprises", "La valeur ajoutée provient aussi du capital", "Elle n'est jamais publiée", "Elle exclut les cadres"], bonne: 1, explication: "On attribue au seul travail une richesse créée par tous les facteurs." },
      { q: "Au Maroc, l'état des soldes de gestion fait partie des états de synthèse du :", choix: ["CGI", "CGNC", "DOC", "Code du travail"], bonne: 1, explication: "Code général de normalisation comptable." },
      { q: "VA = 4 000 ; charges de personnel = 2 400 ; impôts et taxes = 100 ; pas de subvention. L'EBE vaut :", choix: ["1 600", "1 500", "6 500", "2 500"], bonne: 1, explication: "4 000 − 2 400 − 100 = 1 500." },
      { q: "En 2025, la part des salariés dans la valeur ajoutée des sociétés non financières marocaines est d'environ :", choix: ["Un dixième", "Un tiers", "Les deux tiers", "Neuf dixièmes"], bonne: 1, explication: "34,4 % selon les comptes nationaux du HCP (chiffre provisoire)." },
      { q: "Le surplus de productivité globale mesure :", choix: ["La hausse du bénéfice comptable", "Le supplément de production moins le supplément de facteurs, aux prix de départ", "La hausse du chiffre d'affaires", "La baisse des effectifs"], bonne: 1, explication: "Les quantités varient, les prix restent ceux de l'année de départ." },
      { q: "Une entreprise dégage un surplus de 40 000 DH et en distribue 55 000 à ses partenaires. Son profit :", choix: ["Augmente de 15 000 DH", "Reste stable", "Baisse de 15 000 DH", "Augmente de 95 000 DH"], bonne: 2, explication: "40 000 − 55 000 = −15 000 DH." },
    ],
  },

  5: {
    titre: "L'investissement de l'entreprise",
    description: "Types d'investissement, déterminants (demande, profit, taux d'intérêt), principe de l'accélérateur, délai de récupération, VAN et charte de l'investissement.",
    resume: md`
## L'essentiel — L'investissement

- **Investissement** : acquisition de biens durables (corporels, incorporels, financiers) pour produire pendant plusieurs exercices ; en comptabilité nationale, la **FBCF**.
- Double nature : **demande** aujourd'hui (soutien de l'activité), **offre** demain (capacités de production).
- Par objet : **renouvellement**, **capacité**, **productivité**, **innovation**, **obligatoire**.
- Investissement **brut** = net + renouvellement du capital usé.
- Déterminants : **demande anticipée** (esprits animaux de Keynes), **profit**, **taux d'intérêt**, coût relatif des facteurs, environnement et aides publiques.
- **Accélérateur** : $K = vY$, donc $I_{net} = v \times \Delta Y$ ; l'investissement varie plus fortement que la production.
- **Délai de récupération** : temps pour que le cumul des cash-flows rembourse $I_0$.
- $VAN = \sum CF_k (1+t)^{-k} - I_0$ ; projet accepté si $VAN > 0$ ; la VAN **baisse** quand le taux monte.
- **TRI** : taux qui annule la VAN.
- Maroc : **loi-cadre 03-22** (charte de l'investissement, 2022) : primes commune, territoriales et sectorielles, dispositifs pour projets stratégiques et TPME, rôle des CRI.
- **Trois compléments** : l'accélérateur ne joue qu'au plein emploi des capacités ; **q de Tobin** (1969) = valeur de marché ÷ coût de remplacement du capital ; attendre a une valeur si l'investissement est irréversible (Dixit et Pindyck, 1994).
- **Maroc 2025** (HCP, provisoire) : les sociétés non financières investissent 232,6 milliards de DH, soit 33,7 % de leur valeur ajoutée.
`,
    exercices: md`
### Exercice 2 — Le principe de l'accélérateur

Une cimenterie a un coefficient de capital $v = 3$. Elle remplace chaque année 20 millions de DH d'équipements usés. Production prévue (en millions de DH) :

| Année | 0 | 1 | 2 | 3 | 4 |
|---|---:|---:|---:|---:|---:|
| Production | 100 | 110 | 125 | 130 | 130 |

1. Calculez le capital nécessaire chaque année.
2. Calculez l'investissement net et l'investissement brut des années 1 à 4.
3. Comparez les variations de la production et de l'investissement. Que montre cet exemple ?

<details><summary>Voir le corrigé</summary>

| Année | 0 | 1 | 2 | 3 | 4 |
|---|---:|---:|---:|---:|---:|
| Production $Y$ | 100 | 110 | 125 | 130 | 130 |
| Capital $K = 3Y$ | 300 | 330 | 375 | 390 | 390 |
| Investissement net $\Delta K$ | — | 30 | 45 | 15 | 0 |
| Investissement brut (+ 20) | — | 50 | 65 | 35 | 20 |

**3)** De l'année 2 à l'année 3, la production continue d'augmenter (+ 4 %), mais l'investissement net chute de 45 à 15 (− 67 %). En année 4, la production se stabilise et l'investissement net s'annule : seul le renouvellement subsiste. Il suffit d'un **ralentissement** de la demande pour provoquer une **baisse** de l'investissement : l'accélérateur amplifie les fluctuations économiques.

</details>

### Exercice 3 — Choisir entre deux projets

Une imprimerie de Casablanca hésite entre deux machines coûtant chacune 500 000 DH, utilisables quatre ans sans valeur résiduelle. Taux d'actualisation : 8 %.

| Année | 1 | 2 | 3 | 4 |
|---|---:|---:|---:|---:|
| Machine A | 150 000 | 150 000 | 150 000 | 150 000 |
| Machine B | 100 000 | 150 000 | 200 000 | 250 000 |

1. Calculez le délai de récupération de chaque machine.
2. Calculez la VAN de chaque machine au taux de 8 %.
3. Quelle machine faut-il choisir ? Pourquoi le délai de récupération et la VAN conduisent-ils ici à la même décision, mais avec des écarts très différents ?

<details><summary>Voir le corrigé</summary>

**1)** Machine A : $500\,000 / 150\,000 \approx \mathbf{3{,}33}$ ans (3 ans et 4 mois). Machine B : cumul 100 000, 250 000, 450 000, 700 000 ; il manque 50 000 après 3 ans, récupérés sur les 250 000 de l'année 4 : $3 + 50\,000 / 250\,000 = \mathbf{3{,}2}$ ans.

**2)** Machine A : $150\,000 \times \dfrac{1 - 1{,}08^{-4}}{0{,}08} - 500\,000 \approx 496\,819 - 500\,000 = \mathbf{-3\,181}$ DH.

Machine B : $\dfrac{100\,000}{1{,}08} + \dfrac{150\,000}{1{,}08^2} + \dfrac{200\,000}{1{,}08^3} + \dfrac{250\,000}{1{,}08^4} - 500\,000 \approx 563\,717 - 500\,000 = \mathbf{+63\,717}$ DH.

**3)** Il faut choisir la **machine B**, la seule dont la VAN est positive. Les délais de récupération sont proches (3,33 et 3,2 ans), car ce critère ne regarde que la date à laquelle la mise est remboursée. La VAN tient compte de **tous** les flux et de leur date : les flux élevés de B en fin de période font la différence. La machine A, avec une VAN légèrement négative, rapporte un peu moins qu'un placement à 8 %.

</details>

### Exercice 4 — L'accélérateur avec des capacités inutilisées

Une entreprise d'El Jadida possède un capital de 90 millions de DH ; son coefficient de capital est $v = 1{,}5$. Elle remplace chaque année 6 millions de DH d'équipements usés. Production (en millions de DH) :

| Année | N | N+1 | N+2 | N+3 | N+4 |
|---|---:|---:|---:|---:|---:|
| Production | 48 | 57 | 66 | 69 | 69 |

1. Calculez la capacité de production et le taux d'utilisation de l'année N.
2. Calculez l'investissement net et l'investissement brut de N+1 à N+4.
3. Quel investissement net l'accélérateur simple aurait-il prévu pour N+1 ? Expliquez l'écart.
4. Comparez l'évolution de la production et celle de l'investissement brut entre N+2 et N+4.

<details><summary>Voir le corrigé</summary>

**1)** Capacité : $90 / 1{,}5 = \mathbf{60}$ millions de DH. Taux d'utilisation : $48 / 60 = \mathbf{80\ \%}$.

**2)** On calcule le capital nécessaire ($1{,}5 \times$ production) et on n'investit que s'il dépasse le capital disponible.

| Année | Capital nécessaire | Capital disponible au départ | Investissement net | Investissement brut |
|---|---:|---:|---:|---:|
| N+1 | 85,5 | 90 | 0 | 6 |
| N+2 | 99 | 90 | 9 | 15 |
| N+3 | 103,5 | 99 | 4,5 | 10,5 |
| N+4 | 103,5 | 103,5 | 0 | 6 |

**3)** L'accélérateur simple prévoit $1{,}5 \times (57 - 48) = \mathbf{13{,}5}$ millions. L'investissement net est nul, car les capacités inutilisées (12 millions de production possible) absorbent la hausse de 9 millions. La formule simple ne vaut que lorsque l'entreprise est **au plein emploi de ses capacités**.

**4)** Entre N+2 et N+4, la production **augmente** de 66 à 69 (+ 4,5 %), tandis que l'investissement brut **chute** de 15 à 6 (− 60 %). Il suffit que la croissance ralentisse pour que l'investissement recule : c'est l'effet d'amplification de l'accélérateur.

</details>

### Exercice 5 — Calculer et utiliser le q de Tobin

Deux sociétés cotées à Casablanca (données fictives) :

| | Société Alpha | Société Bêta |
|---|---:|---:|
| Nombre d'actions | 8 millions | 5 millions |
| Cours de l'action | 210 DH | 90 DH |
| Dettes (millions de DH) | 420 | 270 |
| Coût de remplacement du capital (millions de DH) | 1 500 | 900 |

1. Calculez le q de Tobin de chaque société.
2. Laquelle a intérêt à construire de nouvelles usines ?
3. Un investisseur veut entrer dans le secteur de Bêta. Doit-il construire une usine ou racheter Bêta ?
4. Le cours de Bêta passe à 130 DH. Que devient son q ? Que montre ce changement sur la fragilité de l'indicateur ?

<details><summary>Voir le corrigé</summary>

**1)** Alpha : valeur de marché $8 \times 210 + 420 = 2\,100$ millions ; $q = 2\,100 / 1\,500 = \mathbf{1{,}4}$. Bêta : $5 \times 90 + 270 = 720$ millions ; $q = 720 / 900 = \mathbf{0{,}8}$.

**2)** **Alpha** : le marché valorise 1,40 DH chaque dirham de capital installé. Bêta n'a pas intérêt à s'agrandir.

**3)** Il a intérêt à **racheter Bêta** : il obtient pour 720 millions un outil de production qui en coûterait 900 à construire. Un q inférieur à 1 favorise donc la **croissance externe** (chapitre 7), au détriment de l'investissement nouveau. Attention : en pratique, une prime d'acquisition réduit cet avantage.

**4)** $q = (5 \times 130 + 270) / 900 = 920 / 900 \approx \mathbf{1{,}02}$. L'indicateur passe au-dessus de 1 sans que les usines, les produits ou les clients aient changé. Le q dépend de l'humeur du marché : il faut le compléter par une analyse des débouchés et de la VAN.

</details>

### Exercice 6 — Sujet d'examen : une unité de conditionnement de dattes à Errachidia

La coopérative Ziz veut construire une unité de tri et de conditionnement de dattes. Coût : 6 000 000 DH. Cash-flows attendus : 1 500 000 DH par an pendant 5 ans, sans valeur résiduelle. Taux d'actualisation : 10 %. On donne $\dfrac{1 - 1{,}10^{-5}}{0{,}10} = 3{,}7908$ et $\dfrac{1 - 1{,}06^{-5}}{0{,}06} = 4{,}2124$.

1. Qualifiez cet investissement (nature et objet).
2. Calculez le délai de récupération et la VAN. Le projet est-il rentable ?
3. On suppose qu'une prime publique couvre 10 % de la dépense. Refaites les calculs et commentez.
4. Sans prime, que devient la VAN si le taux d'actualisation baisse à 6 % ? Quel mécanisme économique retrouve-t-on ?
5. Avec la prime et au taux de 10 %, les cash-flows sont finalement inférieurs de 10 %. Que conseillez-vous ?

<details><summary>Voir le corrigé</summary>

**1)** Investissement **corporel** (bâtiment, machines de tri), avec un objet de **capacité** et, si la coopérative vendait jusque-là des dattes en vrac, d'**innovation** (nouveau produit conditionné).

**2)** Délai : $6\,000\,000 / 1\,500\,000 = \mathbf{4}$ ans. VAN : $1\,500\,000 \times 3{,}7908 - 6\,000\,000 = 5\,686\,200 - 6\,000\,000 = \mathbf{-313\,800 \text{ DH}}$. La dépense est récupérée avant la fin du projet, mais la VAN est négative : à 10 %, le projet n'est **pas rentable**. Le délai seul aurait trompé.

**3)** Dépense nette : $6\,000\,000 \times 0{,}90 = 5\,400\,000$ DH. Délai : $5{,}4 / 1{,}5 = 3{,}6$ ans, soit 3 ans et environ 7 mois. VAN : $5\,686\,200 - 5\,400\,000 = \mathbf{+286\,200 \text{ DH}}$. La prime fait basculer la décision : c'est le but d'une politique qui veut attirer des projets dans une province.

**4)** VAN : $1\,500\,000 \times 4{,}2124 - 6\,000\,000 = \mathbf{+318\,600 \text{ DH}}$. Une baisse des taux rend rentables des projets qui ne l'étaient pas : c'est un canal de la **politique monétaire**.

**5)** Cash-flow : 1 350 000 DH. VAN : $1\,350\,000 \times 3{,}7908 - 5\,400\,000 = 5\,117\,580 - 5\,400\,000 = \mathbf{-282\,420 \text{ DH}}$. Le projet est **fragile** : une baisse de 10 % des recettes nettes suffit à le rendre non rentable. Conseils : signer des contrats de vente avant de construire, commencer par une petite ligne, ou attendre une saison pour mieux connaître la demande. L'attente a une valeur quand l'investissement est irréversible.

</details>
`,
    qcm: [
      { q: "Un investissement destiné à produire davantage est un investissement :", choix: ["De renouvellement", "De capacité", "Financier", "Obligatoire"], bonne: 1, explication: "Il accroît les capacités de production." },
      { q: "En comptabilité nationale, l'investissement des entreprises est mesuré par :", choix: ["La FBCF", "Le PIB", "L'EBE", "La CAF"], bonne: 0, explication: "Formation brute de capital fixe." },
      { q: "L'achat d'un logiciel de gestion intégré est un investissement :", choix: ["Corporel", "Incorporel", "Financier", "De portefeuille"], bonne: 1, explication: "C'est un investissement immatériel." },
      { q: "Selon le principe de l'accélérateur, l'investissement net dépend :", choix: ["Du niveau de la production", "De la variation de la production", "Du taux d'impôt", "Du nombre de salariés"], bonne: 1, explication: "I net = v × variation de Y." },
      { q: "Une hausse du taux d'intérêt a pour effet :", choix: ["D'augmenter la VAN des projets", "De réduire la VAN des projets", "De ne rien changer", "D'augmenter le délai de récupération"], bonne: 1, explication: "Les flux futurs sont plus fortement actualisés." },
      { q: "Un projet est acceptable lorsque :", choix: ["Sa VAN est positive", "Sa VAN est négative", "Son délai de récupération dépasse sa durée de vie", "Son TRI est inférieur au taux d'actualisation"], bonne: 0, explication: "Il rapporte plus que le placement au taux d'actualisation." },
      { q: "Keynes attribue une partie des décisions d'investir aux :", choix: ["Esprits animaux", "Coûts de transaction", "Droits de propriété", "Économies d'échelle"], bonne: 0, explication: "La confiance des entrepreneurs dans l'avenir." },
      { q: "Investissement brut de 50 dont 20 de renouvellement : l'investissement net vaut :", choix: ["70", "30", "50", "20"], bonne: 1, explication: "50 − 20 = 30." },
      { q: "La charte de l'investissement en vigueur au Maroc est la loi-cadre :", choix: ["18-95", "03-22", "17-95", "69-21"], bonne: 1, explication: "Adoptée en 2022, elle remplace la charte de 1995." },
      { q: "Le principal défaut du délai de récupération est :", choix: ["Il est difficile à calculer", "Il ignore les flux postérieurs au remboursement", "Il dépend du taux d'impôt", "Il ne s'applique qu'aux grandes entreprises"], bonne: 1, explication: "Il ne mesure pas la rentabilité totale du projet." },
      { q: "Une entreprise peut produire 80 millions de DH et en produit 60. La demande monte à 75 millions. Son investissement net sera :", choix: ["Proportionnel à la hausse de 15 millions", "Nul, car elle a des capacités inutilisées", "Négatif", "Égal à 75 millions"], bonne: 1, explication: "La capacité de 80 millions suffit : l'accélérateur simple ne joue pas." },
      { q: "Un q de Tobin supérieur à 1 signifie que :", choix: ["L'entreprise est surendettée", "La valeur de marché dépasse le coût de remplacement du capital", "Le taux d'intérêt est supérieur à 1 %", "Il vaut mieux vendre les machines"], bonne: 1, explication: "L'entreprise a alors intérêt à investir." },
      { q: "Quand un investissement est irréversible et l'avenir incertain :", choix: ["Attendre peut avoir une valeur", "Il faut toujours investir si la VAN est positive", "L'incertitude n'a aucun effet", "La VAN est toujours nulle"], bonne: 0, explication: "C'est l'apport de Dixit et Pindyck (1994)." },
    ],
  },

  6: {
    titre: "Le financement de l'entreprise",
    description: "Besoins de financement, BFR, CAF et autofinancement, augmentation de capital, Bourse de Casablanca, emprunt, crédit-bail, Hicks et effet de levier.",
    resume: md`
## L'essentiel — Le financement

- Deux besoins : **investissement** (durable) et **exploitation** : $BFR = \text{stocks} + \text{créances d'exploitation} - \text{dettes d'exploitation}$.
- Règle d'équilibre : ressources durables pour les emplois durables.
- $CAF = RN + \text{dotations} - \text{reprises} - \text{produits de cession} + \text{VNA des actifs cédés}$.
- $\text{Autofinancement} = CAF - \text{dividendes}$ : indépendance, mais montant limité.
- **Fonds propres externes** : augmentation de capital (dilution), introduction à la **Bourse de Casablanca** (contrôle de l'**AMMC**), capital-investissement, subventions.
- **Endettement** : emprunt bancaire (garanties de **Tamwilcom**), emprunt obligataire, crédit-bail, crédits à court terme ; intérêts déductibles mais remboursement obligatoire.
- **Hicks (1974)** : économie d'**endettement** (crédit bancaire, financement indirect) contre économie de **marchés financiers** (titres, financement direct). Le Maroc reste dominé par les banques.
- $R_e = \dfrac{RE}{CP + D}$ ; $R_f = R_e + (R_e - i)\dfrac{D}{CP}$ (avant impôt), puis $\times (1 - \tau)$.
- $R_e > i$ : **effet de levier** ; $R_e < i$ : **effet de massue** ; $D/CP$ = bras de levier.
- Modigliani et Miller (1958) : sans impôts ni faillite, la structure financière n'affecte pas la valeur ; **financement hiérarchique** (Myers et Majluf, 1984) : autofinancement, puis dette, puis capital.
- **SNF marocaines** (HCP) : capacité de financement de 10,4 milliards de DH en 2023, besoin de 39 milliards en 2025, malgré une épargne de 246,4 milliards.
- **Rationnement du crédit** (Stiglitz et Weiss, 1981) : un taux trop élevé fait fuir les bons emprunteurs. Repères du banquier : dettes ≤ capitaux propres et ≤ 3 à 4 années de CAF.
`,
    exercices: md`
### Exercice 2 — CAF, autofinancement et choix de financement

Atlas Logistique SA (Casablanca) présente, en milliers de DH : résultat net 450 ; dotations d'exploitation 300 ; dotations financières 20 ; reprises 30 ; produit de cession d'un camion 80 ; VNA du camion cédé 100. L'entreprise distribue 40 % de son résultat net.

1. Calculez la CAF et l'autofinancement.
2. L'entreprise veut acheter dix camions pour 1 400. Quel est le besoin de financement externe ?
3. Le directeur financier propose le crédit-bail. Expliquez le principe et deux avantages.
4. Dans quel type d'économie, selon Hicks, ce financement s'inscrit-il ?

<details><summary>Voir le corrigé</summary>

**1)** $CAF = 450 + 300 + 20 - 30 - 80 + 100 = \mathbf{760}$. Dividendes : $40\ \% \times 450 = 180$. Autofinancement : $760 - 180 = \mathbf{580}$.

La cession dégage une moins-value ($80 - 100 = -20$) : c'est une charge calculée qui ne réduit pas la trésorerie, d'où la neutralisation.

**2)** Besoin externe : $1\,400 - 580 = \mathbf{820}$.

**3)** Une société de crédit-bail achète les camions et les loue à Atlas Logistique contre des loyers, avec une option d'achat en fin de contrat. Avantages : aucun apport initial (la trésorerie est préservée), financement à 100 % du bien, loyers déductibles du résultat imposable, capacité d'emprunt bancaire préservée.

**4)** Le crédit-bail, comme le crédit bancaire, est un financement **intermédié** par un établissement financier : il relève de l'**économie d'endettement**.

</details>

### Exercice 3 — Trois structures de financement

Une entreprise engage 5 000 de capitaux et prévoit un résultat d'exploitation de 600. Elle hésite entre trois structures (taux d'intérêt de la dette : 8 %) :
- S1 : 5 000 de capitaux propres, aucune dette ;
- S2 : 2 500 de capitaux propres et 2 500 de dettes ;
- S3 : 1 000 de capitaux propres et 4 000 de dettes.

1. Calculez la rentabilité économique.
2. Calculez la rentabilité financière avant impôt de chaque structure, par le calcul direct et par la formule du levier.
3. Recalculez les rentabilités financières si le résultat d'exploitation tombe à 300. Concluez sur le risque.

<details><summary>Voir le corrigé</summary>

**1)** $R_e = 600 / 5\,000 = \mathbf{12\ \%}$.

**2)**

| Structure | Intérêts | Calcul direct | Formule du levier |
|---|---:|---|---|
| S1 | 0 | $600 / 5\,000 = \mathbf{12\ \%}$ | $12\ \% + 4\ \% \times 0 = 12\ \%$ |
| S2 | 200 | $400 / 2\,500 = \mathbf{16\ \%}$ | $12\ \% + 4\ \% \times 1 = 16\ \%$ |
| S3 | 320 | $280 / 1\,000 = \mathbf{28\ \%}$ | $12\ \% + 4\ \% \times 4 = 28\ \%$ |

Plus le bras de levier est élevé, plus la rentabilité financière augmente, tant que $R_e$ (12 %) dépasse $i$ (8 %).

**3)** $R_e = 300 / 5\,000 = 6\ \% < 8\ \%$.

| Structure | Calcul | $R_f$ |
|---|---|---:|
| S1 | $300 / 5\,000$ | **6 %** |
| S2 | $(300 - 200) / 2\,500$ | **4 %** |
| S3 | $(300 - 320) / 1\,000$ | **− 2 %** |

La structure la plus endettée, la plus rentable en bonne année, devient déficitaire en mauvaise année : l'endettement accroît le **risque financier**. Le choix dépend de la stabilité attendue du résultat d'exploitation.

</details>

### Exercice 4 — Mesurer la capacité d'endettement

Une entreprise de Khouribga veut acheter une ligne de production de 4 500 000 DH. Elle a 8 000 000 DH de capitaux propres, 5 000 000 DH de dettes de financement et une CAF annuelle de 2 000 000 DH. Sa banque applique deux repères : dettes de financement ≤ capitaux propres, et dettes de financement ≤ 4 × CAF.

1. L'entreprise peut-elle tout financer par emprunt ?
2. Quel est l'emprunt maximal ?
3. Elle complète par une augmentation de capital en numéraire. Quel montant minimal faut-il apporter ?
4. La direction affirme que la nouvelle ligne portera la CAF à 2 400 000 DH. Cet argument suffit-il à obtenir un prêt de 4 500 000 DH ?

<details><summary>Voir le corrigé</summary>

**1)** Dettes après emprunt : $5\,000\,000 + 4\,500\,000 = 9\,500\,000$ DH. Elles dépassent les capitaux propres (8 000 000) et représentent $9{,}5 / 2 = 4{,}75$ années de CAF. **Non**, les deux repères sont franchis.

**2)** Premier repère : $8\,000\,000 - 5\,000\,000 = 3\,000\,000$ DH. Second repère : $4 \times 2\,000\,000 - 5\,000\,000 = 3\,000\,000$ DH. L'emprunt maximal est de **3 000 000 DH**.

**3)** Soit $x$ l'apport en capital ; l'emprunt est de $4\,500\,000 - x$.
- Autonomie : $9\,500\,000 - x \leq 8\,000\,000 + x \iff x \geq 750\,000$.
- Remboursement : $9\,500\,000 - x \leq 8\,000\,000 \iff x \geq 1\,500\,000$.

Il faut respecter les deux : l'apport minimal est de **1 500 000 DH**, avec un emprunt de 3 000 000 DH.

**4)** Avec une CAF de 2 400 000 DH, le second repère autorise $4 \times 2\,400\,000 = 9\,600\,000$ DH de dettes : il serait respecté. Mais le premier ne l'est toujours pas (9 500 000 contre 8 000 000). De plus, la CAF future est une **prévision** de l'emprunteur, que la banque ne peut pas vérifier : c'est l'asymétrie d'information. Elle demandera un apport ou une garantie.

</details>

### Exercice 5 — Pourquoi la banque refuse-t-elle ?

Une banque reçoit des demandes de prêt de 200 000 DH sur un an : 60 % viennent d'entreprises prudentes, qui remboursent toujours mais refusent un taux supérieur à 10 % ; 40 % viennent d'entreprises risquées, qui remboursent avec une probabilité de 92 % et acceptent jusqu'à 25 %. La banque ne peut pas les distinguer. En cas de défaut, elle perd tout.

1. Calculez le gain moyen de la banque par prêt au taux de 9 %.
2. Même question au taux de 12 %.
3. Expliquez pourquoi elle préfère refuser des clients plutôt que d'augmenter son taux.
4. Un fonds public garantit 60 % du capital prêté en cas de défaut. Calculez le nouveau gain moyen à 9 % et concluez.

<details><summary>Voir le corrigé</summary>

**1)** À 9 %, tous empruntent et le remboursement est de $200\,000 \times 1{,}09 = 218\,000$ DH. Recette moyenne : $0{,}60 \times 218\,000 + 0{,}40 \times 0{,}92 \times 218\,000 = 130\,800 + 80\,224 = 211\,024$ DH. Gain : **11 024 DH**, soit 5,5 %.

**2)** À 12 %, les entreprises prudentes renoncent. Recette moyenne : $0{,}92 \times 224\,000 = 206\,080$ DH. Gain : **6 080 DH**, soit 3,0 %.

**3)** Un taux plus élevé change la **composition** de la clientèle : il élimine les prudents et garde les risqués. C'est la **sélection adverse**. Le gain passe de 11 024 à 6 080 DH. La banque maintient donc 9 % et, si elle manque de fonds, refuse des demandes au hasard ou selon les garanties : c'est le **rationnement du crédit** (Stiglitz et Weiss, 1981).

**4)** Défauts : $0{,}40 \times 0{,}08 = 3{,}2\ \%$ des prêts. Garantie moyenne reçue : $3{,}2\ \% \times 60\ \% \times 200\,000 = 3\,840$ DH. Gain : $11\,024 + 3\,840 = \mathbf{14\,864 \text{ DH}}$, soit 7,4 %. La garantie rend rentables des prêts que la banque aurait refusés. C'est la logique d'une garantie publique comme celle de Tamwilcom ; elle ne couvre qu'une partie de la perte, pour que la banque continue de sélectionner sérieusement ses clients.

</details>

### Exercice 6 — Sujet d'examen : actions ou dette ?

Meubles du Saïss SA (Meknès) a un capital de 10 000 000 DH, divisé en 100 000 actions de 100 DH, et aucune dette. La famille fondatrice détient 60 % des actions. Un projet de 10 000 000 DH peut être financé :
- **Solution A** : par l'émission de 100 000 actions nouvelles à 100 DH ;
- **Solution B** : par un emprunt de 10 000 000 DH au taux de 6 %.

Après le projet, le résultat d'exploitation sera de 3 000 000 DH si la conjoncture est bonne, de 1 000 000 DH si elle est mauvaise. Taux de l'impôt sur les sociétés : 20 %.

1. Calculez le résultat net et le bénéfice par action (BPA) de chaque solution, dans les deux conjonctures.
2. Pour quel résultat d'exploitation les deux solutions donnent-elles le même BPA ? Reliez ce seuil à l'effet de levier.
3. La famille ne souscrit pas à l'augmentation de capital. Que devient sa part ?
4. Quelle solution recommandez-vous ? Citez une théorie du choix de financement.

<details><summary>Voir le corrigé</summary>

**1)** Intérêts de la solution B : $10\,000\,000 \times 6\ \% = 600\,000$ DH.

| En DH | A, bonne | A, mauvaise | B, bonne | B, mauvaise |
|---|---:|---:|---:|---:|
| Résultat d'exploitation | 3 000 000 | 1 000 000 | 3 000 000 | 1 000 000 |
| Intérêts | 0 | 0 | 600 000 | 600 000 |
| Résultat avant impôt | 3 000 000 | 1 000 000 | 2 400 000 | 400 000 |
| Impôt (20 %) | 600 000 | 200 000 | 480 000 | 80 000 |
| **Résultat net** | **2 400 000** | **800 000** | **1 920 000** | **320 000** |
| Nombre d'actions | 200 000 | 200 000 | 100 000 | 100 000 |
| **BPA** | **12,00** | **4,00** | **19,20** | **3,20** |

**2)** On cherche $X$ tel que :

$$\frac{0{,}8 \times X}{200\,000} = \frac{0{,}8 \times (X - 600\,000)}{100\,000} \iff X = 2X - 1\,200\,000 \iff X = \mathbf{1\,200\,000 \text{ DH}}$$

À ce niveau, la rentabilité économique est $1{,}2 / 20 = 6\ \%$, exactement le taux d'intérêt : $R_e = i$, l'effet de levier est **nul**. Au-dessus, la dette augmente le BPA ; au-dessous, elle le réduit (effet de massue).

**3)** Elle détient 60 000 actions sur 200 000, soit **30 %** : elle perd la majorité. C'est la **dilution**.

**4)** La solution B donne un meilleur BPA si la conjoncture est bonne et préserve le contrôle familial, mais elle expose l'entreprise : en mauvaise année, le résultat après intérêts n'est que de 400 000 DH, et il faut aussi rembourser le capital. On recommande B si la probabilité d'une bonne conjoncture est élevée, sinon une solution mixte. La théorie du **financement hiérarchique** (Myers et Majluf, 1984) va dans ce sens : autofinancement, puis dette, puis actions en dernier recours.

</details>
`,
    qcm: [
      { q: "La CAF se calcule à partir du résultat net en :", choix: ["Retranchant les dotations", "Ajoutant les dotations et en neutralisant les cessions", "Ajoutant les dividendes", "Retranchant les charges de personnel"], bonne: 1, explication: "Les dotations sont des charges non décaissées." },
      { q: "L'autofinancement est égal à :", choix: ["La CAF moins les dividendes", "Le résultat net plus les dividendes", "La CAF plus les emprunts", "L'EBE moins les salaires"], bonne: 0, explication: "C'est la part de la CAF conservée dans l'entreprise." },
      { q: "L'augmentation de capital présente l'inconvénient de :", choix: ["Créer des charges d'intérêts", "Diluer le pouvoir des anciens actionnaires", "Devoir être remboursée", "Augmenter le BFR"], bonne: 1, explication: "De nouveaux actionnaires entrent au capital." },
      { q: "Au Maroc, le marché boursier est contrôlé par :", choix: ["Bank Al-Maghrib", "L'AMMC", "Le Conseil de la concurrence", "L'OMPIC"], bonne: 1, explication: "Autorité marocaine du marché des capitaux." },
      { q: "Dans une économie d'endettement au sens de Hicks, les entreprises se financent surtout par :", choix: ["L'émission d'actions", "Le crédit bancaire", "Les subventions", "L'autofinancement exclusivement"], bonne: 1, explication: "C'est un financement indirect, intermédié." },
      { q: "L'effet de levier est positif lorsque :", choix: ["La rentabilité économique dépasse le taux d'intérêt", "Le taux d'intérêt dépasse la rentabilité économique", "L'entreprise n'a pas de dette", "Les dividendes augmentent"], bonne: 0, explication: "L'argent emprunté rapporte plus qu'il ne coûte." },
      { q: "Re = 10 %, i = 6 %, D/CP = 2. La rentabilité financière avant impôt vaut :", choix: ["14 %", "18 %", "10 %", "22 %"], bonne: 1, explication: "10 + (10 − 6) × 2 = 18 %." },
      { q: "Le crédit-bail permet à l'entreprise :", choix: ["D'utiliser un bien sans l'acheter immédiatement", "D'émettre des obligations", "D'augmenter son capital", "De réduire son effectif"], bonne: 0, explication: "Elle loue le bien avec une option d'achat." },
      { q: "Selon la théorie du financement hiérarchique, la première source préférée est :", choix: ["L'augmentation de capital", "L'autofinancement", "L'emprunt obligataire", "Le découvert bancaire"], bonne: 1, explication: "Myers et Majluf, 1984." },
      { q: "Le besoin en fonds de roulement se finance normalement par :", choix: ["Des ressources liées au cycle d'exploitation et au fonds de roulement", "Des augmentations de capital chaque mois", "Des subventions d'investissement uniquement", "La vente des immobilisations"], bonne: 0, explication: "Il naît du décalage entre décaissements et encaissements d'exploitation." },
      { q: "Pour Stiglitz et Weiss, une banque refuse certains prêts plutôt que d'augmenter son taux parce que :", choix: ["La loi le lui interdit", "Un taux élevé fait fuir les bons emprunteurs", "Elle n'aime pas le risque de change", "Les entreprises n'ont pas besoin de crédit"], bonne: 1, explication: "C'est la sélection adverse, à l'origine du rationnement du crédit (1981)." },
      { q: "Capitaux propres de 5 MDH, dettes de financement de 3 MDH, CAF de 1 MDH. Si les dettes ne doivent dépasser ni les capitaux propres ni 4 fois la CAF, l'emprunt maximal est de :", choix: ["2 MDH", "1 MDH", "4 MDH", "5 MDH"], bonne: 1, explication: "Autonomie : 5 − 3 = 2 ; remboursement : 4 × 1 − 3 = 1. On retient le plus strict." },
      { q: "En 2025, les sociétés non financières marocaines présentent, selon le HCP :", choix: ["Un besoin de financement", "Une épargne nulle", "Une capacité de financement record", "Aucun investissement"], bonne: 0, explication: "Besoin d'environ 39 milliards de DH, après une capacité de 10,4 milliards en 2023." },
    ],
  },

  7: {
    titre: "La croissance de l'entreprise et la concentration",
    description: "Mesures de la croissance, croissance interne, externe et contractuelle, fusions, intégration verticale, groupes, CR4, indice HHI et Conseil de la concurrence.",
    resume: md`
## L'essentiel — Croissance et concentration

- Indicateurs de taille : CA, **valeur ajoutée**, effectif, total du bilan, part de marché, capitalisation boursière.
- Taux de croissance annuel moyen : $g = (V_{fin}/V_{début})^{1/n} - 1$.
- **Penrose (1959)** : la croissance est limitée par les ressources managériales.
- Motifs : **économies d'échelle** et **d'envergure**, pouvoir de marché, réduction des risques, sécurisation, objectifs des dirigeants.
- **Interne** (investissements propres), **externe** (fusion-absorption, fusion-création, prise de participation, OPA, OPE, apport partiel d'actifs), **contractuelle** (franchise, sous-traitance, licence, coentreprise).
- Directions : **horizontale** (même produit), **verticale** (amont ou aval de la filière), **conglomérale** (activités sans lien).
- Loi 17-95 : **filiale** si plus de 50 % du capital ; **participation** entre 10 % et 50 % ; contrôle en cascade.
- $CR_4$ = somme des parts des 4 premières ; $HHI = \sum s_i^2$ (de 0 à 10 000) ; fusion : $\Delta HHI = 2 s_a s_b$.
- Repères européens (2004) : HHI < 1 000 peu préoccupant ; au-delà de 2 000, examen probable si la hausse dépasse 150.
- **Conseil de la concurrence** (article 166 de la Constitution, loi 104-12 modifiée par la loi 40-21) : ententes, abus de position dominante, contrôle des concentrations.
- **Taille minimale efficace** (Bain, 1956) : production à partir de laquelle le coût moyen ne baisse plus sensiblement. **Test du survivant** (Stigler, 1958) : les classes de taille qui progressent sont efficaces.
- **Gain de l'acquéreur** = valeur de la cible + synergies − prix payé ; attention à l'*hubris* des dirigeants (Roll, 1986).
`,
    exercices: md`
### Exercice 2 — Qualifier des opérations de croissance

Pour chaque opération, indiquez la modalité (interne, externe ou contractuelle) et la direction (horizontale, verticale amont, verticale aval ou conglomérale) :
1. une laiterie construit une deuxième usine à Fquih Ben Salah ;
2. une banque absorbe une autre banque ;
3. un groupe de distribution rachète une entreprise de production de jus de fruits qu'il vend dans ses magasins ;
4. une société de BTP prend le contrôle d'une compagnie d'assurances ;
5. une chaîne de restauration rapide accorde des franchises dans dix villes ;
6. un producteur d'engrais rachète une société de distribution d'engrais aux agriculteurs.

<details><summary>Voir le corrigé</summary>

| Opération | Modalité | Direction |
|---|---|---|
| 1. Deuxième usine | Interne | Horizontale (extension de la même activité) |
| 2. Absorption d'une banque | Externe (fusion-absorption) | Horizontale |
| 3. Distributeur qui rachète un producteur | Externe (prise de contrôle) | **Verticale amont** (vers le fournisseur) |
| 4. BTP et assurance | Externe (prise de contrôle) | **Conglomérale** |
| 5. Franchises | Contractuelle | Horizontale (réseau de points de vente) |
| 6. Producteur qui rachète un distributeur | Externe | **Verticale aval** (vers le client) |

</details>

### Exercice 3 — Mesurer la concentration et les liens de groupe

**Partie A.** Trois marchés :
- marché A : quatre entreprises de 25 % chacune ;
- marché B : une entreprise de 70 % et trois de 10 % ;
- marché C : dix entreprises de 10 % chacune.

1. Calculez le $CR_4$ et le HHI de chaque marché.
2. Les marchés A et B ont le même $CR_4$ : lequel est le plus concentré ? Pourquoi le HHI est-il plus informatif ?

**Partie B.** La société M détient 80 % de F1 et 30 % de F2 ; F1 détient 40 % de F2.

3. Qualifiez les liens de M avec F1 et avec F2. M contrôle-t-elle F2 ?
4. Calculez le pourcentage d'intérêt de M dans F2.

<details><summary>Voir le corrigé</summary>

**1)**

| Marché | $CR_4$ | HHI |
|---|---:|---:|
| A | 100 % | $4 \times 25^2 = \mathbf{2\,500}$ |
| B | 100 % | $70^2 + 3 \times 10^2 = 4\,900 + 300 = \mathbf{5\,200}$ |
| C | 40 % | $10 \times 10^2 = \mathbf{1\,000}$ |

**2)** Le marché B est beaucoup plus concentré : une entreprise y domine (70 %). Le $CR_4$ ne voit pas la différence (100 % dans les deux cas) ; le HHI, en élevant les parts au carré, donne plus de poids aux grandes entreprises et mesure l'**inégalité** des parts.

**3)** M → F1 (80 %) : F1 est une **filiale**. M → F2 (30 %) : **participation** directe. Mais M contrôle aussi, par sa filiale F1, 40 % des droits de F2 : au total, M dispose de $30\ \% + 40\ \% = 70\ \%$ des droits de vote de F2, qu'elle **contrôle** donc.

**4)** Pourcentage d'intérêt : $30\ \% + 80\ \% \times 40\ \% = 30\ \% + 32\ \% = \mathbf{62\ \%}$. M contrôle 70 % des votes de F2 mais n'a droit qu'à 62 % de ses bénéfices.

</details>

### Exercice 4 — Trouver la taille minimale efficace

Trois types d'usines peuvent fabriquer le même emballage métallique :

| Type | Coûts fixes annuels | Coût variable par tonne | Capacité (tonnes) |
|---|---:|---:|---:|
| A | 6 000 000 DH | 250 DH | 20 000 |
| B | 15 000 000 DH | 160 DH | 75 000 |
| C | 40 000 000 DH | 120 DH | 200 000 |

Le marché national est de 300 000 tonnes.

1. Calculez le coût moyen de chaque usine à pleine capacité.
2. Quelle part du marché chaque usine représente-t-elle à pleine capacité ?
3. L'usine C ne vend que 100 000 tonnes. Calculez son coût moyen et comparez-le à celui de B à pleine capacité.
4. À partir de quelle production C devient-elle moins chère que B à pleine capacité ? Quelle leçon en tirez-vous ?

<details><summary>Voir le corrigé</summary>

**1)** A : $6\,000\,000 / 20\,000 + 250 = 300 + 250 = \mathbf{550}$ DH. B : $200 + 160 = \mathbf{360}$ DH. C : $200 + 120 = \mathbf{320}$ DH.

**2)** A : $20 / 300 \approx \mathbf{6{,}7\ \%}$ ; B : $75 / 300 = \mathbf{25\ \%}$ ; C : $200 / 300 \approx \mathbf{66{,}7\ \%}$.

**3)** $40\,000\,000 / 100\,000 + 120 = 400 + 120 = \mathbf{520}$ DH, bien plus que les 360 DH de B.

**4)** $\dfrac{40\,000\,000}{q} + 120 = 360 \iff q = \dfrac{40\,000\,000}{240} \approx \mathbf{166\,667}$ tonnes, soit 55,6 % du marché.

Une grande usine n'est efficace que si elle est **remplie**. Passer de A à B réduit le coût de 35 % ; de B à C, de 11 % seulement, et au prix d'un risque élevé. La taille minimale efficace se situe autour de celle de B : le marché peut accueillir **quatre** usines efficaces. La demande étroite d'un pays limite donc les économies d'échelle, sauf si l'entreprise **exporte**.

</details>

### Exercice 5 — Le test du survivant

Répartition de la production d'une branche industrielle fictive selon l'effectif des entreprises :

| Classe de taille | Part en 2015 | Part en 2025 |
|---|---:|---:|
| Moins de 50 salariés | 22 % | 15 % |
| 50 à 199 salariés | 38 % | 47 % |
| 200 à 499 salariés | 25 % | 28 % |
| 500 salariés et plus | 15 % | 10 % |

1. Calculez la variation de chaque classe, en points puis en pourcentage de sa part initiale.
2. D'après le test de Stigler, quelles tailles sont efficaces ?
3. Proposez une explication économique du recul des plus petites et des plus grandes.
4. Citez deux limites de ce test.

<details><summary>Voir le corrigé</summary>

**1)**

| Classe | Variation en points | Variation relative |
|---|---:|---:|
| Moins de 50 | − 7 | − 31,8 % |
| 50 à 199 | + 9 | + 23,7 % |
| 200 à 499 | + 3 | + 12 % |
| 500 et plus | − 5 | − 33,3 % |

La somme des variations en points est nulle ($-7 + 9 + 3 - 5 = 0$) : c'est une vérification utile.

**2)** Les entreprises de **50 à 499 salariés**, dont la part augmente. La taille efficace est ici un **intervalle**, pas un point unique.

**3)** Les petites n'atteignent pas la taille minimale efficace : leurs coûts fixes pèsent trop par unité et elles négocient mal leurs achats. Les très grandes subissent des **déséconomies d'échelle** : hiérarchie longue, décisions lentes, adaptation difficile à une demande variée.

**4)** Le test constate une évolution sans en donner la **cause** : une classe peut progresser grâce à une aide publique, à une protection douanière ou à un pouvoir de marché, et non à ses coûts. De plus, la taille efficace **change** avec la technique : le résultat de 2025 ne vaut pas forcément pour 2035.

</details>

### Exercice 6 — Sujet d'examen : fusion de deux minoteries

Le marché national de la farine industrielle (données fictives) compte 11 entreprises : M1 (24 %), M2 (20 %), M3 (16 %), M4 (12 %) et sept autres de 4 % chacune. M2 veut racheter M3. En millions de DH : valeur de M3 avant l'opération 400 ; synergies attendues 90 ; prix proposé 460.

1. Qualifiez l'opération : modalité et direction.
2. Calculez le $CR_4$ et le HHI avant et après l'opération. Vérifiez la variation du HHI avec la formule.
3. L'opération sera-t-elle examinée de près ? Que peut décider le Conseil de la concurrence ?
4. Calculez le gain des actionnaires de M3 et celui des actionnaires de M2.
5. Que devient le gain de M2 si la moitié seulement des synergies se réalise ? Commentez.

<details><summary>Voir le corrigé</summary>

**1)** **Croissance externe** par prise de contrôle ; **concentration horizontale**, puisque les deux entreprises fabriquent le même produit.

**2)** $CR_4$ avant : $24 + 20 + 16 + 12 = \mathbf{72\ \%}$. Après : $36 + 24 + 12 + 4 = \mathbf{76\ \%}$.

HHI avant : $24^2 + 20^2 + 16^2 + 12^2 + 7 \times 4^2 = 576 + 400 + 256 + 144 + 112 = \mathbf{1\,488}$. Après : $36^2 + 24^2 + 12^2 + 112 = 1\,296 + 576 + 144 + 112 = \mathbf{2\,128}$. Variation : $640 = 2 \times 20 \times 16$. ✓

**3)** Oui : le HHI après opération dépasse 2 000 et la hausse (640) dépasse largement 150. Si les seuils de notification sont atteints, l'opération doit être notifiée **avant** sa réalisation. Le Conseil peut l'autoriser, l'autoriser sous **conditions** (vendre un moulin ou une marque à un concurrent) ou l'interdire.

**4)** Actionnaires de M3 : $460 - 400 = \mathbf{+60}$ millions. Actionnaires de M2 : $400 + 90 - 460 = \mathbf{+30}$ millions. Total : 90, le montant des synergies.

**5)** Synergies de 45 : $400 + 45 - 460 = \mathbf{-15}$ millions. M2 perd de l'argent alors que les actionnaires de M3 gardent leurs 60 millions. Le risque est donc porté par l'**acquéreur**, et il augmente avec la prime payée. C'est le raisonnement de Roll (1986) : des dirigeants trop confiants surpaient. On peut aussi évoquer Marris et Baumol (chapitre 3) : grandir sert parfois le dirigeant plus que l'actionnaire.

</details>
`,
    qcm: [
      { q: "Une fusion entre deux cimentiers est une concentration :", choix: ["Horizontale", "Verticale", "Conglomérale", "Contractuelle"], bonne: 0, explication: "Les deux entreprises fabriquent le même produit." },
      { q: "Un distributeur qui rachète l'un de ses fournisseurs réalise une intégration :", choix: ["En aval", "En amont", "Conglomérale", "Horizontale"], bonne: 1, explication: "Il remonte la filière vers la production." },
      { q: "La franchise est une forme de croissance :", choix: ["Interne", "Externe", "Contractuelle", "Conglomérale"], bonne: 2, explication: "Les franchisés restent juridiquement indépendants." },
      { q: "Selon la loi 17-95, une société détenue à plus de 50 % est :", choix: ["Une participation", "Une filiale", "Une coentreprise", "Une succursale"], bonne: 1, explication: "La détention entre 10 % et 50 % est une participation." },
      { q: "Le HHI d'un monopole vaut :", choix: ["100", "1 000", "10 000", "1"], bonne: 2, explication: "100 au carré." },
      { q: "Deux entreprises de 20 % et 15 % fusionnent. Le HHI augmente de :", choix: ["35", "300", "600", "1 225"], bonne: 2, explication: "2 × 20 × 15 = 600." },
      { q: "Le principal avantage de la croissance externe par rapport à la croissance interne est :", choix: ["Sa rapidité", "Son faible coût", "L'absence de problèmes d'intégration", "La création de capacités nouvelles"], bonne: 0, explication: "Elle acquiert des capacités qui existent déjà." },
      { q: "Les économies d'échelle signifient que :", choix: ["Le coût moyen baisse quand la production augmente", "Les prix augmentent avec la taille", "L'entreprise réduit ses effectifs", "Les salaires baissent"], bonne: 0, explication: "Les coûts fixes sont répartis sur un plus grand volume." },
      { q: "Au Maroc, le contrôle des opérations de concentration relève :", choix: ["De l'AMMC", "Du Conseil de la concurrence", "Du HCP", "De l'OMPIC"], bonne: 1, explication: "Loi 104-12 relative à la liberté des prix et de la concurrence." },
      { q: "Le chiffre d'affaires passe de 100 à 121 en deux ans. Le taux de croissance annuel moyen est :", choix: ["10,5 %", "10 %", "21 %", "11 %"], bonne: 1, explication: "La racine carrée de 1,21 vaut 1,1." },
      { q: "La taille minimale efficace est :", choix: ["La plus petite entreprise du secteur", "La production à partir de laquelle le coût moyen ne baisse plus sensiblement", "Le seuil de rentabilité", "La taille imposée par la loi"], bonne: 1, explication: "Rapportée à la taille du marché, elle explique en partie la concentration (Bain, 1956)." },
      { q: "Une cible vaut 200 MDH, les synergies 50 MDH, le prix payé 270 MDH. L'acquéreur :", choix: ["Gagne 50 MDH", "Gagne 20 MDH", "Perd 20 MDH", "Ne gagne ni ne perd"], bonne: 2, explication: "200 + 50 − 270 = −20 MDH : la prime dépasse les synergies." },
      { q: "Le test du survivant de Stigler consiste à :", choix: ["Compter les faillites", "Observer quelles classes de taille gagnent des parts de marché", "Calculer le HHI", "Mesurer le coût fixe par unité"], bonne: 1, explication: "Les classes qui progressent sont considérées comme efficaces (1958)." },
    ],
  },

  8: {
    titre: "Innovation et internationalisation de l'entreprise",
    description: "Schumpeter et les cinq types d'innovation, destruction créatrice, R&D et brevets OMPIC, modes d'internationalisation, IDE, cycle de Vernon et paradigme OLI.",
    resume: md`
## L'essentiel — Innovation et internationalisation

- **Schumpeter** : l'entrepreneur innovateur rompt la routine et obtient un profit temporaire ; **cinq types** d'innovation : produit, procédé, débouché, matière première, organisation.
- **Destruction créatrice** (1942), innovations en **grappes**, cycles longs (Kondratiev).
- **Invention** (découverte) → **innovation** (application économique) → **diffusion** ; innovation **incrémentale** ou **radicale**.
- R&D (manuel de Frascati) : recherche fondamentale, appliquée, développement expérimental ; intensité de R&D = dépenses de R&D / CA.
- **Brevet** : monopole temporaire contre publication ; au Maroc, **OMPIC**, loi 17-97, **20 ans**.
- Motifs d'internationalisation : débouchés, coûts, ressources, contournement des obstacles, suivi des clients.
- Modes : exportation indirecte, directe, **licence** et franchise, **coentreprise**, **IDE** (création ou acquisition).
- **IDE** : intérêt durable, au moins **10 %** du capital ; **FMN** : unités de production dans plusieurs pays.
- **Vernon (1966)** : lancement, croissance, **maturité et standardisation** (délocalisation vers les pays à bas coûts).
- **Dunning (OLI)** : avantages spécifiques (**O**), de **L**ocalisation, d'**I**nternalisation. Maroc : pays d'accueil (automobile à Tanger et Kénitra) et d'origine (banques, télécoms, engrais en Afrique).
- **Chaîne de valeur mondiale** : la valeur se concentre dans la conception, la marque et la distribution (**courbe du sourire**, Shih, 1992). Valeur ajoutée locale = prix d'exportation − composants importés.
- **Montée en gamme** (Humphrey et Schmitz, 2002) : procédés, produits, fonctions, chaînes. Un brevet est territorial : l'OMPIC ne protège qu'au Maroc.
`,
    exercices: md`
### Exercice 2 — Schumpeter et Vernon

1. Classez selon les cinq types de Schumpeter : (a) une coopérative de safran de Taliouine qui commence à vendre en ligne à des clients européens ; (b) une usine textile qui remplace ses métiers à tisser par des machines numériques ; (c) une banque qui crée une application de paiement mobile ; (d) un fabricant de briques qui utilise des déchets de construction recyclés ; (e) une entreprise qui supprime deux niveaux hiérarchiques et organise le travail en équipes autonomes.
2. Expliquez la notion de destruction créatrice à partir de l'exemple (c).
3. Le téléviseur à écran plat a d'abord été produit au Japon et en Corée, puis assemblé dans de nombreux pays à bas coûts. Décrivez ce parcours avec le cycle de vie international du produit.

<details><summary>Voir le corrigé</summary>

**1)** (a) **Nouveau débouché** (et innovation commerciale) ; (b) **nouvelle méthode de production** ; (c) **nouveau produit** (ou service) ; (d) **nouvelle source de matières premières** ; (e) **nouvelle organisation**.

**2)** L'application de paiement mobile crée de nouvelles activités (développeurs, services numériques, commerçants équipés) et en réduit d'autres (manipulation d'espèces, guichets, certaines agences). Les emplois et les entreprises liés à l'ancienne technique reculent pendant que de nouveaux apparaissent : c'est la destruction créatrice.

**3)** **Lancement** : le produit est conçu et fabriqué dans les pays innovateurs (Japon, Corée), où se trouvent les ingénieurs et les premiers acheteurs. **Croissance** : il est exporté vers les autres pays riches. **Maturité et standardisation** : la technologie se banalise, la concurrence porte sur le prix, l'assemblage est délocalisé dans des pays à bas coûts qui exportent ensuite vers les pays d'origine.

</details>

### Exercice 3 — IDE ou portefeuille ? Intégration locale

**Partie A.** Indiquez s'il s'agit d'un investissement direct étranger ou d'un investissement de portefeuille :
1. un fonds de pension américain achète 3 % des actions d'une banque cotée à Casablanca ;
2. un groupe espagnol acquiert 35 % du capital d'une chaîne hôtelière marocaine et obtient trois sièges au conseil d'administration ;
3. un équipementier allemand construit une usine à Kénitra, détenue à 100 % ;
4. un groupe marocain prend 51 % d'une banque d'Afrique de l'Ouest.

**Partie B.** Une filiale automobile installée à Tanger achète pour 400 millions de DH de composants par an, dont 180 millions auprès de fournisseurs installés au Maroc. Son chiffre d'affaires est de 900 millions de DH, dont 810 à l'export.

5. Calculez le taux d'intégration locale des achats et le taux d'exportation.
6. Pourquoi les pouvoirs publics cherchent-ils à augmenter le taux d'intégration locale ?

<details><summary>Voir le corrigé</summary>

**1)** Portefeuille : 3 % < 10 %, sans influence sur la gestion.
**2)** **IDE** : 35 % ≥ 10 % et influence durable (sièges au conseil).
**3)** **IDE** de création (*greenfield*).
**4)** **IDE** sortant du Maroc (acquisition avec prise de contrôle).

**5)** Taux d'intégration locale : $180 / 400 = \mathbf{45\ \%}$. Taux d'exportation : $810 / 900 = \mathbf{90\ \%}$.

**6)** Plus les composants sont achetés au Maroc, plus la **valeur ajoutée** et les **emplois** créés localement sont importants, et moins les exportations s'accompagnent d'importations. L'intégration locale favorise aussi la diffusion des savoir-faire vers les fournisseurs marocains et réduit la dépendance à l'égard de la société mère.

</details>

### Exercice 4 — Exporter, céder une licence ou s'implanter ?

Une entreprise d'Agadir vend un emballage biodégradable 240 DH l'unité. Pour entrer sur un marché étranger, elle compare trois modes :

| Mode | Coûts fixes annuels | Gain par unité vendue |
|---|---:|---|
| Exportation | 500 000 DH | 240 − 140 (production) − 40 (transport et douane) |
| Licence | 0 | redevance de 5 % du prix |
| Filiale (IDE) | 6 000 000 DH | 240 − 130 (production sur place) |

1. Exprimez le gain annuel de chaque mode en fonction de la quantité $q$.
2. Quel mode choisir pour 8 000, 60 000 et 150 000 unités par an ?
3. Calculez les seuils de quantité qui séparent les trois modes.
4. Quels éléments, absents du calcul, faut-il prendre en compte ? Utilisez le paradigme OLI.

<details><summary>Voir le corrigé</summary>

**1)** Exportation : $60q - 500\,000$. Licence : $12q$. Filiale : $110q - 6\,000\,000$.

**2)**

| Quantité | Exportation | Licence | Filiale | Choix |
|---:|---:|---:|---:|---|
| 8 000 | − 20 000 | **96 000** | − 5 120 000 | Licence |
| 60 000 | **3 100 000** | 720 000 | 600 000 | Exportation |
| 150 000 | 8 500 000 | 1 800 000 | **10 500 000** | Filiale |

**3)** Licence et exportation : $12q = 60q - 500\,000 \iff q \approx \mathbf{10\,417}$. Exportation et filiale : $60q - 500\,000 = 110q - 6\,000\,000 \iff 50q = 5\,500\,000 \iff q = \mathbf{110\,000}$.

Plus le marché est grand, plus un mode **engageant** devient intéressant : ses coûts fixes se répartissent sur davantage d'unités.

**4)** **O** : le procédé biodégradable est-il un avantage durable, protégé par un brevet dans le pays visé ? **L** : droits de douane, distance, stabilité, main-d'œuvre du pays. **I** : avec une licence, le partenaire peut apprendre le procédé et devenir un concurrent ; ce risque de copie pousse à garder le contrôle par une filiale. Le calcul donne un ordre de grandeur, la théorie éclaire les risques.

</details>

### Exercice 5 — La chaîne de valeur d'une veste

Une veste est vendue 800 DH dans une boutique européenne. Un atelier de Tanger la fabrique avec 160 DH de tissu importé et 40 DH de fournitures achetées au Maroc. Il la vend 280 DH à une marque étrangère, qui la revend 500 DH au distributeur.

1. Calculez la valeur créée par chaque maillon et vérifiez que le total est égal à 800 DH.
2. Quelle part du prix final revient au Maroc ? Quelle part du prix d'exportation ?
3. Reliez le résultat à la courbe du sourire.
4. L'atelier dessine désormais ses modèles et vend la veste 340 DH, avec les mêmes achats. Recalculez les deux parts. De quelle montée en gamme s'agit-il ?

<details><summary>Voir le corrigé</summary>

**1)**

| Maillon | Calcul | Valeur (DH) |
|---|---|---:|
| Tissu (étranger) | | 160 |
| Fournitures (Maroc) | | 40 |
| Confection (Tanger) | 280 − 160 − 40 | 80 |
| Marque | 500 − 280 | 220 |
| Distribution | 800 − 500 | 300 |
| **Total** | | **800** |

**2)** Valeur créée au Maroc : $40 + 80 = 120$ DH, soit $120 / 800 = \mathbf{15\ \%}$ du prix final et $120 / 280 \approx \mathbf{42{,}9\ \%}$ du prix d'exportation. Dire que le Maroc « exporte pour 280 DH » surestime la richesse créée sur place.

**3)** La marque et la distribution captent $220 + 300 = 520$ DH, soit 65 % du prix. La confection n'en reçoit que 10 %. C'est bien la courbe du sourire : la valeur est aux extrémités.

**4)** Valeur créée au Maroc : $340 - 160 = 180$ DH, soit **22,5 %** du prix final et $180 / 340 \approx \mathbf{52{,}9\ \%}$ du prix d'exportation. L'atelier a ajouté une **fonction**, la conception : c'est une montée en gamme **fonctionnelle**. Elle suppose des stylistes, une connaissance des clients et des fonds pour acheter le tissu.

</details>

### Exercice 6 — Sujet d'examen : breveter puis s'internationaliser

Une jeune entreprise de Benguérir a mis au point un drone qui détecte les fuites dans les réseaux d'irrigation. Dépense de R&D : 4 000 000 DH, pour un chiffre d'affaires de 50 000 000 DH. Gains annuels attendus pendant 5 ans :
- **sans brevet** : 1 800 000 DH la première année, puis 400 000 DH par an à cause des imitateurs ;
- **avec brevet** : 1 500 000 DH par an, frais de protection déduits.

Taux d'actualisation : 10 %. On donne $1{,}10^{-1} = 0{,}9091$ et $\dfrac{1 - 1{,}10^{-5}}{0{,}10} = 3{,}7908$.

1. Calculez l'intensité de R&D. De quel type d'innovation s'agit-il selon Schumpeter ?
2. Calculez la VAN de la R&D sans brevet, puis avec brevet.
3. Que montre la comparaison sur le rôle économique du brevet ? Quel est son inconvénient pour la société ?
4. L'entreprise vise le Sénégal. Un brevet délivré par l'OMPIC l'y protège-t-il ? Quel mode d'entrée conseillez-vous ?

<details><summary>Voir le corrigé</summary>

**1)** Intensité : $4 / 50 = \mathbf{8\ \%}$, un effort élevé. C'est un **nouveau produit** ; pour l'agriculteur qui l'utilise, c'est aussi une nouvelle méthode de production.

**2)** Sans brevet : $1\,800\,000 \times 0{,}9091 = 1\,636\,380$ ; les années 2 à 5 : $400\,000 \times (3{,}7908 - 0{,}9091) = 400\,000 \times 2{,}8817 = 1\,152\,680$. VAN : $1\,636\,380 + 1\,152\,680 - 4\,000\,000 = \mathbf{-1\,210\,940 \text{ DH}}$.

Avec brevet : $1\,500\,000 \times 3{,}7908 - 4\,000\,000 = 5\,686\,200 - 4\,000\,000 = \mathbf{+1\,686\,200 \text{ DH}}$.

**3)** Sans protection, l'imitation détruit le profit d'innovateur et la R&D n'est pas rentable : l'entreprise n'innoverait pas. Le brevet rétablit l'**incitation**. En contrepartie, il crée un **monopole temporaire** : prix plus élevé et diffusion plus lente. C'est pourquoi sa durée est limitée à 20 ans et l'invention est publiée.

**4)** Non : un brevet est **territorial**. Il faut demander une protection dans chaque zone visée ; le Sénégal relève de l'**OAPI**, l'organisation africaine de la propriété intellectuelle. Mode d'entrée : **exporter** d'abord avec un distributeur local, pour tester le marché à faible risque, puis créer une **coentreprise** si les ventes progressent. Une licence sans protection exposerait à la copie : l'avantage d'internalisation (I de Dunning) plaide pour garder le contrôle.

</details>
`,
    qcm: [
      { q: "La destruction créatrice est une notion de :", choix: ["Keynes", "Schumpeter", "Coase", "Vernon"], bonne: 1, explication: "Capitalisme, socialisme et démocratie, 1942." },
      { q: "L'ouverture d'un nouveau marché à l'export est, selon Schumpeter, une innovation de :", choix: ["Produit", "Procédé", "Débouché", "Organisation"], bonne: 2, explication: "C'est l'un de ses cinq types d'innovation." },
      { q: "La différence entre invention et innovation est que l'innovation :", choix: ["Est toujours brevetée", "Est l'application économique d'une idée nouvelle", "Est réalisée par l'État", "Est forcément radicale"], bonne: 1, explication: "Une invention non exploitée n'est pas une innovation." },
      { q: "Au Maroc, les brevets d'invention sont délivrés par :", choix: ["L'AMMC", "L'OMPIC", "Le HCP", "Le Conseil de la concurrence"], bonne: 1, explication: "Office marocain de la propriété industrielle et commerciale." },
      { q: "La durée de protection d'un brevet est de :", choix: ["5 ans", "10 ans", "20 ans", "50 ans"], bonne: 2, explication: "À compter de la date de dépôt." },
      { q: "Par convention, un investissement direct étranger suppose la détention d'au moins :", choix: ["1 % du capital", "10 % du capital", "50 % du capital", "100 % du capital"], bonne: 1, explication: "En dessous, il s'agit d'un investissement de portefeuille." },
      { q: "Dans le cycle de Vernon, la délocalisation vers les pays à bas coûts intervient lors de la phase de :", choix: ["Lancement", "Croissance", "Maturité et standardisation", "Recherche"], bonne: 2, explication: "La concurrence porte alors sur les coûts." },
      { q: "Dans le paradigme OLI, le I désigne l'avantage :", choix: ["D'innovation", "D'internalisation", "D'investissement", "D'information"], bonne: 1, explication: "Il explique le choix de l'IDE plutôt que de la licence." },
      { q: "Céder à une entreprise étrangère le droit d'exploiter un brevet contre redevance est :", choix: ["Un IDE", "Une licence", "Une fusion", "Une exportation indirecte"], bonne: 1, explication: "C'est un mode d'internationalisation sans investissement." },
      { q: "Une entreprise dépense 12 millions de DH en R&D pour un chiffre d'affaires de 400 millions. Son intensité de R&D est de :", choix: ["0,3 %", "3 %", "12 %", "33 %"], bonne: 1, explication: "12 / 400 = 3 %." },
      { q: "D'après la courbe du sourire, la valeur se concentre surtout :", choix: ["Dans l'assemblage", "Dans la conception, la marque et la distribution", "Dans le transport uniquement", "À parts égales entre les maillons"], bonne: 1, explication: "L'assemblage, au milieu de la chaîne, est le maillon le moins payé." },
      { q: "Un produit exporté 500 DH contient 300 DH de composants importés. La valeur ajoutée locale représente :", choix: ["60 % du prix", "40 % du prix", "100 % du prix", "20 % du prix"], bonne: 1, explication: "(500 − 300) ÷ 500 = 40 %." },
      { q: "Un sous-traitant textile qui crée désormais ses propres modèles réalise une montée en gamme :", choix: ["De procédés", "Fonctionnelle", "Purement financière", "Conglomérale"], bonne: 1, explication: "Il ajoute une nouvelle fonction, la conception (Humphrey et Schmitz, 2002)." },
    ],
  },
};

export default chapitres;
