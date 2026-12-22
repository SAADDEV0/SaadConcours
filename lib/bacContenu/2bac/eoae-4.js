// EOAE — 2ème Bac SGC : la fonction financière.
// Partie propre à la filière Sciences de Gestion Comptable, d'après le cadre de référence du national.
const md = String.raw;

export default {
  "solvabilite-et-rentabilite-de-l-entreprise": {
    cours: md`
## Introduction

Un banquier de Meknès reçoit deux demandes de crédit. La première entreprise gagne beaucoup d'argent, mais elle paie ses fournisseurs avec retard. La seconde paie toujours à l'heure, mais ses bénéfices sont maigres. Laquelle est la plus solide ? Pour répondre, il distingue deux qualités : la **solvabilité**, qui est la capacité de payer, et la **rentabilité**, qui est la capacité de gagner.

La partie « Fonction financière » est propre à la filière **Sciences de Gestion Comptable** et notée 2 points sur 20 au national. La rentabilité y tient une grande place : elle apparaît dans la plupart des sujets récents, sous la forme d'un ratio à **calculer, lire et interpréter**.

## I. La fonction financière

> La **fonction financière** est l'ensemble des activités qui procurent à l'entreprise les ressources dont elle a besoin et qui veillent à leur bonne utilisation.

### Sa place dans l'entreprise

Elle est en relation avec toutes les autres fonctions. L'approvisionnement a besoin d'argent pour acheter, la production pour s'équiper, les ressources humaines pour payer les salaires. La fonction commerciale, elle, apporte l'argent des ventes. Dans une petite entreprise, le patron et son comptable s'en chargent. Dans une grande, une direction financière lui est consacrée.

### Ses rôles

- **Financer les besoins d'exploitation** : stocks, salaires, crédits accordés aux clients.
- **Financer les investissements** : machines, bâtiments, logiciels.
- **Contrôler** l'équilibre financier et la rentabilité.
- **Conseiller** la direction avant une décision importante.

## II. La solvabilité

> La **solvabilité** est la capacité de l'entreprise à payer ses dettes à leur échéance, c'est-à-dire à respecter ses engagements financiers.

### 1. Quels engagements ?

| Engagement | Exemples |
|---|---|
| Opérations courantes | Fournisseurs, salaires, loyer, électricité |
| Dettes envers les partenaires | Banques, associés, sociétés de crédit-bail |
| Prélèvements obligatoires | Impôt sur les sociétés, TVA, cotisations à la CNSS |

### 2. Solvabilité et notoriété

Une entreprise qui paie à temps gagne la **confiance** de ses partenaires. Les fournisseurs lui accordent des délais et de meilleurs prix, les banques lui prêtent plus facilement. À l'inverse, un chèque impayé ou un retard répété ternit rapidement sa réputation. Les fournisseurs exigent alors un paiement comptant, ce qui aggrave encore ses difficultés.

### 3. Le ratio de solvabilité à court terme

$$\text{Solvabilité à court terme} = \frac{\text{Créances} + \text{Trésorerie-actif}}{\text{Dettes à court terme}}$$

Il indique si l'entreprise peut payer ses dettes proches avec l'argent disponible et celui que lui doivent ses clients, **sans vendre ses stocks**.

- **Supérieur à 1** : elle peut payer toutes ses dettes à court terme.
- **Inférieur à 1** : elle risque des difficultés de paiement.

### 4. Le ratio d'autonomie financière

$$\text{Autonomie financière} = \frac{\text{Capitaux propres}}{\text{Dettes}}$$

Il compare l'argent des associés à l'argent emprunté.

- **Supérieur à 1** : l'entreprise se finance surtout par ses propres moyens. Elle est indépendante et peut encore emprunter.
- **Inférieur à 1** : elle dépend de ses créanciers. Une banque hésitera à lui prêter davantage.

> Le calcul des dettes comprend ici les dettes de financement **et** les dettes à court terme. Certains manuels utilisent une autre formule (capitaux propres / financement permanent) : suivez toujours celle que donne le sujet.

## III. La rentabilité

> La **rentabilité** est la capacité de l'entreprise à dégager un résultat à partir des moyens qu'elle utilise.

### 1. Rentabilité et cycle de vie de l'entreprise

| Phase | Rentabilité habituelle |
|---|---|
| Lancement | Faible ou négative : beaucoup de dépenses, peu de clients |
| Croissance | Elle augmente avec les ventes |
| Maturité | Élevée et stable |
| Déclin | Elle recule si l'entreprise n'innove pas |

Une perte la première année n'est donc pas forcément un échec. En revanche, une perte en phase de maturité est un signal d'alarme.

### 2. Les ratios

| Rentabilité | Formule | Question posée |
|---|---|---|
| Financière | $\frac{\text{Résultat net}}{\text{Capitaux propres}}$ | Que rapporte l'argent des associés ? |
| Commerciale (exploitation) | $\frac{\text{Résultat d'exploitation}}{\text{Chiffre d'affaires}}$ | Que laisse l'activité pour 100 DH vendus ? |
| Commerciale (nette) | $\frac{\text{Résultat net}}{\text{Chiffre d'affaires}}$ | Que reste-t-il à la fin pour 100 DH vendus ? |
| Économique | $\frac{\text{Résultat net}}{\text{Capitaux investis}}$ | Que rapportent tous les capitaux utilisés ? |

La rentabilité économique est au programme, mais le cadre de référence ne la retient pas parmi les éléments évalués au national.

## IV. L'exemple de la société ARGILE-SAFI

| Éléments (DH) | 2024 | 2025 |
|---|---|---|
| Créances | 400 000 | 480 000 |
| Trésorerie-actif | 50 000 | 120 000 |
| Dettes à court terme | 500 000 | 500 000 |
| Dettes de financement | 875 000 | 1 000 000 |
| Capitaux propres | 1 100 000 | 1 200 000 |
| Chiffre d'affaires | 3 600 000 | 4 000 000 |
| Résultat d'exploitation | 252 000 | 300 000 |
| Résultat net | 132 000 | 180 000 |

### Les calculs

| Ratio | 2024 | 2025 |
|---|---|---|
| Solvabilité à court terme | 450 000 / 500 000 = **0,90** | 600 000 / 500 000 = **1,20** |
| Autonomie financière | 1 100 000 / 1 375 000 = **0,80** | 1 200 000 / 1 500 000 = **0,80** |
| Rentabilité financière | 132 000 / 1 100 000 = **12 %** | 180 000 / 1 200 000 = **15 %** |
| Rentabilité commerciale (exploitation) | **7 %** | **7,5 %** |
| Rentabilité commerciale (nette) | **3,67 %** | **4,5 %** |

### Lire

- « En 2025, pour 1 DH de dettes à court terme, ARGILE-SAFI dispose de 1,20 DH de créances et de trésorerie. »
- « En 2025, 100 DH de capitaux propres ont rapporté 15 DH de résultat net. »
- « En 2025, 100 DH de ventes ont laissé 4,50 DH de résultat net. »

### Interpréter

La solvabilité s'est nettement améliorée : elle est passée au-dessus de 1, l'entreprise peut désormais payer ses dettes proches. La rentabilité progresse aussi, car le résultat net a augmenté de 36 % alors que les ventes n'ont augmenté que de 11 % : les charges sont mieux maîtrisées. Reste un point faible : l'autonomie financière stagne à 0,80. L'entreprise dépend toujours plus de ses créanciers que de ses associés.

## V. Solvable mais pas rentable, rentable mais pas solvable

| Situation | Exemple | Danger |
|---|---|---|
| Rentable et solvable | Entreprise en bonne santé | Aucun danger immédiat |
| Rentable mais non solvable | Une société de travaux gagne ses marchés, mais ses clients paient après six mois | Cessation des paiements malgré les bénéfices |
| Solvable mais non rentable | Une vieille entreprise vit sur ses réserves | Épuisement progressif des capitaux propres |
| Ni l'un ni l'autre | Pertes et dettes impayées | Redressement ou liquidation judiciaire |

La deuxième situation étonne souvent. Le bénéfice se calcule dès la **vente**, alors que l'argent n'arrive qu'au moment du **paiement**. Une entreprise peut donc afficher un bon résultat et ne pas pouvoir payer ses salaires à la fin du mois.

## VI. Améliorer la situation

**Pour la solvabilité** : réduire le délai accordé aux clients, négocier un délai plus long avec les fournisseurs, diminuer les stocks, augmenter le capital, transformer une dette courte en dette longue.

**Pour la rentabilité** : augmenter les ventes, réviser les prix, réduire les charges inutiles, mieux utiliser les machines, abandonner les produits qui perdent de l'argent.

## VII. La méthode à l'examen

1. **Écrire la formule**, même si elle paraît évidente : elle vaut souvent des points.
2. **Remplacer par les chiffres** du document, dans la bonne unité (attention aux milliers et aux millions de DH).
3. **Donner le résultat** en nombre ou en pourcentage.
4. **Lire** : une phrase avec l'année, le nom de l'entreprise et l'unité.
5. **Interpréter** : comparer à 1, à l'année précédente ou à un concurrent, puis donner une cause.

## VIII. Une réponse complète, rédigée comme sur une copie

**Question.** « Calculez, lisez et interprétez la rentabilité financière d'ARGILE-SAFI en 2024 et en 2025. »

**Formule.** Rentabilité financière = résultat net / capitaux propres × 100.

**Calcul.** 2024 : $\frac{132\,000}{1\,100\,000} \times 100 = 12\ \%$. 2025 : $\frac{180\,000}{1\,200\,000} \times 100 = 15\ \%$.

**Lecture.** En 2025, 100 DH de capitaux propres ont permis à ARGILE-SAFI de réaliser 15 DH de résultat net.

**Interprétation.** La rentabilité financière s'est améliorée de 3 **points** entre 2024 et 2025. Le résultat net a augmenté plus vite (36 %) que les capitaux propres (9 %). L'argent des associés est donc mieux utilisé, ce qui peut attirer de nouveaux investisseurs.

Remarquez le mot « points ». Passer de 12 % à 15 %, c'est gagner 3 points, et non 3 %. En pourcentage, la hausse est de 25 % ($3/12$).

## IX. Les erreurs à éviter

- **Inverser le rapport.** Le résultat est toujours au numérateur. Un taux de rentabilité de 800 % doit vous alerter.
- **Compter les stocks** dans la solvabilité à court terme. La formule du programme ne les retient pas, car il faut d'abord les vendre.
- **Mélanger résultat net et résultat d'exploitation.** Le second ne tient pas compte des intérêts, des opérations exceptionnelles ni de l'impôt.
- **Conclure avec un seul chiffre.** Un taux de 6 % est bon ou mauvais selon le secteur, l'année précédente et les concurrents.

## Trois questions que posent les élèves

**Quel est un bon taux de rentabilité financière ?** Il n'existe pas de seuil unique. Les associés comparent avec un placement sans risque. Si la banque leur offre 3 % sur un dépôt et que l'entreprise rapporte 2 %, le risque n'en vaut pas la peine.

**Pourquoi un grand supermarché a-t-il une rentabilité commerciale très faible ?** Il gagne peu sur chaque article, mais il vend d'énormes quantités. À l'inverse, un bijoutier vend peu et garde une marge élevée sur chaque pièce. Les deux modèles peuvent réussir.

**Une entreprise sans dettes est-elle la meilleure ?** Elle est très solvable, mais elle renonce peut-être à des projets utiles. Si un emprunt coûte 6 % et finance un projet qui rapporte 12 %, s'endetter raisonnablement augmente le gain des associés.
`,
    exercices: md`
### Exercice 1 — Solvabilité ou rentabilité ?

Indiquez la notion concernée : (a) « Nous avons payé la CNSS et la TVA à la date prévue. » (b) « Pour 100 DH vendus, il nous reste 6 DH. » (c) « La banque nous refuse un crédit, car nous avons trop de dettes. » (d) « Les associés ont gagné 14 DH pour 100 DH apportés. »

<details><summary>Voir le corrigé</summary>

(a) Solvabilité. (b) Rentabilité commerciale. (c) Solvabilité (manque d'autonomie financière). (d) Rentabilité financière.

</details>

### Exercice 2 — Calculer et lire les ratios de solvabilité

Société TRANS-ORIENTAL (Oujda), 2025 : créances 620 000 DH ; trésorerie-actif 100 000 DH ; dettes à court terme 900 000 DH ; dettes de financement 600 000 DH ; capitaux propres 1 800 000 DH.

Calculez, lisez et interprétez les deux ratios de solvabilité.

<details><summary>Voir le corrigé</summary>

- **Solvabilité à court terme** : $\frac{620\,000 + 100\,000}{900\,000} = 0{,}80$. Pour 1 DH de dettes à court terme, l'entreprise ne dispose que de 0,80 DH. Elle risque de ne pas pouvoir tout payer à l'échéance.
- **Autonomie financière** : $\frac{1\,800\,000}{1\,500\,000} = 1{,}20$. Les capitaux propres dépassent les dettes : l'entreprise est indépendante.

Bilan : la structure est saine, mais il manque de l'argent à court terme. L'entreprise peut emprunter à long terme pour renforcer sa trésorerie.

</details>

### Exercice 3 — Les ratios de rentabilité

Société MIEL-ATLAS, 2025 : chiffre d'affaires 2 400 000 DH ; résultat d'exploitation 216 000 DH ; résultat net 144 000 DH ; capitaux propres 960 000 DH.

Calculez la rentabilité financière et les deux ratios de rentabilité commerciale. Lisez chaque résultat.

<details><summary>Voir le corrigé</summary>

- Financière : $144\,000 / 960\,000 = 15\ \%$. 100 DH de capitaux propres ont rapporté 15 DH de résultat net.
- Commerciale (exploitation) : $216\,000 / 2\,400\,000 = 9\ \%$. 100 DH de ventes ont laissé 9 DH de résultat d'exploitation.
- Commerciale (nette) : $144\,000 / 2\,400\,000 = 6\ \%$. 100 DH de ventes ont laissé 6 DH de résultat net.

</details>

### Exercice 4 — Comparer deux entreprises

| | Société X | Société Y |
|---|---|---|
| Chiffre d'affaires | 10 000 000 | 4 000 000 |
| Résultat net | 500 000 | 320 000 |
| Capitaux propres | 5 000 000 | 1 600 000 |

1. Quelle société a le plus grand bénéfice ?
2. Laquelle est la plus rentable ? Justifiez avec deux ratios.

<details><summary>Voir le corrigé</summary>

1. X, avec 500 000 DH.
2. **Y**. Rentabilité financière : X = 10 %, Y = 20 %. Rentabilité commerciale nette : X = 5 %, Y = 8 %. Y gagne moins en valeur, mais elle utilise mieux ses moyens. Un montant seul ne permet jamais de comparer deux entreprises de tailles différentes.

</details>

### Exercice 5 — Rentable, mais en difficulté

La société BÂTI-CHAOUIA a réalisé 420 000 DH de bénéfice. Elle doit payer 700 000 DH à ses fournisseurs à la fin du mois. Sa banque affiche 60 000 DH. Ses clients lui doivent 1 500 000 DH, payables dans 90 jours.

1. L'entreprise est-elle rentable ? Peut-elle payer à la fin du mois ?
2. Son ratio de solvabilité à court terme dépasse 1. Expliquez la contradiction.
3. Proposez deux solutions.

<details><summary>Voir le corrigé</summary>

1. Elle est rentable (420 000 DH de bénéfice), mais elle ne peut pas payer : 60 000 DH disponibles contre 700 000 DH à régler.
2. Ratio : $\frac{1\,500\,000 + 60\,000}{700\,000} = 2{,}23$. Il compte les créances comme disponibles, alors qu'elles ne seront encaissées que dans 90 jours. Un ratio ne dit rien sur les **dates** : il faut le compléter par un plan de trésorerie.
3. Céder les créances à une société d'affacturage ou escompter les effets de commerce ; négocier un délai avec les fournisseurs ou un découvert bancaire.

</details>

### Exercice 6 — Type examen : diagnostic financier

| CONSERVES-DAKHLA (en milliers de DH) | 2024 | 2025 |
|---|---|---|
| Chiffre d'affaires | 18 000 | 19 500 |
| Résultat net | 1 260 | 975 |
| Capitaux propres | 9 000 | 9 750 |
| Dettes totales | 6 000 | 7 800 |

1. Calculez la rentabilité financière, la rentabilité commerciale nette et l'autonomie financière.
2. Lisez les résultats de 2025.
3. Rédigez un diagnostic en quelques lignes.

<details><summary>Voir le corrigé</summary>

1. Calculs :

| Ratio | 2024 | 2025 |
|---|---|---|
| Rentabilité financière | 14 % | 10 % |
| Rentabilité commerciale nette | 7 % | 5 % |
| Autonomie financière | 1,50 | 1,25 |

2. En 2025, 100 DH de capitaux propres ont rapporté 10 DH de résultat net ; 100 DH de ventes ont laissé 5 DH de résultat net ; pour 1 DH de dettes, l'entreprise dispose de 1,25 DH de capitaux propres.

3. **Diagnostic** : les ventes progressent de 8,3 %, mais le résultat recule de 22,6 %. Les charges augmentent donc plus vite que les ventes. L'autonomie financière reste satisfaisante, car elle dépasse 1, mais elle baisse : l'entreprise s'est endettée. La priorité est de maîtriser les charges avant de prendre de nouveaux crédits.

</details>
`,
    resume: md`
## L'essentiel — Solvabilité et rentabilité

- **Fonction financière** : trouver des ressources et veiller à leur bonne utilisation.
- **Solvabilité** : capacité à payer ses dettes à l'échéance.
- **Solvabilité à court terme** = (créances + trésorerie-actif) / dettes à court terme ; comparer à 1.
- **Autonomie financière** = capitaux propres / dettes ; au-dessus de 1, l'entreprise est indépendante.
- **Rentabilité** : capacité à dégager un résultat à partir des moyens utilisés.
- **Rentabilité financière** = résultat net / capitaux propres.
- **Rentabilité commerciale** = résultat d'exploitation (ou net) / chiffre d'affaires.
- La rentabilité suit le **cycle de vie** : faible au lancement, élevée à la maturité.
- Une entreprise peut être **rentable mais non solvable**, si ses clients paient tard.
- **Méthode** : formule → calcul → lecture → interprétation.
`,
    qcm: [
      { q: "La solvabilité est la capacité à :", choix: ["Réaliser un bénéfice", "Payer ses dettes à l'échéance", "Augmenter ses ventes", "Recruter"], bonne: 1, explication: "Réaliser un bénéfice relève de la rentabilité." },
      { q: "Créances 300 000, trésorerie-actif 60 000, dettes à court terme 400 000. Le ratio est :", choix: ["1,11", "0,75", "0,90", "0,15"], bonne: 2, explication: "360 000 / 400 000 = 0,90." },
      { q: "Un ratio de solvabilité à court terme de 0,9 signifie que l'entreprise :", choix: ["Risque des difficultés de paiement", "N'a aucune dette", "Est très rentable", "Peut tout payer facilement"], bonne: 0, explication: "Pour 1 DH de dettes, elle ne dispose que de 0,90 DH." },
      { q: "Le ratio d'autonomie financière compare :", choix: ["Les ventes et les achats", "Le résultat et les ventes", "Les stocks et les créances", "Les capitaux propres et les dettes"], bonne: 3, explication: "Il mesure l'indépendance vis-à-vis des créanciers." },
      { q: "Résultat net 90 000, capitaux propres 750 000. La rentabilité financière est :", choix: ["12 %", "8,3 %", "15 %", "9 %"], bonne: 0, explication: "90 000 / 750 000 = 12 %." },
      { q: "Résultat net / chiffre d'affaires mesure la rentabilité :", choix: ["Financière", "Commerciale", "Économique", "Sociale"], bonne: 1, explication: "Elle indique ce qui reste sur 100 DH vendus." },
      { q: "En phase de lancement, la rentabilité est généralement :", choix: ["Maximale", "Stable et élevée", "Faible ou négative", "Sans importance"], bonne: 2, explication: "Les dépenses sont fortes et les clients encore peu nombreux." },
      { q: "Une entreprise rentable peut manquer d'argent parce que :", choix: ["Elle n'a pas de clients", "Son résultat est négatif", "Elle ne paie pas d'impôt", "Ses clients paient avec un long délai"], bonne: 3, explication: "Le bénéfice est constaté à la vente, l'argent arrive au paiement." },
      { q: "Pour améliorer sa solvabilité à court terme, l'entreprise peut :", choix: ["Accorder plus de délai aux clients", "Réduire le délai accordé aux clients", "Augmenter ses stocks", "Payer ses fournisseurs plus tôt"], bonne: 1, explication: "Elle encaisse plus vite ses créances." },
      { q: "« 100 DH de capitaux propres ont rapporté 15 DH de résultat net » est :", choix: ["Une lecture", "Une formule", "Une interprétation", "Une cause"], bonne: 0, explication: "L'interprétation ajoute une comparaison et une explication." },
      { q: "Les cotisations à la CNSS sont :", choix: ["Un produit", "Une créance", "Un prélèvement obligatoire", "Un investissement"], bonne: 2, explication: "Elles font partie des engagements que l'entreprise doit respecter." },
      { q: "X gagne 500 000 DH, Y gagne 300 000 DH. On peut affirmer que :", choix: ["X est plus rentable", "Y est plus rentable", "X et Y ont la même rentabilité", "Il faut des ratios pour comparer"], bonne: 3, explication: "Un montant dépend de la taille de l'entreprise." },
    ],
  },

  "le-financement-du-cycle-d-exploitation": {
    cours: md`
## Introduction

Le 1er mars, une petite usine de confitures d'Azrou paie ses fruits. Elle fabrique pendant deux semaines, garde les pots un mois en magasin, puis les vend à un supermarché qui règle à 60 jours. Entre la sortie d'argent et sa rentrée, plus de trois mois se sont écoulés. Pendant ce temps, il a fallu payer les salaires, l'électricité et le loyer. **Qui a financé cette attente ?** C'est tout l'objet de ce chapitre.

Le cadre de référence du national demande de calculer, lire et interpréter le **besoin en fonds de roulement** dans un cas simple. Il demande aussi de connaître la définition, les avantages et les limites de **cinq moyens de financement**, sans calcul.

## I. Le cycle d'exploitation

> Le **cycle d'exploitation** est l'ensemble des opérations qui se répètent dans l'entreprise, depuis l'achat des matières jusqu'à l'encaissement des ventes.

| Phase | Opérations | Effet sur l'argent |
|---|---|---|
| Approvisionnement | Achat et stockage des matières | Sortie |
| Production | Transformation, salaires, énergie | Sortie |
| Commercialisation | Stockage, vente, livraison, encaissement | Entrée, souvent tardive |

La durée du cycle varie beaucoup. Elle est de quelques heures pour un boulanger, de plusieurs mois pour un constructeur de bateaux. Plus le cycle est long, plus il faut d'argent pour attendre.

Un commerce n'a pas de phase de production : son cycle se limite à l'approvisionnement et à la commercialisation.

## II. Le besoin en fonds de roulement

### 1. La définition

> Le **besoin en fonds de roulement** (BFR) est la somme dont l'entreprise a besoin pour financer le décalage entre ses dépenses et ses recettes d'exploitation.

$$BFR = \text{Actif circulant} - \text{Passif circulant}$$

Dans un cas simple :

$$BFR = \text{Stocks} + \text{Créances clients} - \text{Dettes fournisseurs}$$

- Les **stocks** et les **créances** immobilisent de l'argent : l'entreprise a payé, mais n'a pas encore encaissé.
- Les **dettes fournisseurs** sont une aide : l'entreprise a reçu les biens, mais ne les a pas encore payés.

### 2. L'exemple de CONFITURES-AZROU

| Éléments (DH) | 2024 | 2025 |
|---|---|---|
| Stocks | 280 000 | 350 000 |
| Créances clients | 360 000 | 480 000 |
| Dettes fournisseurs | 340 000 | 410 000 |
| Autres dettes d'exploitation (État, CNSS) | 80 000 | 90 000 |

- BFR 2024 : $280\,000 + 360\,000 - 340\,000 - 80\,000 = 220\,000$ DH.
- BFR 2025 : $350\,000 + 480\,000 - 410\,000 - 90\,000 = 330\,000$ DH.

**Lecture** : en 2025, l'entreprise a besoin de 330 000 DH pour financer son cycle d'exploitation.

**Interprétation** : le besoin a augmenté de 50 %, surtout à cause des créances clients (+ 120 000 DH). L'entreprise vend davantage, mais ses clients paient plus tard, et les fournisseurs ne compensent qu'une partie de cette attente.

### 3. Positif, nul ou négatif ?

| BFR | Signification | Exemple |
|---|---|---|
| Positif | L'exploitation demande de l'argent | La plupart des usines |
| Nul | Les dettes financent exactement les stocks et les créances | Rare |
| Négatif | L'exploitation **fournit** de l'argent | Grande surface : les clients paient à la caisse, les fournisseurs attendent |

### 4. Comment réduire son BFR ?

- **Réduire les stocks** : commander plus souvent, en plus petites quantités.
- **Encaisser plus vite** : raccourcir les délais, demander un acompte, relancer les retardataires.
- **Payer plus tard** : négocier avec les fournisseurs, dans les limites de la loi 69-21.

## III. Les moyens de financement

Quand le fonds de roulement ne suffit pas à couvrir le BFR, l'entreprise utilise des financements à court terme.

### 1. Le crédit fournisseurs

> Le **crédit fournisseurs** est le délai de paiement qu'un fournisseur accorde à son client.

L'entreprise reçoit la marchandise aujourd'hui et paie dans 30, 60 ou 90 jours. C'est le moyen le plus utilisé.

- **Avantages** : simple, sans dossier bancaire, sans garantie, souvent sans intérêt apparent.
- **Limites** : l'acheteur perd l'escompte de règlement ou une partie de la remise ; il devient dépendant du fournisseur ; en cas de retard, il paie des pénalités et abîme sa réputation.

### 2. L'escompte commercial

> L'**escompte** est l'opération par laquelle une banque paie à l'entreprise un effet de commerce **avant son échéance**, en déduisant une commission et des intérêts appelés agios.

L'entreprise possède une lettre de change payable dans 60 jours. Elle la remet à sa banque et reçoit l'argent tout de suite.

- **Avantages** : argent disponible rapidement ; la créance sert de garantie ; l'opération est courante.
- **Limites** : elle coûte des agios ; la banque peut refuser un effet ; si le client ne paie pas à l'échéance, la banque se retourne contre l'entreprise.

> Attention : l'**escompte commercial** (opération bancaire) n'est pas l'**escompte de règlement** (réduction accordée au client qui paie comptant).

### 3. L'affacturage (factoring)

> L'**affacturage** est l'opération par laquelle une entreprise cède ses créances à une société spécialisée, le **factor**, qui les paie immédiatement et se charge du recouvrement.

- **Avantages** : argent rapide ; plus de relances à faire ; le factor peut prendre en charge le risque d'impayé, selon le contrat.
- **Limites** : coût élevé ; le factor choisit les clients qu'il accepte ; la relation avec le client passe en partie par un tiers.

### 4. La facilité de caisse

> La **facilité de caisse** est l'autorisation donnée par la banque d'avoir un compte débiteur pendant **quelques jours**.

Elle couvre un décalage très court, par exemple entre le paiement des salaires, le 28, et l'encaissement des clients, le 3 du mois suivant.

- **Avantages** : souple, rapide, sans formalité à chaque utilisation.
- **Limites** : durée très courte, montant limité, intérêts élevés.

### 5. Le découvert

> Le **découvert** est l'autorisation d'avoir un compte débiteur pendant une période plus longue, de **quelques semaines à quelques mois**.

Il finance un besoin temporaire plus important : une activité saisonnière ou le retard d'un gros client.

- **Avantages** : montant plus élevé, durée plus longue, utilisation selon les besoins.
- **Limites** : intérêts élevés, garanties souvent demandées, la banque peut réduire ou supprimer l'autorisation.

## IV. Comparer et choisir

| Moyen | Qui finance ? | Durée | Point fort | Point faible |
|---|---|---|---|---|
| Crédit fournisseurs | Le fournisseur | 30 à 120 jours | Simple, sans intérêt apparent | Perte des réductions |
| Escompte | La banque | Jusqu'à l'échéance de l'effet | Transforme un effet en argent | Risque si le client ne paie pas |
| Affacturage | Le factor | Jusqu'au paiement du client | Recouvrement délégué | Coût élevé |
| Facilité de caisse | La banque | Quelques jours | Très rapide | Montant et durée limités |
| Découvert | La banque | Quelques semaines ou mois | Plus de temps et d'argent | Intérêts élevés |

Le choix dépend de la **cause** du besoin :

- des clients qui paient par traites : l'escompte ;
- beaucoup de factures et peu de personnel pour les relances : l'affacturage ;
- un décalage de trois jours : la facilité de caisse ;
- une activité saisonnière, comme un hôtel d'Agadir avant l'été : le découvert.

Une règle guide tous ces choix : **on ne finance pas un besoin durable avec un crédit très court**. Si le découvert est utilisé toute l'année, le problème est ailleurs : le fonds de roulement est insuffisant et il faut des ressources stables.

## V. Répondre aux questions du national

- **« Définir »** : une phrase complète, avec le nom des acteurs. Ne remplacez pas la définition par un exemple.
- **« Calculer et lire »** : formule, calcul, puis phrase avec l'année et l'unité.
- **« Donner un avantage et une limite »** : un de chaque, sans se contredire.
- **« Proposer un moyen de financement »** : le choisir, puis le **justifier** avec un élément du document.

Exemple de justification : « Je propose l'escompte, car l'entreprise possède des lettres de change payables dans 90 jours et doit régler ses salaires cette semaine. »

## VI. Un cas suivi du début à la fin

L'atelier CARTABLES-NADOR fabrique pour la rentrée scolaire. Voici ses mouvements d'argent.

| Mois | Encaissements (DH) | Décaissements (DH) | Solde du mois | Solde cumulé |
|---|---|---|---|---|
| Mai | 40 000 | 130 000 | − 90 000 | − 90 000 |
| Juin | 50 000 | 160 000 | − 110 000 | − 200 000 |
| Juillet | 80 000 | 140 000 | − 60 000 | − 260 000 |
| Août | 210 000 | 90 000 | + 120 000 | − 140 000 |
| Septembre | 340 000 | 70 000 | + 270 000 | + 130 000 |

L'atelier gagne de l'argent sur la saison : 130 000 DH à la fin de septembre. Pourtant, il lui manque jusqu'à **260 000 DH** à la fin de juillet.

**Quelle solution ?** La facilité de caisse est trop courte, car le besoin dure quatre mois. L'escompte est impossible : les magasins paieront par virement, sans lettre de change. Le patron combine donc deux moyens. Il négocie 60 jours de délai avec son fournisseur de toile, ce qui réduit les sorties de mai et de juin, et il demande un **découvert** jusqu'en septembre. La banque accepte plus facilement, car le tableau montre **quand** et **comment** elle sera remboursée.

## VII. Les erreurs à éviter

- **Confondre bénéfice et trésorerie.** L'atelier est bénéficiaire et manque d'argent pendant quatre mois.
- **Additionner les dettes** au lieu de les soustraire dans le BFR. Une dette fournisseur réduit le besoin.
- **Dire qu'un BFR élevé est toujours mauvais.** Une entreprise qui grandit a besoin de plus de stocks et accorde plus de crédits. Le problème apparaît quand le BFR augmente beaucoup plus vite que les ventes.
- **Écrire que le crédit fournisseurs est gratuit.** L'acheteur renonce souvent à un escompte : c'est un coût caché.

## Trois questions que posent les élèves

**L'escompte et l'affacturage, est-ce la même chose ?** Non. L'escompte porte sur un effet de commerce, accepté par le client, et c'est une banque qui l'avance. L'affacturage porte sur des factures, et le factor s'occupe aussi de relancer les clients.

**Pourquoi la banque fait-elle payer cher un découvert ?** Elle prête sans savoir exactement quand l'argent reviendra, et souvent sans garantie solide. Elle couvre ce risque par un intérêt plus élevé.

**Un fournisseur peut-il refuser d'accorder un délai ?** Oui. Le crédit fournisseurs repose sur la confiance. Une nouvelle entreprise paie souvent comptant pendant ses premiers mois, puis obtient 30 jours, et enfin 60, si elle respecte ses engagements.
`,
    exercices: md`
### Exercice 1 — Les phases du cycle

Classez ces opérations d'une usine de chaussures de Casablanca dans la phase correspondante : achat du cuir ; couture ; livraison à un magasin ; stockage du cuir ; paiement des ouvriers ; encaissement de la facture ; contrôle des chaussures finies avant emballage.

<details><summary>Voir le corrigé</summary>

- **Approvisionnement** : achat du cuir ; stockage du cuir.
- **Production** : couture ; paiement des ouvriers ; contrôle des chaussures.
- **Commercialisation** : livraison ; encaissement.

</details>

### Exercice 2 — Calculer et lire le BFR

Société LAINE-MIDELT, 2025 : stocks 260 000 DH ; créances clients 390 000 DH ; dettes fournisseurs 310 000 DH ; autres dettes d'exploitation 60 000 DH.

1. Calculez le BFR et lisez le résultat.
2. Les clients paient plus vite et les créances tombent à 250 000 DH. Quel est l'effet ?

<details><summary>Voir le corrigé</summary>

1. $BFR = 260\,000 + 390\,000 - 310\,000 - 60\,000 = 280\,000$ DH. En 2025, l'entreprise a besoin de 280 000 DH pour financer son cycle d'exploitation.
2. Le BFR passe à 140 000 DH, soit une baisse de moitié. L'entreprise libère 140 000 DH, qu'elle peut utiliser autrement.

</details>

### Exercice 3 — Un BFR négatif

Un supermarché de Salé présente : stocks 1 800 000 DH ; créances clients 50 000 DH ; dettes fournisseurs 2 900 000 DH.

1. Calculez le BFR.
2. Expliquez ce résultat.
3. Quel danger existe si les ventes baissent brutalement ?

<details><summary>Voir le corrigé</summary>

1. $1\,800\,000 + 50\,000 - 2\,900\,000 = -1\,050\,000$ DH.
2. Les clients paient à la caisse, alors que les fournisseurs attendent plusieurs semaines. Le supermarché dispose donc de l'argent des fournisseurs : son exploitation lui apporte des ressources.
3. Les nouvelles recettes ne suffiraient plus à payer les achats anciens. L'avantage deviendrait un problème de trésorerie.

</details>

### Exercice 4 — Identifier le moyen de financement

(a) « La banque nous a versé aujourd'hui 97 000 DH pour une traite de 100 000 DH payable dans deux mois. » (b) « Notre compte est débiteur du 28 au 2 de chaque mois, avec l'accord de la banque. » (c) « Une société spécialisée achète nos factures et relance nos clients. » (d) « Le grossiste nous laisse 60 jours pour payer. »

<details><summary>Voir le corrigé</summary>

(a) Escompte commercial : les 3 000 DH sont les agios. (b) Facilité de caisse. (c) Affacturage. (d) Crédit fournisseurs.

</details>

### Exercice 5 — Conseiller une entreprise

Proposez un moyen de financement et justifiez.

1. Un hôtel de Saïdia doit repeindre ses chambres et recruter avant l'été ; ses recettes arriveront en juillet et en août.
2. Une PME de Mohammedia a 180 petits clients professionnels et passe beaucoup de temps à réclamer ses paiements.
3. Une menuiserie possède une lettre de change de 45 000 DH, payable dans 75 jours, et doit payer du bois dans une semaine.

<details><summary>Voir le corrigé</summary>

1. Un **découvert** de quelques mois : le besoin est temporaire et lié à la saison ; il sera remboursé avec les recettes de l'été.
2. L'**affacturage** : le factor avance l'argent et se charge du recouvrement des 180 clients.
3. L'**escompte** : la lettre de change est transformée immédiatement en argent, moins les agios.

</details>

### Exercice 6 — Type examen : la trésorerie de SOTIM

Document : « En 2025, les ventes de la société SOTIM (Fès) ont augmenté de 20 %. Pour gagner de nouveaux clients, elle a allongé les délais de paiement de 30 à 90 jours. Ses stocks sont passés de 500 000 à 700 000 DH, ses créances de 600 000 à 1 100 000 DH, et ses dettes fournisseurs de 450 000 à 550 000 DH. Son compte bancaire est débiteur depuis huit mois. »

1. Calculez le BFR des deux années et interprétez son évolution.
2. Le découvert est-il adapté à cette situation ?
3. Proposez deux actions.

<details><summary>Voir le corrigé</summary>

1. 2024 : $500\,000 + 600\,000 - 450\,000 = 650\,000$ DH. 2025 : $700\,000 + 1\,100\,000 - 550\,000 = 1\,250\,000$ DH. Le BFR a augmenté de **92 %**, bien plus vite que les ventes (+ 20 %). La cause principale est l'allongement des délais accordés aux clients.
2. Non. Un découvert répond à un besoin temporaire. Ici, il dure depuis huit mois et le besoin est devenu durable : cette solution est coûteuse et risquée.
3. Ramener les délais clients à 60 jours et relancer les retardataires ; céder une partie des créances à un factor ; réduire les stocks ; renforcer les ressources stables par un apport des associés ou un emprunt à moyen terme.

</details>
`,
    resume: md`
## L'essentiel — Financer l'exploitation

- **Cycle d'exploitation** : approvisionnement → production → commercialisation, jusqu'à l'encaissement.
- **BFR** : argent nécessaire pour financer le décalage entre dépenses et recettes.
- **BFR** = actif circulant − passif circulant, soit stocks + créances − dettes d'exploitation.
- **BFR négatif** : l'exploitation fournit de l'argent, comme dans une grande surface.
- **Réduire le BFR** : moins de stocks, clients plus rapides, délais fournisseurs négociés.
- **Crédit fournisseurs** : délai accordé par le fournisseur ; simple, mais perte des réductions.
- **Escompte** : la banque paie un effet avant l'échéance ; agios et risque d'impayé.
- **Affacturage** : cession des créances à un factor, qui recouvre ; coût élevé.
- **Facilité de caisse** : quelques jours ; **découvert** : quelques semaines ou mois.
- On ne finance pas un besoin **durable** avec un crédit très court.
`,
    qcm: [
      { q: "Le cycle d'exploitation se termine par :", choix: ["L'achat des matières", "La fabrication", "L'encaissement des ventes", "Le paiement de l'impôt"], bonne: 2, explication: "L'argent revient alors dans l'entreprise." },
      { q: "Stocks 200 000, créances 300 000, dettes fournisseurs 350 000. Le BFR est :", choix: ["150 000 DH", "850 000 DH", "450 000 DH", "− 150 000 DH"], bonne: 0, explication: "200 000 + 300 000 − 350 000 = 150 000 DH." },
      { q: "Un BFR négatif signifie que :", choix: ["L'entreprise est en perte", "Les stocks sont trop élevés", "Les clients paient tard", "L'exploitation fournit de l'argent"], bonne: 3, explication: "Les dettes d'exploitation dépassent les stocks et les créances." },
      { q: "Pour réduire son BFR, l'entreprise peut :", choix: ["Augmenter ses stocks", "Encaisser plus vite ses clients", "Payer plus tôt ses fournisseurs", "Accorder 90 jours à ses clients"], bonne: 1, explication: "Les créances diminuent, donc le besoin aussi." },
      { q: "Le crédit fournisseurs est accordé par :", choix: ["Le fournisseur", "La banque", "L'État", "Le factor"], bonne: 0, explication: "Il s'agit d'un délai de paiement." },
      { q: "L'escompte commercial consiste à :", choix: ["Obtenir une réduction du prix", "Céder un effet à la banque avant l'échéance", "Emprunter à long terme", "Vendre une machine"], bonne: 1, explication: "La banque retient des agios." },
      { q: "Dans l'affacturage, le factor :", choix: ["Fabrique les produits", "Fournit les matières", "Paie les créances et assure leur recouvrement", "Accorde un délai aux fournisseurs"], bonne: 2, explication: "L'entreprise lui cède ses factures." },
      { q: "Un décalage de trois jours entre les salaires et les encaissements se couvre par :", choix: ["Un emprunt sur 7 ans", "Une augmentation de capital", "Un crédit-bail", "Une facilité de caisse"], bonne: 3, explication: "Elle est prévue pour quelques jours." },
      { q: "La différence principale entre découvert et facilité de caisse est :", choix: ["La durée", "La monnaie", "Le client", "Le fournisseur"], bonne: 0, explication: "Le découvert dure plus longtemps." },
      { q: "Une limite de l'affacturage est :", choix: ["Sa lenteur", "Son coût élevé", "L'absence de recouvrement", "La nécessité d'un stock"], bonne: 1, explication: "Le service rendu par le factor est cher." },
      { q: "Une activité saisonnière se finance souvent par :", choix: ["Une émission d'obligations", "La vente des bâtiments", "Un découvert de quelques mois", "Une hausse des stocks"], bonne: 2, explication: "Le besoin est temporaire et prévisible." },
      { q: "Le BFR augmente de 90 % quand les ventes augmentent de 20 %. Il faut d'abord :", choix: ["Distribuer des dividendes", "Embaucher des vendeurs", "Augmenter la publicité", "Vérifier les délais clients et les stocks"], bonne: 3, explication: "Une telle différence vient souvent des créances ou des stocks." },
    ],
  },

  "le-financement-de-l-investissement": {
    cours: md`
## Introduction

Une laiterie d'El Jadida veut acheter une ligne de conditionnement de 3 millions de DH. Elle servira pendant dix ans. Peut-on la payer avec un découvert bancaire de trois mois ? Évidemment non. Un bien qui dure longtemps doit être financé par des ressources qui restent longtemps. Mais lesquelles ? Les bénéfices gardés dans l'entreprise, l'argent de nouveaux associés, une banque, une société de crédit-bail ?

Ce chapitre complète celui sur le financement de l'exploitation. Le national demande la définition, les avantages et les limites de chaque moyen, la **comparaison** de deux d'entre eux, et le calcul du **fonds de roulement** et de la **trésorerie**.

## I. La notion d'investissement

> **Au sens économique**, l'investissement est l'opération qui consiste à acquérir des biens de production pour créer, renouveler ou augmenter la capacité de l'entreprise.

> **Au sens comptable**, l'investissement correspond à l'acquisition d'**immobilisations**, c'est-à-dire de biens durables inscrits à l'actif du bilan (classe 2).

La première définition insiste sur le but, la seconde sur l'enregistrement. Une formation du personnel est un investissement pour l'économiste, mais une charge pour le comptable.

### Selon la nature

| Type | Exemples |
|---|---|
| Matériel (corporel) | Machines, bâtiments, camions |
| Immatériel (incorporel) | Logiciels, brevets, marques, recherche |
| Financier | Titres de participation dans une autre société |

### Selon l'objectif

| Type | But | Exemple |
|---|---|---|
| Création | Lancer l'activité | Construire une première usine |
| Renouvellement | Remplacer un équipement usé | Changer un vieux four |
| Capacité (extension) | Produire davantage | Ajouter une ligne de production |
| Productivité (modernisation) | Produire mieux et moins cher | Installer un robot |

Un même achat peut avoir deux objectifs : la laiterie remplace une vieille machine par une nouvelle, plus rapide. C'est à la fois un renouvellement et un gain de productivité.

## II. Le fonds de roulement

> Le **fonds de roulement** (FR) est la partie des ressources stables qui reste disponible après avoir financé les immobilisations. Elle sert à financer le cycle d'exploitation.

$$FR = \text{Financement permanent} - \text{Actif immobilisé}$$

### La relation avec le BFR et la trésorerie

$$\text{Trésorerie nette} = FR - BFR$$

**Exemple : LAITERIE-DOUKKALA** (en milliers de DH)

| | 2024 | 2025 |
|---|---|---|
| Financement permanent | 6 200 | 7 400 |
| Actif immobilisé | 5 000 | 6 700 |
| **FR** | **1 200** | **700** |
| Actif circulant | 2 600 | 2 900 |
| Passif circulant | 1 700 | 1 800 |
| **BFR** | **900** | **1 100** |
| **Trésorerie nette** | **300** | **− 400** |

**Lecture** : en 2025, après avoir financé ses immobilisations, il reste à l'entreprise 700 000 DH de ressources stables pour son exploitation. Il lui en faudrait 1 100 000. Sa trésorerie nette est donc négative de 400 000 DH.

**Interprétation** : l'entreprise a investi 1 700 000 DH de plus, mais ses ressources stables n'ont augmenté que de 1 200 000 DH. Une partie de l'investissement a été financée par des crédits bancaires à court terme. C'est une situation dangereuse, qu'il faut corriger avec une ressource durable.

| Situation | Trésorerie | Appréciation |
|---|---|---|
| FR > BFR | Positive | Équilibre financier |
| FR = BFR | Nulle | Équilibre fragile |
| FR < BFR | Négative | Dépendance envers la banque |

## III. Les moyens de financement internes

### 1. La capacité d'autofinancement

> La **capacité d'autofinancement** (CAF) est l'ensemble des ressources que l'entreprise dégage de son activité pendant l'exercice et qu'elle peut utiliser pour se financer.

Elle comprend le résultat net et les charges qui ne provoquent aucune sortie d'argent, comme les amortissements. Une fois les **dividendes** payés, il reste l'**autofinancement**.

- **Avantages** : pas d'intérêts à payer, pas de garantie à fournir, indépendance envers les banques, meilleure autonomie financière.
- **Limites** : montant souvent insuffisant pour un grand projet ; il dépend des bénéfices ; les associés reçoivent moins de dividendes et peuvent être mécontents.

## IV. Les moyens de financement externes

### 1. L'augmentation de capital

> L'**augmentation de capital** est l'opération par laquelle une société accroît son capital social grâce à de nouveaux apports.

- **Par apports en numéraire** : les associés, anciens ou nouveaux, versent de l'argent.
- **Par apports en nature** : ils apportent un bien, par exemple un terrain, un bâtiment ou un camion. L'opération renforce l'entreprise, mais ne lui apporte pas d'argent liquide.

**Avantages** : pas de remboursement ni d'intérêts, meilleure autonomie financière, plus grande confiance des banques.

**Limites** : l'arrivée de nouveaux associés peut réduire le pouvoir des anciens ; les bénéfices sont partagés entre plus de personnes ; les formalités sont longues et coûteuses.

### 2. Les dettes financières

**L'emprunt indivis** est accordé par un **seul** prêteur, en général une banque. Il est accessible à toutes les entreprises.

**L'emprunt obligataire** est divisé en titres égaux, les **obligations**, achetés par de nombreux prêteurs. Il est réservé aux grandes sociétés, qui peuvent faire appel à l'épargne du public. L'obligataire est un **créancier** : il reçoit un intérêt, mais ne vote pas à l'assemblée générale, contrairement à l'actionnaire.

| | Avantages | Limites |
|---|---|---|
| Emprunt indivis | Rapide, montant adapté au projet, contrôle conservé par les associés, intérêts déductibles du résultat imposable | Intérêts, garanties exigées, hausse de l'endettement |
| Emprunt obligataire | Sommes très importantes, nombreux prêteurs, contrôle conservé | Réservé aux grandes sociétés, frais et formalités, remboursement obligatoire |

### 3. Le crédit-bail (leasing)

> Le **crédit-bail** est un contrat par lequel une société spécialisée achète un bien et le **loue** à l'entreprise. À la fin du contrat, celle-ci peut acheter le bien pour un prix fixé à l'avance, renouveler la location ou rendre le bien.

L'option d'achat finale s'appelle la **levée d'option**.

- **Avantages** : financement de la totalité du bien sans apport important, réponse rapide, loyers déductibles du résultat imposable, équipement renouvelé facilement.
- **Limites** : coût total souvent supérieur à celui d'un emprunt ; l'entreprise n'est pas propriétaire pendant le contrat ; elle ne peut ni vendre ni modifier le bien ; en cas d'impayé, la société de crédit-bail le reprend.

## V. Comparer les moyens de financement

| Critère | Autofinancement | Augmentation de capital | Emprunt | Crédit-bail |
|---|---|---|---|---|
| Origine | Interne | Externe (associés) | Externe (prêteurs) | Externe (société spécialisée) |
| Remboursement | Non | Non | Oui | Loyers |
| Coût direct | Aucun intérêt | Dividendes futurs | Intérêts | Loyers élevés |
| Autonomie financière | Améliorée | Améliorée | Réduite | Endettement non visible au bilan |
| Contrôle de l'entreprise | Conservé | Parfois partagé | Conservé | Conservé |
| Propriété du bien | Immédiate | Immédiate | Immédiate | Après la levée d'option |

### Comment choisir ?

- Entreprise **déjà très endettée** : augmentation de capital ou autofinancement.
- Associés qui veulent **garder le contrôle** : emprunt ou crédit-bail.
- Matériel qui **vieillit vite**, comme l'informatique : crédit-bail.
- **Grand projet** d'une société cotée : augmentation de capital ou emprunt obligataire.

Dans la réalité, on **combine** les solutions. La laiterie peut financer ses 3 millions de DH avec 900 000 DH d'autofinancement, 600 000 DH d'apports et 1 500 000 DH d'emprunt.

## VI. La méthode pour une question de comparaison

1. **Définir** brièvement les deux moyens.
2. **Choisir trois critères** communs : coût, remboursement, contrôle.
3. **Présenter un tableau**, en répondant pour les deux moyens à chaque critère.
4. **Conclure** selon la situation de l'entreprise décrite dans le document.

Comparer ne signifie pas décrire l'un puis l'autre. Si vous parlez du coût du premier, parlez aussi du coût du second.

## VII. Un cas suivi du début à la fin

LAITERIE-DOUKKALA veut maintenant sa ligne de conditionnement de 3 000 000 DH. Sa trésorerie nette est déjà négative de 400 000 DH. Le directeur étudie trois plans.

| Plan | Contenu | Effet sur le FR | Appréciation |
|---|---|---|---|
| 1 | 3 000 000 DH de crédits à court terme | FR réduit de 3 000 000 DH | Très dangereux |
| 2 | Emprunt de 3 000 000 DH sur 7 ans | FR inchangé | Équilibré, mais la trésorerie reste négative |
| 3 | Emprunt de 2 400 000 DH et augmentation de capital en numéraire de 1 000 000 DH | FR augmenté de 400 000 DH | L'investissement est financé et la trésorerie revient à zéro |

Vérifions le plan 3. Les ressources stables augmentent de 3 400 000 DH et l'actif immobilisé de 3 000 000 DH. Le FR passe de 700 000 à 1 100 000 DH. Le BFR étant de 1 100 000 DH, la trésorerie nette est nulle.

**La leçon** : un bon financement ne se contente pas de payer la machine. Il tient compte de la situation de départ et du besoin d'exploitation. Une nouvelle ligne fera d'ailleurs augmenter les stocks et les créances, et donc le BFR : le directeur doit garder une réserve.

## VIII. Les erreurs à éviter

- **Confondre CAF et autofinancement.** L'autofinancement est ce qui reste de la CAF après le versement des dividendes.
- **Confondre action et obligation.** L'action représente une part du capital, l'obligation une part d'un emprunt.
- **Dire que l'entreprise est propriétaire du bien en crédit-bail.** Elle est locataire jusqu'à la levée d'option.
- **Croire qu'un apport en nature améliore la trésorerie.** Un terrain apporté par un associé augmente le capital, mais ne met pas un dirham à la banque.
- **Oublier le signe.** Un FR de 700 et un BFR de 1 100 donnent une trésorerie de − 400, et non de 400.

## Trois questions que posent les élèves

**L'autofinancement est-il gratuit ?** Il ne coûte pas d'intérêts. Mais cet argent aurait pu être distribué aux associés ou placé ailleurs. S'il finance un mauvais projet, les associés y perdent.

**Pourquoi toutes les entreprises n'émettent-elles pas des obligations ?** L'opération demande une taille importante, des comptes solides, une information du public et des frais élevés. Une petite entreprise s'adresse à sa banque.

**Le crédit-bail existe-t-il seulement pour les machines ?** Non. Il concerne aussi les voitures, le matériel informatique et même les bâtiments : on parle alors de crédit-bail **immobilier**, conclu pour une durée plus longue que le crédit-bail mobilier.

**Peut-on financer un investissement avec le crédit d'un fournisseur ?** Oui, si le vendeur de la machine accepte un paiement étalé sur plusieurs années. Cette dette est alors une ressource durable, à la différence du crédit fournisseurs de 60 jours accordé sur les achats de matières.
`,
    exercices: md`
### Exercice 1 — Classer les investissements

Donnez le type selon la nature et selon l'objectif : (a) une clinique remplace son vieux scanner ; (b) une usine ouvre un second site ; (c) une banque achète un logiciel qui réduit le temps de traitement des dossiers ; (d) un industriel acquiert 40 % du capital d'un fournisseur.

<details><summary>Voir le corrigé</summary>

| Cas | Nature | Objectif |
|---|---|---|
| (a) Scanner | Matériel | Renouvellement |
| (b) Second site | Matériel | Capacité (extension) |
| (c) Logiciel | Immatériel | Productivité |
| (d) 40 % d'un fournisseur | Financier | Contrôle d'une autre société |

Le dernier cas ne correspond à aucun des quatre objectifs productifs : son but est de sécuriser l'approvisionnement.

</details>

### Exercice 2 — FR, BFR et trésorerie

Société PAPIER-SEBOU, 2025 (en DH) : financement permanent 4 500 000 ; actif immobilisé 3 800 000 ; actif circulant 1 900 000 ; passif circulant 1 350 000.

1. Calculez le FR, le BFR et la trésorerie nette.
2. Lisez et interprétez.

<details><summary>Voir le corrigé</summary>

1. $FR = 4\,500\,000 - 3\,800\,000 = 700\,000$ DH ; $BFR = 1\,900\,000 - 1\,350\,000 = 550\,000$ DH ; trésorerie nette $= 150\,000$ DH.
2. Les ressources stables financent toutes les immobilisations et laissent 700 000 DH. Cette somme couvre le besoin d'exploitation (550 000 DH) et laisse 150 000 DH disponibles. L'équilibre financier est respecté.

</details>

### Exercice 3 — Avantage ou limite ?

Associez chaque phrase à un moyen de financement et précisez s'il s'agit d'un avantage ou d'une limite : (a) « Nous n'avons payé aucun intérêt, mais les associés n'ont pas reçu de dividendes. » (b) « Nous utilisons la machine, mais nous n'en serons propriétaires que dans cinq ans. » (c) « De nouveaux actionnaires siègent désormais au conseil. » (d) « La banque a pris une hypothèque sur l'usine. »

<details><summary>Voir le corrigé</summary>

(a) Autofinancement : un avantage (pas d'intérêt) et une limite (pas de dividendes). (b) Crédit-bail : limite. (c) Augmentation de capital : limite pour les anciens associés. (d) Emprunt : limite (garantie exigée).

</details>

### Exercice 4 — Emprunt ou crédit-bail ?

Une société de transport de Tanger veut un camion de 600 000 DH. La banque prête au maximum 70 % du prix. Le crédit-bail finance 100 % du prix. L'entreprise dispose de 90 000 DH.

1. L'emprunt est-il possible ?
2. Comparez les deux solutions selon trois critères.
3. Que conseillez-vous ?

<details><summary>Voir le corrigé</summary>

1. La banque prête $600\,000 \times 70\% = 420\,000$ DH. L'entreprise doit apporter 180 000 DH et n'en possède que 90 000 : l'emprunt seul ne suffit pas.
2. Comparaison :

| Critère | Emprunt | Crédit-bail |
|---|---|---|
| Apport nécessaire | 180 000 DH | Aucun ou faible |
| Propriété du camion | Immédiate | À la levée d'option |
| Coût total | Généralement plus faible | Généralement plus élevé |

3. Le **crédit-bail**, car l'entreprise manque d'apport. Elle garde ses 90 000 DH pour payer le carburant et les salaires.

</details>

### Exercice 5 — Actionnaire ou obligataire ?

M. Alami achète 100 actions d'une société cotée. Mme Bennis achète 100 obligations de la même société. Comparez leur statut, leur revenu, leur droit de vote et leur risque.

<details><summary>Voir le corrigé</summary>

| Critère | Actionnaire | Obligataire |
|---|---|---|
| Statut | Associé (propriétaire d'une part) | Créancier (prêteur) |
| Revenu | Dividende, variable, qui dépend des bénéfices | Intérêt, prévu au contrat |
| Droit de vote | Oui | Non |
| Risque | Plus élevé | Plus faible, car il est payé avant l'actionnaire |

</details>

### Exercice 6 — Type examen : financer une extension

Document : « HOTELS-SOUIRA veut construire une annexe de 8 millions de DH. Ses capitaux propres sont de 5 millions de DH et ses dettes de 9 millions. Ses trois associés, de la même famille, souhaitent garder le contrôle. En 2025, la CAF est de 1,6 million de DH et les dividendes de 0,4 million. »

1. Calculez l'autofinancement et l'autonomie financière.
2. L'entreprise peut-elle emprunter la totalité de la somme ?
3. Proposez une combinaison de moyens de financement et justifiez.

<details><summary>Voir le corrigé</summary>

1. Autofinancement : $1{,}6 - 0{,}4 = 1{,}2$ million de DH. Autonomie financière : $5 / 9 = 0{,}56$.
2. C'est peu probable : ses dettes dépassent déjà largement ses capitaux propres. Avec 8 millions de plus, le ratio tomberait à $5 / 17 = 0{,}29$. La banque refuserait sans doute.
3. Proposition : 1,2 million d'autofinancement ; 3,3 millions d'augmentation de capital souscrite **par les trois associés**, pour garder le contrôle ; 2,5 millions d'emprunt ; 1 million de crédit-bail pour les équipements (cuisine, climatisation). Total : 8 millions. Les ressources propres renforcent la confiance de la banque, et le crédit-bail limite la somme à emprunter. Toute autre combinaison cohérente et justifiée est acceptable.

</details>
`,
    resume: md`
## L'essentiel — Financer l'investissement

- **Investissement**, sens économique : acquérir des biens de production ; sens comptable : acquérir des immobilisations.
- **Nature** : matériel, immatériel, financier ; **objectif** : création, renouvellement, capacité, productivité.
- **FR** = financement permanent − actif immobilisé.
- **Trésorerie nette** = FR − BFR ; elle est négative si FR < BFR.
- **CAF** : ressources dégagées par l'activité ; **autofinancement** = CAF − dividendes.
- **Augmentation de capital** : en numéraire ou en nature ; pas de remboursement, mais contrôle parfois partagé.
- **Emprunt indivis** : un seul prêteur ; **emprunt obligataire** : nombreux prêteurs, grandes sociétés.
- **Crédit-bail** : location avec option d'achat ; finance 100 % du bien, mais coûte plus cher.
- **Actionnaire** = associé qui vote ; **obligataire** = créancier qui reçoit un intérêt.
- Un bien durable se finance par une ressource **stable**.
`,
    qcm: [
      { q: "Au sens comptable, un investissement est :", choix: ["Une charge de l'exercice", "Une acquisition d'immobilisation", "Un achat de matières", "Un dividende"], bonne: 1, explication: "Le bien figure en classe 2, à l'actif." },
      { q: "Acheter un brevet est un investissement :", choix: ["Matériel", "Financier", "Immatériel", "De renouvellement"], bonne: 2, explication: "Un brevet n'a pas d'existence physique." },
      { q: "Ajouter une ligne de production pour vendre plus est un investissement de :", choix: ["Capacité", "Renouvellement", "Recherche", "Placement"], bonne: 0, explication: "Son but est d'augmenter la production." },
      { q: "Financement permanent 900 000, actif immobilisé 750 000. Le FR est :", choix: ["1 650 000 DH", "− 150 000 DH", "750 000 DH", "150 000 DH"], bonne: 3, explication: "900 000 − 750 000 = 150 000 DH." },
      { q: "FR = 150 000, BFR = 210 000. La trésorerie nette est :", choix: ["− 60 000 DH", "+ 60 000 DH", "+ 360 000 DH", "0 DH"], bonne: 0, explication: "150 000 − 210 000 = − 60 000 DH." },
      { q: "L'autofinancement est égal à :", choix: ["CAF + dividendes", "CAF − dividendes", "Résultat − emprunts", "Capital + réserves"], bonne: 1, explication: "C'est la part conservée par l'entreprise." },
      { q: "Un avantage de l'autofinancement est :", choix: ["Un montant illimité", "Des dividendes plus élevés", "L'absence d'intérêts", "L'arrivée de nouveaux associés"], bonne: 2, explication: "L'entreprise utilise ses propres ressources." },
      { q: "Un associé apporte un terrain à la société. C'est une augmentation de capital :", choix: ["En numéraire", "Par emprunt", "Par crédit-bail", "En nature"], bonne: 3, explication: "L'apport est un bien et non de l'argent." },
      { q: "L'emprunt obligataire se distingue de l'emprunt indivis par :", choix: ["L'absence d'intérêt", "Le grand nombre de prêteurs", "L'absence de remboursement", "Le droit de vote des prêteurs"], bonne: 1, explication: "Il est divisé en obligations." },
      { q: "Dans un crédit-bail, pendant le contrat, le bien appartient :", choix: ["À la société de crédit-bail", "À l'entreprise utilisatrice", "Au fournisseur", "À l'État"], bonne: 0, explication: "L'entreprise devient propriétaire si elle lève l'option." },
      { q: "Des associés veulent garder le contrôle. Le moyen le moins adapté est :", choix: ["L'emprunt bancaire", "L'autofinancement", "L'augmentation de capital ouverte à de nouveaux associés", "Le crédit-bail"], bonne: 2, explication: "De nouveaux associés obtiennent des droits de vote." },
      { q: "Financer une machine de dix ans avec un découvert est :", choix: ["Recommandé", "Obligatoire", "Sans risque", "Dangereux, car la ressource est trop courte"], bonne: 3, explication: "Un bien durable exige une ressource stable." },
    ],
  },
};
