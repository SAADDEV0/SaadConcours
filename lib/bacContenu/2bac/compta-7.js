// Comptabilité & Mathématiques financières — 2ème Bac SGC (comptabilité analytique d'exploitation, 2/2).
// Suite du cas CÈDRE D'AZROU commencé dans compta-6.js.
const md = String.raw;

export default {
  "les-couts-complets-et-le-resultat-analytique": {
    cours: md`
## Introduction

Les pièces du puzzle sont prêtes : le coût d'achat du bois, son CMUP et le coût des unités d'œuvre. Il reste à les assembler pour répondre au gérant de CÈDRE D'AZROU : **combien coûte un plateau, combien coûte un coffret, et lequel rapporte le plus ?**

> Un **coût complet** est un coût qui contient toutes les charges, directes et indirectes, supportées par un produit jusqu'au stade considéré.

C'est l'exercice central de la comptabilité analytique au national SGC. Les questions s'enchaînent : une erreur au début se retrouve à la fin. La présentation en tableaux est donc importante, car le correcteur suit votre raisonnement ligne par ligne.

## I. Les données de CÈDRE D'AZROU

Données du 1er trimestre 2025 :

- **Bois** : CMUP 23,20 DH par kg ; consommation : 5 500 kg pour les plateaux, 4 000 kg pour les coffrets.
- **Main-d'œuvre directe** : 1 800 heures pour les plateaux et 1 400 heures pour les coffrets, à 30 DH.
- **Atelier Découpe** : 30 DH par heure machine ; 2 200 h pour les plateaux, 1 800 h pour les coffrets.
- **Atelier Finition** : 25 DH par heure de MOD.
- **Production** : 4 000 plateaux et 2 500 coffrets.
- **Stocks initiaux** : 500 plateaux pour 36 125 DH ; aucun coffret.
- **Ventes** : 4 200 plateaux à 100 DH ; 2 375 coffrets à 160 DH.
- **Distribution** : 2 DH de frais directs par article vendu ; section Distribution : 5 DH par tranche de 100 DH de ventes.

## II. Le coût de production

$$\text{Coût de production} = \text{Matières consommées} + \text{MOD} + \text{Charges indirectes de production}$$

| Éléments | Plateaux : Q | CU | Montant | Coffrets : Q | CU | Montant |
|---|---|---|---|---|---|---|
| Bois consommé | 5 500 | 23,20 | 127 600 | 4 000 | 23,20 | 92 800 |
| Main-d'œuvre directe | 1 800 | 30,00 | 54 000 | 1 400 | 30,00 | 42 000 |
| Atelier Découpe | 2 200 | 30,00 | 66 000 | 1 800 | 30,00 | 54 000 |
| Atelier Finition | 1 800 | 25,00 | 45 000 | 1 400 | 25,00 | 35 000 |
| **Coût de production** | **4 000** | **73,15** | **292 600** | **2 500** | **89,52** | **223 800** |

La dernière ligne se divise par la quantité **produite** : $292\,600 / 4\,000 = 73{,}15$ DH.

## III. L'inventaire permanent des produits finis

Les 4 000 plateaux entrent en magasin au coût de production. Il y avait déjà 500 plateaux : on calcule un CMUP.

$$CMUP = \frac{36\,125 + 292\,600}{500 + 4\,000} = \frac{328\,725}{4\,500} = 73{,}05 \text{ DH}$$

| Plateaux | Q | CU | Montant | | Q | CU | Montant |
|---|---|---|---|---|---|---|---|
| Stock initial | 500 | 72,25 | 36 125 | Sorties (ventes) | 4 200 | 73,05 | 306 810 |
| Production | 4 000 | 73,15 | 292 600 | Stock final théorique | 300 | 73,05 | 21 915 |
| **Total** | **4 500** | **73,05** | **328 725** | **Total** | **4 500** | **73,05** | **328 725** |

Pour les coffrets, sans stock initial, le CMUP est le coût de production : 89,52 DH. Sorties : $2\,375 \times 89{,}52 = 212\,610$ DH ; stock final : $125 \times 89{,}52 = 11\,190$ DH.

## IV. Le coût de revient

$$\text{Coût de revient} = \text{Coût de production des produits vendus} + \text{Frais de distribution}$$

| Éléments | Plateaux : Q | CU | Montant | Coffrets : Q | CU | Montant |
|---|---|---|---|---|---|---|
| Produits vendus | 4 200 | 73,05 | 306 810 | 2 375 | 89,52 | 212 610 |
| Frais directs | 4 200 | 2,00 | 8 400 | 2 375 | 2,00 | 4 750 |
| Section Distribution | 4 200 | 5,00 | 21 000 | 3 800 | 5,00 | 19 000 |
| **Coût de revient** | **4 200** | **80,05** | **336 210** | **2 375** | **99,52** | **236 360** |

Attention à la ligne « Section Distribution » : l'unité d'œuvre est « 100 DH de ventes ». Pour les coffrets, $380\,000 / 100 = 3\,800$ unités d'œuvre, et non 2 375.

## V. Le résultat analytique

$$\text{Résultat analytique} = \text{Chiffre d'affaires} - \text{Coût de revient}$$

| Éléments | Plateaux : Q | PU | Montant | Coffrets : Q | PU | Montant |
|---|---|---|---|---|---|---|
| Chiffre d'affaires | 4 200 | 100,00 | 420 000 | 2 375 | 160,00 | 380 000 |
| − Coût de revient | 4 200 | 80,05 | 336 210 | 2 375 | 99,52 | 236 360 |
| **Résultat analytique** | **4 200** | **19,95** | **83 790** | **2 375** | **60,48** | **143 640** |

Résultat analytique global : $83\,790 + 143\,640 = 227\,430$ DH.

### Le taux de marge : comparer deux produits

$$\text{Taux de résultat} = \frac{\text{Résultat analytique}}{\text{Chiffre d'affaires}} \times 100$$

- Plateaux : $83\,790 / 420\,000 = 19{,}95\ \%$.
- Coffrets : $143\,640 / 380\,000 = 37{,}80\ \%$.

**Commentaire.** Les plateaux se vendent plus, mais chaque 100 DH de coffrets vendus rapporte presque deux fois plus que 100 DH de plateaux. L'entreprise a intérêt à développer les coffrets, si le marché peut en absorber davantage.

## VI. Le coût d'une commande

Certaines entreprises travaillent **sur commande** : imprimeur, menuisier, constructeur. Il n'y a ni production en série ni stock de produits finis. Le coût est calculé directement pour la commande.

**Exemple.** Un hôtel de Marrakech commande 20 portes sculptées à CÈDRE D'AZROU : 850 kg de bois à 32 DH ; fournitures 2 300 DH ; 120 heures de MOD à 35 DH ; atelier 45 DH par heure de MOD ; frais de livraison 1 400 DH.

| Éléments | Quantité | CU | Montant |
|---|---|---|---|
| Bois | 850 | 32 | 27 200 |
| Fournitures | | | 2 300 |
| MOD | 120 | 35 | 4 200 |
| Atelier | 120 | 45 | 5 400 |
| **Coût de production** | | | **39 100** |
| Livraison | | | 1 400 |
| **Coût de revient** | | | **40 500** |

Avec un prix de 50 000 DH, la commande rapporte 9 500 DH, soit 19 % du prix.

## VII. Les erreurs qui coûtent des points

1. Diviser le coût de production par les quantités **vendues**.
2. Mettre dans le coût de production les matières **achetées** au lieu des matières consommées.
3. Oublier le stock initial de produits finis avant de calculer le coût de revient.
4. Se tromper d'unité d'œuvre pour la distribution.
5. Conclure sans phrase : un tableau juste, sans commentaire, ne répond pas à la question « Commentez ».

## VIII. Lire la structure d'un coût

Un coût total ne dit pas où agir. En calculant la part de chaque élément, on repère les postes importants.

| Élément | Plateaux | Part | Coffrets | Part |
|---|---|---|---|---|
| Bois | 127 600 | 43,6 % | 92 800 | 41,5 % |
| Main-d'œuvre directe | 54 000 | 18,5 % | 42 000 | 18,8 % |
| Atelier Découpe | 66 000 | 22,6 % | 54 000 | 24,1 % |
| Atelier Finition | 45 000 | 15,4 % | 35 000 | 15,6 % |

Le bois représente plus de quatre dirhams sur dix. Une hausse de 10 % de son prix augmenterait le coût d'un plateau d'environ 3,20 DH ($127\,600 \times 10\% / 4\,000$). Le bénéfice unitaire de 19,95 DH tomberait à moins de 17 DH. Négocier avec le fournisseur ou réduire les chutes est donc plus efficace que de chercher à gagner quelques minutes en Finition.

## IX. L'ordre de travail, du sujet au résultat

Un sujet de comptabilité analytique ressemble à une chaîne : chaque tableau fournit un chiffre au suivant.

1. **Répartition des charges indirectes** : elle donne le coût des unités d'œuvre.
2. **Coût d'achat** des matières : il utilise l'unité d'œuvre d'Approvisionnement.
3. **Inventaire permanent des matières** : il donne le CMUP des matières consommées.
4. **Coût de production** : il utilise ce CMUP et les unités d'œuvre des ateliers.
5. **Inventaire permanent des produits finis** : il donne le CMUP des produits vendus.
6. **Coût de revient** : il utilise ce CMUP et l'unité d'œuvre de Distribution.
7. **Résultat analytique** : il compare le coût de revient au chiffre d'affaires.

Souvent, le sujet fournit certains résultats intermédiaires pour éviter qu'une erreur bloque toute la suite. Lisez donc l'ensemble des documents avant de commencer. Un coût donné dans la question 3 permet de vérifier votre réponse à la question 2.

## X. Bien rédiger le commentaire

La question « Commentez le résultat » vaut des points faciles, à condition de respecter trois temps :

- **Constater** : « Le plateau dégage un résultat analytique de 83 790 DH, soit 19,95 DH par unité. »
- **Expliquer** : « Le prix de vente de 100 DH couvre largement le coût de revient de 80,05 DH. »
- **Proposer** : « L'entreprise peut améliorer ce résultat en négociant le prix du bois, qui pèse 43,6 % du coût de production. »

Évitez les phrases vides comme « le résultat est bon ». Un résultat n'est bon ou mauvais que par comparaison : avec l'autre produit, avec le trimestre précédent ou avec l'objectif fixé.

Pensez enfin au vocabulaire. On parle de **bénéfice analytique** si le résultat est positif et de **perte analytique** s'il est négatif. Une perte ne signifie pas que la trésorerie est vide : une partie des charges, comme l'amortissement, n'est pas payée.

## XI. Trois questions que posent les élèves

**Pourquoi le coût unitaire en stock (73,05 DH) diffère-t-il du coût de production (73,15 DH) ?** Parce que les 500 plateaux du stock initial avaient coûté un peu moins cher : 72,25 DH. La moyenne pondérée se place entre les deux. Le coût de production décrit la fabrication du trimestre ; le CMUP décrit ce qu'il y a dans le magasin.

**Que faire des produits non terminés à la fin de la période ?** Ce sont les produits en cours. Le cadre de référence du national écarte leur évaluation : dans les sujets, toute la production lancée est terminée.

**Peut-on vendre au-dessous du coût de revient ?** Oui, pour écouler un stock ancien ou pour entrer sur un marché, mais seulement pendant un temps limité. À long terme, le prix doit couvrir toutes les charges, y compris celles de l'administration.

Retenez enfin que le résultat dépend du **volume** produit. Si CÈDRE D'AZROU fabriquait deux fois moins de plateaux avec le même loyer et les mêmes machines, chaque plateau supporterait une part plus lourde de charges fixes. Son coût augmenterait, sans que personne ait travaillé moins bien. Avant de comparer deux trimestres, vérifiez donc les quantités produites.
`,
    exercices: md`
### Exercice 1 — Le coût de production

Un atelier de Fès a fabriqué 2 000 chaises : 3 000 kg de bois à 14 DH ; 800 heures de MOD à 28 DH ; section Atelier 19,50 DH par heure de MOD. Présentez le coût de production total et unitaire.

<details><summary>Voir le corrigé</summary>

| Éléments | Quantité | CU | Montant |
|---|---|---|---|
| Bois | 3 000 | 14,00 | 42 000 |
| MOD | 800 | 28,00 | 22 400 |
| Atelier | 800 | 19,50 | 15 600 |
| **Coût de production** | **2 000** | **40,00** | **80 000** |

</details>

### Exercice 2 — L'inventaire permanent des chaises

Stock initial : 400 chaises pour 16 480 DH. Production : 2 000 chaises (exercice 1). Ventes : 2 100 chaises. Présentez l'inventaire permanent au CMUP de fin de période.

<details><summary>Voir le corrigé</summary>

$CMUP = \frac{16\,480 + 80\,000}{2\,400} = 40{,}20$ DH.

| | Q | CU | Montant | | Q | CU | Montant |
|---|---|---|---|---|---|---|---|
| Stock initial | 400 | 41,20 | 16 480 | Sorties | 2 100 | 40,20 | 84 420 |
| Production | 2 000 | 40,00 | 80 000 | Stock final | 300 | 40,20 | 12 060 |
| **Total** | **2 400** | **40,20** | **96 480** | **Total** | **2 400** | **40,20** | **96 480** |

</details>

### Exercice 3 — Coût de revient et résultat

Les 2 100 chaises sont vendues 58 DH l'unité. Frais directs de distribution : 3 DH par chaise. Section Distribution : 6 DH pour 100 DH de ventes. Calculez le coût de revient, le résultat analytique et le taux de résultat.

<details><summary>Voir le corrigé</summary>

Chiffre d'affaires : $2\,100 \times 58 = 121\,800$ DH, soit 1 218 unités d'œuvre.

| Éléments | Quantité | CU | Montant |
|---|---|---|---|
| Chaises vendues | 2 100 | 40,20 | 84 420 |
| Frais directs | 2 100 | 3,00 | 6 300 |
| Section Distribution | 1 218 | 6,00 | 7 308 |
| **Coût de revient** | **2 100** | **46,68** | **98 028** |
| Chiffre d'affaires | 2 100 | 58,00 | 121 800 |
| **Résultat analytique** | **2 100** | **11,32** | **23 772** |

Taux de résultat : $23\,772 / 121\,800 \approx 19{,}5\ \%$ du chiffre d'affaires.

</details>

### Exercice 4 — Fixer le prix d'une commande

Pour la commande des 20 portes du cours (coût de revient 40 500 DH), le gérant veut un résultat égal à 25 % du **prix de vente**.

1. Quel prix proposer ?
2. Même question avec un résultat égal à 25 % du **coût de revient**.

<details><summary>Voir le corrigé</summary>

1. $P - 40\,500 = 0{,}25\,P$, donc $0{,}75\,P = 40\,500$ et $P = 54\,000$ DH.
2. $P = 40\,500 \times 1{,}25 = 50\,625$ DH.

Lisez bien la base du pourcentage : la différence dépasse 3 000 DH.

</details>

### Exercice 5 — Faut-il abandonner un produit ?

Une entreprise vend 900 unités du produit B à 110 DH. Son coût de revient est de 104 400 DH, dont 22 000 DH de charges communes (loyer, direction) qui resteraient à payer même sans B.

1. Calculez le résultat analytique de B, total et unitaire.
2. Le gérant veut arrêter B. Est-ce une bonne idée ?

<details><summary>Voir le corrigé</summary>

1. Chiffre d'affaires : 99 000 DH. Résultat : $99\,000 - 104\,400 = -5\,400$ DH, soit − 6 DH par unité.
2. Si B disparaît, l'entreprise perd 99 000 DH de ventes, mais n'économise que $104\,400 - 22\,000 = 82\,400$ DH. Le résultat global **baisserait** de $99\,000 - 82\,400 = 16\,600$ DH. À court terme, il vaut mieux garder B et agir sur son prix ou ses coûts. Le coût complet signale un problème, il ne suffit pas à décider.

</details>

### Exercice 6 — Type examen : le cas complet

La société SAVON-ARGAN (Essaouira) fabrique un seul savon. Données du trimestre :

- Huile : stock initial 1 000 kg pour 53 000 DH ; achats 4 000 kg à 50 DH ; section Approvisionnement 4 DH par kg acheté ; consommation 4 500 kg.
- MOD : 900 h à 30 DH. Section Fabrication : 6 DH par kg d'huile consommé. Section Conditionnement : 0,93 DH par savon produit.
- Production : 30 000 savons. Stock initial : 2 000 savons pour 20 000 DH.
- Ventes : 28 000 savons à 15 DH. Distribution : 1,25 DH par savon vendu.

Calculez tous les coûts (méthode du CMUP de fin de période), le résultat analytique total et unitaire, puis commentez.

<details><summary>Voir le corrigé</summary>

**Coût d'achat** : $4\,000 \times (50 + 4) = 216\,000$ DH. **CMUP de l'huile** : $\frac{53\,000 + 216\,000}{5\,000} = 53{,}80$ DH. Sorties : 242 100 DH ; stock final : 500 kg, 26 900 DH.

| Coût de production | Quantité | CU | Montant |
|---|---|---|---|
| Huile consommée | 4 500 | 53,80 | 242 100 |
| MOD | 900 | 30,00 | 27 000 |
| Section Fabrication | 4 500 | 6,00 | 27 000 |
| Section Conditionnement | 30 000 | 0,93 | 27 900 |
| **Total** | **30 000** | **10,80** | **324 000** |

**CMUP du savon** : $\frac{20\,000 + 324\,000}{32\,000} = 10{,}75$ DH. Sorties : $28\,000 \times 10{,}75 = 301\,000$ DH ; stock final : 4 000 savons, 43 000 DH.

| | Quantité | CU | Montant |
|---|---|---|---|
| Savons vendus | 28 000 | 10,75 | 301 000 |
| Distribution | 28 000 | 1,25 | 35 000 |
| **Coût de revient** | **28 000** | **12,00** | **336 000** |
| Chiffre d'affaires | 28 000 | 15,00 | 420 000 |
| **Résultat analytique** | **28 000** | **3,00** | **84 000** |

**Commentaire** : le savon est rentable, il laisse 20 % du chiffre d'affaires. L'huile représente environ 75 % du coût de production : c'est sur son prix d'achat et sur le gaspillage qu'il faut agir en priorité.

</details>
`,
    resume: md`
## L'essentiel — Coûts complets et résultat

- **Coût complet** : toutes les charges directes et indirectes, jusqu'au stade considéré.
- **Coût de production** = matières consommées + MOD + charges indirectes de production.
- Coût de production unitaire : on divise par la quantité **produite**.
- Les produits finis passent par l'**inventaire permanent** : CMUP avec le stock initial.
- **Coût de revient** = coût de production des produits **vendus** + frais de distribution.
- **Résultat analytique** = chiffre d'affaires − coût de revient.
- **Taux de résultat** = résultat analytique / chiffre d'affaires × 100 : il compare les produits.
- UO « 100 DH de ventes » : nombre d'UO = chiffre d'affaires / 100.
- **Commande** : coût calculé directement, sans stock de produits finis.
- Un résultat négatif n'impose pas d'abandonner le produit : certaines charges communes resteraient.
`,
    qcm: [
      { q: "Le coût de production unitaire se calcule en divisant par :", choix: ["Les quantités vendues", "Les quantités achetées", "Les quantités produites", "Le stock final"], bonne: 2, explication: "Il concerne tout ce qui a été fabriqué pendant la période." },
      { q: "Matières 40 000, MOD 15 000, atelier 25 000, distribution 8 000. Le coût de production est :", choix: ["80 000 DH", "88 000 DH", "55 000 DH", "65 000 DH"], bonne: 0, explication: "La distribution n'entre que dans le coût de revient." },
      { q: "SI 100 unités à 48 DH, production 400 unités à 53 DH. Le CMUP est :", choix: ["50,50 DH", "53,00 DH", "48,00 DH", "52,00 DH"], bonne: 3, explication: "(4 800 + 21 200) / 500 = 52 DH." },
      { q: "Le coût de revient comprend :", choix: ["Le coût de production des produits fabriqués", "Le coût de production des produits vendus et la distribution", "Le prix de vente", "Seulement les frais de distribution"], bonne: 1, explication: "On ne retient que les produits livrés aux clients." },
      { q: "CA 250 000 DH, coût de revient 210 000 DH. Le taux de résultat est :", choix: ["16 %", "19 %", "40 %", "84 %"], bonne: 0, explication: "40 000 / 250 000 = 16 %." },
      { q: "3 000 unités vendues à 80 DH. L'UO de distribution est « 100 DH de ventes ». Nombre d'UO :", choix: ["3 000", "240 000", "2 400", "240"], bonne: 2, explication: "240 000 / 100 = 2 400." },
      { q: "Dans une fabrication sur commande :", choix: ["On calcule un CMUP de produits finis", "Il n'y a pas de charges indirectes", "Le coût est identique pour tous les clients", "Le coût est calculé pour chaque commande"], bonne: 3, explication: "Chaque commande a ses propres matières et ses propres heures." },
      { q: "Coût de revient 60 000 DH, résultat souhaité 20 % du prix de vente. Prix à proposer :", choix: ["72 000 DH", "75 000 DH", "80 000 DH", "62 000 DH"], bonne: 1, explication: "60 000 / 0,80 = 75 000 DH." },
      { q: "Les produits finis entrent en magasin :", choix: ["Au coût de production", "Au coût de revient", "Au prix de vente", "Au coût d'achat"], bonne: 0, explication: "La distribution n'a pas encore eu lieu." },
      { q: "Un produit A rapporte 5 DH pour un prix de 50 DH, B rapporte 6 DH pour un prix de 100 DH. Le plus rentable en taux est :", choix: ["B", "Les deux à égalité", "A", "On ne peut pas savoir"], bonne: 2, explication: "A : 10 % ; B : 6 %." },
      { q: "Le résultat analytique global de l'entreprise est :", choix: ["La moyenne des résultats des produits", "La somme des résultats des produits", "Le résultat du meilleur produit", "Le chiffre d'affaires total"], bonne: 1, explication: "On additionne les bénéfices et les pertes de chaque produit." },
      { q: "Un produit a un résultat analytique négatif. Avant de l'abandonner, il faut vérifier :", choix: ["La couleur du produit", "Le capital social", "Le nombre d'associés", "Les charges communes qui resteraient à payer"], bonne: 3, explication: "Elles seraient reportées sur les autres produits." },
    ],
  },

  "dechets-sous-produits-et-differences-d-inventaire": {
    cours: md`
## Introduction

Une huilerie de Kalaat Sraghna presse des olives. Il en sort de l'huile, mais aussi des **grignons**, la pâte solide qui reste. Dans l'atelier de CÈDRE D'AZROU, la scie laisse des copeaux. Et quand le magasinier compte le bois, il trouve 20 kg de moins que prévu. Ces trois situations modifient les coûts. Il faut savoir les traiter.

> Un **déchet** est un résidu de matière issu de la fabrication. Un **sous-produit** est un produit secondaire obtenu en même temps que le produit principal et qui a une valeur de vente.

Le cadre de référence du national demande de tenir compte des déchets, des sous-produits et des différences d'inventaire. Il écarte en revanche l'évaluation des produits en cours.

## I. Les déchets

Reprenons les plateaux de CÈDRE D'AZROU : 5 500 kg de bois consommés, coût de production **292 600 DH** avant prise en compte des déchets. Supposons que 5 % du bois devienne des copeaux :

$$5\,500 \times 5\% = 275 \text{ kg}$$

### 1. Les déchets sans valeur

L'entreprise doit s'en débarrasser. Les frais d'évacuation **augmentent** le coût de production.

Avec un camion facturé 0,40 DH par kg : $275 \times 0{,}40 = 110$ DH.

$$\text{Coût de production} = 292\,600 + 110 = 292\,710 \text{ DH}$$

### 2. Les déchets vendables

Leur vente rapporte de l'argent. Le montant net **diminue** le coût de production.

Si un hammam achète les copeaux 2 DH le kg : $275 \times 2 = 550$ DH.

$$\text{Coût de production} = 292\,600 - 550 = 292\,050 \text{ DH}$$

On peut aussi ajouter ce montant au résultat analytique. Le sujet précise la solution attendue ; sans précision, on le déduit du coût de production.

### 3. Les déchets réutilisables

Ils servent de matière pour un autre produit. Leur valeur, fixée par convention, **diminue** le coût du premier produit et **augmente** celui du second.

Si les copeaux des plateaux servent à emballer les coffrets, à 1,20 DH le kg : $275 \times 1{,}20 = 330$ DH. Coût des plateaux : 292 270 DH. Les coffrets supportent 330 DH de plus.

| Type de déchet | Effet sur le coût du produit |
|---|---|
| Sans valeur | + frais d'évacuation |
| Vendable | − prix de vente (net des frais de vente) |
| Réutilisable | − valeur attribuée, reportée sur l'autre produit |

> Le poids compte aussi. Si l'on consomme 8 000 kg de matière et que 10 % partent en déchets, le produit fini ne pèse que 7 200 kg. C'est souvent la première question du sujet.

## II. Les sous-produits

Le sous-produit n'est pas l'objectif de la fabrication, mais il se vend. On ne connaît pas directement son coût, puisqu'il sort de la même opération que le produit principal. On le reconstitue **à l'envers**, à partir de son prix de vente.

$$\text{Coût du sous-produit} = \text{Prix de vente} - \text{Frais de distribution} - \text{Frais de traitement} - \text{Bénéfice estimé}$$

$$\text{Coût du produit principal} = \text{Coût total de production} - \text{Coût du sous-produit}$$

**Exemple : l'huilerie.**

- Coût total de la fabrication : 20 000 kg d'olives à 8 DH, soit 160 000 DH ; MOD 14 000 DH ; atelier 26 000 DH. Total : 200 000 DH.
- Production : 3 600 litres d'huile et 8 000 kg de grignons.
- Les grignons se vendent 1,50 DH le kg. Frais de distribution : 0,20 DH le kg. Bénéfice estimé : 10 % du prix de vente.

| Coût des grignons | Montant |
|---|---|
| Prix de vente (8 000 × 1,50) | 12 000 |
| − Frais de distribution (8 000 × 0,20) | − 1 600 |
| − Bénéfice estimé (10 %) | − 1 200 |
| **= Coût de production des grignons** | **9 200** |

$$\text{Coût de l'huile} = 200\,000 - 9\,200 = 190\,800 \text{ DH, soit } \frac{190\,800}{3\,600} = 53 \text{ DH par litre}$$

Sans cette correction, le litre d'huile serait compté 55,56 DH. L'entreprise fixerait un prix trop élevé.

### Déchet ou sous-produit ?

La limite dépend de la valeur et de l'activité. Un résidu que l'on vend de temps en temps pour une petite somme reste un déchet. S'il est vendu régulièrement, avec ses propres frais et parfois un traitement, c'est un sous-produit.

## III. Les différences d'inventaire

La fiche de stock donne un stock final **théorique**. Une fois par période, on compte réellement : c'est l'**inventaire physique**. Les deux quantités sont rarement égales.

$$\text{Différence d'inventaire} = \text{Stock réel} - \text{Stock théorique}$$

| Situation | Nom | Causes possibles |
|---|---|---|
| Stock réel < stock théorique | **Mali** (manquant) | Vol, casse, évaporation, bon de sortie oublié |
| Stock réel > stock théorique | **Boni** (excédent) | Erreur de pesée, sortie enregistrée deux fois |

La différence est évaluée au **CMUP** de la période.

**CÈDRE D'AZROU, au 31 mars 2025** :

| Article | Théorique | Réel | Écart | CMUP | Différence |
|---|---|---|---|---|---|
| Bois (kg) | 2 500 | 2 480 | − 20 | 23,20 | Mali de 464,00 |
| Plateaux | 300 | 302 | + 2 | 73,05 | Boni de 146,10 |
| Coffrets | 125 | 125 | 0 | 89,52 | – |

### Où inscrire la différence ?

Dans l'inventaire permanent, elle permet d'équilibrer le tableau :

- un **mali** se place avec les sorties : la marchandise est partie sans être enregistrée ;
- un **boni** se place avec les entrées.

| Bois | Q | CU | Montant | | Q | CU | Montant |
|---|---|---|---|---|---|---|---|
| Stock initial | 2 000 | 24,20 | 48 400 | Sorties | 9 500 | 23,20 | 220 400 |
| Entrées | 10 000 | 23,00 | 230 000 | Stock final **réel** | 2 480 | 23,20 | 57 536 |
| | | | | Mali d'inventaire | 20 | 23,20 | 464 |
| **Total** | **12 000** | **23,20** | **278 400** | **Total** | **12 000** | **23,20** | **278 400** |

Le stock final qui figure au bilan est toujours le stock **réel**. Les différences ne modifient pas les coûts déjà calculés. Elles interviennent plus tard, dans la concordance entre le résultat analytique et celui de la comptabilité générale.

## IV. Ce que les écarts disent au gérant

Vingt kg de bois sur 12 000, soit moins de 0,2 % : l'écart est négligeable. Mais un mali qui revient chaque mois sur le même article est un signal. Il faut vérifier les bons de sortie, l'accès au magasin et la balance. C'est l'un des intérêts de l'inventaire permanent : il ne se contente pas de calculer, il **alerte**.

## V. Combien coûte vraiment un déchet ?

Les 275 kg de copeaux de CÈDRE D'AZROU se vendent au mieux 550 DH. Mais l'entreprise les avait achetés au prix du bois : $275 \times 23{,}20 = 6\,380$ DH. La vraie perte n'est donc pas le transport vers la décharge, c'est la **matière** elle-même.

On mesure ce gaspillage avec le rendement de la matière :

$$\text{Rendement} = \frac{\text{Poids du produit fini}}{\text{Poids de matière consommée}} \times 100 = \frac{5\,225}{5\,500} \times 100 = 95\ \%$$

Si un meilleur réglage de la scie faisait passer les pertes de 5 % à 3 %, l'atelier économiserait 110 kg de bois, soit 2 552 DH par trimestre. C'est beaucoup plus que ce que rapporte la vente des copeaux. Réduire les déchets protège aussi l'environnement, un argument de plus en plus important pour les clients.

## VI. Un cas qui réunit les trois situations

Une conserverie d'Agadir traite 10 000 kg de poisson à 12 DH. Main-d'œuvre : 22 000 DH ; atelier : 38 000 DH. Coût total : 180 000 DH. Elle obtient 24 000 boîtes, mais aussi :

- 1 500 kg de têtes et d'arêtes, vendus régulièrement à une usine de farine de poisson pour 4 DH le kg, avec 0,40 DH de transport par kg et un bénéfice estimé à 15 % du prix ;
- 500 kg de résidus inutilisables, évacués pour 0,60 DH le kg.

**Étape 1 : le sous-produit.** Prix de vente : 6 000 DH. Transport : 600 DH. Bénéfice estimé : 900 DH. Coût : $6\,000 - 600 - 900 = 4\,500$ DH.

**Étape 2 : les déchets.** Évacuation : $500 \times 0{,}60 = 300$ DH.

**Étape 3 : le produit principal.** $180\,000 + 300 - 4\,500 = 175\,800$ DH, soit $175\,800 / 24\,000 = 7{,}325$ DH par boîte.

**Étape 4 : l'inventaire.** Il n'y avait pas de stock initial et 22 500 boîtes ont été vendues. Le stock théorique est de 1 500 boîtes. Le magasinier en compte 1 488. Le mali est de $12 \times 7{,}325 = 87{,}90$ DH.

L'ordre est important : le sous-produit et les déchets modifient le coût de production, donc le CMUP, donc la valeur de la différence d'inventaire. On ne peut pas commencer par la fin.

## VII. Les confusions à éviter

- **Mali et perte analytique** : un mali est un manque en stock. Une perte analytique est un coût de revient supérieur au prix de vente. Les deux n'ont aucun lien.
- **Prix de vente et coût du sous-produit** : déduire les 6 000 DH de ventes du coût du poisson serait une erreur, car ce montant contient le transport et le bénéfice du sous-produit.
- **Quantité et valeur** : la différence d'inventaire se calcule d'abord en unités, puis en dirhams.
- **Évacuation et distribution** : le coût d'évacuation des déchets appartient à la production, même si un camion est utilisé.

## VIII. Que répondre à une question de cours ?

Les sujets demandent parfois de citer les causes d'un écart ou de proposer une solution. Voici des réponses courtes et complètes.

- **Pour réduire les manquants** : limiter l'accès au magasin, exiger un bon signé pour chaque sortie, contrôler les pesées et compter certains articles chaque semaine, au lieu d'attendre la fin du trimestre.
- **Pour réduire les déchets** : régler les machines, former les ouvriers, choisir des matières de meilleure qualité, acheter des planches déjà coupées à la bonne dimension.
- **Pour valoriser les résidus** : chercher un acheteur, les réutiliser dans un autre produit ou les transformer en énergie.
`,
    exercices: md`
### Exercice 1 — Les déchets et le poids du produit

Une briqueterie d'El Jadida consomme 8 000 kg de matière. Les déchets représentent 10 % du poids. Chaque pièce finie pèse 0,6 kg. Le coût de production, avant traitement des déchets, est de 312 000 DH.

1. Calculez le nombre de pièces obtenues.
2. Calculez le coût de production unitaire si les déchets sont évacués à 0,90 DH le kg.
3. Même question s'ils sont vendus 3 DH le kg.

<details><summary>Voir le corrigé</summary>

1. Déchets : 800 kg. Poids du produit fini : 7 200 kg, soit $7\,200 / 0{,}6 = 12\,000$ pièces.
2. $312\,000 + 800 \times 0{,}90 = 312\,720$ DH, soit 26,06 DH par pièce.
3. $312\,000 - 800 \times 3 = 309\,600$ DH, soit 25,80 DH par pièce.

</details>

### Exercice 2 — Évaluer un sous-produit

Une laiterie de Fkih Ben Salah fabrique 4 000 fromages et obtient 1 200 litres d'un sous-produit vendu 25 DH le litre. Frais de distribution : 2,50 DH le litre. Frais de traitement : 4 800 DH au total. Bénéfice estimé : 20 % du prix de vente. Le coût total de production est de 236 200 DH.

Calculez le coût du sous-produit, puis le coût unitaire d'un fromage.

<details><summary>Voir le corrigé</summary>

| Sous-produit | Montant |
|---|---|
| Prix de vente (1 200 × 25) | 30 000 |
| − Frais de distribution | − 3 000 |
| − Frais de traitement | − 4 800 |
| − Bénéfice estimé (20 %) | − 6 000 |
| **Coût du sous-produit** | **16 200** |

Coût des fromages : $236\,200 - 16\,200 = 220\,000$ DH, soit 55 DH par fromage.

</details>

### Exercice 3 — Mali ou boni ?

À la fin du mois, une entreprise de Nador relève : matière M, théorique 640 kg, réel 625 kg, CMUP 18 DH ; fourniture F, 150 et 150 ; produit P, théorique 420, réel 424, CMUP 95 DH.

Calculez les différences d'inventaire et leur effet global.

<details><summary>Voir le corrigé</summary>

- M : $-15 \times 18 = -270$ DH : mali.
- F : aucune différence.
- P : $+4 \times 95 = +380$ DH : boni.

Effet global : $380 - 270 = +110$ DH, un boni net.

</details>

### Exercice 4 — Les déchets réutilisables

Un atelier de Rabat fabrique 1 200 vestes (coût de production 96 000 DH). Les 300 kg de chutes de tissu servent à fabriquer 1 500 trousses, dont le coût de production avant chutes est de 40 800 DH. Les chutes sont évaluées à 4 DH le kg.

Calculez le coût de production unitaire des deux articles.

<details><summary>Voir le corrigé</summary>

Valeur des chutes : $300 \times 4 = 1\,200$ DH.

- Vestes : $96\,000 - 1\,200 = 94\,800$ DH, soit 79 DH l'unité.
- Trousses : $40\,800 + 1\,200 = 42\,000$ DH, soit 28 DH l'unité.

Le total ne change pas (136 800 DH) : la valeur des chutes passe d'un produit à l'autre.

</details>

### Exercice 5 — L'inventaire permanent avec différence

Stock initial : 900 unités. Entrées : 5 100 unités. Sorties : 5 250 unités. Valeur totale du stock initial et des entrées : 261 000 DH. Inventaire physique : 738 unités.

1. Calculez le CMUP et le stock final théorique.
2. Calculez la différence d'inventaire et la valeur du stock final au bilan.

<details><summary>Voir le corrigé</summary>

1. $CMUP = 261\,000 / 6\,000 = 43{,}50$ DH. Stock théorique : $900 + 5\,100 - 5\,250 = 750$ unités.
2. Écart : $738 - 750 = -12$ unités, soit un **mali** de $12 \times 43{,}50 = 522$ DH. Stock final au bilan : $738 \times 43{,}50 = 32\,103$ DH.

</details>

### Exercice 6 — Type examen : une tannerie

Une tannerie de Fès traite 2 000 peaux à 85 DH. MOD : 24 000 DH. Atelier : 41 000 DH. Elle obtient 1 900 cuirs, 600 kg de laine (sous-produit) et 625 kg de déchets sans valeur évacués à 0,80 DH le kg. La laine se vend 15 DH le kg, avec 1 DH de frais de distribution par kg et un bénéfice estimé à 10 % du prix. Stock initial : 100 cuirs pour 11 000 DH. Ventes : 1 850 cuirs. Stock réel final : 149 cuirs.

1. Calculez le coût de la laine.
2. Calculez le coût de production des cuirs.
3. Calculez le CMUP, la valeur des sorties et la différence d'inventaire.

<details><summary>Voir le corrigé</summary>

1. $600 \times 15 = 9\,000$ ; $-600$ ; $-900$. Coût de la laine : 7 500 DH.

2. Coût de production des cuirs :

| Éléments | Montant |
|---|---|
| Peaux (2 000 × 85) | 170 000 |
| MOD | 24 000 |
| Atelier | 41 000 |
| + Évacuation des déchets (625 × 0,80) | 500 |
| − Coût du sous-produit | − 7 500 |
| **Coût de production** | **228 000** |

Soit $228\,000 / 1\,900 = 120$ DH par cuir.

3. $CMUP = \frac{11\,000 + 228\,000}{2\,000} = 119{,}50$ DH. Sorties : $1\,850 \times 119{,}50 = 221\,075$ DH. Stock théorique : 150 ; réel : 149 : **mali** de 119,50 DH.

</details>
`,
    resume: md`
## L'essentiel — Déchets, sous-produits, écarts

- **Déchet** : résidu de fabrication ; **sous-produit** : produit secondaire régulièrement vendu.
- Déchets **sans valeur** : frais d'évacuation **ajoutés** au coût de production.
- Déchets **vendables** : prix net **déduit** du coût de production.
- Déchets **réutilisables** : déduits du premier produit, ajoutés au second.
- Penser au **poids** : matière consommée − déchets = poids du produit fini.
- **Coût du sous-produit** = prix de vente − distribution − traitement − bénéfice estimé.
- **Coût du produit principal** = coût total − coût du sous-produit.
- **Mali** : réel < théorique (côté sorties) ; **boni** : réel > théorique (côté entrées).
- La différence est évaluée au **CMUP** ; le bilan retient le stock **réel**.
- Les différences d'inventaire se retrouvent dans la **concordance** des résultats.
`,
    qcm: [
      { q: "Les frais d'évacuation de déchets sans valeur :", choix: ["Diminuent le coût de production", "Augmentent le coût de production", "Sont ignorés", "Augmentent le prix de vente"], bonne: 1, explication: "C'est une charge supplémentaire de la fabrication." },
      { q: "Coût de production 80 000 DH ; 500 kg de déchets vendus 2 DH le kg. Le coût corrigé est :", choix: ["81 000 DH", "80 000 DH", "79 000 DH", "78 000 DH"], bonne: 2, explication: "80 000 − 1 000 = 79 000 DH." },
      { q: "6 000 kg de matière, déchets 5 %. Le poids du produit fini est :", choix: ["5 700 kg", "6 300 kg", "300 kg", "5 950 kg"], bonne: 0, explication: "6 000 − 300 = 5 700 kg." },
      { q: "Un sous-produit est :", choix: ["Une matière première", "Un produit défectueux", "Une pièce de rechange", "Un produit secondaire obtenu avec le produit principal"], bonne: 3, explication: "Il a sa propre valeur de vente." },
      { q: "Sous-produit : ventes 10 000, distribution 800, bénéfice 10 %. Son coût est :", choix: ["9 200 DH", "8 200 DH", "9 000 DH", "10 800 DH"], bonne: 1, explication: "10 000 − 800 − 1 000 = 8 200 DH." },
      { q: "Coût total 150 000 DH, coût du sous-produit 8 000 DH. Coût du produit principal :", choix: ["158 000 DH", "150 000 DH", "142 000 DH", "8 000 DH"], bonne: 2, explication: "150 000 − 8 000 = 142 000 DH." },
      { q: "Stock théorique 400, stock réel 392, CMUP 25 DH. Il s'agit :", choix: ["D'un mali de 200 DH", "D'un boni de 200 DH", "D'un mali de 9 800 DH", "D'un boni de 10 000 DH"], bonne: 0, explication: "Il manque 8 unités : 8 × 25 = 200 DH." },
      { q: "Un boni d'inventaire signifie que :", choix: ["Le prix a augmenté", "Le stock réel est inférieur au théorique", "Les ventes ont augmenté", "Le stock réel est supérieur au théorique"], bonne: 3, explication: "On trouve plus d'articles que prévu." },
      { q: "Au bilan, le stock final retenu est :", choix: ["Le stock théorique", "Le stock réel", "La moyenne des deux", "Le stock initial"], bonne: 1, explication: "Le bilan décrit ce qui existe réellement." },
      { q: "Des chutes réutilisées pour un second produit :", choix: ["Augmentent le coût du premier produit", "Ne changent aucun coût", "Diminuent le coût du premier et augmentent celui du second", "Sont une charge non incorporable"], bonne: 2, explication: "Leur valeur est transférée d'un produit à l'autre." },
      { q: "Une différence d'inventaire est évaluée :", choix: ["Au CMUP", "Au prix de vente", "Au coût de revient", "À zéro"], bonne: 0, explication: "On utilise le coût des autres sorties de la période." },
      { q: "Dans l'inventaire permanent, un mali se place :", choix: ["Avec les entrées", "Avec les sorties", "Dans le stock initial", "Dans le chiffre d'affaires"], bonne: 1, explication: "Les unités ont quitté le magasin sans être enregistrées." },
    ],
  },

  "la-concordance-des-resultats": {
    cours: md`
## Introduction

Pour le premier trimestre 2025, la comptabilité analytique de CÈDRE D'AZROU donne un résultat de **227 430 DH**. La comptabilité générale, elle, affiche **235 612,10 DH** avant impôt. Qui se trompe ? Personne. Les deux comptabilités ne travaillent pas avec les mêmes charges ni les mêmes stocks. Encore faut-il expliquer l'écart, dirham par dirham.

> La **concordance des résultats** est le tableau qui permet de passer du résultat de la comptabilité analytique au résultat de la comptabilité générale, en justifiant toutes les différences.

Elle a deux utilités. D'abord, elle **contrôle** les calculs : si l'écart reste inexpliqué, il y a une erreur quelque part. Ensuite, elle **relie** les deux systèmes : le dirigeant peut utiliser les coûts de la CAE en sachant qu'ils sont cohérents avec les comptes officiels.

## I. D'où viennent les différences ?

### 1. Les charges supplétives

Elles ont été ajoutées aux coûts, mais n'existent pas en comptabilité générale. Le résultat analytique est donc **trop faible**. Pour revenir à la comptabilité générale, on les **ajoute**.

### 2. Les charges non incorporables

Elles figurent en comptabilité générale, mais ont été écartées des coûts. Le résultat analytique est donc **trop élevé**. On les **retranche**.

### 3. Les produits non incorporés

La CAE ne retient que les ventes. Elle ignore les autres produits de la comptabilité générale : produits financiers, produits de cession, subventions. On les **ajoute**.

### 4. Les différences d'inventaire

La CAE utilise le stock final théorique, la comptabilité générale le stock réel.

- Un **mali** : le stock réel est plus petit, donc le résultat général est plus faible. On le **retranche**.
- Un **boni** : on l'**ajoute**.

### 5. Les frais résiduels (différences d'arrondi)

Le coût d'une unité d'œuvre est souvent arrondi. Les charges imputées aux coûts ne sont alors plus exactement égales aux charges réelles.

**Exemple.** Une section de 85 000 DH pour 12 000 unités d'œuvre : le coût est 7,0833…, arrondi à 7,08 DH. On impute $12\,000 \times 7{,}08 = 84\,960$ DH. Il manque **40 DH** dans les coûts : le résultat analytique est trop élevé de 40 DH, il faut les **retrancher**.

Si l'on arrondit au-dessus, l'effet est inverse et l'on ajoute la différence.

## II. Le tableau de concordance

| Éléments | + | − |
|---|---|---|
| **Résultat analytique global** | X | |
| Charges supplétives | X | |
| Produits non incorporés | X | |
| Boni d'inventaire | X | |
| Arrondis par excès | X | |
| Charges non incorporables | | X |
| Mali d'inventaire | | X |
| Arrondis par défaut | | X |
| **Résultat de la comptabilité générale** | **= total (+) − total (−)** | |

> **Le raisonnement plutôt que la mémoire.** Pour chaque élément, une seule question : « Que faut-il faire au résultat analytique pour retrouver celui de la comptabilité générale ? » Une charge fictive a été retirée à tort : on la remet. Une charge réelle a été oubliée : on l'enlève.

## III. L'application à CÈDRE D'AZROU

Données réunies dans les chapitres précédents :

- Résultat analytique : 83 790 DH sur les plateaux et 143 640 DH sur les coffrets, soit 227 430 DH.
- Charges supplétives : 12 000 DH. Charges non incorporables : 9 500 DH.
- Produits non incorporés (intérêts reçus et produit exceptionnel) : 6 000 DH.
- Mali sur le bois : 464 DH. Boni sur les plateaux : 146,10 DH.
- Aucun arrondi : tous les coûts d'unité d'œuvre tombent juste.

| Éléments | + | − |
|---|---|---|
| Résultat analytique global | 227 430,00 | |
| Charges supplétives | 12 000,00 | |
| Produits non incorporés | 6 000,00 | |
| Boni sur plateaux | 146,10 | |
| Charges non incorporables | | 9 500,00 |
| Mali sur bois | | 464,00 |
| **Totaux** | **245 576,10** | **9 964,00** |
| **Résultat de la comptabilité générale** | **235 612,10** | |

## IV. La preuve par la comptabilité générale

On peut vérifier ce résultat directement, en construisant un CPC simplifié avant impôt.

| Charges | Montant | Produits | Montant |
|---|---|---|---|
| Achats de bois | 200 000,00 | Ventes | 800 000,00 |
| Variation du stock de bois (stockage) | − 9 136,00 | Variation des stocks de produits | − 2 873,90 |
| Main-d'œuvre directe | 96 000,00 | Autres produits | 6 000,00 |
| Frais directs de distribution | 13 150,00 | | |
| Charges indirectes réelles | 258 000,00 | | |
| Charges non incorporables | 9 500,00 | | |
| **Total** | **567 514,00** | **Total** | **803 126,10** |

$$803\,126{,}10 - 567\,514 = 235\,612{,}10 \text{ DH}$$

D'où viennent les variations de stocks ?

- **Bois** : stock final réel $2\,480 \times 23{,}20 = 57\,536$ DH ; stock initial 48 400 DH. Le stock augmente de 9 136 DH, ce qui diminue les charges.
- **Produits** : stock final réel $302 \times 73{,}05 + 125 \times 89{,}52 = 33\,251{,}10$ DH ; stock initial 36 125 DH. Le stock baisse de 2 873,90 DH.
- **Charges indirectes réelles** : 270 000 DH réparties dans les sections, moins les 12 000 DH supplétives qui n'ont jamais été payées.

Les deux chemins mènent au même montant : la comptabilité analytique est juste.

## V. La démarche à l'examen

1. Noter le résultat analytique **global**, après avoir additionné tous les produits, bénéfices et pertes.
2. Relire tout le sujet et relever les charges supplétives, les charges non incorporables et les produits non incorporés. Ils sont souvent donnés au début.
3. Reprendre les différences d'inventaire calculées dans les fiches de stock.
4. Vérifier si un coût d'unité d'œuvre a été arrondi.
5. Présenter le tableau à deux colonnes et conclure par une phrase.

Si le sujet donne le résultat de la comptabilité générale et demande le résultat analytique, on parcourt le chemin **à l'envers** : tous les signes s'inversent.

## VI. Comprendre les signes avec de petits nombres

Beaucoup d'élèves apprennent les signes par cœur et les inversent le jour de l'examen. Un exemple minuscule suffit pour les retrouver.

Une entreprise réalise 100 DH de ventes et paie 60 DH de charges normales. Il n'y a rien d'autre : les deux comptabilités donnent un résultat de 40 DH.

- **On ajoute 5 DH de charges supplétives.** La comptabilité analytique compte maintenant 65 DH de coûts et trouve 35 DH. La comptabilité générale reste à 40 DH. Pour passer de 35 à 40, il faut **ajouter** 5.
- **L'entreprise paie en plus une amende de 8 DH.** La comptabilité générale tombe à 32 DH. La comptabilité analytique, qui écarte l'amende, reste à 35 DH. Pour passer de 35 à 32, on ajoute 5 et on **retranche** 8.
- **Elle reçoit 3 DH d'intérêts.** La comptabilité générale monte à 35 DH. La comptabilité analytique ne bouge pas. On **ajoute** 3.

Résultat : $35 + 5 - 8 + 3 = 35$ DH. Les deux résultats sont égaux, par hasard, alors que trois différences existent. Un écart nul ne prouve donc pas qu'il n'y a rien à expliquer.

Si vous hésitez pendant l'épreuve, refaites ce raisonnement au brouillon : il prend trente secondes.

## VII. Un cas avec une perte sur un produit

La société POTERIE-SAFI fabrique des vases et des tajines. Résultats analytiques : vases + 52 000 DH, tajines − 9 500 DH. Autres informations : charges supplétives 7 500 DH ; dotation sur frais préliminaires 2 000 DH ; valeur nette d'un four cédé 14 000 DH ; prix de cession du four 18 000 DH ; mali sur argile 320 DH ; boni sur vases 140 DH ; section Cuisson, frais résiduels de 25 DH par défaut.

Le résultat analytique global est de $52\,000 - 9\,500 = 42\,500$ DH.

| Éléments | + | − |
|---|---|---|
| Résultat analytique global | 42 500 | |
| Charges supplétives | 7 500 | |
| Prix de cession du four | 18 000 | |
| Boni sur vases | 140 | |
| Dotation sur frais préliminaires | | 2 000 |
| Valeur nette du four cédé | | 14 000 |
| Mali sur argile | | 320 |
| Frais résiduels (arrondi par défaut) | | 25 |
| **Totaux** | **68 140** | **16 345** |
| **Résultat de la comptabilité générale** | **51 795** | |

La cession du four apparaît **deux fois** : son prix est un produit non incorporé, sa valeur nette une charge non incorporable. L'effet net est la plus-value de 4 000 DH.

## VIII. Ce que la concordance apprend au dirigeant

Le tableau n'est pas seulement un contrôle technique. Chez POTERIE-SAFI, la comptabilité générale annonce près de 52 000 DH, mais l'activité normale n'en produit que 42 500. La différence vient surtout de la vente d'un four, qui ne se répétera pas l'année prochaine, et des charges supplétives. Le dirigeant prudent base donc ses prévisions sur le résultat analytique, et non sur le bénéfice affiché.

## IX. Quand l'écart ne s'explique pas

Il arrive que le tableau ne tombe pas sur le résultat annoncé. Avant de tout recommencer, regardez la valeur de l'écart : elle donne souvent la solution.

| Écart constaté | Erreur probable |
|---|---|
| Égal au montant d'un élément | Cet élément a été oublié |
| Égal au **double** d'un élément | Il a été placé dans la mauvaise colonne |
| Égal au résultat d'un produit | Un seul produit a été repris au lieu de tous |
| Quelques dirhams | Les frais résiduels ont été négligés |
| Un multiple de 9 | Deux chiffres ont été inversés en recopiant (54 au lieu de 45) |

Pour CÈDRE D'AZROU, une différence de 24 000 DH indiquerait ainsi que les 12 000 DH de charges supplétives ont été retranchés au lieu d'être ajoutés.

## X. Trois questions que posent les élèves

**Les différences d'inventaire sur les matières et sur les produits se traitent-elles de la même façon ?** Oui. Dans les deux cas, un manquant diminue le résultat de la comptabilité générale et un excédent l'augmente.

**L'impôt entre-t-il dans la concordance ?** En général, on compare des résultats **avant impôt**. Si le sujet donne le résultat net comptable, l'impôt sur les bénéfices devient une charge non incorporable de plus, à retrancher avec les autres.

**Une charge partiellement incorporable existe-t-elle ?** Oui. Si une partie seulement d'une charge est retenue dans les coûts, la partie écartée suit la règle des charges non incorporables.
`,
    exercices: md`
### Exercice 1 — Plus ou moins ?

Pour passer du résultat analytique au résultat de la comptabilité générale, indiquez s'il faut ajouter ou retrancher : charges supplétives ; dotation aux amortissements des frais préliminaires ; mali sur matières ; intérêts reçus de la banque ; boni sur produits finis ; pénalité fiscale.

<details><summary>Voir le corrigé</summary>

| Élément | Opération | Raison |
|---|---|---|
| Charges supplétives | + | Absentes de la comptabilité générale |
| Dotation sur frais préliminaires | − | Charge réelle non incorporée |
| Mali sur matières | − | Le stock réel est plus faible |
| Intérêts reçus | + | Produit non incorporé |
| Boni sur produits finis | + | Le stock réel est plus élevé |
| Pénalité fiscale | − | Charge réelle non incorporée |

</details>

### Exercice 2 — Un tableau simple

Le résultat analytique de la société CARTON-MOHAMMEDIA est de 145 000 DH. Charges supplétives 9 000 DH ; charges non incorporables 14 500 DH ; produits non incorporés 5 200 DH ; mali 850 DH ; boni 230 DH. Présentez la concordance.

<details><summary>Voir le corrigé</summary>

| Éléments | + | − |
|---|---|---|
| Résultat analytique | 145 000 | |
| Charges supplétives | 9 000 | |
| Produits non incorporés | 5 200 | |
| Boni | 230 | |
| Charges non incorporables | | 14 500 |
| Mali | | 850 |
| **Totaux** | **159 430** | **15 350** |
| **Résultat de la CG** | **144 080** | |

</details>

### Exercice 3 — Le chemin inverse

Le résultat de la comptabilité générale est de 88 000 DH. Charges non incorporables 6 000 DH ; charges supplétives 10 000 DH ; produits non incorporés 3 000 DH ; mali 1 200 DH. Retrouvez le résultat analytique.

<details><summary>Voir le corrigé</summary>

On inverse les signes :

$$RA = 88\,000 - 10\,000 + 6\,000 - 3\,000 + 1\,200 = 82\,200 \text{ DH}$$

Vérification dans l'autre sens : $82\,200 + 10\,000 - 6\,000 + 3\,000 - 1\,200 = 88\,000$ DH.

</details>

### Exercice 4 — Les frais résiduels

Deux sections ont un coût d'unité d'œuvre arrondi. Atelier : 85 000 DH pour 12 000 UO, coût retenu 7,08 DH. Distribution : 46 500 DH pour 7 000 UO, coût retenu 6,65 DH.

Calculez les frais résiduels et leur effet dans la concordance.

<details><summary>Voir le corrigé</summary>

- Atelier : imputé $12\,000 \times 7{,}08 = 84\,960$ DH, soit 40 DH de moins que la charge réelle. Le résultat analytique est trop élevé : **− 40**.
- Distribution : imputé $7\,000 \times 6{,}65 = 46\,550$ DH, soit 50 DH de trop. Le résultat analytique est trop faible : **+ 50**.

Effet net dans la concordance : **+ 10 DH**.

</details>

### Exercice 5 — Corriger un stagiaire

Résultat analytique : 60 000 DH. Charges non incorporables : 7 000 DH. Charges supplétives : 4 000 DH. Le stagiaire annonce un résultat de comptabilité générale de 63 000 DH.

1. Quelle erreur a-t-il commise ?
2. Donnez le bon résultat et expliquez l'écart.

<details><summary>Voir le corrigé</summary>

1. Il a calculé $60\,000 + 7\,000 - 4\,000 = 63\,000$ DH : il a **inversé les deux signes**.
2. $60\,000 - 7\,000 + 4\,000 = 57\,000$ DH. L'écart est de 6 000 DH, soit deux fois la différence entre les deux charges : $2 \times (7\,000 - 4\,000)$. Une inversion de signe compte toujours double.

</details>

### Exercice 6 — Cas de synthèse avec vérification

Une entreprise de Laâyoune fabrique un seul produit. Aucun stock initial et aucun stock de matières. Comptabilité générale : ventes 500 000 ; produits non courants 8 000 ; achats de matières 180 000 ; personnel 110 000 ; autres charges d'exploitation 90 000 ; charges non courantes 12 000. Charges supplétives : 10 000 DH. Production : 5 000 unités, coût de production 340 000 DH. Ventes : 4 600 unités. Frais de distribution : 50 000 DH. Stock final réel : 395 unités.

1. Calculez le résultat analytique.
2. Calculez la différence d'inventaire.
3. Présentez la concordance, puis vérifiez par la comptabilité générale.

<details><summary>Voir le corrigé</summary>

1. Coût unitaire de production : $340\,000 / 5\,000 = 68$ DH. Coût de revient : $4\,600 \times 68 + 50\,000 = 362\,800$ DH. Résultat analytique : $500\,000 - 362\,800 = 137\,200$ DH.

2. Stock théorique : 400 ; réel : 395. Mali : $5 \times 68 = 340$ DH.

3. Concordance :

| Éléments | + | − |
|---|---|---|
| Résultat analytique | 137 200 | |
| Charges supplétives | 10 000 | |
| Produits non incorporés | 8 000 | |
| Charges non incorporables | | 12 000 |
| Mali | | 340 |
| **Résultat de la CG** | **142 860** | |

**Vérification** : charges $= 180\,000 + 110\,000 + 90\,000 + 12\,000 = 392\,000$ ; produits $= 508\,000$ ; variation du stock de produits $= 395 \times 68 = +26\,860$. Résultat : $508\,000 + 26\,860 - 392\,000 = 142\,860$ DH.

</details>
`,
    resume: md`
## L'essentiel — La concordance

- **Concordance** : tableau qui explique l'écart entre le résultat analytique et celui de la comptabilité générale.
- **Utilité** : contrôler les calculs et relier les deux comptabilités.
- **On ajoute** au résultat analytique : charges supplétives, produits non incorporés, boni, arrondis par excès.
- **On retranche** : charges non incorporables, mali, arrondis par défaut.
- **Frais résiduels** : différence entre charges réelles et charges imputées, due à l'arrondi du coût de l'UO.
- On part toujours du résultat analytique **global**, tous produits confondus.
- **Chemin inverse** (CG → CAE) : tous les signes s'inversent.
- **Preuve** : le CPC simplifié, avec les stocks **réels**, doit donner le même montant.
`,
    qcm: [
      { q: "La concordance permet de :", choix: ["Calculer l'impôt", "Fixer le prix de vente", "Expliquer l'écart entre les deux résultats", "Évaluer les stocks"], bonne: 2, explication: "Elle justifie chaque différence entre CAE et comptabilité générale." },
      { q: "Pour passer du résultat analytique à celui de la CG, les charges supplétives sont :", choix: ["Ajoutées", "Retranchées", "Ignorées", "Divisées par deux"], bonne: 0, explication: "Elles ont réduit le résultat analytique sans exister en CG." },
      { q: "Les charges non incorporables sont :", choix: ["Ajoutées", "Retranchées", "Ignorées", "Ajoutées aux ventes"], bonne: 1, explication: "Ce sont de vraies charges, absentes des coûts." },
      { q: "Un mali d'inventaire de 300 DH :", choix: ["Augmente le résultat de la CG", "N'a aucun effet", "Est une charge supplétive", "Diminue le résultat de la CG"], bonne: 3, explication: "Le stock réel est inférieur au stock théorique de la CAE." },
      { q: "Les intérêts reçus de la banque sont :", choix: ["Des charges supplétives", "Des produits non incorporés", "Des frais résiduels", "Un boni"], bonne: 1, explication: "La CAE ne retient que les ventes." },
      { q: "RA 50 000, supplétives 5 000, non incorporables 8 000. Le résultat de la CG est :", choix: ["47 000 DH", "53 000 DH", "63 000 DH", "37 000 DH"], bonne: 0, explication: "50 000 + 5 000 − 8 000 = 47 000 DH." },
      { q: "Section de 20 000 DH, 3 000 UO, coût arrondi à 6,67 DH. Les charges imputées sont :", choix: ["20 000 DH", "19 990 DH", "20 010 DH", "18 000 DH"], bonne: 2, explication: "3 000 × 6,67 = 20 010 DH, soit 10 DH de trop." },
      { q: "Dans ce cas, pour revenir au résultat de la CG, on :", choix: ["Retranche 10 DH", "Ajoute 10 DH", "Ajoute 20 010 DH", "Ne fait rien"], bonne: 1, explication: "Les coûts étaient trop élevés, le résultat analytique trop faible." },
      { q: "La comptabilité générale évalue le stock final à partir :", choix: ["Du stock théorique", "Des ventes", "Du stock initial", "De l'inventaire physique"], bonne: 3, explication: "Elle retient les quantités réellement comptées." },
      { q: "Résultat CG 70 000, supplétives 6 000, aucune autre différence. Le résultat analytique est :", choix: ["64 000 DH", "76 000 DH", "70 000 DH", "6 000 DH"], bonne: 0, explication: "Dans le sens inverse, on les retranche : 70 000 − 6 000." },
      { q: "Produits A : + 40 000 ; B : − 15 000. La concordance part de :", choix: ["40 000 DH", "55 000 DH", "25 000 DH", "− 15 000 DH"], bonne: 2, explication: "On utilise le résultat analytique global." },
      { q: "Un écart reste inexpliqué après la concordance. Cela indique :", choix: ["Un bénéfice caché", "Une erreur ou un oubli dans les calculs", "Une charge supplétive normale", "Que la CAE est obligatoire"], bonne: 1, explication: "La concordance sert justement de contrôle." },
    ],
  },
};
