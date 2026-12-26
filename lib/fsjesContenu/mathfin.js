// Mathématiques financières (S2) — compléments par chapitre : description SEO, résumé, exercices 2 et 3, QCM.
const md = String.raw;

const chapitres = {
  1: {
    titre: "L'intérêt simple",
    description: "Intérêt simple : formule I = Ctn, valeur acquise, décompte des jours, taux proportionnels, taux moyen, intérêt précompté et taux effectif, exercices corrigés.",
    resume: md`
## L'essentiel — L'intérêt simple

- Intérêt simple : calculé sur le **seul capital initial** ; utilisé pour le **court terme**.
- **$I = C \times t \times n$**, avec $n$ dans l'unité du taux : $n = m/12$ (mois) ou $j/360$ (jours, année commerciale).
- **Valeur acquise** : $V_n = C\,(1 + t\,n)$.
- Décompte des jours : jours **exacts** du calendrier, jour de départ exclu, jour d'échéance inclus.
- Inconnues : $C = \dfrac{I}{tn}$, $t = \dfrac{I}{Cn}$, $n = \dfrac{I}{Ct}$ ; capital à partir de la valeur acquise : $C = \dfrac{V_n}{1 + tn}$.
- **Taux proportionnels** : $t/2$, $t/4$, $t/12$ ; en intérêt simple, ils sont équivalents.
- **Taux moyen** : $T = \dfrac{\sum C_k t_k j_k}{\sum C_k j_k}$ (moyenne pondérée, pas moyenne simple).
- **Méthode des nombres** : $N = C \times j$, diviseur $D = 36\,000 / t$ ($t$ en %), $I = \sum N / D$.
- **Intérêt précompté** : l'emprunteur reçoit $C - I$ ; **taux effectif** $= \dfrac{I}{(C - I)\,n}$, supérieur au taux nominal.
- **Versements successifs** : on additionne les mois de chaque versement ; pour $m$ versements $v$, $V = m\,v + v\,\dfrac{t}{12} \times \dfrac{m(m-1)}{2}$ au moment du dernier.
- **Compte courant et d'intérêts** : soldes classés par **date de valeur**, nombres débiteurs et créditeurs séparés, un taux pour chaque sens.
`,
    exercices: md`
### Exercice 2 — Retrouver un capital et répartir deux placements

1. Un capital placé à 7,2 % pendant 50 jours a une valeur acquise de 20 200 DH. Quel est ce capital ?
2. Deux capitaux dont la somme est de 90 000 DH sont placés pendant un an, le premier à 5 %, le second à 6 %. Ils rapportent ensemble 5 000 DH d'intérêts. Calculez chaque capital.
3. Combien d'années faut-il, en intérêt simple, pour doubler un capital placé à 8 % ?

<details><summary>Voir le corrigé</summary>

**1)** $C = \dfrac{20\,200}{1 + 0{,}072 \times 50 / 360} = \dfrac{20\,200}{1{,}01} = \mathbf{20\,000\ DH}$.

**2)** Soit $C_1$ et $C_2$ : $C_1 + C_2 = 90\,000$ et $0{,}05\,C_1 + 0{,}06\,C_2 = 5\,000$. En remplaçant $C_1 = 90\,000 - C_2$ : $4\,500 + 0{,}01\,C_2 = 5\,000$, d'où $C_2 = \mathbf{50\,000\ DH}$ et $C_1 = \mathbf{40\,000\ DH}$. Vérification : $2\,000 + 3\,000 = 5\,000$ ✔.

**3)** Doubler, c'est obtenir $I = C$ : $C = C \times 0{,}08 \times n$, soit $n = 1 / 0{,}08 = \mathbf{12{,}5\ ans}$.

</details>

### Exercice 3 — Dépôt à terme et taux effectif

1. Un épargnant de Rabat dépose 30 000 DH le 10 janvier et les retire le 25 avril (année non bissextile), au taux de 3,6 %. Calculez la durée, l'intérêt et le taux mensuel proportionnel.
2. Une banque propose un crédit de 120 000 DH sur 6 mois à 9 %, intérêts précomptés, avec 600 DH de frais de dossier retenus au départ. Calculez la somme réellement reçue et le taux effectif.

<details><summary>Voir le corrigé</summary>

**1)** Durée : janvier (du 11 au 31) 21 jours + février 28 + mars 31 + avril 25 = **105 jours**. Intérêt : $30\,000 \times 0{,}036 \times 105 / 360 = \mathbf{315\ DH}$. Taux mensuel proportionnel : $3{,}6\,\% / 12 = \mathbf{0{,}3\,\%}$.

**2)** Intérêt : $120\,000 \times 0{,}09 \times 6/12 = 5\,400$ DH. Somme reçue : $120\,000 - 5\,400 - 600 = \mathbf{114\,000\ DH}$. Coût total : $6\,000$ DH pour 114 000 DH disponibles pendant 6 mois :

$$t_{effectif} = \frac{6\,000}{114\,000 \times 6/12} \approx \mathbf{10{,}53\,\%}$$

Les frais et le précompte font passer le coût réel de 9 % à plus de 10,5 %.

</details>

### Exercice 4 — Douze versements mensuels

Un étudiant salarié d'Agadir place 1 500 DH le premier jour de chaque mois, du 1er janvier au 1er décembre, au taux annuel de 3,6 %, à intérêt simple.

1. Calculez la valeur acquise au moment du dernier versement (1er décembre).
2. Calculez la valeur acquise à la fin du mois de décembre.
3. Il laisse cette dernière somme placée au même taux, à intérêt simple, sans nouveau versement. Combien de jours faut-il pour atteindre 18 500 DH ?

<details><summary>Voir le corrigé</summary>

Un versement placé un mois rapporte $1\,500 \times 0{,}036 / 12 = 4{,}50$ DH.

**1)** Au 1er décembre, les versements ont 11, 10, …, 1, 0 mois : total $11 \times 12 / 2 = 66$ mois.

$$V = 12 \times 1\,500 + 4{,}50 \times 66 = 18\,000 + 297 = \mathbf{18\,297\ DH}$$

**2)** À la fin de décembre, chaque versement a un mois de plus : total $12 \times 13 / 2 = 78$ mois.

$$V = 18\,000 + 4{,}50 \times 78 = \mathbf{18\,351\ DH}$$

**3)** Il manque $18\,500 - 18\,351 = 149$ DH d'intérêts.

$$j = \frac{149 \times 360}{18\,351 \times 0{,}036} \approx 81{,}2 \quad \text{soit } \mathbf{82\ jours}$$

On arrondit au jour supérieur : un jour plus tôt, la somme n'est pas encore atteinte. **Erreur fréquente** : appliquer 12 mois d'intérêt à la totalité des 18 000 DH, alors que seul le premier versement est resté 12 mois.

</details>

### Exercice 5 — Le même capital dans deux situations

Un capital placé à 6 % pendant une certaine durée a rapporté 2 700 DH. Le même capital, placé à 7,5 % pendant 60 jours de moins, aurait rapporté 2 625 DH.

1. Écrivez les deux équations.
2. Calculez le capital, puis la durée du premier placement.
3. Vérifiez les deux intérêts.

<details><summary>Voir le corrigé</summary>

**1)** Soit $C$ le capital et $n$ la durée en années. Soixante jours valent $60/360 = 1/6$ d'année.

$$0{,}06\,C\,n = 2\,700 \qquad 0{,}075\,C\left(n - \frac{1}{6}\right) = 2\,625$$

**2)** La première équation donne $C\,n = 2\,700 / 0{,}06 = 45\,000$. On remplace dans la seconde, après l'avoir développée :

$$0{,}075 \times 45\,000 - 0{,}075 \times \frac{C}{6} = 2\,625 \qquad 3\,375 - 0{,}0125\,C = 2\,625$$

D'où $C = 750 / 0{,}0125 = \mathbf{60\,000\ DH}$, puis $n = 45\,000 / 60\,000 = 0{,}75$ an, soit $\mathbf{270\ jours}$.

**3)** Premier placement : $60\,000 \times 0{,}06 \times 270/360 = 2\,700$ DH ✔. Second placement, 210 jours : $60\,000 \times 0{,}075 \times 210/360 = 2\,625$ DH ✔.

L'astuce de ce type d'exercice est de traiter le **produit** $C\,n$ comme une seule inconnue : le système devient très simple.

</details>

### Exercice 6 — Sujet d'examen : l'échelle d'intérêts d'une entreprise de Nador

Le compte bancaire de la société « Rif Emballages » est créditeur de 18 000 DH au début du mois d'avril. Opérations du mois :

| Date d'opération | Opération | Montant (DH) |
|---|---|---:|
| 4 avril | Chèque émis | 30 000 |
| 8 avril | Versement d'espèces | 14 000 |
| 13 avril | Remise de chèques | 10 000 |
| 22 avril | Virement émis | 25 000 |
| 26 avril | Remise de chèques | 22 000 |

Conditions : un débit prend valeur la **veille** de l'opération, un crédit le **lendemain** ; taux débiteur 10 %, taux créditeur 2 % ; commission de tenue de compte 25 DH hors taxe ; TVA de 10 % sur les intérêts débiteurs et la commission. Le compte est arrêté au 30 avril.

1. Présentez l'échelle d'intérêts.
2. Calculez les intérêts débiteurs et créditeurs, puis la TVA.
3. Déterminez le solde du compte après l'arrêté.

<details><summary>Voir le corrigé</summary>

**1)** Les dates de valeur sont le 3 (chèque), le 9 (versement), le 14 (remise), le 21 (virement) et le 27 avril (remise).

| Opération | Valeur | Solde | Jours | Nombres débiteurs | Nombres créditeurs |
|---|---|---:|:--:|---:|---:|
| Solde initial | veille du 1er | 18 000 (C) | 3 |  | 54 000 |
| Chèque émis le 4 | 3 avril | − 12 000 (D) | 6 | 72 000 |  |
| Versement du 8 | 9 avril | 2 000 (C) | 5 |  | 10 000 |
| Remise du 13 | 14 avril | 12 000 (C) | 7 |  | 84 000 |
| Virement émis le 22 | 21 avril | − 13 000 (D) | 6 | 78 000 |  |
| Remise du 26 | 27 avril | 9 000 (C) | 3 |  | 27 000 |
| **Total** | | | **30** | **150 000** | **175 000** |

Contrôle : 30 jours au total ✔.

**2)**
- Intérêts débiteurs : $150\,000 \times 0{,}10 / 360 \approx \mathbf{41{,}67\ DH}$ ;
- Intérêts créditeurs : $175\,000 \times 0{,}02 / 360 \approx \mathbf{9{,}72\ DH}$ ;
- TVA : $0{,}10 \times (41{,}67 + 25) \approx \mathbf{6{,}67\ DH}$.

**3)** Solde avant intérêts : 9 000 DH.

$$9\,000 + 9{,}72 - 41{,}67 - 25 - 6{,}67 = \mathbf{8\,936{,}38\ DH}$$

Le compte finit le mois créditeur, mais ses deux passages à découvert et la commission ont coûté 63,62 DH net à la société. Retarder le virement du 22 avril de quelques jours, après la remise du 26, aurait évité le second découvert.

</details>
`,
    qcm: [
      { q: "En intérêt simple, les intérêts :", choix: ["Sont capitalisés chaque année", "Sont calculés sur le seul capital initial", "Augmentent de façon exponentielle", "Ne dépendent pas de la durée"], bonne: 1, explication: "Ils ne produisent pas eux-mêmes d'intérêts." },
      { q: "Intérêt de 24 000 DH placés à 5 % pendant 90 jours ?", choix: ["1 200 DH", "300 DH", "3 000 DH", "108 DH"], bonne: 1, explication: "24 000 × 0,05 × 90/360 = 300 DH." },
      { q: "L'année commerciale utilisée par les banques compte :", choix: ["365 jours", "360 jours", "366 jours", "12 mois de 31 jours"], bonne: 1, explication: "Convention bancaire et des examens." },
      { q: "Du 20 mai au 10 juillet, la durée est de :", choix: ["50 jours", "51 jours", "52 jours", "60 jours"], bonne: 1, explication: "11 jours de mai (21 au 31) + 30 de juin + 10 de juillet = 51 jours." },
      { q: "Un taux annuel de 9 % correspond à un taux trimestriel proportionnel de :", choix: ["3 %", "2,25 %", "2,18 %", "0,75 %"], bonne: 1, explication: "9 % / 4 = 2,25 %." },
      { q: "Valeur acquise de 10 000 DH à 6 % pendant 8 mois ?", choix: ["10 480 DH", "10 400 DH", "10 600 DH", "10 800 DH"], bonne: 1, explication: "10 000 × (1 + 0,06 × 8/12) = 10 400 DH." },
      { q: "Le taux moyen de plusieurs placements est :", choix: ["La moyenne simple des taux", "La moyenne des taux pondérée par C × j", "Le taux le plus élevé", "La somme des taux"], bonne: 1, explication: "T = Σ C t j / Σ C j." },
      { q: "Avec un intérêt précompté, le taux effectif est :", choix: ["Égal au taux nominal", "Supérieur au taux nominal", "Inférieur au taux nominal", "Nul"], bonne: 1, explication: "L'emprunteur paie l'intérêt sur une somme qu'il ne reçoit pas entièrement." },
      { q: "Dans la méthode du diviseur fixe au taux de 4 %, le diviseur vaut :", choix: ["400", "9 000", "36 000", "144"], bonne: 1, explication: "D = 36 000 / 4 = 9 000." },
      { q: "Combien de jours pour que 36 000 DH à 5 % rapportent 250 DH ?", choix: ["30 jours", "50 jours", "100 jours", "5 jours"], bonne: 1, explication: "n = 250 / (36 000 × 0,05) = 0,1389 an, soit 50 jours." },
      { q: "Une personne verse 1 000 DH le 1er de chaque mois pendant 6 mois, à 6 % en intérêt simple. Valeur acquise au moment du dernier versement ?", choix: ["6 075 DH", "6 105 DH", "6 180 DH", "6 360 DH"], bonne: 0, explication: "Un mois rapporte 5 DH ; total des mois : 5 + 4 + 3 + 2 + 1 + 0 = 15 ; intérêts : 75 DH." },
      { q: "Dans un compte courant et d'intérêts, les jours se comptent :", choix: ["D'une date d'opération à la suivante", "Du début à la fin du mois pour chaque solde", "D'une date de valeur à la suivante", "En mois de 30 jours pour chaque opération"], bonne: 2, explication: "Chaque solde produit des intérêts d'une date de valeur à la suivante." },
      { q: "Un solde débiteur de 9 000 DH pendant 8 jours au taux de 10 % coûte :", choix: ["2 DH", "20 DH", "72 DH", "200 DH"], bonne: 1, explication: "9 000 × 8 × 0,10 / 360 = 20 DH." },
      { q: "Deux capitaux différents placés le même jour en intérêt simple auront un jour la même valeur acquise si :", choix: ["Ils sont placés au même taux", "Le plus grand capital a le taux le plus élevé", "Ils sont placés à des taux nuls", "Le plus petit capital rapporte plus de dirhams par an que le plus grand"], bonne: 3, explication: "Il faut B × tB supérieur à A × tA pour que le plus petit capital B rattrape le plus grand A." },
    ],
  },

  2: {
    titre: "L'escompte commercial",
    description: "Escompte commercial : agios, valeur nette, bordereau, taux réel, escompte rationnel, équivalence d'effets et échéance moyenne, avec exercices corrigés.",
    resume: md`
## L'essentiel — L'escompte commercial

- Escompter un effet, c'est obtenir de la banque son montant **avant l'échéance**, moins des agios. C'est un crédit à court terme, avec recours en cas d'impayé.
- **Escompte** $e = V \times t \times \dfrac{j}{360}$, calculé sur la **valeur nominale** $V$.
- **Valeur actuelle commerciale** $a = V\left(1 - \dfrac{tj}{360}\right)$.
- **Agios** = escompte + commissions (d'endos, proportionnelle aux jours ; fixes par effet) + TVA (10 % sur les opérations bancaires au Maroc). **Valeur nette = V − agios TTC**.
- Usages : **jours de banque** ajoutés, **minimum de jours**, minimum d'escompte.
- **Taux réel** $= \dfrac{\text{agios TTC} \times 360}{\text{valeur nette} \times j_{réels}}$ : toujours supérieur au taux d'escompte.
- **Escompte rationnel** $e_r = \dfrac{V t j / 360}{1 + tj/360}$ (calculé sur la valeur actuelle), un peu inférieur à l'escompte commercial.
- **Équivalence** : même valeur actuelle à la date d'équivalence, $V_1(1 - tj_1/360) = V_2(1 - tj_2/360)$.
- **Échéance moyenne** (nominal = somme des nominaux) : $j = \dfrac{\sum V_k j_k}{\sum V_k}$, indépendante du taux.
- **Trois taux** : agios sur le nominal (taux réel d'escompte), agios sur la valeur nette (**taux de revient**), escompte sur la valeur nette (taux de rendement de la banque).
- **Bordereau** : jours (minimum), puis taux (seuil), puis commissions, puis TVA ; une commission en % du nominal ne se multiplie pas par les jours.
- **Date ou taux d'équivalence** : même équation, l'inconnue change ; à intérêt simple, il n'existe qu'une seule date d'équivalence.
`,
    exercices: md`
### Exercice 2 — Remplacer des effets

Taux d'escompte retenu pour les équivalences : 9 % dans la question 1, 7,2 % dans les questions 2 et 3.

1. Un effet de 40 000 DH à 60 jours doit être remplacé par un effet à 90 jours. Calculez le nominal du nouvel effet.
2. Deux effets, 12 000 DH à 30 jours et 18 000 DH à 75 jours, sont remplacés par un effet unique de 30 500 DH. Quelle est son échéance ?
3. Trois effets de 10 000 DH à 30 jours, 15 000 DH à 60 jours et 25 000 DH à 90 jours sont remplacés par un effet unique de 50 000 DH. Quelle est son échéance ? Le taux intervient-il ?

<details><summary>Voir le corrigé</summary>

**1)** $V_2 (1 - 0{,}09 \times 90/360) = 40\,000 (1 - 0{,}09 \times 60/360)$, soit $V_2 \times 0{,}9775 = 39\,400$ et $V_2 \approx \mathbf{40\,306{,}91\ DH}$.

**2)** Valeur actuelle des deux effets : $12\,000 \times (1 - 0{,}072 \times 30/360) + 18\,000 \times (1 - 0{,}072 \times 75/360) = 11\,928 + 17\,730 = 29\,658$ DH.
$30\,500 \times (1 - 0{,}0002\,j) = 29\,658$, d'où $0{,}0002\,j = 1 - 0{,}97239 = 0{,}02761$ et $j \approx \mathbf{138\ jours}$.

**3)** Le nominal (50 000) est égal à la somme des nominaux : c'est une **échéance moyenne**.
$j = \dfrac{10\,000 \times 30 + 15\,000 \times 60 + 25\,000 \times 90}{50\,000} = \dfrac{3\,450\,000}{50\,000} = \mathbf{69\ jours}$. Le taux **n'intervient pas**.

</details>

### Exercice 3 — Coût réel d'un escompte

Un effet de 60 000 DH, à échéance dans 90 jours, est escompté au taux de 10 %. La banque prélève 100 DH de commissions et une TVA de 10 % sur l'escompte et les commissions.

1. Calculez l'escompte commercial et l'escompte rationnel ; commentez l'écart.
2. Calculez les agios TTC, la valeur nette et le taux réel de l'opération.

<details><summary>Voir le corrigé</summary>

**1)** Escompte commercial : $60\,000 \times 0{,}10 \times 90/360 = \mathbf{1\,500\ DH}$. Escompte rationnel : $1\,500 / (1 + 0{,}025) \approx \mathbf{1\,463{,}41\ DH}$. L'écart (36,59 DH) vient de ce que l'escompte commercial est calculé sur le nominal, alors que la banque ne prête que la valeur actuelle.

**2)** Agios HT : $1\,500 + 100 = 1\,600$ DH ; TVA : 160 DH ; **agios TTC : 1 760 DH** ; **valeur nette : 58 240 DH**.

$$t_{réel} = \frac{1\,760 \times 360}{58\,240 \times 90} \approx \mathbf{12{,}09\,\%}$$

Le coût réel dépasse de 2 points le taux affiché.

</details>

### Exercice 4 — Un bordereau avec seuil et minimum

Le 12 mars, une société d'Oued Zem remet quatre effets à l'escompte :

| Effet | Nominal (DH) | Échéance |
|---|---:|---|
| A | 22 000 | 18 mars |
| B | 36 000 | 26 avril |
| C | 45 000 | 10 juin |
| D | 17 000 | 11 mai |

Conditions : taux d'escompte 8 %, porté à 9 % au-delà de 60 jours ; minimum de 12 jours ; commission générale 0,1 % du nominal ; commission de manipulation 6 DH par effet ; TVA 10 % sur tous les agios.

1. Déterminez les jours et le taux de chaque effet (année non bissextile).
2. Présentez le bordereau et calculez la valeur nette.

<details><summary>Voir le corrigé</summary>

**1) et 2)** On compte les jours exacts à partir du 12 mars, on applique le minimum, puis le taux.

| Effet | Nominal | Jours réels | Jours retenus | Taux | Escompte (DH) |
|---|---:|:--:|:--:|:--:|---:|
| A | 22 000 | 6 | 12 | 8 % | 58,67 |
| B | 36 000 | 45 | 45 | 8 % | 360,00 |
| C | 45 000 | 90 | 90 | 9 % | 1 012,50 |
| D | 17 000 | 60 | 60 | 8 % | 226,67 |
| **Total** | **120 000** | | | | **1 657,84** |

- L'effet A est à 6 jours : la banque compte le minimum de 12 jours.
- L'effet C dépasse 60 jours : il est le seul à payer 9 %.

| Élément | Montant (DH) |
|---|---:|
| Escompte | 1 657,84 |
| Commission générale : 120 000 × 0,1 % | 120,00 |
| Manipulation : 4 × 6 | 24,00 |
| **Agios HT** | **1 801,84** |
| TVA 10 % | 180,18 |
| **Agios TTC** | **1 982,02** |
| **Valeur nette** : 120 000 − 1 982,02 | **118 017,98** |

**Erreur à éviter** : appliquer 9 % aux quatre effets parce que la remise contient un effet long. Le seuil se vérifie effet par effet.

</details>

### Exercice 5 — Reporter une échéance

Un commerçant de Larache doit payer un effet de 32 000 DH dans 25 jours. Il demande à payer 60 jours plus tard.

1. Quel doit être le nominal du nouvel effet, au taux de 9 % ?
2. Le créancier propose un nominal de 32 600 DH. Quel taux d'escompte applique-t-il ?
3. Le même commerçant remplace trois effets (10 000 DH à 20 jours, 14 000 DH à 50 jours, 16 000 DH à 75 jours) par un seul effet de 40 000 DH. Calculez son échéance.

<details><summary>Voir le corrigé</summary>

**1)** Le nouvel effet échoit dans $25 + 60 = 85$ jours. Les deux effets ont la même valeur actuelle aujourd'hui :

$$V' = \frac{32\,000 \times (1 - 0{,}09 \times 25/360)}{1 - 0{,}09 \times 85/360} = \frac{31\,800}{0{,}97875} \approx \mathbf{32\,490{,}42\ DH}$$

**2)** On cherche $t$ tel que $32\,000\,(1 - 25t/360) = 32\,600\,(1 - 85t/360)$ :

$$t = \frac{600 \times 360}{32\,600 \times 85 - 32\,000 \times 25} = \frac{216\,000}{1\,971\,000} \approx \mathbf{10{,}96\,\%}$$

Le créancier demande donc plus que 9 % : le commerçant peut négocier.

**3)** Le nominal est la somme des trois nominaux, on utilise l'échéance moyenne :

$$j = \frac{10\,000 \times 20 + 14\,000 \times 50 + 16\,000 \times 75}{40\,000} = \frac{2\,100\,000}{40\,000} = 52{,}5$$

L'effet unique échoit dans environ **53 jours**. Le taux n'intervient pas.

</details>

### Exercice 6 — Sujet d'examen : trois façons d'obtenir de la trésorerie

La société « Souss Agrumes » (Taroudant) détient une créance de 90 000 DH sur un client, matérialisée par un effet à 60 jours. Elle a besoin d'argent aujourd'hui. Trois solutions :

- **escompte** de l'effet : taux 7,5 %, commissions 90 DH, TVA 10 % sur les agios ;
- **découvert** de 88 000 DH pendant 60 jours, au taux de 10,5 %, TVA 10 % sur les intérêts ;
- **paiement comptant** par le client, contre un escompte de règlement de 2 %.

1. Calculez les agios, la valeur nette et le taux de revient de l'escompte bancaire.
2. Calculez le coût du découvert et son taux de revient.
3. Calculez le coût annuel de l'escompte de règlement de 2 %.
4. Classez les solutions et concluez.

<details><summary>Voir le corrigé</summary>

**1)** Escompte : $90\,000 \times 0{,}075 \times 60/360 = 1\,125$ DH. Agios TTC : $(1\,125 + 90) \times 1{,}10 = \mathbf{1\,336{,}50\ DH}$. Valeur nette : $\mathbf{88\,663{,}50\ DH}$.

$$t = \frac{1\,336{,}50 \times 360}{88\,663{,}50 \times 60} \approx \mathbf{9{,}04\,\%}$$

**2)** Intérêts TTC : $88\,000 \times 0{,}105 \times 60/360 \times 1{,}10 = \mathbf{1\,694\ DH}$. L'entreprise dispose de la totalité des 88 000 DH, donc le taux de revient est $10{,}5\,\% \times 1{,}10 = \mathbf{11{,}55\,\%}$.

**3)** Le client verse $90\,000 - 1\,800 = 88\,200$ DH aujourd'hui au lieu de 90 000 DH dans 60 jours. Pour la société, c'est comme payer 1 800 DH d'intérêts pour disposer de 88 200 DH pendant 60 jours :

$$t = \frac{1\,800 \times 360}{88\,200 \times 60} \approx \mathbf{12{,}24\,\%}$$

**4)** Classement, du moins cher au plus cher : escompte bancaire (9,04 %), découvert (11,55 %), escompte de règlement (12,24 %). La société doit **escompter l'effet**. Une remise de 2 % paraît faible, mais elle est accordée pour deux mois seulement : ramenée à l'année, elle dépasse 12 %. Le paiement comptant garde un avantage : le risque d'impayé disparaît.

</details>
`,
    qcm: [
      { q: "L'escompte commercial est calculé sur :", choix: ["La valeur nette", "La valeur nominale de l'effet", "La valeur actuelle rationnelle", "Les agios"], bonne: 1, explication: "e = V × t × j / 360." },
      { q: "Effet de 36 000 DH à 50 jours, taux 8 %. Escompte ?", choix: ["400 DH", "4 000 DH", "144 DH", "480 DH"], bonne: 0, explication: "36 000 × 0,08 × 50/360 = 400 DH." },
      { q: "La valeur nette d'une remise à l'escompte est égale à :", choix: ["Nominal + agios", "Nominal − agios TTC", "Escompte − commissions", "Nominal × taux"], bonne: 1, explication: "C'est la somme créditée au compte de l'entreprise." },
      { q: "Un effet échéant dans 6 jours, avec un minimum de 10 jours, est escompté sur :", choix: ["6 jours", "10 jours", "16 jours", "0 jour"], bonne: 1, explication: "Le minimum s'applique quand la durée réelle est inférieure." },
      { q: "Le taux réel d'un escompte est :", choix: ["Égal au taux d'escompte", "Supérieur au taux d'escompte", "Inférieur au taux d'escompte", "Toujours de 10 %"], bonne: 1, explication: "Commissions, TVA et calcul sur le nominal alourdissent le coût." },
      { q: "L'escompte rationnel est :", choix: ["Supérieur à l'escompte commercial", "Légèrement inférieur à l'escompte commercial", "Égal au double de l'escompte commercial", "Calculé sur le nominal"], bonne: 1, explication: "Il est calculé sur la valeur actuelle, plus faible que le nominal." },
      { q: "Deux effets sont équivalents à une date si :", choix: ["Ils ont le même nominal", "Ils ont la même valeur actuelle à cette date, au même taux", "Ils ont la même échéance", "Ils sont tirés sur le même client"], bonne: 1, explication: "C'est la définition de l'équivalence." },
      { q: "Pour repousser l'échéance d'un effet, le nouveau nominal doit être :", choix: ["Plus faible", "Plus élevé", "Identique", "Nul"], bonne: 1, explication: "Le créancier est rémunéré pour le délai supplémentaire." },
      { q: "Effets de 20 000 à 30 jours et 30 000 à 80 jours remplacés par un effet de 50 000. Échéance moyenne ?", choix: ["55 jours", "60 jours", "50 jours", "110 jours"], bonne: 1, explication: "(600 000 + 2 400 000) / 50 000 = 60 jours." },
      { q: "Au Maroc, les effets de commerce sont régis par :", choix: ["Le DOC de 1913", "Le Code de commerce (loi 15-95)", "Le Code général des impôts", "La loi 17-95"], bonne: 1, explication: "Lettre de change, billet à ordre et chèque figurent dans le Code de commerce." },
      { q: "Agios de 300 DH sur un effet de 20 000 DH à 60 jours. Taux de revient (sur la valeur nette) ?", choix: ["1,50 %", "9,00 %", "Environ 9,14 %", "Environ 18,27 %"], bonne: 2, explication: "300 × 360 / (19 700 × 60) ≈ 9,14 % ; sur le nominal, on trouverait 9 %." },
      { q: "Une commission générale de 0,2 % du nominal, pour un effet de 15 000 DH à 90 jours, vaut :", choix: ["30 DH", "7,50 DH", "2 700 DH", "300 DH"], bonne: 0, explication: "15 000 × 0,2 % = 30 DH : elle ne dépend pas de la durée." },
      { q: "Pour comparer deux formules de paiement à court terme, l'acheteur retient :", choix: ["Celle dont le total des nominaux est le plus faible", "Celle qui a le moins de versements", "Celle dont le dernier paiement est le plus lointain", "Celle dont la valeur actuelle est la plus faible"], bonne: 3, explication: "Les sommes payées à des dates différentes se comparent par leur valeur actuelle." },
      { q: "À intérêt simple, deux effets de nominaux et d'échéances différents sont équivalents :", choix: ["À toute date", "À une seule date, pour un taux donné", "Seulement à l'échéance du premier", "Jamais"], bonne: 1, explication: "L'équation d'équivalence n'a qu'une solution ; ce n'est qu'à intérêts composés que l'équivalence vaut à toute date." },
    ],
  },

  3: {
    titre: "L'intérêt composé",
    description: "Intérêt composé : capitalisation, valeur acquise, durée non entière, taux équivalents, taux effectif, recherche de n et de i, avec exercices corrigés.",
    resume: md`
## L'essentiel — L'intérêt composé

- Les intérêts sont **capitalisés** à la fin de chaque période et produisent à leur tour des intérêts : opérations à **moyen et long terme**.
- **Valeur acquise** : $C_n = C_0\,(1 + i)^n$ (progression géométrique) ; intérêts $= C_n - C_0$.
- Intérêt de la $k$-ième période : $I_k = C_0\,(1 + i)^{k-1} \times i$.
- Durée non entière : solution **rationnelle** $C_0(1+i)^n(1 + i\,p/q)$ ou **commerciale** $C_0(1+i)^{n + p/q}$ (par défaut).
- **Taux équivalents** : $(1 + i_a) = (1 + i_k)^k$ ; en intérêt composé, les taux **proportionnels** ne sont pas équivalents.
- **Taux effectif** d'un taux nominal capitalisé $k$ fois : $\left(1 + \dfrac{i_{nominal}}{k}\right)^k - 1$ ; principe du **TEG** (loi 31-08).
- Durée : $n = \dfrac{\ln(C_n/C_0)}{\ln(1+i)}$ ; taux : $i = (C_n/C_0)^{1/n} - 1$ ; **règle des 72** pour le doublement.
- Taux variables : $C_n = C_0 \prod (1 + i_k)$.
- **Table financière** : on encadre la valeur cherchée, puis on **interpole** entre les deux lignes ou les deux colonnes.
- **Deux capitaux, deux taux** : une équation pour la somme placée, une pour le total obtenu ; garder six décimales.
- **Taux réel** : $1 + r = \dfrac{1+i}{1+f}$, où $f$ est le taux d'inflation.
`,
    exercices: md`
### Exercice 2 — Comparer trois offres de placement

Un investisseur hésite entre trois placements de 100 000 DH sur 5 ans :
- offre A : 6 % l'an, capitalisation annuelle ;
- offre B : 2,9 % par semestre, capitalisation semestrielle ;
- offre C : 0,48 % par mois, capitalisation mensuelle.

1. Calculez le taux annuel effectif de chaque offre.
2. Calculez la valeur acquise de chaque offre au bout de 5 ans et classez-les.

<details><summary>Voir le corrigé</summary>

**1)** A : **6 %** ; B : $1{,}029^2 - 1 \approx \mathbf{5{,}88\,\%}$ ; C : $1{,}0048^{12} - 1 \approx \mathbf{5{,}91\,\%}$.

**2)**
- A : $100\,000 \times 1{,}06^5 \approx 133\,822{,}56$ DH ;
- B : $100\,000 \times 1{,}029^{10} \approx 133\,092{,}55$ DH ;
- C : $100\,000 \times 1{,}0048^{60} \approx 133\,283{,}87$ DH.

Classement : **A > C > B**. Les offres B et C affichent des taux proportionnels (2,9 × 2 = 5,8 % et 0,48 × 12 = 5,76 %) qui paraissent proches de 6 % ; seul le taux effectif permet de comparer.

</details>

### Exercice 3 — Retrouver un capital, un taux et traiter une durée non entière

1. Un capital placé 5 ans à 7 % l'an a une valeur acquise de 84 153,10 DH. Quel était ce capital ?
2. À quel taux annuel faut-il placer un capital pour qu'il double en 10 ans ? Comparez avec la règle des 72.
3. 25 000 DH sont placés à 8 % pendant 3 ans et 4 mois. Calculez la valeur acquise selon la solution rationnelle et selon la solution commerciale.

<details><summary>Voir le corrigé</summary>

**1)** $C_0 = \dfrac{84\,153{,}10}{1{,}07^5} = \dfrac{84\,153{,}10}{1{,}402552} \approx \mathbf{60\,000\ DH}$.

**2)** $i = 2^{1/10} - 1 \approx \mathbf{7{,}18\,\%}$. Règle des 72 : $72 / 10 = 7{,}2\,\%$ : l'approximation est excellente.

**3)**
- Rationnelle : $25\,000 \times 1{,}08^3 \times (1 + 0{,}08 \times 4/12) \approx \mathbf{32\,332{,}61\ DH}$ ;
- Commerciale : $25\,000 \times 1{,}08^{3 + 1/3} \approx \mathbf{32\,311{,}16\ DH}$.

La solution rationnelle est un peu plus favorable au prêteur, car sur 4 mois l'intérêt simple dépasse l'intérêt composé.

</details>

### Exercice 4 — Quatre questions directes

1. Quel capital faut-il placer aujourd'hui à 4,5 % pour disposer de 12 000 DH dans 6 ans ?
2. À quel taux annuel 8 000 DH deviennent-ils 9 500 DH en 4 ans ?
3. En combien de temps un capital placé à 8 % est-il multiplié par 3 ?
4. 30 000 DH sont placés à 6 % pendant 5 ans et 9 mois. Donnez la valeur acquise par les deux solutions.

<details><summary>Voir le corrigé</summary>

**1)** $C_0 = 12\,000 \times 1{,}045^{-6} \approx \mathbf{9\,214{,}75\ DH}$.

**2)** $i = (9\,500 / 8\,000)^{1/4} - 1 = 1{,}1875^{0{,}25} - 1 \approx \mathbf{4{,}39\,\%}$.

**3)** $n = \dfrac{\ln 3}{\ln 1{,}08} \approx \mathbf{14{,}27\ ans}$. Le montant du capital n'intervient pas.

**4)** Neuf mois valent $9/12 = 0{,}75$ an.
- solution rationnelle : $30\,000 \times 1{,}06^5 \times (1 + 0{,}06 \times 9/12) \approx \mathbf{41\,953{,}37\ DH}$ ;
- solution commerciale : $30\,000 \times 1{,}06^{5{,}75} \approx \mathbf{41\,940{,}15\ DH}$.

L'écart est de 13,22 DH, en faveur de la solution rationnelle, comme toujours.

</details>

### Exercice 5 — Retrouver deux taux

Une personne place 20 000 DH au taux annuel $t$ et 30 000 DH au taux annuel $t'$, à intérêts composés. Après 3 ans, elle dispose en tout de 58 246,78 DH. Si elle avait inversé les deux taux, elle aurait obtenu 59 248,57 DH.

1. Posez le système avec $u = (1+t)^3$ et $w = (1+t')^3$.
2. Calculez $t$ et $t'$.
3. Pourquoi le second total est-il plus élevé ?

<details><summary>Voir le corrigé</summary>

**1)**

$$20\,000\,u + 30\,000\,w = 58\,246{,}78 \qquad 30\,000\,u + 20\,000\,w = 59\,248{,}57$$

**2)** On élimine $w$ : on multiplie la deuxième équation par 3, la première par 2, et on soustrait.

$$90\,000\,u - 40\,000\,u = 3 \times 59\,248{,}57 - 2 \times 58\,246{,}78 \qquad u = \frac{61\,252{,}15}{50\,000} \approx 1{,}225043$$

D'où $t = 1{,}225043^{1/3} - 1 \approx \mathbf{7\,\%}$. On remplace dans la première équation : $w = \dfrac{58\,246{,}78 - 20\,000 \times 1{,}225043}{30\,000} \approx 1{,}124864$, donc $t' \approx \mathbf{4\,\%}$.

**3)** Dans le second cas, le plus gros capital (30 000 DH) bénéficie du taux le plus élevé. Pour un même total placé, il faut toujours mettre la plus grande somme au meilleur taux.

</details>

### Exercice 6 — Sujet d'examen : l'épargne de M. Berrada

M. Berrada, pharmacien à Settat, place 120 000 DH à intérêts composés. Le taux est de 4,5 % pendant les trois premières années. Il retire alors 40 000 DH, puis laisse le reste 4 ans à 5,4 % l'an.

1. Quel est son capital juste après le retrait ?
2. Quel est son capital au bout des 7 ans ?
3. Le taux de 5,4 % est appliqué chaque mois au taux équivalent. Calculez ce taux mensuel et montrez que le résultat de la question 2 ne change pas.
4. L'inflation est supposée de 2 % par an sur toute la période. Que vaut le capital final en dirhams d'aujourd'hui ?

<details><summary>Voir le corrigé</summary>

**1)** Après 3 ans : $120\,000 \times 1{,}045^3 \approx 136\,939{,}94$ DH. Après le retrait : $136\,939{,}94 - 40\,000 = \mathbf{96\,939{,}94\ DH}$.

**2)** $96\,939{,}94 \times 1{,}054^4 \approx \mathbf{119\,636{,}90\ DH}$.

**3)** $i_{12} = 1{,}054^{1/12} - 1 \approx \mathbf{0{,}4392\,\%}$ par mois. Quatre ans font 48 mois, et $(1 + i_{12})^{48} = \left[(1 + i_{12})^{12}\right]^4 = 1{,}054^4$ : la valeur acquise est la même. C'est la définition des taux équivalents. Avec le taux **proportionnel** ($5{,}4\,\% / 12 = 0{,}45\,\%$), on aurait obtenu $96\,939{,}94 \times 1{,}0045^{48} \approx 120\,254{,}10$ DH, un peu plus.

**4)** $119\,636{,}90 / 1{,}02^7 \approx \mathbf{104\,151{,}12\ DH}$ en pouvoir d'achat d'aujourd'hui. M. Berrada a aussi retiré 40 000 DH au bout de 3 ans : son capital final ne se compare donc pas directement aux 120 000 DH de départ. Il faudrait actualiser les deux sommes reçues.

</details>
`,
    qcm: [
      { q: "En intérêt composé, la valeur acquise est égale à :", choix: ["C0 (1 + i n)", "C0 (1 + i)^n", "C0 × i × n", "C0 / (1 + i)^n"], bonne: 1, explication: "Le capital est multiplié par (1 + i) à chaque période." },
      { q: "10 000 DH à 10 % pendant 2 ans en intérêt composé deviennent :", choix: ["12 000 DH", "12 100 DH", "11 000 DH", "12 210 DH"], bonne: 1, explication: "10 000 × 1,1² = 12 100 DH." },
      { q: "Le taux mensuel équivalent à 12 % l'an est :", choix: ["1 %", "Environ 0,949 %", "Environ 1,06 %", "12 %"], bonne: 1, explication: "1,12^(1/12) − 1 ≈ 0,949 %." },
      { q: "Un taux nominal de 8 % capitalisé chaque semestre donne un taux effectif de :", choix: ["8 %", "8,16 %", "4 %", "16 %"], bonne: 1, explication: "1,04² − 1 = 8,16 %." },
      { q: "Selon la règle des 72, à 9 % un capital double en environ :", choix: ["6 ans", "8 ans", "9 ans", "12 ans"], bonne: 1, explication: "72 / 9 = 8 ans." },
      { q: "La durée n se calcule par :", choix: ["n = (Cn − C0) / (C0 i)", "n = ln(Cn / C0) / ln(1 + i)", "n = Cn / C0", "n = i / ln 2"], bonne: 1, explication: "On passe aux logarithmes dans Cn = C0 (1 + i)^n." },
      { q: "Pour une durée non entière, la solution rationnelle :", choix: ["Utilise un exposant fractionnaire", "Capitalise la partie entière puis applique l'intérêt simple à la fraction", "Ignore la fraction", "Utilise le taux proportionnel sur toute la durée"], bonne: 1, explication: "La solution commerciale, elle, utilise l'exposant fractionnaire." },
      { q: "À taux nominal égal, une capitalisation mensuelle rapporte :", choix: ["Moins qu'une capitalisation annuelle", "Plus qu'une capitalisation annuelle", "Autant", "Rien"], bonne: 1, explication: "Les intérêts produisent des intérêts plus tôt." },
      { q: "Taux successifs de 3 %, 4 % et 5 % sur 3 ans : le coefficient multiplicateur est :", choix: ["1,12", "1,03 × 1,04 × 1,05 ≈ 1,1248", "1,04³", "1,05³"], bonne: 1, explication: "On multiplie les coefficients de chaque période." },
      { q: "L'intérêt de la 3e année d'un placement de 20 000 DH à 5 % est :", choix: ["1 000 DH", "1 102,50 DH", "1 050 DH", "3 000 DH"], bonne: 1, explication: "Capital au début de la 3e année : 20 000 × 1,05² = 22 050 ; intérêt : 22 050 × 0,05 = 1 102,50 DH." },
      { q: "Un placement rapporte 6 % et l'inflation est de 4 %. Le taux réel est :", choix: ["Exactement 2 %", "Environ 10,2 %", "Environ 1,5 %", "Environ 1,92 %"], bonne: 3, explication: "1,06 / 1,04 − 1 ≈ 1,92 %." },
      { q: "Dans une table, 1,05^8 = 1,477455 et 1,06^8 = 1,593848. Le taux qui multiplie un capital par 1,53 en 8 ans est proche de :", choix: ["5,45 %", "5,10 %", "5,90 %", "6,20 %"], bonne: 0, explication: "(1,53 − 1,477455) / (1,593848 − 1,477455) ≈ 0,45 : environ 5,45 %." },
      { q: "Un capital est placé 3 ans à 2 % par trimestre. Le nombre de périodes à utiliser est :", choix: ["3", "6", "12", "36"], bonne: 2, explication: "3 ans × 4 trimestres = 12 périodes." },
    ],
  },

  4: {
    titre: "L'actualisation",
    description: "Actualisation : valeur actuelle, escompte à intérêts composés, équivalence de capitaux, échéance moyenne et renégociation de dettes, exercices corrigés.",
    resume: md`
## L'essentiel — L'actualisation

- **Actualiser**, c'est ramener une somme future à aujourd'hui : $C_0 = C_n\,(1 + i)^{-n}$. C'est l'inverse de la capitalisation.
- Le **facteur d'actualisation** $(1+i)^{-n}$ est inférieur à 1 et diminue quand le taux ou la durée augmentent.
- Le **taux d'actualisation** reflète le taux sans risque, l'inflation et une prime de risque.
- **Escompte à intérêts composés** : $E = C_n\,[1 - (1+i)^{-n}]$ (escompte rationnel).
- **Équivalence** : mêmes valeurs actuelles à une date donnée ; à intérêts composés, l'équivalence vaut **à toute date**.
- Capital unique équivalent : $C(1+i)^{-n} = \sum C_k (1+i)^{-n_k}$ ; date inconnue : $n = \dfrac{\ln(C / \sum C_k(1+i)^{-n_k})}{\ln(1+i)}$.
- **Échéance moyenne** (montant = somme des nominaux) : dépend du taux en intérêt composé.
- Méthode : **axe du temps**, date d'équivalence commode, égalité ancien = nouveau échéancier.
- **Règle de l'exposant** : date d'arrivée − date de départ ; positif, on capitalise ; négatif, on actualise.
- **Taux qui change** : $C_0 = \dfrac{C}{(1+i_1)^{n_1}(1+i_2)^{n_2}}$, chaque taux avec sa durée.
- **Taux caché** d'un paiement différé : on compare la somme réellement empruntée (prix comptant − acompte) aux paiements futurs.
`,
    exercices: md`
### Exercice 2 — Quelle offre accepter ?

Un commerçant de Meknès vend son fonds de commerce. Il reçoit trois propositions :
- A : 200 000 DH comptant ;
- B : 230 000 DH payables dans 2 ans ;
- C : trois versements de 80 000 DH à la fin de chacune des trois prochaines années.

1. Classez les offres au taux d'actualisation de 7 %.
2. Même question au taux de 10 %. Conclusion ?

<details><summary>Voir le corrigé</summary>

**1) Au taux de 7 %**
- A : **200 000 DH** ;
- B : $230\,000 \times 1{,}07^{-2} \approx$ **200 890,91 DH** ;
- C : $80\,000 \times (1{,}07^{-1} + 1{,}07^{-2} + 1{,}07^{-3}) = 80\,000 \times 2{,}624316 \approx$ **209 945,28 DH**.

Classement : **C > B > A**.

**2) Au taux de 10 %**
- A : 200 000 DH ; B : $230\,000 \times 1{,}1^{-2} \approx 190\,082{,}64$ DH ; C : $80\,000 \times 2{,}486852 \approx 198\,948{,}16$ DH.

Classement : **A > C > B**. Plus le taux d'actualisation est élevé, plus les sommes lointaines perdent de la valeur : le choix dépend du taux, c'est-à-dire de ce que le vendeur pourrait obtenir en plaçant l'argent reçu comptant.

</details>

### Exercice 3 — Étaler une dette

Une dette de 150 000 DH payable dans 3 ans est remplacée par trois versements égaux à la fin de chacune des trois prochaines années, au taux de 9 %.

1. Calculez le montant de chaque versement.
2. Vérifiez l'équivalence à la date 3.

<details><summary>Voir le corrigé</summary>

**1)** En valeur actuelle : $150\,000 \times 1{,}09^{-3} = X\,(1{,}09^{-1} + 1{,}09^{-2} + 1{,}09^{-3})$, soit $115\,827{,}52 = 2{,}531295\,X$, d'où $X \approx \mathbf{45\,758{,}21\ DH}$.

**2)** À la date 3 : $45\,758{,}21 \times (1{,}09^2 + 1{,}09 + 1) = 45\,758{,}21 \times 3{,}2781 \approx 150\,000$ DH ✔. Le total versé ($3 \times 45\,758{,}21 = 137\,274{,}63$ DH) est inférieur à 150 000 DH, car l'entreprise paie **plus tôt** que prévu.

</details>

### Exercice 4 — Actualiser et capitaliser

1. Calculez la valeur actuelle de 45 000 DH payables dans 4 ans, au taux de 5,5 %.
2. Calculez la valeur actuelle de 60 000 DH payables dans 2 ans et demi, au taux de 6,5 % (solution commerciale).
3. Un capital de 30 000 DH est payable dans 3 ans. Quelle est sa valeur aujourd'hui, puis sa valeur dans 5 ans, au taux de 6 % ?

<details><summary>Voir le corrigé</summary>

**1)** $45\,000 \times 1{,}055^{-4} \approx \mathbf{36\,324{,}75\ DH}$.

**2)** $60\,000 \times 1{,}065^{-2{,}5} \approx \mathbf{51\,259{,}84\ DH}$.

**3)** Aujourd'hui : $30\,000 \times 1{,}06^{-3} \approx \mathbf{25\,188{,}58\ DH}$. Dans 5 ans, l'exposant est $5 - 3 = 2$ : $30\,000 \times 1{,}06^{2} = \mathbf{33\,708\ DH}$. Contrôle : $25\,188{,}58 \times 1{,}06^5 \approx 33\,708$ DH ✔.

</details>

### Exercice 5 — À quelle date payer en une fois ?

Une librairie de Tiznit doit trois sommes à son fournisseur : 25 000 DH dans 1 an, 35 000 DH dans 2 ans et 40 000 DH dans 5 ans. Le taux est de 6 %.

1. Calculez la valeur actuelle de l'ensemble.
2. À quelle date un paiement unique de 100 000 DH remplace-t-il ces dettes ? Comparez avec la moyenne pondérée des échéances.
3. À quelle date faudrait-il payer si le montant convenu était de 105 000 DH ?

<details><summary>Voir le corrigé</summary>

**1)**

$$V_0 = 25\,000 \times 1{,}06^{-1} + 35\,000 \times 1{,}06^{-2} + 40\,000 \times 1{,}06^{-5} \approx 23\,584{,}91 + 31\,149{,}88 + 29\,890{,}33 = \mathbf{84\,625{,}11\ DH}$$

**2)** $1{,}06^n = 100\,000 / 84\,625{,}11 \approx 1{,}181682$, donc $n = \dfrac{\ln 1{,}181682}{\ln 1{,}06} \approx \mathbf{2{,}86\ ans}$. La moyenne pondérée donne $(25 \times 1 + 35 \times 2 + 40 \times 5)/100 = 2{,}95$ ans : elle surestime légèrement la date.

**3)** $n = \dfrac{\ln(105\,000 / 84\,625{,}11)}{\ln 1{,}06} \approx \mathbf{3{,}70\ ans}$. En payant 5 000 DH de plus, la librairie gagne environ 10 mois de délai.

</details>

### Exercice 6 — Sujet d'examen : un nouvel échéancier pour une briqueterie

Une briqueterie de Sidi Slimane doit à sa banque 60 000 DH dans 1 an, 90 000 DH dans 3 ans et 70 000 DH dans 5 ans. Le taux est de 8,5 %. Elle propose de payer 50 000 DH aujourd'hui, une somme $X$ dans 2 ans et le **double** de cette somme dans 4 ans.

1. Calculez la valeur actuelle de la dette.
2. Calculez $X$, puis les deux derniers versements.
3. Vérifiez l'équivalence à la date 4.
4. La banque préfère un versement unique dans 3 ans. Quel montant doit-elle demander ?

<details><summary>Voir le corrigé</summary>

**1)** $60\,000 \times 1{,}085^{-1} + 90\,000 \times 1{,}085^{-3} + 70\,000 \times 1{,}085^{-5} \approx 55\,299{,}54 + 70\,461{,}73 + 46\,553{,}18 = \mathbf{172\,314{,}45\ DH}$.

**2)** Le premier versement est déjà en valeur d'aujourd'hui :

$$50\,000 + X \times 1{,}085^{-2} + 2X \times 1{,}085^{-4} = 172\,314{,}45$$

$$X\,(0{,}849455 + 2 \times 0{,}721574) = 122\,314{,}45 \qquad X = \frac{122\,314{,}45}{2{,}292604} \approx \mathbf{53\,351{,}76\ DH}$$

La briqueterie paie donc 53 351,76 DH dans 2 ans et 106 703,52 DH dans 4 ans.

**3)** À la date 4 :
- nouvel échéancier : $50\,000 \times 1{,}085^4 + 53\,351{,}76 \times 1{,}085^2 + 106\,703{,}52 \approx 238\,803{,}48$ DH ;
- ancien échéancier : $60\,000 \times 1{,}085^3 + 90\,000 \times 1{,}085 + 70\,000 \times 1{,}085^{-1} \approx 238\,803{,}48$ DH ✔ (à quelques centimes d'arrondi).

**4)** $172\,314{,}45 \times 1{,}085^3 \approx \mathbf{220\,095{,}37\ DH}$. Ce montant est proche du total des dettes (220 000 DH), car 3 ans est à peu près leur échéance moyenne.

</details>
`,
    qcm: [
      { q: "La valeur actuelle d'un capital Cn disponible dans n années est :", choix: ["Cn (1 + i)^n", "Cn (1 + i)^−n", "Cn (1 − i n)", "Cn × i × n"], bonne: 1, explication: "Actualiser, c'est diviser par (1 + i)^n." },
      { q: "Valeur actuelle de 121 000 DH payables dans 2 ans au taux de 10 % ?", choix: ["100 000 DH", "110 000 DH", "96 800 DH", "146 410 DH"], bonne: 0, explication: "121 000 / 1,1² = 100 000 DH." },
      { q: "Quand le taux d'actualisation augmente, la valeur actuelle d'une somme future :", choix: ["Augmente", "Diminue", "Ne change pas", "Double"], bonne: 1, explication: "Le facteur (1 + i)^−n diminue." },
      { q: "À intérêts composés, deux capitaux équivalents à une date sont :", choix: ["Équivalents seulement à cette date", "Équivalents à toute autre date", "Toujours égaux en nominal", "Jamais équivalents"], bonne: 1, explication: "C'est une propriété de l'intérêt composé." },
      { q: "L'escompte à intérêts composés d'une créance Cn est :", choix: ["Cn × i × n", "Cn [1 − (1 + i)^−n]", "Cn (1 + i)^n", "Cn / n"], bonne: 1, explication: "Différence entre le nominal et la valeur actuelle." },
      { q: "Remplacer une dette par un paiement plus tardif conduit à un montant :", choix: ["Plus faible", "Plus élevé", "Identique", "Nul"], bonne: 1, explication: "Le créancier est rémunéré pour le délai." },
      { q: "Pour comparer des sommes disponibles à des dates différentes, il faut :", choix: ["Les additionner directement", "Les ramener à une même date", "Comparer les nominaux", "Les diviser par la durée"], bonne: 1, explication: "On actualise ou on capitalise à une date commune." },
      { q: "Le facteur d'actualisation 1,08^−3 vaut environ :", choix: ["1,2597", "0,7938", "0,92", "0,76"], bonne: 1, explication: "1 / 1,259712 ≈ 0,7938." },
      { q: "Le taux d'actualisation reflète notamment :", choix: ["Le chiffre d'affaires", "Le taux sans risque, l'inflation et une prime de risque", "Le taux de TVA", "Le nombre d'années"], bonne: 1, explication: "C'est le prix du temps et du risque." },
      { q: "À intérêts composés, l'échéance moyenne :", choix: ["Est indépendante du taux", "Dépend légèrement du taux", "Est toujours égale à la moyenne simple des échéances", "N'existe pas"], bonne: 1, explication: "Contrairement au cas de l'intérêt simple." },
      { q: "Un capital est payable à la date 5. Pour connaître sa valeur à la date 2, on le multiplie par :", choix: ["(1 + i)^3", "(1 + i)^2", "(1 + i)^−3", "(1 + i)^−2"], bonne: 2, explication: "L'exposant est la date d'arrivée moins la date de départ : 2 − 5 = −3." },
      { q: "Une somme est actualisée sur 3 ans : 4 % la première année, 6 % les deux suivantes. On la divise par :", choix: ["1,04 × 1,06²", "1,05³", "1,04 + 2 × 1,06", "1,16"], bonne: 0, explication: "Chaque taux garde sa durée : une année à 4 %, deux années à 6 %." },
      { q: "Prix comptant 8 000 DH, ou 4 200 DH à la commande et 4 200 DH dans un an. Le taux annuel caché est :", choix: ["5 %", "Environ 10,5 %", "2,5 %", "Environ 21 %"], bonne: 1, explication: "L'acheteur emprunte 3 800 DH et rend 4 200 DH : 4 200 / 3 800 − 1 ≈ 10,5 %." },
    ],
  },

  5: {
    titre: "Les annuités constantes : valeur acquise",
    description: "Valeur acquise d'une suite d'annuités constantes : formule, constitution d'un capital, calcul de n et de i, annuités de début de période, exercices corrigés.",
    resume: md`
## L'essentiel — Annuités constantes : valeur acquise

- **Annuités** : versements à intervalles réguliers (année, semestre, mois) ; par défaut en **fin de période**.
- **Valeur acquise** à la date du dernier versement : $V_n = a \times \dfrac{(1+i)^n - 1}{i}$ (somme d'une suite géométrique).
- **Versement pour constituer un capital** : $a = V_n \times \dfrac{i}{(1+i)^n - 1}$ (épargne, fonds d'amortissement).
- **Nombre de versements** : $n = \dfrac{\ln(1 + V_n i / a)}{\ln(1+i)}$ ; si $n$ n'est pas entier, dernier versement **réduit** ou versement **complémentaire**.
- **Taux** : par essais puis **interpolation linéaire**.
- **Début de période** : $V_n' = a(1+i) \times \dfrac{(1+i)^n - 1}{i}$.
- À une date ultérieure : multiplier par $(1+i)^p$.
- Progression géométrique de raison $(1+r)$ : $V_n = a\,\dfrac{(1+i)^n - (1+r)^n}{i - r}$.
- Toujours faire correspondre **période des versements** et **taux** (taux équivalent si besoin).
- **Entre deux dates** : calculer $V_n$, puis multiplier par $(1 + i\,p/q)$ ou $(1+i)^{p/q}$ ; $n$ reste le **nombre de versements**.
- **Paliers** : un groupe par montant constant, ou superposition d'un versement de base et d'un supplément.
- **Progression arithmétique** de raison $r$ : $V_n = \left(a + \dfrac{r}{i}\right)\dfrac{(1+i)^n - 1}{i} - \dfrac{n\,r}{i}$.
`,
    exercices: md`
### Exercice 2 — Le fonds de renouvellement d'une machine

Une conserverie de Safi devra remplacer dans 6 ans une machine dont le coût est estimé à 900 000 DH. Elle décide de constituer un fonds en plaçant chaque année la même somme, à 7 %.

1. Quelle somme doit-elle placer à la fin de chaque année ?
2. Même question si les versements ont lieu au début de chaque année (le fonds devant atteindre 900 000 DH à la fin de la 6ᵉ année).
3. Quel est le montant total des intérêts dans le premier cas ?

<details><summary>Voir le corrigé</summary>

**1)** $\dfrac{1{,}07^6 - 1}{0{,}07} = 7{,}153291$ ; $a = 900\,000 / 7{,}153291 \approx \mathbf{125\,816{,}22\ DH}$.

**2)** $a' = 900\,000 / (7{,}153291 \times 1{,}07) \approx \mathbf{117\,585{,}25\ DH}$ : chaque versement étant placé un an de plus, l'effort annuel est plus faible.

**3)** Versements : $6 \times 125\,816{,}22 = 754\,897{,}32$ DH ; intérêts : $900\,000 - 754\,897{,}32 = \mathbf{145\,102{,}68\ DH}$.

</details>

### Exercice 3 — Épargne indexée et épargne retraite

1. Un salarié verse 12 000 DH à la fin de la première année, puis augmente son versement de 3 % par an pendant 10 ans au total. Le placement rapporte 5 %. Calculez la valeur acquise et comparez avec 10 versements constants de 12 000 DH.
2. Une salariée de 35 ans verse 1 500 DH à la fin de chaque mois jusqu'à 60 ans (25 ans), au taux mensuel de 0,5 %. Quel capital aura-t-elle constitué ? Quelle part provient des intérêts ?

<details><summary>Voir le corrigé</summary>

**1)** $V = 12\,000 \times \dfrac{1{,}05^{10} - 1{,}03^{10}}{0{,}05 - 0{,}03} \approx \mathbf{170\,986{,}95\ DH}$. Avec des versements constants : $12\,000 \times \dfrac{1{,}05^{10} - 1}{0{,}05} \approx 150\,934{,}71$ DH. L'indexation rapporte environ 20 052 DH de plus.

**2)** 300 mensualités : $V = 1\,500 \times \dfrac{1{,}005^{300} - 1}{0{,}005} \approx \mathbf{1\,039\,490{,}94\ DH}$. Versements : $300 \times 1\,500 = 450\,000$ DH ; intérêts : environ **589 491 DH**, soit 57 % du capital final. Sur une longue durée, les intérêts composés dépassent les versements eux-mêmes : c'est tout l'intérêt de commencer à épargner tôt.

</details>

### Exercice 4 — Un capital, quatre dates

Un artisan de Sefrou verse 14 000 DH le 30 juin de chaque année, du 30 juin 2028 au 30 juin 2036, au taux annuel de 5,5 %.

1. Combien de versements effectue-t-il ?
2. Calculez le capital au 30 juin 2036.
3. Calculez le capital au 31 janvier 2037, par les deux solutions (sept mois).
4. Calculez le capital au 30 juin 2039, sans nouveau versement.

<details><summary>Voir le corrigé</summary>

**1)** De 2028 à 2036, il y a $2036 - 2028 + 1 = \mathbf{9}$ versements. Oublier le « + 1 » est l'erreur la plus fréquente.

**2)** $V_9 = 14\,000 \times \dfrac{1{,}055^9 - 1}{0{,}055} = 14\,000 \times 11{,}256260 \approx \mathbf{157\,587{,}63\ DH}$.

**3)** Sept mois après le dernier versement :
- solution rationnelle : $157\,587{,}63 \times (1 + 0{,}055 \times 7/12) \approx \mathbf{162\,643{,}57\ DH}$ ;
- solution commerciale : $157\,587{,}63 \times 1{,}055^{7/12} \approx \mathbf{162\,587{,}09\ DH}$.

**4)** Trois années entières après le dernier versement : $157\,587{,}63 \times 1{,}055^3 \approx \mathbf{185\,045{,}92\ DH}$.

</details>

### Exercice 5 — Trois façons d'atteindre le même capital

Une infirmière d'Errachidia épargne à 6 % pendant 7 ans. **Plan A** : 8 000 DH par an pendant 3 ans, puis 12 000 DH par an pendant 4 ans.

1. Calculez le capital obtenu avec le plan A à la date du dernier versement.
2. **Plan B** : quel versement **constant** pendant 7 ans donnerait le même capital ?
3. **Plan C** : le premier versement est de 8 000 DH et augmente chaque année du même montant $r$. Calculez $r$ pour obtenir le même capital.

<details><summary>Voir le corrigé</summary>

**1)** Premier groupe : $8\,000 \times 3{,}1836 \times 1{,}06^4 \approx 32\,153{,}77$ DH. Second groupe : $12\,000 \times 4{,}374616 \approx 52\,495{,}39$ DH. Total : $\mathbf{84\,649{,}17\ DH}$.

**2)** $a = \dfrac{84\,649{,}17}{8{,}393838} \approx \mathbf{10\,084{,}68\ DH}$ par an. Ce n'est pas la moyenne des versements du plan A ($72\,000 / 7 \approx 10\,285{,}71$ DH) : avec un versement constant, l'argent arrive plus tôt, il faut donc verser un peu moins.

**3)** On développe la formule des versements en progression arithmétique :

$$V_7 = 8\,000 \times 8{,}393838 + r \times \frac{8{,}393838 - 7}{0{,}06} = 84\,649{,}17$$

$$r = \frac{84\,649{,}17 - 67\,150{,}70}{23{,}2306} \approx \mathbf{753{,}25\ DH}$$

Le dernier versement du plan C serait de $8\,000 + 6 \times 753{,}25 \approx 12\,519{,}50$ DH.

</details>

### Exercice 6 — Sujet d'examen : l'épargne interrompue

Rachida, à Mohammedia, verse 1 200 DH à la fin de chaque mois pendant 10 ans sur un plan rémunéré à 0,4 % par mois. Elle arrête alors ses versements pendant 2 ans, au même taux. Ensuite, le taux passe à 0,35 % par mois et elle reprend des versements mensuels constants pendant 8 ans. Elle vise 450 000 DH à la fin.

1. Quel capital a-t-elle au bout de 10 ans ? Au bout de 12 ans ?
2. Que devient ce capital au bout de 20 ans, sans compter les nouveaux versements ?
3. Quelle mensualité doit-elle verser pendant les 8 dernières années ?
4. Quelle part du capital final vient des intérêts ?

<details><summary>Voir le corrigé</summary>

**1)** 120 versements : $1\,200 \times \dfrac{1{,}004^{120} - 1}{0{,}004} \approx \mathbf{184\,358{,}35\ DH}$. Après 24 mois sans versement : $184\,358{,}35 \times 1{,}004^{24} \approx \mathbf{202\,895{,}27\ DH}$.

**2)** Huit ans font 96 mois au nouveau taux : $202\,895{,}27 \times 1{,}0035^{96} \approx \mathbf{283\,752{,}76\ DH}$.

**3)** Il manque $450\,000 - 283\,752{,}76 = 166\,247{,}24$ DH, à constituer en 96 versements :

$$a = \frac{166\,247{,}24}{(1{,}0035^{96} - 1)/0{,}0035} = \frac{166\,247{,}24}{113{,}862391} \approx \mathbf{1\,460{,}07\ DH\ par\ mois}$$

**4)** Rachida aura versé $120 \times 1\,200 + 96 \times 1\,460{,}07 \approx 284\,166{,}87$ DH. Les intérêts représentent $450\,000 - 284\,166{,}87 \approx 165\,833{,}13$ DH, soit environ $\mathbf{36{,}9\,\%}$ du capital final. Chaque étape garde son propre taux : le premier capital ne passe au taux de 0,35 % qu'à partir de la 13e année.

</details>
`,
    qcm: [
      { q: "La valeur acquise de n annuités constantes de fin de période est :", choix: ["a × n", "a × [(1 + i)^n − 1] / i", "a × [1 − (1 + i)^−n] / i", "a (1 + i)^n"], bonne: 1, explication: "Somme d'une suite géométrique de raison (1 + i)." },
      { q: "Valeur acquise de 3 versements de 1 000 DH à 10 %, en fin d'année ?", choix: ["3 000 DH", "3 310 DH", "3 300 DH", "3 641 DH"], bonne: 1, explication: "1 000 × (1,1² + 1,1 + 1) = 1 000 × 3,31 = 3 310 DH." },
      { q: "Des annuités de début de période ont une valeur acquise :", choix: ["Égale à celle de fin de période", "Multipliée par (1 + i) par rapport à la fin de période", "Divisée par (1 + i)", "Toujours nulle"], bonne: 1, explication: "Chaque versement est capitalisé une période de plus." },
      { q: "Pour constituer un capital, le versement périodique est :", choix: ["Vn × i / [(1 + i)^n − 1]", "Vn / n", "Vn × (1 + i)^n", "Vn × i"], bonne: 0, explication: "On inverse la formule de la valeur acquise." },
      { q: "Des versements mensuels doivent être associés à :", choix: ["Un taux annuel", "Un taux mensuel", "N'importe quel taux", "Un taux semestriel"], bonne: 1, explication: "La période du taux doit être celle des versements." },
      { q: "Le taux d'une suite d'annuités se détermine :", choix: ["Par une formule directe", "Par essais puis interpolation linéaire", "En divisant la valeur acquise par n", "Avec la règle des 72"], bonne: 1, explication: "L'équation n'a pas de solution algébrique simple en i." },
      { q: "Si le calcul donne n = 14,3 versements :", choix: ["On garde 14,3 versements", "On prévoit 15 versements dont le dernier réduit (ou 14 et un complément)", "On arrondit à 14 sans ajustement", "Le problème est impossible"], bonne: 1, explication: "Le nombre de versements doit être entier." },
      { q: "La valeur acquise d'une suite d'annuités est toujours :", choix: ["Inférieure à n × a", "Supérieure à n × a (si i > 0)", "Égale à n × a", "Égale à a"], bonne: 1, explication: "Les versements produisent des intérêts." },
      { q: "Le fonds d'amortissement d'une entreprise sert à :", choix: ["Payer les salaires", "Constituer progressivement la somme nécessaire au renouvellement d'un équipement", "Rembourser un découvert", "Verser des dividendes"], bonne: 1, explication: "C'est une application de la valeur acquise." },
      { q: "Un capital constitué laissé placé p périodes après le dernier versement est multiplié par :", choix: ["(1 + i)^p", "(1 + i)^−p", "p × i", "1 + p"], bonne: 0, explication: "Il est capitalisé pendant p périodes supplémentaires." },
      { q: "Des versements annuels ont lieu du 1er mars 2027 au 1er mars 2035. Leur nombre est :", choix: ["8", "10", "7", "9"], bonne: 3, explication: "2035 − 2027 + 1 = 9 : on compte le premier et le dernier." },
      { q: "Cinq mois après le dernier de n versements annuels, la valeur acquise se calcule :", choix: ["En capitalisant Vn pendant 5 mois", "En remplaçant n par n + 5/12 dans la formule d'annuités", "En ajoutant 5/12 d'un versement", "En multipliant Vn par 5/12"], bonne: 0, explication: "Le nombre de versements ne change pas ; seul le capital acquis continue de travailler." },
      { q: "4 versements de 1 000 DH puis 4 versements de 1 500 DH équivalent à :", choix: ["8 versements de 1 250 DH", "8 versements de 1 500 DH moins 4 versements de 500 DH à la fin", "8 versements de 1 000 DH plus 500 DH pendant les 4 derniers", "4 versements de 2 500 DH"], bonne: 2, explication: "C'est la méthode de superposition : on ajoute le supplément aux seules périodes concernées." },
    ],
  },

  6: {
    titre: "Les annuités constantes : valeur actuelle",
    description: "Valeur actuelle d'annuités constantes : mensualité d'un crédit, capital empruntable, taux effectif, annuités différées et perpétuités, exercices corrigés.",
    resume: md`
## L'essentiel — Annuités constantes : valeur actuelle

- **Valeur actuelle** (une période avant le premier versement) : $V_0 = a \times \dfrac{1 - (1+i)^{-n}}{i}$ ; et $V_n = V_0(1+i)^n$.
- **Annuité de remboursement** d'un emprunt $V_0$ : $a = V_0 \times \dfrac{i}{1 - (1+i)^{-n}}$ ; **capital empruntable** pour une annuité $a$ donnée : $V_0 = a \times \dfrac{1-(1+i)^{-n}}{i}$.
- Crédits bancaires mensuels : **taux mensuel proportionnel** (taux annuel / 12) en général.
- **Coût du crédit** $= n \times a - V_0$ ; allonger la durée réduit la mensualité mais augmente le coût.
- **Taux effectif** : taux qui égalise la somme réellement reçue (après frais) et la valeur actuelle des remboursements ; par interpolation, puis annualisé (proportionnel ou actuariel) — principe du **TEG**.
- **Début de période** : $V_0' = a(1+i)\dfrac{1-(1+i)^{-n}}{i}$ ; **différé** de $d$ périodes : multiplier par $(1+i)^{-d}$.
- **Perpétuité** : $V_0 = a / i$ ; croissante au taux $g$ : $V_0 = a / (i - g)$ (Gordon-Shapiro).
- **Paliers** : chaque groupe d'annuités constantes est actualisé à la date 0, avec son décalage.
- **Durée** : $n = -\dfrac{\ln(1 - V_0\,i / a)}{\ln(1+i)}$, possible seulement si $a > V_0\,i$ ; la dernière annuité est réduite.
- **Rachat** : capital restant dû à l'**ancien** taux, plus indemnité et frais ; indemnité interdite pour un crédit à la consommation, plafonnée à 2 % du capital restant dû pour l'immobilier (loi 31-08, art. 103 et 132).
`,
    exercices: md`
### Exercice 2 — Crédit immobilier : 15 ans ou 25 ans ?

Un couple de Tétouan emprunte 800 000 DH au taux annuel de 4,8 % (taux mensuel proportionnel), remboursables par mensualités constantes.

1. Calculez la mensualité et le coût total du crédit sur 15 ans, puis sur 25 ans.
2. Commentez le choix de la durée.

<details><summary>Voir le corrigé</summary>

Taux mensuel : $4{,}8\,\% / 12 = 0{,}4\,\%$.

**1)**

| Durée | Mensualité | Total remboursé | Coût du crédit |
|---|---:|---:|---:|
| 15 ans (180 mois) | $800\,000 / \dfrac{1 - 1{,}004^{-180}}{0{,}004} \approx 6\,243{,}32$ | 1 123 797 | **323 797** |
| 25 ans (300 mois) | $800\,000 / \dfrac{1 - 1{,}004^{-300}}{0{,}004} \approx 4\,583{,}98$ | 1 375 193 | **575 193** |

**2)** Passer de 15 à 25 ans réduit la mensualité d'environ 1 659 DH (− 27 %) mais augmente le coût du crédit de plus de 251 000 DH (+ 78 %). La durée longue n'est justifiée que si la mensualité de 15 ans dépasse la capacité de remboursement du ménage (les banques plafonnent en général les échéances à un tiers à 40 % des revenus).

</details>

### Exercice 3 — Crédit-bail et perpétuité

1. Une entreprise de Casablanca prend en crédit-bail une machine de 400 000 DH, remboursée par 16 loyers trimestriels constants payables **d'avance** (le premier à la signature), au taux trimestriel de 2 %. On néglige la valeur résiduelle. Calculez le loyer trimestriel et le coût total du financement.
2. Une association veut financer indéfiniment un prix annuel de 12 000 DH, le premier dans un an, avec un placement à 4 %. Quel capital doit-elle réunir ? Et si le prix doit augmenter de 2 % par an ?

<details><summary>Voir le corrigé</summary>

**1)** Loyers de début de période : $400\,000 = L \times 1{,}02 \times \dfrac{1 - 1{,}02^{-16}}{0{,}02} = L \times 1{,}02 \times 13{,}577709$, d'où $L \approx \mathbf{28\,882{,}40\ DH}$. Coût : $16 \times 28\,882{,}40 - 400\,000 \approx \mathbf{62\,118{,}44\ DH}$.

**2)** Perpétuité constante : $12\,000 / 0{,}04 = \mathbf{300\,000\ DH}$. Perpétuité croissante : $12\,000 / (0{,}04 - 0{,}02) = \mathbf{600\,000\ DH}$ : la croissance double le capital nécessaire.

</details>

### Exercice 4 — Trois paliers d'annuités

Une société de Midelt emprunte 250 000 DH à 9 %, remboursables en 6 annuités de fin d'année : deux de $x$, deux de $2x$ et deux de $3x$.

1. Écrivez l'équation d'équivalence à la date 0.
2. Calculez $x$ et les trois niveaux d'annuité.
3. Calculez le total des intérêts et comparez avec 6 annuités constantes.

<details><summary>Voir le corrigé</summary>

**1)** Deux annuités de 1 DH valent $\dfrac{1 - 1{,}09^{-2}}{0{,}09} \approx 1{,}759111$ une période avant la première. On actualise le deuxième groupe de 2 ans et le troisième de 4 ans :

$$250\,000 = 1{,}759111\,x \left(1 + 2 \times 1{,}09^{-2} + 3 \times 1{,}09^{-4}\right)$$

**2)** La parenthèse vaut 4,808636, le coefficient total 8,458925, donc $x \approx \mathbf{29\,554{,}58\ DH}$. Les annuités sont de 29 554,58 DH, 59 109,17 DH et 88 663,75 DH.

**3)** Total versé : $2x + 4x + 6x = 12x \approx 354\,655{,}01$ DH, soit $\mathbf{104\,655{,}01\ DH}$ d'intérêts. Avec des annuités constantes : $a = 250\,000 / 4{,}485919 \approx 55\,729{,}95$ DH et 84 379,70 DH d'intérêts. Les paliers coûtent plus cher, car le capital est remboursé plus tard ; en échange, les premières annuités sont plus légères.

</details>

### Exercice 5 — Combien de temps durera ce capital ?

À 60 ans, un commerçant de Berrechid place 500 000 DH à 5 % l'an. Il veut retirer 58 000 DH à la fin de chaque année.

1. Pendant combien d'années pourra-t-il faire ce retrait complet ?
2. Quel sera le dernier retrait, un an plus tard ?
3. Quel retrait annuel lui permettrait de tenir exactement 20 ans ?
4. Quel retrait pourrait-il faire indéfiniment ?

<details><summary>Voir le corrigé</summary>

**1)** $n = -\dfrac{\ln(1 - 500\,000 \times 0{,}05 / 58\,000)}{\ln 1{,}05} \approx 11{,}56$. Il pourra faire **11 retraits complets**.

**2)** Après 11 retraits, il reste $500\,000 \times 1{,}05^{11} - 58\,000 \times \dfrac{1{,}05^{11} - 1}{0{,}05} \approx 31\,176{,}02$ DH. Un an plus tard, ce reste vaut $31\,176{,}02 \times 1{,}05 \approx \mathbf{32\,734{,}82\ DH}$ : c'est le dernier retrait.

**3)** $a = \dfrac{500\,000}{12{,}462210} \approx \mathbf{40\,121{,}29\ DH}$ par an.

**4)** Un retrait perpétuel ne consomme que les intérêts : $500\,000 \times 0{,}05 = \mathbf{25\,000\ DH}$ par an. Le capital resterait intact.

</details>

### Exercice 6 — Sujet d'examen : faut-il racheter ce crédit ?

Les époux Idrissi, à Témara, ont emprunté 600 000 DH sur 20 ans au taux annuel de 5,4 % (taux mensuel proportionnel), par mensualités constantes. Après la 72e mensualité, une autre banque leur propose 4,2 % (taux proportionnel) sur la durée restante. Le contrat prévoit une indemnité égale à un mois d'intérêts sur le capital restant dû. Les frais du nouveau dossier sont de 6 000 DH. Indemnité et frais sont ajoutés au nouveau prêt.

1. Calculez la mensualité du premier prêt et le capital restant dû après la 72e mensualité.
2. Calculez l'indemnité et vérifiez qu'elle respecte le plafond de la loi 31-08.
3. Calculez le nouveau capital et la nouvelle mensualité.
4. Le rachat est-il avantageux ?
5. S'ils gardent l'ancienne mensualité, en combien de mois auront-ils tout remboursé ?

<details><summary>Voir le corrigé</summary>

**1)** Taux mensuel : $5{,}4\,\% / 12 = 0{,}45\,\%$. Mensualité : $600\,000 / 146{,}573495 \approx \mathbf{4\,093{,}51\ DH}$. Il reste $240 - 72 = 168$ mensualités :

$$C_{72} = 4\,093{,}51 \times \frac{1 - 1{,}0045^{-168}}{0{,}0045} \approx \mathbf{481\,817{,}21\ DH}$$

**2)** Un mois d'intérêts : $481\,817{,}21 \times 0{,}0045 \approx \mathbf{2\,168{,}18\ DH}$. Le plafond est de $2\,\% \times 481\,817{,}21 \approx 9\,636{,}34$ DH : l'indemnité est inférieure, elle est donc régulière ✔.

**3)** Nouveau capital : $481\,817{,}21 + 2\,168{,}18 + 6\,000 = \mathbf{489\,985{,}39\ DH}$. Au taux de $4{,}2\,\% / 12 = 0{,}35\,\%$ sur 168 mois : $m' = 489\,985{,}39 / 126{,}854984 \approx \mathbf{3\,862{,}56\ DH}$.

**4)** L'économie est de $4\,093{,}51 - 3\,862{,}56 = 230{,}95$ DH par mois, soit environ **38 800 DH** sur 168 mois, frais et indemnité déjà payés. En valeur actuelle au nouveau taux, le gain est d'environ 29 297 DH : le rachat est **avantageux**.

**5)** $n = -\dfrac{\ln(1 - 489\,985{,}39 \times 0{,}0035 / 4\,093{,}51)}{\ln 1{,}0035} \approx 155{,}4$ mois, soit **156 mensualités** au lieu de 168 (la dernière est réduite). Ils finiraient 12 mois plus tôt.

</details>
`,
    qcm: [
      { q: "La valeur actuelle de n annuités constantes de fin de période est :", choix: ["a × [(1 + i)^n − 1] / i", "a × [1 − (1 + i)^−n] / i", "a × n", "a / i"], bonne: 1, explication: "On actualise chaque versement et on somme la suite géométrique." },
      { q: "La valeur actuelle est calculée :", choix: ["À la date du dernier versement", "Une période avant le premier versement", "À la date du premier versement", "Au milieu de la durée"], bonne: 1, explication: "C'est la date d'origine de l'emprunt." },
      { q: "Un taux annuel de 6 % donne un taux mensuel proportionnel de :", choix: ["0,6 %", "0,5 %", "0,487 %", "6 %"], bonne: 1, explication: "6 % / 12 = 0,5 %." },
      { q: "Allonger la durée d'un crédit, à taux égal :", choix: ["Augmente la mensualité et le coût", "Diminue la mensualité et augmente le coût total", "Diminue le coût total", "Ne change rien"], bonne: 1, explication: "Les intérêts courent plus longtemps." },
      { q: "Le coût total d'un crédit est :", choix: ["La mensualité", "n × mensualité − capital emprunté", "Le capital emprunté", "Le taux × la durée"], bonne: 1, explication: "C'est le total des intérêts payés." },
      { q: "Des frais de dossier prélevés au départ :", choix: ["Diminuent le taux effectif", "Augmentent le taux effectif", "N'ont pas d'effet", "Réduisent les mensualités"], bonne: 1, explication: "L'emprunteur reçoit moins pour les mêmes remboursements." },
      { q: "La valeur actuelle d'une rente perpétuelle de 6 000 DH par an à 5 % est :", choix: ["30 000 DH", "120 000 DH", "300 000 DH", "6 300 DH"], bonne: 1, explication: "6 000 / 0,05 = 120 000 DH." },
      { q: "Pour une suite d'annuités dont le premier versement a lieu dans 4 ans, la formule usuelle donne la valeur à la date :", choix: ["0", "3", "4", "n"], bonne: 1, explication: "Une période avant le premier versement ; il faut ensuite actualiser de 3 périodes." },
      { q: "Des loyers payables d'avance ont une valeur actuelle :", choix: ["Plus faible que des loyers de fin de période", "Multipliée par (1 + i) par rapport à la fin de période", "Identique", "Nulle"], bonne: 1, explication: "Chaque loyer est payé une période plus tôt." },
      { q: "La formule de Gordon-Shapiro V0 = a / (i − g) suppose :", choix: ["g > i", "g < i", "g = i", "i = 0"], bonne: 1, explication: "Sinon la valeur actuelle serait infinie." },
      { q: "Un emprunt de 50 000 DH à 10 % ne sera jamais remboursé si l'annuité est de :", choix: ["6 000 DH", "8 000 DH", "5 000 DH", "10 000 DH"], bonne: 2, explication: "5 000 DH couvrent juste l'intérêt annuel (50 000 × 10 %) : le capital ne diminue pas." },
      { q: "Lors d'un rachat de crédit, le capital restant dû se calcule :", choix: ["Au taux de l'ancien prêt", "Au taux du nouveau prêt", "À la moyenne des deux taux", "Sans taux, en retirant les mensualités payées"], bonne: 0, explication: "C'est la valeur actuelle des mensualités restantes au taux du contrat d'origine." },
      { q: "Selon la loi 31-08, le remboursement anticipé d'un crédit à la consommation :", choix: ["Est interdit la première année", "Coûte 2 % du capital restant dû", "Coûte un mois d'intérêts", "Se fait sans indemnité"], bonne: 3, explication: "Article 103. L'indemnité plafonnée à 2 % concerne le crédit immobilier, si le contrat la prévoit (article 132)." },
    ],
  },

  7: {
    titre: "Les emprunts indivis : amortissements et annuités constants",
    description: "Emprunts indivis : tableaux d'amortissement à amortissements constants ou annuités constantes, relations entre amortissements, capital restant dû.",
    resume: md`
## L'essentiel — Les emprunts indivis

- Emprunt **indivis** : un seul prêteur. Chaque annuité = **intérêt + amortissement** : $a_k = I_k + A_k$, avec $I_k = C_{k-1} \times i$ (capital restant dû en début de période).
- Contrôles : $\sum A_k = V_0$ ; dernier capital restant dû **nul** ; $\sum a_k = V_0 + \sum I_k$.
- **Amortissements constants** : $A = V_0 / n$ ; annuités **décroissantes** (progression arithmétique de raison $-A\,i$) ; total des intérêts $= V_0\,i\,\dfrac{n+1}{2}$.
- **Annuités constantes** : $a = V_0\,\dfrac{i}{1 - (1+i)^{-n}}$ ; amortissements **croissants** en progression **géométrique** : $A_{k+1} = A_k(1+i)$.
- $A_1 = a - V_0\,i = V_0\,\dfrac{i}{(1+i)^n - 1}$ ; $A_n = \dfrac{a}{1+i}$.
- **Capital restant dû** après $p$ annuités : $C_p = a\,\dfrac{1 - (1+i)^{-(n-p)}}{i}$.
- Amortissements constants : plus lourds au début, moins d'intérêts ; annuités constantes : charge régulière, plus d'intérêts. Même valeur actuelle au même taux.
- **Toujours vrai**, quel que soit le mode : $\sum A_k = V_0$ et dernière annuité $= A_n (1+i)$.
- **Différé partiel** : intérêts payés, dette inchangée ; **différé total** : dette portée à $V_0(1+i)^d$.
- **Reconstituer un emprunt** : $(1+i)^p = A_{k+p}/A_k$ et $a = A_1(1+i)^n$.
- **Dette entre deux échéances** : capital restant dû après la dernière annuité payée, augmenté des intérêts courus.
`,
    exercices: md`
### Exercice 2 — Reconstituer un emprunt à partir de deux amortissements

Un emprunt remboursable par 8 annuités constantes présente un premier amortissement de 40 000 DH et un troisième amortissement de 46 656 DH.

1. Calculez le taux de l'emprunt.
2. Calculez le montant emprunté et l'annuité.
3. Calculez le dernier amortissement.

<details><summary>Voir le corrigé</summary>

**1)** $A_3 = A_1 (1+i)^2$, donc $(1+i)^2 = 46\,656 / 40\,000 = 1{,}1664$, d'où $1 + i = 1{,}08$ et $i = \mathbf{8\,\%}$.

**2)** $V_0 = \sum A_k = A_1 \times \dfrac{1{,}08^8 - 1}{0{,}08} = 40\,000 \times 10{,}636628 \approx \mathbf{425\,465{,}11\ DH}$. Annuité : $a = A_1 + V_0\,i = 40\,000 + 34\,037{,}21 = \mathbf{74\,037{,}21\ DH}$ (vérification : $425\,465{,}11 \times 0{,}08 / (1 - 1{,}08^{-8}) \approx 74\,037{,}21$ ✔).

**3)** $A_8 = A_1 \times 1{,}08^7 \approx 40\,000 \times 1{,}713824 \approx \mathbf{68\,552{,}97\ DH}$, ou $a / 1{,}08 \approx 68\,552{,}97$ DH ✔.

</details>

### Exercice 3 — Les premières mensualités d'un crédit à la consommation

Un crédit de 120 000 DH est remboursable en 36 mensualités constantes au taux mensuel de 0,75 %.

1. Calculez la mensualité.
2. Présentez les trois premières lignes du tableau d'amortissement.
3. Calculez le capital restant dû après la 12ᵉ mensualité, sans construire le tableau.

<details><summary>Voir le corrigé</summary>

**1)** $m = 120\,000 \times \dfrac{0{,}0075}{1 - 1{,}0075^{-36}} \approx \mathbf{3\,815{,}97\ DH}$.

**2)**

| Mois | Capital début | Intérêt | Amortissement | Mensualité | Capital fin |
|:--:|---:|---:|---:|---:|---:|
| 1 | 120 000,00 | 900,00 | 2 915,97 | 3 815,97 | 117 084,03 |
| 2 | 117 084,03 | 878,13 | 2 937,84 | 3 815,97 | 114 146,19 |
| 3 | 114 146,19 | 856,10 | 2 959,87 | 3 815,97 | 111 186,32 |

Contrôle : $2\,937{,}84 \approx 2\,915{,}97 \times 1{,}0075$ ✔.

**3)** Il reste 24 mensualités : $C_{12} = 3\,815{,}97 \times \dfrac{1 - 1{,}0075^{-24}}{0{,}0075} \approx \mathbf{83\,528{,}33\ DH}$. Après un an, l'emprunteur n'a remboursé qu'environ 36 472 DH de capital sur 45 792 DH versés : au début d'un crédit, les mensualités sont surtout composées d'intérêts.

</details>

### Exercice 4 — Des amortissements imposés

Une auberge de Chefchaouen emprunte 150 000 DH à 7,5 %, remboursables en 5 annuités de fin d'année. Les quatre premiers amortissements sont de 20 000, 30 000, 24 000 et 36 000 DH.

1. Calculez le dernier amortissement et la première annuité.
2. Présentez le tableau d'amortissement.
3. Vérifiez la dernière annuité par une formule directe.

<details><summary>Voir le corrigé</summary>

**1)** Les amortissements remboursent tout le capital : $A_5 = 150\,000 - (20\,000 + 30\,000 + 24\,000 + 36\,000) = \mathbf{40\,000\ DH}$. Première annuité : $150\,000 \times 0{,}075 + 20\,000 = 11\,250 + 20\,000 = \mathbf{31\,250\ DH}$.

**2)**

| Année | Capital début | Intérêt | Amortissement | Annuité | Capital fin |
|:--:|---:|---:|---:|---:|---:|
| 1 | 150 000 | 11 250 | 20 000 | 31 250 | 130 000 |
| 2 | 130 000 | 9 750 | 30 000 | 39 750 | 100 000 |
| 3 | 100 000 | 7 500 | 24 000 | 31 500 | 76 000 |
| 4 | 76 000 | 5 700 | 36 000 | 41 700 | 40 000 |
| 5 | 40 000 | 3 000 | 40 000 | 43 000 | 0 |
| **Total** | | **37 200** | **150 000** | **187 200** | |

**3)** $a_5 = A_5 (1+i) = 40\,000 \times 1{,}075 = \mathbf{43\,000\ DH}$ ✔. Les annuités n'ont ici aucune régularité : aucune formule d'annuité constante ne s'applique, il faut construire le tableau ligne par ligne.

</details>

### Exercice 5 — Reconstituer un emprunt

Dans le tableau d'un emprunt à annuités constantes, on lit : premier intérêt 27 000 DH, premier amortissement 27 202,31 DH, capital emprunté 300 000 DH.

1. Calculez le taux, l'annuité et la durée.
2. Calculez le troisième amortissement.
3. Quel capital a été remboursé après 5 annuités ? Combien reste-t-il à payer ?

<details><summary>Voir le corrigé</summary>

**1)** $i = 27\,000 / 300\,000 = \mathbf{9\,\%}$. Annuité : $27\,000 + 27\,202{,}31 = \mathbf{54\,202{,}31\ DH}$. Durée : $n = \dfrac{\ln(54\,202{,}31 / 27\,202{,}31)}{\ln 1{,}09} \approx \mathbf{8\ ans}$.

**2)** $A_3 = A_1 \times 1{,}09^2 = 27\,202{,}31 \times 1{,}1881 \approx \mathbf{32\,319{,}06\ DH}$.

**3)** Capital remboursé : $27\,202{,}31 \times \dfrac{1{,}09^5 - 1}{0{,}09} \approx \mathbf{162\,797{,}95\ DH}$. Reste dû : $300\,000 - 162\,797{,}95 = \mathbf{137\,202{,}05\ DH}$. Contrôle par les 3 annuités restantes : $54\,202{,}31 \times 2{,}531295 \approx 137\,202{,}02$ DH ✔ (à quelques centimes près).

</details>

### Exercice 6 — Sujet d'examen : l'emprunt d'une clinique

La clinique « Al Amal » (Safi) emprunte 600 000 DH à 8,5 %. La première année, elle ne paie que les intérêts. Elle rembourse ensuite par 7 annuités constantes.

1. Calculez le versement de la première année et l'annuité constante.
2. Présentez les **deux premières** et les **deux dernières** lignes d'amortissement, sans construire tout le tableau.
3. Calculez le coût total de l'emprunt.
4. Juste après la 4e annuité constante, la clinique rembourse tout, avec une indemnité de 1,5 % du capital restant dû. Combien verse-t-elle ? Quelle économie apparente réalise-t-elle ?

<details><summary>Voir le corrigé</summary>

**1)** Première année : $600\,000 \times 0{,}085 = \mathbf{51\,000\ DH}$. La dette reste de 600 000 DH. Annuité : $a = 600\,000 / 5{,}118514 \approx \mathbf{117\,221{,}53\ DH}$.

**2)** Les premières lignes se calculent normalement. Pour les dernières, on part de $A_7 = a / 1{,}085$ et de $A_6 = A_7 / 1{,}085$.

| Annuité constante n° | Capital début | Intérêt | Amortissement | Annuité | Capital fin |
|:--:|---:|---:|---:|---:|---:|
| 1 | 600 000,00 | 51 000,00 | 66 221,53 | 117 221,53 | 533 778,47 |
| 2 | 533 778,47 | 45 371,17 | 71 850,36 | 117 221,53 | 461 928,11 |
| 6 | 207 612,75 | 17 647,08 | 99 574,45 | 117 221,53 | 108 038,30 |
| 7 | 108 038,30 | 9 183,26 | 108 038,30 | 117 221,56 | 0,00 |

Contrôle : $A_7 = 117\,221{,}53 / 1{,}085 \approx 108\,038{,}28$ DH ✔ (aux arrondis près) ; le capital au début de la 6e ligne est $A_6 + A_7$.

**3)** Intérêts : $51\,000 + (7 \times 117\,221{,}53 - 600\,000) \approx \mathbf{271\,550{,}71\ DH}$.

**4)** Il reste 3 annuités : $C = 117\,221{,}53 \times 2{,}554022 \approx 299\,386{,}41$ DH. Indemnité : 4 490,80 DH. Versement total : $\mathbf{303\,877{,}21\ DH}$. Sans remboursement anticipé, elle aurait payé $3 \times 117\,221{,}53 = 351\,664{,}59$ DH : l'économie apparente est de **47 787,38 DH**. Elle n'est qu'apparente, car la clinique se prive tout de suite de 303 877,21 DH, qui auraient pu être placés ou investis.

</details>
`,
    qcm: [
      { q: "Dans un emprunt indivis, l'intérêt de la période k est calculé sur :", choix: ["Le capital initial", "Le capital restant dû en début de période", "L'annuité", "Le capital restant dû en fin de période"], bonne: 1, explication: "I_k = C_(k−1) × i." },
      { q: "Emprunt de 300 000 DH sur 5 ans par amortissements constants : l'amortissement annuel est :", choix: ["75 000 DH", "60 000 DH", "300 000 DH", "50 000 DH"], bonne: 1, explication: "300 000 / 5 = 60 000 DH." },
      { q: "Avec des amortissements constants, les annuités sont :", choix: ["Constantes", "Décroissantes", "Croissantes", "Nulles"], bonne: 1, explication: "L'intérêt baisse chaque année avec le capital restant dû." },
      { q: "Avec des annuités constantes, les amortissements :", choix: ["Sont constants", "Croissent en progression géométrique de raison (1 + i)", "Décroissent", "Croissent en progression arithmétique"], bonne: 1, explication: "A_(k+1) = A_k (1 + i)." },
      { q: "Le dernier amortissement d'un emprunt à annuités constantes est égal à :", choix: ["a × (1 + i)", "a / (1 + i)", "V0 / n", "a − V0 i"], bonne: 1, explication: "Le dernier intérêt porte sur A_n lui-même : a = A_n (1 + i)." },
      { q: "Le premier amortissement d'un emprunt à annuités constantes est :", choix: ["a − V0 × i", "a + V0 × i", "V0 / n", "a / n"], bonne: 0, explication: "La première annuité paie d'abord l'intérêt sur V0." },
      { q: "Le capital restant dû après p annuités constantes est égal à :", choix: ["V0 − p × a", "La valeur actuelle des n − p annuités restantes", "p × A1", "V0 (1 + i)^p"], bonne: 1, explication: "C_p = a [1 − (1 + i)^−(n−p)] / i." },
      { q: "Emprunt de 100 000 DH, 4 ans, 10 %, amortissements constants. Première annuité ?", choix: ["25 000 DH", "35 000 DH", "31 547 DH", "10 000 DH"], bonne: 1, explication: "Amortissement 25 000 + intérêt 10 000 = 35 000 DH." },
      { q: "Au même taux, le total des intérêts est plus élevé avec :", choix: ["Les amortissements constants", "Les annuités constantes", "Les deux sont égaux", "Cela dépend du montant"], bonne: 1, explication: "Le capital est remboursé plus lentement au début." },
      { q: "La somme de tous les amortissements d'un emprunt est égale :", choix: ["Au total des annuités", "Au capital emprunté", "Au total des intérêts", "À la dernière annuité"], bonne: 1, explication: "Les amortissements remboursent le capital." },
      { q: "Un emprunt de 80 000 DH à 5 % est amorti par 10 000, 20 000, 22 000 et x. La dernière annuité est :", choix: ["28 000 DH", "29 400 DH", "32 000 DH", "26 600 DH"], bonne: 1, explication: "x = 80 000 − 52 000 = 28 000 ; dernière annuité = 28 000 × 1,05 = 29 400 DH." },
      { q: "Pendant un différé total de 2 ans à 10 %, une dette de 100 000 DH devient :", choix: ["100 000 DH", "110 000 DH", "120 000 DH", "121 000 DH"], bonne: 3, explication: "Les intérêts sont capitalisés : 100 000 × 1,1² = 121 000 DH." },
      { q: "Dans un emprunt à annuités constantes, a = 1,5 × A1 et i = 7 %. La durée est d'environ :", choix: ["6 ans", "3 ans", "10 ans", "15 ans"], bonne: 0, explication: "a = A1 (1 + i)^n, donc n = ln 1,5 / ln 1,07 ≈ 6 ans." },
    ],
  },

  8: {
    titre: "Le remboursement in fine et le choix d'investissement",
    description: "Emprunt in fine et fonds d'amortissement, puis choix d'investissement : VAN, TRI, délai de récupération et indice de profitabilité, avec exercices corrigés.",
    resume: md`
## L'essentiel — In fine et choix d'investissement

- **In fine** : intérêts $V_0\,i$ chaque période, capital remboursé en totalité à la dernière échéance ; total des intérêts $= n\,V_0\,i$ (le plus coûteux, mais trésorerie ménagée).
- In fine + **fonds d'amortissement** au taux $i'$ : effort annuel $= V_0\,i + V_0\,\dfrac{i'}{(1+i')^n - 1}$ ; si $i' = i$, il est égal à l'annuité constante.
- Projet d'investissement : $I_0$ (investissement + BFR), flux nets $CF_k$, valeur résiduelle et récupération du BFR en fin de projet.
- **VAN** $= -I_0 + \sum CF_k(1+i)^{-k}$ : on accepte si **VAN > 0** ; entre projets exclusifs, la plus forte VAN.
- **TRI** : taux qui annule la VAN (essais + interpolation) ; on accepte si TRI > taux exigé.
- **Délai de récupération** (simple ou actualisé) : critère de liquidité et de risque, pas de rentabilité.
- **Indice de profitabilité** $IP = 1 + \text{VAN}/I_0$ : valeur créée par dirham investi.
- En cas de **conflit VAN / TRI**, on privilégie la **VAN** (hypothèse de réinvestissement au taux d'actualisation).
- **Valeurs limites** (VAN nulle) : flux minimal $= \dfrac{I_0 - VR(1+i)^{-n}}{[1-(1+i)^{-n}]/i}$ ; prix maximal $= I_0 + \text{VAN}$.
- **Modes d'emprunt** : au taux de l'emprunt, ils ont tous la même valeur actuelle ; l'in fine n'est avantageux que si l'argent gardé rapporte plus que ce taux.
`,
    exercices: md`
### Exercice 2 — In fine et fonds d'amortissement

Une société emprunte 400 000 DH sur 4 ans au taux de 6 %, remboursables in fine. Elle constitue en parallèle un fonds d'amortissement par versements annuels de fin d'année, rémunéré à 6 %.

1. Présentez le tableau de l'emprunt in fine et le total des intérêts.
2. Calculez le versement annuel au fonds et l'effort annuel total.
3. Comparez avec l'annuité constante du même emprunt. Que constatez-vous ?

<details><summary>Voir le corrigé</summary>

**1)**

| Année | Capital dû | Intérêt | Amortissement | Annuité |
|:--:|---:|---:|---:|---:|
| 1 | 400 000 | 24 000 | 0 | 24 000 |
| 2 | 400 000 | 24 000 | 0 | 24 000 |
| 3 | 400 000 | 24 000 | 0 | 24 000 |
| 4 | 400 000 | 24 000 | 400 000 | 424 000 |

Total des intérêts : **96 000 DH**.

**2)** Versement au fonds : $400\,000 \times \dfrac{0{,}06}{1{,}06^4 - 1} \approx 91\,436{,}60$ DH. Effort annuel : $24\,000 + 91\,436{,}60 = \mathbf{115\,436{,}60\ DH}$.

**3)** Annuité constante : $400\,000 \times \dfrac{0{,}06}{1 - 1{,}06^{-4}} \approx 115\,436{,}60$ DH : **exactement le même effort**. Lorsque le fonds rapporte le même taux que l'emprunt, l'in fine accompagné d'un fonds équivaut à un emprunt à annuités constantes. Si le fonds rapporte moins, l'in fine devient plus coûteux.

</details>

### Exercice 3 — Un projet avec BFR et valeur résiduelle

Une huilerie de Taounate envisage une nouvelle ligne de trituration : investissement de 800 000 DH et besoin en fonds de roulement de 100 000 DH au départ (récupéré à la fin), flux nets de 220 000 DH par an pendant 5 ans, valeur résiduelle nette de 50 000 DH à la fin de la 5ᵉ année. Taux d'actualisation : 9 %.

1. Recensez les flux et calculez la VAN et l'indice de profitabilité.
2. Sachant que la VAN vaut 2 115,04 DH à 11 % et − 21 835,21 DH à 12 %, calculez le TRI.
3. Le projet doit-il être accepté ?

<details><summary>Voir le corrigé</summary>

**1)** Date 0 : $-800\,000 - 100\,000 = -900\,000$ DH ; années 1 à 5 : $+220\,000$ DH ; année 5 : $+50\,000 + 100\,000 = +150\,000$ DH supplémentaires.

$$\text{VAN} = -900\,000 + 220\,000 \times 3{,}889651 + 150\,000 \times 1{,}09^{-5} \approx -900\,000 + 855\,723{,}28 + 97\,489{,}71 = \mathbf{53\,212{,}99\ DH}$$

$IP = 1 + 53\,212{,}99 / 900\,000 \approx \mathbf{1{,}059}$.

**2)** $TRI \approx 11\,\% + 1\,\% \times \dfrac{2\,115{,}04}{2\,115{,}04 + 21\,835{,}21} \approx \mathbf{11{,}09\,\%}$.

**3)** VAN positive, TRI (11,09 %) supérieur au taux exigé (9 %) : le projet est **rentable** et doit être accepté. La marge de sécurité est toutefois modeste : une baisse des flux d'environ 6 % suffirait à annuler la VAN ($53\,213 / 855\,723 \approx 6{,}2\,\%$).

</details>

### Exercice 4 — Un projet à flux variables

Un menuisier de Ksar El Kébir étudie une machine de 240 000 DH. Flux nets attendus : 70 000, 80 000, 100 000 et 70 000 DH, sans valeur de revente. Taux exigé : 8 %.

1. Calculez la VAN et l'indice de profitabilité.
2. Calculez les délais de récupération simple et actualisé.
3. Faut-il investir ?

<details><summary>Voir le corrigé</summary>

**1)**

| Année | Flux | Flux actualisé à 8 % | Cumul actualisé |
|:--:|---:|---:|---:|
| 1 | 70 000 | 64 814,81 | 64 814,81 |
| 2 | 80 000 | 68 587,11 | 133 401,92 |
| 3 | 100 000 | 79 383,22 | 212 785,14 |
| 4 | 70 000 | 51 452,09 | 264 237,23 |

$\text{VAN} = 264\,237{,}23 - 240\,000 = \mathbf{24\,237{,}23\ DH}$ et $IP = 264\,237{,}23 / 240\,000 \approx \mathbf{1{,}101}$.

**2)** Délai simple : après 2 ans, le cumul est de 150 000 DH ; il manque 90 000 DH sur les 100 000 DH de l'année 3, donc $2 + 0{,}9 = \mathbf{2{,}9\ ans}$. Délai actualisé : après 3 ans, il manque $240\,000 - 212\,785{,}14 = 27\,214{,}86$ DH sur les 51 452,09 DH de l'année 4, donc $3 + 0{,}53 = \mathbf{3{,}53\ ans}$.

**3)** La VAN est positive : le projet est rentable. Le délai actualisé est toutefois proche de la durée de vie de la machine, donc la marge de sécurité dépend surtout du flux de la quatrième année.

</details>

### Exercice 5 — Les limites d'un projet

Une station de lavage à Guercif coûte 420 000 DH. Elle durera 6 ans et se revendra 30 000 DH. L'exploitant attend 105 000 DH de flux net par an. Taux exigé : 10 %.

1. Le projet est-il rentable ?
2. Quel est le flux annuel minimal ?
3. Jusqu'à quel prix l'exploitant peut-il acheter la station ?
4. En négligeant la revente, combien d'années faut-il exploiter la station pour que la VAN soit nulle ?

<details><summary>Voir le corrigé</summary>

**1)** $\text{VAN} = -420\,000 + 105\,000 \times 4{,}355261 + 30\,000 \times 1{,}1^{-6} \approx \mathbf{54\,236{,}59\ DH}$ : oui, le projet est rentable.

**2)** $CF_{min} = \dfrac{420\,000 - 16\,934{,}22}{4{,}355261} \approx \mathbf{92\,546{,}88\ DH}$. Les recettes nettes peuvent baisser de 11,9 % au plus.

**3)** Prix maximal : $420\,000 + 54\,236{,}59 = \mathbf{474\,236{,}59\ DH}$.

**4)** On cherche $n$ tel que $105\,000 \times \dfrac{1 - 1{,}1^{-n}}{0{,}1} = 420\,000$ :

$$n = -\frac{\ln(1 - 420\,000 \times 0{,}1 / 105\,000)}{\ln 1{,}1} \approx \mathbf{5{,}36\ ans}$$

C'est le délai de récupération **actualisé** : la formule de durée du chapitre 6 le donne directement quand les flux sont constants.

</details>

### Exercice 6 — Sujet d'examen : investir et financer

La société « Zagora Dattes » veut installer une chambre froide de 500 000 DH, avec un besoin en fonds de roulement de 40 000 DH récupéré à la fin. Flux nets : 150 000 DH par an pendant 5 ans. Valeur de revente : 50 000 DH. Taux exigé : 9 %. Une banque prête 300 000 DH sur 5 ans à 7 %.

1. Calculez la VAN du projet.
2. Calculez le TRI par interpolation entre deux taux entiers.
3. Donnez les annuités de l'emprunt selon les trois modes : amortissements constants, annuités constantes, in fine.
4. Calculez, pour chaque mode, la trésorerie qui reste à la société la première et la cinquième année. Quel mode conseiller ?

<details><summary>Voir le corrigé</summary>

**1)** Dépense initiale : $500\,000 + 40\,000 = 540\,000$ DH. En année 5, on ajoute $50\,000 + 40\,000 = 90\,000$ DH.

$$\text{VAN} = -540\,000 + 150\,000 \times 3{,}889651 + 90\,000 \times 1{,}09^{-5} \approx \mathbf{101\,941{,}51\ DH}$$

**2)** À 15 %, la VAN vaut 7 569,17 DH ; à 16 %, elle vaut − 6 005,78 DH.

$$TRI \approx 15\,\% + 1\,\% \times \frac{7\,569{,}17}{7\,569{,}17 + 6\,005{,}78} \approx \mathbf{15{,}56\,\%}$$

Le TRI dépasse 9 % : le projet est rentable, et il rapporte aussi plus que le coût de l'emprunt (7 %).

**3)**

| Année | Amortissements constants | Annuités constantes | In fine |
|:--:|---:|---:|---:|
| 1 | 81 000 | 73 167,21 | 21 000 |
| 2 | 76 800 | 73 167,21 | 21 000 |
| 3 | 72 600 | 73 167,21 | 21 000 |
| 4 | 68 400 | 73 167,21 | 21 000 |
| 5 | 64 200 | 73 167,21 | 321 000 |

**4)** Flux du projet moins annuité (en année 5 : $150\,000 + 90\,000 = 240\,000$ DH de recettes) :

| Trésorerie disponible (DH) | Année 1 | Année 5 |
|---|---:|---:|
| Amortissements constants | 69 000 | 175 800 |
| Annuités constantes | 76 833 | 166 833 |
| In fine | 129 000 | − 81 000 |

L'in fine laisse beaucoup de trésorerie au début, mais il crée un trou de 81 000 DH la dernière année : il oblige à mettre de l'argent de côté. Les **annuités constantes** sont les plus faciles à prévoir. Les amortissements constants conviennent aussi, car le projet dégage assez de trésorerie dès la première année, et ils coûtent le moins d'intérêts.

</details>
`,
    qcm: [
      { q: "Dans un emprunt in fine, les annuités des premières années comprennent :", choix: ["Intérêt et amortissement constant", "Uniquement les intérêts", "Uniquement le capital", "Rien"], bonne: 1, explication: "Le capital est remboursé en totalité à la dernière échéance." },
      { q: "Le total des intérêts d'un emprunt in fine de V0 sur n années au taux i est :", choix: ["V0 × i", "n × V0 × i", "V0 (1 + i)^n", "V0 / n"], bonne: 1, explication: "Le capital reste dû en totalité chaque année." },
      { q: "Un projet est acceptable si sa VAN est :", choix: ["Négative", "Positive", "Égale à l'investissement", "Inférieure au TRI"], bonne: 1, explication: "Il rapporte alors plus que le taux exigé." },
      { q: "Le TRI est le taux pour lequel :", choix: ["La VAN est maximale", "La VAN est nulle", "Le délai de récupération est nul", "L'IP vaut 0"], bonne: 1, explication: "C'est la rentabilité propre du projet." },
      { q: "Investissement 100 000 DH, flux actualisés totaux 120 000 DH. Indice de profitabilité ?", choix: ["0,2", "1,2", "20 000", "0,83"], bonne: 1, explication: "120 000 / 100 000 = 1,2." },
      { q: "Le délai de récupération mesure surtout :", choix: ["La rentabilité", "La liquidité et le risque du projet", "Le coût du capital", "La valeur résiduelle"], bonne: 1, explication: "Il ignore les flux postérieurs au délai." },
      { q: "En cas de conflit entre VAN et TRI pour des projets exclusifs, on privilégie :", choix: ["Le TRI", "La VAN", "Le délai de récupération", "Le projet le moins cher"], bonne: 1, explication: "La VAN mesure directement la création de valeur." },
      { q: "Le BFR investi au début d'un projet est en général :", choix: ["Perdu", "Récupéré en fin de projet", "Amorti chaque année", "Ignoré"], bonne: 1, explication: "Il est récupéré lorsque l'activité cesse." },
      { q: "Si le taux d'actualisation augmente, la VAN d'un projet classique :", choix: ["Augmente", "Diminue", "Ne change pas", "Devient égale au TRI"], bonne: 1, explication: "Les flux futurs sont plus fortement actualisés." },
      { q: "Un projet a une VAN de 0 au taux de 12 %. Son TRI est :", choix: ["0 %", "12 %", "Supérieur à 12 %", "Impossible à déterminer"], bonne: 1, explication: "Par définition, le TRI annule la VAN." },
      { q: "Une machine a une VAN de 18 000 DH pour un prix de 150 000 DH. Le prix maximal acceptable est :", choix: ["132 000 DH", "150 000 DH", "168 000 DH", "18 000 DH"], bonne: 2, explication: "À 150 000 + 18 000 = 168 000 DH, la VAN devient nulle." },
      { q: "Au taux même de l'emprunt, la valeur actuelle des annuités est :", choix: ["Égale au capital emprunté, quel que soit le mode", "Plus élevée pour l'in fine", "Plus faible pour les amortissements constants", "Égale au total des intérêts"], bonne: 0, explication: "C'est la propriété fondamentale : la dette est toujours équivalente à ses remboursements." },
      { q: "Au taux de 0 %, la VAN d'un projet est égale :", choix: ["À zéro", "À l'investissement", "Au TRI", "À la somme des flux moins l'investissement"], bonne: 3, explication: "À 0 %, les facteurs d'actualisation valent tous 1." },
    ],
  },

  9: {
    titre: "Les emprunts obligataires",
    description: "Emprunts obligataires : nominal, prix d'émission et de remboursement, coupon, remboursement in fine ou par séries, rendement actuariel, prix de marché.",
    resume: md`
## L'essentiel — Les emprunts obligataires

- Emprunt **divisé en titres** (obligations) souscrits par de nombreux prêteurs ; au Maroc : bons du Trésor, obligations d'entreprises visées par l'**AMMC**.
- Vocabulaire : nominal $C$, prix d'émission $E$ (prime d'émission $C - E$), prix de remboursement $R$ (prime de remboursement $R - C$), taux nominal $i$, **coupon $c = C \times i$** (toujours sur le nominal).
- Remboursement **in fine** (coupons puis remboursement total à l'échéance) ou **par séries** (tirage au sort), à annuités ou à amortissements constants.
- Séries à annuités constantes (au pair) : $a = NC\,\dfrac{i}{1-(1+i)^{-n}}$, $N_1 = N\,\dfrac{i}{(1+i)^n - 1}$, $N_{k+1} = N_k(1+i)$ ; **arrondir** les $N_k$ avec $\sum N_k = N$ ; annuités effectives voisines de l'annuité théorique.
- **Taux de rendement actuariel** du souscripteur : $E = c\,\dfrac{1-(1+t)^{-n}}{t} + R(1+t)^{-n}$ ; primes → rendement > taux nominal.
- **Coût actuariel** de l'émetteur : même équation avec la somme nette encaissée (après frais) : coût > rendement du souscripteur.
- **Prix de marché** : valeur actuelle des flux restants au taux du marché ; **les prix baissent quand les taux montent** (risque de taux).
- **Méthode des cumuls** : arrondir les cumuls, puis soustraire ; le total des titres amortis est toujours égal à $N$.
- **Séries au-dessus du pair** : $r = \dfrac{C\,i}{R}$, $a = NR\,\dfrac{r}{1-(1+r)^{-n}}$, et $N_{k+1} = N_k(1+r)$.
- **Zéro-coupon** : $E = R(1+t)^{-n}$ ; aucun intérêt avant l'échéance.
`,
    exercices: md`
### Exercice 2 — Remboursement par séries égales

Une société émet 6 000 obligations de nominal 1 000 DH, au taux de 7 %, remboursables au pair en 4 ans, par séries **égales** (même nombre d'obligations chaque année).

1. Combien d'obligations sont remboursées chaque année ?
2. Présentez le tableau d'amortissement de l'emprunt.

<details><summary>Voir le corrigé</summary>

**1)** $6\,000 / 4 = \mathbf{1\,500}$ obligations par an.

**2)** Coupon : 70 DH par obligation vivante.

| Année | Obligations vivantes | Coupons | Obligations remboursées | Remboursement | Annuité |
|:--:|---:|---:|---:|---:|---:|
| 1 | 6 000 | 420 000 | 1 500 | 1 500 000 | 1 920 000 |
| 2 | 4 500 | 315 000 | 1 500 | 1 500 000 | 1 815 000 |
| 3 | 3 000 | 210 000 | 1 500 | 1 500 000 | 1 710 000 |
| 4 | 1 500 | 105 000 | 1 500 | 1 500 000 | 1 605 000 |
| **Total** | | **1 050 000** | **6 000** | **6 000 000** | **7 050 000** |

Les annuités décroissent de $1\,500 \times 70 = 105\,000$ DH par an, comme dans un emprunt indivis à amortissements constants.

</details>

### Exercice 3 — Obligation remboursée au-dessus du pair

Une obligation de nominal 1 000 DH est émise au pair, au taux de 6 %, remboursable in fine dans 4 ans au prix de 1 050 DH.

1. Calculez le taux de rendement actuariel (la valeur actuelle des flux est de 1 000,83 DH à 7,1 % et de 997,40 DH à 7,2 %).
2. Un an plus tard, juste après le premier coupon, le taux du marché est tombé à 5 %. Quel est le prix de l'obligation ?

<details><summary>Voir le corrigé</summary>

**1)** On cherche $t$ tel que $1\,000 = 60 \times \dfrac{1 - (1+t)^{-4}}{t} + 1\,050\,(1+t)^{-4}$.
$t \approx 7{,}1\,\% + 0{,}1\,\% \times \dfrac{1\,000{,}83 - 1\,000}{1\,000{,}83 - 997{,}40} \approx \mathbf{7{,}12\,\%}$. La prime de remboursement de 50 DH ajoute plus d'un point au taux nominal.

**2)** Il reste 3 coupons de 60 DH et le remboursement de 1 050 DH :
$P = 60 \times \dfrac{1 - 1{,}05^{-3}}{0{,}05} + 1\,050 \times 1{,}05^{-3} \approx \mathbf{1\,070{,}42\ DH}$. Les taux ont baissé : le prix de l'obligation monte.

</details>

### Exercice 4 — Un tableau par la méthode des cumuls

Une société de Berrechid émet 8 000 obligations de 500 DH à 5,5 %, remboursables au pair en 5 ans par annuités constantes.

1. Calculez l'annuité théorique et le nombre théorique de titres amortis la première année.
2. Déterminez le nombre de titres remboursés chaque année par la méthode des cumuls.
3. Présentez le tableau d'amortissement.

<details><summary>Voir le corrigé</summary>

**1)** Emprunt : $8\,000 \times 500 = 4\,000\,000$ DH. Annuité : $4\,000\,000 / 4{,}270284 \approx \mathbf{936\,705{,}74\ DH}$. Titres : $N_1 = 8\,000 \times \dfrac{0{,}055}{1{,}055^5 - 1} \approx \mathbf{1\,433{,}41}$.

**2)** Chaque nombre théorique est multiplié par 1,055.

| Année | Nombre théorique | Cumul théorique | Cumul arrondi | Titres amortis |
|:--:|---:|---:|---:|---:|
| 1 | 1 433,41 | 1 433,41 | 1 433 | 1 433 |
| 2 | 1 512,25 | 2 945,66 | 2 946 | 1 513 |
| 3 | 1 595,42 | 4 541,08 | 4 541 | 1 595 |
| 4 | 1 683,17 | 6 224,25 | 6 224 | 1 683 |
| 5 | 1 775,75 | 8 000,00 | 8 000 | 1 776 |

**3)** Coupon : $500 \times 0{,}055 = 27{,}50$ DH par titre vivant.

| Année | Titres vivants | Coupons | Titres amortis | Remboursement | Annuité |
|:--:|---:|---:|---:|---:|---:|
| 1 | 8 000 | 220 000 | 1 433 | 716 500 | 936 500 |
| 2 | 6 567 | 180 593 | 1 513 | 756 500 | 937 093 |
| 3 | 5 054 | 138 985 | 1 595 | 797 500 | 936 485 |
| 4 | 3 459 | 95 123 | 1 683 | 841 500 | 936 623 |
| 5 | 1 776 | 48 840 | 1 776 | 888 000 | 936 840 |
| **Total** | | **683 540** | **8 000** | **4 000 000** | **4 683 540** |

Les annuités réelles restent à moins de 500 DH de l'annuité théorique : l'écart vient seulement de l'arrondi des titres.

</details>

### Exercice 5 — Séries remboursées au-dessus du pair

Un groupe industriel émet 6 000 obligations de nominal 1 000 DH à 5,2 %, remboursables à 1 040 DH en 4 ans, par annuités sensiblement constantes.

1. Calculez le coupon et le taux $r$ à utiliser.
2. Calculez l'annuité théorique et le nombre de titres remboursés chaque année.
3. Présentez le tableau et calculez le coût total de la prime de remboursement.

<details><summary>Voir le corrigé</summary>

**1)** Coupon : $1\,000 \times 0{,}052 = \mathbf{52\ DH}$. Taux : $r = 52 / 1\,040 = \mathbf{5\,\%}$.

**2)** Annuité : $6\,000 \times 1\,040 / 3{,}545951 \approx \mathbf{1\,759\,753{,}84\ DH}$. Les titres progressent de 5 % par an :

| Année | Nombre théorique | Cumul théorique | Cumul arrondi | Titres amortis |
|:--:|---:|---:|---:|---:|
| 1 | 1 392,07 | 1 392,07 | 1 392 | 1 392 |
| 2 | 1 461,67 | 2 853,75 | 2 854 | 1 462 |
| 3 | 1 534,76 | 4 388,50 | 4 389 | 1 535 |
| 4 | 1 611,50 | 6 000,00 | 6 000 | 1 611 |

**3)**

| Année | Titres vivants | Coupons | Titres amortis | Remboursement | Annuité |
|:--:|---:|---:|---:|---:|---:|
| 1 | 6 000 | 312 000 | 1 392 | 1 447 680 | 1 759 680 |
| 2 | 4 608 | 239 616 | 1 462 | 1 520 480 | 1 760 096 |
| 3 | 3 146 | 163 592 | 1 535 | 1 596 400 | 1 759 992 |
| 4 | 1 611 | 83 772 | 1 611 | 1 675 440 | 1 759 212 |
| **Total** | | **798 980** | **6 000** | **6 240 000** | **7 038 980** |

La prime de remboursement coûte $6\,000 \times 40 = \mathbf{240\,000\ DH}$, en plus de 798 980 DH de coupons. Avec le taux nominal de 5,2 %, le tableau aurait donné des annuités qui augmentent d'une année à l'autre.

</details>

### Exercice 6 — Sujet d'examen : l'émetteur et le souscripteur

La société « Détroit Logistique » (Tanger) émet 15 000 obligations de nominal 1 000 DH, au prix de 990 DH, remboursables in fine à 1 020 DH dans 6 ans. Taux nominal : 5,5 %. Frais d'émission : 12 DH par titre.

1. Calculez la somme nette encaissée, le coupon annuel total et le versement de la dernière année.
2. Calculez le taux de rendement du souscripteur. Valeur actuelle des flux d'un titre : 994,45 DH à 5,9 % et 989,51 DH à 6 %.
3. Calculez le coût actuariel de l'émetteur. Valeur actuelle : 979,73 DH à 6,2 % et 974,89 DH à 6,3 %.
4. Après 2 ans, le taux du marché est de 4,5 %. Calculez le prix du titre.

<details><summary>Voir le corrigé</summary>

**1)** Somme nette : $15\,000 \times (990 - 12) = \mathbf{14\,670\,000\ DH}$. Coupons : $15\,000 \times 55 = \mathbf{825\,000\ DH}$ par an. Dernière année : $825\,000 + 15\,000 \times 1\,020 = \mathbf{16\,125\,000\ DH}$.

**2)** On cherche $t$ tel que $990 = 55 \times \dfrac{1 - (1+t)^{-6}}{t} + 1\,020\,(1+t)^{-6}$ :

$$t \approx 5{,}9\,\% + 0{,}1\,\% \times \frac{994{,}45 - 990}{994{,}45 - 989{,}51} \approx \mathbf{5{,}99\,\%}$$

Le rendement dépasse le taux nominal, grâce aux deux primes : 10 DH à l'émission et 20 DH au remboursement.

**3)** Le même calcul avec 978 DH, la somme réellement encaissée :

$$t \approx 6{,}2\,\% + 0{,}1\,\% \times \frac{979{,}73 - 978}{979{,}73 - 974{,}89} \approx \mathbf{6{,}24\,\%}$$

L'emprunt coûte donc 0,25 point de plus à l'émetteur qu'il ne rapporte au souscripteur : c'est le poids des frais.

**4)** Il reste 4 coupons et le remboursement :

$$P = 55 \times 3{,}587526 + 1\,020 \times 1{,}045^{-4} \approx \mathbf{1\,052{,}65\ DH}$$

Le taux du marché (4,5 %) est inférieur au taux nominal (5,5 %) : le titre vaut plus que son nominal, et même plus que son prix de remboursement.

</details>
`,
    qcm: [
      { q: "Le coupon d'une obligation est calculé sur :", choix: ["Le prix d'émission", "La valeur nominale", "Le prix de remboursement", "Le prix de marché"], bonne: 1, explication: "c = C × i." },
      { q: "Une obligation émise à 970 DH pour un nominal de 1 000 DH présente :", choix: ["Une prime de remboursement de 30 DH", "Une prime d'émission de 30 DH", "Un coupon de 30 DH", "Une perte de 30 DH pour le souscripteur"], bonne: 1, explication: "Émission au-dessous du pair." },
      { q: "Une prime de remboursement a pour effet :", choix: ["De baisser le rendement du souscripteur", "D'augmenter le rendement du souscripteur au-dessus du taux nominal", "De supprimer les coupons", "De réduire le nominal"], bonne: 1, explication: "Le souscripteur reçoit plus que le nominal à l'échéance." },
      { q: "Dans un remboursement par séries à annuités constantes, les nombres d'obligations amorties :", choix: ["Sont égaux chaque année", "Croissent en progression géométrique de raison (1 + i)", "Décroissent", "Sont tirés au hasard sans règle"], bonne: 1, explication: "Comme les amortissements d'un emprunt indivis." },
      { q: "Si les taux du marché augmentent, le prix des obligations existantes :", choix: ["Augmente", "Baisse", "Reste égal au nominal", "Double"], bonne: 1, explication: "Leurs coupons deviennent relativement moins attractifs." },
      { q: "Le coût actuariel pour l'émetteur est en général :", choix: ["Inférieur au rendement du souscripteur", "Supérieur au rendement du souscripteur, à cause des frais d'émission", "Égal au taux nominal", "Nul"], bonne: 1, explication: "L'émetteur encaisse moins que ce que paie le souscripteur." },
      { q: "Au Maroc, l'autorité qui vise les prospectus d'émission d'obligations est :", choix: ["La DGI", "L'AMMC", "Le HCP", "L'OMPIC"], bonne: 1, explication: "Autorité Marocaine du Marché des Capitaux." },
      { q: "10 000 obligations de 500 DH au taux de 4 % : la charge annuelle de coupons est :", choix: ["20 000 DH", "200 000 DH", "5 000 000 DH", "2 000 DH"], bonne: 1, explication: "10 000 × 500 × 4 % = 200 000 DH." },
      { q: "Une obligation émise, remboursée au pair et sans frais a un taux de rendement actuariel :", choix: ["Supérieur au taux nominal", "Égal au taux nominal", "Inférieur au taux nominal", "Nul"], bonne: 1, explication: "Sans prime, le rendement est le taux facial." },
      { q: "Les coupons d'une année portent sur :", choix: ["Toutes les obligations émises", "Les obligations encore vivantes en début d'année", "Les obligations remboursées", "Le prix de remboursement"], bonne: 1, explication: "Les titres déjà remboursés ne rapportent plus d'intérêt." },
      { q: "Une obligation de nominal 1 000 DH à 4,2 % est remboursée 1 050 DH par séries. Le taux r à utiliser est :", choix: ["4,2 %", "4 %", "4,41 %", "5 %"], bonne: 1, explication: "r = 42 / 1 050 = 4 %." },
      { q: "Dans la méthode des cumuls, on arrondit :", choix: ["Chaque nombre annuel de titres", "L'annuité théorique", "Le coupon", "Les cumuls des nombres théoriques"], bonne: 3, explication: "On retrouve ensuite les nombres annuels par soustraction ; le total est toujours égal à N." },
      { q: "Une obligation zéro-coupon remboursée 1 000 DH dans 3 ans, au taux de 5 %, vaut environ :", choix: ["850,00 DH", "950,00 DH", "863,84 DH", "1 157,63 DH"], bonne: 2, explication: "1 000 / 1,05³ ≈ 863,84 DH." },
    ],
  },
};

export default chapitres;
