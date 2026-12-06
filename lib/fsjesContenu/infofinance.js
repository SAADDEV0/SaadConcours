// Informatique Appliquée à la Finance (S5, filière Techniques de Banque et Assurance) — compléments par chapitre : description SEO, résumé, exercices 2 et 3, QCM.

const chapitres = {
  "1": {
    "titre": "Le tableur, outil de modélisation financière",
    "description": "Construire un modèle financier fiable sur tableur : hypothèses et calculs, références absolues et mixtes, noms, validation, erreurs, RECHERCHEX, SOMMEPROD.",
    "resume": "## L'essentiel — Le tableur, outil de modélisation financière\n\n- Un modèle sépare **hypothèses** (saisies une seule fois), **calculs** (formules) et **résultats** (indicateurs avec unité).\n- Règle d'or : jamais de nombre tapé dans une formule ; on fait référence à la cellule d'hypothèse.\n- Référence relative `B4` (bouge à la recopie), absolue <code>&#36;B&#36;1</code> (fixe), mixte <code>&#36;B4</code> (colonne fixe) ou <code>B&#36;3</code> (ligne fixe) ; touche F4.\n- Tableau à double entrée : une seule formule avec deux références mixtes, par exemple <code>=&#36;B&#36;1*(1+C&#36;3)^&#36;B4</code>.\n- Un dollar oublié donne souvent un résultat nul **sans message d'erreur**.\n- Noms de cellules (`Taux`), validation des données (taux entre 0 et 20 %), cellules de contrôle qui doivent valoir 0, audit des formules (antécédents, affichage des formules).\n- Erreurs : `#DIV/0!`, `#N/A`, `#VALEUR!`, `#REF!`, `#NOM?`, `#NOMBRE!`, référence circulaire ; `SIERREUR` masque, ne corrige pas.\n- `RECHERCHEX(valeur; plage_cherchée; plage_renvoyée;; -1)` : barème par tranches (valeur inférieure la plus proche).\n- `SOMMEPROD(poids; valeurs)` : moyenne pondérée (rentabilité d'un portefeuille, taux moyen d'un encours).\n- Tableur en français : séparateur `;`, virgule décimale, pourcentages saisis `6%` ou `0,06`.",
    "exercices": "### Exercice 2 — Trouver les erreurs d'un modèle\n\nUn stagiaire a construit le tableau d'intérêts des dépôts à terme du cours (taux de 3 % en B1, montants en B4:B8, durées en mois en C4:C8). Il obtient des résultats étranges. Voici quatre cellules :\n\n| Cellule | Contenu | Résultat affiché |\n|---|---|---|\n| D4 | `=B4*B1*C4/12` | 1 500 |\n| D5 | `=B5*B2*C5/12` | 0 |\n| D6 | `=B6*0,03*C6/12` | 375 |\n| D7 | <code>=B7*&#36;B&#36;1*C7/12</code> | #VALEUR! |\n\n1. Expliquez le résultat de D5 et corrigez la formule de D4 pour qu'elle soit recopiable.\n2. Quelle mauvaise pratique montre D6, alors que son résultat est juste ?\n3. D7 affiche #VALEUR!. La cellule B7 contient « 400.000 ». Expliquez et corrigez.\n4. Le directeur modifie B1 en tapant « 3 ». Que deviennent les intérêts ? Quelle protection aurait évité l'erreur ?\n\n<details><summary>Voir le corrigé</summary>\n\n1. D4 a été écrite avec une référence relative au taux : recopiée en D5, `B1` est devenue `B2`, cellule vide (valeur 0). Formule correcte en D4 : <code>=B4*&#36;B&#36;1*C4/12</code>, recopiée jusqu'en D8.\n2. Le taux est tapé en dur (0,03) : si le taux change en B1, D6 ne suivra pas. Un modèle doit faire référence à la cellule d'hypothèse.\n3. « 400.000 » avec un point est du **texte** dans un tableur réglé en français (le point n'est pas un séparateur de milliers reconnu) : un calcul sur du texte donne #VALEUR!. On ressaisit 400000 (le format affichera 400 000) ou l'on convertit avec `=CNUM(SUBSTITUE(B7;\".\";\"\"))`.\n4. 3 signifie 300 % : tous les intérêts sont multipliés par 100 (le dépôt de 100 000 DH sur 6 mois rapporterait 150 000 DH). Une **validation des données** sur B1 (décimal entre 0 et 0,2) aurait refusé la saisie, et une cellule de contrôle (intérêt d'un cas test) aurait signalé l'anomalie.\n\n</details>\n\n### Exercice 3 — Barème de commissions et taux moyen\n\nUne banque de Fès applique une commission de dossier par tranches : 0,5 % sous 100 000 DH, 0,4 % de 100 000 à 500 000 DH (exclus), 0,3 % à partir de 500 000 DH. Les bornes basses 0 ; 100 000 ; 500 000 sont en H2:H4 et les taux en I2:I4.\n\n1. Écrivez la formule qui calcule la commission d'un crédit dont le montant est en B4, recopiable vers le bas.\n2. Calculez la commission pour 80 000 DH, 100 000 DH et 650 000 DH.\n3. L'agence détient trois crédits : 1 200 000 DH à 5,5 %, 800 000 DH à 6,2 % et 2 000 000 DH à 4,9 % (montants en B2:B4, taux en C2:C4). Écrivez la formule du taux moyen pondéré par les encours et calculez-le.\n4. Pourquoi la moyenne simple des trois taux ne convient-elle pas ?\n\n<details><summary>Voir le corrigé</summary>\n\n1. <code>=B4*RECHERCHEX(B4;&#36;H&#36;2:&#36;H&#36;4;&#36;I&#36;2:&#36;I&#36;4;;-1)</code> (ou <code>=B4*RECHERCHEV(B4;&#36;H&#36;2:&#36;I&#36;4;2;VRAI)</code>). Les plages du barème sont absolues.\n2. 80 000 DH : borne 0, taux 0,5 % → **400 DH** ; 100 000 DH : la valeur exacte 100 000 est trouvée, taux 0,4 % → **400 DH** ; 650 000 DH : borne 500 000, taux 0,3 % → **1 950 DH**.\n3. `=SOMMEPROD(B2:B4;C2:C4)/SOMME(B2:B4)`. Intérêts annuels : $66\\,000 + 49\\,600 + 98\\,000 = 213\\,600$ DH pour 4 000 000 DH d'encours, soit **5,34 %**.\n4. La moyenne simple vaut $(5{,}5 + 6{,}2 + 4{,}9) / 3 = 5{,}53 \\%$ : elle donne le même poids au petit crédit à 6,2 % qu'au gros crédit à 4,9 %. Le coût réel de l'encours est la moyenne **pondérée** par les montants.\n\n</details>",
    "qcm": [
      {
        "q": "Quelle référence reste identique quand on recopie la formule dans n'importe quelle direction ?",
        "choix": [
          "B1",
          "B dollar 1, la ligne seule étant bloquée",
          "La référence absolue, avec un dollar devant la colonne et devant la ligne",
          "La référence relative"
        ],
        "bonne": 2,
        "explication": "Une référence absolue bloque à la fois la colonne et la ligne."
      },
      {
        "q": "Quelle touche fait défiler les formes relative, absolue et mixtes d'une référence dans Excel ?",
        "choix": [
          "F2",
          "F4",
          "F9",
          "F12"
        ],
        "bonne": 1,
        "explication": "F4 ajoute ou retire les signes dollar sur la référence sélectionnée."
      },
      {
        "q": "Dans un tableau à double entrée taux en ligne, durées en colonne, la référence au taux doit bloquer :",
        "choix": [
          "la ligne des taux",
          "la colonne des taux",
          "les deux",
          "rien"
        ],
        "bonne": 0,
        "explication": "On recopie vers le bas : la ligne des taux ne doit pas descendre, la colonne doit avancer."
      },
      {
        "q": "Pourquoi ne faut-il pas taper le taux directement dans les formules ?",
        "choix": [
          "Le tableur refuse les nombres dans une formule",
          "Si le taux change, il faudrait corriger toutes les formules une par une",
          "Le calcul serait plus lent",
          "Le résultat serait toujours faux"
        ],
        "bonne": 1,
        "explication": "Une hypothèse saisie une seule fois se met à jour partout."
      },
      {
        "q": "Que signifie le message #DIV/0! ?",
        "choix": [
          "Une fonction mal orthographiée",
          "Une division par une cellule vide ou nulle",
          "Une valeur introuvable",
          "Une référence supprimée"
        ],
        "bonne": 1,
        "explication": "Le dénominateur vaut zéro ou la cellule est vide."
      },
      {
        "q": "Une formule écrite PMT(...) dans un Excel en français affiche :",
        "choix": [
          "#N/A",
          "#VALEUR!",
          "#NOM?",
          "#REF!"
        ],
        "bonne": 2,
        "explication": "La fonction française s'appelle VPM ; un nom inconnu donne #NOM?."
      },
      {
        "q": "Quelle fonction calcule directement une moyenne pondérée lorsqu'on la divise par la somme des poids ?",
        "choix": [
          "MOYENNE",
          "SOMME.SI",
          "SOMMEPROD",
          "RECHERCHEX"
        ],
        "bonne": 2,
        "explication": "SOMMEPROD multiplie terme à terme puis additionne."
      },
      {
        "q": "Dans un tableur réglé en français, comment saisir un taux de 6 % ?",
        "choix": [
          "0.06",
          "6% ou 0,06",
          "6,0 %%",
          "6"
        ],
        "bonne": 1,
        "explication": "Le point est lu comme du texte ; 6 seul signifierait 600 %."
      },
      {
        "q": "À quoi sert une cellule de contrôle dans un modèle financier ?",
        "choix": [
          "À vérifier automatiquement une égalité qui doit être nulle, comme capital remboursé moins capital emprunté",
          "À masquer les erreurs",
          "À ralentir les recalculs",
          "À protéger les formules par mot de passe"
        ],
        "bonne": 0,
        "explication": "Une cellule de contrôle signale immédiatement une incohérence."
      },
      {
        "q": "SIERREUR(A1/B1;0) affiche 0 quand B1 est vide. Quel est le risque ?",
        "choix": [
          "Aucun risque",
          "Masquer une erreur de saisie qui fausse le modèle",
          "Provoquer une référence circulaire",
          "Bloquer la recopie"
        ],
        "bonne": 1,
        "explication": "SIERREUR cache le symptôme sans traiter la cause."
      }
    ]
  },
  "2": {
    "titre": "Emprunts et tableaux d'amortissement sur tableur",
    "description": "Tableau d'amortissement sur Excel : VPM et signe, INTPER, PRINCPER, CUMUL.INTER, TAUX, NPM, VA, amortissement constant, différé, taux équivalent et TEG.",
    "resume": "## L'essentiel — Emprunts et tableaux d'amortissement sur tableur\n\n- Mensualité constante : $a = C \\times \\frac{i}{1-(1+i)^{-n}}$ ; sur tableur `=VPM(taux/12;années*12;-capital)`.\n- Taux et nombre de périodes dans la **même unité** ; signes opposés entre capital et paiements.\n- Tableau : capital début, intérêt (`=capital*taux/12`), mensualité, amortissement (mensualité − intérêt), capital fin ; contrôles : capital final nul, somme des amortissements = capital.\n- `INTPER` / `PRINCPER` : intérêt / amortissement d'une échéance ; `CUMUL.INTER` / `CUMUL.PRINCPER` : cumuls entre deux échéances (va positif, résultat négatif).\n- `TAUX(npm; paiement; va)` : taux périodique ; `NPM` : nombre de périodes ; `VA` : capital empruntable.\n- Amortissement constant : capital / n chaque année, annuité décroissante, intérêts totaux plus faibles.\n- Différé partiel : intérêts seuls puis amortissement sur la durée restante ; différé total : intérêts capitalisés.\n- Taux proportionnel = taux annuel / 12 ; équivalent = $(1+t)^{1/12} - 1$ ; `TAUX.EFFECTIF(t;12)` = taux actuariel.\n- TEG : intègre les frais imposés (`TAUX` avec le capital net des frais) ; obligatoire dans les offres de crédit aux consommateurs (loi 31-08).\n- Exemple : 500 000 DH, 5 ans, 6 % → 9 666,40 DH par mois, 79 984,05 DH d'intérêts.",
    "exercices": "### Exercice 2 — Un crédit à la consommation\n\nUn salarié de Tétouan emprunte 80 000 DH sur 48 mois au taux nominal de 7,5 % pour acheter une voiture. La banque retient 1 000 DH de frais de dossier.\n\n1. Écrivez la formule de la mensualité et donnez-la.\n2. Calculez le coût total des intérêts.\n3. Quelle formule donne le capital restant dû après 24 mensualités ? Le résultat est 42 985,10 DH : vérifiez qu'il est cohérent.\n4. Calculez le TEG en tenant compte des frais de dossier.\n\n<details><summary>Voir le corrigé</summary>\n\n1. `=VPM(7,5%/12;48;-80000)` = **1 934,31 DH**.\n2. $48 \\times 1\\,934{,}31 - 80\\,000 = $ **12 846,98 DH**.\n3. `=80000+CUMUL.PRINCPER(7,5%/12;48;80000;1;24;0)` (CUMUL.PRINCPER est négatif) ou `=VA(7,5%/12;24;-VPM(7,5%/12;48;-80000))` : la valeur actuelle des 24 mensualités restantes. 42 985,10 DH, soit plus de la moitié du capital, après la moitié de la durée : normal, car les premières mensualités contiennent plus d'intérêts.\n4. L'emprunteur reçoit en réalité $80\\,000 - 1\\,000 = 79\\,000$ DH : `=TAUX(48;-1934,31;79000)*12` = **8,15 %**, au lieu de 7,5 % affichés.\n\n</details>\n\n### Exercice 3 — Comparer deux offres\n\nUne PME de Settat compare deux offres pour 200 000 DH sur 60 mois. Offre A : 6,5 % sans frais. Offre B : 6,2 % avec 3 000 DH de frais de dossier.\n\n1. Calculez la mensualité de chaque offre.\n2. Calculez le coût total de chaque offre (intérêts et frais).\n3. Calculez le TEG de l'offre B et concluez.\n4. Comment présenter cette comparaison dans un tableur pour pouvoir changer les hypothèses ?\n\n<details><summary>Voir le corrigé</summary>\n\n1. A : `=VPM(6,5%/12;60;-200000)` = **3 913,23 DH** ; B : `=VPM(6,2%/12;60;-200000)` = **3 885,19 DH**.\n2. A : $60 \\times 3\\,913{,}23 - 200\\,000 = 34\\,793{,}78$ DH. B : $60 \\times 3\\,885{,}19 - 200\\,000 + 3\\,000 = 36\\,111{,}23$ DH.\n3. B : `=TAUX(60;-3885,19;197000)*12` = **6,83 %**. Malgré un taux nominal plus bas, l'offre B coûte plus cher que l'offre A (6,5 %) : les frais de dossier pèsent plus que l'écart de taux. On choisit A, ou l'on négocie les frais de B.\n4. Une colonne par offre, les hypothèses (capital, taux, durée, frais) en haut, puis les lignes de calcul (mensualité, coût total, TEG) avec des références à ces cellules ; une mise en forme conditionnelle met en évidence le TEG le plus bas.\n\n</details>",
    "qcm": [
      {
        "q": "Quelle fonction calcule la mensualité constante d'un emprunt dans Excel en français ?",
        "choix": [
          "PMT",
          "VPM",
          "VA",
          "TRI"
        ],
        "bonne": 1,
        "explication": "VPM est le nom français de la fonction de paiement."
      },
      {
        "q": "Pour un emprunt de 300 000 DH sur 10 ans à 5 % remboursable par mois, quel nombre de périodes saisir ?",
        "choix": [
          "10",
          "120",
          "60",
          "12"
        ],
        "bonne": 1,
        "explication": "La durée doit être exprimée dans la même unité que le taux mensuel : 10 × 12."
      },
      {
        "q": "Pourquoi met-on un signe moins devant le capital dans VPM ?",
        "choix": [
          "Pour que la mensualité, flux de signe opposé au capital, s'affiche positive",
          "Parce que le capital est une dette négative au bilan",
          "Pour réduire le taux",
          "C'est obligatoire, sinon la fonction renvoie une erreur"
        ],
        "bonne": 0,
        "explication": "Le tableur traite capital reçu et mensualités payées comme des flux de signes contraires."
      },
      {
        "q": "Dans un tableau d'amortissement à mensualités constantes, au fil du temps :",
        "choix": [
          "les intérêts augmentent",
          "les intérêts diminuent et l'amortissement augmente",
          "l'amortissement est constant",
          "la mensualité diminue"
        ],
        "bonne": 1,
        "explication": "L'intérêt porte sur un capital restant dû qui baisse."
      },
      {
        "q": "Quelle fonction donne directement les intérêts payés entre l'échéance 13 et l'échéance 24 ?",
        "choix": [
          "INTPER",
          "PRINCPER",
          "CUMUL.INTER",
          "TAUX"
        ],
        "bonne": 2,
        "explication": "CUMUL.INTER cumule les intérêts entre deux numéros d'échéance."
      },
      {
        "q": "Quelle fonction retrouve le taux d'un crédit connaissant capital, mensualité et durée ?",
        "choix": [
          "VPM",
          "TAUX",
          "NPM",
          "VC"
        ],
        "bonne": 1,
        "explication": "TAUX résout l'équation de l'annuité par itérations."
      },
      {
        "q": "Avec un amortissement constant, l'annuité :",
        "choix": [
          "est constante",
          "augmente",
          "diminue d'une année à l'autre",
          "est nulle la première année"
        ],
        "bonne": 2,
        "explication": "L'amortissement est fixe et les intérêts baissent avec le capital restant dû."
      },
      {
        "q": "Pendant un différé partiel, l'emprunteur paie :",
        "choix": [
          "seulement les intérêts",
          "rien du tout",
          "seulement le capital",
          "des mensualités doublées"
        ],
        "bonne": 0,
        "explication": "Le capital n'est pas amorti pendant le différé partiel ; seuls les intérêts sont dus."
      },
      {
        "q": "Un taux annuel de 6 % correspond à un taux mensuel proportionnel de :",
        "choix": [
          "0,4868 %",
          "0,5 %",
          "6 %",
          "0,6 %"
        ],
        "bonne": 1,
        "explication": "Le taux proportionnel divise le taux annuel par 12 ; 0,4868 % est le taux équivalent."
      },
      {
        "q": "Pourquoi le TEG d'un crédit avec frais de dossier est-il supérieur au taux nominal ?",
        "choix": [
          "Parce que la banque prélève une taxe",
          "Parce que l'emprunteur rembourse les mêmes mensualités en ayant reçu moins que le capital",
          "Parce que le TEG est toujours le double du taux nominal",
          "Parce qu'il inclut l'inflation"
        ],
        "bonne": 1,
        "explication": "Les frais réduisent le montant réellement reçu, ce qui augmente le coût réel du crédit."
      }
    ]
  },
  "3": {
    "titre": "Évaluer un investissement et une obligation",
    "description": "VAN, TRI et délai de récupération sur Excel sans le piège de la fonction VAN, VAN.PAIEMENTS, prix et rendement d'une obligation, duration et sensibilité.",
    "resume": "## L'essentiel — Évaluer un investissement et une obligation\n\n- VAN financière : $-I_0 + \\sum F_t/(1+k)^t$ ; sur tableur `=VAN(taux;flux 1 à n)+flux 0`.\n- Piège : `VAN(taux; flux 0 à n)` actualise tout d'une période de trop (résultat divisé par $1+k$).\n- `TRI(flux 0 à n)` prend l'investissement ; projet acceptable si TRI > coût du capital ; `#NOMBRE!` sans changement de signe.\n- Indice de profitabilité : valeur actuelle des flux / investissement.\n- Délai de récupération actualisé : ligne des flux actualisés + cumul, interpolation dans l'année où le cumul devient positif ; cumul final = VAN.\n- Dates irrégulières : `VAN.PAIEMENTS(taux; valeurs; dates)` et `TRI.PAIEMENTS(valeurs; dates)`, base 365 jours.\n- Prix d'une obligation : `=VA(r;n;-coupon;-nominal)` ou `PRIX.TITRE(règlement;échéance;taux nominal;rendement;100;fréquence;base)` en % du nominal.\n- Coupon > rendement du marché → prix au-dessus du pair ; rendement actuariel : `TAUX` ou `RENDEMENT.TITRE`.\n- Duration : `DUREE` ; sensibilité : `DUREE.MODIFIEE` = $D/(1+r)$ ; $\\Delta P / P \\approx -S \\times \\Delta r$.\n- Convexité : le prix monte plus à la baisse des taux qu'il ne baisse à la hausse.",
    "exercices": "### Exercice 2 — Prix et risque d'une obligation\n\nUne obligation de nominal 100 000 DH verse un coupon annuel de 5 % et est remboursée au pair dans 4 ans. Le taux de rendement du marché est de 4,2 %.\n\n1. Écrivez la formule du prix avec VA et donnez le prix. Pourquoi est-il supérieur au nominal ?\n2. Le tableur donne une duration de 3,73 ans. Calculez la sensibilité.\n3. Le taux du marché monte d'un point (à 5,2 %). Estimez la variation de prix par la sensibilité.\n4. Le prix exact à 5,2 % est de 99,29 % du nominal. Comparez et expliquez l'écart.\n\n<details><summary>Voir le corrigé</summary>\n\n1. `=VA(4,2%;4;-5000;-100000)` = **102 890,28 DH** (102,89 % du nominal). Le coupon (5 %) dépasse le rendement exigé (4,2 %) : l'investisseur paie une prime pour ce surplus de coupon.\n2. $S = 3{,}7276 / 1{,}042 = $ **3,58**.\n3. $\\Delta P / P \\approx -3{,}58 \\times 1 \\% = -3{,}58 \\%$, soit environ $-3{,}68$ points de pourcentage du nominal ($102{,}89 \\times 3{,}58 \\%$) : prix estimé 99,21 %.\n4. Baisse exacte : $102{,}89 - 99{,}29 = 3{,}60$ points, un peu moins que prévu. La sensibilité est une approximation linéaire ; la **convexité** de la relation prix-taux atténue la baisse. Plus la variation de taux est forte, plus l'écart grandit.\n\n</details>\n\n### Exercice 3 — Quand la VAN et le TRI ne classent pas les projets de la même façon\n\nUne entreprise doit choisir entre deux projets **exclusifs** (elle ne peut en réaliser qu'un), d'une durée d'un an, au coût du capital de 10 %. Projet X : investissement 100 000 DH, flux de 130 000 DH dans un an. Projet Y : investissement 500 000 DH, flux de 600 000 DH dans un an.\n\n1. Calculez le TRI de chaque projet (à la main puis avec la formule).\n2. Calculez la VAN de chaque projet.\n3. Quel projet choisir ? Justifiez.\n4. Comment présenter les deux critères dans un tableur pour l'expliquer à la direction ?\n\n<details><summary>Voir le corrigé</summary>\n\n1. X : $130\\,000 / 100\\,000 - 1 = $ **30 %** ; Y : $600\\,000 / 500\\,000 - 1 = $ **20 %**. Formule : `=TRI(B4:C4)` pour chaque ligne de flux.\n2. X : `=VAN(10%;130000)-100000` = **18 181,82 DH** ; Y : `=VAN(10%;600000)-500000` = **45 454,55 DH**.\n3. Le TRI préfère X, la VAN préfère Y. Pour des projets exclusifs, on retient la **VAN** : Y crée 45 455 DH de valeur contre 18 182 DH pour X. Le TRI est un taux, qui ne tient pas compte de la taille de l'investissement.\n4. Une ligne par projet avec investissement, flux, VAN, TRI et indice de profitabilité, et un graphique du profil de la VAN de chaque projet en fonction du taux (les deux courbes se croisent au taux d'indifférence).\n\n</details>",
    "qcm": [
      {
        "q": "Quelle formule donne la VAN d'un projet dont l'investissement est en B4 (négatif) et les flux des années 1 à 5 en C4:G4 ?",
        "choix": [
          "VAN(taux;B4:G4)",
          "VAN(taux;C4:G4)+B4",
          "TRI(B4:G4)",
          "VAN(taux;C4:G4)-B4"
        ],
        "bonne": 1,
        "explication": "La fonction VAN actualise à partir de la période 1 ; on ajoute ensuite l'investissement de l'année 0."
      },
      {
        "q": "Que se passe-t-il si l'on inclut l'investissement de l'année 0 dans la fonction VAN ?",
        "choix": [
          "Rien, le résultat est le même",
          "Tous les flux sont actualisés d'une période de trop",
          "Le tableur affiche une erreur",
          "L'investissement est compté deux fois"
        ],
        "bonne": 1,
        "explication": "Le résultat correct est divisé par un plus le taux, sans message d'alerte."
      },
      {
        "q": "Pourquoi TRI renvoie-t-il #NOMBRE! sur une plage de flux tous positifs ?",
        "choix": [
          "Il n'existe aucun taux qui annule la VAN sans changement de signe",
          "La plage est trop longue",
          "Le taux d'actualisation manque",
          "Les flux doivent être en milliers"
        ],
        "bonne": 0,
        "explication": "Il faut au moins un flux négatif, l'investissement, pour qu'un TRI existe."
      },
      {
        "q": "Un projet a un TRI de 11 % et le coût du capital est de 9 %. Sa VAN au taux de 9 % est :",
        "choix": [
          "positive",
          "négative",
          "nulle",
          "impossible à déterminer"
        ],
        "bonne": 0,
        "explication": "Pour un projet classique, la VAN est positive tant que le taux est inférieur au TRI."
      },
      {
        "q": "Quelle fonction tient compte des dates exactes des flux ?",
        "choix": [
          "VAN",
          "TRI",
          "VAN.PAIEMENTS",
          "VPM"
        ],
        "bonne": 2,
        "explication": "VAN.PAIEMENTS actualise chaque flux selon le nombre de jours écoulés."
      },
      {
        "q": "Une obligation au coupon de 4 % est évaluée à un taux de marché de 3 %. Son prix est :",
        "choix": [
          "supérieur au nominal",
          "égal au nominal",
          "inférieur au nominal",
          "nul"
        ],
        "bonne": 0,
        "explication": "Le coupon dépasse le rendement du marché : l'obligation cote au-dessus du pair."
      },
      {
        "q": "Quelle fonction renvoie le prix d'une obligation en pourcentage du nominal ?",
        "choix": [
          "RENDEMENT.TITRE",
          "PRIX.TITRE",
          "DUREE",
          "TAUX.EFFECTIF"
        ],
        "bonne": 1,
        "explication": "PRIX.TITRE donne le prix pied de coupon pour une valeur de remboursement de 100."
      },
      {
        "q": "Une obligation a une sensibilité de 5. Si les taux montent de 1 point, son prix varie d'environ :",
        "choix": [
          "plus 5 %",
          "moins 5 %",
          "moins 1 %",
          "moins 0,2 %"
        ],
        "bonne": 1,
        "explication": "La variation relative du prix est environ égale à moins la sensibilité multipliée par la variation de taux."
      },
      {
        "q": "Pourquoi l'approximation par la sensibilité surestime-t-elle la baisse de prix quand les taux montent ?",
        "choix": [
          "Parce que le coupon augmente",
          "À cause de la convexité de la relation entre prix et taux",
          "Parce que la duration est fausse",
          "Parce que le nominal change"
        ],
        "bonne": 1,
        "explication": "La courbe prix-taux est convexe : l'approximation linéaire exagère les baisses et sous-estime les hausses."
      },
      {
        "q": "Pour deux projets exclusifs de tailles très différentes, quel critère faut-il privilégier ?",
        "choix": [
          "Le TRI",
          "La VAN",
          "Le délai de récupération",
          "Le montant de l'investissement"
        ],
        "bonne": 1,
        "explication": "La VAN mesure la valeur créée en dirhams ; le TRI ignore la taille du projet."
      }
    ]
  },
  "4": {
    "titre": "Rentabilité et risque des actions sur tableur",
    "description": "Rentabilités simples et logarithmiques, volatilité annualisée, covariance, corrélation, bêta avec PENTE et DROITEREG, risque d'un portefeuille et TCD.",
    "resume": "## L'essentiel — Rentabilité et risque des actions sur tableur\n\n- Rentabilité simple : `=B3/B2-1` (dividende ajouté au cours) ; logarithmique : `=LN(B3/B2)`.\n- Les rentabilités simples se **composent** ($\\prod(1+R_t) - 1$), les logarithmiques s'**additionnent**.\n- `MOYENNE` et `ECARTYPE.STANDARD` (n − 1) sur les rentabilités, jamais sur les cours.\n- Annualiser des données mensuelles : moyenne × 12, écart-type × $\\sqrt{12}$ (quotidiennes : environ 250 séances).\n- `COVARIANCE.STANDARD`, `COEFFICIENT.CORRELATION` ($\\rho = Cov / \\sigma_A\\sigma_B$, entre −1 et 1).\n- Bêta = $Cov(R, R_M) / Var(R_M)$ = `PENTE(titre;marché)` ; `ORDONNEE.ORIGINE` = alpha ; `COEFFICIENT.DETERMINATION` = R² ; `DROITEREG` donne aussi les erreurs types.\n- β > 1 : titre offensif ; β < 1 : défensif ; R² = part du risque de marché.\n- Portefeuille à deux titres : $\\sigma_P^2 = w^2\\sigma_A^2 + (1-w)^2\\sigma_B^2 + 2w(1-w)Cov$ ; plusieurs titres : `PRODUITMAT` et `TRANSPOSE`.\n- Diversification : $\\sigma_P$ inférieur à la moyenne pondérée des écarts-types dès que $\\rho < 1$.\n- Tableau croisé dynamique : lignes, colonnes, valeurs, filtres ; à actualiser quand la source change.",
    "exercices": "### Exercice 2 — Un portefeuille 70 / 30\n\nOn reprend les actions A et B du cours : rentabilités mensuelles moyennes 1,44 % et 0,85 %, écarts-types 1,97 % et 0,92 %, covariance 0,539 (en « pour cent au carré », soit 0,0000539).\n\n1. Calculez la rentabilité mensuelle d'un portefeuille investi à 70 % en A et 30 % en B.\n2. Calculez sa variance et son écart-type mensuels.\n3. Quel serait l'écart-type si les deux titres étaient parfaitement corrélés ? Concluez.\n4. Annualisez la rentabilité et l'écart-type du portefeuille.\n\n<details><summary>Voir le corrigé</summary>\n\n1. $0{,}7 \\times 1{,}44 + 0{,}3 \\times 0{,}85 = $ **1,26 %** par mois (`=SOMMEPROD(poids;rentabilités)`).\n2. $\\sigma_P^2 = 0{,}49 \\times 1{,}97^2 + 0{,}09 \\times 0{,}92^2 + 2 \\times 0{,}7 \\times 0{,}3 \\times 0{,}539 = 1{,}90 + 0{,}08 + 0{,}23 = 2{,}21$ ; $\\sigma_P = $ **1,49 %** par mois.\n3. Avec $\\rho = 1$, l'écart-type serait la moyenne pondérée : $0{,}7 \\times 1{,}97 + 0{,}3 \\times 0{,}92 = 1{,}66 \\%$. La corrélation faible (0,30) réduit le risque de 1,66 % à 1,49 % : c'est le gain de diversification.\n4. Rentabilité annuelle : $1{,}26 \\times 12 = 15{,}1 \\%$ ; écart-type annuel : $1{,}49 \\times \\sqrt{12} = 5{,}1 \\%$.\n\n</details>\n\n### Exercice 3 — Organiser l'analyse d'un portefeuille de clients\n\nUne société de bourse de Casablanca exporte chaque mois un fichier de 8 000 lignes : client, ville, titre, secteur, date, sens (achat ou vente), quantité, cours, montant.\n\n1. Quel outil permet d'obtenir rapidement le montant des achats et des ventes par secteur et par mois ? Décrivez sa construction.\n2. Le responsable veut le top 10 des titres les plus échangés à Tanger. Comment faire ?\n3. Le fichier du mois suivant arrive. Que faut-il faire pour mettre à jour l'analyse ?\n4. Pourquoi ne faut-il pas recopier les résultats du TCD à la main dans le rapport mensuel ?\n\n<details><summary>Voir le corrigé</summary>\n\n1. Un **tableau croisé dynamique** : on transforme d'abord les données en tableau (Ctrl + L) ; secteur en lignes, mois (regroupement des dates) en colonnes, sens en filtre ou en colonnes, montant en valeurs avec la fonction Somme.\n2. Filtre de rapport (ou segment) sur la ville = Tanger, titre en lignes, montant en valeurs, puis filtre « 10 premiers » sur les titres selon la somme des montants.\n3. Ajouter les lignes au tableau source (qui s'étend automatiquement) puis **Actualiser** le TCD (Données > Actualiser tout).\n4. Une recopie manuelle se périme dès la mise à jour et peut introduire des erreurs de saisie. On relie le rapport au TCD (ou on utilise `LIREDONNEESTABCROISDYNAMIQUE`) pour qu'il se mette à jour seul.\n\n</details>",
    "qcm": [
      {
        "q": "Quelle formule donne la rentabilité simple du mois 1 si les cours sont en B2 (mois 0) et B3 (mois 1) ?",
        "choix": [
          "B3/B2-1",
          "B3-B2",
          "B2/B3-1",
          "LN(B2/B3)"
        ],
        "bonne": 0,
        "explication": "La rentabilité rapporte la variation de cours au cours de départ."
      },
      {
        "q": "Quelle propriété ont les rentabilités logarithmiques ?",
        "choix": [
          "Elles se multiplient dans le temps",
          "Elles s'additionnent dans le temps",
          "Elles sont toujours positives",
          "Elles se pondèrent dans un portefeuille"
        ],
        "bonne": 1,
        "explication": "La somme des logarithmes des rapports de cours est le logarithme du rapport final sur initial."
      },
      {
        "q": "Comment annualise-t-on une volatilité mensuelle de 2 % ?",
        "choix": [
          "2 % × 12 = 24 %",
          "2 % × racine de 12, environ 6,9 %",
          "2 % ÷ 12",
          "2 % × 250"
        ],
        "bonne": 1,
        "explication": "Ce sont les variances qui s'additionnent : l'écart-type se multiplie par la racine du nombre de périodes."
      },
      {
        "q": "Sur quoi calcule-t-on la volatilité d'une action ?",
        "choix": [
          "Sur les cours",
          "Sur les rentabilités",
          "Sur les volumes échangés",
          "Sur les dividendes seuls"
        ],
        "bonne": 1,
        "explication": "Les cours ont une tendance ; le risque se mesure sur leurs variations relatives."
      },
      {
        "q": "Quelle formule donne le bêta d'un titre dont les rentabilités sont en E3:E14 et celles du marché en G3:G14 ?",
        "choix": [
          "PENTE(E3:E14;G3:G14)",
          "PENTE(G3:G14;E3:E14)",
          "COEFFICIENT.CORRELATION(E3:E14;G3:G14)",
          "ECARTYPE.STANDARD(E3:E14)"
        ],
        "bonne": 0,
        "explication": "La variable expliquée, le titre, vient en premier dans PENTE."
      },
      {
        "q": "Un titre a un bêta de 0,6. Si le marché baisse de 10 %, le titre baisse en moyenne de :",
        "choix": [
          "10 %",
          "16 %",
          "6 %",
          "0,6 %"
        ],
        "bonne": 2,
        "explication": "Le bêta mesure l'amplitude moyenne de la réaction du titre au marché."
      },
      {
        "q": "Un R² de 0,15 dans la régression d'un titre sur le marché indique que :",
        "choix": [
          "le titre est très risqué",
          "l'essentiel de son risque est spécifique, donc diversifiable",
          "son bêta est nul",
          "le titre n'est pas coté"
        ],
        "bonne": 1,
        "explication": "Seuls 15 % de ses variations s'expliquent par le marché."
      },
      {
        "q": "Quand la corrélation entre deux titres est faible, le risque d'un portefeuille qui les associe est :",
        "choix": [
          "égal à la somme des risques",
          "inférieur à la moyenne pondérée des écarts-types",
          "toujours nul",
          "supérieur au risque du titre le plus risqué"
        ],
        "bonne": 1,
        "explication": "C'est l'effet de diversification, d'autant plus fort que la corrélation est faible."
      },
      {
        "q": "Quelle fonction divise par n − 1 pour calculer l'écart-type d'un échantillon ?",
        "choix": [
          "ECARTYPE.PEARSON",
          "ECARTYPE.STANDARD",
          "VAR.P",
          "MOYENNE"
        ],
        "bonne": 1,
        "explication": "ECARTYPE.STANDARD est l'estimateur sur échantillon ; ECARTYPE.PEARSON divise par n."
      },
      {
        "q": "Que faut-il faire après avoir ajouté des lignes à la source d'un tableau croisé dynamique ?",
        "choix": [
          "Le supprimer et le recréer",
          "L'actualiser",
          "Rien, il se met à jour seul à chaque saisie",
          "Trier la source"
        ],
        "bonne": 1,
        "explication": "Un TCD ne se recalcule pas automatiquement : il faut l'actualiser."
      }
    ]
  },
  "5": {
    "titre": "Les outils d'aide à la décision",
    "description": "Valeur cible, tables de données, gestionnaire de scénarios, Solveur et portefeuille de variance minimale, simulation de Monte-Carlo et VaR sur Excel.",
    "resume": "## L'essentiel — Les outils d'aide à la décision\n\n- **Valeur cible** : une cellule d'hypothèse modifiée pour qu'une formule atteigne une valeur (capital empruntable, TRI) ; pas de contrainte.\n- **Table de données** : résultat recalculé pour une série de valeurs (une entrée) ou deux séries (deux entrées) ; cellule d'entrée en ligne = hypothèse placée en ligne, en colonne = hypothèse placée en colonne.\n- **Gestionnaire de scénarios** : plusieurs hypothèses modifiées ensemble (pessimiste, central, optimiste) ; rapport de synthèse.\n- **Seuil** : valeur de l'hypothèse qui annule la VAN (marge de sécurité).\n- **Solveur** : objectif (min, max, valeur), cellules variables, contraintes, méthode GRG non linéaire (ou simplex pour un modèle linéaire, variables binaires pour un choix de projets).\n- Portefeuille de variance minimale à deux titres : $w_A^* = \\frac{\\sigma_B^2 - Cov}{\\sigma_A^2 + \\sigma_B^2 - 2Cov}$ ; contraintes : somme des poids = 1, poids ≥ 0.\n- **Monte-Carlo** : `LOI.NORMALE.INVERSE.N(ALEA();moyenne;écart-type)`, des milliers de tirages, puis moyenne, écart-type, `NB.SI(...;\"<0\")/n` = probabilité de perte.\n- **VaR paramétrique** : $(z \\times \\sigma - \\mu) \\times V$, $z = 1{,}645$ (95 %) ou $2{,}326$ (99 %) ; sur h jours, environ $\\times\\sqrt{h}$.\n- **VaR historique** : `CENTILE.INCLURE(rentabilités;5%)` × V ; exige beaucoup d'observations.\n- La VaR est un seuil dépassé dans 5 % (ou 1 %) des cas, pas la perte maximale possible.",
    "exercices": "### Exercice 2 — Choisir des projets sous contrainte de budget\n\nUne entreprise de Tanger dispose d'un budget d'investissement de 800 000 DH et étudie quatre projets indépendants et indivisibles :\n\n| Projet | P1 | P2 | P3 | P4 |\n|---|---|---|---|---|\n| Investissement (DH) | 400 000 | 350 000 | 300 000 | 250 000 |\n| VAN (DH) | 90 000 | 70 000 | 65 000 | 40 000 |\n\n1. Pourquoi ne peut-on pas tout réaliser ?\n2. Modélisez le problème pour le Solveur : cellules variables, objectif, contraintes.\n3. Trouvez la meilleure combinaison et vérifiez-la en comparant les combinaisons possibles.\n4. Le classement par indice de profitabilité donne-t-il la même réponse ?\n\n<details><summary>Voir le corrigé</summary>\n\n1. Le total des investissements (1 300 000 DH) dépasse le budget de 800 000 DH.\n2. Cellules variables : x1 à x4 en B5:E5, **binaires** (1 = projet retenu). Objectif : maximiser `=SOMMEPROD(B5:E5;B3:E3)` (VAN totale). Contraintes : `SOMMEPROD(B5:E5;B2:E2) <= 800000`, B5:E5 binaires. Méthode : simplex (modèle linéaire).\n3. Combinaisons possibles dans le budget : P1+P2 (750 000 DH, VAN 160 000) ; P1+P3 (700 000, 155 000) ; P2+P3 (650 000, 135 000) ; P1+P4 (650 000, 130 000) ; P2+P4 (600 000, 110 000) ; P3+P4 (550 000, 105 000) ; trois projets dépassent toujours 800 000 DH. Meilleure : **P1 + P2**, VAN totale **160 000 DH**.\n4. Indices (VAN / investissement + 1) : P1 1,225 ; P3 1,217 ; P2 1,200 ; P4 1,160. Le classement retiendrait P1 puis P3 (700 000 DH, VAN 155 000), et il resterait 100 000 DH inutilisés. Avec des projets indivisibles, seul l'examen des combinaisons (ou le Solveur) garantit l'optimum.\n\n</details>\n\n### Exercice 3 — La VaR d'un portefeuille d'actions\n\nUn OPCVM actions détient 2 000 000 DH de titres de la Bourse de Casablanca. Sur deux ans de cours quotidiens, la rentabilité quotidienne moyenne est de 0,04 % et l'écart-type de 1,1 %.\n\n1. Calculez la VaR paramétrique à 95 % à un jour. Écrivez la formule du tableur.\n2. Calculez la VaR à 99 % à un jour (en négligeant la moyenne).\n3. Estimez la VaR à 95 % à 10 jours (règle de la racine du temps, moyenne négligée).\n4. Le gérant calcule aussi la VaR historique à 95 % sur les 500 rentabilités observées et trouve 41 200 DH. Que conclure ?\n\n<details><summary>Voir le corrigé</summary>\n\n1. $(1{,}645 \\times 1{,}1 \\% - 0{,}04 \\%) \\times 2\\,000\\,000 = (1{,}809 \\% - 0{,}04 \\%) \\times 2\\,000\\,000 = $ **35 387 DH**. Formule : `=(LOI.NORMALE.STANDARD.INVERSE.N(95%)*B2-B1)*2000000`.\n2. $2{,}326 \\times 1{,}1 \\% \\times 2\\,000\\,000 = $ **51 180 DH**.\n3. $1{,}645 \\times 1{,}1 \\% \\times \\sqrt{10} \\times 2\\,000\\,000 \\approx $ **114 433 DH**.\n4. La VaR historique (41 200 DH) dépasse la VaR paramétrique (35 387 DH) : les pertes réelles extrêmes sont plus fortes que ne le prévoit la loi normale (« queues épaisses »). La VaR paramétrique sous-estime le risque ; il faut la compléter par des scénarios de crise.\n\n</details>",
    "qcm": [
      {
        "q": "Quel outil trouve le capital qui donne une mensualité de 4 000 DH en modifiant une seule cellule ?",
        "choix": [
          "La valeur cible",
          "La table de données",
          "Le tableau croisé dynamique",
          "Le gestionnaire de noms"
        ],
        "bonne": 0,
        "explication": "La valeur cible résout une équation à une inconnue par itérations."
      },
      {
        "q": "Dans une table de données à deux entrées, les durées sont en ligne. La cellule d'entrée en ligne est :",
        "choix": [
          "la cellule d'hypothèse de la durée",
          "la cellule du résultat",
          "la cellule du taux",
          "la première durée du tableau"
        ],
        "bonne": 0,
        "explication": "Chaque valeur de la ligne est injectée dans la cellule d'hypothèse correspondante."
      },
      {
        "q": "Quel outil compare des combinaisons de plusieurs hypothèses modifiées ensemble ?",
        "choix": [
          "La valeur cible",
          "Le gestionnaire de scénarios",
          "La fonction RECHERCHEX",
          "La validation des données"
        ],
        "bonne": 1,
        "explication": "Un scénario est un jeu complet de valeurs d'hypothèses."
      },
      {
        "q": "Dans le Solveur, quelle contrainte interdit la vente à découvert dans un portefeuille ?",
        "choix": [
          "Somme des poids égale à 1",
          "Poids supérieurs ou égaux à 0",
          "Objectif minimal",
          "Variables binaires"
        ],
        "bonne": 1,
        "explication": "Un poids négatif correspondrait à une vente à découvert."
      },
      {
        "q": "Quel outil permet de choisir plusieurs projets indivisibles sous une contrainte de budget ?",
        "choix": [
          "La valeur cible",
          "La table de données",
          "Le Solveur avec des variables binaires",
          "La fonction TRI"
        ],
        "bonne": 2,
        "explication": "Le Solveur optimise plusieurs variables sous contraintes, y compris des choix 0 ou 1."
      },
      {
        "q": "Que renvoie LOI.NORMALE.INVERSE.N(ALEA();100;15) ?",
        "choix": [
          "Toujours 100",
          "Un tirage aléatoire d'une loi normale de moyenne 100 et d'écart-type 15",
          "La probabilité d'obtenir 100",
          "Une erreur"
        ],
        "bonne": 1,
        "explication": "ALEA fournit une probabilité uniforme que la fonction transforme en quantile de la loi normale."
      },
      {
        "q": "Dans une simulation de 10 000 VAN, comment estimer la probabilité d'une VAN négative ?",
        "choix": [
          "MOYENNE des VAN",
          "NB.SI des VAN inférieures à 0, divisé par 10 000",
          "ECARTYPE des VAN",
          "MIN des VAN"
        ],
        "bonne": 1,
        "explication": "La fréquence des tirages défavorables estime la probabilité."
      },
      {
        "q": "Une VaR à un jour à 99 % de 50 000 DH signifie que :",
        "choix": [
          "la perte ne peut jamais dépasser 50 000 DH",
          "la perte ne dépasse pas 50 000 DH dans 99 % des jours",
          "la perte est de 50 000 DH un jour sur cent exactement",
          "le gain minimum est de 50 000 DH"
        ],
        "bonne": 1,
        "explication": "La VaR est un seuil de perte associé à un niveau de confiance."
      },
      {
        "q": "Comment passe-t-on approximativement d'une VaR à 1 jour à une VaR à 10 jours ?",
        "choix": [
          "En multipliant par 10",
          "En multipliant par la racine de 10",
          "En divisant par 10",
          "Elle reste identique"
        ],
        "bonne": 1,
        "explication": "Sous l'hypothèse de rentabilités indépendantes, l'écart-type croît comme la racine du temps."
      },
      {
        "q": "Pourquoi une VaR historique calculée sur 12 mois de données mensuelles est-elle peu fiable ?",
        "choix": [
          "Parce que la formule est fausse",
          "Parce que le quantile à 5 % repose sur une ou deux observations",
          "Parce que les rentabilités mensuelles sont trop grandes",
          "Parce qu'il faut toujours utiliser la loi normale"
        ],
        "bonne": 1,
        "explication": "Un quantile extrême demande beaucoup d'observations pour être estimé."
      }
    ]
  },
  "6": {
    "titre": "Automatiser avec VBA et sécuriser les données financières",
    "description": "Macros et VBA pour la finance : procédures, fonctions personnalisées, boucles, tableau d'amortissement automatique, sécurité, lois 09-08 et 05-20.",
    "resume": "## L'essentiel — VBA et sécurité des données financières\n\n- **VBA** : langage intégré à Excel ; éditeur par Alt + F11 ; onglet Développeur ; classeur à macros au format **.xlsm**.\n- L'**enregistreur de macros** apprend la syntaxe mais écrit des références fixes, sans test ni boucle.\n- `Sub Nom() … End Sub` agit sur le classeur ; `Function Nom(…) As Type … End Function` renvoie une valeur utilisable dans une cellule.\n- Objets : `Range(\"B2\")`, `Cells(ligne, colonne)`, `Worksheets(\"Feuille\")` ; propriétés `.Value`, `.Formula` (noms anglais), `.FormulaLocal` (noms français).\n- `Option Explicit` et `Dim x As Double / Long / String / Boolean` : variables déclarées et typées.\n- Conditions : `If … ElseIf … Else … End If`, `Select Case` (seuils testés du plus haut au plus bas).\n- Boucles : `For i = 2 To n … Next i`, `Do While condition … Loop` (prévoir une sortie pour éviter la boucle infinie).\n- Dernière ligne remplie : `Cells(Rows.Count, 1).End(xlUp).Row`.\n- Dans le code, le point est le séparateur décimal (`0.06`).\n- Sécurité : macros désactivées par défaut, emplacements approuvés, signature numérique ; la protection de feuille évite les erreurs, seul le **chiffrement** protège la confidentialité.\n- **Loi 09-08** (CNDP) : finalité, données adéquates et non excessives, conservation limitée, droits des personnes, sécurité ; pseudonymiser les fichiers d'étude. **Loi 103-12** : secret professionnel bancaire. **Loi 05-20** (DGSSI) : cybersécurité des systèmes d'information.",
    "exercices": "### Exercice 2 — Une fonction VBA de valeur actuelle nette\n\nUn analyste veut une fonction qui calcule la VAN d'un projet dont l'investissement est payé aujourd'hui et les flux reçus en fin d'année.\n\n```vb\nFunction VAN_PROJET(taux As Double, invest As Double, flux As Range) As Double\n    Dim cellule As Range, k As Long, total As Double\n    total = -invest\n    For Each cellule In flux\n        k = k + 1\n        total = total + cellule.Value / (1 + taux) ^ k\n    Next cellule\n    VAN_PROJET = total\nEnd Function\n```\n\nProjet d'une PME de Fès : investissement 300 000 DH ; flux en B2:B5 de 90 000, 100 000, 110 000 et 120 000 DH.\n\n1. Expliquez le rôle de `For Each` et de la variable k.\n2. Calculez `=VAN_PROJET(10%;300000;B2:B5)` en détaillant chaque tour de boucle.\n3. Écrivez la formule équivalente avec la fonction VAN du tableur.\n4. À 12 %, la fonction renvoie 14 634,53 DH. Que peut-on dire du TRI ?\n\n<details><summary>Voir le corrigé</summary>\n\n1. `For Each` parcourt une à une les cellules de la plage des flux, quelle que soit sa taille ; k compte les tours et sert d'exposant d'actualisation (année 1, 2, 3, 4).\n2. Tour 1 : $90\\,000 / 1{,}1 = 81\\,818{,}18$ ; tour 2 : $100\\,000 / 1{,}1^2 = 82\\,644{,}63$ ; tour 3 : $110\\,000 / 1{,}1^3 = 82\\,644{,}63$ ; tour 4 : $120\\,000 / 1{,}1^4 = 81\\,961{,}61$. Total actualisé 329 069,05 ; VAN = $329\\,069{,}05 - 300\\,000 = $ **29 069,05 DH**.\n3. `=VAN(10%;B2:B5)-300000` : la fonction VAN du tableur actualise dès le premier flux, l'investissement initial s'ajoute donc hors de la fonction.\n4. La VAN reste positive à 12 % : le TRI est supérieur à 12 % (la VAN diminue quand le taux augmente et s'annule au TRI).\n\n</details>\n\n### Exercice 3 — Envoyer un fichier de clients à un prestataire\n\nUne société de crédit à la consommation de Rabat veut faire construire un modèle de score par un cabinet extérieur. Le fichier prévu contient, pour 40 000 clients : nom, prénom, numéro de CIN, téléphone, adresse, date de naissance, revenu, profession, montant du crédit, retards de paiement.\n\n1. Ce fichier est-il concerné par la loi 09-08 ? Pourquoi ?\n2. Quelles colonnes faut-il supprimer ou transformer avant l'envoi ?\n3. Quelles précautions techniques prendre pour le transfert et le classeur ?\n4. Quelles autres obligations la société doit-elle respecter vis-à-vis du cabinet et des clients ?\n\n<details><summary>Voir le corrigé</summary>\n\n1. Oui : nom, CIN, téléphone, adresse et date de naissance identifient des personnes physiques ; revenus et retards de paiement sont des données à caractère personnel qui leur sont rattachées. La loi 09-08, sous le contrôle de la CNDP, s'applique, ainsi que le secret professionnel de la loi 103-12 pour un établissement de crédit.\n2. Principe de données adéquates et non excessives : supprimer nom, prénom, CIN, téléphone et adresse, inutiles pour un score ; remplacer l'identité par un **identifiant** dont seule la société garde la table de correspondance (pseudonymisation) ; remplacer la date de naissance par l'âge ou une tranche d'âge et l'adresse, si elle est utile, par la région.\n3. Chiffrer le fichier avec un mot de passe transmis par un autre canal, utiliser un canal de transfert sécurisé approuvé par la société (jamais une messagerie personnelle), vérifier l'absence de feuilles cachées ou de colonnes masquées, limiter les personnes destinataires.\n4. Un contrat de sous-traitance qui fixe la finalité, les mesures de sécurité, l'interdiction de réutiliser les données et leur destruction en fin de mission ; vérifier que le traitement a fait l'objet des formalités auprès de la CNDP et que les clients ont été informés de la finalité ; si le cabinet est à l'étranger, respecter les conditions de transfert de la loi 09-08 (pays assurant une protection suffisante ou autorisation de la CNDP).\n\n</details>",
    "qcm": [
      {
        "q": "Sous quel format faut-il enregistrer un classeur Excel qui contient des macros ?",
        "choix": [
          ".xlsx",
          ".xlsm",
          ".csv",
          ".pdf"
        ],
        "bonne": 1,
        "explication": "Le format .xlsx supprime le code VBA à l'enregistrement."
      },
      {
        "q": "Quel raccourci ouvre l'éditeur VBA ?",
        "choix": [
          "Ctrl + L",
          "F4",
          "Alt + F11",
          "Ctrl + Maj + Entrée"
        ],
        "bonne": 2,
        "explication": "Alt + F11 bascule entre Excel et l'éditeur Visual Basic."
      },
      {
        "q": "Quelle est la principale limite de l'enregistreur de macros ?",
        "choix": [
          "Il ne fonctionne pas en français",
          "Il écrit des références fixes et ne fait ni test ni boucle",
          "Il ne peut pas mettre en forme les cellules",
          "Il exige un mot de passe"
        ],
        "bonne": 1,
        "explication": "Le code enregistré doit être adapté à la main pour des fichiers de taille variable."
      },
      {
        "q": "Quelle différence entre une procédure Sub et une Function ?",
        "choix": [
          "La Function renvoie une valeur utilisable dans une cellule",
          "La Sub est plus rapide",
          "La Function ne peut pas contenir de boucle",
          "La Sub s'écrit uniquement avec l'enregistreur"
        ],
        "bonne": 0,
        "explication": "Une fonction personnalisée s'emploie comme MENSUALITE(500000;6%;60) dans une cellule."
      },
      {
        "q": "Que fait l'instruction Option Explicit ?",
        "choix": [
          "Elle active les macros",
          "Elle oblige à déclarer toutes les variables",
          "Elle affiche les formules",
          "Elle protège le classeur"
        ],
        "bonne": 1,
        "explication": "Une faute de frappe dans un nom de variable devient une erreur signalée."
      },
      {
        "q": "Dans un Select Case qui classe des retards de paiement, dans quel ordre tester les seuils 360, 180 et 90 jours avec Case Is supérieur ?",
        "choix": [
          "Du plus haut au plus bas",
          "Du plus bas au plus haut",
          "L'ordre est indifférent",
          "Il faut un seul seuil"
        ],
        "bonne": 0,
        "explication": "Le premier cas vrai l'emporte : un retard de 400 jours serait sinon classé au premier seuil rencontré."
      },
      {
        "q": "Une boucle Do While crd supérieur à 0 ne s'arrête jamais. Cause probable ?",
        "choix": [
          "Le taux est nul",
          "Le paiement est inférieur aux intérêts, le capital restant dû augmente",
          "La variable n n'est pas déclarée",
          "Le classeur est en .xlsm"
        ],
        "bonne": 1,
        "explication": "Il faut tester ce cas ou limiter le nombre de tours."
      },
      {
        "q": "Quelle mesure protège réellement la confidentialité d'un classeur ?",
        "choix": [
          "La protection de la feuille",
          "Le masquage des colonnes",
          "Le chiffrement du fichier avec mot de passe",
          "Le format .xlsm"
        ],
        "bonne": 2,
        "explication": "La protection de feuille évite les erreurs mais se contourne facilement."
      },
      {
        "q": "Quelle autorité contrôle au Maroc l'application de la loi 09-08 sur les données personnelles ?",
        "choix": [
          "Bank Al-Maghrib",
          "L'AMMC",
          "La CNDP",
          "La DGSSI"
        ],
        "bonne": 2,
        "explication": "La Commission nationale de contrôle de la protection des données à caractère personnel veille au respect de la loi 09-08."
      },
      {
        "q": "Avant d'envoyer un fichier de clients à un prestataire pour une étude, quelle mesure est la plus adaptée ?",
        "choix": [
          "Envoyer le fichier complet par messagerie personnelle",
          "Supprimer les données inutiles et pseudonymiser les identités",
          "Masquer la colonne des noms",
          "Convertir le fichier en .csv"
        ],
        "bonne": 1,
        "explication": "Seules les données nécessaires à la finalité doivent être transmises, sans identité directe."
      }
    ]
  }
};

export default chapitres;
