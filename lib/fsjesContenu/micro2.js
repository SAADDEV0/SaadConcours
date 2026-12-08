// Microéconomie 2 (S2) — compléments par chapitre : description SEO, résumé, exercices 2 à 6, QCM.
// Cours refait le 2026-12-08 à partir des polycopiés de la FSJES Aïn Chock (Pr Msady : production, coûts et profit ; Pr Boutaleb : marchés) et de séries de TD corrigées de Micro II.
const md = String.raw;

const chapitres = {
  1: {
    titre: "La théorie du producteur : production et productivités",
    description: "Théorie du producteur : fonction de production, productivités moyenne et marginale, rendements décroissants, stades, isoquantes, TMST, combinaison optimale.",
    resume: md`
## L'essentiel — La production

- $Q = f(K, L)$ ; court terme : un facteur fixe ; long terme : tous variables.
- $PM = Q / L$ ; $Pm = dQ / dL$ ; Pm coupe PM à son maximum ; PT maximale quand Pm = 0.
- Loi des rendements factoriels décroissants.
- Stades : I (PM croissante), **II** (zone économique : PM décroissante, Pm ≥ 0), III (Pm < 0).
- Isoquantes ; $TMST = Pm_L / Pm_K$.
- Rendements d'échelle : Cobb-Douglas $\alpha + \beta$ > 1, = 1, < 1.
- Optimum : $TMST = w / r$ ⇔ $Pm_L / w = Pm_K / r$ ; sentier d'expansion.
- Tableau : $Pm = \Delta PT / \Delta L$ ; élasticité de la production $e = Pm / PM$ : > 1 au stade I, entre 0 et 1 au stade II, < 0 au stade III.
- Isoquantes : convexes (Cobb-Douglas), en L (Leontief, facteurs complémentaires), droites (facteurs parfaitement substituables) ; elles ne se coupent jamais.
- Fonction homogène de degré $h$ ($h = \alpha + \beta$) ; théorème d'Euler : avec rendements constants, payer chaque facteur à sa Pm épuise exactement le produit.
`,
    exercices: md`
### Exercice 2 — Tableau de production

Avec un capital fixe, la production selon le nombre de travailleurs est : 1 : 10 ; 2 : 24 ; 3 : 36 ; 4 : 44 ; 5 : 50 ; 6 : 50 ; 7 : 47. Calculez PM et Pm et repérez le début des rendements décroissants.

<details><summary>Voir le corrigé</summary>

Pm : 10 ; 14 ; 12 ; 8 ; 6 ; 0 ; −3. PM : 10 ; 12 ; 12 ; 11 ; 10 ; 8,33 ; 6,71. Les rendements marginaux décroissent à partir du **3e travailleur** ; la PT est maximale avec 5 ou 6 travailleurs ; le 7e fait baisser la production (stade III).

</details>

### Exercice 3 — Rendements d'échelle

Qualifiez les rendements d'échelle : a) $Q = 2K^{0{,}3}L^{0{,}5}$ ; b) $Q = K^{0{,}6}L^{0{,}6}$ ; c) $Q = 5K^{0{,}4}L^{0{,}6}$. Que se passe-t-il si l'on double tous les facteurs dans le cas b ?

<details><summary>Voir le corrigé</summary>

a) $0{,}8 < 1$ : décroissants. b) $1{,}2 > 1$ : croissants. c) $1$ : constants. Cas b : la production est multipliée par $2^{1{,}2} \approx 2{,}30$, soit plus que doublée.

</details>

### Exercice 4 — Une fonction de production de courte période

Avec un équipement fixe, la production d'une briqueterie de Settat est $Q = -L^3 + 15L^2$ (L : nombre d'ouvriers).
1. S'agit-il d'une fonction de courte ou de longue période ? Justifiez.
2. Déterminez PM et Pm, puis le maximum de la Pm, de la PM et de la PT.
3. Calculez l'élasticité de la production pour $L = 5$ et pour $L = 9$. Dans quel stade se trouve chaque point ?
4. Délimitez les trois zones de production. Pour quelle valeur de L la production redevient-elle nulle ?

<details><summary>Voir le corrigé</summary>

1. **Courte période** : un seul facteur (le travail) varie, l'équipement est fixe.
2. $PM = -L^2 + 15L$ et $Pm = -3L^2 + 30L$. Pm maximale : $-6L + 30 = 0$, donc $L = 5$ et $Pm = 75$. PM maximale : $-2L + 15 = 0$, donc $L = 7{,}5$ et $PM = 56{,}25$ (on vérifie que $Pm = 56{,}25$ : les deux courbes se coupent). PT maximale : $Pm = 0$, donc $L = 10$ et $PT = 500$.
3. $L = 5$ : $PM = 50$, $e = 75 / 50 = 1{,}5 > 1$ : **stade I**. $L = 9$ : $Pm = 27$, $PM = 54$, $e = 0{,}5$ : **stade II**.
4. Stade I : $0 < L < 7{,}5$ ; stade II (zone économique) : $7{,}5 \le L \le 10$ ; stade III : $L > 10$. $Q = L^2(15 - L)$ redevient nulle pour $L = 15$.

</details>

### Exercice 5 — Retrouver la fonction de production

Une entreprise a une fonction $Q = 5L^aK^b$. L'élasticité de la production par rapport au travail vaut 0,2 ; quand on multiplie les deux facteurs par 9, la production est multipliée par 3.
1. Déterminez $a$ et $b$, puis la nature des rendements d'échelle.
2. Écrivez le TMST.
3. Avec $w = 4$ et $r = 6$, quelle relation entre K et L vérifie la combinaison optimale ?
4. Si chaque facteur est payé à sa productivité marginale, quelle part de la production est distribuée ? Que reste-t-il ?

<details><summary>Voir le corrigé</summary>

1. L'élasticité par rapport au travail est l'exposant : $a = 0{,}2$. Le degré d'homogénéité vérifie $9^h = 3$, donc $h = 0{,}5$ et $b = 0{,}5 - 0{,}2 = 0{,}3$. $Q = 5L^{0{,}2}K^{0{,}3}$ : rendements d'échelle **décroissants** ($h < 1$).
2. $Pm_L = 0{,}2\,Q/L$ et $Pm_K = 0{,}3\,Q/K$, donc $TMST = \frac{0{,}2K}{0{,}3L} = \frac{2K}{3L}$.
3. $\frac{2K}{3L} = \frac{4}{6}$, donc $K = L$.
4. $L \times Pm_L + K \times Pm_K = 0{,}2Q + 0{,}3Q = 0{,}5Q$ : la moitié de la production rémunère les facteurs ; l'autre moitié reste à l'entrepreneur (profit), car les rendements sont décroissants.

</details>

### Exercice 6 — Complémentaires ou substituables ?

1. Une société de transport de Marrakech produit des trajets avec des bus (K) et des chauffeurs (L) : $Q = \min(K, L)$. Elle veut 30 trajets par jour, avec $w = 300$ DH et $r = 500$ DH par jour. Quelle combinaison et quel coût ? Que se passe-t-il si elle a 40 chauffeurs et 30 bus ?
2. Une ferme peut utiliser deux engrais parfaitement substituables : $Q = 2K + L$, avec des prix $r = 30$ et $w = 10$. Comment produire 100 unités au moindre coût ?

<details><summary>Voir le corrigé</summary>

1. Facteurs **complémentaires** : il faut $K = L = 30$. Coût : $300 \times 30 + 500 \times 30 = 24\,000$ DH. Avec 40 chauffeurs et 30 bus, on ne fait toujours que 30 trajets : 10 chauffeurs sont inutiles, la combinaison n'est **pas efficiente techniquement**.
2. Une unité de production coûte 10 DH avec L ($w / 1$) et 15 DH avec K ($r / 2$). On utilise **seulement L** : $L = 100$, coût 1 000 DH. L'optimum est un **coin** de l'isoquante, pas un point de tangence.

</details>
`,
    qcm: [
      { q: "À court terme :", choix: ["Tous les facteurs sont variables", "Au moins un facteur est fixe", "La production est constante", "Il n'y a pas de coûts"], bonne: 1, explication: "En général le capital." },
      { q: "La productivité marginale du travail est :", choix: ["Q / L", "dQ / dL", "L / Q", "Q × L"], bonne: 1, explication: "Production du dernier travailleur." },
      { q: "La Pm coupe la PM :", choix: ["À son minimum", "À son maximum", "Quand PT = 0", "Jamais"], bonne: 1, explication: "Propriété des grandeurs moyennes et marginales." },
      { q: "La production totale est maximale quand :", choix: ["PM est maximale", "Pm = 0", "Pm est maximale", "PM = 0"], bonne: 1, explication: "Au-delà, la Pm est négative." },
      { q: "Le producteur rationnel se situe :", choix: ["Au stade I", "Au stade II", "Au stade III", "Au point PT = 0"], bonne: 1, explication: "Zone économique." },
      { q: "Q = K^0,5 L^0,5 présente des rendements d'échelle :", choix: ["Croissants", "Constants", "Décroissants", "Nuls"], bonne: 1, explication: "0,5 + 0,5 = 1." },
      { q: "Le TMST est égal à :", choix: ["Pm_L / Pm_K", "w × r", "Q / L", "PM_L / PM_K"], bonne: 0, explication: "Pente de l'isoquante en valeur absolue." },
      { q: "À la combinaison optimale des facteurs :", choix: ["TMST = w / r", "TMST = r / w", "K = L", "Pm_L = 0"], bonne: 0, explication: "Tangence isoquante-isocoût." },
      { q: "La loi des rendements décroissants concerne :", choix: ["Tous les facteurs simultanément", "Un facteur variable ajouté à un facteur fixe", "Les prix", "La demande"], bonne: 1, explication: "Rendements factoriels." },
      { q: "Avec Q = 6L² − 0,2L³, la PM est maximale pour L égal à :", choix: ["10", "15", "20", "30"], bonne: 1, explication: "6 − 0,4L = 0." },
      { q: "Une élasticité de la production par rapport au travail égale à 1,5 indique :", choix: ["Le stade II", "Le stade I", "Le stade III", "Un rendement d'échelle constant"], bonne: 1, explication: "Au stade I la Pm dépasse la PM, donc Pm / PM > 1." },
      { q: "Avec des facteurs complémentaires (Leontief), l'isoquante a la forme :", choix: ["D'une droite", "D'un L", "D'une courbe convexe", "D'une parabole"], bonne: 1, explication: "Aucune substitution n'est possible entre les facteurs." },
      { q: "Selon le théorème d'Euler, avec des rendements d'échelle constants, payer chaque facteur à sa productivité marginale :", choix: ["Laisse un profit", "Épuise exactement le produit", "Coûte plus que la production", "Est impossible"], bonne: 1, explication: "La somme des rémunérations est égale à la production." },
      { q: "La production passe de 120 à 180 quand on passe de 2 à 3 ouvriers : la Pm du troisième ouvrier vaut :", choix: ["60", "40", "180", "120"], bonne: 0, explication: "Variation discrète : 180 moins 120, pour un ouvrier de plus." },
    ],
  },
  2: {
    titre: "L'équilibre du producteur à long terme et le sentier d'expansion",
    description: "Équilibre du producteur à long terme : isocoût, TMST = w/r, lagrangien, sentier d'expansion, fonction de coût et effet d'une hausse du salaire.",
    resume: md`
## L'essentiel — L'équilibre du producteur à long terme

- Isocoût : $wL + rK = C$ ; $K = C/r - (w/r)L$ ; pente $-w/r$ (prix relatif du travail).
- Hausse de $C$ : déplacement parallèle ; hausse de $w$ : pivot autour de $C/r$.
- Optimum : tangence isoquante-isocoût, $TMST = Pm_L / Pm_K = w / r$ ⇔ $Pm_L / w = Pm_K / r$.
- Lagrangien : $\mathcal{L} = f(K, L) + \lambda(C - wL - rK)$ ; $\lambda$ = productivité marginale du dirham.
- Cobb-Douglas $AK^\alpha L^\beta$ : $TMST = \frac{\beta}{\alpha}\frac{K}{L}$ ; part du budget au travail $\beta/(\alpha+\beta)$.
- Programme dual : demandes conditionnelles $L(Q)$, $K(Q)$ ; $CT_{LT}(Q) = wL(Q) + rK(Q)$.
- Sentier d'expansion : $K = \frac{\alpha}{\beta}\frac{w}{r}L$, droite passant par l'origine.
- Rendements croissants : CM de long terme décroissant ; constants : constant ; décroissants : croissant.
- Hausse de $w$ : substitution du capital au travail à production donnée.
- Profit maximal avec deux facteurs variables : $P \times Pm_L = w$ et $P \times Pm_K = r$ (facteurs rémunérés à leur productivité marginale) ; solution seulement si les rendements d'échelle sont décroissants.
`,
    exercices: md`
### Exercice 2 — Rendements décroissants et coût de long terme

Une entreprise a pour fonction de production $Q = K^{0{,}25}L^{0{,}25}$, avec $w = r = 4$. Déterminez le sentier d'expansion, la fonction de coût de long terme, le coût moyen et le coût marginal. Commentez.

<details><summary>Voir le corrigé</summary>

$TMST = K / L = w / r = 1$ : sentier d'expansion $K = L$. Alors $Q = L^{0{,}5}$, donc $L = K = Q^2$. $CT_{LT} = 4Q^2 + 4Q^2 = 8Q^2$ ; $CM = 8Q$ (croissant) ; $Cm = 16Q$. Les rendements d'échelle sont décroissants ($0{,}25 + 0{,}25 = 0{,}5 < 1$) : le coût moyen augmente avec la production (déséconomies d'échelle).

</details>

### Exercice 3 — Rendements croissants et économies d'échelle

Une entreprise produit selon $Q = KL$, avec $w = 2$ et $r = 8$. 1) Déterminez la combinaison qui produit 100 unités au moindre coût. 2) Établissez la fonction de coût de long terme et le coût moyen. Que se passe-t-il quand Q augmente ?

<details><summary>Voir le corrigé</summary>

1) $Pm_L = K$, $Pm_K = L$, $TMST = K / L = 2/8$, donc $K = L/4$. $L \times L/4 = 100 \Rightarrow L = 20$, $K = 5$ ; coût $= 2 \times 20 + 8 \times 5 = 80$.

2) $Q = L^2/4 \Rightarrow L = 2\sqrt{Q}$, $K = \sqrt{Q}/2$ ; $CT_{LT} = 4\sqrt{Q} + 4\sqrt{Q} = 8\sqrt{Q}$ (pour $Q = 100$ : 80 ✓). $CM = 8/\sqrt{Q}$ diminue quand Q augmente : rendements d'échelle croissants ($1 + 1 = 2$), donc économies d'échelle.

</details>

### Exercice 4 — Quand le budget ne suffit pas

Une menuiserie de Salé produit des tables selon $Q = 3K^{0{,}5}L^{0{,}5}$, avec $w = 8$ et $r = 2$ (en centaines de DH).
1. Déterminez la combinaison qui produit 120 tables au moindre coût et ce coût.
2. Le budget n'est en fait que de 240. Quelle est la combinaison optimale et la production maximale ?
3. Calculez le multiplicateur de Lagrange à cet optimum et interprétez-le.
4. Les tables se vendent 5 (centaines de DH). Calculez le profit.

<details><summary>Voir le corrigé</summary>

1. $TMST = K / L = w / r = 4$, donc $K = 4L$. $Q = 3\sqrt{4L^2} = 6L = 120$ : $L = 20$, $K = 80$. Coût : $8 \times 20 + 2 \times 80 = 320$.
2. Même condition $K = 4L$ ; budget : $8L + 2 \times 4L = 16L = 240$, donc $L = 15$ et $K = 60$. Production : $3\sqrt{900} = 90$ tables.
3. $Pm_L = 1{,}5\sqrt{K/L} = 3$, donc $\lambda = Pm_L / w = 3 / 8 = 0{,}375$ : une centaine de DH de budget en plus permettrait de produire environ 0,375 table de plus.
4. Profit : $5 \times 90 - 240 = 210$ (centaines de DH).

</details>

### Exercice 5 — La hausse du salaire

Une entreprise produit 40 unités selon $Q = K^{0{,}5}L^{0{,}5}$, avec $r = 4$. Le salaire passe de 1 à 4.
1. Déterminez la combinaison optimale et le coût avant la hausse.
2. Même question après la hausse, la production restant égale à 40.
3. Quel effet observez-vous ? Le coût a-t-il été multiplié par 4 ?

<details><summary>Voir le corrigé</summary>

1. $K / L = w / r = 1/4$, donc $K = L/4$ ; $Q = \sqrt{L^2/4} = L/2 = 40$ : $L = 80$, $K = 20$. Coût : $80 + 80 = 160$.
2. $K / L = 4/4 = 1$ ; $Q = L = 40$ : $L = 40$, $K = 40$. Coût : $160 + 160 = 320$.
3. **Effet de substitution** : le travail devenu plus cher est remplacé par du capital (L passe de 80 à 40, K de 20 à 40). Le coût n'est multiplié que par 2 et non par 4, justement parce que l'entreprise se substitue au facteur dont le prix a augmenté.

</details>

### Exercice 6 — Le profit avec deux facteurs variables

Une entreprise vend son produit 3 DH l'unité et produit selon $Q = 6K^{1/3}L^{1/3}$, avec $w = r = 4$.
1. Quelle est la nature des rendements d'échelle ? Le programme de maximisation du profit a-t-il une solution ?
2. Écrivez les conditions du premier ordre et calculez K, L et Q.
3. Calculez la recette, le coût et le profit. Vérifiez le théorème d'Euler.

<details><summary>Voir le corrigé</summary>

1. $1/3 + 1/3 = 2/3 < 1$ : rendements **décroissants**, le profit admet un maximum.
2. $3 \times 2K^{1/3}L^{-2/3} = 4$ et $3 \times 2K^{-2/3}L^{1/3} = 4$. En divisant : $K / L = 1$, donc $K = L$. Alors $6L^{-1/3} = 4$, $L^{1/3} = 1{,}5$, donc $L = K = 3{,}375$. $Q = 6 \times L^{2/3} = 6 \times 2{,}25 = 13{,}5$.
3. Recette : $3 \times 13{,}5 = 40{,}5$ ; coût : $4 \times 3{,}375 \times 2 = 27$ ; profit : $13{,}5$. Les facteurs reçoivent $27 = \frac{2}{3} \times 40{,}5$ : la part égale au degré d'homogénéité, le reste est le profit.

</details>
`,
    qcm: [
      { q: "La pente de la droite d'isocoût (K en ordonnée) est :", choix: ["-w / r", "-r / w", "C / r", "w × r"], bonne: 0, explication: "K = C/r - (w/r)L." },
      { q: "Une hausse du budget C, les prix des facteurs restant fixes :", choix: ["Fait pivoter l'isocoût", "Déplace l'isocoût parallèlement vers le haut", "Ne change rien", "Rend l'isocoût vertical"], bonne: 1, explication: "La pente -w/r est inchangée." },
      { q: "Une hausse du salaire w fait pivoter l'isocoût autour de :", choix: ["C / w", "C / r", "L'origine", "Le point optimal"], bonne: 1, explication: "La quantité maximale de capital C/r ne dépend pas de w." },
      { q: "À l'optimum du producteur :", choix: ["Pm_L = Pm_K", "Pm_L / w = Pm_K / r", "L = K", "w = r"], bonne: 1, explication: "Le dernier dirham rapporte autant dans les deux facteurs." },
      { q: "Le multiplicateur de Lagrange du programme primal mesure :", choix: ["Le salaire", "La production supplémentaire due à un dirham de budget en plus", "Le profit", "Le TMST"], bonne: 1, explication: "Productivité marginale du dirham." },
      { q: "Pour Q = K^0,5 L^0,5, le TMST vaut :", choix: ["L / K", "K / L", "K × L", "1"], bonne: 1, explication: "Pm_L / Pm_K = K / L." },
      { q: "Pour une Cobb-Douglas, le sentier d'expansion est :", choix: ["Une droite passant par l'origine", "Une hyperbole", "Une droite horizontale", "Une courbe en U"], bonne: 0, explication: "K = (α/β)(w/r)L." },
      { q: "Les demandes conditionnelles de facteurs expriment K et L en fonction :", choix: ["Du budget", "De la quantité produite et des prix des facteurs", "Du prix du produit", "Du profit"], bonne: 1, explication: "Programme de minimisation du coût." },
      { q: "Avec des rendements d'échelle croissants, le coût moyen de long terme est :", choix: ["Croissant", "Constant", "Décroissant", "Nul"], bonne: 2, explication: "Économies d'échelle." },
      { q: "À production constante, une hausse du salaire conduit l'entreprise à :", choix: ["Employer plus de travail", "Substituer du capital au travail", "Réduire les deux facteurs", "Ne rien changer"], bonne: 1, explication: "Le travail devient relativement plus cher." },
      { q: "Quand l'entreprise maximise son profit avec deux facteurs variables, chaque facteur est employé jusqu'à ce que :", choix: ["Sa productivité marginale soit nulle", "La valeur de sa productivité marginale égale son prix", "Sa productivité moyenne soit maximale", "Le TMST soit égal à 1"], bonne: 1, explication: "P fois Pm du travail égale w, et P fois Pm du capital égale r." },
      { q: "Le programme de maximisation du profit avec tous les facteurs variables a une solution si les rendements d'échelle sont :", choix: ["Croissants", "Constants", "Décroissants", "Quelconques"], bonne: 2, explication: "Sinon le profit augmenterait sans limite en augmentant tous les facteurs." },
      { q: "Si le budget est insuffisant pour produire la quantité visée, le producteur :", choix: ["Produit quand même la quantité visée", "Maximise sa production sous la contrainte de budget", "Arrête de produire", "Emprunte toujours"], bonne: 1, explication: "C'est le programme primal." },
      { q: "Après une hausse du salaire, à production constante, le coût minimal :", choix: ["Augmente moins que proportionnellement au salaire", "Augmente exactement comme le salaire", "Diminue", "Ne change pas"], bonne: 0, explication: "L'entreprise remplace une partie du travail par du capital." },
    ],
  },
  3: {
    titre: "Les coûts de production",
    description: "Coûts de production : coûts fixes et variables, coût moyen, coût marginal, seuils de fermeture et de rentabilité, coûts de long terme et économies d'échelle.",
    resume: md`
## L'essentiel — Les coûts

- Coût économique = coût comptable + coûts d'opportunité ; profit économique nul = rémunération normale.
- $CT = CF + CV$ ; $CM = CT / Q$ ; $CVM = CV / Q$ ; $CFM = CF / Q$ (décroissant) ; $Cm = dCT / dQ$ (sans CF).
- Le Cm coupe CVM et CM en leur **minimum** ; courbes en U.
- **Seuil de fermeture** = min CVM ; **seuil de rentabilité** = min CM ; entre les deux : produire à perte à court terme.
- Long terme : CMLT enveloppe ; économies puis déséconomies d'échelle ; taille minimale optimale ; monopole naturel.
- Coût économique = coût comptable + coûts d'opportunité ; on maximise le profit **économique**.
- Miroir des productivités : $CVM = w / PM_L$ et $Cm = w / Pm_L$ ; quand la Pm baisse, le Cm monte.
- Construire CT à partir de la production : exprimer $L$ en fonction de $Q$, puis $CT = rK_0 + wL(Q)$.
- Économies de gamme (variété des produits) et effet d'apprentissage (production cumulée) font aussi baisser les coûts ; les coûts irrécupérables n'entrent pas dans la décision.
`,
    exercices: md`
### Exercice 2 — Tableau de coûts

CF = 100. CV selon Q : 1 : 40 ; 2 : 70 ; 3 : 96 ; 4 : 132 ; 5 : 180. Calculez CT, CM, CVM et Cm.

<details><summary>Voir le corrigé</summary>

CT : 140 ; 170 ; 196 ; 232 ; 280. CM : 140 ; 85 ; 65,3 ; 58 ; 56. CVM : 40 ; 35 ; 32 ; 33 ; 36. Cm : 40 ; 30 ; 26 ; 36 ; 48. Le CVM est minimal à Q = 3 (32) ; le CM baisse encore jusqu'à Q = 5 car le CFM continue de diminuer.

</details>

### Exercice 3 — Produire ou fermer ?

Une entreprise a un CF de 500 ; à la quantité optimale, CV = 1 200 et la recette est de 1 400. Doit-elle produire à court terme ? Et si la recette tombait à 1 000 ?

<details><summary>Voir le corrigé</summary>

Recette 1 400 : profit $= 1\,400 - 1\,700 = -300$ ; fermer coûterait $-500$ : elle **produit** (perte réduite). Recette 1 000 : profit $= 1\,000 - 1\,700 = -700$, pire que $-500$ : elle doit **fermer** (la recette ne couvre pas le CV).

</details>

### Exercice 4 — Construire la fonction de coût

Un atelier produit selon $Q = 4K^{0{,}5}L^{0{,}5}$. À court terme, $K_0 = 9$ ; les prix des facteurs sont $w = 4$ et $r = 4$.
1. Exprimez L en fonction de Q, puis la fonction de coût total de courte période.
2. Déduisez CF, CV, CVM, CM et Cm.
3. Déterminez le minimum du CM et vérifiez qu'il est atteint quand $Cm = CM$.

<details><summary>Voir le corrigé</summary>

1. $Q = 4 \times 3 \times \sqrt{L} = 12\sqrt{L}$, donc $L = Q^2 / 144$. $CT = 4 \times 9 + 4 \times \frac{Q^2}{144} = 36 + \frac{Q^2}{36}$.
2. $CF = 36$ ; $CV = Q^2/36$ ; $CVM = Q/36$ ; $CM = Q/36 + 36/Q$ ; $Cm = Q/18$.
3. $\frac{dCM}{dQ} = \frac{1}{36} - \frac{36}{Q^2} = 0$ donc $Q^2 = 1\,296$ et $Q = 36$ ; $CM_{min} = 1 + 1 = 2$. Vérification : $Cm(36) = 36/18 = 2$ : le Cm coupe le CM en son minimum.

</details>

### Exercice 5 — Les deux seuils

$CT = Q^3 - 8Q^2 + 30Q + 50$.
1. Calculez le seuil de fermeture.
2. Montrez que le CM est minimal pour $Q = 5$ et donnez le seuil de rentabilité.
3. Le prix est de 20 : que fait l'entreprise à court terme ?
4. Le prix est de 30 : calculez la quantité produite et le profit.

<details><summary>Voir le corrigé</summary>

1. $CVM = Q^2 - 8Q + 30$, minimal pour $2Q - 8 = 0$, soit $Q = 4$ : $CVM_{min} = 14$. **Seuil de fermeture : 14.**
2. $Cm = 3Q^2 - 16Q + 30$. $Cm = CM$ donne $2Q^2 - 8Q = 50/Q$, soit $Q^3 - 4Q^2 - 25 = 0$, vérifiée pour $Q = 5$ ($125 - 100 - 25 = 0$). $CM(5) = 25 - 40 + 30 + 10 = 25 = Cm(5)$. **Seuil de rentabilité : 25.**
3. $14 < 20 < 25$ : elle **produit à perte** ; elle couvre ses coûts variables et une partie de ses 50 de coûts fixes, ce qui vaut mieux que fermer.
4. $Cm = 30$ : $3Q^2 - 16Q = 0$, donc $Q = 16/3 \approx 5{,}33$ (sur la partie croissante du Cm). $CT \approx 151{,}7 - 227{,}6 + 160 + 50 = 134{,}1$ ; recette $= 160$ ; profit $\approx 25{,}9$.

</details>

### Exercice 6 — Le taxi de M. Amine

M. Amine exploite un petit taxi à Fès. Sur l'année : recettes 120 000 DH ; carburant 40 000 DH ; entretien 10 000 DH ; location de l'agrément 24 000 DH. S'il travaillait comme chauffeur salarié, il gagnerait 36 000 DH par an. L'an dernier, il a payé 15 000 DH une formation qui ne peut servir qu'à ce métier.
1. Calculez le profit comptable et le profit économique.
2. La formation doit-elle entrer dans sa décision de continuer ? Pourquoi ?
3. Une application de réservation coûte 8 000 DH par an et augmenterait ses recettes de 6 000 DH. Doit-il l'adopter ?

<details><summary>Voir le corrigé</summary>

1. Profit comptable : $120\,000 - 40\,000 - 10\,000 - 24\,000 = 46\,000$ DH. Profit économique : $46\,000 - 36\,000 = 10\,000$ DH (on retire le coût d'opportunité de son travail). Il a raison de continuer.
2. **Non** : c'est un **coût irrécupérable**, payé quel que soit son choix futur.
3. **Non** : à la marge, l'application ajoute 8 000 DH de coûts pour 6 000 DH de recettes, soit une perte de 2 000 DH.

</details>
`,
    qcm: [
      { q: "Un loyer mensuel fixe est un coût :", choix: ["Variable", "Fixe", "Marginal", "D'opportunité seulement"], bonne: 1, explication: "Indépendant de la production." },
      { q: "Le coût marginal est :", choix: ["CT / Q", "dCT / dQ", "CF / Q", "CV / Q"], bonne: 1, explication: "Coût de la dernière unité." },
      { q: "La courbe de Cm coupe celle du CM :", choix: ["À son maximum", "À son minimum", "À l'origine", "Jamais"], bonne: 1, explication: "Relation moyen-marginal." },
      { q: "Le seuil de fermeture correspond :", choix: ["Au minimum du CM", "Au minimum du CVM", "Au maximum du Cm", "Au CF"], bonne: 1, explication: "En dessous, le CV n'est pas couvert." },
      { q: "Le seuil de rentabilité correspond :", choix: ["Au minimum du CM", "Au minimum du CVM", "Au minimum du CFM", "À CF = 0"], bonne: 0, explication: "Profit nul." },
      { q: "Le CFM :", choix: ["Augmente avec Q", "Diminue toujours avec Q", "Est constant", "Est égal au Cm"], bonne: 1, explication: "Le CF est réparti sur plus d'unités." },
      { q: "Pour CT = Q³ − 6Q² + 15Q + 32, le coût fixe est :", choix: ["15", "32", "6", "0"], bonne: 1, explication: "Terme constant." },
      { q: "Entre le seuil de fermeture et le seuil de rentabilité, l'entreprise :", choix: ["Ferme", "Produit à perte à court terme", "Fait un profit", "Double sa production"], bonne: 1, explication: "Elle couvre le CV et une partie du CF." },
      { q: "Des économies d'échelle se traduisent par :", choix: ["Un CMLT croissant", "Un CMLT décroissant", "Un CF nul", "Un Cm négatif"], bonne: 1, explication: "La taille réduit le coût unitaire." },
      { q: "Le coût économique ajoute au coût comptable :", choix: ["Les impôts", "Les coûts d'opportunité", "Les ventes", "La TVA"], bonne: 1, explication: "Ressources propres de l'entrepreneur." },
      { q: "À court terme, si le travail est le seul facteur variable, le coût marginal est égal à :", choix: ["w fois Pm du travail", "w divisé par la Pm du travail", "w divisé par la PM du travail", "Pm du travail divisée par w"], bonne: 1, explication: "Les courbes de coût sont le miroir des courbes de productivité." },
      { q: "Une laiterie qui produit lait, yaourts et beurre avec les mêmes camions bénéficie :", choix: ["D'économies d'échelle", "D'économies de gamme", "D'un effet d'apprentissage", "D'un coût irrécupérable"], bonne: 1, explication: "Les économies de gamme viennent de la variété des produits fabriqués ensemble." },
      { q: "L'effet d'apprentissage fait baisser le coût unitaire avec :", choix: ["La taille de l'usine", "La production cumulée", "Le prix du produit", "Le nombre de concurrents"], bonne: 1, explication: "Les salariés et l'organisation gagnent en expérience." },
      { q: "Un coût irrécupérable doit, dans une décision future :", choix: ["Être ajouté aux coûts", "Être ignoré", "Être divisé par deux", "Être compté comme une recette"], bonne: 1, explication: "Il est supporté quelle que soit la décision." },
    ],
  },
  4: {
    titre: "L'équilibre de l'entreprise en concurrence pure et parfaite",
    description: "Concurrence pure et parfaite : hypothèses, preneur de prix, P = Cm, profit, courbe d'offre, équilibre de long terme et nombre d'entreprises, exercices.",
    resume: md`
## L'essentiel — Concurrence pure et parfaite

- Hypothèses : atomicité, homogénéité, libre entrée et sortie, transparence, mobilité des facteurs.
- Entreprise preneuse de prix : demande horizontale ; $RM = Rm = P$.
- Maximisation du profit : $P = Cm$ sur la branche croissante ; $\pi = (P - CM) \times Q$.
- Offre de la firme : partie croissante du Cm au-dessus du min CVM ; offre du marché : somme horizontale.
- Long terme : entrées et sorties jusqu'à $P = Cm = CM_{min}$, profit économique nul ; $n = Q_d / q$.
- Efficacité allocative (P = Cm, surplus maximal) et productive (CM minimal).
- Second ordre : retenir l'intersection $P = Cm$ sur la partie **croissante** du Cm ; coût quadratique $CT = aQ^2 + bQ + CF$ : offre $q = (P - b)/2a$ pour $P \ge b$.
- Surplus du producteur $= RT - CV = \pi + CF$ : aire sous le prix et au-dessus de l'offre.
- Taxe forfaitaire : coût fixe en plus, même quantité à court terme ; taxe par unité : $P = Cm + t$, la quantité baisse.
`,
    exercices: md`
### Exercice 2 — Coût marginal linéaire

Une entreprise a $CT = Q^2 + 4Q + 36$. Le prix est de 24. Quantité, profit ? Quel est le seuil de rentabilité ?

<details><summary>Voir le corrigé</summary>

$Cm = 2Q + 4 = 24 \Rightarrow Q = \mathbf{10}$ ; $RT = 240$ ; $CT = 100 + 40 + 36 = 176$ ; profit $= \mathbf{64}$. $CM = Q + 4 + 36/Q$ minimal quand $1 - 36/Q^2 = 0 \Rightarrow Q = 6$ ; $CM_{min} = 6 + 4 + 6 = \mathbf{16}$ : seuil de rentabilité $P = 16$.

</details>

### Exercice 3 — Offre du marché

Le marché compte 50 entreprises identiques dont l'offre est $q = (P - 4)/2$ pour $P \ge 8$. La demande est $Q_d = 400 - 10P$. Trouvez l'équilibre.

<details><summary>Voir le corrigé</summary>

$Q_o = 50 \times (P - 4)/2 = 25P - 100$. $400 - 10P = 25P - 100 \Rightarrow P = \mathbf{14{,}29}$ environ ; $Q \approx 257$ ; chaque entreprise produit environ 5,14. Le prix est supérieur à 8 : les entreprises produisent bien.

</details>

### Exercice 4 — Une entreprise sans coût fixe

Une entreprise en concurrence parfaite a $CT = q^3 - 6q^2 + 20q$.
1. Calculez CM, CVM et Cm. Pourquoi CM et CVM sont-ils égaux ?
2. Déterminez le seuil de fermeture et écrivez la courbe d'offre.
3. Le prix est de 20 DH : quantité et profit ?

<details><summary>Voir le corrigé</summary>

1. $CM = CVM = q^2 - 6q + 20$ et $Cm = 3q^2 - 12q + 20$. Il n'y a **pas de coût fixe** : le coût moyen est égal au coût variable moyen ; le seuil de fermeture et le seuil de rentabilité se confondent.
2. $CVM$ minimal pour $2q - 6 = 0$, soit $q = 3$ et $CVM = 11$. L'offre est la partie du Cm située au-dessus de ce point : $P = 3q^2 - 12q + 20$ pour $P \ge 11$ ($q \ge 3$), et $q = 0$ si $P < 11$.
3. $3q^2 - 12q + 20 = 20$ donne $q = 4$ (on écarte $q = 0$). $CM(4) = 16 - 24 + 20 = 12$. Profit : $(20 - 12) \times 4 = 32$ DH.

</details>

### Exercice 5 — Taxe forfaitaire ou taxe par unité ?

Une entreprise concurrentielle a $CT = Q^2 + 6Q + 49$ et vend au prix de 26 DH.
1. Calculez la quantité produite et le profit.
2. L'État impose une taxe forfaitaire de 30 DH. Nouvelle quantité et nouveau profit ?
3. À la place, il impose une taxe de 4 DH par unité. Nouvelle quantité et nouveau profit ?
4. Quel est le prix d'équilibre de long terme sans taxe ?

<details><summary>Voir le corrigé</summary>

1. $Cm = 2Q + 6 = 26$, donc $Q = 10$. $CT = 100 + 60 + 49 = 209$ ; profit : $260 - 209 = 51$.
2. Le Cm ne change pas : $Q = 10$. Profit : $51 - 30 = 21$.
3. $2Q + 6 + 4 = 26$, donc $Q = 8$. $CT = 64 + 48 + 49 = 161$, taxe $= 32$ ; profit : $208 - 161 - 32 = 15$. La taxe par unité réduit la production.
4. $CM = Q + 6 + 49/Q$ est minimal pour $Q^2 = 49$, soit $Q = 7$ et $CM = 20$. Prix de long terme : **20 DH**.

</details>

### Exercice 6 — De 100 entreprises à l'équilibre de long terme

Un marché compte 100 entreprises identiques de coût $CT = q^2 + 2q + 16$. La demande est $Q_d = 1\,100 - 50P$.
1. Écrivez l'offre d'une entreprise et l'offre du marché.
2. Déterminez l'équilibre de court terme, la quantité et le profit de chaque entreprise.
3. Calculez le surplus du producteur d'une entreprise et vérifiez qu'il vaut profit + coût fixe.
4. Que se passe-t-il à long terme ? Calculez le prix, la quantité par entreprise et le nombre d'entreprises.

<details><summary>Voir le corrigé</summary>

1. $Cm = 2q + 2 = P$, donc $q = (P - 2)/2$ pour $P \ge 2$. Offre du marché : $Q_o = 100 \times \frac{P - 2}{2} = 50P - 100$.
2. $50P - 100 = 1\,100 - 50P$, donc $P = 12$ et $Q = 500$ ; chaque entreprise produit $q = 5$. Profit : $60 - (25 + 10 + 16) = 9$.
3. $SP = RT - CV = 60 - 35 = 25 = 9 + 16$ ✓.
4. Le profit positif attire de nouvelles entreprises. $CM = q + 2 + 16/q$ est minimal pour $q = 4$ ($CM = 10$). Long terme : $P = 10$, demande $1\,100 - 500 = 600$, chaque entreprise produit 4, donc $n = 600 / 4 = 150$ entreprises.

</details>
`,
    qcm: [
      { q: "En CPP, la recette marginale est égale :", choix: ["Au coût moyen", "Au prix", "À zéro", "À la recette totale"], bonne: 1, explication: "L'entreprise est preneuse de prix." },
      { q: "La condition de maximisation du profit en CPP est :", choix: ["P = CM", "P = Cm (Cm croissant)", "P = CVM", "RT = CT"], bonne: 1, explication: "Rm = Cm." },
      { q: "La courbe d'offre de court terme de l'entreprise est :", choix: ["Toute la courbe de Cm", "La partie croissante du Cm au-dessus du min CVM", "La courbe de CM", "Horizontale"], bonne: 1, explication: "En dessous, elle ferme." },
      { q: "À l'équilibre de long terme en CPP, le profit économique est :", choix: ["Maximal", "Nul", "Négatif", "Égal au CF"], bonne: 1, explication: "Libre entrée et sortie." },
      { q: "L'hypothèse d'homogénéité signifie que :", choix: ["Les entreprises sont de même taille", "Les produits sont identiques", "Les prix sont fixés par l'État", "Les coûts sont nuls"], bonne: 1, explication: "Seul le prix compte." },
      { q: "Si le prix est inférieur au minimum du CVM, l'entreprise :", choix: ["Produit plus", "Cesse de produire", "Augmente son prix", "Fait un profit"], bonne: 1, explication: "Seuil de fermeture." },
      { q: "Si P = 30, CM = 22 et Q = 10, le profit est :", choix: ["80", "300", "220", "8"], bonne: 0, explication: "(30 − 22) × 10." },
      { q: "À long terme, P = 15, chaque entreprise produit 4 et la demande est 700 : il y a :", choix: ["175 entreprises", "4 entreprises", "700 entreprises", "60 entreprises"], bonne: 0, explication: "700 / 4." },
      { q: "La demande adressée à une entreprise en CPP est :", choix: ["Décroissante", "Horizontale", "Verticale", "Croissante"], bonne: 1, explication: "Parfaitement élastique." },
      { q: "L'équilibre concurrentiel est efficace car :", choix: ["Le prix est maximal", "Le prix égale le coût marginal", "Le profit est maximal", "Il n'y a qu'un vendeur"], bonne: 1, explication: "Surplus total maximal." },
      { q: "Parmi les deux intersections entre le prix et la courbe de Cm en U, l'entreprise retient :", choix: ["Celle où le Cm est décroissant", "Celle où le Cm est croissant", "La plus petite quantité", "N'importe laquelle"], bonne: 1, explication: "C'est la condition du second ordre ; l'autre point est un minimum de profit." },
      { q: "Le surplus du producteur d'une entreprise est égal :", choix: ["Au profit", "Au profit plus le coût fixe", "À la recette totale", "Au coût variable"], bonne: 1, explication: "Il vaut RT moins CV." },
      { q: "Une taxe forfaitaire sur une entreprise concurrentielle, à court terme :", choix: ["Réduit sa production", "Ne change pas sa production", "Augmente sa production", "La fait toujours fermer"], bonne: 1, explication: "Elle augmente le coût fixe sans changer le coût marginal." },
      { q: "Avec CT = Q² + 4Q + 36, la courbe d'offre de l'entreprise est :", choix: ["q = (P − 4) / 2", "q = P / 2", "q = P − 4", "q = 2P + 4"], bonne: 0, explication: "On inverse P = Cm = 2Q + 4." },
    ],
  },
  5: {
    titre: "Le monopole et les structures de marché",
    description: "Monopole et structures de marché : barrières, Rm = Cm, indice de Lerner, perte sèche, discrimination par les prix, oligopole de Cournot et loi 104-12.",
    resume: md`
## L'essentiel — Monopole et structures de marché

- Monopole : un vendeur, pas de substitut proche ; barrières légales, techniques (monopole naturel), ressources, stratégiques.
- Demande $P = a - bQ$ : $Rm = a - 2bQ$ < P.
- Optimum : $Rm = Cm$, prix lu sur la demande ; zone élastique ; pas de courbe d'offre.
- Lerner $L = (P - Cm)/P = 1/|e|$ ; monopole : moins de quantité, prix plus élevé, perte sèche.
- Discrimination : 1er, 2e, 3e degré ; $Rm_1 = Rm_2 = Cm$ ; prix plus élevé sur le marché le moins élastique.
- Concurrence monopolistique, oligopole, duopole de Cournot (résultat intermédiaire), cartel, monopsone.
- Maroc : loi 104-12, Conseil de la concurrence (ententes, abus de position dominante, concentrations).
- Règle de majoration : $P = Cm / (1 - 1/|e|)$ ; le prix est d'autant plus au-dessus du Cm que la demande est peu élastique.
- Monopole à plusieurs usines : $Rm(Q_1 + Q_2) = Cm_1 = Cm_2$ ; taxe par unité : $Rm = Cm + t$ (demande linéaire, Cm constant : la moitié de la taxe passe dans le prix).
- Monopole naturel : tarification au coût marginal (perte à subventionner), au coût moyen, ou entreprise publique et gestion déléguée.
`,
    exercices: md`
### Exercice 2 — Monopole à coût marginal constant

Demande $P = 200 - 4Q$ ; $Cm = CM = 40$. Trouvez l'optimum du monopole, son profit et l'équilibre concurrentiel.

<details><summary>Voir le corrigé</summary>

$Rm = 200 - 8Q = 40 \Rightarrow Q_m = \mathbf{20}$ ; $P_m = 200 - 80 = \mathbf{120}$ ; profit $= (120 - 40) \times 20 = \mathbf{1\,600}$. Concurrence : $200 - 4Q = 40 \Rightarrow Q = 40$, $P = 40$. Perte sèche $= 80 \times 20 / 2 = 800$.

</details>

### Exercice 3 — Cournot

Deux entreprises, demande $P = 130 - Q$, $Cm = 10$ chacune. Dans le duopole de Cournot, chacune produit $(a - c)/3$. Calculez quantités, prix et profit de chacune, puis comparez avec un cartel.

<details><summary>Voir le corrigé</summary>

$q = (130 - 10)/3 = 40$ chacune ; $Q = 80$ ; $P = 50$ ; profit de chacune $= (50 - 10) \times 40 = \mathbf{1\,600}$. Cartel (monopole) : $130 - 2Q = 10 \Rightarrow Q = 60$, $P = 70$, profit total $3\,600$, soit $1\,800$ chacune : l'entente est plus rentable pour les entreprises, mais instable et interdite par le droit de la concurrence.

</details>

### Exercice 4 — Profit maximal ou recette maximale ?

Un monopole fait face à la demande $Q = 40 - P/2$ et a pour coût $CT = Q^2 + 20Q + 50$.
1. Écrivez la demande inverse, la recette marginale et le coût marginal.
2. Déterminez l'équilibre du monopole et son profit.
3. Calculez l'indice de Lerner et vérifiez-le avec l'élasticité.
4. Quelle quantité maximiserait la recette totale ? Quel serait alors le profit ?

<details><summary>Voir le corrigé</summary>

1. $P = 80 - 2Q$ ; $RT = 80Q - 2Q^2$ ; $Rm = 80 - 4Q$ ; $Cm = 2Q + 20$.
2. $80 - 4Q = 2Q + 20$ donne $Q = 10$ et $P = 60$. $CT = 100 + 200 + 50 = 350$ ; profit : $600 - 350 = 250$.
3. $Cm(10) = 40$ ; $L = (60 - 40)/60 = 1/3$. Élasticité : $|e| = \frac{1}{2} \times \frac{60}{10} = 3$ et $1/|e| = 1/3$ ✓.
4. $Rm = 0$ pour $Q = 20$ et $P = 40$ : recette de 800, coût $400 + 400 + 50 = 850$, soit une **perte** de 50. Maximiser la recette n'est pas maximiser le profit.

</details>

### Exercice 5 — La règle de majoration

Un laboratoire vend un médicament breveté avec un coût marginal constant de 30 DH. L'élasticité-prix de la demande est constante et vaut $-3$.
1. Quel prix fixe-t-il ? Calculez l'indice de Lerner.
2. Une taxe de 6 DH par boîte est créée. Nouveau prix ?
3. Comparez avec le cas d'une demande linéaire étudié dans le cours.

<details><summary>Voir le corrigé</summary>

1. $P = \frac{30}{1 - 1/3} = 45$ DH ; $L = (45 - 30)/45 = 1/3 = 1/|e|$ ✓.
2. Le coût marginal devient 36 : $P = 36 / (2/3) = 54$ DH. Le prix monte de 9 DH, **plus que la taxe**.
3. Avec une demande linéaire et un coût marginal constant, le prix ne monte que de la moitié de la taxe. Avec une élasticité constante, le monopole applique sa majoration à la taxe : elle est répercutée **plus qu'entièrement**.

</details>

### Exercice 6 — Deux usines

Un monopole fait face à $P = 200 - 2Q$. Il possède deux usines : $Cm_1 = 2Q_1$ et $Cm_2 = 4Q_2$.
1. Écrivez la condition de répartition optimale de la production.
2. Calculez la production de chaque usine, la production totale et le prix.
3. Pourquoi l'usine 1 produit-elle plus ?

<details><summary>Voir le corrigé</summary>

1. $Rm(Q) = Cm_1(Q_1) = Cm_2(Q_2)$, avec $Rm = 200 - 4Q$.
2. $Q_1 = Cm/2$ et $Q_2 = Cm/4$, donc $Q = 0{,}75\,Cm$. $200 - 4 \times 0{,}75\,Cm = Cm$ donne $Cm = 50$. $Q_1 = 25$, $Q_2 = 12{,}5$, $Q = 37{,}5$ et $P = 200 - 75 = 125$.
3. Son coût marginal augmente moins vite : pour un même coût marginal (50), elle produit deux fois plus. Si les coûts marginaux différaient, déplacer une unité vers l'usine la moins chère ferait baisser le coût total.

</details>
`,
    qcm: [
      { q: "La condition de maximisation du profit du monopole est :", choix: ["P = Cm", "Rm = Cm", "P = CM", "Rm = 0"], bonne: 1, explication: "Puis le prix est lu sur la demande." },
      { q: "Avec P = 100 − Q, la recette marginale est :", choix: ["100 − Q", "100 − 2Q", "50 − Q", "100"], bonne: 1, explication: "Pente double." },
      { q: "Par rapport à la concurrence, le monopole :", choix: ["Produit plus et moins cher", "Produit moins et plus cher", "Produit autant", "Vend à perte"], bonne: 1, explication: "D'où une perte sèche." },
      { q: "L'indice de Lerner est égal à :", choix: ["(P − Cm) / P", "(Cm − P) / Cm", "P / Cm", "Q / P"], bonne: 0, explication: "Égal à 1 / |e| à l'optimum." },
      { q: "Le monopole se situe dans la partie de la demande où :", choix: ["|e| < 1", "|e| > 1", "|e| = 0", "La demande est croissante"], bonne: 1, explication: "La Rm y est positive." },
      { q: "Un réseau de distribution d'eau est souvent un :", choix: ["Marché de CPP", "Monopole naturel", "Oligopole de Cournot", "Monopsone"], bonne: 1, explication: "Fortes économies d'échelle." },
      { q: "Des tarifs réduits pour les étudiants relèvent d'une discrimination du :", choix: ["Premier degré", "Deuxième degré", "Troisième degré", "Quatrième degré"], bonne: 2, explication: "Prix différents selon des groupes." },
      { q: "La concurrence monopolistique se caractérise par :", choix: ["Un seul vendeur", "De nombreuses firmes aux produits différenciés", "Deux firmes", "Un seul acheteur"], bonne: 1, explication: "Chamberlin, 1933." },
      { q: "Dans le duopole de Cournot, les entreprises choisissent :", choix: ["Leur prix", "Leur quantité", "Leur coût", "Leur demande"], bonne: 1, explication: "Bertrand : concurrence en prix." },
      { q: "Au Maroc, la loi relative à la liberté des prix et de la concurrence est la loi :", choix: ["31-08", "104-12", "17-95", "9-88"], bonne: 1, explication: "Appliquée par le Conseil de la concurrence." },
      { q: "Avec un coût marginal de 30 et une élasticité de la demande de −2, le monopole fixe un prix de :", choix: ["45", "60", "30", "90"], bonne: 1, explication: "P = Cm divisé par (1 − 1/2) = 60." },
      { q: "Un monopole à deux usines répartit sa production de sorte que :", choix: ["Chaque usine produise la même quantité", "Les coûts marginaux des deux usines soient égaux à la recette marginale", "L'usine la moins chère produise tout", "Les coûts moyens soient égaux"], bonne: 1, explication: "Sinon il serait rentable de déplacer la production vers l'usine la moins chère." },
      { q: "Si l'État impose à un monopole naturel de vendre au coût marginal :", choix: ["Il fait un profit élevé", "Il fait une perte qu'il faut subventionner", "Il ne produit rien", "Le prix augmente"], bonne: 1, explication: "Son coût marginal est inférieur à son coût moyen." },
      { q: "Une taxe forfaitaire sur un monopole qui reste rentable :", choix: ["Augmente le prix", "Ne change ni le prix ni la quantité", "Réduit la quantité", "Augmente la quantité"], bonne: 1, explication: "Elle ne modifie ni la recette marginale ni le coût marginal." },
    ],
  },
  6: {
    titre: "L'oligopole, la concurrence monopolistique et la théorie des jeux",
    description: "Oligopole et théorie des jeux : indice HHI, Cournot, Stackelberg, Bertrand, cartel et dilemme du prisonnier, concurrence monopolistique, avec exercices.",
    resume: md`
## L'essentiel — Oligopole, concurrence monopolistique et jeux

- Oligopole : petit nombre de firmes **interdépendantes** ; concentration : $CR_4$ et $HHI = \sum s_i^2$ (de 0 à 10 000).
- **Cournot** (quantités, choix simultanés) : fonctions de réaction ; avec $P = a - Q$ et $Cm = c$ : $q_i = (a - c)/3$ ; $n$ firmes : $(a - c)/(n + 1)$.
- Cournot se situe entre le monopole et la concurrence parfaite (quantité et prix).
- **Stackelberg** : le leader intègre la réaction du suiveur ; $q_L = (a - c)/2$, $q_S = (a - c)/4$ ; avantage au premier joueur.
- **Bertrand** (prix, produit homogène) : $P = Cm$ dès deux firmes (paradoxe), levé par les capacités et la différenciation.
- Jeux : stratégie dominante, équilibre de Nash ; cartel = dilemme du prisonnier, instable sauf jeu répété.
- Concurrence monopolistique : court terme $Rm = Cm$ ; long terme demande tangente au CM, $P = CM > Cm$, profit nul, capacité excédentaire.
- Monopsone : acheteur unique ; monopole bilatéral : prix fixé par la négociation.
- Maroc : loi 104-12 (modifiée par la loi 40-21), Conseil de la concurrence ; carburants : transaction de 1,84 milliard de DH (2023).
`,
    exercices: md`
### Exercice 2 — La guerre des promotions

Deux opérateurs télécoms décident chacun de lancer une baisse de prix ou de maintenir leurs tarifs. Profits annuels en millions de DH (opérateur A ; opérateur B) : les deux maintiennent : (50 ; 50) ; A baisse, B maintient : (65 ; 30) ; A maintient, B baisse : (30 ; 65) ; les deux baissent : (40 ; 40). 1) Chaque opérateur a-t-il une stratégie dominante ? 2) Quel est l'équilibre de Nash ? 3) Pourquoi parle-t-on de dilemme du prisonnier ?

<details><summary>Voir le corrigé</summary>

1) Pour A : si B maintient, baisser rapporte 65 > 50 ; si B baisse, baisser rapporte 40 > 30. **Baisser** est une stratégie dominante, et de même pour B par symétrie.

2) Équilibre de Nash : (baisser ; baisser), avec 40 chacun. Aucun opérateur ne gagne à changer seul (il obtiendrait 30).

3) Les deux opérateurs gagneraient 50 en maintenant leurs prix, mais la poursuite de l'intérêt individuel les conduit à 40 : le résultat est moins bon pour les deux joueurs (et meilleur pour les clients). Si le jeu se répète chaque année, la menace de représailles peut les inciter à maintenir leurs prix, ce que le droit de la concurrence surveille.

</details>

### Exercice 3 — Les salons de coiffure de Marrakech

Un salon a un coût fixe mensuel de 20 000 DH et un coût marginal constant de 40 DH par prestation. 1) Sa demande est $P = 100 - 0{,}02Q$ : calculez la quantité, le prix et le profit. 2) De nouveaux salons ouvrent et la demande devient $P = 80 - 0{,}02Q$. Montrez que l'on se trouve à l'équilibre de long terme de la concurrence monopolistique.

<details><summary>Voir le corrigé</summary>

1) $Rm = 100 - 0{,}04Q = 40 \Rightarrow Q = 1\,500$ ; $P = 100 - 30 = 70$ DH ; profit $= (70 - 40) \times 1\,500 - 20\,000 = 25\,000$ DH. Ce profit attire de nouveaux salons.

2) $Rm = 80 - 0{,}04Q = 40 \Rightarrow Q = 1\,000$ ; $P = 80 - 20 = 60$ DH. $CM = 40 + 20\,000 / 1\,000 = 60$ DH $= P$ : profit nul, plus d'incitation à entrer. Le prix (60) reste supérieur au coût marginal (40) et le coût moyen est encore décroissant : capacité excédentaire.

</details>

### Exercice 4 — Cournot ou cartel ?

Deux minoteries vendent la même farine ; la demande est $P = 100 - Q$ et chacune a un coût marginal constant de 10.
1. Calculez l'équilibre de Cournot (quantités, prix, profits).
2. Les deux minoteries forment un cartel et se partagent à parts égales la production de monopole. Calculez quantités, prix et profits.
3. La minoterie 2 respecte l'accord. Quelle quantité la minoterie 1 a-t-elle intérêt à produire ? Calculez les profits.
4. Concluez sur la stabilité du cartel.

<details><summary>Voir le corrigé</summary>

1. Fonction de réaction : $q_1 = (90 - q_2)/2$, et de même pour la firme 2. Par symétrie, $q = 90/3 = 30$ chacune, $Q = 60$, $P = 40$, profit $= (40 - 10) \times 30 = 900$ chacune.
2. Monopole : $Rm = 100 - 2Q = 10$, $Q = 45$, $P = 55$ ; chacune produit 22,5 et gagne $45 \times 22{,}5 = 1\,012{,}5$.
3. Meilleure réponse à $q_2 = 22{,}5$ : $q_1 = (90 - 22{,}5)/2 = 33{,}75$. $P = 100 - 56{,}25 = 43{,}75$ ; $\pi_1 = 33{,}75 \times 33{,}75 \approx 1\,139$ et $\pi_2 = 33{,}75 \times 22{,}5 \approx 759$.
4. Chaque membre gagne à **tricher** (1 139 contre 1 012,5) : le cartel est **instable**, c'est un dilemme du prisonnier. Il ne tient que par la surveillance, les sanctions entre membres ou la répétition du jeu ; il est de toute façon interdit par la loi 104-12.

</details>

### Exercice 5 — Bertrand avec des coûts différents

Deux entreprises vendent un produit homogène. La demande est $Q = 100 - P$. Les coûts marginaux sont $c_1 = 20$ et $c_2 = 30$. Elles se font concurrence en prix.
1. L'entreprise 2 peut-elle vendre à un prix inférieur à 30 ?
2. Quel prix l'entreprise 1 fixe-t-elle ? Quelle quantité vend-elle et quel est son profit ?
3. Pourquoi ne fixe-t-elle pas son prix de monopole ?

<details><summary>Voir le corrigé</summary>

1. **Non** : elle vendrait à perte.
2. L'entreprise 1 fixe un prix **juste en dessous de 30** : elle prend tout le marché, environ $Q = 70$ ; profit $\approx (30 - 20) \times 70 = 700$. L'entreprise 2 ne vend rien.
3. Son prix de monopole serait $(100 + 20)/2 = 60$ : à ce prix, l'entreprise 2 lui prendrait tout le marché en vendant à moins de 60. Elle est donc limitée par le coût de sa concurrente (**prix limite**).

</details>

### Exercice 6 — Le jeu des cimentiers

Deux cimenteries choisissent chacune un prix haut (H) ou bas (B). Les profits (en millions de DH, cimenterie 1 puis 2) sont : (H, H) : 50 et 50 ; (H, B) : 10 et 70 ; (B, H) : 70 et 10 ; (B, B) : 30 et 30.
1. Chaque cimenterie a-t-elle une stratégie dominante ?
2. Quel est l'équilibre de Nash ? Est-il le meilleur résultat pour les deux ?
3. Comment expliquer que, dans la réalité, des entreprises parviennent parfois à maintenir des prix hauts ? Que prévoit le droit marocain ?

<details><summary>Voir le corrigé</summary>

1. Oui, **B** : si l'autre choisit H, B rapporte 70 au lieu de 50 ; si l'autre choisit B, B rapporte 30 au lieu de 10.
2. L'équilibre de Nash est **(B, B)**, avec 30 chacune. Les deux gagneraient plus avec (H, H) : c'est le **dilemme du prisonnier**.
3. Le jeu est **répété** chaque année : une entreprise peut punir l'autre si elle baisse son prix, ce qui rend la coopération possible. Mais s'entendre sur les prix est une **entente** interdite par la loi 104-12 ; le Conseil de la concurrence peut prononcer de lourdes sanctions.

</details>
`,
    qcm: [
      { q: "Ce qui distingue l'oligopole des autres structures de marché est :", choix: ["Le produit différencié", "L'interdépendance stratégique entre les firmes", "L'absence de barrières à l'entrée", "Le prix égal au coût marginal"], bonne: 1, explication: "Chaque firme tient compte des réactions de ses rivales." },
      { q: "Quatre firmes ont 40 %, 30 %, 20 % et 10 % du marché. L'indice HHI vaut :", choix: ["100", "1 000", "3 000", "10 000"], bonne: 2, explication: "1 600 + 900 + 400 + 100." },
      { q: "Dans le modèle de Cournot, les firmes choisissent :", choix: ["Leurs prix simultanément", "Leurs quantités simultanément", "Leurs quantités l'une après l'autre", "Leurs prix l'une après l'autre"], bonne: 1, explication: "Concurrence en quantités, choix simultanés." },
      { q: "Avec P = 120 - Q et Cm = 30 pour deux firmes, chacune produit à l'équilibre de Cournot :", choix: ["22,5", "30", "45", "60"], bonne: 1, explication: "(120 - 30) / 3." },
      { q: "Une fonction de réaction est :", choix: ["Croissante", "Décroissante", "Constante", "Verticale"], bonne: 1, explication: "Plus la rivale produit, moins la firme produit." },
      { q: "Dans le modèle de Stackelberg, le leader :", choix: ["Produit moins que le suiveur", "Intègre la fonction de réaction du suiveur", "Fixe un prix égal au coût marginal", "Gagne moins qu'à l'équilibre de Cournot"], bonne: 1, explication: "Il décide en premier en anticipant la réaction du suiveur." },
      { q: "Le paradoxe de Bertrand conclut qu'avec deux firmes et un produit homogène :", choix: ["Le prix est celui du monopole", "Le prix est égal au coût marginal", "Les firmes s'entendent toujours", "La quantité est nulle"], bonne: 1, explication: "Chaque firme sous-cote l'autre jusqu'au coût marginal." },
      { q: "Un équilibre de Nash est une situation où :", choix: ["Les gains totaux sont maximaux", "Aucun joueur ne gagne à changer seul de stratégie", "Chaque joueur a une stratégie dominante", "Les joueurs coopèrent"], bonne: 1, explication: "Définition de l'équilibre de Nash." },
      { q: "Un cartel est instable parce que :", choix: ["Il est toujours découvert", "Chaque membre a intérêt à produire plus que son quota", "Les profits sont nuls", "Le prix est trop bas"], bonne: 1, explication: "Structure du dilemme du prisonnier." },
      { q: "À l'équilibre de long terme de la concurrence monopolistique :", choix: ["P = Cm et profit positif", "P = CM et P > Cm", "P = min CM", "P < CM"], bonne: 1, explication: "Demande tangente au coût moyen, profit nul, capacité excédentaire." },
      { q: "Dans un cartel de deux firmes, si l'une respecte le quota, l'autre a intérêt à :", choix: ["Respecter aussi le quota", "Produire davantage que son quota", "Arrêter de produire", "Augmenter son prix"], bonne: 1, explication: "Elle augmente son profit en trichant : le cartel est instable." },
      { q: "En concurrence à la Bertrand avec des coûts marginaux de 20 et 30, l'entreprise la plus efficace fixe un prix :", choix: ["De 20", "Juste en dessous de 30", "De 60", "De 25"], bonne: 1, explication: "Elle prend tout le marché sans laisser sa concurrente vendre." },
      { q: "Une stratégie dominante est une stratégie :", choix: ["Qui rapporte le plus quel que soit le choix de l'autre joueur", "Choisie par le leader", "Qui maximise les gains totaux", "Imposée par l'État"], bonne: 0, explication: "Dans le dilemme du prisonnier, chaque joueur a une stratégie dominante." },
      { q: "Par rapport à l'équilibre de Cournot, un cartel conduit à :", choix: ["Une production plus élevée", "Une production plus faible et un prix plus élevé", "Un prix égal au coût marginal", "Aucun changement"], bonne: 1, explication: "Le cartel se comporte comme un monopole." },
    ],
  },
};

export default chapitres;
