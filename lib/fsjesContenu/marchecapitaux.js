// Le Marché des Capitaux (S5, filière Techniques de banque et assurance) — compléments par chapitre : description SEO, résumé, exercices 2 et 3, QCM.
const md = String.raw;

const chapitres = {
  1: {
    titre: "Le système financier et le marché des capitaux",
    description: "Marché des capitaux au Maroc : finance directe et indirecte, compartiments, marché primaire et secondaire, rôle de BAM, de l'AMMC, de la Bourse et de Maroclear.",
    resume: md`
## L'essentiel — Le système financier et le marché des capitaux

- Le système financier transfère l'épargne des **agents à capacité** de financement vers les **agents à besoin** de financement.
- **Finance indirecte** : la banque collecte et prête en son nom, elle transforme montants, durées et risques. **Finance directe** : l'émetteur vend des titres aux épargnants.
- **Désintermédiation** : hausse de la part du marché ; taux d'intermédiation = crédits / financements externes totaux.
- Compartiments : **monétaire** (court terme), **obligataire** (moyen et long terme), **actions**, **dérivés**.
- **Marché primaire** : émission, l'émetteur reçoit les fonds ; **marché secondaire** : échanges entre investisseurs, il donne liquidité et prix.
- Acteurs marocains : **Bank Al-Maghrib** (loi 40-17), **AMMC** (loi 43-12), **Bourse de Casablanca** (loi 19-14), **Maroclear** (loi 35-96), sociétés de bourse, OPCVM, institutionnels.
- Bons du Trésor : primaire par **adjudication**, secondaire animé par les **IVT**.
- Fonctions du marché : financer, rendre liquide, fixer des prix, répartir les risques, discipliner les émetteurs.
- Choix crédit ou marché : comparer le **coût actuariel net de frais**, les contraintes d'information et la flexibilité.
`,
    exercices: md`
### Exercice 2 — Qui fait quoi ?

Associez chaque opération à l'acteur compétent : a) viser le prospectus d'une introduction en bourse ; b) injecter des liquidités dans les banques par une avance à 7 jours ; c) exécuter l'ordre d'achat de 200 actions d'un client ; d) enregistrer le transfert des titres du vendeur à l'acheteur ; e) calculer et diffuser l'indice MASI ; f) organiser l'adjudication hebdomadaire des bons du Trésor.

<details><summary>Voir le corrigé</summary>

a) **AMMC** ; b) **Bank Al-Maghrib** ; c) une **société de bourse** (le client passe l'ordre par sa banque, qui le transmet) ; d) **Maroclear** et les teneurs de comptes ; e) la **Bourse de Casablanca** ; f) la **Direction du Trésor et des Finances Extérieures** (ministère de l'Économie et des Finances). Chaque fonction est séparée des autres : l'entreprise de marché n'exécute pas les ordres et le régulateur n'opère pas.

</details>

### Exercice 3 — Taux d'intermédiation

Au cours d'une année, les entreprises non financières d'un pays ont obtenu 120 milliards de DH de nouveaux crédits bancaires, ont émis 30 milliards d'obligations, 10 milliards d'actions et 15 milliards de titres de créances négociables (billets de trésorerie).

1. Calculez le taux d'intermédiation.
2. L'année suivante, les crédits restent à 120 milliards mais les émissions de titres atteignent 80 milliards. Calculez le nouveau taux et commentez.

<details><summary>Voir le corrigé</summary>

1) Financements externes : 120 + 30 + 10 + 15 = 175 milliards. Taux d'intermédiation = 120 / 175 = **68,6 %**.

2) Nouveau total : 120 + 80 = 200 milliards ; taux = 120 / 200 = **60 %**. Le taux recule de 8,6 points : il y a **désintermédiation** relative, sans baisse du crédit en valeur absolue. Les banques n'ont pas perdu d'activité ; elles ont pu gagner des commissions de placement sur les titres émis.

</details>
`,
    qcm: [
      { q: "Les ménages sont en général des agents :", choix: ["À capacité de financement", "À besoin de financement", "Sans rôle financier", "Émetteurs d'obligations"], bonne: 0, explication: "Ils épargnent plus qu'ils n'investissent." },
      { q: "Dans la finance indirecte, le risque de défaut de l'emprunteur est porté par :", choix: ["La banque prêteuse", "L'épargnant déposant", "L'AMMC", "Maroclear"], bonne: 0, explication: "La banque prête en son nom propre." },
      { q: "Le marché primaire est celui où :", choix: ["Les titres nouvellement émis sont vendus", "Les titres anciens changent de mains", "Seules les actions sont échangées", "La banque centrale fixe ses taux"], bonne: 0, explication: "L'émetteur y reçoit les fonds." },
      { q: "Le régulateur du marché des capitaux au Maroc est :", choix: ["L'AMMC", "Bank Al-Maghrib", "Maroclear", "L'ACAPS"], bonne: 0, explication: "Loi 43-12, il a remplacé le CDVM." },
      { q: "Maroclear est :", choix: ["Le dépositaire central des titres", "Une société de bourse", "Une SICAV", "Une agence de notation"], bonne: 0, explication: "Il tient les comptes de titres dématérialisés." },
      { q: "La loi 19-14 concerne :", choix: ["La Bourse des valeurs", "Le statut de la banque centrale", "Les assurances", "Le crédit à la consommation"], bonne: 0, explication: "Elle organise la Bourse et les sociétés de bourse." },
      { q: "Le marché secondaire est utile à l'émetteur parce qu'il :", choix: ["Donne de la liquidité aux titres et facilite les émissions", "Lui verse le prix des titres revendus", "Fixe ses dividendes", "Remplace l'assemblée générale"], bonne: 0, explication: "L'émetteur ne reçoit rien, mais ses titres se placent mieux." },
      { q: "Les bons du Trésor sont émis au Maroc par :", choix: ["Adjudication", "Introduction en bourse", "Placement privé uniquement", "Tirage au sort"], bonne: 0, explication: "Adjudications organisées par la Direction du Trésor." },
      { q: "La désintermédiation désigne :", choix: ["La hausse de la part des financements de marché", "La disparition des banques", "La baisse des taux directeurs", "La nationalisation des banques"], bonne: 0, explication: "Le taux d'intermédiation recule." },
      { q: "Le coût d'un emprunt obligataire doit intégrer :", choix: ["Les frais d'émission", "Le dividende versé", "La TVA sur les coupons", "Le cours de l'action"], bonne: 0, explication: "Ils réduisent le montant net encaissé." },
    ],
  },
  2: {
    titre: "Le marché monétaire et les titres de créances négociables",
    description: "Marché monétaire marocain : interbancaire et TMP, interventions de BAM, adjudication des bons du Trésor, CD, BSF, billets de trésorerie et calculs en base 360.",
    resume: md`
## L'essentiel — Marché monétaire et TCN

- Marché monétaire : capitaux à **court terme** ; segments interbancaire, pensions, titres (bons du Trésor courts, TCN).
- **TMP** : taux moyen pondéré de l'interbancaire au jour le jour ; BAM le maintient près du **taux directeur**.
- Instruments de BAM : avances à 7 jours sur appel d'offres (principal), pensions et prêts garantis, facilités permanentes (corridor), réserve obligatoire.
- Bons du Trésor : **adjudication** ; maturités 13, 26, 52 semaines puis 2 à 30 ans ; soumission par les **IVT**.
- TCN (loi 35-94) : **CD** (banques, 10 jours à 7 ans), **BSF** (sociétés de financement, 2 à 7 ans), **billets de trésorerie** (entreprises, 10 jours à 1 an).
- Base **exact/360** ; intérêt postcompté : $I = C \, t \, j/360$.
- Précompté : on reçoit $N(1 - t_p \, j/360)$ ; taux postcompté équivalent $t = t_p / (1 - t_p \, j/360)$, toujours supérieur.
- Prix d'un titre : $P = N / (1 + t \, j/360)$ ; hausse des taux, baisse des prix.
- Rendement d'un achat-revente : $(P_1 - P_0)/P_0 \times 360/d$.
`,
    exercices: md`
### Exercice 2 — Calcul du TMP

Une journée, trois prêts au jour le jour sont conclus sur le marché interbancaire : 400 millions de DH à 2,28 %, 250 millions à 2,32 % et 350 millions à 2,25 %. Le taux directeur est de 2,25 %.

1. Calculez le taux moyen pondéré de la journée.
2. Comment Bank Al-Maghrib pourrait-elle réagir si l'écart persistait et s'élargissait ?

<details><summary>Voir le corrigé</summary>

1) TMP = (400 × 2,28 + 250 × 2,32 + 350 × 2,25) / 1 000 = (912 + 580 + 787,5) / 1 000 = **2,2795 %**, soit environ 2,28 %.

2) Un TMP au-dessus du taux directeur signale un **manque de liquidité**. Bank Al-Maghrib peut **augmenter le montant** de ses avances à 7 jours ou proposer des pensions plus longues, afin de ramener le TMP vers 2,25 %. Elle ne change pas pour autant son taux directeur, qui relève de la décision de politique monétaire.

</details>

### Exercice 3 — Une adjudication de bons à 52 semaines

Le Trésor veut lever 1 500 millions de DH en bons à 52 semaines (364 jours). Offres reçues : 400 millions à 2,60 % ; 500 millions à 2,62 % ; 700 millions à 2,65 % ; 300 millions à 2,70 %.

1. Quelles offres sont retenues ? Quel est le taux limite et le taux de service des offres à ce taux ?
2. Calculez le taux moyen pondéré de l'adjudication.
3. Calculez le prix d'un bon de 100 000 DH acheté à 2,70 % (marché secondaire, 364 jours restants).

<details><summary>Voir le corrigé</summary>

1) On retient les offres par taux croissant : 400 + 500 = 900 millions, il reste 600 millions à prendre sur les 700 proposés à 2,65 %. **Taux limite : 2,65 %** ; ces offres sont servies à 600 / 700 = **85,71 %**. L'offre à 2,70 % est rejetée.

2) (400 × 2,60 + 500 × 2,62 + 600 × 2,65) / 1 500 = (1 040 + 1 310 + 1 590) / 1 500 = **2,6267 %**.

3) $P = 100\,000 / (1 + 0{,}027 \times 364/360)$ = **97 342,55 DH**.

</details>
`,
    qcm: [
      { q: "Le marché interbancaire est réservé :", choix: ["Aux établissements de crédit", "Aux particuliers", "Aux sociétés cotées", "Aux assurances uniquement"], bonne: 0, explication: "Les banques y échangent leurs liquidités." },
      { q: "Le TMP publié par Bank Al-Maghrib est :", choix: ["Le taux moyen pondéré de l'interbancaire au jour le jour", "Le taux directeur", "Le taux des crédits immobiliers", "Le taux de la réserve obligatoire"], bonne: 0, explication: "Il est constaté sur le marché." },
      { q: "L'instrument principal d'injection de liquidité de BAM est :", choix: ["L'avance à 7 jours sur appel d'offres", "L'émission de billets de trésorerie", "La vente de bons du Trésor", "Le relèvement de la réserve obligatoire"], bonne: 0, explication: "Servie au taux directeur contre garanties." },
      { q: "Le système bancaire marocain est structurellement :", choix: ["En besoin de liquidité", "En excès permanent de liquidité", "Sans relation avec BAM", "Financé uniquement en devises"], bonne: 0, explication: "Notamment à cause de la forte circulation fiduciaire." },
      { q: "Le certificat de dépôt est émis par :", choix: ["Une banque", "Une entreprise industrielle", "Le Trésor", "Une compagnie d'assurance"], bonne: 0, explication: "Le billet de trésorerie est émis par les entreprises." },
      { q: "Les TCN au Maroc sont régis par :", choix: ["La loi 35-94", "La loi 17-99", "La loi 31-08", "La loi 65-99"], bonne: 0, explication: "Loi relative aux titres de créances négociables." },
      { q: "Un taux précompté de 3 % sur 120 jours correspond à un taux postcompté :", choix: ["Supérieur à 3 %", "Égal à 3 %", "Inférieur à 3 %", "Nul"], bonne: 0, explication: "On prête un montant inférieur au nominal." },
      { q: "Si le taux de marché monte, le prix d'un bon du Trésor déjà émis :", choix: ["Baisse", "Monte", "Reste égal au nominal", "Devient négatif"], bonne: 0, explication: "Prix et taux varient en sens inverse." },
      { q: "Dans une adjudication, le taux limite est :", choix: ["Le taux le plus élevé retenu par le Trésor", "Le taux le plus bas proposé", "Le taux directeur", "Le taux moyen du marché obligataire"], bonne: 0, explication: "Les offres au-delà sont rejetées." },
      { q: "La base de calcul du marché monétaire marocain pour moins d'un an est :", choix: ["Jours exacts sur 360", "Mois de 30 jours sur 365", "Jours ouvrés sur 252", "Années entières"], bonne: 0, explication: "Base exact/360." },
    ],
  },
  3: {
    titre: "Le marché obligataire : prix, taux et risque de taux",
    description: "Obligations au Maroc : prix au taux de marché, coupon couru, courbe des taux, duration, sensibilité et convexité : exercices corrigés sur bons du Trésor.",
    resume: md`
## L'essentiel — Prix, taux et risque de taux

- Obligation : titre de créance donnant droit à des **coupons** et au **remboursement** ; marché marocain dominé par les bons du Trésor.
- Types : taux fixe, révisable, zéro coupon, subordonnée, convertible ; sukuk souverains depuis 2018.
- Prix = valeur actuelle des flux au **taux de marché** $y$ : $P = Nc \, \frac{1-(1+y)^{-n}}{y} + N(1+y)^{-n}$.
- $y = c$ : au pair ; $y < c$ : au-dessus ; $y > c$ : en dessous.
- Cotation **pied de coupon** ; coupon couru $= N c \times$ jours / 365 ; prix plein = prix + coupon couru.
- Courbe des taux croissante, plate ou inversée ; théories des anticipations, de la prime de liquidité, de la segmentation ; spread de crédit pour les émetteurs privés.
- **Duration** = moyenne des dates pondérées par les flux actualisés ; zéro coupon : duration = maturité.
- **Sensibilité** $S = D/(1+y)$ ; $\Delta P / P \approx -S \, \Delta y$.
- **Convexité** : correction $+\frac{1}{2} C (\Delta y)^2$ ; l'approximation linéaire surestime la perte quand les taux montent.
`,
    exercices: md`
### Exercice 2 — Lecture d'une courbe des taux

Taux de référence des bons du Trésor : 13 semaines 2,30 % ; 52 semaines 2,40 % ; 2 ans 2,55 % ; 5 ans 2,85 % ; 10 ans 3,30 % ; 20 ans 3,90 %.

1. Quelle est la forme de la courbe ? Quelle explication en donne la théorie de la prime de liquidité ?
2. Une société de financement notée correctement veut émettre à 5 ans. Les investisseurs exigent un spread de 0,90 point. À quel taux émettra-t-elle ?
3. Que traduirait un passage du taux 13 semaines à 3,20 %, les taux longs restant inchangés ?

<details><summary>Voir le corrigé</summary>

1) Courbe **croissante** (normale) : les taux augmentent avec la maturité. Selon la théorie de la **prime de liquidité**, les prêteurs exigent une rémunération supplémentaire pour immobiliser leurs fonds plus longtemps et supporter un risque de taux plus fort.

2) 2,85 % + 0,90 % = **3,75 %**.

3) La courbe deviendrait **plate puis inversée** sur sa partie courte (3,20 % à 13 semaines contre 2,40 % à 52 semaines et 2,85 % à 5 ans) : tension sur la liquidité à court terme ou anticipation d'une baisse future des taux.

</details>

### Exercice 3 — Comparer deux obligations

Deux obligations de nominal 100 000 DH, taux de marché 3 % : A, zéro coupon à 5 ans ; B, coupon 3 % in fine à 5 ans (cotée au pair). La duration de B est de 4,7171 ans.

1. Calculez le prix de A et sa duration.
2. Calculez les sensibilités de A et B.
3. Les taux baissent de 1 point. Estimez le gain en pourcentage sur chaque titre. Lequel préfère un investisseur qui anticipe cette baisse ?

<details><summary>Voir le corrigé</summary>

1) $P_A = 100\,000 / 1{,}03^5$ = **86 260,88 DH** ; duration = **5 ans**.

2) $S_A = 5 / 1{,}03$ = **4,8544** ; $S_B = 4{,}7171 / 1{,}03$ = **4,5797**.

3) Gains estimés : A ≈ + 4,85 % ; B ≈ + 4,58 %. L'investisseur qui anticipe une **baisse des taux** choisit le titre le plus sensible, **A** (plus longue duration). S'il anticipait une hausse, il raccourcirait au contraire la duration de son portefeuille.

</details>
`,
    qcm: [
      { q: "Quand le taux de marché est inférieur au coupon, l'obligation cote :", choix: ["Au-dessus du pair", "Au pair", "En dessous du pair", "À zéro"], bonne: 0, explication: "Son coupon est plus généreux que le marché." },
      { q: "Le prix d'une obligation se calcule en actualisant ses flux au :", choix: ["Taux de marché de la maturité restante", "Taux du coupon", "Taux directeur", "Taux d'inflation"], bonne: 0, explication: "C'est le taux actuariel exigé par les investisseurs." },
      { q: "La duration d'une obligation zéro coupon est :", choix: ["Égale à sa maturité", "Nulle", "Inférieure à sa maturité", "Égale à 1 an"], bonne: 0, explication: "Un seul flux, à l'échéance." },
      { q: "La sensibilité se calcule comme :", choix: ["Duration divisée par 1 plus le taux", "Duration multipliée par le taux", "Coupon divisé par le prix", "Maturité moins duration"], bonne: 0, explication: "C'est la duration modifiée." },
      { q: "Une obligation de sensibilité 4 perd environ, si les taux montent de 1 point :", choix: ["4 % de sa valeur", "1 %", "0,4 %", "40 %"], bonne: 0, explication: "Variation relative environ égale à moins S fois delta y." },
      { q: "Le coupon couru est payé :", choix: ["Par l'acheteur au vendeur en plus du prix pied de coupon", "Par l'émetteur au vendeur", "Par le vendeur à l'acheteur", "Par Maroclear"], bonne: 0, explication: "Le vendeur a détenu le titre une partie de la période." },
      { q: "Une courbe des taux inversée signifie que :", choix: ["Les taux courts dépassent les taux longs", "Les taux longs dépassent les taux courts", "Tous les taux sont nuls", "La banque centrale a disparu"], bonne: 0, explication: "Elle traduit souvent une anticipation de baisse des taux." },
      { q: "Le spread d'un émetteur privé rémunère principalement :", choix: ["Son risque de crédit et de liquidité", "L'inflation", "Les frais de Maroclear", "Le coupon couru"], bonne: 0, explication: "Prime au-dessus du taux de l'État." },
      { q: "À duration égale, l'investisseur préfère l'obligation :", choix: ["La plus convexe", "La moins convexe", "Au coupon le plus faible", "Sans coupon couru"], bonne: 0, explication: "Elle perd moins en hausse de taux et gagne plus en baisse." },
      { q: "Les obligations subordonnées des banques sont intéressantes pour elles car elles :", choix: ["Comptent dans leurs fonds propres réglementaires", "Ne paient aucun intérêt", "Sont garanties par l'État", "Ne sont jamais remboursées"], bonne: 0, explication: "Elles sont remboursées après les autres créanciers." },
    ],
  },
  4: {
    titre: "Le marché des actions et la Bourse de Casablanca",
    description: "Bourse de Casablanca : ordres, cotation en continu et fixing, indices MASI et MASI 20, capitalisation flottante, évaluation d'une action par Gordon et le PER.",
    resume: md`
## L'essentiel — Le marché des actions

- **Action** : titre de propriété sans échéance ; droits pécuniaires, politiques et d'information.
- **Bourse de Casablanca** (loi 19-14) : marché principal, marché alternatif pour les PME, compartiments obligations, fonds et droits ; exécution par les **sociétés de bourse**, livraison par **Maroclear**.
- Repères : capitalisation record d'environ 1 040 milliards de DH fin 2025 ; MASI + 27,57 % en 2025 ; marché à terme ouvert le 6 avril 2026.
- Ordres : **à cours limité** (prix garanti, exécution non garantie), **au prix du marché** (exécution garantie), **à déclenchement**.
- Carnet d'ordres : priorité prix puis temps ; **continu** pour les valeurs liquides, **fixing** sinon.
- Fixing : cours qui **maximise** min(demande cumulée, offre cumulée).
- Indices pondérés par la **capitalisation flottante** : MASI, MASI 20, MASI Mid and Small Cap, sectoriels.
- Rentabilité : $(P_1 - P_0 + D)/P_0$ ; Gordon : $P_0 = D_1/(k-g)$, avec $g < k$.
- **PER** = cours / BPA ; rendement du dividende = D / cours ; price to book = cours / capitaux propres par action.
`,
    exercices: md`
### Exercice 2 — Calculer un indice pondéré par le flottant

Un indice comprend trois valeurs. La veille, sa capitalisation flottante était de 3 400 millions de DH et l'indice valait 12 000 points. Aujourd'hui :

| Valeur | Nombre d'actions | Cours (DH) | Flottant |
|---|---|---|---|
| A | 10 000 000 | 300 | 40 % |
| B | 20 000 000 | 150 | 50 % |
| C | 5 000 000 | 800 | 20 % |

1. Calculez la capitalisation flottante de chaque valeur et le niveau de l'indice.
2. Quel est le poids de A dans l'indice ? Pourquoi C, qui a la plus forte capitalisation totale, pèse-t-elle le moins ?

<details><summary>Voir le corrigé</summary>

1) A : 10 000 000 × 300 × 40 % = **1 200 millions** ; B : 20 000 000 × 150 × 50 % = **1 500 millions** ; C : 5 000 000 × 800 × 20 % = **800 millions**. Total : 3 500 millions. Indice = 12 000 × 3 500 / 3 400 = **12 352,94 points** (+ 2,94 %).

2) Poids de A = 1 200 / 3 500 = **34,29 %**. C a la plus forte capitalisation totale (4 000 millions) mais seulement 20 % de flottant : l'indice ne retient que la part réellement négociable.

</details>

### Exercice 3 — Ce que le cours annonce

L'action de la banque Al Bina cote 500 DH. Le prochain dividende attendu est de 20 DH et les investisseurs exigent une rentabilité de 8 %. Le BPA attendu est de 31,25 DH ; le PER moyen du secteur bancaire est de 18.

1. Quel taux de croissance perpétuel des dividendes le cours suppose-t-il (Gordon) ?
2. Calculez le PER de Al Bina et comparez-le au secteur.
3. Quel cours obtiendrait-on si la croissance attendue n'était que de 3 % ?

<details><summary>Voir le corrigé</summary>

1) $g = k - D_1/P_0$ = 8 % − 20 / 500 = 8 % − 4 % = **4 %**.

2) PER = 500 / 31,25 = **16**, inférieur à la moyenne du secteur (18) : le marché valorise moins Al Bina que ses concurrentes, peut-être en raison d'une croissance ou d'une rentabilité jugées plus faibles. L'action peut aussi être sous-évaluée.

3) $P_0 = 20 / (0{,}08 - 0{,}03)$ = **400 DH** : une baisse d'un point de la croissance fait perdre 20 % à la valeur. Le modèle est très sensible à $k - g$.

</details>
`,
    qcm: [
      { q: "Une action donne droit :", choix: ["À une part des bénéfices distribués et au vote en assemblée", "À un intérêt fixe garanti", "Au remboursement à une date fixe", "À aucune information"], bonne: 0, explication: "Elle n'a ni échéance ni revenu garanti." },
      { q: "Au Maroc, l'exécution des ordres de bourse est réservée :", choix: ["Aux sociétés de bourse", "À Bank Al-Maghrib", "À l'AMMC", "Aux compagnies d'assurance"], bonne: 0, explication: "Loi 19-14." },
      { q: "Un ordre à cours limité :", choix: ["Garantit le prix mais pas l'exécution", "Garantit l'exécution mais pas le prix", "Est toujours exécuté en premier", "N'existe pas au Maroc"], bonne: 0, explication: "Il peut rester au carnet." },
      { q: "Le cours de fixing est le prix qui :", choix: ["Maximise la quantité échangée", "Est le plus élevé du carnet", "Est la moyenne des prix proposés", "Est fixé par l'AMMC"], bonne: 0, explication: "Minimum de l'offre et de la demande cumulées, maximisé." },
      { q: "L'indice MASI est pondéré par :", choix: ["La capitalisation flottante", "Le nombre d'actionnaires", "Le chiffre d'affaires", "Le dividende versé"], bonne: 0, explication: "Seule la part négociable compte." },
      { q: "Dans le modèle de Gordon, le dividende au numérateur est :", choix: ["Le prochain dividende attendu", "Le dernier dividende versé", "Le dividende moyen des cinq ans passés", "Le BPA"], bonne: 0, explication: "Le dividende de l'année 1." },
      { q: "Un PER de 15 signifie que :", choix: ["Le cours représente 15 fois le bénéfice par action", "Le dividende vaut 15 % du cours", "L'action a gagné 15 %", "La société a 15 ans"], bonne: 0, explication: "Cours divisé par BPA." },
      { q: "Une action achetée 200 DH, revendue 210 DH après un dividende de 6 DH, a rapporté :", choix: ["8 %", "5 %", "3 %", "10 %"], bonne: 0, explication: "Soit 16 divisé par 200." },
      { q: "Le MASI 20 regroupe :", choix: ["Les 20 valeurs les plus liquides parmi les grandes capitalisations flottantes", "Les 20 plus petites sociétés", "20 obligations du Trésor", "20 OPCVM"], bonne: 0, explication: "Il sert de support au contrat à terme." },
      { q: "Un flottant faible rend un titre :", choix: ["Moins liquide", "Plus liquide", "Sans risque", "Exonéré d'impôt"], bonne: 0, explication: "Peu de titres disponibles sur le marché." },
    ],
  },
  5: {
    titre: "Rentabilité, risque et choix de portefeuille",
    description: "Portefeuille de deux titres : rentabilité espérée, écart-type, covariance, diversification, variance minimale, Markowitz, MEDAF, bêta et ratio de Sharpe.",
    resume: md`
## L'essentiel — Rentabilité, risque et portefeuille

- Rentabilité espérée $E(R) = \sum p_i R_i$ ; risque = **écart-type** des rentabilités.
- Corrélation $\rho = \text{Cov}/(\sigma_A \sigma_B)$, entre − 1 et + 1.
- Portefeuille : $E(R_P) = w_A E_A + w_B E_B$ ; $\sigma_P^2 = w_A^2\sigma_A^2 + w_B^2\sigma_B^2 + 2 w_A w_B \rho \sigma_A \sigma_B$.
- **Diversification** : si $\rho < 1$, le risque du portefeuille est inférieur à la moyenne pondérée des risques.
- Variance minimale : $w_A^{*} = (\sigma_B^2 - \text{Cov})/(\sigma_A^2 + \sigma_B^2 - 2\text{Cov})$.
- **Frontière efficiente** (Markowitz, 1952) : rentabilité maximale pour chaque niveau de risque.
- Risque **spécifique** (diversifiable, non rémunéré) et **systématique** (de marché, rémunéré).
- **Bêta** $= \text{Cov}(R_i, R_M)/\sigma_M^2$ ; **MEDAF** : $E(R_i) = R_f + \beta_i [E(R_M) - R_f]$ ; titre au-dessus de la SML = sous-évalué.
- **Sharpe** $= (E(R_P) - R_f)/\sigma_P$ ; Treynor : même chose avec $\beta$.
`,
    exercices: md`
### Exercice 2 — Rentabilité et volatilité historiques

Les rentabilités annuelles d'une action ont été de 15 %, − 5 %, 10 % et 8 % sur quatre ans.

1. Calculez la rentabilité moyenne.
2. Calculez l'écart-type (division par n).
3. Une autre action a eu une rentabilité moyenne de 7 % avec un écart-type de 3 %. Laquelle préfère un investisseur averse au risque ?

<details><summary>Voir le corrigé</summary>

1) Moyenne = (15 − 5 + 10 + 8) / 4 = **7 %**.

2) Écarts : + 8, − 12, + 3, + 1 ; carrés : 64, 144, 9, 1 ; somme 218 ; variance = 218 / 4 = 54,5 (en %²) ; écart-type = **7,38 %**.

3) Même rentabilité moyenne (7 %), risque plus faible (3 % contre 7,38 %) : l'investisseur averse au risque préfère la **seconde** action.

</details>

### Exercice 3 — La droite de marché des titres

Taux sans risque 2,5 % ; rentabilité espérée du marché 9 %. Deux actions : Mines du Sud ($\beta$ = 1,3, rentabilité attendue par les analystes 10 %) et Lait de l'Atlas ($\beta$ = 0,7, rentabilité attendue 8 %).

1. Calculez la rentabilité exigée de chaque action selon le MEDAF.
2. Dites si chacune est sous-évaluée ou surévaluée.
3. Calculez le bêta et la rentabilité exigée d'un portefeuille investi à 60 % dans Mines du Sud et 40 % dans Lait de l'Atlas.

<details><summary>Voir le corrigé</summary>

1) Mines du Sud : 2,5 % + 1,3 × 6,5 % = **10,95 %**. Lait de l'Atlas : 2,5 % + 0,7 × 6,5 % = **7,05 %**.

2) Mines du Sud : 10 % attendus < 10,95 % exigés, sous la SML, **surévaluée**. Lait de l'Atlas : 8 % > 7,05 %, au-dessus de la SML, **sous-évaluée**.

3) $\beta_P$ = 0,6 × 1,3 + 0,4 × 0,7 = **1,06** ; rentabilité exigée : 2,5 % + 1,06 × 6,5 % = **9,39 %**.

</details>
`,
    qcm: [
      { q: "Le risque d'un titre est mesuré le plus souvent par :", choix: ["L'écart-type de ses rentabilités", "Son cours", "Son dividende", "Son nombre d'actions"], bonne: 0, explication: "La volatilité." },
      { q: "Le risque d'un portefeuille de deux titres est inférieur à la moyenne pondérée des risques quand :", choix: ["La corrélation est inférieure à 1", "La corrélation est égale à 1", "Les titres ont le même cours", "Le taux sans risque est nul"], bonne: 0, explication: "C'est l'effet de diversification." },
      { q: "Le risque que la diversification ne peut pas éliminer est :", choix: ["Le risque systématique", "Le risque spécifique", "Le risque de gestion d'une entreprise", "Le risque d'une grève locale"], bonne: 0, explication: "Il touche tout le marché." },
      { q: "Selon le MEDAF, le marché rémunère :", choix: ["Le risque systématique mesuré par le bêta", "Le risque total", "Le risque spécifique", "La taille de l'entreprise"], bonne: 0, explication: "Le risque spécifique est diversifiable." },
      { q: "Un titre de bêta 1,5 :", choix: ["Amplifie les variations du marché", "Varie à l'inverse du marché", "Ne dépend pas du marché", "Est sans risque"], bonne: 0, explication: "Il varie de 1,5 % pour 1 % du marché en moyenne." },
      { q: "Avec un taux sans risque de 3 %, une prime de marché de 6 % et un bêta de 1, la rentabilité exigée est :", choix: ["9 %", "6 %", "3 %", "18 %"], bonne: 0, explication: "3 % plus 1 fois 6 %." },
      { q: "Un titre situé au-dessus de la droite de marché des titres est :", choix: ["Sous-évalué", "Surévalué", "Sans risque", "Correctement évalué"], bonne: 0, explication: "Il rapporte plus que ce qu'exige son risque." },
      { q: "Le ratio de Sharpe rapporte la prime de rentabilité :", choix: ["À l'écart-type du portefeuille", "Au bêta", "Au cours", "Au nombre de titres"], bonne: 0, explication: "Treynor utilise le bêta." },
      { q: "La frontière efficiente est l'ensemble des portefeuilles qui :", choix: ["Maximisent la rentabilité pour un risque donné", "Ont un risque nul", "Contiennent un seul titre", "Ont un bêta égal à 1"], bonne: 0, explication: "Apport de Markowitz." },
      { q: "Le bêta d'un portefeuille est :", choix: ["La moyenne pondérée des bêtas des titres", "Le produit des bêtas", "Toujours égal à 1", "La somme des écarts-types"], bonne: 0, explication: "Pondérée par les poids investis." },
    ],
  },
  6: {
    titre: "Les OPCVM et la gestion collective",
    description: "OPCVM au Maroc : SICAV et FCP, société de gestion et dépositaire, catégories de fonds, valeur liquidative, droits d'entrée, performance, OPCI et titrisation.",
    resume: md`
## L'essentiel — OPCVM et gestion collective

- **OPCVM** : mutualise l'épargne, la confie à un gérant ; souscription et rachat à la **valeur liquidative** ; dahir portant loi 1-93-213.
- **SICAV** : société anonyme, l'épargnant est actionnaire ; **FCP** : copropriété sans personnalité morale, parts sans droit de vote.
- Intervenants : société de gestion (décide), **dépositaire** (conserve, contrôle), commissaire aux comptes, **AMMC** (agrément, visa, contrôle), réseaux bancaires.
- Catégories : monétaires, obligataires court terme, obligataires moyen et long terme, diversifiés, actions, contractuels ; capitalisation ou distribution.
- $VL$ = actif net / nombre de parts ; actif net = actifs en valeur de marché − dettes.
- Souscription à VL × (1 + droit d'entrée) ; rachat à VL × (1 − droit de sortie) ; frais de gestion **déjà déduits** de la VL.
- Performance du fonds : $(VL_1 - VL_0 + D)/VL_0$ ; rentabilité du porteur plus faible à cause des droits.
- Comparer au **benchmark**, à la catégorie, et au risque (Sharpe).
- Autres véhicules : **OPCI** (loi 70-14, immobilier), **FPCT** (loi 33-06, titrisation), **OPCC** (capital-investissement).
`,
    exercices: md`
### Exercice 2 — Comparer deux fonds

Sur un an : le fonds diversifié A passe d'une VL de 1 000 à 1 068 DH (capitalisation), avec une volatilité de 8 % ; le fonds obligataire B passe de 1 000 à 1 035 DH et a distribué un coupon de 15 DH, avec une volatilité de 3 %. Le taux sans risque est de 2,5 %.

1. Calculez la performance de chaque fonds.
2. Calculez leur ratio de Sharpe. Lequel a le mieux rémunéré le risque ?

<details><summary>Voir le corrigé</summary>

1) A : (1 068 − 1 000) / 1 000 = **6,8 %**. B : (1 035 − 1 000 + 15) / 1 000 = **5 %**.

2) Sharpe A = (6,8 − 2,5) / 8 = **0,54** ; Sharpe B = (5 − 2,5) / 3 = **0,83**. A a rapporté davantage, mais B a **mieux rémunéré chaque unité de risque**. Le choix dépend du profil du client : un épargnant prudent préférera B.

</details>

### Exercice 3 — Conseiller un client

Un client de 30 ans dispose de 200 000 DH. Il veut garder 30 000 DH disponibles à tout moment pour les imprévus, placer 70 000 DH pour l'achat d'une voiture dans 18 mois, et le reste pour sa retraite. Proposez une catégorie d'OPCVM pour chaque objectif et justifiez. Précisez s'il vaut mieux un fonds de capitalisation ou de distribution pour la retraite.

<details><summary>Voir le corrigé</summary>

- 30 000 DH de précaution : **OPCVM monétaire**, liquide et très peu risqué.
- 70 000 DH à 18 mois : **OPCVM obligataire court terme** (risque de taux limité sur cet horizon). Un fonds actions serait trop risqué : une baisse juste avant l'achat ne pourrait pas être attendue.
- 100 000 DH pour la retraite (horizon de plus de 25 ans) : **OPCVM actions** ou **diversifié**, dont les variations de court terme s'effacent sur longue période. Un fonds de **capitalisation** est préférable : les revenus sont réinvestis automatiquement et composent leurs intérêts.

</details>
`,
    qcm: [
      { q: "La valeur liquidative d'un OPCVM est égale :", choix: ["À l'actif net divisé par le nombre de parts", "Au nominal des parts", "Au cours de bourse moyen", "Aux souscriptions du jour"], bonne: 0, explication: "Actif net = actifs moins dettes." },
      { q: "Le porteur d'une SICAV est :", choix: ["Actionnaire avec droit de vote", "Copropriétaire sans droit de vote", "Créancier", "Dépositaire"], bonne: 0, explication: "Le FCP n'a pas de personnalité morale." },
      { q: "Le dépositaire d'un OPCVM :", choix: ["Conserve les actifs et contrôle la régularité des décisions", "Choisit les titres à acheter", "Fixe le taux directeur", "Vise le prospectus"], bonne: 0, explication: "Le visa relève de l'AMMC." },
      { q: "Les frais de gestion d'un OPCVM :", choix: ["Sont déjà déduits de la valeur liquidative publiée", "Sont payés à part chaque année par le porteur", "N'existent pas", "Sont versés à l'AMMC"], bonne: 0, explication: "Ils sont prélevés en continu sur l'actif." },
      { q: "Un droit d'entrée de 2 % sur une VL de 200 DH donne un prix de souscription de :", choix: ["204 DH", "196 DH", "200 DH", "202 DH"], bonne: 0, explication: "200 fois 1,02." },
      { q: "L'OPCVM le moins risqué est en principe :", choix: ["Le fonds monétaire", "Le fonds actions", "Le fonds diversifié", "Le fonds obligataire long terme"], bonne: 0, explication: "Titres courts, faible sensibilité." },
      { q: "Un OPCI investit principalement dans :", choix: ["L'immobilier locatif", "Les bons du Trésor", "Les devises", "Les matières premières"], bonne: 0, explication: "Loi 70-14." },
      { q: "La titrisation permet à une banque de :", choix: ["Céder des crédits à un fonds qui émet des titres", "Augmenter son capital", "Émettre des billets de banque", "Ouvrir des comptes en devises"], bonne: 0, explication: "Elle libère des fonds propres." },
      { q: "Les souscriptions et rachats se font à VL inconnue pour :", choix: ["Éviter qu'un porteur profite des cours déjà connus", "Simplifier les calculs", "Réduire les frais", "Respecter la fiscalité"], bonne: 0, explication: "Principe d'équité entre porteurs." },
      { q: "Un fonds de capitalisation :", choix: ["Réinvestit ses revenus dans la VL", "Distribue tous ses revenus", "Ne détient que des actions", "Est réservé aux banques"], bonne: 0, explication: "Les revenus restent dans le fonds." },
    ],
  },
  7: {
    titre: "Les produits dérivés : contrats à terme, options et swaps",
    description: "Produits dérivés : forwards et futures, chambre de compensation et appels de marge, future MASI 20 lancé en 2026, calls, puts, parité call-put et swaps de taux.",
    resume: md`
## L'essentiel — Les produits dérivés

- **Dérivé** : valeur liée à un sous-jacent ; engagements **fermes** (contrats à terme, swaps) ou **conditionnels** (options) ; gré à gré ou marché organisé.
- Usages : **couverture**, **spéculation** (effet de levier), **arbitrage**.
- Prix à terme théorique : $F = S(1 + r\,t)$ pour un actif sans revenu.
- **Chambre de compensation** : contrepartie unique ; dépôt de garantie et **appels de marge** quotidiens.
- Maroc : loi 42-12 ; marché à terme lancé le **6 avril 2026** avec le **future MASI 20** ; chambre de compensation CCP Maroc.
- **Call** : droit d'acheter, point mort $K$ + prime ; **put** : droit de vendre, point mort $K$ − prime ; perte de l'acheteur limitée à la prime.
- Prime = valeur intrinsèque + valeur temps ; elle croît avec la volatilité et la durée (Black et Scholes).
- **Parité call-put** : $C - P = S - K/(1 + r\,t)$.
- **Swap de taux** : échange fixe contre variable sur un notionnel non échangé ; emprunteur du fixe = protection contre la hausse des taux.
`,
    exercices: md`
### Exercice 2 — Les appels de marge d'un future sur indice

Pour l'exercice, on suppose un contrat à terme sur indice valant 10 DH par point, avec un dépôt de garantie de 3 000 DH par contrat. Un gérant achète 2 contrats à 1 500 points. Les cours de compensation des trois jours suivants sont 1 520, 1 490 et 1 470 points.

1. Calculez l'appel de marge (crédit ou débit) de chaque jour et le résultat cumulé.
2. Quel est le solde du compte de marge au troisième soir ? Que se passe-t-il si la chambre exige de garder au moins 4 500 DH ?

<details><summary>Voir le corrigé</summary>

1) Jour 1 : (1 520 − 1 500) × 10 × 2 = **+ 400 DH** ; jour 2 : (1 490 − 1 520) × 10 × 2 = **− 600 DH** ; jour 3 : (1 470 − 1 490) × 10 × 2 = **− 400 DH**. Cumul : **− 600 DH**, soit (1 470 − 1 500) × 10 × 2.

2) Dépôt initial : 2 × 3 000 = 6 000 DH ; solde : 6 000 − 600 = **5 400 DH**, au-dessus de 4 500 DH : pas d'appel complémentaire. Si le solde passait sous le seuil, le gérant devrait verser des fonds, faute de quoi sa position serait liquidée.

</details>

### Exercice 3 — Fixer le coût d'un crédit à taux variable

La société Sud Énergie emprunte 20 millions de DH sur 3 ans au taux des bons du Trésor à 52 semaines + 1,5 %. Elle conclut un swap de même notionnel : elle paie 2,9 % fixe et reçoit le taux des bons du Trésor à 52 semaines.

1. Calculez son coût total en année 1 si le taux des bons est de 2,4 %, puis en année 2 s'il est de 3,2 %.
2. Quel est le coût fixe obtenu ? Qu'aurait-elle gagné ou perdu sans swap ?

<details><summary>Voir le corrigé</summary>

1) Année 1 : crédit 2,4 + 1,5 = 3,9 % ; swap : paie 2,9 %, reçoit 2,4 %, net − 0,5 % ; coût total **4,4 %**, soit 880 000 DH. Année 2 : crédit 3,2 + 1,5 = 4,7 % ; swap : reçoit 3,2 %, paie 2,9 %, net + 0,3 % ; coût total **4,4 %**.

2) Le coût est fixé à 2,9 % + 1,5 % = **4,4 %** quelle que soit l'évolution des taux. Sans swap, elle aurait payé 3,9 % en année 1 (économie de 100 000 DH) mais 4,7 % en année 2 (surcoût de 60 000 DH) : le swap supprime l'incertitude, il ne garantit pas le coût le plus bas.

</details>
`,
    qcm: [
      { q: "Un contrat à terme est un engagement :", choix: ["Ferme pour les deux parties", "Conditionnel pour l'acheteur", "Sans date d'échéance", "Réservé aux banques centrales"], bonne: 0, explication: "Les deux parties doivent exécuter." },
      { q: "La chambre de compensation supprime principalement :", choix: ["Le risque de contrepartie", "Le risque de marché", "Le risque de change", "Les frais de courtage"], bonne: 0, explication: "Elle s'interpose entre acheteur et vendeur." },
      { q: "Le premier contrat du marché à terme marocain, lancé en 2026, porte sur :", choix: ["L'indice MASI 20", "Le dirham contre euro", "Le blé", "Les bons du Trésor à 10 ans"], bonne: 0, explication: "Future MASI 20, lancé le 6 avril 2026." },
      { q: "L'acheteur d'un call a :", choix: ["Le droit d'acheter le sous-jacent au prix d'exercice", "L'obligation d'acheter", "Le droit de vendre", "L'obligation de vendre"], bonne: 0, explication: "Le vendeur du call est obligé." },
      { q: "Le point mort d'un call de prix d'exercice 100 et de prime 5 est :", choix: ["105", "95", "100", "5"], bonne: 0, explication: "Prix d'exercice plus prime." },
      { q: "La perte maximale de l'acheteur d'une option est :", choix: ["La prime payée", "Illimitée", "Le prix d'exercice", "Nulle"], bonne: 0, explication: "Il n'exerce pas si c'est défavorable." },
      { q: "Un put de protection consiste à :", choix: ["Détenir l'action et acheter un put", "Vendre l'action et acheter un call", "Vendre un put sans détenir l'action", "Acheter deux calls"], bonne: 0, explication: "Il fixe un prix de vente minimum." },
      { q: "La prime d'une option augmente quand :", choix: ["La volatilité du sous-jacent augmente", "La durée restante diminue", "Le sous-jacent devient sans risque", "Le notionnel est échangé"], bonne: 0, explication: "Plus de chances de gain pour l'acheteur." },
      { q: "Dans un swap de taux, le notionnel :", choix: ["N'est pas échangé", "Est échangé au début et à la fin", "Est payé chaque année", "Est garanti par la banque centrale"], bonne: 0, explication: "Seul le différentiel d'intérêts est payé." },
      { q: "Une entreprise endettée à taux variable qui craint une hausse des taux :", choix: ["Paie le fixe et reçoit le variable dans un swap", "Reçoit le fixe et paie le variable", "Vend un put", "Achète des actions"], bonne: 0, explication: "Son coût devient fixe." },
    ],
  },
};

export default chapitres;
