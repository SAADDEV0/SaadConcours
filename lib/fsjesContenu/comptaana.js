// Comptabilité analytique (S3) — compléments par chapitre : description SEO, résumé, exercices 2 à 6, QCM.
const md = String.raw;

const chapitres = {
  1: {
    titre: "Introduction à la comptabilité analytique",
    description: "Rôle de la comptabilité analytique, différences avec la comptabilité générale, notion de coût et schéma des coûts en cascade, avec exercices corrigés (S3).",
    resume: md`
## L'essentiel — Introduction à la comptabilité analytique

- La **comptabilité analytique d'exploitation (CAE)**, ou comptabilité de gestion, retraite les charges de la comptabilité générale pour calculer des **coûts**, expliquer le **résultat** par produit et **aider à la décision**.
- Elle est **facultative** (outil interne), alors que la comptabilité générale est **obligatoire** (loi 9-88, CGNC).
- Différence clé : la CG classe les charges **par nature** (achats, personnel…), la CA les classe **par destination** (à quel produit, atelier ou fonction servent-elles ?).
- Un résultat global positif peut **masquer un produit déficitaire** : c'est la raison d'être de la CA.
- Un **coût** = somme de charges relatives à un objet. Il se caractérise par son **objet** (produit, commande, fonction, activité), son **contenu** (complet ou partiel) et son **moment de calcul** (constaté ou préétabli).
- Ne pas confondre **charge** (classe 6), **coût** (interne), **prix** (échange avec un tiers) et **marge** (prix − coût).
- Cascade industrielle : **coût d'achat → coût de production → coût de revient → résultat analytique** (résultat = CA − coût de revient).
- Directe / indirecte (affectation) et fixe / variable (volume d'activité) sont **deux classements indépendants**.
- Le coût de revient porte sur les quantités **vendues** ; les produits non vendus restent en stock au **coût de production**.
- **Familles de méthodes** : coûts complets (tout), coûts variables, coûts spécifiques, coût marginal, coûts préétablis. On choisit la méthode selon la **question posée**.
`,
    exercices: md`
### Exercice 2 — Oasis Conserves : passer de la nature à la destination

La société « Oasis Conserves » (Agadir) relève dans sa comptabilité générale les charges suivantes pour le trimestre (en DH) : achats consommés de matières 520 000 ; charges de personnel 240 000 ; autres charges externes 90 000 ; dotations d'exploitation 60 000.

Le contrôleur de gestion propose les clés de répartition suivantes :

| Charge | Production | Distribution | Administration |
|---|---:|---:|---:|
| Achats consommés de matières | 100 % | — | — |
| Charges de personnel | 60 % | 25 % | 15 % |
| Autres charges externes | 50 % | 30 % | 20 % |
| Dotations d'exploitation | 70 % | 10 % | 20 % |

1. Présentez les charges classées par destination (par fonction).
2. Vérifiez que le total est inchangé et expliquez pourquoi.
3. Quelle information nouvelle ce reclassement apporte-t-il au dirigeant ?

<details><summary>Voir le corrigé</summary>

**1) Charges par fonction**

| Charge | Production | Distribution | Administration | Total |
|---|---:|---:|---:|---:|
| Matières | 520 000 | 0 | 0 | 520 000 |
| Personnel | 144 000 | 60 000 | 36 000 | 240 000 |
| Autres charges externes | 45 000 | 27 000 | 18 000 | 90 000 |
| Dotations | 42 000 | 6 000 | 12 000 | 60 000 |
| **Total** | **751 000** | **93 000** | **66 000** | **910 000** |

Calculs : personnel $240\,000 \times 60\,\% = 144\,000$ ; autres charges externes $90\,000 \times 50\,\% = 45\,000$ ; dotations $60\,000 \times 70\,\% = 42\,000$, etc.

**2)** Le total reste **910 000 DH** : le reclassement ne crée ni ne supprime aucune charge, il change seulement l'angle de lecture (destination au lieu de nature).

**3)** Le dirigeant voit que la fonction production absorbe $751\,000 / 910\,000 \approx 82{,}5\,\%$ des charges, la distribution 10,2 % et l'administration 7,3 %. Il peut suivre chaque fonction, la comparer à un budget et en désigner le responsable, ce que le CPC par nature ne permet pas.

</details>

### Exercice 3 — Dar Tanger Distribution : coût de revient d'une entreprise commerciale

L'entreprise commerciale « Dar Tanger Distribution » revend deux marchandises. Pour le mois de mai :

| Élément | Marchandise A | Marchandise B |
|---|---:|---:|
| Quantités achetées et vendues | 2 000 unités | 1 000 unités |
| Prix d'achat unitaire | 150 DH | 240 DH |
| Frais d'achat directs | 9 000 DH | 6 000 DH |
| Prix de vente unitaire | 190 DH | 290 DH |

Les frais de distribution, communs aux deux marchandises, s'élèvent à 33 500 DH ; ils sont répartis proportionnellement au chiffre d'affaires.

1. Calculez le coût d'achat total et unitaire de chaque marchandise.
2. Répartissez les frais de distribution.
3. Calculez le coût de revient et le résultat analytique de chaque marchandise.
4. Quelle marchandise est la plus rentable en taux de marge sur chiffre d'affaires ?

<details><summary>Voir le corrigé</summary>

**1) Coûts d'achat**
- A : $2\,000 \times 150 + 9\,000 = 309\,000$ DH, soit $154{,}50$ DH l'unité.
- B : $1\,000 \times 240 + 6\,000 = 246\,000$ DH, soit $246$ DH l'unité.

**2) Frais de distribution** — chiffres d'affaires : A $= 2\,000 \times 190 = 380\,000$ DH ; B $= 1\,000 \times 290 = 290\,000$ DH ; total $670\,000$ DH.
- A : $33\,500 \times \dfrac{380\,000}{670\,000} = 19\,000$ DH ;
- B : $33\,500 \times \dfrac{290\,000}{670\,000} = 14\,500$ DH.

**3) Coûts de revient et résultats**

| | A | B | Total |
|---|---:|---:|---:|
| Coût d'achat des marchandises vendues | 309 000 | 246 000 | 555 000 |
| Frais de distribution | 19 000 | 14 500 | 33 500 |
| **Coût de revient** | **328 000** | **260 500** | **588 500** |
| Chiffre d'affaires | 380 000 | 290 000 | 670 000 |
| **Résultat analytique** | **+ 52 000** | **+ 29 500** | **+ 81 500** |

**4)** Taux de résultat : A $= 52\,000 / 380\,000 \approx 13{,}7\,\%$ ; B $= 29\,500 / 290\,000 \approx 10{,}2\,\%$. **A est la plus rentable**, alors que B dégage la plus forte marge unitaire en dirhams ($29{,}50$ DH contre $26$ DH) : il faut toujours préciser le critère de comparaison.

</details>

### Exercice 4 — La boulangerie de Sefrou : quel produit fait vivre le commerce ?

Une boulangerie de Sefrou a vendu en juin 40 000 baguettes à 1,50 DH et 10 000 croissants à 3 DH. Les ingrédients coûtent 0,85 DH par baguette et 1,60 DH par croissant. Les charges indirectes du fournil (21 000 DH) sont réparties selon les heures : 300 h pour les baguettes, 120 h pour les croissants. Tout ce qui est produit est vendu.

1. Calculez le coût d'une heure de fournil.
2. Calculez le coût total et le coût unitaire de chaque produit.
3. Calculez le résultat de chaque produit et le taux de résultat sur chiffre d'affaires.
4. Le boulanger dit : « La baguette rapporte plus, je vais arrêter le croissant. » Qu'en pensez-vous ?

<details><summary>Voir le corrigé</summary>

**1)** $21\,000 / (300 + 120) = 50$ DH par heure.

**2) et 3)**

| Élément | Baguettes | Croissants | Total |
|---|---:|---:|---:|
| Ingrédients | 34 000 | 16 000 | 50 000 |
| Fournil (heures × 50) | 15 000 | 6 000 | 21 000 |
| **Coût total** | **49 000** | **22 000** | **71 000** |
| **Coût unitaire** | **1,225** | **2,20** | |
| Chiffre d'affaires | 60 000 | 30 000 | 90 000 |
| **Résultat** | **11 000** | **8 000** | **19 000** |
| Résultat ÷ CA | 18,3 % | 26,7 % | 21,1 % |

**4)** La baguette rapporte plus **au total**, mais le croissant rapporte plus **par dirham vendu** (26,7 % contre 18,3 %). Sans le croissant, le commerce perdrait 8 000 DH de résultat, et sans doute davantage : une partie des 6 000 DH de fournil resterait à payer. Il faut donc garder les deux.

</details>

### Exercice 5 — Savonnerie de l'Oriental : la cascade complète

Une savonnerie d'Oujda achète en mars 5 000 kg d'huile à 12 DH le kg et paie 5 000 DH de frais d'achat. Elle utilise 4 000 kg d'huile pour fabriquer 30 000 savons. La main-d'œuvre directe s'élève à 18 000 DH et les charges d'atelier à 20 000 DH. Elle vend 25 000 savons à 4,50 DH ; les frais de distribution sont de 10 000 DH. Il n'y a pas de stock initial.

1. Calculez le coût d'achat du kilo d'huile, puis le coût de production d'un savon.
2. Calculez le coût de revient et le résultat analytique du mois.
3. Évaluez les stocks finals d'huile et de savons.

<details><summary>Voir le corrigé</summary>

**1)** Coût d'achat : $5\,000 \times 12 + 5\,000 = 65\,000$ DH, soit $65\,000 / 5\,000 = 13$ DH le kg.

Coût de production : $4\,000 \times 13 + 18\,000 + 20\,000 = 90\,000$ DH, soit $90\,000 / 30\,000 = \mathbf{3\ DH}$ par savon.

**2)** Coût de revient des 25 000 savons **vendus** : $25\,000 \times 3 + 10\,000 = 85\,000$ DH, soit 3,40 DH par savon.

Résultat analytique : $25\,000 \times 4{,}50 - 85\,000 = 112\,500 - 85\,000 = \mathbf{27\,500\ DH}$.

**3)** Huile : $1\,000 \times 13 = 13\,000$ DH. Savons : $5\,000 \times 3 = 15\,000$ DH. Les savons en stock sont évalués au **coût de production**, sans frais de distribution : ils n'ont pas encore été vendus.

</details>

### Exercice 6 — Question de réflexion : deux comptabilités, un seul résultat ?

« La comptabilité analytique est inutile dans une petite entreprise : la comptabilité générale donne déjà le résultat. » Discutez cette affirmation en une quinzaine de lignes, avec un exemple.

<details><summary>Voir le corrigé</summary>

**Introduction.** Au Maroc, la comptabilité générale est obligatoire (loi 9-88) ; la comptabilité analytique est facultative. Un petit entrepreneur peut donc croire qu'il s'en passe sans risque.

**1) Une affirmation en partie juste.** La comptabilité générale donne bien le résultat global. Dans une entreprise qui vend un seul produit, sans atelier ni stock important, un calcul de coût très simple suffit. De plus, un système de coûts prend du temps.

**2) Une affirmation dangereuse.** Le résultat global ne dit pas **d'où** il vient. Un traiteur peut gagner 40 000 DH sur les mariages et en perdre 15 000 sur les plateaux-repas : le CPC n'affiche que 25 000 DH. Sans coût par prestation, il ne sait pas quel prix proposer, quelle activité développer ni quelle commande refuser.

**Conclusion.** La bonne question n'est pas « faut-il une comptabilité analytique ? », mais « de quel niveau de détail a-t-on besoin ? ». Même un tableau mensuel par produit est déjà une forme de comptabilité analytique.

</details>
`,
    qcm: [
      { q: "La comptabilité analytique au Maroc est :", choix: ["Obligatoire pour toutes les sociétés", "Obligatoire pour les seules SA", "Facultative, c'est un outil de gestion interne", "Imposée par le Code général des impôts"], bonne: 2, explication: "Seule la comptabilité générale est obligatoire (loi 9-88) ; la CA est organisée librement." },
      { q: "La comptabilité analytique classe les charges :", choix: ["Par nature", "Par destination", "Par ordre chronologique", "Par fournisseur"], bonne: 1, explication: "Elle cherche à quel produit, atelier ou fonction sert chaque charge." },
      { q: "Le principal destinataire de la comptabilité analytique est :", choix: ["L'administration fiscale", "Les banques", "Les clients", "Les dirigeants et responsables internes"], bonne: 3, explication: "C'est un outil interne d'aide à la décision et de contrôle." },
      { q: "Un coût est :", choix: ["Un montant payé à un fournisseur", "La différence entre un prix de vente et un prix d'achat", "Une somme de charges relatives à un objet (produit, fonction…)", "Un produit de la classe 7"], bonne: 2, explication: "Le coût est un regroupement interne de charges ; le prix résulte d'un échange avec un tiers." },
      { q: "Un coût calculé à l'avance pour servir de norme est un coût :", choix: ["Préétabli", "Historique", "Constaté", "Complet réel"], bonne: 0, explication: "Coût standard ou budgété, comparé ensuite au coût réel." },
      { q: "Dans l'ordre de la cascade industrielle, le coût de production vient :", choix: ["Avant le coût d'achat", "Après le résultat analytique", "Après le coût de revient", "Entre le coût d'achat et le coût de revient"], bonne: 3, explication: "Coût d'achat → coût de production → coût de revient → résultat." },
      { q: "Le loyer d'une usine qui fabrique trois produits est une charge :", choix: ["Directe et variable", "Indirecte et fixe", "Directe et fixe", "Non incorporable"], bonne: 1, explication: "Commune à plusieurs produits (indirecte), indépendante du volume (fixe)." },
      { q: "Le coût de revient se calcule sur :", choix: ["Les quantités produites", "Les quantités achetées", "Les quantités vendues", "Les quantités en stock"], bonne: 2, explication: "Les produits non vendus restent en stock au coût de production." },
      { q: "Une entreprise réalise 120 000 DH de bénéfice global. On peut en conclure que :", choix: ["Au moins un produit est rentable, mais un autre peut être déficitaire", "Tous ses produits sont rentables", "Aucun produit n'est déficitaire", "Son coût de revient est nul"], bonne: 0, explication: "Le résultat global peut masquer un produit en perte, compensé par un autre." },
      { q: "Les stocks de produits finis sont évalués au bilan :", choix: ["Au prix de vente", "Au coût de production", "Au coût de revient", "Au prix d'achat des matières"], bonne: 1, explication: "Coût de production calculé par la comptabilité analytique." },
      { q: "Pour décider d'accepter une petite commande de plus, le coût le plus utile est :", choix: ["Le coût complet", "Le coût d'achat", "Le coût historique", "Le coût marginal"], bonne: 3, explication: "Il mesure le supplément de charges causé par la commande." },
      { q: "Une entreprise fabrique 8 000 articles et en vend 6 500. Les 1 500 articles restants sont évalués :", choix: ["Au coût de production", "Au coût de revient", "Au prix de vente", "À zéro"], bonne: 0, explication: "Les frais de distribution ne concernent que les articles vendus." },
    ],
  },
  2: {
    titre: "Les charges de la comptabilité analytique",
    description: "Charges non incorporables, charges supplétives, différences d'incorporation, charges directes et indirectes, fixes et variables : cours et exercices corrigés.",
    resume: md`
## L'essentiel — Les charges de la comptabilité analytique

- **Charges incorporées = charges de la CG − charges non incorporables + charges supplétives ± différences d'incorporation.**
- **Charges non incorporables (CNI)** : étrangères à l'exploitation normale — charges non courantes (classe 65 : VNA des immobilisations cédées, pénalités, dons, dotations non courantes), dotations aux amortissements des immobilisations en non-valeur, **impôt sur les résultats**.
- **Charges supplétives (CS)** : coûts économiques absents de la CG — **rémunération des capitaux propres** (capitaux propres × taux) et **rémunération de l'exploitant** d'une entreprise individuelle. Ramener le taux annuel à la période (÷ 12 pour un mois).
- **Différences d'incorporation** = charge incorporée − charge comptabilisée : **charges d'usage** (amortissement économique au lieu de l'amortissement comptable) et **charges abonnées** (charge annuelle étalée par douzièmes).
- **Charges directes** : affectées sans calcul à un seul coût. **Charges indirectes** : réparties entre centres d'analyse puis imputées par unités d'œuvre.
- **Charges variables** (proportionnelles à l'activité, coût unitaire constant), **fixes** (constantes dans une structure donnée, coût unitaire décroissant), **semi-variables** ($Y = aX + b$).
- Méthode des points extrêmes : $a = \dfrac{Y_2 - Y_1}{X_2 - X_1}$ et $b = Y_1 - aX_1$.
- Concordance : **Résultat CG = résultat analytique − CNI + CS + produits non incorporables + différences d'incorporation** (prises avec leur signe).
- **Charges de substitution** : elles **remplacent** une charge de la CG (charge d'usage, charge étalée, matière en valeur de remplacement) ; les charges supplétives, elles, **s'ajoutent**.
`,
    exercices: md`
### Exercice 2 — Trier les charges et calculer les charges incorporées

Une entreprise de Kénitra relève, pour le mois de février, les charges suivantes (en DH) :

| Élément | Montant |
|---|---:|
| a) Intérêts d'un emprunt bancaire | 18 000 |
| b) Impôt sur les résultats (acompte du mois) | 64 000 |
| c) Salaires des ouvriers de production | 210 000 |
| d) VNA des immobilisations cédées | 25 000 |
| e) Amende pour infraction routière d'un camion | 1 500 |
| f) Dotations d'exploitation aux amortissements linéaires des machines | 42 000 |
| g) Dotation aux amortissements des frais d'augmentation de capital | 6 000 |
| h) Don à une association locale | 5 000 |
| i) Autres charges d'exploitation courantes | 380 000 |

Par ailleurs, les capitaux propres s'élèvent à 900 000 DH (taux de rémunération : 8 % l'an) et le travail de l'exploitant est estimé à 9 000 DH par mois.

1. Classez chaque élément : incorporable, non incorporable ou supplétif.
2. Calculez le total des charges de la comptabilité générale, les CNI et les CS du mois.
3. Calculez les charges incorporées et vérifiez par un calcul direct.

<details><summary>Voir le corrigé</summary>

**1) Classement**
- **Incorporables** : a) intérêts d'emprunt (charge financière courante, liée au financement de l'exploitation) ; c) salaires ; f) amortissements d'exploitation ; i) autres charges courantes.
- **Non incorporables** : b) IS ; d) VNA des immobilisations cédées ; e) amende ; g) amortissement d'une immobilisation en non-valeur ; h) don.
- **Supplétifs** : rémunération des capitaux propres et du travail de l'exploitant.

**2) Totaux**
- Charges CG : $18\,000 + 64\,000 + 210\,000 + 25\,000 + 1\,500 + 42\,000 + 6\,000 + 5\,000 + 380\,000 = 751\,500$ DH.
- CNI : $64\,000 + 25\,000 + 1\,500 + 6\,000 + 5\,000 = 101\,500$ DH.
- CS : $\dfrac{900\,000 \times 8\,\%}{12} + 9\,000 = 6\,000 + 9\,000 = 15\,000$ DH.

**3) Charges incorporées**

$$751\,500 - 101\,500 + 15\,000 = \mathbf{665\,000\ DH}$$

Vérification : charges incorporables $18\,000 + 210\,000 + 42\,000 + 380\,000 = 650\,000$ DH, plus 15 000 DH de charges supplétives $= 665\,000$ DH ✔.

</details>

### Exercice 3 — Rif Aluminium : décomposer une charge semi-variable

Les charges de l'atelier de découpe de la société « Rif Aluminium » (Nador) ont été les suivantes :

| Mois | Heures-machine | Charges de l'atelier (DH) |
|---|---:|---:|
| Janvier | 6 000 | 97 000 |
| Mars | 9 000 | 127 000 |

1. Décomposez ces charges en partie fixe et partie variable par la méthode des points extrêmes.
2. Prévoyez les charges pour 8 000 heures-machine.
3. Calculez le coût de l'heure-machine à 6 000 h et à 9 000 h. Expliquez l'écart.
4. Au-delà de 10 000 heures, l'entreprise doit louer une machine supplémentaire pour 9 000 DH par mois. Calculez les charges pour 11 000 heures.

<details><summary>Voir le corrigé</summary>

**1)** $a = \dfrac{127\,000 - 97\,000}{9\,000 - 6\,000} = \dfrac{30\,000}{3\,000} = 10$ DH par heure ; $b = 97\,000 - 10 \times 6\,000 = 37\,000$ DH. Les charges s'écrivent $Y = 10X + 37\,000$.

**2)** $Y = 10 \times 8\,000 + 37\,000 = \mathbf{117\,000\ DH}$.

**3)** À 6 000 h : $97\,000 / 6\,000 \approx 16{,}17$ DH ; à 9 000 h : $127\,000 / 9\,000 \approx 14{,}11$ DH. La part variable reste de 10 DH par heure, mais les 37 000 DH de charges fixes sont répartis sur plus d'heures : c'est l'**effet des économies d'échelle** sur les charges fixes.

**4)** La location crée un **palier** de charges fixes : $Y = 10 \times 11\,000 + 37\,000 + 9\,000 = \mathbf{156\,000\ DH}$. Les charges fixes ne sont fixes que dans une structure donnée.

</details>

### Exercice 4 — Charges d'usage et différences d'incorporation

Une imprimerie de Témara utilise deux machines :

| | Machine 1 | Machine 2 |
|---|---:|---:|
| Valeur d'origine (DH) | 900 000 | 840 000 |
| Durée d'amortissement comptable (linéaire) | 10 ans | 7 ans |
| Valeur d'usage estimée (DH) | 900 000 | 1 080 000 |
| Durée probable d'usage | 8 ans | 9 ans |

1. Calculez, par mois, la dotation comptable et la charge d'usage de chaque machine.
2. Calculez la différence d'incorporation totale du mois.
3. Cette différence augmente-t-elle ou diminue-t-elle le résultat analytique ?

<details><summary>Voir le corrigé</summary>

**1)**

| | Machine 1 | Machine 2 | Total |
|---|---:|---:|---:|
| Dotation comptable | 900 000 ÷ 120 = 7 500 | 840 000 ÷ 84 = 10 000 | 17 500 |
| Charge d'usage | 900 000 ÷ 96 = 9 375 | 1 080 000 ÷ 108 = 10 000 | 19 375 |

**2)** $19\,375 - 17\,500 = \mathbf{+\,1\,875\ DH}$. Elle vient uniquement de la machine 1. Pour la machine 2, la valeur et la durée changent, mais les deux effets se compensent exactement.

**3)** La comptabilité analytique incorpore **plus** de charges que la comptabilité générale : le résultat analytique est plus faible de 1 875 DH. Dans la concordance, on ajoutera donc 1 875 DH.

</details>

### Exercice 5 — Du total de la classe 6 aux charges incorporées

Une entreprise de Skhirat a comptabilisé 410 000 DH de charges en janvier. On sait que :
- ce total comprend 12 000 DH de pénalités et de charges non courantes, à ne pas incorporer ;
- la rémunération théorique des capitaux propres est de 8 000 DH par mois ;
- la charge d'usage des machines dépasse la dotation comptable de 2 500 DH ;
- une prime d'assurance **annuelle** de 36 000 DH a été comptabilisée en janvier ;
- un gros entretien de 30 000 DH aura lieu en juin ; l'entreprise l'étale sur les douze mois.

1. Calculez les charges incorporées de janvier.
2. Présentez le passage dans un tableau.
3. Quelle erreur commettrait-on en incorporant directement 410 000 DH ?

<details><summary>Voir le corrigé</summary>

**1) et 2)**

| Élément | Calcul | Montant (DH) |
|---|---|---:|
| Charges de la comptabilité générale | | 410 000 |
| Charges non incorporables | | − 12 000 |
| Charges supplétives | | + 8 000 |
| Différence sur charges d'usage | | + 2 500 |
| Différence sur assurance | 36 000 ÷ 12 − 36 000 = 3 000 − 36 000 | − 33 000 |
| Différence sur entretien | 30 000 ÷ 12 − 0 | + 2 500 |
| **Charges incorporées** | | **378 000** |

**3)** Les produits fabriqués en janvier supporteraient une année entière d'assurance et des pénalités sans rapport avec la fabrication : leur coût serait surestimé de 32 000 DH. Au contraire, les coûts de juin supporteraient seuls l'entretien. Les coûts d'un mois à l'autre ne seraient plus comparables.

</details>

### Exercice 6 — Ajuster une charge semi-variable par les moindres carrés

L'atelier de découpe d'une entreprise de Nouaceur relève sa consommation d'énergie :

| Mois | Heures-machine $x$ | Énergie $y$ (DH) |
|---|---:|---:|
| Janvier | 100 | 5 200 |
| Février | 120 | 5 900 |
| Mars | 140 | 6 500 |
| Avril | 160 | 7 200 |

1. Déterminez la droite $y = ax + b$ par la méthode des moindres carrés.
2. Interprétez $a$ et $b$, puis estimez la charge pour 150 heures.
3. Comparez avec la méthode des points extrêmes.

<details><summary>Voir le corrigé</summary>

**1)** Moyennes : $\bar{x} = 130$ et $\bar{y} = 24\,800 / 4 = 6\,200$.

| $x - \bar{x}$ | $y - \bar{y}$ | Produit | $(x - \bar{x})^2$ |
|---:|---:|---:|---:|
| − 30 | − 1 000 | 30 000 | 900 |
| − 10 | − 300 | 3 000 | 100 |
| 10 | 300 | 3 000 | 100 |
| 30 | 1 000 | 30 000 | 900 |
| **Total** | | **66 000** | **2 000** |

$$a = \frac{66\,000}{2\,000} = 33 \qquad b = 6\,200 - 33 \times 130 = 1\,910$$

Donc $y = 33x + 1\,910$.

**2)** $a$ est la **charge variable** par heure (33 DH) ; $b$ est la **charge fixe** mensuelle (1 910 DH). Pour 150 heures : $33 \times 150 + 1\,910 = \mathbf{6\,860\ DH}$.

**3)** Points extrêmes : $a = (7\,200 - 5\,200) / (160 - 100) \approx 33{,}33$ et $b = 5\,200 - 33{,}33 \times 100 \approx 1\,867$. Pour 150 heures : environ 6 867 DH. Les résultats sont proches ici. Les moindres carrés restent préférables, car ils utilisent **tous** les mois et non deux seulement.

</details>
`,
    qcm: [
      { q: "Les charges incorporées sont égales à :", choix: ["Charges CG + CNI − CS", "Charges CG − CNI + CS ± différences d'incorporation", "Charges CG − CS", "Charges CG + CNI + CS"], bonne: 1, explication: "On retire les charges non incorporables, on ajoute les supplétives et on corrige les différences d'incorporation." },
      { q: "L'impôt sur les résultats est :", choix: ["Une charge incorporable", "Une charge supplétive", "Une différence d'incorporation", "Une charge non incorporable"], bonne: 3, explication: "C'est une répartition du bénéfice, jamais un coût de production." },
      { q: "La rémunération conventionnelle des capitaux propres est une charge :", choix: ["Non incorporable", "Directe", "Supplétive", "Exceptionnelle"], bonne: 2, explication: "Elle n'existe pas en CG ; la CA l'ajoute." },
      { q: "Capitaux propres 1 200 000 DH, taux annuel 10 % : charge supplétive mensuelle ?", choix: ["10 000 DH", "120 000 DH", "12 000 DH", "1 000 DH"], bonne: 0, explication: "1 200 000 × 10 % = 120 000 par an, soit 10 000 par mois." },
      { q: "Une prime d'assurance annuelle de 24 000 DH comptabilisée en janvier est incorporée chaque mois pour :", choix: ["24 000 DH", "0 DH", "12 000 DH", "2 000 DH"], bonne: 3, explication: "Abonnement : 24 000 / 12 = 2 000 DH par mois." },
      { q: "Amortissement comptable 50 000 DH, amortissement économique 40 000 DH : la différence d'incorporation vaut :", choix: ["+ 10 000 DH", "− 10 000 DH", "90 000 DH", "0 DH"], bonne: 1, explication: "Incorporé − comptabilisé = 40 000 − 50 000 = − 10 000 DH." },
      { q: "Une charge indirecte :", choix: ["N'entre pas dans les coûts", "Est affectée directement à un produit", "Est répartie entre centres puis imputée aux coûts", "Est toujours fixe"], bonne: 2, explication: "Elle entre dans les coûts, mais par l'intermédiaire des centres d'analyse." },
      { q: "Quand l'activité augmente, le coût unitaire d'une charge fixe :", choix: ["Diminue", "Reste constant", "Augmente", "Devient variable"], bonne: 0, explication: "Le même total est réparti sur plus d'unités." },
      { q: "Charges : 50 000 DH pour 2 000 h et 62 000 DH pour 3 000 h. Charge variable par heure ?", choix: ["25 DH", "12 DH", "20,67 DH", "6 DH"], bonne: 1, explication: "(62 000 − 50 000) / (3 000 − 2 000) = 12 DH par heure." },
      { q: "Résultat analytique 50 000 DH, CNI 8 000 DH, CS 5 000 DH, pas d'autre écart. Résultat CG ?", choix: ["63 000 DH", "37 000 DH", "53 000 DH", "47 000 DH"], bonne: 3, explication: "50 000 − 8 000 + 5 000 = 47 000 DH." },
      { q: "Une charge d'usage remplace dans les coûts :", choix: ["La dotation aux amortissements", "L'impôt sur les sociétés", "La rémunération de l'exploitant", "La TVA récupérable"], bonne: 0, explication: "C'est une charge de substitution : valeur d'usage divisée par durée probable d'usage." },
      { q: "Une machine a une valeur d'usage de 360 000 DH et une durée probable d'usage de 6 ans. Charge d'usage mensuelle ?", choix: ["3 000 DH", "6 000 DH", "5 000 DH", "60 000 DH"], bonne: 2, explication: "360 000 ÷ 6 ÷ 12 = 5 000 DH." },
    ],
  },
  3: {
    titre: "La méthode des centres d'analyse",
    description: "Tableau de répartition des charges indirectes : répartition primaire et secondaire, prestations réciproques, unités d'œuvre et exercices corrigés.",
    resume: md`
## L'essentiel — La méthode des centres d'analyse

- Les **charges indirectes** transitent par des **centres d'analyse** avant d'être imputées aux coûts : **répartition primaire → répartition secondaire → imputation par unités d'œuvre**.
- **Centres principaux** (approvisionnement, ateliers, distribution) : leurs charges vont aux coûts. **Centres auxiliaires** (administration, entretien, énergie, transport, gestion du personnel) : ils sont vidés dans les autres centres.
- **Répartition primaire** : chaque charge est répartie par une **clé** (surface, effectif, puissance…). Contrôle : somme des totaux primaires = charges indirectes.
- **Répartition en escalier** : chaque centre auxiliaire ne donne qu'aux centres suivants, pas de calcul particulier.
- **Prestations réciproques** : système $A = A_0 + p_E E$ et $E = E_0 + p_A A$ ; on répartit les totaux **après** prestations ($A$, $E$), jamais les totaux primaires.
- **Coût de l'unité d'œuvre = total du centre après répartition secondaire / nombre d'unités d'œuvre.**
- UO usuelles : kg acheté (approvisionnement), heure-machine, heure de MOD, unité produite (ateliers), unité vendue ou 100 DH de CA (distribution). Unité monétaire = **taux de frais**.
- Contrôles : centres auxiliaires à **zéro**, total des centres principaux = total des charges indirectes. Toute **différence d'arrondi** part dans la concordance des résultats.
- **Contrôler l'unité d'œuvre** : la bonne unité est celle dont le quotient charges ÷ quantité reste le plus **stable** d'un mois à l'autre.
`,
    exercices: md`
### Exercice 2 — Répartition en escalier chez Doukkala Plast

L'entreprise « Doukkala Plast » (El Jadida) présente les totaux primaires suivants (en DH) : Énergie 40 000 ; Entretien 26 000 ; Atelier Moulage 110 000 ; Atelier Finition 85 000 ; Distribution 39 000.

- L'Énergie se répartit : 10 % à l'Entretien, 40 % au Moulage, 40 % à la Finition, 10 % à la Distribution.
- L'Entretien se répartit : 50 % au Moulage, 40 % à la Finition, 10 % à la Distribution.

Unités d'œuvre : Moulage, heure-machine (4 700 h) ; Finition, unité produite (5 650 unités) ; Distribution, 100 DH de chiffre d'affaires (CA : 920 000 DH).

1. Pourquoi n'est-il pas nécessaire de poser un système d'équations ?
2. Présentez la répartition secondaire.
3. Calculez le coût des unités d'œuvre.

<details><summary>Voir le corrigé</summary>

**1)** L'Énergie donne à l'Entretien, mais l'Entretien ne donne rien à l'Énergie : il n'y a **pas de réciprocité**. On vide l'Énergie en premier, puis l'Entretien augmenté de sa part d'énergie : c'est une **répartition en escalier**.

**2) Répartition secondaire**

| (DH) | Énergie | Entretien | Moulage | Finition | Distribution |
|---|---:|---:|---:|---:|---:|
| Totaux primaires | 40 000 | 26 000 | 110 000 | 85 000 | 39 000 |
| Énergie | − 40 000 | 4 000 | 16 000 | 16 000 | 4 000 |
| Entretien (26 000 + 4 000) | | − 30 000 | 15 000 | 12 000 | 3 000 |
| **Totaux secondaires** | **0** | **0** | **141 000** | **113 000** | **46 000** |

Contrôle : $141\,000 + 113\,000 + 46\,000 = 300\,000$ DH $= 40\,000 + 26\,000 + 110\,000 + 85\,000 + 39\,000$ ✔.

**3) Coût des unités d'œuvre**
- Moulage : $141\,000 / 4\,700 = \mathbf{30}$ DH l'heure-machine ;
- Finition : $113\,000 / 5\,650 = \mathbf{20}$ DH l'unité produite ;
- Distribution : $46\,000 / 9\,200 = \mathbf{5}$ DH pour 100 DH de CA.

</details>

### Exercice 3 — Prestations réciproques et différences d'arrondi

Une PME de Settat présente les totaux primaires suivants : Administration 36 000 DH ; Entretien 18 000 DH ; Atelier 120 000 DH ; Distribution 30 000 DH.

- Administration : 20 % à l'Entretien, 50 % à l'Atelier, 30 % à la Distribution.
- Entretien : 25 % à l'Administration, 60 % à l'Atelier, 15 % à la Distribution.

Unités d'œuvre : Atelier, heure-machine (4 600 h) ; Distribution, 100 DH de CA (CA : 1 169 200 DH). Les coûts d'UO sont arrondis au centime.

1. Calculez les totaux de l'Administration et de l'Entretien après prestations réciproques.
2. Calculez les totaux secondaires de l'Atelier et de la Distribution.
3. Calculez le coût des unités d'œuvre arrondi, puis les différences d'arrondi.

<details><summary>Voir le corrigé</summary>

**1)** $A = 36\,000 + 0{,}25\,E$ et $E = 18\,000 + 0{,}20\,A$.

$$A = 36\,000 + 0{,}25\,(18\,000 + 0{,}20\,A) = 40\,500 + 0{,}05\,A \;\Rightarrow\; A = \frac{40\,500}{0{,}95} \approx \mathbf{42\,631{,}58\ DH}$$

$$E = 18\,000 + 0{,}20 \times 42\,631{,}58 \approx \mathbf{26\,526{,}32\ DH}$$

**2)**
- Atelier : $120\,000 + 0{,}50 \times 42\,631{,}58 + 0{,}60 \times 26\,526{,}32 = 120\,000 + 21\,315{,}79 + 15\,915{,}79 = \mathbf{157\,231{,}58\ DH}$ ;
- Distribution : $30\,000 + 0{,}30 \times 42\,631{,}58 + 0{,}15 \times 26\,526{,}32 = 30\,000 + 12\,789{,}47 + 3\,978{,}95 = \mathbf{46\,768{,}42\ DH}$.

Contrôle : $157\,231{,}58 + 46\,768{,}42 = 204\,000$ DH $= 36\,000 + 18\,000 + 120\,000 + 30\,000$ ✔.

**3)**
- Atelier : $157\,231{,}58 / 4\,600 = 34{,}1808…$ arrondi à **34,18 DH** ; imputé : $4\,600 \times 34{,}18 = 157\,228$ DH ; différence d'arrondi : $157\,231{,}58 - 157\,228 = 3{,}58$ DH non imputés.
- Distribution : $46\,768{,}42 / 11\,692 = 4{,}00003…$ arrondi à **4,00 DH** ; imputé : $11\,692 \times 4 = 46\,768$ DH ; différence : $0{,}42$ DH non imputés.

Au total, **4 DH de charges n'ont pas été imputés** aux coûts : le résultat analytique est surévalué de 4 DH. Cette différence apparaîtra dans le tableau de concordance (chapitre 6).

</details>

### Exercice 4 — Répartition primaire avec des clés physiques

Une entreprise de Témara répartit trois charges indirectes entre ses trois centres principaux :

| Clé | Approvisionnement | Atelier | Distribution |
|---|---:|---:|---:|
| Énergie (24 000 DH) : kWh | 750 | 3 750 | 1 500 |
| Loyer (18 000 DH) : m² | 100 | 700 | 200 |
| Salaires (50 000 DH) : montants connus | 10 000 | 25 000 | 15 000 |

Unités d'œuvre : 7 400 kg achetés ; 2 630 heures-machine ; 8 200 unités vendues.

1. Calculez le coût du kWh et du m².
2. Présentez le tableau de répartition et le coût des unités d'œuvre.

<details><summary>Voir le corrigé</summary>

**1)** Énergie : $24\,000 / 6\,000 = 4$ DH par kWh. Loyer : $18\,000 / 1\,000 = 18$ DH par m².

**2)**

| Charges | Approvisionnement | Atelier | Distribution | Total |
|---|---:|---:|---:|---:|
| Énergie | 3 000 | 15 000 | 6 000 | 24 000 |
| Loyer | 1 800 | 12 600 | 3 600 | 18 000 |
| Salaires | 10 000 | 25 000 | 15 000 | 50 000 |
| **Total** | **14 800** | **52 600** | **24 600** | **92 000** |
| Nombre d'UO | 7 400 | 2 630 | 8 200 | |
| **Coût de l'UO (DH)** | **2** | **20** | **3** | |

Contrôle : 14 800 + 52 600 + 24 600 = 92 000 ✔. Il n'y a pas de centre auxiliaire, donc pas de répartition secondaire.

</details>

### Exercice 5 — Prestations réciproques ou escalier : quel effet ?

Une entreprise de Benslimane a deux centres auxiliaires et deux ateliers. Totaux primaires : Énergie 43 000 DH, Transport 30 000 DH, Atelier 1 : 120 000 DH, Atelier 2 : 90 000 DH.

| Centre qui donne | Énergie | Transport | Atelier 1 | Atelier 2 |
|---|---:|---:|---:|---:|
| Énergie | — | 10 % | 50 % | 40 % |
| Transport | 20 % | — | 30 % | 50 % |

Unités d'œuvre : 3 110 heures (atelier 1) et 5 100 heures (atelier 2).

1. Faites la répartition secondaire avec les prestations réciproques, puis calculez le coût des unités d'œuvre.
2. Refaites-la « en escalier » : l'énergie est répartie d'abord, et la part du transport destinée à l'énergie est ignorée (le reste est réparti selon 30 et 50).
3. Comparez les deux résultats.

<details><summary>Voir le corrigé</summary>

**1)** Soit $P$ le total de l'énergie et $T$ celui du transport :

$$\begin{cases} P = 43\,000 + 0{,}20\,T \\ T = 30\,000 + 0{,}10\,P \end{cases}$$

$P = 43\,000 + 6\,000 + 0{,}02P$, donc $P = 49\,000 / 0{,}98 = 50\,000$ DH et $T = 35\,000$ DH.

| | Énergie | Transport | Atelier 1 | Atelier 2 |
|---|---:|---:|---:|---:|
| Totaux primaires | 43 000 | 30 000 | 120 000 | 90 000 |
| Énergie | − 50 000 | 5 000 | 25 000 | 20 000 |
| Transport | 7 000 | − 35 000 | 10 500 | 17 500 |
| **Totaux** | **0** | **0** | **155 500** | **127 500** |
| Coût de l'UO | | | **50** | **25** |

Contrôle : 155 500 + 127 500 = 283 000 = total primaire ✔.

**2)** Énergie : 43 000 DH, soit 4 300 au transport, 21 500 à l'atelier 1 et 17 200 à l'atelier 2. Le transport devient 34 300 DH, partagé en 3/8 et 5/8 : 12 862,50 et 21 437,50.

Atelier 1 : $120\,000 + 21\,500 + 12\,862{,}50 = 154\,362{,}50$ DH ; atelier 2 : $90\,000 + 17\,200 + 21\,437{,}50 = 128\,637{,}50$ DH. Total : 283 000 ✔.

**3)** Les deux totaux sont conservés, mais 1 137,50 DH passent de l'atelier 1 à l'atelier 2. L'escalier est plus simple mais moins exact : il oublie que l'énergie consomme du transport. À l'examen, si l'énoncé donne un pourcentage dans les deux sens, il faut poser le **système**.

</details>

### Exercice 6 — L'arrondi du coût de l'unité d'œuvre

Le centre « Perçage » totalise 47 300 DH pour 2 850 heures : 1 650 h pour le produit M et 1 200 h pour le produit N.

1. Calculez le coût de l'heure, arrondi au dixième, puis imputez les charges.
2. Calculez la différence d'arrondi et indiquez son sens.
3. Que se passerait-il si l'on arrondissait à 16 DH ?

<details><summary>Voir le corrigé</summary>

**1)** $47\,300 / 2\,850 \approx 16{,}596$, arrondi à **16,60 DH**. Produit M : $1\,650 \times 16{,}60 = 27\,390$ DH. Produit N : $1\,200 \times 16{,}60 = 19\,920$ DH. Total imputé : 47 310 DH.

**2)** $47\,310 - 47\,300 = +\,10$ DH : **sur-imputation**. Les coûts sont un peu trop élevés, donc le résultat analytique est trop faible de 10 DH. Dans la concordance, on **ajoute** 10 DH.

**3)** Total imputé : $2\,850 \times 16 = 45\,600$ DH, soit une sous-imputation de **1 700 DH**. L'erreur devient importante. Il faut garder au moins un ou deux chiffres après la virgule, ou suivre l'arrondi donné par l'énoncé.

</details>
`,
    qcm: [
      { q: "Les charges qui transitent par les centres d'analyse sont :", choix: ["Les charges directes", "Les charges supplétives uniquement", "Les charges non incorporables", "Les charges indirectes"], bonne: 3, explication: "Les charges directes sont affectées sans passer par les centres." },
      { q: "Un centre auxiliaire :", choix: ["Impute ses charges aux produits par unité d'œuvre", "Est toujours le centre distribution", "Fournit des prestations aux autres centres", "N'a jamais de charges"], bonne: 2, explication: "Ses charges sont réparties entre les autres centres." },
      { q: "Il y a prestations réciproques lorsque :", choix: ["Deux centres auxiliaires se rendent mutuellement des services", "Un centre principal donne à un auxiliaire", "Un centre se donne à lui-même", "Il y a plus de deux centres principaux"], bonne: 0, explication: "Il faut alors poser un système d'équations." },
      { q: "A = 50 000 + 0,1 E et E = 20 000 + 0,2 A. La valeur de A est environ :", choix: ["52 000 DH", "54 000 DH", "50 000 DH", "53 061 DH"], bonne: 3, explication: "A = 50 000 + 0,1 (20 000 + 0,2 A) = 52 000 + 0,02 A, donc A = 52 000 / 0,98 ≈ 53 061 DH." },
      { q: "Après la répartition secondaire, un centre auxiliaire doit présenter un total :", choix: ["Égal à son total primaire", "Nul", "Négatif", "Égal au total de l'entreprise"], bonne: 1, explication: "Il est entièrement vidé dans les autres centres." },
      { q: "Le coût de l'unité d'œuvre est égal à :", choix: ["Total primaire / nombre d'UO", "Nombre d'UO / total du centre", "Total après répartition secondaire / nombre d'UO", "Charges directes / nombre d'UO"], bonne: 2, explication: "On divise le total définitif du centre par son activité." },
      { q: "Une unité d'œuvre adaptée à un atelier très mécanisé est :", choix: ["L'heure-machine", "L'heure de main-d'œuvre directe", "Le kilo acheté", "100 DH de chiffre d'affaires"], bonne: 0, explication: "Dans un atelier mécanisé, les charges suivent le temps de fonctionnement des machines." },
      { q: "Centre distribution 36 000 DH, chiffre d'affaires 900 000 DH. Taux de frais pour 100 DH de CA ?", choix: ["0,04 DH", "4 DH", "40 DH", "25 DH"], bonne: 1, explication: "900 000 / 100 = 9 000 unités ; 36 000 / 9 000 = 4 DH par 100 DH de CA." },
      { q: "La clé de répartition la plus logique pour un loyer est :", choix: ["Le nombre de salariés", "La puissance électrique", "Le chiffre d'affaires", "La surface occupée"], bonne: 3, explication: "Le loyer est proportionnel aux mètres carrés occupés." },
      { q: "Une différence d'arrondi sur le coût des unités d'œuvre :", choix: ["Est reprise dans le tableau de concordance des résultats", "Est ignorée", "Est ajoutée aux charges non incorporables", "Modifie le total primaire"], bonne: 0, explication: "Elle explique un petit écart entre le résultat analytique et le résultat comptable." },
      { q: "Sur trois mois, les charges d'un centre divisées par les heures donnent 40, 41 et 40 DH ; par les kilos, 9, 14 et 11 DH. L'unité à retenir est :", choix: ["Les deux à la fois", "Le kilo", "L'heure", "Aucune unité"], bonne: 2, explication: "Son quotient est le plus stable : les charges varient comme les heures." },
      { q: "Dans une répartition en escalier, on néglige :", choix: ["Les charges directes", "Une partie des prestations réciproques", "Les centres principaux", "Les charges supplétives"], bonne: 1, explication: "Un centre déjà réparti ne reçoit plus rien des suivants." },
    ],
  },
  4: {
    titre: "Le coût d'achat et la gestion des stocks",
    description: "Coût d'achat, fiche de stock en inventaire permanent, CMUP, FIFO, différences d'inventaire et modèle de Wilson : cours et exercices corrigés.",
    resume: md`
## L'essentiel — Coût d'achat et stocks

- **Coût d'achat = prix d'achat net HT + frais accessoires directs (transport, douane, transitaire) + charges du centre approvisionnement.** La TVA récupérable et l'escompte de règlement n'y entrent pas.
- Le centre approvisionnement s'impute sur les quantités **achetées**.
- Inventaire permanent : **stock initial + entrées = sorties + stock final**, en quantités et en valeurs.
- Entrées au **coût d'achat** (matières, marchandises) ou au **coût de production** (produits finis). Le CGNC admet le **CMUP** et le **FIFO** pour évaluer les sorties.
- **CMUP de fin de période** $= \dfrac{\text{valeur SI} + \text{valeur des entrées}}{\text{quantité SI} + \text{quantités entrées}}$ : un calcul unique, stock initial compris.
- **CMUP après chaque entrée** : nouveau coût moyen à chaque entrée ; coûts connus en temps réel.
- **FIFO** : on épuise d'abord les lots les plus anciens ; le stock final est composé des lots récents.
- Prix en **hausse** : FIFO donne les sorties les plus faibles et le résultat le plus élevé ; en **baisse**, l'inverse. La méthode ne change pas le total SI + entrées.
- **Mali** (stock réel < théorique) et **boni** d'inventaire : évalués au CMUP, repris dans le tableau de concordance.
- **Facture** : on déduit les réductions commerciales (remise, rabais, ristourne), jamais l'escompte ; on écarte la TVA récupérable et les emballages consignés.
`,
    exercices: md`
### Exercice 2 — Coût d'achat d'un tissu importé

La société « Casablanca Confection » importe 10 000 mètres de tissu. Les éléments de l'opération sont les suivants :
- prix catalogue : 50 DH le mètre ; remise de 10 % ; escompte de 2 % pour règlement comptant ;
- droits de douane : 11 250 DH ; honoraires du transitaire : 3 750 DH ; transport du port à l'usine : 5 000 DH ;
- TVA à l'importation : 20 %, récupérable ;
- centre approvisionnement : 0,80 DH par mètre acheté.

1. Calculez le prix d'achat net.
2. Calculez le coût d'achat total et unitaire.
3. Justifiez le traitement de l'escompte et de la TVA.

<details><summary>Voir le corrigé</summary>

**1)** Prix brut : $10\,000 \times 50 = 500\,000$ DH ; remise : $500\,000 \times 10\,\% = 50\,000$ DH ; **prix d'achat net : 450 000 DH**.

**2) Coût d'achat**

| Élément | Montant (DH) |
|---|---:|
| Prix d'achat net | 450 000 |
| Droits de douane | 11 250 |
| Transitaire | 3 750 |
| Transport | 5 000 |
| Centre approvisionnement ($10\,000 \times 0{,}80$) | 8 000 |
| **Coût d'achat** | **478 000** |

Coût unitaire : $478\,000 / 10\,000 = \mathbf{47{,}80\ DH}$ le mètre.

**3)** L'escompte (2 % de 450 000 = 9 000 DH) récompense un paiement rapide : c'est un **produit financier**, il ne réduit pas le coût d'achat. La TVA est **récupérable** : elle sera déduite de la TVA collectée, ce n'est pas un coût pour l'entreprise.

</details>

### Exercice 3 — Dar Smartphones : CMUP ou FIFO en période de baisse des prix

L'entreprise commerciale « Dar Smartphones » (Casablanca) revend un modèle de téléphone. En janvier :

| Date | Opération |
|---|---|
| 01/01 | Stock initial : 50 unités à 3 000 DH |
| 10/01 | Achat : 100 unités au coût d'achat de 2 850 DH |
| 20/01 | Vente : 120 unités à 3 600 DH |
| 25/01 | Achat : 50 unités au coût d'achat de 2 700 DH |
| 30/01 | Vente : 60 unités à 3 500 DH |

1. Calculez le coût d'achat des téléphones vendus et le stock final au CMUP de fin de période.
2. Même question selon FIFO.
3. Calculez la marge dégagée selon chaque méthode et expliquez l'écart.

<details><summary>Voir le corrigé</summary>

**1) CMUP de fin de période**

$$\text{CMUP} = \frac{50 \times 3\,000 + 100 \times 2\,850 + 50 \times 2\,700}{50 + 100 + 50} = \frac{150\,000 + 285\,000 + 135\,000}{200} = \frac{570\,000}{200} = 2\,850\ DH$$

Unités vendues : $120 + 60 = 180$. Coût d'achat des ventes : $180 \times 2\,850 = \mathbf{513\,000\ DH}$ ; stock final : $20 \times 2\,850 = \mathbf{57\,000\ DH}$.

**2) FIFO**
- Vente du 20/01 : $50 \times 3\,000 + 70 \times 2\,850 = 150\,000 + 199\,500 = 349\,500$ DH ; reste 30 unités à 2 850 DH.
- Vente du 30/01 : $30 \times 2\,850 + 30 \times 2\,700 = 85\,500 + 81\,000 = 166\,500$ DH ; reste 20 unités à 2 700 DH.
- Coût d'achat des ventes : $\mathbf{516\,000\ DH}$ ; stock final : $20 \times 2\,700 = \mathbf{54\,000\ DH}$.

**3) Marges**

Chiffre d'affaires : $120 \times 3\,600 + 60 \times 3\,500 = 432\,000 + 210\,000 = 642\,000$ DH.

| Méthode | Coût des ventes | Marge |
|---|---:|---:|
| CMUP | 513 000 | **129 000** |
| FIFO | 516 000 | **126 000** |

Les prix d'achat **baissent** (3 000 → 2 850 → 2 700 DH). FIFO fait sortir d'abord les lots anciens, les plus chers : le coût des ventes est plus élevé et la marge plus faible de 3 000 DH, alors que le stock final est évalué plus bas (54 000 contre 57 000 DH). La somme coût des ventes + stock final reste égale à 570 000 DH dans les deux cas.

</details>

### Exercice 4 — Une fiche de stock, trois méthodes

Un grossiste de Khémisset suit un article en février :

| Date | Mouvement | Quantité | Coût unitaire |
|---|---|---:|---:|
| 1ᵉʳ | Stock initial | 200 | 50 DH |
| 6 | Entrée | 300 | 55 DH |
| 12 | Sortie | 350 | |
| 18 | Entrée | 250 | 58 DH |
| 25 | Sortie | 200 | |

1. Évaluez les sorties et le stock final au CMUP de fin de période.
2. Même question au CMUP après chaque entrée.
3. Même question en FIFO.
4. Classez les méthodes selon le coût des sorties et expliquez.

<details><summary>Voir le corrigé</summary>

Total disponible : 750 unités pour $10\,000 + 16\,500 + 14\,500 = 41\,000$ DH. Sorties : 550 ; stock final : 200.

**1)** CMUP $= 41\,000 / 750 \approx 54{,}67$ DH. Sorties : $550 \times 41\,000 / 750 \approx 30\,066{,}67$ DH ; stock final : 10 933,33 DH.

**2)** Après l'entrée du 6 : $26\,500 / 500 = 53$ DH ; sortie du 12 : $350 \times 53 = 18\,550$ DH ; reste 150 unités pour 7 950 DH.
Après l'entrée du 18 : $(7\,950 + 14\,500) / 400 = 56{,}125$ DH ; sortie du 25 : 11 225 DH.
Total des sorties : **29 775 DH** ; stock final : 11 225 DH.

**3)** Sortie du 12 : $200 \times 50 + 150 \times 55 = 18\,250$ DH. Sortie du 25 : $150 \times 55 + 50 \times 58 = 11\,150$ DH. Total : **29 400 DH** ; stock final : $200 \times 58 = 11\,600$ DH.

**4)**

| Méthode | Sorties | Stock final |
|---|---:|---:|
| FIFO | 29 400 | 11 600 |
| CMUP après chaque entrée | 29 775 | 11 225 |
| CMUP de fin de période | 30 066,67 | 10 933,33 |

Le total est toujours 41 000 DH. Les prix montent : FIFO sort d'abord les lots les moins chers, donc ses sorties sont les plus faibles et son stock final le plus élevé.

</details>

### Exercice 5 — Modèle de Wilson : faut-il accepter la remise ?

Une entreprise de Tiflet consomme 14 400 pièces par an, achetées 40 DH l'unité. Passer une commande coûte 200 DH. Le coût de possession annuel est de 10 % de la valeur du stock moyen. Le fournisseur propose 2 % de remise pour toute commande d'au moins 3 600 pièces.

1. Calculez la quantité économique et le nombre de commandes par an, sans remise.
2. Calculez le coût total annuel (achat, commande, possession), sans remise.
3. Calculez le coût total avec des commandes de 3 600 pièces. Faut-il accepter ?

<details><summary>Voir le corrigé</summary>

**1)** Coût de possession d'une pièce : $40 \times 10\,\% = 4$ DH.

$$Q^* = \sqrt{\frac{2 \times 14\,400 \times 200}{4}} = \sqrt{1\,440\,000} = \mathbf{1\,200}\ \text{pièces}$$

Nombre de commandes : $14\,400 / 1\,200 = 12$ par an.

**2) et 3)**

| Coût annuel (DH) | Lots de 1 200 | Lots de 3 600 avec remise |
|---|---:|---:|
| Achat | 14 400 × 40 = 576 000 | 14 400 × 39,20 = 564 480 |
| Commandes | 12 × 200 = 2 400 | 4 × 200 = 800 |
| Possession | 600 × 4 = 2 400 | 1 800 × 3,92 = 7 056 |
| **Total** | **580 800** | **572 336** |

La remise fait économiser $580\,800 - 572\,336 = \mathbf{8\,464\ DH}$ par an : il faut l'accepter, si l'entreprise a la place et la trésorerie nécessaires, et si les pièces ne risquent pas de devenir inutilisables.

</details>

### Exercice 6 — Différences d'inventaire

Au 30 avril, les fiches de stock et l'inventaire physique d'une entreprise de Sidi Slimane donnent :

| Matière | Stock théorique | Stock réel | CMUP |
|---|---:|---:|---:|
| Colle (kg) | 340 | 328 | 22 DH |
| Vernis (litres) | 95 | 99 | 35 DH |

1. Calculez et qualifiez chaque différence.
2. Quel est leur effet sur la concordance ?
3. Citez deux causes possibles pour chaque cas.

<details><summary>Voir le corrigé</summary>

**1)** Colle : $328 - 340 = -12$ kg, soit un **mali** de $12 \times 22 = 264$ DH. Vernis : $99 - 95 = +4$ litres, soit un **boni** de $4 \times 35 = 140$ DH.

**2)** Le mali est **retranché** (264 DH) et le boni est **ajouté** (140 DH) : effet net de − 124 DH sur le passage du résultat analytique au résultat de la comptabilité générale.

**3)** Mali : vol, évaporation, casse, bon de sortie oublié. Boni : bon de sortie surévalué, retour de matière non enregistré, erreur de comptage. Dans les deux cas, il faut chercher la cause avant de corriger la fiche.

</details>
`,
    qcm: [
      { q: "Le coût d'achat comprend :", choix: ["Le prix d'achat TTC", "Le prix de vente diminué de la marge", "Le prix d'achat net HT, les frais accessoires et les charges d'approvisionnement", "Uniquement le prix du fournisseur"], bonne: 2, explication: "La TVA récupérable n'est pas un coût ; les frais d'approche s'ajoutent au prix net." },
      { q: "L'escompte de règlement obtenu d'un fournisseur :", choix: ["Est un produit financier", "Diminue le coût d'achat", "Augmente le coût d'achat", "Est une charge non incorporable"], bonne: 0, explication: "Il récompense un paiement rapide, il ne modifie pas le prix d'achat." },
      { q: "Le centre approvisionnement est généralement imputé sur :", choix: ["Les quantités consommées", "Le chiffre d'affaires", "Les quantités vendues", "Les quantités achetées"], bonne: 3, explication: "Son activité porte sur les achats reçus." },
      { q: "SI 1 000 kg à 10 DH, entrée 3 000 kg à 12 DH. CMUP de fin de période ?", choix: ["11 DH", "11,50 DH", "12 DH", "10,50 DH"], bonne: 1, explication: "(10 000 + 36 000) / 4 000 = 11,50 DH." },
      { q: "L'égalité fondamentale d'une fiche de stock est :", choix: ["SI + sorties = entrées + SF", "SF = SI − entrées", "SI + entrées = sorties + SF", "Entrées = sorties"], bonne: 2, explication: "Elle se vérifie en quantités et en valeurs." },
      { q: "Selon FIFO, le stock final est constitué :", choix: ["Des lots les plus récents", "Des lots les plus anciens", "D'une moyenne des lots", "Des lots les moins chers"], bonne: 0, explication: "Les lots anciens sortent en premier." },
      { q: "En période de hausse des prix, la méthode FIFO donne :", choix: ["Un coût des sorties plus élevé que le CMUP", "Un coût des sorties plus faible et un résultat plus élevé", "Le même résultat que le CMUP", "Un stock final plus faible"], bonne: 1, explication: "Les lots anciens, moins chers, sortent en premier." },
      { q: "Un stock réel inférieur au stock théorique est :", choix: ["Un boni d'inventaire", "Un en-cours", "Une charge supplétive", "Un mali d'inventaire"], bonne: 3, explication: "Le mali traduit une perte (casse, vol, erreur)." },
      { q: "Les entrées en stock de produits finis sont évaluées :", choix: ["Au coût de production", "Au coût d'achat", "Au prix de vente", "Au coût de revient"], bonne: 0, explication: "Le produit fini entre en stock à son coût de production." },
      { q: "La méthode LIFO (dernier entré, premier sorti) :", choix: ["Est la méthode de référence du CGNC", "Est obligatoire pour les stocks de matières", "N'est pas retenue par le CGNC, qui admet le CMUP et le FIFO", "Est identique au CMUP"], bonne: 2, explication: "Le CGNC retient le coût moyen pondéré et le premier entré, premier sorti." },
      { q: "Prix brut 50 000 DH, remise 4 %, escompte 1 %, transport 2 000 DH (HT). Coût d'achat ?", choix: ["52 000 DH", "50 000 DH", "47 520 DH", "49 520 DH"], bonne: 1, explication: "50 000 − 2 000 + 2 000 = 50 000 DH ; l'escompte est un produit financier." },
      { q: "Dans le modèle de Wilson, à la quantité économique (sans remise) :", choix: ["Le stock est toujours nul", "On passe une seule commande par an", "Le prix d'achat est minimal", "Le coût de commande est égal au coût de possession"], bonne: 3, explication: "C'est l'égalité des deux coûts qui rend leur somme minimale." },
    ],
  },
  5: {
    titre: "Le coût de production",
    description: "Coût de production : matières consommées, main-d'œuvre directe, charges d'atelier, en-cours, sous-produits et déchets, avec exercices corrigés.",
    resume: md`
## L'essentiel — Le coût de production

- **Coût de production = matières consommées + MOD + charges indirectes de production + ECI − ECF − valeur des sous-produits et déchets vendables (+ coût d'évacuation des déchets sans valeur).**
- Matières consommées : quantités sorties × **CMUP** (ou FIFO) de la fiche de stock.
- **MOD** : heures directes × **taux horaire chargé** (salaire brut + charges patronales). Les heures improductives vont en charges indirectes.
- Production en plusieurs stades : le **produit semi-fini** a sa propre fiche de stock et entre dans l'atelier suivant à son CMUP.
- **En-cours** : l'ECI s'**ajoute**, l'ECF se **retranche**. À défaut de valeur donnée, on raisonne en **équivalents produits finis**.
- **Sous-produit** (méthode du prix de vente) : valeur = prix de vente − frais de distribution − traitement propre − marge éventuelle, **déduite** du coût du produit principal.
- **Déchets** : sans valeur → coût d'évacuation **ajouté** ; vendables → valeur nette **déduite**.
- **Produits conjoints** : coût commun réparti selon les quantités ou, mieux, selon la valeur de marché.
- Le coût unitaire se calcule sur les quantités **produites** ; les produits finis entrent en stock à ce coût puis sortent au CMUP.
- **Rendement matière** = quantité obtenue ÷ quantité consommée ; le coût unitaire se calcule sur la quantité **obtenue**.
`,
    exercices: md`
### Exercice 2 — Tanger Auto Câblage : évaluer un en-cours en équivalents

L'atelier de l'équipementier « Tanger Auto Câblage » a lancé 5 000 faisceaux électriques en juin (aucun en-cours initial). À la fin du mois, 4 200 faisceaux sont terminés ; les 800 autres sont en cours : les matières y sont intégralement incorporées, mais ils ne sont achevés qu'à 50 % pour la main-d'œuvre et les charges d'atelier.

Charges du mois : matières 150 000 DH ; MOD 92 000 DH ; charges indirectes de l'atelier 69 000 DH.

1. Calculez le nombre d'équivalents produits finis pour les matières, puis pour la MOD et les charges indirectes.
2. Calculez le coût unitaire de chaque élément.
3. Calculez le coût de production des faisceaux terminés et la valeur de l'en-cours final.

<details><summary>Voir le corrigé</summary>

**1) Équivalents produits finis**
- Matières : $4\,200 + 800 \times 100\,\% = 5\,000$ équivalents ;
- MOD et charges indirectes : $4\,200 + 800 \times 50\,\% = 4\,600$ équivalents.

**2) Coûts unitaires**
- Matières : $150\,000 / 5\,000 = 30$ DH ;
- MOD : $92\,000 / 4\,600 = 20$ DH ;
- Charges indirectes : $69\,000 / 4\,600 = 15$ DH.

**3)**
- Faisceaux terminés : $4\,200 \times (30 + 20 + 15) = 4\,200 \times 65 = \mathbf{273\,000\ DH}$ ;
- En-cours final : $800 \times 30 + 400 \times (20 + 15) = 24\,000 + 14\,000 = \mathbf{38\,000\ DH}$.

Contrôle : $273\,000 + 38\,000 = 311\,000$ DH $= 150\,000 + 92\,000 + 69\,000$ ✔.

</details>

### Exercice 3 — Biscuiterie du Saïss : deux ateliers et un produit semi-fini

La « Biscuiterie du Saïss » (Fès) fabrique ses biscuits en deux stades.

- **Atelier Pétrissage** : il consomme 48 000 kg de farine à 4,50 DH le kg, 2 000 heures de MOD à 30 DH et 2 000 heures-machine à 20 DH. Il produit 20 000 kg de pâte, stockée avant cuisson. Stock initial de pâte : 5 000 kg valant 81 000 DH.
- **Atelier Cuisson-Emballage** : il consomme 22 000 kg de pâte, des emballages pour 0,12 DH par paquet, 1 500 heures de MOD à 30 DH ; son centre coûte 0,25 DH par paquet. Il produit 200 000 paquets. Les biscuits cassés (2 120 kg) sont revendus 3 DH le kg, sans frais.

1. Calculez le coût de production de la pâte et son CMUP.
2. Calculez le coût de production total et unitaire des paquets.

<details><summary>Voir le corrigé</summary>

**1) Pâte (produit semi-fini)**

| Élément | Montant (DH) |
|---|---:|
| Farine : $48\,000 \times 4{,}50$ | 216 000 |
| MOD : $2\,000 \times 30$ | 60 000 |
| Centre Pétrissage : $2\,000 \times 20$ | 40 000 |
| **Coût de production de 20 000 kg** | **316 000** (15,80 DH le kg) |

$$\text{CMUP de la pâte} = \frac{81\,000 + 316\,000}{5\,000 + 20\,000} = \frac{397\,000}{25\,000} = 15{,}88\ DH\ le\ kg$$

**2) Paquets de biscuits**

| Élément | Montant (DH) |
|---|---:|
| Pâte consommée : $22\,000 \times 15{,}88$ | 349 360 |
| Emballages : $200\,000 \times 0{,}12$ | 24 000 |
| MOD : $1\,500 \times 30$ | 45 000 |
| Centre Cuisson-Emballage : $200\,000 \times 0{,}25$ | 50 000 |
| − Biscuits cassés vendus : $2\,120 \times 3$ | − 6 360 |
| **Coût de production de 200 000 paquets** | **462 000** |

Coût unitaire : $462\,000 / 200\,000 = \mathbf{2{,}31\ DH}$ le paquet. La pâte entre dans le second atelier à son **CMUP** (15,88 DH), pas à son coût du mois (15,80 DH).

</details>

### Exercice 4 — Huilerie de Ouazzane : grignons et margines

Une huilerie de Ouazzane traite en novembre 30 000 kg d'olives à 6,50 DH le kg. Le rendement est de 18 %. La main-d'œuvre directe représente 240 heures à 30 DH ; le centre « Trituration » coûte 16 500 DH. Les grignons sont vendus 6 000 DH nets de frais. L'évacuation des margines (eaux usées) coûte 3 300 DH.

1. Calculez la quantité d'huile obtenue.
2. Présentez le coût de production total et par kg.
3. Un concurrent annonce un rendement de 20 %. Avec les mêmes charges, quel serait le coût du kg ?

<details><summary>Voir le corrigé</summary>

**1)** $30\,000 \times 18\,\% = 5\,400$ kg.

**2)**

| Élément | Calcul | Montant (DH) |
|---|---|---:|
| Olives | 30 000 × 6,50 | 195 000 |
| MOD | 240 × 30 | 7 200 |
| Trituration | | 16 500 |
| Grignons (sous-produit) | | − 6 000 |
| Évacuation des margines | | + 3 300 |
| **Coût de production** | | **216 000** |
| **Coût par kg** | 216 000 ÷ 5 400 | **40** |

**3)** Quantité : 6 000 kg ; coût : $216\,000 / 6\,000 = 36$ DH le kg. Deux points de rendement font gagner 4 DH par kg, soit 10 %.

</details>

### Exercice 5 — Le coût de la main-d'œuvre directe

Un atelier de Fnideq emploie des ouvriers dont les salaires bruts du mois s'élèvent à 48 000 DH, avec 25 % de charges patronales. Ils ont travaillé 1 875 heures : 1 125 h pour 2 500 pantalons et 750 h pour 1 500 vestes.

1. Calculez le coût de l'heure de MOD.
2. Calculez le coût de MOD total et unitaire de chaque produit.
3. Un étudiant calcule l'heure à 25,60 DH. Quelle est son erreur ?

<details><summary>Voir le corrigé</summary>

**1)** $\dfrac{48\,000 \times 1{,}25}{1\,875} = \dfrac{60\,000}{1\,875} = \mathbf{32\ DH}$ par heure.

**2)**

| | Heures | Montant (DH) | Par unité (DH) |
|---|---:|---:|---:|
| Pantalons | 1 125 | 36 000 | 14,40 |
| Vestes | 750 | 24 000 | 16,00 |
| **Total** | **1 875** | **60 000** | |

**3)** Il a divisé le salaire **brut** par les heures ($48\,000 / 1\,875 = 25{,}60$) en oubliant les **charges patronales** (CNSS, AMO…). Or l'entreprise les paie réellement : elles font partie du coût.

</details>

### Exercice 6 — Deux produits conjoints à partager

Une laiterie de Kénitra obtient en même temps, à partir du même lait, un fromage et une boisson lactée. Le coût commun est de 165 000 DH.

| | Fromage | Boisson |
|---|---:|---:|
| Ventes attendues de la production (DH) | 230 000 | 85 000 |
| Coûts propres après séparation (DH) | 30 000 | 10 000 |

1. Calculez la valeur de chaque produit au point de séparation.
2. Partagez le coût commun selon cette valeur.
3. Calculez le coût total et le résultat de chaque produit.
4. Pourquoi ne partage-t-on pas simplement moitié-moitié ?

<details><summary>Voir le corrigé</summary>

**1)** Fromage : $230\,000 - 30\,000 = 200\,000$ DH. Boisson : $85\,000 - 10\,000 = 75\,000$ DH. Total : 275 000 DH.

**2)** Coefficient : $165\,000 / 275\,000 = 0{,}60$. Fromage : 120 000 DH ; boisson : 45 000 DH. Contrôle : 165 000 ✔.

**3)**

| | Fromage | Boisson | Total |
|---|---:|---:|---:|
| Ventes | 230 000 | 85 000 | 315 000 |
| Coût commun | 120 000 | 45 000 | 165 000 |
| Coûts propres | 30 000 | 10 000 | 40 000 |
| **Résultat** | **80 000** | **30 000** | **110 000** |

**4)** Moitié-moitié, la boisson supporterait 82 500 DH et afficherait une perte de 7 500 DH alors qu'elle aide à payer le lait. Le partage selon la valeur est plus équitable, mais il reste une **convention** : on ne peut pas mesurer le « vrai » coût de chacun, puisque l'un n'existe pas sans l'autre.

</details>
`,
    qcm: [
      { q: "L'en-cours initial :", choix: ["S'ajoute au coût de production", "Se retranche du coût de production", "Est ignoré", "Entre dans le coût de revient"], bonne: 0, explication: "Ses charges ont été engagées le mois précédent pour des produits terminés ce mois-ci." },
      { q: "L'en-cours final :", choix: ["S'ajoute au coût de production", "Est un produit fini", "Est un sous-produit", "Se retranche du coût de production"], bonne: 3, explication: "Il a consommé des charges du mois sans être terminé." },
      { q: "La valeur d'un sous-produit évalué par la méthode du prix de vente :", choix: ["S'ajoute au coût du produit principal", "Se déduit du coût du produit principal", "Est une charge non incorporable", "Entre dans le coût de distribution"], bonne: 1, explication: "Le produit principal bénéficie de ce qui est récupéré." },
      { q: "Le coût d'évacuation de déchets sans valeur :", choix: ["Se déduit du coût de production", "Est une charge supplétive", "S'ajoute au coût de production", "Est ignoré"], bonne: 2, explication: "C'est une charge supplémentaire supportée par les produits bons." },
      { q: "Charges du mois 300 000 DH, ECI 20 000 DH, ECF 35 000 DH. Coût de production des produits terminés ?", choix: ["285 000 DH", "315 000 DH", "355 000 DH", "300 000 DH"], bonne: 0, explication: "20 000 + 300 000 − 35 000 = 285 000 DH." },
      { q: "600 unités en cours achevées à 40 % pour la MOD représentent, pour la MOD :", choix: ["600 équivalents", "240 équivalents", "360 équivalents", "40 équivalents"], bonne: 1, explication: "600 × 40 % = 240 équivalents produits finis." },
      { q: "Le coût unitaire de production se calcule en divisant par :", choix: ["Les quantités vendues", "Le stock final", "Les quantités achetées", "Les quantités produites"], bonne: 3, explication: "Le coût de production porte sur la production terminée." },
      { q: "Les frais de distribution :", choix: ["N'entrent pas dans le coût de production mais dans le coût de revient", "Entrent dans le coût de production", "Sont des charges non incorporables", "Se déduisent du coût d'achat"], bonne: 0, explication: "Ils interviennent au stade du coût de revient." },
      { q: "Salaire brut horaire 32 DH, charges patronales 25 %. Taux horaire chargé ?", choix: ["32 DH", "25,60 DH", "40 DH", "57 DH"], bonne: 2, explication: "32 × 1,25 = 40 DH." },
      { q: "Des produits conjoints sont :", choix: ["Des produits défectueux", "Plusieurs produits principaux issus simultanément d'une même fabrication", "Des produits achetés et revendus en l'état", "Des en-cours"], bonne: 1, explication: "Leur coût commun doit être réparti jusqu'au point de séparation." },
      { q: "12 000 kg de matière consommée, rendement 75 %, coût de production total 180 000 DH. Coût par kg obtenu ?", choix: ["15 DH", "11,25 DH", "24 DH", "20 DH"], bonne: 3, explication: "180 000 ÷ 9 000 kg = 20 DH." },
      { q: "Le coût commun de deux produits conjoints est partagé, en général, selon :", choix: ["La date de leur vente", "Leur couleur et leur emballage", "Leur valeur au point de séparation", "Le nombre de clients"], bonne: 2, explication: "Valeur = ventes attendues − coûts propres après séparation." },
    ],
  },
  6: {
    titre: "Le coût de revient et le résultat analytique",
    description: "Coût de revient des produits vendus, résultat analytique par produit et tableau de concordance avec la comptabilité générale : exercices corrigés.",
    resume: md`
## L'essentiel — Coût de revient et résultat analytique

- **Coût de revient = coût de production des produits vendus + coûts hors production** (distribution, administration, financement imputés). Toujours sur les quantités **vendues**.
- Coût de production des produits vendus = quantités vendues × **CMUP** du stock de produits finis.
- Commissions en % du CA : charges **directes et variables**, calculées produit par produit.
- **Résultat analytique = chiffre d'affaires − coût de revient**, par produit puis global ; résultat unitaire et taux de rentabilité (résultat / CA).
- **Tableau de concordance** : résultat analytique global **+ charges supplétives − charges non incorporables + produits non incorporables ± différences d'incorporation + boni − mali ± différences d'arrondi = résultat de la CG**.
- Règle des signes : si l'élément a rendu le résultat analytique **trop élevé**, on le **retranche** ; **trop faible**, on l'**ajoute**. Sous-imputation (coûts trop faibles) → on retranche ; sur-imputation → on ajoute.
- Un produit déficitaire en coût complet n'est pas forcément à abandonner : il faut regarder sa **marge sur coût variable** (chapitre 7).
- **Taux de marge** = marge ÷ coût ; **taux de marque** = marge ÷ prix. Prix = coût ÷ (1 − taux de marque).
`,
    exercices: md`
### Exercice 2 — Remonter la concordance à l'envers

Une entreprise de Oujda communique, pour le trimestre, un résultat de la comptabilité générale de **84 300 DH**. Vous disposez des informations suivantes :
- charges non incorporables : 5 200 DH ;
- charges supplétives : 7 500 DH ;
- produits non incorporables (produits financiers sur placements) : 3 000 DH ;
- différence d'incorporation : la CA a incorporé 1 200 DH de charges de **plus** que la CG (abonnement d'une charge annuelle) ;
- mali d'inventaire : 900 DH ;
- les arrondis des coûts d'unités d'œuvre ont conduit à imputer 40 DH de plus que les charges réelles.

Le calcul des coûts a donné les résultats suivants : produit X, CA 420 000 DH et coût de revient 371 340 DH ; produit Y, CA 260 000 DH et coût de revient 230 000 DH.

1. Retrouvez le résultat analytique global à partir du résultat de la CG.
2. Vérifiez-le à partir des résultats par produit.

<details><summary>Voir le corrigé</summary>

**1)** On part de l'égalité : Résultat CG = Résultat analytique + CS − CNI + PNI + différences d'incorporation − mali + sur-imputation. On l'inverse :

$$\text{Résultat analytique} = 84\,300 - 7\,500 + 5\,200 - 3\,000 - 1\,200 + 900 - 40 = \mathbf{78\,660\ DH}$$

Signes : la CA a incorporé plus de charges (+ 1 200) et a sur-imputé 40 DH, son résultat est donc plus **faible** que celui de la CG ; en remontant de la CG vers la CA, on retranche ces montants. Le mali (perte supportée par la CG seule) se rajoute.

**2)** X : $420\,000 - 371\,340 = 48\,660$ DH ; Y : $260\,000 - 230\,000 = 30\,000$ DH ; total : $78\,660$ DH ✔.

</details>

### Exercice 3 — Agadir Cycles : coût de revient et prix plancher

L'entreprise commerciale « Agadir Cycles » vend deux modèles de vélos. Pour le trimestre :

| | City | VTT |
|---|---:|---:|
| Quantités vendues | 400 | 150 |
| Prix de vente unitaire | 1 450 DH | 2 900 DH |
| Coût d'achat unitaire des vélos vendus (CMUP) | 1 100 DH | 2 300 DH |

Coûts hors production : commissions de 4 % du CA ; centre distribution de 38 500 DH (unité d'œuvre : vélo vendu) ; centre administration de 23 550 DH (par 100 DH de coût d'achat des vélos vendus).

1. Calculez le coût de l'unité d'œuvre de la distribution et le taux de frais de l'administration.
2. Présentez le coût de revient et le résultat analytique de chaque modèle.
3. Quel prix de vente minimum du VTT couvrirait son coût de revient complet (la commission restant de 4 % du prix) ?

<details><summary>Voir le corrigé</summary>

**1)** Distribution : $38\,500 / (400 + 150) = 70$ DH par vélo vendu. Administration : coût d'achat des ventes $= 400 \times 1\,100 + 150 \times 2\,300 = 440\,000 + 345\,000 = 785\,000$ DH, soit 7 850 centaines ; taux $= 23\,550 / 7\,850 = 3$ DH pour 100 DH.

**2)**

| (DH) | City | VTT |
|---|---:|---:|
| Coût d'achat des vélos vendus | 440 000 | 345 000 |
| Commissions (4 % du CA) | 23 200 | 17 400 |
| Distribution (70 DH par vélo) | 28 000 | 10 500 |
| Administration (3 DH pour 100 DH) | 13 200 | 10 350 |
| **Coût de revient** | **504 400** | **383 250** |
| Chiffre d'affaires | 580 000 | 435 000 |
| **Résultat analytique** | **75 600** | **51 750** |
| Résultat par vélo | 189 | 345 |

**3)** Hors commission, un VTT coûte $(345\,000 + 10\,500 + 10\,350) / 150 = 2\,439$ DH. La commission étant de 4 % du prix $P$, il faut $P - 0{,}04\,P = 2\,439$, soit $P = 2\,439 / 0{,}96 \approx \mathbf{2\,540{,}63\ DH}$. En dessous de ce prix, le VTT serait vendu à perte en coût complet.

</details>

### Exercice 4 — Eau de rose de Kelâat M'Gouna

Une distillerie de Kelâat M'Gouna produit en mai 4 000 flacons pour un coût de production total de 119 200 DH. Il n'y a pas de stock initial. Elle vend 3 500 flacons à 42 DH. Le centre distribution coûte 7 700 DH et les vendeurs reçoivent une commission de 4 % du chiffre d'affaires.

1. Calculez le coût de production d'un flacon et la valeur du stock final.
2. Calculez le coût de revient des flacons vendus et le résultat analytique.
3. Calculez le taux de rentabilité.

<details><summary>Voir le corrigé</summary>

**1)** $119\,200 / 4\,000 = 29{,}80$ DH. Stock final : $500 \times 29{,}80 = 14\,900$ DH.

**2)**

| Élément | Calcul | Montant (DH) |
|---|---|---:|
| Chiffre d'affaires | 3 500 × 42 | 147 000 |
| Coût de production des ventes | 3 500 × 29,80 | 104 300 |
| Distribution | | 7 700 |
| Commissions | 147 000 × 4 % | 5 880 |
| **Coût de revient** | | **117 880** |
| **Résultat analytique** | | **29 120** |

Coût de revient par flacon vendu : $117\,880 / 3\,500 = 33{,}68$ DH.

**3)** $29\,120 / 147\,000 \approx \mathbf{19{,}8\,\%}$.

</details>

### Exercice 5 — Un tableau de concordance complet

Une entreprise de Youssoufia trouve un résultat analytique de 84 300 DH. On relève : charges non incorporables 6 500 DH ; charges supplétives 9 200 DH ; produits non incorporables 14 000 DH ; mali d'inventaire 350 DH ; boni d'inventaire 180 DH ; sur-imputation due aux arrondis 70 DH ; charges d'usage supérieures de 1 100 DH aux dotations comptables.

1. Présentez le tableau et retrouvez le résultat de la comptabilité générale.
2. Justifiez le signe des charges supplétives et celui des charges d'usage.

<details><summary>Voir le corrigé</summary>

**1)**

| Éléments | + | − |
|---|---:|---:|
| Résultat analytique | 84 300 | |
| Charges non incorporables | | 6 500 |
| Charges supplétives | 9 200 | |
| Produits non incorporables | 14 000 | |
| Mali d'inventaire | | 350 |
| Boni d'inventaire | 180 | |
| Différence d'arrondi (sur-imputation) | 70 | |
| Différence d'incorporation (incorporé plus que la CG) | 1 100 | |
| **Totaux** | **108 850** | **6 850** |
| **Résultat de la comptabilité générale** | **102 000** | |

**2)** Les charges supplétives ont été ajoutées aux coûts alors qu'elles n'existent pas en comptabilité générale : elles ont **réduit** le résultat analytique, donc on les rajoute. Même raisonnement pour les charges d'usage : on a compté 1 100 DH de plus que la comptabilité générale, le résultat analytique était trop faible.

</details>

### Exercice 6 — Fixer le prix d'une excursion

Une agence de Ouarzazate organise une excursion. Le minibus et le guide coûtent 7 200 DH, quel que soit le nombre de voyageurs ; l'hôtel et les repas coûtent 650 DH par personne. L'agence ajoute 10 % de frais de gestion à ces coûts. Elle prévoit 12 voyageurs.

1. Calculez le coût de revient total et par personne.
2. L'agence veut un taux de marque de 20 %. Quel prix doit-elle demander ?
3. Elle affiche 1 720 DH. Quel est son résultat avec 12 voyageurs ? Et avec 15 ?

<details><summary>Voir le corrigé</summary>

**1)** $(7\,200 + 12 \times 650) \times 1{,}10 = 15\,000 \times 1{,}10 = 16\,500$ DH, soit $16\,500 / 12 = \mathbf{1\,375\ DH}$ par personne.

**2)** $1\,375 / (1 - 0{,}20) = \mathbf{1\,718{,}75\ DH}$, arrondi à 1 720 DH.

**3)** Avec 12 voyageurs : $12 \times 1\,720 - 16\,500 = 4\,140$ DH, soit 20,06 % du chiffre d'affaires.

Avec 15 voyageurs : coût $(7\,200 + 9\,750) \times 1{,}10 = 18\,645$ DH, soit 1 243 DH par personne ; résultat $25\,800 - 18\,645 = 7\,155$ DH.

Le coût par personne baisse de 132 DH, parce que le minibus et le guide sont partagés entre plus de voyageurs. C'est pourquoi l'agence fixe souvent un nombre **minimal** de participants.

</details>
`,
    qcm: [
      { q: "Le coût de revient se calcule sur :", choix: ["Les quantités produites", "Le stock final", "Les quantités achetées", "Les quantités vendues"], bonne: 3, explication: "Il rattache au chiffre d'affaires les coûts des seuls produits vendus." },
      { q: "Le coût de revient d'un produit fabriqué comprend :", choix: ["Le seul coût d'achat des matières", "Le coût de production des produits vendus et les coûts hors production", "Le coût de production de toute la production", "Le prix de vente"], bonne: 1, explication: "Coût de production des ventes + distribution + administration imputée." },
      { q: "Une commission de 3 % du CA versée aux représentants est une charge :", choix: ["Indirecte et fixe", "Non incorporable", "Directe et variable", "Supplétive"], bonne: 2, explication: "Elle se calcule par produit et varie avec les ventes." },
      { q: "CA 500 000 DH, coût de revient 440 000 DH. Taux de rentabilité ?", choix: ["12 %", "60 %", "13,6 %", "88 %"], bonne: 0, explication: "60 000 / 500 000 = 12 %." },
      { q: "Dans la concordance, les charges supplétives sont :", choix: ["Retranchées du résultat analytique", "Ajoutées au résultat analytique", "Ignorées", "Ajoutées au CA"], bonne: 1, explication: "Elles ont diminué le résultat analytique sans exister en CG." },
      { q: "Dans la concordance, un produit de cession d'immobilisation est :", choix: ["Retranché", "Déduit du coût de revient", "Ignoré", "Ajouté"], bonne: 3, explication: "Produit non incorporable : présent en CG, absent du résultat analytique." },
      { q: "Un mali d'inventaire se traite dans la concordance :", choix: ["En soustraction", "En addition", "Il n'y figure pas", "Dans le coût d'achat"], bonne: 0, explication: "La CG supporte la perte, la CA ne l'a pas comptée." },
      { q: "Des charges sous-imputées aux coûts à cause des arrondis rendent le résultat analytique :", choix: ["Trop faible, on ajoute l'écart", "Exact", "Trop élevé, on retranche l'écart", "Nul"], bonne: 2, explication: "Les coûts sont trop faibles, donc le résultat trop élevé." },
      { q: "Résultat analytique 100 000 DH ; CNI 6 000 ; CS 9 000 ; aucun autre écart. Résultat CG ?", choix: ["115 000 DH", "103 000 DH", "97 000 DH", "85 000 DH"], bonne: 1, explication: "100 000 − 6 000 + 9 000 = 103 000 DH." },
      { q: "Un produit déficitaire en coût complet :", choix: ["Doit toujours être abandonné", "N'a pas de charges fixes", "Est forcément mal géré", "Doit être analysé en coût variable avant toute décision"], bonne: 3, explication: "S'il dégage une marge sur coût variable positive, il couvre une partie des charges fixes." },
      { q: "Coût de revient 240 DH, taux de marque voulu 20 %. Prix de vente HT ?", choix: ["260 DH", "288 DH", "300 DH", "320 DH"], bonne: 2, explication: "240 ÷ (1 − 0,20) = 300 DH. Multiplier par 1,20 donnerait 288 DH : c'est un taux de marge." },
      { q: "Le prix augmente de 3 DH et le coût de revient de 5 DH. Le résultat unitaire :", choix: ["Baisse de 2 DH", "Augmente de 8 DH", "Ne change pas", "Augmente de 2 DH"], bonne: 0, explication: "+ 3 − 5 = − 2 DH." },
    ],
  },
  7: {
    titre: "Le seuil de rentabilité (méthode des coûts variables)",
    description: "Marge sur coût variable, seuil de rentabilité, point mort, marge de sécurité et levier opérationnel : cours, méthode et exercices corrigés.",
    resume: md`
## L'essentiel — Seuil de rentabilité et coûts variables

- Méthode des **coûts variables** : on n'impute aux produits que les charges **variables** ; les charges fixes sont couvertes globalement par les marges.
- **Compte de résultat différentiel** : $CA - CV = MCV$ ; $MCV - CF = \text{Résultat}$ ; taux de MCV $= MCV / CA$.
- **Seuil de rentabilité** : $SR = \dfrac{CF}{\text{taux de MCV}}$ en valeur, $Q_{SR} = \dfrac{CF}{p - v}$ en quantité. Au seuil : $MCV = CF$ et résultat nul.
- **Point mort** $= \dfrac{SR}{CA} \times 12$ mois (activité régulière). Fermeture d'un mois : raisonner sur 11 mois et sauter le mois fermé. Activité saisonnière : cumuler le CA mois par mois.
- **Marge de sécurité** $= CA - SR$ ; **indice de sécurité** $= MS / CA$ ; **levier opérationnel** $= MCV / \text{Résultat} = CA / MS$.
- Charges fixes élevées → seuil élevé, levier fort, **risque d'exploitation** élevé.
- Décisions : accepter une commande si **prix > coût variable** (capacité disponible) ; ne pas abandonner un produit dont la **MCV est positive** ; comparer deux structures au **volume d'indifférence**.
- Multiproduit : seuil global avec le **taux de MCV moyen**, à composition des ventes constante.
- **Deux structures** : on égalise les deux résultats pour trouver le volume d'indifférence ; au-dessus, la structure à charges fixes élevées l'emporte.
`,
    exercices: md`
### Exercice 2 — Point mort avec fermeture annuelle puis avec saisonnalité

**Partie A.** Une entreprise de Kénitra réalise un CA annuel de 4 400 000 DH, réparti régulièrement sur 11 mois : elle ferme en août. Son taux de MCV est de 30 % et ses charges fixes s'élèvent à 990 000 DH. Calculez le seuil de rentabilité et la date du point mort.

**Partie B.** Un glacier d'Ifrane a des charges fixes annuelles de 360 000 DH et un taux de MCV de 40 %. Son chiffre d'affaires mensuel (en milliers de DH) est le suivant :

| Jan. | Fév. | Mars | Avr. | Mai | Juin | Juil. | Août | Sept. | Oct. | Nov. | Déc. |
|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 40 | 40 | 60 | 80 | 120 | 180 | 240 | 260 | 120 | 60 | 40 | 40 |

Calculez le seuil de rentabilité, la date du point mort et le résultat annuel.

<details><summary>Voir le corrigé</summary>

**Partie A.** $SR = 990\,000 / 0{,}30 = 3\,300\,000$ DH. Délai : $\dfrac{3\,300\,000}{4\,400\,000} \times 11 = 8{,}25$ mois d'activité. Les mois d'activité se comptent janvier (1) → juillet (7), puis septembre (8) : il faut encore $0{,}25$ mois d'octobre, soit environ 7,5 jours. Point mort : **vers le 8 octobre**. Sans tenir compte de la fermeture, on aurait trouvé à tort $8{,}25$ mois, soit le 8 septembre.

**Partie B.** $SR = 360\,000 / 0{,}40 = 900\,000$ DH.

| Mois | Juin | Juillet | Août |
|---|---:|---:|---:|
| CA cumulé (milliers DH) | 520 | 760 | 1 020 |

Le seuil est atteint en **août** : il manque $900 - 760 = 140$ milliers de DH au 31 juillet, sur un CA d'août de 260. Date : $\dfrac{140}{260} \times 31 \approx 16{,}7$ jours, soit **vers le 17 août**.

CA annuel : 1 280 000 DH ; résultat $= 1\,280\,000 \times 40\,\% - 360\,000 = \mathbf{152\,000\ DH}$.

</details>

### Exercice 3 — Tensift Électro : seuil global et abandon d'un produit

La société « Tensift Électro » (Marrakech) vend des ventilateurs (V) et des climatiseurs (C) :

| (DH) | Ventilateurs | Climatiseurs |
|---|---:|---:|
| Chiffre d'affaires | 600 000 | 1 400 000 |
| Charges variables | 420 000 | 840 000 |

Les charges fixes totales s'élèvent à 555 000 DH, dont 40 000 DH propres aux ventilateurs (publicité et stockage spécifiques), le reste étant commun. En coût complet, les charges fixes sont réparties à parts égales entre les deux produits.

1. Calculez la MCV et le taux de MCV de chaque produit, puis le taux moyen.
2. Calculez le résultat global et le seuil de rentabilité global.
3. Calculez le résultat des ventilateurs en coût complet. Faut-il les abandonner ?

<details><summary>Voir le corrigé</summary>

**1)** V : $MCV = 180\,000$ DH, taux 30 % ; C : $MCV = 560\,000$ DH, taux 40 %. Taux moyen : $740\,000 / 2\,000\,000 = 37\,\%$.

**2)** Résultat $= 740\,000 - 555\,000 = \mathbf{185\,000\ DH}$ ; $SR = 555\,000 / 0{,}37 = \mathbf{1\,500\,000\ DH}$ (si la composition des ventes reste de 30 % de ventilateurs et 70 % de climatiseurs).

**3)** En coût complet, les ventilateurs supportent $555\,000 / 2 = 277\,500$ DH de charges fixes : résultat $= 180\,000 - 277\,500 = -\,97\,500$ DH. Ils semblent déficitaires.

Mais si on les abandonne, seules leurs charges fixes propres (40 000 DH) disparaissent :

$$\text{Nouveau résultat} = 560\,000 - (555\,000 - 40\,000) = \mathbf{45\,000\ DH}$$

soit une **baisse de 140 000 DH**, exactement la marge sur coûts spécifiques des ventilateurs ($180\,000 - 40\,000$). **Il faut garder les ventilateurs** : ils contribuent à couvrir les charges fixes communes.

</details>

### Exercice 4 — Parc d'attractions de Bouznika : lire tous les indicateurs

Une société de loisirs de Bouznika réalise 640 000 DH de chiffre d'affaires. Ses charges variables sont de 384 000 DH et ses charges fixes de 192 000 DH. L'activité est régulière sur l'année.

1. Établissez le tableau d'exploitation différentiel.
2. Calculez le seuil de rentabilité, la date du point mort, l'indice de sécurité et le levier opérationnel.
3. Le chiffre d'affaires baisse de 15 %. Calculez le nouveau résultat de deux façons.

<details><summary>Voir le corrigé</summary>

**1)**

| | DH | % |
|---|---:|---:|
| Chiffre d'affaires | 640 000 | 100 % |
| Charges variables | 384 000 | 60 % |
| **MCV** | **256 000** | **40 %** |
| Charges fixes | 192 000 | |
| **Résultat** | **64 000** | |

**2)** $SR = 192\,000 / 0{,}40 = 480\,000$ DH. Point mort : $480\,000 / 640\,000 \times 12 = 9$ mois, soit le **30 septembre**. Indice de sécurité : $160\,000 / 640\,000 = 25\,\%$. Levier : $256\,000 / 64\,000 = 4$.

**3)** Par le levier : le résultat varie de $-15\,\% \times 4 = -60\,\%$, soit $64\,000 \times 0{,}40 = 25\,600$ DH.
Par le calcul direct : $640\,000 \times 0{,}85 \times 0{,}40 - 192\,000 = 217\,600 - 192\,000 = \mathbf{25\,600\ DH}$ ✔.

</details>

### Exercice 5 — Atteindre un résultat, puis subir une baisse de prix

Une entreprise de Berrechid vend un appareil 150 DH ; le coût variable est de 90 DH et les charges fixes de 420 000 DH.

1. Combien d'appareils faut-il vendre pour atteindre le seuil ? Pour gagner 90 000 DH ?
2. Un concurrent oblige l'entreprise à baisser son prix à 135 DH. Refaites les deux calculs.
3. De combien de pour cent le prix a-t-il baissé ? Et de combien l'objectif de ventes a-t-il augmenté ? Commentez.

<details><summary>Voir le corrigé</summary>

**1)** Marge unitaire : 60 DH. Seuil : $420\,000 / 60 = 7\,000$ appareils. Objectif : $(420\,000 + 90\,000) / 60 = \mathbf{8\,500}$ appareils.

**2)** Marge unitaire : 45 DH. Seuil : $420\,000 / 45 \approx 9\,333{,}3$, soit **9 334** appareils. Objectif : $510\,000 / 45 \approx 11\,333{,}3$, soit **11 334** appareils.

**3)** Le prix baisse de 10 %, mais il faut vendre environ 33 % d'appareils en plus. La baisse de prix tombe entièrement sur la **marge** : 15 DH sur 60, soit 25 % de marge perdue par appareil. Une petite baisse de prix demande donc un grand effort de vente.

</details>

### Exercice 6 — Un projet de vente de repas

Une jeune entrepreneure de Dakhla veut livrer des repas à 30 DH. Les ingrédients et la livraison coûtent 18 DH par repas. Le local, l'abonnement et l'amortissement du matériel coûtent 84 000 DH par an. Elle travaillera 250 jours.

1. Combien de repas doit-elle vendre par an et par jour pour ne rien perdre ?
2. Elle pense en vendre 40 par jour. Calculez le résultat et la marge de sécurité en pourcentage.
3. Elle veut aussi se verser 5 000 DH par mois. Combien de repas par jour faut-il vendre ?

<details><summary>Voir le corrigé</summary>

**1)** Marge par repas : $30 - 18 = 12$ DH. Seuil : $84\,000 / 12 = 7\,000$ repas par an, soit $7\,000 / 250 = \mathbf{28}$ repas par jour.

**2)** Ventes : $40 \times 250 = 10\,000$ repas. Résultat : $10\,000 \times 12 - 84\,000 = \mathbf{36\,000\ DH}$. Marge de sécurité : $(10\,000 - 7\,000) / 10\,000 = 30\,\%$.

**3)** Sa rémunération s'ajoute aux charges à couvrir : $84\,000 + 60\,000 = 144\,000$ DH. Il faut $144\,000 / 12 = 12\,000$ repas, soit **48 par jour**. Le projet paraît rentable à 40 repas, mais il ne paie pas encore le travail de l'entrepreneure : c'est exactement le rôle d'une **charge supplétive** (chapitre 2).

</details>
`,
    qcm: [
      { q: "La marge sur coût variable est égale à :", choix: ["CA − charges fixes", "CA − charges variables", "Résultat + charges variables", "CA − coût de revient"], bonne: 1, explication: "MCV = CA − CV ; elle sert à couvrir les charges fixes." },
      { q: "Au seuil de rentabilité :", choix: ["La MCV est nulle", "Le CA est égal aux charges fixes", "La MCV est égale aux charges fixes", "Les charges variables sont nulles"], bonne: 2, explication: "Le résultat est nul : MCV − CF = 0." },
      { q: "CF 300 000 DH, taux de MCV 25 %. Seuil de rentabilité ?", choix: ["1 200 000 DH", "75 000 DH", "400 000 DH", "225 000 DH"], bonne: 0, explication: "300 000 / 0,25 = 1 200 000 DH." },
      { q: "Prix 80 DH, coût variable 50 DH, CF 150 000 DH. Seuil en quantité ?", choix: ["1 875 unités", "5 000 unités", "3 000 unités", "1 154 unités"], bonne: 1, explication: "150 000 / (80 − 50) = 5 000 unités." },
      { q: "SR 1 800 000 DH, CA 2 400 000 DH, activité régulière. Point mort ?", choix: ["Fin juin", "Fin octobre", "Fin août", "Fin septembre"], bonne: 3, explication: "1 800 000 / 2 400 000 × 12 = 9 mois : fin septembre." },
      { q: "La marge de sécurité est égale à :", choix: ["CA − SR", "SR − CF", "MCV − CF", "CA − CV"], bonne: 0, explication: "C'est la baisse de CA supportable avant la perte." },
      { q: "MCV 600 000 DH, résultat 150 000 DH. Levier opérationnel ?", choix: ["0,25", "450 000", "4", "1,5"], bonne: 2, explication: "600 000 / 150 000 = 4 : +1 % de CA donne +4 % de résultat." },
      { q: "Une commande à prix réduit doit être acceptée (capacité disponible, sans effet sur les autres ventes) si le prix est supérieur :", choix: ["Au coût complet", "Au coût variable unitaire", "Au prix habituel", "Aux charges fixes"], bonne: 1, explication: "Les charges fixes étant déjà couvertes, toute marge positive augmente le résultat." },
      { q: "Un produit a une MCV positive mais un résultat négatif en coût complet. Son abandon :", choix: ["Améliore toujours le résultat", "Supprime toutes les charges fixes", "Est sans effet", "Peut dégrader le résultat global"], bonne: 3, explication: "Les charges fixes communes restent à couvrir par les autres produits." },
      { q: "Plus une entreprise est proche de son seuil de rentabilité :", choix: ["Plus son levier opérationnel est faible", "Plus son indice de sécurité est élevé", "Plus son levier opérationnel est élevé", "Moins son risque est grand"], bonne: 2, explication: "LO = CA / MS : une petite marge de sécurité donne un levier élevé." },
      { q: "Structure A : CF 100 000 DH et marge unitaire 10 DH. Structure B : CF 160 000 DH et marge unitaire 14 DH. Volume d'indifférence ?", choix: ["15 000 unités", "10 000 unités", "11 429 unités", "24 000 unités"], bonne: 0, explication: "60 000 ÷ 4 = 15 000 unités." },
      { q: "Dans une entreprise à deux produits, le taux de MCV global est :", choix: ["La moyenne simple des deux taux", "Le taux le plus élevé", "Le taux le plus faible", "La moyenne des taux pondérée par le CA"], bonne: 3, explication: "MCV totale ÷ CA total : il change donc avec la composition des ventes." },
    ],
  },
  8: {
    titre: "L'imputation rationnelle des charges fixes et la méthode ABC",
    description: "Imputation rationnelle des charges fixes (CIR, sous-activité, suractivité) et méthode ABC par activités et inducteurs : exercices corrigés.",
    resume: md`
## L'essentiel — Imputation rationnelle et méthode ABC

- En coût complet réel, le coût unitaire **varie avec l'activité** à cause des charges fixes : il augmente quand l'activité baisse.
- **Imputation rationnelle** : $CIR = \dfrac{\text{activité réelle}}{\text{activité normale}}$ ; charges fixes imputées $= CF \times CIR$ ; les charges variables restent imputées en totalité.
- Le coût de l'unité d'œuvre devient **constant**, égal au coût à l'activité normale.
- $CIR < 1$ : **coût de sous-activité** $= CF \times (1 - CIR)$ ; $CIR > 1$ : **boni de suractivité** $= CF \times (CIR - 1)$.
- Concordance : sous-activité **retranchée** du résultat analytique, boni de suractivité **ajouté**.
- Chaque centre a **sa propre** activité normale et son propre CIR.
- **Méthode ABC** : les produits consomment des **activités**, les activités consomment des **ressources**. Démarche : activités → **inducteurs** → coût unitaire de l'inducteur → imputation aux produits.
- Inducteurs typiques : nombre de lots, de commandes d'achat, de commandes clients, de contrôles, de références.
- La méthode traditionnelle à unités d'œuvre volumiques **surcharge les grandes séries** et **sous-évalue les produits complexes en petites séries** (subventionnement croisé).
- **Piloter avec l'ABC** : réduire les activités sans valeur ajoutée ; l'économie n'est réelle que si les ressources libérées sont supprimées ou réemployées.
`,
    exercices: md`
### Exercice 2 — Centre Montage : deux mois, un seul coût d'unité d'œuvre

Le centre Montage d'une usine de Mohammedia a une capacité de 7 500 heures par mois ; les arrêts normaux (maintenance, congés) en représentent 20 %. Ses charges fixes s'élèvent à 150 000 DH par mois et ses charges variables à 35 DH par heure. Il a fonctionné 5 400 heures en avril et 6 600 heures en mai.

1. Déterminez l'activité normale du centre.
2. Pour chaque mois, calculez le CIR, le coût imputé, le coût de l'heure et l'écart d'imputation rationnelle.
3. Quel aurait été le coût de l'heure sans imputation rationnelle ?

<details><summary>Voir le corrigé</summary>

**1)** Activité normale $= 7\,500 \times (1 - 20\,\%) = \mathbf{6\,000\ heures}$.

**2)**

| | Avril | Mai |
|---|---:|---:|
| CIR | $5\,400 / 6\,000 = 0{,}90$ | $6\,600 / 6\,000 = 1{,}10$ |
| Charges variables | $5\,400 \times 35 = 189\,000$ | $6\,600 \times 35 = 231\,000$ |
| Charges fixes imputées | $150\,000 \times 0{,}90 = 135\,000$ | $150\,000 \times 1{,}10 = 165\,000$ |
| **Coût imputé** | **324 000** | **396 000** |
| **Coût de l'heure** | $324\,000 / 5\,400 = \mathbf{60}$ | $396\,000 / 6\,600 = \mathbf{60}$ |
| Écart | Coût de sous-activité : **15 000** | Boni de suractivité : **15 000** |

Le coût de l'heure est stable à 60 DH $= 150\,000 / 6\,000 + 35$.

**3)** Sans imputation rationnelle : avril $(150\,000 + 189\,000) / 5\,400 \approx 62{,}78$ DH ; mai $(150\,000 + 231\,000) / 6\,600 \approx 57{,}73$ DH. Le coût varierait de plus de 5 DH d'un mois à l'autre sans aucun changement d'efficacité.

</details>

### Exercice 3 — Rabat Cosmétiques : la méthode ABC révèle un produit déficitaire

La société « Rabat Cosmétiques » fabrique une crème (C, 50 000 unités) et un parfum (P, 10 000 unités). Ses charges indirectes (480 000 DH) sont analysées par activité :

| Activité | Coût (DH) | Inducteur | Crème | Parfum |
|---|---:|---|---:|---:|
| Approvisionnement | 96 000 | Commandes d'achat | 40 | 80 |
| Lancement des lots | 144 000 | Nombre de lots | 30 | 60 |
| Conditionnement | 120 000 | Unités conditionnées | 50 000 | 10 000 |
| Administration des ventes | 120 000 | Commandes clients | 150 | 250 |

Coûts directs unitaires : crème 12 DH, parfum 30 DH. Prix de vente : crème 22 DH, parfum 50 DH. Jusqu'ici, l'entreprise imputait toutes les charges indirectes au nombre d'unités produites.

1. Calculez le coût indirect unitaire de chaque produit selon la méthode traditionnelle.
2. Calculez le coût de chaque inducteur, puis le coût indirect unitaire de chaque produit selon ABC.
3. Comparez les résultats unitaires et totaux obtenus par les deux méthodes. Que doit faire l'entreprise ?

<details><summary>Voir le corrigé</summary>

**1) Méthode traditionnelle** : $480\,000 / 60\,000 = 8$ DH par unité, pour les deux produits.

**2) Méthode ABC**

| Activité | Coût de l'inducteur | Crème | Parfum |
|---|---:|---:|---:|
| Approvisionnement | $96\,000 / 120 = 800$ | 32 000 | 64 000 |
| Lancement des lots | $144\,000 / 90 = 1\,600$ | 48 000 | 96 000 |
| Conditionnement | $120\,000 / 60\,000 = 2$ | 100 000 | 20 000 |
| Administration des ventes | $120\,000 / 400 = 300$ | 45 000 | 75 000 |
| **Total** | | **225 000** | **255 000** |
| **Par unité** | | **4,50 DH** | **25,50 DH** |

**3) Comparaison**

| Résultat unitaire | Crème | Parfum |
|---|---:|---:|
| Méthode traditionnelle | $22 - 12 - 8 = 2$ DH | $50 - 30 - 8 = 12$ DH |
| Méthode ABC | $22 - 12 - 4{,}50 = 5{,}50$ DH | $50 - 30 - 25{,}50 = -\,5{,}50$ DH |

Résultat total : traditionnel $100\,000 + 120\,000 = 220\,000$ DH ; ABC $275\,000 - 55\,000 = 220\,000$ DH. Le **total est identique** : seule la répartition change.

Le parfum, fabriqué en petits lots avec beaucoup de commandes, consomme bien plus d'activités que son volume ne le laisse croire. Il semblait le plus rentable ; il est en réalité **déficitaire**. L'entreprise doit agir sur ses **inducteurs** (lots plus grands, regroupement des commandes d'achat, commande minimum pour les clients) ou sur son **prix**, plutôt que d'abandonner le produit sans analyse de sa marge sur coût variable.

</details>

### Exercice 4 — Briqueterie : le même produit, trois coûts différents

Une briqueterie d'El Jadida supporte 240 000 DH de charges fixes par mois. Le coût variable est de 3 DH par bloc. L'activité normale est de 40 000 blocs. Elle a produit 40 000 blocs en avril, 32 000 en mai et 44 000 en juin.

1. Calculez le coût complet réel d'un bloc chaque mois.
2. Calculez le coût d'un bloc avec imputation rationnelle, puis l'écart d'activité.
3. En mai, le directeur commercial veut augmenter le prix « parce que le coût a monté ». Que répondez-vous ?

<details><summary>Voir le corrigé</summary>

**1) et 2)**

| | Avril | Mai | Juin |
|---|---:|---:|---:|
| Production | 40 000 | 32 000 | 44 000 |
| Coût complet réel par bloc | 6 + 3 = 9,00 | 7,50 + 3 = 10,50 | 5,45 + 3 = 8,45 |
| CIR | 1,00 | 0,80 | 1,10 |
| Charges fixes imputées | 240 000 | 192 000 | 264 000 |
| **Coût avec imputation rationnelle** | **9,00** | **9,00** | **9,00** |
| Écart | 0 | − 48 000 (sous-activité) | + 24 000 (suractivité) |

**3)** Le coût de fabrication n'a pas changé : 9 DH. La hausse de 1,50 DH vient de la **sous-activité** : 48 000 DH de charges fixes n'ont pas été utilisés. Augmenter le prix risquerait de faire encore baisser les ventes, donc la production, donc d'augmenter encore le coût. Il faut plutôt chercher des commandes ou réduire les charges fixes.

</details>

### Exercice 5 — Imputation rationnelle et concordance

Une entreprise de Guercif a deux ateliers :

| | Atelier 1 | Atelier 2 |
|---|---:|---:|
| Charges fixes (DH) | 40 000 | 50 000 |
| Charges variables (DH) | 45 000 | 33 000 |
| Activité normale (heures) | 3 000 | 2 000 |
| Activité réelle (heures) | 2 700 | 2 200 |

Le résultat analytique avec imputation rationnelle est de 18 000 DH. Les charges non incorporables s'élèvent à 3 000 DH.

1. Calculez le CIR et le coût de l'heure de chaque atelier.
2. Calculez les écarts d'activité.
3. Retrouvez le résultat de la comptabilité générale.

<details><summary>Voir le corrigé</summary>

**1)**

| | Atelier 1 | Atelier 2 |
|---|---:|---:|
| CIR | 2 700 ÷ 3 000 = 0,90 | 2 200 ÷ 2 000 = 1,10 |
| Charges fixes imputées | 36 000 | 55 000 |
| Charges variables | 45 000 | 33 000 |
| **Total imputé** | **81 000** | **88 000** |
| **Coût de l'heure** | **30** | **40** |

**2)** Atelier 1 : $36\,000 - 40\,000 = -\,4\,000$ DH (**coût de sous-activité**). Atelier 2 : $55\,000 - 50\,000 = +\,5\,000$ DH (**boni de suractivité**).

**3)** $18\,000 - 4\,000 + 5\,000 - 3\,000 = \mathbf{16\,000\ DH}$. La sous-activité est une charge réelle que les coûts n'ont pas supportée : on la retranche. Le boni a été compté en trop dans les coûts : on l'ajoute.

</details>

### Exercice 6 — ABC : deux modèles de portes

Une entreprise de Tit Mellil fabrique une porte standard (10 000 unités) et une porte sur mesure (2 500 unités). Ses charges indirectes s'élèvent à 440 000 DH :

| Activité | Coût (DH) | Inducteur | Standard | Sur mesure |
|---|---:|---|---:|---:|
| Traiter les commandes | 60 000 | Commande | 100 | 200 |
| Régler les machines | 90 000 | Réglage | 15 | 45 |
| Usiner | 240 000 | Heure-machine | 2 500 | 1 500 |
| Expédier | 50 000 | Expédition | 200 | 300 |

1. Répartissez les 440 000 DH avec une seule unité d'œuvre : l'heure-machine. Donnez le coût indirect par porte.
2. Refaites le calcul par la méthode ABC.
3. Comparez et concluez.

<details><summary>Voir le corrigé</summary>

**1)** Coût de l'heure : $440\,000 / 4\,000 = 110$ DH. Standard : 275 000 DH, soit **27,50 DH** par porte. Sur mesure : 165 000 DH, soit **66 DH** par porte.

**2)**

| Activité | Coût de l'inducteur | Standard | Sur mesure |
|---|---:|---:|---:|
| Commandes | 60 000 ÷ 300 = 200 | 20 000 | 40 000 |
| Réglages | 90 000 ÷ 60 = 1 500 | 22 500 | 67 500 |
| Usinage | 240 000 ÷ 4 000 = 60 | 150 000 | 90 000 |
| Expéditions | 50 000 ÷ 500 = 100 | 20 000 | 30 000 |
| **Total** | | **212 500** | **227 500** |
| **Par porte** | | **21,25** | **91,00** |

Contrôle : 212 500 + 227 500 = 440 000 ✔.

**3)** Avec les heures-machine, la porte standard paie 62 500 DH pour la porte sur mesure. La méthode ABC montre que le sur-mesure consomme beaucoup de commandes et de réglages. L'entreprise peut augmenter son prix sur mesure, fixer une quantité minimale par commande ou réduire le temps de réglage. Le total des charges, lui, n'a pas changé.

</details>
`,
    qcm: [
      { q: "Le coefficient d'imputation rationnelle est égal à :", choix: ["Activité normale / activité réelle", "Charges fixes / charges variables", "Activité réelle / activité normale", "Activité réelle / capacité maximale"], bonne: 2, explication: "CIR = activité réelle / activité normale." },
      { q: "L'imputation rationnelle s'applique :", choix: ["Aux charges fixes", "Aux charges variables", "Aux charges directes uniquement", "Au chiffre d'affaires"], bonne: 0, explication: "Seules les charges fixes sont imputées en fonction du CIR." },
      { q: "CF 200 000 DH, CIR 0,85. Coût de sous-activité ?", choix: ["170 000 DH", "30 000 DH", "0 DH", "235 000 DH"], bonne: 1, explication: "200 000 × (1 − 0,85) = 30 000 DH." },
      { q: "Un CIR supérieur à 1 traduit :", choix: ["Un coût de sous-activité", "Une activité nulle", "Une perte", "Un boni de suractivité"], bonne: 3, explication: "L'activité réelle dépasse l'activité normale." },
      { q: "Avec l'imputation rationnelle, le coût de l'unité d'œuvre :", choix: ["Reste égal au coût à l'activité normale", "Varie fortement avec l'activité", "Est toujours nul", "Est égal au coût variable seul"], bonne: 0, explication: "Les fluctuations d'activité sont neutralisées." },
      { q: "Dans la concordance, un coût de sous-activité est :", choix: ["Ajouté au résultat analytique", "Ignoré", "Retranché du résultat analytique", "Ajouté aux charges supplétives"], bonne: 2, explication: "Ces charges fixes n'ont pas été imputées : le résultat analytique est trop élevé." },
      { q: "Dans la méthode ABC, un inducteur de coût est :", choix: ["Une charge directe", "Le facteur qui explique la consommation de ressources par une activité", "Un centre auxiliaire", "Un taux de marge"], bonne: 1, explication: "Nombre de lots, de commandes, de contrôles…" },
      { q: "La méthode traditionnelle à unités d'œuvre volumiques tend à :", choix: ["Sous-évaluer le coût des produits en grandes séries", "Ignorer les charges indirectes", "Donner le même résultat que l'ABC dans tous les cas", "Surévaluer le coût des grandes séries et sous-évaluer celui des petites séries complexes"], bonne: 3, explication: "C'est le subventionnement croisé que l'ABC corrige." },
      { q: "Activité « réglages » : 90 000 DH pour 45 lots. Un produit lancé en 10 lots reçoit :", choix: ["2 000 DH", "9 000 DH", "20 000 DH", "4 500 DH"], bonne: 2, explication: "90 000 / 45 = 2 000 DH par lot ; 10 × 2 000 = 20 000 DH." },
      { q: "Par rapport à la méthode des centres, la méthode ABC modifie :", choix: ["La répartition des charges indirectes entre produits", "Le total des charges indirectes", "Le chiffre d'affaires", "Les charges directes"], bonne: 0, explication: "Le total reste le même ; seule sa répartition change." },
      { q: "Activité normale 5 000 h, réelle 4 000 h, CF 60 000 DH, CV 32 000 DH. Coût de l'heure avec imputation rationnelle ?", choix: ["23 DH", "18,40 DH", "16 DH", "20 DH"], bonne: 3, explication: "(60 000 × 0,8 + 32 000) ÷ 4 000 = 80 000 ÷ 4 000 = 20 DH." },
      { q: "Supprimer une activité sans valeur ajoutée fait vraiment baisser les charges si :", choix: ["Le nombre de produits augmente", "Les ressources libérées sont supprimées ou réemployées", "Le prix de vente augmente", "L'inducteur change de nom"], bonne: 1, explication: "Sinon, la dépense reste et devient un coût de sous-activité." },
    ],
  },
  9: {
    titre: "Le direct costing et le coût marginal",
    description: "Direct costing simple et évolué, marge sur coût spécifique, effet des stocks, coût marginal et premiers écarts : cours et exercices corrigés (S3).",
    resume: md`
## L'essentiel — Le direct costing et le coût marginal

- **Direct costing simple** : on n'impute que les charges variables ; résultat = somme des MCV − charges fixes totales.
- **Direct costing évolué** : on sépare les charges fixes **spécifiques** (propres à un produit) et **communes**.
- **MCS = MCV − charges fixes spécifiques** ; résultat = somme des MCS − charges fixes communes.
- **Abandon** : on garde un produit dont la MCS est positive ; on arrête si elle est négative **et** si ses charges spécifiques disparaissent vraiment.
- **Effet des stocks** : si le stock augmente, le résultat en coût complet dépasse celui du direct costing ; l'écart est égal aux charges fixes placées dans le stock.
- **Coût marginal** = variation du coût total ÷ variation de la quantité ; il est égal au coût variable unitaire tant que la capacité suffit.
- **Commande supplémentaire** : on accepte si le prix dépasse le coût marginal, sans effet sur les ventes habituelles.
- **Optimum technique** : coût moyen = coût marginal. **Optimum économique** : recette marginale = coût marginal.
- **Écart** = coût réel − coût préétabli ; il se partage en écart sur quantité et écart sur prix.
- **Bilan** : les stocks restent évalués au coût de production complet ; le direct costing est un outil interne.
`,
    exercices: md`
### Exercice 2 — Zellige : une commande au-delà de la capacité

Un atelier de zellige de Meknès produit et vend 4 000 m² à 260 DH. Coût variable : 150 DH le m² ; charges fixes : 330 000 DH. Un promoteur demande 1 500 m² de plus. Il faudra une équipe de nuit, dont l'encadrement coûte 45 000 DH ; le coût variable ne change pas.

1. Calculez le résultat actuel et le coût complet du m².
2. Calculez le coût marginal de la commande.
3. Le promoteur propose 200 DH le m². Faut-il accepter ?

<details><summary>Voir le corrigé</summary>

**1)** Résultat : $4\,000 \times (260 - 150) - 330\,000 = \mathbf{110\,000\ DH}$. Coût complet : $150 + 330\,000 / 4\,000 = 232{,}50$ DH le m².

**2)** Supplément de charges : $1\,500 \times 150 + 45\,000 = 270\,000$ DH. Coût marginal : $270\,000 / 1\,500 = \mathbf{180\ DH}$ le m².

**3)** 200 DH dépasse 180 DH : le gain est de $1\,500 \times 20 = 30\,000$ DH et le résultat passe à **140 000 DH**. On accepte donc, même si 200 DH est inférieur au coût complet de 232,50 DH. Deux réserves : les clients à 260 DH ne doivent pas demander la même remise, et le travail de nuit ne doit pas faire baisser la qualité.

</details>

### Exercice 3 — Deux mois, deux méthodes, un même total

Une usine de Tétouan vend un article 90 DH. Coût variable : 55 DH ; charges fixes de production : 120 000 DH par mois. Il n'y a pas de stock au 1ᵉʳ mars.

| | Mars | Avril |
|---|---:|---:|
| Production | 6 000 | 5 000 |
| Ventes | 5 000 | 6 000 |

1. Calculez le résultat de chaque mois en direct costing.
2. Calculez-le en coût complet (sorties en FIFO).
3. Comparez les totaux des deux mois et expliquez.

<details><summary>Voir le corrigé</summary>

**1)** Mars : $5\,000 \times 35 - 120\,000 = 55\,000$ DH. Avril : $6\,000 \times 35 - 120\,000 = 90\,000$ DH.

**2)** Mars : coût unitaire $55 + 120\,000 / 6\,000 = 75$ DH ; résultat $5\,000 \times (90 - 75) = 75\,000$ DH.
Avril : coût unitaire $55 + 120\,000 / 5\,000 = 79$ DH ; coût des ventes $1\,000 \times 75 + 5\,000 \times 79 = 470\,000$ DH ; résultat $540\,000 - 470\,000 = 70\,000$ DH.

**3)**

| | Mars | Avril | Total |
|---|---:|---:|---:|
| Direct costing | 55 000 | 90 000 | **145 000** |
| Coût complet | 75 000 | 70 000 | **145 000** |

Sur deux mois, le stock revient à zéro et les totaux sont égaux. En mars, le coût complet place $1\,000 \times 20 = 20\,000$ DH de charges fixes dans le stock ; elles pèsent sur le résultat d'avril. Le direct costing suit mieux les **ventes** : avril, où l'on vend plus, est bien le meilleur mois.

</details>

### Exercice 4 — Premiers écarts : matière et main-d'œuvre

Pour fabriquer une chaise, une entreprise de Salé prévoit 3 kg de métal à 8 DH et 1 h 30 de travail à 18 DH l'heure. En mai, elle a fabriqué 2 000 chaises avec 6 300 kg à 7,80 DH et 3 120 heures à 17,50 DH.

1. Calculez les écarts sur matière (total, quantité, prix).
2. Calculez les écarts sur main-d'œuvre (total, temps, taux).
3. Rédigez un commentaire de trois lignes.

<details><summary>Voir le corrigé</summary>

**1)** Prévu pour 2 000 chaises : 6 000 kg, soit 48 000 DH. Réel : $6\,300 \times 7{,}80 = 49\,140$ DH.
- Écart total : **+ 1 140 DH** (défavorable).
- Écart sur quantité : $(6\,300 - 6\,000) \times 8 = +\,2\,400$ DH (défavorable).
- Écart sur prix : $(7{,}80 - 8) \times 6\,300 = -\,1\,260$ DH (favorable). Contrôle : 2 400 − 1 260 = 1 140 ✔.

**2)** Prévu : 3 000 heures, soit 54 000 DH. Réel : $3\,120 \times 17{,}50 = 54\,600$ DH.
- Écart total : **+ 600 DH** (défavorable).
- Écart sur temps : $(3\,120 - 3\,000) \times 18 = +\,2\,160$ DH (défavorable).
- Écart sur taux : $(17{,}50 - 18) \times 3\,120 = -\,1\,560$ DH (favorable). Contrôle : 2 160 − 1 560 = 600 ✔.

**3)** L'entreprise paie moins cher son métal et ses heures, mais elle en consomme davantage. Une matière de moindre qualité ou des ouvriers moins expérimentés peuvent expliquer les deux dépassements. Il faut donc examiner les achats et l'atelier **ensemble**.

</details>

### Exercice 5 — Optimum technique et optimum économique

Le coût total mensuel d'un atelier est $C(q) = 0{,}5q^2 + 20q + 3\,200$ (en DH, $q$ en unités). Le prix de vente est de 120 DH.

1. Exprimez le coût moyen et le coût marginal.
2. Trouvez l'optimum technique.
3. Trouvez la quantité qui rend le profit maximal et calculez ce profit.
4. Comparez avec le profit à l'optimum technique.

<details><summary>Voir le corrigé</summary>

**1)** $CM(q) = 0{,}5q + 20 + \dfrac{3\,200}{q}$ ; $Cm(q) = C'(q) = q + 20$.

**2)** $CM = Cm$ : $0{,}5q + 20 + 3\,200/q = q + 20$, donc $q^2 = 6\,400$ et $q = \mathbf{80}$ unités. Le coût moyen minimal est de $40 + 20 + 40 = 100$ DH.

**3)** Le prix est constant : la recette marginale est de 120 DH. $q + 20 = 120$, donc $q = \mathbf{100}$ unités. Profit : $12\,000 - (5\,000 + 2\,000 + 3\,200) = \mathbf{1\,800\ DH}$.

**4)** À 80 unités : $9\,600 - 8\,000 = 1\,600$ DH. Produire au coût moyen le plus bas ne donne pas le plus grand profit : entre 80 et 100 unités, chaque unité coûte encore moins de 120 DH, donc elle rapporte.

</details>

### Exercice 6 — Fabriquer ou acheter ?

Une entreprise de Nador fabrique 4 000 composants par an. Coût variable : 42 DH. La machine et le technicien réservés à ce composant coûtent 36 000 DH par an. L'entreprise lui impute aussi 15 DH par unité de charges fixes communes. Un fournisseur propose le composant à 54 DH.

1. Calculez le coût complet du composant. Que semble-t-il conseiller ?
2. Quelles charges disparaîtraient si l'on achetait ? Concluez.
3. À partir de quelle quantité la fabrication devient-elle préférable ?

<details><summary>Voir le corrigé</summary>

**1)** Coût complet : $42 + 36\,000 / 4\,000 + 15 = 42 + 9 + 15 = 66$ DH. Il dépasse 54 DH : il semble conseiller d'acheter.

**2)** Charges évitées en achetant : $4\,000 \times 42 + 36\,000 = 204\,000$ DH, soit 51 DH par unité. Coût de l'achat : $4\,000 \times 54 = 216\,000$ DH. Les 15 DH de charges communes resteraient à payer dans tous les cas. Acheter coûterait **12 000 DH de plus** par an : il faut continuer à fabriquer.

**3)** Fabriquer est préférable si $42q + 36\,000 < 54q$, donc $q > 36\,000 / 12 = \mathbf{3\,000}$ composants. En dessous, il vaut mieux acheter, à condition que la machine et le technicien soient réellement libérés.

</details>
`,
    qcm: [
      { q: "Le direct costing simple impute aux produits :", choix: ["Toutes les charges", "Les seules charges variables", "Les seules charges indirectes", "Les charges fixes communes"], bonne: 1, explication: "Les charges fixes sont retranchées en bloc de la somme des marges." },
      { q: "La marge sur coût spécifique est égale à :", choix: ["CA − coût de revient", "MCV − charges fixes communes", "CA − charges directes d'achat", "MCV − charges fixes spécifiques"], bonne: 3, explication: "On retire à la MCV les charges fixes propres au produit." },
      { q: "Un produit a une MCV de 90 000 DH et des charges fixes spécifiques de 65 000 DH. Sa MCS est de :", choix: ["25 000 DH", "155 000 DH", "65 000 DH", "− 25 000 DH"], bonne: 0, explication: "90 000 − 65 000 = 25 000 DH." },
      { q: "Les MCS de trois produits sont 80 000, 45 000 et 10 000 DH ; charges communes 100 000 DH. Résultat ?", choix: ["135 000 DH", "25 000 DH", "35 000 DH", "− 35 000 DH"], bonne: 2, explication: "135 000 − 100 000 = 35 000 DH." },
      { q: "Un produit a une MCS positive et une perte en coût complet. En principe, l'entreprise doit :", choix: ["Le supprimer aussitôt", "Le garder", "Doubler son prix", "Arrêter toute production"], bonne: 1, explication: "Il contribue à payer les charges fixes communes." },
      { q: "La production dépasse les ventes. Comparé au direct costing, le résultat en coût complet est :", choix: ["Plus élevé", "Plus faible", "Identique", "Toujours nul"], bonne: 0, explication: "Une partie des charges fixes reste dans le stock final." },
      { q: "CF 90 000 DH, production 3 000, ventes 2 500, pas de stock initial. Écart entre les deux résultats ?", choix: ["90 000 DH", "30 000 DH", "75 000 DH", "15 000 DH"], bonne: 3, explication: "500 unités en stock × 30 DH de charges fixes unitaires = 15 000 DH." },
      { q: "Tant que la capacité suffit, le coût marginal est égal :", choix: ["Au coût complet unitaire", "Au prix de vente", "Au coût variable unitaire", "Aux charges fixes unitaires"], bonne: 2, explication: "Les charges fixes ne changent pas." },
      { q: "Coût total : 500 000 DH pour 1 000 unités et 560 000 DH pour 1 200 unités. Coût marginal unitaire ?", choix: ["300 DH", "500 DH", "467 DH", "60 DH"], bonne: 0, explication: "60 000 ÷ 200 = 300 DH." },
      { q: "Le profit est maximal lorsque :", choix: ["Le coût moyen est minimal", "Les charges fixes sont nulles", "La production est maximale", "La recette marginale est égale au coût marginal"], bonne: 3, explication: "C'est l'optimum économique." },
      { q: "Prévu : 1 000 kg à 5 DH ; réel : 1 100 kg à 4,80 DH. L'écart sur quantité est de :", choix: ["− 220 DH", "+ 280 DH", "+ 500 DH", "+ 480 DH"], bonne: 2, explication: "(1 100 − 1 000) × 5 = + 500 DH, défavorable." },
      { q: "Pour choisir entre fabriquer et acheter, on compare le prix d'achat :", choix: ["Au coût complet", "Aux charges que l'achat ferait disparaître", "Au prix de vente du produit fini", "Aux seules charges communes"], bonne: 1, explication: "Les charges communes restent à payer dans les deux cas." },
    ],
  },
};

export default chapitres;
