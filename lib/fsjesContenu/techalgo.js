// Technologies algorithmiques et logistiques (S6) — compléments par chapitre : description SEO, résumé, exercices 2 à 6, QCM.
const md = String.raw;

const chapitres = {
  1: {
    titre: "Algorithmes et décisions logistiques : trier, chercher, calculer",
    description: "Algorithmes en logistique (S6) : pseudo-code, tri par sélection, recherche dichotomique, complexité, heuristique et borne inférieure, avec exercices corrigés.",
    resume: "\n## L'essentiel — Algorithmes et décisions logistiques\n\n- **Algorithme** : suite finie d'instructions précises qui transforme des entrées en un résultat.\n- Cinq briques : **variable, affectation, condition, boucle, fonction**.\n- `stock ← stock − 5` remplace l'ancienne valeur : ce n'est pas une équation.\n- Réapprovisionnement : on compare la **position** (stock + en cours) au seuil, jamais le stock seul.\n- **Tri par sélection** : n(n − 1)/2 comparaisons ; tri fusion : environ n × log₂ n.\n- **Dichotomie** : liste triée obligatoire ; partie entière de log₂ n, plus 1, lectures au maximum (16 pour 50 000 références).\n- **Complexité** : croissance du nombre d'opérations ; 2ⁿ et n! deviennent vite impossibles.\n- **Méthode exacte** : optimum garanti ; **heuristique** : bonne solution rapide, sans garantie.\n- **Écart** = (solution − borne inférieure) / borne inférieure : il majore la distance à l'optimum.\n- Toujours tester sur un petit cas fait à la main et sur les **cas limites**.\n",
    exercices: "\n### Exercice 2 — Trier des commandes à la main\n\nSix commandes d'un dépôt de Berrechid ont des temps de préparation de 34, 12, 50, 8, 27 et 19 minutes.\n\n1. Déroulez le tri par sélection dans l'ordre croissant.\n2. Combien de comparaisons et combien d'échanges faites-vous ?\n3. Combien de comparaisons pour 60 commandes ? Par combien le travail est-il multiplié ?\n\n<details><summary>Voir le corrigé</summary>\n\n**1.** Étape par étape :\n\n| Étape | Liste | Action |\n|---|---|---|\n| Départ | 34, 12, 50, 8, 27, 19 | |\n| 1 | 8, 12, 50, 34, 27, 19 | 8 échangé avec 34 |\n| 2 | 8, 12, 50, 34, 27, 19 | 12 déjà en place |\n| 3 | 8, 12, 19, 34, 27, 50 | 19 échangé avec 50 |\n| 4 | 8, 12, 19, 27, 34, 50 | 27 échangé avec 34 |\n| 5 | 8, 12, 19, 27, 34, 50 | 34 déjà en place |\n\n**2.** Comparaisons : 6 × 5 / 2 = **15**. Échanges : **3**.\n\n**3.** 60 × 59 / 2 = **1 770** comparaisons, soit 118 fois plus pour dix fois plus de commandes. C'est la marque d'un algorithme en n² : multiplier la taille par 10 multiplie le travail par environ 100.\n\n</details>\n\n### Exercice 3 — Retrouver une référence par dichotomie\n\nUn système d'entrepôt contient 15 références triées : 1012, 1025, 1040, 1077, 1093, 1110, 1128, 1156, 1171, 1189, 1204, 1230, 1255, 1267, 1290. Le milieu est arrondi vers le bas.\n\n1. Cherchez la référence 1204.\n2. Cherchez la référence 1100. Que conclut l'algorithme ?\n3. Combien d'étapes au maximum pour ce catalogue ? Et pour un million de références ?\n\n<details><summary>Voir le corrigé</summary>\n\n**1.** Rangs 1 à 15, milieu 8 : 1156, trop petit. Rangs 9 à 15, milieu 12 : 1230, trop grand. Rangs 9 à 11, milieu 10 : 1189, trop petit. Rang 11 : **1204, trouvé** en 4 étapes.\n\n**2.** Milieu 8 : 1156, trop grand. Rangs 1 à 7, milieu 4 : 1077, trop petit. Rangs 5 à 7, milieu 6 : 1110, trop grand. Rang 5 : 1093, trop petit. L'intervalle devient vide : la référence **n'existe pas**. Il a fallu 4 étapes, alors qu'une lecture complète en aurait demandé 15.\n\n**3.** log₂ 15 = 3,9 : partie entière 3, plus 1, soit **4 étapes**. Pour un million, log₂ = 19,9 : **20 étapes**.\n\n</details>\n\n### Exercice 4 — Le poids taxable d'un colis\n\nUn transporteur de Tanger facture le plus grand des deux poids : le poids réel, ou le poids volumétrique (longueur × largeur × hauteur en cm, divisé par 5 000). Le tarif est de 25 DH jusqu'à 5 kg, puis 4 DH par kilogramme supplémentaire, tout kilogramme commencé étant dû.\n\n1. Écrivez la fonction en pseudo-code.\n2. Appliquez-la à trois colis : A (3 kg, 30 × 20 × 20), B (4 kg, 60 × 40 × 30), C (12 kg, 40 × 30 × 25).\n3. Pour quel colis le changement d'emballage est-il utile ?\n\n<details><summary>Voir le corrigé</summary>\n\n**1.**\n\n```\nFONCTION prix(poids, L, l, h)\n    volumétrique ← L × l × h / 5000\n    taxable ← maximum(poids, volumétrique)\n    SI taxable ≤ 5 ALORS\n        RETOURNER 25\n    SINON\n        RETOURNER 25 + 4 × arrondi_supérieur(taxable − 5)\n    FIN SI\nFIN FONCTION\n```\n\n**2.**\n\n| Colis | Réel (kg) | Volumétrique (kg) | Taxable (kg) | Prix (DH) |\n|---|---|---|---|---|\n| A | 3 | 12 000 / 5 000 = 2,4 | 3 | **25** |\n| B | 4 | 72 000 / 5 000 = 14,4 | 14,4 | 25 + 4 × 10 = **65** |\n| C | 12 | 30 000 / 5 000 = 6 | 12 | 25 + 4 × 7 = **53** |\n\n**3.** Le colis **B** : il pèse 4 kg mais il est facturé pour 14,4 kg. Le ramener à 25 000 cm³ (par exemple 50 × 25 × 20) donne un poids volumétrique de 5 kg et un prix de 25 DH, soit 40 DH d'économie par envoi. Pour C, réduire le volume ne change rien, car le poids réel l'emporte.\n\n</details>\n\n### Exercice 5 — Choisir un algorithme selon la taille du problème\n\nUn prestataire de Mohammedia compare trois méthodes pour planifier $n$ livraisons, sur un ordinateur qui fait un milliard d'opérations par seconde : la méthode X en $n^2$, la méthode Y en $2^n$ et la méthode Z qui teste les $n!$ ordres. X est une heuristique ; Y et Z sont exactes.\n\n1. Calculez le nombre d'opérations pour $n = 15$ ($15! = 1{,}3077 \\times 10^{12}$).\n2. Même question en temps pour $n = 40$ avec X et Y.\n3. Le prestataire a 12 livraisons un jour creux et 40 un jour de pointe. Que recommandez-vous ?\n\n<details><summary>Voir le corrigé</summary>\n\n**1.** X : 15² = **225**. Y : 2¹⁵ = **32 768**. Z : 1,3077 × 10¹², soit 1 308 secondes, environ **22 minutes**.\n\n**2.** X : 1 600 opérations, instantané. Y : 2⁴⁰ = 1,0995 × 10¹² opérations, soit 1 100 secondes, environ **18 minutes**.\n\n**3.** À 12 livraisons, Y demande 4 096 opérations : la méthode exacte est immédiate, autant l'utiliser. À 40, Y reste possible la nuit (18 minutes), mais pas si un client appelle à 9 h pour modifier sa commande. On garde X pour les recalculs de la journée, et on mesure son écart à la solution de Y calculée la nuit. À 50 livraisons, Y prendrait 13 jours : seule l'heuristique reste possible.\n\n</details>\n\n### Exercice 6 — Sujet d'examen : la règle de réapprovisionnement défectueuse\n\nUne chaîne d'épiceries de Rabat utilise la règle : « SI stock < seuil ALORS commander un lot ». Le prix d'une rupture est estimé à 6 DH par unité manquante, celui d'un surstock à 1 DH par unité au-dessus de 300. Voici la situation du matin et la demande prévue avant la prochaine livraison, qui arrive **après** cette demande.\n\n| Référence | Stock | En cours (arrive aujourd'hui) | Seuil | Lot | Demande prévue |\n|---|---|---|---|---|---|\n| Lait | 80 | 150 | 100 | 150 | 120 |\n| Farine | 100 | 0 | 100 | 200 | 160 |\n| Riz | 60 | 0 | 90 | 120 | 50 |\n\n1. Appliquez la règle actuelle. Quelles références sont commandées ?\n2. Repérez deux défauts de la règle et corrigez-la.\n3. Appliquez la règle corrigée.\n4. Pour la farine, la rupture prévue est-elle évitée par la correction ? Que faudrait-il changer ?\n5. Calculez le coût de rupture de la farine, puis le coût de surstock du lait avec l'ancienne règle, si la commande de lait arrive avec celle d'aujourd'hui.\n\n<details><summary>Voir le corrigé</summary>\n\n**1.** Lait : 80 < 100, commandé. Farine : 100 < 100 est **faux**, rien. Riz : 60 < 90, commandé.\n\n**2.** Premier défaut : les **commandes en cours** sont ignorées. Second défaut : l'inégalité est **stricte**, donc une référence exactement au seuil est oubliée. Règle corrigée : « SI stock + en cours ≤ seuil ALORS commander un lot ».\n\n**3.** Lait : 230 ≤ 100 est faux, rien. Farine : 100 ≤ 100, commandée. Riz : 60 ≤ 90, commandé.\n\n**4.** Non : la livraison arrive après la demande. Il manquera 160 − 100 = **60 unités**. La correction évite la rupture suivante, pas celle-ci. Il faut relever le **seuil** : il doit couvrir au moins la demande pendant le délai, soit 160 unités, plus un stock de sécurité.\n\n**5.** Rupture de farine : 60 × 6 = **360 DH**. Lait avec l'ancienne règle : 80 + 150 + 150 = 380 unités, soit 80 au-dessus de 300, donc **80 DH** de surstock, sans compter le risque de péremption. L'erreur d'une seule ligne de code coûte ici 440 DH pour deux références et un seul jour.\n\n</details>\n",
    qcm: [
      { q: "Un algorithme est :", choix: ["Une suite finie d'instructions précises qui donne un résultat", "Un ordinateur très rapide", "Une base de données de clients", "Une formule de calcul du stock de sécurité"], bonne: 0, explication: "Il part d'entrées, applique des instructions et se termine toujours." },
      { q: "L'instruction « stock reçoit stock moins 5 » signifie que :", choix: ["L'équation n'a pas de solution", "Le stock est toujours égal à 5", "Le stock est multiplié par 5", "L'ancienne valeur du stock est remplacée par une valeur inférieure de 5"], bonne: 3, explication: "C'est une affectation, pas une égalité mathématique." },
      { q: "La position de stock est égale :", choix: ["Au stock physique moins le seuil", "Au stock physique plus les commandes en cours", "Au lot de commande", "À la demande annuelle"], bonne: 1, explication: "Sans les commandes en cours, le logiciel commande deux fois." },
      { q: "Le tri par sélection de 10 éléments demande :", choix: ["10 comparaisons", "45 comparaisons", "100 comparaisons", "90 comparaisons"], bonne: 1, explication: "10 fois 9 divisé par 2." },
      { q: "La recherche dichotomique exige une liste :", choix: ["De taille paire", "Sans doublon uniquement", "De moins de 1 000 éléments", "Triée"], bonne: 3, explication: "Sur une liste non triée, elle élimine la mauvaise moitié." },
      { q: "Pour 1 000 références triées, la dichotomie demande au plus :", choix: ["10 lectures", "500 lectures", "1 000 lectures", "100 lectures"], bonne: 0, explication: "Le logarithme en base 2 de 1 000 vaut 9,97 : partie entière 9, plus 1." },
      { q: "Un algorithme en n au carré traite 2 fois plus de données. Son travail est multiplié par environ :", choix: ["2", "8", "4", "20"], bonne: 2, explication: "Deux au carré." },
      { q: "Un problème dont la résolution exacte demande 2 puissance n opérations, avec n égal à 50 :", choix: ["Se résout instantanément sur tout ordinateur", "N'a pas de solution", "Se résout par un simple tri", "Oblige en pratique à utiliser une méthode plus fine ou une heuristique"], bonne: 3, explication: "Il faudrait 13 jours à un milliard d'opérations par seconde." },
      { q: "Une heuristique :", choix: ["Garantit toujours la meilleure solution", "Ne donne jamais l'optimum", "Donne vite une bonne solution sans garantir l'optimum", "Est réservée aux petits problèmes"], bonne: 2, explication: "Elle peut tomber sur l'optimum, mais rien ne le prouve." },
      { q: "Une solution coûte 330 DH et la borne inférieure est de 300 DH. L'écart est de :", choix: ["30 %", "10 %", "9,1 %", "3 %"], bonne: 1, explication: "30 divisé par 300 : on rapporte à la borne inférieure." },
      { q: "Si une solution est égale à la borne inférieure, alors :", choix: ["Elle est optimale", "Elle est fausse", "La borne est mal calculée", "Il faut continuer à chercher"], bonne: 0, explication: "Aucune solution ne peut faire mieux que la borne." },
      { q: "La première vérification d'un programme de gestion consiste à :", choix: ["Acheter un serveur plus puissant", "Le lancer directement sur toutes les données réelles", "Comparer son résultat à un petit cas calculé à la main", "Supprimer les cas limites"], bonne: 2, explication: "Un petit cas connu révèle vite une erreur de logique." },
    ],
  },
  2: {
    titre: "Remplir les camions : les algorithmes de bin packing",
    description: "Bin packing en logistique : borne inférieure, Next Fit, First Fit, Best Fit, First Fit Decreasing, poids et volume, palettisation, avec exercices corrigés.",
    resume: md`
## L'essentiel — Le remplissage des camions

- **Bin packing** : tout ranger dans le **moins** de contenants identiques possible.
- **Borne inférieure** = total des tailles / capacité, arrondi à l'entier **supérieur**.
- **Next Fit** : seul le dernier camion ouvert est essayé ; rapide mais gaspilleur.
- **First Fit** : le premier camion où l'objet entre. **Best Fit** : celui où il reste le moins de place.
- **First Fit Decreasing** : trier du plus grand au plus petit, puis First Fit ; la meilleure règle simple.
- Solution = borne ⇒ **optimale** ; solution > borne ⇒ on ne peut pas conclure.
- FFD ne dépasse pas environ 11/9 de l'optimum dans le pire des cas.
- Deux limites : **poids** et **volume** ; on garde la plus grande des deux bornes.
- Produit moins dense que le camion (charge utile / volume utile) : il sature en **volume**.
- **Palette** : cartons par couche × couches, limité par la hauteur et par le poids ; tester les deux orientations.
- **Taux de remplissage** = charge transportée / capacité totale utilisée.
`,
    exercices: md`
### Exercice 2 — Trois règles sur sept colis

Un livreur de Salé range sept colis de 5, 7, 3, 6, 2, 5 et 4 kg dans des sacs de 10 kg, dans cet ordre.

1. Calculez la borne inférieure.
2. Appliquez Next Fit, First Fit, Best Fit et FFD.
3. Que remarquez-vous ? Le tri est-il toujours utile ?

<details><summary>Voir le corrigé</summary>

**1.** Total : 32 kg ; 32 / 10 = 3,2, donc **4 sacs**.

**2.**

| Règle | Sacs | Nombre |
|---|---|---|
| Next Fit | 5 / 7 + 3 / 6 + 2 / 5 + 4 | 4 |
| First Fit | 5 + 3 + 2 / 7 / 6 + 4 / 5 | 4 |
| Best Fit | 5 + 5 / 7 + 3 / 6 + 2 / 4 | 4 |
| FFD | 7 + 3 / 6 + 4 / 5 + 5 / 2 | 4 |

**3.** Les quatre règles atteignent la borne : toutes sont optimales. Le tri n'apporte rien sur le **nombre** de sacs. FFD garde pourtant un avantage : trois sacs sont pleins et le quatrième ne contient que 2 kg, donc 8 kg restent disponibles pour un colis de dernière minute.

</details>

### Exercice 3 — Poids ou volume ?

Une entreprise de Kénitra expédie des produits dans des camions de 12 tonnes et 50 m³. Trois familles partent demain :

| Famille | Poids (t) | Volume (m³) |
|---|---|---|
| Conserves | 20 | 25 |
| Papier hygiénique | 5 | 70 |
| Détergents | 9 | 15 |

1. Calculez la densité limite du camion et classez les familles.
2. Combien de camions faut-il si chaque famille voyage séparément ?
3. Combien au minimum si l'on mélange les familles ? Commentez.

<details><summary>Voir le corrigé</summary>

**1.** Densité limite : 12 / 50 = 0,24 t/m³. Conserves : 0,80 ; détergents : 0,60 : elles saturent en **poids**. Papier : 0,071 : il sature en **volume**.

**2.** Conserves : max(20/12 ; 25/50) = 1,67, donc 2 camions. Papier : max(5/12 ; 70/50) = 1,4, donc 2. Détergents : max(0,75 ; 0,3), donc 1. Total : **5 camions**.

**3.** Poids total : 34 t, soit 2,83, donc 3. Volume total : 110 m³, soit 2,2, donc 3. Borne : **3 camions**. Le mélange de produits lourds et légers économise jusqu'à deux camions. Il faut toutefois respecter les incompatibilités : les détergents doivent rester séparés des conserves alimentaires.

</details>

### Exercice 4 — Un plan de palettisation

Une conserverie de Safi met des boîtes dans des cartons de 30 × 20 cm au sol, 20 cm de haut, pesant 11 kg. Palette 120 × 80 cm, épaisseur 15 cm, hauteur totale maximale 160 cm, charge maximale 1 000 kg.

1. Combien de cartons par couche ? Testez les deux orientations.
2. Combien de couches ?
3. Quelle contrainte limite la palette ? Combien de cartons au total ?
4. Combien de palettes pour 5 000 cartons ?

<details><summary>Voir le corrigé</summary>

**1.** 30 cm dans la longueur : 120/30 = 4 et 80/20 = 4, soit 16. 20 cm dans la longueur : 120/20 = 6 et 80/30 = 2,67, donc 2, soit 12. On retient **16 cartons**, qui couvrent 16 × 600 = 9 600 cm², toute la surface.

**2.** (160 − 15) / 20 = 7,25, donc **7 couches**.

**3.** Géométrie : 16 × 7 = 112 cartons. Poids : 1 000 / 11 = 90,9, donc 90 cartons. C'est le **poids** qui limite. En couches complètes : 90 / 16 = 5,6, donc 5 couches, soit **80 cartons** et 880 kg. Une palette à couche incomplète (90 cartons) est possible mais moins stable.

**4.** 5 000 / 80 = 62,5, donc **63 palettes**.

</details>

### Exercice 5 — Best Fit contre First Fit

Un atelier de Tétouan découpe des barres de 6 mètres. Les longueurs demandées arrivent dans cet ordre (en mètres) : 3,5 ; 4 ; 2 ; 2,5 ; 1,5 ; 4,5.

1. En quoi est-ce un problème de bin packing ?
2. Appliquez First Fit et Best Fit.
3. Calculez la borne et la chute (longueur perdue) de chaque solution.

<details><summary>Voir le corrigé</summary>

**1.** Les « camions » sont les barres de 6 m, les « lots » sont les longueurs à découper. On cherche le minimum de barres.

**2.** First Fit : 3,5 ouvre la barre 1 ; 4 ouvre la barre 2 ; 2 va dans la barre 1 (5,5) ; 2,5 n'entre ni en 1 ni en 2 : barre 3 ; 1,5 entre dans la barre 2 (5,5) ; 4,5 ouvre la barre 4. Total : **4 barres**.

Best Fit : 3,5 en barre 1 ; 4 en barre 2 ; 2 va dans la barre 2, où il ne reste rien (6), plutôt que dans la barre 1 ; 2,5 va dans la barre 1 (6) ; 1,5 ouvre la barre 3 ; 4,5 va dans la barre 3 (6). Total : **3 barres**.

**3.** Total demandé : 18 m, borne : 3 barres. Best Fit est **optimal**, sans aucune chute. First Fit perd 24 − 18 = **6 m**, une barre entière. Best Fit n'est pas toujours meilleur, mais il réussit bien quand des combinaisons exactes existent.

</details>

### Exercice 6 — Sujet d'examen : quand le tri ne suffit pas

Un transporteur d'Agadir charge dix lots de 9, 14, 6, 11, 18, 7, 5, 12, 10 et 8 tonnes, dans des camions de 25 tonnes loués 2 500 DH par jour.

1. Calculez la borne inférieure.
2. Appliquez First Fit Decreasing. Quel est l'écart à la borne ?
3. Cherchez une solution à 4 camions.
4. Que répondez-vous à un collègue qui affirme : « FFD est la meilleure méthode, donc il faut 5 camions » ?
5. Le logiciel qui cherche la solution exacte coûte 60 000 DH par an. L'entreprise gagne un camion un jour sur dix, sur 300 jours. Est-il rentable ?

<details><summary>Voir le corrigé</summary>

**1.** Total : 100 tonnes ; 100 / 25 = **4 camions**, exactement pleins.

**2.** Lots triés : 18, 14, 12, 11, 10, 9, 8, 7, 6, 5.

| Camion | Contenu (t) | Charge |
|---|---|---|
| 1 | 18 + 7 | 25 |
| 2 | 14 + 11 | 25 |
| 3 | 12 + 10 | 22 |
| 4 | 9 + 8 + 6 | 23 |
| 5 | 5 | 5 |

**5 camions** ; écart : (5 − 4) / 4 = **25 %**.

**3.** Il faut quatre camions pleins : 18 + 7 ; 14 + 11 ; **12 + 8 + 5** ; **10 + 9 + 6**. Chaque camion porte 25 tonnes. La solution est optimale.

**4.** FFD est une **heuristique** : elle ne garantit rien. Tant que la solution dépasse la borne, il faut chercher une amélioration. Ici, le camion 5 presque vide était le signal : on essaie de répartir ses 5 tonnes en modifiant les camions 3 et 4.

**5.** Gain : 300 / 10 = 30 camions par an, soit 30 × 2 500 = **75 000 DH**. Coût : 60 000 DH. Le logiciel est rentable, avec un gain net de **15 000 DH**, mais la marge est faible. Il faut vérifier la fréquence d'un jour sur dix sur l'historique avant de signer.

</details>
`,
    qcm: [
      { q: "Le bin packing cherche à :", choix: ["Maximiser la valeur d'un seul contenant", "Trouver la tournée la plus courte", "Calculer le stock de sécurité", "Minimiser le nombre de contenants utilisés"], bonne: 3, explication: "Tous les objets doivent être rangés ; on compte les contenants." },
      { q: "Des lots de 47 tonnes au total et des camions de 10 tonnes donnent une borne inférieure de :", choix: ["4 camions", "5 camions", "4,7 camions", "6 camions"], bonne: 1, explication: "4,7 arrondi à l'entier supérieur." },
      { q: "La règle qui n'essaie que le dernier camion ouvert est :", choix: ["First Fit", "Next Fit", "Best Fit", "First Fit Decreasing"], bonne: 1, explication: "Elle ne revient jamais sur les camions déjà fermés." },
      { q: "First Fit Decreasing commence par :", choix: ["Trier les objets du plus petit au plus grand", "Placer les objets au hasard", "Ouvrir tous les camions en même temps", "Trier les objets du plus grand au plus petit"], bonne: 3, explication: "Les petits objets comblent ensuite les vides." },
      { q: "Best Fit place l'objet dans le contenant :", choix: ["Où il restera le moins de place après chargement", "Où il restera le plus de place", "Ouvert en premier, même plein", "Le plus proche du quai"], bonne: 0, explication: "Il cherche l'ajustement le plus serré." },
      { q: "FFD donne 5 camions et la borne inférieure est de 4. On peut affirmer que :", choix: ["L'optimum est de 5 camions", "L'optimum est de 4 camions", "L'optimum est de 4 ou de 5 camions", "La borne est fausse"], bonne: 2, explication: "FFD ne garantit pas l'optimum et la borne n'est pas toujours atteinte." },
      { q: "Trois lots de 6 tonnes et des camions de 10 tonnes demandent :", choix: ["2 camions", "1 camion", "4 camions", "3 camions"], bonne: 3, explication: "La borne vaut 2, mais deux lots de 6 tonnes ne tiennent pas ensemble." },
      { q: "Un camion de 24 tonnes et 80 m³ transporte un produit de 0,10 tonne par m³. La contrainte qui limite est :", choix: ["Le poids", "Les deux à égalité", "Le volume", "Aucune"], bonne: 2, explication: "La densité limite du camion est de 0,30 tonne par m³." },
      { q: "Un camion de 80 m³ rempli d'un produit de 0,10 tonne par m³ transporte :", choix: ["24 tonnes", "8 tonnes", "80 tonnes", "0,8 tonne"], bonne: 1, explication: "80 multiplié par 0,10." },
      { q: "Une palette de 120 sur 80 cm reçoit des cartons de 40 sur 40 cm. Une couche contient :", choix: ["6 cartons", "8 cartons", "5 cartons", "9 cartons"], bonne: 0, explication: "3 dans la longueur et 2 dans la largeur." },
      { q: "Trois camions de 20 tonnes transportent 48 tonnes. Le taux de remplissage est de :", choix: ["48 %", "125 %", "80 %", "60 %"], bonne: 2, explication: "48 divisé par 60." },
      { q: "Dans un camion qui livre plusieurs clients, les colis du dernier client livré se chargent :", choix: ["En premier, au fond du camion", "En dernier, près des portes", "Au hasard", "Toujours sur le dessus"], bonne: 0, explication: "Le dernier chargé est le premier déchargé." },
    ],
  },
  3: {
    titre: "Ordonnancer les opérations : SPT, EDD et règle de Johnson",
    description: "Ordonnancement en logistique : règles SPT, EDD et LPT, algorithme de Johnson, diagramme de Gantt, retard et durée totale, avec exercices corrigés.",
    resume: md`
## L'essentiel — L'ordonnancement des opérations

- **Ordonnancer** : fixer l'ordre et les dates de passage des tâches sur une ressource.
- **Temps de séjour moyen** = moyenne des dates de fin ; **retard** = max(0 ; fin − échéance).
- **SPT (TOM)** : la plus courte d'abord ; minimise le temps de séjour moyen sur un poste.
- **EDD (Jackson)** : l'échéance la plus proche d'abord ; minimise le **retard maximal**.
- **SPT pondérée** : classer par durée / poids croissant quand les tâches n'ont pas la même importance.
- **Johnson** : deux postes successifs ; plus petite durée sur le poste 1 ⇒ au début, sur le poste 2 ⇒ à la fin.
- Johnson minimise la **durée totale** ; le second poste commence au maximum de (fin du poste 1, fin de la tâche précédente).
- **LPT** : équipes en parallèle ; la plus longue d'abord, à l'équipe la moins chargée.
- Borne pour des équipes parallèles : somme des durées / nombre d'équipes.
- Aucune règle ne gagne partout : on choisit le **critère** avant la règle.
`,
    exercices: md`
### Exercice 2 — Quatre camions, un quai

Au quai d'un entrepôt de Berrechid, quatre camions attendent à 8 h.

| Camion | P | Q | R | S |
|---|---|---|---|---|
| Durée (min) | 35 | 15 | 45 | 25 |
| Échéance (min) | 60 | 95 | 100 | 50 |

1. Donnez l'ordre FIFO, SPT et EDD.
2. Pour chaque règle, calculez le temps de séjour moyen, le retard moyen et le retard maximal.
3. Quelle règle choisir si chaque minute de retard coûte 15 DH ?

<details><summary>Voir le corrigé</summary>

**1.** FIFO : P-Q-R-S. SPT : Q-S-P-R. EDD : S-P-Q-R.

**2.** Fins et retards :

| Règle | Fins | Retards | Séjour moyen | Retard moyen | Retard maximal |
|---|---|---|---|---|---|
| FIFO | 35, 50, 95, 120 | S : 70 | 75 | 17,5 | 70 |
| SPT | 15, 40, 75, 120 | P : 15 ; R : 20 | **62,5** | 8,75 | 20 |
| EDD | 25, 60, 75, 120 | R : 20 | 70 | **5** | **20** |

**3.** Retard total : FIFO 70 min (1 050 DH), SPT 35 min (525 DH), EDD 20 min (**300 DH**). On choisit **EDD**.

</details>

### Exercice 3 — Des commandes d'importance inégale

Une plateforme pharmaceutique de Marrakech prépare quatre commandes sur un seul poste. Le poids mesure l'importance du client.

| Commande | U1 | U2 | U3 | U4 |
|---|---|---|---|---|
| Durée (min) | 30 | 20 | 45 | 10 |
| Poids | 3 | 1 | 5 | 2 |

1. Calculez la somme pondérée des dates de fin dans l'ordre U1-U2-U3-U4.
2. Même calcul avec la règle SPT simple.
3. Appliquez la règle SPT pondérée et comparez.

<details><summary>Voir le corrigé</summary>

**1.** Fins : 30, 50, 95, 105. Somme : 3 × 30 + 1 × 50 + 5 × 95 + 2 × 105 = 90 + 50 + 475 + 210 = **825**.

**2.** Ordre U4-U2-U1-U3, fins : 10, 30, 60, 105. Somme : 20 + 30 + 180 + 525 = **755**.

**3.** Rapports durée / poids : U1 = 10 ; U2 = 20 ; U3 = 9 ; U4 = 5. Ordre : **U4-U3-U1-U2**, fins : 10, 55, 85, 105. Somme : 20 + 275 + 255 + 105 = **655**. C'est 21 % de moins que l'ordre initial. U3 est la tâche la plus longue, mais son client pèse assez pour passer deuxième.

</details>

### Exercice 4 — Contrôle et étiquetage à l'export

Cinq lots passent au contrôle qualité, puis à l'étiquetage, dans une station de conditionnement du Souss (durées en minutes).

| Lot | L1 | L2 | L3 | L4 | L5 |
|---|---|---|---|---|---|
| Contrôle | 8 | 3 | 10 | 6 | 5 |
| Étiquetage | 5 | 7 | 9 | 2 | 11 |

1. Calculez la durée totale dans l'ordre L1 à L5.
2. Appliquez l'algorithme de Johnson.
3. Calculez une borne inférieure et concluez.

<details><summary>Voir le corrigé</summary>

**1.** Contrôle : fins à 8, 11, 21, 27, 32. Étiquetage : 8 → 13, 13 → 20, 21 → 30, 30 → 32, 32 → 43. Durée totale : **43 min**.

**2.** Minimum 2 (L4, poste 2) : dernier. 3 (L2, poste 1) : premier. 5 (L5, poste 1) : deuxième ; 5 (L1, poste 2) : avant-dernier. L3 au milieu. Ordre : **L2-L5-L3-L1-L4**.

| Lot | Contrôle | Étiquetage |
|---|---|---|
| L2 | 0 → 3 | 3 → 10 |
| L5 | 3 → 8 | 10 → 21 |
| L3 | 8 → 18 | 21 → 30 |
| L1 | 18 → 26 | 30 → 35 |
| L4 | 26 → 32 | 35 → 37 |

Durée totale : **37 min**, soit 6 min gagnées (14 %).

**3.** L'étiquetage dure 34 min en tout et ne peut pas commencer avant la fin du contrôle le plus court, 3 min : borne 34 + 3 = **37 min**. La solution est optimale, comme l'annonce le théorème.

</details>

### Exercice 5 — Répartir les chargements entre trois équipes

Sept chargements de 70, 20, 50, 40, 60, 30 et 30 minutes sont confiés à trois équipes d'un prestataire de Tanger.

1. Calculez la borne inférieure de la durée totale.
2. Appliquez la règle LPT.
3. Trouvez une répartition optimale.
4. Quel est l'écart de LPT ? Est-il acceptable ?

<details><summary>Voir le corrigé</summary>

**1.** Somme : 300 min ; 300 / 3 = **100 min**.

**2.** Ordre : 70, 60, 50, 40, 30, 30, 20. Équipe 1 : 70 ; équipe 2 : 60 ; équipe 3 : 50, puis 40 (90). Ensuite, 30 va à l'équipe 2 (90), 30 à l'équipe 1 (100), et 20 à l'équipe 2 (110). Résultat : 70 + 30 ; 60 + 30 + 20 ; 50 + 40. Durée totale : **110 min**.

**3.** 70 + 30 ; 60 + 40 ; 50 + 30 + 20 : **100 min** chacune, égal à la borne.

**4.** Écart : **10 %**. Pour une affectation improvisée au quai, c'est acceptable. Si chaque minute supplémentaire immobilise trois équipes, dix secondes d'échanges à la main valent l'effort.

</details>

### Exercice 6 — Sujet d'examen : le quai du port de Casablanca

Cinq camions doivent être chargés avant la fermeture de leurs navires. Durées et échéances en minutes, dans l'ordre d'arrivée :

| Camion | T1 | T2 | T3 | T4 | T5 |
|---|---|---|---|---|---|
| Durée | 40 | 25 | 55 | 15 | 35 |
| Échéance | 90 | 45 | 190 | 100 | 80 |

1. Comparez FIFO, SPT et EDD sur le séjour moyen, le retard moyen et le retard maximal.
2. SPT et EDD ont le même retard moyen. Comment les départager ?
3. Le transporteur paie 20 DH par minute de retard, et 200 DH de plus si un camion dépasse 20 minutes de retard. Calculez le coût de chaque règle.
4. L'entreprise peut ouvrir un second quai pour 600 DH. On traite les camions dans l'ordre EDD, chaque camion allant au premier quai libre. Y a-t-il encore des retards ?
5. Que recommandez-vous ?

<details><summary>Voir le corrigé</summary>

**1.**

| Règle | Ordre | Fins | Retards | Séjour moyen | Retard moyen | Retard max |
|---|---|---|---|---|---|---|
| FIFO | T1-T2-T3-T4-T5 | 40, 65, 120, 135, 170 | T2 : 20 ; T4 : 35 ; T5 : 90 | 106 | 29 | 90 |
| SPT | T4-T2-T5-T1-T3 | 15, 40, 75, 115, 170 | T1 : 25 | **83** | 5 | 25 |
| EDD | T2-T5-T1-T4-T3 | 25, 60, 100, 115, 170 | T1 : 10 ; T4 : 15 | 94 | 5 | **15** |

**2.** SPT concentre le retard sur un seul client (25 min) et réduit l'attente moyenne. EDD le partage entre deux clients (10 et 15 min). Si un navire tolère 15 minutes, EDD est préférable ; si tout retard fait manquer le bateau, SPT ne sacrifie qu'un camion.

**3.** FIFO : 145 × 20 = 2 900, plus deux pénalités (T4 et T5 ; T2 est exactement à 20, sans dépasser) = 400, soit **3 300 DH**. SPT : 25 × 20 + 200 = **700 DH**. EDD : 25 × 20 = **500 DH**.

**4.** Quai 1 : T2 (0 → 25), puis T1 (25 → 65). Quai 2 : T5 (0 → 35), T4 (35 → 50), T3 (50 → 105). Toutes les fins respectent les échéances : **aucun retard**, et tout est terminé à 105 minutes au lieu de 170.

**5.** Le second quai coûte 600 DH et fait économiser 500 DH de pénalités : sur ce seul calcul, on garde **un quai avec EDD**. Le second quai devient intéressant si l'on valorise les 65 minutes gagnées ou le risque de manquer un navire. Dans tous les cas, passer de FIFO à EDD économise 2 800 DH sans dépenser un dirham.

</details>
`,
    qcm: [
      { q: "La règle SPT traite d'abord la tâche :", choix: ["La plus longue", "La plus courte", "La plus urgente", "Arrivée la première"], bonne: 1, explication: "SPT signifie temps opératoire le plus court." },
      { q: "Sur un poste unique, la règle EDD minimise :", choix: ["Le temps de séjour moyen", "Le retard maximal", "La durée totale des tâches", "Le nombre de tâches"], bonne: 1, explication: "Elle classe les tâches par échéance croissante." },
      { q: "Trois tâches de 10, 20 et 30 minutes passent dans cet ordre. Le temps de séjour moyen est de :", choix: ["20 minutes", "60 minutes", "30 minutes", "33,3 minutes"], bonne: 3, explication: "Les fins sont 10, 30 et 60 ; leur moyenne est 100 sur 3." },
      { q: "Une tâche finit à 80 pour une échéance de 95. Son retard est de :", choix: ["0", "15", "80", "Moins 15"], bonne: 0, explication: "Une avance ne donne pas de retard négatif." },
      { q: "L'algorithme de Johnson s'applique à :", choix: ["Des équipes parallèles identiques", "Un projet avec des tâches antérieures", "Deux postes successifs, dans le même ordre pour toutes les tâches", "Un seul poste avec des échéances"], bonne: 2, explication: "Il minimise la durée totale d'un atelier en ligne à deux postes." },
      { q: "Dans Johnson, la plus petite durée se trouve sur le second poste. La tâche est placée :", choix: ["Le plus tôt possible", "Au milieu", "Hors du planning", "Le plus tard possible"], bonne: 3, explication: "Elle libère vite le second poste en fin de séquence." },
      { q: "Une tâche finit son prélèvement à 25 et le poste d'emballage se libère à 30. L'emballage commence à :", choix: ["25", "55", "30", "27,5"], bonne: 2, explication: "On prend le plus tard des deux instants." },
      { q: "Pour répartir des tâches entre des équipes identiques, la règle LPT commence par :", choix: ["Les tâches les plus courtes", "Les tâches les plus longues", "Les tâches les plus urgentes", "Les tâches les moins importantes"], bonne: 1, explication: "Les petites tâches servent ensuite à équilibrer." },
      { q: "Des tâches de 240 minutes au total et 4 équipes donnent une borne inférieure de :", choix: ["60 minutes", "240 minutes", "40 minutes", "80 minutes"], bonne: 0, explication: "240 divisé par 4, si aucune tâche ne dépasse 60 minutes." },
      { q: "Avec la règle SPT pondérée, on classe les tâches selon :", choix: ["Le poids seul, en ordre croissant", "La durée multipliée par le poids", "La durée divisée par le poids, en ordre croissant", "L'échéance moins la durée"], bonne: 2, explication: "Une tâche longue mais importante peut passer tôt." },
      { q: "Le principal reproche fait à la règle FIFO est :", choix: ["Elle ignore les durées et les échéances", "Elle est impossible à appliquer", "Elle exige un ordinateur", "Elle paraît injuste aux chauffeurs"], bonne: 0, explication: "Elle ne regarde que l'ordre d'arrivée." },
      { q: "Le changement d'ordre des tâches sur un seul poste modifie :", choix: ["La durée totale, mais pas le temps de séjour moyen", "Les durées des tâches", "Le nombre de tâches", "Le temps de séjour moyen, mais pas la durée totale"], bonne: 3, explication: "Sans temps de changement, la somme des durées reste la même." },
    ],
  },
  4: {
    titre: "L'entrepôt optimisé : emplacements, parcours et préparation",
    description: "Optimiser un entrepôt : affectation des emplacements, parcours en S et du plus grand vide, regroupement des commandes, productivité, avec exercices corrigés.",
    resume: md`
## L'essentiel — L'entrepôt optimisé

- **Temps d'une tournée** = temps fixe + distance / vitesse + lignes × temps par ligne.
- **Productivité** = lignes préparées par heure ; la marche est le premier gisement de gain.
- **Affectation des emplacements** : priorité = visites / nombre d'emplacements occupés, par ordre décroissant.
- Une visite est un **aller-retour** : compter deux fois la distance.
- Autres critères : poids, affinité, incompatibilité, saison, encombrement des allées.
- **Parcours avec retour** : entrer et sortir du même côté ; bon si les articles sont près de l'entrée.
- **Parcours en S** : traverser chaque allée visitée ; bon si les allées contiennent beaucoup d'articles.
- **Plus grand vide** : éviter le plus long intervalle sans article ; bon si les allées en contiennent peu.
- **Regroupement** : économie d'une paire = somme des distances séparées − distance de la paire.
- Le regroupement ajoute un **tri** et un risque d'erreur.
- **Réorganiser** si le coût du déplacement se récupère avant le prochain changement de demande.
`,
    exercices: md`
### Exercice 2 — Le temps d'une tournée

Un préparateur de Salé fait des tournées de 10 lignes : 80 s de temps fixe, 200 m à 1 m/s, 12 s par ligne.

1. Calculez le temps de la tournée et la productivité.
2. Quelle part du temps est consacrée à la marche ?
3. Que devient la productivité si la distance baisse à 140 m ? Si le temps par ligne baisse à 10 s (nouveau scanner) ? Quelle action est la plus efficace ?

<details><summary>Voir le corrigé</summary>

**1.** T = 80 + 200 + 120 = **400 s**. Productivité : 10 × 3 600 / 400 = **90 lignes par heure**.

**2.** 200 / 400 = **50 %**.

**3.** Distance réduite : T = 340 s, soit **105,9 lignes par heure** (+ 17,6 %). Scanner : T = 380 s, soit **94,7 lignes par heure** (+ 5,3 %). Réduire la distance est trois fois plus efficace, et souvent moins cher.

</details>

### Exercice 3 — Trois parcours pour une même liste

Un entrepôt de Meknès a 5 allées de 25 m de long, distantes de 5 m. Départ et retour devant l'allée 1. La liste contient des articles dans l'allée 1 (10 m de l'entrée), l'allée 2 (4 et 22 m), l'allée 4 (25 m, tout au fond) et l'allée 5 (3 m).

1. Calculez la distance de façade.
2. Calculez la distance avec le parcours avec retour, puis en S.
3. Calculez la distance avec la règle du plus grand vide.

<details><summary>Voir le corrigé</summary>

**1.** Aller jusqu'à l'allée 5 et retour : 2 × 4 × 5 = **40 m**.

**2.** Retour : 40 + 2 × (10 + 22 + 25 + 3) = **160 m**. En S : quatre allées visitées, nombre pair, 40 + 4 × 25 = **140 m**.

**3.** Allées 1 et 5 traversées : 50 m. Allée 2 : vides de 4, 18 et 3 m ; on évite 18 m, on parcourt 2 × (25 − 18) = 14 m. Allée 4 : l'article est au fond, accessible par l'allée arrière sans entrer : 0 m. Total : 40 + 50 + 14 + 0 = **104 m**, soit 35 % de moins que le parcours avec retour.

</details>

### Exercice 4 — Former des lots de deux commandes

Quatre commandes demandent séparément 80, 100, 70 et 90 m. Distances des paires : 1-2 : 120 ; 1-3 : 95 ; 1-4 : 130 ; 2-3 : 125 ; 2-4 : 110 ; 3-4 : 115.

1. Calculez l'économie de chaque paire.
2. Appliquez l'algorithme glouton.
3. Comparez avec les autres regroupements possibles.
4. Le tri coûte 25 s par lot, la marche se fait à 1 m/s. Le regroupement reste-t-il intéressant ?

<details><summary>Voir le corrigé</summary>

**1.** 1-2 : 180 − 120 = 60. 1-3 : 150 − 95 = 55. 1-4 : 170 − 130 = 40. 2-3 : 170 − 125 = 45. 2-4 : 190 − 110 = **80**. 3-4 : 160 − 115 = 45.

**2.** On prend 2-4 (80), puis il reste 1-3 (55). Distance : 110 + 95 = **205 m**.

**3.** 1-2 et 3-4 : 235 m. 1-4 et 2-3 : 255 m. Le glouton donne ici le **meilleur** plan. Sans lot : 340 m.

**4.** Gain de marche : 135 s. Coût du tri : 2 × 25 = 50 s. Gain net : **85 s** pour quatre commandes, sans compter les temps fixes économisés (deux départs au lieu de quatre). Le regroupement reste intéressant.

</details>

### Exercice 5 — Réorganiser avant le Ramadan ?

Un grossiste de Fès envisage de rapprocher la farine et les dattes du quai pendant les 40 jours autour du Ramadan. La farine passerait de 50 m à 15 m, avec 90 visites par jour ; les dattes de 60 m à 20 m, avec 70 visites. Deux produits lents reculeraient : 20 visites chacun, l'un de 15 à 50 m, l'autre de 20 à 60 m.

1. Calculez le gain de distance par jour.
2. À 1 m/s et 27 DH de l'heure, quel est le gain sur 40 jours ?
3. Le déplacement coûte 700 DH à l'aller et 700 DH au retour. Que décidez-vous ?

<details><summary>Voir le corrigé</summary>

**1.** Farine : 90 × 2 × 35 = 6 300 m. Dattes : 70 × 2 × 40 = 5 600 m. Pertes : 20 × 2 × 35 = 1 400 m et 20 × 2 × 40 = 1 600 m. Gain net : 11 900 − 3 000 = **8 900 m par jour**.

**2.** 8 900 s = 2,472 h par jour, soit 66,75 DH ; sur 40 jours : **2 670 DH**.

**3.** Coût : 1 400 DH. Gain net : **1 270 DH**. On réorganise. En plus, les délais raccourcissent au moment où l'entrepôt est le plus chargé, ce qui a une valeur que ce calcul ne montre pas.

</details>

### Exercice 6 — Sujet d'examen : diagnostic d'un entrepôt e-commerce à Bouskoura

Un entrepôt prépare 2 400 lignes par jour. Une tournée compte 8 lignes ; temps fixe 60 s, distance 210 m, vitesse 1 m/s, 15 s par ligne. Un préparateur travaille 7 heures effectives et coûte 200 DH par jour. Trois actions sont étudiées :

- **Rangement** : distance réduite de 20 %, coût unique 12 000 DH ;
- **Parcours** : logiciel qui réduit la distance de 25 %, abonnement de 3 000 DH par mois (25 jours) ;
- **Lots** : tournées de 16 lignes, distance portée à 280 m, 40 s de tri par tournée, sans coût.

1. Calculez la productivité actuelle et le nombre de préparateurs.
2. Calculez l'effet de chaque action prise seule.
3. Combinez les lots et le rangement (les 20 % s'appliquent aux 280 m). Combien de préparateurs faut-il ?
4. Quelle recommandation faites-vous ?

<details><summary>Voir le corrigé</summary>

**1.** T = 60 + 210 + 120 = 390 s pour 8 lignes. Productivité : 8 × 3 600 / 390 = **73,8 lignes par heure**, soit 516,9 par jour. Besoin : 2 400 / 516,9 = 4,64, donc **5 préparateurs**.

**2.**

| Action | T (s) | Lignes par heure | Besoin calculé | Préparateurs |
|---|---|---|---|---|
| Rangement | 60 + 168 + 120 = 348 | 82,8 | 4,14 | 5 |
| Parcours | 60 + 157,5 + 120 = 337,5 | 85,3 | 4,02 | 5 |
| Lots | 60 + 280 + 240 + 40 = 620 | 92,9 | 3,69 | **4** |

Prises seules, les deux premières actions n'économisent aucun poste entier : elles réduisent la fatigue et les heures supplémentaires. Les lots font gagner un poste, sans investissement.

**3.** T = 60 + 224 + 240 + 40 = 564 s pour 16 lignes, soit 102,1 lignes par heure et 714,9 par jour. Besoin : 3,36, donc **4 préparateurs**. Le rangement n'économise pas de poste supplémentaire aujourd'hui, mais il donne une réserve : l'équipe de 4 peut absorber 2 860 lignes, soit 19 % de croissance.

**4.** Commencer par les **lots** : 200 DH par jour gagnés sans dépense, soit 5 000 DH par mois. Ajouter le rangement si l'activité croît, car il évitera une embauche. Écarter pour l'instant le logiciel de parcours : 3 000 DH par mois sans poste économisé. Surveiller le taux d'erreur, car le tri des lots est une nouvelle source de confusion ; le préparateur libéré peut contrôler les colis.

</details>
`,
    qcm: [
      { q: "Dans la formule du temps de tournée, la distance est divisée par :", choix: ["Le nombre de lignes", "La vitesse de marche", "Le temps fixe", "Le nombre d'allées"], bonne: 1, explication: "Une distance divisée par une vitesse donne un temps." },
      { q: "Une tournée de 10 lignes dure 300 secondes. La productivité est de :", choix: ["30 lignes par heure", "12 lignes par heure", "300 lignes par heure", "120 lignes par heure"], bonne: 3, explication: "10 fois 3 600 divisé par 300." },
      { q: "Le bon critère pour attribuer les emplacements proches du quai est :", choix: ["Le nombre de visites par emplacement occupé", "Le nombre total de visites seul", "Le prix de vente du produit", "L'ordre alphabétique"], bonne: 0, explication: "Un produit encombrant consomme plusieurs bons emplacements." },
      { q: "X a 100 visites et 4 emplacements ; Y a 60 visites et 1 emplacement. On place d'abord :", choix: ["X", "Les deux à égalité", "Y", "Celui qui coûte le plus cher"], bonne: 2, explication: "Y a 60 visites par emplacement contre 25 pour X." },
      { q: "Un produit rangé à 25 m du quai et visité 40 fois par jour entraîne une marche de :", choix: ["1 000 m", "40 m", "500 m", "2 000 m"], bonne: 3, explication: "Chaque visite est un aller-retour de 50 m." },
      { q: "Le parcours en S consiste à :", choix: ["Entrer et ressortir toujours du même côté", "Visiter toutes les allées, même vides", "Traverser entièrement chaque allée visitée", "Revenir au quai après chaque article"], bonne: 2, explication: "On change de sens d'une allée à la suivante." },
      { q: "La règle du plus grand vide est surtout intéressante quand :", choix: ["Toutes les allées sont pleines d'articles", "Il y a peu d'articles par allée", "L'entrepôt n'a qu'une allée", "Les articles sont très lourds"], bonne: 1, explication: "Elle évite les longs intervalles sans article." },
      { q: "Allée de 20 m, un seul article à 5 m de l'entrée. Avec la règle du plus grand vide, on y parcourt :", choix: ["10 m", "20 m", "30 m", "15 m"], bonne: 0, explication: "On évite le vide de 15 m et l'on fait 2 fois 5 m." },
      { q: "Deux commandes demandent 100 et 80 m séparément, et 130 m ensemble. L'économie est de :", choix: ["30 m", "180 m", "50 m", "130 m"], bonne: 2, explication: "180 moins 130." },
      { q: "Le principal inconvénient du regroupement des commandes est :", choix: ["Le tri supplémentaire et le risque d'erreur", "L'augmentation de la distance totale", "L'impossibilité d'utiliser un chariot", "La baisse du nombre de clients"], bonne: 0, explication: "Les articles de plusieurs commandes sont mélangés pendant la tournée." },
      { q: "Placer côte à côte deux produits souvent commandés ensemble relève du critère :", choix: ["D'incompatibilité", "De saison", "De poids", "D'affinité"], bonne: 3, explication: "Le préparateur les prend au même arrêt." },
      { q: "Une réorganisation coûte 600 DH et rapporte 50 DH par jour. Elle est utile si la demande reste stable au moins :", choix: ["5 jours", "12 jours", "50 jours", "30 jours"], bonne: 1, explication: "600 divisé par 50." },
    ],
  },
  5: {
    titre: "Automatiser l'entrepôt : robots, disponibilité et rentabilité",
    description: "Automatisation d'entrepôt au Maroc : AGV et AMR, nombre de robots, MTBF et MTTR, TRS, délai de récupération et VAN, avec exercices corrigés en DH.",
    resume: md`
## L'essentiel — Automatiser l'entrepôt

- **AGV** : trajet fixe ; **AMR** : se repère seul et contourne les obstacles ; **transtockeur** : palettes en grande hauteur.
- **IoT** : capteurs connectés qui alimentent les algorithmes en données réelles.
- **Cycle** = (distance chargée + distance à vide) / vitesse + manutention.
- **Nombre de robots** = flux de pointe / (3 600 × utilisation / cycle), arrondi à l'entier supérieur.
- Le **cycle combiné** (ranger et sortir au même voyage) augmente la capacité sans achat.
- **Disponibilité** = MTBF / (MTBF + MTTR).
- **Série** : les disponibilités se multiplient. **Redondance** : 1 − (1 − d)².
- **TRS** = disponibilité × performance × qualité.
- **Gain net** = postes économisés − maintenance − énergie et licences.
- Au Maroc, SMIG de 17,92 DH par heure depuis janvier 2026 : l'économie de salaires est plus faible, le **taux d'utilisation** décide.
- Simplifier d'abord, tester sur une zone pilote, former, prévoir un **mode dégradé**.
`,
    exercices: md`
### Exercice 2 — Un transtockeur à Berrechid

Un transtockeur réalise un cycle simple en 90 s et un cycle combiné (une entrée et une sortie) en 135 s. Son taux d'utilisation est de 85 %.

1. Calculez la capacité horaire en cycles simples.
2. Calculez la capacité en cycles combinés, en palettes par heure.
3. Le besoin est de 20 entrées et 20 sorties par heure. Une seule machine suffit-elle ?

<details><summary>Voir le corrigé</summary>

**1.** 3 600 × 0,85 / 90 = **34 palettes par heure**.

**2.** 3 600 × 0,85 / 135 = 22,67 cycles, soit **45,3 palettes par heure**.

**3.** Le besoin total est de 40 mouvements. En cycles simples (34), une machine ne suffit pas. En cycles combinés (45,3), elle **suffit**, à condition que les entrées et les sorties soient présentes en même temps. Il faut donc synchroniser les réceptions et les expéditions.

</details>

### Exercice 3 — La disponibilité d'une chaîne de tri

Une chaîne de messagerie de Casablanca comprend un convoyeur (MTBF 150 h, MTTR 3 h), un lecteur de codes (MTBF 400 h, MTTR 1 h) et un trieur (MTBF 95 h, MTTR 5 h), en série.

1. Calculez la disponibilité de chaque machine et de la chaîne.
2. On hésite entre réduire la réparation du trieur à 2 h et doubler le lecteur de codes. Quelle action est la meilleure ?
3. Combien d'heures d'arrêt par mois de 400 heures avant et après la meilleure action ?

<details><summary>Voir le corrigé</summary>

**1.** Convoyeur : 150/153 = **98,04 %**. Lecteur : 400/401 = **99,75 %**. Trieur : 95/100 = **95,00 %**. Chaîne : 0,9804 × 0,9975 × 0,95 = **92,90 %**.

**2.** Trieur réparé en 2 h : 95/97 = 97,94 % ; chaîne : 0,9804 × 0,9975 × 0,9794 = **95,78 %**. Lecteur doublé : 99,999 % ; chaîne : 0,9804 × 1 × 0,95 = **93,14 %**. Agir sur le trieur, le **maillon faible**, est nettement plus efficace.

**3.** Avant : 7,1 % de 400 h = **28,4 h**. Après : 4,22 % = **16,9 h**. On gagne 11,5 heures par mois, sans acheter de machine.

</details>

### Exercice 4 — Le TRS d'une ligne d'emballage

Une ligne d'emballage de Marrakech est ouverte 450 minutes par jour. Elle s'arrête 54 minutes (pannes et réglages). Sa cadence théorique est de 10 colis par minute. Elle a sorti 3 366 colis, dont 3 299 conformes.

1. Calculez la disponibilité, la performance et la qualité.
2. Calculez le TRS de deux manières.
3. Quelle est la plus grande perte, en nombre de colis ?

<details><summary>Voir le corrigé</summary>

**1.** Disponibilité : 396 / 450 = **88 %**. Performance : 3 366 / (396 × 10) = **85 %**. Qualité : 3 299 / 3 366 = **98 %**.

**2.** Produit : 0,88 × 0,85 × 0,98 = **73,3 %**. Direct : colis conformes / colis possibles = 3 299 / 4 500 = **73,3 %**.

**3.** Arrêts : 54 × 10 = 540 colis. Lenteur : 3 960 − 3 366 = **594 colis**. Défauts : 67 colis. La **vitesse** est la première perte, juste devant les arrêts. Les micro-arrêts, qui ne sont pas notés, se cachent souvent derrière une performance faible.

</details>

### Exercice 5 — Investir ou recruter ?

Un distributeur de Fès étudie un système de tri à 2 400 000 DH, d'une durée de vie de 6 ans. Il économise 9 postes à 66 000 DH par an. Maintenance : 144 000 DH ; énergie et licences : 30 000 DH. Taux d'actualisation : 10 %.

1. Calculez le gain net annuel et le délai de récupération.
2. Calculez la VAN.
3. À partir de combien de postes économisés la VAN devient-elle positive ?

<details><summary>Voir le corrigé</summary>

**1.** 9 × 66 000 = 594 000 ; gain net : 594 000 − 174 000 = **420 000 DH**. Délai : 2 400 000 / 420 000 = **5,7 ans**, presque toute la durée de vie.

**2.** Coefficient : (1 − 1,10⁻⁶) / 0,10 = 4,3553. VAN = 420 000 × 4,3553 − 2 400 000 = **−570 791 DH**. Le projet est rejeté.

**3.** Gain net nécessaire : 2 400 000 / 4,3553 = 551 058 DH. Économie brute : 725 058 DH. Postes : 725 058 / 66 000 = 10,99, donc **11 postes**. Avec 11 postes, la VAN est d'environ 4 100 DH : le projet s'équilibre tout juste. Un passage en deux équipes changerait davantage le résultat qu'une négociation du prix.

</details>

### Exercice 6 — Sujet d'examen : automatiser une plateforme e-commerce à Bouskoura

Une plateforme prépare 6 000 lignes par jour avec 12 préparateurs (coût : 60 000 DH par an chacun). Le taux d'erreur est de 1,5 % des lignes et chaque erreur coûte 40 DH. On travaille 300 jours par an. Un système « marchandise vers l'homme » est proposé pour 3 000 000 DH : il faut 4 préparateurs, le taux d'erreur tombe à 0,3 %, les charges annuelles (maintenance, énergie, licences) sont de 260 000 DH, et la durée de vie est de 7 ans. Taux : 10 % (coefficient d'actualisation : 4,8684).

1. Calculez le coût annuel des erreurs avant et après.
2. Calculez le gain net annuel et le délai de récupération.
3. Calculez la VAN. Que serait-elle sans tenir compte des erreurs ?
4. Le volume baisse de 25 % et le besoin actuel n'est plus que de 9 préparateurs. Recalculez la VAN (4 préparateurs restent nécessaires avec le système).
5. Rédigez une recommandation en cinq lignes.

<details><summary>Voir le corrigé</summary>

**1.** Avant : 6 000 × 1,5 % × 40 × 300 = **1 080 000 DH**. Après : 6 000 × 0,3 % × 40 × 300 = **216 000 DH**. Gain : 864 000 DH.

**2.** Postes : 8 × 60 000 = 480 000 DH. Gain net : 480 000 + 864 000 − 260 000 = **1 084 000 DH**. Délai : 3 000 000 / 1 084 000 = **2,8 ans**.

**3.** VAN = 1 084 000 × 4,8684 − 3 000 000 = **2 277 346 DH**. Sans les erreurs, le gain net ne serait que de 220 000 DH et la VAN de **−1 928 952 DH**. C'est la **qualité**, et non les salaires, qui rentabilise le projet.

**4.** Erreurs évitées : 864 000 × 0,75 = 648 000 DH. Postes : 5 × 60 000 = 300 000 DH. Gain net : 688 000 DH. VAN = 688 000 × 4,8684 − 3 000 000 = **349 459 DH**. Elle reste positive, mais fond de 85 %.

**5.** Le projet est rentable, y compris avec 25 % de volume en moins. Sa valeur repose sur la baisse des erreurs : il faut donc **vérifier** le taux de 0,3 % sur une zone pilote ou chez un autre client du fournisseur, et l'inscrire au contrat. Prévoir la reconversion des huit préparateurs, un mode dégradé et des pièces de rechange. Avant de signer, comparer avec une solution simple : le contrôle des colis par scan pourrait déjà supprimer une partie des erreurs pour un coût bien plus faible.

</details>
`,
    qcm: [
      { q: "Un robot mobile autonome se distingue d'un véhicule à guidage automatique parce qu'il :", choix: ["Suit toujours une ligne au sol", "Ne transporte que des palettes", "Fonctionne sans énergie", "Se repère seul et contourne les obstacles"], bonne: 3, explication: "L'AGV suit un trajet fixe ; l'AMR adapte le sien." },
      { q: "Un cycle comprend 180 m à 1,5 m/s et 60 s de manutention. Sa durée est de :", choix: ["180 s", "120 s", "240 s", "330 s"], bonne: 0, explication: "180 divisé par 1,5 donne 120 s, plus 60 s." },
      { q: "Un robot a un cycle de 240 s et un taux d'utilisation de 80 %. Sa capacité est de :", choix: ["15 cycles par heure", "18,75 cycles par heure", "12 cycles par heure", "19,2 cycles par heure"], bonne: 2, explication: "3 600 fois 0,80 divisé par 240." },
      { q: "On dimensionne un parc de robots sur :", choix: ["Le flux moyen de l'année", "Le flux de la nuit", "Le nombre de références", "Le flux de l'heure de pointe"], bonne: 3, explication: "Sinon, le système bloque quand on en a le plus besoin." },
      { q: "MTBF de 95 heures et MTTR de 5 heures donnent une disponibilité de :", choix: ["90 %", "5 %", "95 %", "100 %"], bonne: 2, explication: "95 divisé par 100." },
      { q: "Deux machines en série, disponibles chacune à 90 %, donnent une chaîne disponible à :", choix: ["90 %", "81 %", "99 %", "180 %"], bonne: 1, explication: "En série, on multiplie." },
      { q: "Deux machines qui se remplacent, disponibles chacune à 90 %, donnent un système disponible à :", choix: ["99 %", "81 %", "90 %", "95 %"], bonne: 0, explication: "1 moins 0,1 au carré." },
      { q: "Disponibilité de 80 %, performance de 90 %, qualité de 100 %. Le TRS est de :", choix: ["90 %", "85 %", "72 %", "170 %"], bonne: 2, explication: "0,80 fois 0,90 fois 1." },
      { q: "Une machine peut être disponible et avoir un mauvais TRS si :", choix: ["Elle tourne lentement ou produit des erreurs", "Elle est neuve", "Son MTTR est nul", "Elle fonctionne la nuit"], bonne: 0, explication: "Le TRS tient compte aussi de la performance et de la qualité." },
      { q: "Investissement de 2 000 000 DH et gain net annuel de 500 000 DH. Le délai de récupération est de :", choix: ["2,5 ans", "5 ans", "10 ans", "4 ans"], bonne: 3, explication: "2 000 000 divisé par 500 000." },
      { q: "Pourquoi un même robot est-il souvent moins vite rentable au Maroc qu'en Europe ?", choix: ["Il y tombe toujours en panne", "Le coût du travail économisé y est plus faible", "Il y est interdit", "L'électricité n'y est pas disponible"], bonne: 1, explication: "Le prix de la machine est proche, mais l'économie de salaires est plus petite." },
      { q: "Avant d'automatiser un processus, il faut d'abord :", choix: ["Supprimer tous les indicateurs", "Le simplifier et corriger ses défauts", "Licencier l'équipe", "Doubler le stock"], bonne: 1, explication: "Automatiser un mauvais processus produit des erreurs plus vite." },
    ],
  },
  6: {
    titre: "Simulation, jumeau numérique et usage responsable",
    description: "Simulation en logistique : Monte-Carlo, nombres pseudo-aléatoires, stock et file de camions simulés, intervalle de confiance, jumeau numérique et loi 09-08.",
    resume: md`
## L'essentiel — Simulation et jumeau numérique

- **Simuler** : imiter un système dans le temps pour tester une décision sans le toucher.
- **Monte-Carlo** : nombres au hasard et répétitions pour représenter l'incertitude.
- Générateur : x suivant = (a × x + c) mod m ; même **graine**, même suite.
- **Transformation inverse** : tranches de nombres proportionnelles aux probabilités (0,20 → 00 à 19).
- **Stock** : disponible = stock + reçu ; servi = min(demande ; disponible) ; le reste est manquant.
- **File** : début = max(arrivée ; libération du quai) ; attente = début − arrivée.
- Comparer les scénarios avec les **mêmes** nombres au hasard.
- **Intervalle de confiance** : moyenne ± t × s / √n ; marge divisée par 2 ⇒ 4 fois plus de répétitions.
- **Jumeau numérique** : modèle relié au système réel par ses données ; à valider avant usage.
- La simulation **compare**, elle n'optimise pas seule.
- **Loi 09-08** : le suivi des livreurs et des préparateurs porte sur des données personnelles ; information et CNDP.
`,
    exercices: md`
### Exercice 2 — Fabriquer des nombres au hasard

Un générateur utilise $a = 9$, $c = 5$, $m = 32$ et la graine $x_0 = 3$.

1. Calculez les cinq valeurs suivantes.
2. Transformez-les en nombres entre 0 et 1.
3. Le délai d'un fournisseur est de 2 jours (probabilité 0,25), 3 jours (0,50) ou 4 jours (0,25). Déduisez cinq délais simulés.
4. Que se passe-t-il si un collègue utilise la même graine ?

<details><summary>Voir le corrigé</summary>

**1.** 9 × 3 + 5 = 32, reste **0**. 9 × 0 + 5 = **5**. 9 × 5 + 5 = 50, reste **18**. 9 × 18 + 5 = 167 = 5 × 32 + 7, reste **7**. 9 × 7 + 5 = 68, reste **4**.

**2.** Division par 32 : 0 ; 0,156 ; 0,563 ; 0,219 ; 0,125.

**3.** Tranches : moins de 0,25 → 2 jours ; de 0,25 à moins de 0,75 → 3 jours ; à partir de 0,75 → 4 jours. Délais : **2, 2, 3, 2, 2** jours. La moyenne simulée est de 2,2 jours, alors que la moyenne théorique est de 3 : cinq tirages ne suffisent pas.

**4.** Il obtient **exactement** la même suite. C'est utile pour vérifier un résultat ou comparer deux politiques dans les mêmes conditions.

</details>

### Exercice 3 — Deux seuils pour une pharmacie de gros

Demande quotidienne d'un produit : 0 (probabilité 0,10), 10 (0,30), 20 (0,40), 30 (0,20). Stock initial : 50. Quand le stock du soir est inférieur ou égal au seuil et qu'aucune commande n'est en route, on commande 60 unités, reçues le matin du deuxième jour suivant. Nombres : 52, 87, 31, 68, 94, 15, 73, 44.

1. Trouvez les huit demandes.
2. Simulez avec un seuil de 30, puis de 20.
3. Coûts : 2 DH par unité en stock le soir, 20 DH par unité manquante, 80 DH par commande. Quel seuil choisir ?

<details><summary>Voir le corrigé</summary>

**1.** Tranches : 00 à 09 → 0 ; 10 à 39 → 10 ; 40 à 79 → 20 ; 80 à 99 → 30. Demandes : 20, 30, 10, 20, 30, 10, 20, 20.

**2.**

| Jour | Demande | Stock du soir (seuil 30) | Stock du soir (seuil 20) |
|---|---|---|---|
| 1 | 20 | 30, commande → jour 3 | 30 |
| 2 | 30 | 0 | 0, commande → jour 4 |
| 3 | 10 | 60 − 10 = 50 | 0, **10 manquants** |
| 4 | 20 | 30, commande → jour 6 | 60 − 20 = 40 |
| 5 | 30 | 0 | 10, commande → jour 7 |
| 6 | 10 | 60 − 10 = 50 | 0 |
| 7 | 20 | 30, commande → jour 9 | 60 − 20 = 40 |
| 8 | 20 | 10 | 20, commande → jour 10 |

Seuil 30 : aucune rupture, somme des stocks 200, 3 commandes. Seuil 20 : 10 manquants, somme 140, 3 commandes.

**3.** Seuil 30 : 400 + 0 + 240 = **640 DH**. Seuil 20 : 280 + 200 + 240 = **720 DH**. On choisit **30**. Pour un médicament, le coût réel d'une rupture dépasse d'ailleurs 20 DH.

</details>

### Exercice 4 — Un ou deux quais ?

Six camions arrivent aux minutes 0, 8, 20, 26, 40 et 50 à un dépôt de Oujda. Leurs déchargements durent 15, 10, 20, 12, 18 et 9 minutes.

1. Simulez la file avec un quai. Calculez l'attente moyenne et l'attente maximale.
2. Simulez avec deux quais (le camion va au premier quai libéré).
3. L'attente coûte 4 DH par minute ; le second quai coûte 250 DH par matinée. Que conseillez-vous ?

<details><summary>Voir le corrigé</summary>

**1.**

| Camion | Arrivée | Début | Fin | Attente |
|---|---|---|---|---|
| 1 | 0 | 0 | 15 | 0 |
| 2 | 8 | 15 | 25 | 7 |
| 3 | 20 | 25 | 45 | 5 |
| 4 | 26 | 45 | 57 | 19 |
| 5 | 40 | 57 | 75 | 17 |
| 6 | 50 | 75 | 84 | 25 |

Attente totale : 73 min ; moyenne : **12,2 min** ; maximum : **25 min**.

**2.** Quai A : camion 1 (0 → 15), camion 3 (20 → 40), camion 6 (50 → 59). Quai B : camion 2 (8 → 18), camion 4 (26 → 38), camion 5 (40 → 58). Attente : **0**.

**3.** Coût de l'attente avec un quai : 73 × 4 = **292 DH**. Second quai : 250 DH. Le second quai est rentable de 42 DH, sur **une** matinée simulée. L'écart est trop mince pour décider : il faut répéter la simulation sur d'autres matinées, ou essayer d'abord des rendez-vous mieux espacés, qui ne coûtent presque rien.

</details>

### Exercice 5 — Comparer deux organisations avec des intervalles

On simule huit journées pour deux organisations d'un entrepôt. Temps moyen de traitement d'une commande, en minutes :

- Organisation A : 18, 22, 15, 20, 25, 17, 19, 24 (moyenne 20 ; écart-type 3,46) ;
- Organisation B : 26, 31, 22, 29, 27, 33, 24, 28 (moyenne 27,5 ; écart-type 3,59).

Pour 8 valeurs et 95 % de confiance, t = 2,365.

1. Calculez les deux intervalles de confiance.
2. Peut-on affirmer que A est plus rapide ?
3. Combien de répétitions pour ramener la marge de A à 1 minute ?

<details><summary>Voir le corrigé</summary>

**1.** A : 2,365 × 3,46 / √8 = 2,90 ; intervalle de **17,1 à 22,9**. B : 2,365 × 3,59 / √8 = 3,00 ; intervalle de **24,5 à 30,5**.

**2.** Oui : les deux intervalles ne se chevauchent pas. L'écart de 7,5 minutes ne s'explique pas par le hasard des tirages. Cela ne vaut que si le modèle a été **validé** sur des données réelles.

**3.** n = (2,365 × 3,46 / 1)² = 66,96, donc **67 répétitions** environ. La marge est divisée par 2,9 et le nombre de répétitions multiplié par plus de 8 : la précision coûte cher.

</details>

### Exercice 6 — Sujet d'examen : l'application de tournées d'un livreur

Une société de livraison de Casablanca lance un logiciel qui fixe l'ordre des tournées, enregistre la position des livreurs toutes les 30 secondes, y compris hors service, et attribue une note de productivité qui détermine la prime. Le modèle a été testé sur une seule journée simulée : 62 colis livrés par livreur, contre 50 aujourd'hui. En réalité, le premier mois donne en moyenne 54 colis, et les accidents augmentent.

1. Relevez deux erreurs dans l'étude de simulation.
2. Analysez le dispositif au regard de la loi 09-08.
3. Le logiciel coûte 8 000 DH par mois pour 10 livreurs. Un colis livré rapporte 6 DH de marge et l'on travaille 25 jours. Calculez le gain mensuel prévu, puis le gain réel.
4. Proposez quatre règles pour un usage responsable.

<details><summary>Voir le corrigé</summary>

**1.** Une seule journée simulée ne permet ni moyenne fiable ni intervalle de confiance. Et le modèle n'a pas été **validé** : on n'a pas vérifié qu'il retrouvait les 50 colis actuels avant de prévoir l'avenir. Il a sans doute oublié les embouteillages, les absences et l'attente chez le client.

**2.** La position et la note d'un livreur identifié sont des **données personnelles**. L'enregistrement hors service n'a pas de lien avec la finalité (organiser les livraisons) : il est **disproportionné**. Les livreurs doivent être informés de l'usage des données, de leur durée de conservation et de leurs droits d'accès et de rectification ; l'entreprise doit accomplir les formalités auprès de la **CNDP**.

**3.** Prévu : 12 colis × 10 livreurs × 25 jours × 6 DH = 18 000 DH, moins 8 000 = **10 000 DH**. Réel : 4 × 10 × 25 × 6 = 6 000 DH, moins 8 000 = **−2 000 DH**, sans compter le coût des accidents. Le projet perd de l'argent.

**4.** Arrêter la géolocalisation en dehors du service. Retirer la vitesse de la note et y ajouter la sécurité et la satisfaction du client. Permettre au livreur de modifier la tournée en donnant un motif, et d'obtenir une explication de sa note. Revoir le modèle avec les temps réels, puis comparer chaque mois la prévision et le résultat avant de l'étendre.

</details>
`,
    qcm: [
      { q: "La simulation est surtout utile quand :", choix: ["Les hypothèses des formules ne correspondent pas à la réalité", "Une formule exacte est disponible et adaptée", "On n'a aucune donnée", "On veut éviter de réfléchir au problème"], bonne: 0, explication: "Elle accepte des situations trop complexes pour une formule." },
      { q: "La simulation de Monte-Carlo repose sur :", choix: ["Une seule valeur moyenne", "Un sondage auprès des clients", "Des nombres au hasard et des répétitions", "Un diagramme de Gantt"], bonne: 2, explication: "Elle représente l'incertitude par des tirages." },
      { q: "Le reste de 38 divisé par 16 est :", choix: ["2", "22", "2,375", "6"], bonne: 3, explication: "38 est égal à 2 fois 16 plus 6." },
      { q: "Une demande a une probabilité de 0,15, première de la liste. On lui attribue les nombres :", choix: ["00 à 15", "01 à 16", "00 à 14", "85 à 99"], bonne: 2, explication: "Il faut exactement 15 nombres sur 100, en commençant par 00." },
      { q: "Repartir de la même graine permet :", choix: ["D'obtenir de meilleurs résultats", "De retrouver la même suite de nombres", "D'éviter toute validation", "De supprimer l'incertitude"], bonne: 1, explication: "Les nombres sont pseudo-aléatoires, donc reproductibles." },
      { q: "Stock disponible de 25 unités et demande de 40. Les unités manquantes sont :", choix: ["15", "25", "40", "65"], bonne: 0, explication: "40 moins 25." },
      { q: "Un camion arrive à 30 et le quai se libère à 42. Son attente est de :", choix: ["42 minutes", "72 minutes", "12 minutes", "0 minute"], bonne: 2, explication: "Le début est à 42 ; 42 moins 30." },
      { q: "Un camion arrive à 50 et le quai est libre depuis 45. Le déchargement commence à :", choix: ["50", "45", "95", "47,5"], bonne: 0, explication: "On prend le plus tard des deux instants." },
      { q: "Pour diviser par deux la marge d'erreur, le nombre de répétitions doit être :", choix: ["Multiplié par 2", "Divisé par 2", "Inchangé", "Multiplié par 4"], bonne: 3, explication: "La marge varie comme l'inverse de la racine carrée du nombre de répétitions." },
      { q: "Un jumeau numérique est :", choix: ["Une copie de sauvegarde des fichiers", "Un modèle mis à jour en continu par les données du système réel", "Un second entrepôt identique", "Un robot de préparation"], bonne: 1, explication: "Ce lien permanent avec le réel le distingue d'une simulation classique." },
      { q: "Valider un modèle de simulation consiste à :", choix: ["Le faire signer par la direction", "Comparer ses résultats à une période réelle connue", "L'exécuter deux fois", "Augmenter le nombre de scénarios"], bonne: 1, explication: "Un modèle qui ne reproduit pas le passé ne peut pas éclairer l'avenir." },
      { q: "La géolocalisation d'un livreur identifié est :", choix: ["Une donnée libre de tout usage", "Une donnée comptable", "Interdite dans tous les cas", "Une donnée personnelle soumise à la loi 09-08"], bonne: 3, explication: "Elle est possible avec une finalité légitime, une information et les formalités auprès de la CNDP." },
    ],
  },
};

export default chapitres;
