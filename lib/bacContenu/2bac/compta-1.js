// Comptabilité & Mathématiques financières — 2ème Bac (chapitres 1 à 7 : inventaire, stocks, amortissements, clients, titres).
// Règles et comptes : CGNC, cadre de référence et corrigés officiels du national. TVA à régulariser en 3458/4458.
const md = String.raw;

export default {
  "introduction-aux-travaux-de-fin-d-exercice": {
    cours: md`
## Introduction

Nous sommes le 31 décembre. La société ZITOUNA DISTRIBUTION, à Fès, a enregistré toute l'année ses achats, ses ventes et ses salaires. Sa balance est équilibrée. Le gérant demande : « Alors, combien avons-nous gagné ? » Le comptable répond qu'il ne peut pas encore le dire. Le camion a vieilli d'un an, le stock compté dans le dépôt n'est pas celui du début d'année, un client ne paie plus, et l'assurance payée en octobre couvre surtout l'année suivante. Rien de tout cela n'apparaît dans la balance.

Les **travaux de fin d'exercice** servent à corriger ces écarts. Ils forment la première partie de l'épreuve de comptabilité au national et, en filière Sciences Économiques, ils pèsent 12,5 points sur 20. Ce chapitre donne le plan d'ensemble : pourquoi on corrige, dans quel ordre, et comment les corrections transforment le résultat.

> L'**inventaire** est l'ensemble des opérations qui consistent à relever, vérifier et évaluer, au moins une fois par an, tous les éléments de l'actif et du passif de l'entreprise, afin d'établir des états de synthèse qui donnent une image fidèle de son patrimoine, de sa situation financière et de ses résultats.

## I. Pourquoi faire un inventaire ?

### 1. Une obligation légale

La loi 9-88 relative aux obligations comptables des commerçants impose à l'entreprise de tenir une comptabilité, de contrôler par inventaire, au moins une fois par exercice, l'existence et la valeur de ses biens, et d'établir des états de synthèse annuels. L'exercice comptable dure en principe **12 mois**. Au national, il coïncide toujours avec l'année civile : du 1er janvier au 31 décembre.

### 2. Une nécessité de gestion

Pendant l'année, la comptabilité enregistre des **pièces** : factures, chèques, bulletins de paie. Or certains faits économiques n'ont pas de pièce au moment où ils se produisent :

- un matériel perd de la valeur chaque mois, sans qu'aucune facture ne le dise ;
- un client devient insolvable sans prévenir ;
- une facture d'électricité de décembre n'arrive qu'en janvier ;
- une prime payée d'avance concerne en partie l'année suivante.

Sans correction, le résultat serait faux, et avec lui l'impôt, les dividendes et les décisions du banquier.

## II. Les principes comptables qui commandent les corrections

Le Code général de la normalisation comptable (CGNC) retient sept principes comptables fondamentaux. Chacun explique une partie du programme de l'année.

| Principe | Ce qu'il dit | Conséquence à l'inventaire |
|---|---|---|
| Continuité d'exploitation | L'entreprise est supposée poursuivre son activité | On étale le coût d'une machine sur sa durée d'utilisation |
| Permanence des méthodes | On garde les mêmes méthodes d'un exercice à l'autre | Le taux d'amortissement choisi ne change pas au gré du résultat |
| Coût historique | Un bien reste inscrit à sa valeur d'entrée | On ne réévalue pas un terrain qui a pris de la valeur |
| Spécialisation des exercices | Chaque exercice supporte ses charges et reçoit ses produits, et rien d'autre | Charges constatées d'avance, charges à payer, produits à recevoir |
| Prudence | Les pertes probables sont enregistrées ; les gains probables ne le sont pas | Provisions pour dépréciation, provisions pour risques |
| Clarté | Chaque opération est inscrite sous la bonne rubrique, sans compensation | Une plus-value n'efface pas une moins-value |
| Importance significative | On signale tout ce qui peut influencer le jugement du lecteur | Informations données dans l'ETIC |

**Exemple.** Un terrain acheté 500 000 DH vaut aujourd'hui 620 000 DH. On n'enregistre rien : le coût historique et la prudence interdisent de compter un gain non réalisé. Si le même terrain ne vaut plus que 460 000 DH, on enregistre une provision de 40 000 DH : la prudence oblige à compter la perte probable.

## III. Les étapes des travaux de fin d'exercice

L'ordre est toujours le même. On distingue ce qui se passe **hors de la comptabilité** (compter, estimer) et ce qui se passe **dans la comptabilité** (enregistrer).

1. **La balance avant inventaire** : elle reprend les soldes de tous les comptes à la fin de l'année.
2. **L'inventaire extra-comptable** : on compte les stocks, on examine les clients un par un, on évalue les titres, on recense les factures manquantes.
3. **La régularisation des comptes de bilan** : stocks, amortissements, provisions.
4. **La régularisation des comptes de produits et de charges** : charges et produits constatés d'avance, charges à payer, produits à recevoir.
5. **La balance après inventaire** : elle intègre toutes les corrections.
6. **La détermination des résultats** : on solde les classes 6 et 7.
7. **L'établissement des états de synthèse** : bilan, compte de produits et charges (CPC), état des soldes de gestion (ESG), tableau de financement (TF) et état des informations complémentaires (ETIC).

> La **balance avant inventaire** contient les soldes tels que l'année les a laissés. La **balance après inventaire** contient les soldes corrigés : c'est la seule qui permet d'établir le bilan et le CPC.

## IV. Un cas suivi du début à la fin

Voici la balance avant inventaire de ZITOUNA DISTRIBUTION au 31/12/2025.

| N° | Intitulé | Solde débiteur | Solde créditeur |
|---|---|---|---|
| 1111 | Capital social | | 200 000 |
| 2340 | Matériel de transport | 240 000 | |
| 2834 | Amortissements du matériel de transport | | 96 000 |
| 3111 | Marchandises | 90 000 | |
| 3421 | Clients | 144 000 | |
| 4411 | Fournisseurs | | 68 000 |
| 5141 | Banques | 61 000 | |
| 6111 | Achats de marchandises | 520 000 | |
| 6134 | Primes d'assurances | 24 000 | |
| 6171 | Rémunérations du personnel | 130 000 | |
| 7111 | Ventes de marchandises | | 845 000 |
| | **Totaux** | **1 209 000** | **1 209 000** |

Si l'on s'arrêtait là, le résultat serait :

$$845\,000 - (520\,000 + 24\,000 + 130\,000) = 171\,000 \text{ DH}$$

L'inventaire extra-comptable apporte quatre informations.

| Information relevée | Correction | Effet sur le résultat |
|---|---|---|
| Le stock compté vaut 110 000 DH, contre 90 000 DH au départ | On remplace le stock initial par le stock final | + 20 000 |
| Le véhicule s'amortit sur 5 ans, soit 20 % par an | Dotation de 240 000 × 20 % | − 48 000 |
| Le client SAMIR doit 36 000 DH TTC ; on craint de perdre 40 % | Provision de 30 000 (HT) × 40 % | − 12 000 |
| L'assurance de 24 000 DH couvre du 01/10/2025 au 30/09/2026 | 9 mois sur 12 concernent 2026, soit 18 000 | + 18 000 |

Les écritures correspondantes, que les chapitres suivants expliquent une à une, sont résumées ici.

| Comptes débités | Comptes crédités | Montant |
|---|---|---|
| 6114 Variation des stocks de marchandises | 3111 Marchandises | 90 000 |
| 3111 Marchandises | 6114 Variation des stocks de marchandises | 110 000 |
| 6193 Dotations aux amortissements des immobilisations corporelles | 2834 Amortissements du matériel de transport | 48 000 |
| 3424 Clients douteux ou litigieux | 3421 Clients | 36 000 |
| 6196 Dotations aux provisions pour dépréciation de l'actif circulant | 3942 Provisions pour dépréciation des clients | 12 000 |
| 3491 Charges constatées d'avance | 6134 Primes d'assurances | 18 000 |

Le résultat corrigé devient :

$$171\,000 + 20\,000 - 48\,000 - 12\,000 + 18\,000 = 149\,000 \text{ DH}$$

Le bilan au 31/12/2025 s'établit alors ainsi.

| Actif | Net | Passif | Montant |
|---|---|---|---|
| Matériel de transport (240 000 − 144 000) | 96 000 | Capital social | 200 000 |
| Marchandises | 110 000 | Résultat net de l'exercice | 149 000 |
| Clients (144 000 − 12 000) | 132 000 | Fournisseurs | 68 000 |
| Charges constatées d'avance | 18 000 | | |
| Banques | 61 000 | | |
| **Total** | **417 000** | **Total** | **417 000** |

Le bilan est équilibré : l'écart de 22 000 DH entre les deux résultats a bien été réparti entre les postes de l'actif. L'impôt n'est pas calculé ici ; il fait l'objet d'un chapitre à part.

## V. La cascade des résultats

Une fois les comptes corrigés, le résultat se calcule par étages. Le CPC sépare ce qui vient du métier, de l'argent placé ou emprunté, et de l'exceptionnel.

$$\text{Résultat d'exploitation} = \text{Produits d'exploitation} - \text{Charges d'exploitation}$$

$$\text{Résultat courant} = \text{Résultat d'exploitation} + \text{Résultat financier}$$

$$\text{Résultat avant impôts} = \text{Résultat courant} + \text{Résultat non courant}$$

$$\text{Résultat net} = \text{Résultat avant impôts} - \text{Impôts sur les résultats}$$

**Exemple.** Une société réalise 1 480 000 DH de produits d'exploitation et 1 265 000 DH de charges d'exploitation : son résultat d'exploitation est de 215 000 DH. Elle a 12 000 DH de produits financiers et 37 000 DH de charges financières : résultat financier −25 000 DH, donc résultat courant 190 000 DH. Elle vend un vieux matériel et gagne 18 000 DH : résultat avant impôts 208 000 DH.

Pour l'élève, l'intérêt de cette cascade est pratique : chaque écriture d'inventaire touche **un seul étage**. Une provision sur client réduit le résultat d'exploitation, une provision sur titres réduit le résultat financier, une dépréciation de fonds commercial classée non courante réduit le résultat non courant.

## VI. Les erreurs à éviter

- **Croire que l'inventaire se limite à compter les stocks.** Le comptage n'est qu'une petite partie : tous les postes du bilan sont examinés.
- **Établir le bilan à partir de la balance avant inventaire.** Il faut toujours partir de la balance après inventaire.
- **Enregistrer un gain probable.** Une plus-value latente n'est jamais comptabilisée, même si elle est certaine aux yeux du gérant.
- **Compenser.** Si un titre gagne 5 000 DH et un autre perd 5 000 DH, on provisionne la perte et on ignore le gain.
- **Oublier l'année en cours.** Un sujet daté de décembre 2025 demande des écritures au 31/12/2025, avec un libellé qui cite l'exercice 2025.

## VII. La méthode à l'examen

Le sujet du national présente une entreprise, une série de **documents** (amortissements, provisions, régularisations) et des annexes à compléter. Procédez ainsi :

1. repérez la date de l'exercice et notez-la en haut du brouillon ;
2. pour chaque document, demandez-vous quel principe est en jeu et quel poste du bilan est touché ;
3. faites le calcul au brouillon, puis écrivez-le au propre : les calculs sont notés à part ;
4. rédigez l'écriture complète : numéros de comptes, intitulés, montants et libellé. La consigne du sujet l'exige, et une écriture sans montant n'est pas corrigée ;
5. soignez la présentation : 0,5 point sur 20 lui est réservé.

## VIII. Trois questions que posent les élèves

**Pourquoi passer les écritures au 31 décembre alors que le comptable travaille en février ?** Parce que les corrections concernent l'exercice clos. Le comptable les calcule pendant les premières semaines de l'année suivante, mais il les date du dernier jour de l'exercice.

**Une dotation fait-elle sortir de l'argent ?** Non. Une dotation est une charge **calculée** : elle réduit le résultat, mais la banque ne bouge pas. C'est ce qui explique qu'une entreprise puisse perdre de l'argent et garder une trésorerie confortable.

**Faut-il connaître les numéros de comptes par cœur ?** Le sujet fournit un extrait de la liste des comptes. Il faut savoir s'y retrouver vite : les amortissements commencent par 28, les provisions de l'actif immobilisé par 29, celles de l'actif circulant par 39, les dotations d'exploitation par 619.
`,
    exercices: md`
### Exercice 1 — Reconnaître le principe comptable

Pour chaque situation, indiquez le principe comptable appliqué.

1. La société SOFRIM garde le taux de 10 % pour son mobilier, comme les années précédentes.
2. Elle enregistre une provision parce qu'un client est en difficulté.
3. Elle laisse son terrain à 300 000 DH au bilan, alors qu'un voisin vient d'en vendre un semblable 410 000 DH.
4. Elle enregistre au 31/12/2025 l'électricité de décembre, dont la facture arrivera en janvier 2026.
5. Elle refuse de compenser une dette envers un fournisseur et une créance sur un client.

<details><summary>Voir le corrigé</summary>

1. **Permanence des méthodes** : la méthode ne change pas d'un exercice à l'autre.
2. **Prudence** : la perte probable est enregistrée dès qu'elle est connue.
3. **Coût historique** (et prudence) : le bien reste à sa valeur d'entrée ; le gain probable n'est pas compté.
4. **Spécialisation des exercices** : la charge appartient à 2025, l'année de la consommation.
5. **Clarté** : les postes d'actif et de passif ne se compensent pas.

</details>

### Exercice 2 — Remettre les travaux dans l'ordre

Classez les opérations suivantes dans l'ordre logique : établissement du bilan ; balance après inventaire ; comptage physique des stocks ; enregistrement des dotations ; balance avant inventaire ; détermination du résultat net.

<details><summary>Voir le corrigé</summary>

1. Balance avant inventaire.
2. Comptage physique des stocks (inventaire extra-comptable).
3. Enregistrement des dotations (écritures de régularisation).
4. Balance après inventaire.
5. Détermination du résultat net.
6. Établissement du bilan.

</details>

### Exercice 3 — Corriger un résultat provisoire

La librairie AL MAARIF, à Kénitra, trouve un résultat provisoire de 96 400 DH au 31/12/2025. L'inventaire révèle :

- stock de livres au début de l'année : 58 000 DH ; à la fin : 71 500 DH ;
- dotations aux amortissements de l'année : 22 000 DH ;
- loyer de 12 000 DH payé le 01/12/2025 pour décembre, janvier et février ;
- électricité de décembre, facture non reçue : 1 500 DH HT.

Calculez le résultat après inventaire.

<details><summary>Voir le corrigé</summary>

| Élément | Calcul | Effet sur le résultat |
|---|---|---|
| Stocks | 71 500 − 58 000 | + 13 500 |
| Amortissements | | − 22 000 |
| Loyer payé d'avance (janvier et février) | 12 000 × 2/3 | + 8 000 |
| Électricité à payer | | − 1 500 |

Résultat après inventaire : 96 400 + 13 500 − 22 000 + 8 000 − 1 500 = **94 400 DH**.

Le loyer de janvier et février est retiré des charges de 2025 : il sera supporté par l'exercice 2026.

</details>

### Exercice 4 — La cascade des résultats

La société TEXNORD communique pour 2025 (en DH) : produits d'exploitation 2 360 000 ; charges d'exploitation 2 115 000 ; produits financiers 18 000 ; charges financières 53 000 ; produits non courants 40 000 ; charges non courantes 62 000 ; impôts sur les résultats 37 600.

Calculez le résultat d'exploitation, le résultat financier, le résultat courant, le résultat non courant, le résultat avant impôts et le résultat net.

<details><summary>Voir le corrigé</summary>

| Résultat | Calcul | Montant |
|---|---|---|
| Exploitation | 2 360 000 − 2 115 000 | 245 000 |
| Financier | 18 000 − 53 000 | − 35 000 |
| Courant | 245 000 − 35 000 | 210 000 |
| Non courant | 40 000 − 62 000 | − 22 000 |
| Avant impôts | 210 000 − 22 000 | 188 000 |
| Net | 188 000 − 37 600 | **150 400** |

</details>

### Exercice 5 — Compléter un extrait de balance

Voici un extrait de la balance de la société MOBIDAR au 31/12/2025. Complétez les cases marquées d'un point d'interrogation et indiquez l'opération d'inventaire correspondante.

| N° | Intitulé | Avant inventaire | Après inventaire |
|---|---|---|---|
| 28351 | Amortissements du mobilier de bureau | Créditeur 45 000 | Créditeur 60 000 |
| 6193 | Dotations aux amortissements des immobilisations corporelles | 0 | ? |
| 3491 | Charges constatées d'avance | 0 | Débiteur 4 200 |
| 6134 | Primes d'assurances | Débiteur 16 800 | ? |

<details><summary>Voir le corrigé</summary>

- Le cumul d'amortissements passe de 45 000 à 60 000 : la dotation de l'exercice est de 15 000 DH. Le compte 6193 est donc **débiteur de 15 000 DH** après inventaire.
- Le compte 3491 apparaît pour 4 200 DH : une partie de la prime concerne 2026. Le compte 6134 devient **débiteur de 12 600 DH** (16 800 − 4 200).

Ces deux corrections illustrent deux familles de travaux : la régularisation d'un compte de bilan (amortissement) et celle d'un compte de charges (spécialisation des exercices).

</details>

### Exercice 6 — Vrai ou faux, en justifiant

1. L'inventaire extra-comptable donne lieu à des écritures au journal.
2. Une dotation aux amortissements diminue la trésorerie.
3. La balance avant inventaire suffit pour établir le bilan.
4. Une provision sur client réduit le résultat d'exploitation.
5. Les états de synthèse du modèle normal sont au nombre de cinq.

<details><summary>Voir le corrigé</summary>

1. **Faux.** Il s'agit de comptages et d'estimations, faits hors du journal. Les écritures viennent ensuite.
2. **Faux.** C'est une charge calculée, sans sortie d'argent.
3. **Faux.** Il faut la balance après inventaire, qui intègre les corrections.
4. **Vrai.** La dotation 6196 est une charge d'exploitation.
5. **Vrai.** Bilan, CPC, ESG, tableau de financement et ETIC.

</details>
`,
    resume: md`
## L'essentiel — Les travaux de fin d'exercice

- L'**inventaire** relève, contrôle et évalue l'actif et le passif au moins une fois par an ; la loi 9-88 l'impose.
- **Ordre des travaux** : balance avant inventaire → inventaire extra-comptable → écritures de régularisation → balance après inventaire → résultats → états de synthèse.
- **Sept principes** : continuité d'exploitation, permanence des méthodes, coût historique, spécialisation des exercices, prudence, clarté, importance significative.
- **Prudence** : on enregistre les pertes probables, jamais les gains probables.
- **Spécialisation** : chaque exercice supporte ses charges et reçoit ses produits.
- Les comptes de bilan sont régularisés d'abord (stocks, amortissements, provisions), puis les charges et les produits.
- Une **dotation** est une charge calculée : elle réduit le résultat sans toucher à la banque.
- **Cascade** : exploitation + financier = courant ; courant + non courant = avant impôts ; avant impôts − impôts = net.
- **Cinq états de synthèse** : bilan, CPC, ESG, TF, ETIC.
- **À l'examen** : écriture complète (numéros, intitulés, montants, libellé), calcul justifié, copie soignée.
`,
    qcm: [
      { q: "L'inventaire extra-comptable consiste à :", choix: ["Solder les classes 6 et 7", "Compter et évaluer les éléments du patrimoine", "Publier le bilan", "Calculer la TVA due"], bonne: 1, explication: "C'est la phase de recensement et d'évaluation, avant toute écriture." },
      { q: "La loi qui impose l'inventaire annuel aux commerçants est :", choix: ["La loi 9-88", "La loi 69-21", "La loi 17-95", "La loi 65-99"], bonne: 0, explication: "La loi 9-88 fixe les obligations comptables des commerçants." },
      { q: "Une perte probable est enregistrée, un gain probable ne l'est pas. C'est le principe de :", choix: ["Clarté", "Permanence des méthodes", "Prudence", "Coût historique"], bonne: 2, explication: "La prudence traite différemment les pertes et les gains non réalisés." },
      { q: "Rattacher l'électricité de décembre 2025 à l'exercice 2025, même si la facture arrive en 2026, applique :", choix: ["La continuité d'exploitation", "Le coût historique", "L'importance significative", "La spécialisation des exercices"], bonne: 3, explication: "Chaque exercice supporte les charges qui le concernent." },
      { q: "Le bilan est établi à partir :", choix: ["De la balance après inventaire", "De la balance avant inventaire", "Du journal de janvier", "Du relevé bancaire"], bonne: 0, explication: "Seule la balance après inventaire contient les soldes corrigés." },
      { q: "Résultat provisoire 80 000 DH. Dotation oubliée : 15 000 DH. Le résultat corrigé est :", choix: ["95 000 DH", "80 000 DH", "65 000 DH", "15 000 DH"], bonne: 2, explication: "La dotation est une charge : 80 000 − 15 000 = 65 000." },
      { q: "Résultat d'exploitation 120 000 ; résultat financier −30 000 ; résultat non courant 10 000. Le résultat courant vaut :", choix: ["100 000", "90 000", "160 000", "130 000"], bonne: 1, explication: "Courant = exploitation + financier = 120 000 − 30 000 = 90 000. Le non courant n'entre pas encore." },
      { q: "Avec les mêmes données, le résultat avant impôts vaut :", choix: ["90 000", "80 000", "110 000", "100 000"], bonne: 3, explication: "90 000 + 10 000 = 100 000." },
      { q: "Un terrain acheté 500 000 DH vaut maintenant 620 000 DH. À l'inventaire :", choix: ["On enregistre 120 000 DH de produit", "On augmente le compte Terrains", "On n'enregistre rien", "On passe une dotation"], bonne: 2, explication: "Le coût historique et la prudence interdisent de constater un gain non réalisé." },
      { q: "Quel document ne fait PAS partie des états de synthèse ?", choix: ["Le CPC", "La balance", "L'ETIC", "Le tableau de financement"], bonne: 1, explication: "La balance est un document de travail et de contrôle." },
      { q: "Les corrections d'inventaire calculées en février 2026 pour l'exercice 2025 sont datées du :", choix: ["31/12/2025", "01/02/2026", "31/12/2026", "Jour de leur calcul"], bonne: 0, explication: "Elles appartiennent à l'exercice clos le 31/12/2025." },
      { q: "Au national, une écriture au journal doit comporter :", choix: ["Les montants seulement", "Les numéros de comptes seulement", "Le libellé seulement", "Numéros, intitulés, montants et libellé"], bonne: 3, explication: "La consigne figure en tête du sujet, et une écriture sans montant n'est pas notée." },
    ],
  },

  "la-regularisation-des-stocks": {
    cours: md`
## Introduction

ATLAS BOIS, à Khénifra, fabrique des tables et revend de la quincaillerie. Le 1er janvier, son dépôt contenait pour 64 000 DH de quincaillerie. Pendant l'année, le comptable a débité les achats dans le compte 6111, mais il n'a jamais touché au compte de stock. Le 31 décembre, le magasinier compte : il reste 52 000 DH de quincaillerie. Le compte 3111 affiche pourtant toujours le stock de janvier.

La **régularisation des stocks** remet les comptes d'accord avec le dépôt. C'est l'une des questions les plus fréquentes du national : on vous demande l'écriture, le montant de la variation et sa signification.

> Les **stocks** sont les biens que l'entreprise achète ou produit pour les revendre, les transformer ou les consommer dans son activité.

## I. Les stocks et l'inventaire intermittent

### 1. Les catégories de stocks

| Nature | Compte de stock | Compte de variation |
|---|---|---|
| Marchandises (achetées, revendues en l'état) | 3111 Marchandises | 6114 Variation des stocks de marchandises |
| Matières premières et fournitures | 3121 Matières premières, 3122 Matières et fournitures consommables | 6124 Variation des stocks de matières et fournitures (61241 pour les matières premières) |
| Produits en cours | 3131 Biens en cours | 7131 Variation des stocks de produits en cours |
| Produits finis | 3151 Produits finis | 7132 Variation des stocks de biens produits (71321 pour les produits finis) |

Retenez la logique : ce que l'entreprise **achète** a une variation en classe **6** ; ce qu'elle **produit** a une variation en classe **7**.

### 2. L'inventaire intermittent

> Dans l'**inventaire intermittent**, l'entreprise n'enregistre pas les entrées et les sorties de stock pendant l'année. Elle connaît la valeur du stock uniquement en le comptant, à la fin de l'exercice.

Entre deux inventaires, le compte 3111 reste donc immobile. C'est ce qui explique qu'il affiche encore, en décembre, la valeur de janvier (ou zéro, si l'annulation du stock initial a déjà été passée).

L'évaluation elle-même (coût d'achat, coût de production) est donnée par le sujet : au bac, l'inventaire vous fournit la valeur du stock final.

## II. La variation des stocks : calcul et signification

Le programme retient une seule formule pour tous les stocks :

$$\text{Variation des stocks} = \text{Stock final} - \text{Stock initial}$$

| Signe | Situation | Signification |
|---|---|---|
| Positif (SF > SI) | **Stockage** | L'entreprise a gardé une partie de ce qu'elle a acheté ou produit |
| Négatif (SF < SI) | **Déstockage** | L'entreprise a puisé dans ses réserves |

**Exemple ATLAS BOIS** (en DH).

| Stock | Stock initial | Stock final | Variation | Signification |
|---|---|---|---|---|
| Marchandises (quincaillerie) | 64 000 | 52 000 | − 12 000 | Déstockage |
| Matières premières (bois) | 85 000 | 108 000 | + 23 000 | Stockage |
| Biens en cours | 18 000 | 12 000 | − 6 000 | Déstockage |
| Produits finis (tables) | 140 000 | 171 000 | + 31 000 | Stockage |

## III. À quoi sert la variation ?

Un achat n'est pas une consommation. Si vous achetez dix sacs de ciment et qu'il en reste trois, vous n'en avez utilisé que sept. La variation des stocks permet de passer de ce qui a été **acheté** à ce qui a été réellement **vendu ou consommé**.

### 1. Les achats revendus de marchandises

$$\text{Achats revendus} = \text{Achats nets de réductions} - \text{Variation des stocks}$$

ATLAS BOIS a acheté 310 000 DH de quincaillerie et obtenu 8 000 DH de ristournes (compte 6119).

$$\text{Achats revendus} = (310\,000 - 8\,000) - (-12\,000) = 314\,000 \text{ DH}$$

L'entreprise a vendu plus de marchandises qu'elle n'en a acheté : elle a vidé une partie de son dépôt.

### 2. Les achats consommés de matières et fournitures

Achats de bois 460 000 DH, ristournes obtenues 15 000 DH (compte 6129).

$$\text{Achats consommés} = (460\,000 - 15\,000) - 23\,000 = 422\,000 \text{ DH}$$

Une partie du bois acheté n'a pas été utilisée : elle ne doit pas peser sur le résultat de l'année.

### 3. La production

Pour les produits, la variation s'ajoute aux ventes. Produire des tables qu'on n'a pas encore vendues, c'est tout de même avoir travaillé.

$$\text{Ventes} + \text{Variation des stocks de produits} = 1\,240\,000 + (31\,000 - 6\,000) = 1\,265\,000 \text{ DH}$$

## IV. La comptabilisation

Deux écritures suffisent, toujours les mêmes.

- **Annulation du stock initial** : l'ancien stock sort du bilan. Le programme la place au début de l'exercice.
- **Constatation du stock final** : le nouveau stock entre au bilan, au 31 décembre.

### 1. Les stocks achetés (marchandises et matières)

| Date | Comptes | Débit | Crédit |
|---|---|---|---|
| 01/01/2025 | 6114 Variation des stocks de marchandises | 64 000 | |
| | 3111 Marchandises | | 64 000 |
| | *Annulation du stock initial* | | |
| 31/12/2025 | 3111 Marchandises | 52 000 | |
| | 6114 Variation des stocks de marchandises | | 52 000 |
| | *Constatation du stock final* | | |

Le compte 6114 est débité de 64 000 et crédité de 52 000 : il est **débiteur de 12 000 DH**. Cette charge supplémentaire correspond au déstockage.

Pour le bois, on écrit de même : 61241 / 3121 pour 85 000, puis 3121 / 61241 pour 108 000. Le compte 61241 est **créditeur de 23 000 DH** : il vient en diminution des achats.

### 2. Les stocks produits (produits finis et en cours)

| Date | Comptes | Débit | Crédit |
|---|---|---|---|
| 01/01/2025 | 71321 Variation des stocks de produits finis | 140 000 | |
| | 3151 Produits finis | | 140 000 |
| | *Annulation du stock initial* | | |
| 31/12/2025 | 3151 Produits finis | 171 000 | |
| | 71321 Variation des stocks de produits finis | | 171 000 |
| | *Constatation du stock final* | | |

Le compte 71321 est **créditeur de 31 000 DH** : c'est un produit, il augmente le résultat.

### 3. La présentation schématique d'un compte

Le national demande souvent de tracer un compte « sous forme schématique ». Voici le compte 6114 d'ATLAS BOIS.

| Débit | 6114 Variation des stocks de marchandises | Crédit |
|---|---|---|
| 64 000 | 01/01 annulation du stock initial | |
| | 31/12 constatation du stock final | 52 000 |
| | **Solde débiteur** | **12 000** |

## V. Lire la variation dans une balance

Les sujets ne donnent presque jamais les deux stocks de façon directe. Il faut les retrouver dans un extrait de balance.

**Cas n° 1 : balance avant inventaire.** Le compte 6114 présente un solde **débiteur** de 186 000 DH. À ce stade, seule l'annulation du stock initial a été passée : 186 000 DH est donc le **stock initial**. Il reste à constater le stock final.

**Cas n° 2 : balance après inventaire.** Le compte 3111 présente un solde débiteur de 240 000 DH : c'est le **stock final**. Le compte 6114 présente un solde créditeur de 35 000 DH : le stock a **augmenté** de 35 000 DH. Le stock initial était donc de 205 000 DH.

| Compte | Solde débiteur après inventaire | Solde créditeur après inventaire |
|---|---|---|
| 6114 et 6124 (classe 6) | Déstockage | Stockage |
| 7131 et 7132 (classe 7) | Déstockage | Stockage |

Le tableau montre une règle simple : après inventaire, un compte de variation **débiteur** signale toujours un **déstockage**, qu'il soit en classe 6 ou en classe 7.

## VI. Effet d'une erreur sur le résultat

Un oubli de stock final fausse directement le résultat.

**Exemple.** Le comptable de la société DAR EL JADIDA a annulé le stock initial mais oublié de constater le stock final de 75 000 DH. Il affiche un bénéfice de 48 000 DH. Le compte 6114 est débiteur d'un montant trop élevé : les charges sont surévaluées de 75 000 DH. Le vrai résultat est de 48 000 + 75 000 = **123 000 DH**.

À l'inverse, surévaluer le stock final gonfle le bénéfice, et donc l'impôt. C'est pour cela que l'administration fiscale contrôle les inventaires physiques.

## VII. Les erreurs à éviter

- **Inverser la formule.** La variation est toujours « final moins initial ».
- **Passer la variation en une seule écriture.** On enregistre le stock initial et le stock final séparément, pour leur valeur totale.
- **Utiliser 6114 pour des produits finis.** Un bien fabriqué par l'entreprise a une variation en classe 7.
- **Oublier les réductions.** Les achats revendus se calculent sur des achats **nets** des comptes 6119 ou 6129.
- **Retirer la provision du stock.** Le stock final s'enregistre à sa valeur brute ; la dépréciation fait l'objet d'une écriture à part, étudiée dans le chapitre sur les provisions des stocks.
- **Mettre la TVA dans un stock.** Les stocks sont toujours évalués hors taxes.

## VIII. La méthode à l'examen

1. Repérez la **nature** du stock : acheté (classe 6) ou produit (classe 7).
2. Repérez la **date** de la balance : avant inventaire, le solde du compte de variation est le stock initial ; après inventaire, c'est la variation.
3. Regardez ce qui est **déjà passé**. Si le stock initial est annulé, une seule écriture reste à écrire.
4. Calculez la variation avec son signe, puis concluez en un mot : « Il s'agit d'un stockage » ou « Il s'agit d'un déstockage ». Cette phrase vaut des points.

## IX. Trois questions que posent les élèves

**Pourquoi 71321 est-il débité pour annuler le stock initial, alors que c'est un compte de produits ?** Parce que les tables fabriquées l'an dernier ne sont pas une production de cette année. En débitant 71321, on retire leur valeur de la production de l'exercice.

**Un stockage est-il une bonne nouvelle ?** Pas toujours. Il améliore le résultat comptable, mais l'argent est immobilisé dans le dépôt. Un stockage voulu avant le Ramadan est utile ; un stockage dû à des invendus est un mauvais signe.

**Que devient le compte 3111 après les deux écritures ?** Il est crédité du stock initial, puis débité du stock final. Son solde est exactement la valeur comptée au dépôt : c'est ce montant brut qui figure à l'actif du bilan.
`,
    exercices: md`
### Exercice 1 — Calculer et interpréter les variations

La société CÉRAMIQUE DE SAFI communique (en DH) :

| Stock | 01/01/2025 | 31/12/2025 |
|---|---|---|
| Marchandises | 48 000 | 61 500 |
| Matières premières | 97 000 | 82 400 |
| Produits finis | 156 000 | 193 000 |

Calculez chaque variation et donnez sa signification.

<details><summary>Voir le corrigé</summary>

| Stock | Calcul | Variation | Signification |
|---|---|---|---|
| Marchandises | 61 500 − 48 000 | + 13 500 | Stockage |
| Matières premières | 82 400 − 97 000 | − 14 600 | Déstockage |
| Produits finis | 193 000 − 156 000 | + 37 000 | Stockage |

</details>

### Exercice 2 — Passer toutes les écritures

Avec les données de l'exercice 1, passez au journal les écritures d'annulation des stocks initiaux et de constatation des stocks finaux.

<details><summary>Voir le corrigé</summary>

| Date | Comptes | Débit | Crédit |
|---|---|---|---|
| 01/01/2025 | 6114 Variation des stocks de marchandises | 48 000 | |
| | 61241 Variation des stocks de matières premières | 97 000 | |
| | 71321 Variation des stocks de produits finis | 156 000 | |
| | 3111 Marchandises | | 48 000 |
| | 3121 Matières premières | | 97 000 |
| | 3151 Produits finis | | 156 000 |
| | *Annulation des stocks initiaux* | | |
| 31/12/2025 | 3111 Marchandises | 61 500 | |
| | 3121 Matières premières | 82 400 | |
| | 3151 Produits finis | 193 000 | |
| | 6114 Variation des stocks de marchandises | | 61 500 |
| | 61241 Variation des stocks de matières premières | | 82 400 |
| | 71321 Variation des stocks de produits finis | | 193 000 |
| | *Constatation des stocks finaux* | | |

On peut aussi passer une écriture par stock : c'est plus long, mais tout aussi juste.

</details>

### Exercice 3 — Partir d'une balance avant inventaire

Extrait de la balance avant inventaire de la société OUED FARMA au 31/12/2025 : compte 6114 Variation des stocks de marchandises, solde débiteur 186 000 DH. Le stock compté au 31/12/2025 est évalué à 204 500 DH.

1. Que représente le montant de 186 000 DH ?
2. Passez l'écriture nécessaire au 31/12/2025.
3. Calculez la variation des stocks et donnez sa signification.
4. Quel est le solde du compte 6114 après inventaire ?

<details><summary>Voir le corrigé</summary>

1. C'est le **stock initial** : l'annulation a été passée au début de l'exercice.

2. Écriture :

| Date | Comptes | Débit | Crédit |
|---|---|---|---|
| 31/12/2025 | 3111 Marchandises | 204 500 | |
| | 6114 Variation des stocks de marchandises | | 204 500 |
| | *Constatation du stock final* | | |

3. Variation = 204 500 − 186 000 = **+ 18 500 DH**. Il s'agit d'un **stockage**.

4. Le compte 6114 est **créditeur de 18 500 DH** (204 500 − 186 000).

</details>

### Exercice 4 — Partir d'une balance après inventaire

Extrait de la balance après inventaire de la société VERRERIE DU NORD au 31/12/2025 :

| N° | Intitulé | Solde débiteur | Solde créditeur |
|---|---|---|---|
| 3151 | Produits finis | 312 000 | |
| 71321 | Variation des stocks de produits finis | 44 000 | |

1. Quelle est la valeur du stock final ?
2. S'agit-il d'un stockage ou d'un déstockage ? Justifiez.
3. Retrouvez le stock initial.

<details><summary>Voir le corrigé</summary>

1. Le solde du compte 3151 après inventaire est le stock final : **312 000 DH**.
2. Le compte de variation est **débiteur** : le stock initial (au débit) dépasse le stock final (au crédit). C'est un **déstockage**.
3. Stock initial = 312 000 + 44 000 = **356 000 DH**. Vérification : 312 000 − 356 000 = − 44 000.

</details>

### Exercice 5 — Achats revendus et achats consommés

La société MEKNÈS OUTILLAGE donne pour 2025 (en DH) :

- achats de marchandises 640 000 ; RRR obtenus sur ces achats 22 000 ; stock initial 95 000 ; stock final 118 000 ;
- achats de matières premières 275 000 ; RRR obtenus 5 000 ; stock initial 43 000 ; stock final 36 500.

Calculez les achats revendus de marchandises et les achats consommés de matières.

<details><summary>Voir le corrigé</summary>

**Achats revendus de marchandises**

- Achats nets : 640 000 − 22 000 = 618 000 DH.
- Variation : 118 000 − 95 000 = + 23 000 DH (stockage).
- Achats revendus : 618 000 − 23 000 = **595 000 DH**.

**Achats consommés de matières**

- Achats nets : 275 000 − 5 000 = 270 000 DH.
- Variation : 36 500 − 43 000 = − 6 500 DH (déstockage).
- Achats consommés : 270 000 + 6 500 = **276 500 DH**.

</details>

### Exercice 6 — Mesurer l'effet d'une erreur

Au 31/12/2025, le comptable de la société TAPIS DU MOYEN ATLAS a évalué le stock final de produits finis à 128 000 DH. Un nouveau comptage montre que la valeur exacte est de 113 000 DH. Le résultat affiché avant correction est de 92 500 DH.

1. Le résultat affiché est-il surévalué ou sous-évalué ? De combien ?
2. Calculez le résultat exact.
3. Passez l'écriture de correction.

<details><summary>Voir le corrigé</summary>

1. Le stock final est crédité dans un compte de produits. Il a été compté 15 000 DH de trop : le résultat est **surévalué de 15 000 DH**.
2. Résultat exact : 92 500 − 15 000 = **77 500 DH**.
3. On annule l'excédent :

| Date | Comptes | Débit | Crédit |
|---|---|---|---|
| 31/12/2025 | 71321 Variation des stocks de produits finis | 15 000 | |
| | 3151 Produits finis | | 15 000 |
| | *Correction du stock final* | | |

</details>
`,
    resume: md`
## L'essentiel — La régularisation des stocks

- En **inventaire intermittent**, le stock n'est connu qu'au moment du comptage de fin d'année.
- **Variation des stocks = stock final − stock initial**, pour tous les stocks.
- Variation positive : **stockage** ; variation négative : **déstockage**.
- Stock initial de marchandises : 6114 au débit, 3111 au crédit. Stock final : l'inverse.
- Matières premières : 61241 et 3121. Produits finis : 71321 et 3151. Produits en cours : 7131 et 3131.
- **Achats revendus** = achats nets de RRR − variation des stocks de marchandises.
- **Achats consommés** = achats nets de RRR − variation des stocks de matières.
- **Avant inventaire**, le solde débiteur du compte de variation est le stock initial.
- **Après inventaire**, un compte de variation débiteur signale un déstockage, un compte créditeur un stockage.
- Un stock final oublié sous-évalue le résultat ; un stock final gonflé le surévalue.
- Les stocks sont évalués hors taxes et à leur valeur brute.
`,
    qcm: [
      { q: "Stock initial 70 000 DH, stock final 55 000 DH. La variation des stocks est :", choix: ["+15 000 DH, stockage", "−15 000 DH, déstockage", "+125 000 DH, stockage", "−15 000 DH, stockage"], bonne: 1, explication: "55 000 − 70 000 = −15 000 : l'entreprise a puisé dans son stock." },
      { q: "Pour constater le stock final de marchandises, on débite :", choix: ["6114", "6111", "7111", "3111"], bonne: 3, explication: "Le stock entre au bilan : 3111 au débit, 6114 au crédit." },
      { q: "La variation des stocks de produits finis s'enregistre dans le compte :", choix: ["71321", "6114", "61241", "3151"], bonne: 0, explication: "Un bien produit a une variation en classe 7." },
      { q: "Balance avant inventaire : compte 6114 débiteur de 90 000 DH. Ce montant représente :", choix: ["Le stock final", "La variation de l'exercice", "Le stock initial", "Les achats de l'année"], bonne: 2, explication: "Seule l'annulation du stock initial a été passée à ce stade." },
      { q: "Balance après inventaire : compte 6114 créditeur de 12 000 DH. Il s'agit :", choix: ["D'un déstockage", "D'un stockage", "D'une perte de stock", "D'une provision"], bonne: 1, explication: "Le stock final (crédit) dépasse le stock initial (débit) de 12 000 DH." },
      { q: "Achats 400 000, RRR obtenus 10 000, variation des stocks +25 000. Les achats revendus valent :", choix: ["365 000", "415 000", "375 000", "425 000"], bonne: 0, explication: "(400 000 − 10 000) − 25 000 = 365 000." },
      { q: "En inventaire intermittent, le compte 3111 est modifié :", choix: ["À chaque vente", "À chaque achat", "Chaque mois", "Lors de la régularisation des stocks"], bonne: 3, explication: "Il ne bouge pas pendant l'année : c'est le principe de l'inventaire intermittent." },
      { q: "Le stock final de 60 000 DH a été oublié. Le résultat affiché est :", choix: ["Exact", "Surévalué de 60 000 DH", "Sous-évalué de 60 000 DH", "Sous-évalué de 30 000 DH"], bonne: 2, explication: "Sans le crédit du compte de variation, les charges sont trop élevées de 60 000 DH." },
      { q: "Compte 3151 après inventaire : 210 000 débiteur. Compte 71321 : 30 000 créditeur. Le stock initial était de :", choix: ["180 000", "240 000", "210 000", "30 000"], bonne: 0, explication: "Le stock a augmenté de 30 000 : 210 000 − 30 000 = 180 000." },
      { q: "L'annulation du stock initial de matières premières s'écrit :", choix: ["3121 au débit, 61241 au crédit", "61241 au débit, 3121 au crédit", "6121 au débit, 3121 au crédit", "3121 au débit, 71321 au crédit"], bonne: 1, explication: "L'ancien stock sort du bilan et devient une charge." },
      { q: "Les stocks sont inscrits au bilan :", choix: ["TTC", "Au prix de vente", "Au prix du marché en janvier", "Hors taxes"], bonne: 3, explication: "La TVA récupérable ne fait pas partie du coût du stock." },
      { q: "Ventes de produits 500 000, variation des stocks de produits −20 000. La somme des deux vaut :", choix: ["520 000", "500 000", "480 000", "20 000"], bonne: 2, explication: "500 000 + (−20 000) = 480 000 : une partie des ventes vient du stock ancien." },
    ],
  },

  "amortissements-definition-taux-et-cumul": {
    cours: md`
## Introduction

La boulangerie industrielle PAIN D'OR, à Settat, achète un four à 200 000 DH. Il servira huit ans. Faut-il compter 200 000 DH de charge l'année de l'achat et plus rien ensuite ? Le résultat de la première année serait catastrophique et celui des sept suivantes trop beau. La comptabilité choisit une autre voie : elle répartit le coût du four sur les années pendant lesquelles il travaille. Cette répartition s'appelle l'**amortissement**.

Ce chapitre installe le vocabulaire et les calculs de base : valeur d'entrée, durée, taux, annuité, cumul et valeur nette. Au national, presque tous les sujets commencent par là, avec un piège classique : on ne vous donne pas toutes les données, il faut en retrouver une.

> L'**amortissement** est la constatation comptable de la perte de valeur subie par une immobilisation à cause de l'usage, du temps ou du progrès technique. Il répartit le coût du bien sur sa durée probable d'utilisation.

## I. Les rôles de l'amortissement

- **Un rôle comptable** : corriger la valeur du bien au bilan, pour donner une image fidèle du patrimoine.
- **Un rôle économique** : faire supporter à chaque exercice sa part du coût du bien. C'est l'application de la spécialisation des exercices.
- **Un rôle financier** : la dotation réduit le bénéfice sans faire sortir d'argent. L'entreprise garde ainsi des ressources pour remplacer le bien le moment venu.
- **Un rôle fiscal** : la dotation est une charge déductible, dans les limites admises par l'administration.

### Les biens amortissables et ceux qui ne le sont pas

| S'amortissent | Ne s'amortissent pas |
|---|---|
| Frais préliminaires (immobilisations en non-valeurs) | Terrains (sauf terrains d'exploitation comme une carrière) |
| Brevets, logiciels, licences | Fonds commercial |
| Constructions, matériel, outillage | Titres de participation |
| Matériel de transport, mobilier, matériel informatique | Prêts et dépôts |

Un bien de la colonne de droite ne s'use pas régulièrement. S'il perd de la valeur, on constate une **provision**, pas un amortissement.

## II. Le vocabulaire et les formules

### 1. La valeur d'entrée (VE)

$$\text{VE} = \text{Prix d'achat net HT} + \text{Frais accessoires d'achat}$$

Les frais accessoires sont ceux qui mettent le bien en état de marche : transport, droits de douane, installation, montage. La TVA récupérable n'en fait pas partie. Pour une voiture de tourisme, la TVA n'est pas récupérable : la valeur d'entrée est alors TTC.

**Exemple.** Le four de PAIN D'OR coûte 186 000 DH HT ; le transport 6 000 DH et l'installation 8 000 DH.

$$\text{VE} = 186\,000 + 6\,000 + 8\,000 = 200\,000 \text{ DH}$$

### 2. La durée et le taux

> La **durée probable de vie** est le nombre d'années pendant lesquelles l'entreprise pense utiliser le bien.

$$t = \frac{100}{\text{Durée de vie}} \qquad \text{et} \qquad \text{Durée de vie} = \frac{100}{t}$$

Le four dure 8 ans : son taux est de $100/8 = 12{,}5$ %.

| Immobilisation | Taux d'usage courants |
|---|---|
| Frais préliminaires | 20 % (5 ans au maximum) |
| Constructions | 4 % à 5 % |
| Matériel, outillage, mobilier | 10 % à 15 % |
| Matériel informatique | 15 % à 20 % |
| Matériel de transport | 20 % à 25 % |

### 3. L'annuité d'amortissement constant

$$A = \text{VE} \times \frac{t}{100}$$

Le four perd chaque année $200\,000 \times 12{,}5\,\% = 25\,000$ DH.

### 4. Le prorata temporis

Un bien acheté en cours d'année n'a pas servi douze mois. La règle du programme : le calcul commence le **premier jour du mois** d'acquisition, quel que soit le jour de l'achat.

$$A = \text{VE} \times \frac{t}{100} \times \frac{n}{12}$$

où $n$ est le nombre de mois d'utilisation dans l'exercice, mois d'achat compris.

**Exemple.** Le four est acheté le 12/04/2022. On compte d'avril à décembre, soit 9 mois :

$$A_{2022} = 200\,000 \times 12{,}5\,\% \times \frac{9}{12} = 18\,750 \text{ DH}$$

Si le bien n'est pas mis en service tout de suite, l'entreprise peut attendre le premier jour du mois de sa mise en service.

### 5. Le cumul et la valeur nette d'amortissements

> Le **cumul d'amortissements** est la somme de toutes les annuités pratiquées depuis l'acquisition. La **valeur nette d'amortissements (VNA)** est ce qu'il reste à amortir.

$$\text{Cumul} = \text{VE} \times \frac{t}{100} \times \frac{\text{nombre total de mois}}{12}$$

$$\text{VNA} = \text{VE} - \text{Cumul d'amortissements}$$

**Exemple.** Au 31/12/2025, le four a travaillé 9 mois en 2022, puis 3 années complètes : $9 + 36 = 45$ mois.

$$\text{Cumul} = 200\,000 \times 12{,}5\,\% \times \frac{45}{12} = 93\,750 \text{ DH}$$

$$\text{VNA} = 200\,000 - 93\,750 = 106\,250 \text{ DH}$$

## III. Le cas particulier des immobilisations en non-valeurs

Les frais de constitution (2111), d'augmentation du capital (2113) et de publicité (2117) sont des dépenses importantes que l'entreprise choisit d'étaler. Elles n'ont pas de valeur de revente : on les appelle des **non-valeurs**.

Deux règles les distinguent des autres immobilisations.

1. **Pas de prorata.** L'annuité est calculée sur l'exercice entier, quel que soit le mois de la dépense.
2. **Retrait en fin d'amortissement.** Une fois amortis à 100 %, les frais disparaissent du bilan.

**Exemple.** Des frais de constitution de 60 000 DH sont engagés le 20/10/2023 et amortis sur 5 ans. L'annuité de 2023 est de 60 000 × 20 % = 12 000 DH, et non 3 mois. Au 31/12/2025, le cumul atteint 36 000 DH. La dernière annuité est celle de 2027, et les frais sont retirés au 31/12/2027.

## IV. Retrouver une donnée manquante

C'est la question préférée du national. Une seule formule relie toutes les grandeurs : il suffit de la retourner.

### 1. Retrouver le taux

Un mobilier de bureau de 84 000 DH, acquis le 10/09/2021, a un cumul d'amortissements de 28 000 DH au 31/12/2024.

Nombre de mois : 4 (de septembre à décembre 2021) + 36 = 40 mois.

$$28\,000 = 84\,000 \times \frac{t}{100} \times \frac{40}{12} \quad \Rightarrow \quad t = 10\,\%$$

### 2. Retrouver la date d'acquisition

Un brevet de 150 000 DH amorti à 20 % a un cumul de 95 000 DH au 31/12/2025.

$$95\,000 = 150\,000 \times 20\,\% \times \frac{n}{12} \quad \Rightarrow \quad n = \frac{95\,000 \times 12}{30\,000} = 38 \text{ mois}$$

38 mois = 3 années complètes (2023, 2024, 2025) + 2 mois. Les deux mois sont novembre et décembre 2022 : le brevet a été acquis en **novembre 2022**.

### 3. Retrouver la valeur d'entrée

Un matériel amorti à 15 %, acquis le 05/08/2024, a reçu une première dotation de 5 750 DH au 31/12/2024. Il a servi 5 mois.

$$5\,750 = \text{VE} \times 15\,\% \times \frac{5}{12} \quad \Rightarrow \quad \text{VE} = 92\,000 \text{ DH}$$

### 4. Lire un extrait de bilan

Le bilan donne le brut, le cumul et le net. Si une ligne indique « Frais préliminaires : brut 45 000, net 18 000 », la différence de 27 000 DH est le **cumul des amortissements**. Aucune autre information n'est nécessaire pour le trouver.

## V. Un cas suivi du début à la fin

La société TRANS-SOUSS, à Aït Melloul, achète une camionnette le 03/05/2022 : 264 000 DH HT, durée 5 ans.

1. Taux : 100 / 5 = 20 %. Annuité pleine : 264 000 × 20 % = 52 800 DH.
2. Annuité de 2022, de mai à décembre : 52 800 × 8/12 = 35 200 DH.
3. Annuités de 2023, 2024, 2025 et 2026 : 52 800 DH chacune.
4. Dernière annuité, en 2027 : il reste 60 − 8 − 48 = 4 mois, soit 17 600 DH.
5. Contrôle : 35 200 + 4 × 52 800 + 17 600 = 264 000 DH. Le bien est amorti en totalité.
6. Au 31/12/2025 : 8 + 36 = 44 mois ; cumul 193 600 DH ; VNA 70 400 DH.

Ce contrôle final est précieux : la somme des annuités doit toujours redonner la valeur d'entrée. Une immobilisation achetée en cours d'année s'étale donc sur un exercice de plus que sa durée de vie.

## VI. Les erreurs à éviter

- **Compter à partir du mois suivant.** Un bien acheté le 28 juin est amorti dès le mois de juin, en entier.
- **Inclure la TVA** dans la valeur d'entrée d'un matériel ordinaire.
- **Appliquer un prorata à des frais préliminaires.**
- **Confondre annuité et cumul.** L'annuité concerne une année ; le cumul additionne toutes les années.
- **Amortir un terrain.** Une usine sur son terrain se découpe en deux : le bâtiment s'amortit, le terrain non.
- **Oublier de convertir les mois en date.** Trouver 38 mois ne suffit pas : la réponse attendue est un mois et une année.

## VII. La méthode à l'examen

1. Écrivez la formule du cumul avec les lettres, puis remplacez ce que vous connaissez.
2. Comptez les mois sur un axe : première année incomplète, années complètes, dernière année.
3. Isolez l'inconnue et calculez.
4. Vérifiez en refaisant le calcul dans l'autre sens.
5. Encadrez le résultat avec son unité : DH, %, mois ou date.

## VIII. Trois questions que posent les élèves

**La VNA est-elle le prix de vente du bien ?** Non. C'est la partie du coût qui n'a pas encore été passée en charge. Un camion peut avoir une VNA de 70 000 DH et se vendre 110 000 DH.

**Que se passe-t-il quand un bien est totalement amorti mais sert toujours ?** Il reste au bilan avec une VNA nulle, et on ne calcule plus de dotation. Seules les immobilisations en non-valeurs sont retirées.

**Pourquoi l'entreprise garde-t-elle ses valeurs brutes ?** Pour appliquer le coût historique et conserver l'information : le lecteur voit le prix payé et l'usure, pas seulement la différence.
`,
    exercices: md`
### Exercice 1 — Déterminer la valeur d'entrée

La société PLASTIMAR reçoit une presse. La facture indique : prix brut 240 000 DH HT, remise 5 %, transport 4 500 DH HT, mise en service 7 500 DH HT, TVA 20 %. Elle paie aussi 6 000 DH pour former les ouvriers.

Calculez la valeur d'entrée de la presse et justifiez le traitement de la TVA et de la formation.

<details><summary>Voir le corrigé</summary>

- Prix net : 240 000 × 95 % = 228 000 DH.
- Valeur d'entrée : 228 000 + 4 500 + 7 500 = **240 000 DH**.

La TVA (48 000 DH) est récupérable : elle n'est pas un coût pour l'entreprise. La formation du personnel est une charge de l'exercice : elle ne met pas la machine en état de marche, elle prépare les ouvriers.

</details>

### Exercice 2 — Passer de la durée au taux

Complétez le tableau.

| Bien | Durée | Taux |
|---|---|---|
| Entrepôt | 25 ans | ? |
| Mobilier | ? | 10 % |
| Ordinateurs | 5 ans | ? |
| Machine | 8 ans | ? |
| Camion | ? | 25 % |

<details><summary>Voir le corrigé</summary>

| Bien | Durée | Taux |
|---|---|---|
| Entrepôt | 25 ans | 100 / 25 = **4 %** |
| Mobilier | 100 / 10 = **10 ans** | 10 % |
| Ordinateurs | 5 ans | **20 %** |
| Machine | 8 ans | **12,5 %** |
| Camion | 100 / 25 = **4 ans** | 25 % |

</details>

### Exercice 3 — Calculer une première annuité

1. Un matériel informatique de 48 000 DH, amorti à 20 %, est acquis et mis en service le 17/10/2025. Calculez la dotation de 2025.
2. Une machine de 150 000 DH, amortie à 10 %, est acquise le 28/06/2025 et mise en service le 01/09/2025. L'entreprise choisit de partir de la mise en service. Calculez la dotation de 2025.
3. Des frais de publicité de 40 000 DH sont engagés le 22/11/2025 et amortis sur 5 ans. Calculez la dotation de 2025.

<details><summary>Voir le corrigé</summary>

1. D'octobre à décembre : 3 mois. 48 000 × 20 % × 3/12 = **2 400 DH**.
2. De septembre à décembre : 4 mois. 150 000 × 10 % × 4/12 = **5 000 DH**.
3. Les non-valeurs s'amortissent sur l'exercice entier : 40 000 × 20 % = **8 000 DH**.

</details>

### Exercice 4 — Cumul et valeur nette

La société HYDRO-ZIZ a acquis le 11/02/2023 une pompe de 126 000 DH amortie sur 10 ans.

1. Calculez le cumul d'amortissements au 31/12/2025.
2. Calculez la VNA à cette date.
3. En quelle année la dernière annuité sera-t-elle constatée, et pour quel montant ?

<details><summary>Voir le corrigé</summary>

1. Nombre de mois : 11 (février à décembre 2023) + 24 = 35 mois. Cumul = 126 000 × 10 % × 35/12 = **36 750 DH**.
2. VNA = 126 000 − 36 750 = **89 250 DH**.
3. Durée totale 120 mois : 11 mois en 2023, puis 9 années complètes de 2024 à 2032 (108 mois). Il reste 1 mois en **2033** : 126 000 × 10 % × 1/12 = **1 050 DH**.

</details>

### Exercice 5 — Retrouver un taux et une durée

Extrait de la balance avant inventaire au 31/12/2025 de la société RIAD CONSTRUCTION :

- 2321 Bâtiments : 1 200 000 DH (débiteur) ;
- 28321 Amortissements des bâtiments : 232 000 DH (créditeur).

Le bâtiment, seul de sa catégorie, a été acquis le 14/03/2020. Les amortissements de 2025 ne sont pas encore enregistrés. Calculez le taux et la durée de vie.

<details><summary>Voir le corrigé</summary>

La balance est établie **avant inventaire** : le cumul de 232 000 DH s'arrête au 31/12/2024.

Nombre de mois : 10 (mars à décembre 2020) + 48 (2021 à 2024) = 58 mois.

$$232\,000 = 1\,200\,000 \times \frac{t}{100} \times \frac{58}{12}$$

$$t = \frac{232\,000 \times 12 \times 100}{1\,200\,000 \times 58} = 4\,\%$$

Durée de vie : 100 / 4 = **25 ans**.

</details>

### Exercice 6 — Retrouver une date d'acquisition

Un matériel industriel de 96 000 DH est amorti au taux constant de 15 %. Au 31/12/2025, après inventaire, son cumul d'amortissements est de 50 400 DH.

1. Déterminez la date d'acquisition.
2. Calculez la VNA au 31/12/2025.

<details><summary>Voir le corrigé</summary>

1. Annuité pleine : 96 000 × 15 % = 14 400 DH, soit 1 200 DH par mois. Nombre de mois : 50 400 / 1 200 = 42 mois.

42 mois = 36 mois (2023, 2024 et 2025) + 6 mois en 2022, de juillet à décembre. Le matériel a été acquis en **juillet 2022**.

2. VNA = 96 000 − 50 400 = **45 600 DH**.

</details>

### Exercice 7 — Frais préliminaires et extrait de bilan

L'extrait du bilan au 31/12/2024 de la société NOUR TEXTILE indique : frais préliminaires, brut 45 000 DH, net 18 000 DH. Ces frais de constitution sont amortis sur 5 ans.

1. Que représente la différence entre le brut et le net ?
2. En quelle année les frais ont-ils été engagés ?
3. Donnez la dotation de 2025 et l'année du retrait.

<details><summary>Voir le corrigé</summary>

1. 45 000 − 18 000 = 27 000 DH : c'est le **cumul des amortissements** au 31/12/2024.
2. Annuité : 45 000 × 20 % = 9 000 DH. Le cumul représente 27 000 / 9 000 = 3 annuités : 2022, 2023 et 2024. Les frais ont été engagés en **2022**.
3. Dotation de 2025 : **9 000 DH**. La cinquième annuité est celle de 2026 : le retrait se fait au **31/12/2026**.

</details>
`,
    resume: md`
## L'essentiel — L'amortissement : définition, taux et cumul

- L'**amortissement** répartit le coût d'une immobilisation sur sa durée probable d'utilisation.
- **VE** = prix d'achat net HT + frais accessoires. La TVA récupérable est exclue.
- **Taux** = 100 / durée ; **durée** = 100 / taux.
- **Annuité constante** = VE × t % ; en cours d'année, on multiplie par n/12.
- Le calcul commence le **premier jour du mois** d'acquisition ou de mise en service.
- **Cumul** = VE × t % × (nombre total de mois / 12) ; **VNA** = VE − cumul.
- **Non-valeurs** : annuité entière sans prorata, retrait du bilan en fin d'amortissement.
- Terrains, fonds commercial et titres ne s'amortissent pas.
- Au bilan, **brut − net = cumul des amortissements**.
- Pour retrouver un taux, une date ou une valeur d'entrée, on part de la formule du cumul et on isole l'inconnue.
- Avant inventaire, le cumul de la balance s'arrête à l'exercice précédent.
`,
    qcm: [
      { q: "Une machine dure 8 ans. Son taux d'amortissement constant est :", choix: ["8 %", "10 %", "12,5 %", "80 %"], bonne: 2, explication: "100 / 8 = 12,5 %." },
      { q: "Prix HT 100 000, TVA 20 000, installation 5 000 HT. La valeur d'entrée est :", choix: ["105 000", "125 000", "120 000", "100 000"], bonne: 0, explication: "Prix HT + frais accessoires ; la TVA récupérable est exclue." },
      { q: "Quel bien ne s'amortit pas ?", choix: ["Un camion", "Un brevet", "Un bâtiment", "Un fonds commercial"], bonne: 3, explication: "Le fonds commercial ne s'use pas régulièrement : il peut seulement être provisionné." },
      { q: "Un bien est acheté le 26/09/2025. Combien de mois compte-t-on en 2025 ?", choix: ["3", "4", "9", "12"], bonne: 1, explication: "Le mois d'achat compte en entier : septembre, octobre, novembre, décembre." },
      { q: "Des frais de constitution de 50 000 DH engagés en novembre, amortis sur 5 ans. Première annuité :", choix: ["10 000 DH", "1 667 DH", "833 DH", "50 000 DH"], bonne: 0, explication: "Pas de prorata pour les non-valeurs : 50 000 × 20 %." },
      { q: "VE 80 000 DH, cumul 50 000 DH. La VNA est :", choix: ["130 000 DH", "50 000 DH", "30 000 DH", "80 000 DH"], bonne: 2, explication: "80 000 − 50 000 = 30 000." },
      { q: "VE 120 000 DH, taux 10 %, cumul 42 000 DH. Le bien a servi :", choix: ["36 mois", "42 mois", "35 mois", "48 mois"], bonne: 1, explication: "12 000 DH par an, soit 1 000 DH par mois : 42 000 / 1 000 = 42 mois." },
      { q: "Au 31/12/2025, un bien a été amorti pendant 15 mois. Il a été acquis en :", choix: ["Janvier 2024", "Mars 2024", "Décembre 2024", "Octobre 2024"], bonne: 3, explication: "12 mois en 2025 et 3 mois en 2024 : octobre, novembre, décembre." },
      { q: "Au bilan, la différence entre le brut et le net d'un matériel représente :", choix: ["La dotation de l'année", "Le cumul des amortissements", "Le prix de vente", "La TVA"], bonne: 1, explication: "La colonne « Amortissements et provisions » contient tout ce qui a été amorti depuis l'achat." },
      { q: "Dans une balance avant inventaire au 31/12/2025, le cumul d'amortissements s'arrête au :", choix: ["31/12/2024", "31/12/2025", "01/12/2025", "30/06/2025"], bonne: 0, explication: "La dotation de 2025 n'est pas encore enregistrée." },
      { q: "Une camionnette totalement amortie mais toujours utilisée :", choix: ["Est retirée du bilan", "Continue d'être amortie", "Reste au bilan avec une VNA nulle", "Est réévaluée"], bonne: 2, explication: "Seules les immobilisations en non-valeurs sont retirées à la fin de l'amortissement." },
      { q: "Le taux de 25 % correspond à une durée de :", choix: ["25 ans", "2,5 ans", "5 ans", "4 ans"], bonne: 3, explication: "100 / 25 = 4 ans." },
    ],
  },

  "amortissements-dotations-ecritures-et-cessions": {
    cours: md`
## Introduction

Le 14 août 2025, la société AGRI-MOULOUYA, à Berkane, vend l'un de ses camions 110 000 DH et encaisse un chèque. Le comptable range la pièce dans un tiroir et n'écrit rien. Au 31 décembre, le camion figure toujours à l'actif, son amortissement s'arrête à 2024 et la banque ne correspond pas. Trois corrections sont nécessaires, dans un ordre précis.

Ce chapitre traite les deux moments où l'amortissement entre au journal : chaque 31 décembre, avec la **dotation** ; et le jour où le bien quitte l'entreprise, avec la **cession**. Le national y consacre chaque année plusieurs points, souvent autour d'une cession non enregistrée.

> La **dotation aux amortissements** est la charge de l'exercice qui correspond à la perte de valeur d'une immobilisation. Elle augmente le cumul d'amortissements, qui vient en diminution de la valeur du bien à l'actif.

## I. Enregistrer la dotation annuelle

### 1. Le schéma de l'écriture

On débite un compte de charges (619) et on crédite un compte d'amortissements (28). Le compte du bien lui-même n'est jamais touché : il garde sa valeur d'entrée.

| Type d'immobilisation | Compte débité | Compte crédité |
|---|---|---|
| Non-valeurs (211) | 6191 D.E.A. de l'immobilisation en non-valeurs | 28111 frais de constitution, 28113 augmentation du capital, 28117 publicité |
| Incorporelles (222) | 6192 D.E.A. des immobilisations incorporelles | 2822 Amortissements des brevets, marques, droits et valeurs similaires |
| Corporelles (232 à 235) | 6193 D.E.A. des immobilisations corporelles | 28321 bâtiments, 28331 installations techniques, 28332 matériel et outillage, 2834 transport, 28351 mobilier de bureau, 28352 matériel de bureau, 28355 matériel informatique |

D.E.A. est l'abréviation officielle de « Dotations d'exploitation aux amortissements ». Astuce : le compte d'amortissement s'obtient en glissant un **8** après le 2. Le matériel de transport 2340 donne 2834, le bâtiment 2321 donne 28321.

### 2. Exemple d'écriture groupée

Au 31/12/2025, AGRI-MOULOUYA calcule quatre dotations : frais de publicité 30 000 DH sur 5 ans, bâtiment 900 000 DH à 4 %, matériel et outillage 180 000 DH à 10 %, mobilier de bureau 40 000 DH à 10 %. Tous ces biens ont été acquis avant 2025.

| Date | Comptes | Débit | Crédit |
|---|---|---|---|
| 31/12/2025 | 6191 D.E.A. de l'immobilisation en non-valeurs | 6 000 | |
| | 28117 Amortissements des frais de publicité | | 6 000 |
| | *Dotation de l'exercice 2025* | | |
| 31/12/2025 | 6193 D.E.A. des immobilisations corporelles | 58 000 | |
| | 28321 Amortissements des bâtiments | | 36 000 |
| | 28332 Amortissements du matériel et outillage | | 18 000 |
| | 28351 Amortissements du mobilier de bureau | | 4 000 |
| | *Dotations de l'exercice 2025* | | |

Une seule ligne au débit suffit pour toutes les immobilisations corporelles, mais il faut une ligne au crédit par nature de bien.

### 3. Le retrait des non-valeurs

Quand des frais préliminaires sont amortis à 100 %, on les sort du bilan. Supposons que 2025 soit la cinquième et dernière année des frais de publicité.

| Date | Comptes | Débit | Crédit |
|---|---|---|---|
| 31/12/2025 | 28117 Amortissements des frais de publicité | 30 000 | |
| | 2117 Frais de publicité | | 30 000 |
| | *Retrait des frais de publicité* | | |

On passe toujours la dernière dotation **avant** le retrait.

## II. La cession d'une immobilisation

> La **cession** est la sortie d'une immobilisation du patrimoine contre un prix. Elle entraîne trois écritures : la constatation du prix, la dotation de l'exercice de cession et la sortie du bien.

### 1. Constater le prix de cession

| Mode de règlement | Débit | Crédit |
|---|---|---|
| Au comptant par chèque | 5141 Banques | 751 Produits des cessions des immobilisations |
| En espèces | 5161 Caisses | 751 |
| À crédit | 3481 Créances sur cessions d'immobilisations | 751 |

Le compte 751 se détaille selon le bien : **7512** immobilisation incorporelle, **7513** corporelle, **7514** financière. La vente d'une immobilisation n'est pas une vente de marchandises : on n'utilise jamais 7111 ni 3421. Au bac, la régularisation de la TVA en cas de cession n'est pas au programme.

### 2. La dotation de l'exercice de cession

Le bien a encore servi du 1er janvier jusqu'à sa vente. Le programme fixe la règle : on compte tous les mois jusqu'au **mois de cession compris**, quel que soit le jour.

### 3. La sortie du bien

On solde le cumul d'amortissements et la valeur d'entrée. La différence est la valeur nette d'amortissements (VNA), qui passe en charge non courante : **6512** pour un bien incorporel, **6513** pour un bien corporel, **6514** pour des titres.

### 4. Le résultat de cession

$$\text{Résultat de cession} = \text{Prix de cession} - \text{VNA}$$

Positif, c'est une **plus-value** ; négatif, une **moins-value**. Aucun compte ne l'enregistre directement : il se lit en comparant 7513 et 6513 dans le résultat non courant.

## III. Un cas suivi du début à la fin : le camion d'AGRI-MOULOUYA

**Données.** Camion acquis le 08/03/2022, valeur d'entrée 270 000 DH, taux constant 20 %. Cession le 14/08/2025 par chèque, 110 000 DH. Aucune écriture n'a été passée.

**Étape 1 : les calculs.**

- Dotation de 2025, de janvier à août : 270 000 × 20 % × 8/12 = 36 000 DH.
- Nombre total de mois : 10 (2022) + 24 (2023 et 2024) + 8 (2025) = 42 mois.
- Cumul : 270 000 × 20 % × 42/12 = 189 000 DH.
- VNA : 270 000 − 189 000 = 81 000 DH.
- Résultat de cession : 110 000 − 81 000 = + 29 000 DH, une plus-value.

**Étape 2 : les écritures.**

| Date | Comptes | Débit | Crédit |
|---|---|---|---|
| 31/12/2025 | 5141 Banques | 110 000 | |
| | 7513 Produits des cessions des immobilisations corporelles | | 110 000 |
| | *Cession du camion* | | |
| 31/12/2025 | 6193 D.E.A. des immobilisations corporelles | 36 000 | |
| | 2834 Amortissements du matériel de transport | | 36 000 |
| | *Dotation complémentaire 2025* | | |
| 31/12/2025 | 2834 Amortissements du matériel de transport | 189 000 | |
| | 6513 V.N.A. des immobilisations corporelles cédées | 81 000 | |
| | 2340 Matériel de transport | | 270 000 |
| | *Sortie du camion cédé* | | |

**Étape 3 : le contrôle.** Le compte 2340 a perdu exactement la valeur d'entrée du camion, et 189 000 + 81 000 = 270 000 DH.

## IV. Les autres cas de sortie

- **Bien totalement amorti.** La VNA est nulle : la sortie se limite à 28xx au débit et 23xx au crédit. Tout le prix de vente est une plus-value.
- **Mise au rebut.** Le bien n'est plus utilisable et personne ne l'achète. Il n'y a pas de prix, donc pas de compte 751. On passe la dotation, puis la sortie ; la VNA restante est une perte.
- **Cession déjà enregistrée en partie.** Certains sujets précisent que le chèque a été comptabilisé à la date de vente. Il reste alors deux écritures : la dotation et la sortie.

## V. Compléter les tableaux des états de synthèse

Le national fait suivre les écritures de deux extraits à compléter. Reprenons AGRI-MOULOUYA. Son matériel de transport valait 630 000 DH au 01/01/2025 : le camion cédé (270 000) et un autre camion de 360 000 DH, acquis le 02/01/2024 et amorti à 20 %.

**Extrait du tableau des immobilisations autres que financières**

| Nature | Montant brut début exercice | Augmentation | Diminution | Montant brut fin exercice |
|---|---|---|---|---|
| Matériel de transport | 630 000 | – | 270 000 | 360 000 |

**Extrait du tableau des amortissements**

| Nature | Cumul début exercice | Dotation de l'exercice | Amortissements sur immobilisations sorties | Cumul fin exercice |
|---|---|---|---|---|
| Matériel de transport | 225 000 | 108 000 | 189 000 | 144 000 |

Détail : au début, 153 000 pour le camion cédé (34 mois) et 72 000 pour l'autre. La dotation réunit 36 000 et 72 000. Le cumul de fin, 225 000 + 108 000 − 189 000 = 144 000 DH, correspond bien à deux années du camion conservé.

$$\text{Cumul fin} = \text{Cumul début} + \text{Dotations} - \text{Amortissements sur sorties}$$

## VI. Les erreurs à éviter

- **Oublier la dotation complémentaire.** Sans elle, le cumul est faux et la VNA aussi.
- **Créditer le bien du prix de vente.** Le compte 2340 sort pour sa valeur d'**entrée**.
- **Compter une année entière** pour un bien vendu en août.
- **Mélanger les codes.** Un brevet utilise 6192, 2822, 6512 et 7512 ; un camion utilise 6193, 2834, 6513 et 7513.
- **Garder l'amortissement après la vente.** Le bien cédé ne doit plus apparaître ni en 23 ni en 28.
- **Appeler « perte » la VNA.** C'est la valeur comptable sortie ; la perte ou le gain dépend du prix.

## VII. La méthode à l'examen

1. Tracez un axe : date d'acquisition, 31 décembre de chaque année, date de cession.
2. Calculez dans l'ordre : dotation, cumul, VNA, résultat.
3. Relevez ce qui est **déjà** enregistré dans la balance ou dans l'observation du sujet.
4. Passez les écritures dans l'ordre prix, dotation, sortie.
5. Vérifiez l'équilibre de l'écriture de sortie : cumul + VNA = valeur d'entrée.

## VIII. Trois questions que posent les élèves

**Pourquoi la VNA est-elle une charge ?** Parce que l'entreprise perd un bien qui valait encore cette somme dans ses comptes. Le prix de vente, enregistré en produit, compense cette perte en tout ou en partie.

**Peut-on créditer 7513 de la plus-value seulement ?** Non. Le principe de clarté interdit la compensation : le prix entier va en 7513 et la VNA entière en 6513.

**Que faire si la cession porte sur un bien amorti en dégressif ?** La démarche est identique. Seul le calcul de la dotation change : on applique le taux dégressif à la VNA de début d'exercice, puis le prorata jusqu'au mois de cession compris.

## Cas guidé — Un bien acheté et vendu la même année

Une imprimante professionnelle de 60 000 DH, amortie à 20 %, est acquise le 10/02/2025 et cédée le 05/09/2025 pour 55 000 DH par chèque. Il n'y a aucun cumul antérieur : tout se joue en 2025.

- Mois comptés : de février à septembre compris, soit 8 mois.
- Dotation : 60 000 × 20 % × 8/12 = 8 000 DH.
- VNA : 60 000 − 8 000 = 52 000 DH.
- Résultat : 55 000 − 52 000 = 3 000 DH, une plus-value.

Dans le tableau des immobilisations, ce bien apparaît deux fois sur la même ligne : 60 000 DH en augmentation et 60 000 DH en diminution. Le montant brut de fin d'exercice ne change pas, mais les deux mouvements doivent être visibles.
`,
    exercices: md`
### Exercice 1 — Enregistrer des dotations

Au 31/12/2025, la société ATELIERS SAHARA calcule les dotations suivantes : frais d'augmentation du capital 8 400 DH ; brevet 13 500 DH ; installations techniques 46 000 DH ; matériel de transport 61 000 DH ; matériel informatique 9 200 DH.

Passez les écritures nécessaires.

<details><summary>Voir le corrigé</summary>

| Date | Comptes | Débit | Crédit |
|---|---|---|---|
| 31/12/2025 | 6191 D.E.A. de l'immobilisation en non-valeurs | 8 400 | |
| | 28113 Amortissements des frais d'augmentation du capital | | 8 400 |
| | *Dotation 2025* | | |
| 31/12/2025 | 6192 D.E.A. des immobilisations incorporelles | 13 500 | |
| | 2822 Amortissements des brevets, marques, droits et valeurs similaires | | 13 500 |
| | *Dotation 2025* | | |
| 31/12/2025 | 6193 D.E.A. des immobilisations corporelles | 116 200 | |
| | 28331 Amortissements des installations techniques | | 46 000 |
| | 2834 Amortissements du matériel de transport | | 61 000 |
| | 28355 Amortissements du matériel informatique | | 9 200 |
| | *Dotations 2025* | | |

</details>

### Exercice 2 — Dernière annuité et retrait

La société LUXDÉCOR a engagé des frais de constitution le 19/06/2021. Le cumul d'amortissements au 01/01/2025 est de 36 800 DH et l'annuité de 9 200 DH.

1. Calculez le nombre d'exercices déjà amortis et la durée totale, sachant que 2025 est le dernier exercice.
2. Retrouvez le montant des frais.
3. Passez les écritures au 31/12/2025.

<details><summary>Voir le corrigé</summary>

1. 36 800 / 9 200 = 4 exercices (2021 à 2024). Avec 2025, la durée est de **5 ans**.
2. 9 200 × 5 = **46 000 DH**.
3. Écritures :

| Date | Comptes | Débit | Crédit |
|---|---|---|---|
| 31/12/2025 | 6191 D.E.A. de l'immobilisation en non-valeurs | 9 200 | |
| | 28111 Amortissements des frais de constitution | | 9 200 |
| | *Dotation 2025* | | |
| 31/12/2025 | 28111 Amortissements des frais de constitution | 46 000 | |
| | 2111 Frais de constitution | | 46 000 |
| | *Retrait des frais de constitution* | | |

</details>

### Exercice 3 — Cession à crédit non enregistrée

La société DATA-RIF a acquis le 06/05/2022 du matériel informatique pour 90 000 DH, amorti à 20 %. Elle le cède à crédit le 19/10/2025 pour 24 000 DH. Rien n'a été comptabilisé.

1. Calculez la dotation de 2025, le cumul, la VNA et le résultat de cession.
2. Passez toutes les écritures de régularisation.

<details><summary>Voir le corrigé</summary>

1. Dotation 2025 (janvier à octobre) : 90 000 × 20 % × 10/12 = **15 000 DH**.

Nombre de mois : 8 + 24 + 10 = 42. Cumul : 90 000 × 20 % × 42/12 = **63 000 DH**.

VNA : 90 000 − 63 000 = **27 000 DH**. Résultat : 24 000 − 27 000 = **− 3 000 DH**, une moins-value.

2. Écritures :

| Date | Comptes | Débit | Crédit |
|---|---|---|---|
| 31/12/2025 | 3481 Créances sur cessions d'immobilisations | 24 000 | |
| | 7513 Produits des cessions des immobilisations corporelles | | 24 000 |
| | *Cession du matériel informatique* | | |
| 31/12/2025 | 6193 D.E.A. des immobilisations corporelles | 15 000 | |
| | 28355 Amortissements du matériel informatique | | 15 000 |
| | *Dotation complémentaire 2025* | | |
| 31/12/2025 | 28355 Amortissements du matériel informatique | 63 000 | |
| | 6513 V.N.A. des immobilisations corporelles cédées | 27 000 | |
| | 2355 Matériel informatique | | 90 000 |
| | *Sortie du matériel cédé* | | |

</details>

### Exercice 4 — Cession d'un brevet, prix déjà enregistré

La société BIOLAB a acquis un brevet le 11/02/2021 pour 120 000 DH, amorti à 20 %. Elle le cède le 30/06/2025 pour 22 000 DH par chèque. L'encaissement a été enregistré à sa date.

Passez les écritures restantes au 31/12/2025 et calculez le résultat de cession.

<details><summary>Voir le corrigé</summary>

- Dotation 2025 (6 mois) : 120 000 × 20 % × 6/12 = 12 000 DH.
- Mois : 11 + 36 + 6 = 53. Cumul : 24 000 × 53/12 = 106 000 DH.
- VNA : 14 000 DH. Résultat : 22 000 − 14 000 = **+ 8 000 DH** (plus-value).

| Date | Comptes | Débit | Crédit |
|---|---|---|---|
| 31/12/2025 | 6192 D.E.A. des immobilisations incorporelles | 12 000 | |
| | 2822 Amortissements des brevets, marques, droits et valeurs similaires | | 12 000 |
| | *Dotation complémentaire 2025* | | |
| 31/12/2025 | 2822 Amortissements des brevets, marques, droits et valeurs similaires | 106 000 | |
| | 6512 V.N.A. des immobilisations incorporelles cédées | 14 000 | |
| | 2220 Brevets, marques, droits et valeurs similaires | | 120 000 |
| | *Sortie du brevet cédé* | | |

</details>

### Exercice 5 — Compléter les tableaux

Au 01/01/2025, le mobilier de bureau de la société CABINET ZERHOUN vaut 150 000 DH et ses amortissements s'élèvent à 49 000 DH. Tout le mobilier est amorti à 10 %. En 2025 :

- cession le 31/03/2025 d'un lot de 40 000 DH acquis le 01/01/2021 ;
- acquisition le 01/07/2025 d'un nouveau lot de 60 000 DH.

Complétez l'extrait du tableau des immobilisations et celui du tableau des amortissements.

<details><summary>Voir le corrigé</summary>

**Calculs**

- Lot cédé : dotation 2025 de 40 000 × 10 % × 3/12 = 1 000 DH ; cumul à la sortie : 16 000 + 1 000 = 17 000 DH.
- Mobilier conservé (110 000 DH) : 11 000 DH.
- Nouveau lot : 60 000 × 10 % × 6/12 = 3 000 DH.
- Dotation totale : 15 000 DH.

| Immobilisations | Brut début | Augmentation | Diminution | Brut fin |
|---|---|---|---|---|
| Mobilier de bureau | 150 000 | 60 000 | 40 000 | **170 000** |

| Amortissements | Cumul début | Dotation | Sorties | Cumul fin |
|---|---|---|---|---|
| Mobilier de bureau | 49 000 | 15 000 | 17 000 | **47 000** |

</details>

### Exercice 6 — Retrouver un prix de cession

Une machine de 160 000 DH a été cédée. Le comptable a passé l'écriture de sortie avec un cumul d'amortissements de 118 000 DH. Le dirigeant se souvient seulement d'une moins-value de 7 000 DH.

1. Calculez la VNA.
2. Retrouvez le prix de cession.
3. Quel serait le résultat si le prix avait été de 50 000 DH ?

<details><summary>Voir le corrigé</summary>

1. VNA = 160 000 − 118 000 = **42 000 DH**.
2. Prix − 42 000 = − 7 000, donc prix = **35 000 DH**.
3. 50 000 − 42 000 = **+ 8 000 DH**, une plus-value.

</details>

### Exercice 7 — Corriger l'erreur d'un stagiaire

Une camionnette de 180 000 DH, totalement amortie, a été vendue 45 000 DH par chèque le 20/11/2025. Le stagiaire a passé : débit 5141 Banques 45 000 ; crédit 2340 Matériel de transport 45 000.

Expliquez l'erreur et passez les écritures de correction.

<details><summary>Voir le corrigé</summary>

Le stagiaire a diminué le bien du **prix de vente**, alors que le prix est un produit non courant et que le bien doit sortir pour sa valeur d'entrée. La camionnette étant totalement amortie, il n'y a pas de dotation et la VNA est nulle.

| Date | Comptes | Débit | Crédit |
|---|---|---|---|
| 31/12/2025 | 2340 Matériel de transport | 45 000 | |
| | 7513 Produits des cessions des immobilisations corporelles | | 45 000 |
| | *Rectification du prix de cession* | | |
| 31/12/2025 | 2834 Amortissements du matériel de transport | 180 000 | |
| | 2340 Matériel de transport | | 180 000 |
| | *Sortie de la camionnette cédée* | | |

Résultat de cession : + 45 000 DH.

</details>
`,
    resume: md`
## L'essentiel — Dotations, écritures et cessions

- **Dotation** : 6191 (non-valeurs), 6192 (incorporelles) ou 6193 (corporelles) au débit ; compte 28 correspondant au crédit.
- Le compte d'amortissement se forme en ajoutant un **8** après le 2 : 2340 → 2834, 2321 → 28321.
- **Retrait des non-valeurs** amorties à 100 % : 28111, 28113 ou 28117 au débit ; 2111, 2113 ou 2117 au crédit.
- **Cession** : trois écritures — prix, dotation complémentaire, sortie.
- Prix : 5141, 5161 ou **3481** au débit ; 7512 ou 7513 au crédit.
- La dotation de l'année de cession va de janvier au **mois de cession compris**.
- Sortie : cumul (28) et VNA (6512 ou 6513) au débit ; valeur d'entrée au crédit.
- **Résultat de cession** = prix de cession − VNA ; il fait partie du résultat non courant.
- Bien totalement amorti : VNA nulle. Mise au rebut : pas de prix, donc pas de compte 751.
- **Tableau des amortissements** : cumul fin = cumul début + dotations − amortissements des biens sortis.
- La régularisation de la TVA sur cession n'est pas au programme.
`,
    qcm: [
      { q: "La dotation d'un matériel de transport s'enregistre :", choix: ["6193 au débit, 2340 au crédit", "2834 au débit, 6193 au crédit", "6193 au débit, 2834 au crédit", "6191 au débit, 2834 au crédit"], bonne: 2, explication: "Charge au débit, amortissement au crédit ; le compte 2340 ne bouge pas." },
      { q: "Une immobilisation corporelle est vendue à crédit. On débite :", choix: ["3481", "3421", "5141", "7513"], bonne: 0, explication: "3481 Créances sur cessions d'immobilisations. Le compte 3421 est réservé aux clients." },
      { q: "Un bien est cédé le 05/09/2025. La dotation de 2025 porte sur :", choix: ["8 mois", "12 mois", "4 mois", "9 mois"], bonne: 3, explication: "Le mois de cession est compris, quel que soit le jour." },
      { q: "VE 100 000, cumul à la cession 65 000, prix 40 000. Le résultat de cession est :", choix: ["−25 000", "+5 000", "+40 000", "−5 000"], bonne: 1, explication: "VNA = 35 000 ; 40 000 − 35 000 = +5 000." },
      { q: "La VNA d'un brevet cédé est portée au compte :", choix: ["6513", "6514", "6512", "7512"], bonne: 2, explication: "6512 concerne les immobilisations incorporelles." },
      { q: "Le compte 2355 sort du bilan pour :", choix: ["Sa valeur d'entrée", "Son prix de vente", "Sa VNA", "Son cumul d'amortissements"], bonne: 0, explication: "On crédite toujours la valeur d'origine." },
      { q: "Après la dernière dotation, les frais de publicité sont retirés par l'écriture :", choix: ["2117 au débit, 28117 au crédit", "6191 au débit, 2117 au crédit", "6513 au débit, 2117 au crédit", "28117 au débit, 2117 au crédit"], bonne: 3, explication: "On solde l'amortissement et les frais, pour leur montant total." },
      { q: "Cumul début 80 000, dotation 25 000, amortissements sur sorties 40 000. Cumul fin :", choix: ["145 000", "65 000", "105 000", "15 000"], bonne: 1, explication: "80 000 + 25 000 − 40 000 = 65 000." },
      { q: "La vente d'un camion totalement amorti pour 30 000 DH dégage :", choix: ["Une plus-value de 30 000 DH", "Une moins-value de 30 000 DH", "Un résultat nul", "Un chiffre d'affaires de 30 000 DH"], bonne: 0, explication: "La VNA est nulle : tout le prix est un gain non courant." },
      { q: "Lors d'une mise au rebut sans contrepartie, on n'utilise pas :", choix: ["Le compte 28", "Le compte 6193", "Le compte 7513", "Le compte du bien"], bonne: 2, explication: "Il n'y a pas de prix de cession." },
      { q: "Le résultat de cession d'une immobilisation fait partie du résultat :", choix: ["D'exploitation", "Non courant", "Financier", "Après impôts seulement"], bonne: 1, explication: "Les comptes 651 et 751 appartiennent au non courant." },
      { q: "Le chèque de cession a été enregistré à sa date. Au 31/12, il reste à passer :", choix: ["Rien", "Le prix et la sortie", "Seulement la dotation", "La dotation complémentaire et la sortie"], bonne: 3, explication: "Seul le prix est déjà en comptabilité." },
    ],
  },

  "plans-et-tableaux-d-amortissement": {
    cours: md`
## Introduction

Deux entreprises de Tanger achètent la même machine le même jour. La première l'amortit en parts égales. La seconde passe presque 40 % du coût en charge dès la première année. Aucune ne triche : elles ont choisi deux **modes d'amortissement** différents. Au bout de cinq ans, le total est identique ; seul le rythme change.

Pour suivre ce rythme année par année, le comptable dresse un tableau : le **plan d'amortissement**. Le programme attend quatre gestes : lire un plan, le compléter, le remplir et l'établir en entier. Ce chapitre vous montre les deux modes, et surtout le moment délicat du mode dégressif, celui où l'on bascule vers le taux constant.

> Le **plan d'amortissement** est un tableau qui répartit, exercice par exercice, la valeur d'entrée d'une immobilisation sur sa durée probable de vie.

## I. Le plan selon le mode constant

> Dans le mode **constant** (ou linéaire), toutes les annuités pleines sont égales. On applique le même taux à la même base : la valeur d'entrée.

### 1. Le modèle

| Période | Valeur d'entrée | Annuité | Amortissements cumulés | Valeur nette d'amortissements |
|---|---|---|---|---|

Trois règles de remplissage :

- l'annuité vaut VE × taux, avec un prorata la première et la dernière année si l'achat a lieu en cours d'exercice ;
- le cumul d'une ligne est le cumul de la ligne précédente plus l'annuité ;
- la VNA est la valeur d'entrée moins le cumul.

### 2. Bien acquis en cours d'exercice

La société TINGIS PLAST acquiert le 16/04/2022 une machine de 180 000 DH, durée 5 ans, taux 20 %. L'annuité pleine est de 36 000 DH. En 2022, elle a servi 9 mois : 27 000 DH. En 2027, il reste 3 mois : 9 000 DH.

| Période | Valeur d'entrée | Annuité | Amortissements cumulés | VNA |
|---|---|---|---|---|
| 2022 | 180 000 | 27 000 | 27 000 | 153 000 |
| 2023 | 180 000 | 36 000 | 63 000 | 117 000 |
| 2024 | 180 000 | 36 000 | 99 000 | 81 000 |
| 2025 | 180 000 | 36 000 | 135 000 | 45 000 |
| 2026 | 180 000 | 36 000 | 171 000 | 9 000 |
| 2027 | 180 000 | 9 000 | 180 000 | 0 |

Un bien de 5 ans acquis en cours d'année occupe **six lignes**. Acquis en janvier, il en occupe cinq.

**Contrôle.** La dernière VNA est nulle et le dernier cumul est égal à la valeur d'entrée.

## II. Le plan selon le mode dégressif

### 1. Le principe

> Dans le mode **dégressif**, les annuités sont fortes au début puis diminuent. On applique un taux majoré à la **valeur nette d'amortissements** du début de période.

Ce mode encourage l'investissement : une charge plus élevée les premières années signifie un impôt plus faible au moment où l'entreprise vient de payer sa machine. Il concerne les biens d'équipement acquis par l'entreprise ; les immeubles et les voitures de tourisme en sont exclus.

### 2. Le taux dégressif

$$\text{Taux dégressif} = \text{Taux constant} \times \text{Coefficient fiscal}$$

| Durée de vie | Coefficient |
|---|---|
| 3 ou 4 ans | 1,5 |
| 5 ou 6 ans | 2 |
| Plus de 6 ans | 3 |

**Exemple.** Durée 5 ans : taux constant 20 %, taux dégressif 20 × 2 = 40 %. Durée 10 ans : 10 % × 3 = 30 %.

### 3. Le passage au taux constant

Si l'on appliquait toujours 40 % à la valeur restante, on n'arriverait jamais à zéro. Le programme fixe donc une règle : dès que le **taux constant calculé sur la durée restante** dépasse le taux dégressif, on l'adopte, et on le garde jusqu'à la fin.

$$\text{Taux constant de la période} = \frac{12}{\text{Nombre de mois restant à courir}} \times 100$$

Pour un bien acquis en janvier, cela revient à diviser 100 par le nombre d'années restantes.

### 4. Bien acquis au début de l'exercice

Machine de 300 000 DH, acquise le 04/01/2022, durée 5 ans, coefficient 2, taux dégressif 40 %.

| Période | Base de calcul | Taux dégressif | Taux constant | Taux retenu | Annuité | Amortissements cumulés | VNA fin de période |
|---|---|---|---|---|---|---|---|
| 2022 | 300 000 | 40 % | 20 % | 40 % | 120 000 | 120 000 | 180 000 |
| 2023 | 180 000 | 40 % | 25 % | 40 % | 72 000 | 192 000 | 108 000 |
| 2024 | 108 000 | 40 % | 33,33 % | 40 % | 43 200 | 235 200 | 64 800 |
| 2025 | 64 800 | 40 % | 50 % | **50 %** | 32 400 | 267 600 | 32 400 |
| 2026 | 64 800 | 40 % | 50 % | **50 %** | 32 400 | 300 000 | 0 |

En 2025, il reste 2 ans : le taux constant devient 100/2 = 50 %, supérieur à 40 %. À partir de là, on applique les règles du mode constant : la **base reste fixée à 64 800 DH** et le taux à 50 %.

### 5. Bien acquis en cours d'exercice

La première annuité est réduite au prorata des mois, et le taux constant se calcule avec les **mois** restants.

Véhicule utilitaire de 320 000 DH acquis le 09/07/2022, durée 4 ans, coefficient 1,5. Taux constant 25 %, taux dégressif 37,5 %. La durée totale est de 48 mois, dont 6 en 2022.

| Période | Base de calcul | Taux dégressif | Taux constant | Taux retenu | Annuité | Amortissements cumulés | VNA fin de période |
|---|---|---|---|---|---|---|---|
| 2022 | 320 000 | 37,5 % | 25 % | 37,5 % | 60 000 | 60 000 | 260 000 |
| 2023 | 260 000 | 37,5 % | 28,57 % | 37,5 % | 97 500 | 157 500 | 162 500 |
| 2024 | 162 500 | 37,5 % | 40 % | **40 %** | 65 000 | 222 500 | 97 500 |
| 2025 | 162 500 | 37,5 % | 40 % | **40 %** | 65 000 | 287 500 | 32 500 |
| 2026 | 162 500 | 37,5 % | 40 % | **40 %** | 32 500 | 320 000 | 0 |

Suivez le calcul ligne par ligne :

- **2022** : 320 000 × 37,5 % × 6/12 = 60 000 DH.
- **2023** : il reste 42 mois, taux constant 12/42 = 28,57 %. On garde 37,5 %.
- **2024** : il reste 30 mois, taux constant 12/30 = 40 %. Il dépasse 37,5 % : on bascule. La base est désormais 162 500 DH.
- **2025** : même base, même taux, même annuité.
- **2026** : il reste 6 mois : 162 500 × 40 % × 6/12 = 32 500 DH.

## III. Comparer les deux modes

Reprenons la machine de 300 000 DH.

| Année | Annuité constante | Annuité dégressive | Écart |
|---|---|---|---|
| 2022 | 60 000 | 120 000 | + 60 000 |
| 2023 | 60 000 | 72 000 | + 12 000 |
| 2024 | 60 000 | 43 200 | − 16 800 |
| 2025 | 60 000 | 32 400 | − 27 600 |
| 2026 | 60 000 | 32 400 | − 27 600 |
| Total | 300 000 | 300 000 | 0 |

La somme des écarts est nulle. Le dégressif ne fait pas gagner d'argent : il **déplace** la charge vers les premières années, et retarde ainsi le paiement de l'impôt.

Pour l'enregistrement, le programme simplifie : la dotation dégressive se comptabilise exactement comme une dotation constante, avec 6193 au débit et le compte 28 au crédit.

## IV. Lire et compléter un plan : les questions du national

Un sujet donne rarement toutes les colonnes. Voici les relations à connaître.

- **Retrouver la valeur d'entrée** : première annuité + VNA de la première année. Une annuité de 72 000 DH en 2024 et une VNA de 198 000 DH donnent une valeur d'entrée de 270 000 DH.
- **Retrouver l'annuité** : VNA de l'année précédente − VNA de l'année.
- **Retrouver le cumul** : valeur d'entrée − VNA.
- **Reconnaître le mode** : si la base de calcul diminue chaque année, le plan est dégressif ; si elle est constante, il est linéaire.
- **Calculer la dotation suivante** en dégressif : VNA de fin de période × taux retenu, sans revenir au début.

**Exemple.** Le plan d'une machine acquise le 02/10/2023, durée 5 ans, coefficient 2, indique : annuité de 2023, 24 000 DH ; VNA fin 2023, 216 000 DH. La valeur d'entrée est de 240 000 DH. Contrôle : 240 000 × 40 % × 3/12 = 24 000 DH. L'annuité de 2024 est de 216 000 × 40 % = 86 400 DH.

## V. Les erreurs à éviter

- **Appliquer le taux dégressif à la valeur d'entrée** la deuxième année : la base est la VNA du début de période.
- **Oublier la comparaison des taux.** Les deux colonnes doivent être remplies à chaque ligne, même quand le taux dégressif l'emporte.
- **Faire diminuer la base après le passage au constant.** Une fois le taux constant retenu, la base est figée.
- **Calculer le taux constant en années** pour un bien acquis en cours d'exercice : 12/42 et non 1/3.
- **Se tromper de coefficient** : 5 ans donne 2, et non 1,5.
- **Appliquer le dégressif à une voiture de tourisme** ou à un immeuble.

## VI. La méthode à l'examen

1. Calculez au brouillon : taux constant, coefficient, taux dégressif, nombre de mois de la première année.
2. Tracez le tableau à la règle avec les intitulés exacts du modèle.
3. Remplissez **ligne par ligne**, jamais colonne par colonne : chaque ligne dépend de la VNA précédente.
4. À chaque ligne, calculez les mois restants et comparez les deux taux.
5. Terminez par le contrôle : VNA finale nulle, cumul final égal à la valeur d'entrée.

## VII. Trois questions que posent les élèves

**Que faire si les deux taux sont égaux ?** Le résultat est le même dans les deux cas. On peut passer au constant dès cette ligne.

**Pourquoi 2025 et 2026 gardent-elles la même base dans le plan ?** Parce qu'on applique les règles du mode constant : une base fixe et des annuités égales. On obtiendrait la même annuité en divisant la VNA restante par le temps restant.

**Une machine d'occasion peut-elle être amortie en dégressif ?** Le programme renvoie à l'administration fiscale, qui admet le dégressif pour les biens d'équipement neufs ou d'occasion. Au bac, le sujet indique toujours le mode et, le plus souvent, le coefficient.
`,
    exercices: md`
### Exercice 1 — Établir un plan constant

La société NORD EMBALLAGE acquiert le 05/10/2023 un chariot élévateur de 96 000 DH, durée 4 ans, mode constant. Présentez le plan d'amortissement complet.

<details><summary>Voir le corrigé</summary>

Taux : 25 %. Annuité pleine : 24 000 DH. En 2023 : 3 mois, soit 6 000 DH. En 2027 : 9 mois, soit 18 000 DH.

| Période | Valeur d'entrée | Annuité | Cumul | VNA |
|---|---|---|---|---|
| 2023 | 96 000 | 6 000 | 6 000 | 90 000 |
| 2024 | 96 000 | 24 000 | 30 000 | 66 000 |
| 2025 | 96 000 | 24 000 | 54 000 | 42 000 |
| 2026 | 96 000 | 24 000 | 78 000 | 18 000 |
| 2027 | 96 000 | 18 000 | 96 000 | 0 |

</details>

### Exercice 2 — Compléter un plan constant

Extrait du plan d'un matériel amorti au taux constant de 15 % :

| Période | Annuité | Cumul | VNA |
|---|---|---|---|
| 2022 | 10 500 | ? | ? |
| 2023 | 18 000 | ? | ? |
| 2024 | ? | ? | ? |

1. Retrouvez la valeur d'entrée.
2. Retrouvez le mois d'acquisition.
3. Complétez l'extrait.

<details><summary>Voir le corrigé</summary>

1. L'annuité pleine est celle de 2023 : 18 000 = VE × 15 %, donc VE = **120 000 DH**.
2. 10 500 = 18 000 × n/12, donc n = 7 mois. Le matériel a été acquis en **juin 2022**.
3. Extrait complété :

| Période | Annuité | Cumul | VNA |
|---|---|---|---|
| 2022 | 10 500 | 10 500 | 109 500 |
| 2023 | 18 000 | 28 500 | 91 500 |
| 2024 | 18 000 | 46 500 | 73 500 |

</details>

### Exercice 3 — Plan dégressif, acquisition en début d'exercice

La société FONDERIE DU GHARB acquiert le 03/01/2023 un four de 256 000 DH, durée 4 ans, mode dégressif. Établissez le plan complet.

<details><summary>Voir le corrigé</summary>

Taux constant 25 %, coefficient 1,5, taux dégressif 37,5 %.

| Période | Base | Dégressif | Constant | Retenu | Annuité | Cumul | VNA |
|---|---|---|---|---|---|---|---|
| 2023 | 256 000 | 37,5 % | 25 % | 37,5 % | 96 000 | 96 000 | 160 000 |
| 2024 | 160 000 | 37,5 % | 33,33 % | 37,5 % | 60 000 | 156 000 | 100 000 |
| 2025 | 100 000 | 37,5 % | 50 % | 50 % | 50 000 | 206 000 | 50 000 |
| 2026 | 100 000 | 37,5 % | 50 % | 50 % | 50 000 | 256 000 | 0 |

</details>

### Exercice 4 — Extrait de plan dégressif, acquisition en cours d'exercice

La société IMPRIMERIE ANDALOUSE acquiert le 12/10/2023 une machine de 240 000 DH, durée 5 ans, coefficient 2.

Présentez les lignes 2023, 2024 et 2025 du plan d'amortissement.

<details><summary>Voir le corrigé</summary>

Taux dégressif 40 %. Durée totale 60 mois, dont 3 en 2023.

| Période | Base | Dégressif | Constant | Retenu | Annuité | Cumul | VNA |
|---|---|---|---|---|---|---|---|
| 2023 | 240 000 | 40 % | 20 % | 40 % | 24 000 | 24 000 | 216 000 |
| 2024 | 216 000 | 40 % | 21,05 % | 40 % | 86 400 | 110 400 | 129 600 |
| 2025 | 129 600 | 40 % | 26,67 % | 40 % | 51 840 | 162 240 | 77 760 |

Taux constants : 12/57 = 21,05 % en 2024 et 12/45 = 26,67 % en 2025.

</details>

### Exercice 5 — Retrouver la valeur d'entrée et la dotation

Une presse est amortie en dégressif sur 5 ans, coefficient 2. Acquise le 08/05/2024, elle a reçu une première annuité de 72 000 DH.

1. Calculez la valeur d'entrée.
2. Calculez la VNA au 31/12/2024.
3. Calculez la dotation de 2025 et passez l'écriture (compte 28332).
4. Calculez la VNA au 31/12/2025.

<details><summary>Voir le corrigé</summary>

1. De mai à décembre : 8 mois. VE × 40 % × 8/12 = 72 000, donc VE = **270 000 DH**.
2. 270 000 − 72 000 = **198 000 DH**.
3. En 2025, il reste 52 mois : taux constant 12/52 = 23,08 %, inférieur à 40 %. Dotation : 198 000 × 40 % = **79 200 DH**.

| Date | Comptes | Débit | Crédit |
|---|---|---|---|
| 31/12/2025 | 6193 D.E.A. des immobilisations corporelles | 79 200 | |
| | 28332 Amortissements du matériel et outillage | | 79 200 |
| | *Dotation 2025* | | |

4. 198 000 − 79 200 = **118 800 DH**.

</details>

### Exercice 6 — Terminer un plan après le passage au constant

Un véhicule utilitaire de 192 000 DH a été acquis le 03/07/2021, durée 4 ans, coefficient 1,5. Au 31/12/2022, sa VNA est de 97 500 DH.

1. Vérifiez la VNA donnée.
2. Établissez les lignes 2023, 2024 et 2025.
3. Le véhicule est-il totalement amorti au 31/12/2025 ?

<details><summary>Voir le corrigé</summary>

1. 2021 : 192 000 × 37,5 % × 6/12 = 36 000, VNA 156 000. 2022 : 156 000 × 37,5 % = 58 500, VNA **97 500 DH**. La valeur donnée est exacte.
2. Au 01/01/2023, il reste 30 mois : taux constant 12/30 = 40 %, supérieur à 37,5 %.

| Période | Base | Dégressif | Constant | Retenu | Annuité | Cumul | VNA |
|---|---|---|---|---|---|---|---|
| 2023 | 97 500 | 37,5 % | 40 % | 40 % | 39 000 | 133 500 | 58 500 |
| 2024 | 97 500 | 37,5 % | 40 % | 40 % | 39 000 | 172 500 | 19 500 |
| 2025 | 97 500 | 37,5 % | 40 % | 40 % | 19 500 | 192 000 | 0 |

L'annuité de 2025 porte sur 6 mois : 97 500 × 40 % × 6/12.

3. **Oui** : la VNA est nulle. Le véhicule reste au bilan tant que l'entreprise l'utilise, mais ne donne plus lieu à dotation.

</details>

### Exercice 7 — Comparer l'effet des deux modes

Une société soumise à l'impôt au taux de 20 % hésite entre les deux modes pour un matériel de 400 000 DH acquis en janvier 2026, durée 10 ans, coefficient 3.

1. Calculez la première annuité dans chaque mode.
2. Calculez l'écart de résultat avant impôts et l'écart d'impôt en 2026.
3. L'économie d'impôt est-elle définitive ?

<details><summary>Voir le corrigé</summary>

1. Constant : 400 000 × 10 % = **40 000 DH**. Dégressif : 400 000 × 30 % = **120 000 DH**.
2. Le résultat avant impôts est plus faible de 80 000 DH en dégressif. L'impôt est plus faible de 80 000 × 20 % = **16 000 DH**.
3. **Non.** Les annuités dégressives seront plus faibles les dernières années : l'impôt sera alors plus élevé. L'entreprise gagne du temps, pas de l'argent.

</details>
`,
    resume: md`
## L'essentiel — Les plans d'amortissement

- **Plan constant** : même base (VE) et même taux ; annuités égales, sauf prorata la première et la dernière année.
- Un bien acquis en cours d'exercice occupe **une ligne de plus** que sa durée.
- **Taux dégressif** = taux constant × coefficient : 1,5 (3-4 ans), 2 (5-6 ans), 3 (plus de 6 ans).
- En dégressif, la base est la **VNA du début de période**.
- **Taux constant de la période** = 12 / mois restants × 100 ; on le compare chaque année au taux dégressif.
- Dès qu'il est supérieur, on passe au constant : la **base et le taux sont figés** jusqu'à la fin.
- Première annuité + première VNA = **valeur d'entrée**.
- Annuité = VNA précédente − VNA de l'année.
- Le total des annuités est le même dans les deux modes : le dégressif déplace la charge et retarde l'impôt.
- L'enregistrement est identique dans les deux modes (6193 / 28).
- **Contrôle final** : VNA nulle, cumul égal à la valeur d'entrée.
`,
    qcm: [
      { q: "Un matériel dure 10 ans. Son taux dégressif est :", choix: ["10 %", "20 %", "30 %", "15 %"], bonne: 2, explication: "Taux constant 10 % × coefficient 3 (plus de 6 ans)." },
      { q: "Le coefficient fiscal pour une durée de 4 ans est :", choix: ["1,5", "2", "3", "2,5"], bonne: 0, explication: "1,5 pour 3 ou 4 ans." },
      { q: "En dégressif, la deuxième annuité se calcule sur :", choix: ["La valeur d'entrée", "Le cumul", "La première annuité", "La VNA de fin de première année"], bonne: 3, explication: "La base de calcul est la valeur restant à amortir." },
      { q: "Un bien de 5 ans acquis le 10/06/2022 en mode constant occupe :", choix: ["5 lignes", "6 lignes", "4 lignes", "7 lignes"], bonne: 1, explication: "La première et la dernière année sont incomplètes : 2022 à 2027." },
      { q: "Il reste 24 mois à courir. Le taux constant de la période est :", choix: ["24 %", "40 %", "50 %", "12 %"], bonne: 2, explication: "12 / 24 = 50 %." },
      { q: "Le taux dégressif est de 40 % et le taux constant de la période de 50 %. On retient :", choix: ["50 %", "40 %", "45 %", "90 %"], bonne: 0, explication: "On adopte le taux constant dès qu'il dépasse le taux dégressif." },
      { q: "Première annuité 45 000 DH, VNA de première année 255 000 DH. La valeur d'entrée est :", choix: ["210 000 DH", "255 000 DH", "345 000 DH", "300 000 DH"], bonne: 3, explication: "45 000 + 255 000 = 300 000." },
      { q: "Après le passage au taux constant, la base de calcul :", choix: ["Diminue chaque année", "Reste fixe", "Redevient la valeur d'entrée", "Augmente"], bonne: 1, explication: "On applique les règles du mode constant à la VNA du moment du passage." },
      { q: "Machine de 200 000 DH, 5 ans, dégressif, acquise le 01/07/2025. Dotation 2025 :", choix: ["40 000 DH", "80 000 DH", "20 000 DH", "33 333 DH"], bonne: 0, explication: "200 000 × 40 % × 6/12 = 40 000." },
      { q: "VNA fin 2024 : 90 000 DH ; VNA fin 2025 : 54 000 DH. L'annuité de 2025 est :", choix: ["54 000 DH", "144 000 DH", "36 000 DH", "90 000 DH"], bonne: 2, explication: "90 000 − 54 000 = 36 000." },
      { q: "Par rapport au mode constant, le mode dégressif :", choix: ["Augmente le total des amortissements", "Avance la charge sur les premières années", "Supprime l'impôt", "Allonge la durée du bien"], bonne: 1, explication: "Le total est identique ; seule la répartition change." },
      { q: "À la fin d'un plan d'amortissement complet, la VNA est :", choix: ["Égale à la valeur d'entrée", "Égale à l'annuité", "Négative", "Nulle"], bonne: 3, explication: "Tout le coût a été réparti." },
    ],
  },

  "provisions-pour-depreciation-des-creances-clients": {
    cours: md`
## Introduction

La DROGUERIE DU SOUSS, à Agadir, vend à crédit à des artisans. Fin décembre, son comptable passe en revue les factures impayées. Nadia a fermé son atelier et ne répond plus. Omar rembourse un peu chaque trimestre. Salma vient d'être déclarée en liquidation judiciaire. Ces trois créances sont encore à l'actif pour leur montant total, comme si tout allait être encaissé.

Le principe de prudence oblige à regarder la réalité en face. On constate une **provision** quand la perte est probable, et on annule la créance quand la perte est certaine. Ce chapitre revient presque chaque année au national, sous la forme d'un **état des créances** à compléter puis d'écritures à passer.

> La **provision pour dépréciation des créances** constate la perte probable sur un client dont le paiement est incertain. Elle se calcule sur le montant **hors taxes** de la créance.

## I. Trois situations de clients

| Situation | Signification | Compte |
|---|---|---|
| Client ordinaire | Paiement attendu normalement | 3421 Clients |
| Client douteux ou litigieux | Paiement incertain : difficultés, retard important, litige | 3424 Clients douteux ou litigieux |
| Client insolvable | Créance définitivement perdue | La créance est annulée |

## II. Pourquoi la provision se calcule hors taxes

Quand un client ne paie pas, l'entreprise perd le prix de la marchandise. La TVA, elle, avait été facturée pour le compte de l'État : si la créance devient irrécouvrable, l'entreprise pourra la récupérer. La perte réelle est donc le montant **hors taxes**.

$$\text{Créance HT} = \frac{\text{Créance TTC}}{1 + \text{taux de TVA}}$$

Avec une TVA de 20 %, on divise par 1,20.

$$\text{Provision} = \text{Créance HT restante} \times \text{taux de perte probable}$$

**Exemple.** Nadia doit 48 000 DH TTC. On craint de perdre 35 %. Créance HT : 48 000 / 1,2 = 40 000 DH. Provision : 40 000 × 35 % = 14 000 DH.

Retenez l'opposition qui piège le plus d'élèves : les comptes **3421 et 3424 sont en TTC**, la **provision est en HT**.

## III. Un client devient douteux : reclassement et dotation

Deux écritures au 31/12/2025 pour Nadia.

| Date | Comptes | Débit | Crédit |
|---|---|---|---|
| 31/12/2025 | 3424 Clients douteux ou litigieux | 48 000 | |
| | 3421 Clients | | 48 000 |
| | *Reclassement de la créance sur la cliente Nadia* | | |
| 31/12/2025 | 6196 D.E. aux provisions pour dépréciation de l'actif circulant | 14 000 | |
| | 3942 P.P.D. des clients et comptes rattachés | | 14 000 |
| | *Dotation de l'exercice 2025* | | |

L'abréviation officielle P.P.D. signifie « provisions pour dépréciation ». Le reclassement ne change pas le total de l'actif : il change l'étiquette. La dotation, elle, réduit le résultat.

## IV. L'année suivante : ajuster la provision

Une provision vit d'un exercice à l'autre. À chaque inventaire, on recalcule la provision **nécessaire** et on la compare à la provision **existante**.

| Comparaison | Ajustement | Écriture |
|---|---|---|
| Nécessaire > existante | **Dotation** de la différence | 6196 au débit, 3942 au crédit |
| Nécessaire < existante | **Reprise** de la différence | 3942 au débit, 7196 au crédit |
| Nécessaire = existante | Aucun | Rien |

Le client Omar devait 72 000 DH TTC fin 2024, avec une provision de 18 000 DH. En 2025, il a versé 24 000 DH par chèque, montant déjà enregistré. On estime maintenant la perte à 50 % du reste.

- Reste dû : 72 000 − 24 000 = 48 000 DH TTC, soit 40 000 DH HT.
- Provision nécessaire : 40 000 × 50 % = 20 000 DH.
- Provision existante : 18 000 DH.
- Ajustement : dotation de **2 000 DH**.

Le client Karim devait 36 000 DH TTC, provisionnés à 15 000 DH. Il a versé 12 000 DH. La perte probable est de 40 % du reste.

- Reste dû : 24 000 DH TTC, soit 20 000 DH HT.
- Provision nécessaire : 8 000 DH ; existante : 15 000 DH.
- Ajustement : reprise de **7 000 DH**.

Attention au vocabulaire du sujet : « perte estimée à 50 % **du solde** » et « perte estimée à 50 % **de la créance initiale** » ne donnent pas le même calcul.

### Le règlement d'un client douteux

Si le versement n'a pas été enregistré, il faut le passer d'abord : 5141 Banques au débit, **3424** (et non 3421) au crédit, pour le montant TTC reçu.

## V. La créance est définitivement perdue

Le certificat d'irrécouvrabilité ou le jugement de liquidation est arrivé. La créance sort du bilan. Le compte de charge dépend du passé du client.

| Le client était… | Compte de charge | Nature |
|---|---|---|
| Déjà **provisionné** (compte 3424) | **6182** Pertes sur créances irrécouvrables | Exploitation |
| **Non provisionné** (compte 3421) | **6585** Créances devenues irrécouvrables | Non courante |

Dans les deux cas, la TVA correspondante est débitée au compte **4455 État, TVA facturée**.

### 1. Client provisionné

Salma devait 28 800 DH TTC, provisionnés à 9 600 DH. La créance est perdue : 24 000 DH HT et 4 800 DH de TVA.

| Date | Comptes | Débit | Crédit |
|---|---|---|---|
| 31/12/2025 | 6182 Pertes sur créances irrécouvrables | 24 000 | |
| | 4455 État, TVA facturée | 4 800 | |
| | 3424 Clients douteux ou litigieux | | 28 800 |
| | *Perte de la créance sur la cliente Salma* | | |
| 31/12/2025 | 3942 P.P.D. des clients et comptes rattachés | 9 600 | |
| | 7196 Reprises sur P.P.D. de l'actif circulant | | 9 600 |
| | *Reprise : provision devenue sans objet* | | |

La perte pèse 24 000 DH, mais 9 600 DH avaient déjà été supportés l'année précédente : l'effet net sur 2025 est de 14 400 DH.

### 2. Client ordinaire

Younes, client ordinaire, doit 18 000 DH TTC. On apprend le 20 décembre sa faillite définitive. Il n'y a jamais eu de provision.

| Date | Comptes | Débit | Crédit |
|---|---|---|---|
| 31/12/2025 | 6585 Créances devenues irrécouvrables | 15 000 | |
| | 4455 État, TVA facturée | 3 000 | |
| | 3421 Clients | | 18 000 |
| | *Perte de la créance sur le client Younes* | | |

## VI. Un cas suivi : l'état des créances de la DROGUERIE DU SOUSS

| Client | Solde TTC au 31/12/2025 | Solde HT | Provision 2025 | Provision 2024 | Dotation | Reprise | Créance irrécouvrable HT |
|---|---|---|---|---|---|---|---|
| Nadia | 48 000 | 40 000 | 14 000 | – | 14 000 | | |
| Omar | 48 000 | 40 000 | 20 000 | 18 000 | 2 000 | | |
| Karim | 24 000 | 20 000 | 8 000 | 15 000 | | 7 000 | |
| Salma | – | – | – | 9 600 | | 9 600 | 24 000 |
| Younes | – | – | – | – | | | 15 000 |
| **Totaux** | | | **42 000** | **42 600** | **16 000** | **16 600** | **39 000** |

Contrôle : 42 600 + 16 000 − 16 600 = 42 000 DH. Le solde du compte 3942 est bien égal à la somme des provisions de 2025.

Une seule écriture de dotation (16 000 DH) et une seule de reprise (16 600 DH) peuvent regrouper tous les clients. En revanche, on ne passe jamais la différence de 600 DH : une dotation et une reprise ne se compensent pas.

## VII. Les erreurs à éviter

- **Provisionner le TTC.** Sur 48 000 DH à 35 %, on trouverait 16 800 au lieu de 14 000 DH.
- **Créditer 3424 du montant HT** lors de la perte : la créance sort pour son montant TTC.
- **Oublier la reprise** quand un client provisionné devient insolvable. La provision n'a plus d'objet.
- **Utiliser 6182 pour un client jamais provisionné**, ou 6585 pour un client provisionné.
- **Doter la provision entière** au lieu de l'ajustement, quand une provision existe déjà.
- **Oublier de diviser par 1,2** quand le sujet donne la créance TTC dans une facture ou un relevé.

## VIII. La méthode à l'examen

1. Pour chaque client, notez : ordinaire ou douteux ? TTC ou HT ? provision ancienne ? versement enregistré ou non ?
2. Enregistrez le versement oublié, s'il y en a un.
3. Calculez le reste HT, puis la provision nécessaire.
4. Remplissez l'état des créances ligne par ligne.
5. Passez les écritures dans l'ordre : versement, reclassement, dotation, reprise, perte.

## IX. Trois questions que posent les élèves

**Une provision veut-elle dire que l'argent est perdu ?** Non. Elle dit que la perte est probable. L'entreprise continue de réclamer son dû, et la créance reste à l'actif pour son montant brut.

**Que faire si un client douteux paie tout ?** On enregistre l'encaissement au crédit de 3424, puis on reprend la totalité de la provision : elle est sans objet.

**Comment la créance apparaît-elle au bilan ?** Sur la ligne « Clients et comptes rattachés » : le brut réunit 3421 et 3424, la colonne « Amortissements et provisions » reprend 3942, et le net est la différence.

## Cas guidé — Partir d'une balance, comme au national

La FROMAGERIE DE CHEFCHAOUEN présente cet extrait de balance avant inventaire au 31/12/2025.

| N° | Intitulé | Débiteur | Créditeur |
|---|---|---|---|
| 3424 | Clients douteux ou litigieux | 78 000 | |
| 3942 | P.P.D. des clients et comptes rattachés | | 23 500 |

Les comptes concernent deux clients : Amal (30 000 DH TTC, provision 10 000 DH) et Tarik (48 000 DH TTC, provision 13 500 DH). On apprend que Tarik a réglé **toute** sa dette par virement le 29 décembre, opération non enregistrée. Pour Amal, la perte probable passe à 60 %.

**Tarik.** L'encaissement se passe au débit de 5141 et au crédit de 3424 pour 48 000 DH. Le risque a disparu : on reprend les 13 500 DH de provision (3942 au débit, 7196 au crédit).

**Amal.** Créance HT : 30 000 / 1,2 = 25 000 DH. Provision nécessaire : 25 000 × 60 % = 15 000 DH. Il en existe 10 000 : on dote 5 000 DH (6196 au débit, 3942 au crédit).

**Contrôle des soldes.**

- Compte 3424 : 78 000 − 48 000 = 30 000 DH, la créance d'Amal.
- Compte 3942 : 23 500 + 5 000 − 13 500 = 15 000 DH, la provision d'Amal.
- Montant net au bilan pour ces clients : 30 000 − 15 000 = 15 000 DH.

**Effet sur le résultat.** Reprise de 13 500 DH moins dotation de 5 000 DH, soit + 8 500 DH. L'encaissement lui-même n'a aucun effet : une créance devient de l'argent en banque, sans gain ni perte. C'est une question que les sujets posent volontiers sous forme de QCM.
`,
    exercices: md`
### Exercice 1 — Premier reclassement

Au 31/12/2025, la cliente Hajar doit 62 400 DH TTC (TVA 20 %) à la société PAPIERS DU BOUREGREG. Elle connaît des difficultés depuis novembre. La perte probable est estimée à 25 %.

Calculez la provision et passez les écritures.

<details><summary>Voir le corrigé</summary>

Créance HT : 62 400 / 1,2 = 52 000 DH. Provision : 52 000 × 25 % = **13 000 DH**.

| Date | Comptes | Débit | Crédit |
|---|---|---|---|
| 31/12/2025 | 3424 Clients douteux ou litigieux | 62 400 | |
| | 3421 Clients | | 62 400 |
| | *Reclassement de la créance sur Hajar* | | |
| 31/12/2025 | 6196 D.E. aux P.P.D. de l'actif circulant | 13 000 | |
| | 3942 P.P.D. des clients et comptes rattachés | | 13 000 |
| | *Dotation 2025* | | |

</details>

### Exercice 2 — Ajuster deux provisions

Deux clients douteux au 31/12/2025 (TVA 20 %) :

- Bilal : solde 36 000 DH TTC, provision de 2024 : 6 000 DH, perte probable 40 % du solde ;
- Dounia : solde 54 000 DH TTC, provision de 2024 : 22 500 DH, perte probable 20 % du solde.

Calculez les ajustements et passez les écritures.

<details><summary>Voir le corrigé</summary>

| Client | Solde HT | Provision 2025 | Provision 2024 | Dotation | Reprise |
|---|---|---|---|---|---|
| Bilal | 30 000 | 12 000 | 6 000 | 6 000 | |
| Dounia | 45 000 | 9 000 | 22 500 | | 13 500 |

| Date | Comptes | Débit | Crédit |
|---|---|---|---|
| 31/12/2025 | 6196 D.E. aux P.P.D. de l'actif circulant | 6 000 | |
| | 3942 P.P.D. des clients et comptes rattachés | | 6 000 |
| | *Dotation 2025, client Bilal* | | |
| 31/12/2025 | 3942 P.P.D. des clients et comptes rattachés | 13 500 | |
| | 7196 Reprises sur P.P.D. de l'actif circulant | | 13 500 |
| | *Reprise 2025, cliente Dounia* | | |

</details>

### Exercice 3 — Perte d'une créance provisionnée

Le client Ayoub, douteux depuis 2024, doit 43 200 DH TTC. La provision existante est de 18 000 DH. Un certificat d'irrécouvrabilité parvient à l'entreprise en décembre 2025.

1. Passez les écritures au 31/12/2025.
2. Calculez l'effet net sur le résultat de 2025.

<details><summary>Voir le corrigé</summary>

1. HT : 36 000 DH ; TVA : 7 200 DH.

| Date | Comptes | Débit | Crédit |
|---|---|---|---|
| 31/12/2025 | 6182 Pertes sur créances irrécouvrables | 36 000 | |
| | 4455 État, TVA facturée | 7 200 | |
| | 3424 Clients douteux ou litigieux | | 43 200 |
| | *Perte de la créance sur Ayoub* | | |
| 31/12/2025 | 3942 P.P.D. des clients et comptes rattachés | 18 000 | |
| | 7196 Reprises sur P.P.D. de l'actif circulant | | 18 000 |
| | *Reprise 2025* | | |

2. − 36 000 + 18 000 = **− 18 000 DH**.

</details>

### Exercice 4 — Perte d'une créance non provisionnée

Le client Reda, jamais classé douteux, doit 26 400 DH TTC. Sa liquidation est prononcée en novembre 2025 et la créance est totalement perdue.

1. Passez l'écriture nécessaire.
2. Pourquoi n'utilise-t-on pas le compte 6182 ?

<details><summary>Voir le corrigé</summary>

1. HT : 22 000 DH ; TVA : 4 400 DH.

| Date | Comptes | Débit | Crédit |
|---|---|---|---|
| 31/12/2025 | 6585 Créances devenues irrécouvrables | 22 000 | |
| | 4455 État, TVA facturée | 4 400 | |
| | 3421 Clients | | 26 400 |
| | *Perte de la créance sur Reda* | | |

2. Le compte 6182 est réservé aux créances déjà provisionnées. Une perte soudaine et non prévue est classée en charge **non courante**, au compte 6585.

</details>

### Exercice 5 — État complet avec règlements oubliés

Au 31/12/2025, la société ACIER DE NADOR examine deux clients douteux (TVA 20 %).

- **Rachid** : créance 66 000 DH TTC au 01/01/2025, provision 11 000 DH. Il a versé 18 000 DH par chèque le 15/11/2025, versement **non enregistré**. Perte probable : 45 % du reste.
- **Imane** : créance 30 000 DH TTC, provision 12 500 DH. Elle a versé 9 600 DH par chèque le 02/12/2025 **pour solde de tout compte**, versement non enregistré.

1. Présentez les calculs.
2. Passez toutes les écritures.

<details><summary>Voir le corrigé</summary>

1. **Rachid** : reste 66 000 − 18 000 = 48 000 DH TTC, soit 40 000 DH HT. Provision nécessaire 18 000 DH ; ajustement : dotation de **7 000 DH**.

**Imane** : « pour solde de tout compte » signifie que le reste est perdu. Reste 30 000 − 9 600 = 20 400 DH TTC, soit 17 000 DH HT et 3 400 DH de TVA. La provision de 12 500 DH est sans objet.

2. Écritures :

| Date | Comptes | Débit | Crédit |
|---|---|---|---|
| 31/12/2025 | 5141 Banques | 27 600 | |
| | 3424 Clients douteux ou litigieux | | 27 600 |
| | *Versements de Rachid (18 000) et d'Imane (9 600)* | | |
| 31/12/2025 | 6196 D.E. aux P.P.D. de l'actif circulant | 7 000 | |
| | 3942 P.P.D. des clients et comptes rattachés | | 7 000 |
| | *Dotation 2025, client Rachid* | | |
| 31/12/2025 | 6182 Pertes sur créances irrécouvrables | 17 000 | |
| | 4455 État, TVA facturée | 3 400 | |
| | 3424 Clients douteux ou litigieux | | 20 400 |
| | *Perte sur la créance d'Imane* | | |
| 31/12/2025 | 3942 P.P.D. des clients et comptes rattachés | 12 500 | |
| | 7196 Reprises sur P.P.D. de l'actif circulant | | 12 500 |
| | *Reprise 2025, cliente Imane* | | |

</details>

### Exercice 6 — Retrouver une donnée

Le client Hicham doit 43 200 DH TTC (TVA 20 %). Sa provision au 31/12/2025 est de 10 800 DH.

1. Quel taux de perte l'entreprise a-t-elle retenu ?
2. La provision de 2024 était de 14 000 DH. Quelle écriture a été passée en 2025 ?
3. Quel montant net figure au bilan pour ce client ?

<details><summary>Voir le corrigé</summary>

1. HT : 36 000 DH. Taux : 10 800 / 36 000 = **30 %**.
2. Provision passée de 14 000 à 10 800 DH : **reprise de 3 200 DH** (3942 au débit, 7196 au crédit).
3. Net : 43 200 − 10 800 = **32 400 DH**.

</details>

### Exercice 7 — Corriger une provision calculée sur le TTC

Un stagiaire a provisionné la cliente Zineb, qui doit 96 000 DH TTC, à 40 % : il a passé une dotation de 38 400 DH.

1. Calculez la bonne provision.
2. Passez l'écriture de correction au 31/12/2025.
3. De combien le résultat était-il faussé ?

<details><summary>Voir le corrigé</summary>

1. HT : 80 000 DH. Provision : 80 000 × 40 % = **32 000 DH**.
2. L'excédent est de 6 400 DH. L'erreur date du même exercice : on annule la partie en trop.

| Date | Comptes | Débit | Crédit |
|---|---|---|---|
| 31/12/2025 | 3942 P.P.D. des clients et comptes rattachés | 6 400 | |
| | 6196 D.E. aux P.P.D. de l'actif circulant | | 6 400 |
| | *Correction de la dotation, cliente Zineb* | | |

3. Le résultat était **sous-évalué de 6 400 DH**.

</details>
`,
    resume: md`
## L'essentiel — La dépréciation des créances clients

- Client douteux : reclassement **3424 / 3421** pour le montant **TTC**.
- La provision se calcule sur le montant **HT** restant : TTC / 1,20 × taux de perte.
- Création ou augmentation : **6196 / 3942**. Diminution ou annulation : **3942 / 7196**.
- On compare la provision nécessaire à la provision existante et on n'enregistre que la **différence**.
- Règlement d'un client douteux : 5141 / 3424.
- Perte d'une créance **provisionnée** : 6182 (HT) + 4455 (TVA) / 3424 (TTC), puis reprise de la provision.
- Perte d'une créance **non provisionnée** : 6585 (HT) + 4455 (TVA) / 3421 (TTC).
- « Pour solde de tout compte » : le reste est définitivement perdu.
- Dotation et reprise ne se compensent pas entre clients.
- Contrôle de l'état : provisions anciennes + dotations − reprises = provisions de l'exercice.
- Au bilan : brut (3421 + 3424) − 3942 = net.
`,
    qcm: [
      { q: "Une créance douteuse de 24 000 DH TTC (TVA 20 %) risque d'être perdue à 50 %. La provision est de :", choix: ["12 000 DH", "10 000 DH", "20 000 DH", "4 000 DH"], bonne: 1, explication: "HT = 24 000 / 1,2 = 20 000 ; 20 000 × 50 % = 10 000." },
      { q: "Le reclassement d'un client en client douteux s'enregistre :", choix: ["En HT, 3421 au débit", "En HT, 3424 au débit", "En TTC, 3424 au débit", "En TTC, 3942 au débit"], bonne: 2, explication: "Toute la créance TTC passe de 3421 à 3424." },
      { q: "Provision nécessaire 9 000, provision existante 13 000. On passe :", choix: ["Une reprise de 4 000", "Une dotation de 4 000", "Une dotation de 9 000", "Une reprise de 13 000"], bonne: 0, explication: "On n'enregistre que la différence, ici une diminution." },
      { q: "Une créance jamais provisionnée est définitivement perdue. On débite :", choix: ["6182", "6196", "3942", "6585"], bonne: 3, explication: "6585 Créances devenues irrécouvrables, charge non courante." },
      { q: "Lors de la perte d'une créance, la TVA est portée :", choix: ["Au crédit de 4455", "Au débit de 4455", "Au débit de 3455", "Au crédit de 3424"], bonne: 1, explication: "L'entreprise annule la TVA qu'elle avait facturée." },
      { q: "Un client douteux verse 6 000 DH par chèque. On crédite :", choix: ["3421", "3942", "7196", "3424"], bonne: 3, explication: "La créance est désormais inscrite dans le compte 3424." },
      { q: "Client provisionné devenu insolvable. Après l'écriture de perte, il faut :", choix: ["Reprendre la provision", "Doter une nouvelle provision", "Ne rien faire", "Débiter 3421"], bonne: 0, explication: "La provision est devenue sans objet : 3942 / 7196." },
      { q: "Provisions 2024 : 30 000 ; dotations 2025 : 8 000 ; reprises 2025 : 11 000. Solde de 3942 fin 2025 :", choix: ["49 000", "33 000", "27 000", "19 000"], bonne: 2, explication: "30 000 + 8 000 − 11 000 = 27 000." },
      { q: "Un client qui devait 12 000 DH TTC verse 4 800 DH pour solde de tout compte. La perte HT est de :", choix: ["7 200 DH", "6 000 DH", "4 000 DH", "10 000 DH"], bonne: 1, explication: "Reste 7 200 TTC, soit 7 200 / 1,2 = 6 000 HT." },
      { q: "Le compte 6196 est une charge :", choix: ["D'exploitation", "Financière", "Non courante", "D'impôt"], bonne: 0, explication: "Le compte appartient à la rubrique 61." },
      { q: "Créance douteuse 60 000 DH TTC, provision 15 000 DH. Montant net au bilan :", choix: ["35 000 DH", "50 000 DH", "45 000 DH", "60 000 DH"], bonne: 2, explication: "60 000 − 15 000 = 45 000." },
      { q: "Pourquoi la provision est-elle calculée hors taxes ?", choix: ["Parce que la TVA est interdite au bilan", "Parce que le client est exonéré", "Pour simplifier les calculs", "Parce que la TVA pourra être récupérée si la créance est perdue"], bonne: 3, explication: "La perte réelle de l'entreprise se limite au montant HT." },
    ],
  },

  "provisions-des-titres-tp-et-tvp": {
    cours: md`
## Introduction

La société INVEST-ORIENTAL, à Oujda, possède deux paquets d'actions. Le premier lui donne un siège au conseil d'administration d'une cimenterie : elle compte le garder longtemps. Le second a été acheté avec un excédent de trésorerie, dans l'espoir de le revendre dans quelques mois avec un gain. Même nature de bien, deux intentions, donc deux traitements comptables.

Fin décembre, les cours ont bougé. Faut-il corriger la valeur des titres ? Que se passe-t-il quand on en vend une partie ? Le national pose ces questions sous une forme bien rodée : un **état des titres** à compléter, une dotation, une reprise et une cession avec commission bancaire.

> Les **titres de participation (TP)** sont des titres dont la possession durable est jugée utile à l'activité de l'entreprise. Les **titres et valeurs de placement (TVP)** sont des titres acquis pour réaliser un gain à court terme.

## I. Deux familles de titres

| | Titres de participation | Titres et valeurs de placement |
|---|---|---|
| Intention | Garder, exercer une influence | Placer un excédent, revendre vite |
| Place au bilan | Actif immobilisé (classe 2) | Actif circulant (classe 3) |
| Compte | **2510** | **3500** |
| Provision | **2951** | **3950** |
| Dotation | **6392** D. aux P.P.D. des immobilisations financières | **6394** D. aux P.P.D. des TVP |
| Reprise | **7392** | **7394** |

Dans les deux cas, dotations et reprises sont **financières** : elles agissent sur le résultat financier.

## II. Évaluer les titres à l'inventaire

À la fin de l'exercice, on compare le prix d'achat au cours d'inventaire. Pour des titres cotés, le sujet fournit le cours boursier.

| Situation | Conséquence |
|---|---|
| Cours < prix d'achat | **Moins-value latente** : on constate une provision |
| Cours ≥ prix d'achat | **Plus-value latente** : on n'enregistre rien, par prudence |

$$\text{Provision} = (\text{Prix d'achat unitaire} - \text{Cours d'inventaire}) \times \text{Nombre de titres}$$

Une plus-value latente sur un titre ne compense jamais la moins-value d'un autre : chaque catégorie de titres est examinée séparément.

## III. Créer et ajuster la provision

La démarche est la même que pour les clients : on calcule la provision nécessaire, on la compare à l'ancienne et on enregistre la différence.

**Exemple (TP).** INVEST-ORIENTAL détient 1 500 actions SOMADIR achetées 320 DH. Cours au 31/12/2024 : 295 DH. Cours au 31/12/2025 : 305 DH.

- Provision 2024 : (320 − 295) × 1 500 = 37 500 DH.
- Provision 2025 : (320 − 305) × 1 500 = 22 500 DH.
- Ajustement : reprise de 15 000 DH.

| Date | Comptes | Débit | Crédit |
|---|---|---|---|
| 31/12/2025 | 2951 P.P.D. des titres de participation | 15 000 | |
| | 7392 Reprises sur P.P.D. des immobilisations financières | | 15 000 |
| | *Reprise de l'exercice 2025* | | |

Pour des TVP, on remplacerait 2951 par 3950 et 7392 par 7394.

## IV. La cession de titres de participation

Une vente de TP est une cession d'immobilisation : le prix et la valeur d'achat s'enregistrent **séparément**, et la banque retient sa commission.

### Un cas suivi du début à la fin

INVEST-ORIENTAL détient aussi 1 000 actions ATLAS CIMENT achetées 240 DH. Provision au 31/12/2024 : 18 000 DH, soit 18 DH par titre. Le 28/12/2025, elle vend 400 actions à 228 DH. Commission de la banque : 800 DH HT, TVA 10 %. L'avis de crédit n'est pas comptabilisé. Cours au 31/12/2025 : 215 DH.

**Les calculs de la cession**

- Prix de cession brut : 400 × 228 = 91 200 DH.
- Commission 800 DH et TVA 80 DH.
- Net porté en banque : 91 200 − 880 = 90 320 DH.
- Valeur d'achat des titres cédés : 400 × 240 = 96 000 DH.

**L'état des titres**

| Titres | Nombre | Provision 2025 | Provision 2024 | Dotation | Reprise |
|---|---|---|---|---|---|
| Cédés | 400 | – | 7 200 | | 7 200 |
| Conservés | 600 | 15 000 | 10 800 | 4 200 | |

La provision de 2024 se partage au prorata : 18 × 400 et 18 × 600. Pour les titres conservés, la provision de 2025 est de (240 − 215) × 600 = 15 000 DH.

**Les écritures**

| Date | Comptes | Débit | Crédit |
|---|---|---|---|
| 31/12/2025 | 5141 Banques | 90 320 | |
| | 6147 Services bancaires | 800 | |
| | 3455 État, TVA récupérable | 80 | |
| | 7514 P.C. des immobilisations financières | | 91 200 |
| | *Cession de 400 titres de participation* | | |
| 31/12/2025 | 6514 V.N.A. des immobilisations financières cédées | 96 000 | |
| | 2510 Titres de participation | | 96 000 |
| | *Sortie des titres cédés* | | |
| 31/12/2025 | 2951 P.P.D. des titres de participation | 7 200 | |
| | 7392 Reprises sur P.P.D. des immobilisations financières | | 7 200 |
| | *Provision sans objet sur titres cédés* | | |
| 31/12/2025 | 6392 D. aux P.P.D. des immobilisations financières | 4 200 | |
| | 2951 P.P.D. des titres de participation | | 4 200 |
| | *Dotation 2025 sur titres conservés* | | |

Le résultat de cession est de 91 200 − 96 000 = − 4 800 DH : une moins-value non courante. La commission est une charge d'exploitation, elle n'entre pas dans ce calcul.

**Contrôle.** Solde du compte 2951 : 18 000 − 7 200 + 4 200 = 15 000 DH. C'est la provision des 600 titres restants.

## V. La cession de titres de placement

Ici, la règle change : on n'enregistre que le **résultat net** de la cession, dans un seul compte.

| Résultat de la cession | Compte |
|---|---|
| Prix de cession > prix d'achat | **7385** Produits nets sur cessions de TVP |
| Prix de cession < prix d'achat | **6385** Charges nettes sur cessions de TVP |

**Exemple.** La société détient 800 TVP achetés 150 DH. Provision au 31/12/2024 : 7 200 DH, soit 9 DH par titre. Le 10/12/2025, elle en vend 300 à 162 DH. Commission 500 DH HT, TVA 10 %. Cours de clôture : 138 DH.

- Prix brut : 300 × 162 = 48 600 DH ; net en banque : 48 600 − 550 = 48 050 DH.
- Valeur d'achat : 300 × 150 = 45 000 DH.
- Produit net : 48 600 − 45 000 = 3 600 DH.

| Date | Comptes | Débit | Crédit |
|---|---|---|---|
| 31/12/2025 | 5141 Banques | 48 050 | |
| | 6147 Services bancaires | 500 | |
| | 3455 État, TVA récupérable | 50 | |
| | 3500 Titres et valeurs de placement | | 45 000 |
| | 7385 Produits nets sur cessions de TVP | | 3 600 |
| | *Cession de 300 TVP* | | |

Il reste les provisions. Titres cédés : reprise de 9 × 300 = 2 700 DH. Titres conservés (500) : provision nécessaire (150 − 138) × 500 = 6 000 DH, existante 4 500 DH, donc dotation de 1 500 DH.

| Date | Comptes | Débit | Crédit |
|---|---|---|---|
| 31/12/2025 | 3950 P.P.D. des TVP | 2 700 | |
| | 7394 Reprises sur P.P.D. des TVP | | 2 700 |
| | *Reprise sur titres cédés* | | |
| 31/12/2025 | 6394 Dotations aux P.P.D. des TVP | 1 500 | |
| | 3950 P.P.D. des TVP | | 1 500 |
| | *Dotation 2025 sur titres conservés* | | |

Si les 300 titres avaient été vendus 140 DH, le prix brut aurait été de 42 000 DH et la perte de 3 000 DH aurait été **débitée** au compte 6385.

## VI. La présentation au bilan

| Actif | Brut | Amortissements et provisions | Net |
|---|---|---|---|
| Titres de participation ATLAS CIMENT (600) | 144 000 | 15 000 | 129 000 |
| Titres et valeurs de placement (500) | 75 000 | 6 000 | 69 000 |

Le brut est calculé au **prix d'achat** des titres encore détenus, jamais au cours du jour.

## VII. Les erreurs à éviter

- **Traiter une vente de TVP comme une cession d'immobilisation.** Pas de 7514 ni de 6514 pour des TVP.
- **Passer la dotation sur tous les titres** alors qu'une partie a été vendue : on provisionne seulement ce qui reste.
- **Oublier la reprise** sur les titres cédés.
- **Calculer le résultat de cession avec le net bancaire.** On utilise le prix brut ; la commission a son propre compte.
- **Compenser** une plus-value latente et une moins-value latente.
- **Se tromper de colonne** : 6392 et 7392 pour les TP, 6394 et 7394 pour les TVP.

## VIII. La méthode à l'examen

1. Identifiez la famille de titres : TP ou TVP. Tout le reste en découle.
2. Séparez dès le départ titres **cédés** et titres **conservés**.
3. Ramenez l'ancienne provision à un titre : provision totale / nombre de titres.
4. Complétez l'état, puis passez les écritures : cession, sortie, reprise, dotation.
5. Contrôlez le solde final du compte de provision.

## IX. Trois questions que posent les élèves

**Pourquoi la reprise sur les titres cédés est-elle obligatoire ?** Parce que la perte n'est plus probable : elle est réalisée, ou bien elle n'a pas eu lieu. Dans les deux cas, la provision n'a plus de raison d'être.

**Le cours remonte au-dessus du prix d'achat : que faire ?** On reprend toute la provision existante, et on s'arrête là. Le gain au-delà du prix d'achat n'est pas enregistré.

**Pourquoi la TVA de la commission est-elle à 10 % ?** C'est le taux applicable aux opérations bancaires au Maroc. Le sujet le rappelle toujours.

## Cas guidé — Un état des titres à trous

Une société détient des TVP achetés 130 DH l'unité. Le sujet donne seulement quatre informations : 1 200 titres au 01/01/2025, provision au 31/12/2024 de 9 600 DH, reprise de 3 200 DH sur les titres cédés en 2025, dotation de 1 600 DH sur les titres conservés.

1. Provision unitaire de 2024 : 9 600 / 1 200 = 8 DH. Le cours était donc de 122 DH.
2. Nombre de titres cédés : 3 200 / 8 = 400. Il en reste 800.
3. Ancienne provision des titres conservés : 800 × 8 = 6 400 DH.
4. Provision nécessaire en 2025 : 6 400 + 1 600 = 8 000 DH, soit 10 DH par titre.
5. Cours au 31/12/2025 : 130 − 10 = 120 DH.

Au bilan : brut 800 × 130 = 104 000 DH, provision 8 000 DH, net 96 000 DH. On vérifie que le net correspond à 800 titres au cours de 120 DH.

Ce type d'exercice paraît difficile, mais il n'utilise qu'une seule clé : la **provision par titre**. Trouvez-la d'abord, et toutes les cases de l'état se remplissent l'une après l'autre.
`,
    exercices: md`
### Exercice 1 — Suivre une provision sur trois ans

La société HOLDING ZAGORA détient 2 000 titres de participation achetés 180 DH. Cours d'inventaire : 168 DH fin 2023, 160 DH fin 2024, 175 DH fin 2025.

Calculez la provision et l'ajustement de chaque exercice, puis passez l'écriture de 2025.

<details><summary>Voir le corrigé</summary>

| Exercice | Provision nécessaire | Ajustement |
|---|---|---|
| 2023 | 12 × 2 000 = 24 000 | Dotation 24 000 |
| 2024 | 20 × 2 000 = 40 000 | Dotation 16 000 |
| 2025 | 5 × 2 000 = 10 000 | **Reprise 30 000** |

| Date | Comptes | Débit | Crédit |
|---|---|---|---|
| 31/12/2025 | 2951 P.P.D. des titres de participation | 30 000 | |
| | 7392 Reprises sur P.P.D. des immobilisations financières | | 30 000 |
| | *Reprise 2025* | | |

</details>

### Exercice 2 — Cession partielle de titres de participation

La société GROUPE ANFA détient 900 TP achetés 410 DH, provisionnés à 18 000 DH au 31/12/2024. Le 22/12/2025, elle en cède 350 à 425 DH. Commission 1 400 DH HT, TVA 10 %. L'avis de crédit n'est pas enregistré. Cours au 31/12/2025 : 380 DH.

1. Complétez l'état des titres.
2. Passez toutes les écritures.
3. Calculez le résultat de cession.

<details><summary>Voir le corrigé</summary>

1. Provision par titre en 2024 : 18 000 / 900 = 20 DH.

| Titres | Nombre | Provision 2025 | Provision 2024 | Dotation | Reprise |
|---|---|---|---|---|---|
| Cédés | 350 | – | 7 000 | | 7 000 |
| Conservés | 550 | 16 500 | 11 000 | 5 500 | |

2. Prix brut : 350 × 425 = 148 750 DH. Net : 148 750 − 1 400 − 140 = 147 210 DH.

| Date | Comptes | Débit | Crédit |
|---|---|---|---|
| 31/12/2025 | 5141 Banques | 147 210 | |
| | 6147 Services bancaires | 1 400 | |
| | 3455 État, TVA récupérable | 140 | |
| | 7514 P.C. des immobilisations financières | | 148 750 |
| | *Cession de 350 TP* | | |
| 31/12/2025 | 6514 V.N.A. des immobilisations financières cédées | 143 500 | |
| | 2510 Titres de participation | | 143 500 |
| | *Sortie des TP cédés* | | |
| 31/12/2025 | 2951 P.P.D. des titres de participation | 7 000 | |
| | 7392 Reprises sur P.P.D. des immobilisations financières | | 7 000 |
| | *Reprise 2025* | | |
| 31/12/2025 | 6392 D. aux P.P.D. des immobilisations financières | 5 500 | |
| | 2951 P.P.D. des titres de participation | | 5 500 |
| | *Dotation 2025* | | |

3. 148 750 − 143 500 = **+ 5 250 DH**, une plus-value.

</details>

### Exercice 3 — Deux lignes de TVP, une seule provision

Au 31/12/2025, une société détient :

- 1 200 actions A achetées 95 DH, cours 91 DH ;
- 500 actions B achetées 210 DH, cours 226 DH.

Il s'agit de TVP acquis en 2025. Quelle écriture passez-vous ? Justifiez.

<details><summary>Voir le corrigé</summary>

- Actions A : moins-value latente de 4 × 1 200 = 4 800 DH, à provisionner.
- Actions B : plus-value latente de 16 × 500 = 8 000 DH, **non enregistrée** (prudence).

On ne compense pas les deux.

| Date | Comptes | Débit | Crédit |
|---|---|---|---|
| 31/12/2025 | 6394 Dotations aux P.P.D. des TVP | 4 800 | |
| | 3950 P.P.D. des TVP | | 4 800 |
| | *Dotation 2025 sur actions A* | | |

</details>

### Exercice 4 — Cession de TVP avec gain

Une société vend 250 TVP achetés 300 DH, au prix de 318 DH. Commission 600 DH HT, TVA 10 %. Les titres n'étaient pas provisionnés.

Passez l'écriture de cession.

<details><summary>Voir le corrigé</summary>

Prix brut : 79 500 DH. Net : 79 500 − 660 = 78 840 DH. Valeur d'achat : 75 000 DH. Produit net : 4 500 DH.

| Date | Comptes | Débit | Crédit |
|---|---|---|---|
| 31/12/2025 | 5141 Banques | 78 840 | |
| | 6147 Services bancaires | 600 | |
| | 3455 État, TVA récupérable | 60 | |
| | 3500 Titres et valeurs de placement | | 75 000 |
| | 7385 Produits nets sur cessions de TVP | | 4 500 |
| | *Cession de 250 TVP* | | |

Contrôle : 78 840 + 600 + 60 = 79 500 = 75 000 + 4 500.

</details>

### Exercice 5 — Cession de TVP avec perte et ajustement

La société SAFIR PLACEMENTS détient 600 TVP achetés 300 DH, provisionnés à 4 800 DH au 31/12/2024. Le 05/11/2025, elle en cède 250 à 286 DH ; commission 500 DH HT, TVA 10 %, avis non enregistré. Cours au 31/12/2025 : 290 DH.

1. Établissez l'état des TVP.
2. Passez les écritures.

<details><summary>Voir le corrigé</summary>

1. Provision par titre en 2024 : 8 DH.

| Titres | Nombre | Provision 2025 | Provision 2024 | Dotation | Reprise |
|---|---|---|---|---|---|
| Cédés | 250 | – | 2 000 | | 2 000 |
| Conservés | 350 | 3 500 | 2 800 | 700 | |

2. Prix brut 71 500 DH, net 70 950 DH, valeur d'achat 75 000 DH, perte 3 500 DH.

| Date | Comptes | Débit | Crédit |
|---|---|---|---|
| 31/12/2025 | 5141 Banques | 70 950 | |
| | 6147 Services bancaires | 500 | |
| | 3455 État, TVA récupérable | 50 | |
| | 6385 Charges nettes sur cessions de TVP | 3 500 | |
| | 3500 Titres et valeurs de placement | | 75 000 |
| | *Cession de 250 TVP* | | |
| 31/12/2025 | 3950 P.P.D. des TVP | 2 000 | |
| | 7394 Reprises sur P.P.D. des TVP | | 2 000 |
| | *Reprise 2025* | | |
| 31/12/2025 | 6394 Dotations aux P.P.D. des TVP | 700 | |
| | 3950 P.P.D. des TVP | | 700 |
| | *Dotation 2025* | | |

</details>

### Exercice 6 — Bilan et compte schématique

Avec les données de l'exercice 5 :

1. complétez l'extrait du bilan au 31/12/2025 pour les TVP ;
2. présentez le compte 3500 sous forme schématique.

<details><summary>Voir le corrigé</summary>

1. Titres restants : 350 × 300 = 105 000 DH.

| Actif | Brut | Amortissements et provisions | Net |
|---|---|---|---|
| Titres et valeurs de placement | 105 000 | 3 500 | **101 500** |

2. Compte 3500 :

| Débit | 3500 Titres et valeurs de placement | Crédit |
|---|---|---|
| 180 000 | 01/01 solde à nouveau (600 × 300) | |
| | 31/12 cession de 250 titres | 75 000 |
| | **Solde débiteur** | **105 000** |

</details>

### Exercice 7 — Retrouver un cours

Le compte 2951 présente un solde de 19 200 DH après inventaire. Il concerne 1 600 titres de participation achetés 250 DH. Avant inventaire, son solde était de 27 200 DH.

1. Retrouvez le cours d'inventaire de 2025 et celui de 2024 (aucune cession en 2025).
2. Quelle écriture a été passée au 31/12/2025 ?

<details><summary>Voir le corrigé</summary>

1. 2025 : 19 200 / 1 600 = 12 DH par titre, donc cours de **238 DH**. 2024 : 27 200 / 1 600 = 17 DH, donc cours de **233 DH**.
2. La provision a diminué de 8 000 DH : **reprise**, 2951 au débit et 7392 au crédit pour 8 000 DH.

</details>
`,
    resume: md`
## L'essentiel — Les provisions des titres

- **TP** (2510) : possession durable, actif immobilisé. **TVP** (3500) : gain à court terme, actif circulant.
- Provision = (prix d'achat − cours d'inventaire) × nombre de titres, seulement si le cours est inférieur.
- TP : dotation 6392 / 2951, reprise 2951 / 7392. TVP : dotation 6394 / 3950, reprise 3950 / 7394.
- Une **plus-value latente** n'est jamais enregistrée ni compensée.
- **Cession de TP** : 5141 + 6147 + 3455 / 7514 pour le prix brut, puis 6514 / 2510 pour la valeur d'achat.
- **Cession de TVP** : on enregistre le résultat net, en 7385 (gain) ou en 6385 (perte), et on crédite 3500 de la valeur d'achat.
- La commission bancaire va en 6147, sa TVA à 10 % en 3455.
- On sépare les titres **cédés** (reprise) des titres **conservés** (ajustement).
- Ancienne provision par titre = provision totale / nombre de titres.
- Au bilan, le brut est le prix d'achat des titres encore détenus.
- Contrôle : solde de la provision = provision nécessaire sur les titres conservés.
`,
    qcm: [
      { q: "Des titres achetés pour les revendre dans quelques mois sont :", choix: ["Des titres de participation", "Des titres et valeurs de placement", "Des immobilisations incorporelles", "Des prêts immobilisés"], bonne: 1, explication: "Le but est un gain à court terme : compte 3500." },
      { q: "500 TP achetés 200 DH, cours d'inventaire 188 DH. La provision est de :", choix: ["6 000 DH", "12 DH", "94 000 DH", "100 000 DH"], bonne: 0, explication: "(200 − 188) × 500 = 6 000." },
      { q: "La dotation pour dépréciation de TVP se passe au débit du compte :", choix: ["6392", "6196", "6394", "7394"], bonne: 2, explication: "6394 / 3950." },
      { q: "Le cours d'un titre est supérieur au prix d'achat. À l'inventaire :", choix: ["On enregistre un produit", "On augmente le compte de titres", "On crédite 7385", "On n'enregistre aucun gain"], bonne: 3, explication: "La plus-value latente n'est pas comptabilisée, par prudence." },
      { q: "Lors d'une cession de TP, le prix brut est porté au crédit de :", choix: ["7514", "7385", "2510", "7392"], bonne: 0, explication: "7514 Produits des cessions des immobilisations financières." },
      { q: "300 TVP achetés 100 DH sont vendus 92 DH. On débite le compte 6385 de :", choix: ["27 600 DH", "2 400 DH", "30 000 DH", "8 DH"], bonne: 1, explication: "(100 − 92) × 300 = 2 400 : c'est une charge nette." },
      { q: "Provision de 12 000 DH pour 800 titres. On en vend 300. La reprise sur titres cédés est de :", choix: ["12 000 DH", "7 500 DH", "4 500 DH", "3 000 DH"], bonne: 2, explication: "15 DH par titre × 300 = 4 500." },
      { q: "La commission bancaire hors taxes sur une cession s'enregistre au débit de :", choix: ["6311", "6385", "3455", "6147"], bonne: 3, explication: "6147 Services bancaires ; la TVA va en 3455." },
      { q: "Prix brut 50 000 DH, commission 400 DH HT, TVA 10 %. Le net en banque est :", choix: ["49 600 DH", "49 560 DH", "50 440 DH", "49 960 DH"], bonne: 1, explication: "50 000 − 400 − 40 = 49 560." },
      { q: "Le résultat de cession de TP fait partie du résultat :", choix: ["Non courant", "D'exploitation", "Financier", "Il n'apparaît pas"], bonne: 0, explication: "Les comptes 6514 et 7514 appartiennent au non courant." },
      { q: "Au bilan, le montant brut des titres est évalué :", choix: ["Au cours du 31 décembre", "Au cours moyen de l'année", "Au prix d'achat des titres détenus", "Au prix de vente prévu"], bonne: 2, explication: "Le coût historique s'applique ; la provision vient en déduction." },
      { q: "Une moins-value latente de 5 000 DH sur X et une plus-value latente de 5 000 DH sur Y. On enregistre :", choix: ["Rien, elles se compensent", "Une provision de 10 000 DH", "Un produit de 5 000 DH", "Une provision de 5 000 DH"], bonne: 3, explication: "On ne compense pas : seule la moins-value est provisionnée." },
    ],
  },
};
