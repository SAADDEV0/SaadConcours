// Prépa ECT — Économie. Compléments par chapitre : description SEO, résumé, exercices 2 à 6,
// QCM. Écrit le 2026-12-22 pour la sous-épreuve d'économie de l'épreuve « Économie-droit » du
// CNAEM option ECT, d'après les sujets de 2012 à 2020. Chiffres du Maroc : HCP (comptes 2025),
// Office des changes (2025), Bank Al-Maghrib, Rapport économique et financier 2027. Le droit
// aura son propre cours.
const md = String.raw;

const chapitres = {
  1: {
    titre: "Le marché : efficacité et défaillances",
    description: "Le marché pour l'épreuve d'économie du CNAEM ECT : prix d'équilibre, surplus, monopole, externalités, biens collectifs et rôle de l'État, avec exercices.",
    resume: md`
## L'essentiel — Le marché et ses défaillances

- **Équilibre** : quantité demandée = quantité offerte ; le prix est un signal (Smith, Hayek).
- **Surplus** du consommateur : prix accepté − prix payé ; du producteur : prix reçu − prix minimum.
- **Pareto** : on ne peut améliorer le sort de l'un sans réduire celui d'un autre ; optimal ne veut pas dire juste.
- **Prix plafond** sous l'équilibre : pénurie. **Prix plancher** au-dessus : surplus invendu.
- **Monopole** : prix plus élevé, quantité plus faible, perte sèche.
- **Loi 104-12** et Conseil de la concurrence : ententes, abus de position dominante, concentrations.
- **Externalité** : effet sur autrui hors marché ; norme, taxe (Pigou), quotas (Coase, Dales).
- **Bien collectif pur** : ni exclusion ni rivalité ; passager clandestin ; financement par l'impôt.
- **Bien commun** : risque de surexploitation (Hardin), gestion par la communauté (Ostrom).
- **Asymétrie d'information** : sélection adverse avant le contrat (Akerlof), aléa moral après.
- **État** selon Musgrave : allocation, redistribution, stabilisation.
- **Défaillances de l'État** : information, groupes de pression, lenteur (Buchanan).
`,
    exercices: md`
### Exercice 2 — Déplacement ou mouvement le long de la courbe ?

Pour chaque cas, dites quelle courbe se déplace et ce que deviennent le prix et la quantité.

1. Une bonne pluviométrie augmente la récolte de blé.
2. Une étude affirme que l'huile d'olive protège le cœur.
3. Le prix du gasoil augmente pour les pêcheurs.
4. Le prix du ticket de cinéma baisse et les salles se remplissent.

<details><summary>Voir le corrigé</summary>

**1)** L'**offre** se déplace vers la droite : le prix baisse, la quantité augmente.

**2)** La **demande** se déplace vers la droite : le prix et la quantité augmentent.

**3)** L'**offre** de poisson se déplace vers la gauche : le prix monte, la quantité baisse.

**4)** Aucune courbe ne se déplace : seul le prix a changé. C'est un **mouvement le long de la courbe de demande**.

</details>

### Exercice 3 — Un loyer plafonné

Dans une ville étudiante, la demande de chambres est Qd = 6 000 − 2 P et l'offre Qo = 3 P − 1 500, avec P le loyer mensuel en DH.

1. Calculez l'équilibre.
2. La commune plafonne le loyer à 1 200 DH. Que se passe-t-il ?
3. Citez deux effets indésirables et une autre solution.

<details><summary>Voir le corrigé</summary>

**1)** 6 000 − 2 P = 3 P − 1 500, donc 5 P = 7 500 et **P = 1 500 DH**. Q = **3 000** chambres.

**2)** Offre : 3 × 1 200 − 1 500 = 2 100. Demande : 6 000 − 2 400 = 3 600. Il manque **1 500 chambres**, et 900 étudiants logés auparavant ne le sont plus.

**3)** Effets indésirables : des propriétaires demandent une somme cachée ; les logements sont moins entretenus. Autre solution : construire des résidences universitaires, ce qui déplace l'offre, ou verser une aide aux étudiants modestes.

</details>

### Exercice 4 — Classer des biens

Classez ces biens : phare maritime, eau d'une nappe souterraine, chaîne de télévision payante, sandwich, plage publique très fréquentée, diffusion libre des prévisions météo. Dites ensuite lesquels le marché fournit mal.

<details><summary>Voir le corrigé</summary>

| Bien | Exclusion possible | Rivalité | Catégorie |
|---|:--:|:--:|---|
| Phare maritime | Non | Non | Bien collectif pur |
| Nappe souterraine | Non | Oui | Bien commun |
| Télévision payante | Oui | Non | Bien de club |
| Sandwich | Oui | Oui | Bien privé |
| Plage publique très fréquentée | Non | Oui | Bien commun |
| Météo en libre accès | Non | Non | Bien collectif pur |

Le marché fournit mal les **biens collectifs purs** (personne ne veut payer) et gère mal les **biens communs** (chacun en prend trop). La nappe du Souss en est un exemple : des contrats de nappe entre l'État et les agriculteurs essaient de limiter les pompages.

</details>

### Exercice 5 — Monopole et bien-être

La demande d'un service est P = 60 − Q ÷ 10. Le coût d'une unité est constant et égal à 20 DH.

1. Calculez le prix et la quantité en concurrence, puis en monopole.
2. Calculez le profit du monopole et la perte sèche.
3. L'État impose un prix maximum de 30 DH. Que devient la quantité ? Commentez.

<details><summary>Voir le corrigé</summary>

**1)** Concurrence : P = 20, donc Q = (60 − 20) × 10 = **400**. Monopole : recette marginale 60 − Q ÷ 5 = 20, donc **Q = 200** et P = 60 − 20 = **40 DH**.

**2)** Profit : (40 − 20) × 200 = **4 000 DH**. Perte sèche : (40 − 20) × (400 − 200) ÷ 2 = **2 000 DH**.

**3)** À 30 DH, les clients demandent (60 − 30) × 10 = **300 unités**, et le monopole gagne encore 10 DH par unité : il accepte. La réglementation **augmente** la quantité, contrairement au cas de la concurrence. Un prix maximum n'a donc pas le même effet selon la structure du marché.

</details>

### Exercice 6 — Sujet du CNAEM 2020 : construire le plan

« Dans quelle mesure le marché garantit-il l'efficacité économique, sociale et environnementale ? »

1. Définissez les termes et formulez une problématique.
2. Proposez un plan en deux parties et quatre sous-parties, avec un argument et un exemple marocain à chaque fois.

<details><summary>Voir le corrigé</summary>

**1)** **Marché** : rencontre d'une offre et d'une demande qui fixe un prix. **Efficacité économique** : produire le plus de richesse avec les ressources disponibles. **Sociale** : permettre à chacun de vivre dignement. **Environnementale** : préserver les ressources pour les générations futures. Problématique : le marché, efficace pour produire, l'est-il aussi pour partager et pour préserver ?

**2)**

**I. Le marché favorise l'efficacité, surtout économique**
- *A. Il coordonne les décisions par les prix.* Le prix signale la rareté (Hayek). Exemple : la hausse du prix de la tomate attire de nouveaux producteurs.
- *B. La concurrence pousse à innover et à baisser les prix.* Exemple : l'arrivée de plusieurs opérateurs a fait baisser le prix des télécommunications au Maroc.

**II. Il ne suffit pas pour l'efficacité sociale et environnementale**
- *A. Il laisse des inégalités et des besoins sans réponse.* Exemple : sans l'État, un village isolé n'aurait ni route ni école ; d'où les programmes de désenclavement et l'aide sociale directe.
- *B. Il ignore les coûts pour la nature.* Exemple : le pompage excessif des nappes. Il faut des taxes, des normes ou des quotas.

**Conclusion** : le marché est efficace **quand** des règles corrigent ses défaillances. Ouverture : comment organiser ces règles au niveau mondial, pour le climat par exemple ?

</details>
`,
    qcm: [
      { q: "Demande : Q = 100 − 2P ; offre : Q = 3P. Le prix d'équilibre est :", choix: ["20", "50", "25", "10"], bonne: 0, explication: "100 − 2P = 3P, donc P = 20." },
      { q: "Le revenu des ménages augmente. Pour un bien normal, on observe :", choix: ["Un déplacement de l'offre vers la gauche", "Une baisse du prix", "Un déplacement de la demande vers la droite", "Aucun changement"], bonne: 2, explication: "À chaque prix, les ménages demandent davantage." },
      { q: "Un prix maximum fixé au-dessous de l'équilibre provoque :", choix: ["Un excédent d'offre", "Une pénurie", "Une hausse de la qualité", "Un monopole"], bonne: 1, explication: "La demande dépasse l'offre." },
      { q: "Une situation optimale au sens de Pareto est toujours :", choix: ["Juste", "Égalitaire", "Décidée par l'État", "Efficace, mais pas forcément équitable"], bonne: 3, explication: "Pareto ne dit rien de la répartition." },
      { q: "Par rapport à la concurrence, un monopole :", choix: ["Produit moins et vend plus cher", "Produit plus", "Vend moins cher", "Supprime la perte sèche"], bonne: 0, explication: "Il limite la quantité pour augmenter son prix." },
      { q: "Une usine pollue un oued sans indemniser les riverains. C'est :", choix: ["Un bien collectif", "Une externalité positive", "Un aléa moral", "Une externalité négative"], bonne: 3, explication: "Un coût est imposé à autrui hors du marché." },
      { q: "La taxe sur la pollution a été proposée par :", choix: ["Ricardo", "Pigou", "Hayek", "Schumpeter"], bonne: 1, explication: "Elle fait payer au pollueur le coût qu'il cause." },
      { q: "L'éclairage public est un bien collectif pur, car :", choix: ["Il est gratuit", "L'État le produit", "On ne peut exclure personne et sa consommation n'est pas rivale", "Il coûte cher"], bonne: 2, explication: "Ce sont les deux critères de la définition." },
      { q: "Le passager clandestin est celui qui :", choix: ["Paie trop cher", "Profite du service sans payer", "Produit illégalement", "Cache une information"], bonne: 1, explication: "Il rend difficile le financement privé d'un bien collectif." },
      { q: "Un assuré qui prend plus de risques illustre :", choix: ["L'aléa moral", "La sélection adverse", "Le monopole naturel", "L'effet de revenu"], bonne: 0, explication: "Le comportement change après la signature du contrat." },
      { q: "Au Maroc, les ententes entre concurrents sont interdites par :", choix: ["La loi 31-08", "Le Code du travail", "La loi 104-12", "La loi 09-08"], bonne: 2, explication: "C'est la loi sur la liberté des prix et de la concurrence." },
      { q: "Selon Musgrave, réduire les inégalités relève de la fonction :", choix: ["D'allocation", "De stabilisation", "De production", "De redistribution"], bonne: 3, explication: "Les deux autres fonctions sont l'allocation et la stabilisation." },
    ],
  },
  2: {
    titre: "PIB, croissance et IDH : mesurer l'activité",
    description: "PIB par trois approches, valeur et volume, déflateur, contribution à la croissance et IDH du Maroc : cours d'économie ECT, exercices corrigés.",
    resume: md`
## L'essentiel — Mesurer l'activité et le développement

- **PIB** : production finale des agents résidents sur le territoire en un an.
- **Production** : somme des valeurs ajoutées + impôts nets sur les produits.
- **Demande** : consommation + investissement + exportations − importations.
- **Revenus** : salaires + excédent d'exploitation + impôts nets de production.
- **Volume** = valeur ÷ indice des prix × 100 ; le déflateur diffère de l'IPC.
- **Taux moyen** = (valeur finale ÷ valeur initiale)^(1 ÷ n) − 1 ; on n'additionne pas les taux.
- **Contribution** = part dans le PIB précédent × croissance en volume.
- **Maroc 2025** : PIB de 1 720,2 milliards de DH, +4,9 % en volume, 45 614 DH par habitant (HCP).
- **PIB non agricole 2025** : +4,5 % ; le chiffre global dépend de la pluie.
- **Limites** : travail domestique, inégalités, environnement (Stiglitz-Sen-Fitoussi).
- **IDH** : santé, éducation, revenu ; moyenne géométrique ; Maroc 0,722, 120ᵉ rang.
- **Développement** selon Sen : élargir les capacités des personnes.
`,
    exercices: md`
### Exercice 2 — Trois approches, un seul PIB

Une économie compte trois entreprises. La mine vend 80 de phosphate à l'usine d'engrais. L'usine vend 200 d'engrais : 150 à l'étranger et 50 à une ferme. La ferme vend 130 de légumes aux ménages. Salaires versés : mine 30, usine 60, ferme 35. Il n'y a ni impôt, ni stock, ni importation.

1. Calculez le PIB par la production.
2. Vérifiez par la demande.
3. Calculez l'excédent d'exploitation total et vérifiez par les revenus.

<details><summary>Voir le corrigé</summary>

**1)** Mine : 80. Usine : 200 − 80 = 120. Ferme : 130 − 50 = 80. PIB : 80 + 120 + 80 = **280**.

**2)** Consommation 130 + exportations 150 = **280**. L'engrais vendu à la ferme n'est pas compté : c'est une consommation intermédiaire.

**3)** Salaires : 125. Excédents : mine 50, usine 60, ferme 45, soit 155. Total : 125 + 155 = **280**.

</details>

### Exercice 3 — Valeur et volume

Une coopérative produit de l'huile et du miel.

| | Quantité N | Prix N | Quantité N+1 | Prix N+1 |
|---|---:|---:|---:|---:|
| Huile (litres) | 1 000 | 60 | 1 100 | 72 |
| Miel (kg) | 200 | 200 | 210 | 210 |

1. Calculez la valeur de la production de chaque année.
2. Calculez la production de N+1 aux prix de N, puis la croissance en volume.
3. Calculez l'indice des prix.

<details><summary>Voir le corrigé</summary>

**1)** N : 60 000 + 40 000 = **100 000 DH**. N+1 : 79 200 + 44 100 = **123 300 DH**, soit +23,3 %.

**2)** 1 100 × 60 + 210 × 200 = 66 000 + 42 000 = **108 000 DH**. Croissance en volume : **+8 %**.

**3)** 123 300 ÷ 108 000 × 100 = **114,2**. Les prix ont augmenté de 14,2 %. Contrôle : 1,08 × 1,1417 = 1,233.

</details>

### Exercice 4 — Contributions à la croissance

Dans un pays, l'agriculture représente 11 % du PIB, l'industrie 27 % et les services 62 %. L'année suivante, l'agriculture recule de 8 %, l'industrie progresse de 4 % et les services de 5 %.

1. Calculez la contribution de chaque secteur et la croissance totale.
2. Quelle aurait été la croissance si l'agriculture était restée stable ?
3. Que montre ce calcul pour un pays comme le Maroc ?

<details><summary>Voir le corrigé</summary>

**1)** Agriculture : 0,11 × (−8) = **−0,88 point**. Industrie : 0,27 × 4 = **+1,08**. Services : 0,62 × 5 = **+3,10**. Croissance : −0,88 + 1,08 + 3,10 = **3,3 %**.

**2)** 1,08 + 3,10 = **4,18 %**.

**3)** Un secteur qui pèse seulement 11 % fait perdre près d'un point de croissance quand la récolte est mauvaise. C'est pourquoi le Maroc suit aussi le **PIB non agricole** et cherche à réduire sa dépendance à la pluie, avec l'irrigation économe et le dessalement de l'eau de mer.

</details>

### Exercice 5 — Lire des indicateurs de développement

| Pays fictifs | Revenu par habitant (dollars, PPA) | Espérance de vie | Scolarisation moyenne | IDH |
|---|---:|---:|---:|---:|
| A | 22 000 | 68 ans | 5 ans | 0,69 |
| B | 11 000 | 77 ans | 10 ans | 0,76 |

1. Quel pays est le plus riche ? Le plus développé au sens de l'IDH ?
2. Expliquez la différence.
3. Quel indicateur ajouteriez-vous pour mieux comparer ?

<details><summary>Voir le corrigé</summary>

**1)** A est deux fois plus **riche** par habitant. B a un **IDH plus élevé**.

**2)** L'IDH tient compte de la santé et de l'éducation. A peut vivre d'une ressource naturelle, comme le pétrole, dont les revenus profitent peu à la population. B transforme mieux ses revenus en années de vie et en savoir. Avec Sen, on dira que B offre plus de **capacités** à ses habitants.

**3)** Un indicateur d'**inégalités**, comme le Gini ou l'IDH ajusté aux inégalités, car les chiffres du tableau sont des moyennes. Un indicateur environnemental serait utile aussi pour juger la durée de cette situation.

</details>

### Exercice 6 — Cas de synthèse : commenter la croissance du Maroc

| Croissance en volume (%) | 2023 | 2024 | 2025 |
|---|---:|---:|---:|
| PIB | 3,8 | 4,4 | 4,9 |
| Agriculture | 1,5 | −5,7 | 8,2 |
| PIB non agricole | 4,0 | 5,6 | 4,5 |
| Consommation des ménages | 4,7 | 2,9 | 1,2 |
| Formation brute de capital fixe | 2,4 | 11,8 | 14,4 |

*Source : HCP, comptes nationaux provisoires 2025.*

1. Calculez le taux annuel moyen de croissance du PIB sur les trois années.
2. Rédigez un commentaire de dix lignes environ.
3. Quelle question ce tableau pose-t-il pour l'avenir ?

<details><summary>Voir le corrigé</summary>

**1)** 1,038 × 1,044 × 1,049 = 1,1368. Taux moyen : 1,1368^(1 ÷ 3) − 1 = **4,4 %** par an.

**2)** « Selon le HCP, la croissance marocaine accélère régulièrement, de 3,8 % en 2023 à 4,9 % en 2025. Cette amélioration a cependant deux moteurs très différents. En 2024, elle vient des activités non agricoles, alors que l'agriculture recule de 5,7 % à cause de la sécheresse. En 2025, c'est l'inverse : l'agriculture rebondit de 8,2 % et le reste de l'économie ralentit, de 5,6 % à 4,5 %. Du côté de la demande, l'investissement progresse très vite, de 14,4 % en 2025, avec les grands chantiers d'infrastructures. En revanche, la consommation des ménages ralentit chaque année et n'augmente plus que de 1,2 %. La croissance est donc portée par l'investissement, tandis que les ménages en profitent moins. »

**3)** Cette croissance peut-elle durer quand les grands chantiers seront terminés ? Il faut que les nouveaux équipements créent des emplois et des revenus, pour que la consommation prenne le relais.

</details>
`,
    qcm: [
      { q: "Le PIB du Maroc comprend la production :", choix: ["Des Marocains vivant à l'étranger", "De l'usine d'un groupe étranger installée à Kénitra", "Des importations", "Du travail domestique gratuit"], bonne: 1, explication: "On compte ce qui est produit sur le territoire." },
      { q: "Production 900, consommations intermédiaires 350. La valeur ajoutée est :", choix: ["1 250", "350", "900", "550"], bonne: 3, explication: "900 − 350 = 550." },
      { q: "C = 500, G = 150, I = 200, X = 180, M = 230. Le PIB est :", choix: ["800", "1 260", "850", "1 030"], bonne: 0, explication: "500 + 150 + 200 + 180 − 230 = 800." },
      { q: "PIB en valeur +8 %, prix +3 %. La croissance en volume est d'environ :", choix: ["11 %", "2,7 %", "4,9 %", "24 %"], bonne: 2, explication: "1,08 ÷ 1,03 = 1,0485." },
      { q: "Le déflateur du PIB mesure les prix :", choix: ["Des seuls produits importés", "Des biens achetés par les ménages", "Des actions", "De la production du pays"], bonne: 3, explication: "L'IPC concerne la consommation des ménages." },
      { q: "Une valeur augmente de 20 % puis baisse de 20 %. Au total, elle :", choix: ["Ne change pas", "Baisse de 4 %", "Augmente de 4 %", "Baisse de 20 %"], bonne: 1, explication: "1,20 × 0,80 = 0,96." },
      { q: "Le chômage passe de 13,3 % à 13 %. Il baisse de :", choix: ["0,3 point", "0,3 %", "3 %", "13 points"], bonne: 0, explication: "La différence entre deux pourcentages s'exprime en points." },
      { q: "Un secteur pèse 20 % du PIB et progresse de 5 %. Sa contribution est de :", choix: ["5 points", "4 points", "1 point", "0,2 point"], bonne: 2, explication: "0,20 × 5 = 1." },
      { q: "L'IDH combine la santé, l'éducation et :", choix: ["Le revenu par habitant", "L'inflation", "La pollution", "Le chômage"], bonne: 0, explication: "Il s'agit du revenu national brut par habitant en PPA." },
      { q: "Pour Amartya Sen, le développement consiste surtout à :", choix: ["Augmenter le PIB", "Exporter davantage", "Réduire la population", "Élargir les capacités des personnes"], bonne: 3, explication: "La croissance n'est qu'un moyen." },
      { q: "Les transferts des Marocains résidant à l'étranger augmentent d'abord :", choix: ["Le PIB", "Le revenu national disponible", "Les importations de pétrole", "L'IDH"], bonne: 1, explication: "Ils ne correspondent pas à une production sur le territoire." },
      { q: "Le PIB ne tient pas compte :", choix: ["Des services", "De l'investissement", "De la répartition des revenus", "Des exportations"], bonne: 2, explication: "Une moyenne par habitant cache les inégalités." },
    ],
  },
  3: {
    titre: "Croissance : sources, potentiel et innovation",
    description: "Croissance potentielle, Solow, Romer, Schumpeter, institutions et économie de la connaissance au Maroc : cours d'économie ECT pour le CNAEM, cas corrigés.",
    resume: md`
## L'essentiel — La croissance et ses sources

- **Effective** : observée, liée à la demande. **Potentielle** : durable, liée à l'offre.
- **Cobb-Douglas** : croissance de Y = a × croissance de K + (1 − a) × croissance de L + PGF.
- **Extensive** : plus de facteurs. **Intensive** : meilleure efficacité.
- **Solow** : rendements du capital décroissants, état stationnaire, progrès technique exogène.
- **Convergence conditionnelle** : éducation, stabilité et institutions nécessaires.
- **Croissance endogène** : Romer (idées), Lucas (capital humain), Barro (capital public), Aghion et Howitt (concurrence).
- **Schumpeter** : innovation, grappes, destruction créatrice.
- **Institutions** : North, Acemoglu et Robinson ; propriété, justice, stabilité.
- **ICOR** = taux d'investissement ÷ taux de croissance ; Maroc 2025 : 33,6 ÷ 4,9 = 6,9.
- **Freins marocains** : capital humain, emploi des femmes, pluie, petites entreprises.
- **Économie de la connaissance** : éducation, innovation, numérique, institutions.
- **Atouts** : automobile (154,5 milliards de DH exportés en 2025), aéronautique (29,1).
`,
    exercices: md`
### Exercice 2 — Le temps du doublement

1. Un pays croît de 2 % par an. Que vaut son PIB après 35 ans, s'il valait 100 ?
2. Même question avec 5 % pendant 35 ans.
3. Que montre cette comparaison ?

<details><summary>Voir le corrigé</summary>

**1)** 100 × 1,02^35 = **200**. Le PIB double.

**2)** 100 × 1,05^35 = **552**. Il est multiplié par plus de 5.

**3)** De petites différences de taux créent de **très grands écarts** à long terme. Astuce de calcul : le temps de doublement est proche de 70 divisé par le taux. À 5 %, il faut environ 14 ans.

</details>

### Exercice 3 — Productivité et emploi

Une usine textile de Salé emploie 200 personnes et produit 1 200 000 pièces par an. Elle achète des machines : la production passe à 1 500 000 pièces avec 180 personnes.

1. Calculez la productivité avant et après, puis sa hausse.
2. Combien de personnes faudrait-il employer pour garder tout l'emploi à cette nouvelle productivité, et quelle serait la production ?
3. Le progrès technique détruit-il des emplois ?

<details><summary>Voir le corrigé</summary>

**1)** Avant : 1 200 000 ÷ 200 = 6 000 pièces. Après : 1 500 000 ÷ 180 = 8 333 pièces. Hausse : **+38,9 %**.

**2)** Pour garder 200 personnes : 200 × 8 333 = **1 666 667 pièces**. Il faudrait donc vendre 38,9 % de plus qu'au départ.

**3)** Dans l'usine, 20 emplois disparaissent. Mais la baisse des coûts peut réduire les prix et augmenter la demande ; la fabrication et l'entretien des machines créent d'autres emplois. C'est la **destruction créatrice**. Le résultat global dépend de la demande et de la formation des salariés concernés.

</details>

### Exercice 4 — Relance ou réforme ?

Pays C : PIB effectif 950, PIB potentiel 1 000, inflation 0,5 %. Pays D : PIB effectif 1 020, PIB potentiel 1 000, inflation 7 %.

1. Calculez l'écart de production en % du potentiel.
2. Une relance de la demande est-elle utile dans chaque pays ?
3. Comment augmenter le PIB potentiel lui-même ?

<details><summary>Voir le corrigé</summary>

**1)** C : (950 − 1 000) ÷ 1 000 = **−5 %**. D : (1 020 − 1 000) ÷ 1 000 = **+2 %**.

**2)** **Oui en C** : des capacités sont inutilisées et les prix montent peu. **Non en D** : l'économie est en surchauffe ; la relance augmenterait surtout l'inflation et les importations.

**3)** Par des politiques d'**offre** : formation, recherche, infrastructures utiles, concurrence, participation des femmes au marché du travail. Ces mesures sont lentes, mais leurs effets durent.

</details>

### Exercice 5 — Relier un auteur à un exemple

Associez chaque exemple à un auteur et justifiez en une phrase : Lucas, Barro, Schumpeter, North, Romer.

1. Le port Tanger Med attire des usines dans toute la région.
2. Les applications de transport concurrencent les taxis.
3. Un logiciel libre est utilisé par des milliers d'entreprises.
4. Des tribunaux de commerce rapides encouragent les investisseurs.
5. Une école d'ingénieurs améliore le niveau de toutes les entreprises voisines.

<details><summary>Voir le corrigé</summary>

**1) Barro** : un capital public augmente la productivité des entreprises privées.

**2) Schumpeter** : une innovation crée une activité et en menace une autre.

**3) Romer** : une idée peut servir à tous en même temps, sans s'user.

**4) North** : des institutions sûres réduisent les coûts des échanges.

**5) Lucas** : le capital humain crée des externalités positives.

</details>

### Exercice 6 — Sujet du CNAEM 2012 : économie de la connaissance

« Économie de la connaissance : pilier futur de l'économie marocaine ? » Rédigez l'introduction complète, le plan détaillé et la conclusion.

<details><summary>Voir le corrigé</summary>

**Introduction.** « En 2025, l'automobile est le premier secteur exportateur du Maroc, avec 154,5 milliards de DH. Ce succès repose sur des techniciens et des procédés modernes, et non plus seulement sur des ressources naturelles. L'économie de la connaissance désigne une économie où la création et l'usage du savoir deviennent la principale source de richesse. Le Maroc peut-il en faire le pilier de sa croissance ? Nous verrons que ce choix est nécessaire et déjà commencé (I), mais qu'il suppose de lever des obstacles importants (II). »

**I. Un choix nécessaire, déjà engagé**
- *A. Un modèle fondé sur l'accumulation montre ses limites.* L'investissement atteint 33,6 % du PIB pour une croissance de 4,9 %. Solow l'explique : les rendements du capital diminuent.
- *B. Le savoir crée une croissance durable.* Romer et Lucas. Exemples : aéronautique à Nouaceur, services numériques, recherche agronomique.

**II. Des conditions encore à réunir**
- *A. Le capital humain est le premier obstacle.* Les adultes ont en moyenne 6,5 années d'école ; beaucoup de diplômés sont au chômage.
- *B. L'innovation demande un environnement complet.* Financement des jeunes entreprises, lien entre université et industrie, protection des brevets, accès au numérique dans les campagnes.

**Conclusion.** « L'économie de la connaissance peut devenir un pilier, à condition de ne pas se limiter à quelques pôles modernes. Elle dépendra d'abord de la qualité de l'école, dont les effets sont lents. La question devient alors politique : le pays saura-t-il investir aujourd'hui pour des résultats visibles dans quinze ans ? »

</details>
`,
    qcm: [
      { q: "La croissance potentielle dépend surtout :", choix: ["De la demande du mois", "Des facteurs de production et de leur efficacité", "Du prix du pétrole", "Des élections"], bonne: 1, explication: "C'est une notion d'offre, à long terme." },
      { q: "a = 0,4 ; capital +5 % ; travail +2 % ; production +4 %. La PGF contribue pour :", choix: ["2 points", "1,2 point", "0,8 point", "−3 points"], bonne: 2, explication: "4 − 0,4 × 5 − 0,6 × 2 = 0,8." },
      { q: "Chez Solow, les rendements du capital sont :", choix: ["Décroissants", "Croissants", "Constants", "Nuls"], bonne: 0, explication: "Chaque machine de plus rapporte moins que la précédente." },
      { q: "À l'état stationnaire, le niveau de vie n'augmente que grâce :", choix: ["À l'épargne", "Au commerce de détail", "À la population", "Au progrès technique"], bonne: 3, explication: "Dans le modèle de Solow, il est exogène." },
      { q: "Le capital humain est au centre de l'analyse de :", choix: ["Lucas", "Gordon", "Ricardo", "Pigou"], bonne: 0, explication: "La formation crée des externalités positives." },
      { q: "La destruction créatrice est une idée de :", choix: ["Keynes", "Barro", "Schumpeter", "Friedman"], bonne: 2, explication: "L'innovation remplace des activités anciennes." },
      { q: "Mettre sur le marché une idée nouvelle, c'est :", choix: ["Une invention", "Une innovation", "Un brevet", "Une externalité"], bonne: 1, explication: "L'invention est seulement l'idée." },
      { q: "Taux d'investissement 30 %, croissance 5 %. L'ICOR est de :", choix: ["1,5", "35", "0,17", "6"], bonne: 3, explication: "30 ÷ 5 = 6." },
      { q: "Une croissance obtenue avec plus de travail et de capital est dite :", choix: ["Intensive", "Extensive", "Endogène", "Verte"], bonne: 1, explication: "La croissance intensive vient de l'efficacité." },
      { q: "PIB effectif inférieur au potentiel et inflation faible. On peut envisager :", choix: ["Une relance de la demande", "Une forte hausse des impôts", "Une hausse des taux d'intérêt", "Aucune politique"], bonne: 0, explication: "Des capacités sont inutilisées." },
      { q: "Pour North, la croissance dépend beaucoup :", choix: ["Du climat", "De la taille du pays", "Du nombre de banques", "Des institutions"], bonne: 3, explication: "Ce sont les règles du jeu d'une société." },
      { q: "Quel élément n'est pas un pilier de l'économie de la connaissance ?", choix: ["L'éducation", "Le numérique", "Les réserves de phosphate", "L'innovation"], bonne: 2, explication: "C'est une ressource naturelle, et non un savoir." },
    ],
  },
  4: {
    titre: "Le financement de l'économie marocaine",
    description: "Épargne, banques, création monétaire, marché des capitaux et taux réel : cours d'économie ECT sur le financement de la croissance au Maroc, avec exercices.",
    resume: md`
## L'essentiel — Le financement de l'économie

- **Épargne + ressources extérieures = investissement** ; Maroc 2025 : besoin de 42 milliards de DH.
- **Autofinancement**, finance **indirecte** (banques), finance **directe** (marchés).
- **Banque** : transforme les échéances, divise le risque, réduit l'asymétrie d'information.
- **Création monétaire** : les crédits font les dépôts ; le remboursement détruit la monnaie.
- **Multiplicateur de crédit** : k = 1 ÷ [b + r × (1 − b)].
- **Marché primaire** : titres neufs. **Marché secondaire** : titres d'occasion (Bourse de Casablanca).
- **Contrôle** : Bank Al-Maghrib (loi 103-12) et AMMC (loi 43-12).
- **Obligation** : son prix baisse quand les taux montent.
- **Taux réel** = (1 + taux nominal) ÷ (1 + inflation) − 1.
- **Fonds Mohammed VI** : 15 milliards de DH au départ ; attire des capitaux privés.
- **Freins** : petites entreprises, épargne courte, Bourse étroite, espèces.
- **Minsky** : la stabilité pousse à prendre des risques ; bulle, puis crise.
`,
    exercices: md`
### Exercice 2 — Taux nominal, taux réel

| | Projet A | Projet B |
|---|---:|---:|
| Rentabilité réelle attendue | 3 % | 6 % |

Une entreprise peut emprunter à 7 %. L'inflation attendue est de 2 %.

1. Calculez le taux réel. Quels projets sont retenus ?
2. L'inflation attendue passe à 5 %. Même question.
3. Pourquoi une forte inflation est-elle pourtant mauvaise pour l'investissement ?

<details><summary>Voir le corrigé</summary>

**1)** 1,07 ÷ 1,02 − 1 = **4,9 %**. Seul le projet **B** est retenu.

**2)** 1,07 ÷ 1,05 − 1 = **1,9 %**. Les projets **A et B** deviennent rentables.

**3)** Parce qu'elle est **incertaine** : l'entreprise ne sait plus prévoir ses coûts et ses ventes. De plus, les prêteurs finissent par demander des taux plus élevés, et la banque centrale augmente les siens. L'avantage disparaît vite.

</details>

### Exercice 3 — La monnaie d'un crédit

La Banque Atlas accorde un crédit de 500 000 DH à une boulangerie. Celle-ci retire 100 000 DH en billets et paie 250 000 DH à un fournisseur, client d'une autre banque.

1. Combien de monnaie a été créée ?
2. De combien de monnaie centrale la Banque Atlas a-t-elle besoin, avec une réserve obligatoire de 2 % sur le dépôt restant ?
3. Que se passe-t-il quand la boulangerie rembourse ?

<details><summary>Voir le corrigé</summary>

**1)** **500 000 DH**, au moment où le compte est crédité.

**2)** Billets : 100 000. Paiement à l'autre banque : 250 000. Dépôt restant : 150 000, donc réserve de 3 000. Total : **353 000 DH**. La banque ne peut donc pas prêter sans limite.

**3)** La monnaie correspondant au capital remboursé est **détruite**. Seuls les intérêts restent un revenu pour la banque.

</details>

### Exercice 4 — Action ou obligation ?

Une société a besoin de 20 millions de DH. Solution 1 : émettre des obligations à 5 %. Solution 2 : émettre des actions. Son résultat avant intérêts et avant impôt est de 6 millions de DH ; l'impôt sur les sociétés est de 20 %. Le capital compte déjà 100 000 actions ; il en faudrait 50 000 de plus.

1. Calculez le résultat net par action dans les deux cas.
2. Recommencez avec un résultat de 1,5 million.
3. Conseillez la société.

<details><summary>Voir le corrigé</summary>

**1)** Obligations : intérêts de 1 million. Résultat net : (6 − 1) × 0,8 = 4 millions, soit **40 DH par action**. Actions : 6 × 0,8 = 4,8 millions, soit 4 800 000 ÷ 150 000 = **32 DH**.

**2)** Obligations : (1,5 − 1) × 0,8 = 0,4 million, soit **4 DH**. Actions : 1,5 × 0,8 = 1,2 million, soit **8 DH**.

**3)** La dette augmente le gain des actionnaires **quand l'activité va bien** et le réduit fortement quand elle va mal. Si les résultats sont réguliers, l'emprunt convient. Si l'activité dépend de la météo ou d'un seul client, les actions sont plus prudentes, mais les anciens actionnaires partagent le pouvoir.

</details>

### Exercice 5 — Choisir le bon financement

Proposez un financement adapté et justifiez : a) une coopérative d'arganier qui veut acheter une presse de 80 000 DH ; b) une jeune entreprise de logiciels sans bénéfice ; c) une grande cimenterie qui construit une usine ; d) une commune qui veut une station d'épuration ; e) un particulier qui ne veut pas payer d'intérêt pour son logement.

<details><summary>Voir le corrigé</summary>

**a)** Un **microcrédit** ou un prêt bancaire garanti, éventuellement avec une aide publique : la somme est petite et la presse sert vite.

**b)** Du **capital-investissement** : elle ne peut pas encore payer des intérêts ; l'investisseur partage le risque.

**c)** Une **émission d'obligations** ou d'actions : le montant est élevé et l'entreprise est connue.

**d)** Un **emprunt public** (Fonds d'équipement communal) ou un **partenariat public-privé** : le service est rendu pendant trente ans.

**e)** Une **mourabaha** auprès d'une banque participative : la marge est fixée dès le départ.

</details>

### Exercice 6 — Sujet du CNAEM 2013 : le financement de la croissance

« Quel financement pour la croissance économique marocaine dans le contexte actuel ? » Proposez une problématique, un plan détaillé et une conclusion.

<details><summary>Voir le corrigé</summary>

**Problématique.** Le Maroc investit un tiers de son PIB. Peut-il continuer à financer cet effort sans s'endetter trop, et sans laisser de côté ses petites entreprises ?

**I. Les financements traditionnels restent nécessaires, mais ils atteignent leurs limites**
- *A. L'État et les banques portent l'essentiel de l'effort.* Investissement budgétaire de 112 milliards de DH par an en moyenne de 2022 à 2025. Mais la dette du Trésor atteint 66,6 % du PIB en 2025.
- *B. L'épargne nationale ne suffit pas.* Besoin de financement de 42 milliards de DH en 2025 ; dépôts courts ; crédit difficile pour les petites entreprises.

**II. Il faut diversifier et mieux orienter les ressources**
- *A. Attirer davantage de capital privé.* Fonds Mohammed VI, Charte de l'investissement, investissements étrangers, partenariats public-privé.
- *B. Développer l'épargne longue et le marché des capitaux.* Introductions en Bourse, assurance vie et retraite, produits participatifs, épargne des Marocains de l'étranger.

**Conclusion.** La question n'est pas seulement de trouver plus d'argent, mais de **mieux l'employer** : un projet bien choisi crée les revenus qui le remboursent. Ouverture : la rentabilité de l'investissement marocain.

</details>
`,
    qcm: [
      { q: "Investissement 300, épargne nationale 270. Le pays a :", choix: ["Une capacité de financement de 30", "Un équilibre parfait", "Un excédent budgétaire de 30", "Un besoin de financement de 30"], bonne: 3, explication: "300 − 270 = 30, à trouver à l'extérieur." },
      { q: "La finance indirecte passe par :", choix: ["La Bourse", "Les banques", "L'autofinancement", "Les obligations"], bonne: 1, explication: "La banque est un intermédiaire entre épargnants et emprunteurs." },
      { q: "Quand une banque accorde un crédit, elle :", choix: ["Crée de la monnaie", "Détruit de la monnaie", "Prend l'argent d'un autre client", "Émet une action"], bonne: 0, explication: "Les crédits font les dépôts." },
      { q: "b = 0,25 et r = 0. Le multiplicateur de crédit vaut :", choix: ["0,25", "25", "4", "1,25"], bonne: 2, explication: "1 ÷ 0,25 = 4." },
      { q: "Sur le marché secondaire, on échange :", choix: ["Des titres déjà émis", "Des titres neufs", "Des billets de banque", "Des marchandises"], bonne: 0, explication: "Les titres neufs sont émis sur le marché primaire." },
      { q: "Les taux d'intérêt montent. Le prix des obligations anciennes :", choix: ["Monte", "Ne change pas", "Double", "Baisse"], bonne: 3, explication: "Elles sont moins intéressantes que les nouvelles." },
      { q: "Taux nominal 6 %, inflation 2 %. Le taux réel est d'environ :", choix: ["8 %", "3,9 %", "12 %", "3 %"], bonne: 1, explication: "1,06 ÷ 1,02 − 1 = 3,9 %." },
      { q: "Une action est :", choix: ["Un prêt à l'entreprise", "Un impôt", "Une part de propriété", "Un compte d'épargne"], bonne: 2, explication: "L'obligation est une part d'emprunt." },
      { q: "Au Maroc, le marché des capitaux est surveillé par :", choix: ["L'AMMC", "L'ANAPEC", "La CNSS", "L'OMPIC"], bonne: 0, explication: "Autorité marocaine du marché des capitaux, loi 43-12." },
      { q: "Dans une mourabaha, la banque :", choix: ["Prête avec un intérêt variable", "Offre le bien", "Prend une part du capital", "Achète le bien et le revend avec une marge connue"], bonne: 3, explication: "C'est un contrat de vente, sans intérêt." },
      { q: "Pour une jeune entreprise sans bénéfice, le financement le plus adapté est souvent :", choix: ["Une émission d'obligations", "Le capital-investissement", "L'autofinancement", "Un bon du Trésor"], bonne: 1, explication: "L'investisseur partage le risque du projet." },
      { q: "Selon Minsky, une longue période de stabilité :", choix: ["Supprime les crises", "Réduit les dettes", "Pousse les agents à prendre plus de risques", "Fait baisser les prix"], bonne: 2, explication: "Cette confiance excessive prépare la crise." },
    ],
  },
  5: {
    titre: "Chômage et inflation : causes et politiques",
    description: "Taux de chômage et d'emploi, IPC, courbe de Phillips, stagflation et politiques de l'emploi au Maroc : cours d'économie ECT avec exercices corrigés et QCM.",
    resume: md`
## L'essentiel — Chômage et inflation

- **Chômeur (BIT)** : sans emploi, disponible, en recherche active.
- **Taux de chômage** = chômeurs ÷ population active ; le lire avec le taux d'activité.
- **Maroc 2025** : 13 % ; 37,2 % chez les 15-24 ans, 20,5 % chez les femmes, 19,1 % chez les diplômés.
- **Types** : frictionnel, structurel, conjoncturel, classique ; un remède pour chacun.
- **Néoclassiques** : salaire trop élevé. **Keynes** : demande effective trop faible.
- **Salaire d'efficience** (Shapiro et Stiglitz) ; **insiders-outsiders** (Lindbeck et Snower).
- **IPC** : moyenne pondérée ; désinflation et déflation sont différentes.
- **Inflation au Maroc** : 6,6 % en 2022, 6,1 % en 2023, 0,9 % en 2024, 0,8 % en 2025.
- **Causes** : demande, coûts, importation, monnaie (M × V = P × T), anticipations.
- **Phillips** : relation inverse à court terme. **Friedman** : elle disparaît à long terme.
- **Stagflation** : chômage et inflation ensemble après un choc sur les coûts.
- **Emploi** : ANAPEC, Idmaj, Tahfiz, Taehil ; attention à l'effet d'aubaine.
`,
    exercices: md`
### Exercice 2 — Trouver le type de chômage

Classez et proposez un remède.

1. Une usine de Settat cherche des soudeurs ; la ville compte beaucoup de licenciés en lettres sans emploi.
2. Les hôtels licencient, car les touristes ne viennent plus après une crise sanitaire.
3. Une ingénieure quitte son poste et prend deux mois pour choisir le suivant.
4. Une entreprise n'embauche pas, car le coût d'un débutant dépasse ce qu'il rapporte.

<details><summary>Voir le corrigé</summary>

**1) Structurel** : les compétences ne correspondent pas. Remède : formation courte et reconversion.

**2) Conjoncturel** : la demande a chuté. Remède : aide temporaire aux salariés et relance.

**3) Frictionnel** : il est normal et court. Remède : une meilleure information sur les offres.

**4) Classique** : le coût est supérieur à la productivité. Remède : aide à l'embauche ou exonération, avec une formation qui augmente la productivité.

</details>

### Exercice 3 — Construire un indice des prix

| Poste | Poids | Prix année 0 | Prix année 1 |
|---|---:|---:|---:|
| Alimentation | 40 % | 50 | 56 |
| Logement | 20 % | 200 | 206 |
| Transport | 15 % | 10 | 9 |
| Autres | 25 % | 80 | 82 |

1. Calculez la variation de chaque prix, puis l'inflation.
2. Quel poste explique la plus grande partie de la hausse ?
3. Pourquoi l'inflation ressentie est-elle souvent plus forte ?

<details><summary>Voir le corrigé</summary>

**1)** +12 %, +3 %, −10 % et +2,5 %. Inflation : 0,40 × 12 + 0,20 × 3 − 0,15 × 10 + 0,25 × 2,5 = 4,8 + 0,6 − 1,5 + 0,625 = **4,5 %**.

**2)** L'**alimentation**, avec 4,8 points.

**3)** On remarque davantage les produits achetés chaque jour, comme les légumes. On oublie les prix qui baissent et les achats rares. De plus, les ménages modestes consacrent une plus grande part de leur budget à l'alimentation.

</details>

### Exercice 4 — Monnaie et prix

Dans une économie, M = 400, V = 5 et T = 1 000 (en volume).

1. Calculez P.
2. M augmente de 8 % et la production de 3 %, V étant stable. Calculez la hausse des prix.
3. Si V baisse de 4 %, que devient ce résultat ? Que montre-t-il sur la théorie de Friedman ?

<details><summary>Voir le corrigé</summary>

**1)** P = 400 × 5 ÷ 1 000 = **2**.

**2)** 1,08 ÷ 1,03 = 1,0485 : **+4,9 %**.

**3)** 1,08 × 0,96 ÷ 1,03 = 1,0066 : **+0,7 %**. Le lien entre la monnaie et les prix dépend de la **stabilité de V**. Quand les agents gardent plus d'argent sans le dépenser, la monnaie augmente sans créer beaucoup d'inflation. Les keynésiens insistent sur ce point.

</details>

### Exercice 5 — La courbe de Phillips dans le temps

| Pays fictif | Année 1 | Année 2 | Année 3 | Année 4 |
|---|---:|---:|---:|---:|
| Chômage (%) | 9 | 7 | 8 | 9 |
| Inflation (%) | 2 | 5 | 7 | 7 |

Le gouvernement a relancé la demande au début de l'année 2.

1. Décrivez l'évolution.
2. Expliquez-la avec Phillips, puis avec Friedman.
3. Que peut faire le pays ensuite ?

<details><summary>Voir le corrigé</summary>

**1)** L'année 2, le chômage baisse et l'inflation augmente. Ensuite, le chômage revient à 9 %, mais l'inflation reste à 7 %.

**2)** **Phillips** explique l'année 2 : moins de chômage, plus d'inflation. **Friedman** explique la suite : les salariés et les entreprises anticipent la hausse des prix ; l'effet de la relance disparaît. Le chômage retrouve son niveau naturel, avec une inflation plus forte.

**3)** Rendre la lutte contre l'inflation crédible pour réduire les anticipations, et agir sur les causes structurelles du chômage : formation, concurrence, mobilité.

</details>

### Exercice 6 — Cas de synthèse : l'emploi des femmes

Rédigez une réponse argumentée d'environ une page : « Pourquoi le faible emploi des femmes est-il un problème économique pour le Maroc, et comment y répondre ? » Donnez au moins deux chiffres du chapitre.

<details><summary>Voir le corrigé</summary>

**Introduction.** En 2025, le taux de chômage des femmes atteint 20,5 %, contre 10,8 % pour les hommes (HCP). Et ce chiffre ne compte pas toutes celles qui ne cherchent plus de travail. Cette situation est une injustice, mais aussi une perte pour l'économie.

**I. Une perte pour la croissance et pour les familles.** La croissance potentielle dépend du nombre de travailleurs et de leurs compétences (chapitre 3). Le pays forme des filles jusqu'à l'université, puis utilise mal ces compétences : c'est un capital humain gaspillé. Dans le foyer, un second salaire réduit le risque de pauvreté et soutient la consommation, qui n'a augmenté que de 1,2 % en 2025.

**II. Des réponses qui doivent se compléter.** *Lever les obstacles pratiques* : crèches, transports sûrs, horaires adaptés. *Agir sur les entreprises* : égalité de salaire, aides à l'embauche, lutte contre les discriminations. *Accompagner la création d'activités* : microcrédit, coopératives, formation à la gestion.

**Conclusion.** Aucune mesure ne suffit seule. Une aide à l'embauche n'a pas d'effet si le trajet est dangereux ou si la garde des enfants coûte le prix du salaire. L'emploi des femmes est donc un objectif social **et** une source de croissance durable.

</details>
`,
    qcm: [
      { q: "Occupés 180, chômeurs 20, population en âge de travailler 400. Le taux de chômage est de :", choix: ["5 %", "11,1 %", "10 %", "50 %"], bonne: 2, explication: "20 ÷ (180 + 20) = 10 %." },
      { q: "Une personne découragée qui ne cherche plus d'emploi est comptée comme :", choix: ["Inactive", "Chômeuse", "Occupée", "Sous-employée"], bonne: 0, explication: "Elle sort de la population active." },
      { q: "Des offres d'emploi restent vides faute de compétences. Ce chômage est :", choix: ["Frictionnel", "Conjoncturel", "Volontaire", "Structurel"], bonne: 3, explication: "L'offre et la demande de travail ne correspondent pas." },
      { q: "Selon Keynes, le niveau de l'emploi dépend d'abord :", choix: ["Du climat", "De la demande effective", "Du nombre de syndicats", "De l'épargne"], bonne: 1, explication: "Les entreprises embauchent selon les ventes attendues." },
      { q: "L'inflation passe de 6 % à 2 %. Les prix :", choix: ["Baissent de 4 %", "Baissent de 2 %", "Restent stables", "Montent encore, mais moins vite"], bonne: 3, explication: "C'est une désinflation." },
      { q: "Inflation de 10 % puis de 5 %. La hausse totale est de :", choix: ["15,5 %", "15 %", "50 %", "5 %"], bonne: 0, explication: "1,10 × 1,05 = 1,155." },
      { q: "Le prix mondial du pétrole double et les prix augmentent. C'est une inflation :", choix: ["De demande", "Purement monétaire", "Importée, par les coûts", "Négative"], bonne: 2, explication: "Le choc vient du coût des importations." },
      { q: "La courbe de Phillips relie :", choix: ["La croissance et les exportations", "L'inflation et le chômage", "L'impôt et le revenu", "L'épargne et le taux d'intérêt"], bonne: 1, explication: "La relation est inverse, au moins à court terme." },
      { q: "La stagflation est la présence simultanée :", choix: ["De chômage et d'inflation", "De croissance et de plein-emploi", "De déflation et de croissance", "De déficit et d'excédent"], bonne: 0, explication: "Elle est apparue dans les années 1970." },
      { q: "Qui gagne généralement à une inflation imprévue ?", choix: ["Un retraité", "Un épargnant", "Un salarié au revenu fixe", "Un emprunteur à taux fixe"], bonne: 3, explication: "Il rembourse avec une monnaie qui vaut moins." },
      { q: "En 2025, le taux de chômage au Maroc était de :", choix: ["6,6 %", "20,5 %", "13 %", "37,2 %"], bonne: 2, explication: "Les autres taux concernent le rural, les femmes et les 15-24 ans." },
      { q: "Une entreprise reçoit une aide pour une embauche déjà décidée. C'est :", choix: ["Un multiplicateur", "Un effet d'aubaine", "Une externalité", "Un salaire d'efficience"], bonne: 1, explication: "L'argent public n'a rien changé à la décision." },
    ],
  },
  6: {
    titre: "Politique budgétaire, déficit et dette",
    description: "Loi de finances, multiplicateur, effet d'éviction et dette soutenable au Maroc : le déficit public, levier ou contrainte ? Cours ECT et exercices corrigés.",
    resume: md`
## L'essentiel — Budget, déficit et dette

- **Règle d'or** (loi organique 130-13) : emprunter pour investir, pas pour les dépenses ordinaires.
- **Déficit** : flux d'une année. **Dette** : stock accumulé.
- **Solde primaire** : sans les intérêts. **Solde structurel** : sans l'effet de la conjoncture.
- **Multiplicateur** : 1 ÷ (1 − c) ; en économie ouverte, 1 ÷ [1 − c × (1 − t) + m].
- **Haavelmo** : dépense financée par l'impôt, multiplicateur de 1 dans le modèle simple.
- **Levier** : soutien en crise, stabilisateurs automatiques, investissement public (Barro).
- **Contrainte** : éviction, équivalence ricardienne, importations, intérêts, perte de confiance.
- **Dette en % du PIB** = dette précédente ÷ (1 + g) + déficit.
- **Boule de neige** : la dette grossit seule si le taux d'intérêt dépasse la croissance nominale.
- **Maroc 2025** : déficit de 3,5 % du PIB, dette du Trésor de 66,6 %.
- **Loi de finances 2027** : déficit prévu de 3 %, dette de 66,9 %.
- **Contracyclique** : soutenir en crise, réduire le déficit en période de croissance.
`,
    exercices: md`
### Exercice 2 — Lire un budget

Un État fictif présente, en milliards : recettes ordinaires 300 ; salaires 120 ; autres biens et services 95 ; intérêts 30 ; subventions 25 ; investissement 80. Le PIB est de 1 250.

1. Calculez le solde ordinaire. La règle d'or est-elle respectée ?
2. Calculez le solde budgétaire et le solde primaire, en milliards et en % du PIB.
3. Les intérêts passent à 45. Quelles sont les conséquences ?

<details><summary>Voir le corrigé</summary>

**1)** Dépenses ordinaires : 120 + 95 + 30 + 25 = 270. Solde ordinaire : 300 − 270 = **+30**. L'emprunt finance seulement l'investissement : la règle est respectée.

**2)** Solde budgétaire : 30 − 80 = **−50**, soit **−4 % du PIB**. Solde primaire : −50 + 30 = **−20**, soit **−1,6 %**.

**3)** Le solde ordinaire tombe à 15 et le déficit monte à 65, soit 5,2 % du PIB, sans aucun service public de plus. L'État doit réduire d'autres dépenses, augmenter l'impôt ou emprunter davantage.

</details>

### Exercice 3 — Trois multiplicateurs

On donne c = 0,6.

1. Calculez le multiplicateur dans une économie fermée sans impôt.
2. Ajoutez un impôt de 25 %, puis une propension à importer de 0,25.
3. Quel effet a une dépense de 8 milliards dans chaque cas ? Commentez.

<details><summary>Voir le corrigé</summary>

**1)** 1 ÷ 0,4 = **2,5**.

**2)** Avec l'impôt : 1 ÷ (1 − 0,45) = **1,82**. Avec les importations : 1 ÷ (0,55 + 0,25) = **1,25**.

**3)** **20**, **14,5** et **10 milliards**. Chaque « fuite » réduit l'effet de la relance. Un petit pays ouvert a donc intérêt à relancer **en même temps que ses voisins**, ou à choisir des dépenses qui utilisent peu de produits importés.

</details>

### Exercice 4 — La boule de neige

La dette d'un pays est de 80 % du PIB. Son solde primaire est nul et le taux d'intérêt moyen de la dette est de 5 %.

1. Calculez la dette l'année suivante si la croissance nominale est de 2 %, puis de 7 %.
2. Quel solde primaire stabilise la dette dans le premier cas ?
3. Expliquez la phrase : « La croissance est la meilleure façon de rembourser. »

<details><summary>Voir le corrigé</summary>

**1)** 80 × 1,05 ÷ 1,02 = **82,4 %**. 80 × 1,05 ÷ 1,07 = **78,5 %**.

**2)** Il faut un **excédent primaire** de 82,35 − 80 = **2,35 % du PIB** environ.

**3)** Quand le PIB augmente plus vite que les intérêts, le poids de la dette diminue sans effort supplémentaire. Mais il faut que les emprunts aient financé des projets qui créent vraiment de la croissance.

</details>

### Exercice 5 — Vrai, faux ou incomplet ?

1. « Si le déficit baisse, la dette baisse. »
2. « Une dépense publique de 1 DH augmente toujours le PIB de plus de 1 DH. »
3. « Un État doit être géré comme une famille. »
4. « En récession, le déficit augmente même si le gouvernement ne fait rien. »

<details><summary>Voir le corrigé</summary>

**1) Faux.** Tant qu'il existe un déficit, la dette en dirhams augmente. Elle peut baisser **en % du PIB** si la croissance est assez forte.

**2) Faux.** Cela dépend de la consommation, des impôts, des importations et de l'éviction. Dans une économie en surchauffe, l'effet peut être très faible.

**3) Incomplet.** L'État doit rester solvable, comme une famille. Mais il lève l'impôt, il ne disparaît pas, et ses dépenses créent des revenus qui lui reviennent en partie.

**4) Vrai.** Les impôts baissent et certaines aides augmentent : ce sont les stabilisateurs automatiques.

</details>

### Exercice 6 — Sujet du CNAEM 2017 : rédiger une partie

« Le déficit public : levier ou contrainte de la croissance économique ? » Donnez le plan détaillé, puis rédigez entièrement la deuxième sous-partie de la première partie.

<details><summary>Voir le corrigé</summary>

**Plan**

**I. Le déficit peut être un levier de la croissance**
- *A. À court terme, il soutient la demande.* Multiplicateur de Keynes, crise de 2020.
- *B. À long terme, il finance un capital public utile.* Barro, infrastructures.

**II. Il devient une contrainte quand il est durable ou mal employé**
- *A. Il pèse sur l'investissement privé et sur les comptes extérieurs.* Éviction, équivalence ricardienne, importations.
- *B. Il réduit les choix futurs.* Intérêts, confiance des prêteurs, boule de neige.

**Conclusion** : un levier **sous conditions** : bon moment, bonnes dépenses, dette stable en % du PIB.

**Rédaction de I.B.** « À plus long terme, le déficit public peut aussi augmenter la capacité de production du pays. L'économiste Robert Barro a montré que le capital public, comme les routes, les ports ou les écoles, améliore la productivité des entreprises privées. Or ces équipements coûtent très cher au départ et rapportent pendant plusieurs dizaines d'années. Il est donc logique de les financer par l'emprunt plutôt que par un impôt immédiat. Au Maroc, le port de Tanger Med a permis l'installation d'usines automobiles et de nombreux sous-traitants dans le nord du pays. La loi organique 130-13 suit cette logique, puisqu'elle réserve l'emprunt à l'investissement et au remboursement du capital de la dette. Cependant, cet argument suppose que les projets soient bien choisis : une route peu utilisée augmente la dette sans augmenter la croissance. »

</details>
`,
    qcm: [
      { q: "Le déficit budgétaire est :", choix: ["Le total des dettes", "La différence annuelle entre dépenses et recettes", "Le solde du commerce extérieur", "La perte d'une entreprise publique"], bonne: 1, explication: "C'est un flux ; la dette est un stock." },
      { q: "Selon la règle d'or, l'emprunt peut financer :", choix: ["Les salaires", "Les subventions au gaz", "Les fournitures", "L'investissement"], bonne: 3, explication: "Il sert aussi à rembourser le capital de la dette." },
      { q: "c = 0,75, sans impôt ni importation. Le multiplicateur vaut :", choix: ["4", "0,25", "1,33", "7,5"], bonne: 0, explication: "1 ÷ (1 − 0,75) = 4." },
      { q: "Une propension à importer plus élevée :", choix: ["Augmente le multiplicateur", "Ne le change pas", "Réduit le multiplicateur", "Le rend égal à 1"], bonne: 2, explication: "Une partie de la demande profite à l'étranger." },
      { q: "L'effet d'éviction désigne :", choix: ["La hausse des exportations", "La baisse de l'investissement privé causée par l'emprunt public", "Le départ d'une entreprise", "La baisse des impôts"], bonne: 1, explication: "L'emprunt public fait monter les taux d'intérêt." },
      { q: "Selon l'équivalence ricardienne, face à un déficit, les ménages :", choix: ["Épargnent davantage", "Consomment tout", "Quittent le pays", "Empruntent plus"], bonne: 0, explication: "Ils attendent des impôts plus élevés." },
      { q: "Dette 60 % du PIB, croissance nominale 0 %, déficit 3 %. La dette devient :", choix: ["57 %", "60 %", "61,8 %", "63 %"], bonne: 3, explication: "60 ÷ 1 + 3 = 63." },
      { q: "Le solde primaire est le solde :", choix: ["De l'année précédente", "Sans les investissements", "Sans les intérêts de la dette", "Du secteur agricole"], bonne: 2, explication: "Il mesure l'effort budgétaire de l'année." },
      { q: "La dette grossit d'elle-même quand :", choix: ["La croissance dépasse le taux d'intérêt", "Le taux d'intérêt dépasse la croissance nominale", "Le solde primaire est très positif", "Les prix montent vite"], bonne: 1, explication: "C'est l'effet boule de neige." },
      { q: "En 2025, la dette du Trésor marocain représentait environ :", choix: ["66,6 % du PIB", "3,5 % du PIB", "17,4 % du PIB", "120 % du PIB"], bonne: 0, explication: "3,5 % est le déficit ; 17,4 % est la dette extérieure du Trésor." },
      { q: "Une politique budgétaire contracyclique consiste à :", choix: ["Dépenser plus en période de forte croissance", "Garder le même budget", "Supprimer l'impôt", "Soutenir l'activité en période de crise"], bonne: 3, explication: "Elle réduit ensuite le déficit quand l'activité repart." },
      { q: "Les stabilisateurs automatiques sont :", choix: ["Des lois spéciales de crise", "Des fonds étrangers", "Des variations d'impôts et d'aides sans décision nouvelle", "Des taux d'intérêt fixes"], bonne: 2, explication: "Ils amortissent les chocs sur les revenus." },
    ],
  },
  7: {
    titre: "Politique monétaire et Bank Al-Maghrib",
    description: "Taux directeur de Bank Al-Maghrib, instruments, canaux de transmission, règle de Taylor et policy-mix : cours d'économie ECT, exercices corrigés et QCM.",
    resume: md`
## L'essentiel — La politique monétaire

- **Bank Al-Maghrib** (loi 40-17) : objectif principal, la stabilité des prix ; autonomie.
- **Crédibilité** : une banque centrale indépendante limite l'inflation (Kydland et Prescott, Barro et Gordon).
- **Demande de monnaie** (Keynes) : transaction, précaution, spéculation.
- **Trappe à liquidité** : à taux très bas, la monnaie supplémentaire n'agit plus.
- **Instruments** : taux directeur, facilités à 24 heures, réserve obligatoire, achat de titres.
- **Cinq canaux** : taux, crédit, prix des actifs, change, anticipations.
- **Délai** : un an ou deux ; on décide selon l'inflation prévue.
- **Maroc** : 3 % en mars 2023, puis 2,25 % depuis mars 2025.
- **Taylor** : taux réel neutre + inflation + 0,5 × écart d'inflation + 0,5 × écart de production.
- **Ciblage d'inflation** : lancement reporté à janvier 2028.
- **Limites** : asymétrie, espèces, choc d'offre, risque de bulle.
- **Policy-mix** : Tinbergen (autant d'instruments que d'objectifs), Mundell (le bon instrument pour chaque objectif).
`,
    exercices: md`
### Exercice 2 — Suivre une baisse du taux

Un promoteur emprunte 12 000 000 DH à taux variable. Un ménage a un crédit à taux **fixe** de 600 000 DH. Le taux directeur baisse de 0,5 point et la banque transmet 60 % de cette baisse.

1. Calculez l'économie annuelle du promoteur.
2. Que gagne le ménage ?
3. Pourquoi la banque ne transmet-elle pas toute la baisse ?

<details><summary>Voir le corrigé</summary>

**1)** Baisse transmise : 0,5 × 60 % = 0,3 point. Économie : 12 000 000 × 0,3 % = **36 000 DH** la première année.

**2)** **Rien** immédiatement : son taux est fixe. Il peut seulement essayer de renégocier son crédit.

**3)** Ses dépôts à terme déjà signés lui coûtent toujours le même prix ; elle garde une marge pour le risque ; et si la concurrence est faible, rien ne la pousse à baisser vite ses taux.

</details>

### Exercice 3 — Associer mesure et canal

Associez chaque situation à un canal de transmission.

1. Une famille achète un appartement, car la mensualité a baissé.
2. La valeur des actions monte et leurs propriétaires dépensent plus.
3. Les commerçants n'augmentent pas leurs prix, car ils croient à l'objectif de 2 %.
4. Un exportateur vend plus, car la monnaie du pays a perdu de la valeur.
5. Une banque accepte un dossier qu'elle refusait l'année précédente.

<details><summary>Voir le corrigé</summary>

**1)** Canal du **taux d'intérêt**. **2)** Canal du **prix des actifs**, par effet de richesse. **3)** Canal des **anticipations**. **4)** Canal du **change**. **5)** Canal du **crédit**.

Au Maroc, le premier et le cinquième sont les plus importants, car l'économie est surtout financée par les banques.

</details>

### Exercice 4 — La réserve obligatoire

Les dépôts d'une banque s'élèvent à 60 milliards de DH. Le taux de réserve passe de 4 % à 2 %.

1. Combien de liquidités sont libérées ?
2. Cette mesure entraîne-t-elle toujours une hausse du crédit ?
3. Comparez-la à une baisse du taux directeur.

<details><summary>Voir le corrigé</summary>

**1)** 60 × (4 % − 2 %) = **1,2 milliard de DH**.

**2)** Non. Si les banques manquent de bons dossiers ou craignent les impayés, elles gardent ces liquidités ou achètent des bons du Trésor.

**3)** La réserve agit sur la **quantité** de liquidité, le taux directeur sur son **prix**. Le taux est plus souple : on peut le modifier à chaque réunion et il envoie un signal clair. La réserve obligatoire est un outil plus lourd, utile quand le manque de liquidité est durable.

</details>

### Exercice 5 — Règles et crédibilité

Dans un pays, le gouvernement dirige la banque centrale. Il promet 2 % d'inflation, puis crée de la monnaie avant chaque élection. L'inflation réelle est de 6 %.

1. Que feront les syndicats et les entreprises la prochaine fois ?
2. Quel est le résultat sur l'emploi et sur les prix ?
3. Proposez deux réformes et une limite de l'indépendance.

<details><summary>Voir le corrigé</summary>

**1)** Ils ne croiront plus la promesse. Ils négocieront les salaires et les prix avec une inflation attendue de 6 %.

**2)** Aucun gain durable pour l'emploi, mais une inflation élevée : c'est le raisonnement de **Barro et Gordon**.

**3)** Réformes : une banque centrale **indépendante** par la loi ; un **objectif public** avec des comptes rendus réguliers. Limite : des responsables non élus prennent des décisions qui touchent toute la population. Il faut donc de la transparence et un contrôle démocratique.

</details>

### Exercice 6 — Cas de synthèse : commenter une décision

« En mars 2025, Bank Al-Maghrib réduit son taux directeur à 2,25 %. L'inflation est de 0,8 % sur l'année, le chômage de 13 % et le PIB non agricole progresse de 4,5 %. »

1. Justifiez la décision en trois arguments.
2. Donnez deux raisons de rester prudent.
3. Rédigez une conclusion de cinq lignes.

<details><summary>Voir le corrigé</summary>

**1)** L'inflation est **inférieure à 2 %** : il n'y a pas de tension sur les prix. Le **chômage est élevé** : l'économie a des ressources inutilisées. Les entreprises et l'État doivent **financer beaucoup d'investissements** : un crédit moins cher les aide.

**2)** Le taux **réel** reste positif : 1,0225 ÷ 1,008 − 1 = 1,4 % ; mais une baisse trop forte pourrait nourrir une hausse des prix de l'immobilier. De plus, une partie du chômage est **structurelle** : le taux d'intérêt ne corrige pas un manque de compétences.

**3)** « La baisse du taux directeur est cohérente avec une inflation très faible et un chômage élevé. Elle réduit le coût des projets et accompagne l'effort d'investissement du pays. Cependant, son effet dépendra de la transmission par les banques et de la confiance des entreprises. Elle ne peut pas remplacer les réformes de la formation et du climat des affaires. La politique monétaire crée un terrain favorable ; elle ne construit pas la croissance à elle seule. »

</details>
`,
    qcm: [
      { q: "L'objectif principal de Bank Al-Maghrib est :", choix: ["La stabilité des prix", "L'équilibre du budget", "La hausse de la Bourse", "Le plein-emploi des jeunes"], bonne: 0, explication: "C'est ce que prévoit son statut (loi 40-17)." },
      { q: "Pour freiner l'inflation de demande, une banque centrale :", choix: ["Baisse son taux directeur", "Achète des titres", "Réduit la réserve obligatoire", "Relève son taux directeur"], bonne: 3, explication: "Le crédit devient plus cher et la demande ralentit." },
      { q: "Le motif de spéculation diminue quand :", choix: ["Le revenu augmente", "Le taux d'intérêt monte", "Les prix baissent", "Les salaires augmentent"], bonne: 1, explication: "Garder de la monnaie coûte alors plus cher." },
      { q: "Dans la trappe à liquidité, une création monétaire supplémentaire :", choix: ["Double la production", "Fait monter les taux", "N'a presque plus d'effet", "Supprime le chômage"], bonne: 2, explication: "Les agents gardent la monnaie sans la dépenser." },
      { q: "Quel est le taux directeur marocain depuis mars 2025 ?", choix: ["1,50 %", "2,25 %", "3 %", "4,50 %"], bonne: 1, explication: "Il a été maintenu lors de la réunion de décembre 2026." },
      { q: "Une hausse des actions pousse les ménages à dépenser. C'est le canal :", choix: ["Du prix des actifs", "Du change", "De la réserve obligatoire", "Du budget"], bonne: 0, explication: "On parle d'effet de richesse." },
      { q: "Neutre 2, inflation 4, objectif 2, écart de production 0. La règle de Taylor donne :", choix: ["4 %", "6 %", "8 %", "7 %"], bonne: 3, explication: "2 + 4 + 0,5 × 2 = 7." },
      { q: "Selon Tinbergen, il faut :", choix: ["Un seul objectif par pays", "Supprimer la banque centrale", "Autant d'instruments que d'objectifs", "Un budget toujours équilibré"], bonne: 2, explication: "Un instrument ne peut pas atteindre plusieurs objectifs indépendants." },
      { q: "L'assouplissement quantitatif consiste, pour la banque centrale, à :", choix: ["Baisser les impôts", "Acheter beaucoup de titres", "Vendre ses réserves de change", "Augmenter la réserve obligatoire"], bonne: 1, explication: "On l'utilise quand les taux sont déjà proches de zéro." },
      { q: "Le policy-mix combine :", choix: ["Budget et monnaie", "Import et export", "Offre et demande", "Actions et obligations"], bonne: 0, explication: "Ce sont les deux politiques conjoncturelles." },
      { q: "Une forte hausse des taux agit mal contre :", choix: ["Une surchauffe de la demande", "Un excès de crédit", "Une bulle immobilière", "Une inflation due à la sécheresse"], bonne: 3, explication: "La cause est l'offre, et non la demande." },
      { q: "Une politique monétaire agit complètement sur les prix après :", choix: ["Un jour", "Une semaine", "Un an ou deux", "Vingt ans"], bonne: 2, explication: "C'est pourquoi elle s'appuie sur des prévisions." },
    ],
  },
  8: {
    titre: "Commerce international et protectionnisme",
    description: "Ricardo, HOS, Krugman, droit de douane, OMC et accords commerciaux du Maroc : ouverture et croissance pour l'épreuve d'économie ECT, exercices corrigés.",
    resume: md`
## L'essentiel — Le commerce international

- **Smith** : avantage absolu. **Ricardo** : avantage comparatif, lu avec les coûts d'opportunité.
- **HOS** : exporter ce qui utilise le facteur abondant ; le facteur rare perd.
- **Krugman** : économies d'échelle et variété ; échanges entre pays semblables.
- **Chaînes de valeur** : regarder la valeur ajoutée locale, pas seulement les exportations.
- **Ouverture** : grand marché, concurrence, techniques ; mais coûts d'ajustement (Rodrik).
- **Prebisch et Singer** : détérioration des termes de l'échange pour les matières premières.
- **Taux d'ouverture** du Maroc en 2025 : 46,4 % ; taux de couverture des biens : 57 %.
- **Droit de douane** : producteurs et État gagnent, consommateurs perdent davantage.
- **List** : protection temporaire de l'industrie naissante.
- **OMC** (Marrakech 1994) : nation la plus favorisée, traitement national, transparence.
- **Accords du Maroc** : Union européenne, États-Unis, Turquie, Agadir, ZLECAf.
- **Maroc 2025** : automobile 154,5 milliards de DH, phosphates 99,8, déficit des biens 353,1.
`,
    exercices: md`
### Exercice 2 — Trouver l'avantage comparatif

Heures de travail pour produire une unité :

| | Tapis | Téléphone |
|---|---:|---:|
| Pays M | 30 | 90 |
| Pays N | 20 | 30 |

1. Qui a l'avantage absolu dans chaque bien ?
2. Calculez les coûts d'opportunité et la spécialisation.
3. Entre quelles limites un téléphone doit-il s'échanger ?

<details><summary>Voir le corrigé</summary>

**1)** Le pays **N** dans les deux biens.

**2)** Un téléphone coûte 90 ÷ 30 = **3 tapis** en M et 30 ÷ 20 = **1,5 tapis** en N. N se spécialise dans le **téléphone**. Un tapis coûte 0,33 téléphone en M et 0,67 en N : M se spécialise dans le **tapis**.

**3)** Entre **1,5 et 3 tapis**. Avec 2 tapis par exemple, M paie moins cher que s'il fabriquait le téléphone, et N reçoit plus que son coût.

</details>

### Exercice 3 — Les termes de l'échange

**Indice des termes de l'échange = indice des prix à l'exportation ÷ indice des prix à l'importation × 100.**

| | Année 0 | Année 5 |
|---|---:|---:|
| Prix des exportations | 100 | 108 |
| Prix des importations | 100 | 120 |
| Volume des exportations | 100 | 125 |

1. Calculez l'indice de l'année 5.
2. Calculez le pouvoir d'achat des exportations (termes de l'échange × volume).
3. Commentez.

<details><summary>Voir le corrigé</summary>

**1)** 108 ÷ 120 × 100 = **90**. Les termes de l'échange se dégradent de 10 %.

**2)** 90 × 125 ÷ 100 = **112,5**.

**3)** Chaque unité exportée permet d'acheter 10 % de moins à l'étranger. Mais le pays exporte 25 % de plus : au total, ses exportations achètent 12,5 % de plus. Le pays travaille cependant davantage pour ce résultat. Il a intérêt à vendre des produits plus transformés, comme des engrais plutôt que du phosphate brut.

</details>

### Exercice 4 — Les exportations du Maroc

| Milliards de DH (Office des changes) | 2024 | 2025 |
|---|---:|---:|
| Automobile | 157,6 | 154,5 |
| Phosphates et dérivés | 87,1 | 99,8 |
| Agriculture et agroalimentaire | 87,0 | 86,8 |
| Textile et cuir | 45,9 | 43,8 |
| Aéronautique | 26,4 | 29,1 |
| Total des exportations de biens | 456,3 | 469,1 |

1. Calculez la part de l'automobile et des phosphates en 2025.
2. Quels secteurs expliquent la hausse du total ?
3. Rédigez un commentaire de six lignes.

<details><summary>Voir le corrigé</summary>

**1)** Automobile : 154,5 ÷ 469,1 = **32,9 %**. Phosphates et dérivés : 99,8 ÷ 469,1 = **21,3 %**.

**2)** Le total augmente de 12,8 milliards. Les **phosphates** apportent 12,7 milliards et l'**aéronautique** 2,7. L'automobile et le textile reculent.

**3)** « En 2025, les exportations marocaines de biens augmentent de 2,8 %. Cette hausse vient presque entièrement des phosphates et de leurs dérivés, qui progressent de 14,6 %. L'automobile reste le premier secteur, avec un tiers des ventes, mais elle recule de 2 %. Plus de la moitié des exportations dépend donc de deux secteurs. L'aéronautique, en hausse de 10 %, montre qu'une diversification vers des produits plus complexes est possible. Elle reste toutefois modeste dans le total. »

</details>

### Exercice 5 — La guerre commerciale

Deux pays choisissent en même temps. Gains en milliards (premier nombre pour le pays 1) :

| | Pays 2 : libre-échange | Pays 2 : protection |
|---|:--:|:--:|
| **Pays 1 : libre-échange** | 10 ; 10 | 2 ; 13 |
| **Pays 1 : protection** | 13 ; 2 | 5 ; 5 |

1. Que choisit chaque pays s'il ne pense qu'à lui ?
2. Pourquoi le résultat est-il mauvais ?
3. À quoi sert l'OMC dans ce cadre ?

<details><summary>Voir le corrigé</summary>

**1)** La **protection** : elle rapporte 13 au lieu de 10 si l'autre reste ouvert, et 5 au lieu de 2 s'il se protège.

**2)** Les deux pays gagnent **5** alors qu'ils pouvaient gagner **10**. C'est un dilemme du prisonnier.

**3)** Elle rend la coopération possible : règles communes, engagement des membres, sanctions autorisées contre celui qui triche. Sa faiblesse actuelle augmente donc le risque de conflits commerciaux.

</details>

### Exercice 6 — Sujet du CNAEM 2015 : ouverture et croissance

« Dans quelle mesure l'ouverture commerciale à l'international favorise-t-elle la croissance économique ? » Donnez la problématique, le plan détaillé avec des exemples marocains et la conclusion.

<details><summary>Voir le corrigé</summary>

**Problématique.** L'ouverture suffit-elle à créer la croissance, ou dépend-elle des choix faits par chaque pays ?

**I. L'ouverture est un moteur de croissance**
- *A. Elle permet de se spécialiser et de produire à grande échelle.* Ricardo, Krugman. Exemple : les usines automobiles de Tanger et de Kénitra produisent surtout pour l'exportation.
- *B. Elle fait circuler les techniques et stimule la concurrence.* Exemple : l'aéronautique, avec des ouvriers formés dans des instituts spécialisés.

**II. Ses effets dépendent de la spécialisation et des politiques nationales**
- *A. Elle peut créer des déséquilibres.* Déficit des biens de 353,1 milliards de DH en 2025 ; textile fragilisé ; dépendance envers l'Europe et les prix mondiaux (Prebisch, Singer).
- *B. Elle doit être accompagnée.* Formation, infrastructures, diversification des marchés, protection temporaire de certaines filières (List, Rodrik).

**Conclusion.** L'ouverture est une condition favorable, mais pas suffisante. Elle profite au pays quand il augmente la part de valeur créée sur place et quand il aide les perdants à changer d'activité. Ouverture : le commerce régional en Afrique peut-il compenser le retour du protectionnisme ailleurs ?

</details>
`,
    qcm: [
      { q: "Pour Ricardo, un pays moins efficace dans tous les biens :", choix: ["Ne doit pas échanger", "Doit tout importer", "A quand même un avantage comparatif", "Doit fixer des quotas"], bonne: 2, explication: "Il se spécialise là où son retard est le plus faible." },
      { q: "En M, un vélo coûte 6 heures et une chaise 2 heures. Le coût d'opportunité d'un vélo est de :", choix: ["3 chaises", "12 chaises", "0,33 chaise", "4 chaises"], bonne: 0, explication: "6 ÷ 2 = 3." },
      { q: "Selon HOS, un pays riche en main-d'œuvre exporte surtout :", choix: ["Des avions", "Du capital", "Des services financiers", "Des biens qui demandent beaucoup de travail"], bonne: 3, explication: "Il utilise son facteur abondant." },
      { q: "L'échange de voitures contre des voitures entre pays riches s'explique par :", choix: ["Smith", "Krugman", "Prebisch", "List"], bonne: 1, explication: "Économies d'échelle et goût pour la variété." },
      { q: "Exportations 300, importations 400. Le taux de couverture est de :", choix: ["133 %", "100 %", "35 %", "75 %"], bonne: 3, explication: "300 ÷ 400 = 75 %." },
      { q: "Un droit de douane fait surtout perdre :", choix: ["Les consommateurs", "Les producteurs nationaux", "L'État", "Les douaniers"], bonne: 0, explication: "Ils paient plus cher et achètent moins." },
      { q: "Friedrich List défend une protection :", choix: ["Permanente", "Réservée à l'agriculture", "Temporaire, pour l'industrie naissante", "Interdite en toutes circonstances"], bonne: 2, explication: "Elle dure le temps de l'apprentissage." },
      { q: "Une norme sanitaire qui bloque sans raison des importations est :", choix: ["Un droit de douane", "Une barrière non tarifaire", "Un quota", "Un accord régional"], bonne: 1, explication: "Elle limite les échanges sans taxe." },
      { q: "L'accord qui a créé l'OMC a été signé en 1994 à :", choix: ["Marrakech", "Genève", "Agadir", "Doha"], bonne: 0, explication: "L'organisation existe depuis 1995." },
      { q: "Une union douanière ajoute à la zone de libre-échange :", choix: ["Une monnaie commune", "La libre circulation des personnes", "Un parlement", "Un tarif extérieur commun"], bonne: 3, explication: "Les membres appliquent les mêmes droits aux autres pays." },
      { q: "Le premier secteur exportateur de biens du Maroc en 2025 est :", choix: ["Le textile", "L'agriculture", "L'automobile", "L'aéronautique"], bonne: 2, explication: "154,5 milliards de DH selon l'Office des changes." },
      { q: "La clause de la nation la plus favorisée signifie que :", choix: ["Le pays le plus riche décide", "Un avantage donné à un membre est donné à tous", "Un seul pays est favorisé", "Les droits de douane sont interdits"], bonne: 1, explication: "Les accords régionaux sont une exception prévue." },
    ],
  },
  9: {
    titre: "Balance des paiements et change du dirham",
    description: "Compte courant, dépréciation, courbe en J, triangle de Mundell et flexibilité du dirham : cours d'économie ECT pour le CNAEM, avec exercices corrigés.",
    resume: md`
## L'essentiel — Balance des paiements et change

- **Compte courant** : biens, services, revenus primaires, revenus secondaires.
- **Compte financier** : investissements directs, placements, prêts, réserves.
- **Maroc 2025** : biens −353,1 milliards de DH, services +159,7, transferts des Marocains de l'étranger +122,0.
- **Déficit courant** : investissement supérieur à l'épargne ; tout dépend de son usage.
- **Dévaluation** : décision en change fixe. **Dépréciation** : résultat du marché.
- **Déterminants** : commerce, taux d'intérêt, prix (parité de pouvoir d'achat), anticipations, interventions.
- **Courbe en J** : le solde se dégrade d'abord, puis s'améliore.
- **Marshall-Lerner** : somme des élasticités supérieure à 1.
- **Triangle de Mundell** : change fixe, capitaux libres, monnaie autonome ; deux sur trois.
- **Dirham** : panier 60 % euro et 40 % dollar ; bande de ±5 % depuis mars 2020.
- **Réforme** : progressive et volontaire, avec des réserves et une inflation faible.
- **Couverture** : achat à terme, option, facturation en dirhams.
`,
    exercices: md`
### Exercice 2 — Classer des opérations

Indiquez le compte et le signe pour le Maroc :

1. un hôtel d'Agadir reçoit des touristes allemands ;
2. un importateur achète du blé canadien ;
3. un ingénieur marocain installé à Lyon envoie 5 000 DH à ses parents ;
4. un groupe étranger construit une usine de batteries à Kénitra ;
5. une banque marocaine verse des dividendes à un actionnaire étranger ;
6. un État ami offre des équipements pour un hôpital.

<details><summary>Voir le corrigé</summary>

**1)** Services (voyages), **+**. **2)** Biens, **−**. **3)** Revenus secondaires, **+**. **4)** Compte financier, investissement direct : entrée de capitaux, **+**. **5)** Revenus primaires, **−**. **6)** Compte de capital, **+**.

</details>

### Exercice 3 — Calculer avec des taux de change

1. Une coopérative exporte pour 80 000 €. Calculez sa recette en DH à 10,55, puis à 10,90 DH l'euro.
2. Elle a importé une machine de 60 000 dollars à 9,35 DH. Quel serait le coût à 9,80 DH ?
3. Elle vend en euros et achète en dollars. Quel est son risque ? Proposez une solution.

<details><summary>Voir le corrigé</summary>

**1)** 80 000 × 10,55 = **844 000 DH** ; 80 000 × 10,90 = **872 000 DH**, soit 28 000 DH de plus.

**2)** 60 000 × 9,35 = **561 000 DH** ; 60 000 × 9,80 = **588 000 DH**, soit 27 000 DH de plus.

**3)** Si l'euro baisse et que le dollar monte, elle **reçoit moins et paie plus**. Solutions : acheter les dollars à terme, négocier un achat en euros, ou garder une réserve de prix dans ses devis.

</details>

### Exercice 4 — Une dépréciation réussie ?

Un pays exporte 400 et importe 500. Sa monnaie perd 20 % et le prix des importations augmente de 20 %. On compare deux cas :

| | Cas A | Cas B |
|---|---:|---:|
| Volume des exportations | +4 % | +18 % |
| Volume des importations | −3 % | −14 % |

1. Calculez le solde dans chaque cas.
2. Expliquez la différence.
3. Quels pays ressemblent au cas A ?

<details><summary>Voir le corrigé</summary>

**1)** Solde de départ : −100. Cas A : 416 − 500 × 0,97 × 1,20 = 416 − 582 = **−166**. Cas B : 472 − 500 × 0,86 × 1,20 = 472 − 516 = **−44**.

**2)** Dans le cas A, les quantités réagissent peu : la hausse du prix des importations domine. Dans le cas B, les élasticités sont élevées : la condition de Marshall-Lerner est respectée.

**3)** Les pays qui importent surtout de l'énergie, des céréales et des machines, sans produits de remplacement, et dont l'industrie a peu de capacités disponibles.

</details>

### Exercice 5 — Le triangle d'incompatibilité

Pour chaque pays fictif, dites à quoi il renonce et quel problème il rencontrera.

1. Le pays F a un change fixe avec le dollar et des capitaux libres. Il veut baisser ses taux d'intérêt pour lutter contre le chômage, alors que les taux américains montent.
2. Le pays G laisse flotter sa monnaie et circuler les capitaux.
3. Le pays H garde un change fixe et une politique monétaire autonome.

<details><summary>Voir le corrigé</summary>

**1)** F a choisi le change fixe et les capitaux libres : il renonce à la **politique monétaire**. S'il baisse ses taux, les capitaux partent et ses réserves fondent. Il devra remonter ses taux ou dévaluer.

**2)** G renonce au **change fixe**. Sa banque centrale agit librement, mais ses entreprises supportent les variations du change.

**3)** H doit **contrôler les capitaux**. Il garde ses deux objectifs, mais il attire moins d'investisseurs et doit surveiller les fraudes.

</details>

### Exercice 6 — Réflexion : faut-il laisser flotter le dirham ?

Le sujet du CNAEM de 2017 portait sur la flexibilité du dirham. Répondez à la question : « Le Maroc doit-il aller plus loin vers un change flexible ? » Donnez un plan détaillé et une conclusion nuancée.

<details><summary>Voir le corrigé</summary>

**I. Une flexibilité plus grande présente de vrais avantages**
- *A. Le change absorbe les chocs extérieurs.* Une hausse du pétrole ou une crise en Europe est en partie compensée, sans utiliser toutes les réserves.
- *B. Elle renforce la politique monétaire.* Triangle de Mundell ; condition du ciblage d'inflation, prévu pour janvier 2028.

**II. Elle comporte des risques qui justifient la prudence**
- *A. Une dépréciation coûterait cher à court terme.* Énergie, blé, machines ; courbe en J ; déficit des biens de 353,1 milliards de DH en 2025.
- *B. Les acteurs ne sont pas tous prêts.* Petites entreprises sans protection, marché des changes encore étroit, exportations concentrées sur quelques secteurs.

**Conclusion.** Oui, mais **par étapes** : élargir la bande quand les réserves sont confortables et l'inflation faible, former les entreprises, diversifier les exportations. La flexibilité n'est pas un but : c'est un outil, utile seulement si l'économie sait en profiter. Le passage de ±0,3 % à ±2,5 %, puis à ±5 %, s'est fait sans crise ; c'est un argument pour continuer dans cette voie.

</details>
`,
    qcm: [
      { q: "Les transferts des Marocains résidant à l'étranger figurent dans :", choix: ["Les services", "Les revenus secondaires", "Le compte financier", "Les biens"], bonne: 1, explication: "Ce sont des transferts sans contrepartie." },
      { q: "Biens −80, services +30, revenus primaires −5, secondaires +25. Le solde courant est de :", choix: ["−140", "+30", "−50", "−30"], bonne: 3, explication: "−80 + 30 − 5 + 25 = −30." },
      { q: "L'euro passe de 10,60 à 10,20 DH. Le dirham :", choix: ["S'apprécie", "Se déprécie", "Est dévalué", "Ne change pas"], bonne: 0, explication: "Il faut moins de dirhams pour un euro." },
      { q: "Une baisse de la monnaie décidée par l'État en change fixe est :", choix: ["Une dépréciation", "Une appréciation", "Une dévaluation", "Une déflation"], bonne: 2, explication: "La dépréciation résulte du marché." },
      { q: "Selon la courbe en J, juste après une dépréciation, le solde commercial :", choix: ["S'améliore aussitôt", "Se dégrade d'abord", "Reste nul", "Disparaît"], bonne: 1, explication: "Les prix changent avant les quantités." },
      { q: "Le panier du dirham est composé de :", choix: ["60 % d'euro et 40 % de dollar", "50 % d'euro et 50 % de yen", "100 % d'euro", "40 % d'euro et 60 % de dollar"], bonne: 0, explication: "Cette composition date de 2015." },
      { q: "Depuis mars 2020, la bande de variation du dirham est de :", choix: ["±0,3 %", "±2,5 %", "±10 %", "±5 %"], bonne: 3, explication: "Elle était de ±2,5 % depuis janvier 2018." },
      { q: "Change fixe et capitaux libres : le pays renonce à :", choix: ["Son budget", "Ses exportations", "Une politique monétaire autonome", "Ses réserves"], bonne: 2, explication: "C'est le triangle d'incompatibilité de Mundell." },
      { q: "Un pays a plus d'inflation que ses partenaires. Selon la parité de pouvoir d'achat, sa monnaie :", choix: ["S'apprécie", "Perd de la valeur", "Reste stable", "Devient mondiale"], bonne: 1, explication: "Le change compense l'écart de prix à long terme." },
      { q: "Une dépréciation du dirham augmente :", choix: ["Le coût du pétrole importé", "Le prix des produits marocains en euros", "Le pouvoir d'achat des touristes marocains à l'étranger", "La valeur du dirham"], bonne: 0, explication: "Le pétrole est payé en devises." },
      { q: "Les services du Maroc avec l'étranger sont :", choix: ["Déficitaires", "Équilibrés", "Interdits", "Excédentaires"], bonne: 3, explication: "+159,7 milliards de DH en 2025, surtout grâce aux voyages." },
      { q: "Pour fixer aujourd'hui le prix de dollars à payer dans trois mois, une entreprise peut :", choix: ["Attendre", "Émettre des actions", "Acheter à terme", "Demander un crédit en DH"], bonne: 2, explication: "L'achat à terme supprime le risque de change." },
    ],
  },
  10: {
    titre: "Industrie, compétitivité et attractivité",
    description: "Compétitivité, IDE, politique industrielle, stabilité et Charte de l'investissement 03-22 : l'attractivité territoriale du Maroc en cours d'économie ECT.",
    resume: md`
## L'essentiel — Industrie, compétitivité et attractivité

- **Conjoncturel** : demande, court terme. **Structurel** : offre, long terme.
- **Compétitivité-prix** : coûts, marges, change. **Hors prix** : qualité, innovation, délais.
- **Coût salarial unitaire** = coût horaire ÷ production par heure.
- **Atout du Maroc** : proximité avec l'Europe et délais courts.
- **Politique industrielle** : horizontale (pour tous) ou verticale (secteurs choisis).
- **Clusters** : avantages du regroupement (Marshall, Porter).
- **Courbe du sourire** : conception et marque rapportent plus que l'assemblage.
- **OLI** (Dunning) : avantage de l'entreprise, avantage du lieu, contrôle direct.
- **IDE au Maroc en 2025** : 56,1 milliards de DH de recettes ; regarder l'intégration locale.
- **Stabilité** : moins de risque, donc projets plus rentables ; la relation joue dans les deux sens.
- **Charte (loi-cadre 03-22)** : primes communes, territoriale, sectorielle ; plafond de 30 %.
- **Objectif 2035** : deux tiers d'investissement privé.
`,
    exercices: md`
### Exercice 2 — Le coût salarial unitaire

| | Maroc (fictif) | Pays P | Pays Q |
|---|---:|---:|---:|
| Coût d'une heure (DH) | 40 | 28 | 160 |
| Pièces par heure | 8 | 4 | 20 |

1. Calculez le coût salarial unitaire.
2. Le salaire marocain augmente de 10 % et la productivité de 15 %. Que devient-il ?
3. Commentez le lien entre salaire et compétitivité.

<details><summary>Voir le corrigé</summary>

**1)** Maroc : **5 DH**. P : **7 DH**. Q : **8 DH**.

**2)** 44 ÷ 9,2 = **4,78 DH**. Il **baisse** de 4,3 %.

**3)** Un salaire plus élevé ne réduit pas la compétitivité s'il est accompagné par la productivité. Le pays P a les salaires les plus bas, mais il est plus cher à la pièce. La formation et l'équipement sont donc plus importants que la modération des salaires.

</details>

### Exercice 3 — Mesurer l'intégration locale

Une usine exporte pour 900 millions de DH de véhicules. Elle importe 540 millions de composants. Elle verse 60 millions de bénéfices à sa société mère.

1. Calculez la valeur produite au Maroc et le taux d'intégration locale.
2. Combien de devises restent dans le pays ?
3. L'usine atteint 60 % d'intégration. Que devient la première réponse, et pourquoi est-ce important ?

<details><summary>Voir le corrigé</summary>

**1)** 900 − 540 = **360 millions**, soit 360 ÷ 900 = **40 %**.

**2)** 360 − 60 = **300 millions de DH**.

**3)** 900 × 60 % = **540 millions**, soit 180 millions de plus sans vendre une voiture supplémentaire. De nouveaux fournisseurs s'installent, des emplois qualifiés apparaissent et l'usine est moins tentée de partir. C'est le but des primes à l'intégration locale.

</details>

### Exercice 4 — Horizontale ou verticale ?

Classez ces mesures et donnez un avantage et un risque pour chacune.

1. Baisser l'impôt de toutes les petites entreprises.
2. Subventionner les usines de batteries électriques.
3. Réduire le délai des procès commerciaux.
4. Réserver des terrains à prix réduit aux entreprises aéronautiques.

<details><summary>Voir le corrigé</summary>

**1) Horizontale.** Avantage : simple et égale pour toutes. Risque : coûteuse, même pour des entreprises qui n'en ont pas besoin.

**2) Verticale.** Avantage : prendre place tôt sur un marché d'avenir. Risque : la technique choisie peut être dépassée.

**3) Horizontale.** Avantage : améliore la confiance de tous à faible coût. Risque : effets lents, qui demandent des juges formés.

**4) Verticale.** Avantage : regroupement et compétences partagées. Risque : dépendance envers quelques clients mondiaux.

</details>

### Exercice 5 — Stabilité et investissement

Un projet coûte 60 millions de DH et rapporte 80 millions dans quatre ans.

1. Calculez sa valeur actuelle nette avec un taux de 6 %, puis de 10 %.
2. À quoi peut correspondre la différence entre les deux taux ?
3. Expliquez en cinq lignes pourquoi la stabilité est aussi un résultat de la politique économique.

<details><summary>Voir le corrigé</summary>

**1)** À 6 % : 80 ÷ 1,06^4 − 60 = 63,37 − 60 = **+3,37 millions**. À 10 % : 80 ÷ 1,10^4 − 60 = 54,64 − 60 = **−5,36 millions**.

**2)** À une **prime de risque** : risque politique, change instable, règles qui changent souvent.

**3)** « La stabilité attire l'investissement, mais elle ne tombe pas du ciel. Un pays où les jeunes trouvent un emploi, où l'école fonctionne et où les règles sont les mêmes pour tous connaît moins de tensions. La croissance partagée crée donc la confiance, qui attire à son tour de nouveaux projets. À l'inverse, une croissance réservée à quelques-uns finit par fragiliser le pays. »

</details>

### Exercice 6 — Sujet du CNAEM 2018 : l'attractivité territoriale

« Quelles politiques économiques pour la promotion de l'attractivité territoriale du Maroc aujourd'hui ? » Donnez une problématique, un plan détaillé et une conclusion.

<details><summary>Voir le corrigé</summary>

**Problématique.** Le Maroc attire les investisseurs, mais surtout sur quelques territoires. Comment renforcer l'attractivité du pays tout en la partageant entre les régions ?

**I. Renforcer l'attractivité du pays entier**
- *A. Garder un cadre stable et des coûts compétitifs.* Inflation faible, déficit en baisse, accords commerciaux, simplification des procédures.
- *B. Miser sur les compétences et les infrastructures.* Instituts de formation liés aux métiers, ports de Tanger Med et de Nador, énergie propre.

**II. Donner à chaque territoire les moyens d'attirer des projets**
- *A. Compenser les handicaps.* Prime territoriale de la Charte (10 ou 15 %), routes, eau, internet, services publics.
- *B. Construire des spécialités locales.* Régionalisation avancée, centres régionaux d'investissement, tourisme, énergie, agro-industrie.

**Conclusion.** Les aides ouvrent la porte ; la formation, les infrastructures et la confiance font rester les entreprises. La réussite se mesurera moins au nombre d'usines à Tanger qu'à la capacité d'attirer des projets dans les régions qui en ont le plus besoin.

</details>
`,
    qcm: [
      { q: "Une réforme de la formation professionnelle est une politique :", choix: ["Conjoncturelle", "Monétaire", "De change", "Structurelle"], bonne: 3, explication: "Elle transforme l'offre à long terme." },
      { q: "Coût horaire 60 DH, 12 pièces par heure. Le coût salarial unitaire est de :", choix: ["5 DH", "72 DH", "0,20 DH", "48 DH"], bonne: 0, explication: "60 ÷ 12 = 5." },
      { q: "La qualité et les délais relèvent de la compétitivité :", choix: ["Prix", "Fiscale", "Hors prix", "Monétaire"], bonne: 2, explication: "Elles permettent de vendre sans baisser le prix." },
      { q: "Une aide réservée à l'aéronautique est une politique industrielle :", choix: ["Horizontale", "Verticale", "Neutre", "Budgétaire restrictive"], bonne: 1, explication: "Elle choisit un secteur." },
      { q: "Le regroupement d'entreprises et de fournisseurs au même endroit s'appelle :", choix: ["Un quota", "Une entente", "Un cluster", "Un monopole"], bonne: 2, explication: "La notion a été popularisée par Porter." },
      { q: "Dans le modèle OLI, la lettre L désigne :", choix: ["L'avantage du lieu", "La loi", "La licence", "Le levier"], bonne: 0, explication: "Location : marché, ressources, compétences du pays." },
      { q: "Selon la courbe du sourire, l'étape qui rapporte le moins est souvent :", choix: ["La conception", "La marque", "Le service après-vente", "L'assemblage"], bonne: 3, explication: "Elle se trouve au milieu de la chaîne de valeur." },
      { q: "La Charte de l'investissement est fixée par :", choix: ["La loi 104-12", "La loi-cadre 03-22", "La loi 43-12", "La loi 40-17"], bonne: 1, explication: "Elle date de décembre 2022." },
      { q: "Le total des primes du dispositif principal ne peut pas dépasser :", choix: ["30 % du montant primable", "50 % du capital", "10 % du chiffre d'affaires", "5 % des salaires"], bonne: 0, explication: "Les primes se cumulent dans cette limite." },
      { q: "Exportations 500, composants importés 200. Le taux d'intégration locale est de :", choix: ["40 %", "250 %", "20 %", "60 %"], bonne: 3, explication: "(500 − 200) ÷ 500 = 60 %." },
      { q: "Un risque politique plus élevé pousse les investisseurs à :", choix: ["Accepter un rendement plus faible", "Exiger un rendement plus élevé", "Ignorer le projet le plus sûr", "Payer plus d'impôts"], bonne: 1, explication: "Ils ajoutent une prime de risque." },
      { q: "Pour Krugman, l'activité économique dans l'espace a tendance à :", choix: ["Se répartir également", "Fuir les villes", "Se concentrer", "Suivre le climat"], bonne: 2, explication: "Clients et fournisseurs s'attirent mutuellement." },
    ],
  },
  11: {
    titre: "Inégalités et développement soutenable",
    description: "Gini, courbe de Lorenz, redistribution, AMO, aide sociale directe et soutenabilité au Maroc : cours d'économie ECT pour le CNAEM avec exercices corrigés.",
    resume: md`
## L'essentiel — Inégalités et développement soutenable

- **Revenu, patrimoine, chances, territoires, genre** : plusieurs formes d'inégalités.
- **Lorenz** : part cumulée du revenu. **Gini** : de 0 (égalité) à 1 (inégalité totale).
- **Maroc 2022** (HCP) : Gini de 40,5 %, pauvreté absolue de 3,9 %.
- **Pauvreté multidimensionnelle** : 11,9 % en 2014, 6,8 % en 2024.
- **Kuznets** : hausse puis baisse des inégalités. **Piketty** : le capital rapporte plus que la croissance.
- **Okun** : le seau percé. **Rawls** : inégalités justes si elles profitent aux plus défavorisés.
- **Outils** : impôt progressif, transferts, services publics, règles.
- **Bismarck** : cotisations liées à l'emploi. **Beveridge** : protection pour tous par l'impôt.
- **Maroc** : loi-cadre 09-21, AMO Tadamon, aide sociale directe, registre social unifié.
- **Soutenable** (Brundtland, 1987) : économique, social, environnemental.
- **Faible** (Solow, Hartwick) ou **forte** (Daly) : peut-on remplacer la nature ?
- **Régulation internationale** : utile pour les biens publics mondiaux, mais sans État mondial.
`,
    exercices: md`
### Exercice 2 — Progressif, proportionnel ou dégressif ?

Un pays fictif applique ce barème annuel : 0 % jusqu'à 30 000 DH ; 10 % de 30 000 à 60 000 ; 25 % au-delà.

1. Calculez l'impôt et le taux moyen pour 50 000 DH, puis pour 150 000 DH.
2. La TVA est de 20 % du prix hors taxe. Le premier ménage dépense tout ce qui lui reste ; le second dépense 60 % de ce qui lui reste. Calculez la TVA payée en % du revenu de départ.
3. Commentez.

<details><summary>Voir le corrigé</summary>

**1)** 50 000 DH : 20 000 × 10 % = **2 000 DH**, soit 4 %. 150 000 DH : 30 000 × 10 % + 90 000 × 25 % = 3 000 + 22 500 = **25 500 DH**, soit 17 %.

**2)** La TVA représente 20 ÷ 120 = 1/6 du prix payé. Premier ménage : 48 000 ÷ 6 = 8 000 DH, soit **16 %**. Second : il reste 124 500 DH, il dépense 74 700 DH ; TVA : 12 450 DH, soit **8,3 %**.

**3)** L'impôt sur le revenu est **progressif**. La TVA est **dégressive** par rapport au revenu, car le ménage modeste consomme tout. Au total, le premier paie 20 % et le second 25,3 % : l'écart est faible. Des taux réduits sur les produits de base corrigent une partie de cet effet.

</details>

### Exercice 3 — Lire l'évolution du niveau de vie

| Croissance annuelle du niveau de vie (HCP) | 2014-2019 | 2019-2022 |
|---|---:|---:|
| 20 % les moins aisés | +3,9 % | −4,6 % |
| Catégorie intermédiaire | +3,3 % | −4,3 % |
| 20 % les plus aisés | +2,8 % | −1,7 % |

1. Comment évoluent les inégalités pendant chaque période ?
2. Citez deux causes de la seconde évolution.
3. Que proposez-vous pour la catégorie intermédiaire ?

<details><summary>Voir le corrigé</summary>

**1)** De 2014 à 2019, les plus modestes progressent plus vite : les inégalités **baissent** (Gini de 39,5 à 38,5 %). De 2019 à 2022, ils perdent beaucoup plus que les plus aisés : elles **augmentent** (40,5 %).

**2)** La crise sanitaire a supprimé des emplois informels ; la hausse des prix de l'alimentation touche surtout les ménages modestes ; la sécheresse a réduit les revenus ruraux.

**3)** Elle ne reçoit pas les aides ciblées et ne profite pas des revenus du capital. On peut améliorer l'école et l'hôpital publics, qui réduisent ses dépenses, et soutenir l'emploi qualifié.

</details>

### Exercice 4 — Gaz subventionné ou aide directe ?

Un État dépense 12 milliards pour subventionner le gaz. Les 20 % les plus aisés en reçoivent 35 %, les 40 % les moins aisés 25 %.

1. Quelle somme arrive aux 40 % les moins aisés ?
2. Combien coûterait une aide directe qui leur donnerait la même somme, avec 10 % de frais de gestion en plus ?
3. Pourquoi une telle réforme est-elle difficile ?

<details><summary>Voir le corrigé</summary>

**1)** 12 × 25 % = **3 milliards**.

**2)** 3 × 1,10 = **3,3 milliards**, au lieu de 12. L'État économise 8,7 milliards.

**3)** Le prix du gaz augmente pour tous, y compris pour la classe moyenne, qui ne reçoit pas l'aide. Le ciblage peut oublier des ménages pauvres. Il faut donc avancer par étapes, commencer par verser l'aide, puis réduire la subvention, et expliquer la réforme.

</details>

### Exercice 5 — Soutenabilité faible ou forte ?

Dites quelle conception correspond à chaque phrase et justifiez.

1. « Nous pouvons épuiser cette mine si nous construisons des universités avec l'argent. »
2. « Aucune technique ne remplacera cette nappe d'eau : il faut limiter les pompages. »
3. « Le progrès technique trouvera un produit de remplacement. »
4. « Une forêt rend des services qu'aucun prix ne mesure bien. »

Choisissez ensuite la conception la plus adaptée à l'eau au Maroc.

<details><summary>Voir le corrigé</summary>

**1) Faible** : un capital humain remplace un capital naturel (règle de Hartwick). **2) Forte** : la ressource est irremplaçable. **3) Faible** : confiance dans la technique. **4) Forte** : la nature a des fonctions propres.

**Pour l'eau**, une réponse nuancée convient. Le dessalement remplace une partie de l'eau naturelle sur la côte, ce qui va dans le sens de la soutenabilité faible. Mais il coûte cher et demande beaucoup d'énergie ; il ne peut pas alimenter toutes les oasis. Pour les nappes de l'intérieur, une limite stricte est nécessaire : c'est la soutenabilité forte.

</details>

### Exercice 6 — Sujets du CNAEM 2014 et 2019 : deux plans

Proposez un plan détaillé pour chacun de ces sujets : a) « Redistribution des revenus et croissance économique » ; b) « La régulation internationale est-elle une réponse aux inégalités économiques et sociales ? »

<details><summary>Voir le corrigé</summary>

**a) Problématique : redistribuer aide-t-il ou freine-t-il la croissance ?**

**I. Une redistribution bien conçue soutient la croissance** — *A.* Elle augmente la consommation des ménages modestes (Keynes). *B.* Elle finance l'école et la santé, donc le capital humain (Lucas).

**II. Elle a des limites qu'il faut respecter** — *A.* Un prélèvement excessif décourage l'activité et encourage la fraude (Okun, Laffer). *B.* La croissance reste nécessaire pour la financer ; il faut donc cibler et évaluer. Exemple : passage de la subvention du gaz à l'aide directe.

**b) Problématique : des règles mondiales peuvent-elles réduire des inégalités créées aussi à l'intérieur des pays ?**

**I. Une réponse nécessaire à des problèmes mondiaux** — *A.* Elle limite la concurrence entre États : impôt minimum de 15 %, normes de l'OIT. *B.* Elle organise la solidarité : aide au développement, financement du climat.

**II. Une réponse incomplète** — *A.* Les institutions manquent de pouvoir et de représentativité. *B.* Les politiques nationales restent décisives : au Maroc, généralisation de l'AMO, aide sociale directe, école.

**Conclusion commune** : la justice sociale et l'efficacité ne s'opposent pas quand l'argent public développe les capacités de chacun (Sen).

</details>
`,
    qcm: [
      { q: "Un indice de Gini égal à 0 signifie :", choix: ["Une inégalité totale", "Une égalité totale", "Une pauvreté nulle", "Une croissance nulle"], bonne: 1, explication: "Tout le monde a le même revenu." },
      { q: "Le quintile le plus riche reçoit 45 %, le plus pauvre 9 %. Le rapport est de :", choix: ["36", "54", "0,2", "5"], bonne: 3, explication: "45 ÷ 9 = 5." },
      { q: "Selon Kuznets, au cours du développement, les inégalités :", choix: ["Augmentent, puis diminuent", "Diminuent toujours", "Restent stables", "Augmentent sans fin"], bonne: 0, explication: "La courbe a la forme d'un U renversé." },
      { q: "Le « seau percé » d'Okun illustre :", choix: ["La fuite des capitaux", "L'inflation", "Le coût de la redistribution", "Le gaspillage de l'eau"], bonne: 2, explication: "Une partie de l'argent se perd en route." },
      { q: "Pour Rawls, une inégalité est acceptable si :", choix: ["Elle est ancienne", "Elle profite aux plus défavorisés", "Elle récompense la naissance", "Elle est votée"], bonne: 1, explication: "Et si les postes sont ouverts à tous." },
      { q: "Une protection sociale financée par des cotisations liées à l'emploi suit le modèle de :", choix: ["Bismarck", "Beveridge", "Daly", "Pigou"], bonne: 0, explication: "Beveridge défend une couverture pour tous, payée par l'impôt." },
      { q: "Au Maroc, la généralisation de la protection sociale repose sur :", choix: ["La loi 104-12", "La loi 86-12", "La loi organique 130-13", "La loi-cadre 09-21"], bonne: 3, explication: "Elle date de 2021." },
      { q: "Par rapport au revenu, la TVA pèse davantage sur :", choix: ["Les plus riches", "Les entreprises", "Les ménages modestes", "L'État"], bonne: 2, explication: "Ils consomment presque tout leur revenu." },
      { q: "Le rapport Brundtland de 1987 définit :", choix: ["Le développement soutenable", "Le PIB", "La balance des paiements", "Le policy-mix"], bonne: 0, explication: "Répondre aux besoins du présent sans compromettre l'avenir." },
      { q: "Pour la soutenabilité forte, le capital naturel :", choix: ["Est toujours remplaçable", "N'a aucune valeur", "Appartient aux entreprises", "Est en partie irremplaçable"], bonne: 3, explication: "C'est la position de Daly." },
      { q: "Un ménage juste au-dessus du plafond ne reçoit aucune aide. C'est un effet :", choix: ["D'éviction", "De seuil", "Multiplicateur", "De levier"], bonne: 1, explication: "Une petite différence de revenu change tout." },
      { q: "Le climat est un bien public mondial, donc chaque pays peut être tenté :", choix: ["De payer pour tous", "De quitter l'ONU", "De laisser les autres faire l'effort", "D'augmenter ses impôts"], bonne: 2, explication: "C'est le comportement du passager clandestin." },
    ],
  },
  12: {
    titre: "Méthode : note de synthèse et réflexion",
    description: "Note de synthèse de 500 mots et réflexion argumentée du CNAEM ECT : durée, plan, dossier d'entraînement sur l'eau, corrigés rédigés, exercices et QCM.",
    resume: md`
## L'essentiel — La méthode de l'épreuve d'économie

- **Durée conseillée** : 2 h 30 ; calculatrice interdite.
- **Deux exercices** : 50 % des points chacun.
- **Synthèse** : 500 mots, plus ou moins 10 %, donc de 450 à 550.
- **Matière de la synthèse** : le dossier seulement, sans avis ni exemple extérieur.
- **Tableau de lecture** : une ligne par idée, une colonne par document.
- **Plan par idées**, jamais une partie par document.
- **Citer** les documents : (doc. 2) ; indiquer le nombre de mots.
- **Réflexion** : mécanismes, auteurs, chiffres du Maroc, limites.
- **Problématique** : une vraie question qui montre une tension.
- **AMEL** : affirmer, mécanisme, exemple, lien.
- **Introduction** : accroche, définitions, problématique, plan.
- **Conclusion** : réponse claire, puis ouverture.
`,
    exercices: md`
### Exercice 2 — Transformer un sujet en problématique

Proposez une problématique pour chaque sujet :

1. « La stabilité des prix. »
2. « Le tourisme et le développement du Maroc. »
3. « Faut-il protéger l'agriculture marocaine ? »
4. « Croissance et emploi. »

<details><summary>Voir le corrigé</summary>

**1)** La stabilité des prix doit-elle rester la priorité, même quand le chômage est élevé ?

**2)** Le tourisme peut-il créer un développement durable et partagé, ou enrichit-il seulement quelques villes ?

**3)** Peut-on soutenir les agriculteurs sans faire payer les ménages les plus modestes ?

**4)** Pourquoi la croissance marocaine crée-t-elle moins d'emplois que l'on pourrait attendre ?

Une bonne problématique contient une **tension**. « Quels sont les avantages du tourisme ? » conduit seulement à une liste.

</details>

### Exercice 3 — Corriger une mauvaise synthèse

Un candidat écrit, à partir du dossier 12.3 :

« Le document 1 parle des barrages. Le document 2 parle du dessalement. À mon avis, l'État devrait interdire la pastèque. Par exemple, l'Espagne a aussi des problèmes d'eau. Le document 3 dit que "l'exploitant utilise 30 % d'eau en moins par hectare, satisfait, il augmente la surface". »

1. Relevez cinq erreurs.
2. Réécrivez ce passage en trois phrases.

<details><summary>Voir le corrigé</summary>

**1)** Plan **document par document** ; phrases qui annoncent un thème **sans donner l'idée** ; **avis personnel** ; **exemple extérieur** au dossier ; **recopie** d'un document au lieu d'une reformulation. On peut ajouter que le document 4 est oublié.

**2)** « La production agricole dépend encore beaucoup de la pluie, ce qui rend l'économie fragile (doc. 1). Le dessalement et l'irrigation localisée peuvent réduire cette dépendance (doc. 2 et 3). Toutefois, ces techniques n'économisent vraiment la ressource que si des règles collectives limitent les surfaces et les forages (doc. 3 et 4). »

</details>

### Exercice 4 — Écrire un paragraphe AMEL

Rédigez un paragraphe complet pour défendre cette idée : « L'ouverture commerciale peut fragiliser certains secteurs. »

<details><summary>Voir le corrigé</summary>

« L'ouverture commerciale peut fragiliser certains secteurs nationaux *(affirmation)*. En effet, la baisse des droits de douane fait entrer des produits moins chers ; les entreprises locales qui ont des coûts plus élevés perdent des clients. Selon le théorème de Stolper et Samuelson, issu du modèle HOS, le facteur rare du pays voit alors son revenu diminuer *(mécanisme)*. Au Maroc, le textile a souffert de la concurrence turque, ce qui a conduit à revoir l'accord de libre-échange entre les deux pays en 2020 *(exemple)*. L'ouverture ne favorise donc la croissance que si les travailleurs des secteurs touchés peuvent se former et changer d'activité *(lien)*. »

</details>

### Exercice 5 — Classer des arguments et bâtir un plan

Sujet : « Le numérique est-il une chance pour l'emploi au Maroc ? » Voici six arguments en désordre :

a) les centres de services à distance recrutent des jeunes diplômés ; b) les guichets et les caisses emploient moins de personnes ; c) les villages mal connectés restent à l'écart ; d) les artisans vendent en ligne à de nouveaux clients ; e) l'école doit former aux nouveaux métiers ; f) les livreurs des plateformes ont une protection sociale faible.

1. Classez-les dans un plan en deux parties.
2. Nommez un auteur utile pour chaque partie.

<details><summary>Voir le corrigé</summary>

**1)**

**I. Une chance réelle** — *A. De nouveaux emplois* : a. *B. De nouveaux marchés pour les activités existantes* : d.

**II. Une chance qui n'est pas automatique** — *A. Des emplois détruits ou fragiles* : b et f. *B. Des conditions à remplir* : c et e, c'est-à-dire l'accès au réseau et la formation.

**2)** Pour I : **Romer**, car une idée numérique sert à beaucoup d'utilisateurs. Pour II : **Schumpeter** et la destruction créatrice, ou **Lucas** pour la formation.

</details>

### Exercice 6 — Une introduction complète

Sujet du CNAEM de 2015 : « Dans quelle mesure l'ouverture commerciale à l'international favorise-t-elle la croissance économique ? » Rédigez l'introduction en 90 à 130 mots, puis vérifiez les quatre éléments.

<details><summary>Voir le corrigé</summary>

« En 2025, les échanges extérieurs du Maroc représentent près de la moitié de son PIB, contre une part bien plus faible avant les accords de libre-échange des années 2000. L'ouverture commerciale désigne la réduction des obstacles aux échanges de biens et de services avec le reste du monde. La croissance est l'augmentation durable de la production. Beaucoup d'économistes voient dans la première un moteur de la seconde, mais tous les pays ouverts ne se développent pas au même rythme. L'ouverture suffit-elle à créer la croissance ? Nous montrerons qu'elle offre des possibilités importantes (I), avant de voir que ses effets dépendent de la spécialisation du pays et des politiques qui l'accompagnent (II). »

**Vérification** : accroche (chiffre de 2025), définitions (deux notions), problématique (question), annonce du plan (I et II).

</details>
`,
    qcm: [
      { q: "Une note de synthèse de 500 mots, plus ou moins 10 %, contient :", choix: ["De 400 à 600 mots", "Exactement 500 mots", "De 450 à 550 mots", "Au moins 550 mots"], bonne: 2, explication: "10 % de 500 = 50 mots." },
      { q: "Dans la note de synthèse, on utilise :", choix: ["Uniquement le dossier", "Ses connaissances", "Des exemples de l'actualité", "Son avis personnel"], bonne: 0, explication: "La notice du CNAEM le précise : exclusivement le dossier." },
      { q: "Le plan d'une synthèse doit être construit :", choix: ["Document par document", "Par ordre de dates", "Selon la longueur des textes", "Par idées"], bonne: 3, explication: "Chaque partie croise plusieurs documents." },
      { q: "Quelle question est une bonne problématique ?", choix: ["Qu'est-ce que le PIB ?", "Le déficit peut-il soutenir la croissance sans menacer l'avenir ?", "Quels sont les avantages du tourisme ?", "Qui dirige Bank Al-Maghrib ?"], bonne: 1, explication: "Elle montre une tension entre deux idées." },
      { q: "Dans la formule AMEL, la lettre M signifie :", choix: ["Maroc", "Méthode", "Mécanisme", "Marché"], bonne: 2, explication: "On explique pourquoi l'affirmation est vraie." },
      { q: "« Dans quelle mesure » demande :", choix: ["Une réponse nuancée", "Un oui ou un non", "Une définition", "Un calcul"], bonne: 0, explication: "Il faut montrer jusqu'où et sous quelles conditions." },
      { q: "Une introduction de réflexion argumentée ne contient pas :", choix: ["Une accroche", "Des définitions", "L'annonce du plan", "La réponse finale détaillée"], bonne: 3, explication: "Elle vient dans la conclusion." },
      { q: "Pour la sous-épreuve d'économie, les sujets récents conseillent :", choix: ["1 h", "2 h 30", "4 h", "30 min"], bonne: 1, explication: "1 h 30 restent pour le droit." },
      { q: "Vous n'êtes pas sûr d'un chiffre. Le mieux est :", choix: ["De donner un ordre de grandeur en le signalant", "De l'inventer", "De donner trois chiffres", "D'écrire « beaucoup »"], bonne: 0, explication: "« Environ un tiers » reste utile et honnête." },
      { q: "À la fin de la synthèse, il faut indiquer :", choix: ["Son nom", "La liste des auteurs", "Son opinion", "Le nombre de mots"], bonne: 3, explication: "Le correcteur contrôle la longueur." },
      { q: "Dans une réflexion, deux auteurs bien expliqués valent mieux que :", choix: ["Un chiffre daté", "Une longue liste de noms", "Un exemple marocain", "Une définition"], bonne: 1, explication: "Un nom sans idée ne prouve rien." },
      { q: "Le sujet « … : levier ou contrainte ? » appelle une conclusion qui :", choix: ["Choisit toujours levier", "Refuse de répondre", "Donne les conditions de chaque cas", "Répète l'introduction"], bonne: 2, explication: "La réponse dépend des conditions étudiées dans le devoir." },
    ],
  },
};

export default chapitres;
