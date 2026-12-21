// Analyse appliquée des données en finance et assurance (S6) — compléments par chapitre : description SEO, résumé, exercices 2 à 6, QCM.
const md = String.raw;

const chapitres = {
  1: {
    titre: "Le projet de données en banque et assurance",
    description: "Projet de données en assurance et banque au Maroc : exposition, fréquence, coût moyen, prime pure, ratio combiné, qualité des données et loi 09-08.",
    resume: md`
## L'essentiel — Le projet de données

- Étapes : question, données, nettoyage, exploration, modèle, **validation**, suivi.
- **Exposition** : durée en risque, en années ; toujours la base des calculs.
- **Fréquence** = sinistres / exposition ; **coût moyen** = charge / sinistres.
- **Prime pure** = fréquence × coût moyen = charge / exposition.
- **Prime commerciale** = prime pure / (1 − taux de frais et de marge).
- **Ratio combiné** = sinistralité + frais ; au-dessus de 100 %, l'activité technique perd de l'argent.
- Maroc, non-vie, 2025 : sinistralité brute **68,5 %**, ratio combiné **105,1 %**, automobile **76,9 %**.
- Défauts à chercher : doublons, valeurs manquantes, aberrantes, **biais de sélection**.
- Gros sinistre réel : on l'**écrête**, on ne le supprime pas.
- **Surapprentissage** : bon sur l'apprentissage, mauvais sur le test ; en finance, on partage dans le temps.
- **Loi 09-08** et CNDP : finalité, proportionnalité, information, données sensibles.
`,
    exercices: md`
### Exercice 2 — L'exposition d'une petite flotte

Une société de location de Marrakech observe quatre véhicules en 2025 : le premier toute l'année (1 sinistre), le deuxième du 1er avril au 31 décembre (0), le troisième pendant six mois (1), le quatrième pendant trois mois (0).

1. Calculez l'exposition totale.
2. Calculez la fréquence et comparez avec « sinistres / véhicules ».

<details><summary>Voir le corrigé</summary>

**1.** 1 + 0,75 + 0,5 + 0,25 = **2,5 années**.

**2.** Fréquence : 2 / 2,5 = **0,8** sinistre par véhicule-année. Le calcul sur quatre véhicules donnerait 0,5 : il traite un véhicule présent trois mois comme s'il avait roulé toute l'année.

</details>

### Exercice 3 — Deux chemins vers la même prime

Un portefeuille santé compte 20 000 années-assurés, 30 000 actes remboursés et une charge de 12 600 000 DH.

1. Calculez la fréquence, le coût moyen et la prime pure.
2. L'an prochain, on prévoit 5 % d'actes en plus et 4 % de hausse du coût moyen. Quelle sera la prime pure ?
3. Quelle est sa hausse en pourcentage ? Pourquoi n'est-ce pas 9 % ?

<details><summary>Voir le corrigé</summary>

**1.** Fréquence : 1,5 acte par assuré. Coût moyen : 420 DH. Prime pure : 1,5 × 420 = **630 DH**.

**2.** 1,575 × 436,80 = **687,96 DH**.

**3.** 687,96 / 630 − 1 = **9,2 %**. Les hausses se **multiplient** : 1,05 × 1,04 = 1,092.

</details>

### Exercice 4 — Lire un ratio combiné

Une compagnie non-vie encaisse 90 000 000 DH de primes acquises, supporte 68 400 000 DH de sinistres et 24 300 000 DH de frais. Ses placements rapportent 5 000 000 DH.

1. Calculez la sinistralité, le ratio de frais et le ratio combiné.
2. L'activité technique est-elle bénéficiaire ? Et l'ensemble ?
3. De combien la sinistralité doit-elle baisser pour revenir à l'équilibre technique ?

<details><summary>Voir le corrigé</summary>

**1.** Sinistralité : **76 %** ; frais : **27 %** ; ratio combiné : **103 %**.

**2.** Perte technique : 90 000 000 − 68 400 000 − 24 300 000 = **−2 700 000 DH**. Avec les placements, le résultat est de **+2 300 000 DH**. La compagnie dépend de ses revenus financiers.

**3.** Il faut une sinistralité de 73 %, soit **3 points** de moins, donc 2 700 000 DH de charge en moins.

</details>

### Exercice 5 — Critiquer une base et une validation

Une banque de Tanger veut prévoir le défaut de ses clients. Elle a 8 000 crédits accordés entre 2020 et 2025. Le stagiaire supprime les 900 clients sans revenu déclaré, tire au hasard 70 % des lignes pour l'apprentissage, et obtient 2 % d'erreur sur l'apprentissage et 11 % sur le test.

1. Quel est le problème de la suppression des 900 lignes ?
2. Quel biais touche la base entière ?
3. Que penser du tirage au hasard et des deux erreurs ?

<details><summary>Voir le corrigé</summary>

**1.** L'absence de revenu n'est sans doute pas due au hasard : ces clients peuvent être plus risqués. Il vaut mieux créer une modalité « revenu inconnu » et mesurer son taux de défaut.

**2.** Un **biais de sélection** : on n'observe que les crédits accordés. Le modèle ignore le comportement des dossiers refusés, alors qu'il devra juger tous les demandeurs.

**3.** Mieux vaut un test **dans le temps** (2025), car le modèle servira à prévoir l'avenir. L'écart entre 2 % et 11 % montre un **surapprentissage** : il faut simplifier le modèle.

</details>

### Exercice 6 — Sujet d'examen : la révision d'un portefeuille automobile

Une compagnie de Fès présente ces données. Les sinistres supérieurs à 100 000 DH sont écrêtés.

| Âge du conducteur | Exposition | Sinistres | Charge totale (DH) | dont excédent au-delà de 100 000 DH |
|---|---|---|---|---|
| Moins de 25 ans | 1 000 | 160 | 2 100 000 | 500 000 |
| 25 ans et plus | 9 000 | 720 | 7 500 000 | 300 000 |

1. Calculez la prime pure de chaque classe avec la charge totale.
2. Refaites le calcul avec la charge écrêtée et l'excédent réparti sur tout le portefeuille.
3. Expliquez l'intérêt de l'écrêtement.
4. Frais et marge : 28 % de la prime commerciale. Donnez les deux primes commerciales issues de la question 2.
5. La direction veut utiliser aussi les antécédents médicaux. Que répondez-vous ?

<details><summary>Voir le corrigé</summary>

**1.** Moins de 25 ans : 2 100 000 / 1 000 = **2 100 DH**. 25 ans et plus : 7 500 000 / 9 000 = **833,33 DH**.

**2.** Charge écrêtée : 1 600 000 et 7 200 000 DH, soit 1 600 et 800 DH par année. Excédent : 800 000 / 10 000 = 80 DH pour tous. Primes pures : **1 680 DH** et **880 DH**. Contrôle : 1 680 × 1 000 + 880 × 9 000 = 9 600 000 DH, la charge totale.

**3.** Un très gros sinistre est rare et dû en partie au hasard. Sans écrêtement, il pèse sur une petite classe : ici, les jeunes paieraient 420 DH de plus. Le coût total reste financé, mais il est mutualisé.

**4.** 1 680 / 0,72 = **2 333,33 DH** ; 880 / 0,72 = **1 222,22 DH**.

**5.** Ce sont des **données sensibles**, protégées par la loi 09-08. Leur usage doit être justifié par la finalité, proportionné et soumis aux formalités de la CNDP. Pour une assurance automobile, l'intérêt est faible et le risque juridique élevé : il faut y renoncer, ou consulter la CNDP avant toute collecte.

</details>
`,
    qcm: [
      { q: "L'exposition d'un contrat souscrit le 1er juillet et observé jusqu'au 31 décembre est d'environ :", choix: ["0,5", "1", "6", "0,25"], bonne: 0, explication: "Six mois en risque, soit une demi-année." },
      { q: "La fréquence des sinistres se calcule en divisant leur nombre par :", choix: ["Le nombre de contrats signés", "La charge totale", "Les primes acquises", "L'exposition"], bonne: 3, explication: "L'exposition tient compte de la durée de présence." },
      { q: "La prime pure est égale à :", choix: ["Fréquence divisée par coût moyen", "Prime commerciale plus frais", "Fréquence multipliée par coût moyen", "Charge multipliée par exposition"], bonne: 2, explication: "C'est aussi la charge divisée par l'exposition." },
      { q: "Fréquence de 8 % et coût moyen de 10 000 DH. La prime pure est de :", choix: ["8 000 DH", "800 DH", "1 250 DH", "80 DH"], bonne: 1, explication: "0,08 fois 10 000." },
      { q: "Un ratio combiné de 105 % signifie que :", choix: ["L'activité technique est déficitaire", "La compagnie gagne 5 %", "Les frais sont de 5 %", "Les placements sont en perte"], bonne: 0, explication: "Sinistres et frais dépassent les primes avant les produits financiers." },
      { q: "Prime pure de 700 DH, frais et marge de 30 % de la prime commerciale. Celle-ci vaut :", choix: ["910 DH", "730 DH", "490 DH", "1 000 DH"], bonne: 3, explication: "700 divisé par 0,70." },
      { q: "Écrêter un sinistre consiste à :", choix: ["Le supprimer de la base", "Le compter deux fois", "Le limiter à un seuil et mutualiser l'excédent", "Le transformer en prime"], bonne: 2, explication: "Le coût total reste financé par l'ensemble du portefeuille." },
      { q: "Une base qui ne contient que les crédits acceptés souffre :", choix: ["D'un surapprentissage", "D'un biais de sélection", "D'un doublon", "D'une erreur d'arrondi"], bonne: 1, explication: "Les dossiers refusés ne sont pas observés." },
      { q: "Un modèle très bon à l'apprentissage et mauvais au test présente :", choix: ["Un surapprentissage", "Un biais de sélection", "Une exposition trop faible", "Une prime pure négative"], bonne: 0, explication: "Il a appris le hasard de ses données d'origine." },
      { q: "Pour une série de cours de bourse, l'échantillon de test doit être :", choix: ["Tiré au hasard", "La période la plus ancienne", "Identique à l'apprentissage", "La période la plus récente"], bonne: 3, explication: "On respecte l'ordre du temps." },
      { q: "Quelle autorité marocaine contrôle la protection des données personnelles ?", choix: ["L'AMMC", "Le HCP", "La CNDP", "La CNSS"], bonne: 2, explication: "Elle veille à l'application de la loi 09-08." },
      { q: "Quelle donnée est sensible au sens de la protection des données ?", choix: ["La puissance du véhicule", "L'état de santé", "Le code postal", "La date de souscription"], bonne: 1, explication: "Les données de santé bénéficient d'une protection renforcée." },
      { q: "La prime pure d'ensemble de deux segments se calcule :", choix: ["En pondérant par l'exposition", "Par moyenne simple", "En gardant la plus élevée", "En pondérant par le coût moyen"], bonne: 0, explication: "Sinon, un petit segment pèserait autant qu'un grand." },
    ],
  },
  2: {
    titre: "Modéliser la fréquence et le coût des sinistres",
    description: "Lois de fréquence et de coût en assurance : Poisson, binomiale négative, surdispersion, gamma, lognormale, Pareto, test du khi-deux, calculs en DH.",
    resume: md`
## L'essentiel — Fréquence et coût

- **Modèle collectif** : $S = X_1 + \dots + X_N$ ; on modélise à part le nombre et le montant.
- **Poisson** : événements rares et indépendants ; moyenne = variance = $\lambda$.
- **Surdispersion** : variance > moyenne, signe d'assurés hétérogènes.
- **Binomiale négative** : $p = m/v$ et $r = m^2/(v-m)$.
- **Khi-deux** : somme des $(O-T)^2/T$ ; degrés de liberté = classes − 1 − paramètres estimés.
- **Gamma** : coûts courants ; $\alpha = m^2/v$, $\beta = v/m$.
- **Lognormale** : moyenne $e^{\mu+\sigma^2/2}$, médiane $e^{\mu}$.
- **Pareto** : gros sinistres ; $P(X>x) = (x_0/x)^a$ ; moyenne infinie si $a \leq 1$.
- **Charge** : $E(S) = E(N)E(X)$ ; $V(S) = E(N)V(X) + V(N)E(X)^2$.
- **Mutualisation** : l'écart-type relatif diminue comme $1/\sqrt{n}$.
`,
    exercices: md`
### Exercice 2 — Des probabilités de Poisson

Le nombre annuel de sinistres d'un taxi de Casablanca suit une loi de Poisson de paramètre 0,5.

1. Calculez la probabilité de n'avoir aucun sinistre, puis exactement un.
2. Calculez la probabilité d'en avoir au moins deux.
3. Même question 1 pour un contrat de six mois.

<details><summary>Voir le corrigé</summary>

**1.** $P(0) = e^{-0{,}5} = 0{,}6065$ ; $P(1) = 0{,}5 \times 0{,}6065 = 0{,}3033$.

**2.** $1 - 0{,}6065 - 0{,}3033 = 0{,}0902$, soit environ **9 %**.

**3.** Le paramètre devient 0,25 : $P(0) = e^{-0{,}25} = 0{,}7788$ et $P(1) = 0{,}25 \times 0{,}7788 = 0{,}1947$.

</details>

### Exercice 3 — Ajuster une loi gamma

Des sinistres bris de glace ont un coût moyen de 2 400 DH et un écart-type de 1 200 DH.

1. Estimez $\alpha$ et $\beta$ par les moments.
2. Le prix des pièces augmente de 10 %. Que deviennent la moyenne, l'écart-type et les deux paramètres ?

<details><summary>Voir le corrigé</summary>

**1.** Variance : $1\,440\,000$. $\alpha = 2\,400^2 / 1\,440\,000 = 4$ ; $\beta = 1\,440\,000 / 2\,400 = 600$. Contrôle : $4 \times 600 = 2\,400$.

**2.** Chaque montant est multiplié par 1,1 : moyenne 2 640 DH, écart-type 1 320 DH. $\alpha$ reste égal à **4**, car le rapport moyenne sur écart-type ne change pas ; $\beta$ passe à **660**. L'inflation déplace l'échelle, pas la forme.

</details>

### Exercice 4 — Une lognormale

Le logarithme du coût d'un dégât des eaux suit une loi normale de moyenne 8,5 et d'écart-type 0,8.

1. Calculez la médiane et la moyenne du coût.
2. Pourquoi la moyenne est-elle plus grande ?
3. Quelle est la probabilité qu'un sinistre dépasse 20 000 DH ? On donne $\ln(20\,000) = 9{,}903$ et $\Phi(1{,}75) = 0{,}960$.

<details><summary>Voir le corrigé</summary>

**1.** Médiane : $e^{8{,}5} = 4\,915$ DH. Moyenne : $e^{8{,}5 + 0{,}32} = e^{8{,}82} = 6\,768$ DH.

**2.** La loi est asymétrique : quelques sinistres très coûteux tirent la moyenne vers le haut, sans déplacer la médiane.

**3.** $z = (9{,}903 - 8{,}5)/0{,}8 = 1{,}75$. Probabilité : $1 - 0{,}960 = 0{,}040$, soit **4 %**.

</details>

### Exercice 5 — La charge d'un portefeuille

Une mutuelle de Kénitra assure 2 500 contrats indépendants. Pour chacun, $\lambda = 0{,}2$ (Poisson), le coût moyen est de 3 000 DH et l'écart-type de 4 000 DH.

1. Calculez la moyenne et l'écart-type de la charge par contrat.
2. Passez au portefeuille.
3. Quelle charge n'est dépassée qu'avec une probabilité de 5 % ? (quantile 1,645)
4. Quel chargement de sécurité par contrat en résulte ?

<details><summary>Voir le corrigé</summary>

**1.** $E = 0{,}2 \times 3\,000 = 600$ DH. $V = 0{,}2 \times (16\,000\,000 + 9\,000\,000) = 5\,000\,000$, écart-type **2 236,07 DH**.

**2.** Moyenne : 1 500 000 DH. Écart-type : $2\,236{,}07 \times 50 = 111\,803$ DH.

**3.** $1\,500\,000 + 1{,}645 \times 111\,803 = 1\,683\,916$ DH.

**4.** $183\,916 / 2\,500 \approx 73{,}57$ DH par contrat, soit 12,3 % de la prime pure.

</details>

### Exercice 6 — Sujet d'examen : les gros sinistres et la réassurance

Une compagnie marocaine enregistre en moyenne 8 sinistres corporels par an au-delà de 200 000 DH. Leur montant suit une loi de Pareto de seuil $x_0 = 200\,000$ et de paramètre $a = 2$. Le nombre annuel suit une loi de Poisson.

1. Calculez le coût moyen d'un gros sinistre et la charge annuelle attendue.
2. Quelle est la probabilité qu'un gros sinistre dépasse 1 000 000 DH ? Combien en attend-on par an ?
3. Quelle est la probabilité d'en avoir au moins un dans l'année ? ($e^{-0{,}32} = 0{,}726$)
4. Un réassureur prend en charge la partie au-delà de 1 000 000 DH. Avec Pareto, l'excédent moyen d'un sinistre qui dépasse $d$ est $d/(a-1)$. Calculez la prime pure de réassurance.
5. La variance de cette loi est infinie quand $a = 2$. Quelle conséquence pratique ?

<details><summary>Voir le corrigé</summary>

**1.** $E(X) = 2 \times 200\,000 / 1 = 400\,000$ DH. Charge attendue : $8 \times 400\,000 = 3\,200\,000$ DH.

**2.** $(200\,000 / 1\,000\,000)^2 = 0{,}04$, soit 4 %. Nombre attendu : $8 \times 0{,}04 = 0{,}32$ par an, environ un tous les trois ans.

**3.** $1 - 0{,}726 = 0{,}274$, soit **27,4 %**.

**4.** Excédent moyen : $1\,000\,000 / 1 = 1\,000\,000$ DH. Prime pure : $0{,}32 \times 1\,000\,000 = 320\,000$ DH par an, soit 10 % de la charge des gros sinistres.

**5.** L'approximation normale et les marges fondées sur l'écart-type ne sont plus fiables. La mutualisation fonctionne mal : un seul sinistre peut dominer l'année. D'où l'intérêt d'un **plafond** et de la réassurance en excédent.

</details>
`,
    qcm: [
      { q: "Pour une loi de Poisson, la variance est égale à :", choix: ["Le carré de la moyenne", "La moyenne", "La racine de la moyenne", "Zéro"], bonne: 1, explication: "C'est la propriété qui permet de détecter la surdispersion." },
      { q: "Il y a surdispersion lorsque :", choix: ["La variance dépasse la moyenne", "La moyenne dépasse la variance", "Il n'y a aucun sinistre", "La loi est normale"], bonne: 0, explication: "Les assurés sont hétérogènes." },
      { q: "Quelle loi remplace Poisson en cas de surdispersion ?", choix: ["La loi normale", "La loi uniforme", "La loi de Pareto", "La binomiale négative"], bonne: 3, explication: "C'est un mélange de lois de Poisson." },
      { q: "Un contrat de trois mois, avec une fréquence annuelle de 0,4, a un nombre moyen de sinistres de :", choix: ["0,4", "1,2", "0,1", "1,6"], bonne: 2, explication: "0,4 fois 0,25." },
      { q: "Cinq classes, deux paramètres estimés. Le khi-deux a :", choix: ["3 degrés de liberté", "2 degrés de liberté", "4 degrés de liberté", "5 degrés de liberté"], bonne: 1, explication: "5 moins 1 moins 2." },
      { q: "Pourquoi la loi normale convient-elle mal aux coûts de sinistres ?", choix: ["Les coûts sont positifs et asymétriques", "Les coûts sont toujours entiers", "Elle a trop de paramètres", "Elle interdit les grandes valeurs positives"], bonne: 0, explication: "Elle autoriserait des montants négatifs et sous-estimerait les gros sinistres." },
      { q: "Quelle loi décrit les très gros sinistres ?", choix: ["Bernoulli", "Uniforme", "Binomiale", "Pareto"], bonne: 3, explication: "Sa queue est épaisse." },
      { q: "Moyenne de 6 000 et variance de 12 000 000. Le paramètre alpha de la gamma vaut :", choix: ["2 000", "0,5", "3", "6"], bonne: 2, explication: "36 000 000 divisé par 12 000 000." },
      { q: "La médiane d'une lognormale est :", choix: ["Exponentielle de mu plus sigma carré sur deux", "Exponentielle de mu", "Égale à la moyenne", "Égale à sigma"], bonne: 1, explication: "La moyenne est plus grande que la médiane." },
      { q: "Fréquence de 0,05 et coût moyen de 20 000 DH. La charge moyenne par contrat est de :", choix: ["1 000 DH", "100 DH", "4 000 DH", "10 000 DH"], bonne: 0, explication: "Produit de la fréquence et du coût moyen." },
      { q: "Quand le nombre de contrats indépendants est multiplié par 4, l'écart-type de la charge totale est multiplié par :", choix: ["4", "16", "1", "2"], bonne: 3, explication: "Les variances s'additionnent : racine de 4." },
      { q: "Un test du khi-deux inférieur au seuil permet de dire que :", choix: ["La loi est prouvée", "Les données sont fausses", "La loi n'est pas rejetée", "La loi est rejetée"], bonne: 2, explication: "Les données ne contredisent pas la loi, sans la démontrer." },
      { q: "Dans le modèle collectif, la variance de la charge dépend :", choix: ["De la seule variance du coût", "De la variance du nombre et de celle du coût", "De la seule moyenne du nombre", "Du nombre de garanties"], bonne: 1, explication: "Les deux hasards se combinent." },
    ],
  },
  3: {
    titre: "La tarification en assurance : GLM et crédibilité",
    description: "Tarification en assurance : variables, GLM de Poisson à lien logarithmique, relativités, offset, crédibilité de Bühlmann et bonus-malus, calculs en DH.",
    resume: md`
## L'essentiel — Tarification

- **Antisélection** : un prix unique fait fuir les bons risques.
- **Modèle multiplicatif** : base × relativités ; bien moins de paramètres qu'un tableau croisé.
- **GLM** : loi (Poisson, gamma, binomiale) + fonction de **lien** + combinaison linéaire.
- **Lien logarithme** : relativité = $e^{\beta}$, « toutes choses égales par ailleurs ».
- **Offset** $\ln(e)$ : exposition, coefficient fixé à 1.
- **Coût** : GLM gamma sur les seuls contrats sinistrés.
- **Significatif** si $\lvert z \rvert > 1{,}96$ ; modèles emboîtés comparés par la **déviance**, sinon par l'**AIC**.
- **Crédibilité** : $Z = n/(n+k)$, avec $k$ = variance interne / variance entre assurés.
- **Bonus-malus** : chaîne de Markov ; la prime de base se divise par le coefficient moyen.
- **Contrôle** : les primes pures doivent redonner la charge totale.
`,
    exercices: md`
### Exercice 2 — Trouver les relativités

| | Usage privé | Usage professionnel |
|---|---|---|
| **Rabat** | 4 000 années, 240 sinistres | 1 000 années, 90 sinistres |
| **Oujda** | 2 000 années, 96 sinistres | 500 années, 36 sinistres |

1. Calculez les quatre fréquences.
2. Prenez Rabat, usage privé, comme référence et calculez les relativités.
3. Le modèle multiplicatif est-il exact ?

<details><summary>Voir le corrigé</summary>

**1.** Rabat privé 6 % ; Rabat professionnel 9 % ; Oujda privé 4,8 % ; Oujda professionnel 7,2 %.

**2.** Professionnel : 9 / 6 = **1,5**. Oujda : 4,8 / 6 = **0,8**.

**3.** Oujda professionnel prévu : $6\ \% \times 0{,}8 \times 1{,}5 = 7{,}2\ \%$. C'est la valeur observée : le modèle est exact.

</details>

### Exercice 3 — Coefficients et intervalles

Un coefficient vaut 0,30 avec une erreur type de 0,12. On donne $e^{0{,}30} = 1{,}350$, $e^{0{,}065} = 1{,}067$ et $e^{0{,}535} = 1{,}708$.

1. L'effet est-il significatif ?
2. Donnez la relativité et son intervalle de confiance à 95 %.
3. Que conclure si l'intervalle contenait 1 ?

<details><summary>Voir le corrigé</summary>

**1.** $z = 0{,}30/0{,}12 = 2{,}5 > 1{,}96$ : oui.

**2.** Relativité 1,35. Sur $\beta$ : $0{,}30 \pm 0{,}235$, soit de 0,065 à 0,535. Sur la relativité : de **1,07 à 1,71**. L'intervalle n'est pas symétrique autour de 1,35, ce qui est normal avec une exponentielle.

**3.** La relativité 1 signifie « aucun effet » : la variable ne serait pas significative.

</details>

### Exercice 4 — Choisir entre trois modèles

| Modèle | Paramètres | Déviance | AIC |
|---|---|---|---|
| A : zone | 4 | 1 260,0 | 2 410 |
| B : zone + âge | 7 | 1 231,5 | 2 387 |
| C : zone + âge + couleur | 11 | 1 228,0 | 2 392 |

Seuils du khi-deux à 5 % : 7,81 pour 3 degrés de liberté, 9,49 pour 4.

1. Faut-il ajouter l'âge ? La couleur ?
2. L'AIC confirme-t-il ?

<details><summary>Voir le corrigé</summary>

**1.** De A à B : baisse de 28,5 pour 3 paramètres, supérieure à 7,81 : **oui**. De B à C : baisse de 3,5 pour 4 paramètres, inférieure à 9,49 : **non**.

**2.** Oui : le plus petit AIC est celui de **B**. La couleur améliore un peu l'ajustement, mais pas assez pour justifier quatre paramètres de plus.

</details>

### Exercice 5 — La crédibilité de trois flottes

Coût annuel par véhicule (DH) de trois flottes de Tanger pendant quatre ans :

| Flotte | An 1 | An 2 | An 3 | An 4 |
|---|---|---|---|---|
| A | 400 | 900 | 700 | 800 |
| B | 1 200 | 600 | 900 | 1 300 |
| C | 900 | 1 500 | 1 100 | 1 700 |

On estime la variance interne $s^2$ par la moyenne des variances corrigées, et la variance entre flottes par $a = \text{variance corrigée des moyennes} - s^2/n$.

1. Calculez les moyennes et les variances corrigées.
2. Calculez $s^2$, $a$, $k$ et $Z$.
3. Donnez la prime de chaque flotte.

<details><summary>Voir le corrigé</summary>

**1.** Moyennes : A 700, B 1 000, C 1 300 ; moyenne générale 1 000. Variances corrigées (division par 3) : A $140\,000/3 = 46\,667$ ; B $300\,000/3 = 100\,000$ ; C $400\,000/3 = 133\,333$.

**2.** $s^2 = 280\,000/3 = 93\,333$. Variance des moyennes : $(300^2 + 0 + 300^2)/2 = 90\,000$. $a = 90\,000 - 93\,333/4 = 66\,667$. $k = 93\,333/66\,667 = 1{,}4$. $Z = 4/5{,}4 = 0{,}741$.

**3.** A : $1\,000 - 0{,}741 \times 300 = 778$ DH. B : **1 000 DH**. C : $1\,000 + 0{,}741 \times 300 = 1\,222$ DH. La moyenne des primes reste 1 000 DH : la crédibilité redistribue sans changer le total.

</details>

### Exercice 6 — Sujet d'examen : un prix complet

Une compagnie de Rabat dispose de deux GLM à lien logarithme. *Fréquence* : base 6 % ; jeune conducteur 1,7 ; Casablanca 1,4. *Coût* : base 8 000 DH ; véhicule de plus de 200 000 DH 1,5 ; Casablanca 1,1. Un bonus-malus à trois classes (80 %, 100 %, 150 %) fonctionne comme dans le cours.

1. Calculez la prime pure d'un jeune conducteur de Casablanca au volant d'un véhicule de 250 000 DH.
2. Comparez avec la référence.
3. La probabilité annuelle de sinistre du portefeuille est de 20 %. Calculez le coefficient moyen à long terme.
4. De combien faut-il majorer la prime de base ?
5. Un dirigeant propose d'abandonner la segmentation « par solidarité ». Quel risque court la compagnie ?

<details><summary>Voir le corrigé</summary>

**1.** Fréquence : $0{,}06 \times 1{,}7 \times 1{,}4 = 0{,}1428$. Coût : $8\,000 \times 1{,}5 \times 1{,}1 = 13\,200$ DH. Prime pure : **1 884,96 DH**.

**2.** Référence : $0{,}06 \times 8\,000 = 480$ DH. Le rapport est de **3,93**. L'effet Casablanca joue deux fois, sur la fréquence et sur le coût : $1{,}4 \times 1{,}1 = 1{,}54$.

**3.** À 150 % : 20 %. À 100 % : $0{,}8 \times 0{,}2 = 16\ \%$. À 80 % : 64 %. Coefficient : $0{,}64 \times 0{,}8 + 0{,}16 + 0{,}20 \times 1{,}5 = 0{,}972$.

**4.** $1 / 0{,}972 = 1{,}029$ : il faut majorer de **2,9 %**.

**5.** L'**antisélection** : un concurrent attirera les bons risques avec un prix plus bas. La compagnie gardera les plus coûteux et devra augmenter ses prix, ce qui fera partir d'autres clients. Un prix uniforme ne tient que s'il est imposé à tous les assureurs.

</details>
`,
    qcm: [
      { q: "L'antisélection se produit lorsque :", choix: ["L'assureur refuse tous les clients", "Les primes sont trop segmentées", "Un prix unique fait partir les bons risques", "Les sinistres sont écrêtés"], bonne: 2, explication: "Il ne reste alors que les risques les plus coûteux." },
      { q: "Dans un GLM à lien logarithme, la relativité est :", choix: ["Le coefficient lui-même", "L'exponentielle du coefficient", "Le carré du coefficient", "L'inverse du coefficient"], bonne: 1, explication: "Les effets deviennent multiplicatifs." },
      { q: "Quelle loi utilise-t-on le plus souvent pour le nombre de sinistres ?", choix: ["Poisson", "Normale", "Uniforme", "Student"], bonne: 0, explication: "Avec un lien logarithme et un offset d'exposition." },
      { q: "Quelle loi utilise-t-on couramment pour le coût moyen ?", choix: ["Poisson", "Bernoulli", "Géométrique", "Gamma"], bonne: 3, explication: "Variable positive et asymétrique." },
      { q: "Le coefficient de l'offset est :", choix: ["Estimé par le modèle", "Fixé à 0", "Fixé à 1", "Égal à la fréquence"], bonne: 2, explication: "L'exposition agit proportionnellement." },
      { q: "Base 5 %, relativités 1,2 et 1,5. La fréquence prévue est de :", choix: ["7,7 %", "9 %", "13,5 %", "5,85 %"], bonne: 1, explication: "5 % fois 1,2 fois 1,5." },
      { q: "Un coefficient de 0,50 et une erreur type de 0,20 donnent un z de :", choix: ["2,5", "0,1", "0,4", "0,7"], bonne: 0, explication: "Supérieur à 1,96, donc significatif." },
      { q: "On compare deux modèles emboîtés avec :", choix: ["Le nombre de clients", "La moyenne des primes", "Le coefficient de corrélation", "La baisse de déviance"], bonne: 3, explication: "Elle suit approximativement un khi-deux." },
      { q: "Entre plusieurs modèles, on préfère l'AIC :", choix: ["Le plus grand", "Égal à zéro", "Le plus petit", "Égal au nombre de paramètres"], bonne: 2, explication: "Il pénalise les paramètres inutiles." },
      { q: "Dans la formule de Bühlmann, Z augmente quand :", choix: ["La variance interne augmente", "Le nombre d'années observées augmente", "Les assurés se ressemblent davantage", "La moyenne générale baisse"], bonne: 1, explication: "Z est égal à n divisé par n plus k." },
      { q: "Avec 6 années d'observation et k égal à 2, Z vaut :", choix: ["0,75", "0,25", "3", "0,33"], bonne: 0, explication: "6 divisé par 8." },
      { q: "Z = 0,4, expérience 1 500 DH, moyenne 1 000 DH. La prime est de :", choix: ["1 300 DH", "1 250 DH", "600 DH", "1 200 DH"], bonne: 3, explication: "0,4 fois 1 500 plus 0,6 fois 1 000." },
      { q: "Le coefficient moyen d'un bonus-malus est de 0,90. Pour encaisser 900 DH, la base doit être de :", choix: ["810 DH", "900 DH", "1 000 DH", "990 DH"], bonne: 2, explication: "900 divisé par 0,90." },
    ],
  },
  4: {
    titre: "Chain Ladder et le provisionnement des sinistres",
    description: "Provisionner les sinistres : triangle de liquidation, méthode Chain Ladder pas à pas, Bornhuetter-Ferguson, incertitude de Mack, calculs en DH.",
    resume: md`
## L'essentiel — Le provisionnement

- **Provision pour sinistres à payer** : coût restant des sinistres déjà survenus, déclarés ou non (**IBNR**).
- **Triangle** : lignes = année de survenance, colonnes = développement ; toujours en **cumulé**.
- **Facteur** : rapport des sommes de deux colonnes, sur les lignes où les deux valeurs sont connues.
- **Charge ultime** = dernière valeur connue × produit des facteurs restants.
- **Provision** = charge ultime − déjà payé.
- **Part payée** = inverse du produit des facteurs.
- **Bornhuetter-Ferguson** = primes × sinistralité attendue × (1 − part payée) ; utile pour les années récentes.
- **Mack** : erreur type de la provision, à partir de la dispersion des facteurs.
- **Limites** : accélération des paiements, réforme, inflation, sinistre exceptionnel.
- **Boni ou mali** : contrôle de la provision un an plus tard.
`,
    exercices: md`
### Exercice 2 — De l'annuel au cumulé

Paiements **annuels** en milliers de DH :

| Survenance | 0 | 1 | 2 |
|---|---|---|---|
| 2023 | 1 000 | 500 | 150 |
| 2024 | 1 200 | 600 | |
| 2025 | 1 400 | | |

1. Construisez le triangle cumulé.
2. Calculez les facteurs et la provision.

<details><summary>Voir le corrigé</summary>

**1.** 2023 : 1 000, 1 500, 1 650. 2024 : 1 200, 1 800. 2025 : 1 400.

**2.** $f_0 = 3\,300 / 2\,200 = 1{,}5$ ; $f_1 = 1\,650 / 1\,500 = 1{,}1$.
- 2024 : $1\,800 \times 1{,}1 = 1\,980$, provision **180**.
- 2025 : $1\,400 \times 1{,}65 = 2\,310$, provision **910**.

Total : **1 090** milliers de DH.

</details>

### Exercice 3 — Lire une cadence

Une branche a pour facteurs 2,0, 1,25 et 1,0 ensuite.

1. Calculez la part payée à la fin de chaque année de développement.
2. L'année 2025 a payé 3 600 000 DH. Calculez la charge ultime et la provision.
3. Une autre branche a déjà payé 90 % à la fin de l'année 0. Laquelle est la plus difficile à provisionner ?

<details><summary>Voir le corrigé</summary>

**1.** Année 0 : $1/2{,}5 = 40\ \%$. Année 1 : $1/1{,}25 = 80\ \%$. Année 2 : 100 %.

**2.** Charge ultime : $3\,600\,000 \times 2{,}5 = 9\,000\,000$ DH. Provision : **5 400 000 DH**.

**3.** La première : 60 % du coût reste inconnu et une petite erreur sur la diagonale est multipliée par 2,5. C'est typique d'une branche à déroulement **long**.

</details>

### Exercice 4 — Comparer deux méthodes

Survenance 2025 : 5 200 milliers de DH payés, produit des facteurs 1,683, primes acquises 12 000. Un incendie important a été réglé très vite en 2025 pour 800.

1. Calculez la provision Chain Ladder avec, puis sans ce sinistre.
2. Calculez la provision de Bornhuetter-Ferguson pour une sinistralité attendue de 70 %.
3. Que constatez-vous ?

<details><summary>Voir le corrigé</summary>

**1.** Avec : $5\,200 \times 0{,}683 = 3\,551{,}6$. Sans : $4\,400 \times 0{,}683 = 3\,005{,}2$. Le sinistre étant déjà réglé, il ne demande aucune provision.

**2.** $12\,000 \times 0{,}70 \times (1 - 1/1{,}683) = 8\,400 \times 0{,}4058 = 3\,408{,}9$.

**3.** Un seul sinistre fait varier Chain Ladder de 546 milliers de DH. Bornhuetter-Ferguson ne bouge pas, car elle ne dépend pas de la diagonale. Il faut isoler ce sinistre avant tout calcul.

</details>

### Exercice 5 — Provision, marge et contrôle

Une compagnie a une provision de 40 000 000 DH, avec une erreur type de 3 200 000 DH. Un an plus tard, elle a payé 18 000 000 DH sur ces sinistres et estime qu'il reste 25 000 000 DH à payer.

1. Quel montant couvre 95 % des cas (quantile 1,645) ?
2. Calculez le boni ou le mali.
3. L'écart est-il compatible avec l'incertitude annoncée ?

<details><summary>Voir le corrigé</summary>

**1.** $40\,000\,000 + 1{,}645 \times 3\,200\,000 = 45\,264\,000$ DH.

**2.** Coût réestimé : 43 000 000 DH. La provision était insuffisante : **mali de 3 000 000 DH**.

**3.** Oui : $3\,000\,000 / 3\,200\,000 = 0{,}94$ erreur type. Un seul mali de cette taille est normal. Trois ou quatre malis successifs montreraient une méthode biaisée.

</details>

### Exercice 6 — Sujet d'examen : une diagonale suspecte

Paiements cumulés en milliers de DH d'une compagnie de Casablanca :

| Survenance | 0 | 1 | 2 | 3 |
|---|---|---|---|---|
| 2022 | 5 000 | 8 000 | 9 000 | 9 180 |
| 2023 | 5 500 | 8 500 | 9 480 | |
| 2024 | 6 000 | 9 900 | | |
| 2025 | 9 000 | | | |

En 2025, la compagnie a mis en service une plateforme de règlement rapide. Primes acquises 2025 : 20 000 ; sinistralité attendue : 70 %.

1. Calculez les facteurs et la provision Chain Ladder.
2. Calculez la provision 2025 par Bornhuetter-Ferguson.
3. Comparez les charges ultimes 2025 des deux méthodes avec les primes.
4. Quelle provision totale recommandez-vous ? Justifiez.

<details><summary>Voir le corrigé</summary>

**1.** $f_0 = 26\,400 / 16\,500 = 1{,}6$ ; $f_1 = 18\,480 / 16\,500 = 1{,}12$ ; $f_2 = 9\,180 / 9\,000 = 1{,}02$.

| Survenance | Charge ultime | Provision |
|---|---|---|
| 2023 | 9 669,6 | 189,6 |
| 2024 | 11 309,8 | 1 409,8 |
| 2025 | 16 450,6 | 7 450,6 |
| **Total** | | **9 049,9** |

**2.** Produit des facteurs : 1,82784 ; part payée : 54,7 %. Charge a priori : 14 000. Provision : $14\,000 \times 0{,}4529 = 6\,340{,}7$.

**3.** Chain Ladder : 16 450,6, soit 82 % des primes. Bornhuetter-Ferguson : $9\,000 + 6\,340{,}7 = 15\,340{,}7$, soit 77 %. Les deux dépassent les 70 % attendus, parce que les paiements de l'année 0 sont exceptionnellement élevés.

**4.** La plateforme a **accéléré** les règlements : les 9 000 déjà payés contiennent des sommes qui l'auraient été en 2026. Chain Ladder les multiplie à tort. On retient Chain Ladder pour 2023 et 2024 et Bornhuetter-Ferguson pour 2025 : $189{,}6 + 1\,409{,}8 + 6\,340{,}7 = 7\,940{,}1$ milliers de DH. Même ce chiffre est prudent, car la part payée réelle est sans doute supérieure à 54,7 %. Il faut suivre les paiements de 2026 avant de modifier la cadence.

</details>
`,
    qcm: [
      { q: "Les IBNR sont des sinistres :", choix: ["Déclarés puis refusés", "Payés deux fois", "Prévus pour l'année suivante", "Survenus mais non encore déclarés"], bonne: 3, explication: "Ils appartiennent à l'exercice, même si l'assureur ne les connaît pas." },
      { q: "Dans un triangle de liquidation, les lignes représentent :", choix: ["Les années de développement", "Les branches", "Les années de survenance", "Les agences"], bonne: 2, explication: "Les colonnes donnent le développement." },
      { q: "La méthode Chain Ladder s'applique à des paiements :", choix: ["Annuels", "Cumulés", "Futurs", "Actualisés obligatoirement"], bonne: 1, explication: "On additionne d'abord les paiements annuels." },
      { q: "Colonne 0 : 100, 200 et 300. Colonne 1 : 150 et 330. Le premier facteur vaut :", choix: ["1,6", "0,8", "1,58", "2,4"], bonne: 0, explication: "480 divisé par 300 : la dernière valeur de la colonne 0 est exclue." },
      { q: "La provision est égale à :", choix: ["La charge ultime", "Les paiements effectués", "Les primes moins les frais", "La charge ultime moins les paiements effectués"], bonne: 3, explication: "C'est ce qu'il reste à payer." },
      { q: "Le produit des facteurs restants vaut 1,25. La part déjà payée est de :", choix: ["25 %", "75 %", "80 %", "125 %"], bonne: 2, explication: "1 divisé par 1,25." },
      { q: "L'hypothèse centrale de Chain Ladder est :", choix: ["Une loi normale des coûts", "Un rythme de règlement identique d'une année à l'autre", "Une inflation nulle", "Des primes constantes"], bonne: 1, explication: "Le passé doit être régulier." },
      { q: "Bornhuetter-Ferguson utilise en plus du triangle :", choix: ["Les primes et une sinistralité attendue", "Le cours de bourse", "Le nombre d'agences", "L'âge des assurés"], bonne: 0, explication: "La charge a priori vient des primes." },
      { q: "Primes 10 000, sinistralité attendue 80 %, part payée 60 %. La provision vaut :", choix: ["4 800", "8 000", "4 000", "3 200"], bonne: 3, explication: "8 000 fois 40 %." },
      { q: "Une accélération des règlements conduit Chain Ladder à :", choix: ["Sous-estimer la provision", "Donner une provision nulle", "Surestimer la provision", "Ne rien changer"], bonne: 2, explication: "La diagonale gonflée est multipliée par les anciens facteurs." },
      { q: "Le modèle de Mack fournit :", choix: ["Le prix de la prime", "L'erreur type de la provision", "La fréquence des sinistres", "Le taux d'intérêt"], bonne: 1, explication: "Il mesure l'incertitude à partir du triangle." },
      { q: "Un mali signifie que la provision était :", choix: ["Insuffisante", "Excessive", "Exacte", "Interdite"], bonne: 0, explication: "Le coût réel dépasse la provision." },
      { q: "Quelle branche a le déroulement le plus long ?", choix: ["Le bris de glace", "Le vol de téléphone", "L'assistance", "La responsabilité civile corporelle"], bonne: 3, explication: "Expertises et jugements prennent des années." },
    ],
  },
  5: {
    titre: "Le score de crédit par la régression logistique",
    description: "Score de crédit : régression logistique, odds ratio, WOE et valeur d'information, matrice de confusion, courbe ROC, AUC, seuil économique, cas en DH.",
    resume: md`
## L'essentiel — Le score de crédit

- **Régression logistique** : $\ln(p/(1-p)) = z$, donc $p = 1/(1+e^{-z})$.
- **Odds ratio** $e^{\beta}$ : il multiplie la **cote**, pas la probabilité.
- Estimation par **maximum de vraisemblance**.
- **WOE** : logarithme du rapport part des bons / part des mauvais ; **IV** : pouvoir d'une variable (0,1 à 0,3 moyen).
- **Sensibilité** = défauts détectés ; **spécificité** = bons acceptés ; **précision** = vrais défauts parmi les refusés.
- Le **taux de bonnes réponses** trompe quand les défauts sont rares.
- **AUC** : probabilité de bien classer une paire ; 0,5 = hasard ; **Gini** = 2 AUC − 1.
- **Seuil rentable** : marge / (marge + perte).
- **Points** : une cote de référence et un nombre de points pour doubler la cote.
- **Limites** : biais de sélection, dérive, explication, loi 09-08.
`,
    exercices: md`
### Exercice 2 — De la probabilité à la cote

1. Calculez la cote pour $p = 10\ \%$ et $p = 50\ \%$.
2. Un client a une cote de défaut de 0,25. Quelle est sa probabilité de défaut ?
3. Son odds ratio pour un second crédit est de 2. Quelle est sa nouvelle probabilité ?

<details><summary>Voir le corrigé</summary>

**1.** $0{,}1/0{,}9 = 0{,}111$ ; $0{,}5/0{,}5 = 1$.

**2.** $p = 0{,}25/1{,}25 = 20\ \%$.

**3.** La cote devient 0,5 : $p = 0{,}5/1{,}5 = 33{,}3\ \%$. La cote a doublé, mais la probabilité n'a été multipliée que par 1,67.

</details>

### Exercice 3 — Une matrice de confusion

Sur 2 000 crédits de test, 160 ont fait défaut. Le score en a refusé 120, ainsi que 276 bons clients.

1. Construisez la matrice.
2. Calculez la sensibilité, la spécificité, la précision et le taux de bonnes réponses.
3. Comparez avec la règle « accepter tout le monde ».

<details><summary>Voir le corrigé</summary>

| | Refusé | Accepté | Total |
|---|---|---|---|
| Défaut | 120 | 40 | 160 |
| Bon | 276 | 1 564 | 1 840 |

**2.** Sensibilité : $120/160 = 75\ \%$. Spécificité : $1\,564/1\,840 = 85\ \%$. Précision : $120/396 = 30{,}3\ \%$. Bonnes réponses : $1\,684/2\,000 = 84{,}2\ \%$.

**3.** Accepter tout le monde donnerait 92 % de bonnes réponses, mais une sensibilité **nulle**. Le score est utile malgré un taux global plus faible.

</details>

### Exercice 4 — WOE et valeur d'information

Sur 10 000 clients, 500 sont en défaut. Propriétaires : 5 820 bons et 180 mauvais. Locataires : 3 680 bons et 320 mauvais. On donne $\ln(1{,}702) = 0{,}532$ et $\ln(0{,}605) = -0{,}502$.

1. Calculez la part des bons et des mauvais dans chaque classe.
2. Calculez les WOE et l'IV.
3. Interprétez.

<details><summary>Voir le corrigé</summary>

**1.** Propriétaires : $5\,820/9\,500 = 61{,}3\ \%$ des bons et $180/500 = 36\ \%$ des mauvais. Locataires : 38,7 % et 64 %.

**2.** WOE : $\ln(61{,}3/36) = 0{,}532$ ; $\ln(38{,}7/64) = -0{,}502$. IV : $0{,}2526 \times 0{,}532 + 0{,}2526 \times 0{,}502 = 0{,}261$.

**3.** Le pouvoir de la variable est **moyen à bon**. Les propriétaires sont moins risqués. On garde la variable, en vérifiant qu'elle n'est pas redondante avec le revenu.

</details>

### Exercice 5 — Calculer une AUC

Probabilités prévues : clients en défaut 0,90, 0,70 et 0,40 ; bons clients 0,60, 0,40, 0,30, 0,20 et 0,10.

1. Combien de paires faut-il comparer ?
2. Calculez l'AUC (une égalité compte pour 0,5) et le Gini.
3. Avec un seuil de 0,5, calculez la sensibilité et la spécificité.

<details><summary>Voir le corrigé</summary>

**1.** $3 \times 5 = 15$ paires.

**2.** 0,90 bat 5 bons ; 0,70 en bat 5 ; 0,40 en bat 3 et fait une égalité. Total : 13,5. AUC : $13{,}5/15 = 0{,}90$ ; Gini : **0,80**.

**3.** Défauts détectés : 2 sur 3, soit 66,7 %. Bons acceptés : 4 sur 5, soit 80 %. L'AUC est excellente : un seuil plus bas, à 0,35, détecterait les trois défauts, mais refuserait deux bons clients.

</details>

### Exercice 6 — Sujet d'examen : la politique de crédit d'une banque

Une banque de Casablanca estime : $z = -3 + 0{,}04 \times \text{endettement (\%)} + 0{,}9 \times \text{incident} - 0{,}6 \times \text{CDI}$. Un crédit moyen est de 100 000 DH ; en cas de défaut, la banque perd 60 % du montant ; un bon client rapporte 8 000 DH de marge. On donne $e^{0{,}9} = 2{,}46$, $e^{1{,}8} = 6{,}05$, $e^{-0{,}6} = 0{,}549$ et $\ln(0{,}1333) = -2{,}015$.

1. Interprétez le coefficient du CDI.
2. M. Rachidi : endettement 45 %, un incident, CDI. Calculez sa probabilité de défaut, puis celle qu'il aurait sans incident.
3. Calculez le seuil d'acceptation rentable.
4. Quel endettement maximal accepter pour un client en CDI, sans incident ?
5. Calculez le gain attendu d'un crédit accordé à M. Rachidi.
6. L'AUC est de 0,78 à l'apprentissage et de 0,64 sur l'année 2025. Que proposez-vous ?

<details><summary>Voir le corrigé</summary>

**1.** $e^{-0{,}6} = 0{,}549$ : un CDI réduit la **cote** de défaut de 45 %, à endettement et incident égaux.

**2.** $z = -3 + 1{,}8 + 0{,}9 - 0{,}6 = -0{,}9$ ; $p = 1/(1 + 2{,}46) = 28{,}9\ \%$. Sans incident : $z = -1{,}8$ ; $p = 1/7{,}05 = 14{,}2\ \%$.

**3.** Perte en cas de défaut : 60 000 DH. Seuil : $8\,000/68\,000 = 11{,}8\ \%$. M. Rachidi serait refusé dans les deux cas.

**4.** La cote maximale est $0{,}118/0{,}882 = 0{,}1333$, donc $z \leq -2{,}015$. Avec $z = -3{,}6 + 0{,}04\,x$ : $x \leq 1{,}585/0{,}04 = 39{,}6\ \%$.

**5.** $0{,}711 \times 8\,000 - 0{,}289 \times 60\,000 = 5\,688 - 17\,340 = -11\,652$ DH. Le crédit détruit de la valeur.

**6.** La baisse de l'AUC peut venir d'un **surapprentissage** ou d'une **dérive** de la clientèle. Il faut simplifier le modèle, le réestimer avec des données récentes, revoir les classes, puis le suivre chaque trimestre. En attendant, renforcer l'examen humain des dossiers proches du seuil.

</details>
`,
    qcm: [
      { q: "Pourquoi utilise-t-on la régression logistique pour le défaut ?", choix: ["Elle donne une probabilité entre 0 et 1", "Elle ne demande aucune donnée", "Elle suppose des résidus normaux", "Elle prévoit un montant"], bonne: 0, explication: "La régression linéaire peut sortir de cet intervalle." },
      { q: "Si z est égal à 0, la probabilité de défaut est de :", choix: ["0 %", "100 %", "10 %", "50 %"], bonne: 3, explication: "1 divisé par 1 plus 1." },
      { q: "Une probabilité de 20 % correspond à une cote de :", choix: ["0,20", "4", "0,25", "0,80"], bonne: 2, explication: "0,2 divisé par 0,8." },
      { q: "Un odds ratio de 1,5 signifie que :", choix: ["La probabilité augmente de 50 %", "La cote augmente de 50 %", "La cote baisse de 50 %", "La probabilité est de 1,5"], bonne: 1, explication: "Il agit sur la cote, pas sur la probabilité." },
      { q: "Un WOE négatif désigne une classe :", choix: ["Plus risquée que la moyenne", "Plus sûre que la moyenne", "Vide", "Sans information"], bonne: 0, explication: "La part des mauvais y dépasse celle des bons." },
      { q: "Une valeur d'information de 0,01 indique une variable :", choix: ["Très forte", "Moyenne", "Suspecte car trop forte", "Pratiquement inutile"], bonne: 3, explication: "Le seuil usuel d'inutilité est de 0,02." },
      { q: "La sensibilité mesure la part :", choix: ["Des bons clients acceptés", "Des refusés en vrai défaut", "Des défauts réels détectés", "Des réponses exactes"], bonne: 2, explication: "Vrais positifs sur total des défauts." },
      { q: "Il y a 5 % de défauts. Accepter tout le monde donne un taux de bonnes réponses de :", choix: ["5 %", "95 %", "50 %", "0 %"], bonne: 1, explication: "Voilà pourquoi ce taux est trompeur." },
      { q: "Une AUC de 0,5 correspond à :", choix: ["Un classement au hasard", "Un classement parfait", "Un classement inversé", "50 % de défauts"], bonne: 0, explication: "Le score ne distingue pas les bons des mauvais." },
      { q: "Une AUC de 0,80 donne un indice de Gini de :", choix: ["0,40", "0,80", "1,60", "0,60"], bonne: 3, explication: "2 fois 0,80 moins 1." },
      { q: "Marge de 5 000 DH et perte de 45 000 DH. Le seuil rentable est de :", choix: ["50 %", "11,1 %", "10 %", "90 %"], bonne: 2, explication: "5 000 divisé par 50 000." },
      { q: "Un faux négatif est :", choix: ["Un bon client refusé", "Un défaut accepté par le score", "Un bon client accepté", "Un défaut refusé"], bonne: 1, explication: "C'est l'erreur la plus coûteuse pour la banque." },
      { q: "Une variable dont l'IV dépasse 0,5 doit d'abord :", choix: ["Être vérifiée, car elle peut contenir une information postérieure", "Être acceptée sans contrôle", "Être supprimée d'office", "Être multipliée par deux"], bonne: 0, explication: "Elle est parfois connue seulement après le défaut." },
    ],
  },
  6: {
    titre: "Volatilité EWMA et GARCH, contrôle de la VaR",
    description: "Séries financières : rendements logarithmiques, grappes de volatilité, EWMA, GARCH(1,1), VaR dynamique et test de Kupiec, exemples chiffrés en DH.",
    resume: md`
## L'essentiel — Séries financières

- **Rendement logarithmique** : $\ln(P_t/P_{t-1})$ ; il s'additionne dans le temps.
- **Volatilité annuelle** = volatilité quotidienne × $\sqrt{252}$.
- **Faits stylisés** : sens imprévisible, **grappes de volatilité**, queues épaisses, asymétrie.
- **Ljung-Box** sur les carrés : détecte les grappes.
- **EWMA** : $\sigma_{t+1}^2 = \lambda\sigma_t^2 + (1-\lambda)r_t^2$, avec $\lambda = 0{,}94$ en quotidien.
- **GARCH(1,1)** : $\omega + \alpha r_t^2 + \beta\sigma_t^2$ ; persistance $\alpha + \beta < 1$.
- **Variance de long terme** : $\omega/(1-\alpha-\beta)$.
- **VaR dynamique** : $z \times \sigma_{t+1} \times$ valeur ; elle réagit aux chocs.
- **Kupiec** : on rejette si $LR > 3{,}84$ ; zones de Bâle verte (0-4), orange (5-9), rouge (10 et plus).
- Les exceptions doivent être peu nombreuses **et** indépendantes.
`,
    exercices: md`
### Exercice 2 — Calculer des rendements

Un titre passe de 500 à 550 DH, puis à 495 DH.

1. Calculez les rendements simples et leur somme.
2. Calculez les rendements logarithmiques et leur somme. On donne $\ln(1{,}1) = 0{,}0953$ et $\ln(0{,}9) = -0{,}1054$.
3. Quelle est la performance réelle ?

<details><summary>Voir le corrigé</summary>

**1.** $+10\ \%$, puis $495/550 - 1 = -10\ \%$. Somme : 0.

**2.** $0{,}0953 - 0{,}1054 = -0{,}0101$.

**3.** $495/500 - 1 = -1\ \%$. La somme des rendements simples est fausse. Celle des logarithmes est exacte : $e^{-0{,}0101} - 1 \approx -1\ \%$.

</details>

### Exercice 3 — Suivre une EWMA

La volatilité est de 1 % et $\lambda = 0{,}94$. Les rendements des deux jours suivants sont +2 % et 0 %.

1. Calculez la volatilité prévue après chaque jour.
2. Refaites le premier calcul avec $\lambda = 0{,}80$. Commentez.

<details><summary>Voir le corrigé</summary>

**1.** Après +2 % : variance 0,000118, volatilité **1,086 %**. Après 0 % : $0{,}94 \times 0{,}000118 = 0{,}00011092$, volatilité **1,053 %**.

**2.** $0{,}80 \times 0{,}0001 + 0{,}20 \times 0{,}0004 = 0{,}00016$, volatilité **1,265 %**. Un $\lambda$ plus faible réagit plus vite, mais donne une estimation plus instable.

</details>

### Exercice 4 — Lire un GARCH

$\omega = 0{,}000004$, $\alpha = 0{,}10$, $\beta = 0{,}86$. Aujourd'hui, $\sigma_t = 1{,}5\ \%$ et $r_t = -2\ \%$.

1. Calculez la persistance et la volatilité de long terme.
2. Calculez la volatilité de demain.
3. Calculez la demi-vie d'un choc. On donne $\ln(0{,}5) = -0{,}693$ et $\ln(0{,}96) = -0{,}0408$.
4. Que signifierait $\alpha + \beta = 1{,}02$ ?

<details><summary>Voir le corrigé</summary>

**1.** Persistance : 0,96. Variance : $0{,}000004/0{,}04 = 0{,}0001$, soit une volatilité de **1 %**.

**2.** $0{,}000004 + 0{,}10 \times 0{,}0004 + 0{,}86 \times 0{,}000225 = 0{,}0002375$, soit **1,54 %**.

**3.** $0{,}693/0{,}0408 = 17$ jours.

**4.** La variance n'aurait plus de niveau de long terme : elle augmenterait sans limite. Le modèle est à rejeter ; il y a souvent une rupture dans la série.

</details>

### Exercice 5 — Le contrôle d'une VaR à 95 %

Sur 250 jours, une VaR à 95 % a été dépassée 20 fois.

1. Combien d'exceptions attendait-on ?
2. Le calcul donne $LR = 4{,}04$. Concluez au seuil de 5 %.
3. Quinze des vingt exceptions ont eu lieu le même mois. Qu'en déduisez-vous ?

<details><summary>Voir le corrigé</summary>

**1.** $250 \times 5\ \% = 12{,}5$.

**2.** $4{,}04 > 3{,}84$ : on **rejette** le modèle, de peu. Le taux observé est de 8 %.

**3.** Les exceptions ne sont pas indépendantes : la VaR n'a pas suivi la hausse de la volatilité. Le modèle est trop **lent**. Une EWMA ou un GARCH corrigerait ce défaut mieux qu'une simple augmentation du niveau.

</details>

### Exercice 6 — Sujet d'examen : choisir un modèle de risque

Une société de gestion suit un portefeuille de 20 000 000 DH et compare deux modèles de VaR à 99 % sur 500 jours.

| | Modèle A : écart-type sur un an | Modèle B : GARCH(1,1) |
|---|---|---|
| Exceptions | 12 | 9 |
| LR de Kupiec | 7,11 | 2,61 |
| Exceptions dans la même quinzaine | 8 | 2 |
| Volatilité prévue pour demain | 0,9 % | 1,4 % |

1. Combien d'exceptions attend-on ?
2. Quel modèle est acceptable selon Kupiec ?
3. Commentez les dates des exceptions.
4. Calculez les deux VaR pour demain. De combien le modèle A sous-estime-t-il le risque par rapport à B ?
5. Les rendements ont un coefficient d'aplatissement de 6. Que faut-il changer dans le calcul ?
6. Rédigez une recommandation en trois phrases.

<details><summary>Voir le corrigé</summary>

**1.** $500 \times 1\ \% = 5$.

**2.** A est rejeté ($7{,}11 > 3{,}84$) ; B n'est **pas rejeté** ($2{,}61 < 3{,}84$).

**3.** Pour A, 8 exceptions sur 12 tombent dans la même quinzaine : il ne s'adapte pas aux grappes de volatilité. Pour B, elles sont dispersées.

**4.** A : $2{,}326 \times 0{,}009 \times 20\,000\,000 = 418\,680$ DH. B : $2{,}326 \times 0{,}014 \times 20\,000\,000 = 651\,280$ DH. L'écart est de **232 600 DH**, soit 36 % de moins que B.

**5.** La loi normale a un aplatissement de 3 : les queues sont ici plus **épaisses**. Le quantile 2,326 est trop faible ; on utilise une loi de Student ou les quantiles empiriques des rendements standardisés.

**6.** Le modèle B doit remplacer le modèle A, car il passe le test et suit les périodes agitées. Il faut lui associer une loi de Student pour mieux couvrir les chocs extrêmes. Le contrôle ex post sera refait chaque trimestre, avec le nombre et la date des exceptions.

</details>
`,
    qcm: [
      { q: "Quel rendement s'additionne dans le temps ?", choix: ["Le rendement simple", "Le rendement logarithmique", "Le rendement annualisé", "Le rendement du dividende"], bonne: 1, explication: "La somme des logarithmes redonne la performance totale." },
      { q: "Une volatilité quotidienne de 1 % donne une volatilité annuelle d'environ :", choix: ["15,9 %", "252 %", "1 %", "12 %"], bonne: 0, explication: "On multiplie par la racine de 252." },
      { q: "Les grappes de volatilité signifient que :", choix: ["Les prix montent toujours", "La volatilité est constante", "Les rendements sont prévisibles", "Les jours agités ont tendance à se suivre"], bonne: 3, explication: "On prévoit l'ampleur, pas le sens." },
      { q: "Pour détecter les grappes, on teste l'autocorrélation :", choix: ["Des prix", "Des volumes", "Des rendements au carré", "Des dividendes"], bonne: 2, explication: "Avec le test de Ljung-Box." },
      { q: "Dans l'EWMA, un lambda plus élevé donne une volatilité :", choix: ["Plus réactive", "Plus lisse et moins réactive", "Toujours nulle", "Toujours croissante"], bonne: 1, explication: "Le passé garde plus de poids." },
      { q: "Dans un GARCH(1,1), la persistance est égale à :", choix: ["Alpha plus bêta", "Oméga plus alpha", "Alpha fois bêta", "Bêta moins alpha"], bonne: 0, explication: "Elle doit rester inférieure à 1." },
      { q: "Oméga = 0,000003 et persistance de 0,97. La variance de long terme vaut :", choix: ["0,000003", "0,03", "0,00291", "0,0001"], bonne: 3, explication: "0,000003 divisé par 0,03." },
      { q: "Portefeuille de 1 000 000 DH, volatilité 2 %, z = 2,326. La VaR à un jour est de :", choix: ["23 260 DH", "20 000 DH", "46 520 DH", "465 200 DH"], bonne: 2, explication: "2,326 fois 2 % fois 1 000 000." },
      { q: "Une exception est un jour où :", choix: ["Le marché est fermé", "La perte dépasse la VaR", "Le gain est nul", "La volatilité baisse"], bonne: 1, explication: "On compte ces jours pour contrôler le modèle." },
      { q: "Sur 1 000 jours, une VaR à 99 % correcte est dépassée environ :", choix: ["10 fois", "1 fois", "50 fois", "100 fois"], bonne: 0, explication: "1 % de 1 000." },
      { q: "On rejette le modèle de VaR avec le test de Kupiec si LR est :", choix: ["Inférieur à 3,84", "Égal à 0", "Négatif", "Supérieur à 3,84"], bonne: 3, explication: "Khi-deux à un degré de liberté, au seuil de 5 %." },
      { q: "Dix exceptions sur 250 jours à 99 % placent le modèle dans la zone :", choix: ["Verte", "Orange", "Rouge", "Neutre"], bonne: 2, explication: "La zone rouge commence à dix exceptions." },
      { q: "Que ne mesure pas le test de Kupiec ?", choix: ["Le nombre d'exceptions", "La concentration des exceptions dans le temps", "Le taux d'exceptions", "L'écart au taux attendu"], bonne: 1, explication: "Il faut un test d'indépendance en complément." },
    ],
  },
};

export default chapitres;
