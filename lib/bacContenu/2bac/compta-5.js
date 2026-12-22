// Comptabilité & Mathématiques financières — 2ème Bac SGC (opérations financières à long terme).
// Partie propre à la filière Sciences de Gestion Comptable, d'après le cadre de référence du national.
const md = String.raw;

export default {
  "les-annuites-constantes": {
    cours: md`
## Introduction

Chaque fin d'année, la gérante d'une coopérative d'Azilal verse 12 000 DH sur un compte bloqué. Combien aura-t-elle dans six ans ? À l'inverse, un fournisseur propose une machine payable en six versements de 12 000 DH : à quel prix comptant cela correspond-il ? Les deux questions portent sur la même suite de versements. Seule la **date** à laquelle on se place change.

> Une **suite d'annuités** est une série de versements effectués à intervalles de temps **égaux**. Les annuités sont **constantes** lorsque tous les versements ont le même montant.

Ce chapitre appartient à la partie « Opérations financières à long terme », propre à la filière **Sciences de Gestion Comptable** (1,5 point sur 20 au national). C'est une question presque systématique : le calcul d'une valeur acquise ou d'une valeur actuelle figure dans **10 des 13 sujets** SGC de 2018 à 2024 que nous avons relus.

## I. Les intérêts composés : le point de départ

À long terme, les intérêts de chaque année s'ajoutent au capital et produisent à leur tour des intérêts. C'est la **capitalisation**.

$$C_n = C_0\,(1+t)^n \qquad\qquad C_0 = C_n\,(1+t)^{-n}$$

- $C_0$ : capital placé aujourd'hui ; $C_n$ : valeur acquise après $n$ périodes ;
- $t$ : taux d'intérêt par période, en décimal (5 % s'écrit 0,05) ;
- $n$ : nombre de périodes.

**Capitaliser**, c'est avancer dans le temps : on multiplie par $(1+t)^n$. **Actualiser**, c'est reculer : on multiplie par $(1+t)^{-n}$.

**Exemple.** 10 000 DH placés à 6 % pendant 3 ans donnent $10\,000 \times 1{,}06^3 = 11\,910{,}16$ DH. Recevoir 11 910,16 DH dans trois ans équivaut donc à recevoir 10 000 DH aujourd'hui.

## II. Les annuités de fin de période

Le premier versement a lieu **un an après** la date d'origine. C'est le cas des remboursements d'emprunts et des paiements par traites.

### 1. La valeur acquise

La valeur acquise est la valeur de toute la suite **juste après le dernier versement**. Prenons les 12 000 DH versés pendant 6 ans, au taux de 5 %.

| Versement | Années de placement | Valeur à la date 6 |
|---|---|---|
| 1er (date 1) | 5 | $12\,000 \times 1{,}05^5$ |
| 2e (date 2) | 4 | $12\,000 \times 1{,}05^4$ |
| … | … | … |
| 6e (date 6) | 0 | $12\,000$ |

La somme est celle d'une suite géométrique de raison $(1+t)$, ce qui donne la formule :

$$V_n = a \times \frac{(1+t)^n - 1}{t}$$

$$V_6 = 12\,000 \times \frac{1{,}05^6 - 1}{0{,}05} = 12\,000 \times 6{,}801913 = 81\,622{,}95 \text{ DH}$$

La gérante a versé $6 \times 12\,000 = 72\,000$ DH. Les intérêts lui rapportent donc $81\,622{,}95 - 72\,000 = 9\,622{,}95$ DH.

### 2. La valeur actuelle

La valeur actuelle est la valeur de la suite **à la date d'origine**, une période avant le premier versement.

$$V_0 = a \times \frac{1 - (1+t)^{-n}}{t}$$

$$V_0 = 12\,000 \times \frac{1 - 1{,}05^{-6}}{0{,}05} = 12\,000 \times 5{,}075692 = 60\,908{,}30 \text{ DH}$$

Six versements de 12 000 DH équivalent à un paiement comptant de 60 908,30 DH. Si le vendeur demande 65 000 DH comptant, l'acheteur a intérêt à payer en six fois.

**Contrôle** : les deux valeurs sont liées par $V_n = V_0\,(1+t)^n$. Ici, $60\,908{,}30 \times 1{,}05^6 = 81\,622{,}95$ DH (aux arrondis près).

> **Lire la table financière.** Au national, les valeurs $\frac{(1+t)^n-1}{t}$ et $\frac{1-(1+t)^{-n}}{t}$ sont données dans une table. Vérifiez toujours la colonne (le taux) et la ligne (le nombre de périodes). Un repère utile : pour un taux positif, la valeur acquise de 1 DH est **supérieure** à $n$, la valeur actuelle de 1 DH est **inférieure** à $n$.

## III. Les annuités de début de période

Ici, le premier versement a lieu **tout de suite**. C'est le cas d'un loyer ou d'un plan d'épargne. Chaque versement est placé une année de plus : il suffit de multiplier les formules précédentes par $(1+t)$.

$$V_n = a \times \frac{(1+t)^n - 1}{t} \times (1+t) \qquad\qquad V_0 = a \times \frac{1 - (1+t)^{-n}}{t} \times (1+t)$$

Avec les mêmes données (12 000 DH, 6 ans, 5 %) :

| | Fin de période | Début de période |
|---|---|---|
| Valeur acquise | 81 622,95 | $81\,622{,}95 \times 1{,}05 = 85\,704{,}10$ |
| Valeur actuelle | 60 908,30 | $60\,908{,}30 \times 1{,}05 = 63\,953{,}72$ |

En début de période, la valeur acquise se calcule **un an après** le dernier versement, et la valeur actuelle à la date du premier versement.

## IV. Trouver l'annuité, le taux ou la durée

### 1. Trouver l'annuité

On isole $a$. Pour disposer de 200 000 DH dans 10 ans, avec des versements de fin d'année à 5 % :

$$a = 200\,000 \times \frac{0{,}05}{1{,}05^{10} - 1} = \frac{200\,000}{12{,}577893} = 15\,900{,}91 \text{ DH}$$

### 2. Trouver le taux : l'interpolation linéaire

**Exemple.** Un équipement vaut 100 500 DH comptant. Le vendeur accepte 5 versements de fin d'année de 25 000 DH. Quel est le taux du crédit ?

$$\frac{1-(1+t)^{-5}}{t} = \frac{100\,500}{25\,000} = 4{,}02$$

La table donne 4,100197 à 7 % et 3,992710 à 8 %. Le taux est donc compris entre les deux.

| Taux | Valeur |
|---|---|
| 7 % | 4,100197 |
| $t$ | 4,020000 |
| 8 % | 3,992710 |

$$t = 7 + (8-7) \times \frac{4{,}100197 - 4{,}02}{4{,}100197 - 3{,}992710} = 7 + \frac{0{,}080197}{0{,}107487} \approx 7{,}75\ \%$$

L'interpolation suppose que la valeur varie en ligne droite entre deux taux voisins. Le résultat est approché, mais suffisant si les deux taux sont proches.

### 3. Trouver la durée

On isole $(1+t)^n$, puis on lit la table ou on utilise le logarithme.

**Exemple.** Des versements de fin d'année de 10 000 DH à 6 % ont une valeur acquise de 69 753,19 DH. Combien de versements ?

$$(1{,}06)^n = 1 + \frac{69\,753{,}19 \times 0{,}06}{10\,000} = 1{,}418519$$

$$n = \frac{\ln 1{,}418519}{\ln 1{,}06} = 6 \text{ versements}$$

## V. La méthode à l'examen

1. **Dessiner l'axe du temps** et y placer les versements.
2. Repérer la date du premier versement : fin de période ou début de période ?
3. Repérer la date demandée : la fin (valeur acquise) ou l'origine (valeur actuelle).
4. Écrire la **formule littérale**, puis l'application numérique, puis le résultat avec deux décimales et l'unité : le barème accorde souvent des points séparés.
5. Vérifier la vraisemblance : $V_n$ doit dépasser le total versé, $V_0$ doit lui être inférieure.

> **Erreur fréquente** : comparer 72 000 DH versés sur six ans à un prix comptant de 65 000 DH. Des sommes versées à des dates différentes ne se comparent jamais directement. Il faut d'abord les ramener à la **même date**.

## VI. Suivre l'épargne année par année

La formule donne le résultat final, mais le tableau suivant montre comment on y arrive. Il reprend les six versements de 12 000 DH à 5 %.

| Fin de l'année | Capital au début | Intérêts à 5 % | Versement | Capital à la fin |
|---|---|---|---|---|
| 1 | 0,00 | 0,00 | 12 000 | 12 000,00 |
| 2 | 12 000,00 | 600,00 | 12 000 | 24 600,00 |
| 3 | 24 600,00 | 1 230,00 | 12 000 | 37 830,00 |
| 4 | 37 830,00 | 1 891,50 | 12 000 | 51 721,50 |
| 5 | 51 721,50 | 2 586,08 | 12 000 | 66 307,58 |
| 6 | 66 307,58 | 3 315,38 | 12 000 | 81 622,95 |

Les intérêts augmentent chaque année, alors que le versement reste identique : l'argent déjà épargné travaille à son tour. On comprend aussi pourquoi le dernier versement ne rapporte rien : il est déposé le jour même où l'on calcule.

## VII. Quand la période n'est pas l'année

Le mot « annuité » désigne ici un versement périodique, même s'il est mensuel ou trimestriel. Une seule règle compte : **le taux et le nombre de périodes doivent être exprimés dans la même unité**.

**Exemple.** Un étudiant de Tétouan épargne 1 000 DH à la fin de chaque mois pendant deux ans, au taux **mensuel** de 0,5 %. Il y a donc $n = 24$ versements.

$$V_{24} = 1\,000 \times \frac{1{,}005^{24} - 1}{0{,}005} = 1\,000 \times 25{,}431955 = 25\,431{,}96 \text{ DH}$$

Il a versé 24 000 DH et gagné 1 431,96 DH d'intérêts. Utiliser $n = 2$ avec un taux mensuel, ou $n = 24$ avec un taux annuel, donnerait un résultat absurde.

## VIII. Où rencontre-t-on ces calculs ?

- **Le crédit** : l'emprunt est la valeur actuelle des remboursements. C'est l'objet du chapitre suivant.
- **Le crédit-bail** : les loyers versés à la société de leasing sont des annuités, souvent de début de période.
- **L'épargne** : plan d'épargne logement, plan d'épargne éducation, retraite complémentaire.
- **Le choix d'un investissement** : si une machine rapporte la même somme chaque année, on calcule la valeur actuelle de ces recettes et on la compare au prix de la machine.

Dans les quatre cas, la question est la même : que vaut, à une date donnée, une suite de versements étalés dans le temps ?
`,
    exercices: md`
### Exercice 1 — Valeur acquise et valeur actuelle

La société RIAD-OPTIC (Rabat) verse 8 000 DH à la fin de chaque année pendant 5 ans, au taux de 6 %. On donne $\frac{1{,}06^5-1}{0{,}06} = 5{,}637093$ et $\frac{1-1{,}06^{-5}}{0{,}06} = 4{,}212364$.

1. Calculez la valeur acquise et la valeur actuelle.
2. Quel est le montant des intérêts produits ?

<details><summary>Voir le corrigé</summary>

1. $V_5 = 8\,000 \times 5{,}637093 = 45\,096{,}74$ DH ; $V_0 = 8\,000 \times 4{,}212364 = 33\,698{,}91$ DH.
2. Total versé : $5 \times 8\,000 = 40\,000$ DH. Intérêts : $45\,096{,}74 - 40\,000 = 5\,096{,}74$ DH.

</details>

### Exercice 2 — Annuités de début de période

Un commerçant de Tétouan place 15 000 DH au **début** de chaque année pendant 8 ans, à 4 %. On donne $\frac{1{,}04^8-1}{0{,}04} = 9{,}214226$ et $\frac{1-1{,}04^{-8}}{0{,}04} = 6{,}732745$. Calculez la valeur acquise et la valeur actuelle.

<details><summary>Voir le corrigé</summary>

- $V_8 = 15\,000 \times 9{,}214226 \times 1{,}04 = 143\,741{,}93$ DH, un an après le dernier versement.
- $V_0 = 15\,000 \times 6{,}732745 \times 1{,}04 = 105\,030{,}82$ DH, à la date du premier versement.

Si vous oubliez le facteur 1,04, vous obtenez 138 213,39 DH : c'est la valeur pour des versements de fin de période.

</details>

### Exercice 3 — Choisir entre deux offres de paiement

La société TRANSPORT-SOUSS veut acheter un engin. Comptant, il coûte 180 000 DH. Offre A : 5 versements de fin d'année de 44 000 DH. Offre B : 60 000 DH à la livraison, puis 4 versements de fin d'année de 34 000 DH. Taux : 8 %. On donne $\frac{1-1{,}08^{-5}}{0{,}08} = 3{,}992710$ et $\frac{1-1{,}08^{-4}}{0{,}08} = 3{,}312127$.

Quelle solution coûte le moins cher ?

<details><summary>Voir le corrigé</summary>

On ramène tout à la date de livraison.

- Comptant : 180 000 DH.
- Offre A : $44\,000 \times 3{,}992710 = 175\,679{,}24$ DH.
- Offre B : $60\,000 + 34\,000 \times 3{,}312127 = 172\,612{,}32$ DH.

L'**offre B** est la moins coûteuse. En apparence, l'offre B demande 196 000 DH et l'offre A 220 000 DH, contre 180 000 DH au comptant : ces totaux sont trompeurs, car ils additionnent des sommes de dates différentes.

</details>

### Exercice 4 — Trouver le taux par interpolation

Une dette de 48 000 DH est remboursée par 6 versements de fin d'année de 10 000 DH. On donne, pour $n = 6$ : 4,917324 à 6 % et 4,766540 à 7 %. Calculez le taux.

<details><summary>Voir le corrigé</summary>

$$\frac{1-(1+t)^{-6}}{t} = \frac{48\,000}{10\,000} = 4{,}8$$

4,8 est compris entre 4,766540 (7 %) et 4,917324 (6 %).

$$t = 6 + \frac{4{,}917324 - 4{,}8}{4{,}917324 - 4{,}766540} = 6 + \frac{0{,}117324}{0{,}150784} \approx 6{,}78\ \%$$

</details>

### Exercice 5 — Préparer une dépense future

La société KHOURIBGA-FORAGE devra remplacer une foreuse dans 10 ans. Elle verse 20 000 DH à la fin de chaque année pendant 10 ans, à 6 %. Finalement, elle attend 3 ans de plus sans verser ni retirer d'argent. On donne $\frac{1{,}06^{10}-1}{0{,}06} = 13{,}180795$ et $1{,}06^3 = 1{,}191016$.

1. De quelle somme dispose-t-elle juste après le 10e versement ?
2. Et 3 ans plus tard ?

<details><summary>Voir le corrigé</summary>

1. $V_{10} = 20\,000 \times 13{,}180795 = 263\,615{,}90$ DH.
2. La somme est un capital unique qui continue de produire des intérêts : $263\,615{,}90 \times 1{,}191016 = 313\,970{,}75$ DH.

On ne réutilise pas la formule des annuités pour les 3 dernières années, puisqu'il n'y a plus de versement.

</details>

### Exercice 6 — Type examen : trois questions indépendantes

1. Quel versement de fin d'année faut-il effectuer pendant 10 ans, à 5 %, pour obtenir 200 000 DH ? On donne $\frac{1{,}05^{10}-1}{0{,}05} = 12{,}577893$.
2. Des versements de fin d'année de 10 000 DH, à 6 %, ont une valeur acquise de 69 753,19 DH. Combien de versements ont été effectués ? On donne $1{,}06^5 = 1{,}338226$ ; $1{,}06^6 = 1{,}418519$ ; $1{,}06^7 = 1{,}503630$.
3. Une suite de 6 versements de fin d'année de 12 000 DH, à 5 %, a une valeur actuelle de 60 908,30 DH. Quelle est sa valeur 3 ans après l'origine ? On donne $1{,}05^3 = 1{,}157625$.

<details><summary>Voir le corrigé</summary>

1. $a = \frac{200\,000}{12{,}577893} = 15\,900{,}91$ DH.
2. $1{,}06^n = 1 + \frac{69\,753{,}19 \times 0{,}06}{10\,000} = 1{,}418519$, donc $n = 6$ versements.
3. $60\,908{,}30 \times 1{,}157625 = 70\,508{,}97$ DH. On peut capitaliser la valeur actuelle jusqu'à n'importe quelle date : la suite entière est équivalente à ce capital unique.

</details>
`,
    resume: md`
## L'essentiel — Les annuités constantes

- **Annuités constantes** : versements égaux à intervalles réguliers.
- **Capitaliser** : × $(1+t)^n$ (avancer) ; **actualiser** : × $(1+t)^{-n}$ (reculer).
- **Fin de période**, valeur acquise : $V_n = a\,\frac{(1+t)^n-1}{t}$, à la date du dernier versement.
- **Fin de période**, valeur actuelle : $V_0 = a\,\frac{1-(1+t)^{-n}}{t}$, une période avant le premier versement.
- **Début de période** : mêmes formules multipliées par $(1+t)$.
- **Lien** : $V_n = V_0\,(1+t)^n$.
- **Intérêts produits** = valeur acquise − total des versements.
- **Taux** : encadrer dans la table, puis interpoler.
- **Durée** : calculer $(1+t)^n$, puis lire la table ou utiliser le logarithme.
- On ne compare jamais deux sommes de **dates différentes** sans les ramener à la même date.
`,
    qcm: [
      { q: "Des annuités de fin de période : le premier versement a lieu :", choix: ["À la date d'origine", "Une période après l'origine", "À la fin de la dernière période", "À une date quelconque"], bonne: 1, explication: "Le versement se fait à la fin de la première période." },
      { q: "La formule a × ((1 + t)ⁿ − 1) / t donne :", choix: ["La valeur acquise en fin de période", "La valeur actuelle en fin de période", "La valeur acquise en début de période", "Le taux"], bonne: 0, explication: "Elle donne la valeur au moment du dernier versement." },
      { q: "Pour passer de la fin de période au début de période, on :", choix: ["Divise par (1 + t)", "Ajoute t", "Multiplie par (1 + t)", "Multiplie par n"], bonne: 2, explication: "Chaque versement est placé une période de plus." },
      { q: "5 versements de 8 000 DH ; facteur de valeur acquise 5,637093. V₅ =", choix: ["40 000,00 DH", "33 698,91 DH", "47 802,55 DH", "45 096,74 DH"], bonne: 3, explication: "8 000 × 5,637093 = 45 096,74 DH." },
      { q: "La valeur actuelle de 6 versements de 12 000 DH à 5 % est 60 908,30 DH. Cela signifie :", choix: ["Que l'on recevra 60 908,30 DH dans 6 ans", "Que ces versements équivalent à 60 908,30 DH payés aujourd'hui", "Que les intérêts valent 60 908,30 DH", "Que le taux est de 6 %"], bonne: 1, explication: "La valeur actuelle est l'équivalent à la date d'origine." },
      { q: "Pour un taux positif, la valeur acquise de n versements de 1 DH en fin de période (n > 1) est :", choix: ["Inférieure à n", "Égale à n", "Supérieure à n", "Égale à t"], bonne: 2, explication: "Les intérêts s'ajoutent aux versements." },
      { q: "Actualiser une somme, c'est :", choix: ["Calculer sa valeur à une date antérieure", "Calculer sa valeur future", "La convertir en devises", "Calculer l'impôt"], bonne: 0, explication: "On multiplie par (1 + t)⁻ⁿ." },
      { q: "V₀ = 100 000 ; a = 25 000 ; n = 5. Le facteur à chercher dans la table est :", choix: ["0,25", "4", "5", "20 000"], bonne: 1, explication: "100 000 / 25 000 = 4." },
      { q: "Le facteur cherché est entre celui de 7 % et celui de 8 %. On utilise :", choix: ["La capitalisation", "L'interpolation linéaire", "La moyenne 7,5 % dans tous les cas", "L'escompte"], bonne: 1, explication: "On suppose une variation proportionnelle entre les deux taux." },
      { q: "Après 10 versements, on laisse le capital placé 3 ans sans rien verser. On :", choix: ["Utilise n = 13 dans la formule d'annuités", "Multiplie la valeur acquise par 3", "Multiplie la valeur acquise par (1 + t)³", "Ajoute 3 versements"], bonne: 2, explication: "C'est désormais un capital unique placé à intérêts composés." },
      { q: "Le total des versements est 72 000 DH et la valeur acquise 81 622,95 DH. Les intérêts valent :", choix: ["9 622,95 DH", "81 622,95 DH", "153 622,95 DH", "5 %"], bonne: 0, explication: "81 622,95 − 72 000 = 9 622,95 DH." },
      { q: "Le loyer payé le 1er janvier de chaque année est un exemple d'annuités :", choix: ["De fin de période", "Variables", "De début de période", "Différées"], bonne: 2, explication: "Le versement intervient au début de la période qu'il couvre." },
    ],
  },

  "les-emprunts-indivis": {
    cours: md`
## Introduction

La société NOUR-BOIS (Ifrane) emprunte 300 000 DH à sa banque pour acheter une ligne de sciage. Elle rembourse en cinq ans. Chaque année, elle verse une somme à la banque. Mais dans cette somme, quelle partie est un **coût** (les intérêts) et quelle partie réduit la **dette** ? La réponse se lit dans le tableau d'amortissement.

> Un **emprunt indivis** est un emprunt contracté auprès d'un **seul prêteur**, le plus souvent une banque. Il s'oppose à l'emprunt obligataire, divisé entre de nombreux prêteurs.

Le programme de la filière Sciences de Gestion Comptable retient deux modes de remboursement : par **annuités constantes** et par **amortissements constants**.

## I. Le vocabulaire

| Élément | Symbole | Définition |
|---|---|---|
| Capital emprunté | $E$ | Somme reçue de la banque |
| Capital restant dû | $C_p$ | Dette au début de la période $p$ |
| Intérêt | $I_p$ | Rémunération de la banque : $C_p \times t$ |
| Amortissement | $A_p$ | Partie du capital remboursée |
| Annuité | $a_p$ | Somme versée : $I_p + A_p$ |

Trois règles suffisent à construire n'importe quel tableau :

$$I_p = C_p \times t \qquad a_p = I_p + A_p \qquad C_{p+1} = C_p - A_p$$

> **Attention au mot « amortissement »**. Ici, il désigne le remboursement d'une dette. Il n'a aucun rapport avec l'amortissement d'une machine, qui constate une perte de valeur.

## II. Le remboursement par annuités constantes

### 1. Calculer l'annuité

Le capital emprunté est la valeur actuelle des annuités versées. On en tire :

$$E = a \times \frac{1-(1+t)^{-n}}{t} \quad\Longrightarrow\quad a = E \times \frac{t}{1-(1+t)^{-n}}$$

Pour NOUR-BOIS : $E = 300\,000$, $t = 7\%$, $n = 5$. La table donne $\frac{1-1{,}07^{-5}}{0{,}07} = 4{,}100197$.

$$a = \frac{300\,000}{4{,}100197} = 73\,167{,}21 \text{ DH}$$

### 2. Construire le tableau

| Période | Capital restant dû | Intérêt | Amortissement | Annuité | Capital fin de période |
|---|---|---|---|---|---|
| 1 | 300 000,00 | 21 000,00 | 52 167,21 | 73 167,21 | 247 832,79 |
| 2 | 247 832,79 | 17 348,30 | 55 818,91 | 73 167,21 | 192 013,88 |
| 3 | 192 013,88 | 13 440,97 | 59 726,24 | 73 167,21 | 132 287,64 |
| 4 | 132 287,64 | 9 260,13 | 63 907,07 | 73 167,21 | 68 380,57 |
| 5 | 68 380,57 | 4 786,64 | 68 380,57 | 73 167,21 | 0,00 |
| **Total** | | **65 836,04** | **300 000,00** | **365 836,04** | |

Lecture de la première ligne : l'intérêt est $300\,000 \times 7\% = 21\,000$ DH. L'annuité étant de 73 167,21 DH, il reste $73\,167{,}21 - 21\,000 = 52\,167{,}21$ DH pour rembourser la dette.

L'annuité ne change pas, mais sa composition évolue : au début, l'entreprise paie beaucoup d'intérêts ; à la fin, presque tout sert à rembourser le capital.

### 3. Les relations à connaître

**a) Entre deux amortissements successifs.** Ils forment une suite géométrique de raison $(1+t)$ :

$$A_{p+1} = A_p\,(1+t) \qquad\qquad A_p = A_1\,(1+t)^{p-1}$$

Vérification : $52\,167{,}21 \times 1{,}07 = 55\,818{,}91$ DH. C'est bien $A_2$.

**b) Entre les amortissements et l'emprunt.** La somme des amortissements est égale au capital emprunté :

$$E = A_1 \times \frac{(1+t)^n - 1}{t}$$

**c) Entre la dernière annuité et le dernier amortissement.** Au début de la dernière période, la dette est égale au dernier amortissement, donc :

$$a = A_n\,(1+t)$$

Vérification : $68\,380{,}57 \times 1{,}07 = 73\,167{,}21$ DH.

**d) Le capital restant dû après $p$ versements.** C'est la valeur actuelle des $(n-p)$ annuités qui restent à payer :

$$C_{p+1} = a \times \frac{1-(1+t)^{-(n-p)}}{t}$$

Après 3 versements, il reste 2 annuités : $73\,167{,}21 \times \frac{1-1{,}07^{-2}}{0{,}07} = 132\,287{,}64$ DH. Le tableau donne le même montant, sans avoir à calculer les trois premières lignes.

## III. Le remboursement par amortissements constants

Ici, c'est le remboursement du capital qui est identique chaque année :

$$A = \frac{E}{n} = \frac{300\,000}{5} = 60\,000 \text{ DH}$$

| Période | Capital restant dû | Intérêt | Amortissement | Annuité | Capital fin de période |
|---|---|---|---|---|---|
| 1 | 300 000 | 21 000 | 60 000 | 81 000 | 240 000 |
| 2 | 240 000 | 16 800 | 60 000 | 76 800 | 180 000 |
| 3 | 180 000 | 12 600 | 60 000 | 72 600 | 120 000 |
| 4 | 120 000 | 8 400 | 60 000 | 68 400 | 60 000 |
| 5 | 60 000 | 4 200 | 60 000 | 64 200 | 0 |
| **Total** | | **63 000** | **300 000** | **363 000** | |

Les annuités **diminuent** en progression arithmétique. Chaque année, elles baissent de $A \times t = 60\,000 \times 7\% = 4\,200$ DH.

## IV. Comparer les deux modes

| Critère | Annuités constantes | Amortissements constants |
|---|---|---|
| Annuité | Constante : 73 167,21 | Décroissante : de 81 000 à 64 200 |
| Amortissement | Croissant | Constant : 60 000 |
| Intérêts totaux | 65 836,04 | **63 000,00** |
| Premier versement | **Plus léger** | Plus lourd |

La seconde méthode coûte 2 836,04 DH de moins, parce que la dette diminue plus vite. Mais elle exige un effort plus grand les premières années. Une entreprise qui démarre préfère souvent l'annuité constante, plus facile à prévoir.

## V. Exploiter un extrait de tableau

Les sujets nationaux donnent rarement un tableau complet. Ils fournissent deux ou trois cases et demandent de retrouver les autres.

**Exemple.** Un emprunt est remboursé par annuités constantes. On connaît l'annuité, 54 078,85 DH, le premier amortissement, 34 078,85 DH, et le troisième, 39 749,57 DH.

- **Premier intérêt** : $54\,078{,}85 - 34\,078{,}85 = 20\,000$ DH.
- **Taux** : $\frac{A_3}{A_1} = (1+t)^2 = \frac{39\,749{,}57}{34\,078{,}85} = 1{,}1664$, d'où $1+t = \sqrt{1{,}1664} = 1{,}08$ et $t = 8\ \%$.
- **Capital emprunté** : $I_1 = E \times t$, donc $E = \frac{20\,000}{0{,}08} = 250\,000$ DH.

Trois cases ont suffi. Le réflexe est toujours le même : écrire les relations qui contiennent les données connues, puis isoler l'inconnue.

## VI. D'où vient la relation entre les amortissements ?

Il ne s'agit pas d'une formule à admettre : deux lignes suffisent pour la démontrer. Deux annuités successives sont égales, donc :

$$A_p + I_p = A_{p+1} + I_{p+1}$$

Entre les deux périodes, la dette a baissé de $A_p$. L'intérêt a donc baissé de $A_p \times t$, c'est-à-dire $I_p - I_{p+1} = A_p \times t$. En remplaçant :

$$A_{p+1} = A_p + A_p \times t = A_p\,(1+t)$$

Autrement dit, ce que l'entreprise économise en intérêts sert entièrement à rembourser plus de capital l'année suivante.

## VII. L'effet de la durée

Un emprunteur regarde souvent le montant de l'annuité et oublie le coût total. Voici le même emprunt de 300 000 DH à 7 %, sur trois durées différentes.

| Durée | Annuité | Total des intérêts |
|---|---|---|
| 5 ans | 73 167,21 | 65 836,04 |
| 8 ans | 50 240,33 | 101 922,63 |
| 10 ans | 42 713,25 | 127 132,51 |

En passant de 5 à 10 ans, l'annuité baisse de 42 %, mais les intérêts sont presque multipliés par deux. La bonne durée est la plus courte que la trésorerie de l'entreprise peut supporter. Une règle de bon sens complète ce calcul : on n'emprunte pas sur une durée plus longue que la vie du bien financé. Rembourser encore une machine déjà mise au rebut est une très mauvaise situation.

## VIII. Contrôler son tableau en quatre points

Avant de passer à la question suivante, vérifiez que :

1. la somme des amortissements est égale au capital emprunté ;
2. la dernière case du capital restant dû est nulle, à quelques centimes près ;
3. le dernier amortissement est égal au capital restant dû au début de la dernière période ;
4. chaque amortissement divisé par le précédent donne $(1+t)$, si les annuités sont constantes.

Un écart de quelques centimes vient des arrondis. Un écart de plusieurs dirhams révèle une erreur de calcul, presque toujours dans une ligne d'intérêt.

## IX. L'emprunt dans les comptes de l'entreprise

L'emprunt touche trois documents à la fois.

- **Au bilan**, le compte 1481 affiche le capital restant dû. Pour NOUR-BOIS, il passe de 300 000 DH à 247 832,79 DH après le premier paiement.
- **Dans le CPC**, seuls les intérêts sont une charge, en partie financière. L'amortissement de l'emprunt n'y figure pas, car rembourser une dette n'appauvrit pas l'entreprise : elle perd de l'argent, mais elle doit moins.
- **Dans le tableau de financement**, le capital remboursé est un emploi stable.

Beaucoup d'élèves passent toute l'annuité en charges. C'est une erreur double : le résultat est trop faible et la dette du bilan reste trop élevée.

## X. Trois questions que posent les élèves

**Faut-il recalculer l'annuité chaque année ?** Non. Avec des annuités constantes, on la calcule une seule fois, au début. Seule sa répartition entre intérêt et amortissement change.

**Pourquoi le total versé dépasse-t-il le capital emprunté ?** La différence est la rémunération de la banque, qui se prive de son argent pendant plusieurs années et prend le risque de ne pas être remboursée. Pour NOUR-BOIS, 300 000 DH reçus coûtent 365 836,04 DH rendus.

**Peut-on calculer une ligne sans les précédentes ?** Oui, et c'est souvent le but de la question. Pour la quatrième ligne, on calcule $A_4 = 52\,167{,}21 \times 1{,}07^3 = 63\,907{,}07$ DH, puis $I_4 = 73\,167{,}21 - 63\,907{,}07 = 9\,260{,}14$ DH. On retrouve le tableau à un centime près, à cause des arrondis. Le capital restant dû s'obtient en divisant l'intérêt par le taux.
`,
    exercices: md`
### Exercice 1 — Construire un tableau à annuités constantes

La société CUIR-FÈS emprunte 120 000 DH, remboursables en 4 annuités constantes de fin d'année, à 6 %. On donne $\frac{1-1{,}06^{-4}}{0{,}06} = 3{,}465106$. Calculez l'annuité et présentez le tableau d'amortissement.

<details><summary>Voir le corrigé</summary>

$a = \frac{120\,000}{3{,}465106} = 34\,630{,}98$ DH.

| Période | Capital restant dû | Intérêt | Amortissement | Annuité | Capital fin |
|---|---|---|---|---|---|
| 1 | 120 000,00 | 7 200,00 | 27 430,98 | 34 630,98 | 92 569,02 |
| 2 | 92 569,02 | 5 554,14 | 29 076,84 | 34 630,98 | 63 492,18 |
| 3 | 63 492,18 | 3 809,53 | 30 821,45 | 34 630,98 | 32 670,73 |
| 4 | 32 670,73 | 1 960,24 | 32 670,73 | 34 630,98 | 0,00 |

Total des intérêts : $4 \times 34\,630{,}98 - 120\,000 = 18\,523{,}92$ DH.

</details>

### Exercice 2 — Construire un tableau à amortissements constants

La société AGADIR-FROID emprunte 500 000 DH à 5 %, remboursables en 5 ans par amortissements constants. Présentez le tableau et vérifiez la variation des annuités.

<details><summary>Voir le corrigé</summary>

$A = 500\,000 / 5 = 100\,000$ DH.

| Période | Capital restant dû | Intérêt | Amortissement | Annuité | Capital fin |
|---|---|---|---|---|---|
| 1 | 500 000 | 25 000 | 100 000 | 125 000 | 400 000 |
| 2 | 400 000 | 20 000 | 100 000 | 120 000 | 300 000 |
| 3 | 300 000 | 15 000 | 100 000 | 115 000 | 200 000 |
| 4 | 200 000 | 10 000 | 100 000 | 110 000 | 100 000 |
| 5 | 100 000 | 5 000 | 100 000 | 105 000 | 0 |

L'annuité baisse de $100\,000 \times 5\% = 5\,000$ DH par an. Total des intérêts : 75 000 DH.

</details>

### Exercice 3 — Exploiter un extrait de tableau

Un emprunt est remboursé par annuités constantes de fin d'année. Extrait : $I_1 = 9\,000$ DH ; $A_1 = 26\,463{,}14$ DH ; $A_2 = 27\,786{,}30$ DH.

1. Calculez l'annuité, le taux et le capital emprunté.
2. Calculez le quatrième amortissement.

<details><summary>Voir le corrigé</summary>

1. $a = I_1 + A_1 = 35\,463{,}14$ DH. $1+t = \frac{27\,786{,}30}{26\,463{,}14} = 1{,}05$, donc $t = 5\ \%$. $E = \frac{9\,000}{0{,}05} = 180\,000$ DH.
2. $A_4 = A_1 \times 1{,}05^3 = 26\,463{,}14 \times 1{,}157625 = 30\,634{,}40$ DH.

</details>

### Exercice 4 — Le capital restant dû

L'emprunt de l'exercice 3 est remboursable en 6 annuités. Après le 4e versement, l'entreprise veut rembourser tout le reste. On donne $\frac{1-1{,}05^{-2}}{0{,}05} = 1{,}859410$.

1. Calculez la somme à payer.
2. Quels intérêts économise-t-elle ?

<details><summary>Voir le corrigé</summary>

1. Il reste 2 annuités : $C_5 = 35\,463{,}14 \times 1{,}859410 = 65\,940{,}52$ DH environ (65 940,54 DH dans le tableau, à cause des arrondis).
2. Sans remboursement anticipé, elle paierait encore $2 \times 35\,463{,}14 = 70\,926{,}28$ DH. Économie : $70\,926{,}28 - 65\,940{,}54 = 4\,985{,}74$ DH, sans tenir compte d'une éventuelle pénalité prévue au contrat.

</details>

### Exercice 5 — Choisir le mode de remboursement

La société MARBRE-KHÉMISSET emprunte 400 000 DH sur 8 ans à 6 %. On donne $\frac{1-1{,}06^{-8}}{0{,}06} = 6{,}209794$. Sa trésorerie ne lui permet pas de payer plus de 70 000 DH la première année.

1. Calculez la première annuité et le total des intérêts dans les deux modes de remboursement.
2. Quel mode conseillez-vous ?

<details><summary>Voir le corrigé</summary>

1. **Annuités constantes** : $a = \frac{400\,000}{6{,}209794} = 64\,414{,}38$ DH ; intérêts $= 8 \times 64\,414{,}38 - 400\,000 = 115\,315{,}04$ DH.

**Amortissements constants** : $A = 50\,000$ ; première annuité $= 50\,000 + 24\,000 = 74\,000$ DH ; intérêts : $24\,000 + 21\,000 + 18\,000 + 15\,000 + 12\,000 + 9\,000 + 6\,000 + 3\,000 = 108\,000$ DH.

2. Les amortissements constants coûtent 7 315,04 DH de moins, mais la première annuité (74 000 DH) dépasse la limite de 70 000 DH. Je conseille donc les **annuités constantes** : l'entreprise paie un peu plus d'intérêts, mais elle respecte sa contrainte de trésorerie.

</details>

### Exercice 6 — Type examen : l'emprunt et la comptabilité

Le 01/10/2024, la société SEL-MOHAMMEDIA emprunte 150 000 DH à sa banque, remboursables en 5 annuités constantes à 9 %, la première le 30/09/2025. On donne $\frac{1-1{,}09^{-5}}{0{,}09} = 3{,}889651$.

1. Calculez l'annuité et présentez les deux premières lignes du tableau.
2. Enregistrez le paiement de la première annuité au 30/09/2025 (hors TVA sur intérêts).
3. Passez l'écriture d'inventaire concernant les intérêts au 31/12/2025.

<details><summary>Voir le corrigé</summary>

1. $a = \frac{150\,000}{3{,}889651} = 38\,563{,}87$ DH.

| Période | Capital restant dû | Intérêt | Amortissement | Annuité | Capital fin |
|---|---|---|---|---|---|
| 1 | 150 000,00 | 13 500,00 | 25 063,87 | 38 563,87 | 124 936,13 |
| 2 | 124 936,13 | 11 244,25 | 27 319,62 | 38 563,87 | 97 616,51 |

2. Paiement de l'annuité :

| Compte | Débit | Crédit |
|---|---|---|
| 1481 Emprunts auprès des établissements de crédit | 25 063,87 | |
| 6311 Intérêts des emprunts et dettes | 13 500,00 | |
| 5141 Banques | | 38 563,87 |

3. Les intérêts d'octobre à décembre 2025 appartiennent à l'exercice 2025, mais seront payés le 30/09/2026 : $11\,244{,}25 \times \frac{3}{12} = 2\,811{,}06$ DH.

| Compte | Débit | Crédit |
|---|---|---|
| 6311 Intérêts des emprunts et dettes | 2 811,06 | |
| 4493 Intérêts courus et non échus à payer | | 2 811,06 |

</details>
`,
    resume: md`
## L'essentiel — Les emprunts indivis

- **Emprunt indivis** : un seul prêteur, en général une banque.
- **Trois règles** : $I_p = C_p \times t$ ; $a_p = I_p + A_p$ ; $C_{p+1} = C_p - A_p$.
- **Annuité constante** : $a = E \times \frac{t}{1-(1+t)^{-n}}$.
- Avec des annuités constantes, les amortissements **augmentent** : $A_{p+1} = A_p(1+t)$.
- **Capital emprunté** : $E = A_1\,\frac{(1+t)^n-1}{t}$, ou $E = \frac{I_1}{t}$.
- **Dernier amortissement** : $a = A_n(1+t)$.
- **Capital restant dû** après $p$ versements : valeur actuelle des $(n-p)$ annuités restantes.
- **Amortissements constants** : $A = \frac{E}{n}$ ; les annuités **baissent** de $A \times t$ par an.
- Les amortissements constants coûtent **moins d'intérêts**, mais le premier versement est plus lourd.
- En comptabilité : 1481 pour le capital, 6311 pour les intérêts, 5141 pour l'annuité versée.
`,
    qcm: [
      { q: "Un emprunt indivis est contracté auprès :", choix: ["D'un seul prêteur", "Du public, par obligations", "Des associés seulement", "De l'État"], bonne: 0, explication: "Il s'oppose à l'emprunt obligataire, réparti entre plusieurs prêteurs." },
      { q: "L'annuité d'un emprunt comprend :", choix: ["Le capital restant dû et l'intérêt", "L'intérêt et l'amortissement", "L'amortissement et la TVA", "Le capital emprunté et le taux"], bonne: 1, explication: "Annuité = intérêt + amortissement." },
      { q: "Capital restant dû 200 000 DH, taux 6 %. L'intérêt de l'année est :", choix: ["6 000 DH", "20 000 DH", "1 200 DH", "12 000 DH"], bonne: 3, explication: "200 000 × 0,06 = 12 000 DH." },
      { q: "Dans un remboursement par annuités constantes, les amortissements :", choix: ["Sont constants", "Diminuent", "Augmentent en progression géométrique", "Augmentent en progression arithmétique"], bonne: 2, explication: "La raison est (1 + t)." },
      { q: "A₁ = 20 000 et A₂ = 21 600. Le taux est :", choix: ["6 %", "8 %", "1,6 %", "10 %"], bonne: 1, explication: "21 600 / 20 000 = 1,08." },
      { q: "I₁ = 15 000 et t = 5 %. Le capital emprunté est :", choix: ["300 000 DH", "75 000 DH", "750 000 DH", "150 000 DH"], bonne: 0, explication: "15 000 / 0,05 = 300 000 DH." },
      { q: "Emprunt de 240 000 DH sur 6 ans par amortissements constants. Chaque amortissement est de :", choix: ["24 000 DH", "60 000 DH", "40 000 DH", "Cela dépend du taux"], bonne: 2, explication: "240 000 / 6 = 40 000 DH, quel que soit le taux." },
      { q: "Dans ce même emprunt, au taux de 5 %, la première annuité est :", choix: ["40 000 DH", "52 000 DH", "12 000 DH", "42 000 DH"], bonne: 1, explication: "40 000 + 240 000 × 5 % = 52 000 DH." },
      { q: "Dans ce même emprunt, les annuités baissent chaque année de :", choix: ["2 000 DH", "12 000 DH", "5 %", "40 000 DH"], bonne: 0, explication: "A × t = 40 000 × 5 % = 2 000 DH." },
      { q: "Le capital restant dû après p versements constants est :", choix: ["La somme des intérêts payés", "p × a", "La valeur acquise des p annuités versées", "La valeur actuelle des (n − p) annuités restantes"], bonne: 3, explication: "C'est la dette vue du côté des versements à venir." },
      { q: "À taux et durée identiques, le total des intérêts est plus faible avec :", choix: ["Les annuités constantes", "Les amortissements constants", "Les deux donnent le même total", "Cela dépend de la banque"], bonne: 1, explication: "La dette diminue plus vite dès la première année." },
      { q: "Au paiement d'une annuité, la partie amortissement est enregistrée au débit du compte :", choix: ["6311", "1481", "6193", "2832"], bonne: 1, explication: "Elle réduit la dette envers la banque ; ce n'est pas une charge." },
    ],
  },

  "le-choix-des-investissements-van-et-tir": {
    cours: md`
## Introduction

La société PLASTI-ATLAS (Settat) peut acheter une machine de 300 000 DH. Celle-ci rapportera de l'argent pendant cinq ans. Faut-il l'acheter ? Additionner les recettes futures ne suffit pas : 100 000 DH reçus dans cinq ans valent moins que 100 000 DH reçus aujourd'hui. Il faut donc **actualiser**.

> Un **investissement** est une dépense engagée aujourd'hui pour obtenir des recettes pendant plusieurs années.

Ce chapitre utilise directement les outils du chapitre sur les annuités. Il figure au programme de la filière Sciences de Gestion Comptable. Le cadre de référence du national ne prévoit pas de question sur ce thème et aucun des 13 sujets de 2018 à 2024 relus ne le pose : on l'étudie pour les contrôles continus et pour l'après-bac, où il est partout.

## I. Les données d'un projet

| Élément | Contenu |
|---|---|
| Capital investi ($I$) | Prix d'achat, frais d'installation et d'essai |
| Durée de vie ($n$) | Nombre d'années d'utilisation prévues |
| Flux nets de trésorerie ($F_p$) | Recettes − dépenses de chaque année, après impôt |
| Valeur résiduelle ($VR$) | Prix de revente probable à la fin |
| Taux d'actualisation ($t$) | Rentabilité minimale exigée par l'entreprise |

### Calculer un flux net de trésorerie

L'amortissement de la machine n'est pas une dépense : aucun argent ne sort. Mais il diminue le bénéfice, donc l'impôt. On calcule d'abord le résultat, puis on **réintègre** l'amortissement.

$$F = \text{Résultat après impôt} + \text{Dotation aux amortissements}$$

Pour PLASTI-ATLAS : amortissement linéaire sur 5 ans, soit 60 000 DH par an ; taux de l'impôt sur les sociétés : 20 %.

| Année | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|
| Recettes | 260 000 | 280 000 | 300 000 | 300 000 | 290 000 |
| − Dépenses d'exploitation | 150 000 | 160 000 | 168 000 | 170 000 | 172 000 |
| − Amortissement | 60 000 | 60 000 | 60 000 | 60 000 | 60 000 |
| = Résultat avant impôt | 50 000 | 60 000 | 72 000 | 70 000 | 58 000 |
| − IS (20 %) | 10 000 | 12 000 | 14 400 | 14 000 | 11 600 |
| = Résultat après impôt | 40 000 | 48 000 | 57 600 | 56 000 | 46 400 |
| + Amortissement | 60 000 | 60 000 | 60 000 | 60 000 | 60 000 |
| **= Flux net** | **100 000** | **108 000** | **117 600** | **116 000** | **106 400** |

> On **ne déduit pas les intérêts** de l'emprunt qui finance le projet. Le coût du financement est déjà pris en compte par le taux d'actualisation : le déduire une seconde fois pénaliserait le projet deux fois.

## II. La valeur actuelle nette (VAN)

La VAN compare, à la date d'aujourd'hui, ce que le projet rapporte et ce qu'il coûte.

$$VAN = \sum_{p=1}^{n} F_p\,(1+t)^{-p} - I$$

S'il existe une valeur résiduelle, on ajoute $VR\,(1+t)^{-n}$.

**Calcul pour PLASTI-ATLAS, au taux de 10 %** :

| Année | Flux net | Coefficient $1{,}10^{-p}$ | Flux actualisé |
|---|---|---|---|
| 1 | 100 000 | 0,909091 | 90 909,09 |
| 2 | 108 000 | 0,826446 | 89 256,20 |
| 3 | 117 600 | 0,751315 | 88 354,62 |
| 4 | 116 000 | 0,683013 | 79 229,56 |
| 5 | 106 400 | 0,620921 | 66 066,03 |
| **Total** | **548 000** | | **413 815,50** |

$$VAN = 413\,815{,}50 - 300\,000 = +113\,815{,}50 \text{ DH}$$

### La règle de décision

- **VAN positive** : le projet rapporte plus que les 10 % exigés. On l'accepte.
- **VAN nulle** : il rapporte exactement 10 %.
- **VAN négative** : il rapporte moins que l'exigence. On le rejette.
- Entre **deux projets de même durée**, on choisit celui dont la VAN est la plus élevée.

Quand les flux sont **égaux**, on gagne du temps avec la formule des annuités : $VAN = F \times \frac{1-(1+t)^{-n}}{t} - I$.

## III. Le taux interne de rentabilité (TIR)

Si le taux d'actualisation augmente, les flux futurs pèsent moins lourd et la VAN diminue. À un certain taux, elle devient nulle.

> Le **taux interne de rentabilité** (TIR) est le taux pour lequel la VAN est **égale à zéro**.

$$\sum_{p=1}^{n} F_p\,(1+TIR)^{-p} = I$$

On le trouve par essais, puis par interpolation.

| Taux | VAN de PLASTI-ATLAS |
|---|---|
| 10 % | + 113 815,50 |
| 20 % | + 25 090,02 |
| 23 % | + 4 356,76 |
| 24 % | − 2 077,00 |

La VAN change de signe entre 23 % et 24 % :

$$TIR = 23 + (24-23) \times \frac{4\,356{,}76}{4\,356{,}76 + 2\,077{,}00} \approx 23{,}68\ \%$$

### La règle de décision

- **TIR supérieur** au taux exigé : le projet est rentable. Ici, 23,68 % > 10 %.
- **TIR inférieur** au taux exigé : le projet est rejeté.

Le TIR se lit aussi autrement : c'est le taux d'emprunt maximal que le projet peut supporter sans faire perdre d'argent à l'entreprise.

## IV. VAN ou TIR ?

| | VAN | TIR |
|---|---|---|
| Unité | Dirhams | Pourcentage |
| Ce qu'elle mesure | L'enrichissement de l'entreprise | La rentabilité du projet |
| Exige un taux au départ ? | Oui | Non |
| Calcul | Direct | Par essais et interpolation |

Pour un **seul** projet, les deux critères donnent toujours la même réponse. Pour choisir entre **deux** projets, ils peuvent se contredire : dans ce cas, on retient en général la VAN, car elle mesure l'argent réellement gagné.

## V. Les limites du calcul

Les flux sont des **prévisions**. Un concurrent peut ouvrir à côté, le prix de la matière première peut monter, la machine peut tomber en panne. Le calcul ne dit rien non plus des effets non financiers : conditions de travail, pollution, image de l'entreprise. La VAN et le TIR éclairent la décision ; ils ne la prennent pas à la place du dirigeant.

## VI. Et si les prévisions étaient fausses ?

Une bonne étude ne s'arrête pas à un seul calcul. Le gérant de PLASTI-ATLAS demande : « Que se passe-t-il si je vends moins que prévu ? » On refait donc la VAN à 10 % avec des recettes plus faibles, sans rien changer d'autre.

| Recettes | VAN à 10 % | Décision |
|---|---|---|
| Prévision initiale | + 113 815,50 | Accepter |
| 5 % de moins | + 70 690,13 | Accepter |
| 10 % de moins | + 27 564,76 | Accepter |
| 15 % de moins | − 15 560,61 | Rejeter |

Le projet supporte une baisse d'environ 13 % de ses recettes. En dessous, il perd de l'argent. Ce tableau est plus utile au dirigeant que la VAN seule : il lui indique sa **marge de sécurité**. Si le marché est stable, 13 % est rassurant. Si un concurrent arrive dans la même ville, c'est peu.

On remarque aussi qu'une baisse de 10 % des recettes fait perdre les trois quarts de la VAN. La raison est simple : les dépenses et le prix de la machine, eux, ne baissent pas.

## VII. En combien de temps récupère-t-on son argent ?

Certaines entreprises, surtout les plus petites, posent d'abord cette question. On additionne les flux jusqu'à atteindre le capital investi.

| Année | Flux net | Cumul |
|---|---|---|
| 1 | 100 000 | 100 000 |
| 2 | 108 000 | 208 000 |
| 3 | 117 600 | 325 600 |

Le capital de 300 000 DH est récupéré pendant la troisième année. Il manque 92 000 DH à la fin de la deuxième, soit $\frac{92\,000}{117\,600} \times 12 \approx 9{,}4$ mois. Le délai de récupération est donc d'environ 2 ans et 9 mois et demi.

Ce critère est facile à comprendre, mais il a deux défauts. Il ignore tout ce qui se passe après la récupération, et il additionne des sommes de dates différentes sans les actualiser. Il complète la VAN, il ne la remplace pas.

## VIII. Les étapes d'une étude complète

1. **Chiffrer le capital investi**, avec le transport, l'installation et la formation du personnel.
2. **Estimer les recettes et les dépenses** de chaque année, en restant prudent.
3. **Calculer l'amortissement**, puis l'impôt, puis les flux nets.
4. **Choisir le taux d'actualisation** : il doit au moins couvrir le coût de l'argent emprunté.
5. **Calculer la VAN**, puis le TIR.
6. **Tester** une hypothèse plus défavorable.
7. **Conclure par une phrase** : accepter, refuser ou étudier une autre solution.

### Trois erreurs à éviter

- **Oublier l'exposant** : le flux de la troisième année se multiplie par $(1+t)^{-3}$, et non par $(1+t)^{-1}$ trois années de suite.
- **Actualiser le capital investi** : il est payé aujourd'hui, à la date 0. On le retranche tel quel.
- **Interpoler entre deux taux éloignés** : entre 10 % et 40 %, la courbe de la VAN n'est pas une droite et le TIR obtenu serait faux. On choisit deux taux voisins, si possible séparés d'un seul point.

## IX. Reconnaître les différents types d'investissement

Le même calcul s'applique à des projets très différents, mais les flux ne se devinent pas de la même façon.

| Type | Exemple | Comment estimer les flux ? |
|---|---|---|
| Renouvellement | Remplacer une machine usée | Comparer les coûts avant et après : pannes, énergie, réparations |
| Capacité | Ajouter une deuxième ligne de production | Estimer les ventes supplémentaires et leurs dépenses |
| Productivité | Acheter une machine plus rapide | Chiffrer le temps gagné et la matière économisée |
| Innovation | Lancer un nouveau produit | Étudier le marché : ce sont les prévisions les plus fragiles |

Pour un renouvellement, le gain n'est pas une recette nouvelle, mais une **dépense évitée**. Une presse qui consomme 30 000 DH d'énergie de moins par an rapporte bien 30 000 DH avant impôt, même si les ventes ne bougent pas.

On retient seulement les flux **causés par le projet**. Le salaire du directeur, payé avec ou sans la machine, n'entre pas dans le calcul. En revanche, le recrutement d'un technicien pour la conduire en fait partie.

**Et si deux projets n'ont pas la même durée ?** Comparer directement leurs VAN serait injuste : un projet de huit ans a plus de temps pour rapporter qu'un projet de quatre ans. Le programme du Bac se limite donc aux projets de durée identique. Les méthodes qui traitent l'autre cas sont étudiées après le Bac, en gestion financière.
`,
    exercices: md`
### Exercice 1 — VAN avec des flux constants

Une boulangerie de Salé envisage un four de 200 000 DH qui dégage 65 000 DH de flux net par an pendant 4 ans. Taux : 10 %. On donne $\frac{1-1{,}10^{-4}}{0{,}10} = 3{,}169865$. Calculez la VAN et concluez.

<details><summary>Voir le corrigé</summary>

$VAN = 65\,000 \times 3{,}169865 - 200\,000 = 206\,041{,}23 - 200\,000 = +6\,041{,}23$ DH environ.

La VAN est positive : le projet est acceptable au taux de 10 %. Elle reste cependant faible, une petite baisse des ventes suffirait à la rendre négative.

</details>

### Exercice 2 — Calculer les flux nets

La société IMPRIM-GUELIZ étudie une presse de 200 000 DH, amortissable sur 4 ans en linéaire. IS : 20 %.

| Année | 1 | 2 | 3 | 4 |
|---|---|---|---|---|
| Recettes | 180 000 | 200 000 | 220 000 | 210 000 |
| Dépenses | 100 000 | 110 000 | 118 000 | 116 000 |

1. Calculez les flux nets.
2. Calculez la VAN à 8 %. On donne les coefficients : 0,925926 ; 0,857339 ; 0,793832 ; 0,735030.

<details><summary>Voir le corrigé</summary>

1. Amortissement : 50 000 DH par an.

| Année | 1 | 2 | 3 | 4 |
|---|---|---|---|---|
| Résultat avant impôt | 30 000 | 40 000 | 52 000 | 44 000 |
| IS (20 %) | 6 000 | 8 000 | 10 400 | 8 800 |
| Résultat après impôt | 24 000 | 32 000 | 41 600 | 35 200 |
| + Amortissement | 50 000 | 50 000 | 50 000 | 50 000 |
| **Flux net** | **74 000** | **82 000** | **91 600** | **85 200** |

2. Flux actualisés : $68\,518{,}52 + 70\,301{,}78 + 72\,715{,}03 + 62\,624{,}54 = 274\,159{,}87$ DH. VAN $= 274\,159{,}87 - 200\,000 = +74\,159{,}87$ DH : le projet est rentable.

</details>

### Exercice 3 — Le TIR par interpolation

Pour le projet de l'exercice 1 (200 000 DH, 4 flux de 65 000 DH), la VAN est de + 1 658,97 DH à 11 % et de − 2 572,29 DH à 12 %.

1. Calculez le TIR.
2. La banque propose un emprunt à 12,5 %. Que conseillez-vous ?

<details><summary>Voir le corrigé</summary>

1. $TIR = 11 + \frac{1\,658{,}97}{1\,658{,}97 + 2\,572{,}29} \approx 11{,}39\ \%$.
2. Le projet rapporte 11,39 %, moins que le coût de l'emprunt (12,5 %). L'entreprise perdrait de l'argent : il faut négocier un taux plus bas ou renoncer.

</details>

### Exercice 4 — Choisir entre deux projets

Deux projets coûtent 250 000 DH chacun et durent 4 ans. Projet A : 90 000 DH par an. Projet B : 60 000, 80 000, 110 000 puis 130 000 DH. Taux : 10 %. Coefficients : 0,909091 ; 0,826446 ; 0,751315 ; 0,683013.

1. Calculez les deux VAN.
2. Quel projet choisir ? Un argument peut-il jouer en faveur de l'autre ?

<details><summary>Voir le corrigé</summary>

1. **A** : somme des coefficients = 3,169865 ; $90\,000 \times 3{,}169865 = 285\,287{,}85$ ; VAN $= 35\,287{,}85$ DH.

**B** : $54\,545{,}46 + 66\,115{,}68 + 82\,644{,}65 + 88\,791{,}69 = 292\,097{,}48$ ; VAN $= 42\,097{,}48$ DH.

2. On choisit **B**, dont la VAN est supérieure d'environ 6 800 DH. En faveur de A : il rapporte plus vite (90 000 DH dès la première année contre 60 000 DH), ce qui est moins risqué, car les prévisions les plus lointaines sont les moins sûres.

</details>

### Exercice 5 — Vrai ou faux, avec justification

1. On déduit l'amortissement pour calculer le flux net, puis on ne le réintègre pas.
2. Si le taux d'actualisation augmente, la VAN augmente.
3. Une VAN nulle signifie que le projet ne rapporte rien.
4. Il faut déduire les intérêts de l'emprunt dans le calcul des flux.

<details><summary>Voir le corrigé</summary>

1. **Faux.** On le déduit pour calculer l'impôt, puis on le réintègre, car ce n'est pas une sortie d'argent.
2. **Faux.** La VAN **diminue** : les flux futurs, divisés par un nombre plus grand, valent moins aujourd'hui.
3. **Faux.** Le projet récupère le capital investi et rapporte exactement le taux d'actualisation.
4. **Faux.** Le coût du financement est déjà contenu dans le taux d'actualisation.

</details>

### Exercice 6 — Cas complet avec valeur résiduelle

La société DESSAL-TAN-TAN investit 400 000 DH dans une unité de filtration, amortie en linéaire sur 5 ans. Recettes annuelles : 320 000 DH ; dépenses annuelles : 190 000 DH ; IS : 20 % ; valeur résiduelle nette d'impôt : 50 000 DH. Taux : 10 %. On donne $\frac{1-1{,}10^{-5}}{0{,}10} = 3{,}790787$ et $1{,}10^{-5} = 0{,}620921$.

1. Calculez le flux net annuel.
2. Calculez la VAN avec, puis sans la valeur résiduelle.
3. La VAN (avec valeur résiduelle) est de + 6 727,10 DH à 17 % et de − 2 884,02 DH à 18 %. Calculez le TIR et concluez.

<details><summary>Voir le corrigé</summary>

1. Amortissement : 80 000. Résultat avant impôt : $320\,000 - 190\,000 - 80\,000 = 50\,000$ ; IS : 10 000 ; résultat net : 40 000. Flux net $= 40\,000 + 80\,000 = 120\,000$ DH par an.

2. Flux actualisés : $120\,000 \times 3{,}790787 = 454\,894{,}44$. Valeur résiduelle actualisée : $50\,000 \times 0{,}620921 = 31\,046{,}05$.

- Avec valeur résiduelle : $454\,894{,}44 + 31\,046{,}05 - 400\,000 = +85\,940{,}49$ DH.
- Sans valeur résiduelle : $+54\,894{,}44$ DH.

3. $TIR = 17 + \frac{6\,727{,}10}{6\,727{,}10 + 2\,884{,}02} \approx 17{,}70\ \%$. Le TIR dépasse largement les 10 % exigés, et la VAN reste positive même si l'unité ne vaut plus rien à la fin : le projet est solide.

</details>
`,
    resume: md`
## L'essentiel — VAN et TIR

- **Investir** : dépenser aujourd'hui pour encaisser pendant plusieurs années.
- **Flux net** = résultat après impôt + dotation aux amortissements.
- L'amortissement n'est **pas** une sortie d'argent, mais il réduit l'impôt.
- On **ne déduit pas** les intérêts de l'emprunt : le taux d'actualisation en tient compte.
- **VAN** = somme des flux actualisés − capital investi (+ valeur résiduelle actualisée).
- VAN **positive** : projet accepté ; VAN **négative** : projet rejeté.
- Entre deux projets de **même durée** : la VAN la plus élevée.
- **TIR** : taux qui annule la VAN ; on le trouve par essais puis **interpolation**.
- TIR **supérieur** au taux exigé : projet rentable.
- Quand le taux d'actualisation **augmente**, la VAN **diminue**.
`,
    qcm: [
      { q: "La VAN est égale à :", choix: ["La somme des flux − le capital investi", "La somme des flux actualisés − le capital investi", "Le résultat net + l'amortissement", "Le capital investi × le taux"], bonne: 1, explication: "On compare les recettes et la dépense à la même date." },
      { q: "Un projet est accepté si sa VAN est :", choix: ["Positive", "Négative", "Égale au capital investi", "Inférieure au TIR"], bonne: 0, explication: "Il rapporte plus que le taux exigé." },
      { q: "Résultat après impôt 30 000, amortissement 20 000. Le flux net est :", choix: ["10 000 DH", "30 000 DH", "50 000 DH", "20 000 DH"], bonne: 2, explication: "On réintègre l'amortissement : 30 000 + 20 000." },
      { q: "L'amortissement est réintégré parce qu'il :", choix: ["Est une recette", "Augmente l'impôt", "Est payé à la banque", "N'entraîne aucune sortie d'argent"], bonne: 3, explication: "C'est une charge calculée, sans paiement." },
      { q: "Le TIR est le taux qui :", choix: ["Maximise la VAN", "Annule la VAN", "Est fixé par la banque", "Est égal au taux de l'IS"], bonne: 1, explication: "À ce taux, les flux actualisés sont égaux au capital investi." },
      { q: "Quand le taux d'actualisation augmente, la VAN :", choix: ["Diminue", "Augmente", "Reste constante", "Devient égale au TIR"], bonne: 0, explication: "Les flux futurs pèsent moins lourd aujourd'hui." },
      { q: "Flux de 50 000 DH par an pendant 5 ans, facteur 3,790787, capital 180 000 DH. La VAN est :", choix: ["+ 70 000,00 DH", "− 9 539,35 DH", "+ 9 539,35 DH", "+ 189 539,35 DH"], bonne: 2, explication: "50 000 × 3,790787 − 180 000 = 9 539,35 DH." },
      { q: "TIR = 14 %, taux exigé = 10 %. Le projet est :", choix: ["À rejeter", "Rentable", "Neutre", "Impossible à juger"], bonne: 1, explication: "Il rapporte plus que le minimum demandé." },
      { q: "VAN = + 3 000 à 15 % et − 1 000 à 16 %. Le TIR est d'environ :", choix: ["15,25 %", "15,50 %", "16,75 %", "15,75 %"], bonne: 3, explication: "15 + 3 000 / (3 000 + 1 000) = 15,75 %." },
      { q: "Les intérêts de l'emprunt qui finance le projet :", choix: ["Se déduisent des flux chaque année", "Ne se déduisent pas des flux", "S'ajoutent aux flux", "Remplacent l'amortissement"], bonne: 1, explication: "Le taux d'actualisation représente déjà le coût du financement." },
      { q: "La valeur résiduelle est reçue :", choix: ["À la fin de la durée de vie, donc actualisée sur n années", "Au début du projet", "Chaque année", "Jamais"], bonne: 0, explication: "On ajoute VR × (1 + t)⁻ⁿ aux flux actualisés." },
      { q: "Deux projets de même durée : VAN A = 40 000, VAN B = 55 000. On choisit en principe :", choix: ["A, moins risqué", "Aucun", "B", "Celui dont le capital est le plus faible"], bonne: 2, explication: "B enrichit davantage l'entreprise." },
    ],
  },
};
