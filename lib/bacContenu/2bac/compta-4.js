// Comptabilité & Mathématiques financières — 2ème Bac SGC (présentation des états de synthèse).
// Partie propre à la filière Sciences de Gestion Comptable, d'après le cadre de référence du national.
const md = String.raw;

export default {
  "du-regroupement-des-comptes-au-cpc-et-au-bilan": {
    cours: md`
## Introduction

Les travaux de fin d'exercice sont terminés : les stocks sont régularisés, les amortissements et les provisions sont enregistrés, les charges et les produits sont rattachés à l'exercice. L'entreprise dispose alors d'une **balance après inventaire**. Il reste à passer de cette longue liste de comptes à deux tableaux que tout le monde peut lire : le **compte de produits et charges (CPC)**, qui explique le résultat, et le **bilan**, qui décrit le patrimoine.

Ce chapitre ouvre la deuxième partie du programme de la filière **Sciences de Gestion Comptable**. Le cadre de référence de l'examen national la note avec les travaux de fin d'exercice : 9,5 points sur 20 pour les deux parties. Les sujets demandent surtout de compléter un **extrait** de bilan ou de CPC à partir de quelques comptes.

> Les **états de synthèse** du modèle normal sont au nombre de cinq : le bilan, le compte de produits et charges (CPC), l'état des soldes de gestion (ESG), le tableau de financement (TF) et l'état des informations complémentaires (ETIC). Ils forment un tout indissociable (loi 9-88 relative aux obligations comptables des commerçants).

## I. Du compte au poste, du poste à la rubrique

Le plan comptable marocain est construit comme une série de boîtes emboîtées. Le nombre de chiffres du code indique le niveau.

| Niveau | Nombre de chiffres | Exemple | Où le lit-on ? |
|---|---|---|---|
| Classe | 1 | 6 – Comptes de charges | Structure du plan |
| Rubrique | 2 | 61 – Charges d'exploitation | Grande partie du CPC |
| **Poste** | 3 | 611 – Achats revendus de marchandises | **Ligne du CPC ou du bilan** |
| Compte | 4 et plus | 6111, 6114, 6119 | Balance et grand livre |

Les états de synthèse ne présentent jamais les comptes un par un : ils présentent des **postes**. Le **regroupement** consiste donc à additionner tous les comptes qui commencent par les mêmes trois chiffres.

### Le calcul algébrique d'un poste

Un poste contient des comptes qui n'ont pas tous le même sens. Il faut les additionner **avec leur signe**.

- Pour un poste de **charges** : les soldes débiteurs sont comptés en plus, les soldes créditeurs en moins.
- Pour un poste de **produits** : les soldes créditeurs sont comptés en plus, les soldes débiteurs en moins.

**Exemple.** La société SOTRAMEK, à Meknès, revend des marchandises et fabrique du mobilier. Sa balance après inventaire au 31/12/2025 donne :

| Compte | Solde débiteur | Solde créditeur |
|---|---|---|
| 6111 Achats de marchandises | 540 000 | |
| 6114 Variation des stocks de marchandises | 15 000 | |
| 6119 RRR obtenus sur achats de marchandises | | 9 000 |

$$\text{Poste 611} = 540\,000 + 15\,000 - 9\,000 = 546\,000 \text{ DH}$$

Le CPC affichera donc une seule ligne : « Achats revendus de marchandises : 546 000 ». Le compte 6114 est débiteur : le stock a diminué (déstockage), l'entreprise a vendu plus de marchandises qu'elle n'en a acheté, ce qui augmente bien le coût des marchandises vendues.

Autre exemple, côté produits : 7111 Ventes de marchandises 820 000 (créditeur) et 7119 RRR accordés 12 000 (débiteur). Le poste 711 vaut $820\,000 - 12\,000 = 808\,000$ DH.

### Les comptes d'amortissements et de provisions au bilan

Au bilan, le regroupement suit une règle supplémentaire : les comptes **28, 29 et 39** ne forment pas de lignes séparées. Ils viennent **en déduction** de l'actif qu'ils concernent, dans la colonne « Amortissements et provisions ».

$$\text{Montant net} = \text{Montant brut} - \text{Amortissements et provisions}$$

## II. Les écritures de détermination des résultats

Avant de présenter le CPC, le comptable calcule les résultats **dans le journal**. Il solde tous les comptes des classes 6 et 7 en les virant dans des comptes de la classe 8.

| Compte de la classe 8 | Reçoit |
|---|---|
| 8100 Résultat d'exploitation | Rubriques 61 et 71 |
| 8300 Résultat financier | Rubriques 63 et 73 |
| 8400 Résultat courant | Soldes de 8100 et 8300 |
| 8500 Résultat non courant | Rubriques 65 et 75 |
| 8600 Résultat avant impôts | Soldes de 8400 et 8500 |
| 8800 Résultat après impôts | Solde de 8600 et compte 6701 |

La logique est toujours la même : un compte de charges est débiteur, on le **crédite** pour le solder ; un compte de produits est créditeur, on le **débite**.

**Suite de l'exemple SOTRAMEK.** Après regroupement, on dispose des montants suivants (en DH) :

| Produits d'exploitation | Montant | Charges d'exploitation | Montant |
|---|---|---|---|
| 711 Ventes de marchandises | 808 000 | 611 Achats revendus de marchandises | 546 000 |
| 712 Ventes de biens et services produits | 1 350 000 | 612 Achats consommés de matières et fournitures | 443 000 |
| 713 Variation des stocks de produits | 18 000 | 613/614 Autres charges externes | 168 000 |
| 718 Autres produits d'exploitation | 6 000 | 616 Impôts et taxes | 21 000 |
| 719 Reprises d'exploitation | 14 000 | 617 Charges de personnel | 612 000 |
| | | 618 Autres charges d'exploitation | 4 000 |
| | | 619 Dotations d'exploitation | 136 000 |
| **Total I** | **2 196 000** | **Total II** | **1 930 000** |

$$\text{Résultat d'exploitation} = 2\,196\,000 - 1\,930\,000 = +266\,000 \text{ DH}$$

Les autres éléments : produits financiers 14 000, charges financières 40 000 ; produits non courants 98 000, charges non courantes 78 000 ; impôt sur les sociétés 52 000.

| Résultat | Calcul | Montant |
|---|---|---|
| Financier | 14 000 − 40 000 | − 26 000 |
| Courant | 266 000 − 26 000 | 240 000 |
| Non courant | 98 000 − 78 000 | 20 000 |
| Avant impôts | 240 000 + 20 000 | 260 000 |
| Net | 260 000 − 52 000 | **208 000** |

Les écritures de virement des soldes sont alors les suivantes :

| Débit | Crédit | Libellé | Débit (DH) | Crédit (DH) |
|---|---|---|---|---|
| 8100 | | Résultat d'exploitation | 266 000 | |
| | 8400 | Résultat courant | | 266 000 |
| 8400 | | Résultat courant | 26 000 | |
| | 8300 | Résultat financier | | 26 000 |
| 8400 | | Résultat courant | 240 000 | |
| | 8600 | Résultat avant impôts | | 240 000 |
| 8500 | | Résultat non courant | 20 000 | |
| | 8600 | Résultat avant impôts | | 20 000 |
| 8600 | | Résultat avant impôts | 260 000 | |
| | 8800 | Résultat après impôts | | 260 000 |
| 8800 | | Résultat après impôts | 52 000 | |
| | 6701 | Impôts sur les bénéfices | | 52 000 |
| 8800 | | Résultat après impôts | 208 000 | |
| | 1191 | Résultat net de l'exercice (créditeur) | | 208 000 |

Le résultat financier est une **perte** : le compte 8300 est débiteur, on le crédite pour le solder. Si l'entreprise avait fini l'année en perte nette, la dernière écriture aurait débité le compte **1199 Résultat net de l'exercice (débiteur)** et crédité 8800.

## III. La présentation du CPC

Le CPC du modèle normal se lit de haut en bas, en cascade. Il comporte quatre colonnes de chiffres : les opérations propres à l'exercice (1), les opérations concernant les exercices précédents (2), le total de l'exercice (3 = 1 + 2) et le total de l'exercice précédent (4).

| | Éléments | Total de l'exercice 2025 |
|---|---|---|
| I | Produits d'exploitation | 2 196 000 |
| II | Charges d'exploitation | 1 930 000 |
| **III** | **Résultat d'exploitation (I − II)** | **266 000** |
| IV | Produits financiers | 14 000 |
| V | Charges financières | 40 000 |
| **VI** | **Résultat financier (IV − V)** | **− 26 000** |
| **VII** | **Résultat courant (III + VI)** | **240 000** |
| VIII | Produits non courants | 98 000 |
| IX | Charges non courantes | 78 000 |
| **X** | **Résultat non courant (VIII − IX)** | **20 000** |
| **XI** | **Résultat avant impôts (VII + X)** | **260 000** |
| XII | Impôts sur les résultats | 52 000 |
| **XIII** | **Résultat net (XI − XII)** | **208 000** |

**Comment commenter ?** L'activité normale de SOTRAMEK est rentable : elle dégage 266 000 DH. Les intérêts des emprunts en absorbent une petite partie. Le résultat non courant (20 000 DH, dû à une cession d'immobilisation) n'explique qu'une faible part du bénéfice : la performance vient donc bien du métier de l'entreprise, ce qui est un bon signe pour l'avenir.

## IV. La présentation du bilan

### L'actif : quatre colonnes

L'actif présente le brut, les amortissements et provisions, le net de l'exercice et le net de l'exercice précédent.

| Actif au 31/12/2025 | Brut | Amort. et prov. | Net |
|---|---|---|---|
| Immobilisations en non-valeurs (21) | 30 000 | 18 000 | 12 000 |
| Immobilisations corporelles (23) | 1 640 000 | 620 000 | 1 020 000 |
| Immobilisations financières (24/25) | 80 000 | 5 000 | 75 000 |
| Stocks (31) | 264 000 | 14 000 | 250 000 |
| Créances de l'actif circulant (34) | 318 000 | 23 000 | 295 000 |
| Titres et valeurs de placement (35) | 40 000 | 2 000 | 38 000 |
| Trésorerie – actif (51) | 110 000 | – | 110 000 |
| **Total** | **2 482 000** | **682 000** | **1 800 000** |

### Le passif : une seule valeur par ligne

| Passif au 31/12/2025 | Montant |
|---|---|
| Capital social (111) | 800 000 |
| Réserve légale et autres réserves (114/115) | 92 000 |
| Résultat net de l'exercice (119) | 208 000 |
| Dettes de financement (14) | 320 000 |
| Provisions durables pour risques et charges (15) | 30 000 |
| Dettes du passif circulant (44) | 322 000 |
| Autres provisions pour risques et charges (45) | 8 000 |
| Trésorerie – passif (55) | 20 000 |
| **Total** | **1 800 000** |

Deux contrôles s'imposent avant de rendre la copie :

1. le total du passif est égal au total **net** (et non brut) de l'actif ;
2. le résultat net du bilan est **identique** à celui du CPC : ici, 208 000 DH des deux côtés.

> Attention à ne pas confondre les comptes 15 et 45 (passif) avec les comptes 29 et 39 (en moins de l'actif). Les premiers couvrent un **risque** ou une charge future, les seconds constatent la **baisse de valeur** d'un bien ou d'une créance.

## V. La méthode à l'examen

Les sujets donnent rarement la balance entière. Ils fournissent quelques comptes et un extrait vide à compléter. Procédez dans cet ordre :

1. **Entourer les trois premiers chiffres** de chaque compte : ils désignent la ligne à remplir.
2. **Noter le sens du solde** (débiteur ou créditeur) avant tout calcul.
3. **Séparer** les comptes de situation (classes 1 à 5) des comptes de gestion (classes 6 et 7).
4. **Placer les comptes 28, 29 et 39** dans la colonne des déductions, jamais au passif.
5. **Écrire le calcul** sous le tableau : même si une addition est fausse, le correcteur voit que la méthode est comprise.
`,
    exercices: md`
### Exercice 1 — Calculer des postes

La balance après inventaire de la société RIF-DISTRIBUTION (Tanger) contient : 6111 Achats de marchandises : 720 000 (D) ; 6114 Variation des stocks de marchandises : 34 000 (C) ; 6119 RRR obtenus : 16 000 (C) ; 7111 Ventes de marchandises : 1 120 000 (C) ; 7119 RRR accordés : 25 000 (D).

1. Calculez les postes 611 et 711.
2. Que signifie le solde créditeur du compte 6114 ?

<details><summary>Voir le corrigé</summary>

1. Poste 611 $= 720\,000 - 34\,000 - 16\,000 = 670\,000$ DH. Poste 711 $= 1\,120\,000 - 25\,000 = 1\,095\,000$ DH.
2. Un compte 6114 créditeur signifie que le stock final est supérieur au stock initial : l'entreprise a **stocké** 34 000 DH de marchandises. Ces marchandises ont été achetées mais pas vendues, elles ne font donc pas partie du coût des ventes de l'année.

</details>

### Exercice 2 — Classer les postes dans le CPC

Pour chaque élément, indiquez la partie du CPC (exploitation, financier, non courant) et dites s'il s'agit d'un produit ou d'une charge : intérêts d'un emprunt ; prix de cession d'un camion ; loyer du magasin ; escompte obtenu d'un fournisseur ; pénalité pour marché mal exécuté ; reprise sur provision pour dépréciation des créances clients ; valeur nette d'amortissements du camion cédé.

<details><summary>Voir le corrigé</summary>

| Élément | Partie | Nature | Compte |
|---|---|---|---|
| Intérêts d'un emprunt | Financier | Charge | 6311 |
| Prix de cession d'un camion | Non courant | Produit | 7513 |
| Loyer du magasin | Exploitation | Charge | 6131 |
| Escompte obtenu | Financier | Produit | 7386 |
| Pénalité sur marché | Non courant | Charge | 6581 |
| Reprise sur provision clients | Exploitation | Produit | 7196 |
| VNA du camion cédé | Non courant | Charge | 6513 |

La cession d'un camion n'est pas l'activité normale de l'entreprise : le prix **et** la valeur nette d'amortissements vont dans la partie non courante.

</details>

### Exercice 3 — Déterminer les résultats

La société AGRI-SOUSS (Agadir) communique, après inventaire : produits d'exploitation 3 480 000 ; charges d'exploitation 3 125 000 ; produits financiers 22 000 ; charges financières 67 000 ; produits non courants 45 000 ; charges non courantes 95 000 ; impôt sur les sociétés 52 000.

Calculez tous les résultats, du résultat d'exploitation au résultat net, et commentez en deux phrases.

<details><summary>Voir le corrigé</summary>

- Résultat d'exploitation $= 3\,480\,000 - 3\,125\,000 = 355\,000$ DH.
- Résultat financier $= 22\,000 - 67\,000 = -45\,000$ DH.
- Résultat courant $= 355\,000 - 45\,000 = 310\,000$ DH.
- Résultat non courant $= 45\,000 - 95\,000 = -50\,000$ DH.
- Résultat avant impôts $= 310\,000 - 50\,000 = 260\,000$ DH.
- Résultat net $= 260\,000 - 52\,000 = 208\,000$ DH.

**Commentaire** : l'exploitation est bénéficiaire et porte à elle seule le résultat de l'entreprise. Les charges financières et des opérations exceptionnelles défavorables font perdre 95 000 DH avant impôts.

</details>

### Exercice 4 — Passer les écritures de virement

Avec les chiffres d'AGRI-SOUSS (exercice 3), passez au journal les écritures qui vont des soldes des comptes 8100, 8300 et 8500 jusqu'au compte 1191.

<details><summary>Voir le corrigé</summary>

| Débit | Crédit | Débit (DH) | Crédit (DH) |
|---|---|---|---|
| 8100 Résultat d'exploitation | | 355 000 | |
| | 8400 Résultat courant | | 355 000 |
| 8400 Résultat courant | | 45 000 | |
| | 8300 Résultat financier | | 45 000 |
| 8400 Résultat courant | | 310 000 | |
| | 8600 Résultat avant impôts | | 310 000 |
| 8600 Résultat avant impôts | | 50 000 | |
| | 8500 Résultat non courant | | 50 000 |
| 8600 Résultat avant impôts | | 260 000 | |
| | 8800 Résultat après impôts | | 260 000 |
| 8800 Résultat après impôts | | 52 000 | |
| | 6701 Impôts sur les bénéfices | | 52 000 |
| 8800 Résultat après impôts | | 208 000 | |
| | 1191 Résultat net de l'exercice (créditeur) | | 208 000 |

Les comptes 8300 et 8500 sont débiteurs (pertes) : on les **crédite** pour les solder.

</details>

### Exercice 5 — Compléter un extrait de bilan

Au 31/12/2025, le grand livre de la société ZAYANE (Khénifra) donne : 2332 Matériel et outillage 480 000 (D) ; 28332 Amortissements du matériel et outillage 192 000 (C) ; 2510 Titres de participation 90 000 (D) ; 2951 PPD des titres de participation 7 500 (C) ; 3121 Matières premières 126 000 (D) ; 3912 PPD des matières et fournitures 6 300 (C) ; 3421 Clients 210 000 (D) ; 3424 Clients douteux 48 000 (D) ; 3942 PPD des clients 20 000 (C).

Présentez l'extrait de l'actif en quatre lignes, avec les colonnes brut, amortissements et provisions, net.

<details><summary>Voir le corrigé</summary>

| Actif | Brut | Amort. et prov. | Net |
|---|---|---|---|
| Installations techniques, matériel et outillage | 480 000 | 192 000 | 288 000 |
| Titres de participation | 90 000 | 7 500 | 82 500 |
| Matières et fournitures consommables | 126 000 | 6 300 | 119 700 |
| Clients et comptes rattachés | 258 000 | 20 000 | 238 000 |

La ligne « Clients et comptes rattachés » regroupe tous les comptes commençant par **342** : $210\,000 + 48\,000 = 258\,000$ DH. Un client douteux reste une créance : il est présenté en brut, et c'est la provision qui corrige sa valeur.

</details>

### Exercice 6 — Type examen : retrouver les erreurs d'un stagiaire

Un stagiaire de la société OUED-FER (Béni Mellal) présente le bilan simplifié suivant au 31/12/2025. Actif net : immobilisations corporelles 860 000 ; stocks 175 000 ; clients 240 000 ; banque 65 000. Passif : capital 700 000 ; résultat net 118 000 ; amortissements des immobilisations 210 000 ; provisions pour dépréciation des clients 30 000 ; dettes de financement 160 000 ; fournisseurs 152 000. Vous apprenez que les 860 000 DH et les 240 000 DH sont des montants **bruts**.

1. Calculez les totaux présentés par le stagiaire et expliquez pourquoi le bilan est mal présenté.
2. Présentez le bilan correct.

<details><summary>Voir le corrigé</summary>

1. Total actif du stagiaire $= 860\,000 + 175\,000 + 240\,000 + 65\,000 = 1\,340\,000$ DH. Total passif $= 700\,000 + 118\,000 + 210\,000 + 30\,000 + 160\,000 + 152\,000 = 1\,370\,000$ DH. Les deux totaux ne sont même pas égaux. De plus, les amortissements et les provisions **pour dépréciation** ne sont pas des ressources : ils doivent être déduits de l'actif.

2. Après correction, l'actif net vaut $650\,000 + 175\,000 + 210\,000 + 65\,000 = 1\,100\,000$ DH et le passif, sans les comptes 28 et 39, vaut $700\,000 + 118\,000 + 160\,000 + 152\,000 = 1\,130\,000$ DH. Il reste un écart de **30 000 DH** : le montant de la provision sur les clients. Le résultat de 118 000 DH a donc été calculé **sans la dotation** de 30 000 DH. Le résultat correct est $118\,000 - 30\,000 = 88\,000$ DH.

| Actif | Brut | A. et P. | Net | Passif | Montant |
|---|---|---|---|---|---|
| Immobilisations corporelles | 860 000 | 210 000 | 650 000 | Capital social | 700 000 |
| Stocks | 175 000 | – | 175 000 | Résultat net | 88 000 |
| Clients | 240 000 | 30 000 | 210 000 | Dettes de financement | 160 000 |
| Banque | 65 000 | – | 65 000 | Fournisseurs | 152 000 |
| **Total** | **1 340 000** | **240 000** | **1 100 000** | **Total** | **1 100 000** |

</details>
`,
    resume: md`
## L'essentiel — CPC et bilan

- **Cinq états de synthèse** (modèle normal) : bilan, CPC, ESG, tableau de financement, ETIC.
- **Regroupement** : comptes (4 chiffres et plus) → **poste** (3 chiffres) → rubrique (2 chiffres). Le poste est la ligne de l'état de synthèse.
- **Calcul algébrique** : poste 611 = 6111 ± 6114 − 6119 ; poste 711 = 7111 − 7119.
- Compte 6114 **débiteur** = déstockage ; **créditeur** = stockage.
- **Détermination des résultats** : 61 et 71 → 8100 ; 63 et 73 → 8300 ; 8100 et 8300 → 8400 ; 65 et 75 → 8500 ; 8400 et 8500 → 8600 ; puis 8800.
- **Bénéfice** : 8800 débité, **1191** crédité. **Perte** : **1199** débité, 8800 crédité.
- **CPC en cascade** : exploitation + financier = courant ; courant + non courant = avant impôts ; − IS = net.
- **Bilan** : net = brut − amortissements et provisions (comptes 28, 29, 39).
- Les provisions **15 et 45** sont au passif ; les provisions **29 et 39** sont en moins de l'actif.
- **Contrôles** : total net de l'actif = total du passif ; résultat du bilan = résultat du CPC.
`,
    qcm: [
      { q: "Une ligne du bilan ou du CPC correspond en principe à :", choix: ["Un compte divisionnaire", "Un poste (3 chiffres)", "Une classe", "Une écriture du journal"], bonne: 1, explication: "Les comptes sont regroupés en postes, désignés par trois chiffres." },
      { q: "6111 : 400 000 (D) ; 6114 : 20 000 (D) ; 6119 : 5 000 (C). Le poste 611 vaut :", choix: ["425 000 DH", "375 000 DH", "415 000 DH", "385 000 DH"], bonne: 2, explication: "400 000 + 20 000 − 5 000 = 415 000 DH." },
      { q: "Le compte 6114 est créditeur de 12 000 DH. Cela signifie :", choix: ["Un stockage de 12 000 DH", "Un déstockage de 12 000 DH", "Une perte de 12 000 DH", "Un RRR obtenu"], bonne: 0, explication: "Stock final supérieur au stock initial : le compte de variation est créditeur." },
      { q: "Le résultat courant est égal à :", choix: ["Résultat d'exploitation + résultat non courant", "Résultat avant impôts − IS", "Produits − charges d'exploitation", "Résultat d'exploitation + résultat financier"], bonne: 3, explication: "Il additionne l'exploitation et le financier, sans le non courant." },
      { q: "Pour solder un compte de charges, on :", choix: ["Le crédite", "Le débite", "Le vire au passif", "Ne fait rien"], bonne: 0, explication: "Un compte de charges a un solde débiteur : il se solde au crédit." },
      { q: "Le résultat financier est une perte. L'écriture de virement :", choix: ["Débite 8300 et crédite 8400", "Débite 8400 et crédite 8300", "Débite 8300 et crédite 1191", "Débite 8600 et crédite 8300"], bonne: 1, explication: "Le compte 8300 est débiteur : on le crédite, par le débit de 8400." },
      { q: "Le bénéfice net de l'exercice figure au bilan :", choix: ["À l'actif, compte 1199", "Au passif, compte 1191", "Au passif, compte 8800", "Il n'y figure pas"], bonne: 1, explication: "C'est une ressource de l'entreprise, classée dans les capitaux propres." },
      { q: "Les amortissements des immobilisations sont présentés :", choix: ["Au passif, avec les dettes", "Dans les charges du bilan", "En déduction de l'actif immobilisé", "Dans l'ETIC seulement"], bonne: 2, explication: "Colonne « Amortissements et provisions » de l'actif." },
      { q: "Clients 180 000, clients douteux 30 000, provision 12 000. Le net du poste 342 est :", choix: ["168 000 DH", "198 000 DH", "210 000 DH", "222 000 DH"], bonne: 1, explication: "180 000 + 30 000 − 12 000 = 198 000 DH." },
      { q: "Le prix de cession d'une machine apparaît dans :", choix: ["Les produits d'exploitation", "Les produits financiers", "Les produits non courants", "Le chiffre d'affaires"], bonne: 2, explication: "Compte 7513, produits des cessions d'immobilisations corporelles." },
      { q: "Une provision durable pour risques (compte 1511) est présentée :", choix: ["En moins des stocks", "Au passif, dans le financement permanent", "En trésorerie-passif", "À l'actif immobilisé"], bonne: 1, explication: "Elle couvre un risque futur, elle n'est pas liée à un actif précis." },
      { q: "RE = 150 000 ; résultat financier = − 30 000 ; résultat non courant = 10 000 ; IS = 26 000. Le résultat net est :", choix: ["104 000 DH", "130 000 DH", "164 000 DH", "156 000 DH"], bonne: 0, explication: "150 000 − 30 000 + 10 000 − 26 000 = 104 000 DH." },
    ],
  },

  "les-tableaux-de-l-etic": {
    cours: md`
## Introduction

Le bilan annonce un montant net d'immobilisations. Mais l'entreprise a-t-elle acheté de nouvelles machines cette année ? En a-t-elle vendu ? À quel prix ? Le bilan ne le dit pas. C'est le rôle de l'**état des informations complémentaires**, l'**ETIC**.

> L'**ETIC** est l'état de synthèse qui **complète et commente** l'information donnée par le bilan, le CPC, l'ESG et le tableau de financement. Il se compose surtout de tableaux.

Le programme de la filière Sciences de Gestion Comptable retient quatre tableaux : les immobilisations autres que financières, les amortissements, les plus ou moins-values sur cessions et les provisions. C'est un point très rentable à l'examen : sur les 13 sujets nationaux SGC de 2018 à 2024 que nous avons relus, le tableau des amortissements apparaît dans **11 sujets**, celui des immobilisations dans 6, celui des provisions dans 4 et celui des plus ou moins-values dans 4.

## I. L'intérêt de l'ETIC

- **Pour les associés et la banque** : comprendre d'où viennent les variations des immobilisations, savoir si l'entreprise investit ou se contente de vendre ses biens.
- **Pour l'administration fiscale** : contrôler les dotations, les reprises et les plus-values, qui ont un effet direct sur l'impôt.
- **Pour le comptable** : vérifier ses propres travaux d'inventaire. Un tableau qui ne boucle pas révèle une erreur dans le journal.

Tous les tableaux qui suivent obéissent à la même logique :

$$\text{Montant début} + \text{augmentations} - \text{diminutions} = \text{montant fin}$$

## II. Le cas de travail

La société LAITERIE DU SAÏS (Fès) clôture son exercice le 31/12/2025. On étudie son poste « Matériel de transport ».

- Au 01/01/2025, le compte 2340 est débiteur de **600 000 DH** : un camion frigorifique (240 000 DH) et trois camionnettes (360 000 DH).
- Le camion a été mis en service le 01/07/2022, amortissement linéaire au taux de 20 %. Il est **vendu le 30/09/2025** pour 100 000 DH.
- Les camionnettes sont amorties au taux linéaire de 20 %. Leur cumul au 31/12/2024 est de 150 000 DH.
- Le 01/04/2025, l'entreprise achète un nouveau véhicule de **180 000 DH**, amorti au taux de 20 %.

### Étape 1 : les calculs sur le camion cédé

| Période | Durée | Calcul | Annuité |
|---|---|---|---|
| 2022 | 6 mois | 240 000 × 20 % × 6/12 | 24 000 |
| 2023 | 12 mois | 240 000 × 20 % | 48 000 |
| 2024 | 12 mois | 240 000 × 20 % | 48 000 |
| **Cumul au 31/12/2024** | | | **120 000** |
| 2025 (dotation complémentaire) | 9 mois | 240 000 × 20 % × 9/12 | 36 000 |
| **Cumul à la date de cession** | | | **156 000** |

La dotation de l'année de cession se compte du début de l'exercice jusqu'au **mois de cession**, quel que soit le jour : ici, de janvier à septembre, soit 9 mois.

$$VNA = 240\,000 - 156\,000 = 84\,000 \text{ DH}$$

### Étape 2 : les dotations de l'exercice 2025

| Bien | Calcul | Dotation |
|---|---|---|
| Camion cédé | 240 000 × 20 % × 9/12 | 36 000 |
| Camionnettes | 360 000 × 20 % | 72 000 |
| Nouveau véhicule | 180 000 × 20 % × 9/12 | 27 000 |
| **Total** | | **135 000** |

## III. Le tableau des immobilisations autres que financières

Il suit les **valeurs brutes** (valeurs d'entrée). Il ne contient jamais d'amortissement.

- **Augmentations** : acquisition, production par l'entreprise pour elle-même, virement (par exemple une construction en cours qui devient un bâtiment).
- **Diminutions** : cession, retrait, virement.

| Nature | Brut début | Acquisition | Production | Virement | Cession | Retrait | Virement | Brut fin |
|---|---|---|---|---|---|---|---|---|
| Matériel de transport | 600 000 | 180 000 | – | – | 240 000 | – | – | **540 000** |

$$600\,000 + 180\,000 - 240\,000 = 540\,000 \text{ DH}$$

> **Le piège classique** : dans la colonne « Cession », on inscrit la **valeur d'entrée** du bien sorti (240 000), pas son prix de vente (100 000). Le sujet de la session normale 2023 pose exactement cette question sous forme de QCM : que signifie le montant de la colonne « Diminution » ? Réponse : le compte 2340 a été **crédité** de ce montant.

## IV. Le tableau des amortissements

Il suit les comptes 28. La colonne « amortissements sur immobilisations sorties » reçoit **tout** le cumul du bien cédé, y compris la dotation complémentaire de l'année.

| Nature | Cumul début exercice | Dotation de l'exercice | Amortissements sur immobilisations sorties | Cumul fin exercice |
|---|---|---|---|---|
| Matériel de transport | 270 000 | 135 000 | 156 000 | **249 000** |

- Cumul début : $120\,000 + 150\,000 = 270\,000$ DH.
- Cumul fin : $270\,000 + 135\,000 - 156\,000 = 249\,000$ DH.

**Contrôle** : après la vente, il reste les camionnettes ($150\,000 + 72\,000 = 222\,000$) et le nouveau véhicule (27 000). $222\,000 + 27\,000 = 249\,000$ DH. Le tableau est juste.

Le lien avec le bilan est immédiat : la ligne « Matériel de transport » de l'actif affichera un brut de 540 000, des amortissements de 249 000 et un net de 291 000 DH.

## V. Le tableau des plus ou moins-values

Il contient une ligne par immobilisation cédée ou retirée pendant l'exercice.

$$\text{Plus-value} = \text{Produit de cession} - VNA \quad \text{si le résultat est positif}$$

$$\text{Moins-value} = VNA - \text{Produit de cession} \quad \text{si le prix est inférieur à la VNA}$$

| Date | Compte principal | Montant brut | Amort. cumulés | VNA | Produit de cession | Plus-values | Moins-values |
|---|---|---|---|---|---|---|---|
| 30/09/2025 | 2340 | 240 000 | 156 000 | 84 000 | 100 000 | **16 000** | – |

Au CPC, on ne lit pas directement ces 16 000 DH : on trouve 100 000 DH en produits non courants (7513) et 84 000 DH en charges non courantes (6513). Le tableau de l'ETIC fait le rapprochement.

**Cas du retrait** : un bien jeté, volé ou détruit a un produit de cession **nul**. S'il n'est pas totalement amorti, l'entreprise subit une moins-value égale à sa VNA.

## VI. Le tableau des provisions

Il suit toutes les provisions de l'entreprise, avec trois colonnes de dotations et trois colonnes de reprises : **exploitation**, **financières** et **non courantes**.

Données de la laiterie au 31/12/2025 :

| Nature | Début | Dot. expl. | Dot. fin. | Dot. n.c. | Rep. expl. | Rep. fin. | Rep. n.c. | Fin |
|---|---|---|---|---|---|---|---|---|
| 1. PPD de l'actif immobilisé | 3 000 | – | 2 000 | – | – | – | – | 5 000 |
| 2. Provisions réglementées | – | – | – | – | – | – | – | – |
| 3. Provisions durables pour risques et charges | 20 000 | 10 000 | – | – | – | – | – | 30 000 |
| **Sous-total A** | **23 000** | **10 000** | **2 000** | – | – | – | – | **35 000** |
| 4. PPD de l'actif circulant | 23 000 | 30 000 | – | – | 14 000 | – | – | 39 000 |
| 5. Autres provisions pour risques et charges | 8 000 | – | – | – | – | – | – | 8 000 |
| **Sous-total B** | **31 000** | **30 000** | – | – | **14 000** | – | – | **47 000** |
| **Total A + B** | **54 000** | **40 000** | **2 000** | – | **14 000** | – | – | **82 000** |

### Comment choisir la bonne colonne ?

| Provision | Dotation | Reprise |
|---|---|---|
| Créances clients, stocks | Exploitation (6196) | Exploitation (7196) |
| Titres de participation | Financière (6392) | Financière (7392) |
| Titres et valeurs de placement | Financière (6394) | Financière (7394) |
| Terrains, fonds commercial | Non courante (6596) | Non courante (7596) |
| Risques et charges | Selon la nature de la charge | Selon la nature de la charge |

La nature de la provision commande la colonne : une créance client vient des ventes, donc de l'exploitation ; un titre est un placement, donc du financier ; un terrain qui perd de la valeur est un événement exceptionnel, donc du non courant.

## VII. La méthode à l'examen

1. **Repérer la ligne** demandée et les cases déjà remplies : les sujets donnent souvent une case, par exemple le cumul de début d'exercice, pour vérifier votre calcul.
2. **Traiter la cession d'abord** : dotation complémentaire, cumul, VNA.
3. **Ne jamais mélanger** valeurs brutes (tableau 1) et amortissements (tableau 2).
4. **Vérifier la ligne** : début + augmentations − diminutions = fin.
5. **Lire à l'envers** quand il le faut : si le cumul de fin (25 740) et celui de début (17 160) sont donnés, leur différence (8 580) est la dotation de l'exercice, à condition qu'aucun bien ne soit sorti.

## VIII. Un second cas : le virement d'une construction en cours

Certaines immobilisations ne viennent pas d'un achat, mais d'un chantier qui se termine. La société HÔTEL-ZAGORA construit une annexe. Au 01/01/2025, ses comptes montrent des constructions en service pour 1 200 000 DH et des constructions **en cours** pour 350 000 DH. Pendant le premier semestre, elle dépense encore 90 000 DH sur le chantier. L'annexe ouvre le 30 juin 2025.

Le jour de la mise en service, le compte « en cours » se vide et le compte « Constructions » reçoit la valeur totale : $350\,000 + 90\,000 = 440\,000$ DH. C'est un **virement** : aucun argent ne circule, le bien change seulement de catégorie.

| Nature | Brut début | Acquisition | Virement (+) | Virement (−) | Brut fin |
|---|---|---|---|---|---|
| Constructions | 1 200 000 | – | 440 000 | – | 1 640 000 |
| Constructions en cours | 350 000 | 90 000 | – | 440 000 | 0 |
| **Total** | **1 550 000** | **90 000** | **440 000** | **440 000** | **1 640 000** |

Les deux colonnes de virement ont toujours le **même total**. Si ce n'est pas le cas, une ligne a été oubliée.

L'amortissement ne commence qu'à la mise en service. Au taux de 4 %, la dotation de 2025 est de 48 000 DH pour l'ancien bâtiment et de $440\,000 \times 4\% \times \frac{6}{12} = 8\,800$ DH pour l'annexe, soit 56 800 DH.

## IX. Faire parler les tableaux

Remplir les cases ne suffit pas toujours : certaines questions demandent un commentaire. Trois lectures sont utiles.

- **L'entreprise investit-elle ?** On compare les acquisitions aux dotations de l'année. La laiterie a acheté pour 180 000 DH et amorti 135 000 DH : elle fait plus que remplacer l'usure de son matériel.
- **Le matériel est-il ancien ?** On calcule le degré d'amortissement : cumul divisé par valeur brute. Pour la laiterie, $249\,000 / 540\,000 = 46\ \%$. Au-delà de 70 ou 80 %, il faudra prévoir son remplacement.
- **Les risques augmentent-ils ?** Si les provisions sur clients progressent plus vite que les ventes, l'entreprise vend à des clients de moins en moins solides.
`,
    exercices: md`
### Exercice 1 — Compléter le tableau des immobilisations

Société TEXTILE-ANFA (Casablanca), exercice 2025. Matériel et outillage au 01/01 : 850 000 DH. Acquisition le 10/03 : 220 000 DH. Une machine fabriquée par l'entreprise pour elle-même, mise en service le 01/06 : 65 000 DH. Cession le 31/08 d'une machine achetée 140 000 DH et vendue 52 000 DH. Retrait d'un outillage hors d'usage, valeur d'entrée 18 000 DH.

Complétez la ligne du tableau.

<details><summary>Voir le corrigé</summary>

| Nature | Brut début | Acquisition | Production | Cession | Retrait | Brut fin |
|---|---|---|---|---|---|---|
| Matériel et outillage | 850 000 | 220 000 | 65 000 | 140 000 | 18 000 | **977 000** |

$850\,000 + 220\,000 + 65\,000 - 140\,000 - 18\,000 = 977\,000$ DH. Le prix de vente (52 000 DH) n'apparaît pas dans ce tableau : il servira pour les plus ou moins-values.

</details>

### Exercice 2 — Le tableau des amortissements sans cession

Au 31/12/2025, le mobilier de bureau de la société ATLAS-CONSEIL (Marrakech) comprend : un premier lot de 96 000 DH acquis le 01/01/2022 et un second lot de 60 000 DH acquis le 01/10/2025, tous deux amortis au taux linéaire de 10 %.

Calculez le cumul au début de l'exercice, la dotation et le cumul de fin d'exercice.

<details><summary>Voir le corrigé</summary>

- Cumul au 01/01/2025 : $96\,000 \times 10\% \times 3 = 28\,800$ DH (années 2022, 2023, 2024).
- Dotation 2025 : $96\,000 \times 10\% + 60\,000 \times 10\% \times \frac{3}{12} = 9\,600 + 1\,500 = 11\,100$ DH.
- Cumul au 31/12/2025 : $28\,800 + 11\,100 = 39\,900$ DH.

Aucune immobilisation n'est sortie : la colonne des sorties reste vide.

</details>

### Exercice 3 — Plus-value ou moins-value ?

Trois immobilisations sont sorties en 2025. (a) Une machine de 150 000 DH, amortie pour 112 500 DH à la date de sortie, vendue 30 000 DH. (b) Un terrain de 400 000 DH vendu 560 000 DH. (c) Un ordinateur de 12 000 DH, amorti pour 9 600 DH, volé et non assuré.

Complétez le tableau des plus ou moins-values.

<details><summary>Voir le corrigé</summary>

| Bien | Brut | Amort. cumulés | VNA | Produit de cession | Plus-value | Moins-value |
|---|---|---|---|---|---|---|
| Machine | 150 000 | 112 500 | 37 500 | 30 000 | – | 7 500 |
| Terrain | 400 000 | – | 400 000 | 560 000 | 160 000 | – |
| Ordinateur | 12 000 | 9 600 | 2 400 | 0 | – | 2 400 |
| **Total** | **562 000** | **122 100** | **439 900** | **590 000** | **160 000** | **9 900** |

Le terrain ne s'amortit pas : sa VNA est égale à sa valeur d'entrée. **Contrôle** : $590\,000 - 439\,900 = 150\,100 = 160\,000 - 9\,900$.

</details>

### Exercice 4 — Remplir le tableau des provisions

Société PÊCHE-ATLANTIQUE (Dakhla), exercice 2025. Provision sur stocks : 18 000 au début, annulée en fin d'année et remplacée par une nouvelle provision de 24 500. Provision sur la cliente Hajar : 9 000 au début, ramenée à 5 500. Provision sur titres de participation : 4 000 au début, portée à 10 200. Provision sur terrain : créée pour 35 000. Provision pour litige (risque durable, exploitation) : 15 000 au début, devenue sans objet.

Présentez le tableau (une ligne par provision) et donnez le total des dotations et des reprises par nature.

<details><summary>Voir le corrigé</summary>

| Provision | Début | Dot. expl. | Dot. fin. | Dot. n.c. | Rep. expl. | Rep. fin. | Rep. n.c. | Fin |
|---|---|---|---|---|---|---|---|---|
| Titres de participation | 4 000 | – | 6 200 | – | – | – | – | 10 200 |
| Terrain | – | – | – | 35 000 | – | – | – | 35 000 |
| Litige | 15 000 | – | – | – | 15 000 | – | – | 0 |
| Stocks | 18 000 | 24 500 | – | – | 18 000 | – | – | 24 500 |
| Cliente Hajar | 9 000 | – | – | – | 3 500 | – | – | 5 500 |
| **Total** | **46 000** | **24 500** | **6 200** | **35 000** | **36 500** | – | – | **75 200** |

Pour les stocks, on **annule** la provision ancienne puis on crée la nouvelle : les deux colonnes sont remplies. Pour une créance, on **ajuste** : seule la différence (3 500) est reprise. **Contrôle** : $46\,000 + 65\,700 - 36\,500 = 75\,200$.

</details>

### Exercice 5 — Lire le tableau à l'envers

Extrait du tableau des amortissements 2025 de la société GHARB-SUCRE (Kénitra), ligne « Installations techniques » : cumul début 324 000 ; dotation 108 000 ; amortissements sur immobilisations sorties : ? ; cumul fin 362 000. Une seule installation a été cédée, le 30/06/2025. Elle avait été acquise le 01/01/2022 et était amortie au taux linéaire de 10 %.

1. Retrouvez les amortissements de l'installation sortie.
2. Déduisez-en sa valeur d'entrée et sa VNA.
3. Elle a été vendue 140 000 DH : calculez la plus ou moins-value.

<details><summary>Voir le corrigé</summary>

1. Sorties $= 324\,000 + 108\,000 - 362\,000 = 70\,000$ DH.
2. Durée d'utilisation : du 01/01/2022 au 30/06/2025, soit 3 ans et 6 mois $= 3{,}5$ ans. $VE \times 10\% \times 3{,}5 = 70\,000$, d'où $VE = \frac{70\,000}{0{,}35} = 200\,000$ DH. VNA $= 200\,000 - 70\,000 = 130\,000$ DH.
3. $140\,000 - 130\,000 = +10\,000$ DH : **plus-value**.

</details>

### Exercice 6 — Type examen : dossier complet sur une cession

La société CÉRAMIQUE DE SAFI possède au 01/01/2025 un matériel de transport brut de 780 000 DH, dont le cumul d'amortissements est de 402 000 DH. Taux linéaire de tous les véhicules : 20 %. Événements de 2025 : cession le 31/05 d'un camion acquis le 01/01/2022 pour 300 000 DH, prix 88 000 DH par chèque bancaire ; acquisition le 01/09 d'un véhicule de 240 000 DH. Les autres véhicules (480 000 DH) ne sont pas encore totalement amortis.

1. Calculez la dotation complémentaire du camion, son cumul et sa VNA.
2. Calculez la dotation totale de 2025.
3. Complétez les tableaux des immobilisations, des amortissements et des plus ou moins-values.
4. Présentez la ligne « Matériel de transport » du bilan.

<details><summary>Voir le corrigé</summary>

1. Dotation complémentaire : $300\,000 \times 20\% \times \frac{5}{12} = 25\,000$ DH. Cumul : $300\,000 \times 20\% \times 3 + 25\,000 = 205\,000$ DH. VNA $= 95\,000$ DH.

2. Autres véhicules : $480\,000 \times 20\% = 96\,000$ ; nouveau : $240\,000 \times 20\% \times \frac{4}{12} = 16\,000$. Total : $25\,000 + 96\,000 + 16\,000 = 137\,000$ DH.

3. Les trois tableaux :

| Immobilisations | Brut début | Acquisition | Cession | Brut fin |
|---|---|---|---|---|
| Matériel de transport | 780 000 | 240 000 | 300 000 | **720 000** |

| Amortissements | Cumul début | Dotation | Sorties | Cumul fin |
|---|---|---|---|---|
| Matériel de transport | 402 000 | 137 000 | 205 000 | **334 000** |

| Cession | Brut | Amort. | VNA | Produit | Plus-value | Moins-value |
|---|---|---|---|---|---|---|
| 31/05/2025 – 2340 | 300 000 | 205 000 | 95 000 | 88 000 | – | **7 000** |

4. Bilan : brut 720 000 ; amortissements 334 000 ; net **386 000** DH.

</details>
`,
    resume: md`
## L'essentiel — Les tableaux de l'ETIC

- **ETIC** : état qui complète et commente les autres états de synthèse.
- **Règle commune** : début + augmentations − diminutions = fin.
- **Tableau des immobilisations** : uniquement des **valeurs brutes** ; acquisition, production, virement / cession, retrait, virement.
- Colonne « Cession » = **valeur d'entrée** du bien, jamais le prix de vente.
- **Tableau des amortissements** : cumul début + dotations − amortissements des biens sortis = cumul fin.
- Dotation du bien cédé : du début de l'exercice au **mois de cession**.
- **VNA** = valeur d'entrée − cumul ; **plus-value** = prix − VNA ; **moins-value** = VNA − prix.
- **Retrait** : produit de cession nul, donc moins-value égale à la VNA.
- **Tableau des provisions** : trois natures de dotations et de reprises (exploitation, financière, non courante).
- Stocks et clients → exploitation ; titres → financier ; terrains et fonds commercial → non courant.
- **Stocks** : annulation puis création ; **créances et titres** : ajustement de la différence.
`,
    qcm: [
      { q: "Le rôle de l'ETIC est de :", choix: ["Remplacer le bilan", "Calculer l'impôt", "Compléter et commenter les autres états de synthèse", "Enregistrer les cessions"], bonne: 2, explication: "Il apporte le détail que le bilan et le CPC ne montrent pas." },
      { q: "Dans le tableau des immobilisations, la colonne « Cession » contient :", choix: ["Le prix de vente", "La VNA", "La valeur d'entrée du bien cédé", "La plus-value"], bonne: 2, explication: "Ce tableau ne suit que des valeurs brutes." },
      { q: "Brut début 500 000, acquisitions 120 000, cession d'un bien acheté 80 000 et vendu 45 000. Brut fin :", choix: ["540 000 DH", "575 000 DH", "620 000 DH", "495 000 DH"], bonne: 0, explication: "500 000 + 120 000 − 80 000 = 540 000 DH." },
      { q: "Cumul début 90 000, dotation 40 000, sorties 25 000. Cumul fin :", choix: ["155 000 DH", "105 000 DH", "75 000 DH", "130 000 DH"], bonne: 1, explication: "90 000 + 40 000 − 25 000 = 105 000 DH." },
      { q: "Un bien (taux 20 %, 60 000 DH) est cédé le 14/04/N. Sa dotation complémentaire de N est :", choix: ["12 000 DH", "3 000 DH", "4 000 DH", "8 000 DH"], bonne: 2, explication: "Janvier à avril : 60 000 × 20 % × 4/12 = 4 000 DH. Le jour de cession ne compte pas." },
      { q: "VNA 30 000, prix de cession 22 000. L'entreprise réalise :", choix: ["Une plus-value de 8 000", "Une moins-value de 8 000", "Une moins-value de 22 000", "Une plus-value de 22 000"], bonne: 1, explication: "Le prix est inférieur à la VNA : 30 000 − 22 000 = 8 000 DH de moins-value." },
      { q: "Une machine non totalement amortie est mise au rebut sans indemnité. Le produit de cession est :", choix: ["Égal à la VNA", "Égal à la valeur d'entrée", "Nul", "Égal au cumul des amortissements"], bonne: 2, explication: "Retrait sans prix : la moins-value est égale à la VNA." },
      { q: "La dotation pour dépréciation d'un titre de participation se place en :", choix: ["Exploitation", "Financier", "Non courant", "Aucune colonne"], bonne: 1, explication: "Compte 6392 : les titres relèvent de l'activité financière." },
      { q: "La dépréciation d'un terrain se place en dotations :", choix: ["D'exploitation", "Financières", "Non courantes", "Aux amortissements"], bonne: 2, explication: "Compte 6596 : la perte de valeur d'un terrain est inhabituelle." },
      { q: "Provision sur stock : 10 000 en N−1, 14 000 en N. Le tableau montre :", choix: ["Une dotation de 4 000", "Une dotation de 14 000 et une reprise de 10 000", "Une reprise de 4 000", "Une dotation de 24 000"], bonne: 1, explication: "Pour les stocks, on annule l'ancienne provision et on crée la nouvelle." },
      { q: "Cumul début 17 160, cumul fin 25 740, aucune sortie. La différence représente :", choix: ["La VNA", "La valeur d'entrée", "La dotation de l'exercice", "La plus-value"], bonne: 2, explication: "25 740 − 17 160 = 8 580 DH de dotation (données du national SGC 2023)." },
      { q: "Le net du matériel au bilan se retrouve par :", choix: ["Brut fin − cumul fin des amortissements", "Brut début − dotation", "Prix de cession − VNA", "Brut fin + dotation"], bonne: 0, explication: "Les deux premiers tableaux de l'ETIC donnent les colonnes brut et amortissements du bilan." },
    ],
  },

  "le-tableau-de-financement": {
    cours: md`
## Introduction

Une entreprise peut annoncer un beau bénéfice et manquer d'argent en banque. Comment est-ce possible ? Parce que le bénéfice a servi à acheter une machine, à rembourser un emprunt ou à financer des clients qui paient tard. Le **tableau de financement (TF)** répond à la question : **d'où vient l'argent de l'année et à quoi a-t-il servi ?**

> Le **tableau de financement** est l'état de synthèse qui met en évidence l'évolution financière de l'entreprise au cours de l'exercice, en décrivant les **ressources** dont elle a disposé et les **emplois** qu'elle en a faits.

Il figure au programme de la filière Sciences de Gestion Comptable, dans la partie « Présentation des états de synthèse ». Aucun des 13 sujets nationaux SGC de 2018 à 2024 que nous avons relus ne demande de le présenter. Il tombe en revanche dans les contrôles continus, et il aide à comprendre le fonds de roulement, qui revient souvent au national.

Le TF comprend deux tableaux : la **synthèse des masses du bilan** et le **tableau des emplois et des ressources**. On les établit à partir de deux bilans successifs, du CPC et des tableaux de l'ETIC.

## I. La synthèse des masses du bilan

### 1. Les sept lignes

On travaille sur les montants **nets** du bilan comptable, sans aucun retraitement.

| Ligne | Calcul | Signification |
|---|---|---|
| 1. Financement permanent | Classe 1 | Ressources stables |
| 2. Moins actif immobilisé | Classe 2 (net) | Emplois stables |
| **3. Fonds de roulement fonctionnel (A)** | 1 − 2 | Ressources stables disponibles pour financer l'exploitation |
| 4. Actif circulant | Classe 3 (net) | Stocks, créances, TVP |
| 5. Moins passif circulant | Classe 4 | Dettes d'exploitation |
| **6. Besoin de financement global (B)** | 4 − 5 | Argent immobilisé par l'exploitation |
| **7. Trésorerie nette (A − B)** | Trésorerie actif − trésorerie passif | Argent réellement disponible |

$$FRF - BFG = TN$$

Cette égalité est toujours vraie : c'est l'équilibre du bilan écrit autrement. Elle sert de contrôle.

### 2. L'exemple de SOTRAMEK

On reprend le bilan au 31/12/2025 présenté dans le chapitre sur le CPC et le bilan.

- Financement permanent $= 1\,100\,000 + 320\,000 + 30\,000 = 1\,450\,000$ DH.
- Actif immobilisé net $= 12\,000 + 1\,020\,000 + 75\,000 = 1\,107\,000$ DH.
- Actif circulant net $= 250\,000 + 295\,000 + 38\,000 = 583\,000$ DH.
- Passif circulant $= 322\,000 + 8\,000 = 330\,000$ DH.
- Trésorerie : actif 110 000, passif 20 000.

Les colonnes « Emplois » et « Ressources » reçoivent la **variation** de chaque masse entre les deux exercices.

| Masses | 2025 (a) | 2024 (b) | Emplois | Ressources |
|---|---|---|---|---|
| 1. Financement permanent | 1 450 000 | 1 183 000 | | 267 000 |
| 2. Moins actif immobilisé | 1 107 000 | 940 000 | 167 000 | |
| **3. Fonds de roulement fonctionnel (A)** | **343 000** | **243 000** | | **100 000** |
| 4. Actif circulant | 583 000 | 500 000 | 83 000 | |
| 5. Moins passif circulant | 330 000 | 312 000 | | 18 000 |
| **6. Besoin de financement global (B)** | **253 000** | **188 000** | **65 000** | |
| **7. Trésorerie nette (A − B)** | **90 000** | **55 000** | **35 000** | |

### 3. Emploi ou ressource ?

| Variation | Nature | Pourquoi ? |
|---|---|---|
| Hausse du financement permanent | Ressource | L'entreprise a reçu ou gardé de l'argent |
| Hausse de l'actif immobilisé | Emploi | Elle a investi |
| Hausse de l'actif circulant | Emploi | Plus de stocks ou de crédits clients à financer |
| Hausse du passif circulant | Ressource | Les fournisseurs attendent plus longtemps |
| Hausse de la trésorerie nette | **Emploi** | L'argent est gardé en banque |

Pour une **baisse**, tout s'inverse. La trésorerie surprend souvent : une hausse est un *emploi*, parce que laisser de l'argent sur le compte est une façon de l'utiliser.

## II. Le tableau des emplois et des ressources

Le premier tableau dit de combien le fonds de roulement a augmenté (100 000 DH). Le second explique **pourquoi**, avec des flux.

### 1. Les ressources stables

**a) L'autofinancement.** C'est la ressource que l'entreprise crée elle-même.

$$\text{Autofinancement} = CAF - \text{Distributions de bénéfices}$$

La capacité d'autofinancement se calcule par la méthode additive :

$$CAF = RN + \text{dotations} - \text{reprises} - \text{produits de cession} + VNA$$

On ne prend que les dotations et les reprises **durables** : on exclut celles qui concernent l'actif circulant, le passif circulant et la trésorerie.

Données de SOTRAMEK pour 2025 : résultat net 208 000 ; dotations d'exploitation 136 000, dont 30 000 sur stocks et clients ; dotations financières de 2 000 sur titres de participation ; reprises d'exploitation de 14 000, toutes sur stocks et clients ; produit de cession 95 000 ; VNA 70 000 ; dividendes payés en 2025 : 91 000.

| Élément | Montant |
|---|---|
| Résultat net | 208 000 |
| + Dotations d'exploitation durables (136 000 − 30 000) | 106 000 |
| + Dotations financières durables | 2 000 |
| − Reprises durables | 0 |
| − Produit de cession des immobilisations | − 95 000 |
| + VNA des immobilisations cédées | 70 000 |
| **= Capacité d'autofinancement** | **291 000** |
| − Distributions de bénéfices | − 91 000 |
| **= Autofinancement** | **200 000** |

Attention aux dividendes : ce sont ceux **payés en 2025**, donc prélevés sur le bénéfice de 2024.

**b) Les cessions et réductions d'immobilisations** : le **prix** de cession (95 000 DH), qui est l'argent encaissé, et non la VNA.

**c) L'augmentation des capitaux propres** : apports nouveaux des associés, ici 100 000 DH en numéraire. Une augmentation de capital par incorporation de réserves n'apporte pas d'argent : elle ne figure pas dans le tableau.

**d) L'augmentation des dettes de financement** : nouvel emprunt de 120 000 DH.

### 2. Les emplois stables

- **Acquisitions et augmentations d'immobilisations** : 329 000 DH, en valeur d'entrée, lues dans le tableau des immobilisations de l'ETIC.
- **Remboursement des capitaux propres** : retraits des associés, ici néant.
- **Remboursement des dettes de financement** : 80 000 DH de capital (les intérêts sont déjà dans les charges, donc dans la CAF).
- **Emplois en non-valeurs** : frais préliminaires et charges à répartir engagés dans l'année, ici 6 000 DH.

### 3. Le tableau complet

| | Emplois | Ressources |
|---|---|---|
| **I. Ressources stables** | | |
| Autofinancement (A) | | 200 000 |
| Cessions et réductions d'immobilisations (B) | | 95 000 |
| Augmentation des capitaux propres (C) | | 100 000 |
| Augmentation des dettes de financement (D) | | 120 000 |
| **Total I** | | **515 000** |
| **II. Emplois stables** | | |
| Acquisitions d'immobilisations (E) | 329 000 | |
| Remboursement des capitaux propres (F) | – | |
| Remboursement des dettes de financement (G) | 80 000 | |
| Emplois en non-valeurs (H) | 6 000 | |
| **Total II** | **415 000** | |
| **III. Variation du besoin de financement global** | 65 000 | |
| **IV. Variation de la trésorerie** | 35 000 | |
| **Total général** | **515 000** | **515 000** |

**Contrôle essentiel** : ressources stables − emplois stables $= 515\,000 - 415\,000 = 100\,000$ DH. C'est exactement la variation du fonds de roulement trouvée dans le premier tableau.

## III. Commenter le tableau

Un bon commentaire suit trois questions.

1. **L'investissement est-il bien financé ?** Les emplois stables (415 000 DH) sont entièrement couverts par des ressources stables (515 000 DH). L'autofinancement à lui seul paie 61 % des acquisitions ($200\,000 / 329\,000$).
2. **L'exploitation demande-t-elle plus d'argent ?** Oui : le besoin de financement global augmente de 65 000 DH, surtout à cause des stocks et des créances.
3. **Que devient la trésorerie ?** Elle s'améliore de 35 000 DH et atteint 90 000 DH. La situation est saine.

Si, au contraire, les ressources stables ne couvraient pas les emplois stables, l'entreprise financerait ses machines avec du découvert bancaire. C'est la situation la plus dangereuse : la banque peut réclamer son argent avant que la machine ait rapporté quoi que ce soit.

## IV. Relier le tableau aux autres documents

Aucun chiffre du tableau de financement n'est inventé : chacun vient d'un document déjà établi. Savoir où chercher fait gagner beaucoup de temps.

| Ligne du tableau | Où trouver le montant ? |
|---|---|
| Résultat net, dotations, reprises | Compte de produits et charges |
| Acquisitions d'immobilisations | Tableau des immobilisations de l'ETIC |
| Prix de cession, VNA | Tableau des plus ou moins-values de l'ETIC |
| Nouveaux emprunts, remboursements | Compte 14 des deux bilans et contrat de prêt |
| Dividendes payés | Décision de l'assemblée générale |

### La preuve par les deux masses stables

Pour SOTRAMEK, on peut refaire le chemin d'un bilan à l'autre.

**Le financement permanent** : il était de 1 183 000 DH. On ajoute le résultat (208 000), les apports (100 000), l'emprunt (120 000) et la nouvelle provision durable pour risques (10 000). On enlève les dividendes (91 000) et les remboursements (80 000). On retrouve 1 450 000 DH.

**L'actif immobilisé net** : il était de 940 000 DH. On ajoute les acquisitions (329 000) et les non-valeurs (6 000). On enlève la VNA du bien cédé (70 000), les amortissements (96 000) et la dépréciation des titres (2 000). On retrouve 1 107 000 DH.

Cet exercice montre pourquoi les dotations n'apparaissent pas comme des emplois : elles diminuent l'actif sans faire sortir un seul dirham.

## V. Trois profils d'entreprise

| Profil | FRF | BFG | Trésorerie | Lecture |
|---|---|---|---|---|
| Équilibré | 343 000 | 253 000 | + 90 000 | Les ressources stables couvrent l'exploitation |
| Fragile | 120 000 | 200 000 | − 80 000 | La banque finance une partie des stocks et des clients |
| Grande surface | 50 000 | − 300 000 | + 350 000 | Les clients paient avant que les fournisseurs soient réglés |

Le troisième profil surprend les élèves. Un supermarché encaisse ses ventes le jour même et paie ses fournisseurs plus tard : son besoin de financement est **négatif**, c'est donc une ressource. Un fonds de roulement faible n'y est pas inquiétant.

À l'inverse, une entreprise de travaux publics attend souvent des mois avant d'être payée. Il lui faut un fonds de roulement important, même si elle est rentable. On ne juge donc jamais un FRF tout seul : on le compare au besoin qu'il doit couvrir.
`,
    exercices: md`
### Exercice 1 — Emploi ou ressource ?

Classez chaque opération de l'exercice (emploi, ressource, ou absente du tableau) : achat d'un camion ; nouvel emprunt bancaire ; dividendes payés ; remboursement d'un emprunt ; vente d'un terrain ; hausse des stocks ; incorporation de réserves au capital ; hausse des dettes fournisseurs.

<details><summary>Voir le corrigé</summary>

| Opération | Classement |
|---|---|
| Achat d'un camion | Emploi stable |
| Nouvel emprunt | Ressource stable |
| Dividendes payés | Diminuent l'autofinancement (déduits de la CAF) |
| Remboursement d'un emprunt | Emploi stable |
| Vente d'un terrain | Ressource stable, pour le prix de cession |
| Hausse des stocks | Emploi (augmente le BFG) |
| Incorporation de réserves | Absente : aucun flux d'argent |
| Hausse des dettes fournisseurs | Ressource (diminue le BFG) |

</details>

### Exercice 2 — La synthèse des masses

Société MÉTAL-ORIENTAL (Oujda), montants nets en DH.

| Masses | 2025 | 2024 |
|---|---|---|
| Financement permanent | 2 340 000 | 2 100 000 |
| Actif immobilisé | 1 980 000 | 1 650 000 |
| Actif circulant | 870 000 | 760 000 |
| Passif circulant | 540 000 | 420 000 |

1. Calculez FRF, BFG et trésorerie nette pour les deux années.
2. Présentez les variations en emplois et ressources.

<details><summary>Voir le corrigé</summary>

| Masses | 2025 | 2024 | Emplois | Ressources |
|---|---|---|---|---|
| Financement permanent | 2 340 000 | 2 100 000 | | 240 000 |
| Actif immobilisé | 1 980 000 | 1 650 000 | 330 000 | |
| **FRF** | **360 000** | **450 000** | **90 000** | |
| Actif circulant | 870 000 | 760 000 | 110 000 | |
| Passif circulant | 540 000 | 420 000 | | 120 000 |
| **BFG** | **330 000** | **340 000** | | **10 000** |
| **Trésorerie nette** | **30 000** | **110 000** | | **80 000** |

La trésorerie baisse de 80 000 DH : c'est une **ressource**, car l'entreprise a puisé dans son compte. **Contrôle** : emploi 90 000 = ressources 10 000 + 80 000.

</details>

### Exercice 3 — Calculer la CAF et l'autofinancement

Société HUILES DU ZERHOUN, exercice 2025 : résultat net 142 000 ; dotations d'exploitation 118 000, dont 21 000 sur créances clients ; dotations financières 9 000, dont 5 000 sur TVP ; reprises non courantes 12 000 sur un terrain ; produit de cession 64 000 ; VNA des biens cédés 71 000 ; dividendes payés en 2025 : 60 000.

<details><summary>Voir le corrigé</summary>

- Dotations d'exploitation durables : $118\,000 - 21\,000 = 97\,000$.
- Dotations financières durables : $9\,000 - 5\,000 = 4\,000$ (les TVP sont de l'actif circulant).
- Reprise sur terrain : durable, donc retenue : 12 000.

$$CAF = 142\,000 + 97\,000 + 4\,000 - 12\,000 - 64\,000 + 71\,000 = 238\,000 \text{ DH}$$

$$\text{Autofinancement} = 238\,000 - 60\,000 = 178\,000 \text{ DH}$$

L'entreprise peut consacrer 178 000 DH à ses investissements ou au remboursement de ses dettes sans demander d'argent à l'extérieur.

</details>

### Exercice 4 — Retrouver un emprunt

Au passif de la société DRÂA-DATTES (Zagora), les dettes de financement sont passées de 450 000 DH (2024) à 520 000 DH (2025). Pendant 2025, l'entreprise a remboursé 110 000 DH de capital et payé 31 500 DH d'intérêts.

1. Calculez le montant du nouvel emprunt.
2. Quels montants figurent dans le tableau des emplois et ressources ?

<details><summary>Voir le corrigé</summary>

1. Dettes fin = dettes début + nouvel emprunt − remboursement. Donc nouvel emprunt $= 520\,000 - 450\,000 + 110\,000 = 180\,000$ DH.
2. **Ressource** : augmentation des dettes de financement, 180 000 DH. **Emploi** : remboursement des dettes de financement, 110 000 DH. Les intérêts (31 500 DH) n'apparaissent pas : ce sont des charges, déjà déduites du résultat et donc de la CAF.

</details>

### Exercice 5 — Retrouver les acquisitions

Le matériel brut de la société PLASTI-NADOR passe de 1 250 000 DH à 1 430 000 DH. Elle a cédé en cours d'année, pour 85 000 DH, une machine achetée 210 000 DH et amortie pour 147 000 DH.

1. Retrouvez le montant des acquisitions.
2. Donnez les lignes du tableau des emplois et ressources concernées par ces opérations.
3. Quel est l'effet de la cession sur la CAF ?

<details><summary>Voir le corrigé</summary>

1. $1\,250\,000 + \text{acquisitions} - 210\,000 = 1\,430\,000$, d'où acquisitions $= 390\,000$ DH.
2. Emploi stable : acquisitions 390 000. Ressource stable : cessions 85 000.
3. VNA $= 210\,000 - 147\,000 = 63\,000$ ; plus-value $= 22\,000$ DH. Elle est comprise dans le résultat net, mais la CAF l'élimine ($-85\,000 + 63\,000 = -22\,000$). Sans cette correction, la plus-value serait comptée deux fois : dans l'autofinancement et dans la ligne « Cessions ».

</details>

### Exercice 6 — Cas de synthèse : le tableau complet

Société VERRE-MARRAKECH, exercice 2025. Synthèse des masses : FRF 2024 : 310 000 ; FRF 2025 : 275 000 ; BFG 2024 : 240 000 ; BFG 2025 : 268 000. Informations : CAF 325 000 ; dividendes payés 85 000 ; cession d'un véhicule pour 60 000 ; nouvel emprunt 200 000 ; acquisitions d'immobilisations 430 000 ; remboursement d'emprunts : à déterminer ; frais préliminaires engagés 15 000 ; aucune opération sur le capital.

1. Calculez la variation du FRF, du BFG et de la trésorerie nette.
2. Retrouvez le montant des remboursements d'emprunts.
3. Présentez le tableau des emplois et ressources et commentez.

<details><summary>Voir le corrigé</summary>

1. $\Delta FRF = 275\,000 - 310\,000 = -35\,000$ (emploi). $\Delta BFG = 268\,000 - 240\,000 = +28\,000$ (emploi). Trésorerie nette : $70\,000$ en 2024 et $7\,000$ en 2025, soit $-63\,000$ (ressource). Contrôle : $35\,000 + 28\,000 = 63\,000$.

2. Ressources stables : $(325\,000 - 85\,000) + 60\,000 + 200\,000 = 500\,000$. Emplois stables = ressources stables − $\Delta FRF$ = $500\,000 + 35\,000 = 535\,000$. Remboursements $= 535\,000 - 430\,000 - 15\,000 = 90\,000$ DH.

3. Tableau :

| | Emplois | Ressources |
|---|---|---|
| Autofinancement | | 240 000 |
| Cessions d'immobilisations | | 60 000 |
| Augmentation des dettes de financement | | 200 000 |
| **Total ressources stables** | | **500 000** |
| Acquisitions d'immobilisations | 430 000 | |
| Remboursement des dettes de financement | 90 000 | |
| Emplois en non-valeurs | 15 000 | |
| **Total emplois stables** | **535 000** | |
| Variation du BFG | 28 000 | |
| Variation de la trésorerie | | 63 000 |
| **Total général** | **563 000** | **563 000** |

**Commentaire** : l'entreprise a investi fortement, mais ses ressources stables n'ont pas suffi. Le FRF recule de 35 000 DH alors que l'exploitation réclame 28 000 DH de plus. La trésorerie a servi de tampon et tombe à 7 000 DH : l'entreprise doit limiter ses dividendes, emprunter à long terme ou réduire ses stocks et ses délais clients.

</details>
`,
    resume: md`
## L'essentiel — Le tableau de financement

- **But** : montrer d'où viennent les ressources de l'exercice et à quoi elles ont servi.
- **Deux tableaux** : synthèse des masses du bilan ; tableau des emplois et des ressources.
- **FRF** = financement permanent − actif immobilisé (montants nets comptables).
- **BFG** = actif circulant − passif circulant ; **trésorerie nette** = FRF − BFG.
- Hausse d'un actif = **emploi** ; hausse d'un passif = **ressource** ; hausse de la trésorerie = **emploi**.
- **CAF** = résultat net + dotations durables − reprises durables − produits de cession + VNA.
- **Autofinancement** = CAF − dividendes payés dans l'exercice.
- **Ressources stables** : autofinancement, prix des cessions, apports, nouveaux emprunts.
- **Emplois stables** : acquisitions, remboursements de capitaux propres et de dettes, non-valeurs.
- **Contrôle** : ressources stables − emplois stables = variation du FRF.
- Les **intérêts** et l'**incorporation de réserves** n'apparaissent pas dans le tableau.
`,
    qcm: [
      { q: "Le tableau de financement décrit :", choix: ["La formation du résultat", "Les ressources de l'exercice et leurs emplois", "Le patrimoine à une date donnée", "Le calcul de l'impôt"], bonne: 1, explication: "Il explique l'évolution financière entre deux bilans." },
      { q: "Le fonds de roulement fonctionnel est égal à :", choix: ["Actif circulant − passif circulant", "Trésorerie actif − trésorerie passif", "Financement permanent − actif immobilisé", "Capitaux propres − dettes"], bonne: 2, explication: "Ressources stables moins emplois stables." },
      { q: "FRF = 180 000 et BFG = 210 000. La trésorerie nette est :", choix: ["+ 30 000", "− 30 000", "+ 390 000", "0"], bonne: 1, explication: "180 000 − 210 000 = − 30 000 : l'entreprise utilise des crédits de trésorerie." },
      { q: "Une hausse du passif circulant est :", choix: ["Un emploi", "Une ressource", "Neutre", "Une charge"], bonne: 1, explication: "L'entreprise bénéficie de plus de crédit de la part de ses fournisseurs." },
      { q: "Une augmentation de la trésorerie nette se place en :", choix: ["Emplois", "Ressources", "Produits", "Dettes"], bonne: 0, explication: "Garder l'argent en banque est une façon de l'utiliser." },
      { q: "L'autofinancement se calcule par :", choix: ["CAF + dividendes", "Résultat net − IS", "CAF − dividendes payés", "CAF − remboursements d'emprunts"], bonne: 2, explication: "C'est ce qui reste à l'entreprise après la rémunération des associés." },
      { q: "Quelle dotation est exclue du calcul de la CAF ?", choix: ["Amortissement d'une machine", "Provision sur créances clients", "Provision durable pour risques", "Amortissement des frais préliminaires"], bonne: 1, explication: "Elle concerne l'actif circulant : elle n'est pas durable." },
      { q: "Une machine de VNA 40 000 est vendue 55 000. La ressource inscrite est :", choix: ["40 000", "15 000", "95 000", "55 000"], bonne: 3, explication: "On inscrit le prix de cession, c'est-à-dire l'argent reçu." },
      { q: "Dettes de financement : 300 000 puis 340 000 ; remboursement de 50 000. Le nouvel emprunt est de :", choix: ["40 000", "90 000", "10 000", "50 000"], bonne: 1, explication: "340 000 − 300 000 + 50 000 = 90 000 DH." },
      { q: "Une augmentation de capital par incorporation de réserves :", choix: ["Est une ressource stable", "Est un emploi stable", "Augmente la trésorerie", "N'apparaît pas dans le tableau"], bonne: 3, explication: "Aucun argent n'entre dans l'entreprise." },
      { q: "Ressources stables 700 000, emplois stables 640 000. Le FRF :", choix: ["Augmente de 60 000", "Diminue de 60 000", "Vaut 60 000", "Ne change pas"], bonne: 0, explication: "La différence donne la variation du FRF, et non son niveau." },
      { q: "Le remboursement d'un emprunt inscrit dans le tableau comprend :", choix: ["Le capital et les intérêts", "Les intérêts seulement", "Le capital seulement", "L'annuité et la TVA"], bonne: 2, explication: "Les intérêts sont des charges, déjà prises en compte dans la CAF." },
    ],
  },
};
