// Analyse financière (S4) — compléments par chapitre : description SEO, résumé, exercices 2 à 6, QCM.
const md = String.raw;

const chapitres = {
  1: {
    titre: "Introduction à l'analyse financière",
    description: "Objectifs de l'analyse financière, utilisateurs, sources d'information au Maroc (CGNC, AMMC), démarche du diagnostic et commentaire, avec exercices corrigés.",
    resume: md`
## L'essentiel — Introduction à l'analyse financière

- L'**analyse financière** porte un **jugement** sur l'activité, la **rentabilité**, l'**équilibre** et la **solvabilité** d'une entreprise à partir de ses documents comptables.
- Trois questions : l'entreprise est-elle **rentable** ? **équilibrée** ? **solvable** ?
- Utilisateurs : dirigeants, associés, **banques** (capacité de remboursement), fournisseurs (liquidité), salariés (valeur ajoutée), État, investisseurs.
- Sources : les cinq états de synthèse du **CGNC** (bilan, CPC, ESG, tableau de financement, ETIC), la communication des sociétés cotées (AMMC), le registre de commerce, les données du HCP et de Bank Al-Maghrib, les informations qualitatives.
- Démarche : **collecter → retraiter → analyser l'activité et la rentabilité → analyser la structure → ratios → flux (tableau de financement) → conclure**.
- **Analyse statique** (photographie à une date) et **analyse dynamique** (flux et évolutions).
- Un ratio n'a de sens que **comparé** : dans le temps, avec le secteur, avec des normes.
- Limites : coût historique, bilan à une date, choix comptables, absence du qualitatif.
- Commentaire : **constat chiffré → explication → conséquence → recommandation**.
- Quatre objectifs : **rentabilité, liquidité, solvabilité, indépendance** ; trois risques : exploitation, financier, défaillance.
- Trois cycles : **investissement, exploitation, financement**. Le cycle d'exploitation crée un décalage à financer.
- **TCAM** = (valeur finale / valeur initiale)^(1/k) − 1 ; on distingue la croissance **en valeur** et la croissance **réelle**.
`,
    exercices: md`
### Exercice 2 — Deux négociants en matériaux de construction

Deux entreprises casablancaises de négoce de matériaux présentent les chiffres suivants (en milliers de DH) :

| Élément | Entreprise A | Entreprise B |
|---|---:|---:|
| Chiffre d'affaires | 50 000 | 30 000 |
| Résultat net | 2 000 | 1 800 |
| Capitaux propres | 10 000 | 12 000 |
| Total du bilan | 40 000 | 20 000 |
| Créances clients | 12 500 | 5 000 |

1. Calculez pour chaque entreprise : la marge nette, la rentabilité financière, le ratio d'autonomie (capitaux propres / total du bilan) et le délai clients (créances clients / CA × 360, en négligeant la TVA).
2. Quelle entreprise préfère un associé ? une banque ? Justifiez.

<details><summary>Voir le corrigé</summary>

**1)**

| Ratio | A | B |
|---|---:|---:|
| Marge nette | $2\,000 / 50\,000 = 4\,\%$ | $1\,800 / 30\,000 = 6\,\%$ |
| Rentabilité financière | $2\,000 / 10\,000 = 20\,\%$ | $1\,800 / 12\,000 = 15\,\%$ |
| Autonomie | $10\,000 / 40\,000 = 25\,\%$ | $12\,000 / 20\,000 = 60\,\%$ |
| Délai clients | $12\,500 / 50\,000 \times 360 = 90$ jours | $5\,000 / 30\,000 \times 360 = 60$ jours |

**2)** L'**associé** est attiré par A, qui rémunère mieux les capitaux propres (20 % contre 15 %) grâce à un fort endettement (75 % du bilan financé par des tiers). La **banque** préfère B : autonomie financière élevée (60 %), meilleure marge et clients qui paient plus vite. A est plus rentable pour ses associés **mais plus risquée** : une baisse d'activité pèserait lourdement sur un bilan très endetté.

</details>

### Exercice 3 — Atlas Plast : lire une évolution sur trois ans

La société « Atlas Plast » (Tanger) présente l'évolution suivante (en milliers de DH) :

| Élément | N−2 | N−1 | N |
|---|---:|---:|---:|
| Chiffre d'affaires | 40 000 | 46 000 | 52 900 |
| Excédent brut d'exploitation (EBE) | 6 000 | 6 440 | 6 348 |
| Besoin de financement global (BFG) | 8 000 | 11 500 | 15 870 |
| Trésorerie nette | + 1 200 | − 300 | − 2 400 |

1. Calculez le taux de croissance annuel du CA, le taux de marge brute d'exploitation (EBE / CA) et le BFG en jours de CA (BFG / CA × 360).
2. Rédigez un diagnostic de six lignes.

<details><summary>Voir le corrigé</summary>

**1)**

| | N−2 | N−1 | N |
|---|---:|---:|---:|
| Croissance du CA | — | + 15 % | + 15 % |
| EBE / CA | 15 % | 14 % | 12 % |
| BFG en jours de CA | 72 j | 90 j | 108 j |

Calculs : $46\,000 / 40\,000 - 1 = 15\,\%$ ; $52\,900 / 46\,000 - 1 = 15\,\%$ ; $6\,440 / 46\,000 = 14\,\%$ ; $15\,870 / 52\,900 \times 360 = 108$ jours.

**2) Diagnostic.** Atlas Plast connaît une croissance soutenue de 15 % par an, mais elle est **mal maîtrisée**. D'une part, la rentabilité d'exploitation s'érode (l'EBE ne représente plus que 12 % du CA contre 15 %). D'autre part, le besoin de financement global progresse beaucoup plus vite que l'activité : il passe de 72 à 108 jours de CA, ce qui traduit un allongement des délais clients ou un gonflement des stocks. Faute de ressources stables supplémentaires, la trésorerie devient négative (− 2 400 milliers de DH) : c'est l'**effet ciseaux** d'une croissance financée par le découvert. L'entreprise doit réduire son BFG (recouvrement, gestion des stocks) et renforcer ses ressources permanentes.

</details>

### Exercice 4 — Berkane Agrumes : croissance en valeur et croissance réelle

La station d'emballage « Berkane Agrumes » conditionne des clémentines pour l'export. Son chiffre d'affaires et son résultat net évoluent ainsi (en milliers de DH). La dernière ligne donne l'indice de ses prix de vente.

| | N−3 | N−2 | N−1 | N |
|---|---:|---:|---:|---:|
| Chiffre d'affaires | 12 000 | 13 200 | 13 860 | 15 972 |
| Résultat net | 600 | 686 | 693 | 719 |
| Indice des prix de vente | 100 | 103 | 107 | 110 |

1. Calculez le taux de croissance annuel moyen du chiffre d'affaires entre N−3 et N.
2. Calculez les indices base 100 du chiffre d'affaires et du résultat net en N. Que montre leur comparaison ?
3. Calculez la croissance réelle (en volume) du chiffre d'affaires entre N−3 et N.
4. Le directeur déclare : « Nos ventes ont augmenté d'un tiers. » Que lui répondez-vous ?

<details><summary>Voir le corrigé</summary>

**1) Croissance moyenne.** Trois années séparent N−3 de N, donc $k = 3$ :

$$\text{TCAM} = \left(\frac{15\,972}{12\,000}\right)^{1/3} - 1 = 1{,}331^{1/3} - 1 = \mathbf{10\,\%}$$

**2) Indices en N.** Chiffre d'affaires : $15\,972 / 12\,000 \times 100 = \mathbf{133{,}1}$. Résultat net : $719 / 600 \times 100 = \mathbf{119{,}8}$.

Le résultat (+ 19,8 %) progresse moins vite que les ventes (+ 33,1 %). La marge nette recule donc : elle passe de $600 / 12\,000 = 5\,\%$ à $719 / 15\,972 \approx 4{,}5\,\%$.

**3) Croissance réelle.** On retire la hausse des prix (10 % en trois ans) :

$$\frac{1{,}331}{1{,}10} - 1 = \mathbf{21\,\%}$$

**4) Réponse au directeur.** Le chiffre d'affaires **en valeur** a bien augmenté d'un tiers. Mais une partie vient des prix : en **volume**, la station n'a vendu que 21 % de plus en trois ans, soit environ 6,6 % par an. De plus, chaque dirham vendu rapporte moins qu'avant. Il faut chercher ce qui pèse sur la marge : prix d'achat des fruits, emballages, transport ou charges de personnel.

</details>

### Exercice 5 — La coopérative de tapis de Taznakht : le cycle d'exploitation

Une coopérative de tisseuses de Taznakht achète de la laine, tisse des tapis et les vend à des bazars de Ouarzazate et de Marrakech. Les durées moyennes sont : stockage de la laine 40 jours ; tissage 25 jours ; stockage des tapis finis 30 jours ; délai de paiement des clients 50 jours ; délai obtenu des fournisseurs 45 jours. Les dépenses d'exploitation sont en moyenne de 6 500 DH par jour.

1. Calculez la durée totale du cycle d'exploitation, puis la durée à financer.
2. Estimez le montant que la coopérative doit avancer en permanence.
3. Les bazars acceptent de payer à 30 jours. Que devient ce montant ? D'où vient l'argent libéré ?
4. En plus, la coopérative vend désormais une partie de ses tapis sur commande : le stockage des tapis finis tombe à 15 jours. Même question.
5. À quel cycle appartiennent : l'achat d'un métier à tisser, l'achat de laine, un emprunt de cinq ans, une vente à crédit ?

<details><summary>Voir le corrigé</summary>

**1) Le cycle.** $40 + 25 + 30 + 50 = \mathbf{145\ jours}$ entre l'arrivée de la laine et l'encaissement. Les fournisseurs en financent 45 : il reste $145 - 45 = \mathbf{100\ jours}$ à financer.

**2) Le montant avancé.** $100 \times 6\,500 = \mathbf{650\,000\ DH}$. C'est une approximation : on suppose que toutes les dépenses attendent la même durée.

**3) Clients à 30 jours.** On gagne $50 - 30 = 20$ jours : $80 \times 6\,500 = 520\,000$ DH. La coopérative libère $20 \times 6\,500 = \mathbf{130\,000\ DH}$. Cet argent ne vient pas d'un bénéfice : il était déjà à elle, mais il dormait chez les bazars.

**4) Vente sur commande.** On gagne encore 15 jours : $65 \times 6\,500 = \mathbf{422\,500\ DH}$, soit 227 500 DH de moins qu'au départ.

**5) Les cycles.** Métier à tisser : **investissement**. Laine et vente à crédit : **exploitation**. Emprunt de cinq ans : **financement**.

</details>

### Exercice 6 — Trois dossiers sur le bureau du banquier (niveau examen)

Une agence bancaire de Casablanca reçoit trois demandes de crédit d'équipement. Elle ne peut en accepter qu'une cette semaine. Données de l'exercice N, en milliers de DH :

| Élément | Société A | Société B | Société C |
|---|---:|---:|---:|
| Chiffre d'affaires | 24 000 | 40 000 | 15 000 |
| Excédent brut d'exploitation (EBE) | 3 600 | 2 800 | 1 800 |
| Charges d'intérêts | 360 | 980 | 450 |
| Capacité d'autofinancement (CAF) | 2 500 | 1 500 | 1 200 |
| Dettes de financement | 5 000 | 7 500 | 4 200 |
| Capitaux propres | 9 000 | 5 000 | 3 500 |
| Total du bilan | 18 000 | 22 000 | 11 000 |
| Trésorerie nette | + 800 | − 2 600 | − 300 |

1. Calculez pour chaque société : EBE / CA, charges d'intérêts / EBE, dettes de financement / CAF, dettes de financement / capitaux propres et capitaux propres / total du bilan.
2. Comparez aux repères de la banque : dettes / CAF inférieur à 4 ans ; dettes / capitaux propres inférieur à 1 ; autonomie d'au moins 30 % ; intérêts inférieurs à 30 % de l'EBE.
3. Quel dossier acceptez-vous ? Que proposez-vous aux deux autres ?
4. Citez deux informations non chiffrées que vous demanderiez avant de signer.

<details><summary>Voir le corrigé</summary>

**1) Les ratios**

| Ratio | A | B | C | Repère |
|---|---:|---:|---:|---|
| EBE / CA | 15 % | 7 % | 12 % | — |
| Intérêts / EBE | 10 % | 35 % | 25 % | moins de 30 % |
| Dettes de financement / CAF | 2 ans | 5 ans | 3,5 ans | moins de 4 ans |
| Dettes de financement / capitaux propres | 0,56 | 1,5 | 1,2 | moins de 1 |
| Capitaux propres / total du bilan | 50 % | 22,7 % | 31,8 % | au moins 30 % |

Exemple de calcul pour C : $4\,200 / 1\,200 = 3{,}5$ ans ; $4\,200 / 3\,500 = 1{,}2$.

**2) Comparaison.** A respecte les **quatre** repères, avec une marge confortable. B n'en respecte **aucun**. C en respecte trois sur quatre : seul le rapport entre dettes et capitaux propres dépasse la limite.

**3) Décision.** On accepte **A** : forte marge, faible endettement, trésorerie positive. Pour **C**, le dossier est défendable si les associés renforcent les capitaux propres (il manque $4\,200 - 3\,500 = 700$ pour revenir à un rapport de 1) ou si un organisme de garantie comme **Tamwilcom** couvre une partie du risque. Pour **B**, c'est un refus en l'état : son chiffre d'affaires est le plus élevé des trois, mais son EBE ne représente que 7 % des ventes et sa trésorerie est très négative. Elle doit d'abord redresser ses marges et consolider ses crédits de trésorerie.

**4) Informations qualitatives.** Par exemple : la dépendance à un gros client ou à un fournisseur, l'expérience des dirigeants, le carnet de commandes, l'âge des équipements, l'historique des incidents de paiement.

À retenir : la **taille** (chiffre d'affaires) ne dit rien de la solidité. B vend le plus et présente pourtant le plus grand risque.

</details>
`,
    qcm: [
      { q: "L'analyse financière a pour objet principal :", choix: ["De tenir la comptabilité", "D'établir les budgets", "De calculer l'impôt sur les sociétés", "De porter un jugement sur la rentabilité, l'équilibre et la solvabilité"], bonne: 3, explication: "Elle transforme les comptes en diagnostic." },
      { q: "Le principal souci d'un banquier qui étudie une demande de crédit est :", choix: ["Le partage de la valeur ajoutée", "La capacité de remboursement de l'entreprise", "Le cours de Bourse", "Le nombre de salariés"], bonne: 1, explication: "Il vérifie que la CAF permet de rembourser les dettes." },
      { q: "Au Maroc, les états de synthèse du régime normal sont au nombre de :", choix: ["Cinq", "Trois", "Deux", "Sept"], bonne: 0, explication: "Bilan, CPC, ESG, tableau de financement et ETIC." },
      { q: "L'autorité qui contrôle l'information financière des sociétés cotées au Maroc est :", choix: ["Bank Al-Maghrib", "Le HCP", "L'AMMC", "La CNSS"], bonne: 2, explication: "L'Autorité Marocaine du Marché des Capitaux." },
      { q: "L'analyse dynamique étudie :", choix: ["Un bilan à une date donnée", "Les flux et les évolutions sur plusieurs exercices", "Uniquement les ratios de liquidité", "Le seul CPC"], bonne: 1, explication: "Elle explique comment l'entreprise a évolué." },
      { q: "Pour interpréter un ratio, il faut surtout :", choix: ["Le comparer dans le temps et avec le secteur", "Le calculer avec beaucoup de décimales", "Le calculer sur un seul exercice", "L'arrondir"], bonne: 0, explication: "Un ratio isolé n'a pas de signification." },
      { q: "Une limite de l'analyse financière est que le bilan :", choix: ["Est mensuel", "Est toujours en valeur de marché", "Ne contient pas de dettes", "Est établi au coût historique"], bonne: 3, explication: "Les actifs figurent à leur coût d'origine, pas à leur valeur actuelle." },
      { q: "Une entreprise très rentable peut quand même faire faillite si :", choix: ["Ses capitaux propres sont élevés", "Son résultat augmente", "Sa trésorerie ne lui permet pas de payer ses dettes échues", "Elle distribue peu de dividendes"], bonne: 2, explication: "Rentabilité et solvabilité sont deux notions différentes." },
      { q: "Dettes de financement 8 000, CAF 2 000. Capacité de remboursement ?", choix: ["4 ans", "0,25 an", "6 000", "10 ans"], bonne: 0, explication: "8 000 / 2 000 = 4 années de CAF." },
      { q: "Un commentaire d'analyse financière efficace suit l'ordre :", choix: ["Recommandation, constat, chiffre", "Constat chiffré, explication, conséquence, recommandation", "Conclusion puis calculs", "Uniquement des chiffres"], bonne: 1, explication: "Chaque affirmation s'appuie sur un chiffre puis débouche sur une action." },
      { q: "La liquidité d'une entreprise désigne :", choix: ["Sa capacité à dégager un bénéfice", "La valeur de ses immobilisations", "Sa capacité à payer ses dettes à court terme", "La part des dividendes versés"], bonne: 2, explication: "La solvabilité, elle, concerne l'ensemble des dettes." },
      { q: "Cycle d'exploitation de 100 jours, fournisseurs payés à 40 jours. La durée à financer est de :", choix: ["140 jours", "100 jours", "40 jours", "60 jours"], bonne: 3, explication: "100 − 40 = 60 jours." },
      { q: "Le chiffre d'affaires augmente de 10 % et les prix de vente de 10 %. En volume, l'activité :", choix: ["Augmente de 20 %", "Est stable", "Augmente de 10 %", "Baisse de 10 %"], bonne: 1, explication: "1,10 / 1,10 = 1 : toute la hausse vient des prix." },
    ],
  },

  2: {
    titre: "Les documents financiers de base",
    description: "Bilan et CPC selon le CGNC, état des soldes de gestion, tableau de financement et ETIC : structure, liens entre états et exercices corrigés pour le S4.",
    resume: md`
## L'essentiel — Les documents financiers de base

- Cinq états de synthèse (CGNC, loi 9-88) : **bilan**, **CPC**, **ESG**, **tableau de financement**, **ETIC**. Ils doivent donner une **image fidèle**.
- **Bilan (actif)** : actif immobilisé (classe 2 : non-valeurs, incorporelles, corporelles, financières), actif circulant hors trésorerie (classe 3 : stocks, créances, TVP), trésorerie actif (classe 5). Présenté en brut, amortissements et provisions, net.
- **Bilan (passif)** : financement permanent (classe 1 : capitaux propres, capitaux propres assimilés, dettes de financement, provisions durables), passif circulant hors trésorerie (classe 4), trésorerie passif (classe 5 : crédits d'escompte, de trésorerie, banques créditrices).
- **CPC** à trois niveaux : exploitation, financier (→ résultat courant), non courant ; résultat avant impôts − IS = **résultat net**.
- **ESG** = tableau de formation des résultats (marge, VA, EBE…) + CAF et autofinancement.
- **Tableau de financement** : synthèse des masses et tableau des emplois et ressources.
- **ETIC** : méthodes, détail des postes, échéances des créances et dettes, engagements (crédit-bail, effets escomptés) — indispensable aux retraitements.
- Liens : résultat net du CPC = résultat du passif ; dotations du CPC = hausse des amortissements ; variation des stocks du CPC = écart entre les deux bilans.
- **Analyse verticale** : chaque masse en % du total (structure). **Analyse horizontale** : variation d'un exercice à l'autre.
- Loi 9-88 : états établis dans les **trois mois** ; CA ≤ **10 millions de DH** : dispense de l'ESG, du tableau de financement et de l'ETIC.
- Avant de calculer : comptes certifiés ? mêmes méthodes ? même durée ? date représentative ? engagements hors bilan ?
`,
    exercices: md`
### Exercice 2 — Classer les comptes dans les masses du bilan

Indiquez la masse du bilan CGNC (actif immobilisé, actif circulant, trésorerie actif, financement permanent, passif circulant, trésorerie passif) de chacun des postes suivants :

a) Emprunt obligataire ; b) Banque, solde créditeur ; c) Titres de participation ; d) Clients, effets à recevoir ; e) Subventions d'investissement ; f) Frais d'augmentation du capital ; g) État, TVA due ; h) Chèques à encaisser ; i) Provision pour dépréciation des stocks ; j) Provision durable pour litige ; k) Titres et valeurs de placement ; l) Crédit de trésorerie à 3 mois.

<details><summary>Voir le corrigé</summary>

| Poste | Masse |
|---|---|
| a) Emprunt obligataire | Financement permanent (dettes de financement) |
| b) Banque, solde créditeur | **Trésorerie passif** |
| c) Titres de participation | Actif immobilisé (immobilisations financières) |
| d) Clients, effets à recevoir | Actif circulant |
| e) Subventions d'investissement | Financement permanent (capitaux propres assimilés) |
| f) Frais d'augmentation du capital | Actif immobilisé (immobilisations en non-valeur) |
| g) État, TVA due | Passif circulant |
| h) Chèques à encaisser | Trésorerie actif |
| i) Provision pour dépréciation des stocks | Vient en **déduction** des stocks (actif circulant, colonne « amortissements et provisions ») |
| j) Provision durable pour litige | Financement permanent |
| k) Titres et valeurs de placement | Actif circulant (et non trésorerie, dans le bilan CGNC) |
| l) Crédit de trésorerie | Trésorerie passif |

</details>

### Exercice 3 — Retrouver les liens entre deux bilans et le CPC

Toujours chez « Marrakech Céramique », on dispose des informations suivantes :
- amortissements cumulés des constructions : 400 000 DH au 31/12/N−1, 450 000 DH au 31/12/N (aucune cession) ;
- amortissements cumulés du matériel de transport : 200 000 DH au 31/12/N−1 et 160 000 DH au 31/12/N. En N, un véhicule acquis 100 000 DH et amorti à hauteur de 80 000 DH a été cédé 35 000 DH ;
- stock de produits finis (valeur brute) : 300 000 DH au 31/12/N−1 et 340 000 DH au 31/12/N ;
- le résultat de N−1 (150 000 DH) a été affecté ainsi : 5 % à la réserve légale, 60 000 DH de dividendes, le solde aux autres réserves.

1. Calculez la dotation de N aux amortissements des constructions.
2. Calculez la dotation de N aux amortissements du matériel de transport, la VNA du véhicule cédé et le résultat de cession. Où figurent ces éléments dans le CPC ?
3. Calculez la variation de stock de produits finis et indiquez sa place dans le CPC.
4. Retrouvez la réserve légale et les autres réserves au 31/12/N−1.

<details><summary>Voir le corrigé</summary>

**1)** Sans cession : dotation $= 450\,000 - 400\,000 = \mathbf{50\,000\ DH}$ (charge d'exploitation, dotations d'exploitation).

**2)** Amortissements finaux = initiaux + dotation − amortissements des biens sortis : $160\,000 = 200\,000 + D - 80\,000$, d'où $D = \mathbf{40\,000\ DH}$.
- VNA du véhicule cédé : $100\,000 - 80\,000 = \mathbf{20\,000\ DH}$ → **charges non courantes** ;
- prix de cession : 35 000 DH → **produits non courants** ;
- plus-value : $35\,000 - 20\,000 = \mathbf{15\,000\ DH}$, comprise dans le résultat non courant.

**3)** Variation de stock $= 340\,000 - 300\,000 = \mathbf{+\,40\,000\ DH}$, portée en **produits d'exploitation** (« variation de stocks de produits »). La production stockée est une production de l'exercice, même si elle n'est pas encore vendue.

**4)** Réserve légale : $150\,000 \times 5\,\% = 7\,500$ DH ; autres réserves : $150\,000 - 7\,500 - 60\,000 = 82\,500$ DH.
- Réserve légale au 31/12/N−1 : $120\,000 - 7\,500 = \mathbf{112\,500\ DH}$ ;
- Autres réserves au 31/12/N−1 : $280\,000 - 82\,500 = \mathbf{197\,500\ DH}$.

</details>

### Exercice 4 — Trois bilans, trois métiers

Voici la structure du bilan de trois entreprises, en pourcentage du total. L'une est un **hôtel** de Taghazout, l'autre un **supermarché** de Salé, la troisième une **société d'installations électriques** de Casablanca qui travaille surtout pour des administrations.

| Masse | X | Y | Z |
|---|---:|---:|---:|
| Actif immobilisé | 88 | 38 | 18 |
| Stocks | 1 | 42 | 17 |
| Créances | 6 | 5 | 55 |
| Trésorerie actif | 5 | 15 | 10 |
| Capitaux propres | 52 | 20 | 28 |
| Dettes de financement | 38 | 15 | 7 |
| Passif circulant | 8 | 62 | 47 |
| Trésorerie passif | 2 | 3 | 18 |

1. Attribuez chaque bilan à son entreprise en justifiant par deux indices.
2. Calculez, en points de pourcentage, le fonds de roulement fonctionnel (financement permanent − actif immobilisé), le besoin de financement global (stocks + créances − passif circulant) et la trésorerie nette.
3. Quelle entreprise vous paraît la plus fragile ? Pourquoi ?

<details><summary>Voir le corrigé</summary>

**1) Attribution**
- **X = l'hôtel** : 88 % d'actif immobilisé (bâtiments, mobilier) et presque aucun stock.
- **Y = le supermarché** : gros stocks (42 %), très peu de créances (5 %) car les clients paient à la caisse, et un passif circulant énorme (62 %) : ce sont les fournisseurs.
- **Z = l'installateur électrique** : 55 % de créances, car les administrations paient tard, et peu d'immobilisations.

**2) Les trois grandeurs** (en % du total du bilan)

| | X | Y | Z |
|---|---:|---:|---:|
| Fonds de roulement fonctionnel | 2 | − 3 | 17 |
| Besoin de financement global | − 1 | − 15 | 25 |
| Trésorerie nette | 3 | 12 | − 8 |

Exemple pour Z : $(28 + 7) - 18 = 17$ ; $(17 + 55) - 47 = 25$ ; $17 - 25 = -8$, ce que confirme $10 - 18 = -8$ ✔.

**3) La plus fragile** est **Z**. Son fonds de roulement est pourtant le plus élevé des trois, mais ses créances absorbent encore plus : elle vit grâce à sa banque (18 % du passif). Y a un fonds de roulement négatif et se porte bien, parce que ses fournisseurs la financent. On ne juge donc jamais une masse isolément.

</details>

### Exercice 5 — Larache Pêche : du solde des comptes au bilan, avec des pièges

La société « Larache Pêche » congèle et vend du poisson. Voici ses soldes au 31 décembre N (en milliers de DH) :

| Élément | Brut | Amort. et prov. |
|---|---:|---:|
| Frais préliminaires | 80 | 48 |
| Constructions | 1 800 | 360 |
| Matériel frigorifique | 1 400 | 560 |
| Dépôts et cautionnements versés | 40 | — |
| Stocks de produits | 620 | 20 |
| Clients | 980 | 60 |
| Avances au personnel | 15 | — |
| TVA récupérable | 70 | — |
| Titres et valeurs de placement | 100 | — |
| Banque A (solde débiteur) | 140 | — |
| Caisse | 8 | — |

Autres soldes : capital 1 500 ; réserve légale 90 ; report à nouveau **débiteur** 70 ; subventions d'investissement 120 ; emprunts bancaires 1 300 ; provisions durables pour risques 50 ; fournisseurs 610 ; clients créditeurs (avances reçues) 45 ; organismes sociaux 55 ; État créditeur 85 ; Banque B (solde **créditeur**) 190. Le résultat net a été oublié dans le document.

1. Où classez-vous : le report à nouveau débiteur, les avances reçues des clients, la Banque B, les dépôts et cautionnements ?
2. Calculez l'actif net par masse, puis retrouvez le résultat net par différence.
3. Présentez le passif en grandes masses et vérifiez l'équilibre.
4. Quelle part du total représentent les capitaux propres ? Commentez en deux phrases.

<details><summary>Voir le corrigé</summary>

**1) Les quatre pièges**
- **Report à nouveau débiteur** : c'est une perte ancienne. Il reste dans les capitaux propres, mais **en moins**.
- **Avances reçues des clients** : l'entreprise doit livrer ou rembourser. C'est une **dette** du passif circulant, pas une créance négative.
- **Banque B** : un découvert est une **trésorerie passif**. On ne le soustrait pas de la Banque A.
- **Dépôts et cautionnements** : l'argent est bloqué longtemps : **immobilisations financières**.

**2) L'actif net et le résultat**

| Masse | Calcul | Net |
|---|---|---:|
| Actif immobilisé | $32 + 1\,440 + 840 + 40$ | 2 352 |
| Actif circulant | $600 + 920 + 15 + 70 + 100$ | 1 705 |
| Trésorerie actif | $140 + 8$ | 148 |
| **Total actif** | | **4 205** |

Passif sans le résultat : $1\,500 + 90 - 70 + 120 + 1\,300 + 50 + 610 + 45 + 55 + 85 + 190 = 3\,975$.

$$\text{Résultat net} = 4\,205 - 3\,975 = \mathbf{+\,230}$$

**3) Le passif**

| Masse | Calcul | Montant |
|---|---|---:|
| Capitaux propres | $1\,500 + 90 - 70 + 230$ | 1 750 |
| Subventions d'investissement | | 120 |
| Dettes de financement | | 1 300 |
| Provisions durables | | 50 |
| **Financement permanent** | | **3 220** |
| **Passif circulant** | $610 + 45 + 55 + 85$ | **795** |
| **Trésorerie passif** | | **190** |
| **Total passif** | | **4 205** ✔ |

**4) Commentaire.** Les capitaux propres représentent $1\,750 / 4\,205 \approx 41{,}6\,\%$ du total, un niveau correct. La société est redevenue bénéficiaire après une perte ancienne (report à nouveau débiteur), mais elle utilise déjà un découvert de 190 : sa trésorerie nette vaut $148 - 190 = -42$.

</details>

### Exercice 6 — Erfoud Dattes : reconstituer un CPC et le relier au bilan (niveau examen)

Le CPC de « Erfoud Dattes » a été en partie effacé. Il reste les informations suivantes pour l'exercice N (en milliers de DH) : produits d'exploitation 8 400 ; résultat d'exploitation 760 ; charges financières 210 ; résultat courant 590 ; produits non courants 120 ; résultat avant impôts 640 ; résultat net 512.

En N−1, le résultat courant était de 640 et le résultat net de 480. Au 1er janvier N, les capitaux propres s'élevaient à 3 200. En N, la société a versé 300 de dividendes et n'a pas augmenté son capital.

1. Retrouvez : les charges d'exploitation, le résultat financier, les produits financiers, le résultat non courant, les charges non courantes et l'impôt.
2. Quel est le taux d'impôt apparent (impôt / résultat avant impôts) ?
3. Calculez les capitaux propres au 31 décembre N.
4. Le gérant se réjouit : « Le résultat net progresse. » Êtes-vous d'accord avec son optimisme ?

<details><summary>Voir le corrigé</summary>

**1) Les montants effacés.** On remonte la cascade du CPC.

| Élément | Raisonnement | Montant |
|---|---|---:|
| Charges d'exploitation | $8\,400 - 760$ | 7 640 |
| Résultat financier | $590 - 760$ | − 170 |
| Produits financiers | $-170 + 210$ | 40 |
| Résultat non courant | $640 - 590$ | 50 |
| Charges non courantes | $120 - 50$ | 70 |
| Impôt sur les résultats | $640 - 512$ | 128 |

**2) Taux apparent** : $128 / 640 = \mathbf{20\,\%}$.

**3) Capitaux propres à la clôture.** On part de l'ouverture, on retire ce qui est sorti, on ajoute le nouveau bénéfice :

$$3\,200 - 300 + 512 = \mathbf{3\,412}$$

**4) L'optimisme du gérant.** Le résultat net monte de 480 à 512 (+ 6,7 %), mais le résultat **courant** recule de 640 à 590 (− 7,8 %). L'activité normale rapporte donc **moins** qu'avant. C'est le résultat non courant (+ 50) qui sauve l'année, et il ne se répétera pas forcément : il peut venir de la vente d'un terrain ou d'une machine. Les charges financières (210) absorbent aussi $210 / 760 \approx 27{,}6\,\%$ du résultat d'exploitation. Le diagnostic correct est : résultat net en hausse, **performance courante en baisse**.

</details>
`,
    qcm: [
      { q: "Le bilan est :", choix: ["Une photographie du patrimoine à la date de clôture", "Un état de flux de l'exercice", "Un budget", "Un tableau de trésorerie mensuel"], bonne: 0, explication: "C'est un état de stock, à une date." },
      { q: "Un découvert bancaire figure au bilan CGNC dans :", choix: ["La trésorerie actif", "Le passif circulant", "La trésorerie passif", "Les dettes de financement"], bonne: 2, explication: "Banques, soldes créditeurs : trésorerie passif." },
      { q: "Les subventions d'investissement figurent dans :", choix: ["Les dettes de financement", "Les capitaux propres assimilés", "Le passif circulant", "Les produits d'exploitation uniquement"], bonne: 1, explication: "Elles font partie du financement permanent." },
      { q: "Le résultat courant est égal à :", choix: ["Produits − charges non courantes", "Résultat d'exploitation + résultat non courant", "Résultat net + IS", "Résultat d'exploitation + résultat financier"], bonne: 3, explication: "Il reflète l'activité normale et récurrente." },
      { q: "La VNA des immobilisations cédées est une charge :", choix: ["D'exploitation", "Financière", "Non courante", "Supplétive"], bonne: 2, explication: "Elle figure dans les charges non courantes du CPC." },
      { q: "L'état qui détaille les échéances des dettes et les engagements hors bilan est :", choix: ["Le CPC", "L'ETIC", "L'ESG", "Le bilan"], bonne: 1, explication: "L'état des informations complémentaires." },
      { q: "L'ESG comprend :", choix: ["Le tableau de formation des résultats et le tableau de la CAF", "Le bilan et le CPC", "Le tableau de financement", "Les engagements hors bilan"], bonne: 0, explication: "Il réorganise le CPC en soldes significatifs." },
      { q: "Les immobilisations en non-valeur sont :", choix: ["Des biens revendables", "Des titres de placement", "Des stocks", "Des charges immobilisées sans valeur de revente"], bonne: 3, explication: "Frais préliminaires, charges à répartir : l'analyste les retire de l'actif." },
      { q: "Amortissements cumulés 300 000 au début, 340 000 à la fin, aucune cession. Dotation de l'exercice ?", choix: ["340 000", "40 000", "640 000", "300 000"], bonne: 1, explication: "340 000 − 300 000 = 40 000." },
      { q: "Le résultat net du CPC se retrouve au bilan dans :", choix: ["L'actif circulant", "Les dettes de financement", "Les capitaux propres", "La trésorerie"], bonne: 2, explication: "Il figure au passif, avant affectation." },
      { q: "L'analyse verticale d'un bilan consiste à :", choix: ["Additionner l'actif et le passif", "Calculer la variation d'une année à l'autre", "Comparer le bilan et le CPC", "Exprimer chaque masse en pourcentage du total"], bonne: 3, explication: "Elle montre la structure du bilan ; l'analyse horizontale montre les variations." },
      { q: "Au Maroc, une entreprise dont le chiffre d'affaires est de 6 millions de DH est dispensée :", choix: ["De l'ESG, du tableau de financement et de l'ETIC", "Du CPC", "Du bilan", "De toute comptabilité"], bonne: 0, explication: "La loi 9-88 fixe ce seuil à 10 millions de DH." },
      { q: "Un compte bancaire dont le solde est créditeur dans les livres de l'entreprise se place :", choix: ["En trésorerie actif", "En actif circulant", "En trésorerie passif", "En dettes de financement"], bonne: 2, explication: "C'est un découvert : l'entreprise doit de l'argent à sa banque." },
    ],
  },

  3: {
    titre: "Les soldes intermédiaires de gestion (SIG)",
    description: "Tableau de formation des résultats (ESG) : marge brute, production, valeur ajoutée, EBE, résultats, ratios et partage de la VA, avec exercices corrigés.",
    resume: md`
## L'essentiel — Les soldes intermédiaires de gestion

- Le **tableau de formation des résultats (TFR)** de l'ESG décompose la formation du résultat.
- **Marge brute sur ventes en l'état** = ventes de marchandises − achats revendus (achats ± variation de stocks de marchandises).
- **Production** = ventes de biens et services produits ± variation de stocks de produits + immobilisations produites pour elle-même.
- **Consommation** = achats consommés de matières et fournitures + autres charges externes.
- **Valeur ajoutée** = marge brute + production − consommation : richesse créée par l'entreprise.
- **EBE** = VA + subventions d'exploitation − impôts et taxes − charges de personnel : performance de l'exploitation, indépendante du financement et des amortissements. Négatif : **IBE**.
- Résultat d'exploitation = EBE + autres produits − autres charges + reprises − dotations ; puis ± résultat financier = **résultat courant** ; ± non courant − IS = **résultat net**.
- Ratios : taux de marge commerciale, **VA / CA** (intégration), **EBE / CA**, charges de personnel / VA, charges financières / EBE, marge nette.
- Partage de la VA : personnel, État, prêteurs, entreprise (autofinancement), associés.
- Retraitements : **crédit-bail** (redevance → dotation + intérêts : VA et EBE augmentent), **intérimaires** (→ charges de personnel : VA augmente, EBE inchangé).
- **TFR retraité** : crédit-bail (part amortissement en dotations, part intérêts en charges financières), intérim en charges de personnel ; le **résultat courant ne change pas**.
- **Productivité** = VA / effectif ; variation = effet effectif + effet productivité ; CA : effet quantité + effet prix.
- **Taux de marque** = marge / prix de vente ; **taux de marge** = marge / coût d'achat.
`,
    exercices: md`
### Exercice 2 — Ifrane Agro : une croissance qui ne crée pas de valeur

La société « Ifrane Agro » (transformation de fruits) présente les soldes suivants (en milliers de DH) :

| Élément | N−1 | N |
|---|---:|---:|
| Chiffre d'affaires (= production, pas de variation de stocks) | 8 000 | 9 200 |
| Consommation de l'exercice | 4 800 | 5 980 |
| Impôts et taxes | 120 | 130 |
| Charges de personnel | 1 600 | 1 780 |
| Dotations d'exploitation | 500 | 560 |
| Résultat financier | − 200 | − 260 |
| Résultat non courant | + 30 | − 40 |
| Impôts sur les résultats | 170 | 100 |

1. Calculez pour chaque année la VA, l'EBE, le résultat d'exploitation, le résultat courant et le résultat net.
2. Calculez le taux de croissance du CA, VA / CA, EBE / CA, charges de personnel / VA et la marge nette.
3. Commentez.

<details><summary>Voir le corrigé</summary>

**1)**

| (milliers de DH) | N−1 | N |
|---|---:|---:|
| Valeur ajoutée | $8\,000 - 4\,800 = 3\,200$ | $9\,200 - 5\,980 = 3\,220$ |
| EBE | $3\,200 - 120 - 1\,600 = 1\,480$ | $3\,220 - 130 - 1\,780 = 1\,310$ |
| Résultat d'exploitation | $1\,480 - 500 = 980$ | $1\,310 - 560 = 750$ |
| Résultat courant | $980 - 200 = 780$ | $750 - 260 = 490$ |
| Résultat net | $780 + 30 - 170 = 640$ | $490 - 40 - 100 = 350$ |

**2)**

| Ratio | N−1 | N |
|---|---:|---:|
| Croissance du CA | — | + 15 % |
| VA / CA | 40,0 % | 35,0 % |
| EBE / CA | 18,5 % | 14,2 % |
| Charges de personnel / VA | 50,0 % | 55,3 % |
| Marge nette | 8,0 % | 3,8 % |

**3)** Le chiffre d'affaires progresse de 15 %, mais la valeur ajoutée stagne (+ 0,6 %) : la consommation augmente de 25 %, sans doute sous l'effet de la hausse du prix des fruits et de l'énergie, que l'entreprise n'a pas répercutée sur ses prix. Les charges de personnel absorbent une part croissante de la VA (55 %) et l'EBE recule de 11,5 %. Le résultat net est presque divisé par deux, aggravé par la hausse des charges financières et un résultat non courant négatif. La croissance est donc **sans création de valeur** : l'entreprise doit revoir sa politique de prix et ses achats.

</details>

### Exercice 3 — Retraiter le crédit-bail et le personnel intérimaire

Une entreprise présente : VA 2 000 ; EBE 700 ; résultat d'exploitation 400 ; résultat financier − 100 ; résultat courant 300 (en milliers de DH). Ses autres charges externes comprennent :
- des redevances de crédit-bail de 240, que l'on décompose en amortissement 180 et intérêts 60 ;
- des factures d'une agence d'intérim de 90.

1. Recalculez la VA, l'EBE, le résultat d'exploitation, le résultat financier et le résultat courant après retraitement.
2. Pourquoi ce retraitement est-il utile pour comparer deux entreprises ?

<details><summary>Voir le corrigé</summary>

**1)**
- **Consommation** : diminue de $240 + 90 = 330$ (les deux montants quittent les autres charges externes).
- **VA** : $2\,000 + 330 = \mathbf{2\,330}$.
- **Charges de personnel** : augmentent de 90 (intérimaires).
- **EBE** : $700 + 240 = \mathbf{940}$ (l'intérim, reclassé en personnel, ne change pas l'EBE).
- **Résultat d'exploitation** : $400 + 240 - 180 = \mathbf{460}$ (la redevance disparaît des charges externes, la dotation de 180 apparaît).
- **Résultat financier** : $-100 - 60 = \mathbf{-160}$.
- **Résultat courant** : $460 - 160 = \mathbf{300}$, **inchangé** : le retraitement déplace les charges entre les soldes sans modifier leur total.

**2)** Une entreprise qui loue ses machines en crédit-bail paraît avoir une VA et un EBE plus faibles qu'une entreprise qui les a achetées à crédit, alors que leur situation économique est la même. Le retraitement place les deux entreprises sur un **pied d'égalité** : l'usage du bien est traité comme une acquisition financée par emprunt.

</details>

### Exercice 4 — Sefrou Électroménager : partir du taux de marque

Un magasin d'électroménager de Sefrou réalise un chiffre d'affaires **TTC** de 7 200 milliers de DH (TVA 20 %). Son taux de marque est de 25 %. Son stock est passé de 500 à 620. Autres charges externes : 420 ; impôts et taxes : 36 ; charges de personnel : 504 ; dotations : 110 ; charges d'intérêts : 70. Il n'y a pas d'élément non courant. Taux d'impôt supposé : 20 %.

1. Calculez le chiffre d'affaires HT, la marge brute et les achats revendus.
2. Calculez le montant des achats de marchandises de l'exercice.
3. Établissez les soldes jusqu'au résultat net.
4. Quel est le taux de marge (sur coût d'achat) ? Pourquoi diffère-t-il du taux de marque ?

<details><summary>Voir le corrigé</summary>

**1)** CA HT : $7\,200 / 1{,}20 = \mathbf{6\,000}$. Marge brute : $6\,000 \times 25\,\% = \mathbf{1\,500}$. Achats revendus : $6\,000 - 1\,500 = \mathbf{4\,500}$.

**2)** Achats revendus = achats + stock initial − stock final, donc :

$$\text{Achats} = 4\,500 - 500 + 620 = \mathbf{4\,620}$$

Le magasin a acheté 120 de plus qu'il n'a vendu : ce surplus est resté en rayon.

**3) Les soldes** (en milliers de DH)

| Solde | Calcul | Montant |
|---|---|---:|
| Valeur ajoutée | $1\,500 - 420$ | 1 080 |
| EBE | $1\,080 - 36 - 504$ | 540 |
| Résultat d'exploitation | $540 - 110$ | 430 |
| Résultat courant | $430 - 70$ | 360 |
| Impôt (20 %) | $360 \times 20\,\%$ | 72 |
| **Résultat net** | | **288** |

**4)** Taux de marge : $1\,500 / 4\,500 \approx \mathbf{33{,}3\,\%}$. La marge est la même (1 500), mais on la divise par le **coût d'achat**, plus petit que le prix de vente. Le taux de marge est donc toujours supérieur au taux de marque.

</details>

### Exercice 5 — Faisceaux de Kénitra : d'où vient la croissance ?

Une usine de Kénitra fabrique des faisceaux électriques pour l'automobile :

| | N−1 | N |
|---|---:|---:|
| Quantités vendues (unités) | 200 000 | 230 000 |
| Prix de vente unitaire (DH) | 150 | 144 |
| Valeur ajoutée (milliers de DH) | 10 200 | 11 270 |
| Effectif moyen | 170 | 196 |
| Charges de personnel (milliers de DH) | 6 630 | 7 664 |

1. Calculez le chiffre d'affaires des deux années, puis séparez l'effet quantité et l'effet prix.
2. Calculez la productivité du travail, puis séparez l'effet effectif et l'effet productivité dans la variation de la VA.
3. Calculez la part du personnel dans la VA et le salaire moyen chargé. Commentez l'ensemble.

<details><summary>Voir le corrigé</summary>

**1) Chiffre d'affaires** (milliers de DH) : N−1 : 30 000 ; N : 33 120 ; hausse de 3 120.
- Effet quantité : $30\,000 \times 150 = 4\,500\,000$ DH, soit **+ 4 500** ;
- Effet prix : $(144 - 150) \times 230\,000 = -1\,380\,000$ DH, soit **− 1 380** ;
- Contrôle : $4\,500 - 1\,380 = 3\,120$ ✔.

L'usine vend 15 % de pièces en plus, mais elle a dû baisser son prix de 4 %.

**2) Productivité** : N−1 : $10\,200 / 170 = \mathbf{60}$ ; N : $11\,270 / 196 = \mathbf{57{,}5}$ milliers de DH par personne.
- Effet effectif : $26 \times 60 = + 1 560$ ;
- Effet productivité : $(57{,}5 - 60) \times 196 = -490$ ;
- Contrôle : $1\,560 - 490 = 1\,070$ ✔.

**3) Partage.** Part du personnel : $6\,630 / 10\,200 = 65\,\%$ puis $7\,664 / 11\,270 = 68\,\%$. Coût moyen par salarié : 39 puis 39,1 milliers de DH.

**Commentaire.** La croissance est réelle en volume, mais elle **coûte cher**. Le constructeur a obtenu une baisse de prix, l'effectif a augmenté plus vite (+ 15,3 %) que la VA (+ 10,5 %), et chaque salarié crée moins de valeur. Le coût moyen d'un salarié n'a presque pas bougé : ce n'est donc pas le salaire qui explique la hausse de la part du personnel, mais la baisse de productivité. Il faut former les nouveaux embauchés, réduire les rebuts et négocier les prix.

</details>

### Exercice 6 — Safi Conserves : le TFR avant et après retraitements (niveau examen)

La société « Safi Conserves » met en boîte des sardines. Extrait de son CPC (en milliers de DH) :

| Élément | N−1 | N |
|---|---:|---:|
| Ventes de biens produits | 18 000 | 20 700 |
| Variation de stocks de produits | + 300 | − 200 |
| Achats consommés de matières et fournitures | 9 600 | 11 300 |
| Autres charges externes | 2 100 | 2 700 |
| Impôts et taxes | 180 | 190 |
| Charges de personnel | 3 600 | 3 750 |
| Dotations d'exploitation | 1 000 | 1 050 |
| Reprises d'exploitation | 60 | 40 |
| Produits financiers | 20 | 30 |
| Charges d'intérêts | 380 | 420 |
| Produits non courants | 100 | 500 |
| Charges non courantes | 80 | 350 |

Annexe : les autres charges externes comprennent du personnel intérimaire (300 en N−1, 620 en N) et, depuis le 1er janvier N, une redevance de crédit-bail de 360. Le contrat porte sur une sertisseuse de 1 500, louée 5 ans, prix de rachat négligeable. Taux d'impôt supposé : 20 %.

1. Établissez le TFR **avant** retraitements jusqu'au résultat net.
2. Décomposez la redevance de crédit-bail.
3. Établissez les soldes **après** retraitements et vérifiez le résultat courant.
4. Comparez l'évolution de la VA et de l'EBE avant et après. Quel piège ce cas illustre-t-il ?
5. Rédigez un commentaire de six lignes.

<details><summary>Voir le corrigé</summary>

**1) et 3) Les soldes avant et après retraitements**

| Solde | N−1 avant | N avant | N−1 après | N après |
|---|---:|---:|---:|---:|
| Production de l'exercice | 18 300 | 20 500 | 18 300 | 20 500 |
| Consommation de l'exercice | 11 700 | 14 000 | 11 400 | 13 020 |
| **Valeur ajoutée** | 6 600 | 6 500 | 6 900 | 7 480 |
| Impôts et taxes | 180 | 190 | 180 | 190 |
| Charges de personnel | 3 600 | 3 750 | 3 900 | 4 370 |
| **EBE** | 2 820 | 2 560 | 2 820 | 2 920 |
| Dotations d'exploitation | 1 000 | 1 050 | 1 000 | 1 350 |
| Reprises d'exploitation | 60 | 40 | 60 | 40 |
| **Résultat d'exploitation** | 1 880 | 1 550 | 1 880 | 1 610 |
| Résultat financier | − 360 | − 390 | − 360 | − 450 |
| **Résultat courant** | 1 520 | 1 160 | 1 520 | 1 160 |
| Résultat non courant | 20 | 150 | 20 | 150 |
| Impôt (20 %) | 308 | 262 | 308 | 262 |
| **Résultat net** | 1 232 | 1 048 | 1 232 | 1 048 |

**2) La redevance.** Amortissement : $1\,500 / 5 = 300$. Intérêts : $360 - 300 = 60$. En N, la consommation baisse de $620 + 360 = 980$ ; le personnel augmente de 620, les dotations de 300 et les intérêts de 60. Le résultat courant ne bouge pas : 1 160 ✔.

**4) Le piège**

| Évolution N−1 → N | Avant | Après |
|---|---:|---:|
| Valeur ajoutée | − 1,5 % | + 8,4 % |
| EBE | − 9,2 % | + 3,5 % |

Avant retraitement, on croit que l'usine crée **moins** de richesse. En réalité, elle a remplacé des achats de machines et des embauches par de la location et de l'intérim. Ces choix gonflent les charges externes et font baisser artificiellement la VA.

**5) Commentaire.** Le chiffre d'affaires augmente de 15 %. Après retraitements, la valeur ajoutée progresse de 8,4 % et l'EBE de 3,5 % seulement : le taux d'EBE recule de $2\,820 / 18\,000 \approx 15{,}7\,\%$ à $2\,920 / 20\,700 \approx 14{,}1\,\%$. La cause principale est la hausse des matières (+ 17,7 %), plus rapide que celle des ventes. Le résultat courant baisse de 23,7 %. Le résultat net recule moins (− 14,9 %) grâce à un gain non courant de 150, qui ne se répétera pas forcément. L'entreprise doit renégocier le prix du poisson et des boîtes, et stabiliser une partie de ses intérimaires.

</details>
`,
    qcm: [
      { q: "La valeur ajoutée est égale à :", choix: ["CA − charges de personnel", "Marge brute + production − consommation", "EBE + dotations", "Résultat net + IS"], bonne: 1, explication: "Elle mesure la richesse créée par l'entreprise." },
      { q: "L'EBE se calcule :", choix: ["Après les dotations aux amortissements", "Après les charges financières", "Après l'impôt sur les résultats", "Avant les dotations, les charges financières et les éléments non courants"], bonne: 3, explication: "C'est la performance brute de l'exploitation." },
      { q: "Achats de marchandises 500, stock initial 80, stock final 100. Achats revendus ?", choix: ["520", "500", "480", "680"], bonne: 2, explication: "500 + (80 − 100) = 480." },
      { q: "Une augmentation du stock de produits finis :", choix: ["Augmente la production de l'exercice", "Diminue la production de l'exercice", "N'a pas d'effet", "Diminue la consommation"], bonne: 0, explication: "C'est une production stockée, comptée positivement." },
      { q: "Une IBE (insuffisance brute d'exploitation) signifie que :", choix: ["Les ventes augmentent", "Le résultat net est positif", "L'entreprise n'a pas de dettes", "L'exploitation détruit de la ressource avant même les amortissements"], bonne: 3, explication: "Situation grave : l'exploitation ne couvre pas ses charges courantes." },
      { q: "Le ratio charges de personnel / VA mesure :", choix: ["La rentabilité financière", "La liquidité", "La part de la richesse créée revenant aux salariés", "L'endettement"], bonne: 2, explication: "C'est un ratio de partage de la valeur ajoutée." },
      { q: "Le retraitement du crédit-bail :", choix: ["Diminue la VA", "Augmente la VA et l'EBE", "Diminue l'EBE", "Modifie le résultat courant"], bonne: 1, explication: "La redevance quitte la consommation ; elle est remplacée par une dotation et des intérêts." },
      { q: "Les produits de cession d'immobilisations figurent dans :", choix: ["Le résultat non courant", "Le résultat d'exploitation", "La production de l'exercice", "La valeur ajoutée"], bonne: 0, explication: "Ce sont des produits non courants." },
      { q: "VA 3 000, subventions d'exploitation 100, impôts et taxes 200, charges de personnel 1 700. EBE ?", choix: ["1 100", "1 300", "1 200", "900"], bonne: 2, explication: "3 000 + 100 − 200 − 1 700 = 1 200." },
      { q: "Le résultat courant est égal à :", choix: ["EBE − dotations", "VA − charges de personnel", "Résultat net + résultat non courant", "Résultat d'exploitation ± résultat financier"], bonne: 3, explication: "Il mesure la performance récurrente, financement compris." },
      { q: "Le reclassement du personnel intérimaire en charges de personnel :", choix: ["Augmente la valeur ajoutée sans changer l'EBE", "Diminue la valeur ajoutée", "Augmente le résultat courant", "Augmente l'EBE"], bonne: 0, explication: "La consommation baisse et les charges de personnel augmentent du même montant." },
      { q: "Une redevance de crédit-bail de 90 porte sur un bien de 300 loué 4 ans, rachat nul. La part d'intérêts est de :", choix: ["75", "15", "90", "22,5"], bonne: 1, explication: "Amortissement : 300 / 4 = 75 ; intérêts : 90 − 75 = 15." },
      { q: "Après les retraitements du TFR, quel solde doit rester inchangé et sert de contrôle ?", choix: ["La valeur ajoutée", "L'EBE", "La consommation de l'exercice", "Le résultat courant"], bonne: 3, explication: "On déplace des charges entre les soldes sans changer leur total." },
    ],
  },

  4: {
    titre: "La capacité d'autofinancement (CAF)",
    description: "CAF selon le CGNC : méthodes additive et soustractive, cessions, subventions, autofinancement et capacité de remboursement, avec exercices corrigés.",
    resume: md`
## L'essentiel — La capacité d'autofinancement

- **CAF = produits encaissables − charges décaissables** : ressource interne dégagée par l'exercice.
- **Méthode additive (ESG du CGNC)** : résultat net + dotations (exploitation, financières, non courantes) − reprises (y compris sur subventions d'investissement) − produits de cession + VNA des immobilisations cédées.
- Les dotations et reprises relatives à l'**actif circulant** et à la **trésorerie** sont **exclues** (le CGNC les traite comme décaissables / encaissables).
- **Méthode soustractive** : EBE + autres produits − autres charges d'exploitation + transferts de charges + produits financiers encaissables − charges financières décaissables + produits non courants encaissables − charges non courantes décaissables − IS. Les deux méthodes doivent coïncider.
- **Autofinancement = CAF − distributions de bénéfices versées dans l'exercice.**
- Interprétation : **capacité de remboursement** = dettes de financement / CAF (moins de 3 à 4 ans) ; CAF / CA ; autofinancement / investissements.
- Une entreprise en **perte** peut avoir une CAF positive (dotations importantes) ; une CAF négative est une alerte grave.
- CAF ≠ trésorerie : la trésorerie d'exploitation réellement dégagée est $ETE = EBE - \Delta BFR$ d'exploitation.
- Effet de l'**impôt** : une dotation de 100 fait gagner 20 de CAF (impôt à 20 %) ; une plus-value de cession de 100 en fait perdre 20.
- **Crédit-bail** : CAF retraitée = CAF + part amortissement de la redevance ; on ajoute aussi la dette restante.
- Ordre d'emploi de la CAF : rembourser, maintenir l'outil, rémunérer les associés, croître.
`,
    exercices: md`
### Exercice 2 — Une entreprise en perte peut-elle s'autofinancer ?

Une entreprise hôtelière d'Essaouira affiche une **perte** de 120 milliers de DH. Son CPC comprend (en milliers de DH) : dotations d'exploitation aux amortissements 260 ; dotations non courantes 40 ; reprises non courantes sur provisions pour risques 30 ; quote-part des subventions d'investissement virée au résultat 25 ; produit de cession d'un véhicule 200 ; VNA de ce véhicule 150. Aucun dividende n'a été versé.

1. Calculez la CAF et l'autofinancement.
2. Comment une entreprise en perte peut-elle dégager une CAF positive ? Est-ce rassurant ?

<details><summary>Voir le corrigé</summary>

**1)**

| Élément | Montant |
|---|---:|
| Résultat net (perte) | − 120 |
| + Dotations d'exploitation | 260 |
| + Dotations non courantes | 40 |
| − Reprises non courantes | − 30 |
| − Quote-part des subventions d'investissement | − 25 |
| − Produit de cession | − 200 |
| + VNA des immobilisations cédées | 150 |
| **= CAF** | **75** |

Autofinancement : $75 - 0 = \mathbf{75}$.

**2)** La perte est due à des **charges calculées** (260 d'amortissements, 40 de dotations) qui ne sortent pas de la trésorerie. L'activité couvre donc ses charges décaissables et dégage 75 milliers de DH. C'est **peu rassurant** : 75 ne couvre même pas le tiers des amortissements de l'exercice (260). L'entreprise ne pourra pas renouveler ses équipements sans financement externe ; si la situation dure, son outil vieillira.

</details>

### Exercice 3 — CAF, trésorerie d'exploitation et financement des investissements

Une entreprise industrielle de Tanger présente pour N (en milliers de DH) : EBE 1 500 ; CAF 1 000 ; dividendes versés 300 ; investissements de l'exercice 1 400. Au cours de l'exercice, ses stocks ont augmenté de 300, ses créances clients de 450 et ses dettes fournisseurs de 150.

1. Calculez la variation du besoin en fonds de roulement d'exploitation et l'excédent de trésorerie d'exploitation (ETE).
2. Calculez l'autofinancement et le taux d'autofinancement des investissements.
3. Commentez.

<details><summary>Voir le corrigé</summary>

**1)** $\Delta BFR_{exploitation} = 300 + 450 - 150 = \mathbf{+\,600}$ ; $ETE = 1\,500 - 600 = \mathbf{900}$.

**2)** Autofinancement $= 1\,000 - 300 = \mathbf{700}$ ; taux d'autofinancement $= 700 / 1\,400 = \mathbf{50\,\%}$.

**3)** L'exploitation dégage un EBE de 1 500, mais la hausse des stocks et des créances en immobilise 600 : la trésorerie réellement produite par l'exploitation n'est que de 900. L'autofinancement couvre la moitié des investissements ; l'autre moitié (700) doit être financée par emprunt, augmentation de capital ou cessions, sans quoi la trésorerie se dégradera. L'entreprise gagnerait à maîtriser ses stocks et ses délais clients.

</details>

### Exercice 4 — Midelt Pommes : éviter les pièges de la méthode additive

La société « Midelt Pommes » exploite des vergers et une station frigorifique. Données de l'exercice N (en milliers de DH) :
- résultat net : 820 ;
- dotations d'exploitation : 460, dont 60 pour dépréciation des stocks ;
- dotations financières : 30, dont 10 sur titres et valeurs de placement, le reste sur titres de participation ;
- reprises d'exploitation : 90, dont 35 sur créances clients, le reste sur provisions durables pour risques ;
- quote-part de subvention d'investissement virée au résultat : 25 ;
- cession d'un tracteur : prix 140, valeur nette d'amortissements 95 ;
- dividendes versés en N (sur le bénéfice de N−1) : 240 ; dividendes proposés sur le bénéfice de N : 300 ;
- dettes de financement : 3 150.

1. Dites, pour chaque dotation et chaque reprise, si on la neutralise. Justifiez.
2. Calculez la CAF.
3. Calculez l'autofinancement. Quels dividendes retenez-vous ?
4. En combien d'années de CAF l'entreprise peut-elle rembourser ses dettes ?

<details><summary>Voir le corrigé</summary>

**1) Le tri**

| Élément | Durable ? | Neutralisé ? |
|---|---|:--:|
| Dotations d'exploitation hors stocks : $460 - 60$ | Oui | + 400 |
| Dépréciation des stocks : 60 | Non, actif circulant | Non |
| Dotation sur titres de participation : $30 - 10$ | Oui | + 20 |
| Dotation sur titres de placement : 10 | Non, actif circulant | Non |
| Reprise sur provisions durables : $90 - 35$ | Oui | − 55 |
| Reprise sur créances clients : 35 | Non, actif circulant | Non |

**2) La CAF**

$$820 + 400 + 20 - 55 - 25 - 140 + 95 = \mathbf{1\,115}$$

On retire le prix de vente du tracteur et on rajoute sa VNA : la plus-value de $140 - 95 = 45$ ne vient pas de la vente de pommes.

**3) L'autofinancement.** On retient les dividendes **versés** en N (240), pas ceux qui sont seulement proposés : $1\,115 - 240 = \mathbf{875}$.

**4) Capacité de remboursement** : $3\,150 / 1\,115 \approx \mathbf{2{,}8\ ans}$. C'est sous le seuil habituel de 3 à 4 ans : la situation est saine.

</details>

### Exercice 5 — Deux imprimeries de Rabat : acheter ou louer ?

Deux imprimeries de Rabat ont la même activité et la même presse, d'une valeur de 2 000 milliers de DH, utilisée 5 ans. Avant le coût de cette presse, chacune dégage un EBE de 1 500.
- L'imprimerie A l'a **achetée** avec un emprunt de 2 000 à 6 %. Elle l'amortit sur 5 ans (linéaire).
- L'imprimerie B l'a prise en **crédit-bail** : redevance annuelle de 520, prix de rachat négligeable.

Impôt supposé : 20 %. Raisonnez sur la première année.

1. Calculez l'EBE, le résultat avant impôt, le résultat net et la CAF de chaque imprimerie.
2. Un stagiaire conclut : « A est plus performante, sa CAF est supérieure. » Corrigez-le en retraitant B.
3. À la fin de l'année, A a remboursé 400 de capital. Calculez la capacité de remboursement de A, celle de B sans retraitement, puis celle de B après retraitement.

<details><summary>Voir le corrigé</summary>

**1) Les deux imprimeries**

| (milliers de DH) | A (achat) | B (crédit-bail) |
|---|---:|---:|
| EBE avant la presse | 1 500 | 1 500 |
| Redevance | — | − 520 |
| **EBE** | **1 500** | **980** |
| Dotation : $2\,000 / 5$ | − 400 | — |
| Intérêts : $2\,000 \times 6\,\%$ | − 120 | — |
| **Résultat avant impôt** | **980** | **980** |
| Impôt (20 %) | − 196 | − 196 |
| **Résultat net** | **784** | **784** |
| + Dotation | + 400 | — |
| **CAF** | **1 184** | **784** |

**2) Corriger le stagiaire.** Le résultat net est identique. L'écart de CAF vient seulement de l'écriture comptable. Dans la redevance de 520, il y a $2\,000 / 5 = 400$ d'amortissement et 120 d'intérêts :

$$\text{CAF retraitée de B} = 784 + 400 = \mathbf{1\,184}$$

Les deux imprimeries sont donc **aussi performantes** l'une que l'autre.

**3) L'endettement.** A : $1\,600 / 1\,184 \approx \mathbf{1{,}35\ an}$. B sans retraitement : dette nulle, donc 0 an, ce qui est trompeur. B après retraitement : il reste $2\,000 - 400 = 1\,600$ à payer sur la presse, d'où le **même ratio** de 1,35 an. Le crédit-bail ne supprime pas la dette : il la cache.

</details>

### Exercice 6 — Ouezzane Lainages : CAF par deux méthodes et projet d'investissement (niveau examen)

La société « Ouezzane Lainages » vous remet les données de l'exercice N (en milliers de DH) :

| Élément | Montant | Détail |
|---|---:|---|
| EBE | 2 650 | |
| Autres produits / autres charges d'exploitation | 30 / 50 | |
| Reprises d'exploitation, transferts de charges | 140 | reprises sur stocks 40 ; sur provisions durables 60 ; transferts de charges 40 |
| Dotations d'exploitation | 980 | amortissements 770 ; créances clients 90 ; provisions durables 120 |
| Produits financiers | 70 | dont reprise sur titres de participation 15 |
| Charges financières | 410 | dont dotation sur titres de participation 25 |
| Produits non courants | 380 | cessions 260 ; reprise sur subvention d'investissement 40 ; autres produits encaissables 80 |
| Charges non courantes | 330 | VNA des biens cédés 190 ; pénalités payées 60 ; dotations non courantes 80 |

Impôt : 20 % du résultat avant impôt. Dividendes versés en N : 420. Dettes de financement à la fin de N : 5 600.

1. Calculez le résultat d'exploitation, le résultat courant et le résultat net.
2. Calculez la CAF par la méthode additive, puis vérifiez par la méthode soustractive.
3. Calculez l'autofinancement et la capacité de remboursement.
4. L'entreprise veut acheter des métiers à tisser pour 2 800. En supposant la même CAF et les mêmes dividendes en N+1, et 700 de capital à rembourser, quel montant doit-elle emprunter ?
5. Sa banque plafonne les dettes à 3,5 années de CAF. Le projet passe-t-il ? Proposez une solution.

<details><summary>Voir le corrigé</summary>

**1) Les résultats**
- Exploitation : $2\,650 + 30 - 50 + 140 - 980 = \mathbf{1\,790}$ ;
- Courant : $1\,790 + 70 - 410 = \mathbf{1\,450}$ ;
- Avant impôt : $1\,450 + 380 - 330 = 1\,500$ ; impôt : 300 ; **résultat net : 1 200**.

**2) La CAF**

| Méthode additive | Montant | Méthode soustractive | Montant |
|---|---:|---|---:|
| Résultat net | 1 200 | EBE | 2 650 |
| + Dotations durables ($770 + 120$) | + 890 | + Autres produits − autres charges | − 20 |
| + Dotation sur titres de participation | + 25 | + Transferts de charges | + 40 |
| + Dotations non courantes | + 80 | − Dotation sur clients | − 90 |
| − Reprise sur provisions durables | − 60 | + Reprise sur stocks | + 40 |
| − Reprise sur titres de participation | − 15 | + Produits financiers encaissables | + 55 |
| − Reprise sur subvention | − 40 | − Charges financières décaissables | − 385 |
| − Produits des cessions | − 260 | + Autres produits non courants | + 80 |
| + VNA des biens cédés | + 190 | − Pénalités | − 60 |
| | | − Impôt | − 300 |
| **CAF** | **2 010** | **CAF** | **2 010** ✔ |

**3)** Autofinancement : $2\,010 - 420 = \mathbf{1\,590}$. Capacité de remboursement : $5\,600 / 2\,010 \approx \mathbf{2{,}8\ ans}$.

**4) Le besoin d'emprunt.** Après dividendes et remboursements, il reste $1\,590 - 700 = 890$ pour investir. À emprunter : $2\,800 - 890 = \mathbf{1\,910}$.

**5) La limite de la banque.** Dettes maximales : $3{,}5 \times 2\,010 = 7\,035$. Avec 5 600 de dettes, il reste une marge de **1 435**. Le besoin (1 910) dépasse cette marge de 475.

Si l'on tient compte des 700 remboursés en N+1, les dettes passeraient à $5\,600 - 700 + 1\,910 = 6\,810$, soit 3,4 ans de CAF : juste au-dessous du plafond **en fin d'année**. Le dossier est donc tendu. Pour rassurer la banque, l'entreprise peut réduire les dividendes, demander un apport aux associés ou étaler les achats sur deux ans.

</details>
`,
    qcm: [
      { q: "La CAF est égale à :", choix: ["Produits − charges", "Résultat net − dividendes", "Produits encaissables − charges décaissables", "EBE − dotations"], bonne: 2, explication: "Elle ne retient que les éléments monétaires." },
      { q: "Dans la méthode additive, le produit de cession d'une immobilisation est :", choix: ["Retranché", "Ajouté", "Ignoré car déjà dans l'EBE", "Multiplié par le taux d'IS"], bonne: 0, explication: "C'est un désinvestissement, présenté à part dans le tableau de financement." },
      { q: "Dans la méthode additive, la VNA des immobilisations cédées est :", choix: ["Retranchée", "Déduite de l'EBE", "Ignorée", "Ajoutée"], bonne: 3, explication: "C'est une charge calculée, sans décaissement." },
      { q: "Selon le CGNC, une dotation aux provisions pour dépréciation des créances clients :", choix: ["Est ajoutée au résultat net pour calculer la CAF", "N'est pas ajoutée : elle est traitée comme décaissable", "Est retranchée deux fois", "Est un produit"], bonne: 1, explication: "Les provisions de l'actif circulant sont exclues des retraitements." },
      { q: "La quote-part des subventions d'investissement virée au résultat :", choix: ["Est retranchée dans le calcul de la CAF", "Augmente la CAF", "Est ajoutée à l'EBE", "Est une charge décaissable"], bonne: 0, explication: "C'est un produit calculé : la subvention a été encaissée lors de l'investissement." },
      { q: "Résultat net 300, dotations 200, reprises 50, produit de cession 80, VNA 60. CAF ?", choix: ["370", "510", "590", "430"], bonne: 3, explication: "300 + 200 − 50 − 80 + 60 = 430." },
      { q: "L'autofinancement est égal à :", choix: ["CAF + dividendes", "Résultat net − dividendes", "CAF − dividendes versés dans l'exercice", "EBE − IS"], bonne: 2, explication: "C'est la part de la CAF conservée par l'entreprise." },
      { q: "Dettes de financement 5 000, CAF 1 000. La capacité de remboursement est :", choix: ["0,2 an", "5 ans, jugée élevée par les banques", "4 000", "1 an"], bonne: 1, explication: "5 000 / 1 000 = 5 ans, au-delà du seuil usuel de 3 à 4 ans." },
      { q: "Une entreprise en perte :", choix: ["A toujours une CAF négative", "A une CAF égale à sa perte", "N'a pas de CAF", "Peut avoir une CAF positive si ses charges calculées sont importantes"], bonne: 3, explication: "Les dotations réduisent le résultat sans décaissement." },
      { q: "EBE 800, hausse des stocks 150, hausse des clients 200, hausse des fournisseurs 100. Excédent de trésorerie d'exploitation ?", choix: ["550", "1 050", "800", "350"], bonne: 0, explication: "ΔBFR = 150 + 200 − 100 = 250 ; ETE = 800 − 250 = 550." },
      { q: "Une entreprise bénéficiaire augmente sa dotation aux amortissements de 200. L'impôt est de 20 %. Sa CAF :", choix: ["Diminue de 200", "Augmente de 40", "Ne change pas", "Diminue de 160"], bonne: 1, explication: "La dotation est neutralisée, mais elle fait économiser 200 × 20 % = 40 d'impôt." },
      { q: "Le remboursement du capital d'un emprunt :", choix: ["Augmente la CAF", "Diminue la CAF", "Ne modifie pas la CAF", "Diminue le résultat net"], bonne: 2, explication: "Ce n'est pas une charge : la CAF sert à le payer." },
      { q: "CAF 700, redevance de crédit-bail 180 dont 150 d'amortissement. La CAF retraitée est de :", choix: ["850", "880", "730", "520"], bonne: 0, explication: "On ajoute la part amortissement : 700 + 150 = 850." },
    ],
  },

  5: {
    titre: "Le bilan financier (analyse patrimoniale)",
    description: "Bilan financier : retraitements du bilan CGNC, fonds de roulement financier, ratios de liquidité et de solvabilité, actif net réel, avec exercices corrigés.",
    resume: md`
## L'essentiel — Le bilan financier

- Point de vue du **créancier** : l'entreprise est-elle **liquide** (court terme) et **solvable** (ensemble des dettes) ?
- Actif classé par **liquidité**, passif par **exigibilité**, avec le critère de l'**échéance à un an** ; postes en **valeur réelle**.
- Structure : actif immobilisé (plus d'un an), stocks, créances, disponibilités / capitaux propres, **DLMT**, **DCT**.
- Retraitements clés : **non-valeurs** et **écarts de conversion actif** retirés (− capitaux propres) ; **plus-values latentes** ajoutées ; **stock outil** et créances à plus d'un an en actif immobilisé ; TVP liquides en disponibilités ; dettes de financement à moins d'un an, **dividendes** à payer, provisions à moins d'un an en **DCT** ; provisions sans objet en capitaux propres ; **EENE** + créances et + trésorerie passif.
- **FR financier** = capitaux propres + DLMT − actif immobilisé = actif circulant − DCT.
- **Liquidité générale** = AC / DCT (> 1) ; **réduite** = (créances + disponibilités) / DCT ; **immédiate** = disponibilités / DCT.
- **Solvabilité générale** = actif réel / total des dettes ; **ANR** = actif réel − dettes = capitaux propres retraités (valeur patrimoniale).
- Chaque retraitement doit être **équilibré** : vérifier l'égalité actif = passif après retraitements.
- **Impôt latent** : une plus-value de 100 donne 80 en capitaux propres et 20 en dettes (taux de 20 %).
- **Écart de conversion actif** : couvert par une provision, il disparaît avec elle ; sinon il diminue les capitaux propres.
- **Crédit-bail** : valeur nette du bien à l'actif, dette en DLMT et en DCT.
- Trois questions : la valeur est-elle juste ? l'échéance est-elle du bon côté d'un an ? manque-t-il un élément ?
`,
    exercices: md`
### Exercice 2 — Mesurer l'effet de cinq retraitements

Avant retraitements, le bilan condensé d'une entreprise de Meknès est le suivant (en milliers de DH) : actif immobilisé 1 600 ; stocks 500 ; créances 800 ; disponibilités 200 ; capitaux propres 1 500 ; DLMT 700 ; DCT 900.

Informations :
- a) les créances comprennent un écart de conversion actif de 25 (perte latente) ;
- b) les DCT comprennent un écart de conversion passif de 15 (gain latent) ;
- c) les DCT comprennent un compte courant d'associé de 200, bloqué pour trois ans ;
- d) les DLMT comprennent une provision pour litige de 60 ; le jugement est attendu dans six mois ;
- e) le fonds commercial, inscrit pour 300, est estimé à 180.

1. Présentez le bilan financier condensé après retraitements.
2. Calculez le FR financier et la liquidité générale avant et après retraitements. Commentez.

<details><summary>Voir le corrigé</summary>

**1)**

| Retraitement | Actif immo. | Créances | Capitaux propres | DLMT | DCT |
|---|---:|---:|---:|---:|---:|
| Avant | 1 600 | 800 | 1 500 | 700 | 900 |
| a) ECA | | − 25 | − 25 | | |
| b) ECP | | | + 15 | | − 15 |
| c) Compte courant bloqué | | | | + 200 | − 200 |
| d) Provision à moins d'un an | | | | − 60 | + 60 |
| e) Moins-value sur fonds commercial | − 120 | | − 120 | | |
| **Après** | **1 480** | **775** | **1 370** | **840** | **745** |

Bilan financier : actif immobilisé 1 480 ; stocks 500 ; créances 775 ; disponibilités 200 ; **total 2 955** — capitaux propres 1 370 ; DLMT 840 ; DCT 745 ; **total 2 955** ✔.

**2)**

| | Avant | Après |
|---|---:|---:|
| FR financier | $1\,500 + 700 - 1\,600 = 600$ | $1\,370 + 840 - 1\,480 = 730$ |
| Liquidité générale | $1\,500 / 900 = 1{,}67$ | $1\,475 / 745 = 1{,}98$ |

Les retraitements **améliorent** la liquidité (le compte courant bloqué n'est pas une dette à court terme) mais **réduisent** les capitaux propres réels de 130 (fonds commercial surévalué, perte de change latente). L'analyse sans retraitement aurait sous-estimé la liquidité et surestimé le patrimoine.

</details>

### Exercice 3 — Atlas Béton : valeur de l'action et effets d'une décision

On reprend les résultats de l'exercice du cours (Atlas Béton) : ANR 3 270 ; actif immobilisé 3 840 ; actif circulant 1 780 (dont créances 1 020 et disponibilités 160) ; capitaux propres 3 270 ; DLMT 950 ; DCT 1 400. Le capital de 2 000 000 DH est divisé en actions de 100 DH.

1. Calculez la valeur mathématique intrinsèque d'une action (ANR / nombre d'actions).
2. La banque accepte de transformer 250 de dettes à court terme en un prêt à 5 ans. Calculez le nouveau FR financier et la nouvelle liquidité générale.
3. Indépendamment de la question 2, un client règle 200 de créances. Quel est l'effet sur les trois ratios de liquidité ?

<details><summary>Voir le corrigé</summary>

**1)** Nombre d'actions : $2\,000\,000 / 100 = 20\,000$. Valeur intrinsèque : $3\,270\,000 / 20\,000 = \mathbf{163{,}50\ DH}$ par action, soit 63,5 % de plus que le nominal.

**2)** DLMT $= 950 + 250 = 1\,200$ ; DCT $= 1\,400 - 250 = 1\,150$.
- FR financier $= 3\,270 + 1\,200 - 3\,840 = \mathbf{630}$ (contre 380) ;
- Liquidité générale $= 1\,780 / 1\,150 \approx \mathbf{1{,}55}$ (contre 1,27).

La consolidation de la dette à court terme en dette à moyen terme améliore nettement la liquidité, sans changer la solvabilité.

**3)** Créances $1\,020 - 200 = 820$ ; disponibilités $160 + 200 = 360$.
- Liquidité générale : inchangée, $1\,780 / 1\,400 = 1{,}27$ ;
- Liquidité réduite : inchangée, $(820 + 360) / 1\,400 = 0{,}84$ ;
- Liquidité immédiate : $360 / 1\,400 \approx \mathbf{0{,}26}$ (contre 0,11).

Un encaissement transforme une créance en disponibilité : seule la liquidité **immédiate** s'améliore.

</details>

### Exercice 4 — Taza Carrelage : remplir le tableau des retraitements

Les masses du bilan de « Taza Carrelage » sont les suivantes (en milliers de DH) : actif immobilisé 4 000 ; stocks 1 500 ; créances 1 800 ; disponibilités 200 ; capitaux propres 3 600 ; dettes à plus d'un an 2 100 ; dettes à court terme 1 800.

Informations : frais préliminaires nets 120 ; le terrain vaut 480 de plus que sa valeur comptable ; stock outil 350 ; clients qui paieront dans plus d'un an 240 ; part d'emprunt à rembourser dans l'année 400 ; dividendes à payer 160 ; effets escomptés non échus 130. On néglige l'impôt.

1. Classez chaque information : correction de valeur, reclassement, ajout ou dividendes.
2. Complétez le tableau des retraitements.
3. Calculez le fonds de roulement financier par deux méthodes. Quel aurait été son montant sans retraitement ?

<details><summary>Voir le corrigé</summary>

**1) Classement.** Corrections de valeur : frais préliminaires, terrain. Reclassements : stock outil, clients à plus d'un an, emprunt échu dans l'année. Ajout : effets escomptés. Dividendes : ils sortent des capitaux propres et deviennent une dette.

**2) Le tableau** (en milliers de DH)

| Opération | Actif immobilisé | Stocks | Créances | Disponibilités | Capitaux propres | DLMT | DCT |
|---|---:|---:|---:|---:|---:|---:|---:|
| Départ | 4 000 | 1 500 | 1 800 | 200 | 3 600 | 2 100 | 1 800 |
| Frais préliminaires supprimés | − 120 |  |  |  | − 120 |  |  |
| Plus-value sur le terrain | + 480 |  |  |  | + 480 |  |  |
| Stock outil | + 350 | − 350 |  |  |  |  |  |
| Clients à plus d'un an | + 240 |  | − 240 |  |  |  |  |
| Emprunt échu dans l'année |  |  |  |  |  | − 400 | + 400 |
| Dividendes à payer |  |  |  |  | − 160 |  | + 160 |
| Effets escomptés non échus |  |  | + 130 |  |  |  | + 130 |
| **Après retraitements** | **4 950** | **1 150** | **1 690** | **200** | **3 800** | **1 700** | **2 490** |

Contrôle : actif $4\,950 + 1\,150 + 1\,690 + 200 = 7\,990$ ; passif $3\,800 + 1\,700 + 2\,490 = 7\,990$ ✔.

**3) Le fonds de roulement financier**
- Par le haut : $3\,800 + 1\,700 - 4\,950 = \mathbf{550}$ ;
- Par le bas : $(1\,150 + 1\,690 + 200) - 2\,490 = \mathbf{550}$ ✔.

Sans retraitement, on aurait trouvé $3\,600 + 2\,100 - 4\,000 = 1\,700$. La marge de sécurité est donc **trois fois plus petite** que ce que montrait le bilan comptable.

</details>

### Exercice 5 — Asilah Textile : impôt latent, change et crédit-bail

Les masses du bilan de « Asilah Textile » sont (en milliers de DH) : actif immobilisé 5 200 ; stocks 900 ; créances 1 450, dont 50 d'écart de conversion actif ; disponibilités 150 ; capitaux propres 4 100, dont une subvention d'investissement de 200 ; DLMT 1 900 ; DCT 1 700. Taux d'impôt : 20 %.

- Un immeuble vaut 500 de plus que sa valeur comptable.
- Une provision durable de 90, comprise dans les DLMT, est devenue sans objet.
- L'écart de conversion actif n'a pas été provisionné.
- Une machine de 1 200 est louée en crédit-bail pour 6 ans ; deux années sont écoulées ; prix de rachat négligeable.

1. Établissez le tableau des retraitements en tenant compte de l'impôt latent.
2. Calculez l'autonomie financière et la liquidité générale avant et après retraitements.
3. Quel retraitement pèse le plus sur chacun de ces deux ratios ?

<details><summary>Voir le corrigé</summary>

**1) Le tableau**

| Opération | Actif immobilisé | Stocks | Créances | Disponibilités | Capitaux propres | DLMT | DCT |
|---|---:|---:|---:|---:|---:|---:|---:|
| Départ | 5 200 | 900 | 1 450 | 150 | 4 100 | 1 900 | 1 700 |
| Plus-value sur l'immeuble (500), impôt latent 20 % | + 500 |  |  |  | + 400 | + 100 |  |
| Provision sans objet (90), impôt 20 % |  |  |  |  | + 72 | − 90 | + 18 |
| Impôt latent sur la subvention (200 × 20 %) |  |  |  |  | − 40 | + 40 |  |
| Écart de conversion actif non provisionné |  |  | − 50 |  | − 50 |  |  |
| Machine en crédit-bail | + 800 |  |  |  |  | + 600 | + 200 |
| **Après retraitements** | **6 500** | **900** | **1 400** | **150** | **4 482** | **2 550** | **1 918** |

Le détail des calculs :
- immeuble : impôt latent $500 \times 20\,\% = 100$, donc 400 pour les associés ;
- provision : $90 \times 80\,\% = 72$ en capitaux propres et 18 d'impôt à payer l'an prochain ;
- crédit-bail : amortissement annuel $1\,200 / 6 = 200$ ; valeur nette $1\,200 - 400 = 800$ ; dette de 800, dont 200 à moins d'un an.

**2) Les ratios**

| Ratio | Avant | Après |
|---|---:|---:|
| Autonomie financière | $4\,100 / 7\,700 = 53{,}2\,\%$ | $4\,482 / 8\,950 = 50{,}1\,\%$ |
| Liquidité générale | $2\,500 / 1\,700 = 1{,}47$ | $2\,450 / 1\,918 = 1{,}28$ |

**3) Le poids de chaque retraitement.** Le **crédit-bail** pèse sur les deux ratios. Il ajoute 800 au total du bilan sans rien ajouter aux capitaux propres, et 200 aux dettes à court terme. La plus-value sur l'immeuble joue en sens inverse sur l'autonomie, mais ne change rien à la liquidité : un immeuble ne paie pas les fournisseurs.

</details>

### Exercice 6 — Nador Métal : le bilan financier complet (niveau examen)

Bilan de « Nador Métal » au 31/12/N, avant affectation du résultat (valeurs nettes, en milliers de DH) :

| ACTIF | Montant | PASSIF | Montant |
|---|---:|---|---:|
| Frais préliminaires | 60 | Capital social | 3 000 |
| Charges à répartir | 90 | Réserves | 1 450 |
| Terrains | 1 200 | Résultat net de l'exercice | 520 |
| Constructions | 2 400 | Subventions d'investissement | 250 |
| Matériel et outillage | 1 900 | Dettes de financement | 2 400 |
| Titres de participation | 300 | Provisions durables pour risques | 140 |
| Prêts immobilisés | 150 | Fournisseurs | 1 610 |
| Stocks | 1 700 | Autres dettes du passif circulant | 480 |
| Clients et comptes rattachés | 2 100 | Provisions pour pertes de change | 40 |
| Autres débiteurs | 240 | Crédits de trésorerie | 570 |
| Titres et valeurs de placement | 110 |  |  |
| Écarts de conversion actif | 40 |  |  |
| Banques | 170 |  |  |
| **Total** | **10 460** | **Total** | **10 460** |

Informations complémentaires (on néglige l'impôt) :
- valeurs réelles : terrain 1 750 ; matériel 1 700 ; titres de participation 360 ; titres de placement 120, vendables tout de suite ;
- prêts immobilisés remboursables dans l'année : 60 ;
- stock outil : 400 ; un lot de 100 est rouillé et ne vaut plus rien ;
- clients qui paieront dans plus d'un an : 180 ; perte probable supplémentaire sur un client : 70 ;
- l'écart de conversion actif est entièrement couvert par la provision pour pertes de change ;
- dividendes à distribuer : 260 ; dettes de financement à rembourser dans l'année : 500 ;
- sur les provisions durables, 50 sont sans objet ; le reste est justifié à plus d'un an ;
- effets escomptés non échus : 190 ;
- les autres dettes comprennent un compte courant d'associé de 200, bloqué pour trois ans.

1. Présentez le tableau des retraitements.
2. Présentez le bilan financier condensé en pourcentages.
3. Calculez le fonds de roulement financier et les ratios de liquidité, de solvabilité et d'autonomie, avant et après retraitements.
4. La banque hésite à renouveler le crédit de trésorerie. Rédigez votre avis en six lignes.

<details><summary>Voir le corrigé</summary>

**1) Tableau des retraitements**

| Opération | Actif immobilisé | Stocks | Créances | Disponibilités | Capitaux propres | DLMT | DCT |
|---|---:|---:|---:|---:|---:|---:|---:|
| Départ | 6 100 | 1 700 | 2 380 | 280 | 5 220 | 2 540 | 2 700 |
| Non-valeurs (60 + 90) | − 150 |  |  |  | − 150 |  |  |
| Terrain : 1 750 − 1 200 | + 550 |  |  |  | + 550 |  |  |
| Matériel : 1 700 − 1 900 | − 200 |  |  |  | − 200 |  |  |
| Titres de participation : 360 − 300 | + 60 |  |  |  | + 60 |  |  |
| Prêts à moins d'un an | − 60 |  | + 60 |  |  |  |  |
| Stock outil | + 400 | − 400 |  |  |  |  |  |
| Stock sans valeur |  | − 100 |  |  | − 100 |  |  |
| Clients à plus d'un an | + 180 |  | − 180 |  |  |  |  |
| Perte probable sur un client |  |  | − 70 |  | − 70 |  |  |
| Titres de placement : 120 − 110 |  |  |  | + 10 | + 10 |  |  |
| Écart de conversion couvert par la provision |  |  | − 40 |  |  |  | − 40 |
| Dividendes à payer |  |  |  |  | − 260 |  | + 260 |
| Dettes de financement à moins d'un an |  |  |  |  |  | − 500 | + 500 |
| Provision sans objet |  |  |  |  | + 50 | − 50 |  |
| Effets escomptés non échus |  |  | + 190 |  |  |  | + 190 |
| Compte courant d'associé bloqué |  |  |  |  |  | + 200 | − 200 |
| **Après retraitements** | **6 880** | **1 200** | **2 340** | **290** | **5 110** | **2 190** | **3 410** |

Départ : actif immobilisé (non-valeurs comprises) 6 100 ; créances $2\,100 + 240 + 40 = 2\,380$ ; disponibilités $110 + 170 = 280$ ; capitaux propres $3\,000 + 1\,450 + 520 + 250 = 5\,220$ ; DLMT $2\,400 + 140 = 2\,540$ ; DCT $1\,610 + 480 + 40 + 570 = 2\,700$.

**2) Bilan financier condensé**

| ACTIF | Montant | % | PASSIF | Montant | % |
|---|---:|---:|---|---:|---:|
| Actif immobilisé | 6 880 | 64,2 % | Capitaux propres | 5 110 | 47,7 % |
| Stocks | 1 200 | 11,2 % | DLMT | 2 190 | 20,4 % |
| Créances | 2 340 | 21,8 % | DCT | 3 410 | 31,8 % |
| Disponibilités | 290 | 2,7 % | | | |
| **Total** | **10 710** | **100 %** | **Total** | **10 710** | **100 %** |

**3) Indicateurs**

| Indicateur | Avant | Après |
|---|---:|---:|
| Fonds de roulement financier | 1 660 | 420 |
| Liquidité générale | 1,61 | 1,12 |
| Liquidité réduite | 0,99 | 0,77 |
| Liquidité immédiate | 0,1 | 0,09 |
| Solvabilité générale | 2 | 1,91 |
| Autonomie financière | 49,9 % | 47,7 % |

Contrôle après retraitements : $5\,110 + 2\,190 - 6\,880 = 1\,200 + 2\,340 + 290 - 3\,410 = 420$ ✔.

**4) Avis.** Nador Métal est **solvable** : ses actifs réels couvrent 1,9 fois ses dettes et l'actif net réel atteint 5 110. Mais sa **liquidité s'est révélée fragile** après retraitements : le fonds de roulement tombe de 1 660 à 420, et sans les stocks, elle ne couvre que 77 % de ses dettes à court terme. Deux signaux inquiètent : 180 de clients à plus d'un an et 100 de stock sans valeur. La banque peut renouveler le crédit, à deux conditions : une réduction des dividendes (260 pour un résultat de 520) et un plan de recouvrement des vieilles créances. Une partie du crédit de trésorerie pourrait aussi être transformée en emprunt à moyen terme.

</details>
`,
    qcm: [
      { q: "Le bilan financier classe l'actif selon :", choix: ["La nature des biens", "La date d'acquisition", "L'ordre alphabétique", "La liquidité croissante, avec un critère d'un an"], bonne: 3, explication: "Il répond à une logique de liquidité et d'exigibilité." },
      { q: "Les frais préliminaires sont, dans le bilan financier :", choix: ["Maintenus à l'actif immobilisé", "Supprimés de l'actif et déduits des capitaux propres", "Reclassés en stocks", "Ajoutés aux DLMT"], bonne: 1, explication: "C'est un actif fictif, sans valeur de réalisation." },
      { q: "Le stock outil est reclassé :", choix: ["En actif immobilisé", "En disponibilités", "En DCT", "En capitaux propres"], bonne: 0, explication: "Ce stock permanent ne sera pas transformé en argent à moins d'un an." },
      { q: "Les effets escomptés non échus sont réintégrés :", choix: ["Uniquement dans les créances", "Dans les capitaux propres", "Dans les créances et dans la trésorerie passif", "Dans les DLMT"], bonne: 2, explication: "La créance existe toujours, la dette envers la banque aussi." },
      { q: "Dans un bilan avant affectation, les dividendes à distribuer sont :", choix: ["Laissés en capitaux propres", "Reclassés en DCT", "Reclassés en DLMT", "Supprimés"], bonne: 1, explication: "Ils seront payés dans l'année." },
      { q: "Le FR financier est égal à :", choix: ["Capitaux propres + DLMT − actif immobilisé", "Capitaux propres − DCT", "Actif circulant + DCT", "Actif immobilisé − DLMT"], bonne: 0, explication: "Il équivaut aussi à actif circulant − DCT." },
      { q: "Actif circulant 900, DCT 1 000. La liquidité générale vaut :", choix: ["1,11", "1,9", "100", "0,9"], bonne: 3, explication: "900 / 1 000 = 0,9 : les actifs à court terme ne couvrent pas les dettes à court terme." },
      { q: "La liquidité réduite exclut :", choix: ["Les disponibilités", "Les créances", "Les stocks", "Les DCT"], bonne: 2, explication: "Les stocks sont les actifs circulants les moins liquides." },
      { q: "L'actif net réel est égal :", choix: ["À l'actif réel moins le total des dettes", "Au capital social", "Au total du bilan", "Au résultat net"], bonne: 0, explication: "Il correspond aux capitaux propres retraités." },
      { q: "Un encaissement de créances clients améliore :", choix: ["La liquidité générale", "La liquidité immédiate", "La liquidité réduite", "La solvabilité générale"], bonne: 1, explication: "Une créance devient disponibilité : seul le ratio immédiat change." },
      { q: "Une plus-value latente de 300, avec un impôt latent de 20 %, augmente les capitaux propres de :", choix: ["300", "60", "240", "360"], bonne: 2, explication: "300 × 80 % = 240 ; les 60 restants sont une dette fiscale latente." },
      { q: "Le reclassement du stock outil en actif immobilisé :", choix: ["Augmente le total du bilan", "Augmente les capitaux propres", "Augmente la liquidité générale", "Diminue le fonds de roulement financier"], bonne: 3, explication: "L'actif immobilisé augmente et l'actif circulant baisse ; le total ne change pas." },
      { q: "Un écart de conversion actif entièrement provisionné se retraite :", choix: ["En diminuant les capitaux propres", "En le retirant de l'actif avec la provision correspondante", "En l'ajoutant aux créances", "En l'ajoutant aux dettes à court terme"], bonne: 1, explication: "La perte a déjà diminué le résultat : on ne la déduit pas deux fois." },
    ],
  },

  6: {
    titre: "L'équilibre financier : FR, BFR et trésorerie nette",
    description: "FRF, besoin de financement global et trésorerie nette à partir du bilan CGNC : relation TN = FR − BFR, effet ciseaux et exercices corrigés.",
    resume: md`
## L'essentiel — FR, BFR et trésorerie nette

- Logique **fonctionnelle** : cycle d'investissement-financement (long terme), cycle d'exploitation (court terme), trésorerie. Le bilan CGNC est déjà présenté en masses fonctionnelles.
- **FRF = financement permanent − actif immobilisé** : ressources durables disponibles pour le cycle d'exploitation. Règle : emplois durables financés par des ressources durables.
- **BFG = actif circulant hors trésorerie − passif circulant hors trésorerie** : besoin permanent lié aux décalages (stocks, clients, fournisseurs). BFR d'exploitation + BFR hors exploitation.
- **TN = trésorerie actif − trésorerie passif = FRF − BFG** (relation fondamentale, à vérifier toujours).
- BFG négatif dans la **grande distribution** (clients comptant, fournisseurs à terme) ; élevé dans l'industrie et le BTP.
- **BFR en jours de CA** = BFR / CA HT × 360 ≈ stockage + délai clients − délai fournisseurs.
- **Effet ciseaux** : le BFR croît avec le CA ; sans hausse du FRF, la trésorerie se dégrade, même si l'entreprise est rentable.
- Remèdes : **augmenter le FRF** (capital, réserves, emprunt long, cessions), **réduire le BFG** (stocks, recouvrement, affacturage, délais fournisseurs dans les limites de la loi 69-21), financer la pointe à court terme.
- **Bilan fonctionnel en valeurs brutes** : amortissements et provisions en ressources propres, crédit-bail et effets escomptés réintégrés ; la trésorerie nette ne dépend pas du choix brut ou net.
- **BFR = BFRE + BFRHE** ; le BFRE se répète et demande un financement stable.
- **Équilibre structurel** = fonds de roulement − BFRE.
`,
    exercices: md`
### Exercice 2 — Classer, calculer et décomposer le besoin de financement

Bilan CGNC simplifié d'une entreprise de Béni Mellal (en milliers de DH) :

| ACTIF | Montant | PASSIF | Montant |
|---|---:|---|---:|
| Actif immobilisé | 2 400 | Financement permanent | 2 880 |
| Stocks | 700 | Fournisseurs | 820 |
| Clients | 900 | Dettes fiscales et sociales d'exploitation | 130 |
| Autres débiteurs (créance sur cession d'immobilisation 60, acompte d'IS 40) | 100 | Fournisseurs d'immobilisations | 90 |
| Titres et valeurs de placement | 50 | Crédits d'escompte | 150 |
| Trésorerie actif | 30 | Banques, soldes créditeurs | 110 |
| **Total** | **4 180** | **Total** | **4 180** |

1. Calculez le FRF, le BFG et la TN ; vérifiez la relation fondamentale.
2. Décomposez le BFG en BFR d'exploitation et BFR hors exploitation.
3. Quel est le principal problème de cette entreprise ?

<details><summary>Voir le corrigé</summary>

**1)**
- FRF $= 2\,880 - 2\,400 = \mathbf{480}$ ;
- Actif circulant hors trésorerie $= 700 + 900 + 100 + 50 = 1\,750$ ; passif circulant hors trésorerie $= 820 + 130 + 90 = 1\,040$ ; BFG $= \mathbf{710}$ ;
- TN $= 30 - (150 + 110) = \mathbf{-\,230}$ ; vérification : $480 - 710 = -\,230$ ✔.

**2)**
- BFR d'exploitation $= 700 + 900 - 820 - 130 = \mathbf{650}$ ;
- BFR hors exploitation $= (100 + 50) - 90 = \mathbf{60}$ (créance sur cession, acompte d'IS, titres de placement, dettes sur immobilisations) ;
- Total $= 710$ ✔.

**3)** Le FRF est positif mais ne couvre que les deux tiers du BFG : l'exploitation est financée à hauteur de 230 par des crédits d'escompte et un découvert. Le problème vient essentiellement du **cycle d'exploitation** (stocks et clients élevés). L'entreprise doit réduire ses stocks et accélérer ses encaissements, ou consolider une partie de ses concours bancaires en crédit à moyen terme.

</details>

### Exercice 3 — Anticiper l'effet ciseaux

Une PME d'Agadir réalise un CA de 24 millions de DH ; son BFR d'exploitation représente 60 jours de CA. Elle prévoit une croissance de 25 % l'an prochain. Son FRF n'augmentera que de son autofinancement, soit 0,6 million de DH ; sa trésorerie nette actuelle est nulle.

1. Calculez le BFR actuel et le BFR prévisionnel.
2. Calculez la trésorerie nette prévisionnelle.
3. De combien de jours de CA faudrait-il réduire le BFR pour garder une trésorerie nulle ?

<details><summary>Voir le corrigé</summary>

**1)** BFR actuel $= 24 \times 60 / 360 = \mathbf{4}$ millions de DH. CA prévisionnel $= 24 \times 1{,}25 = 30$ millions ; BFR prévisionnel $= 30 \times 60 / 360 = \mathbf{5}$ millions.

**2)** ΔBFR $= +1$ million ; ΔFRF $= +0{,}6$ million ; ΔTN $= 0{,}6 - 1 = -0{,}4$. La trésorerie nette devient **− 0,4 million de DH** : c'est l'effet ciseaux.

**3)** Pour une TN nulle, le BFR ne doit pas dépasser $4 + 0{,}6 = 4{,}6$ millions, soit $4{,}6 / 30 \times 360 = 55{,}2$ jours de CA. Il faut donc gagner **4,8 jours** (par exemple en réduisant le délai clients ou la durée de stockage), ou trouver 0,4 million de ressources durables supplémentaires.

</details>

### Exercice 4 — Kelaa Huiles : exploitation et hors exploitation

La société « Kelaa Huiles » (El Kelaa des Sraghna) vous donne les postes suivants au 31/12/N (en milliers de DH) :

| Actif circulant | Montant | Passif circulant | Montant |
|---|---:|---|---:|
| Stocks | 2 600 | Fournisseurs de matières | 1 750 |
| Clients | 1 900 | Avances reçues des clients | 130 |
| Avances aux fournisseurs | 100 | Organismes sociaux et personnel | 210 |
| TVA récupérable | 180 | TVA due | 160 |
| Créance sur la vente d'un terrain | 240 | Impôt sur les sociétés à payer | 190 |
| Compte d'associé débiteur | 60 | Fournisseur d'une presse (immobilisation) | 320 |

Le fonds de roulement fonctionnel est de 2 500 et le chiffre d'affaires HT de 14 400.

1. Classez les postes en exploitation et hors exploitation, puis calculez le BFRE et le BFRHE.
2. Calculez la trésorerie nette et l'équilibre structurel.
3. Exprimez le BFRE en jours de chiffre d'affaires.
4. Le gérant dit : « Ma trésorerie est positive, tout va bien. » Que répondez-vous ?

<details><summary>Voir le corrigé</summary>

**1) Les deux besoins**
- BFRE : $(2\,600 + 1\,900 + 100 + 180) - (1\,750 + 130 + 210 + 160) = 4\,780 - 2\,250 = \mathbf{2\,530}$ ;
- BFRHE : $(240 + 60) - (190 + 320) = 300 - 510 = \mathbf{-210}$ ;
- BFR total : $2\,530 - 210 = 2\,320$.

**2)** Trésorerie nette : $2\,500 - 2\,320 = \mathbf{+\,180}$. Équilibre structurel : $2\,500 - 2\,530 = \mathbf{-30}$.

**3)** $2\,530 / 14\,400 \times 360 \approx \mathbf{63\ jours}$ de chiffre d'affaires.

**4) Réponse.** La trésorerie est positive **grâce aux dettes hors exploitation** : la presse (320) et l'impôt (190) ne sont pas encore payés. Le fonds de roulement ne couvre pas tout à fait le besoin d'exploitation (− 30). Quand l'huilerie réglera sa presse et son impôt, sa trésorerie passera sous zéro, sauf si elle encaisse d'abord la vente du terrain. Il faut donc renforcer les ressources stables, par exemple en finançant la presse par un emprunt à moyen terme.

</details>

### Exercice 5 — Errachidia Matériaux : le bilan fonctionnel en valeurs brutes

Bilan de « Errachidia Matériaux » au 31/12/N (en milliers de DH) :

| ACTIF | Brut | Amort. et prov. | Net | PASSIF | Montant |
|---|---:|---:|---:|---|---:|
| Frais préliminaires | 100 | 60 | 40 | Capitaux propres | 3 900 |
| Immobilisations corporelles | 6 400 | 2 300 | 4 100 | Subventions d'investissement | 200 |
| Immobilisations financières | 260 | — | 260 | Dettes de financement | 1 700 |
| Stocks | 1 500 | 80 | 1 420 | Provisions durables pour risques | 100 |
| Clients | 2 200 | 120 | 2 080 | Fournisseurs | 1 480 |
| Autres débiteurs (hors exploitation) | 140 | — | 140 | État et organismes sociaux (exploitation) | 260 |
| Titres et valeurs de placement | 90 | — | 90 | Dettes sur immobilisations | 240 |
| Banques | 110 | — | 110 | Crédits de trésorerie | 360 |
| **Total** | | | **8 240** | **Total** | **8 240** |

Informations : un camion de 800 est loué en crédit-bail pour 5 ans, dont 2 écoulés (rachat négligeable) ; les effets escomptés non échus s'élèvent à 250 ; les titres de placement sont très liquides. On garde les frais préliminaires en emplois stables.

1. Retraitez le crédit-bail.
2. Présentez le bilan fonctionnel en valeurs brutes, en séparant ressources propres et dettes financières, exploitation et hors exploitation.
3. Calculez le FRNG, le BFRE, le BFRHE et la trésorerie nette. Vérifiez.
4. Comparez avec le fonds de roulement calculé directement sur le bilan net. Que vous apprend la trésorerie retraitée ?

<details><summary>Voir le corrigé</summary>

**1) Le crédit-bail.** Amortissement annuel : $800 / 5 = 160$ ; cumul de deux ans : 320. On ajoute donc 800 aux emplois stables, 320 aux ressources propres et $800 - 320 = 480$ aux dettes financières.

**2) Le bilan fonctionnel**

| EMPLOIS | Calcul | Montant | RESSOURCES | Calcul | Montant |
|---|---|---:|---|---|---:|
| Emplois stables | $100 + 6\,400 + 260 + 800$ | 7 560 | Ressources propres | $3\,900 + 200 + 100 + 2\,560 + 320$ | 7 080 |
| Actif d'exploitation | $1\,500 + 2\,200 + 250$ | 3 950 | Dettes financières | $1\,700 + 480$ | 2 180 |
| Actif hors exploitation | | 140 | Passif d'exploitation | $1\,480 + 260$ | 1 740 |
| Trésorerie actif | $110 + 90$ | 200 | Passif hors exploitation | | 240 |
| | | | Trésorerie passif | $360 + 250$ | 610 |
| **Total** | | **11 850** | **Total** | | **11 850** ✔ |

Les 2 560 sont les amortissements et provisions de l'actif : $60 + 2\,300 + 80 + 120$.

**3) Les indicateurs**
- FRNG : $7\,080 + 2\,180 - 7\,560 = \mathbf{1\,700}$ ;
- BFRE : $3\,950 - 1\,740 = \mathbf{2\,210}$ ; BFRHE : $140 - 240 = \mathbf{-100}$ ;
- Trésorerie nette : $200 - 610 = \mathbf{-410}$ ;
- Vérification : $1\,700 - (2\,210 - 100) = -410$ ✔.

**4) Comparaison.** Sur le bilan net : $3\,900 + 200 + 1\,700 + 100 - 4\,400 = 1\,500$. L'écart de 200 correspond aux dépréciations des stocks et des clients ($80 + 120$).

La trésorerie lue au bilan était de $110 - 360 = -250$. Après retraitement, elle tombe à − 410. Les effets escomptés aggravent le chiffre de 250, les titres de placement l'améliorent de 90. L'entreprise dépend donc de sa banque **beaucoup plus** que ne le montre son bilan. Le FRNG ne couvre que $1\,700 / 2\,210 \approx 77\,\%$ du BFRE.

</details>

### Exercice 6 — Dakhla Aquaculture : prévoir l'équilibre d'une entreprise qui grandit (niveau examen)

« Dakhla Aquaculture » élève des huîtres. En N, son chiffre d'affaires HT est de 12 000 milliers de DH, son BFR représente 75 jours de chiffre d'affaires et son fonds de roulement est de 2 900. Elle prévoit :

| | N+1 | N+2 |
|---|---:|---:|
| Chiffre d'affaires HT | 16 800 | 20 160 |
| CAF | 1 100 | 1 400 |
| Dividendes versés | 200 | 200 |
| Remboursement des emprunts actuels | 300 | 300 |
| Investissements | 1 800 | 600 |

1. Calculez le BFR et la trésorerie nette de N.
2. Le BFR reste à 75 jours et aucun nouvel emprunt n'est prévu. Calculez le fonds de roulement, le BFR et la trésorerie de N+1 et N+2. Quel phénomène reconnaissez-vous ?
3. Le directeur ramène le BFR à 60 jours et obtient un emprunt de 1 700 en N+1, remboursé par cinquièmes à partir de N+2. Refaites le calcul.
4. Laquelle des deux mesures est la plus efficace la première année ? Pourquoi faut-il les deux ?

<details><summary>Voir le corrigé</summary>

**1) Situation de N.** BFR : $12\,000 \times 75 / 360 = \mathbf{2\,500}$. Trésorerie nette : $2\,900 - 2\,500 = \mathbf{+\,400}$.

**2) Sans mesure**

| | N | N+1 | N+2 |
|---|---:|---:|---:|
| Fonds de roulement | 2 900 | 1 700 | 2 000 |
| BFR (75 jours) | 2 500 | 3 500 | 4 200 |
| **Trésorerie nette** | **400** | **− 1 800** | **− 2 200** |

Fonds de roulement de N+1 : $2\,900 + 1\,100 - 200 - 300 - 1\,800 = 1\,700$. De N+2 : $1\,700 + 1\,400 - 200 - 300 - 600 = 2\,000$.

C'est l'**effet ciseaux** : le BFR monte avec les ventes pendant que les investissements réduisent le fonds de roulement.

**3) Avec les deux mesures.** Remboursement annuel du nouvel emprunt : $1\,700 / 5 = 340$, à partir de N+2.

| | N+1 | N+2 |
|---|---:|---:|
| Fonds de roulement | $1\,700 + 1\,700 = 3\,400$ | $2\,000 + 1\,700 - 340 = 3\,360$ |
| BFR (60 jours) | 2 800 | 3 360 |
| **Trésorerie nette** | **+ 600** | **0** |

**4) Comparaison.** En N+1, l'emprunt apporte 1 700. La réduction du BFR apporte $3\,500 - 2\,800 = 700$. L'emprunt est donc plus puissant la première année, mais il **coûte des intérêts** et il se rembourse. Le gain sur le BFR ne coûte rien et **grandit** avec les ventes : en N+2, il vaut $4\,200 - 3\,360 = 840$. Avec l'emprunt seul, la trésorerie serait encore négative ($-1\,800 + 1\,700 = -100$ en N+1, puis $-2\,200 + 1\,360 = -840$). Avec la seule baisse du BFR, elle le serait bien plus ($-1\,100$, puis $-1\,360$). Il faut donc agir **des deux côtés** : ressources stables et besoin.

</details>
`,
    qcm: [
      { q: "Le FRF est égal à :", choix: ["Financement permanent − actif immobilisé", "Actif circulant − passif circulant", "Trésorerie actif − trésorerie passif", "Capitaux propres − dettes"], bonne: 0, explication: "C'est la ressource durable restant après le financement des immobilisations." },
      { q: "La relation fondamentale est :", choix: ["TN = BFG − FRF", "FRF = TN − BFG", "TN = FRF − BFG", "BFG = FRF + TN"], bonne: 2, explication: "La trésorerie résulte de l'équilibre entre FRF et BFG." },
      { q: "FRF 800, BFG 1 000. La trésorerie nette vaut :", choix: ["1 800", "− 200", "200", "0"], bonne: 1, explication: "800 − 1 000 = − 200 : l'exploitation est en partie financée par la banque." },
      { q: "Dans le bilan CGNC, les crédits d'escompte figurent :", choix: ["Dans le passif circulant", "Dans l'actif circulant", "Dans le financement permanent", "Dans la trésorerie passif"], bonne: 3, explication: "Ce sont des concours bancaires courants." },
      { q: "Un BFG négatif est fréquent :", choix: ["Dans le BTP", "Dans l'industrie lourde", "Dans la grande distribution", "Dans l'agriculture"], bonne: 2, explication: "Clients payant comptant, fournisseurs payés à terme." },
      { q: "L'effet ciseaux désigne :", choix: ["La baisse simultanée du CA et des charges", "La dégradation de la trésorerie quand le BFR croît plus vite que le FRF", "La hausse des taux d'intérêt", "La baisse des stocks"], bonne: 1, explication: "La croissance consomme de la trésorerie." },
      { q: "BFR 900 000 DH, CA HT 5 400 000 DH. BFR en jours de CA ?", choix: ["60 jours", "6 jours", "16,7 jours", "90 jours"], bonne: 0, explication: "900 000 / 5 400 000 × 360 = 60 jours." },
      { q: "Pour augmenter le FRF, l'entreprise peut :", choix: ["Accorder plus de délais à ses clients", "Utiliser son découvert", "Augmenter ses stocks", "Contracter un emprunt à long terme"], bonne: 3, explication: "Un emprunt à long terme augmente le financement permanent." },
      { q: "ΔFRF = + 300 et ΔBFG = + 450. La trésorerie nette :", choix: ["Augmente de 750", "Diminue de 150", "Augmente de 150", "Ne change pas"], bonne: 1, explication: "ΔTN = 300 − 450 = − 150." },
      { q: "Une trésorerie nette négative est surtout préoccupante lorsqu'elle est :", choix: ["Ponctuelle et saisonnière", "Compensée par un FRF élevé", "Structurelle et croissante", "Liée à un BFG négatif"], bonne: 2, explication: "L'entreprise dépend alors durablement de sa banque." },
      { q: "Dans un bilan fonctionnel en valeurs brutes, les amortissements des immobilisations sont placés :", choix: ["En moins de l'actif", "En passif circulant", "En trésorerie passif", "En ressources propres"], bonne: 3, explication: "L'actif est présenté au prix d'achat ; le cumul des amortissements devient une ressource." },
      { q: "Fonds de roulement 900, BFRE 1 000, BFRHE − 250. La trésorerie nette est de :", choix: ["+ 150", "− 100", "− 350", "+ 650"], bonne: 0, explication: "BFR total = 750 ; 900 − 750 = 150, alors que l'équilibre structurel est négatif (− 100)." },
      { q: "Une dette envers le fournisseur d'une machine appartient :", choix: ["À la trésorerie passif", "Au BFR d'exploitation", "Au BFR hors exploitation", "Aux capitaux propres"], bonne: 2, explication: "Elle est liée à un investissement, pas au cycle des ventes." },
    ],
  },

  7: {
    titre: "Les ratios financiers",
    description: "Ratios de structure, de liquidité, de rotation (stocks, délais clients et fournisseurs) et de rentabilité : formules, lecture et exercices corrigés.",
    resume: md`
## L'essentiel — Les ratios financiers

- Un ratio n'a de sens que **comparé** (dans le temps, avec le secteur, avec une norme).
- **Structure** : financement permanent / actif immobilisé (> 1) ; **autonomie** = capitaux propres / passif ; **endettement** = dettes de financement / capitaux propres (< 1) ; **capacité de remboursement** = dettes de financement / CAF (< 3 à 4 ans) ; charges financières / EBE.
- **Liquidité** : générale (AC / DCT), réduite ((créances + disponibilités) / DCT), immédiate (disponibilités / DCT).
- **Stockage** = stock moyen / coût des ventes (ou des consommations) × 360 : même base de coût au numérateur et au dénominateur.
- **Délai clients** = (clients + EENE) / **CA TTC** × 360 ; **délai fournisseurs** = fournisseurs / **achats TTC** × 360.
- **BFR en jours de CA** = BFR / CA HT × 360 ; rotation de l'actif = CA / actif économique.
- **Rentabilité** : marge nette (RN / CA), rentabilité économique, rentabilité financière (RN / capitaux propres).
- Présentation : **tableau de bord** sur plusieurs exercices, puis commentaire par famille (activité, rentabilité, structure, gestion) et synthèse.
- Limites : données comptables, soldes de clôture, normes indicatives, embellissements de fin d'exercice.
- Ratios du bilan fonctionnel : couverture des emplois stables, du BFRE, part des concours bancaires, coût moyen de l'endettement.
- **Poste en jours de CA HT = durée × coefficient** : le tableau montre où agir et permet de prévoir le BFR.
- Maroc : **60 jours** sans accord, **120 jours** au maximum (loi 69-21) ; délai clients moyen de 98 jours de CA en 2024.
`,
    exercices: md`
### Exercice 2 — Durées de stockage d'une entreprise industrielle

Une conserverie d'Agadir fournit (en milliers de DH) : stock de matières au début 600 et à la fin 800 ; achats de matières HT 8 600 ; stock de produits finis au début 1 100 et à la fin 1 300 ; coût de production des produits vendus 14 400.

1. Calculez le coût d'achat des matières consommées.
2. Calculez les durées moyennes de stockage des matières et des produits finis.
3. L'entreprise pêche et conditionne surtout entre mars et juillet. Quelle précaution prendre pour interpréter ces durées ?

<details><summary>Voir le corrigé</summary>

**1)** Matières consommées $= 8\,600 + 600 - 800 = \mathbf{8\,400}$.

**2)**
- Matières : stock moyen $= (600 + 800) / 2 = 700$ ; durée $= 700 / 8\,400 \times 360 = \mathbf{30\ jours}$ ;
- Produits finis : stock moyen $= (1\,100 + 1\,300) / 2 = 1\,200$ ; durée $= 1\,200 / 14\,400 \times 360 = \mathbf{30\ jours}$.

**3)** Les stocks de début et de fin d'exercice (décembre, janvier) sont pris **hors saison** : ils sous-estiment le stock moyen réel, très élevé en été. Il faudrait calculer un stock moyen sur des inventaires mensuels, ou comparer avec les années précédentes à la même date.

</details>

### Exercice 3 — Deux ans de délais et de structure

Une entreprise de distribution de Casablanca présente (en milliers de DH ; TVA 20 %) :

| Élément | N−1 | N |
|---|---:|---:|
| CA HT | 12 000 | 13 500 |
| Clients (TTC) | 2 400 | 3 510 |
| Effets escomptés non échus | 0 | 540 |
| Achats HT | 9 000 | 10 000 |
| Fournisseurs (TTC) | 1 800 | 1 600 |
| Capitaux propres | 4 000 | 4 200 |
| Dettes de financement | 3 000 | 4 620 |
| CAF | 1 000 | 1 050 |

1. Calculez les délais clients (EENE compris) et fournisseurs des deux années.
2. Calculez l'endettement et la capacité de remboursement.
3. Commentez.

<details><summary>Voir le corrigé</summary>

**1)**

| | N−1 | N |
|---|---:|---:|
| Délai clients | $2\,400 / 14\,400 \times 360 = 60$ j | $(3\,510 + 540) / 16\,200 \times 360 = 90$ j |
| Délai fournisseurs | $1\,800 / 10\,800 \times 360 = 60$ j | $1\,600 / 12\,000 \times 360 = 48$ j |

(CA TTC : $12\,000 \times 1{,}2 = 14\,400$ et $13\,500 \times 1{,}2 = 16\,200$ ; achats TTC : $10\,800$ et $12\,000$.)

**2)**

| | N−1 | N |
|---|---:|---:|
| Endettement | $3\,000 / 4\,000 = 0{,}75$ | $4\,620 / 4\,200 = 1{,}10$ |
| Capacité de remboursement | $3\,000 / 1\,000 = 3$ ans | $4\,620 / 1\,050 = 4{,}4$ ans |

**3)** La gestion du cycle d'exploitation s'est fortement dégradée : les clients paient désormais à 90 jours (contre 60) tandis que l'entreprise règle ses fournisseurs plus vite (48 jours contre 60), sans doute sous leur pression. L'écart s'est financé par l'escompte (540) et par l'emprunt : les dettes de financement dépassent maintenant les capitaux propres et représentent 4,4 années de CAF, au-delà de la norme bancaire. L'entreprise doit en priorité **réduire son délai clients** avant de s'endetter davantage.

</details>

### Exercice 4 — Tan-Tan Froid : calculer les délais sans se tromper de base

Le grossiste en poisson congelé « Tan-Tan Froid » donne les chiffres suivants (en milliers de DH, TVA de 20 % sur les achats et les ventes) : chiffre d'affaires HT 18 000 ; achats HT 12 640 ; stock initial 1 500 ; stock final 1 900 ; clients 3 240 ; effets escomptés non échus 360 ; fournisseurs 1 896.

1. Calculez la durée de stockage, le délai clients et le délai fournisseurs.
2. Un étudiant trouve 72 jours pour le délai clients, un autre 54 jours. Quelle erreur chacun a-t-il commise ?
3. Combien d'argent l'entreprise libère-t-elle si ses clients paient à 45 jours ?
4. Comparez son délai clients à la moyenne du commerce au Maroc (66 jours). Peut-elle conclure qu'elle est bien gérée ?

<details><summary>Voir le corrigé</summary>

**1) Les trois durées**
- Coût d'achat des marchandises vendues : $12\,640 + 1\,500 - 1\,900 = 12\,240$ ; stock moyen : $(1\,500 + 1\,900) / 2 = 1\,700$ ; durée : $1\,700 / 12\,240 \times 360 = \mathbf{50\ jours}$.
- Clients : CA TTC $= 18\,000 \times 1{,}2 = 21\,600$ ; $(3\,240 + 360) / 21\,600 \times 360 = \mathbf{60\ jours}$.
- Fournisseurs : achats TTC $= 15\,168$ ; $1\,896 / 15\,168 \times 360 = \mathbf{45\ jours}$.

**2) Les deux erreurs.** Le premier a divisé par le CA **HT** : $3\,600 / 18\,000 \times 360 = 72$. Il mélange des créances TTC et des ventes HT. Le second a oublié les **effets escomptés** : $3\,240 / 21\,600 \times 360 = 54$. Ces clients n'ont pourtant pas encore payé.

**3) L'argent libéré.** Une journée de ventes TTC vaut $21\,600 / 360 = 60$. Gagner 15 jours libère $15 \times 60 = \mathbf{900}$ milliers de DH.

**4) La comparaison.** 60 jours, c'est un peu mieux que la moyenne du commerce (66 jours) et c'est le délai légal quand rien n'est convenu. Mais l'entreprise paie ses fournisseurs à 45 jours et garde son poisson 50 jours : elle avance donc de l'argent des deux côtés. Un bon délai clients ne suffit pas pour conclure que tout le cycle est bien géré. Il faut aussi retenir que la moyenne nationale est exprimée en jours de chiffre d'affaires et peut être calculée un peu autrement.

</details>

### Exercice 5 — Skhirat Meubles : prévoir le BFR d'une usine

La future usine « Skhirat Meubles » prévoit un chiffre d'affaires HT de 10 000 milliers de DH. Elle a établi ses durées et ses coefficients (base rapportée au CA HT) :

| Poste | Durée | Base de calcul | Coefficient |
|---|---:|---|---:|
| Stock de matières | 40 jours | Matières consommées HT : 3 000 | 0,30 |
| Stock de produits finis | 25 jours | Coût de production : 6 500 | 0,65 |
| Clients | 90 jours | CA TTC : 12 000 | 1,20 |
| Fournisseurs de matières | 60 jours | Achats TTC : 3 600 | 0,36 |
| Personnel (payé en fin de mois) | 15 jours | Charges de personnel : 2 000 | 0,20 |

1. Justifiez la durée de 15 jours pour le personnel.
2. Calculez le BFR en jours de CA HT, puis en milliers de DH.
3. Que devient-il si les clients paient au délai légal de 60 jours ?
4. Avec les délais de départ, que devient-il si les ventes atteignent 12 000 ?
5. Quel est le poste sur lequel il faut agir en premier ?

<details><summary>Voir le corrigé</summary>

**1)** Le travail du 1er du mois est payé 30 jours plus tard, celui du dernier jour est payé tout de suite. En moyenne, le personnel fait crédit $(30 + 0) / 2 = 15$ jours à l'usine.

**2) Le BFR**

| Poste | Calcul | Jours de CA HT |
|---|---|---:|
| Matières premières | $40 \times 0{,}3$ | + 12 |
| Produits finis | $25 \times 0{,}65$ | + 16,25 |
| Clients | $90 \times 1{,}2$ | + 108 |
| Fournisseurs | $60 \times 0{,}36$ | − 21,6 |
| Personnel | $15 \times 0{,}2$ | − 3 |
| **BFR** | | **111,65** |

En argent : $111{,}65 \times 10\,000 / 360 \approx \mathbf{3\,101}$ milliers de DH.

**3) Clients à 60 jours.** Le poste clients tombe à $60 \times 1{,}2 = 72$ jours. Le BFR passe à 75,65 jours, soit environ 2 101. L'usine libère $30 \times 1{,}2 \times 10\,000 / 360 = \mathbf{1\,000}$.

**4) Ventes de 12 000.** Les durées ne changent pas, donc le BFR reste à 111,65 jours : $111{,}65 \times 12\,000 / 360 \approx \mathbf{3\,722}$. Une hausse des ventes de 20 % demande 620 de financement en plus.

**5)** Les **clients** : ils pèsent 108 jours, bien plus que tous les autres postes réunis. Un jour gagné sur eux rapporte 1,2 jour de chiffre d'affaires. Il faut aussi vérifier que le délai de 90 jours est écrit dans les contrats : sans accord, la loi 69-21 fixe 60 jours.

</details>

### Exercice 6 — Jorf Emballages : le tableau de bord complet (niveau examen)

Données de « Jorf Emballages » (en milliers de DH, TVA 20 %) :

| Élément | N−1 | N | Élément | N−1 | N |
|---|---:|---:|---|---:|---:|
| Chiffre d'affaires HT | 40 000 | 44 000 | Actif immobilisé | 20 000 | 23 000 |
| Valeur ajoutée | 12 000 | 12 320 | Stocks | 5 000 | 6 400 |
| EBE | 5 200 | 4 840 | Clients (TTC) | 6 000 | 7 920 |
| Charges d'intérêts | 780 | 1 210 | Autres débiteurs | 600 | 480 |
| Résultat net | 1 800 | 1 408 | Trésorerie actif | 400 | 200 |
| CAF | 3 600 | 3 300 | Capitaux propres | 14 000 | 14 300 |
| | | | Dettes de financement | 9 000 | 11 550 |
| | | | Passif circulant | 8 000 | 9 150 |
| | | | Trésorerie passif | 1 000 | 3 000 |

Repères du secteur : croissance 6 % ; VA / CA 29 % ; EBE / CA 12 % ; résultat net / CA 4 % ; résultat net / capitaux propres 11 % ; intérêts / EBE 18 % ; autonomie 40 % ; dettes / CAF 3 ans ; délai clients 50 jours ; BFG 35 jours.

1. Calculez le FRF, le BFG et la trésorerie nette des deux années.
2. Construisez le tableau de bord des dix ratios et comparez au secteur.
3. Rédigez un diagnostic organisé : activité, rentabilité, structure, gestion.
4. Donnez trois recommandations chiffrées ou précises.

<details><summary>Voir le corrigé</summary>

**1) L'équilibre financier**

| | N−1 | N |
|---|---:|---:|
| FRF | $23\,000 - 20\,000 = 3\,000$ | $25\,850 - 23\,000 = 2\,850$ |
| BFG | $11\,600 - 8\,000 = 3\,600$ | $14\,800 - 9\,150 = 5\,650$ |
| Trésorerie nette | **− 600** | **− 2 800** |

**2) Le tableau de bord**

| Ratio | N−1 | N | Secteur |
|---|---:|---:|---:|
| Croissance du CA |  | + 10 % | + 6 % |
| VA / CA | 30 % | 28 % | 29 % |
| EBE / CA | 13 % | 11 % | 12 % |
| Résultat net / CA | 4,5 % | 3,2 % | 4 % |
| Résultat net / capitaux propres | 12,9 % | 9,8 % | 11 % |
| Charges d'intérêts / EBE | 15 % | 25 % | 18 % |
| Capitaux propres / total du bilan | 43,8 % | 37,6 % | 40 % |
| Dettes de financement / CAF | 2,5 ans | 3,5 ans | 3 ans |
| Délai clients | 45 jours | 54 jours | 50 jours |
| BFG en jours de CA HT | 32,4 jours | 46,2 jours | 35 jours |

**3) Diagnostic**
- **Activité.** Les ventes progressent de 10 %, plus vite que le secteur. Mais la valeur ajoutée n'augmente que de 2,7 % : l'entreprise vend plus en gagnant moins sur chaque vente.
- **Rentabilité.** L'EBE recule de 13 % à 11 % des ventes et passe sous le secteur. La rentabilité des capitaux propres tombe de 12,9 % à 9,8 %.
- **Structure.** Les dettes de financement augmentent de 2 550 pour payer les investissements. Il faut maintenant 3,5 années de CAF pour les rembourser, et les intérêts prennent un quart de l'EBE.
- **Gestion.** Le délai clients s'allonge de 9 jours et le BFG passe de 32,4 à 46,2 jours. Le FRF baisse légèrement : la trésorerie plonge à − 2 800.

**4) Recommandations**
1. Ramener le délai clients à 45 jours : cela libère $9 \times 52\,800 / 360 = 1\,320$ milliers de DH, presque la moitié du déficit de trésorerie.
2. Revoir les prix et le coût des matières pour retrouver un EBE de 12 % des ventes, soit $44\,000 \times 12\,\% = 5\,280$ au lieu de 4 840.
3. Transformer une partie des crédits de trésorerie en emprunt à moyen terme et suspendre les nouveaux investissements pendant un an.

</details>
`,
    qcm: [
      { q: "Le ratio d'autonomie financière se calcule par :", choix: ["Dettes / capitaux propres", "Capitaux propres / total du passif", "Actif circulant / DCT", "CAF / dettes"], bonne: 1, explication: "Il mesure la part des ressources apportées par les associés." },
      { q: "Le délai clients se calcule avec :", choix: ["Clients TTC / CA HT × 360", "CA / clients", "Clients HT / achats × 360", "Clients TTC / CA TTC × 360"], bonne: 3, explication: "Les créances sont TTC : on les rapporte au CA TTC." },
      { q: "Clients TTC 1 200, CA HT 6 000, TVA 20 %. Délai clients ?", choix: ["72 jours", "50 jours", "60 jours", "20 jours"], bonne: 2, explication: "CA TTC = 7 200 ; 1 200 / 7 200 × 360 = 60 jours." },
      { q: "La durée de stockage des marchandises se calcule par rapport :", choix: ["Au coût d'achat des marchandises vendues", "Au CA TTC", "Aux achats TTC", "Au résultat net"], bonne: 0, explication: "Numérateur et dénominateur sont évalués au coût." },
      { q: "Les effets escomptés non échus, pour le délai clients :", choix: ["Sont ignorés", "Sont ajoutés aux fournisseurs", "Sont retranchés du CA", "Sont ajoutés aux créances clients"], bonne: 3, explication: "Le client ne les a pas encore payés." },
      { q: "Un ratio d'endettement (dettes de financement / capitaux propres) de 1,5 signifie :", choix: ["Que l'entreprise n'a pas de dettes", "Que la rentabilité est de 150 %", "Que les prêteurs financent 1,5 fois plus que les associés", "Que la liquidité est bonne"], bonne: 2, explication: "Au-delà de 1, l'entreprise dépend fortement de ses prêteurs." },
      { q: "Un taux d'usure des équipements proche de 1 indique :", choix: ["Un outil neuf", "Un outil très amorti, des investissements à prévoir", "Un endettement élevé", "Une bonne liquidité"], bonne: 1, explication: "Les amortissements cumulés approchent la valeur brute." },
      { q: "Stock moyen 300, coût d'achat des marchandises vendues 3 600. Durée de stockage ?", choix: ["30 jours", "12 jours", "36 jours", "120 jours"], bonne: 0, explication: "300 / 3 600 × 360 = 30 jours." },
      { q: "Quelle situation est la plus favorable pour la trésorerie ?", choix: ["Délai clients 90 j, délai fournisseurs 30 j", "Délai clients 60 j, délai fournisseurs 30 j", "Délai clients 30 j, délai fournisseurs 60 j", "Délai clients 120 j, délai fournisseurs 60 j"], bonne: 2, explication: "L'entreprise encaisse avant de payer." },
      { q: "Une limite importante des ratios est que :", choix: ["Ils sont trop précis", "Ils ignorent le bilan", "Ils ne se calculent qu'en Bourse", "Ils reposent sur des soldes de fin d'exercice parfois non représentatifs"], bonne: 3, explication: "La saisonnalité et l'embellissement de clôture peuvent les fausser." },
      { q: "Un délai clients de 50 jours, avec une TVA de 20 %, représente en jours de chiffre d'affaires HT :", choix: ["60 jours", "41,7 jours", "50 jours", "70 jours"], bonne: 0, explication: "50 × 1,2 = 60 : les créances sont TTC et le chiffre d'affaires est HT." },
      { q: "Selon la loi 69-21, sans accord entre les parties, une facture se paie au plus tard dans les :", choix: ["30 jours", "60 jours", "90 jours", "180 jours"], bonne: 1, explication: "Le contrat peut prévoir un délai plus long, dans la limite de 120 jours." },
      { q: "Fonds de roulement 1 500, BFRE 2 000. Le ratio de couverture du besoin d'exploitation est de :", choix: ["133 %", "50 %", "25 %", "75 %"], bonne: 3, explication: "1 500 / 2 000 = 75 % : le reste est financé par la banque ou par du hors exploitation." },
    ],
  },

  8: {
    titre: "Le tableau de financement",
    description: "Tableau de financement du CGNC : synthèse des masses du bilan, tableau des emplois et ressources, calcul des flux et interprétation, avec exercices corrigés.",
    resume: md`
## L'essentiel — Le tableau de financement

- État de synthèse du CGNC qui explique **les flux de l'exercice** : ressources durables obtenues, emplois durables financés, effet sur le FRF, le BFG et la trésorerie.
- **Synthèse des masses** : variations du financement permanent, de l'actif immobilisé (→ ΔFRF), de l'actif et du passif circulants (→ ΔBFG), de la trésorerie. Hausse d'un actif = emploi ; hausse d'un passif = ressource ; baisse de la trésorerie = ressource.
- **Ressources stables** : autofinancement (CAF − dividendes versés) ; cessions (au **prix de cession**) et récupérations sur créances immobilisées ; augmentations de capital **en numéraire ou en nature** et subventions reçues ; nouveaux emprunts.
- **Emplois stables** : acquisitions d'immobilisations (**valeurs brutes**), remboursements de capital, remboursements d'emprunts, emplois en non-valeurs.
- Acquisitions = brut N − brut N−1 + brut cédé ; nouveaux emprunts = dettes N − dettes N−1 + remboursements.
- **Ressources stables − emplois stables = ΔFRF = ΔBFG + ΔTN.**
- Pas de flux : incorporation de réserves au capital, dotations, reprises (déjà dans la CAF).
- Lecture : taux d'autofinancement des investissements, part de l'emprunt, effet ciseaux si ΔBFG > ΔFRF.
- Cas particuliers : virement interne (pas de flux), cession à crédit (ressource + hausse du BFG), apport en nature (ressource et emploi).
- **Dividendes** = capitaux propres initiaux + résultat + apports − capitaux propres finals ; **dotation** = variation du cumul + amortissements des biens cédés.
- Quatre profils : jeune en croissance, mûre, en recentrage, en difficulté ; l'**autofinancement** fait la différence.
`,
    exercices: md`
### Exercice 2 — Emploi, ressource ou aucun flux ?

Classez chacune des opérations suivantes : ressource stable, emploi stable, ou sans effet sur le tableau des emplois et ressources.

a) Achat d'un terrain pour 1 200 000 DH ; b) augmentation de capital par incorporation de réserves ; c) remboursement d'un emprunt bancaire ; d) cession d'un camion pour 90 000 DH (VNA 70 000 DH) ; e) dotation aux amortissements de l'exercice ; f) augmentation de capital en numéraire ; g) versement de dividendes ; h) obtention d'une subvention d'investissement ; i) remboursement par un client d'un prêt de 5 ans accordé par l'entreprise ; j) frais d'augmentation de capital portés en immobilisations en non-valeur.

<details><summary>Voir le corrigé</summary>

| Opération | Classement |
|---|---|
| a) Achat d'un terrain | Emploi stable (acquisition d'immobilisation corporelle) : 1 200 000 |
| b) Incorporation de réserves | **Aucun flux** : simple jeu d'écritures dans les capitaux propres |
| c) Remboursement d'emprunt | Emploi stable (remboursement des dettes de financement) |
| d) Cession d'un camion | Ressource stable pour le **prix de cession** : 90 000 (la VNA est neutralisée dans la CAF) |
| e) Dotation aux amortissements | Aucun flux propre : déjà comprise dans la CAF, donc dans l'autofinancement |
| f) Capital en numéraire | Ressource stable (augmentation des capitaux propres) |
| g) Dividendes versés | Diminuent l'**autofinancement** (CAF − dividendes) : pas de ligne d'emploi séparée |
| h) Subvention d'investissement | Ressource stable (augmentation des capitaux propres assimilés) |
| i) Remboursement d'un prêt accordé | Ressource stable (récupération sur créances immobilisées) |
| j) Frais d'augmentation de capital | Emploi stable (emplois en non-valeurs) |

</details>

### Exercice 3 — Reconstituer les flux et mesurer l'effet sur la trésorerie

Une entreprise de Kénitra vous communique pour N (en milliers de DH) :
- résultat net 520 ; dotations (hors actif circulant) 380 ; reprises (hors actif circulant) 60 ; produits de cession 90 ; VNA des éléments cédés 70 ; dividendes versés 200 ;
- immobilisations brutes : 4 200 au début, 4 900 à la fin ; valeur brute des immobilisations cédées : 250 ;
- dettes de financement : 1 500 au début, 1 300 à la fin ; nouvel emprunt contracté : 300 ;
- augmentation de capital en numéraire : 400 ;
- le BFG a augmenté de 120.

1. Calculez la CAF et l'autofinancement.
2. Calculez les acquisitions d'immobilisations et les remboursements d'emprunts.
3. Présentez le tableau des emplois et ressources et calculez les variations du FRF et de la trésorerie.

<details><summary>Voir le corrigé</summary>

**1)** CAF $= 520 + 380 - 60 - 90 + 70 = \mathbf{820}$ ; autofinancement $= 820 - 200 = \mathbf{620}$.

**2)** Acquisitions $= 4\,900 - 4\,200 + 250 = \mathbf{950}$ ; remboursements $= 1\,500 + 300 - 1\,300 = \mathbf{500}$.

**3)**

| Ressources stables | | Emplois stables | |
|---|---:|---|---:|
| Autofinancement | 620 | Acquisitions d'immobilisations | 950 |
| Cessions d'immobilisations | 90 | Remboursement des dettes de financement | 500 |
| Augmentation de capital | 400 | | |
| Nouveaux emprunts | 300 | | |
| **Total** | **1 410** | **Total** | **1 450** |

ΔFRF $= 1\,410 - 1\,450 = \mathbf{-\,40}$ ; ΔTN $=$ ΔFRF − ΔBFG $= -40 - 120 = \mathbf{-\,160}$.

L'entreprise a investi et remboursé plus qu'elle n'a mobilisé de ressources durables ; la hausse du BFG aggrave l'effet : la trésorerie baisse de 160.

</details>

### Exercice 4 — Tinghir Carrières : retrouver les flux cachés

La société « Tinghir Carrières » extrait de la pierre. Informations de l'exercice N (en milliers de DH) :
- immobilisations corporelles brutes, hors immobilisations en cours : 8 200 au début, 9 900 à la fin ;
- immobilisations en cours : 400 au début, 0 à la fin (le hangar est terminé et mis en service) ;
- une foreuse achetée 700 et amortie de 520 a été vendue 240 ;
- dettes de financement : 3 100 puis 3 400 ; remboursements de l'année : 600 ;
- capitaux propres hors subventions : 5 000 puis 5 930 ; le capital a augmenté de 500, dont 200 par incorporation de réserves et 300 en numéraire ;
- résultat net : 780 ; dotations durables : 1 060 ; quote-part de subvention virée au résultat : 30.

1. Calculez les acquisitions de l'exercice en évitant de compter deux fois le hangar.
2. Calculez les nouveaux emprunts et les dividendes versés.
3. Calculez la CAF et l'autofinancement.
4. Établissez la liste des ressources et des emplois stables. Quelle est la variation du fonds de roulement ?

<details><summary>Voir le corrigé</summary>

**1) Les acquisitions.** Mouvement des valeurs brutes : $9\,900 - 8\,200 + 700 = 2\,400$. Ce total comprend les 400 du hangar, déjà dépensés l'année d'avant : c'est un virement interne. Dépenses nouvelles : $2\,400 - 400 = \mathbf{2\,000}$.

**2)** Nouveaux emprunts : $3\,400 - 3\,100 + 600 = \mathbf{900}$. Dividendes : $5\,000 + 780 + 300 - 5\,930 = \mathbf{150}$. L'incorporation de réserves ne change pas le total des capitaux propres : on ne la compte pas.

**3) La CAF.** VNA de la foreuse : $700 - 520 = 180$.

$$780 + 1\,060 - 30 - 240 + 180 = \mathbf{1\,750} \qquad \text{Autofinancement} = 1\,750 - 150 = \mathbf{1\,600}$$

**4) Ressources et emplois**

| Ressources stables | Montant | Emplois stables | Montant |
|---|---:|---|---:|
| Autofinancement | 1 600 | Acquisitions | 2 000 |
| Prix de cession de la foreuse | 240 | Remboursement des emprunts | 600 |
| Apport en numéraire | 300 | | |
| Nouveaux emprunts | 900 | | |
| **Total** | **3 040** | **Total** | **2 600** |

$\Delta\text{FRF} = 3\,040 - 2\,600 = \mathbf{+\,440}$. L'autofinancement couvre à lui seul $1\,600 / 2\,000 = 80\,\%$ des investissements.

</details>

### Exercice 5 — Trois tableaux, trois histoires

Voici les flux de trois entreprises (en milliers de DH). Un signe négatif sur le BFG indique une baisse.

| | Alpha | Bêta | Gamma |
|---|---:|---:|---:|
| Autofinancement | 600 | 4 800 | − 300 |
| Cessions d'immobilisations | 50 | 300 | 2 600 |
| Apports en capital | 3 200 | 0 | 0 |
| Nouveaux emprunts | 2 400 | 0 | 900 |
| Investissements | 5 200 | 2 100 | 400 |
| Remboursements d'emprunts | 400 | 1 400 | 1 900 |
| Variation du BFG | + 900 | − 200 | − 500 |

1. Calculez pour chacune la variation du fonds de roulement et celle de la trésorerie.
2. Associez chaque entreprise à un profil : jeune entreprise en croissance, entreprise mûre, entreprise en difficulté.
3. La trésorerie de Gamma augmente fortement. Est-ce une bonne nouvelle ?

<details><summary>Voir le corrigé</summary>

**1) Les variations**

| | Alpha | Bêta | Gamma |
|---|---:|---:|---:|
| Ressources stables | 6 250 | 5 100 | 3 200 |
| Emplois stables | 5 600 | 3 500 | 2 300 |
| Variation du fonds de roulement | + 650 | + 1 600 | + 900 |
| Variation du BFG | + 900 | − 200 | − 500 |
| **Variation de la trésorerie** | **− 250** | **+ 1 800** | **+ 1 400** |

**2) Les profils**
- **Alpha** est une **jeune entreprise en croissance** : son autofinancement est faible, ses associés et sa banque paient les investissements, son BFG grimpe et sa trésorerie baisse.
- **Bêta** est une **entreprise mûre** : son autofinancement (4 800) paie tout, investissements et remboursements, sans aucun emprunt nouveau.
- **Gamma** est une **entreprise en difficulté** : son autofinancement est négatif, elle vend ses actifs et n'investit presque plus.

**3) Le piège de Gamma.** Sa trésorerie augmente de 1 400, mais grâce à la vente de biens (2 600) et à la baisse du BFG (500), qui traduit sans doute une chute d'activité. Son métier, lui, **consomme** 300. Ces ressources ne se répéteront pas : on ne vend son usine qu'une fois. Une hausse de la trésorerie peut donc cacher une situation grave.

</details>

### Exercice 6 — Essaouira Arganier : du bilan au tableau de financement (niveau examen)

Bilans de la SA « Essaouira Arganier » (en milliers de DH) :

| ACTIF (net) | N−1 | N | PASSIF | N−1 | N |
|---|---:|---:|---|---:|---:|
| Immobilisations en non-valeur | 60 | 104 | Capital social | 3 000 | 3 600 |
| Immobilisations corporelles | 4 400 | 5 660 | Réserves | 900 | 1 080 |
| Immobilisations financières | 300 | 380 | Résultat net | 640 | 700 |
| Actif circulant hors trésorerie | 3 400 | 4 050 | Subventions d'investissement | 200 | 160 |
| Trésorerie actif | 260 | 96 | Dettes de financement | 1 900 | 2 450 |
| | | | Provisions durables pour risques | 90 | 140 |
| | | | Passif circulant hors trésorerie | 1 620 | 1 810 |
| | | | Trésorerie passif | 70 | 350 |
| **Total** | **8 420** | **10 290** | **Total** | **8 420** | **10 290** |

Informations de N :
- dotations : non-valeurs 36 ; immobilisations corporelles 720 ; provisions durables 50 ;
- un pressoir acheté 500 et amorti de 380 a été vendu 150 ;
- valeurs brutes corporelles : 7 000 puis 8 600 ; non-valeurs brutes : 100 puis 180 ;
- un prêt au personnel de 60 a été remboursé ; aucune cession de titres ;
- augmentation de capital : 200 par incorporation de réserves, 400 en numéraire ;
- remboursements d'emprunts : 450 ; aucune subvention nouvelle ;
- chiffre d'affaires HT : 12 000 en N−1 et 13 800 en N.

1. Présentez la synthèse des masses.
2. Calculez les dividendes versés, la CAF et l'autofinancement.
3. Reconstituez les acquisitions corporelles et financières, et les nouveaux emprunts.
4. Présentez le tableau des emplois et ressources.
5. Présentez les flux de trésorerie en trois blocs et commentez l'année.

<details><summary>Voir le corrigé</summary>

**1) Synthèse des masses**

| Masses | N | N−1 | Emplois | Ressources |
|---|---:|---:|---:|---:|
| Financement permanent | 8 130 | 6 730 | | 1 400 |
| Actif immobilisé | 6 144 | 4 760 | 1 384 | |
| **FRF** | **1 986** | **1 970** | | **16** |
| Actif circulant | 4 050 | 3 400 | 650 | |
| Passif circulant | 1 810 | 1 620 | | 190 |
| **BFG** | **2 240** | **1 780** | **460** | |
| **Trésorerie nette** | **− 254** | **190** | | **444** |

**2) Dividendes, CAF, autofinancement.** Le résultat de N−1 (640) et les anciennes réserves (900) ont donné 1 080 de réserves, 200 de capital et des dividendes : $900 + 640 - 200 - 1\,080 = \mathbf{260}$.

$$\text{CAF} = 700 + (36 + 720 + 50) - 40 - 150 + 120 = \mathbf{1\,436} \qquad \text{Autofinancement} = 1\,436 - 260 = \mathbf{1\,176}$$

Les 40 sont la baisse des subventions ($200 - 160$), virée au résultat.

**3) Les flux reconstitués**
- Corporelles : $8\,600 - 7\,000 + 500 = \mathbf{2\,100}$ ;
- Titres : $380 - (300 - 60) = \mathbf{140}$ ;
- Non-valeurs : $180 - 100 = \mathbf{80}$ ;
- Nouveaux emprunts : $2\,450 - 1\,900 + 450 = \mathbf{1\,000}$.

**4) Tableau des emplois et ressources**

| Ressources stables | Montant | Emplois stables | Montant |
|---|---:|---|---:|
| Autofinancement | 1 176 | Acquisitions corporelles | 2 100 |
| Cession 150 + prêt récupéré 60 | 210 | Acquisition de titres | 140 |
| Augmentation de capital en numéraire | 400 | Remboursement des emprunts | 450 |
| Nouveaux emprunts | 1 000 | Emplois en non-valeurs | 80 |
| **Total** | **2 786** | **Total** | **2 770** |

$\Delta\text{FRF} = 2\,786 - 2\,770 = +\,16$ ✔. Variation du BFG : emploi de 460. Variation de la trésorerie : ressource de 444. Total général : $2\,770 + 460 = 2\,786 + 444 = 3\,230$ ✔.

**5) Les flux de trésorerie**

| Flux | Calcul | Montant |
|---|---|---:|
| Activité | $1\,436 - 460$ | 976 |
| Investissement | $210 - 2\,100 - 140 - 80$ | − 2 110 |
| Financement | $400 + 1\,000 - 450 - 260$ | 690 |
| **Variation de la trésorerie** | | **− 444** ✔ |

**Commentaire.** L'entreprise a investi 2 100 dans son outil, soit bien plus que sa dotation (720) : elle **grandit**. L'autofinancement couvre $1\,176 / 2\,240 \approx 53\,\%$ des achats de matériel et de titres ; l'emprunt et les associés ont payé le reste. Les ressources stables ont juste suffi (+ 16). Le problème vient du BFG : il augmente de 25,8 %, alors que les ventes ne montent que de 15 %. La trésorerie passe de + 190 à − 254. Avant tout nouvel investissement, il faut comprendre la hausse des stocks et des créances.

</details>
`,
    qcm: [
      { q: "Le tableau de financement est un tableau :", choix: ["De stocks à une date", "De ratios", "De flux de l'exercice", "De coûts"], bonne: 2, explication: "Il explique la variation du patrimoine entre deux bilans." },
      { q: "Dans le tableau des emplois et ressources, une cession d'immobilisation est inscrite pour :", choix: ["Son prix de cession", "Sa VNA", "Sa valeur brute", "Sa plus-value"], bonne: 0, explication: "C'est le montant de la ressource obtenue." },
      { q: "Une augmentation de capital par incorporation de réserves est :", choix: ["Une ressource stable", "Un emploi stable", "Une variation de trésorerie", "Sans flux"], bonne: 3, explication: "Elle ne fait entrer aucune ressource nouvelle." },
      { q: "L'autofinancement inscrit dans les ressources est égal à :", choix: ["La CAF", "La CAF moins les dividendes versés", "Le résultat net", "Le résultat net moins les dividendes"], bonne: 1, explication: "Les dividendes sont déjà déduits à ce niveau." },
      { q: "Brut N−1 3 000, brut N 3 600, brut cédé 200. Acquisitions ?", choix: ["800", "600", "400", "3 800"], bonne: 0, explication: "3 600 − 3 000 + 200 = 800." },
      { q: "Dettes N−1 900, dettes N 1 100, remboursements 150. Nouveaux emprunts ?", choix: ["200", "1 250", "50", "350"], bonne: 3, explication: "1 100 − 900 + 150 = 350." },
      { q: "Ressources stables − emplois stables est égal à :", choix: ["La variation du BFG", "La CAF", "La variation du FRF", "Le résultat net"], bonne: 2, explication: "C'est aussi ΔBFG + ΔTN." },
      { q: "Dans la synthèse des masses, une baisse de la trésorerie nette apparaît :", choix: ["En emploi", "En ressource", "Elle n'apparaît pas", "Dans le financement permanent"], bonne: 1, explication: "La trésorerie a fourni des fonds à l'entreprise." },
      { q: "Le remboursement d'un prêt accordé par l'entreprise à une filiale est :", choix: ["Un emploi stable", "Sans effet", "Une variation du BFG", "Une ressource stable (récupération sur créances immobilisées)"], bonne: 3, explication: "Il réduit les immobilisations financières." },
      { q: "ΔFRF = + 100 et ΔBFG = + 250. La trésorerie :", choix: ["Diminue de 150", "Augmente de 350", "Augmente de 150", "Ne varie pas"], bonne: 0, explication: "ΔTN = 100 − 250 = − 150." },
      { q: "Capitaux propres 6 000 puis 6 300, résultat 500, aucun apport. Les dividendes versés sont de :", choix: ["300", "200", "800", "500"], bonne: 1, explication: "6 000 + 500 − 6 300 = 200." },
      { q: "Une immobilisation en cours achevée dans l'année et déjà payée l'année précédente :", choix: ["Est une acquisition de l'exercice", "Est une ressource stable", "Est un virement interne, sans nouvel emploi", "Diminue la CAF"], bonne: 2, explication: "La dépense a déjà été inscrite l'année précédente." },
      { q: "Autofinancement négatif, grosses cessions, presque aucun investissement : ce profil est celui d'une entreprise :", choix: ["En difficulté", "Mûre et rentable", "Qui vient d'être créée", "Jeune en croissance"], bonne: 0, explication: "Elle vend ses actifs pour payer ses dettes et ses pertes." },
    ],
  },

  9: {
    titre: "La rentabilité et l'effet de levier",
    description: "Rentabilité économique et financière, décomposition marge × rotation et Du Pont, formule de l'effet de levier et effet de massue : cours et exercices corrigés.",
    resume: md`
## L'essentiel — Rentabilité et effet de levier

- **Profitabilité** : résultat / CA. **Rentabilité** : résultat / capitaux investis.
- **Actif économique** = immobilisations d'exploitation + BFR d'exploitation = capitaux propres + dettes financières nettes.
- **Rentabilité économique** $Re = \dfrac{\text{résultat d'exploitation}}{\text{actif économique}}$ (avant ou après IS) $=$ **marge économique × rotation de l'actif**.
- **Rentabilité financière** $Rf = \dfrac{\text{résultat net}}{\text{capitaux propres}}$ ; Du Pont : **marge nette × rotation de l'actif × (actif / capitaux propres)**.
- **Effet de levier** : $Rf = \big[Re + (Re - i) \times \dfrac{D}{CP}\big] \times (1 - t)$.
- $Re > i$ : levier **positif**, l'endettement augmente Rf ; $Re < i$ : **effet de massue**, l'endettement amplifie la baisse.
- L'endettement augmente la rentabilité attendue **et le risque financier** ; limites : coût croissant de la dette, capacité d'endettement, autonomie.
- Toujours vérifier Rf par le calcul direct et par la formule.
- **Levier opérationnel** = marge sur coût variable / résultat d'exploitation ; **marge de sécurité** = (CA − seuil) / CA.
- **Levier combiné** = levier opérationnel × effet des intérêts : une activité risquée doit s'endetter peu.
- **Clignotants** : intérêts supérieurs au résultat d'exploitation, CAF inférieure aux remboursements, trésorerie qui se creuse, pertes répétées.
`,
    exercices: md`
### Exercice 2 — Même rentabilité, deux modèles économiques

| (milliers de DH) | Supermarché S | Cimenterie C |
|---|---:|---:|
| Résultat net | 300 | 1 500 |
| Chiffre d'affaires | 20 000 | 6 000 |
| Total de l'actif | 6 000 | 15 000 |
| Capitaux propres | 2 000 | 10 000 |

1. Calculez la rentabilité financière de chaque entreprise.
2. Décomposez-la selon la méthode Du Pont.
3. Commentez.

<details><summary>Voir le corrigé</summary>

**1)** S : $300 / 2\,000 = 15\,\%$ ; C : $1\,500 / 10\,000 = 15\,\%$.

**2)**

| Facteur | S | C |
|---|---:|---:|
| Marge nette (RN / CA) | 1,5 % | 25 % |
| Rotation de l'actif (CA / actif) | 3,33 | 0,40 |
| Levier (actif / capitaux propres) | 3,00 | 1,50 |
| **Produit = Rf** | $1{,}5\,\% \times 3{,}33 \times 3 = 15\,\%$ | $25\,\% \times 0{,}4 \times 1{,}5 = 15\,\%$ |

**3)** Les deux entreprises offrent la même rentabilité aux associés par des voies opposées. Le supermarché vit de **volumes** : faible marge, actifs qui tournent vite et fort endettement (en partie via les fournisseurs). La cimenterie vit de **marges** élevées sur des actifs lourds qui tournent lentement, avec un endettement modéré. Leurs risques diffèrent : S est sensible à une baisse de volume, C à une baisse de prix et au poids de ses investissements.

</details>

### Exercice 3 — Quelle rentabilité économique viser ?

Une société de Tanger a 5 000 de capitaux propres et 5 000 de dettes financières au taux de 9 % (IS : 20 %). Ses associés exigent une rentabilité financière de 12 %.

1. Quelle rentabilité économique minimale doit-elle atteindre ?
2. Même question si elle portait ses dettes à 10 000 (capitaux propres inchangés).
3. En dessous de quelle rentabilité économique l'endettement devient-il défavorable aux associés ?

<details><summary>Voir le corrigé</summary>

**1)** $[Re + (Re - 9\,\%) \times 1] \times 0{,}8 = 12\,\%$, soit $2\,Re - 9\,\% = 15\,\%$, d'où $Re = \mathbf{12\,\%}$.

**2)** Bras de levier 2 : $[Re + 2\,(Re - 9\,\%)] \times 0{,}8 = 12\,\%$, soit $3\,Re - 18\,\% = 15\,\%$, d'où $Re = \mathbf{11\,\%}$. Plus d'endettement permet d'atteindre l'objectif avec une rentabilité économique plus faible… tant qu'elle reste supérieure au coût de la dette.

**3)** Dès que $Re < i = \mathbf{9\,\%}$, le différentiel est négatif : chaque dirham emprunté diminue la rentabilité des associés (effet de massue).

</details>

### Exercice 4 — Al Hoceima Thon : le point où la dette ne sert plus à rien

La conserverie « Al Hoceima Thon » a un actif économique de 9 000 milliers de DH, financé par 6 000 de capitaux propres et 3 000 de dettes à 6 %. Impôt supposé : 20 %. Son résultat d'exploitation dépend de la saison de pêche : 1 080 (bonne année), 540 (année moyenne) ou 270 (mauvaise année).

1. Calculez, pour chaque année, la rentabilité économique avant impôt et la rentabilité financière.
2. Calculez la rentabilité financière si l'entreprise n'avait aucune dette.
3. Pour quel niveau de rentabilité économique la dette est-elle neutre ? Retrouvez-le par le raisonnement.
4. Que conseillez-vous si les mauvaises années deviennent fréquentes ?

<details><summary>Voir le corrigé</summary>

**1) et 2) Les trois années.** Intérêts : $3\,000 \times 6\,\% = 180$.

| | Bonne | Moyenne | Mauvaise |
|---|---:|---:|---:|
| Résultat d'exploitation | 1 080 | 540 | 270 |
| Rentabilité économique | 12 % | 6 % | 3 % |
| Résultat net après 180 d'intérêts et 20 % d'impôt | 720 | 288 | 72 |
| **Rentabilité financière avec dette** | **12 %** | **4,8 %** | **1,2 %** |
| Rentabilité financière sans dette | 9,6 % | 4,8 % | 2,4 % |

Vérification pour la bonne année : $[12 + (12 - 6) \times 3\,000 / 6\,000] \times 0{,}8 = 15 \times 0{,}8 = 12\,\%$ ✔.

**3) Le point neutre.** La dette n'a aucun effet quand elle rapporte exactement ce qu'elle coûte : $Re = i = \mathbf{6\,\%}$. C'est l'année moyenne : les deux rentabilités financières valent 4,8 %.

**4) Conseil.** Entre la bonne et la mauvaise année, la rentabilité financière varie de 10,8 points avec la dette, contre 7,2 points sans dette. Si les mauvaises saisons se répètent, l'entreprise doit **réduire** son endettement, constituer des réserves pendant les bonnes années et chercher d'autres espèces de poisson pour lisser son activité.

</details>

### Exercice 5 — Deux ateliers de Taroudant : le risque caché dans les charges

Deux ateliers d'emballage de Taroudant réalisent le même chiffre d'affaires (8 000 milliers de DH) et le même résultat d'exploitation. L'atelier A possède ses machines : charges variables 50 % du CA, charges fixes 3 000. L'atelier B sous-traite : charges variables 75 % du CA, charges fixes 1 000. Chacun paie 300 d'intérêts.

1. Calculez pour chacun la marge sur coût variable, le résultat d'exploitation, le seuil de rentabilité et la marge de sécurité.
2. Calculez le levier opérationnel et le levier combiné.
3. Le marché peut varier de 15 % dans les deux sens. Calculez le résultat d'exploitation de chaque atelier dans les deux cas.
4. Lequel peut s'endetter davantage ? Justifiez.

<details><summary>Voir le corrigé</summary>

**1) et 2) Comparaison**

| | Atelier A | Atelier B |
|---|---:|---:|
| Marge sur coût variable | 4 000 | 2 000 |
| Résultat d'exploitation | 1 000 | 1 000 |
| Seuil de rentabilité | $3\,000 / 0{,}50 = 6\,000$ | $1\,000 / 0{,}25 = 4\,000$ |
| Marge de sécurité | 25 % | 50 % |
| Levier opérationnel | $4\,000 / 1\,000 = 4$ | $2\,000 / 1\,000 = 2$ |
| Levier combiné | $4\,000 / 700 \approx 5{,}7$ | $2\,000 / 700 \approx 2{,}9$ |

**3) Les deux scénarios**

| Résultat d'exploitation | Atelier A | Atelier B |
|---|---:|---:|
| Ventes + 15 % | 1 600 (+ 60 %) | 1 300 (+ 30 %) |
| Ventes − 15 % | 400 (− 60 %) | 700 (− 30 %) |

On retrouve le levier : $15\,\% \times 4 = 60\,\%$ et $15\,\% \times 2 = 30\,\%$.

**4) L'endettement.** L'atelier **B** peut s'endetter davantage. Même en mauvaise année, son résultat d'exploitation (700) couvre plus de deux fois ses intérêts. Celui de A tombe à 400 : il ne reste que 100 après les intérêts. A gagne plus quand le marché monte, mais il porte déjà un fort risque d'exploitation : il ne doit pas y ajouter un fort risque financier.

</details>

### Exercice 6 — Benguerir Solaire : choisir le financement d'une extension (niveau examen)

« Benguerir Solaire » assemble des panneaux solaires. Situation actuelle (en milliers de DH) : capitaux propres 10 000 ; dettes 5 000 à 6 % ; résultat d'exploitation 2 100. Elle prépare une extension de 10 000, qui ajouterait 1 100 de résultat d'exploitation par an. Impôt supposé : 20 %. Trois financements sont possibles :
- **Option 1** : emprunter 10 000 à 7 % ;
- **Option 2** : augmenter le capital de 10 000 ;
- **Option 3** : emprunter 5 000 à 7 % et augmenter le capital de 5 000.

1. Calculez la rentabilité économique et la rentabilité financière actuelles.
2. Pour chaque option, calculez les intérêts, le résultat net, la rentabilité financière et le rapport entre dettes et capitaux propres après l'extension.
3. Le marché s'effondre et le résultat d'exploitation total est divisé par deux. Recalculez les rentabilités financières.
4. Pour quel résultat d'exploitation les options 1 et 2 donnent-elles la même rentabilité financière ?
5. Quelle option recommandez-vous ?

<details><summary>Voir le corrigé</summary>

**1) Aujourd'hui.** $Re = 2\,100 / 15\,000 = \mathbf{14\,\%}$. Résultat net : $(2\,100 - 300) \times 0{,}8 = 1\,440$ ; $Rf = 1\,440 / 10\,000 = \mathbf{14{,}4\,\%}$.

**2) Après l'extension.** Résultat d'exploitation : $2\,100 + 1\,100 = 3\,200$ ; $Re = 3\,200 / 25\,000 = 12{,}8\,\%$.

| Option | Intérêts | Résultat net | Capitaux propres | Rentabilité financière | Dettes / capitaux propres |
|---|---:|---:|---:|---:|---:|
| 1. Emprunt | 1 000 | 1 760 | 10 000 | **17,6 %** | 1,5 |
| 2. Augmentation de capital | 300 | 2 320 | 20 000 | **11,6 %** | 0,25 |
| 3. Moitié-moitié | 650 | 2 040 | 15 000 | **13,6 %** | 0,67 |

Exemple pour l'option 3 : intérêts $300 + 5\,000 \times 7\,\% = 650$ ; résultat net $(3\,200 - 650) \times 0{,}8 = 2\,040$.

**3) Marché effondré** : résultat d'exploitation de 1 600.

| Option | Résultat net | Rentabilité financière | Résultat d'exploitation / intérêts |
|---|---:|---:|---:|
| 1. Emprunt | 480 | **4,8 %** | 1,6 |
| 2. Augmentation de capital | 1 040 | **5,2 %** | 5,3 |
| 3. Moitié-moitié | 760 | **5,07 %** | 2,5 |

L'option 1, première quand tout va bien, devient la dernière.

**4) Le point d'indifférence.** On cherche $X$ tel que :

$$\frac{(X - 1\,000) \times 0{,}8}{10\,000} = \frac{(X - 300) \times 0{,}8}{20\,000} \;\Rightarrow\; 2(X - 1\,000) = X - 300 \;\Rightarrow\; X = \mathbf{1\,700}$$

Au-dessus de 1 700, l'emprunt est plus avantageux pour les associés ; au-dessous, c'est le capital. Le résultat prévu (3 200) est bien au-dessus.

**5) Recommandation.** L'option 1 offre la meilleure rentabilité, mais elle porte les dettes à 1,5 fois les capitaux propres : au-delà du repère habituel de 1, la banque risque de refuser. L'option 2 est la plus sûre, mais elle fait tomber la rentabilité de 14,4 % à 11,6 %. L'**option 3** est un bon compromis : rentabilité de 13,6 %, dettes limitées à 0,67 fois les capitaux propres, intérêts couverts 2,5 fois même en crise. Notez que l'extension fait baisser la rentabilité économique de 14 % à 12,8 % : le projet rapporte 11 %, moins que l'activité actuelle, mais plus que le coût de la dette.

</details>
`,
    qcm: [
      { q: "La rentabilité économique rapporte le résultat d'exploitation :", choix: ["Aux capitaux propres", "Aux dettes", "Au chiffre d'affaires", "À l'actif économique"], bonne: 3, explication: "Elle mesure la performance de l'outil, indépendamment du financement." },
      { q: "L'actif économique est égal à :", choix: ["Total du bilan", "Immobilisations d'exploitation + BFR d'exploitation", "Capitaux propres seuls", "Actif circulant + trésorerie"], bonne: 1, explication: "Il est financé par les capitaux propres et les dettes financières nettes." },
      { q: "La rentabilité financière est égale à :", choix: ["Résultat net / capitaux propres", "Résultat net / CA", "Résultat d'exploitation / actif", "EBE / CA"], bonne: 0, explication: "C'est la rentabilité des capitaux apportés par les associés." },
      { q: "L'effet de levier est positif lorsque :", choix: ["La rentabilité économique est inférieure au taux d'intérêt", "L'entreprise n'a pas de dettes", "La rentabilité économique est supérieure au taux d'intérêt", "Le taux d'IS est nul"], bonne: 2, explication: "La dette rapporte plus qu'elle ne coûte." },
      { q: "Re = 12 %, i = 6 %, D/CP = 1, IS 20 %. Rf ?", choix: ["18 %", "14,4 %", "9,6 %", "12 %"], bonne: 1, explication: "[12 % + 6 % × 1] × 0,8 = 14,4 %." },
      { q: "L'effet de massue désigne :", choix: ["La baisse amplifiée de la rentabilité financière quand Re < i", "Un levier positif très fort", "La hausse des ventes", "Une augmentation de capital"], bonne: 0, explication: "L'endettement amplifie alors les pertes." },
      { q: "Marge économique 8 %, rotation de l'actif 1,5. Re ?", choix: ["9,5 %", "6,5 %", "5,3 %", "12 %"], bonne: 3, explication: "8 % × 1,5 = 12 %." },
      { q: "Dans la décomposition Du Pont, le troisième facteur (actif / capitaux propres) traduit :", choix: ["La profitabilité", "La rotation", "Le levier d'endettement", "La liquidité"], bonne: 2, explication: "Plus il est élevé, plus l'entreprise est endettée." },
      { q: "Une entreprise sans dette a une rentabilité financière (après IS) égale à :", choix: ["Re × (1 − t)", "0", "Re + i", "i"], bonne: 0, explication: "Sans dette, le levier est nul." },
      { q: "Le principal inconvénient d'un fort endettement est :", choix: ["La baisse de la rentabilité économique", "L'augmentation du risque financier", "La hausse du chiffre d'affaires", "La hausse de la trésorerie"], bonne: 1, explication: "Les intérêts sont dus quelle que soit la conjoncture." },
      { q: "Marge sur coût variable 600, résultat d'exploitation 200. Le levier opérationnel est de :", choix: ["0,33", "400", "3", "1,5"], bonne: 2, explication: "600 / 200 = 3 : une variation des ventes de 1 % fait varier le résultat d'exploitation de 3 %." },
      { q: "Une activité à fortes charges fixes et à ventes irrégulières devrait :", choix: ["Supprimer ses capitaux propres", "S'endetter au maximum", "Distribuer tout son bénéfice", "S'endetter prudemment"], bonne: 3, explication: "Le risque financier multiplierait un risque d'exploitation déjà élevé." },
      { q: "CA 5 000, seuil de rentabilité 4 000. La marge de sécurité est de :", choix: ["80 %", "20 %", "10 %", "25 %"], bonne: 1, explication: "(5 000 − 4 000) / 5 000 = 20 %." },
    ],
  },

  10: {
    titre: "Les écritures comptables types",
    description: "Écritures CGNC des investissements, cessions, amortissements, provisions, emprunts, capital et dividendes, et leur effet sur la CAF, le FR et la trésorerie.",
    resume: md`
## L'essentiel — Écritures types et incidences

- Lecture par classe : classes 1 et 2 → **FRF** ; classes 3 et 4 → **BFG** ; classe 5 → **trésorerie** ; classes 6 et 7 → **résultat** (et CAF si l'élément est monétaire).
- **Acquisition** d'immobilisation (D 23.. et 34551 / C 5141) : FRF −, TVA récupérable en BFG, TN −.
- **Cession** (D 5141 / C 7513, puis D 28.. et 6513 / C 23..) : plus-value dans le résultat, **CAF inchangée**, FRF et TN + prix de cession.
- **Dotation aux amortissements** (D 6193 / C 28..) : résultat −, CAF, FRF et TN inchangés.
- **Provision sur clients** (D 6196 / C 3942) : résultat −, CAF − (convention CGNC), FRF − et BFG −, TN inchangée.
- **Emprunt** (D 5141 / C 1481) : FRF + et TN + ; **remboursement** : l'inverse ; **intérêts** (D 6311) : résultat, CAF, FRF et TN −.
- **Capital en numéraire** (D 3461 / C 1111 puis D 5141 / C 3461) : FRF + et TN + ; **incorporation de réserves** : aucun effet.
- **Affectation** (D 1191 / C 1140, 1152, 4465, 1161) : les dividendes deviennent une dette ; réserve légale 5 % jusqu'au dixième du capital (loi 17-95).
- **Escompte** : crédit d'escompte (5520) en trésorerie passif selon le CGNC ; si l'effet est sorti des créances, réintégrer les EENE.
- **Crédit-bail** (D 6132) : bien et dette hors bilan, endettement sous-estimé.
- Contrôle permanent : **ΔTN = ΔFRF − ΔBFG**.
- **Devises** : perte latente en 3701 ou 3702, avec provision (6393 / 4506) ; gain latent en 4701 ou 4702, sans effet sur le résultat.
- **Reprises** : sur client, résultat et CAF + ; sur provision durable, résultat + mais CAF et FRF inchangés.
- **Méthode** : écrire, repérer les classes, reporter le résultat, décider pour la CAF, contrôler ΔTN = ΔFRF − ΔBFG.
`,
    exercices: md`
### Exercice 2 — Vrai ou faux ? Justifiez.

1. Une dotation aux amortissements diminue la trésorerie.
2. Une augmentation de capital par incorporation de réserves améliore le fonds de roulement.
3. La cession d'une machine avec une moins-value diminue la CAF.
4. Le paiement d'un fournisseur diminue à la fois le BFG et la trésorerie.
5. Une provision pour dépréciation des stocks diminue la CAF selon le CGNC.
6. L'obtention d'un crédit de trésorerie à trois mois augmente le FRF.

<details><summary>Voir le corrigé</summary>

1. **Faux** : c'est une charge calculée, sans sortie d'argent (elle réduit même l'impôt futur).
2. **Faux** : simple transfert entre deux comptes de capitaux propres (D 1152 / C 1111), le financement permanent ne change pas.
3. **Faux** : la CAF neutralise le produit de cession et la VNA ; la moins-value n'a pas d'effet sur la CAF (la ressource de cession apparaît dans le tableau de financement).
4. **Faux** : la trésorerie diminue, mais le BFG **augmente**, car une dette du passif circulant disparaît (BFG = actif circulant − passif circulant). Le FRF ne change pas : $\Delta TN = 0 - \Delta BFG < 0$.
5. **Vrai** : les dotations relatives à l'actif circulant ne sont pas rajoutées au résultat dans la CAF du CGNC.
6. **Faux** : un crédit de trésorerie est une **trésorerie passif** ; il améliore la trésorerie actif mais laisse la trésorerie nette et le FRF inchangés.

</details>

### Exercice 3 — Affecter un bénéfice

La SA « Doukkala Lait » (capital de 1 000 000 DH, 10 000 actions de 100 DH) dispose d'une réserve légale de 92 000 DH et d'un report à nouveau **débiteur** de 20 000 DH. Le résultat net de N s'élève à 180 000 DH. Les statuts prévoient : dotation à la réserve légale, premier dividende de 6 % du capital, réserve facultative de 30 000 DH, superdividende arrondi au dirham inférieur par action, solde en report à nouveau.

1. Calculez la dotation à la réserve légale et le bénéfice distribuable.
2. Présentez le tableau d'affectation et le dividende par action.
3. Passez l'écriture d'affectation et indiquez son effet sur le FRF.

<details><summary>Voir le corrigé</summary>

**1)** Base de la réserve légale : $180\,000 - 20\,000 = 160\,000$ ; $5\,\% \times 160\,000 = 8\,000$ DH. Plafond : $10\,\% \times 1\,000\,000 = 100\,000$ DH ; la réserve atteint exactement $92\,000 + 8\,000 = 100\,000$ DH : dotation de **8 000 DH**.

Bénéfice distribuable : $180\,000 - 20\,000 - 8\,000 = \mathbf{152\,000\ DH}$.

**2)**

| Affectation | Montant (DH) |
|---|---:|
| Apurement du report à nouveau débiteur | 20 000 |
| Réserve légale | 8 000 |
| Premier dividende : $6\,\% \times 1\,000\,000$ | 60 000 |
| Réserve facultative | 30 000 |
| Superdividende : reste $152\,000 - 60\,000 - 30\,000 = 62\,000$, soit 6,20 DH arrondi à **6 DH** × 10 000 | 60 000 |
| Report à nouveau (créditeur) | 2 000 |
| **Total** | **180 000** |

Dividende par action : $6 + 6 = \mathbf{12\ DH}$ (total 120 000 DH).

**3)**

| Compte | Libellé | Débit | Crédit |
|---|---|---:|---:|
| 1191 | Résultat net de l'exercice | 180 000 | |
| 1169 | Report à nouveau (solde débiteur) | | 20 000 |
| 1140 | Réserve légale | | 8 000 |
| 1152 | Réserves facultatives | | 30 000 |
| 4465 | Associés, dividendes à payer | | 120 000 |
| 1161 | Report à nouveau (solde créditeur) | | 2 000 |

Effet : les 120 000 DH de dividendes quittent les capitaux propres pour devenir une dette à court terme : **FRF − 120 000**, BFG − 120 000, trésorerie inchangée jusqu'au paiement.

</details>

### Exercice 4 — Agadir Primeurs : une créance en euros à la clôture

La société « Agadir Primeurs » a livré des tomates à deux clients étrangers. Au 31 décembre N, elle a :
- une créance de 40 000 € sur un client français, facturée quand l'euro valait 10,90 DH ;
- une dette de 15 000 € envers un fournisseur espagnol d'emballages, enregistrée à 10,50 DH.

Au 31 décembre N, l'euro vaut 10,70 DH. Le client français paie en février N+1, à 10,75 DH.

1. Calculez l'écart de conversion sur chaque opération. S'agit-il de pertes ou de gains latents ?
2. Passez les écritures de clôture.
3. Donnez l'effet de ces écritures sur le résultat, la CAF, le FRF, le BFG et la trésorerie.
4. Calculez la perte de change réelle de février N+1. Que devient la provision ?

<details><summary>Voir le corrigé</summary>

**1) Les écarts**
- Créance : $40\,000 \times (10{,}70 - 10{,}90) = -8\,000$ DH. L'entreprise recevra moins : **perte latente**.
- Dette : $15\,000 \times (10{,}70 - 10{,}50) = +3\,000$ DH. L'entreprise paiera plus : **perte latente** aussi.

Une hausse de l'euro fait perdre sur une dette et gagner sur une créance ; ici, le cours a baissé depuis la vente, mais monté depuis l'achat.

**2) Les écritures** (en DH)

| Débit | Crédit | Montant |
|---|---|---:|
| 3701 Diminution des créances circulantes | 3421 Clients | 8 000 |
| 3702 Augmentation des dettes circulantes | 4411 Fournisseurs | 3 000 |
| 6393 Dotations aux provisions pour risques et charges financiers | 4506 Provisions pour pertes de change | 11 000 |

**3) Les effets.** Les deux premières écritures ne changent aucun indicateur. La provision diminue le **résultat** de 11 000. Elle appartient au passif circulant : la **CAF** baisse aussi de 11 000 (convention du CGNC), le **FRF** baisse de 11 000 et le **BFG** baisse de 11 000. La **trésorerie** ne bouge pas : $-11\,000 - (-11\,000) = 0$ ✔.

**4) Le dénouement.** Le client paie $40\,000 \times 10{,}75 = 430\,000$ DH pour une créance d'origine de $40\,000 \times 10{,}90 = 436\,000$ DH. Perte réelle : **6 000 DH** (compte 6331). Au début de N+1, l'écart de conversion est annulé pour remettre la créance à sa valeur d'origine. La provision de 8 000 sur cette créance n'a plus d'objet : elle est reprise (compte 7393). L'exercice N+1 enregistre donc un produit de 8 000 et une perte de 6 000.

</details>

### Exercice 5 — Oued Zem Outillage : compléter le tableau des effets

Pour chaque opération de « Oued Zem Outillage » (en milliers de DH, impôt négligé), donnez l'écriture puis l'effet sur le résultat, la CAF, le FRF, le BFG et la trésorerie :

1. vente à crédit de marchandises pour 80 HT, qui avaient coûté 50 (TVA négligée) ;
2. encaissement de 60 d'un client ;
3. charge à payer : facture d'électricité de 9 non reçue à la clôture ;
4. assurance de 24 payée le 1er octobre pour un an : régularisation au 31 décembre ;
5. reprise d'une provision durable pour litige de 15, devenue sans objet ;
6. remboursement anticipé de 200 d'un emprunt à long terme.

<details><summary>Voir le corrigé</summary>

| N° | Écriture | Résultat | CAF | FRF | BFG | TN |
|:--:|---|---:|---:|---:|---:|---:|
| 1 | D 3421 / C 7111 (80) ; D 6114 / C 3111 (50) | + 30 | + 30 | + 30 | + 30 | 0 |
| 2 | D 5141 / C 3421 | 0 | 0 | 0 | − 60 | + 60 |
| 3 | D 6125 / C 4417 | − 9 | − 9 | − 9 | − 9 | 0 |
| 4 | D 3491 / C 6134 (18) | + 18 | + 18 | + 18 | + 18 | 0 |
| 5 | D 1511 / C 7195 | + 15 | 0 | 0 | 0 | 0 |
| 6 | D 1481 / C 5141 | 0 | 0 | − 200 | 0 | − 200 |

**Explications**
- **Opération 1.** Le client doit 80, le stock perd 50 : l'actif circulant augmente de 30, exactement comme le résultat.
- **Opération 4.** Au 31 décembre, neuf mois sur douze concernent l'année suivante : $24 \times 9 / 12 = 18$.
- **Opération 5.** La provision disparaît des ressources durables et le résultat augmente du même montant : le financement permanent ne change pas.
- **Opération 6.** Rembourser une dette longue détruit du fonds de roulement. C'est utile seulement si la trésorerie est abondante.

Contrôle sur chaque ligne : $\Delta TN = \Delta FRF - \Delta BFG$. Pour l'opération 2 : $0 - (-60) = +60$ ✔.

</details>

### Exercice 6 — Les derniers jours de décembre (niveau examen)

Le 28 décembre, la SA « Khemisset Agro » prévoit de clôturer avec les chiffres suivants (en milliers de DH) : financement permanent 9 000 ; actif immobilisé 7 800 ; actif circulant hors trésorerie 5 400 ; passif circulant hors trésorerie 3 600 ; trésorerie actif 200 ; trésorerie passif 800. Le directeur financier veut présenter un meilleur bilan à sa banque. Il hésite entre quatre opérations :

- **A** : escompter 500 d'effets à recevoir et les sortir du bilan (agios négligés) ;
- **B** : vendre un terrain 600, alors que sa valeur nette est de 350 ;
- **C** : retarder jusqu'en janvier le paiement de 300 aux fournisseurs, prévu le 30 décembre et déjà déduit des chiffres ci-dessus ;
- **D** : augmenter le capital de 700 par incorporation de réserves.

1. Calculez le FRF, le BFG et la trésorerie nette prévus.
2. Donnez l'effet de chaque opération sur ces trois grandeurs.
3. Calculez la situation si le directeur choisit A, B et C ensemble.
4. Pour chaque opération, dites si l'amélioration est **réelle** ou **apparente**, et comment un bon analyste la repère.

<details><summary>Voir le corrigé</summary>

**1) Situation prévue.** FRF : $9\,000 - 7\,800 = 1\,200$ ; BFG : $5\,400 - 3\,600 = 1\,800$ ; TN : $200 - 800 = \mathbf{-600} = 1\,200 - 1\,800$ ✔.

**2) Les effets**

| Opération | FRF | BFG | TN |
|---|---:|---:|---:|
| A. Escompte sorti du bilan | 0 | − 500 | + 500 |
| B. Vente du terrain | + 600 | 0 | + 600 |
| C. Paiement retardé | 0 | − 300 | + 300 |
| D. Incorporation de réserves | 0 | 0 | 0 |

Pour B : l'actif immobilisé perd 350 et le résultat gagne $600 - 350 = 250$ ; le FRF augmente donc de 600, le prix de vente.

**3) A, B et C ensemble.** FRF : $1\,200 + 600 = 1\,800$ ; BFG : $1\,800 - 500 - 300 = 1\,000$ ; TN : $1\,800 - 1\,000 = \mathbf{+\,800}$. En trois jours, la trésorerie affichée passe de − 600 à + 800.

**4) Réel ou apparent ?**

| Opération | Verdict | Comment la repérer |
|---|---|---|
| A | **Apparent** : la banque a avancé l'argent, le risque demeure | L'ETIC signale les effets escomptés non échus : on les réintègre et la trésorerie revient à son niveau |
| B | **Réel**, mais ne se répète pas | Produit de cession dans le résultat non courant ; l'entreprise a-t-elle besoin de ce terrain ? |
| C | **Apparent** et risqué : la dette sera payée en janvier, avec une amende possible si le délai légal est dépassé | Délai fournisseurs anormalement long à la clôture |
| D | **Aucun effet** : simple transfert entre capitaux propres | Le total des capitaux propres n'a pas changé |

Après correction de A et de C, la trésorerie « vraie » est de $+800 - 500 - 300 = \mathbf{0}$ : seule la vente du terrain a vraiment amélioré la situation. Un bilan se lit donc toujours avec l'ETIC et avec les chiffres d'une date voisine.

</details>
`,
    qcm: [
      { q: "L'écriture d'acquisition d'un matériel payé par chèque est :", choix: ["D 2332 et 34551 / C 5141", "D 5141 / C 2332", "D 6193 / C 2833", "D 1481 / C 5141"], bonne: 0, explication: "L'immobilisation et la TVA récupérable au débit, la banque au crédit." },
      { q: "La VNA d'une immobilisation cédée est enregistrée au compte :", choix: ["7513", "2834", "6513", "3481"], bonne: 2, explication: "6513 : VNA des immobilisations corporelles cédées (charge non courante)." },
      { q: "Une dotation aux amortissements a pour effet :", choix: ["De diminuer la trésorerie", "De diminuer le résultat sans modifier la CAF ni le FRF", "D'augmenter le BFG", "De diminuer la CAF"], bonne: 1, explication: "Charge calculée : le financement permanent et l'actif immobilisé baissent du même montant." },
      { q: "L'obtention d'un emprunt à long terme :", choix: ["Est sans effet", "Augmente le BFG", "Diminue le FRF", "Augmente le FRF et la trésorerie"], bonne: 3, explication: "Les dettes de financement font partie du financement permanent." },
      { q: "Une augmentation de capital par incorporation de réserves :", choix: ["Augmente la trésorerie", "Augmente le FRF", "N'a aucun effet sur le FRF ni la trésorerie", "Diminue les capitaux propres"], bonne: 2, explication: "Simple reclassement à l'intérieur des capitaux propres." },
      { q: "Le compte des dividendes à payer aux associés est :", choix: ["1191", "4465", "1140", "3461"], bonne: 1, explication: "Associés, dividendes à payer : dette du passif circulant." },
      { q: "Selon la loi 17-95, la dotation à la réserve légale cesse d'être obligatoire lorsque la réserve atteint :", choix: ["10 % du capital", "5 % du capital", "20 % du capital", "50 % du capital"], bonne: 0, explication: "5 % du bénéfice chaque année, jusqu'au dixième du capital." },
      { q: "Les redevances de crédit-bail sont enregistrées :", choix: ["En immobilisations", "En capitaux propres", "En dettes de financement", "En charges (6132)"], bonne: 3, explication: "Le bien loué n'est pas inscrit à l'actif du locataire." },
      { q: "L'encaissement d'une créance client :", choix: ["Augmente le FRF", "Diminue le BFG et augmente la trésorerie", "Augmente le résultat", "Augmente la CAF"], bonne: 1, explication: "La créance (actif circulant) devient trésorerie." },
      { q: "Le paiement des intérêts d'un emprunt :", choix: ["Augmente le BFG", "N'affecte que la trésorerie", "Diminue le résultat, la CAF, le FRF et la trésorerie", "Diminue seulement les dettes de financement"], bonne: 2, explication: "C'est une charge décaissable : elle réduit le résultat et la trésorerie." },
      { q: "À la clôture, une créance en euros a perdu 5 000 DH de valeur. L'écart est inscrit au débit du compte :", choix: ["4701", "6331", "7331", "3701"], bonne: 3, explication: "3701 : diminution des créances circulantes (écart de conversion actif)." },
      { q: "Un gain de change latent :", choix: ["N'est pas inscrit dans le résultat", "Augmente le résultat courant", "Augmente la trésorerie", "Est provisionné au compte 6393"], bonne: 0, explication: "Principe de prudence : on ne compte que les pertes probables." },
      { q: "La reprise d'une provision durable devenue sans objet :", choix: ["Augmente la CAF", "Diminue le BFG", "Augmente le résultat sans modifier la CAF ni le FRF", "Augmente la trésorerie"], bonne: 2, explication: "C'est un produit calculé ; le financement permanent garde le même total." },
    ],
  },
};

export default chapitres;
