// Comptabilité & Mathématiques financières — 2ème Bac SGC (comptabilité analytique d'exploitation, 1/2).
// Un même cas, la société CÈDRE D'AZROU, sert de fil rouge aux six chapitres de comptabilité analytique.
const md = String.raw;

export default {
  "charges-et-hierarchie-des-couts-en-comptabilite-analytique": {
    cours: md`
## Introduction

La société CÈDRE D'AZROU fabrique deux articles en bois : des **plateaux** et des **coffrets**. Sa comptabilité générale annonce un bénéfice de 235 612 DH pour le premier trimestre 2025. Le gérant est content, mais il se pose trois questions auxquelles le CPC ne répond pas : combien coûte un plateau ? Les coffrets sont-ils rentables ? À partir de quel prix perd-il de l'argent ?

> La **comptabilité analytique d'exploitation** (CAE) est un outil de gestion interne qui calcule les **coûts** des produits, des commandes ou des services, et le résultat que chacun d'eux dégage.

Cette partie est réservée à la filière **Sciences de Gestion Comptable**. Elle vaut 4,5 points sur 20 au national. Ce premier chapitre fixe le vocabulaire ; les suivants suivront CÈDRE D'AZROU, de l'achat du bois jusqu'au résultat.

## I. Pourquoi une deuxième comptabilité ?

| Critère | Comptabilité générale | Comptabilité analytique |
|---|---|---|
| Obligation | Obligatoire (loi 9-88) | Facultative |
| Destinataires | État, banques, associés, gérants | Dirigeants seulement |
| Classement des charges | Par **nature** (achats, salaires, impôts) | Par **destination** (produit, atelier, commande) |
| Vision | Globale : un seul résultat | Détaillée : un résultat par produit |
| Période | L'exercice | Le mois ou le trimestre |
| Objectif | Informer et prouver | Contrôler et décider |

### Les objectifs de la CAE

- **Connaître les coûts** et fixer les prix de vente.
- **Calculer le résultat par produit** et décider de développer, de corriger ou d'abandonner un article.
- **Évaluer les stocks** de matières et de produits fabriqués, dont la comptabilité générale a besoin pour le bilan.
- **Contrôler la gestion** : comparer les coûts d'un trimestre à l'autre, repérer un atelier qui consomme trop.

## II. Les charges de la comptabilité analytique

La CAE part des charges de la classe 6, mais elle ne les reprend pas toutes et elle en ajoute d'autres.

### 1. Les charges non incorporables

Ce sont des charges enregistrées en comptabilité générale que l'on **écarte** du calcul des coûts, parce qu'elles ne correspondent pas à une activité normale.

- Les dotations aux amortissements des immobilisations en non-valeurs (frais préliminaires).
- Les charges non courantes : pénalités, valeur nette d'amortissements des immobilisations cédées.
- L'impôt sur les bénéfices.

Un coffret ne coûte pas plus cher à fabriquer parce que l'entreprise a payé une amende.

### 2. Les charges supplétives

Ce sont des charges **fictives** : elles n'existent pas en comptabilité générale, mais on les **ajoute** aux coûts pour pouvoir comparer des entreprises différentes.

- La **rémunération conventionnelle des capitaux propres** : si l'associé avait placé son argent ailleurs, il aurait touché des intérêts.
- La **rémunération du travail de l'exploitant individuel**, qui ne se verse pas de salaire.

### 3. La formule

$$\text{Charges de la CAE} = \text{Charges de la CG} - \text{Non incorporables} + \text{Supplétives}$$

**CÈDRE D'AZROU, 1er trimestre 2025.** Les charges de la classe 6 (avant impôt sur les bénéfices) s'élèvent à 576 650 DH. Elles comprennent 1 500 DH d'amortissement des frais préliminaires et 8 000 DH de pénalités. Les capitaux propres (480 000 DH) sont rémunérés à 10 % par an.

- Charges non incorporables : $1\,500 + 8\,000 = 9\,500$ DH.
- Charges supplétives : $480\,000 \times 10\% \times \frac{3}{12} = 12\,000$ DH.
- Charges de la CAE : $576\,650 - 9\,500 + 12\,000 = 579\,150$ DH.

## III. Charges directes et charges indirectes

> Une **charge directe** concerne un seul produit et s'y affecte sans calcul intermédiaire. Une **charge indirecte** concerne plusieurs produits à la fois : il faut la répartir.

| Charge | Directe ou indirecte ? | Raison |
|---|---|---|
| Bois utilisé pour les plateaux | Directe | Les bons de sortie indiquent le produit |
| Salaire d'un ouvrier affecté aux coffrets | Directe | Les fiches de temps indiquent le produit |
| Loyer de l'usine | Indirecte | Il profite à tous les produits |
| Salaire du directeur | Indirecte | Il s'occupe de toute l'entreprise |
| Électricité de l'atelier commun | Indirecte | Un seul compteur pour deux produits |

Les 579 150 DH de CÈDRE D'AZROU se décomposent ainsi :

| Charges directes | Montant | Charges indirectes | Montant |
|---|---|---|---|
| Achats de bois | 200 000 | À répartir entre les sections | 270 000 |
| Main-d'œuvre directe (3 200 h × 30 DH) | 96 000 | (dont 12 000 supplétives) | |
| Frais directs de distribution | 13 150 | | |
| **Total** | **309 150** | **Total** | **270 000** |

Le classement dépend de l'organisation. Si l'usine installe un compteur électrique par atelier et que chaque atelier ne fabrique qu'un produit, l'électricité devient une charge directe.

## IV. La hiérarchie des coûts

Un **coût** est une somme de charges accumulées à un stade donné. On les calcule dans l'ordre où le produit avance dans l'entreprise.

| Stade | Coût obtenu | Composition |
|---|---|---|
| Approvisionnement | **Coût d'achat** | Prix d'achat + frais directs et indirects d'achat |
| Production | **Coût de production** | Coût d'achat des matières **consommées** + frais directs et indirects de production |
| Distribution | **Coût de revient** | Coût de production des produits **vendus** + frais directs et indirects de distribution |
| Vente | **Résultat analytique** | Chiffre d'affaires − coût de revient |

Pour un plateau vendu 100 DH, voici ce que l'on trouvera dans les prochains chapitres :

| Étape | Montant par plateau |
|---|---|
| Coût de production (en stock) | 73,05 DH |
| + Frais de distribution | 7,00 DH |
| = Coût de revient | 80,05 DH |
| Prix de vente | 100,00 DH |
| **Résultat analytique unitaire** | **19,95 DH** |

### Les deux mots qui font la différence

- **Consommées** : on n'inscrit dans le coût de production que les matières sorties du stock, pas toutes celles achetées.
- **Vendus** : on n'inscrit dans le coût de revient que les produits sortis pour être livrés, pas tous ceux fabriqués.

Entre deux stades, les biens passent donc par un **stock**. C'est l'objet du chapitre suivant.

## V. Entreprise commerciale et entreprise industrielle

Une entreprise commerciale ne transforme rien. Sa hiérarchie est plus courte : coût d'achat des marchandises achetées, puis coût d'achat des marchandises vendues, puis coût de revient. Une entreprise industrielle comme CÈDRE D'AZROU ajoute le stade de la production, avec deux stocks : les matières et les produits finis.

## VI. Un exemple miniature, du début à la fin

Avant d'attaquer les tableaux de CÈDRE D'AZROU, suivons une activité minuscule. Salma prépare des confitures de fraises à Larache. En mai, elle achète 100 kg de fraises à 9 DH et paie 100 DH de transport. Elle utilise toutes les fraises, plus 600 DH de sucre et de bocaux. Elle estime son travail à 800 DH et la part du loyer de son local à 500 DH. Elle obtient 200 bocaux, les vend tous à 20 DH, et paie 200 DH d'emplacement au marché.

| Étape | Calcul | Montant |
|---|---|---|
| Coût d'achat des fraises | 900 + 100 | 1 000 |
| Coût de production | 1 000 + 600 + 800 + 500 | 2 900 |
| Coût de revient | 2 900 + 200 | 3 100 |
| Chiffre d'affaires | 200 × 20 | 4 000 |
| **Résultat analytique** | 4 000 − 3 100 | **900** |

Chaque bocal coûte 15,50 DH et laisse 4,50 DH de bénéfice. Trois idées du chapitre apparaissent déjà :

- le travail de Salma est une **charge supplétive** : personne ne lui verse de salaire, mais son temps a une valeur ;
- le loyer est une charge **indirecte**, car le local sert aussi à autre chose ;
- sans compter son travail, Salma croirait gagner 1 700 DH. Elle risquerait de baisser son prix et de travailler pour presque rien.

## VII. Coût, prix et marge : ne pas confondre

- Un **prix** se constate sur un marché : c'est ce que paie le client.
- Un **coût** se calcule dans l'entreprise : c'est ce que le produit a consommé.
- Une **marge** est une différence entre un prix de vente et un coût partiel, par exemple le coût d'achat.
- Un **résultat** est une différence entre un prix de vente et un coût de revient complet.

On n'écrit donc jamais « le coût de vente du plateau est de 100 DH ». Dans une copie, cette confusion montre que la notion n'est pas comprise.

## VIII. À quoi servent ces coûts en pratique ?

**Répondre à un client.** Un hôtel propose d'acheter 500 plateaux à 78 DH. Le coût de revient est de 80,05 DH. Au prix demandé, l'entreprise perd environ 2 DH par plateau. Le gérant peut refuser, négocier, ou accepter s'il a des machines inoccupées et des raisons commerciales de le faire. Dans tous les cas, il décide en connaissance de cause.

**Choisir entre fabriquer et acheter.** Si un artisan voisin livre une pièce à un prix inférieur au coût de production, la question de la sous-traitance se pose.

**Surveiller.** Le coût d'un coffret passe de 89 à 97 DH en un trimestre : est-ce le prix du bois, le gaspillage ou le temps de travail ? En comparant les lignes du tableau, on trouve la cause.

## IX. Trois questions que posent les élèves

**Une charge peut-elle être non incorporable et indirecte ?** La question ne se pose pas dans cet ordre. On élimine d'abord les charges non incorporables, puis on ajoute les supplétives. C'est seulement ensuite que l'on classe les charges restantes en directes et indirectes.

**Le salaire du dirigeant est-il une charge supplétive ?** Dans une société, le gérant salarié reçoit une vraie paie, enregistrée en classe 6 : ce n'est pas une charge supplétive. Dans une entreprise individuelle, l'exploitant ne se verse pas de salaire : on ajoute alors une rémunération fictive.

**Pourquoi ne pas utiliser seulement la comptabilité analytique ?** Parce qu'elle repose sur des choix internes : clés de répartition, méthode d'évaluation, charges ajoutées ou écartées. L'État et les banques exigent un document établi selon les mêmes règles pour toutes les entreprises, donc une comptabilité générale conforme au Code général de la normalisation comptable. Les deux comptabilités se complètent. Le dernier chapitre de cette partie montre comment vérifier qu'elles racontent bien la même histoire.
`,
    exercices: md`
### Exercice 1 — Comptabilité générale ou analytique ?

Indiquez la comptabilité concernée : elle est obligatoire ; elle classe les charges par destination ; elle s'adresse à l'administration fiscale ; elle calcule le résultat de chaque produit ; elle établit le bilan ; elle peut être tenue chaque mois selon les besoins du dirigeant.

<details><summary>Voir le corrigé</summary>

- Comptabilité générale : obligatoire ; administration fiscale ; établissement du bilan.
- Comptabilité analytique : charges par destination ; résultat par produit ; périodicité libre.

</details>

### Exercice 2 — Classer les charges

Une usine de Berrechid fabrique des carreaux et des lavabos. Classez en charge directe ou indirecte : argile utilisée pour les lavabos ; salaire du gardien ; émail des carreaux ; loyer de l'usine ; amortissement d'un four qui cuit les deux produits ; salaire d'un ouvrier affecté uniquement aux carreaux.

<details><summary>Voir le corrigé</summary>

- **Directes** : argile des lavabos ; émail des carreaux ; salaire de l'ouvrier affecté aux carreaux.
- **Indirectes** : gardien ; loyer ; amortissement du four commun.

Critère : si la charge se rattache à un seul produit sans calcul de répartition, elle est directe.

</details>

### Exercice 3 — Charges incorporables

Au 1er trimestre 2025, la classe 6 (avant impôt) de la société TAPIS-TAZNAKHT s'élève à 412 000 DH. Elle comprend une amende de 4 500 DH, 3 000 DH d'amortissement des frais préliminaires et une VNA de 11 000 DH. Les capitaux propres de 600 000 DH sont rémunérés à 8 % l'an.

Calculez les charges non incorporables, les charges supplétives et les charges de la CAE.

<details><summary>Voir le corrigé</summary>

- Non incorporables : $4\,500 + 3\,000 + 11\,000 = 18\,500$ DH.
- Supplétives : $600\,000 \times 8\% \times \frac{3}{12} = 12\,000$ DH.
- Charges de la CAE : $412\,000 - 18\,500 + 12\,000 = 405\,500$ DH.

L'erreur la plus fréquente est d'oublier la période : 48 000 DH seraient la rémunération d'une année entière.

</details>

### Exercice 4 — Retrouver une donnée

Les charges de la CAE d'une entreprise sont de 268 000 DH. Les charges de la comptabilité générale sont de 271 500 DH et les charges non incorporables de 12 500 DH.

1. Calculez les charges supplétives.
2. Le taux de rémunération est de 9 % l'an et la période est le trimestre. Retrouvez les capitaux propres.

<details><summary>Voir le corrigé</summary>

1. $268\,000 = 271\,500 - 12\,500 + S$, donc $S = 9\,000$ DH.
2. $CP \times 9\% \times \frac{3}{12} = 9\,000$, donc $CP = \frac{9\,000}{0{,}0225} = 400\,000$ DH.

</details>

### Exercice 5 — La hiérarchie des coûts

Une coopérative d'Essaouira a acheté des noix d'argan pour 90 000 DH et payé 6 000 DH de frais d'achat. Toutes les noix ont été pressées. Frais de production : 44 000 DH. Production : 1 000 litres, tous vendus à 180 DH. Frais de distribution : 12 000 DH.

Calculez tous les coûts, puis le résultat analytique global et par litre.

<details><summary>Voir le corrigé</summary>

| Étape | Calcul | Total | Par litre |
|---|---|---|---|
| Coût d'achat | 90 000 + 6 000 | 96 000 | 96 |
| Coût de production | 96 000 + 44 000 | 140 000 | 140 |
| Coût de revient | 140 000 + 12 000 | 152 000 | 152 |
| Chiffre d'affaires | 1 000 × 180 | 180 000 | 180 |
| **Résultat analytique** | 180 000 − 152 000 | **28 000** | **28** |

</details>

### Exercice 6 — Analyser une décision

Le gérant d'une menuiserie de Kénitra dit : « Mon bénéfice total augmente, donc tous mes produits sont rentables. » Il fabrique des portes (chiffre d'affaires 320 000, coût de revient 246 000) et des fenêtres (chiffre d'affaires 150 000, coût de revient 163 000).

1. Calculez le résultat par produit et le résultat total.
2. Que répondez-vous au gérant ?

<details><summary>Voir le corrigé</summary>

1. Portes : $320\,000 - 246\,000 = +74\,000$ DH. Fenêtres : $150\,000 - 163\,000 = -13\,000$ DH. Total : $+61\,000$ DH.
2. Le résultat global est positif, mais il **cache** une perte de 13 000 DH sur les fenêtres. La comptabilité générale ne pouvait pas le montrer. Avant d'abandonner les fenêtres, il faut chercher la cause : prix de vente trop bas, gaspillage de matière, ou charges communes qui resteraient à payer même sans fabriquer de fenêtres.

</details>
`,
    resume: md`
## L'essentiel — Charges et hiérarchie des coûts

- **CAE** : outil interne et facultatif qui calcule les coûts et le résultat par produit.
- La comptabilité générale classe les charges par **nature**, la CAE par **destination**.
- **Objectifs** : connaître les coûts, fixer les prix, évaluer les stocks, contrôler, décider.
- **Non incorporables** : en CG mais écartées des coûts (non-valeurs, non courant, impôt sur les bénéfices).
- **Supplétives** : absentes de la CG mais ajoutées (rémunération des capitaux propres, travail de l'exploitant).
- **Charges de la CAE** = charges de la CG − non incorporables + supplétives.
- **Directe** : un seul produit, sans répartition ; **indirecte** : plusieurs produits, à répartir.
- **Hiérarchie** : coût d'achat → coût de production → coût de revient → résultat analytique.
- Le coût de production utilise les matières **consommées**, le coût de revient les produits **vendus**.
- **Résultat analytique** = chiffre d'affaires − coût de revient.
`,
    qcm: [
      { q: "La comptabilité analytique est :", choix: ["Obligatoire pour toute entreprise", "Facultative et destinée aux dirigeants", "Destinée à l'administration fiscale", "Réservée aux banques"], bonne: 1, explication: "C'est un outil interne d'aide à la décision." },
      { q: "Elle classe les charges selon :", choix: ["Leur date", "Leur nature", "Leur destination", "Leur mode de paiement"], bonne: 2, explication: "On cherche pour quel produit ou quel service la charge a été engagée." },
      { q: "L'amortissement des frais préliminaires est une charge :", choix: ["Supplétive", "Directe", "De distribution", "Non incorporable"], bonne: 3, explication: "Il ne correspond pas à l'activité normale de fabrication." },
      { q: "La rémunération conventionnelle des capitaux propres est une charge :", choix: ["Supplétive", "Non incorporable", "Non courante", "Directe"], bonne: 0, explication: "Elle n'existe pas en comptabilité générale, on l'ajoute aux coûts." },
      { q: "CG 300 000, non incorporables 20 000, supplétives 8 000. Charges de la CAE :", choix: ["328 000 DH", "312 000 DH", "288 000 DH", "272 000 DH"], bonne: 2, explication: "300 000 − 20 000 + 8 000 = 288 000 DH." },
      { q: "Capitaux propres 240 000 DH rémunérés à 10 % l'an. Charge supplétive d'un mois :", choix: ["24 000 DH", "2 000 DH", "6 000 DH", "200 DH"], bonne: 1, explication: "240 000 × 10 % × 1/12 = 2 000 DH." },
      { q: "Une charge directe :", choix: ["Concerne un seul produit", "Est toujours payée comptant", "Concerne tous les produits", "N'est pas incorporable"], bonne: 0, explication: "Elle s'affecte sans calcul de répartition." },
      { q: "Le coût de production comprend le coût d'achat des matières :", choix: ["Achetées", "En stock final", "Commandées", "Consommées"], bonne: 3, explication: "Seules les matières sorties du stock entrent dans la fabrication." },
      { q: "Le coût de revient se calcule sur les produits :", choix: ["Fabriqués", "Vendus", "En cours", "Stockés"], bonne: 1, explication: "Les frais de distribution ne concernent que les produits livrés." },
      { q: "L'ordre correct des coûts est :", choix: ["Production, achat, revient", "Revient, production, achat", "Achat, production, revient", "Achat, revient, production"], bonne: 2, explication: "Il suit le chemin du produit dans l'entreprise." },
      { q: "CA 90 000 DH, coût de revient 96 000 DH. Le résultat analytique est :", choix: ["+ 6 000 DH", "− 6 000 DH", "186 000 DH", "0 DH"], bonne: 1, explication: "90 000 − 96 000 = − 6 000 DH : le produit est vendu à perte." },
      { q: "Dans une entreprise commerciale, on ne calcule pas :", choix: ["Le coût d'achat", "Le coût de revient", "Le résultat analytique", "Le coût de production"], bonne: 3, explication: "Les marchandises sont revendues en l'état, sans transformation." },
    ],
  },

  "l-inventaire-permanent-des-stocks-cmup-et-peps": {
    cours: md`
## Introduction

Une matière arrive en trois livraisons, à trois prix différents. Quand l'atelier en prend 100 kg, à quel prix faut-il les compter ? Au plus ancien, au plus récent, ou à un prix moyen ? La réponse change le coût de production, la valeur du stock et le résultat.

> L'**inventaire permanent** est une organisation du suivi des stocks qui permet de connaître **à tout moment** les quantités et les valeurs en magasin, grâce à l'enregistrement de chaque entrée et de chaque sortie.

Au national SGC, c'est la méthode du **coût moyen unitaire pondéré de fin de période** qui est évaluée. Le programme demande aussi de connaître le CMUP après chaque entrée et la méthode PEPS.

## I. Le principe et la fiche de stock

### Une égalité qui ne change jamais

$$\text{Stock initial} + \text{Entrées} = \text{Sorties} + \text{Stock final}$$

Elle est vraie en quantité et en valeur. C'est le contrôle de toute fiche de stock.

- Les **entrées** sont évaluées à leur coût : coût d'achat pour les matières, coût de production pour les produits finis.
- Les **sorties** doivent être évaluées par une méthode, puisque les entrées n'ont pas toutes le même coût.

### Inventaire permanent et inventaire intermittent

La comptabilité générale pratique l'inventaire **intermittent** : elle compte le stock une fois par an, au 31 décembre. La CAE ne peut pas attendre. Elle calcule le stock final par différence : c'est un stock **théorique**, que l'on comparera au stock réel compté en magasin.

### Les données de l'exemple

Mouvements de vernis en janvier 2025 chez un artisan de Taroudant :

| Date | Mouvement | Quantité (kg) | Coût unitaire |
|---|---|---|---|
| 01/01 | Stock initial | 500 | 24,00 |
| 06/01 | Entrée | 500 | 26,00 |
| 12/01 | Sortie | 600 | ? |
| 18/01 | Entrée | 600 | 27,00 |
| 26/01 | Sortie | 700 | ? |

Stock final en quantité : $500 + 500 + 600 - 600 - 700 = 300$ kg.

## II. Le CMUP de fin de période

On attend la fin du mois, puis on calcule **un seul** coût moyen pour toutes les sorties.

$$CMUP = \frac{\text{Valeur du stock initial} + \text{Valeur des entrées}}{\text{Quantité du stock initial} + \text{Quantité des entrées}}$$

$$CMUP = \frac{12\,000 + 13\,000 + 16\,200}{500 + 500 + 600} = \frac{41\,200}{1\,600} = 25{,}75 \text{ DH/kg}$$

| Éléments | Quantité | CU | Montant | Éléments | Quantité | CU | Montant |
|---|---|---|---|---|---|---|---|
| Stock initial | 500 | 24,00 | 12 000 | Sorties | 1 300 | 25,75 | 33 475 |
| Entrées | 500 | 26,00 | 13 000 | Stock final | 300 | 25,75 | 7 725 |
| | 600 | 27,00 | 16 200 | | | | |
| **Total** | **1 600** | **25,75** | **41 200** | **Total** | **1 600** | **25,75** | **41 200** |

**Avantage** : un seul calcul. **Inconvénient** : pendant le mois, on ne connaît pas la valeur des sorties.

> « **Avec cumul du stock initial** » : cette expression des sujets signifie que le stock initial entre dans la moyenne, au numérateur **et** au dénominateur. L'oublier est l'erreur la plus coûteuse de l'exercice.

## III. Le CMUP après chaque entrée

On recalcule la moyenne à chaque livraison. Les sorties prennent le dernier CMUP connu.

| Date | Entrées | Sorties | Stock |
|---|---|---|---|
| 01/01 | | | 500 × 24,00 = 12 000 |
| 06/01 | 500 × 26 = 13 000 | | 1 000 × **25,00** = 25 000 |
| 12/01 | | 600 × 25,00 = 15 000 | 400 × 25,00 = 10 000 |
| 18/01 | 600 × 27 = 16 200 | | 1 000 × **26,20** = 26 200 |
| 26/01 | | 700 × 26,20 = 18 340 | 300 × 26,20 = 7 860 |

Total des sorties : $15\,000 + 18\,340 = 33\,340$ DH. Contrôle : $33\,340 + 7\,860 = 41\,200$ DH.

**Avantage** : la valeur des sorties est connue tout de suite. **Inconvénient** : un calcul à chaque livraison.

## IV. La méthode PEPS

**Premier entré, premier sorti** : on suppose que les lots les plus anciens sortent d'abord. Chaque lot garde son propre coût.

| Date | Sortie | Détail | Montant |
|---|---|---|---|
| 12/01 | 600 kg | 500 × 24 + 100 × 26 | 14 600 |
| 26/01 | 700 kg | 400 × 26 + 300 × 27 | 18 500 |

Il reste 300 kg du dernier lot : $300 \times 27 = 8\,100$ DH. Contrôle : $14\,600 + 18\,500 + 8\,100 = 41\,200$ DH.

La méthode convient bien aux produits périssables (lait, farine, médicaments), pour lesquels on sort effectivement les plus anciens.

## V. Comparer les trois méthodes

| Méthode | Sorties | Stock final | Total |
|---|---|---|---|
| CMUP fin de période | 33 475 | 7 725 | 41 200 |
| CMUP après chaque entrée | 33 340 | 7 860 | 41 200 |
| PEPS | 33 100 | 8 100 | 41 200 |

Les prix montent : 24, puis 26, puis 27 DH. Avec PEPS, les sorties utilisent les prix anciens, donc bas. Le coût de production est plus faible et le stock final, évalué aux prix récents, est plus élevé : le **résultat du mois** est plus fort. Quand les prix baissent, l'effet est inverse.

L'entreprise doit garder la même méthode d'une période à l'autre : c'est le principe de **permanence des méthodes**. En changer librement permettrait de gonfler ou de réduire le résultat à volonté.

## VI. Le coût d'achat des entrées

Avant de calculer le CMUP, il faut souvent calculer le coût d'achat des matières achetées.

$$\text{Coût d'achat} = \text{Prix d'achat} + \text{Frais directs} + \text{Frais indirects d'approvisionnement}$$

**CÈDRE D'AZROU** a acheté 10 000 kg de bois à 20 DH. La section Approvisionnement coûte 3 DH par kg acheté. Le stock initial est de 2 000 kg, pour 48 400 DH. L'atelier consomme 5 500 kg pour les plateaux et 4 000 kg pour les coffrets.

| Éléments | Quantité | CU | Montant |
|---|---|---|---|
| Prix d'achat | 10 000 | 20,00 | 200 000 |
| Section Approvisionnement | 10 000 | 3,00 | 30 000 |
| **Coût d'achat** | **10 000** | **23,00** | **230 000** |

$$CMUP = \frac{48\,400 + 230\,000}{2\,000 + 10\,000} = 23{,}20 \text{ DH/kg}$$

| Éléments | Quantité | CU | Montant | Éléments | Quantité | CU | Montant |
|---|---|---|---|---|---|---|---|
| Stock initial | 2 000 | 24,20 | 48 400 | Sortie plateaux | 5 500 | 23,20 | 127 600 |
| Entrée | 10 000 | 23,00 | 230 000 | Sortie coffrets | 4 000 | 23,20 | 92 800 |
| | | | | Stock final théorique | 2 500 | 23,20 | 58 000 |
| **Total** | **12 000** | **23,20** | **278 400** | **Total** | **12 000** | **23,20** | **278 400** |

## VII. Et si les prix baissent ?

Prenons un cas très court : stock initial de 100 unités à 30 DH, entrée de 100 unités à 26 DH, sortie de 150 unités.

| Méthode | Valeur de la sortie | Stock final |
|---|---|---|
| CMUP de fin de période | 150 × 28 = 4 200 | 50 × 28 = 1 400 |
| PEPS | 100 × 30 + 50 × 26 = 4 300 | 50 × 26 = 1 300 |

Cette fois, PEPS donne la sortie la plus **chère** : les unités anciennes, achetées 30 DH, partent en premier. Le coût de production augmente et le résultat diminue. Il ne faut donc pas apprendre par cœur « PEPS augmente le résultat » : tout dépend du sens des prix.

## VIII. Les documents du magasin

Derrière chaque ligne de la fiche de stock, il y a un papier ou un enregistrement informatique.

| Document | Qui le remplit ? | À quoi sert-il ? |
|---|---|---|
| Bon de réception (entrée) | Le magasinier, à la livraison | Vérifier la quantité et la qualité reçues |
| Bon de sortie | L'atelier qui demande la matière | Savoir quel produit a consommé la matière |
| Fiche de stock | Le magasinier ou le logiciel | Suivre le stock après chaque mouvement |

Le bon de sortie porte le nom du produit fabriqué. C'est grâce à lui que le bois est une charge **directe** : on sait que 5 500 kg sont partis vers les plateaux et 4 000 kg vers les coffrets. Un bon oublié crée une différence d'inventaire à la fin du mois.

## IX. La méthode et les pièges

1. Calculer d'abord le **coût d'achat** des entrées, avec tous les frais. Le prix figurant sur la facture ne suffit pas.
2. Additionner quantités et valeurs, stock initial compris.
3. Calculer le CMUP avec deux décimales.
4. Évaluer les sorties, puis le stock final.
5. Contrôler que les deux totaux du tableau sont égaux.

**Piège n° 1 : la moyenne simple.** Avec 100 kg à 10 DH et 900 kg à 20 DH, le CMUP n'est pas de 15 DH. Il est de $\frac{1\,000 + 18\,000}{1\,000} = 19$ DH, parce que la grosse livraison pèse davantage. C'est le sens du mot « pondéré ».

**Piège n° 2 : l'arrondi.** Si le CMUP ne tombe pas juste, calculez les sorties avec le CMUP arrondi, puis obtenez le stock final par différence. Le tableau reste équilibré.

**Piège n° 3 : la TVA.** Les achats sont enregistrés hors taxe, car l'entreprise récupère la TVA. Si le sujet donne un montant TTC, il faut le ramener au montant hors taxe avant de calculer.

## X. Trois questions que posent les élèves

**Peut-on avoir un stock final négatif ?** Non. Si le calcul donne une quantité négative, une entrée a été oubliée ou une sortie a été mal recopiée. Reprenez la fiche dès le début.

**Le coût moyen peut-il être supérieur à tous les prix d'achat ?** Non plus. Une moyenne se situe toujours entre la plus petite et la plus grande valeur. Dans l'exemple du vernis, le CMUP de 25,75 DH se trouve bien entre 24 et 27 DH. C'est un contrôle instantané, à faire avant de continuer : si votre CMUP sort de cet intervalle, vous avez sans doute divisé par la mauvaise quantité.

**Quelle méthode choisir quand le sujet ne dit rien ?** Au national, la consigne est toujours donnée, et c'est en général le coût moyen pondéré de fin de période avec cumul du stock initial. Écrivez le nom de la méthode en tête de votre tableau : le correcteur sait ainsi ce que vous avez voulu faire.

Enfin, une fiche tenue avec soin aide aussi à acheter au bon moment. Elle montre à quelle vitesse la matière est consommée et prévient l'atelier avant la rupture.
`,
    exercices: md`
### Exercice 1 — CMUP de fin de période

Une minoterie de Meknès suit son blé : stock initial 800 kg à 12 DH ; entrées 1 200 kg à 13 DH et 2 000 kg à 13,50 DH ; sorties 3 400 kg. Calculez le CMUP et présentez l'inventaire permanent.

<details><summary>Voir le corrigé</summary>

$CMUP = \frac{9\,600 + 15\,600 + 27\,000}{800 + 1\,200 + 2\,000} = \frac{52\,200}{4\,000} = 13{,}05$ DH.

| Éléments | Q | CU | Montant | Éléments | Q | CU | Montant |
|---|---|---|---|---|---|---|---|
| Stock initial | 800 | 12,00 | 9 600 | Sorties | 3 400 | 13,05 | 44 370 |
| Entrée 1 | 1 200 | 13,00 | 15 600 | Stock final | 600 | 13,05 | 7 830 |
| Entrée 2 | 2 000 | 13,50 | 27 000 | | | | |
| **Total** | **4 000** | **13,05** | **52 200** | **Total** | **4 000** | **13,05** | **52 200** |

</details>

### Exercice 2 — Du coût d'achat au stock final

Un atelier de couture de Salé achète 5 000 m de tissu à 42 DH. Transport : 6 000 DH. Section Approvisionnement : 9 000 DH. Stock initial : 1 000 m pour 48 000 DH. Consommation : 5 200 m.

1. Calculez le coût d'achat total et par mètre.
2. Calculez le CMUP, la valeur des sorties et celle du stock final.

<details><summary>Voir le corrigé</summary>

1. $210\,000 + 6\,000 + 9\,000 = 225\,000$ DH, soit 45 DH par mètre.
2. $CMUP = \frac{48\,000 + 225\,000}{6\,000} = 45{,}50$ DH. Sorties : $5\,200 \times 45{,}50 = 236\,600$ DH. Stock final : $800 \times 45{,}50 = 36\,400$ DH. Contrôle : $236\,600 + 36\,400 = 273\,000$ DH.

</details>

### Exercice 3 — La méthode PEPS

Mouvements de mars : 01/03 stock initial 300 unités à 50 DH ; 05/03 entrée 400 à 53,50 DH ; 12/03 sortie 500 ; 20/03 entrée 300 à 55 DH ; 28/03 sortie 350. Évaluez les sorties et le stock final par la méthode PEPS.

<details><summary>Voir le corrigé</summary>

- 12/03 : $300 \times 50 + 200 \times 53{,}50 = 15\,000 + 10\,700 = 25\,700$ DH.
- 28/03 : il reste 200 unités à 53,50. $200 \times 53{,}50 + 150 \times 55 = 10\,700 + 8\,250 = 18\,950$ DH.
- Stock final : $150 \times 55 = 8\,250$ DH.

Contrôle : entrées et stock initial $= 15\,000 + 21\,400 + 16\,500 = 52\,900$ DH ; sorties et stock final $= 25\,700 + 18\,950 + 8\,250 = 52\,900$ DH.

</details>

### Exercice 4 — Le CMUP après chaque entrée

Reprenez les données de l'exercice 3 avec la méthode du CMUP après chaque entrée, puis comparez.

<details><summary>Voir le corrigé</summary>

- Après le 05/03 : $\frac{15\,000 + 21\,400}{700} = 52$ DH. Sortie du 12/03 : $500 \times 52 = 26\,000$ DH ; reste $200 \times 52 = 10\,400$ DH.
- Après le 20/03 : $\frac{10\,400 + 16\,500}{500} = 53{,}80$ DH. Sortie du 28/03 : $350 \times 53{,}80 = 18\,830$ DH ; stock final $150 \times 53{,}80 = 8\,070$ DH.

Total des sorties : 44 830 DH, contre 44 650 DH avec PEPS. Les prix montent : PEPS donne des sorties moins chères et un stock final plus élevé (8 250 contre 8 070 DH).

</details>

### Exercice 5 — Retrouver des données effacées

Une fiche de stock tachée indique : stock initial 500 kg à 22 DH ; une seule entrée de 2 000 kg, coût illisible ; CMUP avec cumul du stock initial 24,40 DH ; sorties 2 100 kg.

Retrouvez le coût unitaire de l'entrée, la valeur des sorties et celle du stock final.

<details><summary>Voir le corrigé</summary>

- Total : $2\,500 \times 24{,}40 = 61\,000$ DH.
- Valeur de l'entrée : $61\,000 - 11\,000 = 50\,000$ DH, soit 25 DH par kg.
- Sorties : $2\,100 \times 24{,}40 = 51\,240$ DH.
- Stock final : $400 \times 24{,}40 = 9\,760$ DH.

</details>

### Exercice 6 — Type examen : deux matières

La société PEINTURES-DOUKKALA achète 7 000 kg de pigment M1 à 28 DH et 3 500 litres de solvant M2 à 8 DH. Frais directs sur M1 : 1 DH par kg. La section Approvisionnement s'élève à 17 920 DH ; son unité d'œuvre est « 100 DH d'achats » (prix d'achat). Stocks initiaux : M1, 1 000 kg pour 29 320 DH ; M2, 500 litres pour 4 160 DH. Consommations : 7 200 kg de M1 et 3 600 litres de M2.

1. Calculez le coût de l'unité d'œuvre.
2. Calculez les coûts d'achat.
3. Calculez les CMUP, les sorties et les stocks finals.

<details><summary>Voir le corrigé</summary>

1. Achats : $196\,000 + 28\,000 = 224\,000$ DH, soit 2 240 unités d'œuvre. Coût : $17\,920 / 2\,240 = 8$ DH.

2. Coûts d'achat :

| Éléments | M1 | M2 |
|---|---|---|
| Prix d'achat | 196 000 | 28 000 |
| Frais directs | 7 000 | – |
| Section Approvisionnement | 1 960 × 8 = 15 680 | 280 × 8 = 2 240 |
| **Coût d'achat** | **218 680** | **30 240** |

3. Évaluations :

| | M1 | M2 |
|---|---|---|
| CMUP | $(29\,320 + 218\,680)/8\,000 = 31{,}00$ | $(4\,160 + 30\,240)/4\,000 = 8{,}60$ |
| Sorties | 7 200 × 31 = 223 200 | 3 600 × 8,60 = 30 960 |
| Stock final | 800 × 31 = 24 800 | 400 × 8,60 = 3 440 |

</details>
`,
    resume: md`
## L'essentiel — L'inventaire permanent

- **Inventaire permanent** : suivi continu des stocks, en quantité et en valeur.
- **Égalité de contrôle** : stock initial + entrées = sorties + stock final.
- **Entrées** : évaluées au coût d'achat (matières) ou au coût de production (produits finis).
- **CMUP de fin de période** = (SI + entrées en valeur) / (SI + entrées en quantité) : c'est la méthode évaluée au national.
- « Avec cumul du stock initial » : le stock initial entre dans la moyenne.
- **CMUP après chaque entrée** : nouvelle moyenne à chaque livraison ; sorties connues tout de suite.
- **PEPS** : les lots les plus anciens sortent d'abord.
- Quand les prix **montent**, PEPS donne des sorties plus faibles et un résultat plus élevé que le CMUP.
- **Coût d'achat** = prix d'achat + frais directs + frais indirects d'approvisionnement.
- **Permanence des méthodes** : on ne change pas de méthode d'une période à l'autre.
`,
    qcm: [
      { q: "L'inventaire permanent permet de connaître les stocks :", choix: ["Une fois par an", "À tout moment", "Seulement en quantité", "Après la vente"], bonne: 1, explication: "Chaque mouvement est enregistré dès qu'il a lieu." },
      { q: "SI 200 kg à 10 DH, entrée 300 kg à 12 DH. Le CMUP de fin de période est :", choix: ["11,00 DH", "10,80 DH", "11,20 DH", "12,00 DH"], bonne: 2, explication: "(2 000 + 3 600) / 500 = 11,20 DH." },
      { q: "Avec ces données, une sortie de 400 kg vaut :", choix: ["4 480 DH", "4 400 DH", "4 000 DH", "4 800 DH"], bonne: 0, explication: "400 × 11,20 = 4 480 DH." },
      { q: "Avec les mêmes données, la sortie de 400 kg par PEPS vaut :", choix: ["4 480 DH", "4 400 DH", "4 600 DH", "4 000 DH"], bonne: 1, explication: "200 × 10 + 200 × 12 = 4 400 DH." },
      { q: "PEPS signifie que l'on sort d'abord :", choix: ["Les lots les plus récents", "Les lots les moins chers", "Un mélange de tous les lots", "Les lots les plus anciens"], bonne: 3, explication: "Premier entré, premier sorti." },
      { q: "Les entrées de produits finis sont évaluées :", choix: ["Au prix de vente", "Au coût d'achat", "Au coût de production", "Au coût de revient"], bonne: 2, explication: "Les produits entrent en magasin avant d'être distribués." },
      { q: "« Avec cumul du stock initial » signifie que :", choix: ["Le stock initial est ignoré", "Le stock initial entre dans le calcul du CMUP", "Le stock final est nul", "On utilise PEPS"], bonne: 1, explication: "Il figure au numérateur et au dénominateur." },
      { q: "Les prix d'achat augmentent. Le stock final le plus élevé est obtenu avec :", choix: ["PEPS", "Le CMUP de fin de période", "Le CMUP après chaque entrée", "Toutes les méthodes à égalité"], bonne: 0, explication: "Le stock est évalué aux derniers prix, les plus hauts." },
      { q: "Prix d'achat 50 000, transport 2 000, section Approvisionnement 3 000, pour 1 000 kg. Le coût d'achat unitaire est :", choix: ["50 DH", "52 DH", "53 DH", "55 DH"], bonne: 3, explication: "55 000 / 1 000 = 55 DH." },
      { q: "SI 100, entrées 900, sorties 850. Le stock final théorique est :", choix: ["50", "150", "1 750", "250"], bonne: 1, explication: "100 + 900 − 850 = 150 unités." },
      { q: "L'avantage du CMUP après chaque entrée est :", choix: ["Un seul calcul par mois", "L'absence de fiche de stock", "La connaissance immédiate de la valeur des sorties", "Un stock final nul"], bonne: 2, explication: "Il n'est pas nécessaire d'attendre la fin de la période." },
      { q: "Garder la même méthode d'évaluation chaque année respecte :", choix: ["Le principe de prudence", "La permanence des méthodes", "Le coût historique", "La clarté"], bonne: 1, explication: "Elle rend les résultats comparables dans le temps." },
    ],
  },

  "les-charges-indirectes-et-les-sections-analytiques": {
    cours: md`
## Introduction

Le bois d'un coffret est facile à compter. Mais quelle part du loyer, de l'électricité et du salaire du directeur faut-il lui attribuer ? CÈDRE D'AZROU doit répartir **270 000 DH** de charges indirectes entre ses deux produits. Un partage moitié-moitié serait arbitraire. La méthode des **sections analytiques** propose un partage raisonné.

> Une **section analytique** (ou centre d'analyse) est une division de l'entreprise dans laquelle on regroupe les charges indirectes avant de les imputer aux coûts.

Le cadre de référence du national demande la répartition primaire, la répartition secondaire avec prestations réciproques entre deux sections auxiliaires, et le calcul du coût des unités d'œuvre.

## I. Les sections de l'entreprise

| Type | Rôle | Exemples |
|---|---|---|
| **Auxiliaires** | Travaillent pour les autres sections | Administration, Entretien, Énergie |
| **Principales** | Participent directement au cycle : acheter, produire, vendre | Approvisionnement, Découpe, Finition, Distribution |

CÈDRE D'AZROU a deux sections auxiliaires (Administration, Entretien) et quatre sections principales (Approvisionnement, Atelier Découpe, Atelier Finition, Distribution).

La méthode suit quatre étapes : répartition primaire, répartition secondaire, coût des unités d'œuvre, imputation.

## II. La répartition primaire

On distribue chaque charge indirecte, connue par nature, entre **toutes** les sections, à l'aide de **clés de répartition**.

| Charge | Clé possible |
|---|---|
| Loyer | Surface occupée (m²) |
| Électricité | Relevé des compteurs, puissance des machines |
| Salaires | Effectif ou temps passé |
| Assurance du matériel | Valeur du matériel |

**Exemple.** Le loyer trimestriel est de 30 000 DH pour 1 000 m². La Découpe occupe 350 m² : elle reçoit $30\,000 \times \frac{350}{1\,000} = 10\,500$ DH.

Après cette étape, on obtient les totaux primaires de CÈDRE D'AZROU :

| | Admin. | Entretien | Approv. | Découpe | Finition | Distrib. | Total |
|---|---|---|---|---|---|---|---|
| **Totaux primaires** | 46 000 | 30 000 | 21 000 | 89 000 | 55 500 | 28 500 | **270 000** |

## III. La répartition secondaire

Les sections auxiliaires n'existent que pour servir les autres. On vide donc leur contenu dans les sections principales, selon les services rendus.

| Clés | Admin. | Entretien | Approv. | Découpe | Finition | Distrib. |
|---|---|---|---|---|---|---|
| Administration | – | 20 % | 10 % | 30 % | 25 % | 15 % |
| Entretien | 10 % | – | 10 % | 40 % | 30 % | 10 % |

### Le problème des prestations réciproques

L'Administration travaille pour l'Entretien, et l'Entretien travaille pour l'Administration. Pour répartir l'une, il faut connaître l'autre. On résout ce cercle avec un système de deux équations.

Soit $A$ le total de l'Administration et $E$ celui de l'Entretien, **après** échange des services :

$$\begin{cases} A = 46\,000 + 0{,}10\,E \\ E = 30\,000 + 0{,}20\,A \end{cases}$$

On remplace $E$ dans la première équation :

$$A = 46\,000 + 0{,}10\,(30\,000 + 0{,}20\,A) = 49\,000 + 0{,}02\,A$$

$$0{,}98\,A = 49\,000 \quad\Rightarrow\quad A = 50\,000 \text{ DH}$$

$$E = 30\,000 + 0{,}20 \times 50\,000 = 40\,000 \text{ DH}$$

> **Le piège** : $A$ et $E$ sont des totaux **à répartir**, pas de nouveaux coûts. Leur somme (90 000) dépasse les 76 000 DH de départ parce que les services échangés sont comptés des deux côtés. Tout s'annule dans le tableau.

### Le tableau complet

| | Admin. | Entretien | Approv. | Découpe | Finition | Distrib. | Total |
|---|---|---|---|---|---|---|---|
| Totaux primaires | 46 000 | 30 000 | 21 000 | 89 000 | 55 500 | 28 500 | 270 000 |
| Administration | − 50 000 | 10 000 | 5 000 | 15 000 | 12 500 | 7 500 | 0 |
| Entretien | 4 000 | − 40 000 | 4 000 | 16 000 | 12 000 | 4 000 | 0 |
| **Totaux secondaires** | **0** | **0** | **30 000** | **120 000** | **80 000** | **40 000** | **270 000** |

Deux contrôles : les sections auxiliaires doivent tomber à **zéro**, et le total général ne change pas (270 000 DH avant et après).

## IV. L'unité d'œuvre et son coût

> L'**unité d'œuvre** (UO) est l'unité qui mesure l'activité d'une section. Elle sert à attribuer les charges de cette section aux produits.

Une bonne unité d'œuvre varie dans le même sens que les charges de la section : heure machine pour un atelier automatisé, heure de main-d'œuvre pour un atelier manuel, kg acheté pour l'approvisionnement.

$$\text{Coût de l'UO} = \frac{\text{Total secondaire de la section}}{\text{Nombre d'unités d'œuvre}}$$

Pour la Distribution, on utilise souvent une **assiette de frais** en valeur, par exemple « 100 DH de chiffre d'affaires ».

| | Approv. | Découpe | Finition | Distribution |
|---|---|---|---|---|
| Totaux secondaires | 30 000 | 120 000 | 80 000 | 40 000 |
| Nature de l'UO | kg acheté | Heure machine | Heure de MOD | 100 DH de ventes |
| Nombre d'UO | 10 000 | 4 000 | 3 200 | 8 000 |
| **Coût de l'UO** | **3** | **30** | **25** | **5** |

Le chiffre d'affaires est de 800 000 DH, d'où $800\,000 / 100 = 8\,000$ unités d'œuvre en Distribution.

## V. L'imputation aux coûts

On multiplie le coût de l'unité d'œuvre par le nombre d'unités **consommées par chaque produit**.

| Section | Plateaux | Coffrets | Total |
|---|---|---|---|
| Découpe | 2 200 h × 30 = 66 000 | 1 800 h × 30 = 54 000 | 120 000 |
| Finition | 1 800 h × 25 = 45 000 | 1 400 h × 25 = 35 000 | 80 000 |

Les 120 000 DH de la Découpe sont ainsi répartis selon le temps de machine réellement utilisé. Si le coût de l'UO ne tombe pas juste, on l'arrondit : il apparaît alors une petite différence, les **frais résiduels**, que l'on retrouvera dans la concordance des résultats.

## VI. Les limites de la méthode

Le résultat dépend du choix des clés et des unités d'œuvre. Répartir le salaire du directeur « à 30 % » pour la Découpe reste une convention. Deux comptables sérieux peuvent obtenir deux coûts un peu différents pour le même coffret : le coût complet est une estimation raisonnée, pas une vérité absolue.

## VII. Comprendre l'échange entre deux sections

Le système d'équations fait peur, mais il décrit une situation très concrète. L'équipe d'entretien répare la climatisation des bureaux de l'administration. L'administration, de son côté, prépare les fiches de paie de l'équipe d'entretien. Chacune travaille donc un peu pour l'autre.

Que se passerait-il si l'on ignorait cet échange ? On répartirait 46 000 DH d'Administration et 30 000 DH d'Entretien uniquement vers les sections principales. Le total serait le même, mais le partage serait faussé : les ateliers qui utilisent beaucoup l'Entretien ne supporteraient pas la part de paie, de direction et de bureaux que l'Entretien a lui-même consommée.

### Vérifier la solution en dix secondes

Remplacez les valeurs trouvées dans les **deux** équations de départ :

- $46\,000 + 10\% \times 40\,000 = 50\,000$ : la première est vérifiée ;
- $30\,000 + 20\% \times 50\,000 = 40\,000$ : la seconde aussi.

Si une seule des deux est fausse, l'erreur vient presque toujours d'une clé lue dans le mauvais sens. Relisez la ligne : « Administration : 20 % vers Entretien » signifie que l'**Entretien reçoit** 20 % de l'Administration. Ce pourcentage se place donc dans l'équation de $E$.

## VIII. Un exemple avec arrondi

Les chiffres d'un sujet ne tombent pas toujours juste. Supposons une section Emballage de 25 000 DH pour 3 600 cartons.

$$\text{Coût de l'UO} = \frac{25\,000}{3\,600} = 6{,}9444\ldots \approx 6{,}94 \text{ DH}$$

Le produit A utilise 2 100 cartons, le produit B 1 500. On impute 14 574 DH à A et 10 410 DH à B, soit 24 984 DH au total. Il reste 16 DH qui ne sont affectés à aucun produit. Ce n'est pas une faute : on les signale comme **frais résiduels**. En revanche, arrondir à 7 DH imputerait 25 200 DH, soit 200 DH de trop. Gardez toujours deux décimales, sauf consigne contraire.

## IX. Lire et commenter le tableau

Une fois rempli, le tableau de répartition donne des informations utiles au dirigeant.

- **Où sont les charges ?** Chez CÈDRE D'AZROU, la Découpe concentre 120 000 DH sur 270 000 DH, soit 44 % des charges indirectes. C'est là qu'une économie aurait le plus d'effet.
- **L'activité est-elle suffisante ?** Si la Découpe ne tournait que 3 000 heures au lieu de 4 000 pour les mêmes charges, l'heure coûterait 40 DH au lieu de 30 DH. Une machine peu utilisée rend chaque produit plus cher.
- **Une section est-elle trop coûteuse ?** Si une société extérieure propose l'entretien pour 32 000 DH, on peut comparer cette offre aux 40 000 DH de la section, en tenant compte des charges qui resteraient malgré tout.

### Les erreurs qui reviennent dans les copies

1. Répartir le total **primaire** (46 000) au lieu du montant calculé (50 000).
2. Oublier les signes négatifs dans les colonnes des sections auxiliaires.
3. Prendre les quantités **vendues** comme unités d'œuvre d'un atelier de production.
4. Diviser le nombre d'unités d'œuvre par le total de la section, au lieu de l'inverse.

## X. Trois questions que posent les élèves

**Que faire si une seule section auxiliaire travaille pour l'autre ?** Il n'y a pas de réciprocité, donc pas de système à résoudre. On répartit d'abord la section qui ne reçoit rien, puis la seconde, une fois augmentée de ce qu'elle a reçu. Par exemple, si l'Administration sert l'Entretien sans rien en recevoir, on commence par vider l'Administration.

**Que faire avec trois sections auxiliaires ?** Le cadre de référence du national limite les prestations réciproques à deux sections. Si une troisième existe, elle se répartit simplement, sans équation.

**Peut-on calculer le coût d'une section auxiliaire ?** Oui, l'entreprise peut vouloir connaître le coût d'une heure d'entretien pour le comparer au tarif d'un prestataire. Mais dans l'exercice du Bac, les sections auxiliaires n'ont pas d'unité d'œuvre, puisque leur total final est nul.

Une dernière remarque de méthode : présentez toujours le système d'équations **avant** le tableau, avec une phrase qui définit les deux inconnues. Un tableau exact sans justification perd une partie des points, car le raisonnement algébrique est explicitement évalué.
`,
    exercices: md`
### Exercice 1 — La répartition primaire

Une usine de Tanger a cinq sections. Charges indirectes du mois : énergie 30 000 (10 %, 10 %, 10 %, 60 %, 10 %) ; personnel 120 000 (25 %, 15 %, 10 %, 35 %, 15 %) ; dotations 50 000 (10 %, 20 %, 10 %, 50 %, 10 %) ; loyer 24 000 selon la surface : 100, 100, 300, 500 et 200 m². L'ordre des sections est : Administration, Entretien, Approvisionnement, Atelier, Distribution.

Présentez le tableau de répartition primaire.

<details><summary>Voir le corrigé</summary>

Loyer : $24\,000 / 1\,200 = 20$ DH par m².

| Charges | Total | Admin. | Entretien | Approv. | Atelier | Distrib. |
|---|---|---|---|---|---|---|
| Énergie | 30 000 | 3 000 | 3 000 | 3 000 | 18 000 | 3 000 |
| Personnel | 120 000 | 30 000 | 18 000 | 12 000 | 42 000 | 18 000 |
| Dotations | 50 000 | 5 000 | 10 000 | 5 000 | 25 000 | 5 000 |
| Loyer | 24 000 | 2 000 | 2 000 | 6 000 | 10 000 | 4 000 |
| **Totaux primaires** | **224 000** | **40 000** | **33 000** | **26 000** | **95 000** | **30 000** |

</details>

### Exercice 2 — Les prestations réciproques

Totaux primaires : Administration 25 000 DH, Entretien 22 000 DH. L'Entretien fournit 20 % de son activité à l'Administration, qui lui fournit 10 % de la sienne. Calculez les montants à répartir.

<details><summary>Voir le corrigé</summary>

$$\begin{cases} A = 25\,000 + 0{,}20\,E \\ E = 22\,000 + 0{,}10\,A \end{cases}$$

$A = 25\,000 + 0{,}20\,(22\,000 + 0{,}10\,A) = 29\,400 + 0{,}02\,A$, donc $A = \frac{29\,400}{0{,}98} = 30\,000$ DH et $E = 22\,000 + 3\,000 = 25\,000$ DH.

Vérification : $25\,000 + 0{,}20 \times 25\,000 = 30\,000$.

</details>

### Exercice 3 — Le tableau complet

La société TÔLERIE-NOUACEUR communique :

| | Admin. | Entretien | Approv. | Atelier | Distrib. |
|---|---|---|---|---|---|
| Totaux primaires | 51 000 | 39 000 | 19 500 | 73 500 | 21 000 |
| Administration | – | 10 % | 20 % | 40 % | 30 % |
| Entretien | 20 % | – | 10 % | 50 % | 20 % |
| Unité d'œuvre | | | kg acheté | Heure de MOD | Unité vendue |
| Nombre d'UO | | | 12 000 | 4 800 | 9 600 |

Terminez le tableau jusqu'au coût des unités d'œuvre.

<details><summary>Voir le corrigé</summary>

$A = 51\,000 + 0{,}20\,E$ et $E = 39\,000 + 0{,}10\,A$. D'où $0{,}98\,A = 58\,800$, $A = 60\,000$ DH et $E = 45\,000$ DH.

| | Admin. | Entretien | Approv. | Atelier | Distrib. |
|---|---|---|---|---|---|
| Totaux primaires | 51 000 | 39 000 | 19 500 | 73 500 | 21 000 |
| Administration | − 60 000 | 6 000 | 12 000 | 24 000 | 18 000 |
| Entretien | 9 000 | − 45 000 | 4 500 | 22 500 | 9 000 |
| **Totaux secondaires** | **0** | **0** | **36 000** | **120 000** | **48 000** |
| Nombre d'UO | | | 12 000 | 4 800 | 9 600 |
| **Coût de l'UO** | | | **3** | **25** | **5** |

Contrôle : $36\,000 + 120\,000 + 48\,000 = 204\,000$ DH, comme la somme des totaux primaires.

</details>

### Exercice 4 — Imputer les charges

Dans la même société, le produit X a utilisé 7 000 kg, 3 000 heures et 5 500 unités vendues. Le reste concerne le produit Y. Calculez les charges indirectes de chaque produit.

<details><summary>Voir le corrigé</summary>

| Section | X | Y | Total |
|---|---|---|---|
| Approvisionnement | 7 000 × 3 = 21 000 | 5 000 × 3 = 15 000 | 36 000 |
| Atelier | 3 000 × 25 = 75 000 | 1 800 × 25 = 45 000 | 120 000 |
| Distribution | 5 500 × 5 = 27 500 | 4 100 × 5 = 20 500 | 48 000 |
| **Total** | **123 500** | **80 500** | **204 000** |

</details>

### Exercice 5 — Retrouver les clés

On sait que : total primaire de l'Administration 32 000 DH, montant réparti 36 000 DH ; total primaire de l'Entretien 16 400 DH, montant réparti 20 000 DH.

Quel pourcentage de son activité chaque section fournit-elle à l'autre ?

<details><summary>Voir le corrigé</summary>

- L'Administration a reçu $36\,000 - 32\,000 = 4\,000$ DH de l'Entretien, soit $\frac{4\,000}{20\,000} = 20\ \%$ de l'activité de l'Entretien.
- L'Entretien a reçu $20\,000 - 16\,400 = 3\,600$ DH de l'Administration, soit $\frac{3\,600}{36\,000} = 10\ \%$ de l'activité de l'Administration.

Le pourcentage se calcule sur le montant **réparti**, et non sur le total primaire.

</details>

### Exercice 6 — Choisir une unité d'œuvre

Le responsable d'un atelier très automatisé de Bouskoura impute ses charges (180 000 DH) selon les heures de main-d'œuvre. Le produit P utilise 600 heures d'ouvrier et 500 heures machine ; le produit Q, 300 heures d'ouvrier et 2 500 heures machine.

1. Calculez les charges imputées avec chaque unité d'œuvre.
2. Laquelle choisir ? Quel est le risque d'un mauvais choix ?

<details><summary>Voir le corrigé</summary>

1. **Heures de main-d'œuvre** : $180\,000 / 900 = 200$ DH. P : 120 000 DH ; Q : 60 000 DH. **Heures machine** : $180\,000 / 3\,000 = 60$ DH. P : 30 000 DH ; Q : 150 000 DH.

2. L'atelier est automatisé : ses charges (amortissement, énergie, maintenance) dépendent du temps de **machine**. Il faut choisir l'heure machine. Avec l'heure d'ouvrier, P paraît très coûteux alors que Q, qui use les machines, paraît bon marché. L'entreprise risque de fixer un prix trop bas pour Q et d'abandonner P à tort.

</details>
`,
    resume: md`
## L'essentiel — Les sections analytiques

- **Section** : division de l'entreprise où l'on regroupe les charges indirectes.
- **Auxiliaires** (administration, entretien) : au service des autres ; **principales** : approvisionnement, production, distribution.
- **Répartition primaire** : chaque charge est partagée entre toutes les sections avec des clés.
- **Répartition secondaire** : on vide les sections auxiliaires dans les sections principales.
- **Prestations réciproques** : système de deux équations à deux inconnues.
- $A$ = primaire A + part reçue de E ; $E$ = primaire E + part reçue de A.
- **Contrôles** : sections auxiliaires à zéro ; total général inchangé.
- **Unité d'œuvre** : mesure l'activité (heure machine, heure de MOD, kg acheté).
- **Coût de l'UO** = total secondaire / nombre d'unités d'œuvre.
- **Imputation** = coût de l'UO × nombre d'unités consommées par le produit.
`,
    qcm: [
      { q: "Une section auxiliaire :", choix: ["Vend les produits", "Travaille pour les autres sections", "N'a aucune charge", "Reçoit toujours une unité d'œuvre"], bonne: 1, explication: "Administration et Entretien en sont les exemples classiques." },
      { q: "La répartition primaire partage les charges :", choix: ["Entre les produits", "Entre les sections principales seulement", "Entre les clients", "Entre toutes les sections"], bonne: 3, explication: "Les sections auxiliaires reçoivent aussi leur part." },
      { q: "Après la répartition secondaire, le total des sections auxiliaires est :", choix: ["Nul", "Doublé", "Inchangé", "Égal au total général"], bonne: 0, explication: "Leur contenu a été transféré aux sections principales." },
      { q: "A = 19 000 + 0,10 E ; E = 28 000 + 0,20 A. A vaut environ :", choix: ["19 000,00 DH", "21 800,00 DH", "22 244,90 DH", "24 600,00 DH"], bonne: 2, explication: "0,98 A = 21 800, donc A = 22 244,90 DH." },
      { q: "La clé la plus logique pour répartir un loyer est :", choix: ["Le chiffre d'affaires", "La surface occupée", "Le nombre de clients", "Le poids acheté"], bonne: 1, explication: "On paie un loyer pour de l'espace." },
      { q: "Une section de 84 000 DH pour 3 500 heures machine. Le coût de l'UO est :", choix: ["24 DH", "42 DH", "28 DH", "0,04 DH"], bonne: 0, explication: "84 000 / 3 500 = 24 DH." },
      { q: "Chiffre d'affaires 600 000 DH, UO « 100 DH de ventes ». Le nombre d'UO est :", choix: ["600 000", "60 000", "6 000", "100"], bonne: 2, explication: "600 000 / 100 = 6 000." },
      { q: "Section Distribution : 30 000 DH pour 6 000 UO. Un produit vendu pour 200 000 DH reçoit :", choix: ["5 000 DH", "15 000 DH", "30 000 DH", "10 000 DH"], bonne: 3, explication: "2 000 UO × 5 DH = 10 000 DH." },
      { q: "Pour un atelier automatisé, on choisit de préférence :", choix: ["L'heure de main-d'œuvre", "L'heure machine", "Le nombre de clients", "Le mètre carré"], bonne: 1, explication: "Les charges de l'atelier dépendent du temps de fonctionnement des machines." },
      { q: "Le total général avant et après la répartition secondaire :", choix: ["Est identique", "Augmente", "Diminue", "Devient nul"], bonne: 0, explication: "On déplace des charges, on n'en crée pas." },
      { q: "Les prestations sont réciproques lorsque :", choix: ["Une section travaille pour l'extérieur", "Deux sections principales échangent des produits", "Deux sections auxiliaires se rendent des services", "Les clés sont égales"], bonne: 2, explication: "Chacune fournit une partie de son activité à l'autre." },
      { q: "Imputer une charge indirecte, c'est :", choix: ["La payer", "L'attribuer à un coût au moyen de l'unité d'œuvre", "L'écarter des coûts", "L'enregistrer en classe 6"], bonne: 1, explication: "Coût de l'UO × nombre d'unités consommées." },
    ],
  },
};
