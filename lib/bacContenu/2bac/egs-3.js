// Économie générale & Statistiques — 2ème Bac (chapitres 11 à 17 : échanges extérieurs, développement, mondialisation).
// Définitions et formules : cadre de référence et corrigés officiels du national. Chiffres du Maroc : HCP, Bank Al-Maghrib,
// Office des changes, ministère de l'Économie et des Finances (données 2025 provisoires, relevées en décembre 2026).
const md = String.raw;

export default {
  "les-fondements-theoriques-des-echanges-exterieurs": {
    cours: md`
## Introduction

Le Maroc cultive des tomates sous serre et les vend en Europe. Il achète à l'Europe des machines, et du blé à plusieurs pays, alors qu'il sait aussi en produire. Pourquoi ne pas tout fabriquer chez soi ? Et si les échanges sont si avantageux, pourquoi tant de pays protègent-ils leurs industries par des droits de douane ?

Deux familles de théories répondent. Les partisans du **libre-échange** montrent que chaque pays gagne à se spécialiser. Les partisans du **protectionnisme** répondent que cela dépend du moment et du produit. Au national, on demande de **déterminer la spécialisation** à partir d'un tableau de coûts, d'**identifier une théorie** dans un texte, ou de **nommer une mesure protectionniste**.

> Le **libre-échange** est une politique qui laisse circuler les biens et services entre les pays sans obstacle. Le **protectionnisme** est une politique qui protège la production nationale contre la concurrence étrangère.

## I. Adam Smith : l'avantage absolu (1776)

> Un pays a un **avantage absolu** dans un produit s'il le fabrique à un coût **inférieur** à celui des autres pays.

Smith part de la vie quotidienne : un tailleur n'essaie pas de faire ses chaussures, il les achète au cordonnier. Une nation doit agir de même. Elle se spécialise là où elle est la meilleure, exporte ce produit et importe le reste.

**Exemple (données fictives)**, en heures de travail par unité :

| | Une caisse d'oranges | Un appareil électrique |
|---|---|---|
| Pays A | **10** | 40 |
| Pays B | 25 | **20** |

A a l'avantage absolu dans les oranges (10 contre 25), B dans les appareils (20 contre 40). A se spécialise dans les oranges, B dans les appareils.

**La limite de Smith** : que devient un pays qui n'est le meilleur en rien ? D'après cette théorie, il ne pourrait rien vendre. C'est Ricardo qui résout le problème.

## II. David Ricardo : l'avantage comparatif (1817)

> Un pays a un **avantage comparatif** dans le produit pour lequel son avantage est le **plus grand**, ou son désavantage le **plus petit**, par rapport aux autres pays.

L'exemple célèbre de Ricardo compare le Portugal et l'Angleterre, en heures de travail par unité :

| | Drap | Vin |
|---|---|---|
| Portugal | 90 | 80 |
| Angleterre | 100 | 120 |

Le Portugal est meilleur dans les **deux** produits. Selon Smith, l'échange n'aurait pas lieu. Ricardo compare alors les **coûts relatifs**.

### 1. Trouver la spécialisation

Pour chaque pays, on divise le coût d'un produit par celui de l'autre.

| | Coût du vin en drap | Coût du drap en vin |
|---|---|---|
| Portugal | 80 / 90 ≈ **0,89** | 90 / 80 ≈ 1,13 |
| Angleterre | 120 / 100 = 1,2 | 100 / 120 ≈ **0,83** |

Produire un vin « coûte » 0,89 drap au Portugal, contre 1,2 en Angleterre : le Portugal se spécialise dans le **vin**. Le drap coûte 0,83 vin en Angleterre, contre 1,13 au Portugal : l'Angleterre se spécialise dans le **drap**, où son désavantage est le plus faible.

### 2. Mesurer le gain

Sans échange, chaque pays produit une unité de chaque bien.

- Portugal : 90 + 80 = 170 heures. Angleterre : 100 + 120 = 220 heures. Total : 390 heures pour 2 draps et 2 vins.
- Avec spécialisation, le Portugal produit 2 vins : 2 × 80 = 160 heures. L'Angleterre produit 2 draps : 2 × 100 = 200 heures. Total : 360 heures.

La même production demande 390 − 360 = **30 heures de moins**. Le Portugal gagne 10 heures, l'Angleterre 20. Les deux pays gagnent, même si l'un était meilleur partout.

### 3. Une image pour retenir

Une médecin tape plus vite à la machine que son secrétaire. Doit-elle taper elle-même ses rapports ? Non : une heure de consultation rapporte beaucoup plus. Elle garde l'activité où son avantage est le plus grand.

## III. Le théorème HOS (Heckscher, Ohlin, Samuelson)

Ricardo constate les différences de coûts, sans les expliquer. HOS les explique par la **dotation en facteurs de production** : travail, capital, terre.

> Selon **HOS**, un pays se spécialise dans les produits qui utilisent beaucoup le facteur dont il est **abondamment** doté, et importe ceux qui utilisent beaucoup le facteur **rare** chez lui.

Un facteur abondant est relativement bon marché. Un pays où la main-d'œuvre est nombreuse exportera des produits demandant beaucoup de travail, comme le vêtement ; un pays riche en capital exportera des machines.

| Pays | Facteur abondant | Produits exportés |
|---|---|---|
| Riche en main-d'œuvre | Travail | Textile, assemblage, cultures sous serre |
| Riche en capital | Capital | Machines, avions |
| Riche en terres | Terre | Céréales, viande |

Au Maroc, l'exemple le plus net est celui d'une **ressource naturelle** : le pays détient les plus grandes réserves mondiales de phosphates. En 2025, les phosphates et leurs dérivés ont représenté 99,7 milliards de DH d'exportations, soit 99,7 / 470 × 100 ≈ 21,2 % du total (Bank Al-Maghrib).

## IV. Comparer les trois théories

| | Smith | Ricardo | HOS |
|---|---|---|---|
| Fondement | Avantage absolu | Avantage comparatif | Dotation en facteurs |
| On compare | Les coûts entre pays | Les coûts relatifs | L'abondance des facteurs |
| Qui échange ? | Les pays meilleurs dans un produit | Tous les pays | Tous les pays |
| Facteur pris en compte | Travail | Travail | Travail, capital, terre |

Leurs limites communes : elles supposent la concurrence parfaite, ignorent les coûts de transport et les rapports de force, et figent les pays dans leur spécialité. Un pays spécialisé dans une matière première peut voir son prix s'effondrer.

## V. Le protectionnisme

### 1. Friedrich List : le protectionnisme éducateur (1841)

> Le **protectionnisme éducateur** est une protection **temporaire** des **industries naissantes**, jusqu'à ce qu'elles puissent affronter la concurrence étrangère.

List observe l'Allemagne de son époque, en retard sur l'Angleterre. Une jeune usine, dit-il, ressemble à un enfant : elle doit grandir avant de se battre contre un adulte. Mais la protection doit prendre fin, sinon l'entreprise n'a plus de raison de progresser. List n'est donc pas contre le libre-échange : il en fait l'**objectif final**.

### 2. Les autres arguments

- protéger l'**emploi** ;
- garantir la **sécurité alimentaire** ou sanitaire ;
- lutter contre le **dumping**, c'est-à-dire la vente à l'étranger à un prix anormalement bas ;
- réduire le déficit extérieur ;
- procurer des recettes douanières à l'État.

### 3. Les instruments

| Mesure | Fonctionnement | Exemple |
|---|---|---|
| **Tarifaire** : droit de douane | Taxe qui augmente le prix du produit importé | 40 % sur un vêtement importé |
| **Quota** (contingentement) | Limite la quantité importée | 5 000 tonnes par an |
| **Normes** techniques et sanitaires | Interdisent les produits non conformes | Contrôle des jouets |
| **Prohibition** | Interdiction totale | Produit dangereux |
| **Subvention** | Aide aux producteurs nationaux | Prime à l'exportation |

Les quatre dernières sont des mesures **non tarifaires**.

**Calcul (données fictives)** : une veste importée vaut 200 DH ; une veste locale, 250 DH. Avec un droit de douane de 40 %, la veste importée coûte 200 × 1,40 = 280 DH. La veste locale redevient moins chère, mais le consommateur paie 50 DH de plus qu'avant.

### 4. Les limites du protectionnisme

Prix plus élevés, choix réduit, entreprises peu incitées à innover, et risque de **représailles** : le pays visé taxe à son tour nos exportations. Les hausses de droits de douane décidées en 2025 par les États-Unis, puis les réponses de leurs partenaires, l'ont rappelé.

## VI. Cas guidé

**Document (données fictives)** : coûts de production par unité, en heures.

| | Huile | Câbles |
|---|---|---|
| Pays X | 12 | 30 |
| Pays Y | 10 | 15 |

1. **Quel pays a l'avantage absolu ?** Y dans les deux produits : 10 contre 12 et 15 contre 30.
2. **Déterminez les spécialisations selon Ricardo.** Coût de l'huile en câbles : X, 12 / 30 = 0,4 ; Y, 10 / 15 ≈ 0,67. X produit l'huile à un coût relatif plus faible : il se spécialise dans l'**huile**, et Y dans les **câbles**.
3. **Calculez le gain de temps** pour 2 unités de chaque bien au total. Sans échange : (12 + 30) + (10 + 15) = 67 heures. Avec spécialisation : 2 × 12 + 2 × 15 = 54 heures. Gain : **13 heures**.
4. **Que répondrait List ?** Que X risque de rester enfermé dans l'huile, et qu'il pourrait protéger pour un temps sa jeune industrie du câble.

## VII. Trois questions que posent les élèves

**Pourquoi un pays exporte-t-il et importe-t-il le même produit ?** Le Maroc vend des voitures et en achète. Les théories classiques l'expliquent mal, car elles supposent des produits identiques. En réalité, les clients cherchent de la **variété** : une citadine assemblée à Tanger ne remplace pas une berline allemande. On parle d'échange **intrabranche**.

**Le gain de l'échange est-il partagé également ?** Non. Dans l'exemple de Ricardo, l'Angleterre économise 20 heures et le Portugal 10. Le partage dépend du prix auquel les produits s'échangent. Un pays peut gagner à l'échange et gagner moins que son partenaire : cette idée revient dans les théories du sous-développement.

**Un pays peut-il changer d'avantage comparatif ?** Oui. L'avantage se construit par la formation, les ports, l'énergie et l'investissement. Au début des années 2000, le Maroc n'exportait presque pas de voitures. En 2025, l'automobile est son premier secteur exportateur, avec 154,7 milliards de DH, soit 154,7 / 470 × 100 ≈ 32,9 % des exportations de biens.

## VIII. Les erreurs à éviter

- Comparer les coûts dans le mauvais sens : l'avantage va au coût le **plus faible**.
- Dire que Ricardo exige d'être le meilleur : c'est Smith.
- Présenter List comme un ennemi du libre-échange.
- Confondre quota (**quantité**) et droit de douane (**prix**).
- Oublier que HOS explique l'avantage par les **facteurs**, pas par la technique.

## Conclusion

Smith, Ricardo et HOS montrent pourquoi l'échange est avantageux ; List rappelle qu'un pays peut avoir besoin de temps pour s'y préparer. Dans la réalité, presque tous les pays mélangent ouverture et protection. Reste à savoir ce que les échanges donnent en chiffres : c'est l'objet du chapitre suivant.
`,
    exercices: md`
### Exercice 1 — Avantage absolu (données fictives)

Coûts unitaires en heures :

| | Tapis | Montre |
|---|---|---|
| Pays M | 18 | 30 |
| Pays S | 26 | 12 |

1. Déterminez l'avantage absolu de chaque pays.
2. Quelles seront les exportations et les importations de M ?
3. Calculez le gain total si chaque pays produisait d'abord une unité de chaque bien.

<details><summary>Voir le corrigé</summary>

1. M dans les tapis (18 contre 26), S dans les montres (12 contre 30).
2. M exporte des tapis et importe des montres.
3. Sans échange : (18 + 30) + (26 + 12) = 86 heures. Avec spécialisation : 2 × 18 + 2 × 12 = 60 heures. Gain : 86 − 60 = **26 heures**.

</details>

### Exercice 2 — Avantage comparatif (données fictives)

| | Poisson (heures par tonne) | Tissu (heures par lot) |
|---|---|---|
| Pays N | 20 | 40 |
| Pays P | 30 | 90 |

1. N a-t-il l'avantage absolu dans les deux produits ?
2. Calculez les coûts relatifs du poisson.
3. Déterminez la spécialisation de chaque pays.

<details><summary>Voir le corrigé</summary>

1. Oui : 20 est inférieur à 30 et 40 est inférieur à 90.
2. N : 20 / 40 = **0,5** lot de tissu. P : 30 / 90 ≈ **0,33** lot de tissu.
3. Le poisson coûte relativement moins cher chez P : **P se spécialise dans le poisson**. **N se spécialise dans le tissu**, où son avantage est le plus grand (40 contre 90).

</details>

### Exercice 3 — Appliquer HOS

Un pays dispose d'une population active nombreuse et jeune, de peu de capitaux et d'un long littoral.

1. Quel est son facteur abondant ?
2. Citez deux types de produits qu'il devrait exporter selon HOS.
3. Quels produits devrait-il importer ?

<details><summary>Voir le corrigé</summary>

1. Le **travail**, auquel s'ajoute une ressource naturelle : la mer.
2. Des vêtements ou de l'assemblage électronique, qui demandent beaucoup de main-d'œuvre ; des produits de la pêche.
3. Des biens qui utilisent beaucoup de **capital**, son facteur rare : machines, avions, produits chimiques complexes.

</details>

### Exercice 4 — Effet d'un droit de douane (données fictives)

Un réfrigérateur importé vaut 3 000 DH ; un modèle local vaut 3 300 DH. L'État instaure un droit de douane de 25 %.

1. Calculez le nouveau prix du modèle importé.
2. Lequel devient le moins cher, et de combien ?
3. Citez un gagnant et un perdant de cette mesure.

<details><summary>Voir le corrigé</summary>

1. 3 000 × 1,25 = **3 750 DH**.
2. Le modèle local, moins cher de 3 750 − 3 300 = **450 DH**.
3. Gagnant : le producteur local (ou l'État, qui encaisse les droits). Perdant : le consommateur, qui payait 3 000 DH et en paie désormais au moins 3 300.

</details>

### Exercice 5 — Relier un texte à une théorie

a. « Protégeons nos usines le temps qu'elles apprennent. » b. « Un pays exporte ce qui demande le facteur qu'il possède en abondance. » c. « Même moins efficace partout, un pays a intérêt à échanger. » d. « Il ne faut jamais fabriquer soi-même ce qu'on peut acheter moins cher. »

<details><summary>Voir le corrigé</summary>

a. Friedrich **List**, protectionnisme éducateur. b. **HOS**, dotation en facteurs. c. **Ricardo**, avantage comparatif. d. **Adam Smith**, avantage absolu.

</details>

### Exercice 6 — Classer les mesures protectionnistes

Classez en mesures tarifaires ou non tarifaires : droit de douane de 30 %, limitation à 10 000 véhicules par an, obligation d'étiquetage, interdiction d'un pesticide, subvention aux exportateurs. Expliquez ensuite pourquoi une norme peut servir de protection.

<details><summary>Voir le corrigé</summary>

**Tarifaire** : le droit de douane de 30 %. **Non tarifaires** : la limitation (quota), l'étiquetage (norme), l'interdiction (prohibition) et la subvention.

Une norme a souvent un but légitime, comme la santé. Mais si elle est très exigeante ou coûteuse à respecter, elle écarte les producteurs étrangers sans qu'aucun droit de douane n'apparaisse. Elle devient alors une protection déguisée.

</details>
`,
    resume: md`
## L'essentiel — Les fondements théoriques des échanges extérieurs

- **Libre-échange** : circulation sans obstacle. **Protectionnisme** : protection de la production nationale.
- **Smith (1776)** : avantage **absolu**, coût inférieur à celui des autres.
- **Ricardo (1817)** : avantage **comparatif**, coût relatif le plus faible ; tous les pays y gagnent.
- **HOS** : spécialisation selon le facteur **abondant**.
- **Méthode Ricardo** : diviser le coût d'un bien par l'autre dans chaque pays, puis comparer.
- **List (1841)** : protectionnisme **éducateur**, temporaire, pour les industries naissantes.
- **Mesure tarifaire** : droit de douane. **Non tarifaires** : quota, norme, prohibition, subvention.
- **Avantages du libre-échange** : prix plus bas, choix plus large, gains de spécialisation.
- **Risques du protectionnisme** : prix élevés, faible innovation, représailles.
`,
    qcm: [
      { q: "L'avantage absolu est une notion de :", choix: ["David Ricardo", "Friedrich List", "Adam Smith", "Eli Heckscher"], bonne: 2, explication: "Smith l'expose en 1776." },
      { q: "Selon Ricardo, un pays moins efficace dans tous les produits :", choix: ["Se spécialise là où son désavantage est le plus faible", "Ne peut pas échanger", "Doit fermer ses frontières", "Produit tout lui-même"], bonne: 0, explication: "C'est le principe de l'avantage comparatif." },
      { q: "Le théorème HOS explique la spécialisation par :", choix: ["La taille du pays", "La dotation en facteurs de production", "Le taux de change", "La publicité"], bonne: 1, explication: "Le facteur abondant est relativement bon marché." },
      { q: "Le protectionnisme éducateur est :", choix: ["Définitif", "Réservé à l'agriculture", "Contraire à toute industrie", "Temporaire"], bonne: 3, explication: "Il dure le temps que l'industrie naissante devienne compétitive." },
      { q: "Un quota limite :", choix: ["Le prix des importations", "La quantité importée", "Le taux d'intérêt", "Les salaires"], bonne: 1, explication: "Il fixe un volume maximal." },
      { q: "Pays A : blé 5 h, vélo 10 h. Pays B : blé 6 h, vélo 30 h. B se spécialise dans :", choix: ["Le blé", "Le vélo", "Les deux", "Aucun"], bonne: 0, explication: "Coût relatif du blé : 0,2 vélo chez B contre 0,5 chez A." },
      { q: "Vendre à l'étranger à un prix anormalement bas s'appelle :", choix: ["La prohibition", "Le troc", "Le contingentement", "Le dumping"], bonne: 3, explication: "Des droits antidumping peuvent y répondre." },
      { q: "Un droit de douane de 20 % sur un produit de 500 DH le porte à :", choix: ["520 DH", "400 DH", "600 DH", "700 DH"], bonne: 2, explication: "500 × 1,20 = 600." },
      { q: "Un pays riche en main-d'œuvre exporte, selon HOS :", choix: ["Des produits demandant beaucoup de capital", "Des produits demandant beaucoup de travail", "Uniquement des services financiers", "Aucun produit"], bonne: 1, explication: "Il utilise son facteur abondant." },
      { q: "Pour List, le but final est :", choix: ["Le libre-échange entre pays de même niveau", "L'autarcie", "La fin du commerce", "La hausse permanente des droits"], bonne: 0, explication: "La protection prépare l'industrie à la concurrence." },
      { q: "Une norme sanitaire appliquée aux importations est une mesure :", choix: ["Tarifaire", "Monétaire", "Non tarifaire", "Budgétaire"], bonne: 2, explication: "Elle agit sans taxer le produit." },
      { q: "Un risque du protectionnisme est :", choix: ["La baisse des prix", "L'élargissement du choix", "La hausse des importations", "Les représailles des partenaires"], bonne: 3, explication: "Les pays visés taxent à leur tour nos exportations." },
    ],
  },

  "mesure-et-analyse-des-echanges-exterieurs": {
    cours: md`
## Introduction

En 2025, le Maroc a vendu à l'étranger pour 470 milliards de DH de marchandises et en a acheté pour 822,3 milliards. À première vue, le déséquilibre est énorme. Pourtant, le déficit de l'ensemble des transactions courantes n'atteint que 42 milliards. Entre ces deux nombres, il y a les touristes, les centres d'appels, les transporteurs et les virements des Marocains du monde.

Pour comprendre cette différence, il faut un document, la **balance des paiements**, et quelques indicateurs. Ce chapitre est un réservoir de points : au national, on demande chaque année de **calculer et lire** un solde, un taux de couverture ou un terme de l'échange.

> La **balance des paiements** est un document statistique qui enregistre l'ensemble des opérations économiques et financières entre les **résidents** et les **non-résidents** pendant une période donnée.

Au Maroc, elle est établie par l'**Office des changes**. Un **résident** est un agent dont le centre d'intérêt économique est au Maroc depuis au moins un an, quelle que soit sa nationalité.

## I. La structure de la balance des paiements

### 1. Le compte des transactions courantes

| Rubrique | Contenu | Exemple |
|---|---|---|
| **Biens** | Marchandises | Vente de tomates à la France |
| **Services** | Transport, voyages, télécommunications | Nuit d'hôtel d'un touriste à Fès |
| **Revenus primaires** | Revenus du travail et du capital | Dividendes versés à un actionnaire étranger |
| **Revenus secondaires** | Transferts courants sans contrepartie | Argent envoyé par un Marocain de Belgique |

### 2. Le compte de capital

Il enregistre les transferts en capital, comme un don pour construire un hôpital ou une remise de dette.

### 3. Le compte financier

Il retrace les investissements **directs** (IDE), les investissements de **portefeuille**, les autres investissements (prêts, dépôts) et la variation des **avoirs de réserve** en devises.

> Un **investissement direct étranger (IDE)** vise à contrôler durablement une entreprise d'un autre pays ou à influencer sa gestion : créer une usine, prendre au moins 10 % du capital. En dessous, on parle d'investissement de portefeuille.

### 4. La balance du Maroc en 2025

En millions de DH (Office des changes, données provisoires) :

| Rubrique | Crédit | Débit | Solde |
|---|---|---|---|
| Biens | 408 334 | 719 460 | −311 126 |
| Services | 313 152 | 155 445 | +157 707 |
| Revenus primaires | 14 090 | 39 218 | −25 128 |
| Revenus secondaires | 143 805 | 7 277 | +136 528 |
| **Transactions courantes** | **879 381** | **921 400** | **−42 019** |

**Lecture** : au Maroc, en 2025, le compte des transactions courantes présente un déficit de 42 019 millions de DH. L'excédent des services et celui des revenus secondaires compensent ensemble 157 707 + 136 528 = 294 235 millions, soit la plus grande partie du déficit des biens.

**À remarquer** : ce solde est exactement le **besoin de financement** du chapitre sur les agrégats. Les deux documents décrivent la même réalité.

## II. Le commerce extérieur de marchandises

### 1. Le solde commercial

$$\text{Solde commercial} = \text{Exportations FOB} - \text{Importations CAF}$$

- **FOB** (franco à bord) : prix de la marchandise chargée au port de départ, sans transport international.
- **CAF** (coût, assurance, fret) : prix à l'arrivée, transport et assurance compris.

2025 : 470 048 − 822 333 = **−352 285 millions de DH**, à l'arrondi près. Ce montant diffère du solde des biens de la balance (−311 126), parce que celle-ci compte aussi les importations en FOB et corrige certaines opérations.

### 2. Le taux de couverture

$$\text{Taux de couverture} = \frac{\text{Exportations FOB}}{\text{Importations CAF}} \times 100$$

2025 : 470 048 / 822 333 × 100 ≈ **57,16 %**. **Lecture** : au Maroc, en 2025, les exportations de biens couvrent 57,16 % des importations. En 2024 : 456 342 / 761 272 × 100 ≈ 59,94 %. La situation s'est dégradée de 2,78 points.

Un taux supérieur à 100 % correspond à un excédent. Face à la France, le taux marocain était de 88 727 / 74 157 × 100 ≈ 119,65 % en 2025 : un **excédent**.

## III. Les termes de l'échange

### 1. Les termes de l'échange réels (TER)

$$\text{TER} = \frac{\text{Prix moyen de la tonne exportée}}{\text{Prix moyen de la tonne importée}} \times 100$$

Le prix moyen d'une tonne = valeur / quantité.

**Exemple (données fictives)** : 12 millions de tonnes exportées pour 48 milliards de DH, soit 4 000 DH la tonne ; 20 millions de tonnes importées pour 100 milliards, soit 5 000 DH la tonne. TER = 4 000 / 5 000 × 100 = **80 %**.

**Lecture** : la valeur d'une tonne exportée représente 80 % de celle d'une tonne importée. Autrement dit, avec une tonne exportée, on achète 0,8 tonne importée.

### 2. Les termes de l'échange nets (TEN)

$$\text{TEN} = \frac{\text{Indice des prix à l'exportation}}{\text{Indice des prix à l'importation}} \times 100$$

**Exemple** : indice des prix à l'exportation 110, à l'importation 125. TEN = 110 / 125 × 100 = **88**.

**Lecture** : les termes de l'échange se sont **dégradés** de 12 % par rapport à l'année de base ; les prix à l'exportation ont augmenté moins vite que ceux des importations. Au-dessus de 100, ils s'améliorent.

Une **dégradation** oblige à exporter plus de quantités pour payer les mêmes importations.

## IV. La structure des échanges

### 1. Par produits

$$\text{Part} = \frac{\text{Valeur du produit}}{\text{Valeur totale}} \times 100$$

| Exportations 2025 | Milliards de DH | Part |
|---|---|---|
| Automobile | 154,7 | 32,9 % |
| Phosphates et dérivés | 99,7 | 21,2 % |
| Agriculture et agroalimentaire | 87,4 | 18,6 % |
| Textile et cuir | 41,8 | 8,9 % |
| Aéronautique | 29,1 | 6,2 % |
| Autres | 57,3 | 12,2 % |
| **Total** | **470** | **100 %** |

L'automobile et les phosphates fournissent plus de la moitié des ventes. C'est une force, parce que ces secteurs se développent, mais aussi une fragilité : une baisse des ventes de voitures en Europe se voit aussitôt.

### 2. Par partenaires

| Partenaire, 2025 (millions de DH) | Exportations | Importations | Solde |
|---|---|---|---|
| Espagne | 101 098 | 111 737 | −10 639 |
| France | 88 727 | 74 157 | +14 570 |
| Chine | 3 833 | 114 057 | −110 224 |
| États-Unis | 15 124 | 76 099 | −60 975 |
| Turquie | 11 003 | 45 488 | −34 485 |

L'**Europe** achète 327 405 / 470 048 × 100 ≈ 69,65 % des exportations. La Chine est désormais le premier fournisseur, et le déficit avec elle dépasse 110 milliards de DH. (Source : Office des changes ; Bank Al-Maghrib.)

## V. Les causes du déficit commercial

- La **facture énergétique** : le Maroc importe la plus grande partie de son énergie.
- Les achats de **biens d'équipement** pour les chantiers et les usines.
- Les importations de **céréales**, surtout après une sécheresse.
- Des exportations qui contiennent beaucoup de pièces importées.
- La forte concentration sur l'Europe.

Tout déficit n'a pas le même sens. Importer des machines prépare la production de demain ; importer davantage de produits de consommation finale crée une dépendance.

## VI. Comment un déficit courant est financé

Quand le compte courant est négatif, il manque des devises. Trois sources les apportent.

| Source | Effet à long terme |
|---|---|
| **Investissements directs étrangers** | Pas de remboursement, mais des dividendes versés ensuite à l'étranger |
| **Emprunts extérieurs** | Une dette à rembourser, avec des intérêts |
| **Réserves de change** | Solution limitée dans le temps |

En 2025, les entrées d'IDE au Maroc ont atteint 60,6 milliards de DH, soit 3,5 % du PIB. À la fin de l'année, les avoirs officiels de réserve s'élevaient à 442,9 milliards, l'équivalent de 5 mois et 11 jours d'importations de biens et services (Bank Al-Maghrib). Cet indicateur, exprimé en **mois d'importations**, mesure la sécurité extérieure : si toutes les entrées de devises s'arrêtaient, le pays pourrait encore payer ses achats pendant cette durée.

## VII. Cas guidé

**Document (données fictives, milliards de DH)** :

| | Année N−1 | Année N |
|---|---|---|
| Exportations FOB | 240 | 270 |
| Importations CAF | 400 | 432 |
| Solde des services | 90 | 98 |
| Solde des revenus | 48 | 52 |

1. **Solde commercial de N** : 270 − 432 = **−162**. Le pays connaît un déficit commercial de 162 milliards de DH.
2. **Taux de couverture** : N−1, 240 / 400 × 100 = 60 % ; N, 270 / 432 × 100 = **62,5 %**. Il s'améliore de 2,5 points.
3. **Le déficit a pourtant augmenté** : 160 en N−1, 162 en N. Les exportations ont progressé plus vite en pourcentage (12,5 % contre 8 %), mais à partir d'un montant plus petit.
4. **Solde courant simplifié de N** : −162 + 98 + 52 = **−12 milliards**.

La troisième réponse mérite d'être retenue : un taux de couverture peut s'améliorer pendant que le déficit s'aggrave en valeur.

## VIII. Trois questions que posent les élèves

**Une balance des paiements est-elle toujours équilibrée ?** Au sens comptable, oui. Chaque opération est inscrite deux fois : l'exportation d'un tracteur au crédit, et les devises reçues dans le compte financier. Un déficit courant a donc toujours une contrepartie financière. Une ligne « erreurs et omissions » corrige les écarts de mesure.

**Pourquoi le TER et le TEN peuvent-ils évoluer différemment ?** Le TER compare des prix **moyens à la tonne** ; il change quand on vend des produits plus élaborés. Une tonne de câbles vaut bien plus qu'une tonne de phosphate brut. Le TEN compare des **indices de prix** depuis une année de base : il ne regarde que la hausse ou la baisse des prix.

**Un déficit commercial signifie-t-il que le pays s'appauvrit ?** Pas à lui seul. Il faut regarder ce qui est importé, la durée du déficit et la façon dont il est financé. Un pays qui achète des machines et reçoit des touristes n'est pas dans la même situation qu'un pays qui s'endette pour consommer.

## IX. Les erreurs à éviter

- Inverser le taux de couverture (importations / exportations).
- Écrire « un déficit de −162 » : on écrit « un déficit de 162 ».
- Confondre balance **commerciale** (biens) et balance **des paiements** (toutes les opérations).
- Classer les transferts des Marocains du monde dans les revenus primaires : ce sont des revenus **secondaires**.
- Lire un TEN de 88 comme un taux de couverture.
- Mélanger FOB et CAF.

## Conclusion

La balance des paiements montre que le Maroc finance son déficit de biens par ses services, ses expatriés et les capitaux étrangers. Les indicateurs disent si cette situation s'améliore ou se dégrade. Le chapitre suivant examine le choix qui se trouve derrière ces chiffres : celui d'une économie **ouverte**.
`,
    exercices: md`
### Exercice 1 — Classer les opérations

Indiquez le compte et la rubrique de chaque opération, du point de vue du Maroc, et précisez crédit ou débit.

1. Vente de câbles à une usine espagnole.
2. Séjour d'une famille marocaine en Turquie.
3. Virement d'un Marocain du Canada à ses parents.
4. Dividendes versés à un actionnaire français.
5. Construction d'une usine à Kénitra par un groupe étranger.

<details><summary>Voir le corrigé</summary>

| Opération | Compte et rubrique | Sens |
|---|---|---|
| 1 | Transactions courantes, biens | Crédit |
| 2 | Transactions courantes, services (voyages) | Débit |
| 3 | Transactions courantes, revenus secondaires | Crédit |
| 4 | Transactions courantes, revenus primaires | Débit |
| 5 | Compte financier, investissement direct | Entrée de capitaux |

</details>

### Exercice 2 — Le Maroc en 2024 et 2025 (Office des changes, millions de DH)

| | 2024 | 2025 |
|---|---|---|
| Exportations FOB | 456 342 | 470 048 |
| Importations CAF | 761 272 | 822 333 |

1. Calculez le taux de variation des exportations et celui des importations.
2. Calculez le solde commercial de 2024 et lisez-le.
3. Expliquez la baisse du taux de couverture.

<details><summary>Voir le corrigé</summary>

1. Exportations : (470 048 − 456 342) / 456 342 × 100 ≈ **3 %**. Importations : (822 333 − 761 272) / 761 272 × 100 ≈ **8,02 %**.
2. 456 342 − 761 272 = **−304 930**. Au Maroc, en 2024, la balance commerciale présente un déficit de 304 930 millions de DH.
3. Les importations ont augmenté plus vite que les exportations (8,02 % contre 3 %) : la part des achats couverte par les ventes recule, de 59,94 % à 57,16 %.

</details>

### Exercice 3 — Termes de l'échange (données fictives)

Un pays exporte 8 millions de tonnes pour 56 milliards de DH et importe 15 millions de tonnes pour 120 milliards. L'indice des prix à l'exportation est de 118 et celui des importations de 112.

1. Calculez et lisez le TER.
2. Calculez et lisez le TEN.

<details><summary>Voir le corrigé</summary>

1. Tonne exportée : 56 000 / 8 = 7 000 DH. Tonne importée : 120 000 / 15 = 8 000 DH. TER = 7 000 / 8 000 × 100 = **87,5 %**. Le prix moyen d'une tonne exportée représente 87,5 % de celui d'une tonne importée.
2. TEN = 118 / 112 × 100 ≈ **105,36**. Les termes de l'échange se sont améliorés de 5,36 % par rapport à l'année de base.

</details>

### Exercice 4 — Compléter une balance (données fictives, milliards de DH)

| Rubrique | Crédit | Débit | Solde |
|---|---|---|---|
| Biens | 350 | … | −210 |
| Services | … | 110 | +130 |
| Revenus primaires | 12 | 34 | … |
| Revenus secondaires | 98 | 6 | … |

1. Complétez le tableau.
2. Calculez le solde des transactions courantes.

<details><summary>Voir le corrigé</summary>

1. Débit des biens : 350 + 210 = **560**. Crédit des services : 110 + 130 = **240**. Revenus primaires : 12 − 34 = **−22**. Revenus secondaires : 98 − 6 = **+92**.
2. −210 + 130 − 22 + 92 = **−10 milliards de DH** : un déficit courant de 10 milliards.

</details>

### Exercice 5 — Retrouver des données (données fictives)

Le taux de couverture d'un pays est de 72 % et ses importations CAF s'élèvent à 250 milliards de DH.

1. Calculez les exportations.
2. Calculez le solde commercial.
3. De combien les exportations devraient-elles augmenter, en %, pour atteindre un taux de 80 % à importations constantes ?

<details><summary>Voir le corrigé</summary>

1. 250 × 0,72 = **180 milliards de DH**.
2. 180 − 250 = **−70 milliards**.
3. Exportations nécessaires : 250 × 0,80 = 200. Hausse : (200 − 180) / 180 × 100 ≈ **11,11 %**.

</details>

### Exercice 6 — Analyser la répartition géographique

À partir du tableau des partenaires du cours :

1. Calculez le taux de couverture du Maroc avec la Chine et avec l'Espagne en 2025.
2. Quel risque présente la concentration des ventes sur l'Europe ?
3. Proposez deux solutions.

<details><summary>Voir le corrigé</summary>

1. Chine : 3 833 / 114 057 × 100 ≈ **3,36 %**. Espagne : 101 098 / 111 737 × 100 ≈ **90,48 %**.
2. Si l'activité ralentit en Europe, la demande adressée au Maroc baisse aussitôt, avec des effets sur l'emploi.
3. Diversifier les **marchés** (Afrique, Amérique, Asie) et les **produits** (aéronautique, électronique), en s'appuyant sur les accords commerciaux et la promotion des exportations.

</details>
`,
    resume: md`
## L'essentiel — Mesure et analyse des échanges extérieurs

- **Balance des paiements** : opérations entre résidents et non-résidents, établie par l'Office des changes.
- **Compte courant** : biens, services, revenus primaires, revenus secondaires.
- **Compte de capital** et **compte financier** (IDE, portefeuille, autres, réserves).
- **Solde commercial** = X FOB − M CAF.
- **Taux de couverture** = X FOB / M CAF × 100.
- **TER** = prix moyen de la tonne exportée / prix moyen de la tonne importée × 100.
- **TEN** = indice des prix à l'exportation / indice des prix à l'importation × 100.
- **Maroc 2025** : déficit commercial de 352,3 milliards de DH ; taux de couverture 57,16 % ; déficit courant de 42 milliards.
- **Exportations** : automobile, phosphates, agroalimentaire ; premier débouché : l'Europe.
- Les services et les transferts des Marocains du monde compensent une grande partie du déficit des biens.
`,
    qcm: [
      { q: "Le taux de couverture est égal à :", choix: ["M CAF / X FOB × 100", "X FOB / M CAF × 100", "X FOB − M CAF", "X / PIB × 100"], bonne: 1, explication: "Il mesure la part des importations payée par les exportations." },
      { q: "Les transferts des Marocains du monde figurent dans :", choix: ["Les biens", "Le compte de capital", "Les revenus primaires", "Les revenus secondaires"], bonne: 3, explication: "Ce sont des transferts courants sans contrepartie." },
      { q: "X FOB = 300, M CAF = 400. Le solde commercial est :", choix: ["−100", "+100", "75", "700"], bonne: 0, explication: "300 − 400 = −100, soit un déficit." },
      { q: "Un prix CAF comprend :", choix: ["Seulement la marchandise", "Les droits de douane", "Le coût, l'assurance et le fret", "Le bénéfice de l'importateur"], bonne: 2, explication: "C'est le prix à l'arrivée au port de destination." },
      { q: "Un TEN de 95 signifie que les termes de l'échange :", choix: ["Se sont dégradés de 5 %", "Se sont améliorés de 95 %", "Sont en équilibre", "Se sont améliorés de 5 %"], bonne: 0, explication: "Les prix à l'exportation ont augmenté moins vite que ceux à l'importation." },
      { q: "Les dépenses d'un touriste étranger à Marrakech sont :", choix: ["Une importation de biens", "Un revenu primaire", "Un transfert en capital", "Une exportation de services"], bonne: 3, explication: "Un non-résident achète un service produit au Maroc." },
      { q: "En 2025, le premier secteur exportateur marocain est :", choix: ["Le textile", "L'automobile", "Les agrumes", "L'aéronautique"], bonne: 1, explication: "154,7 milliards de DH, soit environ un tiers du total." },
      { q: "Les IDE sont enregistrés dans :", choix: ["Le compte courant", "La balance commerciale", "Le compte financier", "Les services"], bonne: 2, explication: "Ce sont des mouvements de capitaux." },
      { q: "Prix moyen de la tonne exportée 6 000 DH, importée 7 500 DH. Le TER est de :", choix: ["80 %", "125 %", "60 %", "75 %"], bonne: 0, explication: "6 000 / 7 500 × 100 = 80." },
      { q: "Un taux de couverture de 110 % indique :", choix: ["Un déficit de 10 %", "Une erreur de calcul", "Un excédent commercial", "Une dégradation des prix"], bonne: 2, explication: "Les exportations dépassent les importations." },
      { q: "Au Maroc, la balance des paiements est établie par :", choix: ["Le HCP", "L'AMMC", "Le Parlement", "L'Office des changes"], bonne: 3, explication: "Il collecte les données des échanges avec l'étranger." },
      { q: "Biens −200, services +90, revenus primaires −15, revenus secondaires +100. Le solde courant vaut :", choix: ["−225", "−25", "+25", "−110"], bonne: 1, explication: "−200 + 90 − 15 + 100 = −25." },
    ],
  },

  "l-ouverture-de-l-economie": {
    cours: md`
## Introduction

Dans un supermarché de Rabat, un rayon suffit à faire le tour du monde : du thé chinois, des yaourts fabriqués à El Jadida, des jouets asiatiques, du fromage néerlandais. À quelques kilomètres, une usine expédie des sièges de voiture vers la France. L'économie marocaine est **ouverte** : elle vend, elle achète, elle attire des capitaux et elle signe des accords.

Cette ouverture est un choix, avec ses avantages, ses coûts et ses règles. Au national, trois familles de questions reviennent : **calculer et lire** les indicateurs d'ouverture, **distinguer** les zones d'intégration et le rôle de l'OMC, et **discuter** les effets de l'ouverture, parfois dans la synthèse argumentée.

> L'**ouverture** d'une économie est son insertion dans les échanges mondiaux par le commerce, les investissements et les accords, en réduisant les obstacles aux frontières.

## I. Mesurer l'ouverture

### 1. Les trois indicateurs

$$\text{Taux d'ouverture} = \frac{(X + M) / 2}{\text{PIB}} \times 100$$

$$\text{Effort à l'exportation} = \frac{X}{\text{PIB}} \times 100$$

$$\text{Taux de pénétration} = \frac{M}{\text{PIB} + M - X} \times 100$$

X et M comprennent les biens **et** les services. Le dénominateur du taux de pénétration est la **demande intérieure** : tout ce qui est utilisé dans le pays.

### 2. Application au Maroc, 2025

PIB 1 720 201 ; X 721 486 ; M 874 349 (millions de DH, HCP).

| Indicateur | Application numérique | Résultat | Lecture |
|---|---|---|---|
| Taux d'ouverture | (721 486 + 874 349) / 2 / 1 720 201 × 100 | 46,39 % | Les échanges extérieurs représentent en moyenne 46,39 % du PIB |
| Effort à l'exportation | 721 486 / 1 720 201 × 100 | 41,94 % | Le Maroc exporte l'équivalent de 41,94 % de son PIB |
| Taux de pénétration | 874 349 / 1 873 064 × 100 | 46,68 % | 46,68 % de la demande intérieure est satisfaite par des importations |

En 2021, le taux d'ouverture était de (423 003 + 541 101) / 2 / 1 276 563 × 100 ≈ 37,76 %. En quatre ans, il a donc gagné plus de 8 points : l'économie marocaine s'est nettement ouverte.

**Interpréter** : un taux d'ouverture élevé ne signifie pas que le pays gagne à l'échange. Il dit seulement que les échanges pèsent lourd. Un effort à l'exportation inférieur au taux de pénétration indique que l'ouverture profite davantage aux importations.

## II. L'organisation des échanges : le GATT et l'OMC

L'**Organisation mondiale du commerce (OMC)** est née de l'accord signé à **Marrakech** en avril 1994. Elle fonctionne depuis le 1er janvier **1995** et a remplacé le GATT, un accord de 1947.

### 1. Ses principes

| Principe | Contenu | Exemple |
|---|---|---|
| **Nation la plus favorisée** | Un avantage accordé à un pays doit l'être à tous les membres | Baisse d'un droit pour le Japon, donc pour tous |
| **Traitement national** | Un produit importé est traité comme un produit local | Même TVA |
| **Transparence** | Les règles commerciales sont publiées | Tarif douanier accessible |
| **Consolidation** | Un pays s'engage à ne pas dépasser un plafond de droits | Droit maximal annoncé |

Les zones régionales sont une **exception** autorisée au premier principe.

### 2. Ses organes et son rôle

- La **Conférence ministérielle** prend les grandes décisions, en principe tous les deux ans.
- Le **Conseil général** suit le travail courant.
- L'**Organe de règlement des différends (ORD)** tranche les conflits commerciaux entre membres.

L'OMC organise les négociations, surveille les politiques commerciales et règle les litiges. Elle est toutefois affaiblie : son organe d'appel est bloqué depuis 2019, et plusieurs grands pays ont relevé leurs droits de douane en 2025 sans passer par elle.

## III. L'intégration régionale

> L'**intégration régionale** est le rapprochement économique de plusieurs pays qui suppriment entre eux une partie des obstacles aux échanges.

| Forme | Droits de douane entre membres | Tarif extérieur commun | Circulation des facteurs | Monnaie commune |
|---|---|---|---|---|
| Zone de **libre-échange** | Supprimés | Non | Non | Non |
| **Union douanière** | Supprimés | **Oui** | Non | Non |
| **Marché commun** | Supprimés | Oui | **Oui** | Non |
| **Union économique et monétaire** | Supprimés | Oui | Oui | **Oui** |

Chaque étape **ajoute** une condition à la précédente. La question classique consiste à distinguer les deux premières : dans une zone de libre-échange, chaque pays garde son propre tarif envers l'extérieur ; dans une union douanière, le tarif est **commun**.

## IV. L'ouverture du Maroc

### 1. Les étapes

- 1983 : programme d'ajustement structurel et début de la libéralisation.
- 1987 : adhésion au GATT.
- 1995 : membre fondateur de l'OMC.
- 2000 : entrée en vigueur de l'accord d'association avec l'Union européenne.
- Depuis 2006 : multiplication des accords.

### 2. Les accords de libre-échange

| Accord | Partenaires | Entrée en vigueur |
|---|---|---|
| Association | Union européenne | 2000 |
| AELE | Suisse, Norvège, Islande, Liechtenstein | 1999 |
| États-Unis | États-Unis | 2006 |
| Turquie | Turquie | 2006 |
| Agadir | Tunisie, Égypte, Jordanie | 2007 |
| Royaume-Uni | Royaume-Uni | 2021 |
| **ZLECAf** | Pays africains | Accord en vigueur depuis 2019, application progressive |

### 3. Un bilan contrasté

| Atouts | Faiblesses |
|---|---|
| Exportations automobiles et aéronautiques en forte hausse | Déficit commercial de 352,3 milliards de DH en 2025 |
| Entrées d'IDE de 60,6 milliards de DH en 2025, soit 3,5 % du PIB | Déficits avec les États-Unis et la Turquie malgré les accords |
| Emplois et transferts de savoir-faire | Dépendance envers le marché européen |
| Consommateurs mieux approvisionnés | Petites entreprises locales fragilisées |

Avec la Turquie, le taux de couverture n'était que de 11 003 / 45 488 × 100 ≈ 24,19 % en 2025. Signer un accord ne suffit pas : il faut aussi des produits compétitifs à vendre.

## V. Avantages et risques de l'ouverture

**Avantages** : prix plus bas, choix plus large, économies d'échelle pour les exportateurs, accès aux technologies, création d'emplois dans les secteurs tournés vers l'extérieur.

**Risques** : disparition d'entreprises non compétitives, chômage dans les secteurs concurrencés, dépendance envers la conjoncture étrangère, pertes de recettes douanières, déficit extérieur.

## VI. Les perspectives

Pour tirer un meilleur parti de l'ouverture, le Maroc agit dans plusieurs directions :

- **promouvoir** les exportations et accompagner de nouvelles entreprises exportatrices ;
- **diversifier** les marchés, en particulier vers l'Afrique : c'est l'objet de la **diplomatie économique** ;
- développer la **logistique** : Tanger Med, Nador West Med, le port de Dakhla Atlantique ;
- monter en **valeur ajoutée** : batteries, aéronautique, hydrogène vert ;
- **revoir** les accords les plus déséquilibrés et mieux contrôler le dumping.

La nouvelle feuille de route du commerce extérieur annonce un objectif de 120 milliards de DH d'exportations supplémentaires.

## VII. S'ouvrir ou se protéger : une politique équilibrée

Aucun pays n'est totalement ouvert ni totalement fermé. Le Maroc a supprimé la plupart des droits avec l'Union européenne, mais il garde des droits élevés sur certains produits agricoles et peut appliquer des **mesures de défense commerciale**.

| Mesure de défense | Quand l'utiliser |
|---|---|
| Droit **antidumping** | Le produit étranger est vendu moins cher que dans son pays d'origine |
| Droit **compensateur** | Le produit étranger profite d'une subvention |
| **Sauvegarde** | Les importations augmentent brutalement et menacent un secteur |

Ces mesures sont autorisées par l'OMC, à condition d'être justifiées et temporaires. Elles montrent que l'ouverture n'est pas l'absence de règles. Dans une dissertation, cette nuance vaut mieux qu'une position tranchée.

## VIII. Cas guidé

**Document (données fictives, milliards de DH)** : PIB 800 ; exportations de biens 190 et de services 90 ; importations de biens 300 et de services 60. « Le pays vient de signer avec trois voisins un accord qui supprime les droits de douane entre eux et fixe un même tarif pour les produits du reste du monde. »

1. **Taux d'ouverture.** X = 280 ; M = 360. (280 + 360) / 2 / 800 × 100 = **40 %**. Les échanges extérieurs représentent en moyenne 40 % du PIB.
2. **Taux de pénétration.** 360 / (800 + 360 − 280) × 100 = 360 / 880 × 100 ≈ **40,91 %**. Environ 41 % de la demande intérieure est satisfaite par des importations.
3. **Nature de l'accord.** Une **union douanière** : les droits sont supprimés entre membres et le tarif extérieur est commun.
4. **Un effet attendu.** Les échanges entre les quatre pays devraient augmenter, puisque les produits du voisin deviennent moins chers.

## IX. Trois questions que posent les élèves

**Le taux d'ouverture peut-il dépasser 100 % ?** Oui, dans de petits pays qui importent des pièces, les assemblent et les réexportent, comme Singapour. Le PIB ne compte que la valeur ajoutée, alors que X et M comptent la valeur totale des produits.

**Pourquoi l'accord avec les États-Unis n'a-t-il pas réduit le déficit marocain ?** Parce que supprimer les droits facilite les ventes des deux côtés. En 2025, le Maroc a vendu pour 15,1 milliards de DH aux États-Unis et leur a acheté pour 76,1 milliards. L'éloignement, les normes et la taille des entreprises marocaines limitent encore leurs ventes.

**L'intégration maghrébine existe-t-elle ?** L'Union du Maghreb arabe a été créée à Marrakech en 1989 entre cinq pays. Faute d'accord politique, les échanges entre ses membres restent très faibles. On cite souvent cet exemple pour montrer qu'une intégration a besoin d'une volonté politique, et pas seulement d'un traité.

## X. Rédiger la lecture d'un indicateur

Au national, le résultat sans lecture perd la moitié de ses points. Suivez toujours le même ordre : **lieu, date, indicateur, valeur, signification**. Exemple : « Au Maroc, en 2025, le taux de pénétration est de 46,68 % : près de la moitié de ce qui est consommé et investi dans le pays est couverte par des importations. » Évitez les phrases vides comme « le taux est élevé » si vous ne dites pas par rapport à quoi.

## XI. Les erreurs à éviter

- Oublier de diviser par 2 dans le taux d'ouverture.
- Oublier les services dans X et M.
- Confondre taux de **couverture** (X/M) et effort à l'exportation (X/PIB).
- Confondre zone de libre-échange et union douanière.
- Dire que l'OMC interdit toute protection : elle l'encadre.
- Conclure que l'ouverture est « bonne » ou « mauvaise » sans argument.

## Conclusion

L'ouverture offre des débouchés, des capitaux et des technologies, mais elle expose aussi les entreprises et les emplois. Ses bénéfices dépendent de la capacité du pays à produire et à vendre mieux. Cette question en amène une autre, plus large : l'ouverture et la croissance conduisent-elles au **développement** ?
`,
    exercices: md`
### Exercice 1 — Calculer les indicateurs (Maroc 2024, HCP, millions de DH)

PIB 1 614 569 ; exportations de biens et services 672 249 ; importations 801 513.

1. Calculez et lisez le taux d'ouverture.
2. Calculez l'effort à l'exportation.
3. Calculez et lisez le taux de pénétration.

<details><summary>Voir le corrigé</summary>

1. (672 249 + 801 513) / 2 / 1 614 569 × 100 ≈ **45,64 %**. Au Maroc, en 2024, les échanges extérieurs de biens et services représentent en moyenne 45,64 % du PIB.
2. 672 249 / 1 614 569 × 100 ≈ **41,64 %**.
3. Demande intérieure : 1 614 569 + 801 513 − 672 249 = 1 743 833. Taux : 801 513 / 1 743 833 × 100 ≈ **45,96 %**. Les importations satisfont 45,96 % de la demande intérieure.

</details>

### Exercice 2 — Reconnaître la forme d'intégration

a. Des pays suppriment leurs droits de douane internes, mais chacun garde son tarif envers les tiers. b. Des pays partagent une monnaie et une banque centrale. c. Droits internes supprimés et tarif extérieur identique. d. S'ajoute à c la libre circulation des travailleurs et des capitaux.

<details><summary>Voir le corrigé</summary>

a. Zone de **libre-échange**. b. **Union économique et monétaire**. c. **Union douanière**. d. **Marché commun**.

</details>

### Exercice 3 — Les principes de l'OMC

Quel principe est respecté ou violé ?

1. Un pays accorde à un seul membre une baisse de droits, hors de tout accord régional.
2. Les jus importés paient une TVA de 20 %, les jus locaux de 10 %.
3. Un ministère publie toutes ses règles d'importation.

<details><summary>Voir le corrigé</summary>

1. La clause de la **nation la plus favorisée** est violée : l'avantage doit profiter à tous les membres.
2. Le **traitement national** est violé : le produit importé est taxé davantage que le produit local.
3. La **transparence** est respectée.

</details>

### Exercice 4 — Retrouver des données (données fictives)

Un pays a un PIB de 500 milliards de DH, un taux d'ouverture de 36 % et des exportations de 160 milliards.

1. Calculez la somme X + M, puis M.
2. Calculez l'effort à l'exportation.
3. Calculez le taux de pénétration.

<details><summary>Voir le corrigé</summary>

1. (X + M) / 2 = 500 × 0,36 = 180, donc X + M = 360 et M = 360 − 160 = **200**.
2. 160 / 500 × 100 = **32 %**.
3. 200 / (500 + 200 − 160) × 100 = 200 / 540 × 100 ≈ **37,04 %**.

</details>

### Exercice 5 — Discuter un accord

**Document (texte adapté pour l'exercice)** : « Grâce à l'accord, nos conserves entrent sans taxe chez notre partenaire. Mais ses vêtements, moins chers, ont envahi nos marchés, et quarante ateliers ont fermé. »

1. Relevez un avantage et un risque de l'ouverture.
2. Expliquez le mécanisme qui conduit à la fermeture des ateliers.
3. Proposez deux mesures d'accompagnement.

<details><summary>Voir le corrigé</summary>

1. Avantage : l'accès au marché du partenaire pour les conserves. Risque : la concurrence qui fait disparaître des ateliers.
2. La suppression des droits de douane réduit le prix des vêtements importés. Les consommateurs se tournent vers eux. Les ateliers locaux, dont les coûts sont plus élevés, perdent leurs ventes puis ferment.
3. Aider les ateliers à se moderniser et à se spécialiser ; former les salariés à d'autres métiers. On peut aussi contrôler un éventuel dumping.

</details>

### Exercice 6 — Synthèse argumentée

**Sujet** : « L'ouverture de l'économie marocaine est une source d'opportunités, mais aussi de contraintes. »

Rédigez l'introduction, le plan et la conclusion.

<details><summary>Voir le corrigé</summary>

**Introduction.** En 2025, les échanges extérieurs de biens et services représentent près de la moitié du PIB marocain. Cette ouverture, c'est-à-dire l'insertion de l'économie dans les échanges mondiaux, résulte de réformes et d'accords signés depuis les années 1980. Quels bénéfices le Maroc en tire-t-il, et quelles contraintes subit-il ? Nous présenterons d'abord ses apports, puis ses limites.

**Première partie : les opportunités.** Débouchés pour l'automobile et l'agroalimentaire ; arrivée d'investissements étrangers et transferts de technologie ; prix et choix pour les consommateurs.

**Seconde partie : les contraintes.** Déficit commercial persistant ; dépendance envers l'Europe ; concurrence pour les petites entreprises et les emplois peu qualifiés.

**Conclusion.** L'ouverture a accéléré la modernisation du pays sans supprimer ses fragilités. Son succès dépend de la diversification des marchés et de la montée en valeur ajoutée. Le marché africain pourra-t-il offrir ce relais ?

</details>
`,
    resume: md`
## L'essentiel — L'ouverture de l'économie

- **Taux d'ouverture** = ((X + M) / 2) / PIB × 100, biens et services.
- **Effort à l'exportation** = X / PIB × 100.
- **Taux de pénétration** = M / (PIB + M − X) × 100.
- **Maroc 2025** : 46,39 %, 41,94 % et 46,68 %.
- **OMC** : créée par l'accord de Marrakech, active depuis 1995 ; l'ORD règle les litiges.
- **Principes** : nation la plus favorisée, traitement national, transparence, consolidation.
- **Zone de libre-échange** : pas de tarif extérieur commun. **Union douanière** : tarif commun.
- **Marché commun** : circulation des facteurs. **UEM** : monnaie commune.
- **Accords du Maroc** : UE, AELE, États-Unis, Turquie, Agadir, Royaume-Uni, ZLECAf.
- **Perspectives** : promotion des exportations, diversification, logistique, diplomatie économique.
`,
    qcm: [
      { q: "Le taux d'ouverture se calcule par :", choix: ["X / M × 100", "X / PIB × 100", "M / PIB × 100", "((X + M) / 2) / PIB × 100"], bonne: 3, explication: "On rapporte la moyenne des échanges au PIB." },
      { q: "Une union douanière se distingue d'une zone de libre-échange par :", choix: ["Une monnaie unique", "Un tarif extérieur commun", "Une armée commune", "La hausse des droits internes"], bonne: 1, explication: "Les membres appliquent les mêmes droits aux pays tiers." },
      { q: "L'OMC a commencé à fonctionner en :", choix: ["1995", "1947", "1987", "2006"], bonne: 0, explication: "Elle a été créée par l'accord signé à Marrakech en 1994." },
      { q: "PIB 600, X 180, M 240. L'effort à l'exportation est de :", choix: ["35 %", "75 %", "30 %", "40 %"], bonne: 2, explication: "180 / 600 × 100 = 30." },
      { q: "PIB 600, X 180, M 240. Le taux d'ouverture est de :", choix: ["70 %", "35 %", "40 %", "30 %"], bonne: 1, explication: "((180 + 240) / 2) / 600 × 100 = 35." },
      { q: "Traiter un produit importé comme un produit local relève :", choix: ["De la consolidation", "Du contingentement", "De la nation la plus favorisée", "Du traitement national"], bonne: 3, explication: "Une fois entré, le produit ne doit pas être désavantagé." },
      { q: "Le taux de pénétration mesure :", choix: ["La part de la demande intérieure satisfaite par les importations", "La part du PIB exportée", "Le déficit commercial", "Le nombre d'accords signés"], bonne: 0, explication: "Le dénominateur est la demande intérieure : PIB + M − X." },
      { q: "La libre circulation des travailleurs et des capitaux apparaît avec :", choix: ["La zone de libre-échange", "L'union douanière", "Le marché commun", "L'accord de quota"], bonne: 2, explication: "Elle s'ajoute au tarif extérieur commun." },
      { q: "Les litiges commerciaux entre membres de l'OMC sont traités par :", choix: ["Le FMI", "L'Organe de règlement des différends", "La Banque mondiale", "La Conférence ministérielle"], bonne: 1, explication: "C'est l'ORD." },
      { q: "La ZLECAf réunit :", choix: ["Des pays africains", "Les pays du Maghreb seulement", "Les pays européens", "Les pays méditerranéens"], bonne: 0, explication: "C'est la zone de libre-échange continentale africaine." },
      { q: "Un taux d'ouverture élevé signifie que :", choix: ["Le pays a un excédent", "Le pays est riche", "Le pays n'importe rien", "Les échanges extérieurs pèsent lourd dans l'économie"], bonne: 3, explication: "Il ne dit rien du solde ni du niveau de vie." },
      { q: "Un risque de l'ouverture est :", choix: ["La hausse des droits de douane internes", "La réduction du choix", "La disparition d'entreprises non compétitives", "La fin des importations"], bonne: 2, explication: "La concurrence étrangère élimine les producteurs dont les coûts sont trop élevés." },
    ],
  },

  "la-croissance-et-le-developpement": {
    cours: md`
## Introduction

Deux villages reçoivent chacun une mine. Dans le premier, l'entreprise recrute des ouvriers d'ailleurs, exporte le minerai et repart quinze ans plus tard. Dans le second, une partie des recettes a payé un collège, un centre de santé et un réseau d'eau. Les deux villages ont connu la même **croissance**. Un seul a connu le **développement**.

La nuance tient en une phrase, mais elle organise toute la fin du programme d'économie. Au national, on demande de **distinguer** les deux notions, de **lire** l'IDH, de **relever** des indicateurs de sous-développement dans un document et d'expliquer la notion de développement **durable**.

> La **croissance économique** est l'augmentation soutenue, pendant une ou plusieurs périodes longues, d'un indicateur de dimension : le **PIB en volume**.

> Le **développement** est l'ensemble des transformations économiques, sociales, démographiques et culturelles qui accompagnent la croissance et améliorent durablement les conditions de vie de la population.

## I. La croissance économique

### 1. Une notion quantitative

La croissance se mesure par le **taux de variation du PIB en volume**. Au Maroc, elle a été de 1,8 % en 2022, 3,8 % en 2023, 4,4 % en 2024 et 4,9 % en 2025 (HCP). Trois mots voisins ne veulent pas dire la même chose :

| Notion | Durée | Sens |
|---|---|---|
| **Expansion** | Courte | Hausse de la production sur quelques trimestres |
| **Croissance** | Longue | Hausse soutenue |
| **Récession** | Courte | Baisse de la production |

### 2. Les facteurs de la croissance

- Le **travail** : nombre de travailleurs, durée du travail, et surtout **qualification**.
- Le **capital** : machines, bâtiments, infrastructures, accumulés par l'investissement.
- Le **progrès technique** : nouveaux procédés, organisation, numérique.
- Les **ressources naturelles** et le climat, qui comptent beaucoup dans une économie agricole.

> La **productivité** est le rapport entre la production et les facteurs utilisés pour l'obtenir.

$$\text{Productivité du travail} = \frac{\text{Production (ou valeur ajoutée)}}{\text{Quantité de travail}}$$

### 3. Croissance extensive et croissance intensive

| | Extensive | Intensive |
|---|---|---|
| Origine | Plus de travail et plus de capital | Meilleure **productivité** |
| Exemple | Une usine double ses machines et ses ouvriers | La même équipe produit plus grâce à un nouveau logiciel |
| Limite | Les ressources s'épuisent | Demande formation et innovation |

**Exemple chiffré (données fictives)** : un atelier de 20 salariés produit 1 000 chaises par mois, soit 50 par salarié. S'il passe à 30 salariés et 1 500 chaises, la productivité reste de 50 : la croissance est **extensive**. S'il garde 20 salariés et produit 1 300 chaises, la productivité passe à 65 : la croissance est **intensive**.

## II. Le développement

### 1. Une notion qualitative

| | Croissance | Développement |
|---|---|---|
| Nature | Quantitative | Qualitative et structurelle |
| Durée | Moyen ou long terme | Très long terme |
| Mesure | PIB en volume | IDH, indicateurs sociaux |
| Contenu | Plus de production | Santé, éducation, structures, mentalités |

### 2. Le lien entre les deux

La croissance est **nécessaire** : sans richesses nouvelles, on ne finance ni écoles ni hôpitaux. Mais elle n'est **pas suffisante** : si elle profite à une minorité ou détruit les ressources, les conditions de vie de la population ne s'améliorent pas. On parle alors de **croissance sans développement**.

Le développement favorise à son tour la croissance. Une population instruite et en bonne santé est plus productive. La relation joue donc dans les **deux sens**.

### 3. Mesurer le développement : l'IDH

> L'**indice de développement humain** (PNUD) varie de 0 à 1 et combine trois dimensions.

| Dimension | Indicateur | Maroc, données 2023 |
|---|---|---|
| Santé | Espérance de vie à la naissance | 75,3 ans |
| Éducation | Durée attendue et durée moyenne de scolarisation | 15,1 ans et 6,2 ans |
| Niveau de vie | RNB par habitant en parité de pouvoir d'achat | 8 653 dollars |

L'IDH marocain évolue ainsi :

| Année | 1990 | 2010 | 2020 | 2024 | 2025 |
|---|---|---|---|---|---|
| IDH | 0,451 | 0,606 | 0,682 | 0,719 | 0,722 |

(PNUD, rapport publié en décembre 2026.) Le taux de variation entre 1990 et 2025 est de (0,722 − 0,451) / 0,451 × 100 ≈ **60,09 %**. Le Maroc est classé au 120e rang, dans la catégorie du développement humain **élevé**.

**Lire la faiblesse** : les enfants d'aujourd'hui peuvent espérer 15,1 ans d'école, mais les adultes n'en ont suivi que 6,2 en moyenne. Le retard vient du passé, et il faut une génération pour l'effacer.

### 4. Classer les pays selon le revenu

La **Banque mondiale** classe les pays selon le **RNB par habitant**. Seuils de l'exercice 2027, en dollars :

| Catégorie | RNB par habitant |
|---|---|
| Revenu faible | jusqu'à 1 175 |
| Revenu intermédiaire, tranche inférieure (**Maroc**) | 1 176 à 4 635 |
| Revenu intermédiaire, tranche supérieure | 4 636 à 14 375 |
| Revenu élevé | plus de 14 375 |

Le Maroc est donc « intermédiaire inférieur » pour la Banque mondiale et « développement humain élevé » pour le PNUD. Ce n'est pas une contradiction : l'un regarde seulement le revenu, l'autre y ajoute la santé et l'éducation.

## III. Le développement durable

> Le **développement durable** répond aux besoins du présent sans compromettre la capacité des générations futures à répondre aux leurs (rapport Brundtland, 1987).

Il repose sur trois piliers :

- l'**économique** : produire efficacement ;
- le **social** : réduire la pauvreté et les inégalités ;
- l'**environnemental** : préserver l'eau, les sols, l'air et le climat.

Au Maroc, le complexe solaire Noor à Ouarzazate, les parcs éoliens et les stations de dessalement répondent à cet enjeu. Pomper une nappe plus vite qu'elle ne se remplit, pour exporter plus de fruits, produit de la croissance aujourd'hui et retire de l'eau à demain : ce n'est pas durable.

## IV. Le sous-développement

### 1. L'origine du terme

Le mot apparaît dans un discours du président américain Truman en **1949**. D'autres expressions ont suivi, et chacune porte une nuance :

| Expression | Idée |
|---|---|
| **Tiers-monde** (Alfred Sauvy, 1952) | Des pays hors des deux blocs de la guerre froide |
| **PSD**, pays sous-développés | Un retard |
| **PVD**, pays en voie de développement | Un mouvement de progrès |
| **PED**, pays en développement | L'expression courante aujourd'hui |
| **Pays du Sud** | Une opposition géographique avec le Nord |
| **Pays émergents** | Une croissance rapide et une industrie qui se diversifie |

### 2. Les indicateurs

| Indicateurs économiques | Indicateurs non économiques |
|---|---|
| Faible RNB par habitant | Faible espérance de vie |
| Poids élevé de l'agriculture peu productive | Analphabétisme |
| Exportation de matières premières | Mortalité infantile élevée |
| Dette extérieure, faible épargne | Forte croissance démographique |
| Chômage et sous-emploi | Accès limité à l'eau, à la santé, à l'école |

### 3. Des situations très différentes

Le sous-développement n'est pas un bloc. Un pays pétrolier riche mais peu diversifié, un pays émergent et un pays très pauvre sans ressources n'ont ni les mêmes problèmes ni les mêmes solutions. Une moyenne nationale cache aussi des écarts **internes**, entre villes et campagnes par exemple.

## V. Les effets de la croissance

La croissance n'a pas que des bienfaits, et un sujet de synthèse peut demander de peser les deux côtés.

| Effets positifs | Effets négatifs |
|---|---|
| Hausse des revenus et de la consommation | Pollution et épuisement des ressources |
| Création d'emplois | Inégalités si les revenus sont mal répartis |
| Recettes fiscales pour financer les services publics | Exode rural et saturation des villes |
| Progrès des connaissances et des techniques | Stress, accidents, conditions de travail dégradées |

Une même route illustre les deux colonnes. Elle désenclave un village, rapproche l'hôpital et fait vendre la récolte plus loin. Elle peut aussi vider ce village de ses jeunes et traverser une terre fertile. C'est la **politique menée** qui décide du bilan : la fiscalité, l'école, les règles environnementales et l'aménagement du territoire orientent la croissance vers le développement, ou l'en éloignent.

## VI. Cas guidé

**Document (données fictives)** :

| | Pays E | Pays F |
|---|---|---|
| Croissance annuelle moyenne sur dix ans | 6 % | 3 % |
| Espérance de vie | 61 ans | 76 ans |
| Taux d'alphabétisation | 52 % | 94 % |
| Part des 10 % les plus riches dans le revenu | 48 % | 27 % |
| IDH | 0,540 | 0,765 |

1. **Lisez l'IDH du pays F.** Il est de 0,765 sur une échelle de 0 à 1 : le développement humain y est élevé.
2. **Relevez deux indicateurs non économiques.** L'espérance de vie et le taux d'alphabétisation.
3. **Montrez que la croissance ne suffit pas au développement.** Le pays E a une croissance deux fois plus forte (6 % contre 3 %). Pourtant, on y vit 15 ans de moins, près de la moitié de la population est analphabète et les 10 % les plus riches reçoivent 48 % du revenu. La richesse créée n'a pas été transformée en santé, en éducation et en revenus pour tous. C'est une croissance **sans développement**.

La troisième réponse suit un schéma utile : **croissance** (chiffre), **conditions de vie** (chiffres), **explication**.

## VII. Trois questions que posent les élèves

**Un pays peut-il se développer sans croissance ?** Difficilement dans la durée. Il peut mieux répartir ses richesses pendant un temps, mais il lui faut des ressources nouvelles pour financer l'éducation et la santé d'une population qui augmente.

**Pourquoi utiliser la parité de pouvoir d'achat ?** Parce qu'un dollar n'achète pas la même chose partout. Un repas coûte moins cher à Meknès qu'à New York. La correction permet de comparer de vrais niveaux de vie.

**Le Maroc est-il sous-développé ?** Le terme n'est plus utilisé par les organismes internationaux. On parle d'un pays en développement, à revenu intermédiaire, avec un IDH élevé mais des inégalités marquées.

## VIII. Les erreurs à éviter

- Définir le développement par la hausse du PIB.
- Oublier les mots « **en volume** » dans la définition de la croissance.
- Dire que l'IDH est un pourcentage : c'est un indice entre 0 et 1.
- Réduire le développement durable à l'environnement : il a **trois** piliers.
- Classer l'analphabétisme parmi les indicateurs économiques.
- Confondre croissance extensive (plus de facteurs) et intensive (plus de productivité).

## Conclusion

La croissance augmente la richesse ; le développement transforme la vie des gens et les structures du pays. L'une prépare l'autre, sans la garantir. Pourquoi certains pays n'arrivent-ils pas à passer de l'une à l'autre ? Les **théories du sous-développement** proposent des réponses très différentes.
`,
    exercices: md`
### Exercice 1 — Croissance ou développement

Classez chaque fait : a. Le PIB en volume progresse de 5 %. b. L'espérance de vie gagne huit ans. c. La production d'acier double. d. Les filles accèdent au lycée dans les zones rurales. e. Les institutions deviennent plus transparentes.

<details><summary>Voir le corrigé</summary>

**Croissance** : a et c, qui décrivent une hausse de la production. **Développement** : b, d et e, qui décrivent une transformation des conditions de vie ou des structures.

</details>

### Exercice 2 — Extensive ou intensive (données fictives)

| | Entreprise K | Entreprise L |
|---|---|---|
| Production, année 1 | 24 000 | 24 000 |
| Salariés, année 1 | 120 | 120 |
| Production, année 2 | 30 000 | 30 000 |
| Salariés, année 2 | 150 | 125 |

1. Calculez la productivité par salarié chaque année.
2. Précisez la nature de la croissance.
3. Laquelle est la plus durable ? Justifiez.

<details><summary>Voir le corrigé</summary>

1. K : 24 000 / 120 = 200, puis 30 000 / 150 = 200. L : 200, puis 30 000 / 125 = 240.
2. K : **extensive**, la productivité n'a pas changé. L : surtout **intensive**, la productivité a augmenté de (240 − 200) / 200 × 100 = 20 %.
3. Celle de L : elle demande peu de facteurs supplémentaires et permet d'augmenter les salaires sans augmenter le coût unitaire.

</details>

### Exercice 3 — Lire l'IDH marocain (PNUD)

IDH : 0,606 en 2010 et 0,722 en 2025 ; IDH corrigé des inégalités en 2025 : 0,523.

1. Calculez le taux de variation entre 2010 et 2025.
2. Calculez la perte due aux inégalités, en %.
3. Que montre l'écart entre les deux indices ?

<details><summary>Voir le corrigé</summary>

1. (0,722 − 0,606) / 0,606 × 100 ≈ **19,14 %**. L'IDH du Maroc a augmenté de 19,14 % entre 2010 et 2025.
2. (0,722 − 0,523) / 0,722 × 100 ≈ **27,56 %**.
3. Les progrès en santé, en éducation et en revenu sont inégalement répartis. La moyenne donne une image plus favorable que la réalité d'une partie de la population.

</details>

### Exercice 4 — Classer des pays (données fictives, seuils du cours)

RNB par habitant, en dollars : P 940 ; Q 4 200 ; R 12 800 ; S 41 000.

1. Classez chaque pays selon la Banque mondiale.
2. Le pays R a un IDH de 0,690 et le pays Q un IDH de 0,745. Commentez.

<details><summary>Voir le corrigé</summary>

1. P : revenu faible. Q : intermédiaire inférieur. R : intermédiaire supérieur. S : revenu élevé.
2. R est trois fois plus riche que Q par habitant, mais son IDH est plus bas. Q a donc obtenu de meilleurs résultats en santé et en éducation avec moins de revenu. Le revenu ne suffit pas à mesurer le développement.

</details>

### Exercice 5 — Les piliers du développement durable

Reliez chaque action à un pilier principal : a. station de traitement des eaux usées ; b. couverture médicale pour tous ; c. modernisation d'une usine ; d. microcrédit pour des femmes rurales ; e. protection de la forêt d'arganiers. Une action peut-elle relever de plusieurs piliers ?

<details><summary>Voir le corrigé</summary>

a et e : pilier **environnemental**. b : pilier **social**. c : pilier **économique**. d : pilier **social**, et aussi **économique**, car il crée une activité.

Oui : l'arganeraie protège le sol, fournit un revenu aux coopératives et soutient l'emploi féminin. Le développement durable se trouve là où les trois piliers se rencontrent.

</details>

### Exercice 6 — Rédiger une explication

**Document (texte adapté pour l'exercice)** : « Le pays a découvert du gaz et son PIB a triplé. Les tours ont poussé dans la capitale. À cent kilomètres, les écoles n'ont toujours pas l'eau courante. »

Expliquez en huit à dix lignes la relation entre croissance et développement illustrée par ce texte.

<details><summary>Voir le corrigé</summary>

La croissance économique est l'augmentation soutenue du PIB en volume ; le développement désigne les transformations qui améliorent durablement les conditions de vie. Dans ce texte, la découverte de gaz a triplé le PIB : la croissance est très forte. Cependant, les écoles situées à cent kilomètres de la capitale manquent encore d'eau courante. Les revenus du gaz se sont concentrés dans la capitale et n'ont pas financé les services essentiels ailleurs. Il s'agit d'une croissance sans développement. La croissance reste nécessaire, car elle fournit les moyens de construire écoles et réseaux. Mais elle ne devient du développement que si les richesses sont réparties et investies dans la santé, l'éducation et les infrastructures de tout le territoire.

</details>
`,
    resume: md`
## L'essentiel — La croissance et le développement

- **Croissance** : augmentation soutenue du PIB en volume ; notion **quantitative**.
- **Facteurs** : travail, capital, progrès technique, ressources.
- **Extensive** : plus de facteurs. **Intensive** : plus de productivité.
- **Développement** : transformations qui améliorent durablement les conditions de vie ; notion **qualitative**.
- La croissance est nécessaire, mais pas suffisante.
- **IDH** : santé, éducation, niveau de vie ; entre 0 et 1. Maroc : 0,722 en 2025.
- **Banque mondiale** : classement par RNB par habitant ; Maroc, revenu intermédiaire inférieur.
- **Développement durable** : économique, social, environnemental ; rapport Brundtland, 1987.
- **Sous-développement** : terme de 1949 ; Tiers-monde, PVD, PED, Sud.
- **Indicateurs** économiques (RNB, structure des exportations) et non économiques (santé, école).
`,
    qcm: [
      { q: "La croissance économique se mesure par :", choix: ["L'IDH", "L'espérance de vie", "La variation du PIB en volume", "Le taux de couverture"], bonne: 2, explication: "C'est une notion quantitative, hors effet des prix." },
      { q: "Le développement est une notion :", choix: ["Qualitative", "Purement comptable", "De court terme", "Limitée aux exportations"], bonne: 0, explication: "Il désigne des transformations économiques et sociales." },
      { q: "Une croissance due à une meilleure productivité est :", choix: ["Extensive", "Négative", "Nominale", "Intensive"], bonne: 3, explication: "On produit plus avec les mêmes facteurs." },
      { q: "Les trois piliers du développement durable sont :", choix: ["Agriculture, industrie, services", "Économique, social, environnemental", "Travail, capital, terre", "Santé, éducation, revenu"], bonne: 1, explication: "Le dernier choix correspond aux dimensions de l'IDH." },
      { q: "L'expression « Tiers-monde » a été créée par :", choix: ["Alfred Sauvy", "Harry Truman", "Simon Kuznets", "Samir Amin"], bonne: 0, explication: "Il l'emploie en 1952." },
      { q: "Un indicateur non économique du sous-développement est :", choix: ["Le faible RNB par habitant", "La dette extérieure", "L'analphabétisme", "La faible épargne"], bonne: 2, explication: "Il relève de l'éducation." },
      { q: "En 2025, l'IDH du Maroc est de :", choix: ["0,451", "0,523", "0,900", "0,722"], bonne: 3, explication: "0,523 est l'IDH corrigé des inégalités." },
      { q: "La Banque mondiale classe les pays selon :", choix: ["L'espérance de vie", "Le RNB par habitant", "Le taux de chômage", "Le solde commercial"], bonne: 1, explication: "Le PNUD utilise l'IDH." },
      { q: "Une croissance sans développement signifie que :", choix: ["La production baisse", "La population diminue", "Les prix sont stables", "La richesse augmente sans améliorer les conditions de vie de la population"], bonne: 3, explication: "Elle reste concentrée ou mal utilisée." },
      { q: "25 salariés produisent 5 000 unités. La productivité par salarié est de :", choix: ["200", "125 000", "5 025", "20"], bonne: 0, explication: "5 000 / 25 = 200." },
      { q: "Le développement durable prend en compte :", choix: ["Uniquement la génération actuelle", "Seulement les entreprises", "Les besoins des générations futures", "Le court terme"], bonne: 2, explication: "C'est la définition du rapport Brundtland." },
      { q: "La dimension « santé » de l'IDH est mesurée par :", choix: ["Le nombre de médecins", "L'espérance de vie à la naissance", "Le budget des hôpitaux", "Le prix des médicaments"], bonne: 1, explication: "C'est l'indicateur retenu par le PNUD." },
    ],
  },

  "les-theories-du-sous-developpement": {
    cours: md`
## Introduction

En 1960, la Corée du Sud et plusieurs pays africains avaient des niveaux de vie assez proches. Soixante ans plus tard, l'une fabrique des téléphones et des navires, les autres exportent encore du cacao ou du minerai brut. Que s'est-il passé ? Pour certains économistes, les pays pauvres sont simplement **en retard** : ils avanceront s'ils épargnent et investissent. Pour d'autres, ils sont **maintenus** dans cette position par la façon dont le commerce mondial s'est construit.

Au national, la question type est un tableau à remplir : **auteur, théorie, facteur interne ou externe**. On demande aussi d'identifier une théorie dans un texte ou d'expliquer un **cercle vicieux**. Les deux clés du chapitre sont donc : **qui** a dit quoi, et **où** il place la cause.

> Une **théorie interne** explique le sous-développement par des caractéristiques propres au pays. Une **théorie externe** l'explique par les relations entre ce pays et les pays développés.

## I. Les théories internes

### 1. Walt Whitman Rostow : un retard (1960)

Pour Rostow, toutes les sociétés passent par **cinq étapes**. Un pays sous-développé est un pays arrêté à l'une des premières.

| Étape | Contenu |
|---|---|
| 1. Société **traditionnelle** | Agriculture dominante, techniques anciennes, faible productivité |
| 2. Conditions **préalables** au décollage | Progrès agricole, routes, premières banques, hausse de l'investissement |
| 3. **Décollage** (*take-off*) | L'investissement dépasse 10 % du revenu national, l'industrie démarre |
| 4. Marche vers la **maturité** | Diversification, techniques modernes dans tous les secteurs |
| 5. Ère de la **consommation de masse** | Biens durables, services, revenu élevé |

L'étape décisive est le **décollage** : elle dure de vingt à trente ans et la croissance y devient régulière.

**Les critiques** : Rostow décrit l'histoire de l'Europe et des États-Unis, puis la présente comme un modèle universel. Or les pays colonisés n'ont pas connu les mêmes conditions. Et le seuil de 10 % ne garantit rien : le Maroc investit bien davantage, 33,6 % de son PIB en 2025, sans avoir atteint la consommation de masse. La qualité de l'investissement compte autant que son montant.

### 2. Ragnar Nurkse : les cercles vicieux de la pauvreté (1953)

> Un **cercle vicieux** est un enchaînement où l'effet d'un problème en devient la cause. Pour Nurkse, un pays est pauvre parce qu'il est pauvre.

**Du côté de l'offre** (l'épargne) :

$$\text{Faible revenu} \Rightarrow \text{Faible épargne} \Rightarrow \text{Faible investissement} \Rightarrow \text{Faible productivité} \Rightarrow \text{Faible revenu}$$

**Du côté de la demande** (le marché) :

$$\text{Faible revenu} \Rightarrow \text{Faible demande} \Rightarrow \text{Faible investissement} \Rightarrow \text{Faible productivité} \Rightarrow \text{Faible revenu}$$

Les deux cercles se rejoignent sur l'**investissement**. Dans le premier, il manque par absence d'argent ; dans le second, par absence de clients : personne ne construit une usine de chaussures là où peu de gens peuvent en acheter.

**Comment en sortir ?** Il faut briser un maillon de la chaîne : capitaux extérieurs, investissement public, ou investissements lancés dans **plusieurs secteurs à la fois**, pour que les salariés des uns deviennent les clients des autres.

## II. Les théories externes

### 1. Arghiri Emmanuel : l'échange inégal (1969)

> L'**échange inégal** est un échange où les pays pauvres vendent des produits contenant beaucoup d'heures de travail mal payées contre des produits contenant peu d'heures de travail bien payées.

La cause est l'écart de **salaires**. Les capitaux circulent entre les pays, mais les salaires restent très bas au Sud. Les produits du Sud se vendent donc à un prix trop faible, et une partie de la valeur créée est **transférée** vers le Nord.

**Exemple (données fictives)** : un pays du Sud échange 1 000 heures de travail contenues dans du textile contre une machine qui a demandé 100 heures de travail au Nord. L'échange est équilibré en dollars, mais pas en travail : le Sud donne dix heures pour en recevoir une.

### 2. Samir Amin : centre et périphérie

Samir Amin partage l'économie mondiale en deux ensembles :

- le **centre** : les pays développés, qui ont une économie **autocentrée** ; ce qu'ils produisent répond d'abord à leurs propres besoins ;
- la **périphérie** : les pays sous-développés, dont l'économie est **extravertie**, c'est-à-dire orientée vers les besoins du centre.

La périphérie fournit des matières premières et de la main-d'œuvre bon marché ; le centre vend des produits élaborés et garde la technique. Le sous-développement n'est pas un retard : il est le **produit** du développement du centre. La solution proposée est de **rompre** avec cette dépendance, en construisant une économie tournée vers les besoins de la population.

### 3. L'héritage colonial

Ces auteurs insistent sur l'histoire. La colonisation a orienté les économies vers l'exportation d'un ou deux produits, construit des voies ferrées allant de la mine au port plutôt que d'une ville à l'autre, et freiné les industries locales.

## III. François Perroux : une approche par les structures

Perroux définit le sous-développement par des **obstacles** qui se renforcent.

| Notion | Sens | Exemple |
|---|---|---|
| **Désarticulation** | Les secteurs et les régions communiquent mal | Une plantation moderne à côté de villages sans route |
| **Domination** | L'économie dépend de décisions prises ailleurs | Le prix du cuivre fixé sur une Bourse étrangère |
| **Non-couverture des coûts de l'homme** | Les besoins vitaux ne sont pas satisfaits | Nourriture, santé, instruction insuffisantes |

Ses **facteurs de blocage** sont à la fois **internes** (structures, dualisme, faible qualification) et **externes** (domination, dépendance commerciale et financière). Cette position intermédiaire lui donne une place à part dans le tableau.

> Le **dualisme** est la coexistence, dans un même pays, d'un secteur moderne et d'un secteur traditionnel peu reliés entre eux.

## IV. Le tableau à savoir refaire

| Auteur | Théorie | Cause | Idée centrale |
|---|---|---|---|
| Rostow | Étapes de la croissance | **Interne** | Un retard à rattraper |
| Nurkse | Cercles vicieux de la pauvreté | **Interne** | Faible revenu, faible investissement |
| Emmanuel | Échange inégal | **Externe** | Écart de salaires, transfert de valeur |
| Samir Amin | Centre et périphérie | **Externe** | Domination, extraversion |
| Perroux | Désarticulation, domination, coûts de l'homme | **Internes et externes** | Des obstacles structurels |

## V. Quelle théorie croire ?

Chacune éclaire une partie de la réalité, et chacune a une limite.

- Les théories **internes** oublient l'histoire et les rapports de force.
- Les théories **externes** expliquent mal la réussite de pays comme la Corée du Sud, qui ont grandi grâce au commerce mondial.
- La plupart des économistes actuels combinent les deux et ajoutent le rôle des **institutions** : qualité de l'administration, justice, lutte contre la corruption, école.

Pour une synthèse, ce constat donne un bon plan : première partie sur les facteurs internes, seconde sur les facteurs externes, ouverture sur les stratégies de développement.

## VI. Des théories à l'épreuve du Maroc

Appliquer chaque théorie à un pays connu aide à la retenir.

| Regard | Ce qu'il voit au Maroc |
|---|---|
| Rostow | Un pays qui a dépassé la société traditionnelle, avec une industrie automobile et un investissement élevé |
| Nurkse | Un marché intérieur limité par les bas revenus, et des petites entreprises qui manquent de crédit |
| Emmanuel | Des heures de travail peu payées dans le textile, contre des machines importées |
| Samir Amin | Une dépendance envers l'Europe, qui achète près de 70 % des exportations |
| Perroux | Un littoral dynamique et des montagnes encore enclavées : une désarticulation des régions |

Le même pays peut donc illustrer cinq explications. Dans une copie, un exemple marocain bien choisi vaut mieux qu'une phrase générale sur « les pays pauvres ». Il montre que vous savez **utiliser** une théorie, et pas seulement la réciter. Restez mesuré : ces exemples illustrent une idée, ils ne suffisent pas à la prouver.

## VII. Cas guidé

**Document (texte adapté pour l'exercice)** : « Ici, on extrait le minerai et on l'envoie brut. Le prix est décidé à l'étranger. Les familles, trop pauvres, n'épargnent presque rien, et les banques locales n'ont guère de fonds à prêter aux artisans. »

1. **Relevez un facteur externe et un facteur interne.** Externe : « le prix est décidé à l'étranger ». Interne : « les familles, trop pauvres, n'épargnent presque rien ».
2. **Associez chaque facteur à une théorie.** Le premier renvoie à la domination du centre sur la périphérie (Samir Amin) ; le second au cercle vicieux de l'offre (Nurkse).
3. **Expliquez le cercle vicieux du texte.** Les revenus sont faibles, donc les familles épargnent peu. Les banques manquent de fonds et les artisans ne peuvent pas investir. Sans équipement, leur productivité reste basse, donc leurs revenus aussi. L'effet redevient la cause.
4. **Proposez une façon de rompre ce cercle.** Un financement public ou étranger des artisans, ou la transformation du minerai sur place, qui créerait des emplois et des revenus.

## VIII. Trois questions que posent les élèves

**Rostow et Nurkse disent-ils la même chose ?** Non. Rostow décrit un **chemin** avec des étapes ; Nurkse décrit un **piège**. Tous deux placent toutefois la cause à l'intérieur du pays et la solution dans l'investissement.

**Une économie extravertie est-elle une économie ouverte ?** Pas exactement. Toute économie extravertie est ouverte, mais l'inverse est faux. L'Allemagne exporte beaucoup sans être dominée : elle vend des produits qu'elle conçoit et qu'elle consomme aussi.

**Faut-il apprendre les dates ?** Une date juste valorise la copie, mais l'auteur, la théorie et la nature de la cause suffisent pour obtenir les points.

## IX. Les erreurs à éviter

- Classer Nurkse dans les théories externes.
- Expliquer un cercle vicieux sans revenir au point de départ.
- Confondre **autocentré** (tourné vers les besoins du pays) et **autarcique** (fermé).
- Réduire Perroux aux seuls facteurs internes.
- Recopier le texte sans nommer l'auteur ni la théorie.

## Conclusion

Retard, piège, échange inégal ou domination : selon la cause retenue, la solution change. Celui qui croit au retard prône l'investissement et l'ouverture ; celui qui croit à la domination prône l'industrie nationale et la protection. Le chapitre suivant examine ces **stratégies de développement** et leurs résultats.
`,
    exercices: md`
### Exercice 1 — Associer auteurs et idées

Reliez : Rostow, Nurkse, Emmanuel, Samir Amin, Perroux, avec : a. domination de la périphérie par le centre ; b. décollage ; c. désarticulation ; d. transfert de valeur dû à l'écart de salaires ; e. cercle vicieux.

<details><summary>Voir le corrigé</summary>

Rostow : b. Nurkse : e. Emmanuel : d. Samir Amin : a. Perroux : c.

</details>

### Exercice 2 — Facteurs internes ou externes

Classez : faible épargne, prix des matières premières fixés à l'étranger, analphabétisme, dette extérieure, dualisme, héritage colonial, faible productivité agricole, départ des bénéfices vers les sièges étrangers.

<details><summary>Voir le corrigé</summary>

| Facteurs internes | Facteurs externes |
|---|---|
| Faible épargne | Prix fixés à l'étranger |
| Analphabétisme | Dette extérieure |
| Dualisme | Héritage colonial |
| Faible productivité agricole | Départ des bénéfices |

</details>

### Exercice 3 — Remettre un cercle vicieux en ordre

Ordonnez ces éléments pour obtenir le cercle vicieux du côté de la demande : faible productivité, faible investissement, faible revenu, faible pouvoir d'achat. Expliquez-le en trois phrases.

<details><summary>Voir le corrigé</summary>

Faible revenu → faible pouvoir d'achat (demande) → faible investissement → faible productivité → faible revenu.

Les ménages gagnent peu, donc ils achètent peu. Les entreprises n'ont pas de débouchés suffisants et n'investissent pas. Sans équipement, la productivité et les salaires restent bas, ce qui ramène au point de départ.

</details>

### Exercice 4 — Les étapes de Rostow

Situez chaque pays fictif sur l'échelle de Rostow et justifiez.

1. Pays A : 85 % d'agriculteurs, outils manuels, revenu qui n'augmente pas.
2. Pays B : le taux d'investissement vient de passer de 6 % à 12 %, une industrie textile se développe vite.
3. Pays C : presque toutes les familles possèdent une voiture, les services emploient 75 % des actifs.

<details><summary>Voir le corrigé</summary>

1. **Société traditionnelle** : agriculture dominante et techniques anciennes.
2. **Décollage** : l'investissement dépasse 10 % et une industrie entraîne la croissance.
3. **Consommation de masse** : biens durables répandus et place dominante des services.

</details>

### Exercice 5 — L'échange inégal en chiffres (données fictives)

Un pays du Sud vend 500 tapis à 200 dollars l'un. Chaque tapis demande 40 heures de travail. Avec cette recette, il achète 4 machines à 25 000 dollars, qui demandent chacune 250 heures de travail.

1. Vérifiez l'équilibre de l'échange en dollars.
2. Calculez les heures de travail contenues dans chaque sens.
3. Quelle théorie cet exemple illustre-t-il ? Expliquez.

<details><summary>Voir le corrigé</summary>

1. 500 × 200 = 100 000 dollars et 4 × 25 000 = 100 000 dollars : l'échange est équilibré.
2. Tapis : 500 × 40 = **20 000 heures**. Machines : 4 × 250 = **1 000 heures**.
3. L'**échange inégal** d'Arghiri Emmanuel. Le pays du Sud cède 20 heures de travail pour en recevoir une, parce que ses salaires sont très bas. Une partie de la valeur créée est transférée vers le Nord.

</details>

### Exercice 6 — Synthèse : introduction et plan

**Sujet** : « Le sous-développement s'explique par des facteurs internes et par des facteurs externes. »

<details><summary>Voir le corrigé</summary>

**Introduction.** Plusieurs décennies après leur indépendance, de nombreux pays peinent encore à satisfaire les besoins essentiels de leur population. Le sous-développement désigne cette situation, marquée par un faible revenu, une faible productivité et des structures désarticulées. D'où vient-il : des pays eux-mêmes ou de leurs relations avec les pays développés ? Nous étudierons d'abord les explications internes, puis les explications externes.

**Première partie : les facteurs internes.** Le retard dans les étapes de la croissance (Rostow) ; les cercles vicieux de la pauvreté (Nurkse) ; la désarticulation des structures (Perroux).

**Seconde partie : les facteurs externes.** L'échange inégal (Emmanuel) ; la domination du centre sur la périphérie (Samir Amin) ; la dépendance financière et l'héritage colonial.

**Conclusion.** Les deux familles se complètent : une domination extérieure s'installe plus facilement dans une économie désarticulée. Quelles stratégies permettent alors de sortir du sous-développement ?

</details>
`,
    resume: md`
## L'essentiel — Les théories du sous-développement

- **Théories internes** : la cause est dans le pays. **Théories externes** : elle vient des relations avec les pays développés.
- **Rostow** (interne) : retard ; cinq étapes, dont le **décollage**.
- **Nurkse** (interne) : **cercles vicieux** de la pauvreté, par l'offre (épargne) et par la demande (marché).
- **Emmanuel** (externe) : **échange inégal**, dû à l'écart de salaires.
- **Samir Amin** (externe) : **centre** autocentré, **périphérie** extravertie et dominée.
- **Perroux** (interne et externe) : désarticulation, domination, coûts de l'homme non couverts.
- **Dualisme** : secteur moderne et secteur traditionnel peu reliés.
- Rostow est critiqué pour son modèle unique, inspiré de l'Occident.
- **Au national** : nommer l'auteur, la théorie et la nature de la cause.
`,
    qcm: [
      { q: "Pour Rostow, le sous-développement est :", choix: ["Une domination", "Un retard", "Un échange inégal", "Une crise monétaire"], bonne: 1, explication: "Le pays est arrêté à l'une des premières étapes." },
      { q: "Le cercle vicieux de la pauvreté est une théorie de :", choix: ["Samir Amin", "Arghiri Emmanuel", "Ragnar Nurkse", "François Perroux"], bonne: 2, explication: "Un pays est pauvre parce qu'il est pauvre." },
      { q: "L'échange inégal s'explique par :", choix: ["L'écart de salaires entre pays", "La sécheresse", "Le manque de routes", "La surpopulation"], bonne: 0, explication: "Le travail du Sud est échangé au-dessous de sa valeur." },
      { q: "Chez Samir Amin, la périphérie a une économie :", choix: ["Autocentrée", "Autarcique", "De consommation de masse", "Extravertie"], bonne: 3, explication: "Elle est tournée vers les besoins du centre." },
      { q: "Le décollage selon Rostow est marqué par :", choix: ["La disparition de l'industrie", "Un investissement supérieur à 10 % du revenu national", "La fin de l'agriculture", "Un taux de chômage nul"], bonne: 1, explication: "L'industrie démarre et la croissance devient régulière." },
      { q: "Quelle théorie est externe ?", choix: ["Les étapes de la croissance", "Le cercle vicieux de l'offre", "Le cercle vicieux de la demande", "La relation centre-périphérie"], bonne: 3, explication: "Elle place la cause dans les rapports entre pays." },
      { q: "La désarticulation, chez Perroux, désigne :", choix: ["Des secteurs et des régions mal reliés entre eux", "Une baisse des prix", "Un excès d'épargne", "La fermeture des frontières"], bonne: 0, explication: "Le progrès d'un secteur ne se transmet pas aux autres." },
      { q: "Dans le cercle vicieux de l'offre, la faible épargne entraîne directement :", choix: ["Une forte demande", "Une hausse des salaires", "Un faible investissement", "Un excédent commercial"], bonne: 2, explication: "Sans épargne, il manque des fonds pour investir." },
      { q: "La dernière étape de Rostow est :", choix: ["Le décollage", "La consommation de masse", "La maturité", "La société traditionnelle"], bonne: 1, explication: "Les biens durables et les services se généralisent." },
      { q: "Le dualisme est la coexistence :", choix: ["De deux monnaies", "De deux langues", "D'un secteur moderne et d'un secteur traditionnel", "De deux gouvernements"], bonne: 2, explication: "Les deux secteurs sont peu reliés." },
      { q: "Les facteurs de blocage de Perroux sont :", choix: ["Seulement internes", "Seulement externes", "Seulement climatiques", "Internes et externes"], bonne: 3, explication: "C'est ce qui distingue son approche." },
      { q: "Une critique adressée à Rostow est que :", choix: ["Son modèle généralise l'histoire des pays occidentaux", "Il nie le rôle de l'investissement", "Il refuse l'industrie", "Il accuse la colonisation"], bonne: 0, explication: "Tous les pays ne suivent pas le même chemin." },
    ],
  },

  "les-strategies-de-developpement": {
    cours: md`
## Introduction

Un pays exporte du coton et achète des chemises. Trois conseillers entrent dans le bureau du ministre. Le premier dit : « Fabriquons les chemises ici et fermons la frontière. » Le deuxième : « Construisons d'abord des aciéries, le reste suivra. » Le troisième : « Vendons des chemises au monde entier, puis des machines à coudre. » Chacun défend une **stratégie de développement** réelle, essayée par de vrais pays.

Ce chapitre présente ces stratégies, leurs résultats et leurs limites, puis les choix du Maroc. Au national, on demande d'**identifier** une stratégie dans un texte, d'en **expliquer** le principe et les limites, ou d'**illustrer** l'expérience marocaine par un plan sectoriel.

> Une **stratégie de développement** est un ensemble cohérent de choix à long terme qui fixe les secteurs prioritaires et les moyens de transformer l'économie d'un pays.

## I. Deux orientations opposées

| | Stratégies **introverties** | Stratégies **extraverties** |
|---|---|---|
| Marché visé | Intérieur | Mondial |
| Commerce extérieur | Protection | Ouverture |
| Théories proches | Samir Amin, List | Ricardo, HOS |
| Exemples | Substitution aux importations, industries industrialisantes | Promotion des exportations, remontée de filière |

## II. Les stratégies industrielles

### 1. L'industrialisation par substitution aux importations (ISI)

> L'**ISI** consiste à remplacer progressivement les produits importés par une production **nationale**, protégée par des droits de douane.

On commence par des biens de consommation simples (textile, alimentation), puis on remonte vers les biens durables et les biens d'équipement. Le Brésil, le Mexique et l'Argentine l'ont suivie des années 1930 aux années 1970 ; le Maroc l'a pratiquée dans les années 1960 et 1970.

- **Atouts** : industrie locale, emplois, moins d'importations de biens de consommation.
- **Limites** : marché intérieur trop étroit, produits chers et de qualité inégale faute de concurrence, importation massive de **machines**, qui déplace la dépendance au lieu de la supprimer.

### 2. Les industries industrialisantes

> Cette stratégie, formulée par **Gérard Destanne de Bernis**, donne la priorité aux **industries lourdes** (sidérurgie, chimie, énergie, mécanique), capables d'entraîner les autres.

Une aciérie fournit l'acier des tracteurs ; les tracteurs modernisent l'agriculture ; l'agriculture libère des bras et des revenus. L'effet se transmet en **amont** (fournisseurs) et en **aval** (clients). L'Algérie des années 1970 en est l'exemple le plus connu, grâce à ses recettes pétrolières.

- **Atouts** : base industrielle, indépendance technique recherchée.
- **Limites** : coût énorme, endettement, usines qui tournent au-dessous de leur capacité, agriculture et biens de consommation négligés, peu d'emplois pour l'argent investi.

### 3. La promotion des exportations

> Elle consiste à remplacer les exportations de produits **primaires** par des exportations de produits **manufacturés**, en utilisant d'abord une main-d'œuvre abondante.

- **Atouts** : grand marché, devises, emplois, obligation d'être compétitif.
- **Limites** : dépendance envers la conjoncture étrangère, salaires contenus, faible valeur ajoutée si le pays se contente d'assembler.

### 4. La remontée de filière

> La **remontée de filière** part d'un produit fini exporté, puis développe dans le pays les étapes qui le **précèdent** : composants, matériaux, machines, conception.

La Corée du Sud a commencé par des vêtements, puis a fabriqué le fil, les fibres synthétiques et les machines textiles. À chaque étape, une part plus grande de la valeur reste dans le pays.

L'industrie automobile marocaine suit ce chemin. Elle a démarré avec le câblage, puis l'assemblage, et attire désormais des fabricants de sièges, de moteurs et de batteries. En 2025, les exportations du secteur ont atteint 154,7 milliards de DH, dont 57,8 milliards pour le câblage (Bank Al-Maghrib).

## III. Les stratégies agricoles

| | Réforme agraire | Révolution verte |
|---|---|---|
| Principe | Changer la **répartition** des terres | Changer les **techniques** |
| Moyens | Redistribution, limitation des grandes propriétés, coopératives | Semences à haut rendement, engrais, irrigation |
| Exemple | Mexique, Égypte | Inde à partir des années 1960 |
| Limite | Parcelles trop petites, résistances | Coût, eau, sols épuisés, écarts entre paysans |

Les deux peuvent se compléter : donner une terre sans eau ni crédit ne suffit pas, et moderniser seulement les grandes fermes creuse les inégalités.

## IV. L'expérience du Maroc

### 1. Les grandes phases

- **Années 1960-1970** : substitution aux importations, politique des **barrages**, rôle important de l'État.
- **À partir de 1983** : programme d'**ajustement structurel**, après une crise de la dette ; libéralisation et réduction des dépenses publiques.
- **Depuis les années 2000** : ouverture, accords commerciaux et **stratégies sectorielles**.

### 2. L'agriculture

| | Plan Maroc Vert | Génération Green |
|---|---|---|
| Période | 2008-2020 | 2020-2030 |
| Priorité | Production, investissement, modernisation | **Élément humain** et durabilité |
| Axes | Agriculture moderne ; agriculture solidaire | Classe moyenne agricole, jeunes entrepreneurs, eau |

Entre 2008 et 2019, la surface équipée en goutte-à-goutte est passée de 160 000 à 585 000 hectares, soit une multiplication par 585 / 160 ≈ 3,66. Le PIB agricole a presque doublé, de 65 milliards de DH en 2007 à 125 milliards en 2018. Mais la production reste liée à la pluie : la valeur ajoutée agricole a reculé de 5,7 % en 2024 avant de remonter de 8,2 % en 2025 (HCP). Le ministère de l'Agriculture a lancé en juillet 2026 une étude de bilan à mi-parcours de Génération Green.

### 3. L'industrie

| Stratégie | Période | Idée directrice |
|---|---|---|
| **Plan Émergence** | À partir de 2005 | Choisir des métiers mondiaux porteurs : automobile, aéronautique, offshoring |
| **Pacte national** pour l'émergence industrielle | 2009-2015 | Engagements de l'État et des entreprises, zones dédiées |
| **Plan d'accélération industrielle** | 2014-2020 | **Écosystèmes** qui relient grandes et petites entreprises ; objectif de 500 000 emplois |

> Un **écosystème industriel** est un groupe d'entreprises d'une même filière, de tailles différentes, qui travaillent autour de grands donneurs d'ordre.

Le bilan est contrasté. Les exportations d'automobiles et d'aéronautique ont fortement augmenté. Mais l'objectif de porter l'industrie à 23 % du PIB n'est pas atteint : en 2025, les industries manufacturières représentent 247 916 / 1 720 201 × 100 ≈ **14,41 %** du PIB.

### 4. L'énergie et le tourisme

La stratégie énergétique lancée en 2009 mise sur le solaire et l'éolien. Dans le tourisme, les recettes de voyages ont atteint 138,6 milliards de DH en 2025 (Bank Al-Maghrib). Ces choix visent à diversifier les moteurs de la croissance.

## V. Comparer et choisir

| Stratégie | Produit visé | Condition de réussite | Risque principal |
|---|---|---|---|
| ISI | Biens de consommation | Protection limitée dans le temps | Industrie peu compétitive |
| Industries industrialisantes | Biens de production | Capitaux importants | Endettement |
| Promotion des exportations | Produits manufacturés simples | Coûts bas, qualité | Dépendance extérieure |
| Remontée de filière | Composants, conception | Formation, recherche | Retard technologique |

Aucune stratégie ne réussit seule. Les pays d'Asie de l'Est ont combiné une protection temporaire, des exportations, une école solide et un État capable de corriger ses choix.

## VI. Expliquer une stratégie en cinq lignes

La consigne « **expliquez la stratégie évoquée dans le document** » revient souvent. Une bonne réponse contient quatre éléments, dans cet ordre.

1. **Le nom** de la stratégie et le passage qui permet de la reconnaître.
2. **Le principe** : ce que le pays produit, pour quel marché.
3. **Le mécanisme** : comment cela doit entraîner le reste de l'économie.
4. **La limite ou la condition** de réussite.

**Exemple rédigé** : « Le document évoque la promotion des exportations, puisque le pays "vend ses jouets en Europe". Elle consiste à remplacer les exportations de produits bruts par des produits manufacturés destinés au marché mondial. Ces ventes apportent des devises et créent des emplois, dont les revenus augmentent la demande intérieure. Toutefois, le pays devient dépendant de la conjoncture de ses clients : si l'Europe ralentit, ses usines s'arrêtent. »

Ce paragraphe compte environ soixante-dix mots. Il suffit, à condition que chaque phrase apporte un élément nouveau et qu'aucune ne recopie simplement le document.

## VII. Cas guidé

**Document (texte adapté pour l'exercice)** : « Le pays exportait des vêtements cousus avec des tissus importés. Il s'est mis à tisser, puis à filer. Aujourd'hui, il fabrique ses propres métiers à tisser et les vend à ses voisins. »

1. **Identifiez la stratégie et justifiez.** C'est la **remontée de filière** : le pays part du produit fini (vêtements) et développe les étapes en amont (tissu, fil, machines).
2. **S'agit-il d'une stratégie introvertie ?** Non, elle est **extravertie** : le point de départ est l'exportation et le pays vend ses machines à l'étranger.
3. **Précisez un avantage et une condition.** La valeur ajoutée conservée dans le pays augmente. Il faut des techniciens qualifiés et des investissements.

## VIII. Trois questions que posent les élèves

**Quelle différence entre ISI et protectionnisme éducateur ?** Le protectionnisme éducateur est un **argument** en faveur d'une protection temporaire. L'ISI est une **stratégie** complète qui utilise cette protection.

**La promotion des exportations signifie-t-elle vendre des matières premières ?** Non, c'est l'inverse : on remplace les produits bruts par des produits manufacturés.

**Dois-je connaître tous les plans marocains ?** Retenez-en un pour l'agriculture et un pour l'industrie, avec la période, l'objectif et un résultat chiffré. C'est suffisant pour illustrer une synthèse.

**Le Maroc suit-il aujourd'hui une seule stratégie ?** Non. Il promeut ses exportations industrielles, remonte la filière automobile et protège certains produits agricoles sensibles. Cette combinaison est courante : un pays choisit ses outils secteur par secteur, selon la solidité de ses entreprises et la taille du marché. Dans une réponse, parlez donc de stratégie **dominante** plutôt que de stratégie unique.

## IX. Les erreurs à éviter

- Classer l'ISI dans les stratégies extraverties.
- Confondre réforme **agraire** (terres) et révolution **verte** (techniques).
- Confondre Plan Maroc Vert (2008-2020) et Génération Green (2020-2030).
- Expliquer une stratégie sans citer sa limite quand la consigne demande de l'évaluer.
- Croire que la remontée de filière va vers le consommateur : elle va vers l'**amont**.

## Conclusion

Les stratégies de développement hésitent entre le marché intérieur et le marché mondial. L'expérience montre que la protection aide à démarrer, que l'exportation oblige à progresser, et que ni l'une ni l'autre ne remplace l'éducation. Ces choix se font aujourd'hui dans un cadre nouveau, celui de la **mondialisation**.
`,
    exercices: md`
### Exercice 1 — Identifier la stratégie

a. « Le gouvernement taxe les radios importées pour que l'usine nationale trouve des clients. » b. « Priorité à la sidérurgie : elle nourrira toutes les autres industries. » c. « Des zones franches attirent des usines qui vendent leurs jouets en Europe et en Amérique. » d. « Après avoir assemblé des téléphones, le pays fabrique maintenant leurs écrans. »

<details><summary>Voir le corrigé</summary>

a. Industrialisation par **substitution aux importations**. b. **Industries industrialisantes**. c. **Promotion des exportations**. d. **Remontée de filière**.

</details>

### Exercice 2 — Introverties ou extraverties

Classez les quatre stratégies de l'exercice 1, puis donnez un avantage et une limite de chaque orientation.

<details><summary>Voir le corrigé</summary>

**Introverties** : a et b. Avantage : une production nationale et des emplois protégés. Limite : marché étroit et entreprises peu compétitives.

**Extraverties** : c et d. Avantage : un vaste marché et des entrées de devises. Limite : une dépendance envers la demande étrangère.

</details>

### Exercice 3 — Mesurer la valeur gardée dans le pays (données fictives)

Une chemise exportée vaut 200 DH. Au départ, le pays importe 150 DH de tissu et de fournitures. Dix ans plus tard, il n'importe plus que 60 DH de fibres.

1. Calculez la valeur ajoutée locale par chemise à chaque date.
2. Exprimez-la en % du prix.
3. Quelle stratégie a permis cette évolution ?

<details><summary>Voir le corrigé</summary>

1. Au départ : 200 − 150 = **50 DH**. Dix ans plus tard : 200 − 60 = **140 DH**.
2. 50 / 200 × 100 = **25 %** ; 140 / 200 × 100 = **70 %**.
3. La **remontée de filière** : le pays produit désormais le tissu et une partie des fournitures.

</details>

### Exercice 4 — Agriculture : réforme agraire ou révolution verte

Classez : distribution de semences améliorées, partage de grands domaines, pompes d'irrigation, création de coopératives sur les terres attribuées, engrais subventionnés. Pourquoi la révolution verte peut-elle creuser les inégalités ?

<details><summary>Voir le corrigé</summary>

**Réforme agraire** : partage des domaines, coopératives sur les terres attribuées. **Révolution verte** : semences, pompes, engrais.

Les semences, les engrais et l'eau coûtent cher. Les grands exploitants peuvent les acheter, augmentent leurs rendements et agrandissent leurs terres. Les petits paysans, sans crédit, restent à l'écart.

</details>

### Exercice 5 — Lire le bilan marocain

Au Maroc, la surface équipée en goutte-à-goutte est passée de 160 000 ha en 2008 à 585 000 ha en 2019. La valeur ajoutée des industries manufacturières est passée de 194,5 milliards de DH en 2021 à 247,9 milliards en 2025, pour un PIB de 1 276,6 puis 1 720,2 milliards.

1. Calculez le taux de variation de la surface équipée.
2. Calculez la part de l'industrie manufacturière dans le PIB aux deux dates.
3. Commentez.

<details><summary>Voir le corrigé</summary>

1. (585 000 − 160 000) / 160 000 × 100 ≈ **265,63 %**.
2. 2021 : 194,5 / 1 276,6 × 100 ≈ **15,24 %**. 2025 : 247,9 / 1 720,2 × 100 ≈ **14,41 %**.
3. L'irrigation économe s'est très vite étendue. L'industrie a grandi en valeur, mais moins vite que l'ensemble de l'économie : sa part a légèrement reculé.

</details>

### Exercice 6 — Expliquer une limite

**Document (texte adapté pour l'exercice)** : « Protégée depuis quinze ans, l'usine nationale de réfrigérateurs vend deux fois plus cher qu'à l'étranger. Ses machines, ses moteurs et même ses vis sont importés. »

1. Identifiez la stratégie.
2. Relevez et expliquez deux limites.
3. Proposez une réorientation.

<details><summary>Voir le corrigé</summary>

1. L'industrialisation par **substitution aux importations**.
2. Le prix élevé : protégée de la concurrence, l'usine n'a pas été poussée à réduire ses coûts. La dépendance : le pays n'importe plus le produit fini, mais les machines et les composants.
3. Réduire progressivement la protection et viser l'exportation ; développer des fournisseurs locaux de composants (remontée de filière) ; former des techniciens.

</details>
`,
    resume: md`
## L'essentiel — Les stratégies de développement

- **Introverties** : marché intérieur, protection. **Extraverties** : marché mondial, ouverture.
- **ISI** : produire sur place ce qu'on importait ; risque d'industrie peu compétitive.
- **Industries industrialisantes** (Destanne de Bernis) : industries lourdes qui entraînent les autres ; coût et dette.
- **Promotion des exportations** : produits manufacturés à la place des produits primaires.
- **Remontée de filière** : du produit fini vers les composants et la conception.
- **Réforme agraire** : répartition des terres. **Révolution verte** : semences, engrais, irrigation.
- **Plan Maroc Vert** 2008-2020 ; **Génération Green** 2020-2030.
- **Industrie** : Plan Émergence, Pacte national, Plan d'accélération industrielle 2014-2020 (écosystèmes).
- En 2025, l'industrie manufacturière représente 14,41 % du PIB marocain.
- Aucune stratégie ne réussit sans éducation ni institutions solides.
`,
    qcm: [
      { q: "L'ISI consiste à :", choix: ["Produire localement des biens jusque-là importés", "Exporter des matières premières", "Supprimer les droits de douane", "Distribuer des terres"], bonne: 0, explication: "La production nationale est protégée au départ." },
      { q: "Les industries industrialisantes sont surtout :", choix: ["Des ateliers artisanaux", "Des commerces", "Des exploitations agricoles", "Des industries lourdes"], bonne: 3, explication: "Sidérurgie, chimie ou mécanique entraînent les autres secteurs." },
      { q: "La remontée de filière va :", choix: ["Du produit brut vers la vente", "Du produit fini vers les composants et les machines", "De la ville vers la campagne", "De l'exportation vers l'autarcie"], bonne: 1, explication: "On développe les étapes situées en amont." },
      { q: "La révolution verte agit d'abord sur :", choix: ["La propriété des terres", "Les droits de douane", "Les techniques agricoles", "Le taux de change"], bonne: 2, explication: "Semences, engrais et irrigation." },
      { q: "La stratégie Génération Green couvre la période :", choix: ["2008-2020", "2014-2020", "2005-2009", "2020-2030"], bonne: 3, explication: "Elle succède au Plan Maroc Vert." },
      { q: "Une limite de l'ISI est :", choix: ["Un excès d'exportations", "Des entreprises peu compétitives", "L'absence de protection", "La disparition des importations de machines"], bonne: 1, explication: "Sans concurrence, elles n'ont pas de raison de progresser." },
      { q: "Le Plan d'accélération industrielle repose sur :", choix: ["Les écosystèmes", "La réforme agraire", "La fermeture des frontières", "Les seules entreprises publiques"], bonne: 0, explication: "Ils relient grands donneurs d'ordre et petites entreprises." },
      { q: "Une stratégie extravertie vise surtout :", choix: ["Le marché rural", "L'autoconsommation", "Le marché mondial", "La demande de l'État"], bonne: 2, explication: "Elle s'appuie sur les exportations." },
      { q: "Les industries industrialisantes ont été théorisées par :", choix: ["David Ricardo", "Gérard Destanne de Bernis", "Ragnar Nurkse", "Adam Smith"], bonne: 1, explication: "L'Algérie des années 1970 s'en est inspirée." },
      { q: "Un objectif central de Génération Green est :", choix: ["L'élément humain et une classe moyenne agricole", "La construction d'aciéries", "La fin des exportations agricoles", "La privatisation des ports"], bonne: 0, explication: "S'y ajoute la durabilité, en particulier de l'eau." },
      { q: "En 1983, le Maroc a adopté :", choix: ["Le Plan Maroc Vert", "La ZLECAf", "Le Plan Émergence", "Un programme d'ajustement structurel"], bonne: 3, explication: "Il répondait à une crise de la dette." },
      { q: "Un produit vaut 300 DH et contient 180 DH d'intrants importés. La valeur gardée dans le pays est de :", choix: ["480 DH", "180 DH", "120 DH", "60 DH"], bonne: 2, explication: "300 − 180 = 120." },
    ],
  },

  "la-mondialisation": {
    cours: md`
## Introduction

Regardez l'étiquette de votre sac ou le dos de votre téléphone : conçu dans un pays, assemblé dans un autre, avec des composants venus de cinq ou six. Ajoutez un film coréen vu à Taroudant, un virement envoyé de Lyon en quelques secondes et une panne d'usine en Asie qui retarde une livraison à Casablanca. Tout cela porte un nom : la **mondialisation**.

Le sujet clôt le programme et sert souvent de thème à la **synthèse argumentée**, car il oblige à peser le pour et le contre. On demande aussi de relever ses **manifestations**, d'expliquer la **globalisation financière** ou de préciser un effet des **IDE**.

> La **mondialisation** est l'intégration croissante des économies à l'échelle de la planète, par la circulation des biens, des services, des capitaux, des informations et des personnes.

## I. Les dimensions de la mondialisation

### 1. La mondialisation des échanges

Le commerce mondial a longtemps augmenté plus vite que la production. Trois causes l'expliquent : la baisse des **droits de douane** (GATT puis OMC), la chute du coût du **transport** grâce au conteneur, et les technologies de l'**information**. Le mouvement n'est pas irréversible : la crise de 2008, la pandémie de 2020 et les hausses de droits de douane de 2025 l'ont ralenti.

### 2. La mondialisation de la production

Une **firme multinationale (FMN)** est une entreprise qui possède ou contrôle des filiales dans plusieurs pays. Elle découpe sa production et installe chaque étape là où elle est la plus avantageuse.

> La **division internationale du processus productif** est le partage des étapes de fabrication d'un même produit entre plusieurs pays.

**Un exemple marocain** : des voitures assemblées à Tanger et à Kénitra reçoivent des pièces locales et étrangères, puis partent par bateau vers l'Europe et d'autres marchés.

### 3. La mondialisation financière

> La **globalisation financière** est l'intégration des marchés de capitaux en un marché mondial, où l'argent circule presque sans obstacle.

Elle repose sur les « **trois D** » :

| Les 3 D | Sens |
|---|---|
| **Déréglementation** | Suppression des règles qui limitaient les mouvements de capitaux |
| **Désintermédiation** | Les entreprises se financent directement sur les marchés, sans passer par la banque |
| **Décloisonnement** | Les marchés (monétaire, financier, des changes, nationaux et étrangers) communiquent |

Son avantage : l'épargne du monde peut financer des projets partout. Son danger : la **contagion**. En 2008, une crise née du crédit immobilier américain s'est étendue à toute la planète.

### 4. Les autres dimensions

La mondialisation est aussi **culturelle** (musique, séries, langues, modes alimentaires) et **humaine** (tourisme, migrations, étudiants à l'étranger).

## II. Les acteurs

| Acteur | Rôle |
|---|---|
| Firmes multinationales | Investissent, produisent et échangent dans le monde entier |
| États | Signent des accords, attirent les capitaux, fixent les règles |
| **OMC** | Règles du commerce |
| **FMI** | Stabilité monétaire, prêts aux pays en crise de paiements |
| **Banque mondiale** | Financement de projets de développement |
| Organisations régionales | Union européenne, Union africaine |
| Organisations non gouvernementales | Alertent sur l'environnement et les droits |

## III. Les investissements directs étrangers

> Un **IDE** est un investissement réalisé par un résident d'un pays pour créer une entreprise dans un autre pays ou en contrôler durablement une.

### 1. Ce qui attire les IDE

- la **stabilité** politique et des règles claires ;
- le **coût** et la **qualification** de la main-d'œuvre ;
- les **infrastructures** : ports, autoroutes, énergie, Internet ;
- la taille et la proximité des **marchés** ;
- les **accords** commerciaux et les avantages fiscaux.

### 2. Le cas du Maroc

En 2025, les entrées d'IDE ont atteint **60,6 milliards de DH**, soit 3,5 % du PIB (Bank Al-Maghrib). Dans l'autre sens, les entreprises marocaines ont investi **22 milliards** à l'étranger, en particulier en Afrique, dans la banque, les télécommunications ou les engrais. Le Maroc n'est donc pas seulement une terre d'accueil : il est lui aussi un acteur de la mondialisation.

### 3. Leurs effets sur le pays d'accueil

| Effets favorables | Effets défavorables |
|---|---|
| Emplois et formation | Départ des bénéfices vers le pays d'origine |
| Transfert de technologie | Risque de **délocalisation** vers un pays moins cher |
| Exportations et devises | Concurrence pour les entreprises locales |
| Commandes aux fournisseurs du pays | Pièces surtout importées si la filière locale est faible |

L'effet dépend du **taux d'intégration locale**, c'est-à-dire de la part du produit fabriquée dans le pays.

## IV. Les effets de la mondialisation

### 1. Effets économiques

**Positifs** : baisse des prix, choix plus large, diffusion des techniques, sortie de la pauvreté de centaines de millions de personnes, surtout en Asie.

**Négatifs** : fermeture d'activités non compétitives, dépendance, contagion des crises, inégalités entre travailleurs qualifiés et non qualifiés, pollution liée au transport.

### 2. Effets sociaux et culturels

La circulation des idées ouvre l'accès au savoir et rapproche les peuples. Elle peut aussi **uniformiser** les modes de vie, affaiblir des langues et des métiers, et créer des désirs que les revenus ne permettent pas de satisfaire.

Au Maroc, le caftan et le zellige bénéficient d'une clientèle mondiale, mais ils subissent aussi des copies industrielles vendues à bas prix. Le même mouvement fait connaître un savoir-faire et le menace.

### 3. Gagnants et perdants

Un même phénomène ne touche pas tout le monde de la même façon.

| Groupe | Ce qu'il peut gagner | Ce qu'il peut perdre |
|---|---|---|
| Consommateur | Prix plus bas, choix | Produits de mauvaise qualité, dépendance |
| Salarié qualifié | Postes dans des groupes internationaux | Concurrence avec le monde entier |
| Salarié peu qualifié | Emploi dans une usine exportatrice | Poste délocalisé vers un pays moins cher |
| Grande entreprise | Nouveaux marchés | Rivaux plus puissants |
| Artisan | Clients étrangers par Internet | Copies industrielles |
| État | Recettes, emplois | Marge de décision réduite, course aux avantages fiscaux |

Ce tableau fournit une bonne réponse à la question « la mondialisation est-elle favorable ? » : **à qui, et à quelles conditions ?** Les gains sont souvent dispersés, par exemple quelques dirhams économisés par chaque acheteur. Les pertes, elles, sont concentrées : un atelier qui ferme touche une ville entière. C'est pourquoi l'accompagnement des perdants compte autant que l'ouverture elle-même.

## V. S'adapter : les stratégies des pays en développement

1. **L'intégration régionale** : former un marché plus large et négocier ensemble. La ZLECAf en est l'exemple africain.
2. **La compétitivité** : former, innover, améliorer la logistique et réduire les délais.
3. **Les réformes** : climat des affaires, justice, administration, fiscalité. La Charte de l'investissement (loi-cadre 03-22) accorde des primes aux projets qui créent des emplois ou s'installent dans des provinces moins équipées.
4. **La montée en gamme** : vendre de la qualité et du savoir plutôt que du bas coût.
5. **La protection sociale** : aider les travailleurs dont l'activité disparaît à changer de métier.

> La **compétitivité** est la capacité d'une entreprise ou d'un pays à garder ou à augmenter ses parts de marché. Elle peut porter sur le **prix** ou sur la **qualité**, l'innovation et les délais (**hors prix**).

## VI. Cas guidé : préparer la synthèse argumentée

**Sujet** : « La mondialisation offre des opportunités aux pays en développement, mais elle les expose aussi à des risques. »

**Étape 1 — Chercher les idées.** On remplit deux colonnes, avec un exemple par idée.

| Opportunités | Risques |
|---|---|
| Débouchés : automobile marocaine | Déficit commercial |
| IDE : 60,6 milliards de DH en 2025 | Délocalisations |
| Technologie et formation | Disparition de petits producteurs |
| Prix plus bas pour les consommateurs | Contagion des crises, uniformisation |

**Étape 2 — L'introduction.** Accroche : une voiture assemblée à Tanger peut contenir des pièces de plusieurs continents. Définition : la mondialisation. Problématique : la mondialisation est-elle une chance pour les pays en développement ? Annonce : nous verrons d'abord ses apports, puis ses risques.

**Étape 3 — Un paragraphe rédigé.** « Tout d'abord, la mondialisation attire les capitaux étrangers. Au Maroc, les entrées d'IDE ont représenté 3,5 % du PIB en 2025. Ces investissements créent des emplois et apportent des techniques nouvelles. **Par conséquent**, ils renforcent les exportations du pays. »

**Étape 4 — La transition.** « Toutefois, ces avantages ne profitent pas à tous et rendent l'économie plus fragile. »

**Étape 5 — La conclusion.** Un bilan nuancé, puis une ouverture : une régulation mondiale est-elle possible ?

**Rappel** : la synthèse se rédige en phrases, sans tirets ni titres. Le tableau reste au brouillon.

## VII. Trois questions que posent les élèves

**Mondialisation et ouverture, est-ce la même chose ?** L'ouverture est la **situation ou le choix** d'un pays. La mondialisation est le **phénomène** mondial dans lequel ce choix s'inscrit.

**Une délocalisation est-elle un IDE ?** Souvent, oui : une entreprise ferme un atelier chez elle et l'ouvre ailleurs. Mais beaucoup d'IDE créent une activité nouvelle sans rien fermer.

**La mondialisation est-elle terminée ?** Non, elle change. Des entreprises rapprochent leurs usines de leurs clients pour éviter les ruptures d'approvisionnement. Le Maroc, voisin de l'Europe, peut en profiter.

**Comment trouver une bonne accroche ?** Partez d'un fait précis : un objet du quotidien, une usine connue, un chiffre récent. Évitez « Depuis toujours, l'homme échange », que le correcteur lit des dizaines de fois. Une accroche utile annonce déjà la tension du sujet : une voiture assemblée à Tanger crée des emplois au Maroc, mais une partie de ses pièces et de ses bénéfices repart à l'étranger. En une phrase, l'opportunité et le risque sont posés.

## VIII. Les erreurs à éviter

- Réduire la mondialisation au commerce.
- Oublier un des 3 D, ou confondre désintermédiation et déréglementation.
- Confondre IDE (**contrôle durable**) et investissement de portefeuille (**placement**).
- Écrire une synthèse sous forme de liste.
- Donner un avis personnel sans argument ni exemple.

## Conclusion

La mondialisation relie les marchés, les usines, les capitaux et les cultures. Elle n'est ni un miracle ni une fatalité : ses effets dépendent de la préparation de chaque pays. Ceux qui forment leur jeunesse, diversifient leurs activités et protègent les plus fragiles en tirent davantage qu'ils n'y perdent.
`,
    exercices: md`
### Exercice 1 — Reconnaître la dimension

Précisez la dimension (échanges, production, finance, culture) : a. un fonds japonais achète des obligations marocaines ; b. un avion contient des pièces de trente pays ; c. des séries turques sont suivies partout au Maghreb ; d. du blé ukrainien arrive au port de Casablanca.

<details><summary>Voir le corrigé</summary>

a. **Financière**. b. **Productive**. c. **Culturelle**. d. **Échanges**.

</details>

### Exercice 2 — Les trois D

Reliez chaque fait à l'un des trois D : a. une grande entreprise émet des obligations au lieu d'emprunter à sa banque ; b. un pays supprime l'autorisation préalable pour les placements étrangers ; c. un investisseur passe, sur le même écran, du marché des changes à celui des actions de dix pays.

<details><summary>Voir le corrigé</summary>

a. **Désintermédiation**. b. **Déréglementation**. c. **Décloisonnement**.

</details>

### Exercice 3 — IDE ou investissement de portefeuille

1. Un groupe allemand construit une usine à Settat.
2. Une épargnante française achète 200 actions d'une société cotée à Casablanca.
3. Un groupe marocain prend 51 % d'une banque au Sénégal.

Pour le cas 3, précisez le sens de l'investissement pour le Maroc.

<details><summary>Voir le corrigé</summary>

1. **IDE** : création d'une filiale.
2. Investissement de **portefeuille** : simple placement, sans contrôle.
3. **IDE** : 51 % donnent le contrôle. Pour le Maroc, c'est un investissement direct **sortant**, réalisé à l'étranger.

</details>

### Exercice 4 — Mesurer l'effet d'un IDE (données fictives, millions de DH)

Une filiale étrangère exporte pour 3 000. Elle importe 1 900 de pièces, achète 500 à des fournisseurs marocains, verse 350 de salaires et transfère 120 de bénéfices à sa maison mère.

1. Calculez l'apport net en devises.
2. Calculez la part des achats faits au Maroc dans le total des achats.
3. Comment augmenter l'effet sur l'économie locale ?

<details><summary>Voir le corrigé</summary>

1. 3 000 − 1 900 − 120 = **980 millions de DH**.
2. 500 / (1 900 + 500) × 100 ≈ **20,83 %**.
3. En remplaçant une partie des pièces importées par une production locale : le taux d'intégration augmente, ce qui crée des emplois chez les fournisseurs et réduit les sorties de devises.

</details>

### Exercice 5 — Expliquer un passage

**Document (texte adapté pour l'exercice)** : « Une banque fait faillite à New York et, trois semaines plus tard, une usine de textile perd ses commandes à Salé. »

1. Nommez le phénomène.
2. Expliquez l'enchaînement.
3. Proposez deux moyens de réduire cette vulnérabilité.

<details><summary>Voir le corrigé</summary>

1. La **contagion** des crises, liée à la globalisation financière et commerciale.
2. La faillite réduit la confiance et le crédit. Les entreprises et les ménages des pays riches dépensent moins. Les magasins européens et américains réduisent leurs commandes. L'usine de Salé, qui travaille pour l'exportation, perd son activité.
3. Diversifier les clients et les pays de destination ; renforcer le marché intérieur ou les réserves financières de l'entreprise.

</details>

### Exercice 6 — Rédiger la première partie d'une synthèse

En vous aidant du cas guidé, rédigez la première partie sur les opportunités (deux arguments, exemples, connecteurs, transition).

<details><summary>Voir le corrigé</summary>

**Proposition.** Tout d'abord, la mondialisation ouvre aux pays en développement des débouchés que leur marché intérieur ne peut pas offrir. Au Maroc, les exportations automobiles ont atteint 154,7 milliards de DH en 2025. Cette production fait vivre des milliers de salariés et procure des devises. Ensuite, elle attire des investissements directs étrangers, qui ont représenté 3,5 % du PIB marocain la même année. Ces capitaux créent des usines, forment des techniciens et diffusent de nouvelles méthodes de travail. Par ailleurs, les consommateurs ont accès à des produits plus variés et souvent moins chers. Ainsi, la mondialisation peut accélérer la croissance. Toutefois, ces avantages s'accompagnent de risques qu'il convient d'examiner.

</details>
`,
    resume: md`
## L'essentiel — La mondialisation

- **Mondialisation** : intégration croissante des économies par les échanges, la production, les capitaux et l'information.
- **Causes** : baisse des droits, coût du transport, technologies de l'information.
- **FMN** : entreprise qui contrôle des filiales dans plusieurs pays.
- **Globalisation financière** : les **3 D**, déréglementation, désintermédiation, décloisonnement.
- **IDE** : contrôle durable d'une entreprise à l'étranger ; Maroc 2025 : 60,6 milliards de DH, soit 3,5 % du PIB.
- **Effets positifs** : débouchés, emplois, technologie, prix.
- **Effets négatifs** : dépendance, délocalisations, contagion des crises, inégalités, uniformisation.
- **Stratégies** : intégration régionale, compétitivité, réformes, montée en gamme.
- **Compétitivité** : par le prix ou hors prix.
- **Synthèse** : introduction en quatre temps, deux parties rédigées, transition, conclusion ouverte.
`,
    qcm: [
      { q: "La mondialisation est :", choix: ["Une organisation internationale", "Une union monétaire", "Un traité de 1995", "L'intégration croissante des économies à l'échelle mondiale"], bonne: 3, explication: "Elle concerne les échanges, la production, la finance et la culture." },
      { q: "Les 3 D de la globalisation financière sont :", choix: ["Déréglementation, désintermédiation, décloisonnement", "Dette, déficit, dévaluation", "Demande, dépense, don", "Droits, douane, dumping"], bonne: 0, explication: "Ils ont permis la libre circulation des capitaux." },
      { q: "Une entreprise qui contrôle des filiales dans plusieurs pays est :", choix: ["Une ONG", "Une coopérative", "Une firme multinationale", "Une administration"], bonne: 2, explication: "Elle organise sa production à l'échelle mondiale." },
      { q: "Un IDE se distingue d'un placement de portefeuille par :", choix: ["Sa petite taille", "La volonté de contrôle durable", "Sa durée d'une journée", "L'absence de risque"], bonne: 1, explication: "Le seuil retenu est en général de 10 % du capital." },
      { q: "La désintermédiation signifie que les entreprises :", choix: ["Cessent d'emprunter", "Empruntent à l'État", "Ferment leurs filiales", "Se financent directement sur les marchés"], bonne: 3, explication: "Elles contournent l'intermédiation bancaire." },
      { q: "Le FMI intervient surtout pour :", choix: ["Aider les pays en crise de paiements", "Fixer les droits de douane", "Construire des usines", "Juger les litiges commerciaux"], bonne: 0, explication: "Les litiges commerciaux relèvent de l'OMC." },
      { q: "Un effet défavorable des IDE est :", choix: ["La création d'emplois", "Le transfert des bénéfices vers le pays d'origine", "L'apport de technologie", "La formation des salariés"], bonne: 1, explication: "Ces revenus sortent du pays d'accueil." },
      { q: "En 2025, les entrées d'IDE au Maroc ont représenté environ :", choix: ["0,5 % du PIB", "15 % du PIB", "3,5 % du PIB", "30 % du PIB"], bonne: 2, explication: "60,6 milliards de DH, selon Bank Al-Maghrib." },
      { q: "La compétitivité hors prix repose sur :", choix: ["La qualité, l'innovation et les délais", "Les seuls bas salaires", "La dévaluation", "Les subventions"], bonne: 0, explication: "Elle ne passe pas par la baisse du prix." },
      { q: "La crise de 2008 illustre :", choix: ["L'autarcie", "La fin du commerce", "La stabilité des marchés", "La contagion financière"], bonne: 3, explication: "Née aux États-Unis, elle a touché le monde entier." },
      { q: "Une stratégie d'adaptation à la mondialisation est :", choix: ["La fermeture des écoles", "L'intégration régionale", "La hausse des délais", "La réduction des infrastructures"], bonne: 1, explication: "Elle élargit le marché et renforce la négociation." },
      { q: "Dans la synthèse argumentée, on doit :", choix: ["Répondre par des tirets", "Donner seulement des définitions", "Rédiger deux parties reliées par une transition", "Recopier le document"], bonne: 2, explication: "La cohérence et les connecteurs sont notés." },
    ],
  },
};
