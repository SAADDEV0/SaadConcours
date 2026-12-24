// Management du commerce électronique (S6) — compléments par chapitre : description SEO, résumé, exercices 2 à 6, QCM.
const md = String.raw;

const chapitres = {
  1: {
    titre: "Bâtir une stratégie e-commerce : diagnostic, objectifs et prévisions",
    description: "Stratégie e-commerce au Maroc : diagnostic, arbre de performance, écarts de chiffre d'affaires, scénarios et trésorerie, avec exercices corrigés.",
    resume: md`
## L'essentiel — La stratégie e-commerce

- **Management du commerce électronique** : décider, organiser et contrôler une activité de vente en ligne.
- Quatre temps : **diagnostiquer, choisir, déployer, contrôler**.
- Maroc 2025 (Bank Al-Maghrib) : **44,8 millions** de paiements e-commerce par carte, **12,1 milliards de DH**, soit 271 DH par opération.
- ANRT, année 2024 : 24,9 % des individus achètent en ligne ; environ 84 % des acheteurs ont payé à la livraison.
- **Proposition de valeur** : prix, choix ou expertise, service ; une promesse que l'on peut tenir.
- **CA** = sessions × taux de conversion × panier moyen, puis × taux de livraison réussie.
- **Écart** : effet trafic, puis effet conversion, puis effet panier ; leur somme donne l'écart total.
- **Contribution par commande passée** = part livrée × gain − part refusée × coût du refus.
- **Seuil** = coûts fixes / contribution par commande passée.
- **Besoin de trésorerie** = dépenses de départ + plus grand cumul négatif.
- Trois scénarios : prudent, central, ambitieux.
`,
    exercices: md`
### Exercice 2 — D'où vient la hausse ?

Une parapharmacie en ligne de Fès compare deux mois. Janvier : 40 000 sessions, 2 % de conversion, 250 DH de panier. Février : 36 000 sessions, 2,4 % et 265 DH.

1. Calculez les deux chiffres d'affaires et l'écart.
2. Décomposez l'écart en effets trafic, conversion et panier.
3. Que dites-vous au directeur, qui veut punir l'équipe publicité ?

<details><summary>Voir le corrigé</summary>

**1.** Janvier : 40 000 × 2 % × 250 = **200 000 DH**. Février : 36 000 × 2,4 % × 265 = **228 960 DH**. Écart : **+28 960 DH**.

**2.** Trafic : −4 000 × 2 % × 250 = **−20 000 DH**. Conversion : 36 000 × 0,4 % × 250 = **+36 000 DH**. Panier : 36 000 × 2,4 % × 15 = **+12 960 DH**. Somme : +28 960 DH.

**3.** La baisse du trafic coûte 20 000 DH, mais elle peut venir d'un meilleur ciblage : moins de visiteurs, plus intéressés, donc une conversion et un panier en hausse. Avant de juger, il faut comparer les **dépenses** publicitaires des deux mois. Si elles ont baissé, l'équipe a fait du bon travail.

</details>

### Exercice 3 — Lire les chiffres de Bank Al-Maghrib

Paiements e-commerce par carte au Maroc : 2,4 millions d'opérations pour 1 201 millions de DH en 2015 ; 44,8 millions d'opérations pour 12 127 millions de DH en 2025.

1. Calculez le montant moyen d'une opération pour les deux années.
2. Calculez le taux de croissance annuel moyen du nombre et du montant sur dix ans.
3. Ces chiffres mesurent-ils toute la vente en ligne ? Donnez deux raisons.

<details><summary>Voir le corrigé</summary>

**1.** 2015 : 1 201 / 2,4 = **500 DH**. 2025 : 12 127 / 44,8 = **271 DH**.

**2.** Nombre : (44,8 / 2,4)^(1/10) − 1 = **34 % par an**. Montant : (12 127 / 1 201)^(1/10) − 1 = **26 % par an**. Le nombre croît plus vite que le montant : les petites opérations se multiplient.

**3.** Non. D'une part, ils **ignorent** les commandes payées à la livraison, très nombreuses. D'autre part, ils **incluent** des paiements qui ne sont pas des achats de marchandises : factures, services administratifs, recharges.

</details>

### Exercice 4 — Remonter de l'objectif aux sessions

Une boutique de sport d'Agadir vise 150 000 DH de ventes par mois. Panier moyen : 300 DH ; conversion : 2 %.

1. Combien de commandes et de sessions faut-il ?
2. En réalité, 10 % des commandes sont refusées à la livraison. Refaites le calcul pour 150 000 DH **encaissés**.
3. La boutique reçoit 20 000 sessions gratuites (référencement, clients fidèles). Une visite achetée coûte 1,50 DH. Quel est le budget publicitaire dans les deux cas ?

<details><summary>Voir le corrigé</summary>

**1.** 150 000 / 300 = **500 commandes** ; 500 / 2 % = **25 000 sessions**.

**2.** Commandes passées : 500 / 0,90 = 555,6, donc **556**. Sessions : 555,6 / 2 % ≈ **27 778**.

**3.** Premier cas : 5 000 × 1,50 = **7 500 DH**. Second cas : 7 778 × 1,50 = **11 667 DH**. Oublier 10 % de refus conduit à sous-estimer le budget de plus d'un tiers.

</details>

### Exercice 5 — Trois scénarios pour une boutique de Tanger

Coûts fixes : 36 000 DH par mois. Une commande livrée rapporte 110 DH ; une commande refusée coûte 40 DH ; 75 % des commandes sont livrées. Scénarios : prudent (25 000 sessions, 1,4 %), central (35 000 ; 1,8 %), ambitieux (50 000 ; 2 %).

1. Calculez la contribution moyenne par commande passée.
2. Calculez le résultat de chaque scénario.
3. Calculez le seuil de rentabilité en commandes, puis en sessions à 1,8 %.
4. Le taux de livraison monte à 85 %. Que devient le seuil ?

<details><summary>Voir le corrigé</summary>

**1.** 0,75 × 110 − 0,25 × 40 = 82,5 − 10 = **72,50 DH**.

**2.** Prudent : 350 commandes, 25 375 − 36 000 = **−10 625 DH**. Central : 630 commandes, 45 675 − 36 000 = **+9 675 DH**. Ambitieux : 1 000 commandes, 72 500 − 36 000 = **+36 500 DH**.

**3.** 36 000 / 72,5 = 496,6, donc **497 commandes** ; environ **27 600 sessions**.

**4.** 0,85 × 110 − 0,15 × 40 = 87,50 DH ; seuil : 36 000 / 87,5 = 411,4, donc **412 commandes**. Dix points de livraison en plus font gagner 85 commandes sur le seuil, sans publicité supplémentaire.

</details>

### Exercice 6 — Sujet d'examen : la croissance trompeuse de Zohra Beauté

Zohra Beauté, à Marrakech, a 50 000 DH de coûts fixes par mois. Une commande livrée rapporte 95 DH de contribution **avant publicité** ; un refus coûte 40 DH.

| | Mai | Juin |
|---|---|---|
| Sessions | 80 000 | 100 000 |
| Conversion | 1,25 % | 1,10 % |
| Panier moyen (DH) | 280 | 290 |
| Taux de livraison réussie | 82 % | 76 % |
| Publicité supplémentaire (DH) | 0 | 12 000 |

1. Calculez le chiffre d'affaires des commandes passées et décomposez l'écart.
2. Calculez le résultat de chaque mois.
3. Pourquoi le chiffre d'affaires augmente-t-il alors que le résultat baisse ?
4. En juin, quel résultat aurait-on obtenu avec la conversion et le taux de livraison de mai ?
5. Rédigez trois recommandations classées.

<details><summary>Voir le corrigé</summary>

**1.** Mai : 80 000 × 1,25 % × 280 = **280 000 DH**. Juin : 100 000 × 1,10 % × 290 = **319 000 DH**. Écart : +39 000 DH. Trafic : 20 000 × 1,25 % × 280 = +70 000. Conversion : 100 000 × (−0,15 %) × 280 = −42 000. Panier : 100 000 × 1,10 % × 10 = +11 000.

**2.** Mai : 1 000 commandes, 820 livrées, 180 refusées : 77 900 − 7 200 − 50 000 = **+20 700 DH**. Juin : 1 100 commandes, 836 livrées, 264 refusées : 79 420 − 10 560 − 50 000 − 12 000 = **+6 860 DH**.

**3.** La publicité a amené 100 commandes de plus, mais seulement **16 livraisons** de plus et 84 refus de plus. Les nouveaux visiteurs achètent moins et refusent davantage. Le chiffre d'affaires des commandes **passées** cache ce phénomène.

**4.** 1 250 commandes, 1 025 livrées, 225 refusées : 97 375 − 9 000 − 62 000 = **+26 375 DH**. La publicité n'était pas mauvaise en soi ; c'est la qualité des visites et des commandes qui a manqué.

**5.** D'abord, **suivre les ventes livrées** et non les ventes passées, et confirmer chaque commande par téléphone. Ensuite, revoir le ciblage de la campagne : la couper dans les zones et sur les publics où les refus sont élevés. Enfin, réparer la conversion (vitesse du site, avis clients, frais annoncés tôt) avant toute nouvelle hausse du budget.

</details>
`,
    qcm: [
      { q: "Le management du commerce électronique consiste surtout à :", choix: ["Décider, organiser et contrôler l'activité de vente en ligne", "Programmer le site marchand", "Rédiger les conditions générales de vente", "Livrer les colis"], bonne: 0, explication: "La technique et le droit sont des moyens au service de ces décisions." },
      { q: "En 2025, le montant des paiements e-commerce par carte au Maroc a atteint environ :", choix: ["1,2 milliard de DH", "44,8 milliards de DH", "70,8 milliards de DH", "12,1 milliards de DH"], bonne: 3, explication: "44,8 est le nombre d'opérations en millions ; 70,8 milliards couvre tous les paiements par carte." },
      { q: "50 000 sessions, 2 % de conversion et 200 DH de panier donnent un chiffre d'affaires de :", choix: ["100 000 DH", "200 000 DH", "20 000 DH", "2 000 000 DH"], bonne: 1, explication: "1 000 commandes à 200 DH." },
      { q: "La conversion passe de 2 % à 2,5 %. Elle augmente de :", choix: ["0,5 %", "25 %", "5 %", "20 %"], bonne: 1, explication: "0,5 point rapporté à 2 points." },
      { q: "Dans la décomposition d'un écart, l'effet trafic se calcule avec :", choix: ["La conversion et le panier de la période d'arrivée", "Le panier seul", "Les coûts fixes", "La conversion et le panier de la période de départ"], bonne: 3, explication: "On change un facteur à la fois, en commençant par les sessions." },
      { q: "La somme des effets trafic, conversion et panier est égale à :", choix: ["L'écart total de chiffre d'affaires", "Zéro", "Au bénéfice du mois", "Au budget publicitaire"], bonne: 0, explication: "C'est la vérification à faire à la fin du calcul." },
      { q: "80 % des commandes sont livrées et rapportent 100 DH ; un refus coûte 50 DH. Une commande passée rapporte en moyenne :", choix: ["80 DH", "50 DH", "70 DH", "90 DH"], bonne: 2, explication: "0,80 fois 100 moins 0,20 fois 50." },
      { q: "Coûts fixes de 42 000 DH et contribution de 70 DH par commande. Le seuil est de :", choix: ["420 commandes", "700 commandes", "2 940 commandes", "600 commandes"], bonne: 3, explication: "42 000 divisé par 70." },
      { q: "Un objectif SMART est par exemple :", choix: ["Devenir le meilleur site du Maroc", "Vendre davantage", "Atteindre 1,8 % de conversion mobile avant le 30 juin", "Améliorer l'image de la marque"], bonne: 2, explication: "Il est mesurable et daté." },
      { q: "Les résultats cumulés d'un lancement sont de -20 000, -35 000 puis -15 000 DH, avec 60 000 DH de dépenses de départ. Le besoin minimal est de :", choix: ["60 000 DH", "95 000 DH", "75 000 DH", "130 000 DH"], bonne: 1, explication: "On ajoute aux dépenses de départ le plus grand cumul négatif." },
      { q: "La proposition de valeur répond à la question :", choix: ["Pourquoi le client achète-t-il chez nous plutôt qu'ailleurs ?", "Combien coûte le site ?", "Quel est le montant de la TVA ?", "Qui livre le colis ?"], bonne: 0, explication: "C'est une promesse précise et tenable." },
      { q: "Les statistiques de paiement par carte sous-estiment la vente en ligne parce qu'elles :", choix: ["Ne comptent que les cartes étrangères", "Sont calculées tous les dix ans", "Ignorent les commandes payées à la livraison", "Excluent les paiements inférieurs à 500 DH"], bonne: 2, explication: "Le paiement à la livraison reste très répandu au Maroc." },
    ],
  },
  2: {
    titre: "Gérer le catalogue et les prix en ligne",
    description: "Catalogue et prix e-commerce : marge pour 100 vues, rupture, indice de prix, prix optimal, livraison gratuite, avec exercices corrigés en DH.",
    resume: md`
## L'essentiel — Catalogue et prix en ligne

- **Taux de complétude** = informations remplies / informations obligatoires ; commencer par les fiches les plus vues.
- **Marge pour 100 vues** = marge totale / vues × 100 ; elle décide de la mise en avant.
- Matrice : **vedette, pépite, problème, à retirer** (vues × taux d'achat).
- **Longue traîne** : beaucoup de produits peu vendus ; utile si les fiches sont bonnes et le stock déporté.
- **Rupture** = ventes perdues × marge + publicité gaspillée ; couper la campagne et proposer une alerte.
- **Indice de prix** = son panier / panier concurrent × 100 ; s'aligner sur les produits d'appel seulement.
- **Prix optimal** pour Q = a − bp : p = (a/b + c) / 2.
- Le prix qui maximise le chiffre d'affaires est plus bas que celui qui maximise la marge.
- **Tarification dynamique** : prix plancher, plafond, amplitude maximale, même prix pour tous.
- Droit : liberté des prix (loi 104-12), ententes interdites ; information et vrai prix barré (loi 31-08).
- **Livraison gratuite** : seuil un peu au-dessus du panier moyen.
`,
    exercices: md`
### Exercice 2 — La complétude d'un catalogue

Une boutique de pièces automobiles de Mohammedia a 800 références et 12 informations obligatoires par fiche. On compte 7 680 informations remplies. Les 100 références les plus vues font 70 % des vues et sont complètes à 65 %.

1. Calculez le taux de complétude global.
2. Combien d'informations manquent, au total et pour les 100 références les plus vues ?
3. Un employé remplit 60 informations par heure. Comparez les deux chantiers et concluez.

<details><summary>Voir le corrigé</summary>

**1.** 800 × 12 = 9 600 ; 7 680 / 9 600 = **80 %**.

**2.** Total : **1 920**. Pour les 100 premières : 1 200 × 35 % = **420**.

**3.** Tout : 1 920 / 60 = **32 heures**. Les 100 premières : 420 / 60 = **7 heures**. Avec 22 % du travail, on traite les fiches qui reçoivent 70 % des vues. On commence par elles, puis l'on règle le problème à la source : une fiche incomplète ne doit plus pouvoir être publiée.

</details>

### Exercice 3 — L'indice de prix

Un site d'électroménager de Meknès relève les prix d'un concurrent :

| Article | Site (DH) | Concurrent (DH) | Ventes du site |
|---|---|---|---|
| Aspirateur | 990 | 900 | 20 |
| Grille-pain | 240 | 250 | 60 |
| Sac d'aspirateur | 55 | 50 | 200 |

1. Calculez l'indice de chaque article et celui du panier simple (un article de chaque).
2. Calculez l'indice pondéré par les ventes du site.
3. L'aspirateur est le produit que les clients comparent. Que recommandez-vous ?

<details><summary>Voir le corrigé</summary>

**1.** Aspirateur : **110** ; grille-pain : **96** ; sac : **110**. Panier : 1 285 / 1 200 = **107,1**.

**2.** Site : 19 800 + 14 400 + 11 000 = 45 200 DH. Concurrent : 18 000 + 15 000 + 10 000 = 43 000 DH. Indice : **105,1**.

**3.** Baisser l'**aspirateur** vers 900-920 DH : c'est lui qui fait l'image de prix. Garder le sac à 55 DH, car le client qui a acheté l'aspirateur le compare peu. Le grille-pain, déjà moins cher, peut être mis en avant. On vérifie que la marge des sacs compense la baisse : 20 × 90 = 1 800 DH de moins sur les aspirateurs à ventes égales.

</details>

### Exercice 4 — Quel prix pour une gourde isotherme ?

Une gourde coûte 80 DH à une boutique de Rabat, tous frais variables compris. La demande mensuelle estimée est $Q = 600 - 3p$.

1. Calculez la marge totale pour 120, 140, 150 et 170 DH.
2. Calculez le prix optimal par la formule.
3. Quel prix maximise le chiffre d'affaires ? Quelle marge donne-t-il ?
4. Le fournisseur augmente son prix de 20 DH. Faut-il répercuter toute la hausse ?

<details><summary>Voir le corrigé</summary>

**1.** 120 : 240 × 40 = 9 600 DH. 140 : 180 × 60 = **10 800 DH**. 150 : 150 × 70 = 10 500 DH. 170 : 90 × 90 = 8 100 DH.

**2.** p = (600/3 + 80) / 2 = (200 + 80) / 2 = **140 DH**.

**3.** Chiffre d'affaires maximal : p = 200 / 2 = 100 DH, avec 300 ventes et 30 000 DH de ventes. Marge : 300 × 20 = **6 000 DH**, soit 44 % de moins que l'optimum. Vendre plus n'est pas gagner plus.

**4.** Nouveau prix : (200 + 100) / 2 = **150 DH**. On ne répercute que la **moitié** de la hausse. C'est une propriété de la demande linéaire. Marge : 150 × 50 = 7 500 DH.

</details>

### Exercice 5 — Fixer le seuil de livraison gratuite

Une boutique de cosmétiques de Tétouan reçoit 800 commandes par mois, panier de 200 DH, marge de 45 %. La livraison coûte 32 DH ; le client paie 25 DH. Deux projets :

- **Projet 1** : livraison gratuite pour tous ; 960 commandes, panier de 195 DH.
- **Projet 2** : gratuite dès 250 DH ; 880 commandes, dont la moitié avec un panier de 280 DH, l'autre moitié avec 180 DH.

1. Calculez la contribution actuelle.
2. Calculez celle des deux projets.
3. Que recommandez-vous ? Quel risque surveiller ?

<details><summary>Voir le corrigé</summary>

**1.** 800 × (90 + 25 − 32) = **66 400 DH**.

**2.** Projet 1 : 960 × (87,75 − 32) = **53 520 DH**. Projet 2 : 440 × (126 − 32) + 440 × (81 + 25 − 32) = 41 360 + 32 560 = **73 920 DH**.

**3.** Le **projet 2** : +7 520 DH par mois, soit 11 %. Le projet 1 perd 12 880 DH malgré 20 % de commandes en plus. Risque : des clients ajoutent un article pour atteindre le seuil, puis le renvoient. On suit le taux de retour des commandes comprises entre 250 et 270 DH, et l'on précise dans les conditions de vente ce qui se passe en cas de retour partiel.

</details>

### Exercice 6 — Sujet d'examen : le robot de prix d'Atlas Phone

Atlas Phone vend un casque audio en ligne. Prix d'achat : 210 DH. Coûts variables par commande : 45 DH. Prix : 349 DH ; ventes : 200 par mois. Un logiciel d'alignement est installé avec une seule règle : « toujours 1 DH de moins que le concurrent ». Le concurrent utilise la même règle.

1. Calculez la marge unitaire et la marge mensuelle avant le logiciel.
2. Expliquez ce qui va se passer. À partir de quel prix chaque vente fait-elle perdre de l'argent ?
3. Le prix descend à 269 DH et les ventes montent à 340. Calculez la marge mensuelle et commentez.
4. Combien de ventes faudrait-il à 269 DH pour retrouver la marge de départ ?
5. Rédigez quatre règles pour le logiciel. Le directeur propose aussi d'appeler le concurrent pour « se mettre d'accord sur 340 DH » : que répondez-vous ?

<details><summary>Voir le corrigé</summary>

**1.** Marge unitaire : 349 − 210 − 45 = **94 DH**. Marge mensuelle : 200 × 94 = **18 800 DH**.

**2.** Chaque robot répond à l'autre en baissant de 1 DH : les prix descendent sans fin, sans qu'aucun des deux ne gagne durablement de clients. En dessous de 210 + 45 = **255 DH**, chaque vente fait perdre de l'argent.

**3.** Marge unitaire : 14 DH. Marge mensuelle : 340 × 14 = **4 760 DH**, soit **75 % de moins**, alors que les ventes progressent de 70 % et que l'équipe travaille davantage.

**4.** 18 800 / 14 = 1 342,9, donc **1 343 ventes**, presque sept fois plus qu'au départ. C'est hors de portée.

**5.** Règles : prix **plancher** à 255 DH plus une marge minimale, par exemple 285 DH ; baisse limitée à 5 % par jour ; ne suivre que les concurrents qui ont le produit **en stock** ; prévenir un responsable dès que le plancher est atteint. Quant à l'appel au concurrent, c'est une **entente sur les prix**, interdite par la loi 104-12 et sanctionnée par le Conseil de la concurrence. Il faut refuser. On peut en revanche se différencier : garantie, livraison en 24 heures, étui offert.

</details>
`,
    qcm: [
      { q: "Le taux de complétude d'un catalogue mesure :", choix: ["Le nombre de produits en stock", "La part des clients satisfaits", "Le nombre de photos par page", "La part des informations obligatoires remplies"], bonne: 3, explication: "Une fiche incomplète fait fuir le client et provoque des retours." },
      { q: "2 000 vues, 40 ventes et 50 DH de marge unitaire donnent une marge pour 100 vues de :", choix: ["50 DH", "100 DH", "2 000 DH", "25 DH"], bonne: 1, explication: "2 000 DH de marge pour 20 centaines de vues." },
      { q: "Un produit peu vu mais très acheté est :", choix: ["Un produit à retirer", "Une pépite à mettre en avant", "Un produit en rupture", "Un problème de prix"], bonne: 1, explication: "Il manque de visibilité, pas d'attrait." },
      { q: "La longue traîne désigne :", choix: ["Le produit le plus vendu", "Les délais de livraison trop longs", "Les clients inactifs", "De nombreux produits qui se vendent peu chacun"], bonne: 3, explication: "Leur total peut peser lourd dans les ventes." },
      { q: "Un produit est en rupture. La première dépense à arrêter est :", choix: ["La publicité qui mène vers sa fiche", "Le service client", "L'hébergement du site", "L'emballage"], bonne: 0, explication: "On paierait des visites qui ne peuvent rien acheter." },
      { q: "Notre panier coûte 540 DH et celui du concurrent 500 DH. L'indice de prix est de :", choix: ["92,6", "40", "108", "104"], bonne: 2, explication: "540 divisé par 500, multiplié par 100." },
      { q: "Le produit sur lequel il faut surveiller le prix de plus près est :", choix: ["L'accessoire que personne ne compare", "Le produit le plus lourd", "Le produit le plus récent dans tous les cas", "Celui que les clients comparent facilement"], bonne: 3, explication: "Les produits d'appel font l'image de prix du site." },
      { q: "Demande Q égale 500 moins 2p et coût de 50 DH. Le prix qui maximise la marge est de :", choix: ["125 DH", "250 DH", "150 DH", "100 DH"], bonne: 2, explication: "La moitié de 250 plus 50." },
      { q: "Par rapport au prix qui maximise la marge, celui qui maximise le chiffre d'affaires est :", choix: ["Plus élevé", "Plus bas", "Identique", "Toujours nul"], bonne: 1, explication: "Il ignore le coût du produit." },
      { q: "Le garde-fou le plus important d'un logiciel de prix est :", choix: ["Un prix plancher qui couvre l'achat et les coûts variables", "Une couleur d'affichage", "Un nombre maximal de visites", "Un tirage au sort"], bonne: 0, explication: "Sans plancher, une guerre de robots mène à vendre à perte." },
      { q: "Deux concurrents se mettent d'accord sur un prix commun. Au Maroc, c'est :", choix: ["Une pratique obligatoire", "Un droit reconnu par la loi 09-08", "Une entente interdite par la loi 104-12", "Une forme de tarification dynamique autorisée"], bonne: 2, explication: "Le Conseil de la concurrence peut sanctionner les ententes." },
      { q: "Le panier moyen est de 240 DH. Un seuil de livraison gratuite raisonnable serait :", choix: ["300 DH", "100 DH", "240 DH pour les clients absents", "2 000 DH"], bonne: 0, explication: "Un peu au-dessus du panier moyen, il incite à ajouter un article." },
    ],
  },
  3: {
    titre: "Piloter l'acquisition : attribution, budget et cohortes",
    description: "Acquisition e-commerce : CAC, MER, modèles d'attribution, coût marginal, cohortes, délai de retour et test incrémental, avec exercices corrigés en DH.",
    resume: md`
## L'essentiel — Piloter l'acquisition

- **Coût par commande** = dépenses / toutes les commandes ; **CAC** = dépenses / nouveaux clients.
- **MER** = chiffre d'affaires total / dépenses marketing totales.
- **Attribution** : premier clic, dernier clic, linéaire, en U (40 / 20 / 40).
- Le dernier clic sous-estime les canaux de **découverte** ; comparer deux modèles.
- **Coût marginal** = dépense supplémentaire / commandes supplémentaires.
- Règle : augmenter le budget tant que le coût marginal est **inférieur** au gain par commande.
- Un coût moyen correct peut cacher des commandes qui perdent de l'argent.
- **Cohorte** : clients acquis à la même période, suivis mois après mois.
- **Délai de retour** : premier mois où la contribution cumulée atteint le CAC.
- **Effet incrémental** = ventes observées − ventes attendues d'après la zone sans campagne.
- Améliorer la conversion dure ; acheter du trafic se repaie chaque mois. Prospection : accord préalable (loi 09-08).
`,
    exercices: md`
### Exercice 2 — CAC et MER

Une librairie en ligne de Rabat a dépensé 24 000 DH de publicité en septembre. Elle a reçu 800 commandes pour 176 000 DH, dont 320 de nouveaux clients.

1. Calculez le coût par commande, le CAC et le MER.
2. La marge avant publicité est de 30 % des ventes. La boutique gagne-t-elle de l'argent après publicité ?
3. En octobre, les dépenses montent à 36 000 DH, les ventes à 216 000 DH et les nouveaux clients à 400. Que devient chaque indicateur ? Et le coût des 80 nouveaux clients supplémentaires ?

<details><summary>Voir le corrigé</summary>

**1.** Coût par commande : **30 DH**. CAC : 24 000 / 320 = **75 DH**. MER : 176 000 / 24 000 = **7,33**.

**2.** 176 000 × 30 % = 52 800 ; moins 24 000 = **28 800 DH** avant coûts fixes.

**3.** CAC : **90 DH** ; MER : **6**. Coût des nouveaux clients supplémentaires : 12 000 / 80 = **150 DH** chacun, le double du CAC de septembre. Marge après publicité : 64 800 − 36 000 = 28 800 DH, **exactement la même**. Les 12 000 DH de plus n'ont rien rapporté ce mois-ci ; ils ne se justifient que si ces clients reviennent.

</details>

### Exercice 3 — Quatre modèles d'attribution

Trois ventes d'une boutique de Casablanca : 600 DH (Réseaux → E-mail → SEA), 400 DH (SEO → SEA), 500 DH (Réseaux).

1. Calculez la valeur attribuée à chaque canal avec les quatre modèles.
2. Quel canal gagne et lequel perd avec le dernier clic ?
3. Le responsable veut couper les réseaux sociaux. Que lui répondez-vous ?

<details><summary>Voir le corrigé</summary>

**1.**

| Canal | Premier clic | Dernier clic | Linéaire | En U |
|---|---|---|---|---|
| Réseaux | 1 100 | 500 | 200 + 500 = 700 | 240 + 500 = 740 |
| E-mail | 0 | 0 | 200 | 120 |
| SEA | 0 | 1 000 | 200 + 200 = 400 | 240 + 200 = 440 |
| SEO | 400 | 0 | 200 | 200 |

Chaque colonne totalise 1 500 DH.

**2.** Le SEA gagne (1 000 DH au dernier clic contre 0 au premier). Le SEO et l'e-mail disparaissent, et les réseaux tombent à 500 DH.

**3.** Les réseaux sont à l'**origine** de 1 100 DH de ventes sur 1 500. Les couper priverait le SEA d'une partie de ses clients. Si le budget doit baisser, on teste d'abord la coupure dans une seule ville pendant quatre semaines.

</details>

### Exercice 4 — Répartir un budget entre deux canaux

Une boutique d'Oujda gagne 100 DH par commande avant publicité. Commandes obtenues par tranche de 5 000 DH :

| Tranche | Canal X | Canal Y |
|---|---|---|
| 1re | 100 | 80 |
| 2e | 70 | 65 |
| 3e | 45 | 55 |
| 4e | 30 | 40 |

1. Calculez le coût marginal de chaque tranche.
2. Répartissez un budget de 20 000 DH de façon optimale.
3. Quel budget total faut-il dépenser sans contrainte ?

<details><summary>Voir le corrigé</summary>

**1.** X : 50 ; 71,4 ; 111,1 ; 166,7 DH. Y : 62,5 ; 76,9 ; 90,9 ; 125 DH.

**2.** On choisit les tranches les moins chères : X1 (50), Y1 (62,5), X2 (71,4), Y2 (76,9). Soit **10 000 DH sur chaque canal** et 315 commandes. Tout mettre sur X, le meilleur au départ, n'en donnerait que 245.

**3.** On ajoute toute tranche dont le coût est inférieur à 100 DH : Y3 (90,9) convient, X3 (111,1) et Y4 (125) non. Budget : **25 000 DH** (10 000 sur X, 15 000 sur Y), 370 commandes, gain net : 37 000 − 25 000 = **12 000 DH**. Avec 20 000 DH, il était de 11 500 DH.

</details>

### Exercice 5 — Le délai de retour d'une cohorte

Une marque de café d'Agadir acquiert 500 clients en mars pour 70 000 DH. Contribution moyenne par client : 50 DH le premier mois, puis 30, 25, 20, 18 et 15 DH.

1. Calculez le CAC, les contributions cumulées et le délai de retour.
2. Quel est le plus grand besoin de trésorerie de cette cohorte ?
3. Un abonnement porterait la contribution des mois 2 à 6 à 35 DH, mais 10 % des clients refuseraient l'offre et ne reviendraient pas. Calculez la contribution cumulée moyenne à six mois et le nouveau délai de retour.

<details><summary>Voir le corrigé</summary>

**1.** CAC : 70 000 / 500 = **140 DH**. Cumuls : 50, 80, 105, 125, **143**, 158. Délai : **5 mois**. Valeur à six mois / CAC = 158 / 140 = **1,13**.

**2.** Dès l'acquisition : 70 000 DH, dont 25 000 reviennent le premier mois. À la fin du mois 1, il manque encore (140 − 50) × 500 = **45 000 DH**.

**3.** À partir du mois 2, la contribution moyenne est de 0,90 × 35 = 31,50 DH. Cumuls : 50 ; 81,5 ; 113 ; **144,5** ; 176 ; 207,5. Retour au **quatrième mois**, et valeur à six mois de **207,50 DH**, soit 31 % de plus, malgré les 10 % de clients perdus. L'abonnement est intéressant, à condition que la résiliation soit simple et clairement expliquée.

</details>

### Exercice 6 — Sujet d'examen : faut-il croire la plateforme ?

Sport Atlas teste une campagne à Tanger pendant un mois, pour 9 000 DH. La plateforme déclare 180 ventes. Tétouan sert de ville témoin.

| Ventes du mois | Avant | Pendant |
|---|---|---|
| Tétouan (sans campagne) | 250 | 270 |
| Tanger (avec campagne) | 400 | 522 |

Une vente rapporte 110 DH avant publicité.

1. Calculez le nombre de ventes attendues à Tanger sans campagne.
2. Calculez l'effet incrémental et le coût réel par vente. Comparez avec la plateforme.
3. Calculez le gain net selon la plateforme, puis selon le test.
4. Le directeur veut généraliser la campagne à tout le pays, avec un budget multiplié par 10. Donnez deux raisons d'être prudent.
5. Une promotion a eu lieu à Tétouan pendant le test. Dans quel sens le résultat est-il faussé ?

<details><summary>Voir le corrigé</summary>

**1.** Tétouan : +8 %. Tanger attendu : 400 × 1,08 = **432 ventes**.

**2.** Effet : 522 − 432 = **90 ventes**. Coût réel : 9 000 / 90 = **100 DH**. La plateforme annonce 9 000 / 180 = 50 DH : elle compte deux fois trop de ventes, en s'attribuant des clients qui auraient acheté de toute façon.

**3.** Plateforme : 180 × 110 − 9 000 = **10 800 DH**. Test : 90 × 110 − 9 000 = **900 DH**. La campagne est tout juste rentable.

**4.** D'abord, le coût **marginal** augmente avec le budget : à 100 DH par vente pour 110 DH de gain, la moindre hausse rend la campagne perdante. Ensuite, Tanger n'est pas tout le pays : pouvoir d'achat, délais de livraison et taux de refus diffèrent. On étend par étapes, une région à la fois.

**5.** La promotion a gonflé les ventes de Tétouan, donc la croissance de référence. Sans elle, l'évolution normale aurait été inférieure à 8 %, et les ventes attendues à Tanger plus basses. L'effet de la campagne est donc **sous-estimé**. Il faut refaire le test avec une ville témoin sans promotion.

</details>
`,
    qcm: [
      { q: "Dépenses de 20 000 DH, 500 commandes dont 200 de nouveaux clients. Le CAC est de :", choix: ["40 DH", "100 DH", "66,7 DH", "25 DH"], bonne: 1, explication: "On divise par les nouveaux clients seulement." },
      { q: "Le ratio d'efficacité marketing (MER) rapporte :", choix: ["Le nombre de clics aux impressions", "Le chiffre d'affaires total aux dépenses marketing totales", "Le bénéfice aux coûts fixes", "Les retours aux ventes"], bonne: 1, explication: "Il ne dépend d'aucun modèle d'attribution." },
      { q: "Le modèle du dernier clic avantage :", choix: ["Le canal qui fait découvrir la marque", "Tous les canaux à égalité", "Le bouche-à-oreille", "Le canal qui conclut la vente"], bonne: 3, explication: "Les canaux de découverte paraissent alors inutiles." },
      { q: "Une vente de 900 DH suit trois canaux. Avec le modèle linéaire, chacun reçoit :", choix: ["300 DH", "900 DH", "360 DH", "180 DH"], bonne: 0, explication: "La valeur est partagée à parts égales." },
      { q: "Dans le modèle en U avec trois canaux, le canal du milieu reçoit :", choix: ["40 % de la valeur", "33 % de la valeur", "20 % de la valeur", "Rien"], bonne: 2, explication: "Le premier et le dernier reçoivent 40 % chacun." },
      { q: "Le budget passe de 30 000 à 40 000 DH et les commandes de 500 à 600. Le coût marginal est de :", choix: ["66,7 DH", "60 DH", "10 DH", "100 DH"], bonne: 3, explication: "10 000 DH de plus pour 100 commandes de plus." },
      { q: "On augmente le budget publicitaire tant que :", choix: ["Le coût moyen est inférieur au gain par commande", "Le nombre de commandes augmente", "Le coût marginal est inférieur au gain par commande", "La plateforme le conseille"], bonne: 2, explication: "Le coût moyen cache les dernières commandes, trop chères." },
      { q: "Une cohorte est :", choix: ["Un groupe de produits vendus ensemble", "Un groupe de clients acquis à la même période", "Une liste de concurrents", "Un ensemble de campagnes"], bonne: 1, explication: "On suit ses achats dans le temps." },
      { q: "CAC de 90 DH et contributions mensuelles de 40, 30, 25 et 10 DH. Le retour a lieu au mois :", choix: ["3", "2", "4", "1"], bonne: 0, explication: "Le cumul est de 70 DH au mois 2 et de 95 DH au mois 3." },
      { q: "L'effet incrémental d'une campagne correspond :", choix: ["À toutes les ventes du mois", "Aux ventes déclarées par la plateforme", "Aux ventes qui n'auraient pas eu lieu sans elle", "Aux ventes de la ville témoin"], bonne: 2, explication: "On l'estime avec une zone de comparaison." },
      { q: "Ville témoin : +5 %. Ville test : 200 ventes avant, 250 pendant. L'effet incrémental est de :", choix: ["40 ventes", "50 ventes", "10 ventes", "45 ventes"], bonne: 0, explication: "250 moins 210 ventes attendues." },
      { q: "Envoyer une promotion par e-mail à un particulier suppose :", choix: ["L'achat de son adresse à un tiers", "Une commande de plus de 500 DH", "Aucune condition", "Son accord préalable"], bonne: 3, explication: "La prospection électronique est encadrée par la loi 09-08." },
    ],
  },
  4: {
    titre: "Piloter les opérations e-commerce : livraison, stock et encaissement",
    description: "Opérations e-commerce au Maroc : coût par commande livrée, stock disponible, transporteur, pic d'activité et trésorerie, exercices corrigés.",
    resume: md`
## L'essentiel — Les opérations

- Une commande **passée** n'est pas une vente : passée → confirmée → expédiée → livrée → encaissée.
- **Coût par commande livrée** = (appels + expéditions + retours) / commandes livrées.
- Mieux confirmer peut faire baisser le taux de confirmation **et** augmenter le résultat.
- **Stock disponible** = physique − réservé − inutilisable − sécurité.
- **Stock cloisonné** : simple, mais ventes perdues ; **stock partagé** : efficace si la mise à jour est rapide.
- **Transporteur** : comparer le résultat, pas le tarif ; comparer aussi zone par zone.
- **Commande parfaite** = produit des taux (complète, à l'heure, en bon état, bien facturée).
- **Effectif** = volume / productivité, arrondi à l'entier supérieur.
- **Agents** = contacts × durée / minutes réellement en ligne.
- **Besoin de trésorerie** = stock + espèces chez le transporteur − dettes fournisseurs.
- Un reversement plus rapide libère de la trésorerie.
`,
    exercices: md`
### Exercice 2 — Partager le stock entre trois canaux

Une boutique de Fès a 240 lampes, dont 62 réservées, 8 abîmées et 20 de sécurité. Elle partage le disponible : 50 % pour le site, 30 % pour une place de marché, 20 % pour le magasin. Demandes de la semaine : 80, 30 et 25 lampes. Marge : 90 DH par lampe.

1. Calculez le disponible et la part de chaque canal.
2. Combien de ventes sont perdues avec ce partage ? Quelle marge ?
3. Que se passe-t-il avec un stock partagé ? Quel risque apparaît ?

<details><summary>Voir le corrigé</summary>

**1.** Disponible : 240 − 62 − 8 − 20 = **150**. Parts : 75, 45 et 30.

**2.** Le site manque de 80 − 75 = **5 lampes**, soit 450 DH de marge perdue, alors que la place de marché garde 15 lampes invendues et le magasin 5.

**3.** Demande totale : 135, inférieure à 150 : tout est servi. Le risque est la **double vente** : deux clients achètent la dernière lampe au même moment sur deux canaux. On met à jour le stock en temps réel et l'on conserve la réserve de sécurité de 20 pièces.

</details>

### Exercice 3 — La commande parfaite

Un site de Rabat expédie 2 000 commandes par mois. Commandes complètes : 99 % ; en bon état : 96 % ; à l'heure : 95 % ; bien facturées : 98 %. Chaque commande imparfaite coûte en moyenne 45 DH (appel, geste commercial, second envoi).

1. Calculez le taux de commandes parfaites et le nombre de clients mécontents.
2. Le site peut porter la ponctualité à 98 % pour 2 000 DH par mois. Est-ce rentable ?
3. Quelle hypothèse fait-on en multipliant les taux ?

<details><summary>Voir le corrigé</summary>

**1.** 0,99 × 0,96 × 0,95 × 0,98 = **88,5 %**. Commandes imparfaites : 11,5 % × 2 000 ≈ **230 par mois**.

**2.** Nouveau taux : 0,99 × 0,96 × 0,98 × 0,98 = 91,3 %. Gain : 2,79 points, soit environ 56 commandes et 56 × 45 ≈ **2 510 DH**. C'est rentable, de peu (510 DH), sans compter les clients qui reviennent.

**3.** On suppose les défauts **indépendants**. En réalité, un colis en retard est souvent aussi un colis malmené : les défauts se cumulent sur les mêmes commandes et le taux réel est un peu meilleur que le produit.

</details>

### Exercice 4 — Préparer le pic de novembre

Une boutique de Casablanca traite 240 commandes par jour. Pendant 12 jours de soldes, elle en attend 2,5 fois plus. Un préparateur traite 15 commandes par heure, 7 heures par jour. L'équipe compte 3 personnes. Une heure de renfort coûte 25 DH, charges comprises. Une commande expédiée en retard a 8 % de risque d'être annulée ; elle rapporte 100 DH.

1. Combien de préparateurs faut-il en temps normal et pendant le pic ?
2. Calculez le coût des renforts.
3. Combien de commandes seraient en retard sans renfort ? Quelle perte ?
4. Citez deux façons de réduire le besoin de renforts.

<details><summary>Voir le corrigé</summary>

**1.** Capacité : 105 commandes par jour et par personne. Normal : 240 / 105 = 2,3, donc **3**. Pic : 600 / 105 = 5,7, donc **6**.

**2.** 3 renforts × 12 jours × 7 h × 25 DH = **6 300 DH**.

**3.** Capacité actuelle : 315 par jour ; il manque 285 par jour, soit 3 420 commandes sur 12 jours. Perte : 3 420 × 8 % × 100 = **27 360 DH**, plus de quatre fois le coût des renforts. Et le retard abîme la réputation pour longtemps.

**4.** Préparer d'avance les lots les plus vendus ; annoncer un délai plus long mais tenu ; étaler l'offre sur plusieurs vagues ; proposer une remise pour une livraison tardive.

</details>

### Exercice 5 — Crédit ou transporteur plus rapide ?

Une boutique d'Agadir encaisse 9 000 DH par jour et achète pour 5 500 DH par jour. Stock : 25 jours ; délai fournisseurs : 20 jours. Le transporteur reverse les espèces au bout de 12 jours. Il propose un reversement en 4 jours contre une commission de 1 % des sommes encaissées. La banque prêterait à 8 % par an.

1. Calculez le besoin de trésorerie dans les deux cas.
2. Comparez le coût mensuel de la commission et celui d'un crédit équivalent (mois de 30 jours).
3. Dans quel cas choisir quand même la commission ?

<details><summary>Voir le corrigé</summary>

**1.** À 12 jours : 137 500 + 108 000 − 110 000 = **135 500 DH**. À 4 jours : 137 500 + 36 000 − 110 000 = **63 500 DH**. Trésorerie libérée : 72 000 DH.

**2.** Commission : 9 000 × 30 × 1 % = **2 700 DH par mois**. Crédit : 72 000 × 8 % / 12 = **480 DH par mois**. Le crédit coûte plus de cinq fois moins cher.

**3.** Si la banque **refuse** le crédit, ce qui est fréquent pour une boutique jeune et sans garantie, ou si l'argent libéré permet d'acheter un stock très rentable avant un pic. On peut aussi négocier : 7 jours sans commission en échange d'un volume garanti.

</details>

### Exercice 6 — Sujet d'examen : Noor Kids, Meknès

Noor Kids vend des vêtements pour enfants. Chaque mois : 2 000 commandes, 90 % confirmées et expédiées, dont 1 200 vers les grandes villes (80 % livrées) et 600 vers les petites villes (56 % livrées). Appel : 3 DH ; expédition : 34 DH ; retour : 14 DH. Une commande livrée rapporte 105 DH. Coûts fixes : 55 000 DH.

1. Calculez le nombre de commandes livrées, le coût par commande livrée et le résultat.
2. Calculez le résultat moyen d'un colis expédié pour chaque zone, hors appel.
3. En dessous de quel taux de livraison un colis fait-il perdre de l'argent ?
4. Dans les petites villes, un point relais coûte 28 DH par colis, avec 70 % de livraisons, mais 10 % des clients renoncent à commander. Faut-il l'adopter ?
5. Rédigez une note de cinq lignes pour la gérante, qui veut « arrêter les petites villes ».

<details><summary>Voir le corrigé</summary>

**1.** Livrées : 960 + 336 = **1 296** ; retours : 504. Coût : 6 000 + 61 200 + 7 056 = 74 256 DH, soit **57,3 DH** par commande livrée. Résultat : 1 296 × 105 − 74 256 − 55 000 = **+6 824 DH**.

**2.** Grandes villes : 0,80 × 105 − 34 − 0,20 × 14 = **47,20 DH**. Petites villes : 0,56 × 105 − 34 − 0,44 × 14 = **18,64 DH**.

**3.** p × 105 − 34 − (1 − p) × 14 = 0, donc 119p = 48 et p = **40,3 %**.

**4.** 540 colis ; par colis : 0,70 × 105 − 28 − 0,30 × 14 = 41,30 DH, soit **22 302 DH** au lieu de 600 × 18,64 = 11 184 DH. Gain : **11 118 DH par mois**. Oui, même avec 10 % de clients en moins.

**5.** « Les petites villes rapportent 11 184 DH par mois avant appels et coûts fixes. Les arrêter transformerait le bénéfice de 6 824 DH en perte. Leur problème est le taux de livraison, de 56 %. Le retrait en point relais doublerait presque leur apport. Je propose un essai de deux mois dans trois villes, avec un suivi hebdomadaire du taux de livraison. »

</details>
`,
    qcm: [
      { q: "Le coût par commande livrée se calcule en divisant les coûts d'exécution par :", choix: ["Les commandes passées", "Les commandes réellement livrées", "Les commandes confirmées", "Les visites du site"], bonne: 1, explication: "Les colis refusés coûtent sans rien rapporter." },
      { q: "500 commandes, 80 % expédiées, puis 75 % livrées. Combien de commandes sont livrées ?", choix: ["375", "400", "275", "300"], bonne: 3, explication: "500 fois 0,80 fois 0,75." },
      { q: "Rémunérer les agents sur le seul taux de confirmation risque de :", choix: ["Faire expédier des colis qui seront refusés", "Réduire le nombre d'appels", "Augmenter le paiement par carte", "Améliorer le taux de livraison"], bonne: 0, explication: "Les clients hésitants sont confirmés puis refusent le colis." },
      { q: "Stock physique 80, réservé 25, abîmé 3, sécurité 7. Le stock disponible à la vente est de :", choix: ["80", "55", "45", "52"], bonne: 2, explication: "80 moins 25 moins 3 moins 7." },
      { q: "Le principal risque d'un stock partagé entre canaux est :", choix: ["L'augmentation du loyer", "La baisse du nombre de canaux", "La disparition du stock de sécurité", "La double vente si la mise à jour est lente"], bonne: 3, explication: "Deux clients peuvent acheter la dernière pièce en même temps." },
      { q: "Un transporteur plus cher peut être préférable s'il :", choix: ["Utilise des camions plus grands", "Refuse le paiement à la livraison", "Livre une plus grande part des colis", "Facture les retours deux fois"], bonne: 2, explication: "Chaque livraison réussie en plus rapporte une marge." },
      { q: "Trois taux de 95 % indépendants donnent un taux de commandes parfaites d'environ :", choix: ["95 %", "85,7 %", "90 %", "98,3 %"], bonne: 1, explication: "0,95 au cube." },
      { q: "500 commandes par jour et 80 commandes par préparateur : il faut prévoir au moins :", choix: ["7 préparateurs", "6 préparateurs", "5 préparateurs", "8 préparateurs"], bonne: 0, explication: "6,25 s'arrondit à l'entier supérieur." },
      { q: "60 contacts de 5 minutes et 300 minutes disponibles par agent demandent :", choix: ["2 agents", "5 agents", "1 agent", "12 agents"], bonne: 2, explication: "300 minutes de travail divisées par 300." },
      { q: "Réduire de 10 à 5 jours le délai de reversement, avec 6 000 DH encaissés par jour, libère :", choix: ["30 000 DH", "60 000 DH", "6 000 DH", "5 000 DH"], bonne: 0, explication: "5 jours fois 6 000 DH." },
      { q: "Parmi ces éléments, lequel réduit le besoin de trésorerie ?", choix: ["Un stock plus élevé", "Un reversement plus lent des espèces", "Une hausse des achats comptant", "Un délai de paiement plus long chez les fournisseurs"], bonne: 3, explication: "Les dettes fournisseurs financent une partie du stock." },
      { q: "La façon la moins coûteuse de traiter la question « Où est mon colis ? » est :", choix: ["De doubler le nombre d'agents", "D'envoyer un lien de suivi au client", "D'arrêter les livraisons", "De supprimer le numéro de téléphone"], bonne: 1, explication: "Le client trouve seul la réponse et n'appelle pas." },
    ],
  },
  5: {
    titre: "Organiser l'équipe e-commerce, maîtriser les risques et la fraude",
    description: "Organisation e-commerce : matrice RACI, agence ou salarié, priorités, carte des risques, règle contre la fraude et tableau de bord, exercices corrigés en DH.",
    resume: md`
## L'essentiel — Équipe, risques et fraude

- Six fonctions : pilotage, acquisition, catalogue, opérations, service client, technique.
- **RACI** : réalise, responsable final, consulté, informé ; **un seul A** par tâche.
- **Agence ou salarié** : budget d'indifférence = (coût du salarié − forfait) / pourcentage.
- Toujours rester propriétaire des comptes, du nom de domaine et des données.
- **Score de priorité** = impact × confiance / effort.
- **Criticité** = probabilité × gravité ; prévenir aussi les risques rares mais très graves.
- **Fraude** : comparer le gain espéré d'accepter, de vérifier et de refuser ; deux seuils.
- **Rappel** = fraudes trouvées / fraudes totales ; **précision** = vraies fraudes / commandes signalées.
- Un filtre plus sévère trouve plus de fraudes et gêne plus de clients honnêtes.
- **Loi 09-08** : données utiles seulement, accès minimum, contrats avec les prestataires.
- **Tableau de bord** : peu d'indicateurs, un seuil, un responsable, une action.
`,
    exercices: md`
### Exercice 2 — Corriger une matrice RACI

Une boutique de Tanger a rédigé cette matrice pour l'ajout d'un nouveau produit :

| Tâche | Gérant | Catalogue | Acquisition | Opérations |
|---|---|---|---|---|
| Fixer le prix | A | A | C | C |
| Rédiger la fiche | C | R | C | C |
| Réceptionner le stock | I | I | I | A/R |
| Lancer la publicité | I | I | A/R | I |

1. Relevez les erreurs.
2. Proposez une matrice corrigée pour les deux premières lignes.
3. La publicité est partie avant la réception du stock. Quelle information manquait ?

<details><summary>Voir le corrigé</summary>

**1.** Prix : **deux A** et aucun R. Fiche : **aucun A**, et trois personnes consultées pour une simple fiche, ce qui ralentit tout.

**2.** Prix : Gérant **A**, Catalogue **R**, Acquisition C, Opérations I. Fiche : Catalogue **A/R**, Opérations C (dimensions, poids), Acquisition I, Gérant I.

**3.** La RACI dit **qui** fait quoi, pas **dans quel ordre**. Il faut ajouter une condition : « la publicité ne démarre qu'après confirmation du stock en ligne par les opérations ». Acquisition doit donc être informée de la réception, ce que la matrice prévoit (I) mais que personne n'a appliqué.

</details>

### Exercice 3 — Agence ou salarié ?

Une boutique de Marrakech gère 30 000 DH de publicité par mois et prévoit 80 000 DH dans un an. Agence : 4 000 DH + 12 % du budget. Salarié : 10 000 DH par mois, charges comprises.

1. Calculez le budget d'indifférence.
2. Quelle solution est la moins chère aujourd'hui et dans un an ?
3. Une étude montre que le salarié, qui connaît mieux les produits, ferait gagner 5 % de commandes. À 30 000 DH de budget, la boutique a 600 commandes à 90 DH de contribution. La réponse change-t-elle ?
4. Citez deux clauses à inscrire dans le contrat de l'agence.

<details><summary>Voir le corrigé</summary>

**1.** 4 000 + 0,12B = 10 000, donc B = **50 000 DH**.

**2.** Aujourd'hui : agence 7 600 DH contre 10 000 DH : **agence**. Dans un an : agence 13 600 DH contre 10 000 DH : **salarié**.

**3.** Gain : 30 commandes × 90 = **2 700 DH**, supérieur au surcoût de 2 400 DH. Le salarié devient légèrement préférable dès aujourd'hui, si l'estimation de 5 % est solide. L'écart de 300 DH est mince : on peut aussi garder l'agence pendant la formation du futur salarié.

**4.** La boutique reste **propriétaire** des comptes publicitaires et des données ; une **prime** dépend du résultat et non du budget dépensé. On peut ajouter un compte rendu mensuel et un préavis court.

</details>

### Exercice 4 — Quatre projets, douze semaines

Une boutique d'Oujda dispose de 12 semaines de travail.

| Projet | Impact | Confiance | Effort (semaines) |
|---|---|---|---|
| A — Photos des 100 meilleurs produits | 7 | 0,9 | 3 |
| B — Programme de fidélité | 6 | 0,5 | 5 |
| C — Accélérer le site sur mobile | 8 | 0,8 | 4 |
| D — Refaire toute la charte graphique | 5 | 0,3 | 8 |

1. Calculez le score de chaque projet et classez-les.
2. Quels projets tiennent dans les 12 semaines ?
3. Donnez une limite de cette méthode et un moyen de la corriger.

<details><summary>Voir le corrigé</summary>

**1.** A : 6,3 / 3 = **2,10** ; C : 6,4 / 4 = **1,60** ; B : 3 / 5 = **0,60** ; D : 1,5 / 8 = **0,19**.

**2.** A, C puis B : 3 + 4 + 5 = **12 semaines** exactement. D attend. Comme il n'y a aucune marge, on vérifie l'avancement après A et C avant de commencer B.

**3.** Les notes sont **subjectives** : le chef de projet surestime souvent sa propre idée. On fait noter chaque projet séparément par trois personnes, puis on discute des écarts. On compare ensuite l'impact réel à la note prévue, pour mieux noter la fois suivante.

</details>

### Exercice 5 — Régler un filtre antifraude

Sur 3 000 commandes, 60 sont frauduleuses. Une fraude coûte 900 DH ; une vente honnête rapporte 120 DH. Les commandes signalées sont refusées.

- Réglage souple : 150 commandes signalées, dont 45 fraudes.
- Réglage sévère : 400 commandes signalées, dont 54 fraudes.

1. Calculez le rappel et la précision des deux réglages.
2. Calculez le gain net de chacun par rapport à l'absence de filtre.
3. Quel réglage choisir ? Comment faire mieux que les deux ?

<details><summary>Voir le corrigé</summary>

**1.** Souple : rappel 45 / 60 = **75 %**, précision 45 / 150 = **30 %**. Sévère : rappel 54 / 60 = **90 %**, précision 54 / 400 = **13,5 %**.

**2.** Souple : 45 × 900 − 105 × 120 = 40 500 − 12 600 = **27 900 DH**. Sévère : 54 × 900 − 346 × 120 = 48 600 − 41 520 = **7 080 DH**.

**3.** Le réglage **souple**. Les 9 fraudes supplémentaires du réglage sévère évitent 8 100 DH de pertes, mais sacrifient 241 bons clients, soit 28 920 DH. Pour faire mieux, on ne refuse pas les commandes signalées : on les **vérifie** par un appel, ce qui conserve la plupart des clients honnêtes.

</details>

### Exercice 6 — Sujet d'examen : un trimestre difficile chez Dar Lina

Dar Lina (Casablanca) vend de la décoration : 15 000 DH de ventes par jour, dont 40 % entre 20 h et minuit. Marge : 30 %. Publicité : 100 DH par heure en soirée. Le site a connu six pannes de trois heures en soirée dans l'année. Un ancien salarié a encore accès au fichier clients. Le service client répond en 26 heures.

1. Calculez le coût d'une panne et le coût annuel.
2. Un hébergement renforcé coûte 500 DH par mois et réduirait les pannes à une par an. Est-ce rentable ?
3. Notez la criticité des trois risques (panne, accès de l'ancien salarié, lenteur du service client) et justifiez vos notes.
4. Que faut-il faire immédiatement pour les données ? Citez le texte applicable.
5. Proposez trois indicateurs avec seuil, responsable et action.

<details><summary>Voir le corrigé</summary>

**1.** Ventes du soir : 6 000 DH pour 4 heures, soit 1 500 DH par heure. Une panne : 4 500 DH de ventes perdues, donc 1 350 DH de marge + 300 DH de publicité = **1 650 DH**. Six pannes : **9 900 DH**.

**2.** Économie : 5 × 1 650 = 8 250 DH ; coût : 6 000 DH. Gain : **2 250 DH par an**, sans compter les clients partis définitivement. Oui.

**3.** Exemple de notation : panne, probabilité 4 et gravité 3 = **12** ; accès de l'ancien salarié, probabilité 2 et gravité 5 = **10** ; lenteur du service, probabilité 5 et gravité 2 = **10**. D'autres notes sont acceptées si elles sont justifiées. L'accès aux données se traite pourtant **en premier** : il se corrige en quelques minutes.

**4.** Supprimer l'accès aujourd'hui, changer les mots de passe partagés, vérifier l'historique des téléchargements et créer une procédure de départ. La **loi 09-08** impose de protéger les données personnelles ; la CNDP en contrôle l'application.

**5.** Disponibilité du site : seuil 99,5 %, responsable technique, appel à l'hébergeur en cas de dépassement. Délai de réponse : seuil 4 heures ouvrées, service client, renfort d'un agent. Comptes actifs d'anciens salariés : seuil **zéro**, responsable e-commerce, contrôle le premier lundi du mois.

</details>
`,
    qcm: [
      { q: "Dans une matrice RACI, chaque tâche doit avoir :", choix: ["Au moins deux responsables finaux (A)", "Autant de A que de salariés", "Aucun R", "Un seul responsable final (A)"], bonne: 3, explication: "Deux responsables finaux reviennent à n'en avoir aucun." },
      { q: "Agence à 3 000 DH plus 10 % du budget, salarié à 9 000 DH. Le budget d'indifférence est de :", choix: ["60 000 DH", "90 000 DH", "30 000 DH", "12 000 DH"], bonne: 0, explication: "6 000 divisé par 0,10." },
      { q: "Une rémunération en pourcentage du budget publicitaire incite l'agence à :", choix: ["Réduire les dépenses", "Améliorer le stock", "Faire augmenter le budget", "Supprimer la publicité"], bonne: 2, explication: "Une prime sur le résultat corrige cet effet." },
      { q: "Impact 8, confiance 0,5 et effort de 2 semaines donnent un score de :", choix: ["8", "4", "16", "2"], bonne: 3, explication: "8 fois 0,5 divisé par 2." },
      { q: "La criticité d'un risque de probabilité 3 et de gravité 4 est de :", choix: ["7", "1", "12", "34"], bonne: 2, explication: "On multiplie les deux notes." },
      { q: "Une panne coûte le plus cher quand elle survient :", choix: ["La nuit, vers 4 heures", "À l'heure où les clients achètent le plus", "Pendant une mise à jour prévue", "Un jour sans publicité ni visites"], bonne: 1, explication: "On programme donc les mises à jour la nuit." },
      { q: "Vente honnête : 100 DH de gain. Fraude : 900 DH de perte. On accepte plutôt que de refuser si le risque est inférieur à :", choix: ["10 %", "50 %", "11,1 %", "90 %"], bonne: 0, explication: "100 divisé par la somme de 100 et 900." },
      { q: "Un filtre trouve 30 fraudes sur 50. Son rappel est de :", choix: ["30 %", "50 %", "60 %", "20 %"], bonne: 2, explication: "Il rapporte les fraudes trouvées à toutes les fraudes." },
      { q: "Un filtre signale 120 commandes, dont 30 fraudes. Sa précision est de :", choix: ["25 %", "30 %", "75 %", "40 %"], bonne: 0, explication: "30 divisé par 120." },
      { q: "Rendre un filtre plus sévère augmente en général :", choix: ["La précision et le nombre de ventes", "Le nombre de clients satisfaits", "La marge par commande", "Le rappel et le nombre de faux positifs"], bonne: 3, explication: "On trouve plus de fraudes, mais on soupçonne plus de clients honnêtes." },
      { q: "Selon la loi 09-08, une boutique doit collecter :", choix: ["Toutes les données possibles", "Les seules données utiles à un but annoncé", "Les données de ses concurrents", "La date de naissance dans tous les cas"], bonne: 1, explication: "La collecte doit être limitée et le client informé." },
      { q: "Un bon indicateur de tableau de bord possède :", choix: ["Un nom en anglais", "Un seuil, un responsable et une action prévue", "Une couleur différente chaque jour", "Une valeur connue du seul directeur"], bonne: 1, explication: "Sans action possible, le chiffre ne sert pas à décider." },
    ],
  },
  6: {
    titre: "Développer un e-commerce : places de marché, omnicanal et international",
    description: "Croissance e-commerce : place de marché et cannibalisation, retrait en magasin, prix rendu à l'export, risque de change et choix de projets, exercices corrigés.",
    resume: md`
## L'essentiel — Développer l'activité

- Quatre chemins : mêmes clients, nouvelle gamme, nouveaux marchés, **diversification** (la plus risquée).
- Grandir ne corrige pas un modèle qui perd de l'argent à chaque commande.
- **Volume d'indifférence** entre deux canaux = écart de coûts fixes / écart de contribution.
- **Cannibalisation** : ventes prises à son propre site ; on les retranche de l'apport.
- Limiter la **dépendance** : plafonner la part d'une même plateforme.
- **Omnicanal** : même prix, même stock visible, même historique ; adapter la prime des vendeurs.
- **Prix rendu** = (valeur + transport) × (1 + droit de douane) × (1 + TVA du pays).
- **DAP** : le client paie droits et taxes ; **DDP** : le vendeur les paie.
- **Risque de change** : une petite baisse du cours réduit beaucoup la marge ; vente à terme possible.
- Maroc : exportations exonérées de TVA avec droit à déduction, devises à rapatrier ; achats à l'étranger taxés dès le premier dirham depuis juillet 2022.
- Choisir la **combinaison** de projets de VAN maximale dans le budget, puis tester en petit.
`,
    exercices: md`
### Exercice 2 — Jusqu'où accepter la cannibalisation ?

Une marque de cosmétiques vend 300 produits par mois sur une place de marché, avec 40 DH de contribution et 2 000 DH de coûts fixes. Une vente sur son propre site rapporte 65 DH.

1. Calculez l'apport si aucune vente n'est cannibalisée, puis avec 20 %.
2. À partir de quel taux de cannibalisation le canal n'apporte-t-il plus rien ?
3. Comment mesurer ce taux en pratique ?

<details><summary>Voir le corrigé</summary>

**1.** Sans cannibalisation : 300 × 40 − 2 000 = **10 000 DH**. Avec 20 % : 10 000 − 60 × 65 = **6 100 DH**.

**2.** 300 × t × 65 = 10 000, donc t = 10 000 / 19 500 = **51,3 %**.

**3.** Comparer les ventes du site avant et après l'ouverture, en tenant compte de la tendance et de la saison ; ouvrir la place de marché pour une partie seulement des produits et comparer avec les autres ; interroger les acheteurs. Aucune mesure n'est parfaite : on en croise deux.

</details>

### Exercice 3 — Le retrait en magasin

Une enseigne de sport d'Agadir prévoit 400 retraits par mois. Un retrait économise 34 DH de livraison et coûte 8 DH de préparation. Un client sur quatre achète un autre article, avec 48 DH de marge. Coûts fixes : 6 000 DH par mois.

1. Calculez le gain par retrait et le résultat mensuel.
2. Calculez le nombre minimal de retraits.
3. En réalité, 30 % des retraits viennent de clients qui se seraient déplacés de toute façon et n'auraient jamais payé de livraison. Refaites le calcul en supposant que l'on n'économise pas la livraison pour eux et que leur achat supplémentaire aurait eu lieu de toute façon.

<details><summary>Voir le corrigé</summary>

**1.** 34 − 8 + 0,25 × 48 = **38 DH**. Résultat : 400 × 38 − 6 000 = **9 200 DH**.

**2.** 6 000 / 38 = 157,9, donc **158 retraits**.

**3.** 280 vrais retraits × 38 = 10 640 DH ; 120 autres coûtent 8 DH chacun, soit −960 DH. Résultat : 10 640 − 960 − 6 000 = **3 680 DH**. Le service reste rentable, mais son apport baisse de 60 %. C'est le même raisonnement que la cannibalisation.

</details>

### Exercice 4 — Le prix rendu d'une lampe

Une coopérative de Marrakech exporte une lampe à 600 DH hors taxe. Transport : 180 DH. On suppose un droit de douane de 4 % et une TVA de 21 % dans le pays du client. Une lampe comparable y coûte l'équivalent de 950 DH.

1. Calculez le prix rendu.
2. En regroupant les envois, le transport descend à 130 DH. Que devient le prix rendu ? Concluez.
3. Le client peut-il être facturé du prix de 600 DH sans autre information ?

<details><summary>Voir le corrigé</summary>

**1.** Valeur en douane : 780 DH. Droit : 31,20 DH. TVA : 811,20 × 21 % = 170,35 DH. Prix rendu : **981,55 DH**, supérieur au concurrent.

**2.** 730 × 1,04 × 1,21 = **918,63 DH**. Le transport baisse de 50 DH, mais le prix rendu baisse de 62,92 DH, car les droits et taxes se calculent aussi sur le transport. La lampe devient moins chère que le produit local.

**3.** Ce serait une erreur : le client découvrirait 381,55 DH de frais à la livraison. Il faut annoncer le total estimé avant l'achat, et préciser l'Incoterm : DAP si le client paie droits et taxes, DDP si la coopérative s'en charge.

</details>

### Exercice 5 — Se protéger contre une baisse du cours

Une marque de Salé vend un sac 80 EUR à l'étranger. Coût total : 640 DH. Elle prévoit 500 sacs. Le cours est de 10,80 DH pour 1 EUR. La banque propose une vente à terme à 10,65.

1. Calculez la marge totale au cours actuel et au cours à terme.
2. Calculez la marge totale si le cours tombe à 10,30 sans protection.
3. Que gagne ou que perd la marque avec la vente à terme si le cours monte à 11 ?
4. Que recommandez-vous si 500 sacs est une prévision et non une commande ferme ?

<details><summary>Voir le corrigé</summary>

**1.** Actuel : (864 − 640) × 500 = **112 000 DH**. À terme : (852 − 640) × 500 = **106 000 DH**.

**2.** (824 − 640) × 500 = **92 000 DH**, soit 20 000 DH de moins.

**3.** Sans protection : (880 − 640) × 500 = 120 000 DH. Avec la vente à terme, la marge reste à 106 000 DH : la marque renonce à 14 000 DH. C'est le prix de la tranquillité.

**4.** Ne pas tout couvrir : si elle ne vend que 300 sacs, elle devra quand même livrer à la banque les devises promises pour 500. On couvre la partie presque certaine, par exemple 50 à 60 %, puis on complète au fil des commandes.

</details>

### Exercice 6 — Sujet d'examen : Atlas Cuir prépare l'avenir

Atlas Cuir (Marrakech) vend des sacs sur son site et dans deux magasins. Résultat : 9 000 DH par mois. Budget de développement : 100 000 DH. Taux d'actualisation : 10 %.

| Projet | Investissement (DH) | Flux année 1 | Flux année 2 | Flux année 3 |
|---|---|---|---|---|
| A — Place de marché | 20 000 | 12 000 | 12 000 | 12 000 |
| B — Retrait en magasin | 60 000 | 30 000 | 30 000 | 30 000 |
| C — Export | 90 000 | 20 000 | 45 000 | 60 000 |

1. Calculez la VAN de chaque projet.
2. Quelles combinaisons respectent le budget ? Laquelle choisir ?
3. Les flux de A ne tiennent pas compte de la cannibalisation, estimée à 5 000 DH par an. Corrigez.
4. Les flux de C supposent un cours de 10,80. Avec un cours de 10,30, ils baissent de 18 %. Que devient la VAN ?
5. Rédigez une recommandation en six lignes, avec un test et un critère d'arrêt.

<details><summary>Voir le corrigé</summary>

**1.** A : 12 000 × 2,4869 − 20 000 = **9 842 DH**. B : 30 000 × 2,4869 − 60 000 = **14 606 DH**. C : 18 182 + 37 190 + 45 079 − 90 000 = **10 451 DH**.

**2.** A seul, B seul, C seul, ou **A + B** (80 000 DH). A + C (110 000) et B + C (150 000) dépassent le budget. On retient A + B : VAN de **24 448 DH**.

**3.** Flux : 7 000 DH. VAN : 7 000 × 2,4869 − 20 000 = **−2 592 DH**. Le projet A ne crée plus de valeur. La meilleure décision devient **B seul** (14 606 DH), puisque B + C reste hors budget.

**4.** 100 451 × 0,82 = 82 370 DH, moins 90 000 = **−7 630 DH**. Le projet C ne résiste pas à une baisse modérée du cours.

**5.** « Je recommande de lancer le retrait en magasin (60 000 DH), dont la VAN est la plus élevée et qui ne dépend ni d'une plateforme ni d'une devise. Les vendeurs recevront une prime sur chaque retrait. La place de marché n'est intéressante qu'avec des modèles exclusifs, pour éviter la cannibalisation. Pour l'export, je propose un test de 10 000 DH vers un seul pays, avec un prix rendu affiché. On arrête si moins de 30 sacs sont vendus en quatre mois ou si plus de 10 % sont refusés. Le reste du budget est conservé. »

</details>
`,
    qcm: [
      { q: "Le chemin de croissance le plus risqué est en général :", choix: ["De nouveaux produits sur un nouveau marché", "Vendre plus souvent aux mêmes clients", "Élargir la gamme pour les clients actuels", "Vendre les produits actuels dans une nouvelle ville"], bonne: 0, explication: "La diversification cumule deux inconnues." },
      { q: "Site : 80 DH de contribution et 5 000 DH fixes. Place de marché : 60 DH et 1 000 DH fixes. Le volume d'indifférence est de :", choix: ["100 ventes", "250 ventes", "200 ventes", "40 ventes"], bonne: 2, explication: "4 000 divisé par 20." },
      { q: "La cannibalisation désigne :", choix: ["Des ventes prises à un concurrent", "Des produits retournés par les clients", "Une hausse de la commission", "Des ventes du nouveau canal prises à un canal existant de l'entreprise"], bonne: 3, explication: "Ces ventes ne sont pas un gain supplémentaire." },
      { q: "100 ventes à 50 DH, 1 000 DH de coûts fixes, 20 ventes prises au site qui rapportait 70 DH. L'apport réel est de :", choix: ["4 000 DH", "5 000 DH", "2 600 DH", "3 000 DH"], bonne: 2, explication: "5 000 moins 1 000 moins 1 400." },
      { q: "Le principal danger d'une forte dépendance à une plateforme est :", choix: ["Un trop grand choix de transporteurs", "Une hausse de commission ou une suspension de compte", "Une baisse automatique de la TVA", "La perte du registre de commerce"], bonne: 1, explication: "L'entreprise ne maîtrise ni les règles ni la relation client." },
      { q: "Pour que les vendeurs soutiennent le retrait en magasin, il faut surtout :", choix: ["Leur attribuer une partie de la vente en ligne", "Supprimer leur prime", "Cacher le stock du site", "Augmenter les prix en magasin"], bonne: 0, explication: "Sinon ils voient le site comme un concurrent." },
      { q: "Valeur 400 DH, transport 100 DH, droit de douane 10 %, TVA 20 %. Le prix rendu est de :", choix: ["650 DH", "600 DH", "660 DH", "550 DH"], bonne: 2, explication: "500 fois 1,10 fois 1,20." },
      { q: "Avec l'Incoterm DDP, les droits et taxes d'importation sont payés par :", choix: ["Le vendeur", "L'acheteur", "Le transporteur sur ses propres fonds", "La banque"], bonne: 0, explication: "DDP signifie que le vendeur livre droits acquittés." },
      { q: "Un article vendu 50 EUR coûte 450 DH. À 10 DH pour 1 EUR, la marge est de :", choix: ["500 DH", "400 DH", "45 DH", "50 DH"], bonne: 3, explication: "500 DH de recette moins 450 DH." },
      { q: "Une vente à terme de devises permet de :", choix: ["Supprimer les droits de douane", "Fixer aujourd'hui le cours d'un encaissement futur", "Obtenir toujours le meilleur cours possible", "Éviter le rapatriement des devises"], bonne: 1, explication: "On renonce à un gain possible pour éviter une perte." },
      { q: "Au Maroc, une exportation de marchandises est en principe :", choix: ["Soumise à la TVA de 20 %", "Exonérée de TVA avec droit à déduction", "Exonérée sans droit à déduction", "Interdite aux boutiques en ligne"], bonne: 1, explication: "L'exportateur récupère la TVA payée sur ses achats." },
      { q: "Avec un budget limité, on choisit :", choix: ["Le projet dont l'investissement est le plus élevé", "Tous les projets dont la VAN est positive", "Le projet le plus rapide à annoncer", "La combinaison de projets de VAN totale maximale dans le budget"], bonne: 3, explication: "Les projets se comparent par combinaison, sans dépasser le budget." },
    ],
  },
};

export default chapitres;
