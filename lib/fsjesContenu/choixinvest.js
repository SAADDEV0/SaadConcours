// Choix d'investissement et modes de financement (S5, GFF) — compléments par chapitre : description SEO, résumé, exercices 2 à 6, QCM. IS à 20 % (taux inchangé par la loi de finances 2027).
const md = String.raw;

const chapitres = {
  1: {
    titre: "L'investissement et la décision d'investir",
    description: "Investissement au sens comptable, économique et financier, typologie des projets, processus de décision et cadre marocain (IS, Charte de l'investissement).",
    resume: md`
## L'essentiel — L'investissement et la décision d'investir

- **Sens comptable** : immobilisation (classe 2 du CGNC) ; **sens économique** : accroissement du capital productif ; **sens financier** : dépense certaine aujourd'hui contre des flux futurs.
- Le sens financier inclut des **charges** comptables : formation, publicité, recherche.
- Décision lourde : **montants élevés**, **longue durée**, souvent **irréversible**, fondée sur des **prévisions incertaines**.
- Par nature : **corporels**, **incorporels**, **financiers**.
- Par objectif : **remplacement**, **modernisation**, **expansion**, **diversification**, **stratégique**, **obligatoire** (le risque croît du remplacement à la diversification).
- Par relation : projets **indépendants** (tous les rentables), **mutuellement exclusifs** (à classer), **complémentaires** (à évaluer ensemble).
- Processus : identification → études (technique, commerciale, juridique et fiscale) → évaluation financière → décision → financement → contrôle a posteriori.
- **Séparer investissement et financement** : pas d'intérêts d'emprunt dans les flux ; le coût du financement est dans le **taux d'actualisation**.
- Environnement marocain : taux directeur de **Bank Al-Maghrib**, **IS 20 %** (35 % au-delà de 100 M DH), économie d'impôt des amortissements, **Charte de l'investissement** (loi-cadre 03-22, primes plafonnées à 30 %), **CRI**.
- Trois dimensions : **rentabilité** (VAN, TRI), **liquidité** (délai de récupération), **risque**.
- **Contrôle a posteriori (post-audit)** : écarts de coût, de délai et de flux, puis VAN révisée ; pour poursuivre ou abandonner, comparer la valeur actuelle des **flux restants** à la valeur de revente, sans tenir compte des **coûts irrécupérables**.
`,
    exercices: md`
### Exercice 2 — Investissement ou non ?

Pour la SARL Rabat Print (imprimerie), dites si chaque dépense est un investissement au sens comptable, au sens financier, ou aux deux :
a) Achat d'une presse numérique de 900 000 DH.
b) Campagne publicitaire de lancement d'un service d'impression en ligne : 120 000 DH.
c) Achat de papier pour les commandes du mois : 60 000 DH.
d) Prise de participation de 30 % dans une société de distribution : 500 000 DH.
e) Formation de six techniciens au nouveau logiciel de mise en page : 45 000 DH.
f) Développement d'un site de commande en ligne : 150 000 DH.

<details><summary>Voir le corrigé</summary>

| Dépense | Sens comptable | Sens financier | Justification |
|---|:--:|:--:|---|
| a) Presse numérique | Oui | Oui | Immobilisation corporelle, flux futurs attendus |
| b) Publicité de lancement | Non | Oui | Charge comptable, mais dépense destinée à créer des ventes futures |
| c) Papier du mois | Non | Non | Consommation courante d'exploitation |
| d) Participation de 30 % | Oui | Oui | Immobilisation financière (titres de participation) |
| e) Formation | Non | Oui | Charge comptable, avantage futur (productivité) |
| f) Site de commande | Oui | Oui | Immobilisation incorporelle si les conditions du CGNC sont réunies |

</details>

### Exercice 3 — Pourquoi séparer investissement et financement ?

Un projet coûte 100 000 DH aujourd'hui et rapporte un flux unique de 112 000 DH dans un an. Il est financé par un emprunt de 100 000 DH au taux de 8 %. Le taux d'actualisation retenu, égal au coût du financement, est de 8 %.
1. Calculez la VAN du projet en actualisant ses seuls flux d'exploitation.
2. Un stagiaire retire des flux les 8 000 DH d'intérêts et actualise à 8 %, sans tenir compte de l'emprunt. Quelle VAN obtient-il ? Quelle erreur commet-il ?

<details><summary>Voir le corrigé</summary>

**1)** $VAN = -100\,000 + \frac{112\,000}{1{,}08} = -100\,000 + 103\,703{,}70 = \mathbf{3\,703{,}70\ DH}$ : le projet est rentable.

**2)** $VAN = -100\,000 + \frac{104\,000}{1{,}08} = -100\,000 + 96\,296{,}30 = \mathbf{-3\,703{,}70\ DH}$ : le projet serait rejeté à tort. Le stagiaire compte **deux fois** le coût du financement : une fois en retirant les intérêts des flux, une seconde fois en actualisant au taux de 8 %, qui représente déjà ce coût. C'est pourquoi on évalue le projet **sans les flux de financement** et on intègre le coût des ressources dans le **taux d'actualisation**.

</details>

### Exercice 4 — Les écarts de la scierie SARL Azrou Bois

La SARL **Azrou Bois** a installé une nouvelle ligne de sciage. Le dossier prévoyait une dépense de 2 500 milliers de DH, une mise en service en 6 mois et un flux net de trésorerie de 700 la première année. Le contrôle a posteriori relève une dépense réelle de 2 850, une mise en service en 9 mois et un flux réel de 560 la première année.
1. Calculez l'écart de coût, l'écart de délai et l'écart de flux de la première année, en valeur et en pourcentage.
2. Proposez une explication plausible pour chacun de ces écarts et dites lequel pèse le plus sur la VAN.

<details><summary>Voir le corrigé</summary>

**1)** Écart de coût : $2\,850 - 2\,500 = \mathbf{+350}$, soit $\frac{350}{2\,500} = \mathbf{+14\ \%}$ (dépassement).

Écart de délai : $9 - 6 = \mathbf{+3\ mois}$, soit $\frac{3}{6} = \mathbf{+50\ \%}$.

Écart de flux : $560 - 700 = \mathbf{-140}$, soit $\frac{-140}{700} = \mathbf{-20\ \%}$.

**2)** Le dépassement de coût peut venir de travaux de génie civil sous-estimés ou d'une hausse du prix du matériel importé ; le retard, d'un délai de livraison ou de raccordement électrique plus long que prévu ; le flux plus faible, du retard lui-même (moins de mois de production la première année) et d'une montée en cadence progressive. Le **retard** est souvent l'écart le plus coûteux : il ne se contente pas d'ajouter une dépense, il **repousse toutes les recettes** et réduit le flux de la première année. Le dépassement de coût, lui, réduit la VAN d'environ 350 en une fois, à la date 0.

</details>

### Exercice 5 — Poursuivre ou abandonner l'atelier de la SARL Khémisset Textile

La SARL **Khémisset Textile** a investi 3 000 milliers de DH dans un atelier de tricotage. Le dossier prévoyait 900 par an pendant 5 ans. Taux d'actualisation : 10 %. À la fin de la deuxième année, le post-audit donne des flux réels de 600 (année 1) et 650 (année 2) ; les trois années restantes sont révisées à 700 par an. Un repreneur propose aujourd'hui de racheter les machines 1 500.
1. Calculez la VAN prévue lors de la décision.
2. Calculez la VAN révisée avec les flux réels et révisés. La décision initiale était-elle bonne ?
3. À la fin de l'année 2, faut-il poursuivre l'activité ou vendre les machines ? Justifiez par le calcul.
4. Un associé affirme : « Nous avons déjà mis 3 000, nous ne pouvons pas vendre à 1 500. » Que lui répondez-vous ?

<details><summary>Voir le corrigé</summary>

**1)** $VAN_{prévue} = -3\,000 + 900 \times \frac{1 - 1{,}1^{-5}}{0{,}1} = -3\,000 + 900 \times 3{,}790787 = \mathbf{411{,}71}$ : le projet était accepté.

**2)** $VAN_{révisée} = -3\,000 + \frac{600}{1{,}1} + \frac{650}{1{,}1^2} + \frac{700}{1{,}1^3} + \frac{700}{1{,}1^4} + \frac{700}{1{,}1^5} = \mathbf{-478{,}68}$.

Avec les flux réels, le projet détruit de la valeur. La décision paraît mauvaise **après coup**, mais elle était cohérente avec l'information disponible : le post-audit doit surtout chercher pourquoi les prévisions étaient trop optimistes (volumes, prix, rendement des machines).

**3)** À la fin de l'année 2, on compare les seuls flux **à venir** :
- poursuivre : $700 \times \frac{1 - 1{,}1^{-3}}{0{,}1} = 700 \times 2{,}486852 = \mathbf{1\,740{,}80}$ ;
- vendre : **1 500** encaissés tout de suite.

La poursuite rapporte $1\,740{,}80 - 1\,500 = 240{,}80$ de plus : il faut **poursuivre**.

**4)** Les 3 000 investis sont un **coût irrécupérable** : ils sont dépensés quelle que soit la décision et ne doivent pas entrer dans le choix. Seule compte la comparaison entre ce que rapportera la poursuite et ce que rapporterait la vente aujourd'hui. Ici, la poursuite l'emporte ; si l'offre du repreneur dépassait 1 740,80, il faudrait au contraire vendre, même « à perte ».

</details>

### Exercice 6 — Bilan d'un projet terminé : la SA Nador Emballages (sujet d'examen)

La SA **Nador Emballages** clôture le dossier d'une machine de thermoformage exploitée 5 ans. Taux d'actualisation de l'entreprise : 8 %. En milliers de DH :

| Date | 0 | 1 | 2 | 3 | 4 | 5 |
|---|---:|---:|---:|---:|---:|---:|
| Flux prévus | −2 000 | 600 | 600 | 600 | 600 | 600 |
| Flux réalisés | −2 300 | 300 | 500 | 650 | 700 | 750 |

**Travail à faire :**
1. Calculez la VAN prévue et la VAN réalisée à 8 %.
2. Le TRI prévu est de 15,24 % et le TRI réalisé de 7,23 %. Vérifiez la cohérence de ces taux avec les VAN de la question 1.
3. Analysez le profil des flux réalisés : que révèle-t-il sur la montée en cadence ?
4. Proposez trois améliorations de la procédure d'investissement de l'entreprise.

<details><summary>Voir le corrigé</summary>

**1)** $VAN_{prévue} = -2\,000 + 600 \times \frac{1 - 1{,}08^{-5}}{0{,}08} = -2\,000 + 600 \times 3{,}992710 = \mathbf{395{,}63}$.

$VAN_{réalisée} = -2\,300 + \frac{300}{1{,}08} + \frac{500}{1{,}08^2} + \frac{650}{1{,}08^3} + \frac{700}{1{,}08^4} + \frac{750}{1{,}08^5} = -2\,300 + 277{,}78 + 428{,}67 + 515{,}99 + 514{,}52 + 510{,}44 = \mathbf{-52{,}60}$.

**2)** Le TRI prévu (15,24 %) est **supérieur** au taux de 8 % : la VAN prévue est donc positive, ce qui est le cas. Le TRI réalisé (7,23 %) est **inférieur** à 8 % : la VAN réalisée est négative, ce qui est aussi le cas. Les résultats sont cohérents.

**3)** Les flux réalisés **croissent** de 300 à 750 alors que le dossier prévoyait 600 dès la première année. La machine a mis du temps à atteindre sa cadence (réglages, formation des opérateurs, conquête des clients). À partir de l'année 3, les flux dépassent même les prévisions, mais trop tard pour compenser les deux premières années et le dépassement de 300 du coût initial, qui pèsent le plus après actualisation.

**4)** Trois améliorations : (a) prévoir une **montée en cadence** explicite dans les dossiers (par exemple 50 %, puis 80 %, puis 100 % de la capacité) ; (b) ajouter une **provision pour aléas** de 10 à 15 % au budget d'investissement et des devis fermes pour le matériel ; (c) instaurer un **post-audit systématique** à la fin des années 1 et 3, avec une comparaison des prévisions et des réalisations présentée au conseil, pour corriger l'optimisme des prochains dossiers.

</details>

`,
    qcm: [
      { q: "Au sens financier, un investissement est :", choix: ["Uniquement une immobilisation inscrite au bilan", "Une dépense certaine aujourd'hui en vue de flux futurs", "Un placement en bourse uniquement", "Une charge courante d'exploitation"], bonne: 1, explication: "Le sens financier est plus large que le sens comptable." },
      { q: "Une campagne publicitaire de lancement est, au sens comptable :", choix: ["Une immobilisation corporelle", "Une charge", "Un investissement financier", "Une dette"], bonne: 1, explication: "Elle est en revanche un investissement au sens financier." },
      { q: "Le remplacement d'un four usé par un four identique est un investissement :", choix: ["De diversification", "De remplacement", "Stratégique", "Financier"], bonne: 1, explication: "C'est le type d'investissement le moins risqué." },
      { q: "Deux projets qui ne peuvent pas être réalisés ensemble sont :", choix: ["Indépendants", "Mutuellement exclusifs", "Complémentaires", "Obligatoires"], bonne: 1, explication: "Il faut les classer et ne retenir que le meilleur." },
      { q: "Un projet qui n'a de sens qu'avec un autre est :", choix: ["Indépendant", "Exclusif", "Complémentaire", "De remplacement"], bonne: 2, explication: "On évalue alors les deux projets ensemble." },
      { q: "Les intérêts de l'emprunt qui finance un projet :", choix: ["Sont retirés des flux du projet", "Ne figurent pas dans les flux du projet", "Sont ajoutés à la dépense initiale", "Sont actualisés à part au taux zéro"], bonne: 1, explication: "Le coût du financement est pris en compte par le taux d'actualisation." },
      { q: "Un investissement imposé par une norme environnementale doit être choisi selon :", choix: ["Sa VAN la plus élevée", "Le coût actualisé le plus faible parmi les solutions conformes", "Son délai de récupération", "Son TRI"], bonne: 1, explication: "Il s'impose : seule sa solution technique se choisit." },
      { q: "En 2026, le taux de l'IS pour un bénéfice inférieur à 100 millions de DH est de :", choix: ["10 %", "20 %", "31 %", "35 %"], bonne: 1, explication: "35 % au-delà de 100 millions de DH, 40 % pour les établissements de crédit." },
      { q: "La Charte de l'investissement en vigueur résulte de :", choix: ["La loi 15-95", "La loi-cadre 03-22", "La loi 9-88", "La loi 17-95"], bonne: 1, explication: "Elle prévoit notamment des primes à l'investissement." },
      { q: "Le délai de récupération mesure surtout :", choix: ["La rentabilité", "La liquidité du projet", "Le risque de change", "Le coût du capital"], bonne: 1, explication: "Il indique en combien de temps la mise est récupérée." },
      { q: "Le contrôle a posteriori d'un investissement consiste à :", choix: ["Choisir le mode de financement du projet", "Comparer les dépenses, délais et flux réalisés avec les prévisions", "Calculer le TRI avant la décision", "Établir le bilan d'ouverture de l'entreprise"], bonne: 1, explication: "Il sert à corriger le projet en cours et à améliorer les prévisions des projets suivants." },
      { q: "Pour décider de poursuivre ou d'abandonner un projet en cours, les sommes déjà investies :", choix: ["Doivent être ajoutées aux flux futurs", "Ne comptent pas, car ce sont des coûts irrécupérables", "Doivent être actualisées au taux du marché", "Sont déduites de la valeur de revente"], bonne: 1, explication: "On compare la valeur actuelle des flux restants avec ce que rapporterait l'abandon aujourd'hui." },
    ],
  },

  2: {
    titre: "Les flux de trésorerie d'un projet",
    description: "Flux d'un projet : capital investi hors TVA, BFR et ses variations, cash-flows nets, économie d'impôt des amortissements et valeur résiduelle nette.",
    resume: md`
## L'essentiel — Les flux de trésorerie d'un projet

- On juge un projet sur ses **flux de trésorerie différentiels**, pas sur son résultat comptable ; on ignore les **coûts passés**.
- **Capital investi** = prix **HT** + frais accessoires (transport, installation, douane) + **BFR initial** − primes éventuelles ; la TVA récupérable n'est pas un coût.
- **BFR** = stocks + créances clients − dettes fournisseurs ; chaque **augmentation** est un décaissement en début d'année ; le BFR cumulé est **récupéré** en fin de projet.
- **EBE** = CA − charges décaissables ; **CF** = (EBE − DAP)(1 − t) + DAP.
- **Méthode additive** : $CF = EBE(1-t) + t \times DAP$ ; $t \times DAP$ = **économie d'impôt** des amortissements.
- Amortissement fiscal linéaire ou **dégressif** (coefficients 1,5 ; 2 ; 3) : le dégressif avance l'économie d'impôt.
- Une perte du projet procure une **économie d'IS** si l'entreprise est bénéficiaire par ailleurs.
- **Pas d'intérêts d'emprunt** dans les flux ; flux placés en **fin d'année**.
- **Valeur résiduelle nette** = prix de cession − t × (prix − VNC) ; si VNC = 0 : prix × (1 − t).
- Échéancier : date 0 = − investissement − BFR ; années 1 à n = CF − ΔBFR ; année n = + VR nette + BFR récupéré.
- **Inflation** : $(1 + n) = (1 + r)(1 + \pi)$ ; flux en dirhams courants au **taux nominal**, flux en dirhams constants au **taux réel** ; l'économie d'impôt sur les amortissements, calculée sur le coût historique, **ne suit pas l'inflation**.
`,
    exercices: md`
### Exercice 2 — Amortissement linéaire ou dégressif ?

Une machine de 400 000 DH HT, amortissable sur 5 ans, peut être amortie linéairement ou selon le mode dégressif (coefficient 2, taux de 40 %). IS : 20 % ; taux d'actualisation : 10 %.
1. Établissez le plan d'amortissement dégressif (passage au linéaire quand l'annuité linéaire sur la durée restante devient supérieure).
2. Calculez l'économie d'impôt annuelle dans les deux cas.
3. Comparez la valeur actuelle des économies d'impôt. Conclusion ?

<details><summary>Voir le corrigé</summary>

**1)** Plan dégressif au taux de 40 % :

| Année | VNC début | Annuité dégressive (40 %) | Annuité linéaire sur durée restante | Dotation retenue | VNC fin |
|---|---:|---:|---:|---:|---:|
| 1 | 400 000 | 160 000 | 80 000 | 160 000 | 240 000 |
| 2 | 240 000 | 96 000 | 60 000 | 96 000 | 144 000 |
| 3 | 144 000 | 57 600 | 48 000 | 57 600 | 86 400 |
| 4 | 86 400 | 34 560 | 43 200 | **43 200** | 43 200 |
| 5 | 43 200 | 17 280 | 43 200 | **43 200** | 0 |

**2)** Linéaire : $80\,000 \times 20\,\% = 16\,000$ DH chaque année. Dégressif : 32 000 ; 19 200 ; 11 520 ; 8 640 ; 8 640 DH. Le total est le même (**80 000 DH**), seul le calendrier change.

**3)** Valeur actuelle à 10 % :
- linéaire : $16\,000 \times \frac{1 - 1{,}1^{-5}}{0{,}1} = 16\,000 \times 3{,}790787 = \mathbf{60\,652{,}59\ DH}$ ;
- dégressif : $\frac{32\,000}{1{,}1} + \frac{19\,200}{1{,}1^2} + \frac{11\,520}{1{,}1^3} + \frac{8\,640}{1{,}1^4} + \frac{8\,640}{1{,}1^5} = \mathbf{64\,879{,}82\ DH}$.

Le mode dégressif fait gagner environ **4 227 DH** de valeur actuelle : l'économie d'impôt arrive plus tôt. Il améliore la VAN du projet sans changer le total des impôts payés.

</details>

### Exercice 3 — Valeur résiduelle et BFR en jours

La SARL Oujda Froid exploite pendant 4 ans un camion frigorifique acheté 500 000 DH HT et amorti linéairement sur 5 ans. Son chiffre d'affaires annuel est de 1 800 000 DH HT ; le BFR représente 36 jours de chiffre d'affaires (année de 360 jours). IS : 20 %.
1. Calculez le BFR du projet.
2. Calculez la valeur résiduelle nette d'impôt si le camion est revendu à la fin de l'année 4 : a) 150 000 DH ; b) 60 000 DH.
3. Quel est le flux de fin de projet dans le cas a), hors CF d'exploitation ?

<details><summary>Voir le corrigé</summary>

**1)** $BFR = 1\,800\,000 \times \frac{36}{360} = \mathbf{180\,000\ DH}$.

**2)** VNC à la fin de l'année 4 : $500\,000 - 4 \times 100\,000 = 100\,000$ DH.
- a) Plus-value : $150\,000 - 100\,000 = 50\,000$ DH ; IS : 10 000 DH ; $VR_{nette} = 150\,000 - 10\,000 = \mathbf{140\,000\ DH}$.
- b) Moins-value : $60\,000 - 100\,000 = -40\,000$ DH ; économie d'IS : 8 000 DH ; $VR_{nette} = 60\,000 + 8\,000 = \mathbf{68\,000\ DH}$.

**3)** Flux de fin de projet : $140\,000 + 180\,000 = \mathbf{320\,000\ DH}$ (valeur résiduelle nette + récupération du BFR, qui n'est pas imposée).

</details>

### Exercice 4 — Taux nominal et taux réel

1. Une entreprise exige une rentabilité réelle de 6 % ; l'inflation prévue est de 1,5 %. Quel taux nominal doit-elle utiliser ?
2. Une banque de Casablanca prête à 10 % nominal ; l'inflation prévue est de 2,5 %. Quel est le taux réel du prêt ?
3. Quelle erreur commet-on, dans chaque cas, avec l'approximation « taux nominal = taux réel + inflation » ?

<details><summary>Voir le corrigé</summary>

**1)** $n = (1 + r)(1 + \pi) - 1 = 1{,}06 \times 1{,}015 - 1 = 1{,}0759 - 1 = \mathbf{7{,}59\ \%}$.

**2)** $r = \frac{1 + n}{1 + \pi} - 1 = \frac{1{,}10}{1{,}025} - 1 = \mathbf{7{,}317\ \%}$.

**3)** L'approximation donne 7,5 % au lieu de 7,59 % dans le premier cas (écart de 0,09 point, égal au produit $r \times \pi = 0{,}06 \times 0{,}015$) et 7,5 % au lieu de 7,317 % dans le second (écart de 0,18 point). L'écart grandit avec les taux : à l'examen, on utilise la relation exacte.

</details>

### Exercice 5 — Des prix de vente et des coûts qui n'évoluent pas au même rythme

La SARL **Larache Fruits Rouges** étudie une chambre de pré-refroidissement. Aux prix de l'année 0, elle rapporterait un chiffre d'affaires de 2 000 milliers de DH et des charges décaissables de 1 200 par an pendant 3 ans. Les prix de vente devraient augmenter de 3 % par an et les charges (énergie, main-d'œuvre) de 5 % par an. Dotation aux amortissements : 300 par an. IS : 20 %.
1. Calculez, pour chaque année, le chiffre d'affaires et les charges en dirhams courants.
2. Calculez les flux nets de trésorerie nominaux.
3. Pourquoi les flux baissent-ils alors que les prix de vente augmentent ?

<details><summary>Voir le corrigé</summary>

**1)** et **2)**

| Année | 1 | 2 | 3 |
|---|---:|---:|---:|
| CA = 2 000 × 1,03^t | 2 060,00 | 2 121,80 | 2 185,45 |
| Charges = 1 200 × 1,05^t | 1 260,00 | 1 323,00 | 1 389,15 |
| Résultat avant IS (− 300) | 500,00 | 498,80 | 496,30 |
| IS à 20 % | 100,00 | 99,76 | 99,26 |
| **Flux net = CA − charges − IS** | **700,00** | **699,04** | **697,04** |

**3)** Les charges partent d'un niveau plus bas (1 200 contre 2 000) mais augmentent plus vite (5 % contre 3 %). La hausse des charges en DH dépasse peu à peu celle du chiffre d'affaires : de l'année 1 à l'année 2, le CA gagne 61,80 et les charges 63,00. L'EBE s'érode, et le flux avec lui. Une étude en dirhams constants, qui suppose que tout évolue au même rythme, n'aurait pas montré cette **érosion de la marge**.

</details>

### Exercice 6 — Un projet complet en dirhams courants : la SA Guelmim Huiles (sujet d'examen)

La SA **Guelmim Huiles** envisage une unité de pressage de 2 400 milliers de DH, amortie linéairement sur 3 ans, sans valeur résiduelle. Aux prix de l'année 0, le chiffre d'affaires serait de 3 000 par an (volumes constants) ; les prix augmentent de 2 % par an. Les charges décaissables représentent 60 % du chiffre d'affaires. Le BFR est égal à 10 % du chiffre d'affaires de l'année ; il est constitué en début d'année et récupéré en totalité à la fin de l'année 3. IS : 20 %. L'entreprise exige un taux réel de 8 % ; l'inflation prévue est de 2 %.

**Travail à faire :**
1. Calculez le taux d'actualisation nominal.
2. Calculez le chiffre d'affaires nominal, le BFR et ses variations.
3. Établissez l'échéancier des flux nets de trésorerie nominaux.
4. Calculez la VAN et concluez.

<details><summary>Voir le corrigé</summary>

**1)** $n = 1{,}08 \times 1{,}02 - 1 = \mathbf{10{,}16\ \%}$.

**2)** CA nominal : $3\,000 \times 1{,}02 = 3\,060{,}00$ ; $3\,000 \times 1{,}02^2 = 3\,121{,}20$ ; $3\,000 \times 1{,}02^3 = 3\,183{,}62$. BFR (10 % du CA de l'année, constitué en début d'année) : 306,00 à la date 0, 312,12 à la date 1, 318,36 à la date 2. Variations : 306,00 en 0, **6,12** en 1, **6,24** en 2, puis récupération de **318,36** en 3. Avec l'inflation, le BFR **augmente chaque année** même si les volumes ne bougent pas : c'est un besoin de financement que l'on oublie souvent.

**3)** Dotation : 2 400 / 3 = 800 par an. EBE = 40 % du CA.

| Date | 0 | 1 | 2 | 3 |
|---|---:|---:|---:|---:|
| Investissement | −2 400,00 | | | |
| EBE | | 1 224,00 | 1 248,48 | 1 273,45 |
| IS = 20 % × (EBE − 800) | | −84,80 | −89,70 | −94,69 |
| Flux d'exploitation | | 1 139,20 | 1 158,78 | 1 178,76 |
| Variation du BFR | −306,00 | −6,12 | −6,24 | +318,36 |
| **Flux net** | **−2 706,00** | **1 133,08** | **1 152,54** | **1 497,12** |

**4)** $VAN = -2\,706 + \frac{1\,133{,}08}{1{,}1016} + \frac{1\,152{,}54}{1{,}1016^2} + \frac{1\,497{,}12}{1{,}1016^3} = \mathbf{392{,}24}$.

La VAN est positive au taux nominal de 10,16 % : le projet est **rentable** et doit être retenu. Actualiser ces flux nominaux au taux réel de 8 % aurait surestimé la VAN ; la cohérence flux nominaux / taux nominal est respectée ici.

</details>

`,
    qcm: [
      { q: "Pour évaluer un projet, on retient :", choix: ["Son résultat comptable", "Ses flux de trésorerie différentiels", "Son chiffre d'affaires", "Ses charges fixes"], bonne: 1, explication: "Seuls comptent les flux que l'entreprise n'aurait pas sans le projet." },
      { q: "La TVA payée sur l'achat d'une machine :", choix: ["Fait partie du capital investi", "N'en fait pas partie si elle est récupérable", "Est amortie avec la machine", "Est un flux d'exploitation"], bonne: 1, explication: "Le capital investi se calcule hors TVA récupérable." },
      { q: "Le BFR d'un projet est :", choix: ["Une charge déductible", "Un décaissement récupéré en fin de projet", "Un produit imposable", "Ignoré dans les calculs"], bonne: 1, explication: "Il est immobilisé pendant la vie du projet, puis récupéré." },
      { q: "Avec un EBE de 300 000 DH, des DAP de 100 000 DH et un IS de 20 %, le flux net est de :", choix: ["160 000 DH", "200 000 DH", "260 000 DH", "300 000 DH"], bonne: 2, explication: "300 000 × 0,8 + 0,2 × 100 000 = 240 000 + 20 000." },
      { q: "L'économie d'impôt due aux amortissements est égale à :", choix: ["DAP × (1 − t)", "t × DAP", "EBE × t", "DAP / t"], bonne: 1, explication: "La dotation réduit l'impôt sans être décaissée." },
      { q: "Les intérêts de l'emprunt finançant le projet :", choix: ["Sont déduits des flux d'exploitation", "Ne figurent pas dans les flux du projet", "Augmentent le capital investi", "Sont ajoutés à la valeur résiduelle"], bonne: 1, explication: "Le financement est traité séparément." },
      { q: "Une étude de marché déjà payée avant la décision doit être :", choix: ["Ajoutée au capital investi", "Ignorée, car c'est un coût passé", "Amortie sur la durée du projet", "Déduite de la valeur résiduelle"], bonne: 1, explication: "Elle ne dépend pas de la décision d'investir." },
      { q: "Un bien totalement amorti revendu 100 000 DH, avec un IS de 20 %, a une valeur résiduelle nette de :", choix: ["20 000 DH", "80 000 DH", "100 000 DH", "120 000 DH"], bonne: 1, explication: "La plus-value de 100 000 DH est imposée à 20 %." },
      { q: "Le BFR récupéré en fin de projet est :", choix: ["Imposé à l'IS", "Non imposé", "Imposé à moitié", "Soumis à la TVA"], bonne: 1, explication: "Ce n'est pas un produit, mais la libération d'un capital immobilisé." },
      { q: "Par rapport au linéaire, l'amortissement dégressif :", choix: ["Augmente le total des impôts payés", "Avance l'économie d'impôt dans le temps", "Supprime l'IS", "Réduit le capital investi"], bonne: 1, explication: "Le total est identique, mais il est obtenu plus tôt : la VAN augmente." },
      { q: "Des flux de trésorerie exprimés en dirhams courants doivent être actualisés :", choix: ["Au taux réel", "Au taux nominal", "Au taux d'inflation", "Au taux directeur de Bank Al-Maghrib"], bonne: 1, explication: "Principe de cohérence : flux nominaux avec taux nominal, flux réels avec taux réel." },
      { q: "Pour un taux réel de 7 % et une inflation de 2 %, le taux nominal exact est de :", choix: ["9 %", "9,14 %", "5 %", "14 %"], bonne: 1, explication: "1,07 x 1,02 - 1 = 9,14 % ; 9 % n'est qu'une approximation." },
    ],
  },

  3: {
    titre: "Les critères de choix en avenir certain",
    description: "VAN, indice de profitabilité, TRI par interpolation et délai de récupération simple et actualisé : formules, règles de décision et exemples chiffrés.",
    resume: md`
## L'essentiel — Critères de choix en avenir certain

- **Actualiser** : $F_t (1+k)^{-t}$ ; $k$ = taux de rentabilité minimal exigé, en général le **coût du capital**, majoré d'une prime si le projet est risqué.
- Flux constants : $V_0 = a \times \frac{1-(1+k)^{-n}}{k}$.
- **VAN** = $-I_0 + \sum CF_t (1+k)^{-t}$ ; projet acceptable si **VAN > 0** ; mesure la **création de valeur** en DH.
- **IP** = $\frac{\sum CF_t (1+k)^{-t}}{I_0} = 1 + \frac{VAN}{I_0}$ ; acceptable si **IP > 1** ; compare des projets de tailles différentes.
- **TRI** : taux qui annule la VAN ; acceptable si **TRI > k** ; c'est le taux maximal d'un financement sans perte.
- Interpolation : $TRI \approx r_1 + (r_2 - r_1) \frac{VAN(r_1)}{VAN(r_1) - VAN(r_2)}$, avec deux taux proches.
- **DRCI** simple (flux bruts) et **actualisé** (flux actualisés) : cumul des flux et interpolation dans l'année de récupération.
- Le DRCI mesure la **liquidité** et le risque, pas la rentabilité : il ignore les flux postérieurs.
- Pour un projet isolé, VAN > 0, IP > 1 et TRI > k vont **ensemble**.
- Convertir les décimales d'années en mois : $0{,}74 \times 12 \approx 9$ mois.
- **Flux non conventionnels** (−, +, −, par exemple une remise en état en fin de vie) : jusqu'à autant de TRI que de changements de signe (règle de Descartes) ; on décide alors avec la **VAN** ou le **TRI intégré**.
`,
    exercices: md`
### Exercice 2 — Un projet à flux variables

La SARL Tétouan Plast étudie un moule d'injection de 800 000 DH qui procurera des flux nets de 250 000, 300 000, 350 000 et 200 000 DH sur 4 ans. Taux d'actualisation : 9 %.
1. Calculez la VAN et l'IP.
2. Sachant que la VAN est de 4 794,59 DH à 14 % et de − 11 284,26 DH à 15 %, calculez le TRI.
3. Calculez le délai de récupération simple et actualisé.

<details><summary>Voir le corrigé</summary>

**1)**

| Date | Flux | Coefficient $1{,}09^{-t}$ | Flux actualisé | Cumul actualisé |
|---|---:|---:|---:|---:|
| 0 | −800 000 | 1 | −800 000,00 | −800 000,00 |
| 1 | 250 000 | 0,917431 | 229 357,80 | −570 642,20 |
| 2 | 300 000 | 0,841680 | 252 504,00 | −318 138,20 |
| 3 | 350 000 | 0,772183 | 270 264,22 | −47 873,99 |
| 4 | 200 000 | 0,708425 | 141 685,04 | **93 811,06** |

$VAN = \mathbf{93\,811{,}06\ DH}$ ; $IP = 1 + \frac{93\,811{,}06}{800\,000} = \mathbf{1{,}117}$.

**2)** $TRI \approx 14\,\% + 1\,\% \times \frac{4\,794{,}59}{4\,794{,}59 + 11\,284{,}26} = 14\,\% + 0{,}30\,\% = \mathbf{14{,}30\,\%}$, supérieur à 9 %.

**3)** Délai simple : cumul −550 000, −250 000, puis +100 000 en année 3 : $2 + \frac{250\,000}{350\,000} = 2{,}71$ ans, soit **2 ans et environ 9 mois**. Délai actualisé : $3 + \frac{47\,873{,}99}{141\,685{,}04} = 3{,}34$ ans, soit **3 ans et environ 4 mois**.

</details>

### Exercice 3 — Flux minimal et prix maximal

1. La SA Atlas Logistique veut investir 1 000 000 DH dans un entrepôt automatisé d'une durée de 6 ans, sans valeur résiduelle. Son taux exigé est de 12 %. Quel flux net annuel constant minimal doit procurer le projet ?
2. Une machine procurerait 180 000 DH de flux nets par an pendant 7 ans, plus une valeur résiduelle nette de 50 000 DH à la fin de l'année 7. Au taux de 11 %, quel prix maximal l'entreprise peut-elle payer ?

<details><summary>Voir le corrigé</summary>

**1)** Le flux minimal annule la VAN : $1\,000\,000 = CF \times \frac{1 - 1{,}12^{-6}}{0{,}12} = CF \times 4{,}111407$, d'où $CF = \frac{1\,000\,000}{4{,}111407} = \mathbf{243\,225{,}72\ DH}$ par an. En dessous, la VAN serait négative.

**2)** Le prix maximal est la valeur actuelle des flux :
$180\,000 \times \frac{1 - 1{,}11^{-7}}{0{,}11} + 50\,000 \times 1{,}11^{-7} = 180\,000 \times 4{,}712196 + 50\,000 \times 0{,}481658 = 848\,195{,}33 + 24\,082{,}92 = \mathbf{872\,278{,}25\ DH}$.
À ce prix, la VAN est nulle et le TRI est exactement de 11 %.

</details>

### Exercice 4 — Combien de TRI au plus ?

Pour chacune des suites de flux suivantes (en milliers de DH, dates 0 à 3), comptez les changements de signe, dites si le projet est conventionnel et donnez le nombre maximal de TRI selon la règle de Descartes :
a) −800 ; +300 ; +300 ; +400
b) −500 ; +900 ; −200 ; +100
c) −600 ; −200 ; +500 ; +700
d) +1 000 ; −400 ; −400 ; −400

<details><summary>Voir le corrigé</summary>

| Suite | Signes | Changements | Conventionnel ? | TRI au plus |
|---|---|:--:|:--:|:--:|
| a) | −, +, +, + | 1 | Oui | 1 |
| b) | −, +, −, + | 3 | Non | 3 |
| c) | −, −, +, + | 1 | Oui (dépense étalée sur deux dates) | 1 |
| d) | +, −, −, − | 1 | Profil d'**emprunt** (on reçoit d'abord) | 1 |

Pour la suite d), le TRI existe mais il se lit à l'envers : c'est un **coût**. On accepte l'opération si son TRI est **inférieur** au taux d'actualisation, comme pour un financement.

</details>

### Exercice 5 — Deux TRI pour la révision d'un chalutier

Un armateur d'Agadir étudie la remise en service d'un chalutier pour deux campagnes. Flux nets en milliers de DH : −1 000 aujourd'hui, +2 300 dans un an, −1 320 dans deux ans (grand carénage obligatoire et désarmement).
1. Montrez que le projet a deux TRI, 10 % et 20 %.
2. Calculez la VAN à 5 %, 8 %, 15 % et 25 %.
3. L'armateur exige 8 %. Doit-il accepter le projet ? Que penser de la phrase « le TRI est de 20 %, supérieur à 8 % » ?

<details><summary>Voir le corrigé</summary>

**1)** On pose $x = 1 + r$ : $-1\,000 + \frac{2\,300}{x} - \frac{1\,320}{x^2} = 0$, soit $1\,000x^2 - 2\,300x + 1\,320 = 0$. Discriminant : $2\,300^2 - 4 \times 1\,000 \times 1\,320 = 5\,290\,000 - 5\,280\,000 = 10\,000$, racine 100. D'où $x = \frac{2\,300 \pm 100}{2\,000}$, soit $x = 1{,}1$ ou $x = 1{,}2$ : **TRI de 10 % et de 20 %**.

**2)**
- à 5 % : $-1\,000 + \frac{2\,300}{1{,}05} - \frac{1\,320}{1{,}05^2} = -1\,000 + 2\,190{,}48 - 1\,197{,}28 = \mathbf{-6{,}80}$ ;
- à 8 % : $-1\,000 + 2\,129{,}63 - 1\,131{,}69 = \mathbf{-2{,}06}$ ;
- à 15 % : $-1\,000 + 2\,000{,}00 - 998{,}11 = \mathbf{+1{,}89}$ ;
- à 25 % : $-1\,000 + 1\,840{,}00 - 844{,}80 = \mathbf{-4{,}80}$.

**3)** À 8 %, la VAN est **négative** : le projet doit être **rejeté**. La phrase est trompeuse : avec deux TRI, aucun ne peut servir de règle de décision ; la VAN n'est positive qu'entre 10 % et 20 %. On décide avec la VAN au taux exigé. On remarque aussi que les montants en jeu sont faibles par rapport aux flux bruts : un petit écart sur le coût du carénage changerait la conclusion, ce qui justifie une analyse de sensibilité (chapitre 5).

</details>

### Exercice 6 — Une décharge contrôlée et son coût de fermeture (sujet d'examen)

Une société de services environnementaux de la région de Fès-Meknès exploite une décharge contrôlée sous contrat. Investissement : 5 000 milliers de DH. Flux nets d'exploitation : 1 800 par an pendant 4 ans. À la fin de l'année 5, la fermeture du site (couverture, traitement des lixiviats, surveillance) coûte 2 000. Taux d'actualisation : 8 %.

**Travail à faire :**
1. Calculez la VAN du projet **sans** le coût de fermeture, puis son TRI (on donne : 16,37 %).
2. Calculez la VAN **avec** le coût de fermeture.
3. Le projet complet a deux TRI : 2,55 % et −39,08 %. Lequel a un sens ? Que conclut-on ?
4. Calculez le TRI intégré en capitalisant les flux positifs et en actualisant les flux négatifs au taux de 8 %.
5. Rédigez la recommandation à la direction.

<details><summary>Voir le corrigé</summary>

**1)** $VAN = -5\,000 + 1\,800 \times \frac{1 - 1{,}08^{-4}}{0{,}08} = -5\,000 + 1\,800 \times 3{,}312127 = -5\,000 + 5\,961{,}83 = \mathbf{961{,}83}$. Le TRI de 16,37 % dépasse 8 % : sans le coût de fermeture, le projet paraît très rentable.

**2)** Valeur actuelle du coût de fermeture : $\frac{2\,000}{1{,}08^5} = 1\,361{,}17$. $VAN = 961{,}83 - 1\,361{,}17 = \mathbf{-399{,}34}$. Le projet détruit de la valeur.

**3)** Un TRI de −39,08 % n'a pas de sens économique. Le TRI de **2,55 %** se lit normalement : il est **inférieur** à 8 %, ce qui confirme la VAN négative. Les flux changent deux fois de signe (−, +, −) : il faut donc vérifier la conclusion par la VAN, ce qui est fait.

**4)** Valeur acquise des flux positifs à la date 5 : $1\,800 \times (1{,}08^4 + 1{,}08^3 + 1{,}08^2 + 1{,}08) = 1\,800 \times 4{,}866601 = 8\,759{,}88$.
Valeur actuelle des flux négatifs : $5\,000 + 1\,361{,}17 = 6\,361{,}17$.
$TRI_{intégré} = \left(\frac{8\,759{,}88}{6\,361{,}17}\right)^{1/5} - 1 = \mathbf{6{,}61\ \%}$, inférieur à 8 % : même conclusion, avec un **taux unique**.

**5)** Recommandation : rejeter le projet aux conditions actuelles. Sa rentabilité apparente (TRI de 16,37 %) vient de l'oubli du coût de fermeture, que le contrat et la réglementation environnementale rendent obligatoire. Pour le rendre acceptable, il faudrait obtenir une redevance de traitement plus élevée, allonger la durée d'exploitation ou faire supporter une partie de la fermeture par le donneur d'ordre (la commune ou le groupement de communes), puis recalculer la VAN.

</details>

`,
    qcm: [
      { q: "Le taux d'actualisation d'un projet représente :", choix: ["Le taux de TVA", "Le taux de rentabilité minimal exigé par l'entreprise", "Le taux de l'IS", "Le taux de croissance des ventes"], bonne: 1, explication: "On retient en général le coût du capital." },
      { q: "Un projet dont la VAN est positive :", choix: ["Doit être rejeté", "Rapporte plus que le taux exigé et crée de la valeur", "A un TRI inférieur au taux exigé", "A un IP inférieur à 1"], bonne: 1, explication: "VAN > 0, IP > 1 et TRI > k vont ensemble." },
      { q: "Pour un capital de 500 000 DH et une VAN de 50 000 DH, l'IP est de :", choix: ["0,10", "1,10", "10", "1,50"], bonne: 1, explication: "IP = 1 + VAN / I0 = 1 + 0,10." },
      { q: "Le TRI est le taux pour lequel :", choix: ["La VAN est maximale", "La VAN est nulle", "Le délai de récupération est nul", "L'IP est égal à 2"], bonne: 1, explication: "C'est le taux de rentabilité propre du projet." },
      { q: "Un projet est acceptable selon le TRI si :", choix: ["TRI < taux exigé", "TRI > taux exigé", "TRI = 0", "TRI > taux de l'IS"], bonne: 1, explication: "Il rapporte alors plus que le coût des fonds." },
      { q: "Si la VAN vaut + 6 000 DH à 10 % et − 4 000 DH à 11 %, le TRI est d'environ :", choix: ["10,4 %", "10,6 %", "10,9 %", "11,5 %"], bonne: 1, explication: "10 % + 1 % × 6 000 / 10 000 = 10,6 %." },
      { q: "Le délai de récupération actualisé est en général :", choix: ["Plus court que le délai simple", "Plus long que le délai simple", "Égal au délai simple", "Toujours de 5 ans"], bonne: 1, explication: "Les flux actualisés sont plus petits, il faut plus de temps pour récupérer la mise." },
      { q: "La principale limite du délai de récupération est qu'il :", choix: ["Exige un taux d'actualisation", "Ignore les flux postérieurs au délai", "Ne s'applique qu'aux grands projets", "Surestime la VAN"], bonne: 1, explication: "C'est un critère de liquidité, pas de rentabilité." },
      { q: "Une machine de 300 000 DH procure 100 000 DH par an. Son délai de récupération simple est de :", choix: ["2 ans", "3 ans", "4 ans", "30 mois"], bonne: 1, explication: "300 000 / 100 000 = 3 ans." },
      { q: "Quand le taux d'actualisation augmente, la VAN d'un projet classique :", choix: ["Augmente", "Diminue", "Ne change pas", "Devient toujours négative"], bonne: 1, explication: "Les flux futurs sont davantage réduits." },
      { q: "Un projet dont les flux sont -1 000, +2 500 et -1 560 peut avoir :", choix: ["Un seul TRI", "Jusqu'à deux TRI", "Exactement trois TRI", "Aucun flux actualisable"], bonne: 1, explication: "La suite change deux fois de signe : au plus deux TRI (ici 20 % et 30 %)." },
      { q: "Lorsqu'un projet a plusieurs TRI, la décision se prend de préférence avec :", choix: ["Le TRI le plus élevé", "Le TRI le plus faible", "La VAN au taux exigé par l'entreprise", "Le délai de récupération seul"], bonne: 2, explication: "La VAN reste toujours interprétable ; le TRI intégré donne aussi un taux unique." },
    ],
  },

  4: {
    titre: "Comparer des projets d'investissement",
    description: "Projets exclusifs : conflit entre VAN et TRI, taux de Fisher, VAN et TRI globaux, annuité équivalente pour des durées différentes et rationnement du capital.",
    resume: md`
## L'essentiel — Comparer des projets

- Pour un projet **isolé**, VAN, IP et TRI concordent ; pour **classer** des projets exclusifs, ils peuvent se contredire.
- Causes de conflit : **taille**, **profil** des flux (tôt ou tard), **durée**.
- Hypothèse implicite : la VAN réinvestit les flux au **taux k**, le TRI au **TRI** (souvent irréaliste).
- **Taux de Fisher** : taux qui égalise les VAN ; c'est le **TRI du projet différentiel** (B − A) ; si k < taux de Fisher, on retient le projet à la plus forte VAN à k.
- En cas de conflit, la **VAN** est le critère de référence.
- **Critères globaux** : valeur acquise $A = \sum CF_t (1+i)^{n-t}$ ; $VAN_G = A(1+k)^{-n} - I_0$ ; $TRI_G = (A/I_0)^{1/n} - 1$.
- **Taille** : on teste la rentabilité de l'investissement supplémentaire (projet différentiel) ; à budget limité, on compare les **IP**.
- **Durées différentes** : renouvellement jusqu'au PPCM des durées ou **annuité équivalente** $AE = VAN \times \frac{k}{1-(1+k)^{-n}}$ ; même classement.
- **Rationnement** : maximiser la VAN totale sous le budget ; classer par **IP décroissant** puis vérifier les combinaisons si les projets sont indivisibles.
- Le classement par IP vaut pour des projets **indépendants**, pas pour des projets exclusifs.
- **Durée optimale de renouvellement** : pour chaque durée $n$, $C_n = I + \sum E_t (1+k)^{-t} - R_n (1+k)^{-n}$, puis $CAE_n = C_n \times \frac{k}{1-(1+k)^{-n}}$ ; on retient le CAE **le plus faible**. Garder un ancien équipement un an de plus si ce coût est inférieur au CAE du neuf.
`,
    exercices: md`
### Exercice 2 — Critères globaux avec réinvestissement à 6 %

Deux projets exclusifs de 500 000 DH, sur 3 ans, ont les flux suivants : E : 300 000, 250 000, 100 000 ; F : 50 000, 200 000, 500 000. Taux d'actualisation : 9 %. Les flux intermédiaires ne peuvent être replacés qu'au taux de 6 %.
On donne : VAN à 9 % : E = 62 867,70 DH ; F = 100 299,30 DH. VAN à 17 % : E = 1 475,70 ; F = 1 023,03. VAN à 18 % : E = − 5 353,52 ; F = − 9 674,80.
1. Calculez le TRI de chaque projet. Les critères concordent-ils ?
2. Calculez la valeur acquise des flux au taux de 6 %, puis le TRI global et la VAN globale.
3. Concluez.

<details><summary>Voir le corrigé</summary>

**1)** $TRI_E \approx 17\,\% + 1\,\% \times \frac{1\,475{,}70}{6\,829{,}22} = \mathbf{17{,}22\,\%}$ ; $TRI_F \approx 17\,\% + 1\,\% \times \frac{1\,023{,}03}{10\,697{,}83} = \mathbf{17{,}10\,\%}$. Le TRI préfère légèrement E, la VAN préfère nettement F : **conflit** dû au profil des flux.

**2)**
- $A_E = 300\,000 \times 1{,}06^2 + 250\,000 \times 1{,}06 + 100\,000 = 337\,080 + 265\,000 + 100\,000 = 702\,080$ DH ; $TRI_G = (702\,080 / 500\,000)^{1/3} - 1 = \mathbf{11{,}98\,\%}$ ; $VAN_G = 702\,080 \times 1{,}09^{-3} - 500\,000 = \mathbf{42\,134{,}58\ DH}$.
- $A_F = 50\,000 \times 1{,}06^2 + 200\,000 \times 1{,}06 + 500\,000 = 56\,180 + 212\,000 + 500\,000 = 768\,180$ DH ; $TRI_G = (768\,180 / 500\,000)^{1/3} - 1 = \mathbf{15{,}39\,\%}$ ; $VAN_G = 768\,180 \times 1{,}09^{-3} - 500\,000 = \mathbf{93\,175{,}91\ DH}$.

**3)** Avec une hypothèse de réinvestissement réaliste (6 %), **F** l'emporte sur tous les critères globaux. Le TRI simple favorisait E parce qu'il supposait que ses flux, reçus tôt, seraient replacés à plus de 17 %, ce qui est impossible ici.

</details>

### Exercice 3 — Annuité équivalente

La SA Meknès Agro compare deux équipements exclusifs et renouvelables ; taux : 11 %.
- G : 900 000 DH, durée 4 ans, flux nets de 320 000 DH par an ;
- H : 1 300 000 DH, durée 7 ans, flux nets de 300 000 DH par an.

On donne : $\frac{1-1{,}11^{-4}}{0{,}11} = 3{,}102446$ et $\frac{1-1{,}11^{-7}}{0{,}11} = 4{,}712196$.
1. Calculez la VAN de chaque équipement.
2. Calculez leur annuité équivalente et concluez.

<details><summary>Voir le corrigé</summary>

**1)** $VAN_G = -900\,000 + 320\,000 \times 3{,}102446 = \mathbf{92\,782{,}62\ DH}$ ; $VAN_H = -1\,300\,000 + 300\,000 \times 4{,}712196 = \mathbf{113\,658{,}88\ DH}$.

**2)** $AE_G = 92\,782{,}62 / 3{,}102446 = \mathbf{29\,906{,}28\ DH}$ par an ; $AE_H = 113\,658{,}88 / 4{,}712196 = \mathbf{24\,120{,}15\ DH}$ par an. La VAN brute favorise H, mais elle compare des durées différentes. Ramenée à l'année, la création de valeur de **G** est supérieure : si l'équipement est renouvelable, G est préférable.

</details>

### Exercice 4 — Garder une machine 1, 2 ou 3 ans ?

Une imprimerie de Kénitra achète une machine de façonnage à 400 milliers de DH. Entretien : 20 la première année, 50 la deuxième, 90 la troisième. Valeurs de revente : 300 au bout d'un an, 230 au bout de deux ans, 170 au bout de trois ans. Taux : 10 %. On raisonne avant impôt.
1. Calculez le coût actualisé total pour chaque durée de détention.
2. Calculez le coût annuel équivalent et déduisez la durée optimale.

<details><summary>Voir le corrigé</summary>

**1)**
- $C_1 = 400 + \frac{20}{1{,}1} - \frac{300}{1{,}1} = 400 + 18{,}18 - 272{,}73 = \mathbf{145{,}45}$ ;
- $C_2 = 400 + 18{,}18 + \frac{50}{1{,}21} - \frac{230}{1{,}21} = 400 + 18{,}18 + 41{,}32 - 190{,}08 = \mathbf{269{,}42}$ ;
- $C_3 = 400 + 18{,}18 + 41{,}32 + \frac{90}{1{,}331} - \frac{170}{1{,}331} = 400 + 18{,}18 + 41{,}32 + 67{,}62 - 127{,}72 = \mathbf{399{,}40}$.

**2)**
- $CAE_1 = 145{,}45 \times 1{,}1 = \mathbf{160{,}00}$ ;
- $CAE_2 = 269{,}42 \times \frac{0{,}1}{1 - 1{,}1^{-2}} = 269{,}42 \times 0{,}576190 = \mathbf{155{,}24}$ ;
- $CAE_3 = 399{,}40 \times \frac{0{,}1}{1 - 1{,}1^{-3}} = 399{,}40 \times 0{,}402115 = \mathbf{160{,}60}$.

Le CAE est minimal pour **2 ans** : l'imprimerie doit renouveler la machine tous les deux ans. Au-delà, la hausse de l'entretien (90 la troisième année) n'est plus compensée par l'étalement du prix d'achat.

</details>

### Exercice 5 — La durée optimale des autocars de la SA Tiznit Transport

La SA **Tiznit Transport** exploite des autocars interurbains achetés 1 500 milliers de DH l'unité. Taux : 9 %. On raisonne avant impôt.

| Année | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---:|---:|---:|---:|---:|---:|
| Entretien de l'année | 50 | 90 | 140 | 200 | 270 | 350 |
| Revente en fin d'année | 1 150 | 900 | 700 | 540 | 410 | 300 |

1. Calculez le coût annuel équivalent pour des durées de 1 à 6 ans (coûts actualisés totaux donnés : 490,83 ; 864,11 ; 1 189,20 ; 1 488,86 ; 1 780,42 ; 2 076,71).
2. Quelle est la durée optimale ? Commentez la forme de la courbe des CAE.
3. Le directeur veut garder ses autocars 6 ans « pour amortir l'achat ». Combien cela coûte-t-il de plus par an et par autocar ?

<details><summary>Voir le corrigé</summary>

**1)** Coefficients $\frac{0{,}09}{1 - 1{,}09^{-n}}$ : 1,09 ; 0,568469 ; 0,395055 ; 0,308669 ; 0,257092 ; 0,222920.

| Durée | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---:|---:|---:|---:|---:|---:|
| CAE | 535,00 | 491,22 | 469,80 | 459,57 | **457,73** | 462,94 |

Par exemple, $CAE_5 = 1\,780{,}42 \times 0{,}257092 = 457{,}73$.

**2)** La durée optimale est de **5 ans** (CAE de 457,73). La courbe baisse vite au début (l'achat s'étale sur plus d'années), puis s'aplatit entre 4 et 6 ans, et remonte à 6 ans, quand l'entretien de 350 et la faible valeur de revente pèsent plus que l'étalement de l'achat.

**3)** $462{,}94 - 457{,}73 = \mathbf{5{,}21}$ milliers de DH de plus par an et par autocar. L'argument « amortir l'achat » confond l'amortissement comptable et le coût économique : ce qui compte est le **coût annuel équivalent**, et il est plus faible à 5 ans. L'écart reste modeste, ce qui montre qu'autour de l'optimum la décision peut tenir compte d'autres éléments (sécurité, image auprès des voyageurs, confort).

</details>

### Exercice 6 — Remplacer l'ancien autocar maintenant ou dans un an ? (sujet d'examen)

La SA **Tiznit Transport** (exercice 5) possède aussi un vieil autocar. Le CAE d'un autocar neuf, renouvelé tous les 5 ans, est de 457,73 milliers de DH. Taux : 9 %. Pour le vieil autocar :

| | Aujourd'hui | Dans 1 an | Dans 2 ans |
|---|---:|---:|---:|
| Valeur de revente | 500 | 380 | 280 |
| Entretien de l'année à venir | 250 | 380 | — |

**Travail à faire :**
1. Calculez le coût, exprimé en fin d'année, de la conservation du vieil autocar pendant l'année 1.
2. Faut-il le remplacer aujourd'hui ?
3. Calculez le coût de sa conservation pendant l'année 2. Quand faut-il le remplacer ?
4. Pourquoi compare-t-on le coût d'**une** année de l'ancien au CAE du neuf, et non au prix d'achat du neuf ?

<details><summary>Voir le corrigé</summary>

**1)** Garder l'autocar un an, c'est renoncer à le vendre 500 aujourd'hui (soit $500 \times 1{,}09 = 545$ en fin d'année), payer 250 d'entretien et le revendre 380 dans un an :
$545 - 380 + 250 = \mathbf{415}$.

**2)** $415 < 457{,}73$ : l'année supplémentaire avec l'ancien coûte **moins** qu'une année avec un neuf. On le **garde** cette année.

**3)** Année 2 : $380 \times 1{,}09 - 280 + 380 = 414{,}20 - 280 + 380 = \mathbf{514{,}20}$, supérieur à 457,73. Il faut donc **remplacer le vieil autocar dans un an**, à la fin de l'année 1.

**4)** Le neuf sera de toute façon acheté, maintenant ou plus tard, puis renouvelé tous les 5 ans. Retarder son achat d'un an, c'est économiser **une année** de son coût, mesurée par son CAE. On compare donc une année de l'ancien avec une année du neuf : comparer au prix d'achat total mélangerait un coût annuel et un coût sur 5 ans.

</details>

`,
    qcm: [
      { q: "Pour classer deux projets exclusifs, la VAN et le TRI :", choix: ["Concordent toujours", "Peuvent se contredire", "Ne s'appliquent pas", "Donnent toujours le même chiffre"], bonne: 1, explication: "Le conflit peut venir de la taille, du profil des flux ou de la durée." },
      { q: "La VAN suppose implicitement que les flux intermédiaires sont réinvestis :", choix: ["Au TRI", "Au taux d'actualisation", "À taux nul", "Au taux de l'IS"], bonne: 1, explication: "Le TRI, lui, suppose un réinvestissement au TRI." },
      { q: "Le taux de Fisher est :", choix: ["Le TRI du projet le plus rentable", "Le taux qui égalise les VAN de deux projets", "Le taux directeur de Bank Al-Maghrib", "Le taux de réinvestissement"], bonne: 1, explication: "On l'obtient comme le TRI du projet différentiel." },
      { q: "Si le taux d'actualisation est inférieur au taux de Fisher, on retient :", choix: ["Le projet au TRI le plus élevé", "Le projet dont la VAN au taux k est la plus élevée", "Le projet le moins cher", "Aucun des deux"], bonne: 1, explication: "En cas de conflit, la VAN est le critère de référence." },
      { q: "Le TRI global se calcule par :", choix: ["(A / I0) puissance 1/n moins 1", "A moins I0", "VAN / I0", "I0 / A"], bonne: 0, explication: "A est la valeur acquise des flux au taux de réinvestissement." },
      { q: "Lorsque le taux de réinvestissement est égal au taux d'actualisation, la VAN globale :", choix: ["Est nulle", "Est égale à la VAN classique", "Est toujours supérieure", "Ne peut pas être calculée"], bonne: 1, explication: "Les deux calculs reposent alors sur la même hypothèse." },
      { q: "Pour comparer des projets de durées différentes, on utilise :", choix: ["Le délai de récupération", "L'annuité équivalente ou le renouvellement", "Le TRI simple", "Le taux de marge"], bonne: 1, explication: "Les deux méthodes donnent le même classement." },
      { q: "L'annuité équivalente est égale à :", choix: ["VAN × k / (1 − (1 + k) puissance −n)", "VAN / n", "VAN × n", "I0 × k"], bonne: 0, explication: "C'est la VAN transformée en annuité constante." },
      { q: "En situation de rationnement du capital, on classe des projets indépendants selon :", choix: ["Leur TRI", "Leur indice de profitabilité", "Leur durée", "Leur délai de récupération"], bonne: 1, explication: "On maximise ainsi la VAN par dirham investi." },
      { q: "Si le TRI du projet différentiel (gros moins petit) dépasse le taux exigé :", choix: ["Le petit projet est préférable", "Le gros projet est préférable si les fonds sont disponibles", "Les deux sont rejetés", "Il faut choisir au hasard"], bonne: 1, explication: "L'investissement supplémentaire est alors lui-même rentable." },
      { q: "Pour déterminer la durée optimale de renouvellement d'un équipement, on retient la durée qui minimise :", choix: ["Le coût actualisé total", "Le coût annuel équivalent", "L'entretien de la dernière année", "Le prix d'achat"], bonne: 1, explication: "Le coût actualisé total augmente toujours avec la durée ; le coût annuel équivalent ramène chaque durée à un coût par année de service." },
      { q: "On garde un ancien équipement une année de plus lorsque le coût de cette année est :", choix: ["Supérieur au coût annuel équivalent du neuf", "Inférieur au coût annuel équivalent du neuf", "Inférieur au prix d'achat du neuf", "Égal à sa valeur comptable nette"], bonne: 1, explication: "Retarder l'achat du neuf d'un an fait économiser une année de son coût annuel équivalent." },
    ],
  },

  5: {
    titre: "Le choix en avenir risqué et incertain",
    description: "Investir face au risque : analyse de sensibilité, espérance et écart-type de la VAN, arbre de décision, critères de Laplace, Wald, maximax, Hurwicz et Savage.",
    resume: md`
## L'essentiel — Avenir risqué et incertain

- **Risque** : scénarios et **probabilités** connus ; **incertitude** : probabilités inconnues.
- **Sensibilité** : faire varier une hypothèse ; **point mort** du projet (flux qui annule la VAN) et **marge de sécurité**.
- $E(VAN) = \sum p_j VAN_j$ ; $\sigma(VAN) = \sqrt{\sum p_j (VAN_j - E)^2}$ ; $CV = \sigma / E$.
- Un projet **domine** s'il a une espérance plus forte **et** un écart-type plus faible ; sinon le choix dépend de l'aversion au risque.
- Flux indépendants : $V(VAN) = \sum V(CF_t) (1+k)^{-2t}$ ; si la VAN est normale, $P(VAN<0) = P(Z < -E/\sigma)$.
- **Arbre de décision** : nœuds de décision (carrés) et d'événement (ronds) ; résolution **de droite à gauche** ; met en évidence la valeur de la **flexibilité** et de l'**information**.
- **Laplace** : moyenne des résultats ; **Wald** : meilleur des minima (prudence) ; **maximax** : meilleur des maxima (audace).
- **Hurwicz** : $\alpha \times \max + (1-\alpha) \times \min$, $\alpha$ = coefficient d'optimisme.
- **Savage** : regrets par **état** (meilleur résultat de la colonne − résultat), puis plus petit regret maximal.
- **Taux ajusté au risque** : prime ajoutée au taux d'actualisation pour les projets plus risqués.
- **Options réelles** (abandon, expansion, attente, flexibilité) : valeur de l'option = VAN avec flexibilité − VAN sans flexibilité ; on la calcule par un arbre de décision en choisissant, à chaque nœud, la meilleure branche.
`,
    exercices: md`
### Exercice 2 — Des flux annuels indépendants

Un projet de 500 000 DH procure pendant 3 ans des flux annuels indépendants d'espérance 220 000 DH et d'écart-type 40 000 DH. Taux d'actualisation : 8 % ; on admet que la VAN suit une loi normale. On donne : $\frac{1-1{,}08^{-3}}{0{,}08} = 2{,}577097$ ; $1{,}08^{-2} = 0{,}857339$ ; $1{,}08^{-4} = 0{,}735030$ ; $1{,}08^{-6} = 0{,}630170$.
1. Calculez l'espérance de la VAN.
2. Calculez sa variance et son écart-type.
3. Quelle est la probabilité que le projet ne soit pas rentable ?

<details><summary>Voir le corrigé</summary>

**1)** $E(VAN) = -500\,000 + 220\,000 \times 2{,}577097 = \mathbf{66\,961{,}34\ DH}$.

**2)** $V(VAN) = 40\,000^2 \times (0{,}857339 + 0{,}735030 + 0{,}630170) = 1{,}6 \times 10^9 \times 2{,}222539 \approx 3{,}556 \times 10^9$ ; $\sigma(VAN) \approx \mathbf{59\,632{,}72\ DH}$.

**3)** $P(VAN < 0) = P\left(Z < \frac{-66\,961{,}34}{59\,632{,}72}\right) = P(Z < -1{,}12) = 1 - \Phi(1{,}12) = 1 - 0{,}8686 \approx \mathbf{13\,\%}$. Le projet a environ 87 % de chances d'être rentable.

</details>

### Exercice 3 — Faut-il tester le marché ?

La SA Atlas Cosmétiques peut lancer directement un nouveau produit : succès (probabilité 0,5, VAN de 800 milliers de DH) ou échec (probabilité 0,5, VAN de − 400). Elle peut aussi réaliser d'abord un **test de marché** coûtant 50 milliers de DH :
- le test est favorable avec une probabilité de 0,5 ; la probabilité de succès devient alors 0,8 ;
- il est défavorable avec une probabilité de 0,5 ; la probabilité de succès devient alors 0,2, et l'entreprise peut renoncer (VAN nulle).
1. Calculez l'espérance du lancement direct.
2. Résolvez l'arbre de décision avec test.
3. Quelle est la valeur de l'information apportée par le test ? Faut-il le faire ?

<details><summary>Voir le corrigé</summary>

**1)** $E(\text{lancement direct}) = 0{,}5 \times 800 + 0{,}5 \times (-400) = \mathbf{200}$ milliers de DH.

**2)** De droite à gauche :
- test favorable, lancement : $0{,}8 \times 800 + 0{,}2 \times (-400) = 560$ ; on lance ;
- test défavorable, lancement : $0{,}2 \times 800 + 0{,}8 \times (-400) = -160$, inférieur à 0 : on **renonce** (0) ;
- $E(\text{test}) = 0{,}5 \times 560 + 0{,}5 \times 0 - 50 = \mathbf{230}$ milliers de DH.

**3)** Sans tenir compte de son coût, le test porte l'espérance à $0{,}5 \times 560 = 280$ : sa valeur est de $280 - 200 = 80$ milliers de DH, supérieure à son coût de 50. Il faut **faire le test** : il permet d'éviter les lancements voués à l'échec.

</details>

### Exercice 4 — L'option d'abandon d'une SARL de Khouribga

Une SARL de Khouribga étudie un atelier de maintenance de 2 000 milliers de DH, exploité 2 ans. Taux : 8 %. La conjoncture sera bonne (probabilité 0,5 : flux de 1 400 par an) ou mauvaise (probabilité 0,5 : flux de 600 par an), ce qu'on saura dès la fin de l'année 1. À cette date, l'atelier peut être revendu 1 100.
1. Calculez la VAN dans chaque scénario et la VAN espérée, sans possibilité d'abandon.
2. En cas de mauvaise conjoncture, faut-il abandonner à la fin de l'année 1 ?
3. Calculez la VAN espérée avec l'option d'abandon et la valeur de cette option.

<details><summary>Voir le corrigé</summary>

**1)** Bonne conjoncture : $-2\,000 + \frac{1\,400}{1{,}08} + \frac{1\,400}{1{,}08^2} = -2\,000 + 1\,296{,}30 + 1\,200{,}27 = \mathbf{496{,}57}$.
Mauvaise conjoncture : $-2\,000 + \frac{600}{1{,}08} + \frac{600}{1{,}08^2} = -2\,000 + 555{,}56 + 514{,}40 = \mathbf{-930{,}04}$.
$E(VAN) = 0{,}5 \times 496{,}57 + 0{,}5 \times (-930{,}04) = \mathbf{-216{,}74}$ : le projet serait rejeté.

**2)** À la fin de l'année 1, en mauvaise conjoncture, poursuivre rapporte le flux de l'année 2, soit $\frac{600}{1{,}08} = 555{,}56$ en valeur de fin d'année 1 ; abandonner rapporte **1 100**. Il faut **abandonner**.

**3)** VAN en mauvaise conjoncture avec abandon : $-2\,000 + \frac{600 + 1\,100}{1{,}08} = -2\,000 + 1\,574{,}07 = -425{,}93$.
$E(VAN) = 0{,}5 \times 496{,}57 + 0{,}5 \times (-425{,}93) = \mathbf{35{,}32}$ : le projet devient acceptable.
Valeur de l'option d'abandon : $35{,}32 - (-216{,}74) = \mathbf{252{,}06}$.

</details>

### Exercice 5 — Un projet pilote qui ouvre une option d'expansion

Une coopérative de la région de l'Oriental étudie un pilote de séchage solaire de plantes aromatiques. Sa VAN, calculée seule, est de −300 milliers de DH. Taux : 10 %. Si le pilote réussit (probabilité 0,5), la coopérative pourra, à la fin de l'année 2, investir 4 000 dans une unité industrielle dont les flux futurs auront, à cette date, une valeur actuelle de 5 500. Si le pilote échoue, elle n'investira pas.
1. Le pilote doit-il être lancé si l'on ne regarde que sa propre VAN ?
2. Calculez la valeur, aujourd'hui, de l'option d'expansion.
3. Calculez la VAN globale du pilote avec son option. Conclusion ?

<details><summary>Voir le corrigé</summary>

**1)** Non : sa VAN de −300 est négative.

**2)** En cas de succès, l'expansion rapporte à la fin de l'année 2 : $5\,500 - 4\,000 = 1\,500$. En cas d'échec, on n'investit pas : 0 (c'est tout l'intérêt d'une option, on ne l'exerce que si elle est favorable). Valeur actuelle : $\frac{1\,500}{1{,}1^2} = 1\,239{,}67$ ; valeur espérée : $0{,}5 \times 1\,239{,}67 = \mathbf{619{,}83}$.

**3)** $VAN_{globale} = -300 + 619{,}83 = \mathbf{319{,}83}$ : il faut **lancer le pilote**. Sa VAN négative est le prix de l'information qui permettra de décider, en connaissance de cause, de l'investissement industriel. C'est un raisonnement que l'on retrouve dans les projets de recherche, les magasins test ou les premières exportations vers un nouveau marché.

</details>

### Exercice 6 — Investir tout de suite ou attendre un an ? (sujet d'examen)

La SA **El Jadida Bio**, qui produit des emballages compostables, peut construire une nouvelle unité pour 6 000 milliers de DH, exploitée 6 ans. Taux : 10 % ($\frac{1 - 1{,}1^{-6}}{0{,}1} = 4{,}355261$). Le marché sera porteur (probabilité 0,5 : flux de 1 800 par an) ou décevant (probabilité 0,5 : flux de 900 par an). Une étude de marché nationale sera publiée dans un an et lèvera l'incertitude. Si l'entreprise attend, l'investissement et ses 6 années de flux sont simplement décalés d'un an ; le coût reste de 6 000.

**Travail à faire :**
1. Calculez la VAN si l'entreprise investit tout de suite.
2. Calculez, à la date 1, la VAN du projet dans chaque scénario. Dans quel cas l'entreprise investira-t-elle ?
3. Calculez la VAN espérée, aujourd'hui, de la stratégie « attendre ».
4. Quelle stratégie choisir ? Quelle est la valeur de l'option d'attente ?
5. Citez deux risques que l'attente fait courir et que le calcul ne montre pas.

<details><summary>Voir le corrigé</summary>

**1)** Flux espéré : $0{,}5 \times 1\,800 + 0{,}5 \times 900 = 1\,350$. $VAN = -6\,000 + 1\,350 \times 4{,}355261 = \mathbf{-120{,}40}$.

**2)** À la date 1 :
- marché porteur : $-6\,000 + 1\,800 \times 4{,}355261 = \mathbf{1\,839{,}47}$, positive : on **investit** ;
- marché décevant : $-6\,000 + 900 \times 4{,}355261 = \mathbf{-2\,080{,}27}$, négative : on **n'investit pas** (VAN de 0).

**3)** $E(VAN) = \frac{0{,}5 \times 1\,839{,}47 + 0{,}5 \times 0}{1{,}1} = \frac{919{,}74}{1{,}1} = \mathbf{836{,}12}$.

**4)** Il faut **attendre** : 836,12 contre −120,40. Valeur de l'option d'attente : $836{,}12 - (-120{,}40) = \mathbf{956{,}52}$. L'attente évite d'engager 6 000 dans le scénario décevant ; elle coûte une année de décalage des flux dans le scénario porteur, mais ce coût est inférieur au gain.

**5)** Un **concurrent** peut occuper le marché pendant l'année d'attente et réduire les flux du scénario porteur ; une **prime** à l'investissement ou un taux de crédit avantageux peuvent disparaître. Il faut aussi vérifier que l'étude publiée lèvera vraiment l'incertitude.

</details>

`,
    qcm: [
      { q: "On parle d'avenir risqué lorsque :", choix: ["Les flux sont certains", "Les scénarios et leurs probabilités sont connus", "Les probabilités sont inconnues", "Le projet a une VAN négative"], bonne: 1, explication: "Sans probabilités, on parle d'avenir incertain." },
      { q: "L'écart-type de la VAN mesure :", choix: ["La rentabilité moyenne", "Le risque du projet", "Le délai de récupération", "Le coût du capital"], bonne: 1, explication: "C'est la dispersion des VAN possibles autour de l'espérance." },
      { q: "Un projet A domine un projet B si :", choix: ["A a une espérance plus forte et un écart-type plus faible", "A coûte plus cher", "A dure plus longtemps", "A a un écart-type plus élevé"], bonne: 0, explication: "Il est alors meilleur en rentabilité et en risque." },
      { q: "Le coefficient de variation est égal à :", choix: ["E / σ", "σ / E", "σ × E", "E − σ"], bonne: 1, explication: "Il mesure le risque par dirham de VAN espérée." },
      { q: "Le critère de Wald consiste à retenir le projet :", choix: ["Au meilleur maximum", "Au meilleur minimum", "À la meilleure moyenne", "Au plus faible regret maximal"], bonne: 1, explication: "C'est le critère prudent (maximin)." },
      { q: "Le critère de Laplace suppose que les états de la nature sont :", choix: ["Équiprobables", "Certains", "Impossibles", "Indépendants du projet"], bonne: 0, explication: "On retient la plus forte moyenne arithmétique." },
      { q: "Dans le critère de Hurwicz, le coefficient α s'applique :", choix: ["Au résultat minimal", "Au résultat maximal", "À la moyenne", "Au regret"], bonne: 1, explication: "Valeur = α × max + (1 − α) × min." },
      { q: "Pour le critère de Savage, le regret se calcule :", choix: ["Par projet, par rapport à son meilleur résultat", "Par état de la nature, par rapport au meilleur résultat de cet état", "Par rapport à la moyenne générale", "Par rapport au capital investi"], bonne: 1, explication: "On retient ensuite le plus petit regret maximal." },
      { q: "Un arbre de décision se résout :", choix: ["De gauche à droite", "De droite à gauche", "Au hasard", "Par le TRI"], bonne: 1, explication: "On part des branches finales en calculant les espérances." },
      { q: "Majorer le taux d'actualisation d'une prime de risque :", choix: ["Augmente la VAN", "Pénalise davantage les flux lointains", "Supprime le risque", "Ne change rien"], bonne: 1, explication: "Les flux éloignés sont plus fortement réduits." },
      { q: "La valeur d'une option réelle se mesure par :", choix: ["La VAN du projet sans flexibilité", "La différence entre la VAN avec flexibilité et la VAN sans flexibilité", "Le prix de revente de l'équipement", "Le TRI du projet"], bonne: 1, explication: "La VAN classique suppose que l'entreprise ne réagit pas à l'information ; l'option mesure la valeur de cette réaction." },
      { q: "Une option d'abandon a d'autant plus de valeur que :", choix: ["L'équipement est très spécifique et sans acheteur", "L'équipement garde une bonne valeur de revente", "La demande est certaine", "Le taux d'actualisation est nul"], bonne: 1, explication: "Abandonner n'est intéressant que si l'on récupère une somme importante en revendant." },
    ],
  },

  6: {
    titre: "Le financement par fonds propres",
    description: "Fonds propres : autofinancement, augmentation de capital, droit préférentiel de souscription, dilution, Bourse de Casablanca et capital-investissement.",
    resume: md`
## L'essentiel — Le financement par fonds propres

- Ressources : **internes** (autofinancement, cessions) ou **externes** (augmentation de capital, quasi-fonds propres, dettes).
- Les **fonds propres** sont la ressource la plus **sûre** (pas de remboursement) mais la plus **chère** (risque de l'actionnaire).
- **Autofinancement** = CAF − dividendes ; taux d'autofinancement = autofinancement / investissements ; indépendance, mais montant limité et **coût d'opportunité**.
- **Cession d'actifs** non stratégiques et **cession-bail** (lease-back) procurent de la trésorerie.
- **Augmentation en numéraire** décidée par l'**AGE** ; prix d'émission ≥ nominal ; écart = **prime d'émission**.
- $C' = \frac{NC + nE}{N + n}$ ; $DPS = C - C' = (C - E)\frac{n}{N+n}$ ; **parité** = N / n.
- Théoriquement **neutre** pour l'ancien actionnaire (souscrire ou vendre ses DPS) ; mais **dilution** du contrôle et du bénéfice par action.
- Incorporation de réserves (actions gratuites, pas d'argent frais), conversion de dettes, apport en nature.
- **Bourse de Casablanca** : visa de l'**AMMC**, levée de fonds et notoriété, contre information publique et coûts.
- **Capital-investissement** (risque, développement, transmission), business angels ; **quasi-fonds propres** : comptes courants bloqués, prêts participatifs, titres subordonnés, obligations convertibles ; subventions d'investissement.
- **Politique de dividende** : taux de rétention $b = 1 - d$, croissance $g = b \times ROE$ ; garder le bénéfice crée de la valeur si $ROE > k_e$, sinon mieux vaut distribuer ; réserve légale de 5 % du bénéfice jusqu'à 10 % du capital (loi 17-95).
`,
    exercices: md`
### Exercice 2 — L'augmentation de capital par incorporation de réserves

La SA Fès Textile a 50 000 actions cotées 240 DH. Elle incorpore des réserves au capital et attribue **une action gratuite pour cinq anciennes**.
1. Combien d'actions nouvelles sont créées ? L'entreprise reçoit-elle de l'argent ?
2. Calculez le cours théorique après l'opération et la valeur du droit d'attribution.
3. Un actionnaire détient 500 actions. Vérifiez que sa richesse est inchangée.

<details><summary>Voir le corrigé</summary>

**1)** $50\,000 / 5 = \mathbf{10\,000}$ actions gratuites. **Aucune ressource nouvelle** : les réserves sont transférées au poste capital ; les capitaux propres totaux ne changent pas.

**2)** Le prix d'émission est nul : $C' = \frac{50\,000 \times 240}{60\,000} = \mathbf{200\ DH}$. Droit d'attribution : $240 - 200 = \mathbf{40\ DH}$ par action ancienne.

**3)** Avant : $500 \times 240 = 120\,000$ DH. Après : il reçoit $500 / 5 = 100$ actions gratuites et détient 600 actions à 200 DH, soit **120 000 DH**. L'opération est neutre ; elle signale toutefois la solidité de l'entreprise et augmente la liquidité du titre.

</details>

### Exercice 3 — De la CAF à l'autofinancement

Données 2026 de la SA Oriental Matériaux (en DH) : résultat net 1 800 000 ; dotations aux amortissements 900 000 ; dotations aux provisions 150 000 ; reprises sur provisions 50 000 ; produits de cession d'immobilisations 300 000 ; valeur nette comptable des immobilisations cédées 200 000. L'assemblée distribue 40 % du résultat net. Les investissements de l'année s'élèvent à 3 300 000 DH.
1. Calculez la CAF par la méthode additive.
2. Calculez l'autofinancement et le taux d'autofinancement.
3. Comment financer le solde des investissements ?

<details><summary>Voir le corrigé</summary>

**1)** $CAF = 1\,800\,000 + 900\,000 + 150\,000 - 50\,000 - 300\,000 + 200\,000 = \mathbf{2\,700\,000\ DH}$. Les produits de cession sont retirés (ce ne sont pas des flux d'exploitation) et la VNC des éléments cédés, charge non décaissée, est rajoutée.

**2)** Dividendes : $40\,\% \times 1\,800\,000 = 720\,000$ DH. Autofinancement : $2\,700\,000 - 720\,000 = \mathbf{1\,980\,000\ DH}$. Taux d'autofinancement : $1\,980\,000 / 3\,300\,000 = \mathbf{60\,\%}$.

**3)** Le produit de cession (300 000 DH) est une ressource de l'exercice ; il reste $3\,300\,000 - 1\,980\,000 - 300\,000 = 1\,020\,000$ DH à financer par une ressource externe : emprunt bancaire, crédit-bail ou apport des associés, selon le coût et la capacité d'endettement de l'entreprise (chapitres 7 à 9).

</details>

### Exercice 4 — Autofinancement et réserve légale de la SA Berrechid Plastiques

La SA **Berrechid Plastiques** (capital de 10 000 milliers de DH, réserve légale déjà constituée : 900) présente un bénéfice net de 2 400, des dotations aux amortissements de 900 et des dotations nettes aux provisions de 100. L'assemblée générale distribue 35 % du bénéfice. Les investissements de l'année s'élèvent à 4 000.
1. Calculez la CAF, les dividendes et l'autofinancement.
2. Calculez le taux de rétention et le taux d'autofinancement.
3. Quelle dotation minimale à la réserve légale la loi 17-95 impose-t-elle cette année ?

<details><summary>Voir le corrigé</summary>

**1)** $CAF = 2\,400 + 900 + 100 = \mathbf{3\,400}$. Dividendes : $35\ \% \times 2\,400 = \mathbf{840}$. Autofinancement : $3\,400 - 840 = \mathbf{2\,560}$.

**2)** Taux de rétention : $b = 1 - 0{,}35 = \mathbf{65\ \%}$ du bénéfice. Taux d'autofinancement : $\frac{2\,560}{4\,000} = \mathbf{64\ \%}$ des investissements de l'année.

**3)** La loi impose de prélever 5 % du bénéfice, soit $5\ \% \times 2\,400 = 120$, tant que la réserve légale n'atteint pas 10 % du capital, soit 1 000. Il ne manque que $1\,000 - 900 = 100$ : la dotation obligatoire est de **100**, et la réserve légale atteint alors son plafond.

</details>

### Exercice 5 — Quel taux de distribution maximise la valeur de l'action ?

Une société cotée à la Bourse de Casablanca réalise un bénéfice par action (BPA) de 10 DH. Elle réinvestit ses réserves à une rentabilité des capitaux propres de 14 % ; ses actionnaires exigent 11 %. On applique le modèle de Gordon-Shapiro.
1. Pour des taux de distribution de 30 %, 60 % et 100 %, calculez le dividende actuel, le taux de croissance $g$ et la valeur de l'action.
2. Quelle politique crée le plus de valeur ? Pourquoi ?
3. Pourquoi le résultat obtenu avec 30 % doit-il être lu avec prudence ?

<details><summary>Voir le corrigé</summary>

**1)** $g = (1 - d) \times 14\ \%$, $D_1 = D_0 (1 + g)$ et $P_0 = \frac{D_1}{0{,}11 - g}$.

| Distribution $d$ | $D_0$ | $g$ | $D_1$ | $P_0$ |
|---|---:|---:|---:|---:|
| 30 % | 3,00 | 9,80 % | 3,294 | **274,50 DH** |
| 60 % | 6,00 | 5,60 % | 6,336 | 117,33 DH |
| 100 % | 10,00 | 0 % | 10,000 | 90,91 DH |

Par exemple, pour 60 % : $P_0 = \frac{6{,}336}{0{,}11 - 0{,}056} = \frac{6{,}336}{0{,}054} = 117{,}33$ DH.

**2)** La distribution la plus faible crée le plus de valeur, parce que l'entreprise réinvestit à 14 %, plus que les 11 % que les actionnaires obtiendraient ailleurs pour le même risque. Avec une distribution totale, il n'y a plus de croissance et l'action vaut simplement $\frac{10}{0{,}11} = 90{,}91$ DH.

**3)** Avec $g = 9{,}80\ \%$, très proche de $k_e = 11\ \%$, le dénominateur est petit (1,2 %) et la valeur devient très sensible aux hypothèses. Il est aussi peu réaliste de supposer que l'entreprise trouvera indéfiniment des projets à 14 % pour 70 % de son bénéfice : la rentabilité des nouveaux projets finit par baisser. Le modèle indique la **direction** (garder si $ROE > k_e$), pas une valeur précise.

</details>

### Exercice 6 — Dividende, autofinancement et capacité d'emprunt de la SA Skhirat Agro (sujet d'examen)

La SA **Skhirat Agro** doit financer en 2027 un projet de 12 000 milliers de DH. Données prévisionnelles : bénéfice net 6 000, CAF 9 000, capitaux propres avant affectation du résultat 30 000, dettes financières 24 000. Sa banque exige que les dettes financières ne dépassent ni les capitaux propres, ni 3 années de CAF. Le conseil hésite entre distribuer 50 % ou 20 % du bénéfice.

**Travail à faire :**
1. Pour chaque politique, calculez les dividendes, l'autofinancement et le besoin de financement externe.
2. Calculez la capacité d'endettement supplémentaire selon chaque règle bancaire (capitaux propres après mise en réserve du bénéfice non distribué).
3. Pour chaque politique, quel montant reste à trouver en dehors de l'emprunt ? Quelles solutions proposez-vous ?
4. Les actionnaires sont des familles qui comptent sur leur dividende. Rédigez une recommandation argumentée.

<details><summary>Voir le corrigé</summary>

**1)**

| | Distribution de 50 % | Distribution de 20 % |
|---|---:|---:|
| Dividendes | 3 000 | 1 200 |
| Autofinancement = 9 000 − dividendes | 6 000 | 7 800 |
| Besoin externe = 12 000 − autofinancement | **6 000** | **4 200** |

**2)** Capitaux propres après affectation : $30\,000 + 3\,000 = 33\,000$ (distribution de 50 %) ou $30\,000 + 4\,800 = 34\,800$ (distribution de 20 %).
- Règle « dettes ≤ capitaux propres » : $33\,000 - 24\,000 = 9\,000$ ou $34\,800 - 24\,000 = 10\,800$ ;
- Règle « dettes ≤ 3 années de CAF » : $3 \times 9\,000 - 24\,000 = \mathbf{3\,000}$ dans les deux cas.

C'est la **capacité de remboursement** qui limite l'emprunt à 3 000.

**3)** Reste à financer hors emprunt : $6\,000 - 3\,000 = \mathbf{3\,000}$ avec la distribution de 50 % ; $4\,200 - 3\,000 = \mathbf{1\,200}$ avec la distribution de 20 %. Solutions : augmentation de capital en numéraire auprès des actionnaires ou d'un fonds de capital-investissement, apports en comptes courants d'associés bloqués, crédit-bail pour une partie des équipements (qui ne pèse pas sur la même ligne de crédit), prime de la Charte de l'investissement si le projet y est éligible, ou étalement du projet sur deux exercices.

**4)** Si le projet rapporte plus que le coût des fonds propres, la distribution de 20 % est préférable : elle réduit de 1 800 le financement à trouver et évite de faire entrer de nouveaux associés. Pour tenir compte des familles, on peut proposer un compromis : un dividende réduit cette année (par exemple 30 %), annoncé comme temporaire et lié au projet, pour limiter l'effet de signal, avec un retour à la distribution habituelle quand le projet produira ses flux. Le solde serait couvert par un crédit-bail sur une partie des équipements.

</details>

`,
    qcm: [
      { q: "L'autofinancement est égal à :", choix: ["La CAF", "La CAF moins les dividendes distribués", "Le résultat net", "Le chiffre d'affaires moins les charges"], bonne: 1, explication: "C'est la part de la CAF conservée par l'entreprise." },
      { q: "L'autofinancement :", choix: ["Est gratuit", "A un coût d'opportunité pour les actionnaires", "Doit être remboursé", "Est imposé à la TVA"], bonne: 1, explication: "Il s'agit des fonds des actionnaires, qui en attendent une rentabilité." },
      { q: "L'augmentation de capital d'une SA est décidée par :", choix: ["Le directeur financier", "L'assemblée générale extraordinaire", "Bank Al-Maghrib", "Le commissaire aux comptes"], bonne: 1, explication: "Loi 17-95 relative aux sociétés anonymes." },
      { q: "La prime d'émission correspond à :", choix: ["Le nominal des actions nouvelles", "L'excédent du prix d'émission sur le nominal", "Le dividende versé", "La valeur du DPS"], bonne: 1, explication: "Elle est inscrite dans les capitaux propres, distincte du capital." },
      { q: "Avec 100 000 actions à 180 DH et 25 000 actions nouvelles à 150 DH, le cours théorique après l'opération est de :", choix: ["165 DH", "174 DH", "176 DH", "180 DH"], bonne: 1, explication: "(18 000 000 + 3 750 000) / 125 000 = 174 DH." },
      { q: "Dans l'exemple précédent, la valeur théorique du DPS est de :", choix: ["4 DH", "6 DH", "30 DH", "150 DH"], bonne: 1, explication: "DPS = 180 − 174." },
      { q: "L'actionnaire qui ne souscrit pas à une augmentation de capital et vend ses DPS subit :", choix: ["Une perte de richesse théorique", "Une dilution de son contrôle", "Une hausse de sa part du capital", "Une obligation de rembourser"], bonne: 1, explication: "Sa richesse est théoriquement préservée, mais sa part diminue." },
      { q: "Une augmentation de capital par incorporation de réserves :", choix: ["Apporte de l'argent frais", "N'apporte aucune ressource nouvelle", "Augmente les dettes", "Supprime le capital"], bonne: 1, explication: "Elle transfère des réserves vers le capital." },
      { q: "L'introduction en Bourse de Casablanca exige le visa :", choix: ["De la DGI", "De l'AMMC", "De l'OMPIC", "Du tribunal de commerce"], bonne: 1, explication: "L'Autorité marocaine du marché des capitaux vise le prospectus." },
      { q: "Un compte courant d'associé bloqué est :", choix: ["Une dette fournisseur", "Un quasi-fonds propre", "Une subvention", "Un produit d'exploitation"], bonne: 1, explication: "Les associés s'engagent à ne pas retirer les fonds pendant une durée donnée." },
      { q: "Une société qui réinvestit ses réserves à 16 % alors que ses actionnaires exigent 12 % a intérêt à :", choix: ["Distribuer tout son bénéfice", "Garder une large part de son bénéfice", "Emprunter pour payer ses dividendes", "Réduire son capital"], bonne: 1, explication: "Quand la rentabilité des projets dépasse le coût des fonds propres, conserver le bénéfice augmente la valeur de l'action." },
      { q: "Si le taux de rétention est de 60 % et la rentabilité des capitaux propres de 15 %, le taux de croissance des dividendes est de :", choix: ["6 %", "9 %", "15 %", "25 %"], bonne: 1, explication: "g = b x ROE = 0,6 x 15 % = 9 %." },
    ],
  },

  7: {
    titre: "Le financement par endettement et les financements alternatifs",
    description: "Emprunt indivis (annuités constantes, amortissements constants, in fine), coût actuariel après impôt, obligations, crédit-bail et finance participative.",
    resume: md`
## L'essentiel — Endettement et financements alternatifs

- Avantages de la dette : **intérêts déductibles** (coût net ≈ $i(1-t)$) et **effet de levier** ; inconvénient : remboursement obligatoire, **risque financier**.
- **Annuités constantes** : $a = C_0 \frac{i}{1-(1+i)^{-n}}$ ; **amortissements constants** : $C_0 / n$ par an, annuités décroissantes ; **in fine** : intérêts seuls, capital à la fin.
- Contrôle du tableau : dernier amortissement = capital restant dû en début de dernière année.
- Intérêts totaux : amortissements constants < annuités constantes < in fine, mais même **coût actuariel** (le taux nominal) sans frais.
- **Coût actuariel** : taux qui égalise la somme reçue nette et les décaissements actualisés ; les **frais** l'augmentent.
- Après impôt : décaissement net = annuité − t × intérêts ; sans frais, coût = $i(1-t)$.
- **Obligations** : nominal, prix d'émission, prix de remboursement, taux facial ; primes d'émission et de remboursement augmentent le coût ; visa de l'**AMMC** pour l'appel public.
- **Crédit-bail** : financement à 100 %, redevances déductibles, mais perte de l'économie d'impôt sur les amortissements ; option d'achat finale.
- **Finance participative** (loi 103-12, depuis 2017) : **mourabaha** (marge fixe connue), **ijara** (location, ijara wa iqtina), **moucharaka**, **moudaraba**, salam, istisna'a ; **sukuk**.
- **Tamwilcom** garantit une partie des crédits aux TPE et PME.
- **Emprunt bonifié** : VAN du financement = somme reçue nette − valeur actuelle des décaissements nets d'IS, actualisés au coût d'un **emprunt ordinaire après impôt** $k_d(1-t)$ ; $VAN_{ajustée} = VAN_{de\ base} + VAN_{du\ financement}$.
`,
    exercices: md`
### Exercice 2 — Le coût d'un emprunt obligataire

La SA Maroc Énergies Vertes émet 20 000 obligations de nominal 1 000 DH, au prix de 980 DH, taux facial 5 %, remboursables in fine dans 5 ans à 1 010 DH.
1. Calculez les fonds levés, le coupon annuel par obligation et les deux primes.
2. Le coût actuariel $r$ vérifie $980 = 50 \times \frac{1-(1+r)^{-5}}{r} + 1\,010 \times (1+r)^{-5}$. On donne : $f(r) = -980 + 50 \times \frac{1-(1+r)^{-5}}{r} + 1\,010 \times (1+r)^{-5}$ vaut 27,8353 à 5 % et − 14,6511 à 6 %. Calculez $r$.
3. Pourquoi ce coût dépasse-t-il le taux facial ?

<details><summary>Voir le corrigé</summary>

**1)** Fonds levés : $20\,000 \times 980 = \mathbf{19\,600\,000\ DH}$. Coupon : $1\,000 \times 5\,\% = \mathbf{50\ DH}$ par an. Prime d'émission : $1\,000 - 980 = 20$ DH ; prime de remboursement : $1\,010 - 1\,000 = 10$ DH par obligation.

**2)** $r \approx 5\,\% + 1\,\% \times \frac{27{,}8353}{27{,}8353 + 14{,}6511} = 5\,\% + 0{,}66\,\% = \mathbf{5{,}66\,\%}$ avant impôt (la valeur exacte, 5,65 %, est très proche : l'interpolation linéaire surestime légèrement le taux).

**3)** L'émetteur reçoit moins que le nominal (980 au lieu de 1 000) et rembourse plus (1 010) : ces deux primes s'ajoutent aux coupons et élèvent le coût au-dessus du taux facial de 5 %.

</details>

### Exercice 3 — Mourabaha ou crédit classique ?

Une PME de Fès doit financer une chaîne d'embouteillage de 500 000 DH. Deux offres :
- une banque participative achète la chaîne et la lui revend **560 000 DH**, payables en 4 versements annuels égaux ;
- une banque classique lui prête 500 000 DH à 6 % sur 4 ans, par annuités constantes.
On donne : la VAN des flux de la mourabaha pour l'entreprise ($-500\,000 + 140\,000 \times \frac{1-(1+r)^{-4}}{r}$) vaut 8 185,33 DH à 4 % et − 3 566,93 DH à 5 %.
1. Calculez le versement annuel de la mourabaha et la marge de la banque.
2. Calculez le taux implicite de la mourabaha.
3. Calculez l'annuité et le total remboursé du crédit classique. Quelle offre est la moins chère avant impôt ?

<details><summary>Voir le corrigé</summary>

**1)** Versement : $560\,000 / 4 = \mathbf{140\,000\ DH}$ par an. Marge : $560\,000 - 500\,000 = \mathbf{60\,000\ DH}$, fixée dès la signature.

**2)** Taux implicite : $4\,\% + 1\,\% \times \frac{8\,185{,}33}{8\,185{,}33 + 3\,566{,}93} = \mathbf{4{,}70\,\%}$.

**3)** Annuité du crédit : $500\,000 \times \frac{0{,}06}{1 - 1{,}06^{-4}} = 144\,295{,}75$ DH ; total remboursé : **577 182,98 DH**. Avant impôt, la **mourabaha** est ici moins chère (taux implicite de 4,70 % contre 6 %). La comparaison complète doit aussi intégrer les frais, les garanties exigées et le traitement fiscal de chaque formule.

</details>

### Exercice 4 — L'avantage d'un prêt bonifié in fine

Une SARL de Chefchaouen obtient un prêt de 900 milliers de DH à 2 %, remboursable in fine dans 3 ans. Un emprunt ordinaire lui coûterait 7 %. IS : 20 %. On donne $\frac{1 - 1{,}056^{-3}}{0{,}056} = 2{,}692918$.
1. Calculez le coût après impôt d'un emprunt ordinaire et les intérêts annuels nets d'IS du prêt bonifié.
2. Calculez la VAN du financement.
3. Que vaudrait la VAN du financement d'un emprunt ordinaire à 7 % ?

<details><summary>Voir le corrigé</summary>

**1)** Coût ordinaire après impôt : $7\ \% \times 0{,}8 = \mathbf{5{,}6\ \%}$. Intérêts nets : $900 \times 2\ \% \times 0{,}8 = \mathbf{14{,}40}$ par an.

**2)** Valeur actuelle des décaissements nets à 5,6 % : $14{,}40 \times 2{,}692918 + \frac{900}{1{,}056^3} = 38{,}78 + 764{,}28 = 803{,}05$ (arrondi).
$VAN_{du\ financement} = 900 - 803{,}05 = \mathbf{96{,}95}$.

**3)** **Zéro** : ses décaissements nets (intérêts de $900 \times 7\ \% \times 0{,}8 = 50{,}40$, puis le capital) actualisés à 5,6 %, son propre coût après impôt, redonnent exactement 900. Un financement aux conditions du marché ne crée ni ne détruit de valeur ; seul l'écart de taux en crée.

</details>

### Exercice 5 — Un prêt bonifié remboursable par annuités constantes

Une entreprise de Béni Mellal finance un équipement d'irrigation goutte-à-goutte par un prêt de 1 500 milliers de DH à 2 %, remboursable par 5 annuités constantes. Un emprunt ordinaire lui coûterait 7 %. IS : 20 %.
1. Calculez l'annuité constante.
2. Établissez le tableau d'amortissement et les décaissements nets d'IS.
3. Calculez la VAN du financement au coût ordinaire après impôt.

<details><summary>Voir le corrigé</summary>

**1)** $a = 1\,500 \times \frac{0{,}02}{1 - 1{,}02^{-5}} = \mathbf{318{,}24}$.

**2)** Décaissement net = annuité − 20 % × intérêts ; actualisation à $7\ \% \times 0{,}8 = 5{,}6\ \%$.

| Année | Capital dû en début | Intérêts | Amortissement | Économie d'IS | Décaissement net | Valeur actuelle |
|---|---:|---:|---:|---:|---:|---:|
| 1 | 1 500,00 | 30,00 | 288,24 | 6,00 | 312,24 | 295,68 |
| 2 | 1 211,76 | 24,24 | 294,00 | 4,85 | 313,39 | 281,03 |
| 3 | 917,76 | 18,36 | 299,88 | 3,67 | 314,57 | 267,13 |
| 4 | 617,88 | 12,36 | 305,88 | 2,47 | 315,77 | 253,93 |
| 5 | 312,00 | 6,24 | 312,00 | 1,25 | 316,99 | 241,39 |
| **Total** | | | **1 500,00** | | | **1 339,16** |

**3)** $VAN_{du\ financement} = 1\,500 - 1\,339{,}16 = \mathbf{160{,}84}$. L'avantage est plus faible qu'avec un remboursement in fine de même taux, car le capital est remboursé plus tôt : l'entreprise profite moins longtemps du taux bonifié.

</details>

### Exercice 6 — VAN ajustée d'une PME de Sidi Kacem (sujet d'examen)

Une PME de mécanique agricole étudie une extension dont la **VAN de base**, calculée au coût du capital, est de −150 milliers de DH. Elle peut obtenir pour ce projet un prêt de 3 000 à 1,75 %, remboursable in fine dans 4 ans, moyennant des frais de dossier de 30 payés à la signature et déductibles. Un emprunt bancaire ordinaire lui coûterait 6,5 %. IS : 20 %. On donne $\frac{1 - 1{,}052^{-4}}{0{,}052} = 3{,}529538$.

**Travail à faire :**
1. Calculez la somme reçue nette des frais, après économie d'impôt sur les frais.
2. Calculez la valeur actuelle des décaissements nets du prêt.
3. Calculez la VAN du financement, puis la VAN ajustée du projet. Faut-il réaliser l'extension ?
4. Le directeur propose d'actualiser les flux du prêt au taux bonifié de 1,75 %. Que trouverait-il ? Expliquez son erreur.
5. Citez deux conditions qui pourraient remettre en cause la conclusion.

<details><summary>Voir le corrigé</summary>

**1)** Frais nets d'IS : $30 \times (1 - 0{,}2) = 24$. Somme reçue nette : $3\,000 - 24 = \mathbf{2\,976}$.

**2)** Intérêts : $3\,000 \times 1{,}75\ \% = 52{,}50$, soit $52{,}50 \times 0{,}8 = 42{,}00$ nets d'IS par an. Taux d'actualisation : $6{,}5\ \% \times 0{,}8 = 5{,}2\ \%$.
$VA = 42 \times 3{,}529538 + \frac{3\,000}{1{,}052^4} = 148{,}24 + 2\,449{,}39 = \mathbf{2\,597{,}63}$.

**3)** $VAN_{du\ financement} = 2\,976 - 2\,597{,}63 = \mathbf{378{,}37}$.
$VAN_{ajustée} = -150 + 378{,}37 = \mathbf{228{,}37}$ : l'extension devient **rentable** grâce au prêt et doit être réalisée.

**4)** Au taux de 1,75 % (1,4 % après impôt), la valeur actuelle des décaissements serait presque égale à la somme reçue, et la VAN du financement serait proche de zéro, voire négative à cause des frais. L'erreur est d'actualiser au taux du prêt lui-même : on mesure alors son coût par rapport à lui-même. L'avantage se mesure par rapport à l'**alternative réelle**, un emprunt ordinaire à 6,5 %, d'où l'actualisation à 5,2 %.

**5)** Le prêt peut être réservé à un montant ou à un secteur précis, ou exiger un nombre d'emplois créés que la PME n'est pas sûre de tenir ; la banque peut aussi demander des garanties personnelles du dirigeant. Si l'avantage n'est pas certain, il faut refaire le calcul avec une VAN du financement réduite : la VAN de base étant négative, le projet ne tient que grâce au prêt.

</details>

`,
    qcm: [
      { q: "Avec un taux de 8 % et un IS de 20 %, le coût après impôt d'un emprunt sans frais est de :", choix: ["8 %", "6,4 %", "1,6 %", "10 %"], bonne: 1, explication: "8 % × (1 − 0,20) = 6,4 %, car les intérêts sont déductibles." },
      { q: "Dans un emprunt à annuités constantes, la part d'amortissement du capital :", choix: ["Diminue chaque année", "Augmente chaque année", "Reste constante", "Est nulle"], bonne: 1, explication: "Les intérêts diminuent avec le capital restant dû." },
      { q: "Le mode de remboursement qui génère le total d'intérêts le plus élevé est :", choix: ["L'amortissement constant", "L'annuité constante", "L'in fine", "Ils sont tous égaux"], bonne: 2, explication: "Le capital reste dû en totalité jusqu'à la fin." },
      { q: "L'annuité constante d'un emprunt de C0 au taux i sur n ans est égale à :", choix: ["C0 / n", "C0 × i", "C0 × i / (1 − (1 + i) puissance −n)", "C0 × (1 + i) puissance n"], bonne: 2, explication: "Formule de l'annuité constante." },
      { q: "Des frais de dossier sur un emprunt :", choix: ["Réduisent son coût actuariel", "Augmentent son coût actuariel", "N'ont aucun effet", "Sont remboursés par la banque"], bonne: 1, explication: "La somme effectivement reçue diminue." },
      { q: "Après impôt, le décaissement net d'une échéance d'emprunt est égal à :", choix: ["L'annuité", "L'annuité moins l'IS sur les intérêts", "L'annuité moins l'IS sur le capital remboursé", "Les seuls intérêts"], bonne: 1, explication: "Seuls les intérêts sont déductibles, pas le remboursement du capital." },
      { q: "Une obligation émise à 980 DH pour un nominal de 1 000 DH comporte :", choix: ["Une prime de remboursement de 20 DH", "Une prime d'émission de 20 DH", "Un coupon de 20 DH", "Une décote fiscale"], bonne: 1, explication: "Elle augmente le coût de l'emprunt pour l'émetteur." },
      { q: "En crédit-bail, l'entreprise locataire :", choix: ["Amortit le bien dès la signature", "Déduit les redevances mais perd l'économie d'impôt sur les amortissements", "Est propriétaire du bien", "Ne paie aucun impôt"], bonne: 1, explication: "Elle ne devient propriétaire qu'en levant l'option d'achat." },
      { q: "La mourabaha est :", choix: ["Un prêt à taux variable", "Une vente par la banque avec une marge connue à l'avance", "Une location simple", "Une prise de participation"], bonne: 1, explication: "La banque achète le bien et le revend à terme à l'entreprise." },
      { q: "L'équivalent participatif du crédit-bail est :", choix: ["La moucharaka", "L'ijara", "Le salam", "La moudaraba"], bonne: 1, explication: "L'ijara wa iqtina se termine par un transfert de propriété." },
      { q: "Pour mesurer l'avantage d'un prêt bonifié, on actualise ses décaissements nets au :", choix: ["Taux bonifié du prêt", "Coût après impôt d'un emprunt aux conditions normales", "Taux d'inflation", "Taux de rentabilité du projet"], bonne: 1, explication: "L'avantage se mesure par rapport à l'alternative réelle de l'entreprise : un emprunt ordinaire." },
      { q: "La VAN du financement d'un emprunt contracté exactement aux conditions du marché est :", choix: ["Toujours positive", "Nulle", "Toujours négative", "Égale au montant emprunté"], bonne: 1, explication: "Actualisés à son propre coût après impôt, ses décaissements redonnent la somme reçue." },
    ],
  },

  8: {
    titre: "Le coût du capital et la structure financière",
    description: "Coût des fonds propres (Gordon-Shapiro, MEDAF), coût de la dette après impôt, CMPC, effet de levier et théories de la structure financière (Modigliani-Miller).",
    resume: md`
## L'essentiel — Coût du capital et structure financière

- **Coût du capital** : rentabilité minimale exigée par l'ensemble des apporteurs de fonds ; sert de **taux d'actualisation** et de taux plancher.
- **Gordon-Shapiro** : $k_e = \frac{D_1}{P_0} + g$, avec $D_1 = D_0(1+g)$.
- **MEDAF** : $k_e = r_f + \beta \times (E(R_m) - r_f)$ ; $r_f$ approché par les bons du Trésor ; $\beta$ = risque systématique.
- **Coût de la dette** : coût actuariel $k_d$, et après impôt $k_d(1-t)$ ; les dividendes, eux, ne sont pas déductibles.
- **CMPC** = $\frac{E}{E+D} k_e + \frac{D}{E+D} k_d (1-t)$, en **valeurs de marché** et selon la structure cible.
- Un projet de même risque est retenu si son **TRI > CMPC** ; un projet plus risqué exige une prime.
- **Effet de levier** : $R_f = [R_e + (R_e - i)\frac{D}{CP}](1-t)$ ; positif si $R_e > i$, **effet massue** si $R_e < i$.
- L'endettement augmente la rentabilité attendue **et** le risque des actionnaires.
- **MM 1958** : structure neutre sans impôt ; **MM 1963** : $V_L = V_U + tD$ ; **compromis** : avantage fiscal contre coûts de faillite, d'où un endettement optimal.
- **Hiérarchie des financements** (Myers) : autofinancement, puis dette, puis augmentation de capital ; règles bancaires : dettes financières ≤ capitaux propres, dettes / CAF ≈ 3 à 4 ans.
- **Projet d'un autre métier** : bêta du comparable désendetté $\beta_A = \frac{\beta_E}{1 + (1-t)D/E}$, réendetté à la structure du projet $\beta_E = \beta_A (1 + (1-t)D/E)$, puis MEDAF et **CMPC du projet** : c'est le risque du projet, pas celui de l'entreprise, qui fixe le taux.
`,
    exercices: md`
### Exercice 2 — L'effet de levier de la SA Gharb Conserves

L'actif économique de la SA Gharb Conserves s'élève à 20 millions de DH. IS : 20 %. Trois structures sont envisagées :
- A : 20 millions de capitaux propres, aucune dette ;
- B : 12 millions de capitaux propres et 8 millions de dettes à 8 % ;
- C : 8 millions de capitaux propres et 12 millions de dettes à 9 % (taux plus élevé, risque accru).
1. Calculez la rentabilité financière de chaque structure si la rentabilité économique est de 12 %.
2. Même question si la rentabilité économique tombe à 6 %.
3. Commentez.

<details><summary>Voir le corrigé</summary>

**1)** $R_e = 12\,\%$ :
- A : $12\,\% \times 0{,}8 = \mathbf{9{,}60\,\%}$ ;
- B : $[12\,\% + (12\,\% - 8\,\%) \times \frac{8}{12}] \times 0{,}8 = [12\,\% + 2{,}67\,\%] \times 0{,}8 = \mathbf{11{,}73\,\%}$ ;
- C : $[12\,\% + (12\,\% - 9\,\%) \times \frac{12}{8}] \times 0{,}8 = [12\,\% + 4{,}5\,\%] \times 0{,}8 = \mathbf{13{,}20\,\%}$.

**2)** $R_e = 6\,\%$ :
- A : $\mathbf{4{,}80\,\%}$ ;
- B : $[6\,\% - 2\,\% \times 0{,}667] \times 0{,}8 = \mathbf{3{,}73\,\%}$ ;
- C : $[6\,\% - 3\,\% \times 1{,}5] \times 0{,}8 = \mathbf{1{,}20\,\%}$.

**3)** Quand la rentabilité économique dépasse le coût de la dette, l'endettement **amplifie** la rentabilité des actionnaires (effet de levier). Quand elle devient inférieure, il la **détruit** (effet massue) : la structure C, la plus endettée, passe de la meilleure à la pire. Le choix dépend de la **stabilité** attendue de la rentabilité économique.

</details>

### Exercice 3 — Gordon-Shapiro dans les deux sens

1. Le dernier dividende versé par une action est de 8 DH ; il croît de 5 % par an. Les actionnaires exigent 11 %. Quelle est la valeur théorique de l'action ?
2. Cette action cote en réalité 120 DH. Quel taux de rentabilité les investisseurs exigent-ils implicitement ?
3. Pourquoi faut-il utiliser $D_1$ et non $D_0$ ?

<details><summary>Voir le corrigé</summary>

**1)** $D_1 = 8 \times 1{,}05 = 8{,}40$ DH ; $P_0 = \frac{8{,}40}{0{,}11 - 0{,}05} = \frac{8{,}40}{0{,}06} = \mathbf{140\ DH}$.

**2)** $k_e = \frac{8{,}40}{120} + 5\,\% = 7\,\% + 5\,\% = \mathbf{12\,\%}$ : le marché exige plus que 11 %, d'où un cours inférieur à 140 DH.

**3)** Le modèle actualise les dividendes **futurs** : le premier dividende que touchera l'acheteur d'aujourd'hui est celui de l'année prochaine, $D_1$ ; le dividende $D_0$ a déjà été versé à l'ancien propriétaire.

</details>

### Exercice 4 — Désendetter un bêta

Une société cotée de l'agroalimentaire a un bêta de ses actions de 1,1 et un rapport dettes financières sur capitaux propres de 0,6. IS : 20 %.
1. Calculez son bêta désendetté.
2. Que mesure ce bêta ? Pourquoi est-il plus faible que 1,1 ?

<details><summary>Voir le corrigé</summary>

**1)** $\beta_A = \frac{1{,}1}{1 + (1 - 0{,}2) \times 0{,}6} = \frac{1{,}1}{1{,}48} = \mathbf{0{,}7432}$.

**2)** Il mesure le seul **risque économique** de l'activité agroalimentaire, comme si la société n'avait pas de dette. Il est plus faible que le bêta observé parce que l'endettement ajoute un **risque financier** aux actionnaires : les intérêts sont fixes, donc le bénéfice qui leur revient varie plus fort que le résultat d'exploitation. Le désendettement retire ce risque financier.

</details>

### Exercice 5 — Réendetter selon la structure du projet

Le bêta désendetté du secteur de la logistique frigorifique est de 0,8. Une entreprise de Tanger hésite entre trois structures de financement pour un entrepôt : $D/E$ = 0,25 ; 0,5 ; 1. IS : 20 %. Taux sans risque : 3 % ; prime de risque du marché : 6 %.
1. Calculez, pour chaque structure, le bêta réendetté et le coût des fonds propres.
2. Commentez l'évolution du coût des fonds propres.

<details><summary>Voir le corrigé</summary>

**1)** $\beta_E = 0{,}8 \times (1 + 0{,}8 \times D/E)$ et $k_e = 3\ \% + \beta_E \times 6\ \%$.

| $D/E$ | $\beta_E$ | $k_e$ |
|---|---:|---:|
| 0,25 | $0{,}8 \times 1{,}2 = 0{,}960$ | $3 + 0{,}96 \times 6 = \mathbf{8{,}76\ \%}$ |
| 0,5 | $0{,}8 \times 1{,}4 = 1{,}120$ | $3 + 1{,}12 \times 6 = \mathbf{9{,}72\ \%}$ |
| 1 | $0{,}8 \times 1{,}8 = 1{,}440$ | $3 + 1{,}44 \times 6 = \mathbf{11{,}64\ \%}$ |

**2)** Plus le projet est endetté, plus le risque des actionnaires augmente et plus ils exigent une rentabilité élevée : le coût des fonds propres passe de 8,76 % à 11,64 %. C'est la contrepartie de l'**effet de levier** (section 8.5) : la dette, moins chère, pèse davantage dans le CMPC, mais elle rend les fonds propres plus coûteux.

</details>

### Exercice 6 — Quel taux pour la diversification de la SA Agadir Distribution ? (sujet d'examen)

La SA **Agadir Distribution**, dont le CMPC est de 8 %, étudie une unité de recyclage de plastiques : investissement de 10 000 milliers de DH, flux nets de 2 000 par an pendant 7 ans. Une société comparable du recyclage a un bêta de 1,6 et un rapport $D/E$ de 0,8. Le projet sera financé avec un rapport $D/E$ de 0,6. Taux sans risque : 3 % ; prime de risque du marché : 6,5 % ; coût de la dette avant impôt : 6 % ; IS : 20 %.

**Travail à faire :**
1. Calculez la VAN du projet au CMPC de l'entreprise.
2. Calculez le bêta désendetté du comparable, puis le bêta réendetté du projet.
3. Calculez le coût des fonds propres et le CMPC du projet (pondérations : $\frac{E}{D+E}$ et $\frac{D}{D+E}$).
4. Calculez la VAN au CMPC du projet (on retiendra 9,54 %). Le TRI du projet est de 9,20 %. Conclusion ?
5. Expliquez pourquoi les deux VAN aboutissent à des décisions différentes.

<details><summary>Voir le corrigé</summary>

**1)** $VAN_{8\,\%} = -10\,000 + 2\,000 \times \frac{1 - 1{,}08^{-7}}{0{,}08} = -10\,000 + 2\,000 \times 5{,}206370 = \mathbf{412{,}74}$.

**2)** $\beta_A = \frac{1{,}6}{1 + 0{,}8 \times 0{,}8} = \frac{1{,}6}{1{,}64} = \mathbf{0{,}9756}$ ; $\beta_E = 0{,}9756 \times (1 + 0{,}8 \times 0{,}6) = 0{,}9756 \times 1{,}48 = \mathbf{1{,}4439}$.

**3)** $k_e = 3\ \% + 1{,}4439 \times 6{,}5\ \% = \mathbf{12{,}39\ \%}$. Avec $D/E = 0{,}6$ : $\frac{E}{D+E} = \frac{1}{1{,}6} = 0{,}625$ et $\frac{D}{D+E} = 0{,}375$.
$CMPC = 0{,}625 \times 12{,}39\ \% + 0{,}375 \times 6\ \% \times 0{,}8 = 7{,}74\ \% + 1{,}80\ \% = \mathbf{9{,}54\ \%}$.

**4)** $VAN_{9{,}54\,\%} = -10\,000 + 2\,000 \times \frac{1 - 1{,}0954^{-7}}{0{,}0954} = -10\,000 + 2\,000 \times 4{,}943039 = \mathbf{-113{,}92}$.
Le TRI de 9,20 % est supérieur au CMPC de l'entreprise (8 %) mais **inférieur** au CMPC du projet (9,54 %) : le projet ne rémunère pas son risque. Il faut le **rejeter** dans sa forme actuelle.

**5)** Le CMPC de 8 % mesure le risque de la **distribution**, l'activité actuelle. Le recyclage est plus risqué (bêta désendetté de 0,98) : les actionnaires exigent davantage pour le financer. En l'actualisant à 8 %, la direction aurait accepté un projet qui détruit de la valeur. Pour le rendre acceptable, il faudrait améliorer ses flux (contrats d'achat garantis avec des industriels, prime de la Charte de l'investissement) ou réduire son coût.

</details>

`,
    qcm: [
      { q: "Le coût du capital sert principalement de :", choix: ["Taux de TVA", "Taux d'actualisation des projets de même risque", "Taux de change", "Taux de marge commerciale"], bonne: 1, explication: "C'est aussi la rentabilité minimale exigée." },
      { q: "Selon Gordon-Shapiro, avec D1 = 6 DH, P0 = 100 DH et g = 4 %, le coût des fonds propres est de :", choix: ["6 %", "10 %", "4 %", "24 %"], bonne: 1, explication: "6 / 100 + 4 % = 10 %." },
      { q: "Dans le MEDAF, le bêta mesure :", choix: ["Le risque total de l'entreprise", "Le risque systématique de l'action par rapport au marché", "Le taux sans risque", "Le taux de croissance du dividende"], bonne: 1, explication: "Un bêta supérieur à 1 signale une action plus risquée que le marché." },
      { q: "Avec rf = 3 %, une prime de marché de 6 % et un bêta de 1,5, le MEDAF donne :", choix: ["9 %", "12 %", "10,5 %", "6 %"], bonne: 1, explication: "3 % + 1,5 × 6 % = 12 %." },
      { q: "Le coût après impôt d'une dette à 7 % avec un IS de 20 % est de :", choix: ["7 %", "5,6 %", "1,4 %", "8,4 %"], bonne: 1, explication: "7 % × 0,8." },
      { q: "Les dividendes versés aux actionnaires sont :", choix: ["Déductibles du résultat fiscal", "Non déductibles", "Déductibles à moitié", "Exonérés de toute imposition"], bonne: 1, explication: "C'est pourquoi l'impôt ne réduit pas le coût des fonds propres." },
      { q: "Pour pondérer le CMPC, on retient de préférence :", choix: ["Les valeurs nominales", "Les valeurs de marché", "Les montants des dividendes", "Le chiffre d'affaires"], bonne: 1, explication: "Capitalisation boursière et valeur de marché de la dette." },
      { q: "L'effet de levier est positif lorsque :", choix: ["La rentabilité économique est supérieure au coût de la dette", "Le coût de la dette est supérieur à la rentabilité économique", "L'entreprise n'a pas de dettes", "Les capitaux propres sont négatifs"], bonne: 0, explication: "Dans le cas contraire, on parle d'effet massue." },
      { q: "Selon Modigliani et Miller (1963), avec impôt, l'endettement :", choix: ["Ne change rien à la valeur", "Augmente la valeur grâce à l'économie d'impôt sur les intérêts", "Diminue toujours la valeur", "Supprime le risque"], bonne: 1, explication: "V endettée = V non endettée + t × D." },
      { q: "Selon la théorie de la hiérarchie des financements, l'entreprise préfère d'abord :", choix: ["L'augmentation de capital", "L'autofinancement", "L'emprunt obligataire", "Le capital-risque"], bonne: 1, explication: "Puis la dette, et en dernier recours l'augmentation de capital." },
      { q: "Une entreprise qui se diversifie dans un métier plus risqué doit actualiser le nouveau projet :", choix: ["À son propre CMPC", "Au CMPC calculé à partir du risque du nouveau métier", "Au taux des bons du Trésor", "Au taux de son dernier emprunt"], bonne: 1, explication: "Le taux d'actualisation dépend du risque du projet ; on l'estime à partir de sociétés comparables du nouveau métier." },
      { q: "Le bêta désendetté d'une société mesure :", choix: ["Le risque financier dû à ses dettes", "Le seul risque économique de son activité", "Le taux d'intérêt de ses emprunts", "La part de ses dettes dans le passif"], bonne: 1, explication: "Désendetter le bêta retire l'effet de l'endettement sur le risque des actionnaires." },
    ],
  },

  9: {
    titre: "Le choix du mode de financement et le plan de financement",
    description: "Choisir entre emprunt et crédit-bail (coût actuariel après impôt, VAN du financement), capacité d'endettement et construction du plan de financement.",
    resume: md`
## L'essentiel — Choix du financement et plan de financement

- Critères : **coût** après impôt, **risque** financier, **contrôle**, **flexibilité**, **disponibilité**, adéquation des durées.
- **Équilibre financier** : emplois stables financés par des ressources stables.
- Flux du **crédit-bail** vus par l'entreprise : + prix du bien à la date 0 ; − redevance × (1 − t) ; − **t × DAP** (économie d'impôt perdue) ; − option d'achat.
- **Coût actuariel** du crédit-bail : taux qui égalise le prix du bien et ces décaissements ; à comparer à $k_d(1-t)$ de l'emprunt.
- **VAN du financement** : flux du crédit-bail actualisés au coût après impôt de l'emprunt ; positive → crédit-bail plus avantageux.
- **Capacité d'endettement** : dettes financières / capitaux propres **≤ 1** ; dettes financières / CAF **≤ 3 à 4 ans** ; ressources stables / emplois stables ≥ 1.
- **Plan de financement** : prévisionnel sur 3 à 5 ans ; exigé par les banques ; à distinguer du tableau de financement (historique).
- **Emplois** : investissements, augmentation du BFR, remboursements d'emprunts (capital), dividendes. **Ressources** : CAF, cessions nettes, augmentations de capital, emprunts, subventions.
- Les **intérêts** ne sont pas des emplois : ils sont déjà déduits de la CAF.
- **Équilibrage** : nouvel emprunt, crédit-bail, apport, différé, étalement des investissements, baisse des dividendes ; garder une **marge de sécurité** de trésorerie.
- **Actions ou emprunt** : $BPA = \frac{(REX - I)(1-t)}{N}$ ; au **point d'indifférence** les deux BPA sont égaux ; au-dessus, l'emprunt donne le meilleur BPA, en dessous l'émission d'actions ; le BPA se complète par les ratios bancaires et l'analyse du risque.
`,
    exercices: md`
### Exercice 2 — Le plan de financement de la SARL Ifrane Hôtellerie

Données prévisionnelles (en milliers de DH) ; trésorerie initiale : 100.

| Éléments | Année 1 | Année 2 | Année 3 |
|---|---:|---:|---:|
| Investissements | 2 400 | 0 | 300 |
| Augmentation du BFR | 100 | 20 | 20 |
| Remboursement des emprunts existants | 200 | 200 | 200 |
| Dividendes | 0 | 100 | 150 |
| CAF prévisionnelle (avant nouvel emprunt) | 600 | 900 | 1 000 |
| Apport des associés | 800 | 0 | 0 |
| Prime à l'investissement | 240 | 0 | 0 |

1. Établissez le plan de financement et la trésorerie de fin d'année. Conclusion ?
2. La banque propose un emprunt de 1 200 en début d'année 1, au taux de 7 %, remboursable par amortissements constants de 240 à partir de la fin de l'année 2. Les intérêts nets d'IS réduisent la CAF de 67,2 en années 1 et 2 et de 53,76 en année 3. Établissez le nouveau plan.

<details><summary>Voir le corrigé</summary>

**1)**

| Éléments | Année 1 | Année 2 | Année 3 |
|---|---:|---:|---:|
| Total des emplois | 2 700 | 320 | 670 |
| Total des ressources | 1 640 | 900 | 1 000 |
| Solde | −1 060 | +580 | +330 |
| Trésorerie fin d'année | **−960** | **−380** | **−50** |

Le plan est **déséquilibré** : la trésorerie est négative pendant trois ans. L'investissement de l'année 1 ne peut pas être financé par les seuls apports et la CAF.

**2)**

| Éléments | Année 1 | Année 2 | Année 3 |
|---|---:|---:|---:|
| Emplois initiaux | 2 700 | 320 | 670 |
| Remboursement du nouvel emprunt | 0 | 240 | 240 |
| **Total des emplois** | **2 700** | **560** | **910** |
| CAF après intérêts | 532,8 | 832,8 | 946,24 |
| Apport et prime | 1 040 | 0 | 0 |
| Nouvel emprunt | 1 200 | 0 | 0 |
| **Total des ressources** | **2 772,8** | **832,8** | **946,24** |
| Solde | +72,8 | +272,8 | +36,24 |
| **Trésorerie fin d'année** | **172,8** | **445,6** | **481,84** |

Le plan est désormais **équilibré**, avec une trésorerie positive chaque année. L'excédent qui s'accumule (481,84 en année 3) permettrait éventuellement d'emprunter un peu moins ou de prévoir le remboursement anticipé d'un emprunt existant.

</details>

### Exercice 3 — Combien peut-on encore emprunter ?

La SA Settat Matériaux présente : capitaux propres 6 000 milliers de DH ; dettes financières 4 200 ; CAF annuelle 1 200. Sa banque applique deux règles : dettes financières ≤ capitaux propres et dettes financières ≤ 4 années de CAF.
1. Calculez le montant maximal de dette supplémentaire selon chaque règle.
2. Quelle est la contrainte déterminante ? Que conseillez-vous pour un projet de 1 500 ?

<details><summary>Voir le corrigé</summary>

**1)** Autonomie financière : $6\,000 - 4\,200 = \mathbf{1\,800}$. Capacité de remboursement : $4 \times 1\,200 - 4\,200 = 4\,800 - 4\,200 = \mathbf{600}$.

**2)** C'est la **capacité de remboursement** qui limite l'endettement : 600 seulement. Pour un projet de 1 500, il faut compléter la dette par des **fonds propres** (augmentation de capital, apports en comptes courants bloqués), par un **crédit-bail** ou par une prime à l'investissement, et vérifier que le projet augmentera la CAF, ce qui relèvera la capacité d'emprunt future.

</details>

### Exercice 4 — Le BPA de la SA Essaouira Argan Cosmétiques

La SA **Essaouira Argan Cosmétiques** (50 000 actions, sans dette) finance une ligne de conditionnement de 3 000 milliers de DH. Solution A : émission de 20 000 actions à 150 DH. Solution B : emprunt de 3 000 à 6 %. Résultat d'exploitation prévu : 1 200. IS : 20 %.
1. Calculez le BPA de chaque solution.
2. Calculez le point d'indifférence.

<details><summary>Voir le corrigé</summary>

**1)** Solution A : $\frac{1\,200 \times 0{,}8}{70} = \frac{960}{70} = \mathbf{13{,}71\ DH}$.
Solution B : intérêts $3\,000 \times 6\ \% = 180$ ; $\frac{(1\,200 - 180) \times 0{,}8}{50} = \frac{816}{50} = \mathbf{16{,}32\ DH}$.

**2)** $\frac{REX^*}{70} = \frac{REX^* - 180}{50}$, soit $50\,REX^* = 70\,REX^* - 12\,600$, d'où $REX^* = \mathbf{630}$. Le résultat prévu (1 200) est bien au-dessus : l'emprunt donne le meilleur BPA.

</details>

### Exercice 5 — BPA et risque : trois scénarios

On reprend la SA **Essaouira Argan Cosmétiques** (exercice 4). Le résultat d'exploitation dépend des exportations : 500 (probabilité 0,3), 1 200 (probabilité 0,5) ou 1 800 (probabilité 0,2).
1. Calculez le BPA de chaque solution dans chaque scénario.
2. Calculez le BPA espéré de chaque solution.
3. Les écarts-types du BPA sont de 5,25 DH (actions) et 7,35 DH (emprunt). Interprétez.

<details><summary>Voir le corrigé</summary>

**1)**

| Résultat d'exploitation | 500 | 1 200 | 1 800 |
|---|---:|---:|---:|
| BPA solution A : $\frac{REX \times 0{,}8}{70}$ | 5,71 | 13,71 | 20,57 |
| BPA solution B : $\frac{(REX - 180) \times 0{,}8}{50}$ | 5,12 | 16,32 | 25,92 |

**2)** $E(BPA_A) = 0{,}3 \times 5{,}71 + 0{,}5 \times 13{,}71 + 0{,}2 \times 20{,}57 = \mathbf{12{,}69\ DH}$.
$E(BPA_B) = 0{,}3 \times 5{,}12 + 0{,}5 \times 16{,}32 + 0{,}2 \times 25{,}92 = \mathbf{14{,}88\ DH}$.

**3)** L'emprunt donne un BPA espéré plus élevé (14,88 contre 12,69 DH), mais aussi plus **dispersé** (écart-type de 7,35 contre 5,25 DH) : c'est l'effet de levier, qui amplifie les bons comme les mauvais résultats. Dans le scénario pessimiste (500), le BPA de l'emprunt passe même sous celui des actions, car le résultat tombe sous le point d'indifférence de 630. Le choix dépend de l'aversion au risque des actionnaires et de la probabilité du scénario pessimiste.

</details>

### Exercice 6 — Trois financements pour la SA Témara Industrie (sujet d'examen)

La SA **Témara Industrie** compte 200 000 actions. Capitaux propres : 24 000 milliers de DH ; dettes financières : 8 000 à 6 % (480 d'intérêts par an). Résultat d'exploitation actuel : 3 000. Elle doit financer un projet de 12 000, qui porterait le résultat d'exploitation à 4 000 et la CAF à 6 500. IS : 20 %. Sa banque exige des dettes financières au plus égales aux capitaux propres et à 3 années de CAF.
- **A** : émission de 80 000 actions à 150 DH ;
- **B** : emprunt de 12 000 à 7 % ;
- **C** : émission de 40 000 actions à 150 DH et emprunt de 6 000 à 7 %.

**Travail à faire :**
1. Calculez le BPA actuel, puis le BPA de chaque solution après le projet.
2. Calculez, pour chaque solution, le rapport dettes financières sur capitaux propres et le rapport dettes financières sur CAF. Quelle solution la banque refuse-t-elle ?
3. Calculez le point d'indifférence entre A et B.
4. Rédigez une recommandation.

<details><summary>Voir le corrigé</summary>

**1)** BPA actuel : $\frac{(3\,000 - 480) \times 0{,}8}{200} = \frac{2\,016}{200} = \mathbf{10{,}08\ DH}$.

| | A | B | C |
|---|---:|---:|---:|
| Intérêts | 480 | $480 + 840 = 1\,320$ | $480 + 420 = 900$ |
| Résultat net = (4 000 − intérêts) × 0,8 | 2 816 | 2 144 | 2 480 |
| Nombre d'actions (milliers) | 280 | 200 | 240 |
| **BPA** | **10,06** | **10,72** | **10,33** |

**2)**

| | A | B | C |
|---|---:|---:|---:|
| Capitaux propres | 36 000 | 24 000 | 30 000 |
| Dettes financières | 8 000 | 20 000 | 14 000 |
| Dettes / capitaux propres | 0,22 | 0,83 | 0,47 |
| Dettes / CAF (6 500) | 1,23 | **3,08** | 2,15 |

La solution **B** dépasse la limite de 3 années de CAF (3,08) : la banque la **refuse**, malgré son meilleur BPA.

**3)** $\frac{REX^* - 480}{280} = \frac{REX^* - 1\,320}{200}$, soit $200\,REX^* - 96\,000 = 280\,REX^* - 369\,600$, d'où $REX^* = \mathbf{3\,420}$. Le résultat prévu de 4 000 n'est que 17 % au-dessus de ce seuil : la marge de sécurité de l'emprunt est faible.

**4)** Recommandation : retenir la solution **mixte C**. Elle est acceptée par la banque (2,15 années de CAF), elle donne un BPA de 10,33 DH, supérieur au BPA actuel (10,08 DH), alors que la solution A le **dilue** légèrement (10,06 DH), et elle laisse une réserve de capacité d'endettement pour un imprévu. Elle suppose que les actionnaires actuels souscrivent à l'augmentation de capital, grâce à leur **droit préférentiel de souscription**, pour garder le contrôle de la société.

</details>

`,
    qcm: [
      { q: "Selon la règle de l'équilibre financier, un investissement durable doit être financé par :", choix: ["Un découvert bancaire", "Des ressources stables", "Les dettes fournisseurs", "Les avances clients"], bonne: 1, explication: "Fonds propres et dettes à moyen et long terme." },
      { q: "Dans les flux du crédit-bail vus par l'entreprise, la date 0 comporte :", choix: ["Un décaissement égal au prix du bien", "Une ressource égale au prix du bien évité", "Le paiement de l'option", "Aucun flux"], bonne: 1, explication: "L'entreprise n'a pas à payer le bien elle-même." },
      { q: "En choisissant le crédit-bail plutôt que l'achat, l'entreprise perd :", choix: ["La déduction des redevances", "L'économie d'impôt sur les amortissements", "La TVA récupérable", "Le droit d'utiliser le bien"], bonne: 1, explication: "Elle n'est pas propriétaire, donc ne peut pas amortir le bien." },
      { q: "Pour comparer emprunt et crédit-bail, on compare :", choix: ["Leurs coûts actuariels après impôt", "Le coût avant impôt de l'un et après impôt de l'autre", "Leurs montants nominaux", "Leurs durées uniquement"], bonne: 0, explication: "Il faut une base homogène." },
      { q: "Si les flux du crédit-bail actualisés au coût après impôt de l'emprunt ont une VAN positive :", choix: ["L'emprunt est plus avantageux", "Le crédit-bail est plus avantageux", "Les deux sont équivalents", "Aucun n'est possible"], bonne: 1, explication: "C'est la méthode de la VAN du financement." },
      { q: "La norme bancaire usuelle d'autonomie financière est :", choix: ["Dettes financières ≤ capitaux propres", "Dettes financières ≤ 10 % du chiffre d'affaires", "Capitaux propres ≤ dettes", "Dettes ≤ 1 an de CAF"], bonne: 0, explication: "Le ratio dettes financières / capitaux propres doit rester inférieur ou égal à 1." },
      { q: "La capacité de remboursement d'une entreprise s'apprécie souvent par :", choix: ["Dettes financières / CAF", "Chiffre d'affaires / stocks", "Résultat / capital", "Dividendes / CAF"], bonne: 0, explication: "On vise en général 3 à 4 années de CAF au plus." },
      { q: "Le plan de financement est :", choix: ["Un document historique", "Un document prévisionnel sur plusieurs années", "Un tableau de trésorerie mensuel", "Un état de synthèse obligatoire du CGNC"], bonne: 1, explication: "Le tableau de financement, lui, décrit le passé." },
      { q: "Dans un plan de financement, les intérêts d'emprunt :", choix: ["Figurent dans les emplois", "Sont déjà pris en compte dans la CAF", "Figurent dans les ressources", "Sont ignorés"], bonne: 1, explication: "Seul le remboursement du capital est un emploi." },
      { q: "Pour équilibrer un plan déficitaire, on peut notamment :", choix: ["Augmenter les dividendes", "Obtenir un différé d'amortissement de l'emprunt", "Accélérer tous les investissements", "Réduire la CAF"], bonne: 1, explication: "On peut aussi emprunter, recourir au crédit-bail ou réduire les dividendes." },
      { q: "Lorsque le résultat d'exploitation prévu est supérieur au point d'indifférence, le meilleur BPA est obtenu par :", choix: ["L'émission d'actions nouvelles", "L'emprunt", "Les deux solutions de façon égale", "L'autofinancement uniquement"], bonne: 1, explication: "Au-dessus du point d'indifférence, l'effet de levier de la dette est favorable aux actionnaires." },
      { q: "Une émission d'actions nouvelles réduit le bénéfice par action lorsque :", choix: ["Elle augmente le nombre d'actions plus vite que le résultat net", "Elle supprime les intérêts", "Elle est réservée aux actionnaires actuels", "Le taux de l'IS augmente"], bonne: 0, explication: "C'est la dilution : le résultat se partage entre un plus grand nombre d'actions." },
    ],
  },
};

export default chapitres;
