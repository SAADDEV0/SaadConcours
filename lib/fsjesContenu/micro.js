// Microéconomie 1 (S1) — compléments par chapitre : description SEO, résumé, exercices 2 à 6, QCM.
// Cours refait le 2026-12-08 à partir de polycopiés, séries de TD et examens de FSJES marocaines ; chapitres 6 et 7 ajoutés.
const md = String.raw;

const chapitres = {
  1: {
    titre: "Introduction : objet, agents et marché",
    description: "Microéconomie S1 : définition, rareté, coût d'opportunité, frontière des possibilités de production, demande et offre de marché, avec 6 exercices corrigés.",
    resume: md`
## L'essentiel — Introduction à la microéconomie

- **Économie** (Malinvaud) : emploi de ressources rares pour satisfaire les besoins des hommes vivant en société.
- **Microéconomie** : choix des unités individuelles (ménage, entreprise) et marchés ; **macroéconomie** : agrégats (PIB, chômage, inflation).
- **Coût d'opportunité** : valeur de la meilleure option sacrifiée (le salaire perdu fait partie du coût des études).
- **FPP** : points sur la frontière efficaces, intérieurs inefficaces, extérieurs inaccessibles ; coût d'opportunité croissant, donc frontière concave.
- Méthode : modèle, rationalité, *ceteris paribus*, raisonnement **à la marge**, analyse positive / normative.
- **Marché** : rencontre d'une offre et d'une demande qui fixe un prix et une quantité.
- **Loi de la demande** : quantité demandée décroissante avec le prix ; offre croissante.
- Demande (ou offre) de marché = **somme horizontale** des quantités individuelles, avec un coude à chaque seuil de prix.
- Prix du bien : **mouvement le long** de la courbe ; autre déterminant (revenu, prix des autres biens, goûts, coûts, climat) : **déplacement** de la courbe.
- Équilibre : $Q_d(P^*) = Q_o(P^*)$ ; au-dessous de $P^*$ pénurie, au-dessus excédent.
`,
    exercices: md`
### Exercice 2 — Coût d'opportunité d'une formation

Youssef, 22 ans, gagne 4 500 DH par mois comme technicien à Kénitra. Il envisage de quitter son emploi pour suivre un master d'un an dont les frais d'inscription et de logement s'élèvent à 18 000 DH. Il recevra une bourse de 6 000 DH.

1. Calculez le coût d'opportunité de l'année de master.
2. Le master lui permettrait de gagner 1 500 DH de plus par mois pendant au moins 10 ans. Le choix est-il rationnel (sans actualisation) ?

<details><summary>Voir le corrigé</summary>

**1)** Salaire sacrifié : $4\,500 \times 12 = 54\,000$ DH. Dépense nette : $18\,000 - 6\,000 = 12\,000$ DH. Coût d'opportunité : $54\,000 + 12\,000 = \mathbf{66\,000}$ DH.

**2)** Gain : $1\,500 \times 12 \times 10 = \mathbf{180\,000}$ DH, bien supérieur à 66 000 DH. Le choix est rationnel : le gain marginal dépasse le coût marginal. (Une analyse plus fine actualiserait les gains futurs, mais l'écart reste très large.)

</details>

### Exercice 3 — Lire une frontière des possibilités de production

Une coopérative de Taliouine produit du safran (en kg) et des amandes (en tonnes) :

| Point | A | B | C | D | E |
|---|--:|--:|--:|--:|--:|
| Safran (kg) | 0 | 20 | 40 | 60 | 80 |
| Amandes (t) | 50 | 48 | 42 | 30 | 0 |

1. Calculez le coût d'opportunité de chaque tranche de 20 kg de safran.
2. La combinaison (40 kg ; 35 t) est-elle efficace ? Et (60 kg ; 40 t) ?
3. Pourquoi la frontière est-elle concave ?

<details><summary>Voir le corrigé</summary>

**1)** A → B : 2 t ; B → C : 6 t ; C → D : 12 t ; D → E : 30 t d'amandes. Le coût d'opportunité est **croissant**.

**2)** (40 ; 35) est **à l'intérieur** (à 40 kg de safran, on pourrait produire 42 t) : réalisable mais **inefficace**. (60 ; 40) est **à l'extérieur** (au maximum 30 t avec 60 kg) : **inaccessible**.

**3)** Les terres et le travail ne sont pas également adaptés aux deux cultures : on sacrifie d'abord les amandiers les moins productifs, puis de plus en plus de bonnes terres. Le coût d'opportunité croît, ce qui donne une frontière bombée vers l'extérieur.

</details>

### Exercice 4 — Demande de marché coudée

Trois catégories d'acheteurs de lait à Meknès : étudiants $q_1 = 20 - 2P$, familles $q_2 = 60 - 6P$, cafés $q_3 = 36 - 3P$ (litres par jour, $P$ en DH/litre).

1. Donnez la demande de marché sur chaque intervalle de prix.
2. Calculez la quantité demandée à 8 DH et à 11 DH.

<details><summary>Voir le corrigé</summary>

**1)** Seuils : étudiants 10 DH, familles 10 DH, cafés 12 DH.
- $10 < P \le 12$ : seuls les cafés, $Q = 36 - 3P$ ;
- $0 \le P \le 10$ : $Q = (20 - 2P) + (60 - 6P) + (36 - 3P) = \mathbf{116 - 11P}$.

**2)** À 8 DH : $Q = 116 - 88 = \mathbf{28}$ litres. À 11 DH : $Q = 36 - 33 = \mathbf{3}$ litres (seuls les cafés achètent).

</details>

### Exercice 5 — Mouvement ou déplacement ?

Pour chaque événement, dites si la demande ou l'offre de sardines au port de Safi se déplace (et dans quel sens), ou s'il s'agit d'un mouvement le long d'une courbe.

1. Le prix du poulet, substitut, augmente.
2. Le prix du gasoil des chalutiers augmente.
3. Le prix de la sardine baisse en pleine saison.
4. Une campagne de l'Office national de sécurité sanitaire vante les bienfaits du poisson.
5. Le repos biologique réduit le nombre de jours de pêche.

<details><summary>Voir le corrigé</summary>

1. Hausse du prix d'un substitut : **demande vers la droite**.
2. Hausse d'un coût de production : **offre vers la gauche**.
3. Variation du prix du bien lui-même : **mouvement le long** des courbes (la quantité demandée augmente).
4. Goûts plus favorables : **demande vers la droite**.
5. Moins de capacités de pêche : **offre vers la gauche**.

</details>

### Exercice 6 — Synthèse : équilibre et choc d'offre (type examen)

Sur le marché des pommes de terre de Casablanca : $Q_d = 900 - 50P$ et $Q_o = 100P - 300$ (tonnes par jour, $P$ en DH/kg).

1. Calculez l'équilibre.
2. Une sécheresse réduit l'offre de 150 tonnes à chaque prix. Nouvelle offre et nouvel équilibre ?
3. Calculez la dépense totale des ménages avant et après. Commentez.

<details><summary>Voir le corrigé</summary>

**1)** $900 - 50P = 100P - 300 \Rightarrow 150P = 1\,200 \Rightarrow P^* = \mathbf{8}$ DH/kg ; $Q^* = 900 - 400 = \mathbf{500}$ t.

**2)** $Q_o' = 100P - 450$. $900 - 50P = 100P - 450 \Rightarrow 150P = 1\,350 \Rightarrow P' = \mathbf{9}$ DH ; $Q' = 900 - 450 = \mathbf{450}$ t.

**3)** Avant : $8 \times 500\,000 = 4\,000\,000$ DH par jour (500 t = 500 000 kg). Après : $9 \times 450\,000 = \mathbf{4\,050\,000}$ DH. La quantité baisse de 10 % mais le prix monte de 12,5 % : la dépense augmente. La demande est ici peu sensible au prix (on le mesurera au chapitre 2 par l'élasticité), ce qui explique pourquoi les mauvaises récoltes peuvent accroître le chiffre d'affaires global des agriculteurs.

</details>
`,
    qcm: [
      { q: "Selon la définition de Malinvaud, l'économie étudie surtout :", choix: ["L'emploi de ressources rares pour satisfaire les besoins", "La gestion des finances de l'État", "La formation des prix en bourse", "Le commerce international"], bonne: 0, explication: "L'économie étudie comment des ressources rares sont employées pour satisfaire les besoins des hommes vivant en société." },
      { q: "La microéconomie étudie principalement :", choix: ["Le PIB et l'inflation", "Les choix des unités individuelles et les marchés", "La balance des paiements", "La politique monétaire de Bank Al-Maghrib"], bonne: 1, explication: "Le PIB, l'inflation et la politique monétaire relèvent de la macroéconomie." },
      { q: "Le coût d'opportunité d'un choix est :", choix: ["La somme de toutes les options sacrifiées", "La valeur de la meilleure option sacrifiée", "Le prix payé en DH", "Le coût moyen de production"], bonne: 1, explication: "On ne retient que la meilleure alternative abandonnée." },
      { q: "Un point situé à l'intérieur de la frontière des possibilités de production est :", choix: ["Inaccessible", "Efficace", "Réalisable mais inefficace", "Impossible à atteindre sans croissance"], bonne: 2, explication: "Il traduit des ressources inemployées : on pourrait produire plus des deux biens." },
      { q: "Une frontière des possibilités de production concave traduit :", choix: ["Un coût d'opportunité constant", "Un coût d'opportunité croissant", "Un coût d'opportunité nul", "Des rendements d'échelle croissants"], bonne: 1, explication: "Chaque unité supplémentaire d'un bien coûte de plus en plus de l'autre bien." },
      { q: "Raisonner ceteris paribus signifie :", choix: ["Raisonner à long terme", "Faire varier une seule variable, les autres restant constantes", "Raisonner sur des moyennes", "Ignorer les prix"], bonne: 1, explication: "C'est la règle « toutes choses égales par ailleurs »." },
      { q: "La demande de marché s'obtient en :", choix: ["Additionnant les prix individuels", "Additionnant les quantités demandées à chaque prix", "Faisant la moyenne des demandes", "Multipliant les demandes"], bonne: 1, explication: "C'est une somme horizontale des quantités." },
      { q: "Une baisse du prix des tomates provoque :", choix: ["Un déplacement de la demande vers la droite", "Un mouvement le long de la courbe de demande", "Un déplacement de l'offre vers la droite", "Une baisse de la demande"], bonne: 1, explication: "Seul le prix du bien lui-même fait glisser le long de la courbe." },
      { q: "La hausse du prix d'un bien complémentaire entraîne :", choix: ["Un déplacement de la demande vers la gauche", "Un déplacement de la demande vers la droite", "Un mouvement le long de la demande", "Un déplacement de l'offre"], bonne: 0, explication: "Les deux biens étant consommés ensemble, le bien étudié est moins demandé." },
      { q: "Une sécheresse dans le Souss affecte le marché des tomates par :", choix: ["Un déplacement de l'offre vers la gauche", "Un déplacement de la demande vers la gauche", "Un déplacement de l'offre vers la droite", "Aucun effet sur les courbes"], bonne: 0, explication: "La production possible baisse à chaque prix : l'offre recule." },
      { q: "Au-dessous du prix d'équilibre, on observe :", choix: ["Un excès d'offre", "Un excès de demande", "Un équilibre", "Une baisse des quantités demandées"], bonne: 1, explication: "La quantité demandée dépasse la quantité offerte : il y a pénurie." },
      { q: "Avec Qd = 1200 - 100P et Qo = 100P - 200, le prix d'équilibre est :", choix: ["5 DH", "6 DH", "7 DH", "8 DH"], bonne: 2, explication: "1200 - 100P = 100P - 200 donne 200P = 1400, soit P = 7 DH." },
      { q: "« Il faut subventionner le gaz butane » relève de :", choix: ["L'analyse positive", "L'analyse normative", "L'analyse marginale", "La comptabilité nationale"], bonne: 1, explication: "C'est un jugement sur ce qui devrait être." },
      { q: "Le raisonnement à la marge consiste à comparer :", choix: ["Le total des gains et le total des coûts", "Le gain et le coût d'une unité supplémentaire", "Le prix et le coût moyen", "Le revenu et l'épargne"], bonne: 1, explication: "On poursuit une action tant que le gain marginal dépasse le coût marginal." },
    ],
  },
  2: {
    titre: "L'équilibre du marché, les élasticités et l'intervention de l'État",
    description: "Équilibre du marché, élasticités point, arc, revenu et croisée, recette totale, surplus, prix plafond, taxe et perte sèche : 6 exercices corrigés.",
    resume: md`
## L'essentiel — Équilibre, élasticités et intervention de l'État

- Équilibre : $Q_d(P^*) = Q_o(P^*)$ ; au-dessous excès de demande, au-dessus excès d'offre ; le prix ramène le marché vers $P^*$.
- Demande vers la droite : $P^*$ et $Q^*$ montent ; offre vers la droite : $P^*$ baisse, $Q^*$ monte.
- Élasticité-prix point : $e_P = \frac{dQ}{dP} \times \frac{P}{Q}$ ; d'arc : $\frac{\Delta Q}{\Delta P} \times \frac{P_A + P_B}{Q_A + Q_B}$.
- $\lvert e_P \rvert < 1$ inélastique, $= 1$ unitaire, $> 1$ élastique ; sur une demande linéaire, l'élasticité varie le long de la droite.
- Recette totale : hausse du prix → recette en hausse si inélastique, en baisse si élastique ; maximale si $\lvert e_P \rvert = 1$.
- Élasticité-revenu : $< 0$ inférieur ; entre 0 et 1 nécessité ; $> 1$ supérieur (luxe).
- Élasticité croisée : $> 0$ substituts ; $< 0$ compléments ; $= 0$ indépendants.
- Surplus du consommateur : aire sous la demande au-dessus du prix ; du producteur : aire au-dessus de l'offre sous le prix.
- Prix plafond sous $P^*$ → pénurie ; prix plancher au-dessus → excédent.
- Taxe $t$ sur les vendeurs : $Q_o(P - t)$ ; part des acheteurs $= \frac{e_O}{e_O + \lvert e_P \rvert}$ ; perte sèche $= \frac{t \times \Delta Q}{2}$.
`,
    exercices: md`
### Exercice 2 — Élasticité point sur une demande linéaire

La demande de billets d'un match du Raja au stade Mohammed V est $Q = 60\,000 - 1\,000P$ ($P$ en DH).

1. Calculez l'élasticité-prix à 20 DH, 30 DH et 40 DH.
2. Quel prix maximise la recette du club ? Quelle recette ?

<details><summary>Voir le corrigé</summary>

**1)** $dQ/dP = -1\,000$.
- $P = 20$ : $Q = 40\,000$, $e_P = -1\,000 \times 20 / 40\,000 = \mathbf{-0{,}5}$ (inélastique) ;
- $P = 30$ : $Q = 30\,000$, $e_P = \mathbf{-1}$ (unitaire) ;
- $P = 40$ : $Q = 20\,000$, $e_P = \mathbf{-2}$ (élastique).

**2)** $RT = 60\,000P - 1\,000P^2$ ; $dRT/dP = 60\,000 - 2\,000P = 0 \Rightarrow P = \mathbf{30}$ DH, $RT = 30 \times 30\,000 = \mathbf{900\,000}$ DH. On retrouve le point où l'élasticité est unitaire.

</details>

### Exercice 3 — Élasticité à partir de pourcentages

1. Pour un prix de 10 DH, la quantité demandée d'un bien est de 100 unités. Si le prix passe à 12 DH, la quantité baisse de 15 %. Calculez l'élasticité-prix.
2. La recette totale augmente-t-elle ?
3. Le revenu des ménages augmente de 5 % et la consommation de viande rouge augmente de 8 %. Nature du bien ?

<details><summary>Voir le corrigé</summary>

**1)** Variation du prix : $+20\,\%$. $e_P = -15 / 20 = \mathbf{-0{,}75}$ : demande inélastique.

**2)** Avant : $10 \times 100 = 1\,000$ DH. Après : $12 \times 85 = \mathbf{1\,020}$ DH. La recette augmente, conformément à une demande inélastique.

**3)** $e_R = 8 / 5 = \mathbf{1{,}6} > 1$ : bien **supérieur** (de luxe) pour ces ménages.

</details>

### Exercice 4 — Élasticité d'arc et élasticité croisée

1. Un vendeur de jus de Marrakech passe de 12 DH à 10 DH le verre : ses ventes passent de 30 à 50 verres par heure. Calculez l'élasticité d'arc.
2. Lorsque le prix du thé passe de 40 à 44 DH le paquet, la demande de café passe de 200 à 212 paquets. Calculez l'élasticité croisée et concluez.

<details><summary>Voir le corrigé</summary>

**1)** $e_{arc} = \frac{50 - 30}{10 - 12} \times \frac{12 + 10}{30 + 50} = -10 \times 0{,}275 = \mathbf{-2{,}75}$ : demande élastique.

**2)** $e_{C/T} = \frac{12 / 200}{4 / 40} = \frac{6\,\%}{10\,\%} = \mathbf{0{,}6} > 0$ : thé et café sont **substituts**.

</details>

### Exercice 5 — Prix plancher et prix plafond

Sur le marché du blé tendre local : $Q_d = 500 - 2P$ et $Q_o = 3P - 100$ (milliers de quintaux, $P$ en DH/quintal).

1. Équilibre ?
2. L'État garantit un prix de 140 DH aux agriculteurs en rachetant les excédents. Quantité rachetée et coût pour l'État ?
3. Si au contraire le prix était plafonné à 100 DH, quelle serait la pénurie ?

<details><summary>Voir le corrigé</summary>

**1)** $500 - 2P = 3P - 100 \Rightarrow P^* = \mathbf{120}$ DH ; $Q^* = \mathbf{260}$ milliers de quintaux.

**2)** À 140 DH : $Q_d = 220$, $Q_o = 320$ ; excédent racheté : **100 000 quintaux** ; coût : $100\,000 \times 140 = \mathbf{14}$ **millions de DH** (hors stockage).

**3)** À 100 DH : $Q_d = 300$, $Q_o = 200$ : **pénurie de 100 000 quintaux**.

</details>

### Exercice 6 — Synthèse : taxe, incidence et perte sèche (type examen)

Marché des boissons gazeuses : $Q_d = 800 - 40P$, $Q_o = 60P - 200$ (milliers de bouteilles, $P$ en DH).

1. Équilibre, élasticités, surplus.
2. Une taxe intérieure de consommation de 2 DH par bouteille est prélevée sur les vendeurs. Nouvel équilibre, incidence, recette, perte sèche.
3. Vérifiez par les surplus.

<details><summary>Voir le corrigé</summary>

**1)** $800 - 40P = 60P - 200 \Rightarrow P^* = \mathbf{10}$ DH ; $Q^* = \mathbf{400}$. $e_P = -40 \times 10 / 400 = \mathbf{-1}$ ; $e_O = 60 \times 10 / 400 = \mathbf{1{,}5}$. Demande nulle à 20 DH, offre nulle à 3,33 DH : $SC = \frac{10 \times 400}{2} = \mathbf{2\,000}$ ; $SP = \frac{(10 - 3{,}33) \times 400}{2} \approx \mathbf{1\,333{,}3}$ (milliers de DH).

**2)** $Q_o' = 60(P - 2) - 200 = 60P - 320$. $800 - 40P = 60P - 320 \Rightarrow P_a = \mathbf{11{,}2}$ DH ; $P_v = \mathbf{9{,}2}$ DH ; $Q = 800 - 448 = \mathbf{352}$. Acheteurs : 1,2 DH (60 %) ; vendeurs : 0,8 DH (40 %), conforme à $\frac{1{,}5}{1{,}5 + 1} = 0{,}6$. Recette : $2 \times 352 = \mathbf{704}$ ; perte sèche : $\frac{2 \times 48}{2} = \mathbf{48}$ (milliers de DH).

**3)** $SC' = \frac{(20 - 11{,}2) \times 352}{2} = 1\,548{,}8$ ; $SP' = \frac{(9{,}2 - 3{,}33) \times 352}{2} \approx 1\,032{,}5$ ; total avec la recette : $1\,548{,}8 + 1\,032{,}5 + 704 = 3\,285{,}3$, contre $3\,333{,}3$ avant : écart **48** ✓.

</details>
`,
    qcm: [
      { q: "À un prix inférieur au prix d'équilibre, on observe :", choix: ["Un excès d'offre", "Un excès de demande", "L'équilibre", "Une baisse de la demande"], bonne: 1, explication: "La quantité demandée dépasse la quantité offerte, ce qui pousse le prix à la hausse." },
      { q: "Une bonne récolte d'agrumes provoque, toutes choses égales par ailleurs :", choix: ["Hausse du prix et de la quantité", "Baisse du prix et hausse de la quantité", "Baisse du prix et de la quantité", "Hausse du prix et baisse de la quantité"], bonne: 1, explication: "L'offre se déplace vers la droite." },
      { q: "Une élasticité-prix de -0,4 signifie que :", choix: ["La demande est élastique", "Une hausse de 1 % du prix réduit la quantité de 0,4 %", "Une hausse de 1 % du prix réduit la quantité de 4 %", "Le bien est inférieur"], bonne: 1, explication: "La demande est inélastique : la quantité varie moins que le prix." },
      { q: "Sur une demande linéaire décroissante, l'élasticité-prix :", choix: ["Est constante", "Varie le long de la droite", "Est toujours unitaire", "Est nulle au milieu"], bonne: 1, explication: "La pente est constante mais le rapport P/Q change." },
      { q: "Si la demande est élastique, une hausse du prix :", choix: ["Augmente la recette totale", "Réduit la recette totale", "Laisse la recette inchangée", "Augmente la quantité"], bonne: 1, explication: "La quantité baisse plus que proportionnellement au prix." },
      { q: "Un bien dont l'élasticité-revenu vaut 1,8 est :", choix: ["Inférieur", "De nécessité", "Supérieur (de luxe)", "De Giffen"], bonne: 2, explication: "La quantité augmente plus vite que le revenu." },
      { q: "Une élasticité croisée négative indique des biens :", choix: ["Substituts", "Compléments", "Indépendants", "Inférieurs"], bonne: 1, explication: "La hausse du prix de l'un réduit la demande de l'autre." },
      { q: "Le surplus du consommateur est l'aire :", choix: ["Sous l'offre et au-dessus du prix", "Sous la demande et au-dessus du prix", "Entre les deux courbes à droite de l'équilibre", "Sous le prix jusqu'à l'axe horizontal"], bonne: 1, explication: "C'est l'écart entre ce que les acheteurs étaient prêts à payer et ce qu'ils paient." },
      { q: "Un prix plafond fixé sous le prix d'équilibre provoque :", choix: ["Un excédent", "Une pénurie", "Aucun effet", "Une hausse des quantités échangées"], bonne: 1, explication: "La quantité demandée dépasse la quantité offerte au prix imposé." },
      { q: "Un prix plancher fixé au-dessous du prix d'équilibre :", choix: ["Crée un excédent", "Crée une pénurie", "Est sans effet", "Réduit le prix"], bonne: 2, explication: "Un prix minimum inférieur au prix du marché ne contraint personne." },
      { q: "La charge d'une taxe unitaire pèse surtout sur :", choix: ["Celui qui la verse au fisc", "Le côté du marché le moins élastique", "Le côté du marché le plus élastique", "Toujours à parts égales"], bonne: 1, explication: "Celui qui peut le moins réagir au prix supporte la plus grosse part." },
      { q: "Avec une taxe de 5 DH qui fait passer la quantité de 300 à 240, la perte sèche vaut :", choix: ["300 DH", "150 DH", "1 200 DH", "60 DH"], bonne: 1, explication: "Perte sèche = 5 fois 60 divisé par 2 = 150 DH." },
      { q: "La recette totale est maximale quand :", choix: ["La demande est inélastique", "L'élasticité-prix vaut -1", "Le prix est nul", "La quantité est maximale"], bonne: 1, explication: "Au point d'élasticité unitaire, la dérivée de la recette par rapport au prix s'annule." },
      { q: "L'élasticité d'arc utilise :", choix: ["Le point de départ seulement", "Les moyennes des prix et des quantités", "La pente seulement", "Le prix final seulement"], bonne: 1, explication: "Elle évite que le résultat dépende du sens de la variation." },
    ],
  },
  3: {
    titre: "La théorie du consommateur : utilité et préférences",
    description: "Théorie du consommateur S1 : axiomes de rationalité, utilité cardinale et ordinale, utilité marginale, courbes d'indifférence et TMS, avec 6 exercices corrigés.",
    resume: md`
## L'essentiel — Utilité et préférences

- Trois étapes : préférences (ce qu'il aime), contrainte budgétaire (ce qu'il peut), choix optimal.
- Axiomes : comparaison (complétude), réflexivité, **transitivité**, **non-saturation** (plus vaut mieux), convexité (goût de la diversité).
- Utilité marginale : $Um_x = \frac{\partial U}{\partial x}$ ; loi de l'utilité marginale décroissante : $\frac{dU}{dq} > 0$ et $\frac{d^2U}{dq^2} < 0$.
- Utilité totale maximale quand $Um = 0$ (point de satiété).
- **Cardinale** : utilité mesurable ; **ordinale** : seul compte le classement des paniers.
- Une transformation monotone croissante ($10U$, $U^2$, $\ln U$) représente les mêmes préférences.
- Courbe d'indifférence : paniers de même utilité ; décroissante, convexe, plus haute = meilleure, jamais deux courbes qui se coupent.
- $TMS_{x,y} = -\frac{dy}{dx} = \frac{Um_x}{Um_y}$ : quantité de Y cédée contre une unité de X à utilité constante.
- TMS décroissant le long de la courbe = préférences convexes. Cobb-Douglas $x^a y^b$ : $TMS = \frac{a\,y}{b\,x}$.
- Substituts parfaits : TMS constant, courbes droites ; compléments parfaits : courbes en L.
`,
    exercices: md`
### Exercice 2 — Utilité totale et marginale

Le tableau donne l'utilité totale de Meryem pour des cornes de gazelle consommées pendant une fête.

| Quantité | 0 | 1 | 2 | 3 | 4 | 5 | 6 |
|---|--:|--:|--:|--:|--:|--:|--:|
| Utilité totale | 0 | 15 | 27 | 36 | 42 | 45 | 45 |

1. Calculez les utilités marginales.
2. La loi de l'utilité marginale décroissante est-elle vérifiée ? Où est le point de satiété ?

<details><summary>Voir le corrigé</summary>

**1)** $Um$ : 15, 12, 9, 6, 3, 0.

**2)** Oui : chaque gâteau supplémentaire apporte moins que le précédent (15 > 12 > 9 > 6 > 3). L'utilité totale est maximale (45) à partir de **5 gâteaux**, où l'utilité marginale du sixième est **nulle** : c'est le point de satiété.

</details>

### Exercice 3 — Non-saturation et convexité

Pour chaque fonction ($x, y > 0$), vérifiez la non-saturation et calculez le TMS :
a) $U = x^{0,5}y^{0,5}$ ; b) $U = 3x + 2y$ ; c) $U = \ln x + y$.

<details><summary>Voir le corrigé</summary>

**a)** $Um_x = 0{,}5\,x^{-0,5}y^{0,5} > 0$, $Um_y = 0{,}5\,x^{0,5}y^{-0,5} > 0$ ✓. $TMS = \mathbf{y/x}$, décroissant : courbes convexes.

**b)** $Um_x = 3 > 0$, $Um_y = 2 > 0$ ✓. $TMS = \mathbf{3/2}$, constant : **substituts parfaits**, courbes droites.

**c)** $Um_x = 1/x > 0$, $Um_y = 1 > 0$ ✓. $TMS = \mathbf{1/x}$ : il ne dépend que de x (fonction **quasi-linéaire**) ; il décroît quand x augmente, courbes convexes.

</details>

### Exercice 4 — Tracer une courbe d'indifférence

Hicham a $U = 2xy$ (x : kg de viande, y : kg de légumes par mois).

1. Courbe d'indifférence passant par (5 ; 10) : équation et trois points.
2. TMS en (5 ; 10) et en (10 ; 5). Interprétez.

<details><summary>Voir le corrigé</summary>

**1)** $U = 2 \times 5 \times 10 = 100 \Rightarrow y = \frac{50}{x}$. Points : (2 ; 25), (10 ; 5), (25 ; 2).

**2)** $TMS = \frac{2y}{2x} = \frac{y}{x}$. En (5 ; 10) : **2** (il cède 2 kg de légumes pour 1 kg de viande). En (10 ; 5) : **0,5**. Le TMS baisse quand la viande devient abondante dans son panier.

</details>

### Exercice 5 — Mêmes préférences ?

1. $U_1 = xy$ et $U_2 = \sqrt{xy}$ représentent-elles les mêmes préférences ?
2. $U_3 = x + y$ et $U_4 = xy$ ?
3. $U_5 = x^2 y$ et $U_6 = x y^2$ ?

<details><summary>Voir le corrigé</summary>

**1)** $U_2 = \sqrt{U_1}$, transformation croissante pour $U_1 > 0$ : **oui**. Les TMS sont égaux ($y/x$).

**2)** $TMS_3 = 1$ (constant), $TMS_4 = y/x$ : **non**.

**3)** $TMS_5 = \frac{2xy}{x^2} = \frac{2y}{x}$ ; $TMS_6 = \frac{y^2}{2xy} = \frac{y}{2x}$ : **non**. Au panier (2 ; 2), le premier cède 2 unités de Y pour une de X, le second 0,5 : le premier préfère relativement X.

</details>

### Exercice 6 — Synthèse : questions de cours et calcul (type examen)

1. Quelles sont les hypothèses principales sur les préférences ? Expliquez l'importance de chacune.
2. Pourquoi deux courbes d'indifférence ne peuvent-elles pas se couper ?
3. Zineb est toujours prête à échanger un verre de thé contre un verre de café, et inversement. Que vaut son TMS ? Dessinez ses courbes d'indifférence.
4. Avec $U = xy$, calculez l'utilité et le TMS au panier (8 ; 1). Interprétez.

<details><summary>Voir le corrigé</summary>

**1)** Complétude (tout panier est comparable, sinon pas de choix possible), transitivité (cohérence du classement), non-saturation (les biens sont désirables : courbes décroissantes, plus hautes = meilleures), convexité (préférence pour les paniers équilibrés : TMS décroissant, courbes convexes, optimum intérieur).

**2)** Voir la démonstration du cours : un panier commun aux deux courbes serait, par transitivité, indifférent à deux paniers dont l'un contient plus de bien Y que l'autre, ce que la non-saturation interdit.

**3)** $TMS = \mathbf{1}$ à tout panier : thé et café sont pour elle des **substituts parfaits** ; ses courbes sont des droites de pente $-1$ (par exemple $x + y = 10$).

**4)** $U(8, 1) = \mathbf{8}$. $Um_x = y = 1$, $Um_y = x = 8$, $TMS = y/x = \mathbf{1/8}$. Zineb a beaucoup de X et peu de Y : une unité de Y lui est 8 fois plus utile qu'une unité de X, elle n'accepte donc de céder que 1/8 d'unité de Y pour une unité de X supplémentaire.

</details>
`,
    qcm: [
      { q: "L'axiome de transitivité affirme que :", choix: ["Le consommateur préfère toujours plus que moins", "Si A est préféré à B et B à C, alors A est préféré à C", "Tout panier est comparable à tout autre", "Les paniers équilibrés sont préférés"], bonne: 1, explication: "Il assure la cohérence du classement des paniers." },
      { q: "L'axiome de non-saturation implique que les courbes d'indifférence sont :", choix: ["Croissantes", "Décroissantes", "Horizontales", "Verticales"], bonne: 1, explication: "Pour garder la même utilité avec plus de X, il faut moins de Y." },
      { q: "L'utilité marginale d'un bien est :", choix: ["L'utilité totale divisée par la quantité", "Le supplément d'utilité procuré par une unité supplémentaire", "L'utilité de la dernière unité de revenu", "Le rapport des prix"], bonne: 1, explication: "C'est la dérivée de l'utilité totale par rapport à la quantité." },
      { q: "L'utilité totale est maximale lorsque :", choix: ["L'utilité marginale est maximale", "L'utilité marginale est nulle", "L'utilité marginale est négative", "L'utilité moyenne est nulle"], bonne: 1, explication: "Tant que l'utilité marginale est positive, l'utilité totale augmente." },
      { q: "Dans l'approche ordinale, la fonction d'utilité sert à :", choix: ["Mesurer la satisfaction en utils", "Classer les paniers", "Comparer le bien-être de deux personnes", "Calculer le prix des biens"], bonne: 1, explication: "Seul l'ordre des paniers compte, pas la valeur des nombres." },
      { q: "Quelle fonction représente les mêmes préférences que U = xy ?", choix: ["x + y", "ln x + ln y", "x - y", "x / y"], bonne: 1, explication: "ln x + ln y = ln(xy), transformation croissante de xy." },
      { q: "Le TMS de X à Y est égal à :", choix: ["Umy divisée par Umx", "Umx divisée par Umy", "Px divisé par Py seulement", "La pente de la droite de budget"], bonne: 1, explication: "Le long d'une courbe d'indifférence, Umx dx + Umy dy = 0." },
      { q: "Avec U = xy, le TMS au panier (2 ; 12) vaut :", choix: ["1/6", "6", "24", "2"], bonne: 1, explication: "TMS = y/x = 12/2 = 6." },
      { q: "Un TMS décroissant le long de la courbe traduit des courbes d'indifférence :", choix: ["Concaves", "Convexes", "Linéaires", "En forme de L"], bonne: 1, explication: "La pente s'aplatit quand on descend le long de la courbe." },
      { q: "Deux biens dont le TMS est constant sont :", choix: ["Compléments parfaits", "Substituts parfaits", "Indépendants", "Inférieurs"], bonne: 1, explication: "Le consommateur échange toujours au même taux : courbes droites." },
      { q: "Des courbes d'indifférence en forme de L correspondent à :", choix: ["Des substituts parfaits", "Des compléments parfaits", "Une fonction Cobb-Douglas", "Un bien nuisible"], bonne: 1, explication: "Les biens sont consommés en proportion fixe, comme chaussure gauche et chaussure droite." },
      { q: "Pour U = x²y, le TMS de X à Y vaut :", choix: ["y/x", "2y/x", "x/2y", "2x/y"], bonne: 1, explication: "Umx = 2xy et Umy = x², donc TMS = 2y/x." },
      { q: "Deux courbes d'indifférence ne peuvent pas se couper car cela violerait :", choix: ["La transitivité et la non-saturation", "La loi de la demande", "La contrainte budgétaire", "La loi de l'offre"], bonne: 0, explication: "Un panier commun serait indifférent à deux paniers dont l'un domine l'autre." },
      { q: "La loi de l'utilité marginale décroissante est aussi appelée :", choix: ["Loi de Say", "Première loi de Gossen", "Loi d'Engel", "Loi de Walras"], bonne: 1, explication: "Gossen a formulé la décroissance de la satisfaction apportée par chaque unité." },
    ],
  },
  4: {
    titre: "La contrainte budgétaire et l'équilibre du consommateur",
    description: "Équilibre du consommateur S1 : droite de budget, TMS = Px/Py, méthode du tableau, substitution, lagrangien, hessien bordé, demandes Cobb-Douglas, 6 exercices.",
    resume: md`
## L'essentiel — Contrainte budgétaire et équilibre

- Ensemble budgétaire : $P_x x + P_y y \le R$ ; droite de budget : $y = \frac{R}{P_y} - \frac{P_x}{P_y}x$, points $\frac{R}{P_x}$ et $\frac{R}{P_y}$ sur les axes.
- Pente $-\frac{P_x}{P_y}$ = prix relatif (taux de substitution du marché).
- Revenu : déplacement parallèle ; prix d'un bien : rotation ; tout multiplié par le même nombre : rien ne change (pas d'illusion monétaire).
- Optimum : tangence, $TMS = \frac{Um_x}{Um_y} = \frac{P_x}{P_y}$ et budget épuisé.
- Seconde loi de Gossen : $\frac{Um_x}{P_x} = \frac{Um_y}{P_y}$ (même utilité pour le dernier dirham).
- Méthode du tableau : acheter unité par unité le bien au plus grand $Um/P$ jusqu'à épuisement du revenu.
- Lagrange : $\mathcal{L} = U + \lambda(R - P_x x - P_y y)$ ; CPO $Um_x = \lambda P_x$, $Um_y = \lambda P_y$, contrainte.
- $\lambda = \frac{dU^*}{dR}$ : utilité marginale du revenu ; CSO : hessien bordé $\bar H > 0$ pour un maximum.
- Cobb-Douglas $x^a y^b$ : $x^* = \frac{a}{a+b}\frac{R}{P_x}$, $y^* = \frac{b}{a+b}\frac{R}{P_y}$ (parts de budget fixes).
- Dual : minimiser la dépense pour $\bar U$ donne la même tangence ; $\mu = \frac{1}{\lambda}$ ; demandes hicksiennes.
`,
    exercices: md`
### Exercice 2 — Droite de budget et ses déplacements

Ilyas a 600 DH pour des livres (x, 60 DH) et des places de concert (y, 100 DH).

1. Équation de la droite de budget, points sur les axes, pente.
2. Que devient la droite si son revenu passe à 900 DH ? Si le prix du livre baisse à 40 DH ?
3. Le panier (4 ; 3) est-il accessible ?

<details><summary>Voir le corrigé</summary>

**1)** $60x + 100y = 600 \Rightarrow y = 6 - 0{,}6x$ ; 10 livres ou 6 concerts ; pente $\mathbf{-0{,}6}$.

**2)** $R = 900$ : déplacement parallèle, 15 livres ou 9 concerts. $P_x = 40$ : rotation autour de (0 ; 6), 15 livres au plus, pente $-0{,}4$.

**3)** Dépense : $240 + 300 = 540 \le 600$ : **accessible** (60 DH non dépensés).

</details>

### Exercice 3 — Équilibre par le tableau

Sara dispose de 30 DH pour des msemen (x, 3 DH) et des jus (y, 6 DH) :

| Unité | 1 | 2 | 3 | 4 | 5 |
|---|--:|--:|--:|--:|--:|
| $Um_x$ | 24 | 21 | 15 | 12 | 6 |
| $Um_y$ | 54 | 42 | 30 | 24 | 18 |

Trouvez l'équilibre.

<details><summary>Voir le corrigé</summary>

$Um_x / P_x$ : 8, 7, 5, 4, 2. $Um_y / P_y$ : 9, 7, 5, 4, 3.
Ordre : jus 1 (9), msemen 1 (8), msemen 2 et jus 2 (7), msemen 3 et jus 3 (5) : dépense $3 \times 3 + 3 \times 6 = 27$ DH. Il reste 3 DH : 4ᵉ msemen (4) → dépense 30 DH. Optimum : **4 msemen et 3 jus**. (Le 4ᵉ jus, à 6 DH, ne rentre plus dans le budget.)

</details>

### Exercice 4 — Méthode directe

$U = x^{0,5}y^{0,5}$, $R = 400$ DH, $P_x = 10$, $P_y = 20$. Trouvez l'optimum par substitution et vérifiez la tangence.

<details><summary>Voir le corrigé</summary>

Maximiser $U$ revient à maximiser $U^2 = xy$ (transformation croissante). $y = 20 - 0{,}5x$, $xy = 20x - 0{,}5x^2$, dérivée $20 - x = 0 \Rightarrow x^* = \mathbf{20}$, $y^* = \mathbf{10}$. Tangence : $TMS = y/x = 0{,}5 = 10/20$ ✓. Dépense : $200 + 200 = 400$ ✓. $U^* = \sqrt{200} \approx 14{,}14$.

</details>

### Exercice 5 — Lagrange avec une fonction non Cobb-Douglas

$U = (x + 2)\,y$, $R = 100$ DH, $P_x = 4$, $P_y = 2$.

1. Déterminez l'optimum par Lagrange et la valeur de $\lambda$.
2. Vérifiez la CSO.

<details><summary>Voir le corrigé</summary>

**1)** $\mathcal{L} = (x + 2)y + \lambda(100 - 4x - 2y)$. CPO : $y = 4\lambda$ ; $x + 2 = 2\lambda$ ; $4x + 2y = 100$. Donc $y = 2(x + 2)$. Contrainte : $4x + 4x + 8 = 100 \Rightarrow x^* = \mathbf{11{,}5}$ ; $y^* = 2 \times 13{,}5 = \mathbf{27}$ ; $\lambda = 27/4 = \mathbf{6{,}75}$. $U^* = 13{,}5 \times 27 = 364{,}5$.

**2)** $U_{xx} = 0$, $U_{xy} = 1$, $U_{yy} = 0$ : $\bar H = \begin{vmatrix} 0 & 4 & 2 \\ 4 & 0 & 1 \\ 2 & 1 & 0 \end{vmatrix} = -4(0 - 2) + 2(4 - 0) = 16 > 0$ : **maximum**.

</details>

### Exercice 6 — Synthèse : demandes et interprétation (type examen)

Un ménage de Settat a $U = x^{0,25}y^{0,75}$, un revenu $R$ et des prix $P_x$, $P_y$.

1. Établissez les fonctions de demande par Lagrange.
2. Calculez les quantités pour $R = 8\,000$ DH, $P_x = 50$, $P_y = 100$.
3. Montrez que les demandes sont homogènes de degré 0 et interprétez.
4. Résolvez le problème dual : dépense minimale pour atteindre l'utilité trouvée en 2.

<details><summary>Voir le corrigé</summary>

**1)** CPO : $0{,}25\,x^{-0,75}y^{0,75} = \lambda P_x$ et $0{,}75\,x^{0,25}y^{-0,25} = \lambda P_y$. Rapport : $\frac{y}{3x} = \frac{P_x}{P_y} \Rightarrow P_y y = 3P_x x$. Contrainte : $4P_x x = R$ : $x^* = \mathbf{\frac{R}{4P_x}}$, $y^* = \mathbf{\frac{3R}{4P_y}}$.

**2)** $x^* = 8\,000 / 200 = \mathbf{40}$ ; $y^* = 24\,000 / 400 = \mathbf{60}$.

**3)** En multipliant $R$, $P_x$, $P_y$ par $k$ : $x^* = \frac{kR}{4kP_x} = \frac{R}{4P_x}$, inchangé (de même pour $y$). Les demandes sont homogènes de degré 0 : pas d'illusion monétaire, seuls les prix relatifs et le revenu réel comptent.

**4)** $U^* = 40^{0,25} \times 60^{0,75} \approx 54{,}22$. La tangence reste $y = 3x \times \frac{50}{100} = 1{,}5x$ ; $x^{0,25}(1{,}5x)^{0,75} = 54{,}22 \Rightarrow x = 40$, $y = 60$ ; dépense minimale $= 2\,000 + 6\,000 = \mathbf{8\,000}$ DH. Dualité : le panier qui maximise l'utilité avec 8 000 DH est aussi le moins cher pour atteindre cette utilité.

</details>
`,
    qcm: [
      { q: "La pente de la droite de budget est égale à :", choix: ["R/Py", "-Px/Py", "-Py/Px", "R/Px"], bonne: 1, explication: "y = R/Py - (Px/Py) x." },
      { q: "Une hausse du revenu, prix constants, provoque :", choix: ["Une rotation de la droite de budget", "Un déplacement parallèle vers l'extérieur", "Un déplacement parallèle vers l'intérieur", "Aucun changement"], bonne: 1, explication: "La pente, qui dépend seulement des prix, ne change pas." },
      { q: "Une hausse du prix de X provoque :", choix: ["Une rotation autour de l'ordonnée R/Py", "Une rotation autour de l'abscisse R/Px", "Un déplacement parallèle", "Aucun changement"], bonne: 0, explication: "La quantité maximale de Y ne change pas, celle de X diminue." },
      { q: "Si le revenu et tous les prix doublent :", choix: ["Le consommateur achète deux fois plus", "La droite de budget ne change pas", "La droite pivote", "Le consommateur achète deux fois moins"], bonne: 1, explication: "Les demandes sont homogènes de degré 0 : pas d'illusion monétaire." },
      { q: "À l'optimum du consommateur (solution intérieure) :", choix: ["TMS = Py/Px", "TMS = Px/Py", "Umx = Umy", "Px = Py"], bonne: 1, explication: "La courbe d'indifférence est tangente à la droite de budget." },
      { q: "La seconde loi de Gossen affirme qu'à l'optimum :", choix: ["Umx = Umy", "Umx/Px = Umy/Py", "Umx = 0", "Px x = Py y"], bonne: 1, explication: "Le dernier dirham rapporte la même utilité dans chaque bien." },
      { q: "Si Umx/Px est supérieur à Umy/Py, le consommateur doit :", choix: ["Acheter plus de Y", "Acheter plus de X et moins de Y", "Ne rien changer", "Réduire sa dépense"], bonne: 1, explication: "Un dirham déplacé de Y vers X augmente son utilité." },
      { q: "Le multiplicateur de Lagrange s'interprète comme :", choix: ["Le prix de X", "L'utilité marginale du revenu", "Le TMS", "La dépense totale"], bonne: 1, explication: "C'est la dérivée de l'utilité maximale par rapport au revenu." },
      { q: "Avec U = xy, R = 120, Px = 4, Py = 6, l'optimum est :", choix: ["(10 ; 15)", "(15 ; 10)", "(20 ; 6)", "(12 ; 12)"], bonne: 1, explication: "x = R/2Px = 15 et y = R/2Py = 10." },
      { q: "Avec U = x puissance a fois y puissance b, la part du revenu dépensée pour X est :", choix: ["a", "a/(a+b)", "b/(a+b)", "Px/R"], bonne: 1, explication: "La Cobb-Douglas donne des parts budgétaires constantes." },
      { q: "Pour deux biens, la condition du second ordre d'un maximum sous contrainte est :", choix: ["Hessien bordé positif", "Hessien bordé négatif", "Dérivée première positive", "Lambda négatif"], bonne: 0, explication: "Avec deux variables et une contrainte, le hessien bordé doit être positif pour un maximum." },
      { q: "Le problème dual du consommateur consiste à :", choix: ["Maximiser le revenu", "Minimiser la dépense pour un niveau d'utilité donné", "Minimiser l'utilité", "Maximiser les prix"], bonne: 1, explication: "Il conduit à la même tangence et aux demandes hicksiennes." },
      { q: "Un panier situé sous la droite de budget :", choix: ["Est inaccessible", "Est accessible sans épuiser le revenu", "Est toujours optimal", "Coûte plus que le revenu"], bonne: 1, explication: "Sa dépense est inférieure au revenu." },
      { q: "Le rapport Px/Py s'appelle aussi :", choix: ["Taux marginal de substitution", "Prix relatif ou taux de substitution du marché", "Élasticité croisée", "Utilité marginale du revenu"], bonne: 1, explication: "Il indique combien d'unités de Y il faut céder pour une unité de X sur le marché." },
    ],
  },
  5: {
    titre: "La demande du consommateur : revenu, prix, Slutsky et Hicks",
    description: "Courbes consommation-revenu, d'Engel et consommation-prix, effets de substitution et de revenu de Slutsky et de Hicks, bien de Giffen : exercices corrigés.",
    resume: md`
## L'essentiel — Revenu, prix, Slutsky et Hicks

- **Courbe consommation-revenu** (sentier d'expansion) : optimums quand seul $R$ varie ; on l'obtient par la tangence, sans utiliser $R$.
- **Courbe d'Engel** : $x = f(R)$ à prix constants ; $e_R = \frac{dx}{dR}\frac{R}{x}$ : $> 1$ supérieur, entre 0 et 1 nécessité, $< 0$ inférieur.
- Loi d'Engel : la part de l'alimentation dans le budget baisse quand le revenu monte.
- **Courbe consommation-prix** : optimums quand $P_x$ varie ; elle donne la **courbe de demande** individuelle.
- Effet total = **effet de substitution** (toujours opposé au prix) + **effet de revenu** (dépend de la nature du bien).
- **Slutsky** : $R_S = P_x' x_0 + P_y y_0$ (on peut racheter l'ancien panier) ; ES $= x_S - x_0$ ; ER $= x_1 - x_S$.
- **Hicks** : ancienne courbe d'indifférence et $TMS = P_x'/P_y$ ; ES $= x_H - x_0$ ; ER $= x_1 - x_H$.
- Variation compensatrice $= P_x' x_H + P_y y_H - R$ ; la compensation de Slutsky est plus généreuse.
- Équation de Slutsky : $\frac{\partial x}{\partial P_x} = \frac{\partial x^h}{\partial P_x} - x\frac{\partial x}{\partial R}$.
- **Giffen** : bien inférieur dont l'effet de revenu l'emporte, demande croissante ; Veblen (ostentation) et spéculation sont d'autres exceptions apparentes.
- Cobb-Douglas : $e_P = -1$, $e_R = 1$, élasticité croisée nulle.
`,
    exercices: md`
### Exercice 2 — Courbe consommation-revenu et Engel

$U = x^{0,5}y^{0,5}$, $P_x = 5$, $P_y = 10$.

1. Équation de la courbe consommation-revenu.
2. Courbes d'Engel et élasticités-revenu.

<details><summary>Voir le corrigé</summary>

**1)** $TMS = \frac{y}{x} = \frac{5}{10} \Rightarrow$ **$y = 0{,}5x$**.

**2)** $x = \frac{R}{2 \times 5} = \frac{R}{10}$ ; $y = \frac{R}{20}$. $e_R = \frac{1}{10} \times \frac{R}{R/10} = \mathbf{1}$ pour les deux biens : biens normaux, parts de budget constantes (50 % chacun).

</details>

### Exercice 3 — Nature des biens à partir des courbes d'Engel

Les courbes d'Engel d'un ménage de Béni Mellal sont : $x = 0{,}02R - 10$ (viande), $y = 200 - 0{,}005R$ (pain de farine subventionnée), $z = 5 + 0{,}001R$ (huile). Calculez les élasticités-revenu pour $R = 6\,000$ DH et classez les biens.

<details><summary>Voir le corrigé</summary>

- $x = 120 - 10 = 110$ ; $e_R = 0{,}02 \times \frac{6\,000}{110} \approx \mathbf{1{,}09}$ : **supérieur**.
- $y = 200 - 30 = 170$ ; $e_R = -0{,}005 \times \frac{6\,000}{170} \approx \mathbf{-0{,}18}$ : **inférieur**.
- $z = 5 + 6 = 11$ ; $e_R = 0{,}001 \times \frac{6\,000}{11} \approx \mathbf{0{,}55}$ : **normal de nécessité**.

</details>

### Exercice 4 — Demande individuelle à partir de l'optimum

$U = x^2 y$, $R = 300$ DH, $P_y = 10$.

1. Déterminez la demande de X en fonction de $P_x$.
2. Calculez les quantités pour $P_x$ = 5, 10 et 20 DH et l'élasticité-prix.

<details><summary>Voir le corrigé</summary>

**1)** Cobb-Douglas : $x^* = \frac{2}{3}\frac{R}{P_x} = \mathbf{\frac{200}{P_x}}$.

**2)** $P_x = 5$ : 40 ; $P_x = 10$ : 20 ; $P_x = 20$ : 10. $e_P = -\frac{200}{P_x^2} \times \frac{P_x}{x} = \mathbf{-1}$ : la dépense en X reste 200 DH.

</details>

### Exercice 5 — Slutsky et Hicks avec une baisse de prix

$U = xy$, $R = 200$ DH, $P_x = 10$, $P_y = 5$. Le prix de X baisse à 5 DH.

1. Paniers initial et final.
2. Décomposition de Slutsky.
3. Décomposition de Hicks et variation compensatrice (ici, somme que l'on pourrait retirer au consommateur après la baisse).

<details><summary>Voir le corrigé</summary>

**1)** Initial : $x_0 = 10$, $y_0 = 20$, $U_0 = 200$. Final : $x_1 = 20$, $y_1 = 20$. Effet total : **+10**.

**2)** $R_S = 5 \times 10 + 5 \times 20 = 150$ ; $x_S = 150 / 10 = 15$. ES $= \mathbf{+5}$, ER $= 20 - 15 = \mathbf{+5}$.

**3)** Sur $U = 200$ avec $y = x$ : $x_H = \sqrt{200} \approx 14{,}14$. ES $\approx \mathbf{+4{,}14}$ ; ER $\approx \mathbf{+5{,}86}$. Dépense nécessaire : $10 \times 14{,}14 \approx 141{,}42$ DH ; variation compensatrice $\approx 200 - 141{,}42 = \mathbf{58{,}58}$ DH : on pourrait retirer 58,58 DH au consommateur après la baisse et le laisser aussi satisfait qu'avant.

</details>

### Exercice 6 — Synthèse : bien inférieur ou bien de Giffen ? (type examen)

Le prix du bien X augmente de 10 à 12 DH. On observe : panier initial $x_0 = 40$ ; panier compensé de Hicks $x_H = 34$ ; panier final $x_1 = 37$.

1. Calculez l'effet de substitution, l'effet de revenu et l'effet total.
2. Quelle est la nature du bien ? La demande est-elle décroissante ?
3. Même question si $x_1 = 43$.

<details><summary>Voir le corrigé</summary>

**1)** ES $= 34 - 40 = \mathbf{-6}$ ; ER $= 37 - 34 = \mathbf{+3}$ ; total $= \mathbf{-3}$.

**2)** La hausse de prix appauvrit le consommateur et l'effet de revenu est **positif** : le bien est **inférieur**. L'effet de substitution l'emporte : l'effet total est négatif, la demande reste **décroissante**. Ce n'est pas un bien de Giffen.

**3)** ER $= 43 - 34 = +9$, total $= +3$ : l'effet de revenu (positif) l'emporte sur l'effet de substitution. La quantité **augmente** avec le prix : c'est un **bien de Giffen**, demande croissante sur cet intervalle.

</details>
`,
    qcm: [
      { q: "La courbe consommation-revenu relie les optimums obtenus quand :", choix: ["Le prix de X varie", "Seul le revenu varie", "Les goûts changent", "Les deux prix varient en sens inverse"], bonne: 1, explication: "Les prix étant constants, la droite de budget se déplace parallèlement." },
      { q: "La courbe d'Engel relie :", choix: ["Le prix et la quantité", "Le revenu et la quantité consommée d'un bien", "Le revenu et l'utilité", "Les deux prix"], bonne: 1, explication: "Elle montre la réaction de la consommation d'un bien au revenu, prix constants." },
      { q: "Un bien dont la consommation baisse quand le revenu augmente est :", choix: ["Normal", "Supérieur", "Inférieur", "De luxe"], bonne: 2, explication: "Son élasticité-revenu est négative." },
      { q: "Selon la loi d'Engel, quand le revenu augmente, la part de l'alimentation dans le budget :", choix: ["Augmente", "Diminue", "Reste constante", "Devient nulle"], bonne: 1, explication: "L'alimentation est un bien de nécessité." },
      { q: "La courbe de demande individuelle se déduit de :", choix: ["La courbe consommation-revenu", "La courbe consommation-prix", "La courbe d'Engel", "La frontière des possibilités de production"], bonne: 1, explication: "Chaque point de la courbe consommation-prix donne un couple prix-quantité." },
      { q: "L'effet de substitution d'une hausse du prix de X :", choix: ["Augmente toujours la quantité de X", "Réduit toujours la quantité de X", "Dépend de la nature du bien", "Est toujours nul"], bonne: 1, explication: "Il est toujours de sens opposé à la variation du prix." },
      { q: "Dans la méthode de Slutsky, on maintient constant :", choix: ["L'utilité", "Le pouvoir d'achat (on peut racheter l'ancien panier)", "Le prix de X", "La quantité de Y"], bonne: 1, explication: "Le revenu compensé est P'x x0 + Py y0." },
      { q: "Dans la méthode de Hicks, le panier compensé se trouve :", choix: ["Sur la nouvelle courbe d'indifférence", "Sur l'ancienne courbe d'indifférence", "Sur l'ancienne droite de budget", "À l'origine"], bonne: 1, explication: "Hicks maintient l'utilité constante." },
      { q: "Un bien de Giffen est un bien :", choix: ["De luxe acheté par ostentation", "Inférieur dont l'effet de revenu l'emporte sur l'effet de substitution", "Normal à forte élasticité", "Complémentaire d'un autre bien"], bonne: 1, explication: "Sa demande augmente quand son prix augmente." },
      { q: "Tout bien de Giffen est :", choix: ["Un bien de luxe", "Un bien inférieur", "Un bien normal", "Un substitut parfait"], bonne: 1, explication: "Il faut un effet de revenu de sens contraire, donc un bien inférieur." },
      { q: "L'effet Veblen concerne :", choix: ["Les biens de première nécessité", "Les biens achetés pour leur prix élevé, par ostentation", "Les biens inférieurs", "Les biens gratuits"], bonne: 1, explication: "Une baisse de prix réduit leur attrait social." },
      { q: "Avec U = xy, l'élasticité-prix de la demande de X vaut :", choix: ["0", "-1", "-2", "1"], bonne: 1, explication: "x = R/2Px, donc la dépense en X est constante." },
      { q: "La variation compensatrice d'une hausse de prix mesure :", choix: ["La hausse de la recette fiscale", "La somme qui laisserait le consommateur aussi satisfait qu'avant", "L'effet de substitution en quantité", "La baisse du prix de Y"], bonne: 1, explication: "C'est le coût en dirhams de la perte de bien-être." },
      { q: "Si l'effet de substitution vaut -6 et l'effet de revenu +3 pour une hausse de prix, le bien est :", choix: ["Normal", "Inférieur, non Giffen", "De Giffen", "De luxe"], bonne: 1, explication: "L'effet de revenu est positif (bien inférieur) mais plus faible que l'effet de substitution." },
    ],
  },
  6: {
    titre: "L'ensemble de consommation : taxes, subventions et rationnement",
    description: "Consommateur et État : quota, taxe unitaire et ad valorem, impôt forfaitaire, subvention ou aide directe, aide en nature, tarifs par tranches : exercices.",
    resume: md`
## L'essentiel — Taxes, subventions et rationnement

- Ensemble de consommation = ensemble budgétaire réduit par les autres contraintes (État, nature, disponibilité).
- **Quota** $x \le \bar x$ : sans effet si $x^* \le \bar x$ ; sinon $x = \bar x$, $y = \frac{R - P_x \bar x}{P_y}$, optimum en coin avec $TMS > \frac{P_x}{P_y}$.
- **Taxe unitaire** : prix $P_x + t$ ; **taxe ad valorem** : $P_x(1 + \tau)$ ; les deux font pivoter la droite.
- Taxe sur tous les biens au même taux ou **impôt forfaitaire** : déplacement parallèle.
- À recette égale, l'impôt forfaitaire est préférable à une taxe sur un bien (pas de distorsion du prix relatif).
- **Subvention au prix** : $P_x - s$, coût $s \times x$ ; à coût égal, un **transfert monétaire** donne plus d'utilité.
- La subvention au prix profite surtout aux gros consommateurs ; l'aide directe peut être ciblée (aide sociale directe depuis décembre 2023).
- **Aide en nature** non revendable : droite coudée ; équivalente à de l'argent si le consommateur en aurait acheté au moins autant.
- **Tarif par tranches** : droite coudée ; résoudre chaque segment avec un revenu virtuel et garder la solution dans son intervalle.
- Remise quantitative : ensemble non convexe, comparer les optimums locaux.
`,
    exercices: md`
### Exercice 2 — Quota sur un bien

$U = x^{0,5}y^{0,5}$, $R = 400$ DH, $P_x = 10$, $P_y = 5$.

1. Optimum libre.
2. Optimum si $x \le 15$, puis si $x \le 25$.

<details><summary>Voir le corrigé</summary>

**1)** $x^* = \frac{400}{20} = \mathbf{20}$, $y^* = \frac{400}{10} = \mathbf{40}$.

**2)** Quota 15 : saturé, $x = 15$, $y = \frac{400 - 150}{5} = \mathbf{50}$ ; $U = \sqrt{750} \approx 27{,}4$ contre $\sqrt{800} \approx 28{,}3$. Quota 25 : $20 \le 25$, **sans effet**.

</details>

### Exercice 3 — TVA et taxe unitaire

Un ménage a $U = x^{0,4}y^{0,6}$, $R = 5\,000$ DH, $P_x = 40$ DH (hors taxe), $P_y = 30$ DH.

1. Optimum sans taxe.
2. X est soumis à une TVA de 20 %. Optimum et recette.
3. Quelle taxe unitaire donnerait le même prix TTC ?

<details><summary>Voir le corrigé</summary>

**1)** $x = \frac{0{,}4 \times 5\,000}{40} = \mathbf{50}$ ; $y = \frac{0{,}6 \times 5\,000}{30} = \mathbf{100}$.

**2)** $P_x = 40 \times 1{,}2 = 48$ : $x = \frac{2\,000}{48} \approx \mathbf{41{,}67}$, $y = 100$. Recette : $8 \times 41{,}67 \approx \mathbf{333{,}3}$ DH.

**3)** $t = 8$ DH par unité : même prix (48 DH), même optimum, même recette. Pour un consommateur, seule compte la hausse de prix qui en résulte.

</details>

### Exercice 4 — Taxe ou impôt forfaitaire

$U = xy$, $R = 240$ DH, $P_x = 6$, $P_y = 4$. On compare une taxe unitaire de 2 DH sur X et un impôt forfaitaire de même recette.

<details><summary>Voir le corrigé</summary>

Taxe : $P_x = 8$, $x = 15$, $y = 30$, $U = \mathbf{450}$ ; recette $2 \times 15 = 30$ DH.
Impôt forfaitaire de 30 DH : $R = 210$, $x = 17{,}5$, $y = 26{,}25$, $U = \mathbf{459{,}4}$.
L'impôt forfaitaire est **préférable** (459,4 > 450) : il ne déforme pas le prix relatif. Le panier taxé (15 ; 30) coûte $6 \times 15 + 4 \times 30 = 210$ DH aux prix hors taxe : il est accessible avec l'impôt forfaitaire, mais n'y est pas optimal.

</details>

### Exercice 5 — Subvention au gaz ou aide directe

Un ménage modeste (A) et un ménage aisé (B) ont $U = x^{0,2}y^{0,8}$ (x : bouteilles de gaz, prix de marché hypothétique 100 DH ; y : autres biens, prix 1). Revenus : A 3 000 DH, B 12 000 DH. L'État subventionne 50 DH par bouteille.

1. Consommation de gaz et coût de la subvention pour chaque ménage.
2. Commentez du point de vue de l'équité.

<details><summary>Voir le corrigé</summary>

**1)** Prix subventionné : 50 DH. A : $x = \frac{0{,}2 \times 3\,000}{50} = \mathbf{12}$ bouteilles, coût $12 \times 50 = \mathbf{600}$ DH. B : $x = \frac{0{,}2 \times 12\,000}{50} = \mathbf{48}$, coût $\mathbf{2\,400}$ DH.

**2)** Le ménage aisé reçoit **quatre fois plus** d'aide que le ménage modeste, parce que la subvention est proportionnelle à la consommation. Une aide directe ciblée sur A, de 600 DH ou plus, coûterait moins cher à l'État et laisserait A au moins aussi satisfait (résultat du cours sur le transfert monétaire).

</details>

### Exercice 6 — Synthèse : tarification de l'eau par tranches (type examen)

Une famille de Marrakech dispose de 500 DH pour l'eau (x, en m³) et les autres biens (y, prix 1). Tarif (hypothétique) : 3 DH le m³ jusqu'à 20 m³, 6 DH au-delà.

1. Écrivez l'ensemble de consommation et tracez sa frontière.
2. Trouvez l'optimum pour $U = x^{0,1}y^{0,9}$ puis pour $U = x^{0,3}y^{0,7}$.
3. Quel serait l'optimum de la seconde famille avec un prix unique de 3 DH ? Commentez.

<details><summary>Voir le corrigé</summary>

**1)** Pour $x \le 20$ : $3x + y = 500$. Pour $x > 20$ : $60 + 6(x - 20) + y = 500$, soit $6x + y = 560$. Coude en (20 ; 440) ; $x$ maximal $= 560 / 6 \approx 93{,}3$ m³.

**2)** Première famille, segment 1 : $x = \frac{0{,}1 \times 500}{3} \approx 16{,}7 \le 20$ ✓ → **16,7 m³**, $y = 450$.
Seconde famille, segment 1 : $x = \frac{0{,}3 \times 500}{3} = 50 > 20$ ✗. Segment 2 (revenu virtuel 560, prix 6) : $x = \frac{0{,}3 \times 560}{6} = \mathbf{28}$ m³ $> 20$ ✓, $y = 0{,}7 \times 560 = \mathbf{392}$. Vérification : $60 + 6 \times 8 + 392 = 500$ ✓.

**3)** Prix unique 3 DH : $x = 50$ m³. La tranche à 6 DH réduit la consommation d'eau de 50 à 28 m³ : la tarification progressive incite les gros consommateurs à économiser une ressource rare, tout en gardant un prix bas pour les besoins de base.

</details>
`,
    qcm: [
      { q: "L'ensemble de consommation est :", choix: ["Toujours plus grand que l'ensemble budgétaire", "Un sous-ensemble de l'ensemble budgétaire", "Indépendant du revenu", "L'ensemble des paniers préférés"], bonne: 1, explication: "D'autres contraintes que le revenu s'ajoutent à la contrainte budgétaire." },
      { q: "Un quota supérieur à la quantité optimale libre :", choix: ["Réduit l'utilité", "Est sans effet", "Augmente la consommation", "Rend l'optimum impossible"], bonne: 1, explication: "La contrainte n'est pas saturée." },
      { q: "Au panier rationné (quota saturé sur X), on a en général :", choix: ["TMS = Px/Py", "TMS supérieur à Px/Py", "TMS inférieur à Px/Py", "TMS nul"], bonne: 1, explication: "Le consommateur voudrait davantage de X que le quota ne permet." },
      { q: "Une taxe ad valorem de taux 20 % sur X fait passer son prix à :", choix: ["Px + 20", "1,2 Px", "0,8 Px", "Px / 1,2"], bonne: 1, explication: "La taxe est proportionnelle au prix." },
      { q: "Un impôt forfaitaire sur le revenu provoque :", choix: ["Une rotation de la droite de budget", "Un déplacement parallèle vers l'intérieur", "Un coude", "Aucun effet"], bonne: 1, explication: "Le revenu baisse, les prix relatifs ne changent pas." },
      { q: "À recette fiscale égale, le consommateur préfère :", choix: ["Une taxe unitaire sur un bien", "Un impôt forfaitaire", "Une taxe ad valorem sur un bien", "Il est indifférent"], bonne: 1, explication: "L'impôt forfaitaire ne crée pas de distorsion du prix relatif." },
      { q: "À coût égal pour l'État, le consommateur préfère :", choix: ["Une subvention au prix de X", "Un transfert monétaire", "Un quota", "Une taxe"], bonne: 1, explication: "Le transfert laisse le consommateur libre de répartir son revenu aux vrais prix." },
      { q: "Une subvention au prix d'un bien profite surtout :", choix: ["Aux ménages qui en consomment le moins", "Aux ménages qui en consomment le plus", "À tous de façon égale", "Seulement aux producteurs"], bonne: 1, explication: "Le montant reçu est proportionnel à la quantité consommée." },
      { q: "Une aide en nature non revendable crée :", choix: ["Une droite de budget coudée", "Une droite de budget plus pentue", "Un déplacement parallèle", "Aucun changement"], bonne: 0, explication: "Le segment horizontal correspond aux unités gratuites qu'on ne peut pas revendre." },
      { q: "Une aide en nature est équivalente à de l'argent si :", choix: ["Le consommateur n'aime pas le bien", "Le consommateur aurait acheté au moins cette quantité", "Le bien est inférieur", "Le prix du bien est nul"], bonne: 1, explication: "Son choix se trouve alors sur la partie oblique de la droite coudée." },
      { q: "Une tarification progressive par tranches rend la droite de budget :", choix: ["Plus pentue au-delà du seuil", "Moins pentue au-delà du seuil", "Horizontale", "Verticale"], bonne: 0, explication: "Les unités au-delà du seuil coûtent plus cher." },
      { q: "Pour résoudre un problème avec une droite coudée, on :", choix: ["Applique la tangence sur la première partie seulement", "Résout chaque segment et garde la solution qui tombe dans son intervalle", "Prend toujours le coude", "Ignore le seuil"], bonne: 1, explication: "Chaque segment se traite avec son revenu virtuel." },
      { q: "Avec U = xy, R = 120, Px = 4, Py = 6 et un quota de 10 unités de X, la quantité de Y achetée est :", choix: ["10", "13,33", "20", "8,33"], bonne: 1, explication: "y = (120 - 40) / 6 = 13,33." },
      { q: "La taxe sur un bien réduit davantage l'utilité qu'un impôt forfaitaire de même montant à cause :", choix: ["De l'effet de revenu seul", "De la distorsion du prix relatif (effet de substitution)", "De l'illusion monétaire", "De la loi d'Engel"], bonne: 1, explication: "Le consommateur se détourne du bien taxé, ce qui crée une perte sèche." },
    ],
  },
  7: {
    titre: "Cas particuliers de préférences et demande de marché",
    description: "Substituts et compléments parfaits, utilité quasi-linéaire, solutions en coin, demande de marché, agrégations d'Engel et de Cournot : exercices corrigés.",
    resume: md`
## L'essentiel — Cas particuliers et demande de marché

- **Substituts parfaits** $U = ax + by$ : comparer $\frac{a}{P_x}$ et $\frac{b}{P_y}$ ; tout le revenu dans le bien au plus grand rapport (solution en coin).
- **Compléments parfaits** $U = \min(ax, by)$ : coude $ax = by$ ; $x^* = \frac{R}{P_x + \frac{a}{b}P_y}$ ; effet de substitution nul.
- **Quasi-linéaire** $U = v(x) + y$ : $v'(x) = \frac{P_x}{P_y}$ ; demande de X indépendante du revenu (pas d'effet de revenu), sauf coin si $R$ est faible.
- **Solution en coin** ($y = 0$) : $\frac{Um_x}{P_x} \ge \frac{Um_y}{P_y}$ ; une quantité négative dans une formule signale un coin.
- Bien neutre : courbes verticales ; bien nuisible : courbes croissantes ; satiété : point de saturation.
- Demande de marché = somme horizontale ; elle peut sauter quand un groupe de consommateurs quitte le marché.
- Élasticité de marché = moyenne des élasticités individuelles pondérée par les quantités.
- Homogénéité de degré 0 : $e_{xx} + e_{xy} + e_R = 0$.
- Engel : $s_x e_{R,x} + s_y e_{R,y} = 1$ ; Cournot : $s_x e_{xx} + s_y e_{yx} = -s_x$.
- Leibenstein : entraînement (demande plus élastique), snobisme (moins élastique), Veblen.
- Quasi-linéaire : surplus du consommateur = mesure exacte du bien-être (égal à la variation compensatrice).
`,
    exercices: md`
### Exercice 2 — Substituts parfaits

Mehdi considère que 2 bouteilles d'eau de 0,5 litre (y) valent 1 bouteille de 1,5 litre (x) : $U = 2x + y$. $R = 60$ DH, $P_y = 3$ DH.

1. Optimum pour $P_x = 5$, puis $P_x = 8$.
2. Pour quel prix de X est-il indifférent ?

<details><summary>Voir le corrigé</summary>

**1)** $P_x = 5$ : $\frac{2}{5} = 0{,}4 > \frac{1}{3}$ → **12 grandes bouteilles**, $y = 0$, $U = 24$. $P_x = 8$ : $0{,}25 < 0{,}33$ → **20 petites**, $x = 0$, $U = 20$.

**2)** $\frac{2}{P_x} = \frac{1}{3} \Rightarrow P_x = \mathbf{6}$ DH : tous les paniers de la droite de budget donnent la même utilité.

</details>

### Exercice 3 — Compléments parfaits

Un atelier de Fès assemble des tables avec 1 plateau (x) et 4 pieds (y) ; l'utilité de son client est $U = \min(4x, y)$. $R = 2\,400$ DH, $P_x = 200$, $P_y = 25$.

1. Panier optimal.
2. Le prix du plateau passe à 300 DH. Nouveau panier, effets de substitution et de revenu (Hicks).

<details><summary>Voir le corrigé</summary>

**1)** Coude : $y = 4x$. $200x + 100x = 2\,400 \Rightarrow x = \mathbf{8}$, $y = \mathbf{32}$.

**2)** $300x + 100x = 2\,400 \Rightarrow x = \mathbf{6}$, $y = 24$. Effet de substitution **0** (même proportion), effet de revenu **−2**.

</details>

### Exercice 4 — Utilité quasi-linéaire

$U = 20\ln x + y$, $P_y = 1$.

1. Demande de X.
2. Quantités pour $P_x = 2$ avec $R = 100$ puis $R = 30$ et $R = 10$.

<details><summary>Voir le corrigé</summary>

**1)** $\frac{20}{x} = P_x \Rightarrow x^* = \mathbf{\frac{20}{P_x}}$.

**2)** $P_x = 2$ : $x^* = 10$, dépense 20 DH. $R = 100$ : $x = 10$, $y = 80$. $R = 30$ : $x = 10$, $y = 10$ (la demande de X ne change pas). $R = 10$ : $10 < 20$, **coin** : $x = 5$, $y = 0$.

</details>

### Exercice 5 — Vérifier l'agrégation d'Engel et de Cournot

$U = x^{0,3}y^{0,7}$, $R = 1\,000$, $P_x = 10$, $P_y = 20$.

1. Demandes, parts budgétaires, élasticités-revenu et élasticités par rapport à $P_x$.
2. Vérifiez les agrégations d'Engel et de Cournot et l'homogénéité.

<details><summary>Voir le corrigé</summary>

**1)** $x = \frac{0{,}3R}{P_x} = 30$, $y = \frac{0{,}7R}{P_y} = 35$ ; $s_x = 0{,}3$, $s_y = 0{,}7$. $e_{R,x} = e_{R,y} = 1$ ; $e_{xx} = -1$ ; $e_{yx} = 0$.

**2)** Engel : $0{,}3 \times 1 + 0{,}7 \times 1 = \mathbf{1}$ ✓. Cournot : $0{,}3 \times (-1) + 0{,}7 \times 0 = \mathbf{-0{,}3} = -s_x$ ✓. Homogénéité pour X : $e_{xx} + e_{xy} + e_R = -1 + 0 + 1 = \mathbf{0}$ ✓.

</details>

### Exercice 6 — Synthèse : demande de marché et surplus (type examen)

Sur le marché des places de hammam d'un quartier de Rabat, 50 clients ont $U = 20x - x^2 + y$ et 30 clients ont $U = 12x - x^2 + y$ (x : entrées par mois, $P_y = 1$).

1. Demandes individuelles et demande de marché.
2. Quantité totale à $P_x = 8$ DH et à $P_x = 14$ DH.
3. Surplus du consommateur total à $P_x = 8$ DH.

<details><summary>Voir le corrigé</summary>

**1)** Type 1 : $20 - 2x = P_x \Rightarrow x_1 = 10 - \frac{P_x}{2}$ (pour $P_x \le 20$). Type 2 : $x_2 = 6 - \frac{P_x}{2}$ (pour $P_x \le 12$).
Marché : $P_x \le 12$ : $X = 50(10 - 0{,}5P_x) + 30(6 - 0{,}5P_x) = \mathbf{680 - 40P_x}$ ; $12 < P_x \le 20$ : $X = \mathbf{500 - 25P_x}$.

**2)** $P_x = 8$ : $X = 680 - 320 = \mathbf{360}$ (300 + 60). $P_x = 14$ : $X = 500 - 350 = \mathbf{150}$ (seul le type 1).

**3)** Type 1 : $x_1 = 6$, surplus individuel $\frac{(20 - 8) \times 6}{2} = 36$, soit $1\,800$ pour 50 clients. Type 2 : $x_2 = 2$, surplus $\frac{(12 - 8) \times 2}{2} = 4$, soit $120$. Total : **1 920 DH** par mois. (Utilité quasi-linéaire : ce surplus mesure exactement le bien-être.)

</details>
`,
    qcm: [
      { q: "Avec U = 3x + 2y, Px = 6 et Py = 3, le consommateur achète :", choix: ["Seulement X", "Seulement Y", "Autant de X que de Y", "Rien"], bonne: 1, explication: "3/6 = 0,5 est inférieur à 2/3 : le dirham rapporte plus dans Y." },
      { q: "Pour des substituts parfaits, l'optimum est en général :", choix: ["Un point de tangence intérieur", "Une solution en coin", "Au coude", "Indéterminé"], bonne: 1, explication: "Tout le revenu va au bien qui rapporte le plus d'utilité par dirham." },
      { q: "Avec U = min(2x, y), l'optimum vérifie :", choix: ["x = 2y", "y = 2x", "x = y", "TMS = Px/Py"], bonne: 1, explication: "Au coude, 2x = y : rien n'est gaspillé." },
      { q: "Pour des compléments parfaits, l'effet de substitution est :", choix: ["Toujours négatif", "Nul", "Positif", "Égal à l'effet total"], bonne: 1, explication: "La proportion de consommation ne change pas avec les prix." },
      { q: "Avec une utilité quasi-linéaire v(x) + y, la demande de X :", choix: ["Est proportionnelle au revenu", "Ne dépend pas du revenu (solution intérieure)", "Est nulle", "Ne dépend pas du prix"], bonne: 1, explication: "Le TMS ne dépend que de x : pas d'effet de revenu sur X." },
      { q: "Une formule de demande qui donne une quantité négative signifie :", choix: ["Une erreur de calcul obligatoirement", "Une solution en coin : la quantité vaut 0", "Un bien de Giffen", "Un bien nuisible"], bonne: 1, explication: "La contrainte de non-négativité est saturée." },
      { q: "Pour un bien nuisible, les courbes d'indifférence sont :", choix: ["Décroissantes", "Croissantes", "Verticales", "En forme de L"], bonne: 1, explication: "Pour supporter plus du bien nuisible, il faut plus du bien désirable." },
      { q: "La demande de marché peut sauter brusquement lorsque :", choix: ["Un groupe de consommateurs aux substituts parfaits change de bien", "Le revenu est constant", "Les biens sont normaux", "La demande est linéaire"], bonne: 0, explication: "Tout un groupe bascule d'un bien à l'autre à un prix précis." },
      { q: "L'agrégation d'Engel s'écrit :", choix: ["La somme des élasticités-revenu vaut 1", "La somme des élasticités-revenu pondérées par les parts budgétaires vaut 1", "La somme des élasticités-prix vaut 0", "La somme des parts vaut 0"], bonne: 1, explication: "Un revenu supplémentaire est entièrement dépensé." },
      { q: "L'homogénéité de degré 0 des demandes implique, pour chaque bien :", choix: ["exx + exy + eR = 0", "exx = -1", "eR = 1", "exy = 0"], bonne: 0, explication: "Multiplier tous les prix et le revenu par le même nombre ne change rien." },
      { q: "L'effet d'entraînement (bandwagon) rend la demande de marché :", choix: ["Moins élastique", "Plus élastique", "Parfaitement inélastique", "Croissante"], bonne: 1, explication: "Une baisse de prix attire des acheteurs qui en attirent d'autres." },
      { q: "L'effet de snobisme rend la demande de marché :", choix: ["Plus élastique", "Moins élastique", "Parfaitement élastique", "Inchangée"], bonne: 1, explication: "Certains acheteurs se retirent quand le bien se répand." },
      { q: "Le surplus du consommateur mesure exactement le bien-être lorsque :", choix: ["L'utilité est Cobb-Douglas", "L'utilité est quasi-linéaire", "Les biens sont compléments", "Le bien est de Giffen"], bonne: 1, explication: "Sans effet de revenu, surplus et variation compensatrice coïncident." },
      { q: "En une solution en coin où y = 0, on a :", choix: ["Umx/Px = Umy/Py obligatoirement", "Umx/Px supérieur ou égal à Umy/Py", "Umx/Px inférieur à Umy/Py", "Umx = 0"], bonne: 1, explication: "Le premier dirham dans Y rapporterait moins que le dernier dans X." },
    ],
  },
};

export default chapitres;
