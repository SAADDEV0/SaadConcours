// Contrôle de gestion (S5) — compléments par chapitre : description SEO, résumé, exercices 2 à 6, QCM.
const md = String.raw;

const chapitres = {
  1: {
    titre: "Introduction au contrôle de gestion",
    description: "Contrôle de gestion : définition, efficacité et efficience, centres de responsabilité, ROI, EVA, contingence, rôle du contrôleur, exercices corrigés.",
    resume: md`
## L'essentiel — Introduction au contrôle de gestion

- **Contrôle de gestion** (Anthony) : processus par lequel les dirigeants s'assurent que les ressources sont obtenues et utilisées avec **efficacité** et **efficience** pour réaliser les objectifs.
- **Efficacité** = résultats / objectifs ; **efficience** = résultats / moyens ; **pertinence** = adéquation moyens / objectifs.
- **Processus** en boucle : prévoir (plans, budgets, standards) → piloter (tableaux de bord) → analyser les écarts → corriger.
- Trois niveaux : contrôle **stratégique**, contrôle **de gestion**, contrôle **opérationnel**.
- **Centres de responsabilité** : de coûts (standard ou discrétionnaires), de recettes, de profit, d'investissement ; on juge un responsable sur ce qu'il **maîtrise**.
- Centres d'investissement : $ROI = \dfrac{\text{résultat}}{\text{capitaux investis}}$ ; **résultat résiduel** $=$ résultat $-$ coût du capital × capitaux investis (évite le refus de projets rentables).
- **Prix de cession interne** : au coût standard, au prix du marché ou négocié ; il répartit le profit entre centres sans changer le total.
- Outils : comptabilité de gestion, budgets, analyse des écarts, tableaux de bord, reporting, ERP. Ne pas confondre avec le **contrôle interne** et l'**audit**.
- **ROI = taux de marge × rotation des capitaux** ; **EVA** $=$ résultat d'exploitation $\times (1-\tau) - CMPC \times$ capitaux investis.
- **Contingence** : le bon système de contrôle dépend de la taille, de la structure, de l'environnement, de la technologie et de la stratégie.
- Le contrôleur **conçoit, anime, analyse, conseille** ; il est rattaché à la direction financière, à la direction générale ou placé au niveau des directions.
`,
    exercices: md`
### Exercice 2 — Efficacité et efficience d'une agence bancaire

Une agence bancaire d'Oujda s'était fixé l'objectif d'ouvrir 1 200 nouveaux comptes dans l'année avec un budget de campagne de 900 000 DH. Elle a ouvert 1 080 comptes et dépensé 972 000 DH.

1. Calculez le taux d'efficacité.
2. Calculez le coût prévu et le coût réel par compte ouvert. Qu'en déduire sur l'efficience ?
3. Donnez un exemple de question de pertinence que la direction devrait se poser.

<details><summary>Voir le corrigé</summary>

**1)** Efficacité $= 1\,080 / 1\,200 = \mathbf{90\,\%}$ : l'objectif n'est pas atteint.

**2)** Coût prévu : $900\,000 / 1\,200 = 750$ DH par compte ; coût réel : $972\,000 / 1\,080 = 900$ DH par compte. L'**efficience** se dégrade de 20 % : l'agence a dépensé plus pour obtenir moins.

**3)** Pertinence : la campagne (affichage, événements) était-elle le bon moyen pour atteindre des clients jeunes, qui ouvrent aujourd'hui leurs comptes en ligne ? Un budget consacré à une offre mobile aurait-il été plus adapté à l'objectif ?

</details>

### Exercice 3 — Le prix de cession interne

L'atelier A (centre de profit) d'une entreprise de Tanger fabrique 10 000 pièces par an qu'il livre à la division B. Le coût standard d'une pièce est de 80 DH (60 DH variables, 20 DH fixes) ; la même pièce vaut 110 DH sur le marché. La division B transforme la pièce (coût propre : 70 DH) et vend le produit fini 200 DH.

1. Calculez le résultat de A, de B et du groupe si le prix de cession interne est le coût standard (80 DH).
2. Même question avec le prix du marché (110 DH).
3. Quel prix vous paraît le plus juste pour évaluer les deux responsables ?

<details><summary>Voir le corrigé</summary>

**1)** A : $10\,000 \times (80 - 80) = 0$ DH ; B : $10\,000 \times (200 - 70 - 80) = 500\,000$ DH ; groupe : **500 000 DH**.

**2)** A : $10\,000 \times (110 - 80) = 300\,000$ DH ; B : $10\,000 \times (200 - 70 - 110) = 200\,000$ DH ; groupe : **500 000 DH**.

**3)** Le prix de cession **ne change pas le résultat du groupe**, il ne fait que le **partager**. Au coût standard, l'atelier A, centre de profit, ne peut jamais gagner d'argent : il n'est pas incité à produire mieux. Au prix du marché, chacun est jugé comme s'il travaillait avec l'extérieur : c'est la solution la plus juste quand un marché existe. On retient le **coût standard** (et non réel) quand il n'y a pas de marché, pour que B ne supporte pas les inefficiences de A.

</details>

### Exercice 4 — Contrôle de gestion et audit interne (question de cours)

« Le contrôle de gestion et l'audit interne sont-ils concurrents ou complémentaires ? » Proposez une introduction, un plan détaillé en deux parties avec un exemple par partie, et une conclusion.

<details><summary>Voir le corrigé</summary>

**Introduction.** Les deux fonctions aident la direction générale à garder la maîtrise de l'entreprise. Elles travaillent souvent sur les mêmes services et les mêmes chiffres, d'où un risque de confusion. Problématique : font-elles deux fois le même travail, ou chacune rend-elle l'autre plus efficace ?

**I. Deux fonctions différentes**
- *Par leur objet* : le contrôle de gestion mesure la performance (objectifs, coûts, écarts) ; l'audit interne vérifie les procédures et la maîtrise des risques.
- *Par leur rythme* : le contrôle est permanent (budget, tableau de bord mensuel) ; l'audit travaille par missions, avec un rapport et des recommandations.
- *Exemple* : dans une banque de Casablanca, le contrôleur suit chaque mois le produit net de chaque agence ; l'auditeur passe dans une agence pour vérifier les dossiers de crédit.

**II. Deux fonctions complémentaires**
- *L'audit sécurise les données* du contrôleur : un écart calculé sur un stock mal compté ne vaut rien.
- *Le contrôle oriente l'audit* : un écart anormal et répété désigne une zone à examiner.
- *Exemple* : une hausse inexpliquée des frais de carburant dans une société de transport conduit à une mission d'audit sur les bons de carburant.

**Conclusion.** Elles sont complémentaires, à une condition : l'audit doit rester **indépendant**. Il peut auditer le contrôle de gestion lui-même, ce qui interdit de confier les deux fonctions à la même personne, sauf dans les très petites structures.

</details>

### Exercice 5 — Comparer deux filiales par le ROI et l'EVA

Un groupe de Rabat possède deux filiales (en millions de DH). CMPC du groupe : 10 % ; IS : 20 %.

| | Imprimerie | Papeterie |
|---|---:|---:|
| Chiffre d'affaires | 24 | 30 |
| Résultat d'exploitation | 1,92 | 1,50 |
| Capitaux investis | 16 | 10 |

1. Décomposez le ROI de chaque filiale en taux de marge et rotation.
2. Calculez l'EVA de chaque filiale.
3. L'Imprimerie peut réduire ses créances clients de 2 millions de DH sans perdre de ventes. Quel est l'effet sur le ROI et l'EVA ?

<details><summary>Voir le corrigé</summary>

**1) ROI**
- Imprimerie : marge $1{,}92 / 24 = 8\,\%$ ; rotation $24 / 16 = 1{,}5$ ; ROI $= 8\,\% \times 1{,}5 = \mathbf{12\,\%}$.
- Papeterie : marge $1{,}5 / 30 = 5\,\%$ ; rotation $30 / 10 = 3$ ; ROI $= 5\,\% \times 3 = \mathbf{15\,\%}$.

L'Imprimerie gagne plus par dirham vendu, mais elle immobilise deux fois plus de capitaux par dirham de vente.

**2) EVA**
- Imprimerie : $1{,}92 \times 0{,}8 - 10\,\% \times 16 = 1{,}536 - 1{,}6 = \mathbf{-\,0{,}064}$ million de DH, soit − 64 000 DH ;
- Papeterie : $1{,}5 \times 0{,}8 - 10\,\% \times 10 = 1{,}2 - 1 = \mathbf{+\,0{,}2}$ million de DH.

L'Imprimerie est bénéficiaire en comptabilité, mais elle rapporte un peu moins que le coût de ses capitaux.

**3) Réduction des créances**

Capitaux investis : $16 - 2 = 14$. ROI : $1{,}92 / 14 \approx \mathbf{13{,}7\,\%}$ ; EVA : $1{,}536 - 1{,}4 = \mathbf{+\,0{,}136}$ million de DH. Sans vendre une unité de plus, la filiale redevient créatrice de valeur : la performance se joue aussi dans le **bilan**.

</details>

### Exercice 6 — Cas de synthèse : la fourchette du prix de cession interne

La société « Métal Oriental » (Berkane) a deux divisions. La Fonderie, centre de profit, produit un socle : coût variable 45 DH, coût fixe unitaire 15 DH, prix sur le marché 75 DH. L'Assemblage, centre de profit, a besoin de 8 000 socles par an et peut les acheter 72 DH à un fournisseur extérieur.

1. Quel type d'indicateur convient à chaque division ? Que se passerait-il si la Fonderie était un centre de coûts ?
2. La Fonderie a de la capacité libre. Quel est le prix minimal qu'elle peut accepter ? Le prix maximal pour l'Assemblage ? Quel est le gain annuel du groupe si l'échange se fait en interne ?
3. La direction fixe le prix à 60 DH. Comment le gain est-il partagé ?
4. La Fonderie travaille maintenant à pleine capacité et vend tout à 75 DH. L'échange interne est-il encore intéressant pour le groupe ?

<details><summary>Voir le corrigé</summary>

**1)** Deux centres de profit : on les juge sur leur **résultat** (ou leur marge) et sur leur évolution. Si la Fonderie était un centre de coûts, on la jugerait sur ses écarts par rapport au coût standard, et elle céderait ses socles à ce coût standard.

**2) Capacité libre**
- Prix minimal pour la Fonderie : son **coût variable**, 45 DH. Les charges fixes sont payées de toute façon.
- Prix maximal pour l'Assemblage : le prix extérieur, 72 DH.
- Gain du groupe : $(72 - 45) \times 8\,000 = 27 \times 8\,000 = \mathbf{216\,000\ DH}$ par an.

**3) Prix de 60 DH**
- Fonderie : $(60 - 45) \times 8\,000 = 120\,000$ DH de marge en plus ;
- Assemblage : $(72 - 60) \times 8\,000 = 96\,000$ DH d'économie ;
- total : $216\,000$ DH ✔. Le prix partage le gain sans le modifier.

**4) Pleine capacité**

Chaque socle livré en interne fait perdre une vente à 75 DH. Le prix minimal de la Fonderie devient 75 DH, plus que les 72 DH du fournisseur extérieur. Il n'y a plus de fourchette. Le groupe a intérêt à laisser l'Assemblage **acheter dehors** et la Fonderie vendre sur le marché : il gagne $75 - 72 = 3$ DH par socle, soit $24\,000$ DH par an. Un prix de cession imposé à 60 DH conduirait à la mauvaise décision.

</details>
`,
    qcm: [
      { q: "L'efficience mesure :", choix: ["L'atteinte des objectifs", "L'adéquation des objectifs à la stratégie", "Le rapport entre les résultats obtenus et les moyens utilisés", "Le respect des procédures"], bonne: 2, explication: "Obtenir le résultat au moindre coût." },
      { q: "Selon Anthony, le contrôle de gestion vise à s'assurer que les ressources sont utilisées :", choix: ["Conformément aux lois fiscales", "Avec efficacité et efficience pour atteindre les objectifs", "Au moindre prix d'achat uniquement", "Selon les normes comptables"], bonne: 1, explication: "C'est la définition de référence." },
      { q: "Un atelier qui produit les volumes imposés par la direction est en général :", choix: ["Un centre de profit", "Un centre de recettes", "Un centre d'investissement", "Un centre de coûts"], bonne: 3, explication: "Son responsable ne maîtrise que ses coûts." },
      { q: "Le principe de contrôlabilité signifie :", choix: ["Qu'on ne juge un responsable que sur ce qu'il maîtrise", "Qu'on contrôle tout le monde", "Que l'audit est permanent", "Que les budgets sont annuels"], bonne: 0, explication: "Sinon l'évaluation est injuste et démotivante." },
      { q: "Résultat 3 M DH, capitaux investis 25 M DH, coût du capital 10 %. Résultat résiduel ?", choix: ["12 %", "- 0,5 M DH", "2,5 M DH", "0,5 M DH"], bonne: 3, explication: "3 − 10 % × 25 = 0,5 M DH." },
      { q: "Le ROI d'un centre d'investissement présente le risque :", choix: ["De surévaluer les coûts", "D'ignorer le résultat", "De faire refuser des projets rentables qui diluent le ratio", "De ne pas pouvoir être calculé"], bonne: 2, explication: "D'où l'usage du résultat résiduel." },
      { q: "Le prix de cession interne :", choix: ["Partage le résultat entre centres sans changer le total", "Modifie le résultat du groupe", "Est toujours égal au coût réel", "Est fixé par l'administration fiscale"], bonne: 0, explication: "C'est une convention de répartition interne." },
      { q: "Les tableaux de bord interviennent surtout :", choix: ["Avant l'action", "Pendant l'action, pour piloter", "Uniquement en fin d'exercice", "Jamais en contrôle de gestion"], bonne: 1, explication: "Ils donnent des informations rapides pour réagir." },
      { q: "Un service juridique est typiquement un :", choix: ["Centre de profit", "Centre de recettes", "Centre de coûts discrétionnaires", "Centre d'investissement"], bonne: 2, explication: "Ses dépenses n'ont pas de lien mesurable avec un volume produit." },
      { q: "Au Maroc, la budgétisation par programmes avec indicateurs de performance a été introduite par :", choix: ["La loi 17-95", "La loi 9-88", "Le Code de commerce", "La loi organique 130-13 relative à la loi de finances"], bonne: 3, explication: "Elle applique la logique du contrôle de gestion à l'État." },
      { q: "CA 50, résultat 4, capitaux investis 25 (en millions de DH). Le ROI est de :", choix: ["8 %", "16 %", "2 %", "50 %"], bonne: 1, explication: "Marge 8 % × rotation 2 = 16 %." },
      { q: "Selon la théorie de la contingence, le système de contrôle de gestion :", choix: ["Doit être identique dans toutes les entreprises", "Est fixé par la loi", "Dépend des caractéristiques de l'entreprise et de son environnement", "Ne concerne que le secteur public"], bonne: 2, explication: "Taille, structure, environnement, technologie et stratégie orientent le choix." },
      { q: "Résultat d'exploitation 500 000 DH, IS 20 %, capitaux 4 000 000 DH, CMPC 9 %. L'EVA est de :", choix: ["+ 40 000 DH", "+ 140 000 DH", "− 40 000 DH", "+ 400 000 DH"], bonne: 0, explication: "500 000 × 0,8 − 360 000 = 40 000 DH." },
    ],
  },

  2: {
    titre: "Les coûts préétablis et les standards",
    description: "Coûts préétablis : types de standards, fiche de coût unitaire, budget flexible, en-cours en équivalents terminés, écart global, exercices corrigés.",
    resume: md`
## L'essentiel — Coûts préétablis et standards

- **Coût préétabli** : calculé a priori ; **coût standard** (analyse technique et économique précise), coût budgété, devis.
- Types de standards : **idéal** (inatteignable), **normal** (conditions normales, à privilégier), historique, prévisionnel.
- Coût standard d'un élément = **quantité standard × prix standard** (méthodes, achats, RH).
- **Fiche de coût unitaire standard** : matières, MOD, charges indirectes (UO × coût standard de l'UO).
- **Budget flexible** : $BF(A) = CV_u \times A + CF$ ; coût standard de l'UO à l'activité **normale** : $C_s = CV_u + CF / A_n$.
- On compare toujours le coût réel au **coût préétabli de la production réelle** (standard unitaire × quantités réellement produites).
- **Écart global** = coût réel − coût préétabli de la production réelle ; positif = **défavorable** pour une charge.
- Somme des écarts par élément = écart global.
- Budget donné au total : séparer d'abord le **fixe** et le **variable**, ne jamais appliquer un pourcentage d'activité à tout le budget ; vérifier les **paliers**.
- **Production équivalente** = terminés + en-cours final × avancement − en-cours initial × avancement, élément par élément.
- On **révise** un standard pour une cause durable, on garde le standard et on explique l'écart pour une cause passagère.
`,
    exercices: md`
### Exercice 2 — Établir une fiche de coût standard

La « Biscuiterie de l'Oriental » (Oujda) fabrique des paquets de biscuits. Pour un paquet, le bureau des méthodes prévoit 0,25 kg de farine à 5 DH le kg, 0,08 kg de sucre à 7 DH le kg et 0,02 heure de main-d'œuvre directe à 40 DH l'heure. Le paquet passe 0,01 heure-machine dans le centre Cuisson, dont le budget mensuel comporte 60 000 DH de charges fixes et 50 DH de charges variables par heure-machine, pour une activité normale de 1 200 heures-machine.

1. Calculez le coût standard de l'heure-machine de cuisson.
2. Présentez la fiche de coût unitaire standard d'un paquet.
3. Quel est le coût préétabli d'une production réelle de 110 000 paquets ?

<details><summary>Voir le corrigé</summary>

**1)** $C_s = 50 + 60\,000 / 1\,200 = 50 + 50 = \mathbf{100\ DH}$ l'heure-machine.

**2)**

| Élément | Quantité | Prix | Montant (DH) |
|---|---:|---:|---:|
| Farine | 0,25 kg | 5 | 1,25 |
| Sucre | 0,08 kg | 7 | 0,56 |
| MOD | 0,02 h | 40 | 0,80 |
| Centre Cuisson | 0,01 HM | 100 | 1,00 |
| **Coût standard** | | | **3,61** |

**3)** $110\,000 \times 3{,}61 = \mathbf{397\,100\ DH}$.

</details>

### Exercice 3 — Construire un budget flexible à partir de deux mois observés

Le centre Conditionnement d'une laiterie a supporté 118 800 DH de charges pour 3 600 heures en janvier et 131 600 DH pour 4 400 heures en février. Son activité normale est de 4 000 heures.

1. Déterminez les charges variables par heure et les charges fixes du centre.
2. Écrivez l'équation du budget flexible et calculez le budget pour l'activité normale.
3. Calculez le coût standard de l'heure.

<details><summary>Voir le corrigé</summary>

**1)** $CV_u = \dfrac{131\,600 - 118\,800}{4\,400 - 3\,600} = \dfrac{12\,800}{800} = \mathbf{16\ DH}$ par heure ; $CF = 118\,800 - 16 \times 3\,600 = \mathbf{61\,200\ DH}$.

**2)** $BF(A) = 16\,A + 61\,200$ ; $BF(4\,000) = 64\,000 + 61\,200 = \mathbf{125\,200\ DH}$.

**3)** $C_s = 125\,200 / 4\,000 = \mathbf{31{,}30\ DH}$ l'heure ($16 + 61\,200/4\,000 = 16 + 15{,}30$).

</details>

### Exercice 4 — Un budget donné au total

Le centre Teinture d'une entreprise de Fès a un budget de 480 000 DH pour une activité normale de 12 000 heures. Les charges fixes représentent 60 % du budget. En avril, le centre a fonctionné 10 500 heures et a coûté 462 000 DH.

1. Écrivez l'équation du budget flexible et calculez le coût standard de l'heure.
2. Calculez le budget flexible pour 10 500 heures et comparez-le au coût réel.
3. Un stagiaire a comparé le coût réel à « 480 000 × 10 500 / 12 000 ». Que trouve-t-il ? Quelle est son erreur ?

<details><summary>Voir le corrigé</summary>

**1)** Charges fixes : $480\,000 \times 60\,\% = 288\,000$ DH. Charges variables : $480\,000 - 288\,000 = 192\,000$ DH, soit $192\,000 / 12\,000 = 16$ DH par heure.

$$BF(A) = 16\,A + 288\,000 \qquad C_s = \frac{480\,000}{12\,000} = \mathbf{40\ DH}$$

**2)** $BF(10\,500) = 16 \times 10\,500 + 288\,000 = 168\,000 + 288\,000 = \mathbf{456\,000\ DH}$. Le coût réel dépasse ce budget de $462\,000 - 456\,000 = 6\,000$ DH (défavorable), soit 1,3 %.

**3)** Il trouve $480\,000 \times 0{,}875 = 420\,000$ DH et annonce un dépassement de 42 000 DH. Il a traité **toutes** les charges comme variables. Or les 288 000 DH de charges fixes ne baissent pas quand le centre travaille moins. La différence, 36 000 DH, est le coût de la sous-activité ($288\,000 \times 12{,}5\,\%$) et non une mauvaise gestion du centre.

</details>

### Exercice 5 — Tenir compte des en-cours

Une fabrique de cartables de Casablanca a terminé 2 500 cartables en août. En-cours au 1ᵉʳ août : 200 cartables (matière 100 %, travail 50 %). En-cours au 31 août : 400 cartables (matière 100 %, travail 25 %). Standard par cartable : matière 90 DH, main-d'œuvre 60 DH, centre 30 DH. Coûts réels : matière 251 000 DH, main-d'œuvre 153 500 DH, centre 74 200 DH.

1. Calculez la production équivalente par élément.
2. Calculez le coût préétabli de la production du mois et l'écart global par élément.

<details><summary>Voir le corrigé</summary>

**1) Production équivalente**
- Matière : $2\,500 + 400 - 200 = \mathbf{2\,700}$ ;
- Main-d'œuvre et centre : $2\,500 + 400 \times 25\,\% - 200 \times 50\,\% = 2\,500 + 100 - 100 = \mathbf{2\,500}$.

**2) Écarts**

| Élément | Coût préétabli | Coût réel | Écart |
|---|---:|---:|---:|
| Matière | $2\,700 \times 90 = 243\,000$ | 251 000 | + 8 000 (D) |
| Main-d'œuvre | $2\,500 \times 60 = 150\,000$ | 153 500 | + 3 500 (D) |
| Centre | $2\,500 \times 30 = 75\,000$ | 74 200 | − 800 (F) |
| **Total** | **468 000** | **478 700** | **+ 10 700 (D)** |

Sans les en-cours, le coût préétabli de la matière aurait été de $2\,500 \times 90 = 225\,000$ DH et l'écart de 26 000 DH : on aurait accusé l'atelier de gaspiller la matière de 200 cartables qui sont simplement en cours de fabrication.

</details>

### Exercice 6 — Cas de synthèse : une semoulerie de Settat

Un sac de semoule de 5 kg demande : 6,5 kg de blé dur à 4 DH ; un sac vide à 1,20 DH ; 0,10 heure de main-d'œuvre à 38 DH ; 0,20 heure-machine (HM) du centre Mouture. Budget mensuel du centre : 126 000 DH de charges fixes, 15 DH de charges variables par HM, activité normale 9 000 HM.

En octobre, 42 000 sacs ont été produits. Coûts réels : 275 000 kg de blé à 4,10 DH ; 42 400 sacs vides à 1,20 DH ; 4 100 heures à 38,50 DH ; centre Mouture 262 000 DH pour 8 700 HM.

1. Établissez la fiche de coût standard d'un sac de semoule.
2. Calculez le coût préétabli de la production réelle, le coût réel et les écarts par élément.
3. Comparez les dépenses du centre à son budget flexible.
4. Rédigez trois lignes de commentaire pour le directeur d'usine.

<details><summary>Voir le corrigé</summary>

**1) Fiche standard.** Coût de l'HM : $15 + 126\,000 / 9\,000 = 15 + 14 = 29$ DH.

| Élément | Quantité | Prix | Montant |
|---|---:|---:|---:|
| Blé dur | 6,5 kg | 4,00 | 26,00 |
| Sac vide | 1 | 1,20 | 1,20 |
| Main-d'œuvre | 0,10 h | 38,00 | 3,80 |
| Centre Mouture | 0,20 HM | 29,00 | 5,80 |
| **Coût standard** | | | **36,80 DH** |

**2) Écarts**

| Élément | Coût réel | Coût préétabli | Écart |
|---|---:|---:|---:|
| Blé | $275\,000 \times 4{,}10 = 1\,127\,500$ | $42\,000 \times 26 = 1\,092\,000$ | + 35 500 (D) |
| Sacs vides | $42\,400 \times 1{,}20 = 50\,880$ | $42\,000 \times 1{,}20 = 50\,400$ | + 480 (D) |
| Main-d'œuvre | $4\,100 \times 38{,}50 = 157\,850$ | $42\,000 \times 3{,}80 = 159\,600$ | − 1 750 (F) |
| Centre Mouture | 262 000 | $42\,000 \times 5{,}80 = 243\,600$ | + 18 400 (D) |
| **Total** | **1 598 230** | **1 545 600** | **+ 52 630 (D)** |

Contrôle : $42\,000 \times 36{,}80 = 1\,545\,600$ DH ✔.

**3)** $BF(8\,700) = 15 \times 8\,700 + 126\,000 = 256\,500$ DH. Le centre a dépensé $262\,000 - 256\,500 = 5\,500$ DH de plus que son budget pour l'activité réelle. Le reste de l'écart ($18\,400 - 5\,500 = 12\,900$ DH) vient de l'activité et du rendement (chapitre 4).

**4)** « Le coût d'octobre dépasse le standard de 52 630 DH, soit 3,4 %. Les deux tiers viennent du blé, payé 0,10 DH plus cher et consommé en plus grande quantité (2 000 kg de trop). Le centre Mouture explique le reste : 300 heures-machine de plus que prévu et un léger dépassement de dépenses. »

</details>
`,
    qcm: [
      { q: "Un coût standard est :", choix: ["Un coût réel constaté", "Le coût historique moyen", "Le prix de vente", "Un coût préétabli par une analyse technique et économique"], bonne: 3, explication: "Il sert de référence pour le contrôle." },
      { q: "Le type de standard le plus recommandé est :", choix: ["Le standard idéal", "Le standard historique", "Le standard normal", "Aucun standard"], bonne: 2, explication: "Exigeant mais atteignable, donc motivant." },
      { q: "Le coût standard d'un élément est égal à :", choix: ["Quantité standard × prix standard", "Quantité réelle × prix réel", "Quantité réelle × prix standard", "Prix standard / quantité standard"], bonne: 0, explication: "C'est la base de la fiche de coût standard." },
      { q: "Le budget flexible d'un centre est :", choix: ["Un budget fixe quel que soit le volume", "Le montant prévu des charges pour différents niveaux d'activité", "Le budget des ventes", "Le coût réel du centre"], bonne: 1, explication: "BF(A) = CVu × A + CF." },
      { q: "CF 80 000 DH, CVu 20 DH, activité normale 4 000 h. Coût standard de l'heure ?", choix: ["40 DH", "20 DH", "25 DH", "60 DH"], bonne: 0, explication: "20 + 80 000 / 4 000 = 40 DH." },
      { q: "Le coût standard de l'unité d'œuvre est calculé à :", choix: ["L'activité réelle", "L'activité nulle", "L'activité maximale", "L'activité normale"], bonne: 3, explication: "Pour neutraliser les variations d'activité." },
      { q: "Pour contrôler un atelier, on compare le coût réel :", choix: ["Au budget de la production prévue", "Au coût préétabli de la production réelle", "Au chiffre d'affaires", "Au coût de l'année précédente"], bonne: 1, explication: "On compare ce qui est comparable : la même production." },
      { q: "Coût standard unitaire 50 DH, production réelle 2 000 unités, coût réel 104 000 DH. Écart global ?", choix: ["4 000 DH favorable", "104 000 DH", "4 000 DH défavorable", "0"], bonne: 2, explication: "104 000 − 100 000 = + 4 000 DH : défavorable." },
      { q: "Pour une charge, un écart réel − prévu positif est :", choix: ["Favorable", "Impossible", "Neutre", "Défavorable"], bonne: 3, explication: "On a dépensé plus que prévu." },
      { q: "Les quantités standards de main-d'œuvre sont en général fixées par :", choix: ["Des études de temps du bureau des méthodes", "Le service achats", "Le commissaire aux comptes", "Les clients"], bonne: 0, explication: "Chronométrage, temps de référence." },
      { q: "Budget 200 000 DH pour 5 000 UO, dont 50 % de charges fixes. Budget flexible pour 4 000 UO ?", choix: ["160 000 DH", "200 000 DH", "180 000 DH", "100 000 DH"], bonne: 2, explication: "100 000 de fixe + 20 × 4 000 = 180 000 DH." },
      { q: "1 000 produits terminés, en-cours final de 200 avancé à 50 %, pas d'en-cours initial. La production équivalente est de :", choix: ["1 200", "1 100", "1 000", "900"], bonne: 1, explication: "1 000 + 200 × 50 % = 1 100." },
      { q: "Une hausse du SMIG rend l'écart sur taux défavorable chaque mois. Il faut :", choix: ["Sanctionner l'atelier", "Ne rien faire", "Supprimer le calcul de l'écart", "Mettre à jour le taux standard"], bonne: 3, explication: "La cause est durable et extérieure à l'atelier." },
    ],
  },

  3: {
    titre: "L'analyse des écarts sur charges directes",
    description: "Écarts sur charges directes : quantité et prix des matières, temps et taux de main-d'œuvre, heures improductives, mélanges, exercices corrigés.",
    resume: md`
## L'essentiel — Écarts sur charges directes

- **Écart global** $= Q_r P_r - Q_p P_p$, avec $Q_p$ = quantité préétablie pour la **production réelle**.
- Matières : **E/Q** $= (Q_r - Q_p) \times P_p$ (production) ; **E/P** $= (P_r - P_p) \times Q_r$ (achats). $E/Q + E/P = E_G$.
- Main-d'œuvre : **écart sur temps (rendement)** $= (H_r - H_p) \times T_p$ ; **écart sur taux** $= (T_r - T_p) \times H_r$.
- Pour une charge : écart **positif = défavorable**, négatif = favorable.
- Décomposition en trois : quantité pur $(Q_r - Q_p)P_p$, prix pur $(P_r - P_p)Q_p$, **mixte** $(Q_r - Q_p)(P_r - P_p)$ ; la méthode usuelle rattache le mixte à l'écart sur prix.
- Avec des stocks, l'écart sur prix peut être calculé **à l'achat** (quantités achetées).
- Responsables : quantités et rendement → **production** ; prix → **achats** ; taux → **RH/direction**.
- Les écarts sont **liés** (matière bon marché mais de mauvaise qualité, ouvriers moins payés mais moins productifs) : les analyser ensemble.
- **Heures payées et heures productives** : un troisième écart, sur temps improductif $= (H_{\text{payées}} - H_{\text{productives}}) \times T_p$.
- **Mélange de matières** : écart sur quantité = écart de **composition** (proportions) + écart de **rendement** (quantité totale).
- **Gestion par exception** : analyser les écarts qui dépassent un seuil en % et en montant, favorables compris, et ceux qui se répètent.
`,
    exercices: md`
### Exercice 2 — Écart sur prix calculé à l'achat

Une entreprise de Kénitra fabrique un produit qui demande 5 kg de matière M au prix standard de 12 DH le kg. En juin, elle achète 5 000 kg de M à 11,40 DH, en consomme 4 600 kg et fabrique 900 unités. Le stock est tenu au prix standard.

1. Calculez l'écart sur prix à l'achat et l'écart sur quantité.
2. Quel aurait été l'écart sur prix calculé sur les quantités consommées ? Quel est l'intérêt de le calculer à l'achat ?

<details><summary>Voir le corrigé</summary>

**1)** $Q_p = 900 \times 5 = 4\,500$ kg.
- Écart sur prix à l'achat : $(11{,}40 - 12) \times 5\,000 = \mathbf{-\,3\,000\ DH}$ (favorable) ;
- Écart sur quantité : $(4\,600 - 4\,500) \times 12 = \mathbf{+\,1\,200\ DH}$ (défavorable).

**2)** Sur les quantités consommées : $(11{,}40 - 12) \times 4\,600 = -\,2\,760$ DH. Le calcul à l'achat mesure la performance de l'acheteur **dès l'achat**, sur tout ce qu'il a acheté, sans attendre la consommation ; les 400 kg restants entrent en stock au prix standard (4 800 DH), ce qui simplifie la valorisation des sorties.

</details>

### Exercice 3 — Revalorisation salariale et écarts sur main-d'œuvre

Standard : 2 heures de MOD à 30 DH par unité. Production réelle : 1 500 unités, pour 3 150 heures payées 31,50 DH, après une revalorisation des salaires décidée par la direction en début d'année.

1. Calculez l'écart global, l'écart sur temps et l'écart sur taux.
2. Présentez la décomposition en trois écarts (temps pur, taux pur, mixte).
3. Le chef d'atelier doit-il être tenu responsable de l'écart sur taux ? Que faut-il faire du standard ?

<details><summary>Voir le corrigé</summary>

**1)** $H_p = 1\,500 \times 2 = 3\,000$ h. Coût réel $3\,150 \times 31{,}50 = 99\,225$ DH ; préétabli $3\,000 \times 30 = 90\,000$ DH ; écart global **+ 9 225 DH (D)**.
- Écart sur temps : $(3\,150 - 3\,000) \times 30 = \mathbf{+\,4\,500}$ (D) ;
- Écart sur taux : $(31{,}50 - 30) \times 3\,150 = \mathbf{+\,4\,725}$ (D) ; total 9 225 ✔.

**2)** Temps pur $= 150 \times 30 = 4\,500$ ; taux pur $= 1{,}50 \times 3\,000 = 4\,500$ ; mixte $= 150 \times 1{,}50 = 225$ ; total 9 225 ✔.

**3)** Non : l'écart sur taux résulte d'une **décision de la direction** (revalorisation), que le chef d'atelier ne maîtrise pas (principe de contrôlabilité). Il ne répond que de l'écart sur temps (150 heures en trop). Le standard de taux doit être **révisé** (31,50 DH) pour que les écarts futurs aient un sens.

</details>

### Exercice 4 — Lire un écart mixte négatif

Un atelier de Mohammedia devait consommer 2 000 kg de plastique à 15 DH. Il en a consommé 2 150 kg, payés 14 DH.

1. Calculez l'écart global, puis sa décomposition en deux écarts.
2. Présentez la décomposition en trois écarts.
3. L'écart global est presque nul. Peut-on dire que tout va bien ?

<details><summary>Voir le corrigé</summary>

**1)** Écart global : $2\,150 \times 14 - 2\,000 \times 15 = 30\,100 - 30\,000 = +\,100$ DH (D).
- $E/Q = (2\,150 - 2\,000) \times 15 = +\,2\,250$ DH (D) ;
- $E/P = (14 - 15) \times 2\,150 = -\,2\,150$ DH (F) ; total : $+\,100$ DH ✔.

**2)**
- Quantité pure : $150 \times 15 = +\,2\,250$ DH ;
- prix pur : $-1 \times 2\,000 = -\,2\,000$ DH ;
- mixte : $150 \times (-1) = -\,150$ DH ; total : $2\,250 - 2\,000 - 150 = +\,100$ DH ✔.

**3)** Non. Un écart global de 100 DH cache deux écarts de plus de 2 000 DH qui se **compensent**. Le plastique moins cher est probablement moins bon et provoque plus de rebuts. Si le prix remonte le mois prochain sans que le gaspillage baisse, l'écart global sautera à plus de 2 000 DH. On regarde toujours les sous-écarts, même quand l'écart global est faible.

</details>

### Exercice 5 — Heures payées, heures productives

Une entreprise de cosmétiques de Bouskoura prévoit 0,4 heure de main-d'œuvre par coffret, à 45 DH l'heure. En mai, elle a produit 5 000 coffrets et payé 2 200 heures à 46 DH. Une panne d'électricité et des attentes de flacons ont rendu 140 heures improductives.

1. Calculez l'écart global sur main-d'œuvre.
2. Décomposez-le en écarts sur taux, sur temps improductif et sur rendement.
3. À qui adresser chaque écart ?

<details><summary>Voir le corrigé</summary>

**1)** Heures préétablies : $5\,000 \times 0{,}4 = 2\,000$ h. Écart global : $2\,200 \times 46 - 2\,000 \times 45 = 101\,200 - 90\,000 = \mathbf{+\,11\,200\ DH}$ (D).

**2)** Heures productives : $2\,200 - 140 = 2\,060$ h.
- Taux : $(46 - 45) \times 2\,200 = +\,2\,200$ DH (D) ;
- temps improductif : $140 \times 45 = +\,6\,300$ DH (D) ;
- rendement : $(2\,060 - 2\,000) \times 45 = +\,2\,700$ DH (D) ;
- total : $2\,200 + 6\,300 + 2\,700 = 11\,200$ DH ✔.

**3)** Le taux relève des **ressources humaines** ; le temps improductif, de la **maintenance** (panne) et des **approvisionnements** (flacons en retard) ; le rendement, du **chef d'atelier**. Plus de la moitié de l'écart (56 %) ne dépend donc pas des ouvriers.

</details>

### Exercice 6 — Cas de synthèse : un mélange d'aliments pour bétail

Une usine de Berrechid fabrique un aliment composé de 70 % de maïs (prix standard 3,20 DH le kg) et de 30 % de soja (5,20 DH). Il faut 1,05 kg de mélange par kg d'aliment. Production du mois : 400 000 kg. Consommations réelles : 288 320 kg de maïs à 3,30 DH et 135 680 kg de soja à 5,10 DH.

1. Calculez le prix moyen standard du mélange, le coût préétabli et l'écart global.
2. Calculez l'écart sur prix et l'écart sur quantité.
3. Partagez l'écart sur quantité entre composition et rendement.
4. L'entreprise analyse les écarts supérieurs à 2 % et à 20 000 DH. L'écart global est-il concerné ? Rédigez une conclusion.

<details><summary>Voir le corrigé</summary>

**1)** Prix moyen : $0{,}7 \times 3{,}20 + 0{,}3 \times 5{,}20 = 2{,}24 + 1{,}56 = 3{,}80$ DH. Mélange préétabli : $400\,000 \times 1{,}05 = 420\,000$ kg. Coût préétabli : $420\,000 \times 3{,}80 = 1\,596\,000$ DH.

Coût réel : $288\,320 \times 3{,}30 + 135\,680 \times 5{,}10 = 951\,456 + 691\,968 = 1\,643\,424$ DH. Écart global : $\mathbf{+\,47\,424\ DH}$ (D).

**2)**
- Écart sur prix : $0{,}10 \times 288\,320 - 0{,}10 \times 135\,680 = 28\,832 - 13\,568 = +\,15\,264$ DH (D) ;
- consommation réelle aux prix standards : $288\,320 \times 3{,}20 + 135\,680 \times 5{,}20 = 922\,624 + 705\,536 = 1\,628\,160$ DH ;
- écart sur quantité : $1\,628\,160 - 1\,596\,000 = +\,32\,160$ DH (D) ;
- total : $15\,264 + 32\,160 = 47\,424$ DH ✔.

**3)** Mélange réel : $288\,320 + 135\,680 = 424\,000$ kg, dont 32 % de soja au lieu de 30 %.
- Composition : $1\,628\,160 - 424\,000 \times 3{,}80 = 1\,628\,160 - 1\,611\,200 = +\,16\,960$ DH (D) ;
- rendement : $(424\,000 - 420\,000) \times 3{,}80 = +\,15\,200$ DH (D) ; total : $32\,160$ DH ✔.

**4)** $47\,424 / 1\,596\,000 \approx 3\,\%$ et 47 424 DH dépassent les deux seuils : l'écart est analysé. Conclusion : trois causes de poids presque égal. Le maïs a coûté plus cher (achats), l'atelier a mis trop de soja, la matière la plus chère (dosage à régler), et il a perdu 4 000 kg de mélange. Le réglage du doseur est l'action la plus rapide.

</details>
`,
    qcm: [
      { q: "L'écart sur quantité de matières se calcule par :", choix: ["(Qr − Qp) × Pp", "(Qr − Qp) × Pr", "(Pr − Pp) × Qp", "Qr × Pr − Qp × Pp"], bonne: 0, explication: "Il est valorisé au prix standard." },
      { q: "L'écart sur prix se calcule par :", choix: ["Pr × Qr", "(Pr − Pp) × Qp", "(Qr − Qp) × Pp", "(Pr − Pp) × Qr"], bonne: 3, explication: "Sur les quantités réelles (méthode usuelle)." },
      { q: "Qp désigne :", choix: ["La quantité prévue au budget initial", "La quantité standard pour la production réelle", "La quantité achetée", "La quantité en stock"], bonne: 1, explication: "Quantité standard unitaire × production réelle." },
      { q: "Heures réelles 2 100, heures préétablies 2 000, taux standard 40 DH. Écart sur temps ?", choix: ["4 000 DH favorable", "100 DH", "4 000 DH défavorable", "84 000 DH"], bonne: 2, explication: "(2 100 − 2 000) × 40 = + 4 000 DH : défavorable." },
      { q: "Un écart sur taux horaire de − 1 200 DH est :", choix: ["Défavorable", "Favorable", "Nul", "Un écart sur quantité"], bonne: 1, explication: "Pour une charge, un écart négatif est favorable." },
      { q: "L'écart mixte est égal à :", choix: ["(Qr − Qp) × (Pr − Pp)", "(Qr − Qp) × Pp", "(Pr − Pp) × Qp", "Qp × Pp"], bonne: 0, explication: "C'est l'effet combiné des deux variations." },
      { q: "Le principal responsable d'un écart sur prix des matières est :", choix: ["Le chef d'atelier", "Le service commercial", "Le service achats", "Le contrôleur de gestion"], bonne: 2, explication: "Il négocie les prix d'achat." },
      { q: "Une matière achetée moins cher mais de moindre qualité peut entraîner :", choix: ["Un écart sur quantité favorable", "Un écart sur taux", "Aucun écart", "Un écart sur quantité défavorable"], bonne: 3, explication: "Plus de gaspillage ou un moindre rendement." },
      { q: "La somme E/Q + E/P est égale :", choix: ["À l'écart global", "À l'écart mixte", "Au coût réel", "Au coût standard"], bonne: 0, explication: "C'est la vérification obligatoire." },
      { q: "Production 500 unités, standard 3 kg par unité, consommation réelle 1 450 kg. L'écart sur quantité (prix standard 10 DH) est :", choix: ["+ 500 DH défavorable", "− 500 DH favorable", "− 50 DH", "+ 14 500 DH"], bonne: 1, explication: "Qp = 1 500 ; (1 450 − 1 500) × 10 = − 500 DH : favorable." },
      { q: "Dans le cas où la quantité et le prix réels sont tous deux inférieurs au standard, l'écart mixte est :", choix: ["Négatif", "Nul", "Positif", "Impossible à calculer"], bonne: 2, explication: "Produit de deux nombres négatifs : il est positif alors que la situation est favorable." },
      { q: "Heures payées 1 100, productives 1 040, préétablies 1 000, taux standard 40 DH. L'écart sur temps improductif est de :", choix: ["+ 1 600 DH", "+ 4 000 DH", "+ 2 400 DH", "− 2 400 DH"], bonne: 2, explication: "(1 100 − 1 040) × 40 = 2 400 DH, défavorable." },
      { q: "La gestion par exception consiste à :", choix: ["Analyser en priorité les écarts significatifs", "N'analyser que les écarts défavorables", "Accorder des dérogations au budget", "Supprimer les petits budgets"], bonne: 0, explication: "On fixe un seuil en pourcentage et en montant." },
    ],
  },

  4: {
    titre: "L'analyse des écarts sur charges indirectes",
    description: "Écarts sur charges indirectes : budget flexible, écart sur budget, sur activité et sur rendement, graphique, variantes à 2 ou 4 écarts, exercices",
    resume: md`
## L'essentiel — Écarts sur charges indirectes

- Trois activités : **réelle** $A_R$ (UO consommées), **préétablie** $A_P$ (UO standard × production réelle), **normale** $A_N$ (base du coût standard).
- Coût standard de l'UO : $C_s = CV_u + CF / A_N$ ; budget flexible $BF(A) = CV_u A + CF$.
- **Écart global** $= C_R - C_s \times A_P$.
- **Écart sur budget** $= C_R - BF(A_R)$ : maîtrise des dépenses (chef de centre, achats).
- **Écart sur activité** $= BF(A_R) - C_s A_R = CF\,(1 - A_R/A_N)$ : coût de sous-activité (D) ou boni de suractivité (F) ; lié au volume de commandes.
- **Écart sur rendement** $= C_s\,(A_R - A_P)$ : efficience du centre (production).
- Vérification : budget + activité + rendement = écart global.
- Méthode sûre : tableau à 4 lignes (coût réel, $BF(A_R)$, $C_s A_R$, $C_s A_P$), chaque écart = différence de deux lignes successives.
- **Deux écarts** : contrôlable $= C_R - BF(A_P)$ et sur volume $= BF(A_P) - C_s A_P$ ; la somme reste l'écart global.
- **Graphique** : la droite du budget flexible et celle du coût standard se coupent à l'activité **normale**.
- Plusieurs centres : additionner les écarts de même nature pour savoir quel **responsable** et quelle action viser.
`,
    exercices: md`
### Exercice 2 — Un centre en suractivité

Le centre Assemblage d'une entreprise de Mohammedia a pour unité d'œuvre l'heure de main-d'œuvre directe. Budget mensuel : charges fixes 120 000 DH, charges variables 18 DH par heure, activité normale 8 000 heures. Standard : 2 heures par produit.

En octobre : 4 200 produits fabriqués, 8 600 heures effectuées, coût réel du centre 282 000 DH.

1. Calculez le coût standard de l'heure, l'activité préétablie et l'écart global.
2. Décomposez l'écart global et interprétez.

<details><summary>Voir le corrigé</summary>

**1)** $C_s = 18 + 120\,000 / 8\,000 = \mathbf{33\ DH}$ ; $A_P = 4\,200 \times 2 = \mathbf{8\,400\ h}$ ; $E_G = 282\,000 - 33 \times 8\,400 = 282\,000 - 277\,200 = \mathbf{+\,4\,800\ DH}$ (D).

**2)** $BF(8\,600) = 18 \times 8\,600 + 120\,000 = 274\,800$ ; $C_s A_R = 33 \times 8\,600 = 283\,800$.

| Écart | Calcul | Montant | Sens |
|---|---|---:|---|
| Sur budget | $282\,000 - 274\,800$ | + 7 200 | D |
| Sur activité | $274\,800 - 283\,800$ | − 9 000 | F (suractivité) |
| Sur rendement | $33 \times (8\,600 - 8\,400)$ | + 6 600 | D |
| **Total** | | **+ 4 800** | **D** ✔ |

Le centre a travaillé au-delà de son activité normale (boni de suractivité de 9 000 DH : $120\,000 \times (1 - 8\,600/8\,000)$), mais il a dépensé plus que son budget flexible (+ 7 200 DH) et a manqué de rendement : 200 heures de trop pour la production obtenue. La suractivité (heures supplémentaires, fatigue) peut d'ailleurs expliquer la baisse de rendement.

</details>

### Exercice 3 — Retrouver les données à partir des écarts

Un centre a un coût standard de 40 DH par unité d'œuvre, dont 16 DH de charges fixes, calculé pour une activité normale de 5 000 UO. Le standard est de 2 UO par produit. Pour le mois, on connaît : écart sur activité + 3 200 DH ; écart sur rendement − 4 000 DH ; écart sur budget + 1 500 DH.

1. Calculez les charges fixes et la charge variable par UO.
2. Retrouvez l'activité réelle, l'activité préétablie, la production réelle et le coût réel du centre.
3. Calculez l'écart global et vérifiez.

<details><summary>Voir le corrigé</summary>

**1)** $CF = 16 \times 5\,000 = \mathbf{80\,000\ DH}$ ; $CV_u = 40 - 16 = \mathbf{24\ DH}$.

**2)**
- Écart sur activité : $80\,000 \times (1 - A_R/5\,000) = 3\,200$, donc $A_R / 5\,000 = 0{,}96$ et $A_R = \mathbf{4\,800\ UO}$ ;
- Écart sur rendement : $40 \times (4\,800 - A_P) = -\,4\,000$, donc $A_P = \mathbf{4\,900\ UO}$ ; production réelle $= 4\,900 / 2 = \mathbf{2\,450}$ produits ;
- Coût réel : $C_R = BF(4\,800) + 1\,500 = 24 \times 4\,800 + 80\,000 + 1\,500 = \mathbf{196\,700\ DH}$.

**3)** $E_G = 196\,700 - 40 \times 4\,900 = 196\,700 - 196\,000 = \mathbf{+\,700\ DH}$ ; et $1\,500 + 3\,200 - 4\,000 = 700$ ✔.

</details>

### Exercice 4 — Trois écarts, puis deux

Le centre Peinture d'une usine d'Aïn Sebaâ (Casablanca) a 84 000 DH de charges fixes, 14 DH de charges variables par heure et une activité normale de 4 200 heures. Standard : 3 heures par pièce. En février : 1 280 pièces, 3 900 heures, coût réel 141 000 DH.

1. Calculez le coût standard de l'heure, l'activité préétablie et l'écart global.
2. Décomposez-le en trois écarts.
3. Présentez la décomposition en deux écarts (contrôlable et volume).

<details><summary>Voir le corrigé</summary>

**1)** $C_s = 14 + 84\,000 / 4\,200 = 14 + 20 = \mathbf{34\ DH}$ ; $A_P = 1\,280 \times 3 = \mathbf{3\,840}$ h ; $E_G = 141\,000 - 34 \times 3\,840 = 141\,000 - 130\,560 = \mathbf{+\,10\,440\ DH}$ (D).

**2)** $BF(3\,900) = 14 \times 3\,900 + 84\,000 = 138\,600$ DH ; $C_s A_R = 34 \times 3\,900 = 132\,600$ DH.
- Budget : $141\,000 - 138\,600 = +\,2\,400$ DH (D) ;
- activité : $138\,600 - 132\,600 = +\,6\,000$ DH (D) ; contrôle : $84\,000 \times (1 - 3\,900 / 4\,200) = 6\,000$ ✔ ;
- rendement : $34 \times (3\,900 - 3\,840) = +\,2\,040$ DH (D) ;
- total : $2\,400 + 6\,000 + 2\,040 = 10\,440$ DH ✔.

**3)** $BF(3\,840) = 14 \times 3\,840 + 84\,000 = 137\,760$ DH.
- Écart contrôlable : $141\,000 - 137\,760 = +\,3\,240$ DH (D) ;
- écart sur volume : $137\,760 - 130\,560 = +\,7\,200$ DH (D) ; total : $10\,440$ DH ✔.

Le chef de centre ne répond que de 3 240 DH. Les 7 200 DH viennent du manque de pièces à peindre.

</details>

### Exercice 5 — Type concours : un budget dont 60 % des charges sont fixes

Le budget mensuel d'un centre d'usinage de Kénitra est de 360 000 DH pour 8 000 heures ; 60 % des charges sont fixes. Standard : 1,6 heure par pièce. En mars, le centre a produit 4 700 pièces en 7 700 heures, pour un coût de 352 000 DH.

1. Déterminez les charges fixes, la charge variable par heure et le coût standard.
2. Calculez les trois écarts et vérifiez.
3. Le directeur félicite le chef de centre : « vous avez dépensé 8 000 DH de moins que le budget ». Qu'en pensez-vous ?

<details><summary>Voir le corrigé</summary>

**1)** Fixes : $360\,000 \times 60\,\% = 216\,000$ DH ; variables : $144\,000 / 8\,000 = 18$ DH par heure ; $C_s = 360\,000 / 8\,000 = \mathbf{45\ DH}$.

**2)** $A_P = 4\,700 \times 1{,}6 = 7\,520$ h ; $E_G = 352\,000 - 45 \times 7\,520 = 352\,000 - 338\,400 = +\,13\,600$ DH (D).

| Écart | Calcul | Montant |
|---|---|---:|
| Budget | $352\,000 - (18 \times 7\,700 + 216\,000) = 352\,000 - 354\,600$ | − 2 600 (F) |
| Activité | $354\,600 - 45 \times 7\,700 = 354\,600 - 346\,500$ | + 8 100 (D) |
| Rendement | $45 \times (7\,700 - 7\,520)$ | + 8 100 (D) |
| **Total** | | **+ 13 600 (D)** ✔ |

**3)** La comparaison avec le budget initial (360 000 DH) n'a pas de sens : il était prévu pour 8 000 heures. Pour 7 700 heures, le centre pouvait dépenser 354 600 DH ; il a donc économisé **2 600 DH** et non 8 000. Surtout, il a utilisé 180 heures de trop pour sa production (rendement : 8 100 DH). Les félicitations sont en partie méritées pour les dépenses, pas pour l'efficience.

</details>

### Exercice 6 — Cas de synthèse : deux centres et une prime

Une entreprise de confection de Casablanca a deux centres. Production du mois : 4 200 vestes.

| | Coupe | Couture |
|---|---:|---:|
| Charges fixes (DH) | 60 000 | 150 000 |
| Charge variable par heure (DH) | 20 | 10 |
| Activité normale (h) | 2 000 | 6 000 |
| Temps standard par veste (h) | 0,5 | 1,5 |
| Heures réelles | 2 150 | 6 200 |
| Coût réel (DH) | 104 500 | 214 800 |

1. Calculez les trois écarts de chaque centre et l'écart global.
2. Présentez le tableau de synthèse des deux centres.
3. La direction veut verser une prime au chef de centre qui a « le meilleur écart global ». Est-ce une bonne règle ?

<details><summary>Voir le corrigé</summary>

**1) Coupe** : $C_s = 20 + 60\,000 / 2\,000 = 50$ DH ; $A_P = 4\,200 \times 0{,}5 = 2\,100$ h ; $BF(2\,150) = 103\,000$ DH.
- Budget : $104\,500 - 103\,000 = +\,1\,500$ ; activité : $103\,000 - 50 \times 2\,150 = -\,4\,500$ ; rendement : $50 \times 50 = +\,2\,500$ ; global : $-\,500$ DH. Contrôle : $104\,500 - 50 \times 2\,100 = -\,500$ ✔.

**Couture** : $C_s = 10 + 150\,000 / 6\,000 = 35$ DH ; $A_P = 4\,200 \times 1{,}5 = 6\,300$ h ; $BF(6\,200) = 212\,000$ DH.
- Budget : $214\,800 - 212\,000 = +\,2\,800$ ; activité : $212\,000 - 35 \times 6\,200 = -\,5\,000$ ; rendement : $35 \times (6\,200 - 6\,300) = -\,3\,500$ ; global : $-\,5\,700$ DH. Contrôle : $214\,800 - 35 \times 6\,300 = -\,5\,700$ ✔.

**2)**

| Centre | Budget | Activité | Rendement | Global |
|---|---:|---:|---:|---:|
| Coupe | + 1 500 | − 4 500 | + 2 500 | − 500 |
| Couture | + 2 800 | − 5 000 | − 3 500 | − 5 700 |
| **Total** | **+ 4 300** | **− 9 500** | **− 1 000** | **− 6 200** |

**3)** Non. L'écart global favorable vient surtout de l'**activité** (− 9 500 DH) : les commandes ont été nombreuses, ce qui ne dépend pas des chefs de centre. Une prime juste retiendrait les écarts qu'ils **maîtrisent**, budget et rendement :
- Coupe : $1\,500 + 2\,500 = +\,4\,000$ DH (D) ;
- Couture : $2\,800 - 3\,500 = -\,700$ DH (F).

La couture mérite la prime grâce à son rendement ; la coupe a perdu 50 heures et dépassé son budget, malgré un écart global favorable.

</details>
`,
    qcm: [
      { q: "L'activité préétablie est égale à :", choix: ["L'activité normale", "Les UO standard par produit × production réelle", "Les UO réellement consommées", "La capacité maximale"], bonne: 1, explication: "C'est l'activité qui aurait dû être nécessaire pour la production obtenue." },
      { q: "L'écart sur budget compare le coût réel :", choix: ["Au budget flexible de l'activité réelle", "Au coût standard de l'activité préétablie", "Au budget de l'activité normale", "Au coût de l'année précédente"], bonne: 0, explication: "Il mesure la maîtrise des dépenses pour l'activité réalisée." },
      { q: "L'écart sur activité est égal à :", choix: ["CV × (AR − AP)", "Cs × (AR − AP)", "CF × (1 − AR / AN)", "CR − BF(AR)"], bonne: 2, explication: "Il ne concerne que les charges fixes." },
      { q: "CF 60 000 DH, AN 3 000 h, AR 2 700 h. Écart sur activité ?", choix: ["6 000 DH favorable", "54 000 DH", "600 DH défavorable", "6 000 DH défavorable"], bonne: 3, explication: "60 000 × (1 − 0,9) = + 6 000 DH : coût de sous-activité." },
      { q: "L'écart sur rendement est égal à :", choix: ["CR − Cs × AR", "Cs × (AN − AR)", "Cs × (AR − AP)", "CF × AR / AN"], bonne: 2, explication: "Il mesure l'efficience du centre." },
      { q: "Le principal responsable d'un écart sur activité défavorable est souvent :", choix: ["Le chef d'atelier", "La direction commerciale ou générale (manque de commandes)", "Le service achats", "Le comptable"], bonne: 1, explication: "La sous-activité vient d'un volume insuffisant." },
      { q: "Si l'activité réelle dépasse l'activité normale, l'écart sur activité est :", choix: ["Défavorable", "Égal à l'écart global", "Nul", "Favorable (boni de suractivité)"], bonne: 3, explication: "Les charges fixes sont absorbées par plus d'unités." },
      { q: "Cs = 50 DH, AR = 1 900 UO, AP = 2 000 UO. Écart sur rendement ?", choix: ["− 5 000 DH F", "+ 5 000 DH D", "− 100 DH", "95 000 DH"], bonne: 0, explication: "50 × (1 900 − 2 000) = − 5 000 DH : favorable." },
      { q: "La somme des trois écarts sur charges indirectes est égale :", choix: ["Au coût réel", "À l'écart global", "Au budget flexible", "À l'écart sur activité"], bonne: 1, explication: "C'est la vérification obligatoire." },
      { q: "Les charges variables d'un centre créent-elles un écart sur activité ?", choix: ["Oui, toujours", "Seulement en suractivité", "Non, seules les charges fixes en créent", "Seulement si AR = AN"], bonne: 2, explication: "Le budget flexible ajuste déjà les charges variables à l'activité." },
      { q: "Sur le graphique des écarts, la droite du budget flexible et la droite du coût standard se coupent :", choix: ["À l'origine", "À l'activité réelle", "À l'activité normale", "À l'activité préétablie"], bonne: 2, explication: "C'est le seul niveau où les charges fixes sont exactement imputées." },
      { q: "CR = 90 000 DH et BF(AP) = 86 000 DH. L'écart contrôlable est de :", choix: ["+ 4 000 DH", "− 4 000 DH", "+ 176 000 DH", "0"], bonne: 0, explication: "CR − BF(AP) = 4 000 DH, défavorable." },
      { q: "Pour attribuer une prime à un chef de centre, on retient surtout :", choix: ["L'écart sur activité", "L'écart global", "L'écart sur prix de vente", "Les écarts sur budget et sur rendement"], bonne: 3, explication: "Ce sont ceux qu'il maîtrise." },
    ],
  },

  5: {
    titre: "La gestion budgétaire des ventes et de la production",
    description: "Prévision des ventes (moindres carrés, Mayer, lissage, saisons), budget des ventes, programme de production, goulot, frais de distribution, exercices.",
    resume: md`
## L'essentiel — Budgets des ventes et de la production

- **Budget** : plan d'action chiffré à court terme, confié à un responsable. Gestion budgétaire = budgétisation + suivi + contrôle budgétaire.
- **Hiérarchie** : ventes → production → approvisionnements → charges → investissements → trésorerie → documents prévisionnels. Procédure : lettre de cadrage, projets, négociation, validation, mensualisation.
- **Moindres carrés** : $a = \dfrac{\sum (x_i - \bar x)(y_i - \bar y)}{\sum (x_i - \bar x)^2}$, $b = \bar y - a\bar x$, prévision $\hat y = a x + b$.
- **Coefficients saisonniers** (somme = nombre de périodes) : prévision trimestrielle = prévision annuelle / 4 × coefficient.
- **Production = ventes + stock final souhaité − stock initial** ; vérifier les **capacités** (lissage, stock anticipé, heures supplémentaires, sous-traitance).
- **Facteur rare** : priorité au produit qui a la plus forte **marge sur coût variable par unité de facteur rare**.
- **Approvisionnements** : achats = consommations + stock final − stock initial ; stock d'alerte ; Wilson $Q^* = \sqrt{2DC_p / C_s}$.
- **Autres prévisions** : droite de **Mayer** (deux points moyens), ajustement **exponentiel** (croissance en %), **lissage** $P_{t+1} = \alpha Y_t + (1-\alpha) P_t$, moyennes mobiles.
- **Rapports à la tendance** : observé / ajusté, moyenne par trimestre, correction pour une somme de 4 ; on prolonge la tendance, puis on applique la saison.
- **Frais de distribution** : proportionnels, semi-variables ou fixes ; à contrôler avec un budget flexible.
- **Heures productives** = présence − absences − temps improductif ; le **goulot** est l'atelier qui permet la plus petite production.
`,
    exercices: md`
### Exercice 2 — Calculer des coefficients saisonniers

Une entreprise de fournitures scolaires de Casablanca a vendu (en milliers d'unités) :

| | T1 | T2 | T3 | T4 | Total |
|---|---:|---:|---:|---:|---:|
| Année 1 | 80 | 120 | 150 | 90 | 440 |
| Année 2 | 88 | 132 | 162 | 98 | 480 |

1. Calculez les coefficients saisonniers par la méthode des moyennes (moyenne du trimestre / moyenne générale).
2. La prévision de l'année 3 est de 520 milliers d'unités. Répartissez-la par trimestre.

<details><summary>Voir le corrigé</summary>

**1)** Moyennes par trimestre : T1 84 ; T2 126 ; T3 156 ; T4 94. Moyenne générale : $920 / 8 = 115$.

Coefficients : T1 $84/115 \approx \mathbf{0{,}730}$ ; T2 $126/115 \approx \mathbf{1{,}096}$ ; T3 $156/115 \approx \mathbf{1{,}357}$ ; T4 $94/115 \approx \mathbf{0{,}817}$ ; somme = 4 ✔.

**2)** Moyenne trimestrielle : $520 / 4 = 130$. T1 ≈ **94,96** ; T2 ≈ **142,43** ; T3 ≈ **176,35** ; T4 ≈ **106,26** milliers d'unités (total 520 ✔). Le troisième trimestre (rentrée scolaire) représente plus du tiers des ventes.

</details>

### Exercice 3 — Choisir la production avec un facteur rare

Un atelier de Fès dispose de 10 000 heures-machine par trimestre. Il fabrique deux produits :

| | A | B |
|---|---:|---:|
| Marge sur coût variable unitaire | 60 DH | 90 DH |
| Heures-machine par unité | 2 | 4 |
| Demande maximale du trimestre | 3 000 | 2 000 |

1. Les heures disponibles suffisent-elles à satisfaire toute la demande ?
2. Quel programme maximise la marge ? Comparez avec un programme qui privilégierait B.

<details><summary>Voir le corrigé</summary>

**1)** Besoin : $3\,000 \times 2 + 2\,000 \times 4 = 14\,000$ h > 10 000 h : la capacité est un **facteur rare**.

**2)** Marge par heure-machine : A $= 60/2 = 30$ DH ; B $= 90/4 = 22{,}50$ DH. Priorité à **A** : 3 000 unités (6 000 h), puis B avec les 4 000 h restantes : 1 000 unités.
- Marge : $3\,000 \times 60 + 1\,000 \times 90 = \mathbf{270\,000\ DH}$.
- En privilégiant B (marge unitaire plus forte) : 2 000 B (8 000 h) + 1 000 A (2 000 h) = $180\,000 + 60\,000 = 240\,000$ DH, soit 30 000 DH de moins.

</details>

### Exercice 4 — Mayer et lissage exponentiel

Une société de Taroudant a vendu, en six ans, 62, 71, 77, 83, 87 puis 94 milliers de bidons.

1. Déterminez la droite de Mayer et la prévision de l'année 7.
2. Avec un lissage exponentiel ($\alpha = 0{,}4$), la prévision de l'année 6 était de 90 milliers. Calculez celle de l'année 7.
3. Pourquoi les deux méthodes donnent-elles des résultats différents ? Laquelle retenir ici ?

<details><summary>Voir le corrigé</summary>

**1)** Premier groupe : $\bar x_1 = 2$ ; $\bar y_1 = (62 + 71 + 77) / 3 = 70$. Second groupe : $\bar x_2 = 5$ ; $\bar y_2 = (83 + 87 + 94) / 3 = 88$.

$$a = \frac{88 - 70}{5 - 2} = 6 \qquad b = 70 - 6 \times 2 = 58 \qquad \hat y = 6x + 58$$

Année 7 : $6 \times 7 + 58 = \mathbf{100}$ milliers de bidons.

**2)** $P_7 = 0{,}4 \times 94 + 0{,}6 \times 90 = 37{,}6 + 54 = \mathbf{91{,}6}$ milliers de bidons.

**3)** Le lissage est une moyenne du passé : quand les ventes montent régulièrement, il est toujours **en retard**. La droite, elle, prolonge la hausse. Ici, la tendance est nette (6 000 bidons de plus par an) : on retient **100 milliers**. Le lissage simple convient mieux à des ventes sans tendance.

</details>

### Exercice 5 — Rapports à la tendance et frais de distribution

Les ventes trimestrielles d'une société de boissons d'Agadir (en milliers de cartons) suivent la tendance $\hat y = 3x + 47$ :

| | T1 | T2 | T3 | T4 |
|---|---:|---:|---:|---:|
| Année 1 | 45 | 53 | 67,2 | 53,1 |
| Année 2 | 55,8 | 65 | 81,6 | 63,9 |

1. Calculez les coefficients saisonniers par les rapports à la tendance.
2. Prévoyez les ventes des quatre trimestres de l'année 3.
3. Prix de vente : 40 DH le carton. Commissions : 5 % du CA ; transport : 2 DH par carton ; frais fixes de distribution : 250 000 DH par trimestre. Établissez le budget des frais de distribution pour T1 et T3 de l'année 3 et calculez leur part dans le CA.

<details><summary>Voir le corrigé</summary>

**1)** Valeurs ajustées de l'année 1 (rangs 1 à 4) : 50, 53, 56, 59 ; de l'année 2 (rangs 5 à 8) : 62, 65, 68, 71.

| | T1 | T2 | T3 | T4 |
|---|---:|---:|---:|---:|
| Année 1 | 45 / 50 = 0,9 | 53 / 53 = 1 | 67,2 / 56 = 1,2 | 53,1 / 59 = 0,9 |
| Année 2 | 55,8 / 62 = 0,9 | 65 / 65 = 1 | 81,6 / 68 = 1,2 | 63,9 / 71 = 0,9 |
| **Coefficient** | **0,9** | **1** | **1,2** | **0,9** |

Somme : $0{,}9 + 1 + 1{,}2 + 0{,}9 = 4$ ✔ : aucune correction.

**2)** Tendance aux rangs 9 à 12 : 74, 77, 80, 83.
- T1 : $74 \times 0{,}9 = 66{,}6$ ; T2 : $77 \times 1 = 77$ ; T3 : $80 \times 1{,}2 = 96$ ; T4 : $83 \times 0{,}9 = 74{,}7$ ;
- total : $314{,}3$ milliers de cartons.

**3)**

| | T1 (66 600 cartons) | T3 (96 000 cartons) |
|---|---:|---:|
| Chiffre d'affaires | 2 664 000 | 3 840 000 |
| Commissions (5 %) | 133 200 | 192 000 |
| Transport (2 DH) | 133 200 | 192 000 |
| Frais fixes | 250 000 | 250 000 |
| **Total des frais** | **516 400** | **634 000** |
| Part du CA | 19,4 % | 16,5 % |

La part des frais baisse en haute saison parce que les frais fixes sont répartis sur plus de cartons. Ce n'est pas un gain d'efficience.

</details>

### Exercice 6 — Cas de synthèse : capacité, goulot et décision

Un fabricant de matelas de Sefrou prévoit de vendre 15 800 matelas. Stock initial : 600 ; stock final souhaité : 500. Chaque matelas demande 0,3 heure de découpe, 0,6 heure de pressage et 2,5 heures de main-d'œuvre. Capacités machine : découpe 5 200 heures ; pressage 9 000 heures. L'atelier emploie 24 ouvriers, 230 jours par an à 8,8 heures ; absentéisme 6 % ; temps improductif 12 % du temps restant. Marge sur coût variable : 60 DH par matelas.

1. Calculez la production demandée.
2. Calculez les heures productives de main-d'œuvre et la production possible de chaque ressource. Où est le goulot ?
3. Pour combler le manque, trois solutions : heures supplémentaires au pressage (surcoût de 35 DH par heure de machine), sous-traitance (surcoût de 25 DH par matelas) ou renoncer aux ventes manquantes. Laquelle choisir ?

<details><summary>Voir le corrigé</summary>

**1)** Production : $15\,800 + 500 - 600 = \mathbf{15\,700}$ matelas.

**2)** Main-d'œuvre : $230 \times 8{,}8 = 2\,024$ h par ouvrier ; $2\,024 \times 0{,}94 \times 0{,}88 \approx 1\,674{,}25$ h productives ; pour 24 ouvriers, environ 40 182 h.

| Ressource | Capacité (h) | Temps par matelas | Production possible |
|---|---:|---:|---:|
| Découpe | 5 200 | 0,3 | 17 333 |
| **Pressage** | **9 000** | **0,6** | **15 000** |
| Main-d'œuvre | 40 182 | 2,5 | 16 072 |

Le goulot est le **pressage** : il manque $15\,700 - 15\,000 = 700$ matelas.

**3)**
- Heures supplémentaires : $700 \times 0{,}6 = 420$ h, soit $420 \times 35 = 14\,700$ DH ;
- sous-traitance : $700 \times 25 = 17\,500$ DH ;
- renoncer : perte de marge de $700 \times 60 = 42\,000$ DH.

On choisit les **heures supplémentaires** (21 DH par matelas), à condition que la presse supporte ces heures sans panne et que les limites légales de durée du travail soient respectées. La sous-traitance reste une bonne solution de secours. La main-d'œuvre suffit : $15\,700 \times 2{,}5 = 39\,250$ h, moins que les 40 182 h disponibles.

</details>
`,
    qcm: [
      { q: "Le premier budget établi dans la hiérarchie budgétaire est en général :", choix: ["Le budget de trésorerie", "Le budget des investissements", "Le budget des ventes", "Le bilan prévisionnel"], bonne: 2, explication: "Les ventes sont la contrainte principale." },
      { q: "Production = ", choix: ["Ventes − stock final + stock initial", "Ventes + stock final − stock initial", "Ventes + stock initial", "Stock final − ventes"], bonne: 1, explication: "On produit ce qu'on vend, plus ce qu'on veut garder en stock, moins ce qu'on a déjà." },
      { q: "Dans la méthode des moindres carrés, b est égal à :", choix: ["Σy / n", "ȳ + a x̄", "a / x̄", "ȳ − a x̄"], bonne: 3, explication: "La droite passe par le point moyen." },
      { q: "La somme des coefficients saisonniers trimestriels doit être égale à :", choix: ["4", "1", "12", "100"], bonne: 0, explication: "Leur moyenne vaut 1." },
      { q: "Prévision annuelle 200 000, coefficient du T3 = 1,2. Prévision du T3 ?", choix: ["240 000", "166 667", "50 000", "60 000"], bonne: 3, explication: "200 000 / 4 × 1,2 = 60 000." },
      { q: "En présence d'un facteur rare, on privilégie le produit qui a :", choix: ["La plus forte marge unitaire", "Le prix le plus élevé", "La plus forte marge par unité de facteur rare", "La plus forte demande"], bonne: 2, explication: "C'est l'unité de facteur rare qui limite la production." },
      { q: "La lettre de cadrage budgétaire est émise par :", choix: ["La direction générale", "Les chefs d'atelier", "Les clients", "Le commissaire aux comptes"], bonne: 0, explication: "Elle fixe les hypothèses et les objectifs." },
      { q: "Achats = ", choix: ["Consommations − stock final", "Consommations + stock final − stock initial", "Production × prix", "Ventes − stocks"], bonne: 1, explication: "Même logique que pour la production." },
      { q: "D = 12 000 unités, Cp = 500 DH, Cs = 3 DH. Quantité économique ?", choix: ["1 000", "4 000", "2 000", "6 000"], bonne: 2, explication: "√(2 × 12 000 × 500 / 3) = √4 000 000 = 2 000." },
      { q: "Lisser la production d'une activité saisonnière implique :", choix: ["Aucun stock", "L'arrêt des ventes", "Des capacités doublées", "Des stocks constitués en basse saison"], bonne: 3, explication: "On produit régulièrement et on stocke pour la haute saison." },
      { q: "α = 0,2 ; ventes réelles 300 ; prévision de la période 250. La prévision suivante est de :", choix: ["290", "260", "275", "250"], bonne: 1, explication: "0,2 × 300 + 0,8 × 250 = 260." },
      { q: "Trois ateliers permettent de produire 12 000, 9 500 et 11 000 unités. Le goulot limite la production à :", choix: ["12 000", "11 000", "9 500", "10 833"], bonne: 2, explication: "C'est la plus petite capacité qui compte." },
      { q: "Quand les ventes augmentent d'un pourcentage constant, on utilise de préférence :", choix: ["Un ajustement exponentiel", "Une droite", "Une moyenne simple", "Le coefficient saisonnier seul"], bonne: 0, explication: "On ramène la courbe à une droite avec les logarithmes." },
    ],
  },

  6: {
    titre: "Le budget de trésorerie",
    description: "Budget de trésorerie mensuel : encaissements, décaissements, budget de TVA, acomptes d'IS, passage du résultat à la trésorerie, exercices corrigés.",
    resume: md`
## L'essentiel — Le budget de trésorerie

- Dernier maillon de la chaîne budgétaire : il traduit les autres budgets en **encaissements** et **décaissements**, mois par mois.
- Objectifs : **anticiper** les besoins, **placer** les excédents, **vérifier** la cohérence des budgets.
- Ordre : budget des encaissements → **budget de TVA** → budget des décaissements → budget de trésorerie.
- **Trésorerie fin = trésorerie début + encaissements − décaissements.**
- Tout en **TTC** pour les opérations soumises à TVA ; **jamais** d'amortissements ni de provisions ; ne pas oublier les créances et dettes du **bilan d'ouverture**.
- **TVA due** = collectée − déductible (y compris sur immobilisations) − crédit reporté ; payée le **mois suivant** (déclaration mensuelle). Taux normal : 20 %.
- Au Maroc, TVA en principe exigible à l'**encaissement**, option possible pour les **débits** (hypothèse à préciser).
- Trésorerie négative : découvert, crédit de campagne, escompte, affacturage (ponctuel) ; réduction du BFR, emprunt, crédit-bail, capital (durable).
- Les soldes non encaissés ou non payés (créances, dettes, TVA due) passent au **bilan prévisionnel**.
- **IS** : quatre acomptes de 25 % de l'impôt de l'exercice précédent (fin mars, juin, septembre, décembre), puis régularisation avant fin mars.
- **Du résultat à la trésorerie** : + dotations − hausse des créances et des stocks + hausse des dettes − investissements + financements.
- Écart de trésorerie : d'**activité** (l'argent ne viendra pas), de **délai** (il viendra plus tard) ou de **coût**.
`,
    exercices: md`
### Exercice 2 — Budget de TVA avec crédit de TVA

Une entreprise de Salé prévoit (en DH) :

| | Mois 1 | Mois 2 | Mois 3 |
|---|---:|---:|---:|
| TVA collectée | 60 000 | 70 000 | 80 000 |
| TVA déductible sur achats et charges | 40 000 | 45 000 | 48 000 |
| TVA déductible sur immobilisations | 50 000 | — | — |

1. Établissez le budget de TVA et indiquez les montants à payer et leur mois de paiement (paiement le mois suivant).
2. Pourquoi un investissement peut-il améliorer temporairement la trésorerie liée à la TVA ?

<details><summary>Voir le corrigé</summary>

**1)**

| | Mois 1 | Mois 2 | Mois 3 |
|---|---:|---:|---:|
| TVA collectée | 60 000 | 70 000 | 80 000 |
| − TVA déductible (achats, charges) | 40 000 | 45 000 | 48 000 |
| − TVA déductible (immobilisations) | 50 000 | — | — |
| − Crédit de TVA reporté | — | 30 000 | 5 000 |
| **= TVA due (crédit si négatif)** | **crédit 30 000** | **crédit 5 000** | **27 000** |

Aucun paiement aux mois 2 et 3 ; **27 000 DH** payés au mois 4.

**2)** La TVA payée au fournisseur de l'équipement est **récupérée** par imputation sur la TVA collectée des mois suivants : l'entreprise n'en supporte le coût que pendant quelques semaines. Mais elle doit d'abord décaisser le prix TTC : c'est un besoin de trésorerie temporaire, qui se résorbe au fil des déclarations.

</details>

### Exercice 3 — Encaissements avec plusieurs délais

Une entreprise de Tétouan encaisse ses ventes à 30 % au comptant, 50 % à 30 jours et 20 % à 60 jours. Ventes TTC prévues : janvier 360 000 DH ; février 420 000 DH ; mars 480 000 DH. Au 31 décembre, les créances clients s'élèvent à 291 000 DH : 60 000 DH sur les ventes de novembre (encaissables en janvier) et 231 000 DH sur les ventes de décembre (165 000 DH en janvier, 66 000 DH en février).

1. Établissez le budget des encaissements de janvier à mars.
2. Calculez les créances clients au 31 mars et vérifiez.

<details><summary>Voir le corrigé</summary>

**1)**

| | Janvier | Février | Mars |
|---|---:|---:|---:|
| Créances de novembre | 60 000 | | |
| Créances de décembre | 165 000 | 66 000 | |
| Ventes de janvier (360 000) | 108 000 | 180 000 | 72 000 |
| Ventes de février (420 000) | | 126 000 | 210 000 |
| Ventes de mars (480 000) | | | 144 000 |
| **Total** | **333 000** | **372 000** | **426 000** |

**2)** Créances au 31 mars : 20 % des ventes de février ($84\,000$) + 70 % des ventes de mars ($336\,000$) $= \mathbf{420\,000\ DH}$.
Vérification : $291\,000 + (360\,000 + 420\,000 + 480\,000) - (333\,000 + 372\,000 + 426\,000) = 291\,000 + 1\,260\,000 - 1\,131\,000 = 420\,000$ ✔.

</details>

### Exercice 4 — Débits ou encaissements ?

Une société de services d'Ifrane vend (HT) pour 200 000 DH en avril, 240 000 DH en mai et 300 000 DH en juin. Les clients paient 40 % au comptant et 60 % à 30 jours. Au 31 mars, il reste à encaisser 108 000 DH HT sur les ventes de mars. TVA : 20 %.

1. Calculez la TVA collectée exigible chaque mois sous le régime des débits, puis sous celui des encaissements.
2. Quel est l'avantage de trésorerie du régime des encaissements sur le trimestre ?

<details><summary>Voir le corrigé</summary>

**1)**

| | Avril | Mai | Juin | Total |
|---|---:|---:|---:|---:|
| **Débits** : ventes HT × 20 % | 40 000 | 48 000 | 60 000 | **148 000** |
| Encaissements HT | $80\,000 + 108\,000 = 188\,000$ | $96\,000 + 120\,000 = 216\,000$ | $120\,000 + 144\,000 = 264\,000$ | 668 000 |
| **Encaissements** × 20 % | 37 600 | 43 200 | 52 800 | **133 600** |

**2)** L'avantage est de $148\,000 - 133\,600 = \mathbf{14\,400\ DH}$ de TVA versée plus tard. Il correspond à la hausse des créances : $(180\,000 - 108\,000) \times 20\,\% = 14\,400$ DH ✔. Plus les ventes à crédit progressent, plus le régime des encaissements protège la trésorerie.

</details>

### Exercice 5 — L'IS dans le budget

Une société d'Oujda a payé un IS de 480 000 DH pour N − 1. Son IS de N s'élève à 420 000 DH.

1. Donnez le montant et les échéances des acomptes versés en N.
2. Y a-t-il un complément à payer ? Que devient la différence ?
3. Combien la société verse-t-elle en mars N + 1 si l'excédent est imputé sur le premier acompte ?

<details><summary>Voir le corrigé</summary>

**1)** Quatre acomptes de $480\,000 \times 25\,\% = \mathbf{120\,000\ DH}$, avant la fin de mars, juin, septembre et décembre N, soit 480 000 DH.

**2)** L'impôt dû (420 000 DH) est inférieur aux acomptes versés : pas de complément, mais un **excédent** de $480\,000 - 420\,000 = 60\,000$ DH, imputé sur les acomptes suivants.

**3)** Premier acompte de N + 1 : $420\,000 \times 25\,\% = 105\,000$ DH. Versement de mars : $105\,000 - 60\,000 = \mathbf{45\,000\ DH}$. Dans le budget de N + 1, les trois autres échéances restent à 105 000 DH.

</details>

### Exercice 6 — Cas de synthèse : une activité saisonnière à Marrakech

« Fraîcheur du Haouz » vend des climatiseurs. Prévisions HT :

| | Avril | Mai | Juin | Juillet |
|---|---:|---:|---:|---:|
| Ventes | 150 000 | 200 000 | 400 000 | 600 000 |
| Achats | 160 000 | 350 000 | 380 000 | 180 000 |

Ventes encaissées à 70 % au comptant et 30 % à 30 jours ; achats payés à 30 jours. Personnel (salaires et charges) : 55 000 DH par mois. Autres charges : 15 000 DH HT par mois, payées comptant. TVA à 20 %, option pour les débits, TVA déductible calculée sur les achats du mois (hypothèse) ; TVA due d'avril : 12 000 DH, payée en mai. Trésorerie au 30 avril : 70 000 DH.

1. Établissez le budget de TVA de mai à juillet.
2. Établissez le budget de trésorerie de mai à juillet.
3. Le fournisseur accepte que la moitié des achats de mai soit payée à 60 jours. Quel est l'effet ? Est-ce suffisant ?

<details><summary>Voir le corrigé</summary>

**1) Budget de TVA**

| | Mai | Juin | Juillet |
|---|---:|---:|---:|
| TVA collectée | 40 000 | 80 000 | 120 000 |
| − TVA sur achats | 70 000 | 76 000 | 36 000 |
| − TVA sur autres charges | 3 000 | 3 000 | 3 000 |
| − Crédit reporté | — | 33 000 | 32 000 |
| **TVA due** | 0 | 0 | **49 000** (payée en août) |
| Crédit à reporter | 33 000 | 32 000 | — |

**2) Budget de trésorerie (TTC)**

| | Mai | Juin | Juillet |
|---|---:|---:|---:|
| Ventes du mois (70 %) | 168 000 | 336 000 | 504 000 |
| Ventes du mois précédent (30 %) | 54 000 | 72 000 | 144 000 |
| **Encaissements** | **222 000** | **408 000** | **648 000** |
| Achats du mois précédent | 192 000 | 420 000 | 456 000 |
| Personnel | 55 000 | 55 000 | 55 000 |
| Autres charges | 18 000 | 18 000 | 18 000 |
| TVA due du mois précédent | 12 000 | 0 | 0 |
| **Décaissements** | **277 000** | **493 000** | **529 000** |
| Trésorerie de début | 70 000 | 15 000 | − 70 000 |
| **Trésorerie de fin** | **15 000** | **− 70 000** | **49 000** |

Le stock de la saison se paie en juin, avant les grosses ventes de juillet : la trésorerie tombe à − 70 000 DH.

**3)** Les achats de mai s'élèvent à 420 000 DH TTC ; la moitié, 210 000 DH, passe de juin à juillet.
- Fin juin : $-70\,000 + 210\,000 = \mathbf{+\,140\,000\ DH}$ ;
- fin juillet : inchangé, **49 000 DH**, puisque le paiement est seulement décalé.

C'est suffisant et gratuit si le fournisseur ne facture pas d'intérêts. Il faut quand même surveiller août : la TVA de juillet (49 000 DH) sera à payer alors que les ventes baisseront.

</details>
`,
    qcm: [
      { q: "Le budget de trésorerie est établi :", choix: ["En premier dans la hiérarchie budgétaire", "Sans tenir compte des ventes", "Uniquement en fin d'année", "En dernier, à partir des autres budgets"], bonne: 3, explication: "Il traduit tous les budgets en flux monétaires." },
      { q: "Dans le budget de trésorerie, les ventes sont retenues :", choix: ["HT", "Au coût de revient", "TTC", "Hors délais"], bonne: 2, explication: "Le client paie le prix TTC." },
      { q: "Les dotations aux amortissements figurent dans le budget de trésorerie :", choix: ["Jamais", "En encaissements", "En décaissements", "Seulement en décembre"], bonne: 0, explication: "Ce sont des charges calculées, sans flux de trésorerie." },
      { q: "TVA collectée 50 000, TVA déductible 35 000. TVA due :", choix: ["85 000", "15 000", "35 000", "− 15 000"], bonne: 1, explication: "50 000 − 35 000 = 15 000, payée le mois suivant." },
      { q: "Un crédit de TVA apparaît lorsque :", choix: ["La TVA déductible dépasse la TVA collectée", "La TVA collectée dépasse la TVA déductible", "Les ventes augmentent", "L'entreprise ne vend rien à crédit"], bonne: 0, explication: "Il est reporté sur les mois suivants." },
      { q: "Ventes TTC de mars 600 000 DH, 40 % au comptant et 60 % à 30 jours. Encaissement de mars sur ces ventes ?", choix: ["600 000", "0", "360 000", "240 000"], bonne: 3, explication: "40 % × 600 000 = 240 000 ; le reste en avril." },
      { q: "Une trésorerie négative ponctuelle se finance plutôt par :", choix: ["Une augmentation de capital", "Un découvert ou un crédit de campagne", "Un emprunt à 15 ans", "La vente de l'usine"], bonne: 1, explication: "Un besoin court appelle un financement court." },
      { q: "Les créances clients du bilan d'ouverture :", choix: ["Sont ignorées", "Sont des décaissements", "Sont encaissées pendant la période budgétée", "Vont en capitaux propres"], bonne: 2, explication: "Elles alimentent les premiers encaissements." },
      { q: "Au Maroc, sauf option, la TVA est exigible :", choix: ["À la commande", "En fin d'année", "À la livraison uniquement", "À l'encaissement"], bonne: 3, explication: "L'option pour les débits est possible." },
      { q: "La trésorerie de fin de mois est égale à :", choix: ["Trésorerie de début + encaissements − décaissements", "Encaissements − décaissements", "Résultat du mois", "Ventes − achats"], bonne: 0, explication: "On part de la trésorerie disponible en début de mois." },
      { q: "L'IS de N − 1 est de 200 000 DH. Chaque acompte de N est de :", choix: ["200 000 DH", "100 000 DH", "40 000 DH", "50 000 DH"], bonne: 3, explication: "25 % de l'impôt de l'exercice précédent." },
      { q: "Résultat 100 000 DH, dotations 20 000 DH, hausse des créances 50 000 DH, aucun autre mouvement. La trésorerie varie de :", choix: ["+ 70 000 DH", "+ 170 000 DH", "+ 30 000 DH", "+ 100 000 DH"], bonne: 0, explication: "100 000 + 20 000 − 50 000 = 70 000 DH." },
      { q: "Un client paie en mai une facture prévue en avril. C'est un écart :", choix: ["D'activité", "De coût", "De délai", "De composition"], bonne: 2, explication: "L'argent est décalé, il n'est pas perdu." },
    ],
  },

  7: {
    titre: "Les tableaux de bord de gestion",
    description: "Tableaux de bord de gestion : indicateurs, fiche d'indicateur, démarche OVAR, balanced scorecard, carte stratégique, reporting, exercices corrigés.",
    resume: md`
## L'essentiel — Les tableaux de bord

- **Tableau de bord** : quelques indicateurs (5 à 10), financiers **et** non financiers, **rapides**, **personnalisés**, orientés vers l'**action**.
- Différences : le budget contrôle en valeurs après clôture ; le **reporting** rend compte à la hiérarchie ; le tableau de bord sert à **piloter**.
- Indicateurs de **résultat** (après coup) et de **pilotage** (avancés, pour agir avant).
- Qualités : pertinent, mesurable, fiable, compréhensible, rapide, peu coûteux, **maîtrisable** par le responsable.
- Démarche **OVAR** : Objectifs → Variables d'action (facteurs clés de succès) → Responsables → indicateurs et cibles.
- Présentation : réalisé, objectif, écart, **feux tricolores**, tendances, commentaires et actions.
- **Balanced scorecard** (Kaplan et Norton) : axes **financier**, **clients**, **processus internes**, **apprentissage organisationnel**, reliés par des relations de cause à effet (carte stratégique).
- Exemples : RevPAR = taux d'occupation × prix moyen ; TRS = disponibilité × performance × qualité.
- Limites : trop d'indicateurs, indicateurs non maîtrisables, effets pervers.
- **Fiche d'indicateur** : formule, source, fréquence, responsable, cible, seuils et limites, pour que tout le monde mesure la même chose.
- **Grille OVAR** : objectifs en colonnes, variables d'action en lignes ; un objectif sans croix est un vœu, une variable à plusieurs croix est prioritaire.
`,
    exercices: md`
### Exercice 2 — Choisir les indicateurs d'un directeur d'usine

Le directeur d'une usine de câblage automobile de Kénitra a trois objectifs : respecter les délais de livraison du constructeur, réduire les coûts de production de 5 %, garantir un niveau de qualité « zéro défaut ».

1. Proposez deux indicateurs par objectif, en distinguant indicateurs de résultat et de pilotage.
2. Proposez un indicateur par axe du balanced scorecard.

<details><summary>Voir le corrigé</summary>

**1)**

| Objectif | Indicateur de résultat | Indicateur de pilotage |
|---|---|---|
| Délais | Taux de livraisons à l'heure (%) | Retard du planning de production (heures), taux de disponibilité des composants |
| Coûts | Coût de production par faisceau (DH) | Taux de rebut, heures supplémentaires, TRS des machines |
| Qualité | Nombre de pièces défectueuses par million (ppm) chez le client | Taux de défauts détectés en contrôle interne, heures de formation qualité |

**2)** Financier : coût par faisceau ou marge par contrat. Clients : taux de service (livraisons à l'heure), ppm client. Processus internes : TRS, taux de rebut. Apprentissage : heures de formation par opérateur, taux de rotation du personnel (élevé dans ce secteur, il dégrade la qualité).

</details>

### Exercice 3 — Calculer un taux de rendement synthétique (TRS)

Une machine de découpe est ouverte 480 minutes par jour. Elle a subi 60 minutes d'arrêts (pannes, changements de série). Sa cadence nominale est d'une pièce par minute. Elle a produit 378 pièces, dont 360 bonnes.

1. Calculez le taux de disponibilité, le taux de performance et le taux de qualité.
2. Calculez le TRS et vérifiez-le par un calcul direct.
3. Quel levier d'amélioration est prioritaire ?

<details><summary>Voir le corrigé</summary>

**1)** Temps de fonctionnement : $480 - 60 = 420$ min.
- Disponibilité : $420 / 480 = \mathbf{87{,}5\,\%}$ ;
- Performance : $378 / 420 = \mathbf{90\,\%}$ (la machine aurait pu produire 420 pièces en 420 minutes) ;
- Qualité : $360 / 378 \approx \mathbf{95{,}2\,\%}$.

**2)** $TRS = 0{,}875 \times 0{,}90 \times 0{,}952 \approx \mathbf{75\,\%}$. Calcul direct : pièces bonnes / pièces possibles sur le temps d'ouverture $= 360 / 480 = 75\,\%$ ✔.

**3)** La plus grosse perte vient de la **disponibilité** (60 minutes d'arrêt, soit 12,5 %) : réduire les temps de changement de série (méthode SMED) et la maintenance préventive sont les leviers prioritaires.

</details>

### Exercice 4 — Une fiche d'indicateur mal rédigée

Une messagerie de Casablanca annonce un taux de livraison à temps de 95 %. En mars, elle a pris en charge 1 680 colis ; 1 596 ont été remis au client le jour promis ; 60 l'ont été avec un jour de retard ; 24 sont revenus au dépôt (adresse fausse, client absent).

1. Retrouvez le calcul des 95 %. Que devient le taux si l'on exclut les colis revenus au dépôt ?
2. Laquelle des deux définitions retenir ? Pourquoi faut-il l'écrire ?
3. Rédigez la fiche de l'indicateur (formule, source, fréquence, responsable, cible et seuils).

<details><summary>Voir le corrigé</summary>

**1)** $1\,596 / 1\,680 = \mathbf{95\,\%}$. Sans les retours : $1\,596 / (1\,680 - 24) = 1\,596 / 1\,656 \approx \mathbf{96{,}4\,\%}$.

**2)** Du point de vue du client, un colis non livré est un échec : la première définition est plus **exigeante** et plus honnête. La seconde mesure mieux le travail des chauffeurs, qui ne sont pas responsables d'une adresse fausse. Les deux se défendent, mais il faut en choisir **une** et l'écrire : sinon, chaque dépôt prendra celle qui l'avantage et les comparaisons seront fausses.

**3)** Fiche possible :
- *Objectif* : tenir la promesse faite au client ;
- *formule* : colis remis le jour promis / colis pris en charge ;
- *source* : lecture du code à la remise, enregistrée par l'application du chauffeur ;
- *fréquence* : quotidienne, avec un cumul mensuel ;
- *responsable* : chef de dépôt ;
- *cible* 97 %, orange sous 97 %, rouge sous 94 %. Le résultat de mars est donc **orange** ;
- *indicateur associé* : taux de retour au dépôt ($24 / 1\,680 \approx 1{,}4\,\%$).

</details>

### Exercice 5 — Commenter un reporting

Résultats de juin d'une filiale de Tanger (en milliers de DH) :

| | Réel | Budget |
|---|---:|---:|
| Chiffre d'affaires | 3 150 | 3 000 |
| Coûts variables | 2 016 | 1 860 |
| Charges fixes | 690 | 700 |

1. Complétez le tableau (marge, résultat, écarts en valeur et en %).
2. Calculez le taux de marge sur coût variable réel et prévu.
3. Rédigez le commentaire en trois phrases : fait, cause probable, action.

<details><summary>Voir le corrigé</summary>

**1)**

| | Réel | Budget | Écart | Écart en % |
|---|---:|---:|---:|---:|
| Chiffre d'affaires | 3 150 | 3 000 | + 150 | + 5 % |
| Coûts variables | 2 016 | 1 860 | + 156 | + 8,4 % |
| Marge sur coût variable | 1 134 | 1 140 | − 6 | − 0,5 % |
| Charges fixes | 690 | 700 | − 10 | − 1,4 % |
| **Résultat** | **444** | **440** | **+ 4** | **+ 0,9 %** |

**2)** Réel : $1\,134 / 3\,150 = 36\,\%$ ; budget : $1\,140 / 3\,000 = 38\,\%$.

**3)** « Le résultat de juin est conforme au budget (+ 0,9 %), mais le chiffre d'affaires progresse de 5 % sans apporter de marge supplémentaire. Le taux de marge a perdu deux points, probablement à cause de remises accordées pour vendre plus ou d'une hausse des matières. Le contrôleur décomposera l'écart en prix, volume et coûts d'ici au 10 juillet ; en attendant, toute remise supérieure à 3 % demande l'accord du directeur. »

Avec le taux prévu, la marge aurait été de $3\,150 \times 38\,\% = 1\,197$ : la filiale a donc « perdu » 63 000 DH que le résultat global ne montre pas.

</details>

### Exercice 6 — Cas de synthèse : une ligne d'autocars au départ de Fès

Une compagnie exploite une ligne de 300 km avec des autocars de 44 places. En avril : 180 voyages, 5 940 voyageurs, recettes 594 000 DH, coûts 502 200 DH, 27 départs en retard. Objectifs : taux de remplissage 80 %, prix moyen 95 DH, coût au kilomètre 9,20 DH, départs à l'heure 90 %.

1. Calculez pour avril le taux de remplissage, le prix moyen, la recette et le coût au kilomètre, le taux de départs à l'heure.
2. Présentez le tableau de bord avec des feux (vert : objectif atteint ; orange : écart défavorable de 5 % au plus ; rouge : au-delà).
3. Construisez une carte stratégique en quatre lignes, de l'apprentissage au résultat financier.
4. Quelle variable d'action traiter en premier ?

<details><summary>Voir le corrigé</summary>

**1)** Places offertes : $180 \times 44 = 7\,920$ ; kilomètres : $180 \times 300 = 54\,000$.
- Remplissage : $5\,940 / 7\,920 = \mathbf{75\,\%}$ ;
- prix moyen : $594\,000 / 5\,940 = \mathbf{100\ DH}$ ;
- recette au km : $594\,000 / 54\,000 = \mathbf{11\ DH}$ ; coût au km : $502\,200 / 54\,000 = \mathbf{9{,}30\ DH}$ ;
- départs à l'heure : $(180 - 27) / 180 = \mathbf{85\,\%}$.

**2)**

| Indicateur | Objectif | Réalisé | Écart | Feu |
|---|---:|---:|---:|:--:|
| Remplissage | 80 % | 75 % | − 6,3 % | 🔴 |
| Prix moyen | 95 DH | 100 DH | + 5,3 % | 🟢 |
| Coût au km | 9,20 DH | 9,30 DH | + 1,1 % | 🟠 |
| Départs à l'heure | 90 % | 85 % | − 5,6 % | 🔴 |

**3)**

| Axe | Objectif | Indicateur |
|---|---|---|
| Apprentissage | Former les mécaniciens à l'entretien préventif | Heures de formation par mécanicien |
| Processus internes | Réduire les pannes et partir à l'heure | Départs à l'heure |
| Clients | Regagner les voyageurs perdus | Remplissage, réclamations |
| Financier | Augmenter le résultat de la ligne | Recette moins coût, par km |

**4)** La **ponctualité**. Elle est rouge et elle prépare le remplissage : un voyageur qui a attendu une heure choisira un autre transport. Le prix, supérieur à l'objectif, peut aussi expliquer des places vides. Au prix d'avril, atteindre 80 % de remplissage donnerait $7\,920 \times 80\,\% \times 100 = 633\,600$ DH de recettes, soit $39\,600$ DH de plus pour des coûts presque identiques.

</details>
`,
    qcm: [
      { q: "Un tableau de bord se caractérise d'abord par :", choix: ["Un petit nombre d'indicateurs rapides, orientés action", "L'exhaustivité des informations", "Des données uniquement financières", "Une publication annuelle"], bonne: 0, explication: "Il doit se lire en quelques secondes." },
      { q: "Un indicateur de pilotage (avancé) :", choix: ["Constate le résultat après coup", "Remplace le budget", "Est toujours financier", "Mesure un facteur qui prépare le résultat, pour agir à temps"], bonne: 3, explication: "Par exemple le taux de panne avant le coût de production." },
      { q: "Le reporting est destiné principalement :", choix: ["Au responsable lui-même", "À la hiérarchie ou à la maison mère", "Aux clients", "Aux fournisseurs"], bonne: 1, explication: "Il rend compte des résultats." },
      { q: "Les quatre axes du balanced scorecard sont :", choix: ["Ventes, achats, production, stocks", "Coûts, délais, qualité, prix", "Financier, clients, processus internes, apprentissage organisationnel", "Court, moyen, long terme, stratégie"], bonne: 2, explication: "Kaplan et Norton, 1992." },
      { q: "La démarche OVAR signifie :", choix: ["Organisation, Valeur, Analyse, Résultat", "Objectifs, Variables d'Action, Responsables", "Objectifs, Ventes, Achats, Rentabilité", "Opérations, Volumes, Actifs, Ratios"], bonne: 1, explication: "Elle relie les objectifs aux leviers d'action et aux responsables." },
      { q: "Hôtel de 100 chambres, 30 jours, 2 400 nuitées vendues à 800 DH. RevPAR ?", choix: ["640 DH", "800 DH", "2 400 DH", "80 %"], bonne: 0, explication: "Taux d'occupation 80 % × 800 = 640 DH." },
      { q: "Un bon indicateur doit être maîtrisable par le responsable car :", choix: ["C'est plus joli", "Cela réduit les coûts", "On ne peut juger quelqu'un que sur ce qu'il peut influencer", "La loi l'impose"], bonne: 2, explication: "Principe de contrôlabilité." },
      { q: "Un effet pervers d'indicateur est illustré par :", choix: ["Un indicateur de satisfaction", "Un feu vert", "Un indicateur de ventes", "Un centre d'appels jugé sur la durée des appels qui raccroche trop vite"], bonne: 3, explication: "L'indicateur dégrade la qualité qu'il devait servir." },
      { q: "Le taux de rendement synthétique (TRS) est :", choix: ["Disponibilité × performance × qualité", "Disponibilité + performance + qualité", "Pièces produites / pièces bonnes", "Temps d'arrêt / temps d'ouverture"], bonne: 0, explication: "Il combine les trois sources de pertes." },
      { q: "Dans le balanced scorecard, les heures de formation relèvent de l'axe :", choix: ["Financier", "Apprentissage organisationnel", "Processus internes", "Clients"], bonne: 1, explication: "Elles préparent la performance future." },
      { q: "Dans une grille OVAR, un objectif sans aucune croix signifie :", choix: ["Que l'objectif est atteint", "Qu'aucune variable d'action ne permet de l'atteindre", "Que l'objectif est financier", "Que le responsable est absent"], bonne: 1, explication: "C'est un vœu : il manque un moyen d'action." },
      { q: "La carte stratégique sert à :", choix: ["Situer les agences sur une carte", "Lister les indicateurs par ordre alphabétique", "Présenter l'organigramme", "Montrer les liens de cause à effet entre les quatre axes"], bonne: 3, explication: "De l'apprentissage vers les processus, les clients et les résultats." },
      { q: "Un entrepôt a livré 800 commandes, dont 744 complètes et à temps. Le taux de service est de :", choix: ["93 %", "107,5 %", "95 %", "56 %"], bonne: 0, explication: "744 / 800 = 93 %." },
    ],
  },

  8: {
    titre: "Le seuil de rentabilité en contrôle de gestion",
    description: "Seuil de rentabilité et budget : résultat cible, simulations, sensibilité, scénarios, paliers, seuil multiproduit et panier type, exercices corrigés.",
    resume: md`
## L'essentiel — Seuil de rentabilité et budget

- Modèle CVP : $R = Q \times m - CF$, avec $m = p - v$ ; $Q_{SR} = CF/m$ ; $SR = CF/t$.
- **Volume pour un résultat cible** : $Q^* = \dfrac{CF + R^*}{m}$ ; pour un résultat **net** : $R^* = RN^* / (1 - \tau)$.
- **Simulations** : baisse de prix ($m$ baisse), publicité ($CF$ monte : $\Delta Q = \Delta CF / m$), automatisation ($CF$ monte, $v$ baisse), hausse d'un coût ($v$ monte), commande spéciale (prix > $v$ ?).
- Volume d'équilibre après baisse de prix : $Q' = (CF + R)/m'$ ; **volume d'indifférence** entre deux structures : $Q = \dfrac{CF_2 - CF_1}{m_2 - m_1}$.
- **Multiproduit** : $t_{moyen} = \sum (\text{part du CA}) \times t_k$ ; un mix qui se dégrade relève le seuil.
- Risque : **marge et indice de sécurité**, **levier opérationnel** ($MCV/R$), analyse de sensibilité, scénarios.
- Limites : charges semi-variables, prix constant, mix constant, pas de stocks, zone de pertinence.
- **Sensibilité** : faire varier une hypothèse à la fois du même pourcentage ; celle qui change le plus le résultat est **critique** (souvent le prix).
- **Scénarios** : espérance $E(R) = \sum p_i R_i$, à lire avec le risque de perte ; **paliers** : un seuil par zone, à vérifier dans la zone.
- **Panier type** : seuil en paniers $= CF /$ marge d'un panier, puis quantités de chaque produit.
`,
    exercices: md`
### Exercice 2 — Trois décisions à tester

On reprend Oriental Céramique ($p = 250$ DH, $v = 150$ DH, $CF = 1\,200\,000$ DH, ventes 15 000 m², capacité 20 000 m²).

1. Une campagne publicitaire coûterait 150 000 DH. Combien de m² supplémentaires doit-elle faire vendre pour être rentable ?
2. Un promoteur immobilier propose d'acheter 2 000 m² à 180 DH, sans effet sur les autres ventes. Faut-il accepter ?
3. Le prix de l'argile augmente : le coût variable passe à 160 DH. Calculez le nouveau seuil et le résultat. Quel prix de vente permettrait de garder un résultat de 300 000 DH ?

<details><summary>Voir le corrigé</summary>

**1)** $150\,000 / 100 = \mathbf{1\,500\ m^2}$ supplémentaires au minimum (+ 10 % de ventes).

**2)** Marge par m² : $180 - 150 = 30$ DH ; gain : $2\,000 \times 30 = \mathbf{+\,60\,000\ DH}$. La capacité est disponible (15 000 + 2 000 < 20 000) et les charges fixes sont déjà couvertes : **accepter**, à condition que ce prix ne soit pas connu des clients habituels.

**3)** $m = 90$ DH ; seuil $= 1\,200\,000 / 90 \approx \mathbf{13\,333\ m^2}$ ; résultat $= 15\,000 \times 90 - 1\,200\,000 = \mathbf{150\,000\ DH}$. Pour 300 000 DH : $m = 1\,500\,000 / 15\,000 = 100$, donc $p = 160 + 100 = \mathbf{260\ DH}$ (hausse de 4 % à répercuter).

</details>

### Exercice 3 — Quand le mix de ventes se dégrade

Une entreprise vend deux produits : A (taux de MCV 40 %) et B (taux de MCV 25 %). Ses charges fixes s'élèvent à 850 000 DH et son CA budgété à 3 000 000 DH, réparti à 60 % pour A et 40 % pour B.

1. Calculez le taux de MCV moyen, le seuil de rentabilité et le résultat budgétés.
2. En fin d'année, le CA est bien de 3 000 000 DH, mais réparti à 40 % pour A et 60 % pour B. Recalculez. Commentez.

<details><summary>Voir le corrigé</summary>

**1)** $t = 0{,}6 \times 40\,\% + 0{,}4 \times 25\,\% = \mathbf{34\,\%}$ ; $SR = 850\,000 / 0{,}34 = \mathbf{2\,500\,000\ DH}$ ; résultat $= 0{,}34 \times 3\,000\,000 - 850\,000 = \mathbf{170\,000\ DH}$.

**2)** $t = 0{,}4 \times 40\,\% + 0{,}6 \times 25\,\% = \mathbf{31\,\%}$ ; $SR = 850\,000 / 0{,}31 \approx \mathbf{2\,741\,935\ DH}$ ; résultat $= 0{,}31 \times 3\,000\,000 - 850\,000 = \mathbf{80\,000\ DH}$.

À chiffre d'affaires identique, le résultat est divisé par plus de deux, parce que les ventes se sont déplacées vers le produit le moins rentable. C'est un **écart de composition** (chapitre 9) : le suivi du seul CA ne suffit pas, il faut suivre le mix.

</details>

### Exercice 4 — Quelle hypothèse surveiller ?

Une société de Sidi Kacem prévoit 50 000 pots de confiture à 40 DH, un coût variable de 26 DH et 560 000 DH de charges fixes.

1. Calculez le résultat budgété et le levier opérationnel.
2. Calculez le résultat pour une dégradation de 10 % de chaque hypothèse (prix, coût variable, volume, charges fixes), une seule à la fois.
3. Classez les hypothèses et calculez le prix critique.

<details><summary>Voir le corrigé</summary>

**1)** Marge unitaire : 14 DH. $R = 50\,000 \times 14 - 560\,000 = 700\,000 - 560\,000 = \mathbf{140\,000\ DH}$. Levier : $700\,000 / 140\,000 = 5$.

**2)**

| Hypothèse | Calcul | Résultat |
|---|---|---:|
| Prix − 10 % (36 DH) | $50\,000 \times 10 - 560\,000$ | − 60 000 |
| Coût variable + 10 % (28,60 DH) | $50\,000 \times 11{,}40 - 560\,000$ | + 10 000 |
| Volume − 10 % (45 000) | $45\,000 \times 14 - 560\,000$ | + 70 000 |
| Charges fixes + 10 % (616 000) | $700\,000 - 616\,000$ | + 84 000 |

**3)** Ordre d'importance : **prix**, coût variable, volume, charges fixes. Prix critique : $26 + 560\,000 / 50\,000 = 26 + 11{,}20 = \mathbf{37{,}20\ DH}$, soit une baisse de 7 %. Une promotion de 10 % sur toute l'année ferait passer la société en perte, sauf si elle augmente beaucoup le volume.

La baisse de volume de 10 % fait perdre 50 % du résultat ($140\,000 \rightarrow 70\,000$) : c'est exactement le levier de 5.

</details>

### Exercice 5 — Faut-il ouvrir une seconde équipe ?

Un atelier de Khémisset vend des lampes avec une marge sur coût variable de 25 DH. Charges fixes : 150 000 DH jusqu'à 8 000 lampes ; 230 000 DH au-delà, jusqu'à 14 000 (seconde équipe).

1. Calculez les seuils de rentabilité des deux zones et le résultat à 8 000 lampes.
2. À partir de quel volume la seconde équipe fait-elle mieux que 8 000 lampes ?
3. Avec la seconde équipe, la demande serait de 8 000 lampes (probabilité 0,3), 10 000 (0,5) ou 13 000 (0,2). Que décider ?

<details><summary>Voir le corrigé</summary>

**1)** Zone 1 : $150\,000 / 25 = \mathbf{6\,000}$ lampes. Zone 2 : $230\,000 / 25 = \mathbf{9\,200}$ lampes (bien au-dessus de 8 000). Résultat à 8 000 lampes : $8\,000 \times 25 - 150\,000 = \mathbf{50\,000\ DH}$.

**2)** Il faut $25\,Q - 230\,000 > 50\,000$, donc $Q > 280\,000 / 25 = \mathbf{11\,200}$ lampes.

**3)** Résultats avec la seconde équipe :
- 8 000 lampes : $200\,000 - 230\,000 = -\,30\,000$ DH ;
- 10 000 lampes : $250\,000 - 230\,000 = +\,20\,000$ DH ;
- 13 000 lampes : $325\,000 - 230\,000 = +\,95\,000$ DH.

$$E(R) = 0{,}3 \times (-30\,000) + 0{,}5 \times 20\,000 + 0{,}2 \times 95\,000 = -9\,000 + 10\,000 + 19\,000 = \mathbf{20\,000\ DH}$$

C'est moins que les 50 000 DH obtenus sans seconde équipe. On **reste à 8 000 lampes** et on sous-traite si la demande augmente. La décision serait à revoir si une grosse commande garantissait plus de 11 200 lampes.

</details>

### Exercice 6 — Cas de synthèse : une coopérative de roses à Kelâat M'Gouna

Une coopérative vend de l'eau de rose (marge sur coût variable 12 DH par flacon) et de la crème (30 DH par pot), dans la proportion budgétée de 4 flacons pour 1 pot. Charges fixes : 702 000 DH. Taux d'impôt supposé : 20 %.

1. Calculez le seuil de rentabilité en paniers, puis en flacons et en pots.
2. Quelles quantités vendre pour un résultat net de 187 200 DH ?
3. En fin d'année, 60 000 unités ont été vendues au total, dans la proportion de 5 flacons pour 1 pot. Calculez le résultat avant impôt et comparez-le à celui du mix budgété.
4. Quel est le nouveau seuil avec ce mix ? Concluez.

<details><summary>Voir le corrigé</summary>

**1)** Marge d'un panier : $4 \times 12 + 30 = 78$ DH. Seuil : $702\,000 / 78 = \mathbf{9\,000}$ paniers, soit **36 000 flacons** et **9 000 pots**.

**2)** Résultat avant impôt : $187\,200 / 0{,}8 = 234\,000$ DH. Paniers : $(702\,000 + 234\,000) / 78 = 12\,000$, soit **48 000 flacons** et **12 000 pots** (60 000 unités).

**3)** Avec 5 pour 1 : $60\,000 / 6 = 10\,000$ paniers, soit 50 000 flacons et 10 000 pots. Marge : $50\,000 \times 12 + 10\,000 \times 30 = 600\,000 + 300\,000 = 900\,000$ DH ; résultat : $900\,000 - 702\,000 = \mathbf{198\,000\ DH}$, au lieu de 234 000 DH. Le même nombre d'unités rapporte 36 000 DH de moins : 2 000 pots ont été remplacés par 2 000 flacons, soit $2\,000 \times (30 - 12)$.

**4)** Nouveau panier : $5 \times 12 + 30 = 90$ DH ; seuil : $702\,000 / 90 = \mathbf{7\,800}$ paniers, soit 39 000 flacons et 7 800 pots, donc 46 800 unités au lieu de 45 000. Le mix se dégrade, le seuil monte. La coopérative doit suivre le **nombre de pots vendus**, pas seulement le total des ventes.

</details>
`,
    qcm: [
      { q: "Pour atteindre un résultat avant impôt R*, il faut vendre :", choix: ["CF / m", "(CF + R*) / m", "R* / m", "(CF − R*) / m"], bonne: 1, explication: "La marge doit couvrir les charges fixes et le résultat visé." },
      { q: "Résultat net visé 160 000 DH, IS 20 %. Résultat avant impôt nécessaire ?", choix: ["200 000 DH", "128 000 DH", "192 000 DH", "160 000 DH"], bonne: 0, explication: "160 000 / 0,8 = 200 000 DH." },
      { q: "p = 100, v = 60, CF = 200 000. Une publicité de 40 000 DH doit faire vendre au moins :", choix: ["400 unités", "667 unités", "1 000 unités", "5 000 unités"], bonne: 2, explication: "40 000 / 40 = 1 000 unités." },
      { q: "Une baisse de prix est intéressante si :", choix: ["Le volume augmente, quelle que soit l'ampleur", "Le seuil baisse", "Les charges fixes baissent", "La hausse de volume compense la baisse de marge unitaire"], bonne: 3, explication: "Il faut comparer les MCV totales avant et après." },
      { q: "Structure 1 : m = 50, CF = 100 000 ; structure 2 : m = 70, CF = 160 000. Volume d'indifférence ?", choix: ["2 000", "2 286", "3 000", "1 000"], bonne: 2, explication: "(160 000 − 100 000) / (70 − 50) = 3 000." },
      { q: "Dans le cas multiproduit, le seuil se calcule avec :", choix: ["La moyenne simple des taux de marge", "Le taux de marge moyen pondéré par le mix des ventes", "Le taux du produit le plus rentable", "Le prix moyen"], bonne: 1, explication: "La pondération suit la part de chaque produit dans le CA." },
      { q: "Si la part du produit le moins rentable augmente, le seuil de rentabilité :", choix: ["Baisse", "Devient nul", "Ne change pas", "Augmente"], bonne: 3, explication: "Le taux de marge moyen diminue." },
      { q: "Un levier opérationnel de 4 signifie qu'une baisse de 5 % du CA entraîne :", choix: ["Une baisse de 20 % du résultat", "Une baisse de 5 % du résultat", "Une hausse de 20 %", "Une baisse de 4 %"], bonne: 0, explication: "4 × 5 % = 20 %." },
      { q: "Une limite du modèle CVP est qu'il suppose :", choix: ["Des charges toutes variables", "Un prix de vente constant quel que soit le volume", "Un résultat toujours positif", "L'absence de charges fixes"], bonne: 1, explication: "En réalité, vendre plus exige souvent des remises." },
      { q: "Une commande spéciale doit être acceptée (capacité libre, sans effet sur les autres ventes) si son prix est :", choix: ["Supérieur au coût complet", "Égal au prix habituel", "Supérieur au coût variable", "Inférieur au coût variable"], bonne: 2, explication: "Toute marge positive augmente le résultat." },
      { q: "Dans une analyse de sensibilité, on fait varier :", choix: ["Toutes les hypothèses ensemble", "Seulement les charges fixes", "Une seule hypothèse à la fois", "Le taux d'impôt uniquement"], bonne: 2, explication: "Pour isoler l'effet de chacune." },
      { q: "Résultats − 20 000 DH (probabilité 0,4) et + 80 000 DH (probabilité 0,6). Le résultat attendu est de :", choix: ["60 000 DH", "40 000 DH", "30 000 DH", "56 000 DH"], bonne: 1, explication: "− 8 000 + 48 000 = 40 000 DH." },
      { q: "Un panier contient 2 A (marge 10 DH) et 1 B (marge 40 DH). CF = 120 000 DH. Le seuil est de :", choix: ["2 400 paniers", "3 000 paniers", "4 000 paniers", "2 000 paniers"], bonne: 3, explication: "120 000 / 60 = 2 000 paniers, soit 4 000 A et 2 000 B." },
    ],
  },

  9: {
    titre: "L'analyse des écarts sur ventes et sur marge",
    description: "Écarts sur chiffre d'affaires et sur marge : prix, volume, composition des ventes, part de marché, tableau de passage au résultat, exercices corrigés.",
    resume: md`
## L'essentiel — Écarts sur ventes et sur marge

- Résultat réel − résultat budgété = **écart sur marge** (commercial) + **écarts sur coûts** (production, structure).
- **Écart sur CA** : $E/\text{prix} = (P_r - P_b) Q_r$ ; $E/\text{volume} = (Q_r - Q_b) P_b$. Pour un produit, positif = **favorable**.
- **Écart sur marge** au **coût standard** : $m_p = P_b - C_s$, $m_r = P_r - C_s$ ; $E/\text{marge} = Q_r m_r - Q_b m_p$.
- $E/\text{marge unitaire} = (m_r - m_p) Q_r$ (= écart sur prix) ; $E/\text{quantité} = (Q_r - Q_b) m_p$.
- Plusieurs produits : marge moyenne préétablie $\bar m_p = \sum Q_b m_p / \sum Q_b$ ; $E/\text{volume global} = (\sum Q_r - \sum Q_b)\,\bar m_p$ ; $E/\text{composition} = \sum Q_r m_p - (\sum Q_r)\,\bar m_p$.
- Un écart de composition défavorable = ventes déplacées vers les produits **les moins rentables**.
- **Tableau de passage** : résultat budgété ± écarts commerciaux ± écarts sur coûts (signe inversé) = résultat réel.
- **CA en trois écarts** : prix, composition $\sum Q_r P_b - (\sum Q_r)\bar P_b$, volume global $(\sum Q_r - \sum Q_b)\bar P_b$ ; par produit avec $Q_m$ = total réel × part budgétée.
- **Marché** : écart sur taille $(M_r - M_b)\,k_b\,m_p$ et sur part de marché $M_r (k_r - k_b)\,m_p$ ; leur somme est l'écart sur quantité.
`,
    exercices: md`
### Exercice 2 — Le tableau de passage

Pour le mois de mai, une entreprise de Meknès avait budgété un résultat de 400 000 DH. L'analyse des écarts a donné (en DH) : écart sur marge unitaire − 42 000 ; écart sur quantité + 20 000 ; écarts sur matières + 15 000 (défavorable) ; écarts sur main-d'œuvre − 6 000 (favorable) ; écarts sur charges indirectes de production + 9 000 (défavorable) ; écart sur charges fixes administratives + 4 000 (défavorable).

1. Présentez le tableau de passage du résultat budgété au résultat réel.
2. Quelle part de l'écart relève de la direction commerciale ?

<details><summary>Voir le corrigé</summary>

**1)**

| Élément | Effet sur le résultat |
|---|---:|
| Résultat budgété | 400 000 |
| Écart sur marge unitaire | − 42 000 |
| Écart sur quantité | + 20 000 |
| Écarts sur matières (charge défavorable) | − 15 000 |
| Écarts sur main-d'œuvre (charge favorable) | + 6 000 |
| Écarts sur charges indirectes (défavorable) | − 9 000 |
| Écart sur charges administratives (défavorable) | − 4 000 |
| **Résultat réel** | **356 000** |

**2)** Écarts commerciaux : $-42\,000 + 20\,000 = -\,22\,000$ DH, soit la moitié de l'écart total ($-44\,000$ DH). L'autre moitié relève de la production (− 18 000 DH nets) et de l'administration (− 4 000 DH).

</details>

### Exercice 3 — Un effet de composition qui annule l'effet volume

Une entreprise vend trois produits aux prix budgétés (aucun écart de prix). Marges unitaires préétablies : A 100 DH, B 60 DH, C 20 DH. Quantités budgétées : A 1 000, B 2 000, C 2 000. Quantités réelles : A 900, B 1 900, C 2 700.

1. Calculez la marge budgétée, la marge réelle et l'écart sur quantité.
2. Décomposez-le en écart sur volume global et écart sur composition. Commentez.

<details><summary>Voir le corrigé</summary>

**1)** Marge budgétée : $100\,000 + 120\,000 + 40\,000 = 260\,000$ DH. Marge réelle : $90\,000 + 114\,000 + 54\,000 = 258\,000$ DH. Écart sur quantité : **− 2 000 DH**.

**2)** $\bar m_p = 260\,000 / 5\,000 = 52$ DH.
- Volume global : $(5\,500 - 5\,000) \times 52 = \mathbf{+\,26\,000\ DH}$ (F) ;
- Composition : $258\,000 - 5\,500 \times 52 = 258\,000 - 286\,000 = \mathbf{-\,28\,000\ DH}$ (D).

L'entreprise a vendu 10 % d'unités en plus, mais la hausse porte entièrement sur C, le produit le moins rentable, au détriment de A et B : la marge baisse légèrement malgré la croissance des volumes.

</details>

### Exercice 4 — Le chiffre d'affaires en trois écarts

Une pâtisserie industrielle de Kénitra vend deux coffrets. Budget : 3 000 coffrets A à 50 DH et 2 000 coffrets B à 100 DH. Réel : 3 100 A à 52 DH et 2 100 B à 96 DH.

1. Calculez l'écart sur chiffre d'affaires et le prix moyen budgété.
2. Décomposez l'écart en prix, composition et volume global.
3. Retrouvez l'écart de composition produit par produit avec les quantités au mix budgété.

<details><summary>Voir le corrigé</summary>

**1)** CA budgété : $150\,000 + 200\,000 = 350\,000$ DH ; CA réel : $161\,200 + 201\,600 = 362\,800$ DH ; écart : $\mathbf{+\,12\,800\ DH}$ (F). Prix moyen budgété : $350\,000 / 5\,000 = 70$ DH.

**2)**
- Prix : $2 \times 3\,100 - 4 \times 2\,100 = 6\,200 - 8\,400 = -\,2\,200$ DH (D) ;
- ventes réelles aux prix budgétés : $155\,000 + 210\,000 = 365\,000$ DH ;
- composition : $365\,000 - 5\,200 \times 70 = 365\,000 - 364\,000 = +\,1\,000$ DH (F) ;
- volume global : $(5\,200 - 5\,000) \times 70 = +\,14\,000$ DH (F) ;
- total : $-2\,200 + 1\,000 + 14\,000 = 12\,800$ DH ✔.

**3)** Quantités au mix budgété (60 % / 40 %) : $A = 3\,120$ ; $B = 2\,080$.
- A : $(3\,100 - 3\,120) \times 50 = -\,1\,000$ DH ;
- B : $(2\,100 - 2\,080) \times 100 = +\,2\,000$ DH ; total : $+\,1\,000$ DH ✔.

La remise de 4 DH sur B a coûté 8 400 DH et n'a presque pas changé la composition des ventes.

</details>

### Exercice 5 — Le marché ou les commerciaux ?

Une société de Casablanca prévoyait de vendre 6 000 imprimantes, soit 15 % d'un marché de 40 000. Marge unitaire préétablie : 80 DH. Le marché n'a atteint que 36 000 unités et la société en a vendu 5 760.

1. Calculez l'écart sur quantité (marge).
2. Décomposez-le en écart sur taille du marché et écart sur part de marché.
3. Faut-il sanctionner l'équipe commerciale ?

<details><summary>Voir le corrigé</summary>

**1)** $(5\,760 - 6\,000) \times 80 = \mathbf{-\,19\,200\ DH}$ (D).

**2)** Part de marché réelle : $5\,760 / 36\,000 = 16\,\%$.
- Taille du marché : $(36\,000 - 40\,000) \times 15\,\% \times 80 = -\,48\,000$ DH (D) ;
- part de marché : $36\,000 \times (16\,\% - 15\,\%) \times 80 = +\,28\,800$ DH (F) ;
- total : $-48\,000 + 28\,800 = -\,19\,200$ DH ✔.

**3)** Non. Le marché a reculé de 10 %, ce que l'équipe ne maîtrise pas. Elle a même **gagné** un point de part de marché, ce qui a limité la perte. C'est la prévision du marché qu'il faut revoir, et l'équipe mérite d'être encouragée.

</details>

### Exercice 6 — Cas de synthèse : du résultat budgété au résultat réel

Une entreprise de Salé fabrique et vend des vestes de travail (pas de stock).

- **Budget** : 2 000 vestes à 300 DH. Coût standard : tissu 3 m à 40 DH ; main-d'œuvre 1,5 h à 32 DH ; centre 1,5 h à 28 DH, dont 8 DH variables (charges fixes 60 000 DH, activité normale 3 000 h). Administration : 100 000 DH.
- **Réel** : 2 100 vestes à 296 DH ; tissu 6 400 m à 41 DH ; main-d'œuvre 3 100 h à 31,50 DH ; centre 88 200 DH pour 3 100 h ; administration 97 000 DH.

1. Calculez le résultat budgété et le résultat réel.
2. Calculez tous les écarts et présentez le tableau de passage.
3. Rédigez une conclusion de quatre lignes pour la direction.

<details><summary>Voir le corrigé</summary>

**1)** Coût standard : $120 + 48 + 42 = 210$ DH ; marge unitaire : 90 DH.

$R_b = 2\,000 \times 90 - 100\,000 = \mathbf{80\,000\ DH}$.

$R_r = 621\,600 - 262\,400 - 97\,650 - 88\,200 - 97\,000 = \mathbf{76\,350\ DH}$.

**2) Tableau de passage**

| Élément | Calcul | Effet sur le résultat |
|---|---|---:|
| **Résultat budgété** | | **80 000** |
| Prix de vente | $(296 - 300) \times 2\,100$ | − 8 400 |
| Quantité vendue | $(2\,100 - 2\,000) \times 90$ | + 9 000 |
| Tissu : quantité | $(6\,400 - 6\,300) \times 40 = 4\,000$ (D) | − 4 000 |
| Tissu : prix | $(41 - 40) \times 6\,400 = 6\,400$ (D) | − 6 400 |
| Main-d'œuvre : temps | $(3\,100 - 3\,150) \times 32 = -\,1\,600$ (F) | + 1 600 |
| Main-d'œuvre : taux | $(31{,}50 - 32) \times 3\,100 = -\,1\,550$ (F) | + 1 550 |
| Centre : budget | $88\,200 - (8 \times 3\,100 + 60\,000) = 3\,400$ (D) | − 3 400 |
| Centre : activité | $84\,800 - 28 \times 3\,100 = -\,2\,000$ (F) | + 2 000 |
| Centre : rendement | $28 \times (3\,100 - 3\,150) = -\,1\,400$ (F) | + 1 400 |
| Administration | $97\,000 - 100\,000 = -\,3\,000$ (F) | + 3 000 |
| **Résultat réel** | | **76 350** ✔ |

**3)** « Le résultat est inférieur de 3 650 DH au budget. La baisse de prix de 4 DH est tout juste compensée par les 100 vestes vendues en plus. Le vrai problème est le **tissu** : 10 400 DH de perte, dont 6 400 DH de prix. L'atelier est efficient (50 heures gagnées, 3 000 DH d'économies avec le centre). Priorité : renégocier le tissu ou trouver un second fournisseur. »

</details>
`,
    qcm: [
      { q: "L'écart sur volume du chiffre d'affaires se calcule par :", choix: ["(Pr − Pb) × Qr", "(Qr − Qb) × Pr", "(Qr − Qb) × Pb", "Qr × Pr − Qb × Pb"], bonne: 2, explication: "Le volume est valorisé au prix budgété." },
      { q: "Pour analyser la marge commerciale, les coûts sont valorisés :", choix: ["Au coût réel", "Au coût standard", "Au prix de vente", "Au coût marginal"], bonne: 1, explication: "Pour ne pas imputer aux commerciaux les écarts de production." },
      { q: "L'écart sur quantité de la marge est valorisé :", choix: ["Au prix budgété", "Au coût standard", "À la marge réelle", "À la marge unitaire préétablie"], bonne: 3, explication: "(Qr − Qb) × mp." },
      { q: "Pour une marge, un écart positif est :", choix: ["Favorable", "Défavorable", "Toujours nul", "Une charge"], bonne: 0, explication: "On a gagné plus que prévu." },
      { q: "L'écart sur marge unitaire est égal :", choix: ["À l'écart sur volume", "À zéro", "À l'écart sur coût", "À l'écart sur prix de vente"], bonne: 3, explication: "Le coût standard est le même dans mr et mp." },
      { q: "Un écart sur composition défavorable signifie :", choix: ["Moins d'unités vendues au total", "Des prix plus bas", "Des ventes déplacées vers les produits les moins rentables", "Des coûts plus élevés"], bonne: 2, explication: "C'est l'effet mix." },
      { q: "mp moyen = 50, Qr total = 4 200, Qb total = 4 000. Écart sur volume global ?", choix: ["+ 10 000", "− 10 000", "+ 200", "210 000"], bonne: 0, explication: "(4 200 − 4 000) × 50 = + 10 000 : favorable." },
      { q: "Dans un tableau de passage, un écart défavorable sur matières :", choix: ["Augmente le résultat", "Diminue le résultat", "N'a pas d'effet", "Relève de la direction commerciale"], bonne: 1, explication: "Une charge plus élevée réduit le résultat." },
      { q: "Commissionner les vendeurs sur le chiffre d'affaires peut provoquer :", choix: ["Un meilleur mix", "Une baisse des volumes", "Un écart de composition défavorable", "Des écarts sur matières"], bonne: 2, explication: "Ils poussent les produits faciles à vendre, pas les plus rentables." },
      { q: "Écart sur volume global + écart sur composition = ", choix: ["Écart sur prix", "Écart sur coûts", "Écart sur CA", "Écart sur quantité"], bonne: 3, explication: "C'est la décomposition de l'écart sur quantité." },
      { q: "Marché prévu 10 000, réel 12 000 ; part prévue 20 % ; marge 50 DH. L'écart sur taille du marché est de :", choix: ["+ 100 000 DH", "+ 20 000 DH", "− 20 000 DH", "+ 120 000 DH"], bonne: 1, explication: "2 000 × 20 % × 50 = + 20 000 DH." },
      { q: "Dans la décomposition du CA en trois écarts, l'écart sur volume global est valorisé :", choix: ["Au prix moyen réel", "À la marge moyenne", "Au prix moyen budgété", "Au coût standard"], bonne: 2, explication: "Le prix moyen est pondéré par les quantités budgétées." },
      { q: "Les ventes de l'entreprise augmentent de 5 % dans un marché en hausse de 12 %. Sa part de marché :", choix: ["Diminue", "Augmente", "Reste stable", "Ne peut pas être évaluée"], bonne: 0, explication: "Elle progresse moins vite que le marché." },
    ],
  },
  10: {
    titre: "Le budget des approvisionnements et le budget des investissements",
    description: "Budget des approvisionnements et des investissements : méthode ABC, lot économique, calendrier des commandes, plan de financement, exercices corrigés.",
    resume: md`
## L'essentiel — Approvisionnements et investissements

- Un stock coûte par sa **passation**, sa **possession** et ses **ruptures** ; le budget cherche l'équilibre entre les trois.
- **20/80 et ABC** : suivre de près les articles du groupe A (peu de références, l'essentiel de la valeur), plus souplement B et C.
- **Lot économique** : $Q^* = \sqrt{\dfrac{2\,D\,C_l}{p\,t}}$ ; cadence $N^* = D / Q^*$ ; à l'optimum, coût de passation = coût de possession.
- **Remise** : comparer les coûts **totaux** (achats + passation + possession), puis vérifier le magasin et la trésorerie.
- **Stock d'alerte** = consommation pendant le délai de livraison + stock de sécurité.
- **Quantités constantes** : lot fixe, dates variables ; livraison dès que le stock passerait sous la sécurité.
- **Périodes constantes** : dates fixes, livraison = consommation de la période + sécurité − stock restant.
- **Quatre sous-budgets** : commandes, livraisons, consommations, stocks ; contrôle : stock initial + livraisons − consommations = stock final.
- **Investissement** : engagement, réception, règlements ; TTC en trésorerie, HT au bilan, **dotation** seulement au CPC.
- **Plan de financement** : ressources (CAF, emprunts, apports) − emplois (investissements, BFR, remboursements, dividendes) = variation de trésorerie, cumulée sur plusieurs années.
`,
    exercices: md`
### Exercice 2 — Classer un magasin par la méthode ABC

Le magasin d'une usine de Berrechid suit dix références. Valeur consommée par an (en milliers de DH) : R1 420 ; R2 35 ; R3 12 ; R4 260 ; R5 8 ; R6 90 ; R7 110 ; R8 25 ; R9 5 ; R10 35.

1. Classez les références et calculez les pourcentages cumulés.
2. Formez trois groupes : A jusqu'à environ 80 % de la valeur, B jusqu'à environ 95 %, C pour le reste.
3. Quel mode de gestion proposer pour chaque groupe ?

<details><summary>Voir le corrigé</summary>

**1)** Total : 1 000 milliers de DH.

| Rang | Référence | Valeur | En % | Cumul | Groupe |
|:--:|:--:|---:|---:|---:|:--:|
| 1 | R1 | 420 | 42 % | 42 % | A |
| 2 | R4 | 260 | 26 % | 68 % | A |
| 3 | R7 | 110 | 11 % | 79 % | A |
| 4 | R6 | 90 | 9 % | 88 % | B |
| 5 | R2 | 35 | 3,5 % | 91,5 % | B |
| 6 | R10 | 35 | 3,5 % | 95 % | B |
| 7 | R8 | 25 | 2,5 % | 97,5 % | C |
| 8 | R3 | 12 | 1,2 % | 98,7 % | C |
| 9 | R5 | 8 | 0,8 % | 99,5 % | C |
| 10 | R9 | 5 | 0,5 % | 100 % | C |

**2)** A : R1, R4, R7 (30 % des références, 79 % de la valeur) ; B : R6, R2, R10 (30 %, 16 %) ; C : R8, R3, R5, R9 (40 %, 5 %).

**3)** A : lot économique, stock contrôlé chaque semaine, prix négociés par contrat. B : stock d'alerte et contrôle mensuel. C : commande groupée une ou deux fois par an, avec un stock de sécurité large. Attention : une référence C peut être **indispensable** (un joint à 5 DH qui arrête la chaîne) ; la valeur n'est pas le seul critère.

</details>

### Exercice 3 — Lot économique, remise et stock d'alerte

Une laiterie de Taza consomme 24 000 films d'emballage par an, à 60 DH l'un. Coût d'une commande : 500 DH ; taux de possession : 10 %. Le fournisseur propose 2 % de remise pour des lots de 6 000.

1. Calculez le lot économique, la cadence et le coût de gestion.
2. Faut-il accepter la remise ?
3. L'usine travaille 300 jours par an ; le délai de livraison est de 10 jours ouvrés et le stock de sécurité de 400 films. Calculez le stock d'alerte.

<details><summary>Voir le corrigé</summary>

**1)** Possession : $60 \times 10\,\% = 6$ DH par film. $Q^* = \sqrt{2 \times 24\,000 \times 500 / 6} = \sqrt{4\,000\,000} = \mathbf{2\,000}$ films ; $N^* = 24\,000 / 2\,000 = \mathbf{12}$ commandes. Coût : $12 \times 500 + 1\,000 \times 6 = 6\,000 + 6\,000 = \mathbf{12\,000\ DH}$.

**2)** Prix remisé : $60 \times 0{,}98 = 58{,}80$ DH.

| | Lots de 2 000 | Lots de 6 000 |
|---|---:|---:|
| Achats | 1 440 000 | 1 411 200 |
| Passation | 6 000 | $4 \times 500 = 2\,000$ |
| Possession | 6 000 | $3\,000 \times 5{,}88 = 17\,640$ |
| **Total** | **1 452 000** | **1 430 840** |

La remise fait gagner **21 160 DH** par an : on l'accepte, si le magasin peut recevoir 6 000 films et si leur qualité ne baisse pas après trois mois de stockage.

**3)** Consommation par jour : $24\,000 / 300 = 80$ films. Stock d'alerte : $10 \times 80 + 400 = \mathbf{1\,200}$ films.

</details>

### Exercice 4 — Calendrier par quantités constantes

Une entreprise de peinture de Témara consomme un pigment : 1 200 kg en septembre, 1 500 en octobre, 1 800 en novembre, 1 400 en décembre. Stock au 1ᵉʳ septembre : 1 800 kg ; lot de 2 000 kg ; stock de sécurité 300 kg ; délai de livraison 1 mois, livraison en début de mois.

1. Établissez le programme des livraisons et des commandes.
2. Vérifiez le stock final.
3. La consommation de novembre passe à 2 400 kg. Que se passe-t-il ?

<details><summary>Voir le corrigé</summary>

**1)**

| Mois | Stock initial | Consommation | Avant livraison | Livraison | Stock final | Commande passée |
|---|---:|---:|---:|---:|---:|:--:|
| Septembre | 1 800 | 1 200 | 600 | — | 600 | 2 000 |
| Octobre | 600 | 1 500 | − 900 | 2 000 | 1 100 | 2 000 |
| Novembre | 1 100 | 1 800 | − 700 | 2 000 | 1 300 | 2 000 |
| Décembre | 1 300 | 1 400 | − 100 | 2 000 | 1 900 | selon janvier |

**2)** $1\,800 + 3 \times 2\,000 - 5\,900 = 1\,900$ kg ✔.

**3)** Novembre : $1\,100 + 2\,000 - 2\,400 = 700$ kg : le stock reste au-dessus de la sécurité (300 kg), il n'y a pas de rupture. Mais en décembre, $700 + 2\,000 - 1\,400 = 1\,300$ kg au lieu de 1 900 : la commande de janvier devra être avancée ou augmentée. Le stock de sécurité a joué son rôle : laisser le temps de réagir.

</details>

### Exercice 5 — Périodes constantes, en valeur et en trésorerie

Avec les données de l'exercice 4 (consommations de départ), l'entreprise préfère une livraison tous les deux mois, au début de septembre et de novembre. Prix : 75 DH HT le kg ; TVA 20 % ; paiement à 60 jours.

1. Calculez les deux livraisons et vérifiez le stock final.
2. Calculez les paiements TTC et leur date.
3. Comparez les deux méthodes : quantités achetées et stock final en valeur.

<details><summary>Voir le corrigé</summary>

**1)**
- Septembre : $1\,200 + 1\,500 + 300 - 1\,800 = \mathbf{1\,200\ kg}$ ;
- novembre : $1\,800 + 1\,400 + 300 - 300 = \mathbf{3\,200\ kg}$.

Contrôle : $1\,800 + 4\,400 - 5\,900 = 300$ kg ✔.

**2)**
- Livraison de septembre, payée début novembre : $1\,200 \times 75 \times 1{,}2 = \mathbf{108\,000\ DH}$ ;
- livraison de novembre, payée début janvier : $3\,200 \times 75 \times 1{,}2 = \mathbf{288\,000\ DH}$. Ce second montant n'est pas dans le budget de trésorerie de l'année ; il figure dans les **dettes fournisseurs** du bilan au 31 décembre.

**3)**

| | Quantités constantes | Périodes constantes |
|---|---:|---:|
| Achats de la période (kg) | 6 000 | 4 400 |
| Stock au 31 décembre (kg) | 1 900 | 300 |
| Stock en valeur (DH HT) | 142 500 | 22 500 |

Le stock final est plus faible avec les périodes constantes, mais ce n'est vrai qu'à cette date : début novembre, le magasin contient 3 500 kg, contre 3 100 kg avec les lots de 2 000. On compare donc les stocks **moyens** et les coûts et non un seul mois.

</details>

### Exercice 6 — Cas de synthèse : financer un programme d'investissement

Une huilerie de Taounate prévoit (en milliers de DH) :

| | N | N + 1 | N + 2 |
|---|---:|---:|---:|
| Investissements | 1 800 | 400 | — |
| Hausse du besoin en fonds de roulement | 120 | 60 | 40 |
| Dividendes | 100 | 100 | 100 |
| Capacité d'autofinancement | 700 | 820 | 900 |

Trésorerie au début de N : 300.

1. Établissez le plan de financement sans emprunt. Quel est le besoin maximal ?
2. L'huilerie emprunte 1 200 en N, remboursés par cinquièmes à partir de N + 1 (intérêts déjà compris dans la capacité d'autofinancement). Refaites le plan.
3. La presse achetée 1 800 000 DH est mise en service le 1ᵉʳ octobre N et amortie sur 10 ans. Que trouve-t-on au CPC et au bilan de N ?
4. La banque ne propose que 1 000. Est-ce suffisant ?

<details><summary>Voir le corrigé</summary>

**1) Sans emprunt**
- N : $700 - (1\,800 + 120 + 100) = -\,1\,320$ ; trésorerie : $300 - 1\,320 = -\,1\,020$ ;
- N + 1 : $820 - (400 + 60 + 100) = +\,260$ ; trésorerie : $-\,760$ ;
- N + 2 : $900 - (40 + 100) = +\,760$ ; trésorerie : $0$.

Le besoin maximal est de **1 020 000 DH**, à la fin de N.

**2) Avec un emprunt de 1 200** (remboursement annuel : $1\,200 / 5 = 240$)

| | N | N + 1 | N + 2 |
|---|---:|---:|---:|
| Ressources (CAF + emprunt) | 1 900 | 820 | 900 |
| Emplois (dont remboursement) | 2 020 | 800 | 380 |
| Solde | − 120 | + 20 | + 520 |
| **Trésorerie cumulée** | **180** | **200** | **720** |

Le plan est équilibré, avec une réserve d'au moins 180 000 DH.

**3)** Dotation de N : $1\,800\,000 / 10 \times 3 / 12 = \mathbf{45\,000\ DH}$ au CPC. Au bilan : valeur nette $1\,800\,000 - 45\,000 = \mathbf{1\,755\,000\ DH}$.

**4)** Avec 1 000 (remboursement de 200 par an) : fin N, $300 + 1\,700 - 2\,020 = -\,20$ ; fin N + 1, $-20 + 820 - 760 = +\,40$. Il manque 20 000 DH en N et la réserve est presque nulle. Ce n'est **pas suffisant** sans autre décision : supprimer le dividende de N (100 000 DH) ou reporter une partie de l'investissement.

</details>
`,
    qcm: [
      { q: "À l'optimum du modèle de Wilson :", choix: ["Le coût de rupture est maximal", "Le coût de passation est égal au coût de possession", "Le stock est nul", "Le nombre de commandes est égal à 1"], bonne: 1, explication: "C'est un bon moyen de vérifier le calcul." },
      { q: "D = 10 000 ; coût d'une commande 200 DH ; coût de possession 4 DH par unité et par an. Le lot économique est de :", choix: ["500", "2 000", "1 000", "4 000"], bonne: 2, explication: "√(2 × 10 000 × 200 / 4) = √1 000 000 = 1 000." },
      { q: "Dans la classification ABC des stocks, le groupe A regroupe :", choix: ["Beaucoup de références de faible valeur", "Les articles les plus lourds", "Les articles en rupture", "Peu de références qui représentent l'essentiel de la valeur"], bonne: 3, explication: "On les suit de près." },
      { q: "Consommation 50 kg par jour, délai 8 jours, stock de sécurité 150 kg. Le stock d'alerte est de :", choix: ["550 kg", "400 kg", "250 kg", "1 200 kg"], bonne: 0, explication: "8 × 50 + 150 = 550 kg." },
      { q: "Dans la méthode des périodes constantes :", choix: ["La quantité est fixe et la date varie", "La date est fixe et la quantité varie", "La date et la quantité sont fixes", "On ne garde pas de stock de sécurité"], bonne: 1, explication: "On livre à intervalles réguliers la quantité nécessaire." },
      { q: "Stock restant 200, consommation jusqu'à la livraison suivante 1 500, sécurité 300. La livraison est de :", choix: ["1 500", "2 000", "1 600", "1 400"], bonne: 2, explication: "1 500 + 300 − 200 = 1 600." },
      { q: "Pour juger une remise liée à de gros lots, on compare :", choix: ["Les seuls coûts de possession", "Le nombre de commandes", "Les prix unitaires uniquement", "Les coûts totaux, achats compris"], bonne: 3, explication: "La remise porte surtout sur le montant des achats." },
      { q: "Une machine de 300 000 DH HT amortie sur 5 ans est mise en service le 1er juillet. La dotation de l'année est de :", choix: ["30 000 DH", "60 000 DH", "300 000 DH", "72 000 DH"], bonne: 0, explication: "300 000 / 5 × 6 / 12 = 30 000 DH." },
      { q: "Le paiement d'une machine figure dans le budget de trésorerie :", choix: ["Hors taxes, à la commande", "TTC, aux dates de règlement", "Sous forme de dotation", "Seulement au bilan"], bonne: 1, explication: "La TVA payée est récupérée ensuite." },
      { q: "Dans un plan de financement, la capacité d'autofinancement est :", choix: ["Un emploi", "Une dette", "Une ressource", "Un stock"], bonne: 2, explication: "Avec les emprunts nouveaux et les apports en capital." },
      { q: "Stock initial 400, livraisons 2 500, consommations 2 300. Le stock final est de :", choix: ["200", "5 200", "900", "600"], bonne: 3, explication: "400 + 2 500 − 2 300 = 600." },
      { q: "Un programme d'approvisionnement doit aussi respecter :", choix: ["La capacité du magasin", "Le taux de l'IS", "Le coefficient saisonnier du CA", "Le prix de cession interne"], bonne: 0, explication: "Le stock est au plus haut juste après une livraison." },
    ],
  },
  11: {
    titre: "Les états de synthèse prévisionnels et la critique du budget",
    description: "CPC prévisionnel, bilan prévisionnel, passage du résultat à la trésorerie, limites du budget, budget glissant et budget base zéro, exercices corrigés.",
    resume: md`
## L'essentiel — États prévisionnels et critique du budget

- Trois documents solidaires : **CPC** (rentabilité, HT), **trésorerie** (paiement, TTC), **bilan** (situation en fin de période).
- **CPC** : charges de la période, payées ou non, avec les dotations ; achats consommés = achats + stock initial − stock final.
- **Bilan** : faire avancer chaque poste du bilan d'ouverture ; créances et dettes en **TTC** ; trésorerie = dernière ligne du budget de trésorerie.
- **Capitaux propres** finaux = initiaux + résultat net − dividendes + apports ; emprunt final = initial + nouveaux − capital remboursé.
- **Actif = passif** : c'est la preuve de la cohérence des budgets ; on ne force jamais la trésorerie.
- **Variation de trésorerie** = résultat + dotations − hausse du BFR − investissements + financements.
- Usages : décider (ratios), **simuler** (délais, prix), convaincre la banque.
- **Critiques** : lourdeur, rigidité, *slack* budgétaire, dépenses de fin d'année, reconduction, vision par service.
- **Réponses** : budget flexible, révision, budget **glissant** (toujours douze mois devant soi), budget **base zéro** (chaque dépense est justifiée et classée).
`,
    exercices: md`
### Exercice 2 — Établir un CPC prévisionnel

Une société commerciale de Taza prévoit pour l'année (HT) : ventes 900 000 DH ; achats de marchandises 540 000 DH ; stock initial 70 000 DH ; stock final 90 000 DH ; autres charges externes 84 000 DH ; personnel 156 000 DH ; dotations 36 000 DH ; intérêts 9 000 DH ; remboursement de capital 30 000 DH. IS : 20 %.

1. Calculez les achats revendus.
2. Établissez le CPC prévisionnel.
3. Pourquoi le remboursement de 30 000 DH n'y figure-t-il pas ?

<details><summary>Voir le corrigé</summary>

**1)** $540\,000 + 70\,000 - 90\,000 = \mathbf{520\,000\ DH}$.

**2)**

| Élément | Montant (DH) |
|---|---:|
| Ventes de marchandises | 900 000 |
| Achats revendus | − 520 000 |
| Autres charges externes | − 84 000 |
| Charges de personnel | − 156 000 |
| Dotations d'exploitation | − 36 000 |
| **Résultat d'exploitation** | **104 000** |
| Charges d'intérêts | − 9 000 |
| **Résultat avant impôt** | **95 000** |
| Impôt sur les sociétés : $95\,000 \times 20\,\%$ | − 19 000 |
| **Résultat net** | **76 000** |

**3)** Rembourser un emprunt n'appauvrit pas l'entreprise : sa trésorerie baisse, mais sa dette baisse d'autant. Seuls les **intérêts** sont une charge. Le remboursement apparaît dans le budget de trésorerie et dans le bilan (emprunt).

</details>

### Exercice 3 — Établir le bilan prévisionnel

Suite de l'exercice 2 (on néglige la TVA). Bilan d'ouverture : immobilisations nettes 300 000 DH ; stock 70 000 DH ; clients 110 000 DH ; trésorerie 40 000 DH ; capitaux propres 330 000 DH ; emprunt 90 000 DH ; fournisseurs 100 000 DH. En fin d'année : clients 150 000 DH ; fournisseurs 120 000 DH. L'IS de l'année sera payé l'an prochain.

1. Calculez les encaissements, les décaissements et la trésorerie finale.
2. Présentez le bilan prévisionnel et vérifiez son équilibre.

<details><summary>Voir le corrigé</summary>

**1)** Encaissements : $110\,000 + 900\,000 - 150\,000 = 860\,000$ DH.

Décaissements :
- fournisseurs : $100\,000 + 540\,000 - 120\,000 = 520\,000$ ;
- charges externes 84 000 ; personnel 156 000 ; intérêts 9 000 ; capital 30 000 ;
- total : $799\,000$ DH.

Trésorerie finale : $40\,000 + 860\,000 - 799\,000 = \mathbf{101\,000\ DH}$.

**2)**

| Actif | Montant | Passif | Montant |
|---|---:|---|---:|
| Immobilisations ($300\,000 - 36\,000$) | 264 000 | Capitaux propres ($330\,000 + 76\,000$) | 406 000 |
| Stock | 90 000 | Emprunt ($90\,000 - 30\,000$) | 60 000 |
| Clients | 150 000 | Fournisseurs | 120 000 |
| Trésorerie | 101 000 | État, IS dû | 19 000 |
| **Total** | **605 000** | **Total** | **605 000** |

Le bilan est équilibré ✔.

</details>

### Exercice 4 — Trouver les erreurs d'un stagiaire

Un stagiaire d'une société de Nador présente ce bilan prévisionnel (en DH). Actif : immobilisations 480 000 ; stock 95 000 ; clients 125 000 ; trésorerie 38 000. Passif : capitaux propres 452 000 ; emprunt 150 000 ; fournisseurs 96 000 ; TVA due 14 000 ; IS dû 27 000. Il écrit : « l'écart n'est que de 1 000 DH, c'est un arrondi ».

On sait que les dotations de la période (24 000 DH) figurent bien au CPC, et que les ventes du dernier mois, non encaissées, s'élèvent à 125 000 DH **HT** (TVA 20 %).

1. Calculez l'écart entre actif et passif.
2. Trouvez les deux erreurs et corrigez le bilan.
3. Quelle leçon en tirer ?

<details><summary>Voir le corrigé</summary>

**1)** Actif : $480\,000 + 95\,000 + 125\,000 + 38\,000 = 738\,000$ DH. Passif : $452\,000 + 150\,000 + 96\,000 + 14\,000 + 27\,000 = 739\,000$ DH. Écart : 1 000 DH.

**2)**
- Les dotations n'ont pas été **déduites** des immobilisations : $480\,000 - 24\,000 = 456\,000$ DH ;
- les créances doivent être **TTC** : $125\,000 \times 1{,}2 = 150\,000$ DH.

Actif corrigé : $456\,000 + 95\,000 + 150\,000 + 38\,000 = \mathbf{739\,000\ DH}$ = passif ✔.

**3)** Les deux erreurs (− 24 000 et + 25 000) se compensaient presque. Un petit écart ne prouve pas que tout est juste : un bilan doit être équilibré **au dirham près**. Il n'y a pas d'arrondi dans un exercice en nombres entiers.

</details>

### Exercice 5 — Budget glissant et budget base zéro

**Partie A.** Les ventes prévues d'une société de Guelmim sont de 500, 620, 580 et 700 milliers de DH pour les quatre trimestres de N. À la fin du premier trimestre, la prévision du troisième est abaissée de 10 % et celle du premier trimestre N + 1 est fixée à 540.

**Partie B.** Un service dispose de 800 000 DH. Ses propositions, classées par priorité, coûtent (en milliers de DH) : A 310 ; B 240 ; C 150 ; D 130 ; E 60.

1. Calculez le budget glissant au début du deuxième trimestre.
2. Appliquez le budget base zéro : quelles propositions sont financées ? Que faire du reste ?
3. Citez un avantage et un inconvénient de chaque méthode.

<details><summary>Voir le corrigé</summary>

**1)** Troisième trimestre : $580 \times 0{,}9 = 522$. Budget glissant : $620 + 522 + 700 + 540 = \mathbf{2\,382}$ milliers de DH, au lieu de 2 400 pour l'année N.

**2)** Cumul : A 310 ; A + B 550 ; A + B + C 700 ; avec D, 830 : l'enveloppe est dépassée. On finance **A, B et C**. Il reste 100 000 DH. Deux solutions se défendent :
- respecter strictement l'ordre et demander une version réduite de D (100 au lieu de 130) ;
- sauter D et financer E (60), moins prioritaire mais réalisable ; il reste alors 40 000 DH.

**3)**

| | Avantage | Inconvénient |
|---|---|---|
| Budget glissant | Toujours douze mois de prévision, chiffres récents | Travail répété quatre fois par an ; l'objectif bouge sans cesse |
| Budget base zéro | Supprime les dépenses inutiles, oblige à choisir | Long et parfois mal vécu ; difficile à refaire chaque année |

</details>

### Exercice 6 — Cas de synthèse : une société de nettoyage à Oujda

Bilan au 31 décembre N (en DH). Actif : immobilisations nettes 250 000 ; clients 240 000 ; trésorerie 55 000. Passif : capitaux propres 330 000 ; emprunt 120 000 ; fournisseurs 40 000 ; TVA due 30 000 ; organismes sociaux 25 000.

Prévisions du premier trimestre N + 1 (TVA 20 %, option pour les débits, TVA déductible calculée sur les factures du mois) :
- ventes : 400 000 DH HT par mois, encaissées à 30 jours ;
- charges externes : 120 000 DH HT par mois, payées à 30 jours ;
- personnel : 690 000 DH pour le trimestre ; cotisations restant dues fin mars : 28 000 DH ;
- véhicule acheté et payé en février : 100 000 DH HT ; dotations du trimestre : 30 000 DH ;
- emprunt : 12 000 DH de capital et 2 000 DH d'intérêts ; IS à 20 %, supposé dû en fin de trimestre.

1. Établissez le CPC prévisionnel du trimestre.
2. Calculez la TVA due du trimestre et celle qui reste à payer fin mars.
3. Calculez la trésorerie au 31 mars.
4. Établissez le bilan prévisionnel et commentez.

<details><summary>Voir le corrigé</summary>

**1) CPC** : $1\,200\,000 - 360\,000 - 690\,000 - 30\,000 = 120\,000$ DH de résultat d'exploitation ; après intérêts, 118 000 DH ; IS : $118\,000 \times 20\,\% = 23\,600$ DH ; **résultat net : 94 400 DH**.

**2) TVA** : collectée $240\,000$ DH ; déductible $72\,000 + 20\,000 = 92\,000$ DH ; due pour le trimestre : $148\,000$ DH. La TVA de mars, payable en avril : $80\,000 - 24\,000 = \mathbf{56\,000\ DH}$ (la TVA du véhicule a été déduite en février). TVA payée pendant le trimestre : $30\,000 + 148\,000 - 56\,000 = 122\,000$ DH.

**3) Trésorerie**

| Élément | Calcul | Montant (DH) |
|---|---|---:|
| Encaissements | $240\,000 + 1\,440\,000 - 480\,000$ | 1 200 000 |
| Fournisseurs | $40\,000 + 432\,000 - 144\,000$ | − 328 000 |
| Personnel et cotisations | $25\,000 + 690\,000 - 28\,000$ | − 687 000 |
| TVA | | − 122 000 |
| Véhicule TTC | $100\,000 \times 1{,}2$ | − 120 000 |
| Emprunt et intérêts | $12\,000 + 2\,000$ | − 14 000 |
| **Variation** | | **− 71 000** |

Trésorerie finale : $55\,000 - 71\,000 = \mathbf{-\,16\,000\ DH}$ : un découvert, à inscrire au **passif**.

**4) Bilan au 31 mars N + 1**

| Actif | Montant | Passif | Montant |
|---|---:|---|---:|
| Immobilisations ($250\,000 + 100\,000 - 30\,000$) | 320 000 | Capitaux propres ($330\,000 + 94\,400$) | 424 400 |
| Clients | 480 000 | Emprunt | 108 000 |
| | | Fournisseurs | 144 000 |
| | | TVA due | 56 000 |
| | | Organismes sociaux | 28 000 |
| | | IS dû | 23 600 |
| | | Trésorerie passif (découvert) | 16 000 |
| **Total** | **800 000** | **Total** | **800 000** |

La société est rentable mais finit le trimestre à découvert. Deux causes : les créances ont **doublé** (240 000 à 480 000 DH), parce que l'activité a augmenté, et le véhicule a été payé comptant. Financer le véhicule par un crédit de deux ou trois ans supprimerait le découvert.

</details>
`,
    qcm: [
      { q: "Dans le CPC prévisionnel, les montants sont inscrits :", choix: ["TTC", "Hors taxes", "Au moment du paiement", "Au prix du marché"], bonne: 1, explication: "La TVA n'est ni un produit ni une charge." },
      { q: "Achats 400 000 DH, stock initial 50 000 DH, stock final 80 000 DH. Les achats consommés s'élèvent à :", choix: ["430 000 DH", "400 000 DH", "530 000 DH", "370 000 DH"], bonne: 3, explication: "400 000 + 50 000 − 80 000 = 370 000 DH." },
      { q: "Les créances clients du bilan prévisionnel sont évaluées :", choix: ["TTC", "Hors taxes", "Au coût de production", "À leur valeur moyenne"], bonne: 0, explication: "Le client doit le montant TTC." },
      { q: "Capitaux propres 600 000 DH, résultat net 90 000 DH, dividendes versés 40 000 DH. Capitaux propres finaux ?", choix: ["690 000 DH", "730 000 DH", "650 000 DH", "560 000 DH"], bonne: 2, explication: "600 000 + 90 000 − 40 000 = 650 000 DH." },
      { q: "Le remboursement du capital d'un emprunt apparaît :", choix: ["Au CPC et au bilan", "Dans la trésorerie et au bilan", "Au CPC uniquement", "Dans aucun document"], bonne: 1, explication: "Seuls les intérêts sont une charge." },
      { q: "Le bilan prévisionnel n'est pas équilibré. Il faut :", choix: ["Ajuster la trésorerie", "Ajouter une ligne « divers »", "Rechercher l'erreur dans les budgets", "Modifier le capital"], bonne: 2, explication: "La trésorerie vient du budget de trésorerie, on ne la force pas." },
      { q: "Un découvert bancaire de fin de période s'inscrit :", choix: ["À l'actif avec un signe moins", "Dans les capitaux propres", "Dans les stocks", "En trésorerie passif"], bonne: 3, explication: "C'est une dette envers la banque." },
      { q: "Le slack budgétaire désigne :", choix: ["Une marge de sécurité cachée par un responsable dans son budget", "Un retard dans la procédure", "Un budget sans dépense", "L'écart sur activité"], bonne: 0, explication: "Il demande plus de moyens que nécessaire." },
      { q: "Un budget glissant :", choix: ["N'est jamais révisé", "Couvre seulement un mois", "Garde un horizon constant en ajoutant une période à chaque période écoulée", "Supprime les prévisions"], bonne: 2, explication: "Par exemple, toujours quatre trimestres d'avance." },
      { q: "Dans un budget base zéro :", choix: ["Les dépenses sont toutes supprimées", "Chaque dépense doit être justifiée comme si elle était nouvelle", "On reconduit le budget précédent", "Le résultat doit être nul"], bonne: 1, explication: "Les propositions sont ensuite classées et financées dans l'ordre." },
      { q: "Les ventes augmentent et les clients paient plus tard. En général :", choix: ["Le résultat et la trésorerie baissent", "Rien ne change", "La trésorerie augmente plus que le résultat", "Le résultat peut augmenter alors que la trésorerie baisse"], bonne: 3, explication: "La hausse des créances absorbe l'argent." },
      { q: "Résultat net 60 000 DH, dotations 25 000 DH, hausse du BFR 40 000 DH, investissement 70 000 DH, emprunt nouveau 50 000 DH. Variation de trésorerie ?", choix: ["+ 25 000 DH", "− 25 000 DH", "+ 65 000 DH", "+ 165 000 DH"], bonne: 0, explication: "60 + 25 − 40 − 70 + 50 = + 25 (milliers de DH)." },
    ],
  },
};

export default chapitres;
