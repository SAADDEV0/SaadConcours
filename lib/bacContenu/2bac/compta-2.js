// Comptabilité & Mathématiques financières — 2ème Bac (chapitres 8 à 12 : provisions, régularisations, IS).
// Règles et comptes : CGNC, cadre de référence et corrigés officiels du national. TVA à régulariser en 3458/4458.
const md = String.raw;

export default {
  "provisions-pour-depreciation-des-stocks": {
    cours: md`
## Introduction

ÉLECTRO RIF, à Tétouan, vend du petit électroménager. En décembre, le magasinier découvre deux problèmes : 200 ventilateurs d'un ancien modèle que plus personne ne demande, et un lot de radios dont les cartons ont pris l'eau. Ces articles ont coûté cher, mais ils se vendront à perte. Le stock compté vaut 310 000 DH au prix d'achat ; il ne rapportera pas 310 000 DH.

Le principe de prudence demande de le signaler dès maintenant, sans attendre la vente. C'est le rôle de la **provision pour dépréciation des stocks**. Au national, elle est presque toujours liée à la régularisation des stocks : une même question demande de constater le stock final, de provisionner ce stock et d'annuler la provision de l'an dernier.

> La **provision pour dépréciation des stocks** constate une perte de valeur probable sur des articles encore en magasin, lorsque leur valeur actuelle devient inférieure à leur coût d'entrée.

## I. Quand faut-il provisionner un stock ?

On compare, article par article, deux valeurs :

- la **valeur d'entrée** : coût d'achat ou coût de production ;
- la **valeur actuelle** : ce que l'article peut rapporter, c'est-à-dire son prix de vente probable diminué des frais restant à supporter.

| Situation | Décision |
|---|---|
| Valeur actuelle < valeur d'entrée | Provision égale à la différence |
| Valeur actuelle ≥ valeur d'entrée | Aucune écriture : on ne constate pas un gain probable |

Les causes les plus fréquentes sont la détérioration, la péremption, la mode, le progrès technique ou la baisse des prix du marché.

**Exemple.** ÉLECTRO RIF a payé 450 DH chacun de ses 200 ventilateurs. Elle pense les vendre 400 DH, avec 30 DH de frais de publicité et de livraison par article. La valeur actuelle est de 370 DH.

$$\text{Provision} = (450 - 370) \times 200 = 16\,000 \text{ DH}$$

Le sujet donne parfois directement un taux de dépréciation. Les radios ont coûté 42 000 DH et l'on estime la perte à 25 % : la provision est de 10 500 DH. La provision totale est donc de 26 500 DH.

## II. Les comptes à utiliser

| Stock | Compte de stock | Compte de provision |
|---|---|---|
| Marchandises | 3111 | **3911** P.P.D. des marchandises |
| Matières et fournitures | 312 | **3912** P.P.D. des matières et fournitures |
| Produits en cours | 313 | **3913** P.P.D. des produits en cours |
| Produits finis | 3151 | **3915** P.P.D. des produits finis |

La dotation est toujours portée au compte **6196** (dotations d'exploitation aux provisions pour dépréciation de l'actif circulant) et la reprise au compte **7196**. Il s'agit de charges et de produits **d'exploitation**.

Le lien entre les numéros est facile à retenir : on place 39 devant et l'on garde le chiffre du stock. 311 donne 3911, 315 donne 3915.

## III. La méthode : créer une provision, annuler l'ancienne

Pour les clients et les titres, on ajuste la provision par différence. Pour les stocks, le programme retient une autre méthode : **création et annulation**.

La raison est concrète. Les articles provisionnés l'an dernier ont été vendus, jetés ou remplacés. Le stock final est un **nouveau** stock. On supprime donc entièrement la provision du stock initial, et on constate une nouvelle provision pour le stock final.

| Étape | Débit | Crédit | Montant |
|---|---|---|---|
| Provision du stock final | 6196 | 391x | Provision de l'exercice |
| Annulation de la provision du stock initial | 391x | 7196 | Provision de l'exercice précédent, en totalité |

## IV. Un cas suivi : ÉLECTRO RIF au 31/12/2025

**Données.** Stock initial de marchandises : 240 000 DH, provisionné à 18 000 DH. Stock final : 310 000 DH, à provisionner pour 26 500 DH. L'annulation du stock initial a été passée en début d'exercice.

| Date | Comptes | Débit | Crédit |
|---|---|---|---|
| 31/12/2025 | 3111 Marchandises | 310 000 | |
| | 6114 Variation des stocks de marchandises | | 310 000 |
| | *Constatation du stock final* | | |
| 31/12/2025 | 6196 D.E. aux P.P.D. de l'actif circulant | 26 500 | |
| | 3911 P.P.D. des marchandises | | 26 500 |
| | *Constatation de la provision sur stock final* | | |
| 31/12/2025 | 3911 P.P.D. des marchandises | 18 000 | |
| | 7196 Reprises sur P.P.D. de l'actif circulant | | 18 000 |
| | *Annulation de la provision sur stock initial* | | |

**Le compte 3911 sous forme schématique**

| Débit | 3911 P.P.D. des marchandises | Crédit |
|---|---|---|
| | 01/01 solde à nouveau | 18 000 |
| 18 000 | 31/12 annulation de la provision du stock initial | |
| | 31/12 provision du stock final | 26 500 |
| | **Solde créditeur** | **26 500** |

**Effet sur le résultat.** La variation des stocks (+ 70 000 DH) augmente le résultat. La provision le réduit : − 26 500 + 18 000 = − 8 500 DH. L'effet total est de + 61 500 DH.

**Présentation au bilan**

| Actif | Brut | Amortissements et provisions | Net |
|---|---|---|---|
| Marchandises | 310 000 | 26 500 | 283 500 |

## V. Lire une provision dans les documents du sujet

- **Balance avant inventaire** : le solde créditeur du compte 3911 est la provision du **stock initial**. Il faut l'annuler.
- **Balance après inventaire** : le solde créditeur est la provision du **stock final**.
- **Extrait du bilan** : la colonne « Amortissements et provisions » donne la provision du stock final ; le brut donne le stock final.
- **Mouvements de l'inventaire** : un débit de 3911 est une reprise, un crédit est une dotation.
- **CPC** : la ligne des reprises d'exploitation contient l'annulation de l'ancienne provision.

**Exemple.** On lit dans une balance après inventaire : 3915 créditeur de 34 000 DH ; et dans le journal une reprise de 21 000 DH. La provision de l'an dernier était de 21 000 DH et celle de cette année est de 34 000 DH. La dotation de l'exercice est de 34 000 DH, et non de 13 000 DH.

## VI. Annulation ou ajustement : le résultat change-t-il ?

Non. Comparons les deux façons de faire pour ÉLECTRO RIF.

| Méthode | Dotation | Reprise | Effet net |
|---|---|---|---|
| Création et annulation | 26 500 | 18 000 | − 8 500 |
| Ajustement | 8 500 | – | − 8 500 |

L'effet sur le résultat est identique, mais la première méthode est celle du programme et du corrigé officiel. Elle donne aussi une information plus claire dans le CPC. Utilisez-la toujours pour les stocks.

## VII. Les erreurs à éviter

- **Créditer directement le compte de stock** de la perte probable. Le stock reste au brut ; la perte va en 39.
- **Passer seulement la différence** entre les deux provisions.
- **Annuler l'ancienne provision pour le montant de la nouvelle.** L'annulation porte sur la totalité de l'ancienne.
- **Confondre 3911 et 3942.** Le premier concerne les marchandises, le second les clients ; les deux utilisent pourtant 6196 et 7196.
- **Compter une plus-value.** Un article dont le prix monte reste à son coût d'entrée.
- **Oublier l'annulation quand le nouveau stock n'est pas déprécié.** L'ancienne provision doit quand même disparaître.

## VIII. La méthode à l'examen

1. Relevez quatre montants : stock initial, provision du stock initial, stock final, provision du stock final.
2. Vérifiez ce qui est déjà enregistré : l'annulation du stock initial l'est presque toujours.
3. Écrivez les trois écritures dans l'ordre : stock final, provision du stock final, annulation de l'ancienne provision.
4. Si l'on vous demande la variation des stocks, calculez-la avec les valeurs **brutes**.
5. Contrôlez : le solde du compte 391 est égal à la seule provision du stock final.

## IX. Trois questions que posent les élèves

**Et si l'article déprécié est jeté pendant l'année ?** Il ne figure plus dans le stock final. Sa disparition se voit dans la variation des stocks, et l'annulation de la provision compense la perte déjà constatée.

**Peut-on provisionner tout le stock par sécurité ?** Non. La provision doit reposer sur une perte probable, estimée article par article et justifiée. Une provision de confort fausserait le résultat et serait refusée par l'administration fiscale.

**Les achats revendus tiennent-ils compte de la provision ?** Non. Achats revendus et variation des stocks se calculent avec les valeurs brutes. La provision apparaît plus bas dans le CPC, dans les dotations d'exploitation.

## Cas guidé — Une usine avec deux stocks

La BISCUITERIE DU LOUKKOS communique au 31/12/2025 les informations suivantes. Les stocks initiaux ont été annulés en début d'exercice.

| Stock | Stock initial | Provision 2024 | Stock final | Information |
|---|---|---|---|---|
| Matières premières | 88 000 | 4 400 | 96 000 | Dépréciation estimée à 5 % |
| Produits finis | 134 000 | – | 150 000 | 1 000 boîtes démodées |

Les 1 000 boîtes ont un coût de production de 24 DH. On pense les vendre 21 DH, avec 2 DH de frais par boîte.

**Étape 1 : les provisions nécessaires.**

- Matières : 96 000 × 5 % = 4 800 DH.
- Produits finis : valeur actuelle 21 − 2 = 19 DH ; perte unitaire 5 DH ; provision 1 000 × 5 = 5 000 DH.

**Étape 2 : les écritures de provision.**

| Date | Comptes | Débit | Crédit |
|---|---|---|---|
| 31/12/2025 | 6196 D.E. aux P.P.D. de l'actif circulant | 9 800 | |
| | 3912 P.P.D. des matières et fournitures | | 4 800 |
| | 3915 P.P.D. des produits finis | | 5 000 |
| | *Provisions sur stocks finaux* | | |
| 31/12/2025 | 3912 P.P.D. des matières et fournitures | 4 400 | |
| | 7196 Reprises sur P.P.D. de l'actif circulant | | 4 400 |
| | *Annulation de la provision sur stock initial* | | |

**Étape 3 : l'effet sur le résultat.** Les deux stocks ont augmenté : + 8 000 DH pour les matières et + 16 000 DH pour les produits finis, soit + 24 000 DH. Les provisions pèsent − 9 800 + 4 400 = − 5 400 DH. L'effet total est de + 18 600 DH.

Notez que les produits finis n'avaient pas de provision en 2024 : il n'y a donc rien à annuler pour eux. Regrouper les dotations sur une seule ligne 6196 est permis, à condition de garder une ligne de crédit par type de stock.
`,
    exercices: md`
### Exercice 1 — Évaluer la dépréciation

La boutique CUIR DE FÈS détient au 31/12/2025 trois lots.

| Lot | Quantité | Coût unitaire | Prix de vente probable | Frais de vente unitaires |
|---|---|---|---|---|
| Sacs | 120 | 300 | 420 | 20 |
| Ceintures | 250 | 80 | 70 | 6 |
| Vestes | 40 | 900 | 800 | 50 |

Calculez la provision nécessaire.

<details><summary>Voir le corrigé</summary>

| Lot | Valeur actuelle | Comparaison | Provision |
|---|---|---|---|
| Sacs | 400 | Supérieure au coût | 0 |
| Ceintures | 64 | Perte de 16 par article | 16 × 250 = 4 000 |
| Vestes | 750 | Perte de 150 par article | 150 × 40 = 6 000 |

Provision totale : **10 000 DH**. Le gain probable sur les sacs n'est ni enregistré ni déduit.

</details>

### Exercice 2 — Trois écritures à partir de quatre montants

La société CONSERVES DU DOUKKALA communique pour ses produits finis : stock initial 215 000 DH, provision 12 400 DH ; stock final 187 000 DH, provision 15 900 DH. Le stock initial a été annulé en début d'exercice.

1. Passez les écritures au 31/12/2025.
2. Calculez la variation des stocks et donnez sa signification.

<details><summary>Voir le corrigé</summary>

1. Écritures :

| Date | Comptes | Débit | Crédit |
|---|---|---|---|
| 31/12/2025 | 3151 Produits finis | 187 000 | |
| | 71321 Variation des stocks de produits finis | | 187 000 |
| | *Constatation du stock final* | | |
| 31/12/2025 | 6196 D.E. aux P.P.D. de l'actif circulant | 15 900 | |
| | 3915 P.P.D. des produits finis | | 15 900 |
| | *Provision sur stock final* | | |
| 31/12/2025 | 3915 P.P.D. des produits finis | 12 400 | |
| | 7196 Reprises sur P.P.D. de l'actif circulant | | 12 400 |
| | *Annulation de la provision sur stock initial* | | |

2. 187 000 − 215 000 = **− 28 000 DH**. Il s'agit d'un **déstockage**.

</details>

### Exercice 3 — Partir d'un extrait de balance

Extrait de la balance avant inventaire au 31/12/2025 de la société MODA CASA :

| N° | Intitulé | Débiteur | Créditeur |
|---|---|---|---|
| 3911 | P.P.D. des marchandises | | 22 400 |
| 6114 | Variation des stocks de marchandises | 315 000 | |

Le stock compté au 31/12/2025 est de 342 000 DH, déprécié à 8 %.

1. Que représentent les montants 22 400 et 315 000 ?
2. Calculez la provision de 2025 et passez les écritures.

<details><summary>Voir le corrigé</summary>

1. 22 400 DH est la provision du stock initial ; 315 000 DH est le stock initial.
2. Provision : 342 000 × 8 % = **27 360 DH**.

| Date | Comptes | Débit | Crédit |
|---|---|---|---|
| 31/12/2025 | 3111 Marchandises | 342 000 | |
| | 6114 Variation des stocks de marchandises | | 342 000 |
| | *Constatation du stock final* | | |
| 31/12/2025 | 6196 D.E. aux P.P.D. de l'actif circulant | 27 360 | |
| | 3911 P.P.D. des marchandises | | 27 360 |
| | *Provision sur stock final* | | |
| 31/12/2025 | 3911 P.P.D. des marchandises | 22 400 | |
| | 7196 Reprises sur P.P.D. de l'actif circulant | | 22 400 |
| | *Annulation de la provision sur stock initial* | | |

</details>

### Exercice 4 — Partir d'un extrait de bilan

L'extrait du bilan au 31/12/2025 de la société MARBRES D'OULMÈS indique : produits finis, brut 480 000 DH, net 451 200 DH. Le compte 7196 contient une reprise de 33 000 DH relative à ces produits.

1. Calculez la provision au 31/12/2025.
2. Quelle était la provision au 31/12/2024 ?
3. Quel est l'effet net des provisions sur le résultat de 2025 ?

<details><summary>Voir le corrigé</summary>

1. 480 000 − 451 200 = **28 800 DH**.
2. La reprise annule en totalité l'ancienne provision : **33 000 DH**.
3. − 28 800 + 33 000 = **+ 4 200 DH**.

</details>

### Exercice 5 — Compte schématique

Présentez sous forme schématique le compte 3912 P.P.D. des matières et fournitures au 31/12/2025, sachant que la provision du stock initial était de 9 600 DH et que celle du stock final est de 7 250 DH.

<details><summary>Voir le corrigé</summary>

| Débit | 3912 P.P.D. des matières et fournitures | Crédit |
|---|---|---|
| | 01/01 solde à nouveau | 9 600 |
| 9 600 | 31/12 annulation, provision du stock initial | |
| | 31/12 provision du stock final | 7 250 |
| | **Solde créditeur** | **7 250** |

</details>

### Exercice 6 — Stock final sain

La société ÉPICES DE TALIOUINE avait provisionné son stock initial de marchandises (64 000 DH) pour 5 200 DH. Au 31/12/2025, le stock final de 71 000 DH ne présente aucune dépréciation. Un stagiaire conclut : « Il n'y a rien à passer pour les provisions. »

Corrigez-le et passez les écritures nécessaires.

<details><summary>Voir le corrigé</summary>

Le stagiaire a tort : l'ancienne provision concerne un stock qui n'existe plus. Elle doit être annulée.

| Date | Comptes | Débit | Crédit |
|---|---|---|---|
| 31/12/2025 | 3111 Marchandises | 71 000 | |
| | 6114 Variation des stocks de marchandises | | 71 000 |
| | *Constatation du stock final* | | |
| 31/12/2025 | 3911 P.P.D. des marchandises | 5 200 | |
| | 7196 Reprises sur P.P.D. de l'actif circulant | | 5 200 |
| | *Annulation de la provision sur stock initial* | | |

Au bilan, le stock apparaît pour 71 000 DH, brut et net.

</details>
`,
    resume: md`
## L'essentiel — La dépréciation des stocks

- On provisionne un stock quand sa **valeur actuelle** est inférieure à sa valeur d'entrée.
- Valeur actuelle = prix de vente probable − frais restant à supporter.
- Comptes : **3911** marchandises, **3912** matières, **3913** en cours, **3915** produits finis.
- Dotation : **6196 / 391x**. Reprise : **391x / 7196**.
- Méthode du programme : on **crée** la provision du stock final et on **annule en totalité** celle du stock initial.
- On ne passe jamais la seule différence entre les deux provisions.
- Avant inventaire, le solde de 391x est la provision du stock initial ; après inventaire, celle du stock final.
- Le stock reste au bilan à sa valeur **brute** ; la provision figure dans la colonne voisine.
- La variation des stocks et les achats revendus se calculent sur les valeurs brutes.
- Même sans dépréciation du stock final, l'ancienne provision est annulée.
- Un gain probable sur un article ne compense pas la perte sur un autre.
`,
    qcm: [
      { q: "Un article coûte 200 DH ; prix de vente probable 190 DH, frais de vente 15 DH. La dépréciation unitaire est :", choix: ["10 DH", "15 DH", "25 DH", "5 DH"], bonne: 2, explication: "Valeur actuelle 190 − 15 = 175 ; 200 − 175 = 25." },
      { q: "La provision sur un stock de produits finis est créditée au compte :", choix: ["3915", "3911", "3942", "3151"], bonne: 0, explication: "3915 P.P.D. des produits finis." },
      { q: "La provision du stock initial est de 8 000 DH, celle du stock final de 11 000 DH. La dotation est de :", choix: ["3 000 DH", "8 000 DH", "19 000 DH", "11 000 DH"], bonne: 3, explication: "On constate en entier la nouvelle provision, et on annule l'ancienne à part." },
      { q: "L'annulation de la provision du stock initial s'écrit :", choix: ["6196 au débit, 3911 au crédit", "3911 au débit, 7196 au crédit", "3911 au débit, 3111 au crédit", "7196 au débit, 3911 au crédit"], bonne: 1, explication: "La provision disparaît du bilan et la reprise est un produit." },
      { q: "Pourquoi annule-t-on toute l'ancienne provision ?", choix: ["Parce que la loi interdit deux provisions", "Pour réduire l'impôt", "Parce que le stock initial n'existe plus", "Pour équilibrer la balance"], bonne: 2, explication: "Le stock final est un nouveau stock, évalué pour lui-même." },
      { q: "Balance avant inventaire : 3911 créditeur de 14 000 DH. Ce montant est :", choix: ["La provision du stock initial", "La provision du stock final", "La dotation de l'exercice", "Une reprise"], bonne: 0, explication: "Aucune écriture d'inventaire n'a encore été passée." },
      { q: "Bilan : marchandises brut 150 000, net 138 000. La provision est de :", choix: ["138 000", "288 000", "6 000", "12 000"], bonne: 3, explication: "150 000 − 138 000 = 12 000." },
      { q: "La dotation pour dépréciation des stocks est une charge :", choix: ["Financière", "D'exploitation", "Non courante", "D'impôt"], bonne: 1, explication: "Le compte 6196 fait partie des charges d'exploitation." },
      { q: "La variation des stocks se calcule :", choix: ["Avec les valeurs nettes", "Avec les provisions", "Avec les valeurs brutes", "Avec les prix de vente"], bonne: 2, explication: "Stock final brut − stock initial brut." },
      { q: "Provision initiale 9 000, provision finale 6 500. L'effet net sur le résultat est :", choix: ["+2 500", "−2 500", "−6 500", "+9 000"], bonne: 0, explication: "Reprise 9 000 − dotation 6 500 = +2 500." },
      { q: "Le stock final n'est pas déprécié, mais le stock initial était provisionné. Il faut :", choix: ["Ne rien faire", "Garder la provision par prudence", "Doter une provision nulle", "Reprendre toute l'ancienne provision"], bonne: 3, explication: "La provision ancienne est sans objet." },
      { q: "Au 31/12, le prix de marché d'un article dépasse son coût. On enregistre :", choix: ["Un produit", "Aucune écriture", "Une reprise", "Une hausse du stock"], bonne: 1, explication: "La prudence interdit de compter un gain non réalisé." },
    ],
  },

  "provisions-pour-risques-et-charges": {
    cours: md`
## Introduction

TRANSPORTS BOUREGREG, à Salé, a licencié un chauffeur en octobre. Il réclame des indemnités devant le tribunal. L'avocat est pessimiste : l'entreprise perdra sans doute, et devra payer environ 45 000 DH, mais le jugement ne viendra pas avant 2027. En parallèle, la direction sait que le toit du garage devra être refait dans trois ans, pour 480 000 DH.

Aucun de ces montants n'est une dette certaine. Aucun ne concerne non plus un bien de l'actif. Pourtant, ne rien écrire reviendrait à présenter un résultat trop flatteur. La réponse comptable est la **provision pour risques et charges**.

> Une **provision pour risques et charges** constate une perte ou une charge **probable**, nettement précisée quant à son objet, mais dont le montant ou l'échéance reste incertain. Elle s'inscrit au **passif** du bilan.

## I. La différence avec les autres provisions

| | Provision pour dépréciation | Provision pour risques et charges |
|---|---|---|
| Ce qu'elle constate | La baisse de valeur d'un actif | Une perte ou une dépense à venir |
| Exemples | Client douteux, stock abîmé, titre en baisse | Procès, amende, garantie, grosse réparation |
| Place au bilan | En déduction de l'actif (29 ou 39) | Au passif (15 ou 45) |

Trois conditions doivent être réunies : le risque est **né pendant l'exercice**, il est **probable** et il est **précis**. « On ne sait jamais » n'est pas un motif de provision.

## II. Durable ou momentané : choisir le bon compte

Le plan comptable distingue selon la durée prévue au moment de la clôture.

- Le risque se réalisera dans **plus d'un an** : provision **durable**, rubrique **15** (financement permanent).
- Le risque se réalisera dans **un an ou moins** : **autre provision**, rubrique **45** (passif circulant).

| Nature | Plus d'un an | Un an ou moins |
|---|---|---|
| Litiges (procès) | **1511** Provisions pour litiges | **4501** Provisions pour litiges |
| Garanties données aux clients | **1512** | **4502** |
| Amendes, doubles droits, pénalités | **1515** | **4505** |
| Pertes de change | **1516** | **4506** |
| Charges à répartir sur plusieurs exercices | **1555** | – |

## III. Choisir le bon compte de dotation

La dotation dépend de la **nature** de la charge, que le sujet précise toujours.

| Caractère | Dotation | Reprise |
|---|---|---|
| Exploitation (courant) | **6195** | **7195** |
| Financier | **6393** | **7393** |
| Non courant | **6595** | **7595** |

Un procès avec un salarié ou un fournisseur relève le plus souvent de l'exploitation, une perte de change est financière, une amende fiscale est non courante.

## IV. Créer, ajuster, annuler

### 1. La création

Le litige de TRANSPORTS BOUREGREG est né en octobre 2025, il sera jugé en 2027 et il est lié à l'exploitation.

| Date | Comptes | Débit | Crédit |
|---|---|---|---|
| 31/12/2025 | 6195 D.E. aux provisions pour risques et charges | 45 000 | |
| | 1511 Provisions pour litiges | | 45 000 |
| | *Dotation de l'exercice 2025* | | |

La même année, un contrôle a révélé une infraction fiscale. L'entreprise s'attend à payer 12 000 DH en mars 2026. Le risque est momentané et non courant.

| Date | Comptes | Débit | Crédit |
|---|---|---|---|
| 31/12/2025 | 6595 D.N.C. aux provisions pour risques et charges | 12 000 | |
| | 4505 Provisions pour amendes, doubles droits et pénalités | | 12 000 |
| | *Dotation de l'exercice 2025* | | |

### 2. L'ajustement

Chaque année, on réexamine le risque. On n'enregistre que la différence avec la provision existante.

**Exemple.** L'entreprise a une provision pour garanties données aux clients (1512) de 30 000 DH. Au 31/12/2025, le risque est ramené à 22 000 DH.

| Date | Comptes | Débit | Crédit |
|---|---|---|---|
| 31/12/2025 | 1512 Provisions pour garanties données aux clients | 8 000 | |
| | 7195 Reprises sur provisions pour risques et charges | | 8 000 |
| | *Reprise de l'exercice 2025* | | |

Si le risque avait été réévalué à 37 000 DH, on aurait doté 7 000 DH.

### 3. L'annulation

La provision est reprise **en totalité** dans deux cas :

- le risque a disparu (procès gagné, litige réglé à l'amiable) ;
- le risque s'est réalisé : la charge réelle est enregistrée dans son propre compte, et la provision, devenue sans objet, est reprise.

**Exemple.** En 2027, TRANSPORTS BOUREGREG est condamnée à verser 52 000 DH. L'indemnité est enregistrée en charge pour 52 000 DH, et la provision de 45 000 DH est reprise. L'effet sur 2027 est de − 7 000 DH seulement : l'essentiel avait été supporté en 2025, l'année où le risque est né. C'est exactement ce que voulait la spécialisation des exercices.

## V. Les provisions pour charges à répartir sur plusieurs exercices

> Une **provision pour charges à répartir** permet d'étaler à l'avance une dépense importante et prévisible, comme de grosses réparations, sur les exercices qui la précèdent.

La toiture du garage doit être refaite en 2026 pour un coût estimé à 480 000 DH. En 2023, l'entreprise a décidé de répartir cette charge sur trois exercices : 2023, 2024 et 2025.

$$\text{Dotation annuelle} = \frac{\text{Coût estimé}}{\text{Nombre d'exercices}} = \frac{480\,000}{3} = 160\,000 \text{ DH}$$

**Chaque 31 décembre de 2023 à 2025**

| Comptes | Débit | Crédit |
|---|---|---|
| 6195 D.E. aux provisions pour risques et charges | 160 000 | |
| 1555 Provisions pour charges à répartir sur plusieurs exercices | | 160 000 |

**En 2026**, les travaux sont réalisés pour 505 000 DH HT. La facture est enregistrée normalement en charge d'entretien et de réparations. Au 31/12/2026, on reprend tout ce qui a été accumulé.

| Date | Comptes | Débit | Crédit |
|---|---|---|---|
| 31/12/2026 | 1555 Provisions pour charges à répartir sur plusieurs exercices | 480 000 | |
| | 7195 Reprises sur provisions pour risques et charges | | 480 000 |
| | *Reprise : travaux réalisés* | | |

Le résultat de 2026 ne supporte que 25 000 DH au lieu de 505 000 DH.

| Exercice | Charge | Reprise | Poids sur le résultat |
|---|---|---|---|
| 2023 | 160 000 | – | 160 000 |
| 2024 | 160 000 | – | 160 000 |
| 2025 | 160 000 | – | 160 000 |
| 2026 | 505 000 | 480 000 | 25 000 |
| Total | | | 505 000 |

## VI. Lire un extrait de balance

Le national présente souvent les « mouvements de l'inventaire » d'un compte de provision. La règle de lecture est simple :

- un mouvement au **crédit** du compte 15 ou 45 est une **dotation** ;
- un mouvement au **débit** est une **reprise** ;
- solde avant inventaire + crédit − débit = solde après inventaire.

**Exemple.** Compte 1511 : solde créditeur avant inventaire 61 000 DH, débit de l'inventaire 11 000 DH. La provision a été reprise de 11 000 DH et s'élève désormais à 50 000 DH.

## VII. Les erreurs à éviter

- **Classer au mauvais endroit.** Un procès jugé dans six mois va en 4501, et non en 1511.
- **Utiliser 6196**, réservé à l'actif circulant, à la place de 6195.
- **Oublier de reprendre** la provision quand le risque se réalise : la charge serait comptée deux fois.
- **Doter le montant total** alors qu'une provision existe déjà.
- **Répartir une charge à venir sur le mauvais nombre d'exercices** : l'année de réalisation n'est pas comptée si le sujet dit « répartir sur les trois exercices précédents ».
- **Provisionner un risque né après la clôture.** Il appartient à l'exercice suivant.

## VIII. La méthode à l'examen

1. Posez trois questions : quel objet ? quelle échéance ? quel caractère ?
2. L'objet et l'échéance donnent le compte de provision ; le caractère donne le compte de dotation ou de reprise.
3. Cherchez la provision existante dans la balance.
4. Calculez l'ajustement et passez l'écriture avec un libellé clair.
5. Complétez l'extrait de balance ou le tableau des provisions s'il est demandé.

## IX. Trois questions que posent les élèves

**Quelle est la différence entre une dette et une provision ?** Une dette est certaine dans son existence et son montant : la facture est là. Une provision concerne une charge probable dont le montant est estimé.

**Doter une provision met-il de l'argent de côté ?** Pas dans un compte bancaire. La dotation réduit le bénéfice, donc les dividendes et l'impôt éventuel ; l'argent reste dans l'entreprise, mais il n'est pas bloqué pour cet usage.

**Pourquoi les provisions durables sont-elles avec les capitaux propres et les emprunts ?** Parce que l'entreprise dispose de ces fonds pendant plus d'un an. Elles font partie du financement permanent, ce qui servira dans l'analyse du bilan.

## Cas guidé — Compléter le tableau des provisions

La société ASCENSEURS DU DÉTROIT, à Tanger, présente au 31/12/2024 trois provisions : 1511 litiges 35 000 DH ; 1555 charges à répartir 210 000 DH ; 4501 litiges 12 000 DH. Au 31/12/2025, on dispose des informations suivantes :

- le litige durable est réévalué à 41 000 DH (exploitation) ;
- la charge à répartir concerne une rénovation de 280 000 DH étalée sur quatre exercices, de 2022 à 2025 ;
- le litige à court terme a été réglé en mars 2025, et la charge enregistrée à cette date ;
- une amende probable de 8 500 DH, non courante, sera payée en février 2026.

**Les calculs.**

- 1511 : 41 000 − 35 000 = 6 000 DH de dotation (6195).
- 1555 : dernière dotation de 280 000 / 4 = 70 000 DH (6195). Le compte atteint 280 000 DH.
- 4501 : reprise totale de 12 000 DH (7195).
- 4505 : création de 8 500 DH (6595).

**Le tableau.**

| Nature | Début exercice | Dotations d'exploitation | Dotations non courantes | Reprises d'exploitation | Fin exercice |
|---|---|---|---|---|---|
| Provisions durables pour risques et charges | 245 000 | 76 000 | – | – | 321 000 |
| Autres provisions pour risques et charges | 12 000 | – | 8 500 | 12 000 | 8 500 |

Les comptes 15 se regroupent sur la première ligne, les comptes 45 sur la seconde. Vérifiez chaque ligne : début + dotations − reprises = fin. En 2026, une fois la rénovation réalisée, la ligne des provisions durables baissera de 280 000 DH. Sur le résultat de 2025, l'ensemble pèse 76 000 + 8 500 − 12 000 = 72 500 DH.
`,
    exercices: md`
### Exercice 1 — Choisir les comptes

Pour chaque situation au 31/12/2025, donnez le compte débité et le compte crédité.

1. Procès avec un fournisseur, jugement prévu en 2027, caractère d'exploitation.
2. Pénalité fiscale probable, payable en avril 2026, caractère non courant.
3. Garantie donnée aux clients sur des ventes, valable trois ans.
4. Perte de change probable sur une créance qui sera encaissée en février 2026.
5. Procès avec un ancien salarié, jugement prévu en mai 2026, caractère d'exploitation.

<details><summary>Voir le corrigé</summary>

| Situation | Débit | Crédit |
|---|---|---|
| 1 | 6195 | 1511 Provisions pour litiges |
| 2 | 6595 | 4505 Provisions pour amendes, doubles droits et pénalités |
| 3 | 6195 | 1512 Provisions pour garanties données aux clients |
| 4 | 6393 | 4506 Provisions pour pertes de change |
| 5 | 6195 | 4501 Provisions pour litiges |

</details>

### Exercice 2 — Ajuster une provision

Le compte 1511 de la société ARGANA présente un solde créditeur de 64 000 DH au 31/12/2025, avant inventaire. Il concerne deux procès :

- affaire Lahlou : provision 40 000 DH, risque réestimé à 55 000 DH ;
- affaire Bennis : provision 24 000 DH, l'entreprise vient de gagner le procès.

Passez les écritures (caractère d'exploitation) et calculez le nouveau solde.

<details><summary>Voir le corrigé</summary>

| Date | Comptes | Débit | Crédit |
|---|---|---|---|
| 31/12/2025 | 6195 D.E. aux provisions pour risques et charges | 15 000 | |
| | 1511 Provisions pour litiges | | 15 000 |
| | *Dotation 2025, affaire Lahlou* | | |
| 31/12/2025 | 1511 Provisions pour litiges | 24 000 | |
| | 7195 Reprises sur provisions pour risques et charges | | 24 000 |
| | *Reprise 2025, affaire Bennis* | | |

Nouveau solde : 64 000 + 15 000 − 24 000 = **55 000 DH**, créditeur.

</details>

### Exercice 3 — Charges à répartir : la dotation

La société HÔTEL TOUBKAL prévoit de rénover sa façade en 2028 pour 620 000 DH. En 2024, elle décide de répartir ce coût sur les exercices 2024 à 2027.

1. Calculez la dotation annuelle.
2. Passez l'écriture au 31/12/2025.
3. Quel est le solde du compte 1555 après inventaire au 31/12/2025 ?

<details><summary>Voir le corrigé</summary>

1. 620 000 / 4 = **155 000 DH**.
2. Écriture :

| Date | Comptes | Débit | Crédit |
|---|---|---|---|
| 31/12/2025 | 6195 D.E. aux provisions pour risques et charges | 155 000 | |
| | 1555 Provisions pour charges à répartir sur plusieurs exercices | | 155 000 |
| | *Dotation 2025* | | |

3. Deux dotations : **310 000 DH**, créditeur.

</details>

### Exercice 4 — Charges à répartir : la réalisation

La société CARRELAGE DU SAÏS a provisionné 70 000 DH par an en 2022, 2023 et 2024 pour l'entretien de son four. En juin 2025, les travaux sont réalisés et enregistrés pour 198 000 DH HT.

1. Passez l'écriture d'inventaire au 31/12/2025.
2. Calculez l'effet des travaux sur le résultat de 2025.

<details><summary>Voir le corrigé</summary>

1. Provision accumulée : 70 000 × 3 = 210 000 DH, à reprendre en totalité.

| Date | Comptes | Débit | Crédit |
|---|---|---|---|
| 31/12/2025 | 1555 Provisions pour charges à répartir sur plusieurs exercices | 210 000 | |
| | 7195 Reprises sur provisions pour risques et charges | | 210 000 |
| | *Reprise 2025 : travaux réalisés* | | |

2. − 198 000 + 210 000 = **+ 12 000 DH** : le coût avait été légèrement surestimé.

</details>

### Exercice 5 — Compléter un extrait de balance

| N° | Intitulé | Solde créditeur avant inventaire | Débit de l'inventaire | Crédit de l'inventaire | Solde créditeur après inventaire |
|---|---|---|---|---|---|
| 1511 | Provisions pour litiges | 38 000 | ? | – | 26 500 |
| 1512 | Provisions pour garanties | 17 000 | – | 6 200 | ? |
| 4505 | Provisions pour amendes | ? | 9 000 | 14 000 | 14 000 |

Complétez et interprétez chaque ligne.

<details><summary>Voir le corrigé</summary>

- **1511** : 38 000 − 26 500 = **11 500 DH** au débit. Reprise : le risque a diminué.
- **1512** : 17 000 + 6 200 = **23 200 DH**. Dotation complémentaire.
- **4505** : solde avant = 14 000 + 9 000 − 14 000 = **9 000 DH**. L'ancienne provision a été reprise en totalité et une nouvelle amende de 14 000 DH a été provisionnée.

</details>

### Exercice 6 — Le risque se réalise

En 2024, la société VOYAGES CHAOUIA a provisionné 30 000 DH pour un litige avec un client (1511, exploitation). Le 14/09/2025, elle verse 34 500 DH de dommages et intérêts, somme enregistrée en charge à cette date.

1. Quelle écriture reste à passer au 31/12/2025 ?
2. Quel est l'effet net du litige sur le résultat de 2024 et sur celui de 2025 ?
3. Que se serait-il passé sans provision ?

<details><summary>Voir le corrigé</summary>

1. La provision est sans objet :

| Date | Comptes | Débit | Crédit |
|---|---|---|---|
| 31/12/2025 | 1511 Provisions pour litiges | 30 000 | |
| | 7195 Reprises sur provisions pour risques et charges | | 30 000 |
| | *Reprise 2025 : litige réglé* | | |

2. 2024 : − 30 000 DH. 2025 : − 34 500 + 30 000 = **− 4 500 DH**.
3. Le résultat de 2024 aurait été trop élevé de 30 000 DH, et 2025 aurait supporté seul une charge dont l'origine remonte à 2024.

</details>
`,
    resume: md`
## L'essentiel — Les provisions pour risques et charges

- Elles constatent une perte ou une charge **probable**, précise dans son objet, incertaine dans son montant ou sa date. Elles figurent au **passif**.
- **Plus d'un an** : rubrique 15 (1511 litiges, 1512 garanties, 1515 amendes, 1516 change, 1555 charges à répartir).
- **Un an ou moins** : rubrique 45 (4501 litiges, 4505 amendes, 4506 change).
- Dotation selon le caractère : **6195** exploitation, **6393** financier, **6595** non courant.
- Reprise : **7195**, **7393** ou **7595**.
- On ajuste chaque année par différence avec la provision existante.
- Quand le risque se réalise ou disparaît, la provision est reprise **en totalité**.
- **Charges à répartir** : dotation annuelle = coût estimé / nombre d'exercices ; reprise totale l'année des travaux.
- Dans une balance, un crédit est une dotation, un débit est une reprise.
- Une provision ne met pas d'argent de côté : elle réduit le résultat.
`,
    qcm: [
      { q: "Une provision pour litige dont le jugement est attendu dans deux ans se crédite au compte :", choix: ["4501", "1511", "3942", "2951"], bonne: 1, explication: "Plus d'un an : provision durable, rubrique 15." },
      { q: "Une provision pour risques et charges figure au bilan :", choix: ["À l'actif, en déduction", "À l'actif circulant", "Au passif", "Hors bilan"], bonne: 2, explication: "Elle annonce une sortie de ressources, elle est donc au passif." },
      { q: "Amende fiscale probable, à payer dans quatre mois, non courante. On débite :", choix: ["6595", "6195", "6393", "6196"], bonne: 0, explication: "6595 pour le caractère non courant, 4505 au crédit." },
      { q: "Provision existante 50 000, risque réestimé à 35 000. On enregistre :", choix: ["Une dotation de 35 000", "Une dotation de 15 000", "Une reprise de 50 000", "Une reprise de 15 000"], bonne: 3, explication: "La provision doit diminuer de 15 000." },
      { q: "Une réparation de 360 000 DH est répartie sur 4 exercices. La dotation annuelle est de :", choix: ["360 000 DH", "90 000 DH", "120 000 DH", "72 000 DH"], bonne: 1, explication: "360 000 / 4 = 90 000." },
      { q: "Le compte utilisé pour les charges à répartir sur plusieurs exercices est :", choix: ["1511", "4505", "1555", "3491"], bonne: 2, explication: "1555, au crédit lors de la dotation." },
      { q: "Les travaux provisionnés sont réalisés. Au 31/12, on :", choix: ["Reprend toute la provision accumulée", "Garde la provision", "Double la provision", "Reprend une seule annuité"], bonne: 0, explication: "La charge réelle est enregistrée : la provision est sans objet." },
      { q: "Une perte de change probable est une charge :", choix: ["D'exploitation", "Non courante", "D'impôt", "Financière"], bonne: 3, explication: "On utilise 6393." },
      { q: "Compte 1511 : solde avant inventaire 20 000, crédit de l'inventaire 7 000. Il y a eu :", choix: ["Une reprise de 7 000", "Une dotation de 7 000", "Une reprise de 13 000", "Une annulation"], bonne: 1, explication: "Un mouvement au crédit augmente la provision." },
      { q: "Provision de 40 000 en 2024 ; indemnité versée en 2025 : 46 000. L'effet net sur 2025 est :", choix: ["−46 000", "+40 000", "−6 000", "−86 000"], bonne: 2, explication: "−46 000 + reprise de 40 000 = −6 000." },
      { q: "Quelle situation ne justifie PAS une provision au 31/12/2025 ?", choix: ["Un accident survenu en février 2026", "Un procès engagé en novembre 2025", "Une garantie sur les ventes de 2025", "Une infraction commise en août 2025"], bonne: 0, explication: "Le risque doit être né pendant l'exercice." },
      { q: "La reprise d'une provision d'exploitation pour risques se crédite au compte :", choix: ["7196", "7392", "7595", "7195"], bonne: 3, explication: "7195 Reprises sur provisions pour risques et charges." },
    ],
  },

  "provisions-des-immobilisations-non-amortissables": {
    cours: md`
## Introduction

En 2021, la société LOTIS BEAUSITE a acheté un terrain nu près de Témara pour 800 000 DH. Quatre ans plus tard, une déviation routière a détourné le passage, et un expert estime que le terrain ne vaut plus que 740 000 DH. La même société exploite un fonds de commerce dont la clientèle a fondu depuis l'ouverture d'un centre commercial voisin.

On ne peut pas amortir ces biens : un terrain ne s'use pas, un fonds commercial non plus. Leur valeur peut pourtant baisser, de façon non régulière et non définitive. L'outil adapté est la **provision pour dépréciation des immobilisations**. Le fonds commercial revient très souvent au national, avec une écriture courte et un piège de compte.

> Une **provision pour dépréciation d'immobilisation** constate la perte de valeur probable et non définitive d'une immobilisation, le plus souvent non amortissable.

## I. Amortissement ou provision ?

| | Amortissement | Provision pour dépréciation |
|---|---|---|
| Biens concernés | Biens qui s'usent : matériel, constructions | Terrains, fonds commercial, titres de participation |
| Perte de valeur | Certaine et régulière | Probable et irrégulière |
| Calcul | Taux appliqué à la valeur d'entrée | Valeur d'entrée − valeur actuelle |
| Évolution | Le cumul augmente chaque année | La provision peut augmenter ou diminuer |
| Retour en arrière | Impossible en principe | Possible : c'est la **reprise** |
| Comptes d'actif | 28 | 29 |

Un bien amortissable peut, dans un cas exceptionnel, subir une perte de valeur supplémentaire, probable et réversible. On ajoute alors une provision à l'amortissement. Au bac, les sujets se limitent aux terrains, au fonds commercial et aux titres de participation ; ces derniers ont leur propre chapitre.

## II. Les comptes

| Immobilisation | Compte du bien | Compte de provision |
|---|---|---|
| Fonds commercial (incorporel) | 2230 | **2920** P.P.D. des immobilisations incorporelles |
| Terrains (corporel) | 2311 ou 231 | **2930** P.P.D. des immobilisations corporelles |
| Titres de participation (financier) | 2510 | **2951** P.P.D. des titres de participation |

Le compte de charge ou de produit dépend du caractère indiqué dans le sujet.

| Caractère | Dotation | Reprise |
|---|---|---|
| D'exploitation (courant) | **6194** D.E. aux P.P.D. des immobilisations | **7194** |
| Non courant | **65962** D.N.C. aux provisions pour dépréciation de l'actif immobilisé | **75962** |

Dans les sujets nationaux récents, la dépréciation du fonds commercial est annoncée comme **non courante** : il faut donc 65962, et non 6194. Lisez toujours la ligne « Caractère de la provision ».

## III. Calculer et ajuster la provision

$$\text{Provision} = \text{Valeur d'entrée} - \text{Valeur actuelle}$$

La provision n'existe que si la valeur actuelle est **inférieure** à la valeur d'entrée. Chaque année, on compare la provision nécessaire à la provision existante.

### 1. Création : le terrain

$$800\,000 - 740\,000 = 60\,000 \text{ DH}$$

La provision est d'exploitation.

| Date | Comptes | Débit | Crédit |
|---|---|---|---|
| 31/12/2025 | 6194 D.E. aux P.P.D. des immobilisations | 60 000 | |
| | 2930 P.P.D. des immobilisations corporelles | | 60 000 |
| | *Dotation de l'exercice 2025* | | |

### 2. Ajustement : le fonds commercial

Le fonds commercial, acquis 350 000 DH, était provisionné à 28 000 DH au 31/12/2024. Une nouvelle évaluation l'estime à 335 000 DH au 31/12/2025. Le caractère est non courant.

- Provision nécessaire : 350 000 − 335 000 = 15 000 DH.
- Provision existante : 28 000 DH.
- Ajustement : reprise de 13 000 DH.

| Date | Comptes | Débit | Crédit |
|---|---|---|---|
| 31/12/2025 | 2920 P.P.D. des immobilisations incorporelles | 13 000 | |
| | 75962 R.N.C. sur provisions pour dépréciation de l'actif immobilisé | | 13 000 |
| | *Reprise de l'exercice 2025* | | |

### 3. La valeur dépasse le prix d'achat

Si le fonds était estimé à 390 000 DH, la provision nécessaire serait nulle : on reprendrait les 28 000 DH en totalité. Les 40 000 DH de gain probable ne seraient pas enregistrés.

## IV. Présentation au bilan

Le bien garde sa valeur d'entrée dans la colonne « Brut ». La provision s'inscrit à côté.

| Actif | Brut | Amortissements et provisions | Net |
|---|---|---|---|
| Fonds commercial | 350 000 | 15 000 | 335 000 |
| Terrains | 800 000 | 60 000 | 740 000 |

Dans le **tableau des provisions**, ces montants se regroupent sur la ligne « Provisions pour dépréciation de l'actif immobilisé ». Avec les données ci-dessus : montant début d'exercice 28 000, dotations 60 000, reprises 13 000, montant fin d'exercice 75 000 DH.

$$\text{Montant fin} = \text{Montant début} + \text{Dotations} - \text{Reprises}$$

## V. La cession d'un bien provisionné

Une immobilisation non amortissable n'a pas de dotation complémentaire à calculer. La cession comporte donc trois écritures : le prix, la sortie du bien et la **reprise** de la provision devenue sans objet.

### Un cas suivi du début à la fin

LOTIS BEAUSITE possède un second terrain, acquis 600 000 DH et provisionné à 45 000 DH (caractère d'exploitation). Elle le vend le 18/11/2025 pour 640 000 DH par chèque. Rien n'est enregistré.

| Date | Comptes | Débit | Crédit |
|---|---|---|---|
| 31/12/2025 | 5141 Banques | 640 000 | |
| | 7513 P.C. des immobilisations corporelles | | 640 000 |
| | *Cession du terrain* | | |
| 31/12/2025 | 6513 V.N.A. des immobilisations corporelles cédées | 600 000 | |
| | 2311 Terrains nus | | 600 000 |
| | *Sortie du terrain cédé* | | |
| 31/12/2025 | 2930 P.P.D. des immobilisations corporelles | 45 000 | |
| | 7194 Reprises sur P.P.D. des immobilisations | | 45 000 |
| | *Provision sans objet* | | |

**Lecture des montants**

- Le terrain n'étant pas amorti, sa VNA est égale à sa **valeur d'entrée** : 600 000 DH. On ne déduit pas la provision.
- Résultat de cession : 640 000 − 600 000 = + 40 000 DH.
- Effet total sur le résultat de 2025 : 40 000 + 45 000 = + 85 000 DH, car la perte crainte ne s'est pas réalisée.

Pour un fonds commercial, les comptes sont 7512, 6512, 2230 et 2920.

## VI. Reconnaître la situation dans un sujet

Le national donne rarement la valeur actuelle en clair. Trois présentations reviennent.

1. **Une balance avant et après inventaire.** Le compte 2920 est vide avant et créditeur de 5 200 DH après : il s'agit d'une création de 5 200 DH.
2. **Un extrait de bilan.** Fonds commercial : brut 280 000, net 262 000 ; la provision est de 18 000 DH.
3. **Une estimation en pourcentage.** « Le fonds a perdu 12 % de sa valeur d'acquisition » : la provision est de 12 % de la valeur d'entrée.

## VII. Les erreurs à éviter

- **Amortir un terrain ou un fonds commercial.** Aucun taux ne s'applique.
- **Créditer directement 2230 ou 2311** de la perte de valeur.
- **Déduire la provision de la VNA** lors d'une cession. La provision est reprise à part.
- **Utiliser 6194 quand le caractère est non courant**, ou l'inverse.
- **Employer 6196**, réservé à l'actif circulant.
- **Enregistrer une plus-value** sur un terrain qui a pris de la valeur.

## VIII. La méthode à l'examen

1. Identifiez la catégorie : incorporelle (2920), corporelle (2930) ou financière (2951).
2. Relevez le caractère : d'exploitation ou non courant.
3. Calculez la provision nécessaire, retrouvez l'ancienne, déduisez l'ajustement.
4. Passez l'écriture, puis complétez l'extrait du bilan : brut, provision, net.
5. En cas de cession, pensez aux trois écritures et vérifiez que le compte 29 est soldé pour le bien vendu.

## IX. Trois questions que posent les élèves

**Pourquoi le terrain est-il corporel et le fonds commercial incorporel ?** Le terrain existe physiquement. Le fonds commercial regroupe des éléments immatériels : clientèle, achalandage, droit au bail, nom commercial.

**Qui décide de la valeur actuelle ?** L'entreprise, en s'appuyant sur des éléments sérieux : rapport d'expert, prix de ventes comparables, évolution du chiffre d'affaires. Dans un sujet, cette valeur est donnée ou déductible.

**La provision réduit-elle l'impôt ?** Elle réduit le résultat comptable. Son traitement fiscal obéit à des règles propres, que le cours de droit et le chapitre sur l'impôt sur les sociétés abordent séparément.

## Cas guidé — Vendre une partie d'un terrain

Ce cas combine cession et ajustement. La société LES JARDINS D'ESSAOUIRA possède un terrain de 1 000 m², acheté 900 DH le mètre carré, soit 900 000 DH. La provision au 31/12/2024 est de 90 000 DH, d'exploitation. Le 20/10/2025, elle vend 400 m² pour 390 000 DH par chèque. Au 31/12/2025, les 600 m² restants valent 510 000 DH. Rien n'est enregistré.

**Étape 1 : partager les montants.** On sépare la partie vendue (40 %) de la partie conservée (60 %).

| | Partie vendue | Partie conservée |
|---|---|---|
| Valeur d'entrée | 360 000 | 540 000 |
| Provision 2024 | 36 000 | 54 000 |
| Provision nécessaire en 2025 | – | 30 000 |
| Ajustement | Reprise 36 000 | Reprise 24 000 |

**Étape 2 : les écritures.**

| Date | Comptes | Débit | Crédit |
|---|---|---|---|
| 31/12/2025 | 5141 Banques | 390 000 | |
| | 7513 P.C. des immobilisations corporelles | | 390 000 |
| | *Cession de 400 m²* | | |
| 31/12/2025 | 6513 V.N.A. des immobilisations corporelles cédées | 360 000 | |
| | 2311 Terrains nus | | 360 000 |
| | *Sortie de la partie cédée* | | |
| 31/12/2025 | 2930 P.P.D. des immobilisations corporelles | 60 000 | |
| | 7194 Reprises sur P.P.D. des immobilisations | | 60 000 |
| | *Reprises : 36 000 sans objet, 24 000 d'ajustement* | | |

**Étape 3 : la lecture.** Le résultat de cession est de 390 000 − 360 000 = + 30 000 DH. Le compte 2930 garde 90 000 − 60 000 = 30 000 DH, c'est-à-dire la provision nécessaire. Au bilan, le terrain figure pour 540 000 DH brut et 510 000 DH net.

La démarche est la même que pour des titres vendus en partie : on sépare toujours ce qui est parti de ce qui reste avant de calculer quoi que ce soit. L'erreur classique serait de reprendre les 90 000 DH en entier : la partie conservée vaut encore moins que son prix d'achat, elle doit donc rester provisionnée.
`,
    exercices: md`
### Exercice 1 — Amortir ou provisionner ?

Pour chaque bien, indiquez s'il faut un amortissement, une provision ou aucune écriture au 31/12/2025.

1. Un camion utilisé depuis deux ans.
2. Un terrain acheté 400 000 DH, estimé à 460 000 DH.
3. Un fonds commercial acheté 220 000 DH, estimé à 190 000 DH.
4. Des frais de constitution engagés en 2024.
5. Des actions gardées durablement, achetées 100 DH et cotées 82 DH.

<details><summary>Voir le corrigé</summary>

1. **Amortissement** : le camion s'use régulièrement.
2. **Aucune écriture** : la plus-value latente n'est pas enregistrée.
3. **Provision** de 30 000 DH.
4. **Amortissement** : immobilisation en non-valeurs.
5. **Provision** de 18 DH par titre (compte 2951).

</details>

### Exercice 2 — Création d'une provision

La société PÂTISSERIE AL QODS a acquis son fonds commercial 275 000 DH. Au 31/12/2025, elle estime qu'il a perdu 12 % de sa valeur d'acquisition. Caractère non courant.

1. Calculez la provision et passez l'écriture.
2. Complétez l'extrait du bilan.

<details><summary>Voir le corrigé</summary>

1. 275 000 × 12 % = **33 000 DH**.

| Date | Comptes | Débit | Crédit |
|---|---|---|---|
| 31/12/2025 | 65962 D.N.C. aux P.P.D. de l'actif immobilisé | 33 000 | |
| | 2920 P.P.D. des immobilisations incorporelles | | 33 000 |
| | *Dotation 2025* | | |

2. Extrait du bilan :

| Actif | Brut | Amortissements et provisions | Net |
|---|---|---|---|
| Fonds commercial | 275 000 | 33 000 | **242 000** |

</details>

### Exercice 3 — Suivre un terrain sur trois exercices

Un terrain acquis 520 000 DH est évalué à 490 000 DH fin 2023, 475 000 DH fin 2024 et 540 000 DH fin 2025. Caractère d'exploitation.

Donnez pour chaque exercice la provision nécessaire et l'ajustement, puis l'écriture de 2025.

<details><summary>Voir le corrigé</summary>

| Exercice | Provision nécessaire | Ajustement |
|---|---|---|
| 2023 | 30 000 | Dotation 30 000 |
| 2024 | 45 000 | Dotation 15 000 |
| 2025 | 0 | **Reprise 45 000** |

| Date | Comptes | Débit | Crédit |
|---|---|---|---|
| 31/12/2025 | 2930 P.P.D. des immobilisations corporelles | 45 000 | |
| | 7194 Reprises sur P.P.D. des immobilisations | | 45 000 |
| | *Reprise 2025* | | |

Le gain de 20 000 DH au-delà du prix d'achat n'est pas enregistré.

</details>

### Exercice 4 — Cession d'un terrain provisionné

La société FERMES DU TADLA vend le 09/10/2025 un terrain à crédit pour 385 000 DH. Valeur d'entrée 420 000 DH ; provision existante 30 000 DH, d'exploitation. Rien n'est comptabilisé.

1. Passez les écritures.
2. Calculez le résultat de cession, puis l'effet total sur le résultat de 2025.

<details><summary>Voir le corrigé</summary>

1. Écritures :

| Date | Comptes | Débit | Crédit |
|---|---|---|---|
| 31/12/2025 | 3481 Créances sur cessions d'immobilisations | 385 000 | |
| | 7513 P.C. des immobilisations corporelles | | 385 000 |
| | *Cession du terrain* | | |
| 31/12/2025 | 6513 V.N.A. des immobilisations corporelles cédées | 420 000 | |
| | 2311 Terrains nus | | 420 000 |
| | *Sortie du terrain* | | |
| 31/12/2025 | 2930 P.P.D. des immobilisations corporelles | 30 000 | |
| | 7194 Reprises sur P.P.D. des immobilisations | | 30 000 |
| | *Reprise 2025* | | |

2. Résultat de cession : 385 000 − 420 000 = **− 35 000 DH**. Effet total : − 35 000 + 30 000 = **− 5 000 DH** : la perte avait été anticipée presque en totalité.

</details>

### Exercice 5 — Compléter le tableau des provisions

Au 01/01/2025, les provisions pour dépréciation de l'actif immobilisé de la société MIDELT INVEST s'élèvent à 62 000 DH : terrain 40 000 DH, fonds commercial 22 000 DH. Au 31/12/2025, la provision nécessaire est de 31 000 DH pour le terrain (exploitation) et de 27 500 DH pour le fonds (non courant).

Complétez la ligne du tableau et indiquez les comptes utilisés.

<details><summary>Voir le corrigé</summary>

- Terrain : 40 000 → 31 000, reprise de 9 000 DH (2930 / 7194).
- Fonds : 22 000 → 27 500, dotation de 5 500 DH (65962 / 2920).

| Nature | Montant début | Dotations | Reprises | Montant fin |
|---|---|---|---|---|
| Provisions pour dépréciation de l'actif immobilisé | 62 000 | 5 500 | 9 000 | **58 500** |

Contrôle : 31 000 + 27 500 = 58 500 DH.

</details>

### Exercice 6 — Lire une balance

| Compte | Avant inventaire (créditeur) | Après inventaire (créditeur) |
|---|---|---|
| 2920 P.P.D. des immobilisations incorporelles | 16 000 | 21 300 |
| 2930 P.P.D. des immobilisations corporelles | 48 000 | – |

Le fonds commercial vaut 190 000 DH au brut. Le terrain provisionné a été vendu en 2025. Toutes les provisions sont d'exploitation.

1. Reconstituez les écritures de provision passées au 31/12/2025.
2. Quel est le montant net du fonds commercial au bilan ?

<details><summary>Voir le corrigé</summary>

1. Le compte 2920 augmente de 5 300 DH : dotation. Le compte 2930 est soldé : reprise totale de 48 000 DH, le terrain ayant été vendu.

| Date | Comptes | Débit | Crédit |
|---|---|---|---|
| 31/12/2025 | 6194 D.E. aux P.P.D. des immobilisations | 5 300 | |
| | 2920 P.P.D. des immobilisations incorporelles | | 5 300 |
| | *Dotation 2025* | | |
| 31/12/2025 | 2930 P.P.D. des immobilisations corporelles | 48 000 | |
| | 7194 Reprises sur P.P.D. des immobilisations | | 48 000 |
| | *Reprise 2025, terrain cédé* | | |

2. 190 000 − 21 300 = **168 700 DH**.

</details>
`,
    resume: md`
## L'essentiel — Les immobilisations non amortissables

- Terrains, fonds commercial et titres de participation ne s'amortissent pas : on les **provisionne** si leur valeur baisse.
- **Provision** = valeur d'entrée − valeur actuelle, si celle-ci est inférieure.
- Fonds commercial : 2230 et **2920**. Terrains : 2311 et **2930**.
- Caractère d'exploitation : dotation **6194**, reprise **7194**.
- Caractère non courant : dotation **65962**, reprise **75962**.
- On ajuste chaque année par différence ; la provision peut diminuer, contrairement au cumul d'amortissements.
- La valeur dépasse le prix d'achat : reprise totale, sans enregistrer le gain.
- **Cession** : prix (7512 ou 7513), sortie à la valeur d'entrée (6512 ou 6513), reprise de la provision.
- Pour un bien non amorti, la **VNA est la valeur d'entrée** ; la provision ne s'en déduit pas.
- Tableau des provisions : montant fin = montant début + dotations − reprises.
- Au bilan : brut − provision = net.
`,
    qcm: [
      { q: "Quel bien peut être provisionné mais pas amorti ?", choix: ["Un ordinateur", "Un terrain nu", "Un bâtiment", "Un brevet"], bonne: 1, explication: "Le terrain ne s'use pas ; sa baisse de valeur est probable et réversible." },
      { q: "La provision d'un fonds commercial est créditée au compte :", choix: ["2930", "2230", "2822", "2920"], bonne: 3, explication: "C'est une immobilisation incorporelle : 2920." },
      { q: "Fonds commercial, dépréciation de caractère non courant. On débite :", choix: ["65962", "6194", "6196", "6392"], bonne: 0, explication: "65962 D.N.C. aux provisions pour dépréciation de l'actif immobilisé." },
      { q: "Terrain acheté 300 000 DH, estimé à 270 000 DH, provision existante 18 000 DH. On enregistre :", choix: ["Une dotation de 30 000", "Une reprise de 12 000", "Une dotation de 12 000", "Une reprise de 18 000"], bonne: 2, explication: "Provision nécessaire 30 000 ; il manque 12 000." },
      { q: "Un terrain provisionné est cédé. Sa VNA est :", choix: ["La valeur actuelle", "La valeur d'entrée moins la provision", "Nulle", "Sa valeur d'entrée"], bonne: 3, explication: "Il n'y a pas d'amortissement ; la provision est reprise dans une écriture séparée." },
      { q: "Un terrain de 500 000 DH est vendu 530 000 DH ; il était provisionné à 20 000 DH. Le résultat de cession est :", choix: ["+30 000", "+50 000", "+10 000", "+20 000"], bonne: 0, explication: "530 000 − 500 000 = 30 000 ; la reprise de 20 000 est un produit à part." },
      { q: "Contrairement au cumul d'amortissements, une provision peut :", choix: ["Augmenter", "Diminuer", "Figurer à l'actif", "Être enregistrée au 31/12"], bonne: 1, explication: "La reprise permet de revenir en arrière si la valeur remonte." },
      { q: "Montant début 50 000, dotations 12 000, reprises 20 000. Montant fin :", choix: ["82 000", "58 000", "42 000", "18 000"], bonne: 2, explication: "50 000 + 12 000 − 20 000 = 42 000." },
      { q: "Bilan : terrains brut 640 000, net 610 000. La provision est de :", choix: ["30 000", "610 000", "1 250 000", "15 000"], bonne: 0, explication: "640 000 − 610 000 = 30 000." },
      { q: "Un fonds commercial provisionné vaut désormais plus que son prix d'achat. On :", choix: ["Enregistre la plus-value", "Garde la provision", "Augmente le compte 2230", "Reprend toute la provision"], bonne: 3, explication: "La provision est sans objet ; le gain probable n'est pas enregistré." },
      { q: "La reprise d'exploitation sur la provision d'un terrain se crédite au compte :", choix: ["7196", "7194", "7392", "7513"], bonne: 1, explication: "7194 Reprises sur provisions pour dépréciation des immobilisations." },
      { q: "Pour la cession d'un fonds commercial, le prix est crédité au compte :", choix: ["7513", "7514", "7512", "7111"], bonne: 2, explication: "7512 concerne les immobilisations incorporelles." },
    ],
  },

  "la-regularisation-des-charges-et-produits": {
    cours: md`
## Introduction

Le 1er octobre 2025, la société PAPETERIE ESSALAM, à Meknès, paie 24 000 DH d'assurance pour un an. La charge est enregistrée en totalité en 2025. Or neuf mois de protection concernent 2026. À l'inverse, l'électricité de décembre a été consommée, mais la facture n'arrivera que le 12 janvier : rien n'est encore écrit.

Dans le premier cas, l'exercice 2025 supporte trop de charges ; dans le second, pas assez. La **régularisation des charges et des produits** remet chaque montant dans son année. Quatre cas suffisent à couvrir tout le programme, et le national en propose au moins deux par sujet.

> Le principe de **spécialisation des exercices** veut que chaque exercice supporte les charges et reçoive les produits qui le concernent, et eux seuls, quelle que soit la date de la facture ou du paiement.

## I. Les quatre cas

| | Déjà enregistré, mais concerne N+1 | Concerne N, mais pas encore enregistré |
|---|---|---|
| **Charges** | Charges constatées d'avance (CCA) | Charges à payer |
| **Produits** | Produits constatés d'avance (PCA) | Produits à recevoir |

La question à se poser est toujours la même : « À la fin de l'année, qu'est-ce qui a été consommé ou livré, et qu'est-ce qui est déjà écrit ? »

- Trop de charges ou de produits enregistrés : on **retire** la part de N+1.
- Pas assez : on **ajoute** ce qui manque.

## II. Les charges constatées d'avance

> Une **charge constatée d'avance** est une charge enregistrée pendant l'exercice, mais qui correspond à un bien ou à un service qui sera consommé après la clôture.

On crédite le compte de charge, pour le diminuer, et on débite **3491 Charges constatées d'avance**. Le montant est **hors taxes** : la TVA a déjà été traitée sur la facture.

**Exemple 1, une période à cheval.** L'assurance de 24 000 DH couvre du 01/10/2025 au 30/09/2026. Neuf mois sur douze concernent 2026.

$$24\,000 \times \frac{9}{12} = 18\,000 \text{ DH}$$

| Date | Comptes | Débit | Crédit |
|---|---|---|---|
| 31/12/2025 | 3491 Charges constatées d'avance | 18 000 | |
| | 6134 Primes d'assurances | | 18 000 |
| | *Régularisation de la prime d'assurance* | | |

**Exemple 2, des fournitures non utilisées.** La société a acheté 4 000 DH HT de fournitures de bureau non stockées ; il en reste 65 % dans l'armoire. On retire 2 600 DH : 3491 au débit, 61254 Achats de fournitures de bureau au crédit.

**Exemple 3, une facture reçue avant la marchandise.** Une facture de marchandises de 15 000 DH HT est enregistrée le 29 décembre, mais la livraison a lieu en janvier. Le stock final ne contient pas ces marchandises : l'achat est une charge constatée d'avance.

## III. Les produits constatés d'avance

> Un **produit constaté d'avance** est un produit enregistré avant que la livraison ou la prestation ne soit réalisée.

On débite le compte de produit, pour le diminuer, et on crédite **4491 Produits constatés d'avance**, pour le montant **hors taxes**.

**Exemple.** La société loue un local à une pharmacie. Le 1er novembre 2025, elle encaisse 42 000 DH pour les mois de novembre, décembre et janvier. Un mois sur trois concerne 2026, soit 14 000 DH.

| Date | Comptes | Débit | Crédit |
|---|---|---|---|
| 31/12/2025 | 7182 Revenus des immeubles non affectés à l'exploitation | 14 000 | |
| | 4491 Produits constatés d'avance | | 14 000 |
| | *Loyer encaissé d'avance* | | |

Autre cas fréquent : une vente facturée en décembre et livrée en janvier. On débite 7111 et on crédite 4491 pour la partie non livrée, hors taxes.

## IV. Les charges à payer

> Une **charge à payer** est une charge qui concerne l'exercice, dont le principe est certain, mais dont la pièce n'est pas encore arrivée à la clôture.

On débite le compte de charge et on crédite un compte de dette. Si l'opération donne lieu à une facture avec TVA, trois règles du programme s'appliquent :

1. la charge est enregistrée **HT** ;
2. la dette est créditée pour le montant **TTC** ;
3. la TVA, qui n'est pas encore récupérable faute de facture, est débitée au compte **3458 État, autres comptes débiteurs**.

| Charge à payer | Compte de dette |
|---|---|
| Achat, électricité, téléphone, entretien : tout ce qui donnera une facture | **4417** Fournisseurs, factures non parvenues |
| Réduction promise à un client, avoir à établir | **4427** RRR à accorder, avoirs à établir |
| Salaires, primes, congés | **4437** Charges de personnel à payer |
| Taxe professionnelle, impôts | **4457** État, impôts et taxes à payer |
| Intérêts d'emprunt | **4493** Intérêts courus et non échus à payer |

**Exemple 1, l'électricité.** Consommation de décembre estimée à 5 000 DH HT, TVA 20 %.

| Date | Comptes | Débit | Crédit |
|---|---|---|---|
| 31/12/2025 | 61251 Achats de fournitures non stockables | 5 000 | |
| | 3458 État, autres comptes débiteurs | 1 000 | |
| | 4417 Fournisseurs, factures non parvenues | | 6 000 |
| | *Électricité de décembre* | | |

**Exemple 2, la ristourne promise à un client.** Une ristourne accordée diminue les ventes. Montant : 9 000 DH HT, TVA 20 %.

| Date | Comptes | Débit | Crédit |
|---|---|---|---|
| 31/12/2025 | 7119 RRR accordés par l'entreprise | 9 000 | |
| | 4458 État, autres comptes créditeurs | 1 800 | |
| | 4427 RRR à accorder, avoirs à établir | | 10 800 |
| | *Ristourne à accorder* | | |

**Exemple 3, les intérêts courus.** Emprunt de 500 000 DH à 6 %, intérêts payables chaque 1er octobre. Au 31 décembre, trois mois sont dus : 500 000 × 6 % × 3/12 = 7 500 DH HT, TVA de 10 %.

| Date | Comptes | Débit | Crédit |
|---|---|---|---|
| 31/12/2025 | 6311 Intérêts des emprunts et dettes | 7 500 | |
| | 3458 État, autres comptes débiteurs | 750 | |
| | 4493 Intérêts courus et non échus à payer | | 8 250 |
| | *Intérêts courus* | | |

Les salaires et les impôts ne supportent pas de TVA : une ligne au débit, une ligne au crédit.

## V. Les produits à recevoir

> Un **produit à recevoir** est un produit acquis à l'entreprise pendant l'exercice, mais dont la pièce n'est pas encore établie.

Les règles sont symétriques : créance débitée **TTC**, produit crédité **HT**, TVA créditée au compte **4458 État, autres comptes créditeurs**.

| Produit à recevoir | Compte de créance |
|---|---|
| Marchandises livrées, facture à établir | **34271** Clients, factures à établir |
| Réduction promise par un fournisseur | **3417** RRR à obtenir, avoirs non encore reçus |
| Intérêts sur un prêt ou un placement | **3493** Intérêts courus et non échus à percevoir |

**Exemple 1.** Le 30 décembre, 26 000 DH HT de marchandises sont livrés à un client ; la facture sera faite en janvier.

| Date | Comptes | Débit | Crédit |
|---|---|---|---|
| 31/12/2025 | 34271 Clients, factures à établir | 31 200 | |
| | 7111 Ventes de marchandises | | 26 000 |
| | 4458 État, autres comptes créditeurs | | 5 200 |
| | *Ventes à facturer* | | |

**Exemple 2.** Un fournisseur de marchandises promet une remise de 3 500 DH HT. La TVA à reverser est portée au compte 3458, cette fois au **crédit**, car elle diminue une TVA récupérable.

| Date | Comptes | Débit | Crédit |
|---|---|---|---|
| 31/12/2025 | 3417 RRR à obtenir, avoirs non encore reçus | 4 200 | |
| | 6119 RRR obtenus sur achats de marchandises | | 3 500 |
| | 3458 État, autres comptes débiteurs | | 700 |
| | *Remise à obtenir* | | |

Retenez la logique de la TVA : ce qui touche un **achat** passe par 3458, ce qui touche une **vente** passe par 4458.

## VI. Un cas suivi : l'effet sur le résultat

PAPETERIE ESSALAM affichait un résultat provisoire de 210 000 DH. Reprenons les régularisations du cours.

| Régularisation | Effet |
|---|---|
| Assurance constatée d'avance | + 18 000 |
| Fournitures non utilisées | + 2 600 |
| Loyer encaissé d'avance | − 14 000 |
| Électricité à payer | − 5 000 |
| Ristourne à accorder | − 9 000 |
| Intérêts courus | − 7 500 |
| Ventes à facturer | + 26 000 |
| Remise à obtenir | + 3 500 |
| **Total** | **+ 14 600** |

Résultat corrigé : 210 000 + 14 600 = **224 600 DH**. Seuls les montants hors taxes comptent : la TVA n'est ni une charge ni un produit.

## VII. L'ouverture de l'exercice suivant

Au 1er janvier 2026, on passe l'écriture inverse, appelée **contre-passation**. Pour l'assurance : 6134 au débit et 3491 au crédit, 18 000 DH. La charge retirée de 2025 revient ainsi en 2026, à sa vraie place. De même, l'électricité de décembre est annulée le 1er janvier, puis la facture reçue est enregistrée normalement : 2026 n'est pas touché.

## VIII. Les erreurs à éviter

- **Mettre de la TVA dans 3491 ou 4491.** Ces comptes sont toujours HT.
- **Employer 34552 ou 4455** pour une facture non encore reçue ou établie. Le programme impose 3458 et 4458.
- **Compter les mois déjà écoulés** au lieu des mois restants pour une charge d'avance.
- **Confondre 3417 et 4427.** Le premier concerne une réduction que l'on **reçoit** d'un fournisseur, le second une réduction que l'on **accorde** à un client.
- **Ajouter de la TVA aux salaires ou aux impôts.**

## IX. La méthode à l'examen

1. Posez trois questions : charge ou produit ? déjà enregistré ou non ? quelle part concerne l'exercice ?
2. Tracez un axe du temps avec le 31 décembre au milieu : les mois à droite sont ceux de N+1.
3. Calculez le HT, puis la TVA s'il y a une facture à venir.
4. Écrivez l'article et relisez : le compte de charge ou de produit bouge-t-il dans le bon sens ?

## X. Trois questions que posent les élèves

**Pourquoi 3491 est-il à l'actif ?** Parce que l'entreprise a payé un service qu'elle n'a pas encore reçu : c'est une sorte de créance.

**Que faire si la facture estimée à 5 000 DH arrive pour 5 300 DH ?** L'écart de 300 DH reste une charge de l'exercice suivant. On ne rouvre pas l'exercice clos.

**Un stock non consommé est-il une charge constatée d'avance ?** Non, s'il s'agit de marchandises ou de matières stockées : la variation des stocks s'en charge. La charge d'avance concerne les fournitures **non stockées** et les services.
`,
    exercices: md`
### Exercice 1 — Classer les situations

Indiquez le cas (CCA, PCA, charge à payer, produit à recevoir) et le compte de bilan utilisé.

1. Téléphone de décembre, facture attendue en janvier.
2. Abonnement internet payé en novembre pour six mois.
3. Marchandises facturées à un client en décembre, livrées en janvier.
4. Primes de fin d'année dues au personnel, payées en janvier.
5. Ristourne promise par un fournisseur.
6. Intérêts d'un prêt accordé à un salarié, encaissés en mars.

<details><summary>Voir le corrigé</summary>

| Situation | Cas | Compte de bilan |
|---|---|---|
| 1 | Charge à payer | 4417 |
| 2 | CCA | 3491 |
| 3 | PCA | 4491 |
| 4 | Charge à payer | 4437 |
| 5 | Produit à recevoir | 3417 |
| 6 | Produit à recevoir | 3493 |

</details>

### Exercice 2 — Charges constatées d'avance

La société GARAGE ATLANTIQUE a enregistré en 2025 :

- une prime d'assurance de 33 600 DH, payée le 01/08/2025 pour un an ;
- un loyer de 27 000 DH, payé le 01/12/2025 pour trois mois (compte 6131) ;
- des fournitures de bureau non stockées pour 6 400 DH HT, dont 45 % ne sont pas utilisées.

Calculez et passez les écritures au 31/12/2025.

<details><summary>Voir le corrigé</summary>

- Assurance : 7 mois en 2026 (janvier à juillet) : 33 600 × 7/12 = 19 600 DH.
- Loyer : janvier et février : 27 000 × 2/3 = 18 000 DH.
- Fournitures : 6 400 × 45 % = 2 880 DH.

| Date | Comptes | Débit | Crédit |
|---|---|---|---|
| 31/12/2025 | 3491 Charges constatées d'avance | 40 480 | |
| | 6134 Primes d'assurances | | 19 600 |
| | 6131 Locations et charges locatives | | 18 000 |
| | 61254 Achats de fournitures de bureau | | 2 880 |
| | *Régularisation des charges d'avance* | | |

</details>

### Exercice 3 — Charges à payer

Au 31/12/2025, la société LAITERIE DU GHARB relève (TVA 20 %) :

- réparation effectuée en décembre, facture non reçue : 7 800 DH HT (compte 6133) ;
- matières premières reçues le 27/12, facture non parvenue : 45 000 DH HT ;
- primes du personnel : 32 000 DH ;
- taxe professionnelle : 11 400 DH (compte 61612).

Passez les écritures.

<details><summary>Voir le corrigé</summary>

| Date | Comptes | Débit | Crédit |
|---|---|---|---|
| 31/12/2025 | 6133 Entretien et réparations | 7 800 | |
| | 3458 État, autres comptes débiteurs | 1 560 | |
| | 4417 Fournisseurs, factures non parvenues | | 9 360 |
| | *Réparation de décembre* | | |
| 31/12/2025 | 6121 Achats de matières premières | 45 000 | |
| | 3458 État, autres comptes débiteurs | 9 000 | |
| | 4417 Fournisseurs, factures non parvenues | | 54 000 |
| | *Achat non facturé* | | |
| 31/12/2025 | 6171 Rémunérations du personnel | 32 000 | |
| | 4437 Charges de personnel à payer | | 32 000 |
| | *Primes à payer* | | |
| 31/12/2025 | 61612 Patente (taxe professionnelle) | 11 400 | |
| | 4457 État, impôts et taxes à payer | | 11 400 |
| | *Taxe professionnelle 2025* | | |

</details>

### Exercice 4 — Produits d'avance et produits à recevoir

La société SAHARA SOLAIRE fabrique des panneaux. Au 31/12/2025 (TVA 20 %) :

- facture n° 218 de 84 000 DH HT enregistrée le 23/12 ; un tiers des panneaux sera livré en janvier ;
- panneaux livrés le 28/12 pour 38 500 DH HT, facture à établir ;
- loyer d'un entrepôt donné en location : 30 000 DH encaissés le 01/12 pour cinq mois.

Passez les écritures.

<details><summary>Voir le corrigé</summary>

- Produits finis non livrés : 84 000 / 3 = 28 000 DH.
- Loyer de janvier à avril : 30 000 × 4/5 = 24 000 DH.

| Date | Comptes | Débit | Crédit |
|---|---|---|---|
| 31/12/2025 | 71211 Ventes de produits finis | 28 000 | |
| | 4491 Produits constatés d'avance | | 28 000 |
| | *Panneaux non livrés, facture n° 218* | | |
| 31/12/2025 | 34271 Clients, factures à établir | 46 200 | |
| | 71211 Ventes de produits finis | | 38 500 |
| | 4458 État, autres comptes créditeurs | | 7 700 |
| | *Ventes à facturer* | | |
| 31/12/2025 | 7182 Revenus des immeubles non affectés à l'exploitation | 24 000 | |
| | 4491 Produits constatés d'avance | | 24 000 |
| | *Loyer encaissé d'avance* | | |

</details>

### Exercice 5 — Les réductions commerciales

Au 31/12/2025 (TVA 20 %), la société GROSSISTE DU CENTRE, qui revend des marchandises :

- doit une ristourne de 12 500 DH HT à son client Tazi, avoir à établir ;
- attend une remise de 8 200 DH HT de son fournisseur, avoir non reçu.

Passez les écritures et justifiez le choix des comptes de TVA.

<details><summary>Voir le corrigé</summary>

| Date | Comptes | Débit | Crédit |
|---|---|---|---|
| 31/12/2025 | 7119 RRR accordés par l'entreprise | 12 500 | |
| | 4458 État, autres comptes créditeurs | 2 500 | |
| | 4427 RRR à accorder, avoirs à établir | | 15 000 |
| | *Ristourne au client Tazi* | | |
| 31/12/2025 | 3417 RRR à obtenir, avoirs non encore reçus | 9 840 | |
| | 6119 RRR obtenus sur achats de marchandises | | 8 200 |
| | 3458 État, autres comptes débiteurs | | 1 640 |
| | *Remise à recevoir du fournisseur* | | |

La ristourne au client réduit une vente : on corrige la TVA facturée, donc 4458. La remise du fournisseur réduit un achat : on corrige la TVA récupérable, donc 3458.

</details>

### Exercice 6 — Les intérêts courus

La société a contracté le 01/05/2024 un emprunt bancaire de 720 000 DH à 5 %. Les intérêts sont payés chaque 1er mai. Aucun remboursement du capital n'a encore eu lieu. TVA sur les intérêts : 10 %.

1. Calculez les intérêts courus au 31/12/2025.
2. Passez l'écriture.

<details><summary>Voir le corrigé</summary>

1. De mai à décembre : 8 mois. 720 000 × 5 % × 8/12 = **24 000 DH** HT ; TVA 2 400 DH.
2. Écriture :

| Date | Comptes | Débit | Crédit |
|---|---|---|---|
| 31/12/2025 | 6311 Intérêts des emprunts et dettes | 24 000 | |
| | 3458 État, autres comptes débiteurs | 2 400 | |
| | 4493 Intérêts courus et non échus à payer | | 26 400 |
| | *Intérêts courus 2025* | | |

</details>

### Exercice 7 — Du résultat provisoire au résultat corrigé

Résultat provisoire de 2025 : 134 000 DH. On découvre : assurance d'avance 6 300 DH ; électricité à payer 2 100 DH HT ; vente non livrée 18 000 DH HT ; livraison à facturer 9 500 DH HT ; ristourne à accorder 4 000 DH HT.

Calculez le résultat corrigé.

<details><summary>Voir le corrigé</summary>

134 000 + 6 300 − 2 100 − 18 000 + 9 500 − 4 000 = **125 700 DH**.

Seuls les montants HT interviennent : la TVA passe par des comptes de tiers.

</details>
`,
    resume: md`
## L'essentiel — La régularisation des charges et des produits

- Principe : la **spécialisation des exercices**.
- **CCA** : 3491 au débit, compte de charge au crédit, montant **HT**.
- **PCA** : compte de produit au débit, 4491 au crédit, montant **HT**.
- **Charges à payer** : charge HT + **3458** (TVA) au débit ; dette **TTC** au crédit.
- Comptes de dettes : **4417** factures non parvenues, **4427** RRR à accorder, **4437** personnel, **4457** impôts, **4493** intérêts.
- **Produits à recevoir** : créance **TTC** au débit ; produit HT + **4458** (TVA) au crédit.
- Comptes de créances : **34271** factures à établir, **3417** RRR à obtenir, **3493** intérêts.
- TVA liée à un achat : 3458. TVA liée à une vente : 4458.
- Pas de TVA sur les salaires et les impôts ; TVA de 10 % sur les intérêts bancaires.
- Au 1er janvier, la **contre-passation** inverse l'écriture.
- Sur le résultat, seuls les montants hors taxes ont un effet.
`,
    qcm: [
      { q: "Une assurance de 12 000 DH est payée le 01/09/2025 pour un an. La charge constatée d'avance est de :", choix: ["4 000 DH", "8 000 DH", "12 000 DH", "3 000 DH"], bonne: 1, explication: "De janvier à août 2026 : 8 mois sur 12." },
      { q: "Pour une charge à payer avec facture à recevoir, la TVA est débitée au compte :", choix: ["34552", "4455", "4458", "3458"], bonne: 3, explication: "La facture n'est pas arrivée : le programme impose 3458." },
      { q: "Une facture d'électricité non parvenue est créditée au compte :", choix: ["4417", "4411", "4427", "4493"], bonne: 0, explication: "4417 Fournisseurs, factures non parvenues, pour le montant TTC." },
      { q: "Le compte 3491 est débité pour un montant :", choix: ["TTC", "De TVA seulement", "HT", "Net de l'impôt"], bonne: 2, explication: "La TVA a déjà été enregistrée avec la facture." },
      { q: "Un loyer de 9 000 DH est encaissé le 01/12/2025 pour trois mois. Le produit constaté d'avance est de :", choix: ["3 000 DH", "6 000 DH", "9 000 DH", "4 500 DH"], bonne: 1, explication: "Janvier et février : 2 mois sur 3." },
      { q: "Des marchandises de 10 000 DH HT sont livrées, facture à établir (TVA 20 %). Le compte 34271 est débité de :", choix: ["12 000 DH", "10 000 DH", "2 000 DH", "8 000 DH"], bonne: 0, explication: "La créance est TTC : 10 000 + 2 000." },
      { q: "Une ristourne à accorder à un client est créditée au compte :", choix: ["3417", "4417", "7119", "4427"], bonne: 3, explication: "4427 RRR à accorder, avoirs à établir." },
      { q: "Les primes dues au personnel au 31/12 sont créditées au compte :", choix: ["4457", "4417", "4437", "4491"], bonne: 2, explication: "4437 Charges de personnel à payer, sans TVA." },
      { q: "Emprunt de 200 000 DH à 6 %, échéance chaque 1er septembre. Intérêts courus HT au 31/12 :", choix: ["12 000 DH", "4 000 DH", "3 000 DH", "8 000 DH"], bonne: 1, explication: "4 mois : 200 000 × 6 % × 4/12 = 4 000." },
      { q: "La contre-passation d'une charge constatée d'avance au 1er janvier s'écrit :", choix: ["Charge au débit, 3491 au crédit", "3491 au débit, charge au crédit", "4491 au débit, charge au crédit", "Charge au débit, 5141 au crédit"], bonne: 0, explication: "On inverse l'écriture du 31 décembre : la charge revient dans le nouvel exercice." },
      { q: "Une réduction promise par un fournisseur se traite avec le compte :", choix: ["4427", "4458", "3491", "3417"], bonne: 3, explication: "3417 RRR à obtenir, avoirs non encore reçus." },
      { q: "Une facture non parvenue de 6 000 DH TTC (TVA 20 %) réduit le résultat de :", choix: ["6 000 DH", "1 000 DH", "5 000 DH", "7 200 DH"], bonne: 2, explication: "Seul le montant HT est une charge : 6 000 / 1,2 = 5 000." },
    ],
  },

  "le-calcul-de-l-impot-sur-les-societes-is": {
    cours: md`
## Introduction

ATLAS PACK, société anonyme de Berrechid, termine ses travaux d'inventaire. Son résultat avant impôts est de 862 000 DH. Le directeur applique 20 % et annonce : « Nous devons 172 400 DH. » Le comptable corrige : ce n'est ni la bonne base, ni la fin de l'histoire. Certaines charges ne sont pas admises par l'administration fiscale, et l'entreprise a déjà versé de l'argent en cours d'année.

Ce chapitre suit l'impôt sur les sociétés du calcul au paiement. Le programme répartit le travail : en **droit**, on apprend à calculer l'impôt ; en **comptabilité**, on apprend à l'enregistrer et à le solder. Dans une épreuve de comptabilité, le montant de l'impôt est donc une donnée du sujet. Mais comprendre d'où il vient évite bien des confusions.

> L'**impôt sur les sociétés (IS)** est un impôt direct et annuel qui frappe l'ensemble des produits, bénéfices et revenus des sociétés soumises à cet impôt.

## I. Qui paie l'IS ?

- **Obligatoirement** : les sociétés de capitaux (SA, SARL, société en commandite par actions), les établissements publics à activité lucrative, la plupart des coopératives au-delà de certains seuils.
- **Sur option** : les sociétés en nom collectif et en commandite simple dont les associés sont des personnes physiques.
- **Jamais** : l'entreprise individuelle, dont le bénéfice relève de l'impôt sur le revenu.

## II. Du résultat comptable au résultat fiscal

Le résultat comptable suit le CGNC ; le résultat fiscal suit le Code général des impôts. Le passage se fait hors du journal, dans un tableau.

$$\text{Résultat fiscal} = \text{Résultat avant impôts} + \text{Réintégrations} - \text{Déductions}$$

- Les **réintégrations** sont des charges comptabilisées que l'administration refuse : amendes et pénalités, dépenses personnelles des dirigeants, cadeaux publicitaires de plus de 100 DH l'unité, part de l'amortissement d'une voiture de tourisme qui dépasse le plafond.
- Les **déductions** sont des produits comptabilisés qui ne sont pas imposés une seconde fois, comme les dividendes reçus d'une société marocaine soumise à l'IS.

**Le cas de la voiture de tourisme.** L'amortissement déductible est limité à une valeur de 400 000 DH TTC, sur 5 ans au moins, soit 80 000 DH par an. Une voiture de 500 000 DH TTC donne une dotation de 100 000 DH : on réintègre 20 000 DH.

**Exemple ATLAS PACK, exercice 2026.**

| Élément | + | − |
|---|---|---|
| Résultat avant impôts | 862 000 | |
| Amendes fiscales | 14 000 | |
| Amortissement excédentaire de la voiture | 20 000 | |
| Cadeaux publicitaires non admis | 9 000 | |
| Dividendes reçus | | 45 000 |
| **Totaux** | **905 000** | **45 000** |
| **Résultat fiscal** | **860 000** | |

## III. Le calcul de l'impôt

### 1. Le taux

La réforme fiscale engagée en 2023 a rapproché les taux année après année. Pour les exercices ouverts en 2026, le barème cible s'applique :

| Situation | Taux |
|---|---|
| Bénéfice net inférieur à 100 millions de DH | **20 %** |
| Bénéfice net égal ou supérieur à 100 millions de DH | **35 %** |
| Banques, assurances et organismes assimilés | **40 %** |

ATLAS PACK : 860 000 × 20 % = 172 000 DH.

### 2. La cotisation minimale

> La **cotisation minimale (CM)** est le montant en dessous duquel l'impôt d'une société ne peut pas descendre, même en cas de perte.

$$\text{CM} = \text{Base} \times 0{,}25\,\%$$

La base comprend le chiffre d'affaires HT, les autres produits d'exploitation et les produits financiers. Le minimum est de **3 000 DH**. Les sociétés nouvelles en sont exonérées pendant les 36 premiers mois d'exploitation.

$$\text{IS dû} = \text{le plus élevé des deux montants : IS calculé ou CM}$$

ATLAS PACK a une base de 9 500 000 DH : la CM est de 23 750 DH. L'IS calculé (172 000 DH) est supérieur : l'entreprise doit **172 000 DH**.

## IV. Le paiement : quatre acomptes puis un solde

L'État n'attend pas la fin de l'année. La société verse quatre **acomptes provisionnels**, avant la fin des 3e, 6e, 9e et 12e mois de l'exercice.

$$\text{Acompte} = \text{IS de l'exercice précédent} \times 25\,\%$$

L'IS de 2025 d'ATLAS PACK était de 152 000 DH. Chaque acompte de 2026 est donc de 38 000 DH.

| Date | Comptes | Débit | Crédit |
|---|---|---|---|
| 31/03/2026 | 3453 Acomptes sur impôts sur les résultats | 38 000 | |
| | 5141 Banques | | 38 000 |
| | *1er acompte* | | |

La même écriture est passée en juin, en septembre et en décembre. À la fin de l'année, le compte 3453 est débiteur de 152 000 DH.

## V. La régularisation en fin d'exercice

### 1. Constater l'impôt de l'exercice

| Date | Comptes | Débit | Crédit |
|---|---|---|---|
| 31/12/2026 | 6701 Impôts sur les bénéfices | 172 000 | |
| | 4453 État, impôts sur les résultats | | 172 000 |
| | *IS de l'exercice 2026* | | |

### 2. Imputer les acomptes : le reliquat à verser

L'impôt (172 000) dépasse les acomptes (152 000). La société doit encore un **reliquat** de 20 000 DH.

| Date | Comptes | Débit | Crédit |
|---|---|---|---|
| 31/12/2026 | 4453 État, impôts sur les résultats | 152 000 | |
| | 3453 Acomptes sur impôts sur les résultats | | 152 000 |
| | *Imputation des acomptes* | | |

Le compte 4453 est alors créditeur de 20 000 DH. Le reliquat est versé dans les trois mois qui suivent la clôture : 4453 au débit, 5141 au crédit.

### 3. Le cas inverse : le trop versé

Supposons un IS de 130 000 DH pour 152 000 DH d'acomptes. L'entreprise a versé 22 000 DH de trop. Le programme demande de porter cette créance au débit du compte **3458 État, autres comptes débiteurs**.

| Date | Comptes | Débit | Crédit |
|---|---|---|---|
| 31/12/2026 | 4453 État, impôts sur les résultats | 130 000 | |
| | 3458 État, autres comptes débiteurs | 22 000 | |
| | 3453 Acomptes sur impôts sur les résultats | | 152 000 |
| | *Imputation des acomptes et trop versé* | | |

Le trop versé s'impute sur les acomptes suivants.

| Situation | Calcul | Compte concerné |
|---|---|---|
| IS > acomptes | Reliquat à verser | 4453, solde créditeur |
| IS < acomptes | Trop versé | 3458, solde débiteur |
| IS = acomptes | Rien à régler | Aucun |

## VI. Le résultat net

$$\text{Résultat net} = \text{Résultat avant impôts} - \text{Impôts sur les résultats}$$

ATLAS PACK : 862 000 − 172 000 = **690 000 DH**.

On part du résultat **comptable**, et non du résultat fiscal. Les réintégrations servent seulement à calculer l'impôt : elles ne modifient aucun compte.

### Quand la société est en perte

La société TISSAGES ZAËR subit une perte avant impôts de 80 000 DH, avec une base de CM de 2 400 000 DH. L'IS calculé est nul. La CM est de 6 000 DH : c'est l'impôt dû. Sa perte nette est de 86 000 DH. Le plan comptable réserve à ce cas le compte 6705 Imposition minimale annuelle des sociétés.

## VII. Un cas complet, vu depuis la balance

Un sujet donne : résultat avant impôts 415 000 DH ; IS de l'exercice 83 600 DH ; compte 3453 débiteur de 70 000 DH.

1. IS de l'exercice : 6701 au débit et 4453 au crédit, 83 600 DH.
2. Imputation des acomptes : 4453 au débit et 3453 au crédit, 70 000 DH.
3. Reliquat à verser : 83 600 − 70 000 = 13 600 DH, solde créditeur du compte 4453.
4. Résultat net : 415 000 − 83 600 = 331 400 DH.

Remarquez que 83 600 n'est pas 20 % de 415 000 (83 000). L'écart vient d'une réintégration de 3 000 DH : le résultat fiscal est de 418 000 DH.

## VIII. Les erreurs à éviter

- **Appliquer le taux au résultat comptable** sans réintégrations ni déductions.
- **Oublier la comparaison avec la CM**, surtout quand le bénéfice est faible.
- **Débiter 6701 au moment des acomptes.** Un acompte est une avance à l'État : compte 3453.
- **Retrancher l'impôt du résultat fiscal** pour trouver le résultat net.
- **Laisser le trop versé en 4453 débiteur** : on le transfère en 3458.
- **Calculer les acomptes sur l'IS de l'année en cours**, encore inconnu.

## IX. La méthode à l'examen

1. En comptabilité, repérez l'IS donné et le solde du compte 3453.
2. Comparez : reliquat ou trop versé ?
3. Passez l'écriture de l'IS, puis celle de l'imputation.
4. Calculez le résultat net à partir du résultat avant impôts.
5. En droit, présentez le passage au résultat fiscal dans un tableau à deux colonnes et justifiez chaque ligne en quelques mots.

## X. Trois questions que posent les élèves

**L'IS est-il lui-même déductible ?** Non. L'impôt sur le résultat n'est pas une charge déductible de ce même résultat. C'est pour cela qu'on part toujours du résultat **avant** impôts.

**Pourquoi payer un impôt quand on perd de l'argent ?** La cotisation minimale est la contribution de base de l'entreprise aux services publics. Son montant reste faible par rapport au chiffre d'affaires.

**Le compte 6701 va-t-il dans les charges d'exploitation ?** Non. Il forme à lui seul la rubrique 67 du CPC, placée après le résultat avant impôts.

## Cas guidé — L'année qui suit un trop versé

Reprenons l'hypothèse du trop versé : l'IS de 2026 est de 130 000 DH et le compte 3458 est débiteur de 22 000 DH. Que se passe-t-il en 2027 ?

Chaque acompte de 2027 se calcule sur l'IS de 2026 : 130 000 × 25 % = 32 500 DH. La société utilise d'abord sa créance sur l'État. Le premier versement en banque est donc réduit : 32 500 − 22 000 = 10 500 DH.

| Date | Comptes | Débit | Crédit |
|---|---|---|---|
| 31/03/2027 | 3453 Acomptes sur impôts sur les résultats | 32 500 | |
| | 3458 État, autres comptes débiteurs | | 22 000 |
| | 5141 Banques | | 10 500 |
| | *1er acompte 2027, trop versé imputé* | | |

Les trois acomptes suivants sont versés en totalité. À la fin de 2027, le compte 3453 est débiteur de 130 000 DH, comme si les quatre acomptes avaient été payés par chèque.

Ce cas montre l'intérêt du compte 3458 : l'argent versé en trop n'est pas perdu, il attend d'être utilisé. Il montre aussi que l'acompte dépend du **passé**. Une société dont le bénéfice chute verse des acomptes trop élevés, ce qui pèse sur sa trésorerie au plus mauvais moment.
`,
    exercices: md`
### Exercice 1 — Réintégrer, déduire ou ne rien faire ?

Classez ces éléments, déjà comptabilisés par une société soumise à l'IS.

1. Amende pour infraction au Code de la route : 1 200 DH.
2. Salaires du personnel : 640 000 DH.
3. Dividendes reçus d'une SA marocaine soumise à l'IS : 18 000 DH.
4. Loyer de l'appartement personnel du gérant : 48 000 DH.
5. Dotation aux amortissements d'une machine : 35 000 DH.
6. Cadeaux aux clients d'une valeur unitaire de 250 DH : 10 000 DH.

<details><summary>Voir le corrigé</summary>

| Élément | Traitement | Raison |
|---|---|---|
| 1 | Réintégrer | Les amendes ne sont pas déductibles |
| 2 | Rien | Charge normale d'exploitation |
| 3 | Déduire | Revenu déjà imposé chez la société qui distribue |
| 4 | Réintégrer | Dépense personnelle, sans lien avec l'activité |
| 5 | Rien | Amortissement normal |
| 6 | Réintégrer | Valeur unitaire supérieure à 100 DH |

</details>

### Exercice 2 — Résultat fiscal et IS

La société MENARA FROID communique pour 2026 : résultat avant impôts 540 000 DH ; pénalités 7 500 DH ; dotation d'une voiture de tourisme acquise 600 000 DH TTC, amortie sur 5 ans ; dividendes reçus 32 500 DH ; base de la cotisation minimale 6 200 000 DH.

Calculez le résultat fiscal, l'IS dû et le résultat net.

<details><summary>Voir le corrigé</summary>

- Dotation de la voiture : 120 000 DH ; déductible : 80 000 DH ; à réintégrer : 40 000 DH.
- Résultat fiscal : 540 000 + 7 500 + 40 000 − 32 500 = **555 000 DH**.
- IS calculé : 555 000 × 20 % = 111 000 DH.
- CM : 6 200 000 × 0,25 % = 15 500 DH.
- IS dû : **111 000 DH**.
- Résultat net : 540 000 − 111 000 = **429 000 DH**.

</details>

### Exercice 3 — Quand la cotisation minimale l'emporte

La société COUTURE D'ASILAH réalise en 2026 un résultat fiscal de 22 000 DH, égal à son résultat avant impôts, pour une base de CM de 3 600 000 DH.

1. Calculez l'IS, la CM et l'impôt dû.
2. Quel serait l'impôt dû si la base de la CM était de 900 000 DH et le résultat nul ?

<details><summary>Voir le corrigé</summary>

1. IS : 22 000 × 20 % = 4 400 DH. CM : 3 600 000 × 0,25 % = 9 000 DH. Impôt dû : **9 000 DH**.
2. CM : 900 000 × 0,25 % = 2 250 DH, inférieure au minimum légal. Impôt dû : **3 000 DH**.

</details>

### Exercice 4 — Reliquat à verser

L'IS de 2025 de la société PONTS ET FERS était de 260 000 DH. Celui de 2026 s'élève à 304 000 DH.

1. Calculez le montant d'un acompte et passez l'écriture du premier, le 30/03/2026.
2. Passez les écritures du 31/12/2026.
3. Passez l'écriture de règlement du reliquat, le 25/03/2027.

<details><summary>Voir le corrigé</summary>

1. 260 000 × 25 % = **65 000 DH**.

Questions 2 et 3, les écritures :

| Date | Comptes | Débit | Crédit |
|---|---|---|---|
| 30/03/2026 | 3453 Acomptes sur impôts sur les résultats | 65 000 | |
| | 5141 Banques | | 65 000 |
| | *1er acompte 2026* | | |
| 31/12/2026 | 6701 Impôts sur les bénéfices | 304 000 | |
| | 4453 État, impôts sur les résultats | | 304 000 |
| | *IS de l'exercice 2026* | | |
| 31/12/2026 | 4453 État, impôts sur les résultats | 260 000 | |
| | 3453 Acomptes sur impôts sur les résultats | | 260 000 |
| | *Imputation des acomptes* | | |
| 25/03/2027 | 4453 État, impôts sur les résultats | 44 000 | |
| | 5141 Banques | | 44 000 |
| | *Règlement du reliquat* | | |

</details>

### Exercice 5 — Trop versé

La société RÉGIE DU LITTORAL a versé quatre acomptes de 28 000 DH en 2026. Son IS de l'exercice est de 91 000 DH.

1. Calculez le trop versé.
2. Passez les écritures du 31/12/2026.

<details><summary>Voir le corrigé</summary>

1. Acomptes : 112 000 DH. Trop versé : 112 000 − 91 000 = **21 000 DH**.
2. Écritures :

| Date | Comptes | Débit | Crédit |
|---|---|---|---|
| 31/12/2026 | 6701 Impôts sur les bénéfices | 91 000 | |
| | 4453 État, impôts sur les résultats | | 91 000 |
| | *IS de l'exercice 2026* | | |
| 31/12/2026 | 4453 État, impôts sur les résultats | 91 000 | |
| | 3458 État, autres comptes débiteurs | 21 000 | |
| | 3453 Acomptes sur impôts sur les résultats | | 112 000 |
| | *Imputation des acomptes et trop versé* | | |

</details>

### Exercice 6 — Retrouver les données manquantes

La société NAVAL SERVICES a un résultat net de 388 000 DH pour 2026. Son IS est de 100 000 DH, au taux de 20 %. Ses déductions fiscales sont de 26 000 DH. Le compte 3453 est débiteur de 84 000 DH avant inventaire.

1. Calculez le résultat avant impôts et le résultat fiscal.
2. Déduisez-en le montant des réintégrations.
3. Déterminez le reliquat ou le trop versé, et l'IS de 2025.

<details><summary>Voir le corrigé</summary>

1. Résultat avant impôts : 388 000 + 100 000 = **488 000 DH**. Résultat fiscal : 100 000 / 20 % = **500 000 DH**.
2. 500 000 = 488 000 + réintégrations − 26 000, donc réintégrations = **38 000 DH**.
3. Reliquat à verser : 100 000 − 84 000 = **16 000 DH**. Les quatre acomptes de 25 % représentent l'IS de l'année précédente : **84 000 DH** pour 2025.

</details>
`,
    resume: md`
## L'essentiel — L'impôt sur les sociétés

- L'**IS** frappe le bénéfice des sociétés (SA, SARL…) ; l'entreprise individuelle relève de l'impôt sur le revenu.
- **Résultat fiscal** = résultat avant impôts + réintégrations − déductions.
- À réintégrer : amendes, dépenses personnelles, cadeaux de plus de 100 DH, amortissement excédentaire d'une voiture de tourisme (plafond 400 000 DH TTC sur 5 ans).
- À déduire : dividendes reçus d'une société soumise à l'IS.
- **Taux 2026** : 20 %, 35 % à partir de 100 millions de DH de bénéfice, 40 % pour les banques et assurances.
- **Cotisation minimale** : 0,25 % de la base, au moins 3 000 DH. L'impôt dû est le plus élevé des deux montants.
- **Acomptes** : 4 × 25 % de l'IS de l'exercice précédent, 3453 / 5141.
- **IS de l'exercice** : 6701 / 4453. Imputation des acomptes : 4453 / 3453.
- **Reliquat** : 4453 / 5141. **Trop versé** : transféré au débit de 3458.
- **Résultat net** = résultat avant impôts (comptable) − IS.
- En comptabilité, l'IS est donné par le sujet ; son calcul relève du droit.
`,
    qcm: [
      { q: "Résultat avant impôts 300 000, réintégrations 20 000, déductions 50 000. Le résultat fiscal est :", choix: ["370 000", "330 000", "270 000", "230 000"], bonne: 2, explication: "300 000 + 20 000 − 50 000 = 270 000." },
      { q: "Quel élément faut-il réintégrer ?", choix: ["Une amende fiscale", "Un salaire", "Un dividende reçu", "Une facture d'électricité"], bonne: 0, explication: "Les amendes et pénalités ne sont pas déductibles." },
      { q: "Pour un exercice 2026, un bénéfice fiscal de 700 000 DH est imposé au taux de :", choix: ["31 %", "35 %", "10 %", "20 %"], bonne: 3, explication: "20 % en dessous de 100 millions de DH de bénéfice." },
      { q: "IS calculé 5 000 DH, cotisation minimale 8 000 DH. L'impôt dû est :", choix: ["5 000 DH", "8 000 DH", "13 000 DH", "3 000 DH"], bonne: 1, explication: "On retient le montant le plus élevé." },
      { q: "Le versement d'un acompte d'IS est débité au compte :", choix: ["6701", "4453", "3453", "3458"], bonne: 2, explication: "L'acompte est une avance à l'État, donc une créance." },
      { q: "L'IS de 2025 était de 80 000 DH. Chaque acompte de 2026 est de :", choix: ["20 000 DH", "80 000 DH", "40 000 DH", "25 000 DH"], bonne: 0, explication: "80 000 × 25 % = 20 000." },
      { q: "IS 95 000 DH, acomptes 110 000 DH. Au 31/12 :", choix: ["Reliquat à verser de 15 000 DH", "Rien à enregistrer", "Reliquat de 95 000 DH", "Trop versé de 15 000 DH en 3458"], bonne: 3, explication: "Les acomptes dépassent l'impôt : créance sur l'État." },
      { q: "La constatation de l'IS de l'exercice s'écrit :", choix: ["4453 au débit, 6701 au crédit", "6701 au débit, 4453 au crédit", "6701 au débit, 3453 au crédit", "3453 au débit, 4453 au crédit"], bonne: 1, explication: "Une charge d'impôt et une dette envers l'État." },
      { q: "Résultat avant impôts 250 000, résultat fiscal 280 000, IS 56 000. Le résultat net est :", choix: ["224 000", "200 000", "194 000", "306 000"], bonne: 2, explication: "On part du résultat comptable : 250 000 − 56 000." },
      { q: "Une société en perte paie :", choix: ["La cotisation minimale", "20 % de sa perte", "Aucun impôt, dans tous les cas", "L'impôt sur le revenu"], bonne: 0, explication: "La CM est due même sans bénéfice, hors période d'exonération des sociétés nouvelles." },
      { q: "En comptabilité, au national, le montant de l'IS est :", choix: ["À calculer avec les réintégrations", "Toujours nul", "Égal aux acomptes", "Une information donnée"], bonne: 3, explication: "Le cadre de référence précise que le calcul est traité en droit." },
      { q: "Une voiture de 450 000 DH TTC est amortie sur 5 ans. La part à réintégrer chaque année est de :", choix: ["90 000 DH", "10 000 DH", "50 000 DH", "0 DH"], bonne: 1, explication: "Dotation 90 000 ; maximum admis 80 000 ; excédent 10 000." },
    ],
  },
};
