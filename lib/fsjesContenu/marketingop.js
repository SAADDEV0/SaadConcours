// Marketing Opérationnel (S5, filière Marketing et Actions Commerciales) — compléments par chapitre : description SEO, résumé, exercices 2 et 3, QCM.
const md = String.raw;

const chapitres = {
  1: {
    titre: "Le marketing opérationnel : du plan d'action au tableau de bord",
    description: "Marketing stratégique et opérationnel, objectifs SMART, plan d'action, méthodes de budget, compte d'exploitation, contribution, tableau de bord et ROI.",
    resume: md`
## L'essentiel — Plan d'action et tableau de bord

- Le **marketing opérationnel** met en œuvre la stratégie à court terme par le plan de marchéage, dans un budget, avec des résultats mesurés.
- Objectifs **SMART**, de trois familles : commerciaux (volume, PDM), comportementaux (essai, réachat), de communication (notoriété, image).
- Plan d'action : quoi, qui, quand, combien, comment mesurer ; calendrier marocain (Ramadan, Aïd, rentrée, été).
- Budget : % du CA (simple mais logique inversée), alignement concurrence (**part de voix**), **objectifs et moyens** (le plus logique).
- **Contribution marketing** = marge sur coût variable − dépenses marketing imputables.
- Volume couvrant le budget : $Q_{min} = \text{Dépenses marketing} / \text{marge unitaire}$.
- $\text{ROI} = (\text{marge additionnelle} - \text{coût}) / \text{coût}$ ; toujours sur la marge, jamais sur le CA.
- Tableau de bord : indicateurs de résultat (ventes, PDM, contribution) et d'action (DN, notoriété, visites).
- **Analyse des écarts** : écart sur CA = écart sur prix $(P_r - P_p) Q_r$ + écart sur volume $(Q_r - Q_p) P_p$ ; l'écart sur volume = écart de marché + écart de part de marché.
`,
    exercices: md`
### Exercice 2 — Le compte d'exploitation de deux marques

La société Nadif commercialise deux lessives :

| | Marque A | Marque B |
|---|---:|---:|
| Volume (unités) | 800 000 | 300 000 |
| Prix net (DH) | 12 | 20 |
| Coût variable unitaire (DH) | 7,20 | 13 |
| Dépenses marketing (DH) | 2 100 000 | 2 400 000 |

1. Établissez le compte d'exploitation marketing de chaque marque.
2. Quel volume la marque B doit-elle vendre pour couvrir ses dépenses marketing ?
3. Faut-il abandonner la marque B ? Discutez.

<details><summary>Voir le corrigé</summary>

**1)**

| | Marque A | Marque B |
|---|---:|---:|
| Chiffre d'affaires | 9 600 000 | 6 000 000 |
| Coûts variables | 5 760 000 | 3 900 000 |
| Marge sur coût variable | 3 840 000 | 2 100 000 |
| Dépenses marketing | 2 100 000 | 2 400 000 |
| **Contribution** | **1 740 000** | **−300 000** |

**2)** Marge unitaire de B : $20 - 13 = 7$ DH. Volume minimal : $2\,400\,000 / 7 \approx 342\,857$ unités, soit environ 42 900 de plus qu'aujourd'hui.

**3)** Pas forcément. Si B est en phase de lancement, des dépenses élevées sont normales et la contribution peut devenir positive avec la croissance des ventes. Il faut examiner sa trajectoire (ventes, réachat), sa place dans le positionnement de l'entreprise et la possibilité de réduire ses dépenses. Si B est une marque ancienne en déclin, la réduction du budget ou le retrait se discutent.

</details>

### Exercice 3 — Fixer le budget de communication

Sur le marché des eaux minérales, les dépenses de communication de toutes les marques atteignent 40 000 000 DH par an. La marque Aïn Tafraout détient 10 % de part de marché et prévoit un chiffre d'affaires de 50 000 000 DH. Sa règle habituelle est de consacrer 6 % du CA à la communication.

1. Calculez le budget selon la règle habituelle et la part de voix correspondante.
2. Quel budget permettrait d'aligner la part de voix sur la part de marché ?
3. Quelle méthode recommanderiez-vous ?

<details><summary>Voir le corrigé</summary>

**1)** Budget : $50\,000\,000 \times 6\,\% = 3\,000\,000$ DH. Part de voix : $3\,000\,000 / 40\,000\,000 = 7{,}5\,\%$.

**2)** Pour une part de voix de 10 % : $40\,000\,000 \times 10\,\% = 4\,000\,000$ DH.

**3)** Une part de voix (7,5 %) inférieure à la part de marché (10 %) expose la marque à une érosion. La méthode **objectifs et moyens** est préférable : fixer l'objectif (maintenir ou gagner de la part de marché), chiffrer les actions nécessaires, puis vérifier la contribution. Le chiffre de 4 000 000 DH est un repère utile, pas une règle automatique.

</details>

### Exercice 4 — Les écarts de la marque Argania

Une marque d'huile d'argan cosmétique avait prévu pour l'année : marché de 500 000 flacons, part de marché de 20 %, prix net de 45 DH. Réalisé : marché de 560 000 flacons, part de marché de 18 %, prix net moyen de 44 DH.

1. Calculez le volume et le CA prévus et réalisés, puis l'écart global sur CA.
2. Décomposez cet écart en écart sur prix et écart sur volume.
3. Décomposez l'écart sur volume en écart de marché et écart de part de marché.
4. Le chef de produit affirme que « l'année est presque conforme au plan ». Qu'en pensez-vous ?

<details><summary>Voir le corrigé</summary>

**1)** Volume prévu : $500\,000 \times 20\,\% = 100\,000$ flacons ; CA prévu : $100\,000 \times 45 = 4\,500\,000$ DH. Volume réalisé : $560\,000 \times 18\,\% = 100\,800$ flacons ; CA réalisé : $100\,800 \times 44 = 4\,435\,200$ DH. Écart global : $4\,435\,200 - 4\,500\,000 = -64\,800$ DH (défavorable).

**2)** Écart sur prix : $(44 - 45) \times 100\,800 = -100\,800$ DH. Écart sur volume : $(100\,800 - 100\,000) \times 45 = +36\,000$ DH. Contrôle : $-100\,800 + 36\,000 = -64\,800$ DH.

**3)** Écart de marché : $(560\,000 - 500\,000) \times 20\,\% \times 45 = +540\,000$ DH. Écart de part de marché : $(18\,\% - 20\,\%) \times 560\,000 \times 45 = -504\,000$ DH. Contrôle : $540\,000 - 504\,000 = 36\,000$ DH.

**4)** Le chiffre global (−1,4 % du CA prévu) cache deux mauvaises nouvelles. Le marché a progressé de 12 % et aurait dû apporter 540 000 DH de plus ; la marque a perdu deux points de part de marché (−504 000 DH), donc elle a moins bien profité de la croissance que ses concurrents ; elle a aussi baissé son prix moyen. La situation est préoccupante : il faut chercher la cause de la perte de part (distribution, concurrence, communication).

</details>

### Exercice 5 — Choisir les actions d'un plan sous contrainte de budget

Une marque de café moulu (marge unitaire de 8 DH par paquet) dispose d'un budget marketing de 1 200 000 DH. Trois actions sont proposées :

| Action | Coût (DH) | Paquets additionnels prévus | Remarque |
|---|---:|---:|---|
| Campagne TV | 900 000 | 150 000 | — |
| Promotion « −2 DH » en magasin | 300 000 | 60 000 | La réduction s'applique aux paquets additionnels |
| Campagne sur les réseaux sociaux | 250 000 | 45 000 | — |

1. Calculez la marge additionnelle et le ROI de chaque action.
2. Quelles combinaisons respectent le budget ? Laquelle retenez-vous ?
3. Quelle limite voyez-vous à ce raisonnement ?

<details><summary>Voir le corrigé</summary>

**1)** TV : $150\,000 \times 8 = 1\,200\,000$ DH ; ROI $= (1\,200\,000 - 900\,000) / 900\,000 = 33{,}3\,\%$.
Promotion : la marge unitaire tombe à $8 - 2 = 6$ DH ; $60\,000 \times 6 = 360\,000$ DH ; ROI $= 60\,000 / 300\,000 = 20\,\%$.
Réseaux sociaux : $45\,000 \times 8 = 360\,000$ DH ; ROI $= 110\,000 / 250\,000 = 44\,\%$.

**2)** Les trois actions ensemble coûtent 1 450 000 DH : c'est trop.

| Combinaison | Coût (DH) | Marge (DH) | ROI |
|---|---:|---:|---:|
| TV + réseaux sociaux | 1 150 000 | 1 560 000 | 35,7 % |
| TV + promotion | 1 200 000 | 1 560 000 | 30,0 % |
| Promotion + réseaux sociaux | 550 000 | 720 000 | 30,9 % |

On retient **TV + réseaux sociaux** : même marge que TV + promotion, pour 50 000 DH de moins, et le meilleur ROI. La marge nette (marge − coût) est de 410 000 DH.

**3)** Les volumes additionnels sont des prévisions : ils doivent être mesurés après coup (zone témoin, période de comparaison). Les actions ne s'additionnent pas toujours (la TV et les réseaux sociaux touchent en partie les mêmes personnes). Enfin, une action peut avoir un effet durable (notoriété) que le ROI de l'année ne mesure pas.

</details>

### Exercice 6 — Le plan d'action chiffré des biscuits Ksar

Une biscuiterie de Fès prépare le lancement national des biscuits Ksar. Prévisions de la première année : 1 200 000 paquets, prix net départ usine 3,50 DH, coût variable unitaire 2,10 DH. Dépenses marketing prévues : publicité 600 000 DH, promotion 250 000 DH, part de la force de vente imputable 300 000 DH, études 50 000 DH.

1. Établissez le compte d'exploitation marketing prévisionnel et la contribution.
2. Calculez le volume qui couvre les dépenses marketing et la marge de sécurité en pourcentage.
3. Le directeur commercial propose de vendre à 3,30 DH net en espérant 10 % de volume en plus, sans changer les dépenses. Faut-il accepter ?
4. Rédigez deux objectifs SMART et proposez quatre indicateurs pour le tableau de bord (deux de résultat, deux d'action).

<details><summary>Voir le corrigé</summary>

**1)**

| Poste | Montant (DH) |
|---|---:|
| Chiffre d'affaires : $1\,200\,000 \times 3{,}50$ | 4 200 000 |
| Coûts variables : $1\,200\,000 \times 2{,}10$ | 2 520 000 |
| Marge sur coût variable (1,40 DH par paquet) | 1 680 000 |
| Dépenses marketing : $600\,000 + 250\,000 + 300\,000 + 50\,000$ | 1 200 000 |
| **Contribution** | **480 000** |

**2)** Volume couvrant les dépenses : $1\,200\,000 / 1{,}40 \approx 857\,143$ paquets. Marge de sécurité : $(1\,200\,000 - 857\,143) / 1\,200\,000 \approx 28{,}6\,\%$ : les ventes peuvent être inférieures de 28,6 % aux prévisions avant que la contribution ne devienne négative.

**3)** Nouvelle marge unitaire : $3{,}30 - 2{,}10 = 1{,}20$ DH ; volume : $1\,320\,000$ paquets ; MCV : $1\,320\,000 \times 1{,}20 = 1\,584\,000$ DH ; contribution : $1\,584\,000 - 1\,200\,000 = 384\,000$ DH. Elle baisse de 96 000 DH : il faut refuser. La baisse de 0,20 DH réduit la marge unitaire de 14,3 % ; il faudrait $1{,}40 / 1{,}20 - 1 = 16{,}7\,\%$ de volume en plus pour garder la même marge.

**4)** Objectifs SMART : « vendre 1 200 000 paquets entre janvier et décembre » ; « être présent dans 40 % des épiceries des régions Fès-Meknès et Casablanca-Settat au 30 juin ». Indicateurs de résultat : ventes en volume par mois, contribution. Indicateurs d'action : distribution numérique, notoriété assistée de Ksar après la campagne.

</details>
`,
    qcm: [
      { q: "Le marketing opérationnel se situe plutôt :", choix: ["Sur un horizon de 10 ans", "Sur le court terme, souvent l'année", "Uniquement au lancement d'un produit", "En dehors de tout budget"], bonne: 1, explication: "Il met en œuvre la stratégie à court terme." },
      { q: "Quel objectif est rédigé de façon SMART ?", choix: ["Augmenter les ventes", "Être leader", "Atteindre 15 % de part de marché en volume à Casablanca au 31 décembre", "Améliorer l'image"], bonne: 2, explication: "Il est chiffré, localisé et daté." },
      { q: "La contribution marketing est égale à :", choix: ["CA moins coûts variables", "Marge sur coût variable moins dépenses marketing imputables", "CA moins dépenses marketing", "Résultat net"], bonne: 1, explication: "Elle mesure l'apport de la marque à la couverture des frais communs." },
      { q: "Une marque a une marge unitaire de 2 DH et un budget marketing de 600 000 DH. Le volume couvrant ce budget est :", choix: ["120 000", "300 000", "600 000", "1 200 000"], bonne: 1, explication: "600 000 / 2 = 300 000 unités." },
      { q: "Le ROI d'une action marketing se calcule à partir de :", choix: ["Le CA additionnel", "La marge additionnelle", "Le nombre de clients", "La notoriété"], bonne: 1, explication: "Le CA ne dit rien de ce que l'action rapporte vraiment." },
      { q: "La part de voix est :", choix: ["La part de marché en valeur", "La part des dépenses de communication de la marque dans celles de la catégorie", "Le taux de notoriété", "Le nombre de spots diffusés"], bonne: 1, explication: "Une part de voix durablement inférieure à la PDM menace la PDM." },
      { q: "La méthode de budget la plus logique est :", choix: ["Le pourcentage du CA passé", "Les objectifs et moyens", "Le montant de l'an dernier", "Le budget résiduel"], bonne: 1, explication: "Elle relie le budget aux résultats attendus." },
      { q: "Une action coûte 200 000 DH et génère 260 000 DH de marge additionnelle. Le ROI vaut :", choix: ["130 %", "30 %", "60 000 DH", "77 %"], bonne: 1, explication: "(260 000 − 200 000) / 200 000 = 0,30." },
      { q: "Un indicateur d'action dans un tableau de bord marketing est :", choix: ["La contribution", "Le chiffre d'affaires", "La distribution numérique", "Le résultat net"], bonne: 2, explication: "Il explique les résultats, mais n'en est pas un." },
      { q: "Pour isoler l'effet d'une action, on compare les ventes :", choix: ["À celles des concurrents", "À une base sans action (période précédente, zone témoin)", "Au budget", "Au prix"], bonne: 1, explication: "Seule la marge additionnelle compte." },
      { q: "Les ventes sont inférieures au plan alors que la part de marché a progressé. La cause principale est :", choix: ["Un marché plus petit que prévu", "Une mauvaise force de vente", "Une part de marché trop forte", "Un prix trop bas"], bonne: 0, explication: "L'écart de marché est défavorable alors que l'écart de part de marché est favorable." },
      { q: "L'écart sur prix se calcule ainsi :", choix: ["(prix réel − prix prévu) × volume réel", "(volume réel − volume prévu) × prix prévu", "(prix réel − prix prévu) × volume prévu", "CA réel − CA prévu"], bonne: 0, explication: "On valorise la différence de prix sur les quantités réellement vendues." },
      { q: "Prévu : marché de 1 000 000 d'unités, 10 % de part de marché, prix 20 DH. Réalisé : marché identique, 12 % de part. L'écart de part de marché vaut :", choix: ["+400 000 DH", "+200 000 DH", "+20 000 DH", "+2 000 000 DH"], bonne: 0, explication: "2 points × 1 000 000 × 20 DH = 400 000 DH." },
    ],
  },

  2: {
    titre: "La gestion opérationnelle du produit et de la marque",
    description: "Analyse de gamme (Pareto, contribution), retrait d'une référence, cannibalisation, modèle de Parfitt-Collins, capital de marque et MDD, avec exercices corrigés.",
    resume: md`
## L'essentiel — Produit et marque

- **Référence** : unité de la gamme (variété, format) ; chaque référence a un coût de rayon, de stock et de production.
- **Pareto / ABC** : classer par CA décroissant, cumuler ; peu de références font l'essentiel des ventes.
- Contribution d'une référence = MCV − frais fixes spécifiques ; une contribution négative durable sans rôle stratégique justifie le retrait.
- Décisions : défendre, maintenir, relancer, retirer (en gérant stocks et distributeurs).
- **Taux de cannibalisation** = ventes perdues par l'existant / ventes du nouveau produit.
- Marge nette additionnelle = $Q_{nouveau} \times m_{nouveau} - Q_{cannibalisé} \times m_{existant}$.
- **Parfitt-Collins** : $PDM = P \times R \times I$ (pénétration × réachat × intensité d'achat) ; le réachat dépend du produit.
- **Capital de marque** : notoriété, image, fidélité ; extension de marque ; pression des marques de distributeurs.
- **Entonnoir de marque** : notoriété → considération → essai → fidélité ; clients fidèles = cible × produit des taux de passage ; le maillon faible désigne l'outil du mix à mobiliser.
`,
    exercices: md`
### Exercice 2 — Analyse ABC d'une gamme de jus

Une entreprise de jus vend cinq références (CA en milliers de DH) : Orange 1 L : 4 800 ; Mangue 1 L : 1 800 ; Orange 25 cl : 900 ; Grenade 1 L : 300 ; Figue de Barbarie 1 L : 200.

1. Classez les références et calculez les pourcentages cumulés du CA.
2. Répartissez-les en groupes A, B et C (A jusqu'à environ 80 %, B jusqu'à environ 95 %).
3. La Figue de Barbarie a une marge sur coût variable de 50 000 DH et des frais fixes spécifiques de 70 000 DH. Que recommandez-vous ?

<details><summary>Voir le corrigé</summary>

**1)** Total : 8 000. Orange 1 L : 60 % ; Mangue : 82,5 % cumulé ; Orange 25 cl : 93,75 % ; Grenade : 97,5 % ; Figue de Barbarie : 100 %.

**2)** **A** : Orange 1 L et Mangue (82,5 % du CA avec 2 références sur 5) ; **B** : Orange 25 cl ; **C** : Grenade et Figue de Barbarie.

**3)** Contribution : $50\,000 - 70\,000 = -20\,000$ DH. Avant de retirer la référence, il faut vérifier son rôle (image d'innovation, produit du terroir apprécié d'un distributeur, saisonnalité). Sinon, on peut la relancer (réduire les frais spécifiques, vendre en édition limitée de saison) ou la retirer.

</details>

### Exercice 3 — Cannibalisation d'un nouveau format

Une marque de thé vend 2 000 000 boîtes de 200 g (marge unitaire 6 DH). Elle lance un format de 100 g (marge unitaire 3,60 DH) et en prévoit 900 000 boîtes. Elle estime que 60 % des acheteurs du nouveau format auraient sinon acheté une boîte de 200 g, à raison d'une boîte de 200 g pour deux boîtes de 100 g.

1. Combien de boîtes de 200 g sont cannibalisées ?
2. Calculez la marge nette additionnelle du lancement.
3. Le nouveau format est-il intéressant ?

<details><summary>Voir le corrigé</summary>

**1)** Boîtes de 100 g venant de clients du 200 g : $900\,000 \times 60\,\% = 540\,000$, soit $540\,000 / 2 = 270\,000$ boîtes de 200 g perdues.

**2)** Marge du 100 g : $900\,000 \times 3{,}60 = 3\,240\,000$ DH. Marge perdue : $270\,000 \times 6 = 1\,620\,000$ DH. Marge nette additionnelle : **1 620 000 DH**.

**3)** Oui : le gain net est positif, et la marge au gramme du petit format (3,60 DH pour 100 g) est supérieure à celle du grand (6 DH pour 200 g, soit 3 DH pour 100 g). Le petit format conquiert aussi des clients au budget limité. Il faut cependant vérifier les frais fixes spécifiques du lancement.

</details>

### Exercice 4 — L'entonnoir du fromage fondu Atlas Crème

La marque Atlas Crème vise 2 500 000 foyers. Une étude donne les taux de passage suivants, comparés à ceux du leader :

| Étape | Atlas Crème | Leader |
|---|---:|---:|
| Notoriété | 60 % | 90 % |
| Considération | 50 % | 60 % |
| Essai | 40 % | 50 % |
| Fidélité | 50 % | 55 % |

1. Calculez le nombre de foyers à chaque étape pour Atlas Crème.
2. Calculez, pour chaque étape, le rapport entre le taux d'Atlas Crème et celui du leader. Où est le maillon faible ?
3. Quelle action recommandez-vous ? Combien de foyers fidèles de plus obtiendrait-on avec une notoriété de 75 % ?

<details><summary>Voir le corrigé</summary>

**1)** Notoriété : $2\,500\,000 \times 60\,\% = 1\,500\,000$ ; considération : $1\,500\,000 \times 50\,\% = 750\,000$ ; essai : $750\,000 \times 40\,\% = 300\,000$ ; fidélité : $300\,000 \times 50\,\% = 150\,000$ foyers.

**2)** Notoriété : $60 / 90 \approx 0{,}67$ ; considération : $50 / 60 \approx 0{,}83$ ; essai : $40 / 50 = 0{,}80$ ; fidélité : $50 / 55 \approx 0{,}91$. Le maillon faible est la **notoriété** : la marque n'est connue que de 60 % des foyers.

**3)** Le produit convainc ceux qui l'essaient (fidélité proche du leader) : il faut le faire connaître (publicité, présence en rayon, PLV). Avec 75 % de notoriété : $2\,500\,000 \times 0{,}75 \times 0{,}50 \times 0{,}40 \times 0{,}50 = 187\,500$ foyers fidèles, soit **37 500 de plus**, à condition que les autres taux restent stables.

</details>

### Exercice 5 — Retirer ou garder le couscous complet ?

Une semoulerie vend une référence de couscous complet en 500 g : CA annuel de 900 000 DH, coûts variables égaux à 70 % du CA, frais fixes spécifiques (ligne de conditionnement, référencement) de 320 000 DH. Si la référence est retirée, ses frais fixes spécifiques disparaissent, et 40 % de son CA se reporte sur les autres couscous de la marque, dont le taux de marge sur coût variable est de 35 %.

1. Calculez la marge sur coût variable et la contribution de la référence.
2. Calculez l'effet du retrait sur le résultat de l'entreprise.
3. Quels arguments pourraient justifier de la garder malgré tout ?

<details><summary>Voir le corrigé</summary>

**1)** MCV : $900\,000 \times 30\,\% = 270\,000$ DH ; contribution : $270\,000 - 320\,000 = -50\,000$ DH.

**2)** Effet du retrait :

| Élément | Montant (DH) |
|---|---:|
| MCV perdue | −270 000 |
| Frais fixes spécifiques supprimés | +320 000 |
| MCV récupérée par report : $900\,000 \times 40\,\% \times 35\,\%$ | +126 000 |
| **Effet net** | **+176 000** |

Le retrait améliore le résultat de 176 000 DH : plus que la seule contribution négative (50 000 DH), grâce au report des ventes.

**3)** La référence peut avoir un rôle d'**image** (gamme santé, innovation) ou de **complément de gamme** exigé par les distributeurs : son retrait pourrait coûter des emplacements en rayon pour toute la marque. Le taux de report de 40 % est une hypothèse à vérifier. On peut aussi chercher d'abord à réduire ses frais spécifiques (sous-traiter le conditionnement) avant de la retirer.

</details>

### Exercice 6 — L'extension de marque Tafilalet Dattes

La marque Tafilalet Dattes, connue pour sa pâte de dattes (marge unitaire 2,50 DH), lance une barre énergétique aux dattes sur un marché de 30 000 000 de barres par an. Hypothèses : taux de pénétration visé 20 %, taux de réachat 30 %, indice d'intensité d'achat 1,2. Marge unitaire de la barre : 1,80 DH. On estime que 15 % des barres vendues remplaceront une unité de pâte de dattes. Frais de lancement : publicité 1 500 000 DH, échantillonnage 400 000 DH, référencement en grandes surfaces 300 000 DH.

1. Calculez la part de marché visée (Parfitt-Collins) et le volume de la première année.
2. Calculez la marge brute de la barre, la marge perdue par cannibalisation et la contribution du lancement.
3. Quel volume minimal (et quelle part de marché) faut-il atteindre pour couvrir les frais de lancement ?
4. Quels risques une extension de marque fait-elle courir à Tafilalet Dattes ?

<details><summary>Voir le corrigé</summary>

**1)** $PDM = 20\,\% \times 30\,\% \times 1{,}2 = 7{,}2\,\%$. Volume : $30\,000\,000 \times 7{,}2\,\% = 2\,160\,000$ barres.

**2)** Marge de la barre : $2\,160\,000 \times 1{,}80 = 3\,888\,000$ DH. Unités de pâte cannibalisées : $2\,160\,000 \times 15\,\% = 324\,000$ ; marge perdue : $324\,000 \times 2{,}50 = 810\,000$ DH. Frais de lancement : $1\,500\,000 + 400\,000 + 300\,000 = 2\,200\,000$ DH. Contribution : $3\,888\,000 - 810\,000 - 2\,200\,000 = 878\,000$ DH.

**3)** Marge nette par barre, cannibalisation déduite : $1{,}80 - 15\,\% \times 2{,}50 = 1{,}425$ DH. Volume minimal : $2\,200\,000 / 1{,}425 \approx 1\,543\,860$ barres, soit une part de marché de $1\,543\,860 / 30\,000\,000 \approx 5{,}15\,\%$. La marge de manœuvre par rapport aux 7,2 % visés est réelle mais limitée.

**4)** Si la barre déçoit, elle peut abîmer l'image de la pâte de dattes (dilution du capital de marque). La catégorie des barres énergétiques est éloignée (sport, goûter) : la marque doit être crédible sur ce terrain. Il faut aussi surveiller la cannibalisation, qui peut dépasser 15 %.

</details>
`,
    qcm: [
      { q: "Selon la loi de Pareto appliquée à une gamme :", choix: ["Toutes les références se valent", "Une petite partie des références fait l'essentiel des ventes", "Les petites références sont les plus rentables", "Il faut avoir 20 références"], bonne: 1, explication: "C'est la règle des 20/80." },
      { q: "La contribution d'une référence est égale à :", choix: ["Son CA", "Sa marge sur coût variable moins ses frais fixes spécifiques", "Son CA moins ses frais fixes", "Sa part de marché"], bonne: 1, explication: "On isole ce que la référence apporte vraiment." },
      { q: "Le taux de cannibalisation rapporte :", choix: ["Les ventes du concurrent à nos ventes", "Les ventes perdues par le produit existant aux ventes du nouveau produit", "Le CA au coût", "La marge au prix"], bonne: 1, explication: "Il mesure la part des ventes prise à la gamme existante." },
      { q: "Dans le modèle de Parfitt-Collins, la PDM est égale à :", choix: ["Pénétration + réachat", "Pénétration × réachat × intensité d'achat", "Notoriété × prix", "Réachat / pénétration"], bonne: 1, explication: "PDM = P × R × I." },
      { q: "Pénétration 30 %, réachat 20 %, intensité 1. La PDM estimée est :", choix: ["50 %", "6 %", "10 %", "0,6 %"], bonne: 1, explication: "0,30 × 0,20 × 1 = 0,06." },
      { q: "Un indice d'intensité d'achat supérieur à 1 signifie que les acheteurs du produit :", choix: ["Sont de petits consommateurs de la catégorie", "Sont de gros consommateurs de la catégorie", "Ne rachètent pas", "Sont fidèles à la concurrence"], bonne: 1, explication: "Ils achètent plus que la moyenne dans la catégorie." },
      { q: "Le taux de réachat dépend surtout :", choix: ["De la promotion de lancement", "De la satisfaction à l'égard du produit", "Du nombre d'échantillons", "Du prix de lancement seul"], bonne: 1, explication: "La promotion fait l'essai, le produit fait le réachat." },
      { q: "L'extension de marque consiste à :", choix: ["Créer une nouvelle marque", "Utiliser une marque connue pour une autre catégorie de produits", "Augmenter le prix", "Vendre à l'étranger"], bonne: 1, explication: "Elle réduit le coût de lancement mais peut diluer l'image." },
      { q: "Les marques de distributeurs (MDD) :", choix: ["Appartiennent aux fabricants", "Sont vendues sous le nom ou les marques propres des enseignes", "Sont interdites au Maroc", "Sont toujours plus chères"], bonne: 1, explication: "Elles mettent les marques nationales sous pression." },
      { q: "Avant de retirer une référence déficitaire, il faut vérifier :", choix: ["Uniquement son CA", "Son rôle dans l'offre et auprès des clients", "Son ancienneté", "Sa couleur de packaging"], bonne: 1, explication: "Elle peut être indispensable à un client ou à l'image." },
      { q: "Dans un entonnoir de marque, une notoriété forte et une fidélité faible indiquent plutôt un problème de :", choix: ["Produit ou d'expérience après l'essai", "Publicité", "Couverture média", "Prix d'appel"], bonne: 0, explication: "La marque est connue et essayée, mais les clients ne reviennent pas." },
      { q: "Une cible de 1 000 000 de personnes, 80 % de notoriété, 50 % de considération, 40 % d'essai et 50 % de fidélité donne :", choix: ["80 000 clients fidèles", "160 000 clients fidèles", "400 000 clients fidèles", "40 000 clients fidèles"], bonne: 0, explication: "1 000 000 × 0,8 × 0,5 × 0,4 × 0,5 = 80 000." },
      { q: "Le taux de passage de l'étape « essai » se calcule par rapport :", choix: ["Aux personnes qui considèrent la marque", "À toute la cible", "Aux clients fidèles", "Aux non-clients"], bonne: 0, explication: "Chaque taux se rapporte à l'étape précédente de l'entonnoir." },
    ],
  },

  3: {
    titre: "Les décisions de prix opérationnelles",
    description: "Élasticité-prix, baisse de prix et marge, volume d'équilibre, prix d'acceptabilité, remises successives, yield management et loi 104-12, avec exercices.",
    resume: md`
## L'essentiel — Décisions de prix

- Le **prix net** (après rabais, remises, ristournes, escomptes) détermine la marge.
- **Élasticité-prix** : $e = (\Delta Q / Q) / (\Delta P / P)$ ; $\lvert e \rvert > 1$ demande élastique (une baisse de prix augmente le CA).
- Juger sur la **marge**, pas sur le CA.
- Hausse de volume nécessaire après une baisse de prix : $m_0 / m_1 - 1$ ; baisse tolérable après une hausse : $1 - m_0 / m_1$.
- **Prix d'acceptabilité** : deux questions (trop cher, qualité douteuse) ; le prix psychologique maximise la part d'acceptants.
- Réductions successives : $P_{net} = P_{tarif} \times (1 - r_1)(1 - r_2)\dots$ ; elles ne s'additionnent pas.
- **Yield management** : prix ajustés selon la demande dans les services à capacité fixe.
- Maroc : liberté des prix et concurrence (loi 104-12, Conseil de la concurrence), information du consommateur (loi 31-08).
- **Riposte à une baisse de prix** : maintenir, s'aligner ou riposter en partie ; seuil de perte de volume $x^* = 1 - m_1 / m_0$ ; maintenir si la perte attendue reste sous ce seuil.
`,
    exercices: md`
### Exercice 2 — Une promotion à −15 % est-elle rentable ?

Un fabricant de couscous vend 60 000 sachets par mois à 18 DH (coût variable 12 DH). Il envisage une baisse de prix temporaire de 15 % pendant un mois et prévoit un volume de 75 000 sachets.

1. Calculez la marge du mois sans promotion et avec promotion.
2. Quelle hausse de volume faudrait-il pour maintenir la marge ?
3. Calculez l'élasticité implicite de la prévision.

<details><summary>Voir le corrigé</summary>

**1)** Sans promotion : $60\,000 \times 6 = 360\,000$ DH. Avec promotion : prix $18 \times 0{,}85 = 15{,}30$ DH, marge unitaire $3{,}30$ DH, marge $75\,000 \times 3{,}30 = 247\,500$ DH. Perte : **112 500 DH**.

**2)** $6 / 3{,}30 - 1 \approx 81{,}8\,\%$ : il faudrait vendre environ 109 091 sachets.

**3)** Volume : $+25\,\%$ ; prix : $-15\,\%$ ; $e = 25 / (-15) \approx -1{,}67$. Même avec une demande élastique, la baisse de 15 % est trop forte pour une marge unitaire de 6 DH sur 18 DH. La promotion ne se justifie que si elle recrute des clients qui rachèteront ensuite au prix normal.

</details>

### Exercice 3 — Remises en cascade et ristourne

Un distributeur de matériel électrique achète au tarif de 120 000 DH. Il obtient une remise de 12 %, puis une remise de 5 % pour quantité, puis un escompte de 2 % pour paiement à la commande.

1. Calculez le net à payer.
2. Quel est le taux de réduction global ?
3. En fin d'année, son chiffre d'affaires avec le fournisseur dépasse le seuil prévu et il reçoit une ristourne de 3 % sur ses achats nets de l'année, soit 2 400 000 DH. Montant de la ristourne ?

<details><summary>Voir le corrigé</summary>

**1)** $120\,000 \times 0{,}88 \times 0{,}95 \times 0{,}98 = 98\,313{,}60$ DH.

**2)** $1 - 98\,313{,}60 / 120\,000 \approx 18{,}07\,\%$ (et non 19 %).

**3)** $2\,400\,000 \times 3\,\% = 72\,000$ DH, versés en fin de période.

</details>

### Exercice 4 — Élasticité et rentabilité d'une hausse de prix

Une conserverie vend une boîte de thon 25 DH net ; coût variable unitaire 15 DH. Elle passe son prix à 27,50 DH, et ses ventes mensuelles passent de 40 000 à 36 800 boîtes.

1. Calculez la variation du prix, la variation du volume et l'élasticité-prix.
2. Comparez le CA et la marge sur coût variable avant et après la hausse.
3. La hausse était-elle une bonne décision ?

<details><summary>Voir le corrigé</summary>

**1)** Variation du prix : $(27{,}50 - 25) / 25 = +10\,\%$ ; variation du volume : $(36\,800 - 40\,000) / 40\,000 = -8\,\%$ ; élasticité : $-8\,\% / 10\,\% = -0{,}8$. La demande est **peu élastique** (valeur absolue inférieure à 1).

**2)** CA : avant $25 \times 40\,000 = 1\,000\,000$ DH ; après $27{,}50 \times 36\,800 = 1\,012\,000$ DH. MCV : avant $10 \times 40\,000 = 400\,000$ DH ; après $12{,}50 \times 36\,800 = 460\,000$ DH.

**3)** Oui : le CA augmente un peu (+1,2 %) et la marge augmente nettement (+60 000 DH par mois, +15 %). Avec une demande peu élastique, une hausse de prix accroît le CA ; elle accroît la marge encore plus, car chaque boîte rapporte 2,50 DH de plus. Il faut toutefois suivre la part de marché sur plusieurs mois.

</details>

### Exercice 5 — Le concurrent de la lessive Bayda baisse son prix

La lessive Bayda (pack de 3 kg) se vend 30 DH net ; coût variable 21 DH ; 500 000 packs par an. Le concurrent principal vient de baisser son prix. Trois options sont étudiées :

- A : s'aligner à 27 DH, volume maintenu ;
- B : maintenir 30 DH, perte de volume estimée à 20 % ;
- C : baisser à 28,50 DH, perte de volume estimée à 8 %.

1. Calculez la marge sur coût variable de chaque option.
2. Calculez le seuil de perte de volume entre l'option B et l'option A.
3. Quelle option recommandez-vous ? Sous quelles conditions ?

<details><summary>Voir le corrigé</summary>

**1)** Marge actuelle : $9 \times 500\,000 = 4\,500\,000$ DH.

| Option | Marge unitaire (DH) | Volume | MCV (DH) |
|---|---:|---:|---:|
| A : alignement à 27 DH | 6,00 | 500 000 | 3 000 000 |
| B : maintien à 30 DH | 9,00 | 400 000 | 3 600 000 |
| C : baisse à 28,50 DH | 7,50 | 460 000 | 3 450 000 |

**2)** $x^* = 1 - 6 / 9 \approx 33{,}3\,\%$ : en maintenant son prix, Bayda peut perdre jusqu'à un tiers de son volume avant que l'alignement ne devienne préférable.

**3)** L'option B donne la meilleure marge (3 600 000 DH), à condition que la perte de volume reste proche de 20 %, loin du seuil de 33 %. Il faut accompagner le maintien du prix d'actions qui défendent la différence (communication sur l'efficacité, présence en tête de gondole) et suivre les ventes chaque semaine. Si la perte dépasse le seuil, on passera à une réponse partielle ou à une marque de combat. Dans tous les cas, la marge baisse par rapport à la situation de départ : la baisse du concurrent a un coût, quelle que soit la réponse.

</details>

### Exercice 6 — Fixer le prix du savon beldi Hammam Zitoun

Une coopérative de Salé lance un savon beldi en pot de 250 g. Une enquête auprès de 400 personnes de la cible donne, pour chaque prix, la part qui trouve le produit « trop cher » et la part qui le trouve « trop bon marché pour être de qualité ».

| Prix (DH) | 20 | 25 | 30 | 35 | 40 | 45 |
|---|---:|---:|---:|---:|---:|---:|
| Trop bon marché | 60 % | 35 % | 15 % | 5 % | 2 % | 0 % |
| Trop cher | 0 % | 5 % | 12 % | 30 % | 55 % | 80 % |

La cible compte 200 000 clientes potentielles ; 25 % de celles qui jugent le prix acceptable achèteraient le produit. Coût variable unitaire : 18 DH ; frais marketing fixes : 300 000 DH.

1. Calculez la part de personnes qui jugent chaque prix acceptable. Quel est le prix psychologique optimal ?
2. Calculez, pour chaque prix, le volume, la marge sur coût variable et le résultat.
3. Quel prix recommandez-vous ? Expliquez la différence avec la question 1.

<details><summary>Voir le corrigé</summary>

**1)** Acceptable = 100 % − trop bon marché − trop cher : 20 DH : 40 % ; 25 DH : 60 % ; 30 DH : 73 % ; 35 DH : 65 % ; 40 DH : 43 % ; 45 DH : 20 %. Le prix psychologique optimal, accepté par le plus grand nombre, est **30 DH** (73 %).

**2)** Volume = $200\,000 \times$ part acceptable $\times 25\,\%$.

| Prix (DH) | Volume | Marge unitaire (DH) | MCV (DH) | Résultat (DH) |
|---|---:|---:|---:|---:|
| 20 | 20 000 | 2 | 40 000 | −260 000 |
| 25 | 30 000 | 7 | 210 000 | −90 000 |
| 30 | 36 500 | 12 | 438 000 | 138 000 |
| 35 | 32 500 | 17 | 552 500 | 252 500 |
| 40 | 21 500 | 22 | 473 000 | 173 000 |
| 45 | 10 000 | 27 | 270 000 | −30 000 |

**3)** On recommande **35 DH** : le résultat est maximal (252 500 DH). Le prix le plus accepté (30 DH) maximise le volume, pas la marge : à 35 DH, on perd 4 000 pots mais chaque pot rapporte 5 DH de plus. Ce prix reste accepté par 65 % de la cible et correspond bien à un produit artisanal positionné sur la qualité. Il faudra vérifier la cohérence avec les prix des concurrents et la marge des distributeurs.

</details>
`,
    qcm: [
      { q: "Le prix passe de 100 à 90 DH et les ventes passent de 1 000 à 1 300 unités. L'élasticité-prix vaut :", choix: ["−0,3", "−3", "−1,3", "+3"], bonne: 1, explication: "+30 % / −10 % = −3." },
      { q: "Avec une demande inélastique, une baisse de prix :", choix: ["Augmente le CA", "Diminue le CA", "Ne change rien", "Augmente toujours la marge"], bonne: 1, explication: "La hausse des quantités ne compense pas la baisse du prix." },
      { q: "Prix 40 DH, coût variable 30 DH. Après une baisse à 35 DH, la hausse de volume nécessaire pour garder la marge est :", choix: ["12,5 %", "50 %", "100 %", "14,3 %"], bonne: 2, explication: "10 / 5 − 1 = 100 %." },
      { q: "Le prix psychologique est le prix qui :", choix: ["Couvre exactement les coûts", "Maximise la proportion de la cible prête à acheter", "Est le plus bas du marché", "Finit par 99"], bonne: 1, explication: "Ni trop cher, ni suspect." },
      { q: "Deux remises successives de 10 % et 10 % équivalent à une remise globale de :", choix: ["20 %", "19 %", "21 %", "10 %"], bonne: 1, explication: "1 − 0,9 × 0,9 = 0,19." },
      { q: "La ristourne est accordée :", choix: ["Pour un défaut de qualité", "En fin de période sur le volume d'affaires réalisé", "Pour un paiement comptant", "Sur le prix catalogue de chaque produit"], bonne: 1, explication: "Le rabais compense un défaut, l'escompte un paiement anticipé." },
      { q: "L'escompte est une réduction :", choix: ["Commerciale liée à la quantité", "Financière liée au paiement comptant ou anticipé", "Accordée par l'État", "Liée à la saison"], bonne: 1, explication: "Il rémunère l'avance de trésorerie." },
      { q: "Le yield management convient surtout :", choix: ["Aux produits stockables", "Aux services à capacité fixe comme les hôtels et le transport", "Aux produits de luxe uniquement", "Au commerce de gros"], bonne: 1, explication: "Une place non vendue est perdue." },
      { q: "Au Maroc, le principe de liberté des prix est posé par :", choix: ["La loi 31-08", "La loi 104-12", "La loi 09-08", "La loi 65-99"], bonne: 1, explication: "Loi relative à la liberté des prix et de la concurrence." },
      { q: "Pour juger une baisse de prix, il faut comparer :", choix: ["Les chiffres d'affaires", "Les marges totales", "Les volumes", "Les prix des concurrents"], bonne: 1, explication: "Un CA en hausse peut cacher une marge en baisse." },
      { q: "Marge unitaire actuelle 10 DH ; après alignement sur le concurrent, 8 DH. Le seuil de perte de volume vaut :", choix: ["20 %", "25 %", "80 %", "2 %"], bonne: 0, explication: "1 − 8 / 10 = 20 % : au-delà de cette perte, il vaut mieux s'aligner." },
      { q: "Une marque de combat sert à :", choix: ["Répondre au concurrent moins cher sans baisser le prix de la marque principale", "Augmenter le prix de la marque principale", "Remplacer la marque principale", "Vendre uniquement à l'export"], bonne: 0, explication: "Elle protège l'image et la marge de la marque principale." },
      { q: "Maintenir son prix face à une baisse du concurrent est d'autant plus raisonnable que :", choix: ["La marque est différenciée et ses clients sont fidèles", "Le produit est banal", "La demande est très élastique", "La marge unitaire est très faible"], bonne: 0, explication: "Des clients fidèles limitent la perte de volume." },
    ],
  },

  4: {
    titre: "La distribution, le trade marketing et le merchandising",
    description: "Distribution au Maroc, marges en cascade, taux de marge et de marque, coefficient multiplicateur, DN et DV, trade marketing, linéaire et indice de performance.",
    resume: md`
## L'essentiel — Distribution, trade marketing, merchandising

- Maroc : commerce traditionnel très dense + grande distribution + proximité organisée et discount + commerce en ligne.
- **Taux de marge** = marge / $PA_{HT}$ ; **taux de marque** = marge / $PV_{HT}$ ; ne pas les confondre.
- **Coefficient multiplicateur** = $PV_{TTC} / PA_{HT}$ ; calcul à rebours depuis le prix public.
- **DN** = points de vente qui référencent / points de vente de l'univers ; **DV** = poids de ces points de vente dans le CA de la catégorie.
- $PDM = DV \times PDM_{détenteurs}$ : agir sur la présence ou sur la performance en magasin.
- **Trade marketing** : référencement, négociation annuelle, promotions communes, partage d'informations ; **capitaine de catégorie**.
- Merchandising : linéaire développé = au sol × niveaux ; facings ; niveaux des yeux et des mains ; emplacements chauds.
- **Indice de performance** = part de marge (ou de CA) / part de linéaire ; marge par mètre.
- **Contribution d'un canal** = (prix net encaissé − coût variable − logistique unitaire) × volume − frais fixes du canal ; volume minimal d'un canal = frais fixes / marge nette unitaire.
`,
    exercices: md`
### Exercice 2 — Du prix départ usine au prix public

Un fabricant de biscuits vend un paquet 4 DH HT à un distributeur régional, qui applique un taux de marge de 12,5 %. L'épicier applique ensuite un coefficient multiplicateur de 1,44 (TVA de 20 % incluse).

1. Calculez le prix d'achat de l'épicier et le prix public TTC.
2. Calculez le taux de marque de l'épicier.
3. Le fabricant veut un prix public de 5 DH. À quel prix doit-il vendre, toutes choses égales par ailleurs ?

<details><summary>Voir le corrigé</summary>

**1)** Prix d'achat de l'épicier : $4 \times 1{,}125 = 4{,}50$ DH HT. Prix public : $4{,}50 \times 1{,}44 = 6{,}48$ DH TTC.

**2)** $PV_{HT} = 6{,}48 / 1{,}20 = 5{,}40$ DH. Taux de marque : $(5{,}40 - 4{,}50) / 5{,}40 \approx 16{,}7\,\%$.

**3)** Prix d'achat de l'épicier : $5 / 1{,}44 \approx 3{,}47$ DH ; prix du fabricant : $3{,}47 / 1{,}125 \approx 3{,}09$ DH HT. Il faudrait sans doute réduire le format (grammage) plutôt que le prix de cession.

</details>

### Exercice 3 — DN, DV et part de marché

Dans une région, l'univers compte 5 000 points de vente. Une marque de lait en poudre est référencée dans 1 500 d'entre eux, qui réalisent 40 % des ventes de la catégorie. Sa part de marché dans ces magasins est de 25 %.

1. Calculez la DN, la DV et la part de marché.
2. La force de vente propose deux plans : (a) entrer dans 1 000 petites épiceries de plus, qui portent la DV à 46 % ; (b) organiser des animations qui portent la PDM détenteurs à 30 % sans changer la DV. Lequel rapporte le plus de part de marché ?

<details><summary>Voir le corrigé</summary>

**1)** DN $= 1\,500 / 5\,000 = 30\,\%$ ; DV $= 40\,\%$ ; PDM $= 40\,\% \times 25\,\% = 10\,\%$.

**2)** (a) $46\,\% \times 25\,\% = 11{,}5\,\%$, soit +1,5 point. (b) $40\,\% \times 30\,\% = 12\,\%$, soit +2 points. Le plan (b) rapporte plus de part de marché ; il faut ensuite comparer les coûts des deux plans.

</details>

### Exercice 4 — Le rayon thé d'un supermarché

Le rayon thé d'un supermarché de Kénitra compte 20 mètres de linéaire développé.

| Marque | Linéaire (m) | CA mensuel (DH) | Taux de marque |
|---|---:|---:|---:|
| T1 | 8 | 120 000 | 15 % |
| T2 | 6 | 60 000 | 25 % |
| T3 | 4 | 30 000 | 30 % |
| T4 | 2 | 10 000 | 40 % |

1. Calculez la marge de chaque marque, sa part dans la marge totale et sa part du linéaire.
2. Calculez l'indice de performance sur la marge et la marge par mètre.
3. Répartissez les 20 mètres proportionnellement à la marge. Quelles marques gagnent de la place ?

<details><summary>Voir le corrigé</summary>

**1) et 2)** Marge = CA × taux de marque.

| Marque | Marge (DH) | Part de la marge | Part du linéaire | Indice | Marge par mètre (DH) |
|---|---:|---:|---:|---:|---:|
| T1 | 18 000 | 39,13 % | 40 % | 0,98 | 2 250 |
| T2 | 15 000 | 32,61 % | 30 % | 1,09 | 2 500 |
| T3 | 9 000 | 19,57 % | 20 % | 0,98 | 2 250 |
| T4 | 4 000 | 8,70 % | 10 % | 0,87 | 2 000 |
| Total | 46 000 | 100 % | 100 % | | 2 300 |

**3)** T1 : $20 \times 39{,}13\,\% \approx 7{,}83$ m ; T2 : $6{,}52$ m ; T3 : $3{,}91$ m ; T4 : $1{,}74$ m. Seule **T2** gagne de la place (indice supérieur à 1) ; T4 perd un quart de mètre. Le fabricant de T4 devra défendre sa place par la nouveauté ou des conditions commerciales.

</details>

### Exercice 5 — Faut-il vendre les sardines en ligne ?

Une conserverie d'Agadir vend ses boîtes de sardines par le circuit traditionnel : prix net encaissé 6 DH, coût variable 4,20 DH, logistique 0,20 DH par boîte, 2 000 000 de boîtes par an, frais fixes du canal 1 000 000 DH. Elle étudie une boutique en ligne : prix de vente au consommateur 9 DH, même coût variable, livraison 1,80 DH par boîte, frais de paiement 2 % du prix, frais fixes (site, publicité) 350 000 DH, volume prévu 150 000 boîtes.

1. Calculez la contribution du circuit traditionnel.
2. Calculez la marge nette unitaire et la contribution de la boutique en ligne.
3. Calculez le volume minimal de la boutique en ligne. Que recommandez-vous ?

<details><summary>Voir le corrigé</summary>

**1)** Marge nette unitaire : $6 - 4{,}20 - 0{,}20 = 1{,}60$ DH ; contribution : $1{,}60 \times 2\,000\,000 - 1\,000\,000 = 2\,200\,000$ DH.

**2)** Frais de paiement : $9 \times 2\,\% = 0{,}18$ DH. Marge nette unitaire : $9 - 4{,}20 - 1{,}80 - 0{,}18 = 2{,}82$ DH. Contribution : $2{,}82 \times 150\,000 - 350\,000 = 73\,000$ DH.

**3)** Volume minimal : $350\,000 / 2{,}82 \approx 124\,114$ boîtes. Le volume prévu ne dépasse le seuil que de 21 % : la boutique est rentable mais fragile. On peut la lancer comme canal d'image et de connaissance des clients, en vendant plutôt des colis de plusieurs boîtes (la livraison pèse moins par boîte), et en gardant un prix cohérent avec le prix en épicerie pour ne pas fâcher les grossistes.

</details>

### Exercice 6 — Une tête de gondole rentable ?

Un fabricant de shampooing vend dans une enseigne 10 000 flacons par mois au prix net de 20 DH (coût variable 12 DH). L'enseigne propose une tête de gondole pendant un mois : participation de 25 000 DH, prix promotionnel net de 18 DH pendant le mois. Hausse prévue des ventes pendant l'opération : +60 %. Le mois suivant, les ventes baissent de 10 % (les clients ont fait des réserves), puis reviennent à la normale.

1. Calculez la marge sur deux mois sans opération.
2. Calculez la marge sur deux mois avec l'opération. Conclusion ?
3. Quelle hausse des ventes pendant le mois de promotion rendrait l'opération neutre ?
4. Quels autres bénéfices le fabricant peut-il attendre ?

<details><summary>Voir le corrigé</summary>

**1)** Marge unitaire normale : 8 DH. Deux mois : $2 \times 10\,000 \times 8 = 160\,000$ DH.

**2)** Mois de promotion : $16\,000 \times (18 - 12) - 25\,000 = 96\,000 - 25\,000 = 71\,000$ DH. Mois suivant : $9\,000 \times 8 = 72\,000$ DH. Total : 143 000 DH, soit **17 000 DH de moins** que sans opération : elle n'est pas rentable telle quelle.

**3)** Il faut : $6\,Q - 25\,000 + 72\,000 = 160\,000$, soit $6\,Q = 113\,000$ et $Q \approx 18\,833$ flacons, une hausse de **88,3 %** pendant le mois.

**4)** Gagner de nouveaux acheteurs qui resteront (si le produit les satisfait), améliorer la relation avec l'enseigne, bloquer l'emplacement face à un concurrent qui lance un produit. Ces effets sont réels mais doivent être mesurés (taux de réachat des nouveaux acheteurs).

</details>
`,
    qcm: [
      { q: "Un produit acheté 80 DH HT et vendu 100 DH HT a un taux de marque de :", choix: ["25 %", "20 %", "80 %", "125 %"], bonne: 1, explication: "20 / 100 = 20 % ; le taux de marge serait 20 / 80 = 25 %." },
      { q: "Le coefficient multiplicateur se calcule par :", choix: ["PV HT / PA HT", "PV TTC / PA HT", "Marge / PV", "PA / PV"], bonne: 1, explication: "Il intègre la marge et la TVA." },
      { q: "La distribution numérique mesure :", choix: ["Le poids des magasins qui référencent dans les ventes de la catégorie", "Le pourcentage de points de vente qui référencent le produit", "Les ventes en ligne", "Le nombre de facings"], bonne: 1, explication: "Chaque magasin compte pour un." },
      { q: "Une DV nettement supérieure à la DN signifie que le produit est présent :", choix: ["Surtout dans les petits points de vente", "Surtout dans les gros points de vente de la catégorie", "Partout", "Uniquement en ligne"], bonne: 1, explication: "La DV pondère par le poids dans les ventes." },
      { q: "DV = 50 % et PDM détenteurs = 16 %. La PDM est :", choix: ["66 %", "8 %", "34 %", "3,1 %"], bonne: 1, explication: "0,50 × 0,16 = 0,08." },
      { q: "Le linéaire développé est égal à :", choix: ["Le linéaire au sol", "Le linéaire au sol multiplié par le nombre de niveaux", "Le nombre de facings", "La surface du magasin"], bonne: 1, explication: "On compte chaque étagère." },
      { q: "Les niveaux de présentation qui vendent le mieux sont :", choix: ["Le sol et le haut de l'étagère", "Le niveau des yeux et celui des mains", "Le fond du magasin", "La réserve"], bonne: 1, explication: "Ce sont les plus visibles et accessibles." },
      { q: "Un produit qui fait 15 % de la marge du rayon avec 10 % du linéaire a un indice de performance de :", choix: ["0,67", "1,5", "25", "5"], bonne: 1, explication: "15 / 10 = 1,5 : il mérite plus de place." },
      { q: "Le capitaine de catégorie est :", choix: ["Le chef de rayon", "Un fabricant chargé de recommander la gestion de tout un rayon", "Le directeur du magasin", "Un grossiste"], bonne: 1, explication: "Il propose assortiment, linéaire et promotions pour la catégorie." },
      { q: "Le trade marketing consiste à :", choix: ["Vendre à l'étranger", "Adapter la politique marketing à chaque distributeur et construire des actions communes", "Supprimer les intermédiaires", "Fixer le prix public"], bonne: 1, explication: "Fabricant et distributeur cherchent ensemble à vendre plus." },
      { q: "La contribution d'un canal de distribution se calcule après déduction :", choix: ["Des coûts variables, des coûts logistiques et des frais fixes propres au canal", "Des seuls coûts de production", "De la TVA uniquement", "Des frais de siège de l'entreprise"], bonne: 0, explication: "On ne déduit que ce que le canal coûte en propre." },
      { q: "Prix facturé 50 DH, coopération commerciale de 10 % du prix facturé : le prix net encaissé vaut :", choix: ["45 DH", "55 DH", "40 DH", "50 DH"], bonne: 0, explication: "50 − 5 = 45 DH." },
      { q: "Un conflit de canal apparaît par exemple quand :", choix: ["Le prix en ligne du fabricant est bien plus bas que le prix pratiqué par ses distributeurs", "Le fabricant augmente sa publicité", "Le distributeur augmente son linéaire", "Le produit est en tête de gondole"], bonne: 0, explication: "Les distributeurs se sentent concurrencés par leur propre fournisseur." },
    ],
  },

  5: {
    titre: "La communication publicitaire et le plan média",
    description: "Copy-strategy, choix des médias et des supports, audience utile, CPM, GRP, couverture et répétition, duplication, coût par GRP et cadre légal (HACA, loi 31-08).",
    resume: md`
## L'essentiel — Publicité et plan média

- **Copy-strategy** : promesse, preuve, bénéfice consommateur, ton, contraintes.
- Pré-test (compréhension, attribution) avant diffusion ; post-test (mémorisation, intention d'achat) après.
- **Média** (TV, radio, presse, affichage, internet) ≠ **support** (une chaîne, une station, un site).
- **Audience utile** = cible touchée ; points d'audience = audience utile / cible.
- $CPM_{utile} = \text{coût} / \text{audience utile} \times 1\,000$ ; coût par point = coût / points.
- $GRP = \text{couverture} \times \text{répétition}$ = somme des points des insertions ; coût par GRP = coût total / GRP.
- Couverture de deux supports : $A + B - \text{duplication}$ ; couverture utile = part de la cible touchée au moins trois fois.
- Maroc : loi 77-03 et HACA pour l'audiovisuel ; publicité trompeuse interdite (loi 31-08).
- **Méthode des scores** : rang de puissance (audience utile) + rang d'économie (CPM utile) + rang d'affinité (audience utile / audience totale) ; le plus petit score gagne ; coût du GRP = coût du plan / GRP ; plans de campagne : continuité, vagues, lancement, promotionnelle.
`,
    exercices: md`
### Exercice 2 — Comparer trois supports de presse

La cible compte 1 200 000 cadres. Trois magazines sont étudiés :

| Titre | Audience totale | Part de cadres dans l'audience | Coût d'une page (DH) |
|---|---:|---:|---:|
| M1 | 400 000 | 30 % | 36 000 |
| M2 | 150 000 | 60 % | 27 000 |
| M3 | 250 000 | 40 % | 25 000 |

1. Calculez l'audience utile, le CPM utile et les points d'audience de chaque titre.
2. Classez les titres.

<details><summary>Voir le corrigé</summary>

**1)**
- M1 : audience utile $400\,000 \times 30\,\% = 120\,000$ ; CPM utile $36\,000 / 120 = 300$ DH ; points $= 10$.
- M2 : $90\,000$ ; CPM utile $27\,000 / 90 = 300$ DH ; points $= 7{,}5$.
- M3 : $100\,000$ ; CPM utile $25\,000 / 100 = 250$ DH ; points $\approx 8{,}3$.

**2)** M3 a le CPM utile le plus faible. M1 et M2 sont à égalité sur le CPM ; M1 apporte plus de couverture par insertion, M2 une meilleure **affinité** (60 % de cadres), utile si le message s'adresse précisément à eux.

</details>

### Exercice 3 — Couverture, répétition et duplication

Une campagne combine un réseau d'affichage (couverture 40 % de la cible) et une radio (couverture 35 %). 15 % de la cible est touchée par les deux. Le plan totalise 330 GRP.

1. Calculez la couverture globale.
2. Calculez la répétition moyenne.
3. Que faire si l'objectif est de toucher 70 % de la cible ?

<details><summary>Voir le corrigé</summary>

**1)** $40 + 35 - 15 = 60\,\%$.

**2)** $330 / 60 = 5{,}5$ expositions en moyenne.

**3)** La répétition est déjà élevée ; il faut gagner de la couverture plutôt que de la pression : ajouter un support qui touche des personnes différentes (réseaux sociaux, autre station), avec une faible duplication avec les deux premiers.

</details>

### Exercice 4 — GRP et coût d'un plan média

Un opérateur de téléphonie vise une cible de 5 000 000 de personnes. Son plan comprend 15 spots télévisés de 12 points d'audience chacun (60 000 DH le spot) et 30 spots radio de 4 points (5 000 DH le spot). Une étude estime la couverture du plan à 60 % de la cible.

1. Calculez le GRP du plan et la répétition moyenne.
2. Calculez le coût total, le coût du GRP et le nombre de contacts obtenus.
3. Calculez le coût pour mille contacts.

<details><summary>Voir le corrigé</summary>

**1)** GRP : $15 \times 12 + 30 \times 4 = 180 + 120 = 300$. Répétition moyenne : $300 / 60 = 5$ : les personnes touchées ont vu ou entendu le message 5 fois en moyenne.

**2)** Coût : $15 \times 60\,000 + 30 \times 5\,000 = 900\,000 + 150\,000 = 1\,050\,000$ DH. Coût du GRP : $1\,050\,000 / 300 = 3\,500$ DH. Contacts : $300\,\% \times 5\,000\,000 = 15\,000\,000$.

**3)** Coût pour mille contacts : $1\,050\,000 / 15\,000\,000 \times 1\,000 = 70$ DH.

</details>

### Exercice 5 — Choisir entre quatre magazines féminins

Une marque de cosmétiques compare quatre magazines (prix d'une page en DH) :

| Magazine | Audience totale | Audience utile | Prix d'une page |
|---|---:|---:|---:|
| M1 | 800 000 | 320 000 | 48 000 |
| M2 | 500 000 | 275 000 | 38 500 |
| M3 | 1 200 000 | 360 000 | 72 000 |
| M4 | 300 000 | 210 000 | 33 600 |

1. Calculez l'affinité et le CPM utile de chaque magazine.
2. Classez les magazines par la méthode des scores.
3. Avec un budget de 300 000 DH, proposez une répartition des insertions.

<details><summary>Voir le corrigé</summary>

**1) et 2)**

| Magazine | Affinité | CPM utile (DH) | Rang puissance | Rang économie | Rang affinité | Score |
|---|---:|---:|---:|---:|---:|---:|
| M1 | 40 % | 150 | 2 | 2 | 3 | 7 |
| M2 | 55 % | 140 | 3 | 1 | 2 | **6** |
| M3 | 30 % | 200 | 1 | 4 | 4 | 9 |
| M4 | 70 % | 160 | 4 | 3 | 1 | 8 |

Exemple de calcul pour M2 : affinité $275\,000 / 500\,000 = 55\,\%$ ; CPM utile $38\,500 / 275\,000 \times 1\,000 = 140$ DH. Classement : M2, M1, M4, M3.

**3)** Tout en M2 : 7 pages ($7 \times 38\,500 = 269\,500$ DH), forte répétition sur une audience limitée. Une répartition plus équilibrée : 4 pages dans M2 ($154\,000$ DH) et 3 dans M1 ($144\,000$ DH), soit 298 000 DH. On combine ainsi le support le mieux classé et le deuxième, qui touche d'autres lectrices et augmente la couverture. M3, puissant mais cher et peu ciblé, est écarté.

</details>

### Exercice 6 — Le plan média de l'été d'Atlas Glaces

Atlas Glaces dispose de 2 400 000 DH pour sa campagne d'été. Répartition décidée : 60 % pour la télévision, 25 % pour la radio, 15 % pour l'affichage. Tarifs : un spot télévisé coûte 80 000 DH pour 8 points d'audience ; un spot radio 6 000 DH pour 2,5 points ; un réseau de 200 panneaux coûte 150 000 DH la semaine. La couverture audiovisuelle est estimée à 70 % de la cible.

1. Calculez le nombre de spots et de semaines d'affichage, puis les GRP de la télévision et de la radio.
2. Calculez la répétition moyenne et le coût du GRP de chaque média.
3. Quel plan de campagne recommandez-vous ? Proposez un calendrier de juin à août.

<details><summary>Voir le corrigé</summary>

**1)** Télévision : $2\,400\,000 \times 60\,\% = 1\,440\,000$ DH, soit $1\,440\,000 / 80\,000 = 18$ spots et $18 \times 8 = 144$ GRP. Radio : $600\,000$ DH, soit 100 spots et $100 \times 2{,}5 = 250$ GRP. Affichage : $360\,000$ DH, soit $360\,000 / 150\,000 = 2{,}4$ semaines ; on achète 2 semaines (300 000 DH) et on garde 60 000 DH pour l'impression des affiches.

**2)** GRP audiovisuels : $144 + 250 = 394$ ; répétition : $394 / 70 \approx 5{,}6$. Coût du GRP : télévision $1\,440\,000 / 144 = 10\,000$ DH ; radio $600\,000 / 250 = 2\,400$ DH. La radio installe la répétition à faible coût ; la télévision apporte l'impact et la démonstration du produit.

**3)** Un produit saisonnier appelle des **vagues irrégulières** concentrées sur la saison : par exemple 30 % de la pression en juin (relance de la saison), 45 % en juillet (pic des ventes, vacances) et 25 % en août. Les deux semaines d'affichage se placent aux départs en vacances (début juillet) et près des plages, la télévision en soirée, la radio aux heures de trajet. On arrête la campagne avant la rentrée, quand la consommation baisse.

</details>
`,
    qcm: [
      { q: "Dans une copy-strategy, la preuve sert à :", choix: ["Fixer le budget", "Rendre la promesse crédible", "Choisir les supports", "Mesurer l'audience"], bonne: 1, explication: "Elle justifie ce qui est promis." },
      { q: "Une chaîne de télévision précise est :", choix: ["Un média", "Un support", "Une cible", "Un GRP"], bonne: 1, explication: "La télévision est le média, la chaîne le support." },
      { q: "Un spot coûte 12 000 DH et touche 300 000 personnes de la cible. Le CPM utile est :", choix: ["25 DH", "40 DH", "400 DH", "4 DH"], bonne: 1, explication: "12 000 / 300 = 40 DH." },
      { q: "Le GRP est égal à :", choix: ["Couverture + répétition", "Couverture × répétition", "Coût / audience", "Audience totale / cible"], bonne: 1, explication: "C'est aussi la somme des points d'audience des insertions." },
      { q: "15 insertions de 8 points chacune donnent :", choix: ["23 GRP", "120 GRP", "8 GRP", "1,9 GRP"], bonne: 1, explication: "15 × 8 = 120." },
      { q: "Avec 240 GRP et une couverture de 60 %, la répétition moyenne est :", choix: ["4", "2,4", "180", "0,25"], bonne: 0, explication: "240 / 60 = 4." },
      { q: "La duplication désigne :", choix: ["Le fait de diffuser deux fois le même spot", "Les personnes touchées par deux supports à la fois", "Une copie illégale", "Le doublement du budget"], bonne: 1, explication: "Elle se retire quand on additionne des couvertures." },
      { q: "La couverture utile est souvent définie comme la part de la cible touchée :", choix: ["Une fois", "Au moins trois fois", "Dix fois", "Jamais"], bonne: 1, explication: "En dessous, le message nouveau est peu mémorisé." },
      { q: "Au Maroc, la régulation de la publicité audiovisuelle relève de :", choix: ["Bank Al-Maghrib", "La HACA", "L'AMMC", "La CNDP"], bonne: 1, explication: "Haute Autorité de la Communication Audiovisuelle, loi 77-03." },
      { q: "Pour comparer deux supports, on retient d'abord :", choix: ["L'audience totale", "L'audience utile et le CPM utile", "Le nombre de pages", "La notoriété du support"], bonne: 1, explication: "Seule la cible compte." },
      { q: "Dans la méthode des scores, le meilleur support est celui qui obtient :", choix: ["Le score le plus faible", "Le score le plus élevé", "La plus grande audience totale", "Le prix d'insertion le plus bas"], bonne: 0, explication: "On additionne des rangs : le rang 1 est le meilleur sur chaque critère." },
      { q: "Un support a une audience totale de 400 000 personnes dont 100 000 dans la cible. Son affinité est de :", choix: ["25 %", "40 %", "4 %", "75 %"], bonne: 0, explication: "100 000 / 400 000 = 25 %." },
      { q: "Une campagne en vagues irrégulières convient surtout :", choix: ["À un produit saisonnier", "À un produit acheté toute l'année de façon régulière", "À une marque sans budget", "À la vente par correspondance uniquement"], bonne: 0, explication: "La pression suit la saisonnalité des ventes." },
    ],
  },

  6: {
    titre: "La promotion des ventes, le marketing direct et la fidélisation",
    description: "Techniques de promotion, coût d'une opération, taux de remontée, marketing direct et taux de retour d'équilibre, valeur client (CLV), RFM et loi 09-08.",
    resume: md`
## L'essentiel — Promotion, marketing direct, fidélisation

- **Promotion des ventes** : avantage temporaire pour un effet immédiat ; cibles : consommateurs, distributeurs, force de vente.
- Mécanismes : réduction de prix, produit en plus, prime, jeu, essai.
- Coût d'une opération = avantage accordé + frais fixes + frais de gestion ; juger sur les ventes **additionnelles**.
- **Taux de remontée** : part des bons distribués effectivement utilisés.
- **Marketing direct** : message personnalisé, réponse mesurable ; segmentation **RFM** (récence, fréquence, montant).
- Taux de retour d'équilibre = coût par contact / marge par commande.
- $CLV = m \times n - CAC$ ; durée moyenne ≈ $1 / (1 - r)$ avec $r$ le taux de fidélité.
- Loi 09-08 : consentement préalable pour la prospection par courriel et SMS, droit d'opposition, CNDP ; loi 31-08 : vente à distance et pratiques trompeuses.
- **Relations publiques** : parrainage (contrepartie visible, but commercial) et mécénat (intérêt général, sans contrepartie) ; retombées mesurées par l'équivalent publicitaire, le coût pour mille contacts et la notoriété avant/après.
`,
    exercices: md`
### Exercice 2 — Un bon de réduction rentable ?

Une marque de dentifrice distribue 300 000 bons de 4 DH dans la presse gratuite. Coût d'impression et de diffusion : 45 000 DH. Taux de remontée : 5 %. Frais de traitement : 0,40 DH par bon remonté. Marge unitaire normale : 7 DH. On estime que la moitié des achats avec bon sont additionnels.

1. Calculez le nombre de bons utilisés et le coût total de l'opération.
2. Calculez la marge additionnelle et le résultat de l'opération.

<details><summary>Voir le corrigé</summary>

**1)** Bons utilisés : $300\,000 \times 5\,\% = 15\,000$. Coût : réductions $15\,000 \times 4 = 60\,000$ ; traitement $15\,000 \times 0{,}40 = 6\,000$ ; impression 45 000. Total : **111 000 DH**.

**2)** Achats additionnels : 7 500, marge $7\,500 \times 7 = 52\,500$ DH. Résultat : $52\,500 - 111\,000 = -58\,500$ DH. L'opération n'est défendable que si elle recrute des clients durables.

</details>

### Exercice 3 — Valeur client d'un opérateur internet

Un fournisseur d'accès internet gagne une marge de 1 200 DH par an et par abonné. Le taux de fidélité annuel est de 75 %. Le coût d'acquisition d'un abonné (publicité, installation offerte, commission) est de 1 500 DH.

1. Calculez la durée moyenne de l'abonnement et la CLV.
2. Un programme de fidélité coûtant 150 DH par abonné et par an porterait la fidélité à 80 %. Est-il rentable ?

<details><summary>Voir le corrigé</summary>

**1)** Durée : $1 / 0{,}25 = 4$ ans. $CLV = 1\,200 \times 4 - 1\,500 = 3\,300$ DH.

**2)** Durée : $1 / 0{,}20 = 5$ ans ; marge annuelle nette du programme : $1\,200 - 150 = 1\,050$ DH. $CLV = 1\,050 \times 5 - 1\,500 = 3\,750$ DH. Le programme augmente la CLV de 450 DH : il est rentable.

</details>

### Exercice 4 — L'offre de remboursement d'un fer à repasser

Un fabricant d'électroménager lance une offre de remboursement de 20 DH sur un fer à repasser vendu 120 DH (marge de 30 DH pour le fabricant). Pendant l'opération, 50 000 fers sont vendus, contre 35 000 habituellement. Taux de remontée (acheteurs qui demandent le remboursement) : 18 %. Frais de traitement : 3 DH par dossier. PLV et annonce : 40 000 DH.

1. Calculez le coût total de l'opération.
2. Calculez la marge additionnelle et le ROI.
3. Jusqu'à quel taux de remontée l'opération reste-t-elle rentable ?

<details><summary>Voir le corrigé</summary>

**1)** Dossiers : $50\,000 \times 18\,\% = 9\,000$. Remboursements : $9\,000 \times 20 = 180\,000$ DH ; traitement : $9\,000 \times 3 = 27\,000$ DH ; PLV : 40 000 DH. Coût total : **247 000 DH**.

**2)** Fers additionnels : $50\,000 - 35\,000 = 15\,000$ ; marge additionnelle : $15\,000 \times 30 = 450\,000$ DH. ROI : $(450\,000 - 247\,000) / 247\,000 \approx 82{,}2\,\%$.

**3)** Chaque dossier coûte $20 + 3 = 23$ DH. Nombre maximal de dossiers : $(450\,000 - 40\,000) / 23 \approx 17\,826$, soit un taux de remontée de $17\,826 / 50\,000 \approx 35{,}7\,\%$. L'offre de remboursement est intéressante parce qu'une partie des acheteurs ne demande pas le remboursement : c'est son avantage sur une réduction immédiate.

</details>

### Exercice 5 — Une campagne SMS auprès des clients d'une parfumerie

Une chaîne de parfumeries envoie un SMS à 80 000 clients de sa base (0,25 DH par SMS), avec un bon d'achat de 20 DH valable sur un achat. Taux de réponse attendu : 2,5 % ; panier moyen : 260 DH ; taux de marge : 35 %.

1. Calculez le nombre de commandes, la marge générée et le résultat de la campagne.
2. Calculez le taux de réponse qui couvre juste le coût des SMS.
3. Quelle condition légale faut-il vérifier avant l'envoi ?

<details><summary>Voir le corrigé</summary>

**1)** Commandes : $80\,000 \times 2{,}5\,\% = 2\,000$. Marge : $2\,000 \times 260 \times 35\,\% = 182\,000$ DH. Coûts : SMS $80\,000 \times 0{,}25 = 20\,000$ DH ; bons d'achat $2\,000 \times 20 = 40\,000$ DH. Résultat : $182\,000 - 20\,000 - 40\,000 = 122\,000$ DH.

**2)** Marge nette par réponse : $260 \times 35\,\% - 20 = 91 - 20 = 71$ DH. Réponses nécessaires : $20\,000 / 71 \approx 282$, soit un taux de $282 / 80\,000 \approx 0{,}35\,\%$. La campagne a une large marge de sécurité.

**3)** La prospection par SMS suppose le **consentement préalable** des personnes, conformément à la loi 09-08 sur la protection des données personnelles (voir 6.5) ; chaque message doit permettre de se désinscrire. La base doit avoir été constituée avec ce consentement.

</details>

### Exercice 6 — Fidéliser et parrainer : le cas Café Andalous

Une chaîne de cafés de Tanger compte 20 000 clients réguliers. Marge annuelle par client : 600 DH ; taux de fidélité annuel : 55 % ; coût d'acquisition d'un client : 150 DH.

Partie A. La chaîne étudie une carte de fidélité qui coûterait 40 DH par client et par an et porterait le taux de fidélité à 65 %.

1. Calculez la durée moyenne de la relation et la valeur client (CLV), sans puis avec la carte.
2. Calculez le gain total pour les 20 000 clients. Faut-il lancer la carte ?

Partie B. La chaîne peut aussi parrainer un tournoi de padel : coût 180 000 DH, retombées estimées à 240 000 DH en équivalent publicitaire, 1 500 000 contacts. Une campagne radio du même budget aurait un CPM de 90 DH.

3. Calculez le ratio retombées / coût et le coût pour mille contacts du parrainage.
4. Que recommandez-vous ?

<details><summary>Voir le corrigé</summary>

**1)** Sans carte : durée $1 / (1 - 0{,}55) \approx 2{,}222$ ans ; $CLV = 600 \times 2{,}222 - 150 \approx 1\,183$ DH. Avec carte : durée $1 / 0{,}35 \approx 2{,}857$ ans ; la marge annuelle tombe à $600 - 40 = 560$ DH ; $CLV = 560 / 0{,}35 - 150 = 1\,600 - 150 = 1\,450$ DH.

**2)** Gain par client : $1\,450 - 1\,183 \approx 267$ DH ; pour 20 000 clients : environ **5 333 000 DH** sur la durée de la relation. La carte est rentable : 10 points de fidélité de plus valent bien plus que son coût. Il faudra vérifier en pratique que le taux de fidélité progresse vraiment.

**3)** Ratio : $240\,000 / 180\,000 \approx 1{,}33$ ; coût pour mille contacts : $180\,000 / 1\,500\,000 \times 1\,000 = 120$ DH.

**4)** Sur le seul critère du coût par contact, la radio (90 DH) est moins chère. Le padel touche cependant une clientèle urbaine et aisée, proche de celle d'un café haut de gamme, et associe la marque à un moment de convivialité. On peut retenir le parrainage si la cible du tournoi correspond à celle des cafés et si l'activation est prévue (café offert sur place, carte de fidélité remise aux joueurs). Sinon, la carte de fidélité et la radio sont prioritaires.

</details>
`,
    qcm: [
      { q: "La promotion des ventes cherche surtout :", choix: ["Un effet d'image à long terme", "Un effet immédiat sur l'achat", "À réduire les coûts", "À remplacer la force de vente"], bonne: 1, explication: "La publicité agit plutôt à moyen terme." },
      { q: "Un lot « 3 pour le prix de 2 » équivaut à une réduction par unité de :", choix: ["50 %", "33 %", "25 %", "66 %"], bonne: 1, explication: "On paie 2 unités sur 3, soit une réduction d'un tiers." },
      { q: "Le taux de remontée mesure :", choix: ["La part des clients fidèles", "La part des bons distribués qui sont utilisés", "La hausse des ventes", "Le taux de marge"], bonne: 1, explication: "Il sert à calculer le coût réel d'une offre de bons." },
      { q: "Pour juger une promotion, il faut retenir :", choix: ["Les ventes totales pendant l'opération", "Les ventes additionnelles", "Le nombre de bons imprimés", "Le prix catalogue"], bonne: 1, explication: "Une partie des ventes aurait eu lieu sans promotion." },
      { q: "Un envoi coûte 5 DH par contact et une commande rapporte 100 DH de marge. Le taux de retour d'équilibre est :", choix: ["20 %", "5 %", "0,5 %", "50 %"], bonne: 1, explication: "5 / 100 = 5 %." },
      { q: "La segmentation RFM repose sur :", choix: ["Revenu, famille, métier", "Récence, fréquence, montant", "Région, format, marque", "Rentabilité, fidélité, marge"], bonne: 1, explication: "Elle repère les clients les plus réactifs." },
      { q: "Avec un taux de fidélité annuel de 80 %, la durée moyenne de la relation est d'environ :", choix: ["0,8 an", "5 ans", "8 ans", "1,25 an"], bonne: 1, explication: "1 / (1 − 0,8) = 5 ans." },
      { q: "La CLV se calcule sur :", choix: ["Le chiffre d'affaires", "La marge apportée par le client", "Le nombre d'achats", "Le prix moyen"], bonne: 1, explication: "On en retire le coût d'acquisition." },
      { q: "Au Maroc, la prospection par SMS exige :", choix: ["Une autorisation de la HACA", "Le consentement préalable du destinataire", "Un dépôt à la Bourse", "Aucune condition"], bonne: 1, explication: "Loi 09-08, sous le contrôle de la CNDP." },
      { q: "Un effet pervers fréquent des promotions répétées est :", choix: ["La hausse durable des prix", "L'habitude d'attendre la promotion pour acheter", "La baisse de la notoriété des concurrents", "La disparition des stocks"], bonne: 1, explication: "La marque perd de la valeur perçue." },
      { q: "Le mécénat se distingue du parrainage parce que :", choix: ["Il soutient une cause d'intérêt général sans contrepartie directe", "Il est toujours plus cher", "Il concerne seulement le sport", "Il exige l'affichage du logo"], bonne: 0, explication: "Le parrainage attend une contrepartie visible, le mécénat non." },
      { q: "L'équivalent publicitaire d'un parrainage est :", choix: ["Ce qu'aurait coûté l'exposition obtenue au tarif de l'espace publicitaire", "Le montant versé à l'organisateur", "Le nombre de spectateurs", "La hausse du chiffre d'affaires"], bonne: 0, explication: "Il valorise les retombées médiatiques en dirhams." },
      { q: "Un parrainage coûte 500 000 DH et produit 4 000 000 de contacts. Le coût pour mille contacts vaut :", choix: ["125 DH", "8 DH", "1 250 DH", "12,50 DH"], bonne: 0, explication: "500 000 / 4 000 000 × 1 000 = 125 DH." },
    ],
  },

  7: {
    titre: "La force de vente : dimensionner, rémunérer, piloter",
    description: "Missions et structures de la force de vente, méthode de la charge de travail, sectorisation, fixe et commission, seuil d'indifférence et ratios des vendeurs.",
    resume: md`
## L'essentiel — La force de vente

- Missions : prospection, vente, service, information, merchandising terrain.
- Modèles au Maroc : prévente, vente-livraison, distributeurs régionaux, responsables grands comptes.
- Structures : géographique, par produit, par clientèle, mixte.
- **Charge de travail** (Talley, 1961) : $N = \sum n_i f_i / (J \times v)$, arrondi à l'unité supérieure.
- **Sectorisation** : équilibrer charge de travail et potentiel ; optimiser les tournées.
- Rémunération : fixe (sécurité), commission (incitation), primes sur objectifs, avantages ; commissionner plutôt sur la marge.
- **Seuil d'indifférence** : CA pour lequel deux systèmes coûtent autant.
- Ratios : taux de transformation (commandes / visites), panier moyen (CA / commandes), CA par visite, taux de couverture, coût de la force de vente / CA.
- **Capacité d'un vendeur** : semaines travaillées → heures → heures de terrain (moins l'administratif) → heures de visite (moins les déplacements) → visites ; coût d'une visite = coût annuel complet du vendeur / visites.
`,
    exercices: md`
### Exercice 2 — Combien de délégués médicaux ?

Un laboratoire pharmaceutique doit visiter 600 médecins spécialistes 10 fois par an, 2 400 généralistes 6 fois par an et 1 500 pharmacies 4 fois par an. Un délégué travaille 210 jours par an et fait 8 visites par jour.

1. Calculez le nombre de délégués nécessaires.
2. Pour réduire l'effectif, la direction propose de ramener les visites des généralistes à 4 par an. Nouvel effectif ?

<details><summary>Voir le corrigé</summary>

**1)** Visites : $600 \times 10 + 2\,400 \times 6 + 1\,500 \times 4 = 6\,000 + 14\,400 + 6\,000 = 26\,400$. Capacité : $210 \times 8 = 1\,680$. Effectif : $26\,400 / 1\,680 \approx 15{,}7$, soit **16 délégués**.

**2)** Visites : $6\,000 + 9\,600 + 6\,000 = 21\,600$ ; $21\,600 / 1\,680 \approx 12{,}9$, soit **13 délégués**. Il faut vérifier que la baisse de fréquence ne fait pas perdre des prescriptions.

</details>

### Exercice 3 — Choisir un système de rémunération

Deux systèmes sont proposés pour des commerciaux en équipement de bureau : (1) fixe mensuel de 7 000 DH + 1 % du CA ; (2) fixe de 3 000 DH + 5 % de la marge brute, la marge brute représentant 40 % du CA.

1. Exprimez le système 2 en pourcentage du CA.
2. Calculez le seuil d'indifférence.
3. Pour un CA mensuel de 300 000 DH, quel système coûte le moins cher ? Quel avantage présente le système 2 ?

<details><summary>Voir le corrigé</summary>

**1)** $5\,\% \times 40\,\% = 2\,\%$ du CA.

**2)** $7\,000 + 0{,}01\,CA = 3\,000 + 0{,}02\,CA$, d'où $CA = 400\,000$ DH.

**3)** Système 1 : $7\,000 + 3\,000 = 10\,000$ DH ; système 2 : $3\,000 + 6\,000 = 9\,000$ DH. Le système 2 coûte moins cher à ce niveau de CA et, comme il porte sur la marge, il dissuade les commerciaux d'accorder des remises excessives.

</details>

### Exercice 4 — Combien de visites par an ?

Un vendeur de matériel de bureau travaille 52 semaines moins 5 semaines de congés et jours fériés, 1 semaine de salon et 1 semaine de formation. Le lundi est réservé aux réunions et à l'administratif ; les quatre autres jours, il passe 7 heures sur le terrain. Une visite dure 50 minutes et le déplacement moyen entre deux clients 25 minutes.

1. Calculez le nombre de jours et d'heures de terrain par an.
2. Calculez le nombre de visites par an et par jour.
3. L'entreprise a besoin de 9 000 visites par an. Combien de vendeurs faut-il ?

<details><summary>Voir le corrigé</summary>

**1)** Semaines travaillées : $52 - 5 - 1 - 1 = 45$. Jours de terrain : $45 \times 4 = 180$. Heures de terrain : $180 \times 7 = 1\,260$ heures.

**2)** Chaque visite occupe $50 + 25 = 75$ minutes, soit 1,25 heure. Visites par an : $1\,260 / 1{,}25 = 1\,008$ ; par jour : $1\,008 / 180 = 5{,}6$.

**3)** $9\,000 / 1\,008 \approx 8{,}93$ : il faut **9 vendeurs** (on arrondit à l'unité supérieure pour couvrir toutes les visites).

</details>

### Exercice 5 — Réorganiser la visite des petits clients

Un fabricant de peinture emploie des vendeurs qui coûtent chacun 216 000 DH par an et réalisent 1 200 visites par an. Ses clients :

| Catégorie | Nombre | CA annuel moyen par client (DH) | Visites par an |
|---|---:|---:|---:|
| A : grandes drogueries | 80 | 300 000 | 24 |
| B : drogueries moyennes | 300 | 60 000 | 12 |
| C : petits points de vente | 900 | 8 000 | 6 |

Taux de marge : 25 %.

1. Calculez le coût d'une visite et le coût annuel des visites par client de chaque catégorie. Comparez-le à la marge du client.
2. Calculez la charge totale de visites et l'effectif nécessaire.
3. Les clients C seraient suivis par télévente (12 appels par an à 25 DH l'appel) au lieu d'être visités. Calculez le nouvel effectif et l'économie annuelle. Quel risque voyez-vous ?

<details><summary>Voir le corrigé</summary>

**1)** Coût d'une visite : $216\,000 / 1\,200 = 180$ DH.

| Catégorie | Coût des visites par client (DH) | Marge par client (DH) | Coût / marge |
|---|---:|---:|---:|
| A | $24 \times 180 = 4\,320$ | $300\,000 \times 25\,\% = 75\,000$ | 5,8 % |
| B | $12 \times 180 = 2\,160$ | 15 000 | 14,4 % |
| C | $6 \times 180 = 1\,080$ | 2 000 | 54 % |

Les visites absorbent plus de la moitié de la marge des petits clients.

**2)** Charge : $80 \times 24 + 300 \times 12 + 900 \times 6 = 1\,920 + 3\,600 + 5\,400 = 10\,920$ visites. Effectif : $10\,920 / 1\,200 = 9{,}1$, soit **10 vendeurs**.

**3)** Sans les clients C : $5\,520 / 1\,200 = 4{,}6$, soit **5 vendeurs**. Économie : $5 \times 216\,000 = 1\,080\,000$ DH de vendeurs, moins le coût de la télévente $900 \times 12 \times 25 = 270\,000$ DH, soit **810 000 DH** par an. Risque : les petits clients, moins suivis, peuvent réduire leurs commandes ou passer à un concurrent ; il faut suivre leurs ventes et garder une visite par an pour les plus prometteurs.

</details>

### Exercice 6 — Quotas et rémunération dans le Souss

Un distributeur de matériel agricole a trois vendeurs, un par secteur. Le potentiel annuel (CA que pourraient acheter tous les clients) est de 12 000 000 DH à Agadir, 9 000 000 DH à Taroudant et 6 000 000 DH à Tiznit. L'objectif global est de prendre 30 % du potentiel. Rémunération : fixe de 5 000 DH par mois, commission de 3 % de la marge réalisée (taux de marge 25 % du CA) et prime annuelle de 24 000 DH si le quota est atteint. CA réalisés : Agadir 3 960 000 DH, Taroudant 2 430 000 DH, Tiznit 1 890 000 DH.

1. Calculez le quota de chaque vendeur et son taux de réalisation.
2. Calculez la rémunération annuelle de chaque vendeur et le coût de la force de vente en pourcentage du CA.
3. Le vendeur de Taroudant est-il le moins bon ? Que proposez-vous ?

<details><summary>Voir le corrigé</summary>

**1)** Quotas : Agadir $12\,000\,000 \times 30\,\% = 3\,600\,000$ DH ; Taroudant $2\,700\,000$ DH ; Tiznit $1\,800\,000$ DH. Réalisation : Agadir $3\,960\,000 / 3\,600\,000 = 110\,\%$ ; Taroudant $90\,\%$ ; Tiznit $105\,\%$.

**2)**

| Vendeur | Fixe (DH) | Marge réalisée (DH) | Commission 3 % (DH) | Prime (DH) | Total (DH) |
|---|---:|---:|---:|---:|---:|
| Agadir | 60 000 | 990 000 | 29 700 | 24 000 | 113 700 |
| Taroudant | 60 000 | 607 500 | 18 225 | 0 | 78 225 |
| Tiznit | 60 000 | 472 500 | 14 175 | 24 000 | 98 175 |
| Total | | | | | 290 100 |

CA total : $3\,960\,000 + 2\,430\,000 + 1\,890\,000 = 8\,280\,000$ DH. Coût de la force de vente : $290\,100 / 8\,280\,000 \approx 3{,}5\,\%$ du CA.

**3)** En valeur absolue, Taroudant vend plus que Tiznit. Mais rapporté au potentiel, il n'en prend que 27 %, contre 33 % à Agadir et 31,5 % à Tiznit : il exploite le moins bien son secteur. Avant de conclure, il faut vérifier les causes (secteur plus étendu, donc plus de route ; concurrent installé ; clients touchés par la sécheresse). On peut l'accompagner sur le terrain, revoir la sectorisation ou fixer des objectifs d'activité (nombre de visites, nouveaux clients).

</details>
`,
    qcm: [
      { q: "La méthode de la charge de travail calcule l'effectif à partir :", choix: ["Du budget disponible", "Du nombre de visites nécessaires et de la capacité d'un vendeur", "Du CA des concurrents", "Du nombre de produits"], bonne: 1, explication: "Elle part des besoins de visite des clients." },
      { q: "Une charge de 50 000 visites et une capacité de 3 200 visites par vendeur donnent :", choix: ["15 vendeurs", "16 vendeurs", "15,6 vendeurs exactement", "64 vendeurs"], bonne: 1, explication: "15,6 arrondi à l'unité supérieure." },
      { q: "Une structure par clientèle consiste à :", choix: ["Confier un territoire à chaque vendeur", "Affecter les vendeurs selon le type de client", "Spécialiser les vendeurs par produit", "Supprimer les vendeurs"], bonne: 1, explication: "Épiceries, grandes surfaces, cafés et restaurants…" },
      { q: "Une bonne sectorisation équilibre :", choix: ["Le nombre de produits et le prix", "La charge de travail et le potentiel des secteurs", "Les salaires et les impôts", "Les stocks et les livraisons"], bonne: 1, explication: "Des secteurs inégaux créent des injustices." },
      { q: "Le fixe dans la rémunération d'un vendeur sert surtout à :", choix: ["Inciter à vendre plus", "Apporter de la sécurité et rémunérer les tâches non commerciales", "Réduire les ventes", "Remplacer les primes"], bonne: 1, explication: "La commission, elle, incite à vendre." },
      { q: "Système A : 5 000 + 2 % du CA ; système B : 3 000 + 4 % du CA. Le seuil d'indifférence est :", choix: ["50 000 DH", "100 000 DH", "200 000 DH", "8 000 DH"], bonne: 1, explication: "2 000 / 0,02 = 100 000 DH." },
      { q: "Commissionner sur la marge plutôt que sur le CA :", choix: ["Incite à brader les prix", "Dissuade les remises excessives", "Supprime la motivation", "Est interdit"], bonne: 1, explication: "Le vendeur perd lui aussi quand il accorde une remise." },
      { q: "Le taux de transformation d'un vendeur est :", choix: ["CA / visites", "Commandes / visites", "CA / commandes", "Visites / clients"], bonne: 1, explication: "Il mesure l'efficacité commerciale." },
      { q: "Un vendeur réalise 240 000 DH avec 600 commandes. Son panier moyen est :", choix: ["400 DH", "2 500 DH", "240 DH", "600 DH"], bonne: 0, explication: "240 000 / 600 = 400 DH." },
      { q: "Dans la vente-livraison, le vendeur :", choix: ["Prend la commande et un camion livre plus tard", "Circule avec la marchandise et livre immédiatement", "Vend uniquement en ligne", "Négocie avec les centrales d'achat"], bonne: 1, explication: "Modèle courant pour les épiceries de quartier." },
      { q: "Un vendeur a 1 000 heures de visite par an et une visite dure 40 minutes. Il peut réaliser :", choix: ["1 500 visites", "2 500 visites", "400 visites", "1 000 visites"], bonne: 0, explication: "1 000 / (40 / 60) = 1 500 visites." },
      { q: "Le coût d'une visite se calcule en divisant :", choix: ["Le coût annuel complet du vendeur par le nombre de visites de l'année", "Le salaire mensuel par le nombre de clients", "Le CA du vendeur par ses visites", "Les frais de route par le nombre de kilomètres"], bonne: 0, explication: "On répartit tout ce que coûte le vendeur sur ses visites." },
      { q: "Pour un petit client dont les visites coûtent plus de la moitié de la marge, la solution la plus courante est :", choix: ["Le servir par un grossiste ou par télévente", "Doubler le nombre de visites", "Lui accorder une remise plus forte", "Recruter un vendeur pour lui seul"], bonne: 0, explication: "On réduit le coût du contact sans perdre le client." },
    ],
  },

  8: {
    titre: "Le marketing digital et le commerce en ligne",
    description: "Médias détenus, achetés et gagnés, SEO et SEA, réseaux sociaux et influence, entonnoir de conversion, CTR, CPC, CAC, ROAS, livraison et lois 31-08 et 09-08.",
    resume: md`
## L'essentiel — Marketing digital et commerce en ligne

- Médias **détenus** (site, comptes), **achetés** (annonces), **gagnés** (avis, partages).
- **SEO** : durable, lent, sans coût au clic ; **SEA** : immédiat, payé au clic par enchère, qualité de l'annonce.
- Réseaux sociaux : contenus, publicité ciblée, community management, taux d'engagement ; influence : qualité de l'audience, transparence.
- Entonnoir : impressions → clics ($CTR$) → commandes (taux de conversion) → CA (panier moyen).
- $CPC = \text{coût} / \text{clics}$ ; $CAC = \text{coût} / \text{conversions}$ ; $ROAS = CA / \text{dépenses}$.
- $ROAS_{équilibre} = 1 / \text{taux de marge}$ ; intégrer livraison, retours et refus.
- Maroc : usage mobile, paiement à la livraison, taux de refus à surveiller ; relier CAC et valeur client.
- Cadre légal : loi 31-08 (vente à distance, rétractation de sept jours), loi 09-08 (consentement, CNDP), lois 53-05 et 43-20 (contrats et signature électroniques).
- **Coût d'acquisition maximal** = marge d'une commande (ou valeur du client) ; $CPC_{\max} = CPA_{\max} \times$ taux de conversion ; avec paiement à la livraison, marge espérée = $(1 - r) \times$ marge livrée $- r \times$ coût d'un refus.
`,
    exercices: md`
### Exercice 2 — Comparer deux campagnes

Une agence de voyages en ligne compare deux campagnes de 20 000 DH chacune :

| | Moteur de recherche | Réseau social |
|---|---:|---:|
| Clics | 8 000 | 20 000 |
| Taux de conversion | 3 % | 0,8 % |
| Panier moyen (DH) | 2 500 | 2 000 |

Le taux de marge est de 12 %.

1. Calculez pour chaque campagne le CPC, le nombre de réservations, le CA, le ROAS et le CAC.
2. Calculez le ROAS d'équilibre. Quelle campagne est rentable ?

<details><summary>Voir le corrigé</summary>

**1)** Moteur : CPC 2,50 DH ; 240 réservations ; CA 600 000 DH ; ROAS 30 ; CAC $20\,000 / 240 \approx 83$ DH. Réseau social : CPC 1 DH ; 160 réservations ; CA 320 000 DH ; ROAS 16 ; CAC 125 DH.

**2)** ROAS d'équilibre : $1 / 0{,}12 \approx 8{,}33$. Les deux sont rentables ; la campagne sur le moteur de recherche l'est nettement plus (marge $600\,000 \times 12\,\% = 72\,000$ DH contre $38\,400$ DH), car elle touche des personnes qui cherchent déjà un voyage. Le CPC plus faible du réseau social ne compense pas sa faible conversion.

</details>

### Exercice 3 — Choisir un influenceur

Une marque de cosmétiques hésite entre deux créateurs de contenu pour une publication rémunérée :

| | Influenceur 1 | Influenceur 2 |
|---|---:|---:|
| Abonnés | 800 000 | 120 000 |
| Part d'abonnés au Maroc dans la cible (femmes 18-34 ans) | 20 % | 70 % |
| Taux d'engagement moyen | 0,8 % | 4 % |
| Tarif d'une publication (DH) | 40 000 | 12 000 |

1. Calculez pour chacun l'audience utile et le coût pour mille abonnés utiles.
2. Estimez le nombre d'interactions (sur l'ensemble des abonnés) et le coût par interaction.
3. Lequel recommandez-vous ? Quelle obligation respecter ?

<details><summary>Voir le corrigé</summary>

**1)** Influenceur 1 : $800\,000 \times 20\,\% = 160\,000$ abonnés utiles ; $40\,000 / 160 = 250$ DH pour mille. Influenceur 2 : $120\,000 \times 70\,\% = 84\,000$ ; $12\,000 / 84 \approx 143$ DH pour mille.

**2)** Influenceur 1 : $800\,000 \times 0{,}8\,\% = 6\,400$ interactions, soit 6,25 DH par interaction. Influenceur 2 : $120\,000 \times 4\,\% = 4\,800$ interactions, soit 2,50 DH par interaction.

**3)** L'influenceur 2 : audience plus proche de la cible, plus engagée, et coûts unitaires plus faibles. La publication doit indiquer clairement qu'il s'agit d'un partenariat rémunéré, pour ne pas constituer une publicité trompeuse (loi 31-08).

</details>

### Exercice 4 — L'entonnoir d'une campagne de lunettes de soleil

Une boutique en ligne de lunettes de soleil lance une campagne : 400 000 impressions, taux de clic de 2 %, coût par clic de 0,90 DH, taux de conversion de 3 %, panier moyen de 180 DH, taux de marge de 35 %.

1. Calculez le nombre de clics, le coût de la campagne et le nombre de commandes.
2. Calculez le CA, le ROAS et le ROAS d'équilibre.
3. Calculez la marge et le ROI de la campagne.

<details><summary>Voir le corrigé</summary>

**1)** Clics : $400\,000 \times 2\,\% = 8\,000$ ; coût : $8\,000 \times 0{,}90 = 7\,200$ DH ; commandes : $8\,000 \times 3\,\% = 240$.

**2)** CA : $240 \times 180 = 43\,200$ DH ; ROAS : $43\,200 / 7\,200 = 6$ ; ROAS d'équilibre : $1 / 0{,}35 \approx 2{,}86$. La campagne est rentable.

**3)** Marge : $43\,200 \times 35\,\% = 15\,120$ DH ; ROI : $(15\,120 - 7\,200) / 7\,200 = 110\,\%$.

</details>

### Exercice 5 — Le paiement à la livraison et le prix du clic

Une boutique en ligne de vêtements vend un panier moyen de 250 DH, avec une marge sur produit de 45 %. La livraison (25 DH) est payée par la boutique. 20 % des colis sont refusés à la porte ; un colis refusé coûte 35 DH (aller et retour). Le taux de conversion (commandes passées / clics) est de 2 %.

1. Calculez la marge d'une commande livrée, puis la marge espérée par commande passée.
2. Calculez le CPA maximal et le CPC maximal.
3. Une confirmation téléphonique coûtant 3 DH par commande ramènerait le taux de refus à 8 %. Recalculez la marge espérée et le CPC maximal. Faut-il la mettre en place ?

<details><summary>Voir le corrigé</summary>

**1)** Marge sur produit : $250 \times 45\,\% = 112{,}50$ DH ; marge d'une commande livrée : $112{,}50 - 25 = 87{,}50$ DH. Marge espérée : $0{,}80 \times 87{,}50 - 0{,}20 \times 35 = 70 - 7 = 63$ DH.

**2)** CPA maximal : 63 DH ; CPC maximal : $63 \times 2\,\% = 1{,}26$ DH.

**3)** $0{,}92 \times 87{,}50 - 0{,}08 \times 35 - 3 = 80{,}50 - 2{,}80 - 3 = 74{,}70$ DH. CPC maximal : $74{,}70 \times 2\,\% \approx 1{,}49$ DH. Oui : la confirmation augmente la marge espérée de 11,70 DH par commande et permet d'enchérir plus haut sur les mots-clés, donc d'obtenir plus de clics.

</details>

### Exercice 6 — Référencement payant ou micro-influenceurs ?

Une marque marocaine de cosmétiques naturels vend un panier moyen de 220 DH, avec un taux de marge de 40 %. Elle compare deux actions sur un mois :

- **Référencement payant** : budget de 20 000 DH, CPC de 1,60 DH, taux de conversion de 2,4 %.
- **Trois micro-influenceuses** : 6 000 DH chacune ; elles diffusent un code promo de 10 % ; 270 commandes sont passées avec ce code.

1. Calculez, pour chaque action, le nombre de nouveaux clients, le coût d'acquisition et le résultat sur la première commande.
2. Chaque nouveau client repasse en moyenne 1,8 commande au plein tarif dans l'année. Recalculez le résultat de chaque action sur l'année.
3. Quelle action recommandez-vous ? Quelles précautions de mesure faut-il prendre ?

<details><summary>Voir le corrigé</summary>

**1)** Référencement payant : clics $20\,000 / 1{,}60 = 12\,500$ ; clients $12\,500 \times 2{,}4\,\% = 300$ ; coût d'acquisition $20\,000 / 300 \approx 66{,}67$ DH. Marge d'une commande : $220 \times 40\,\% = 88$ DH. Résultat : $300 \times 88 - 20\,000 = 6\,400$ DH.
Influenceuses : coût $3 \times 6\,000 = 18\,000$ DH ; coût d'acquisition $18\,000 / 270 \approx 66{,}67$ DH. Avec le code de 10 %, le prix payé est de 198 DH pour un coût du produit de $220 \times 60\,\% = 132$ DH : marge de 66 DH. Résultat : $270 \times 66 - 18\,000 = -180$ DH.

**2)** Marge des commandes suivantes par client : $1{,}8 \times 88 = 158{,}40$ DH. Référencement payant : $6\,400 + 300 \times 158{,}40 = 6\,400 + 47\,520 = 53\,920$ DH. Influenceuses : $-180 + 270 \times 158{,}40 = -180 + 42\,768 = 42\,588$ DH.

**3)** Le coût d'acquisition est le même, mais le référencement payant rapporte plus : pas de remise et un peu plus de clients. Les deux actions sont rentables sur l'année. On peut garder les influenceuses pour la notoriété, avec un code promo plus faible. Précautions : le code promo ne capte pas tous les clients venus grâce aux influenceuses (certains achètent sans code), et le référencement payant capte aussi des clients qui auraient trouvé la marque seuls. Il faut suivre le réachat réel des deux groupes de clients.

</details>
`,
    qcm: [
      { q: "Les avis clients publiés spontanément sur une marque relèvent des médias :", choix: ["Détenus", "Achetés", "Gagnés", "Hors ligne"], bonne: 2, explication: "La marque obtient cette visibilité sans payer." },
      { q: "Le référencement payant (SEA) se caractérise par :", choix: ["Un effet durable sans budget", "Un effet immédiat facturé en général au clic", "L'absence de mots-clés", "Un délai de plusieurs mois"], bonne: 1, explication: "L'effet s'arrête avec le budget." },
      { q: "2 000 clics pour 100 000 impressions donnent un CTR de :", choix: ["20 %", "2 %", "0,2 %", "50 %"], bonne: 1, explication: "2 000 / 100 000 = 2 %." },
      { q: "Une campagne de 15 000 DH génère 6 000 clics. Le CPC est :", choix: ["0,40 DH", "2,50 DH", "25 DH", "4 DH"], bonne: 1, explication: "15 000 / 6 000 = 2,50 DH." },
      { q: "Le ROAS rapporte :", choix: ["La marge au coût", "Le CA aux dépenses publicitaires", "Les clics aux impressions", "Les commandes aux clics"], bonne: 1, explication: "Il se calcule sur le chiffre d'affaires." },
      { q: "Avec un taux de marge de 25 %, le ROAS d'équilibre est :", choix: ["0,25", "4", "25", "1"], bonne: 1, explication: "1 / 0,25 = 4." },
      { q: "Le CAC d'une campagne de 30 000 DH ayant généré 300 clients est :", choix: ["10 DH", "100 DH", "300 DH", "1 000 DH"], bonne: 1, explication: "30 000 / 300 = 100 DH." },
      { q: "Avec le paiement à la livraison, un indicateur clé est :", choix: ["Le taux de refus à la livraison", "Le nombre d'abonnés", "Le CPM", "Le nombre de mots-clés"], bonne: 0, explication: "Une commande refusée coûte l'aller-retour sans être encaissée." },
      { q: "Selon la loi 31-08, le consommateur qui achète à distance dispose d'un droit de rétractation de :", choix: ["24 heures", "Sept jours", "Un mois", "Un an"], bonne: 1, explication: "Délai prévu pour la vente à distance." },
      { q: "Pour choisir un influenceur, le critère le plus pertinent est :", choix: ["Le nombre total d'abonnés", "La correspondance de son audience avec la cible et son engagement", "Son ancienneté", "Le nombre de publications par jour"], bonne: 1, explication: "Une grande audience hors cible a peu de valeur." },
      { q: "Une commande rapporte 90 DH de marge et le taux de conversion est de 3 %. Le prix maximal d'un clic est de :", choix: ["2,70 DH", "3 DH", "30 DH", "0,30 DH"], bonne: 0, explication: "90 × 3 % = 2,70 DH." },
      { q: "Avec le paiement à la livraison, la marge espérée par commande baisse surtout à cause :", choix: ["Des colis refusés à la porte", "De la TVA", "Du référencement naturel", "Du taux de clic"], bonne: 0, explication: "Un colis refusé coûte l'aller et le retour sans encaissement." },
      { q: "Calculer le coût d'acquisition maximal sur la valeur du client plutôt que sur la première commande permet :", choix: ["D'enchérir plus haut, si le réachat est réel", "De supprimer le budget publicitaire", "De ne plus mesurer les conversions", "D'augmenter le taux de clic"], bonne: 0, explication: "La marge de toute la relation justifie un coût d'acquisition plus élevé." },
    ],
  },
};

export default chapitres;
