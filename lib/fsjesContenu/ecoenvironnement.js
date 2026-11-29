// Économie de l'Environnement (S6, filière Économétrie appliquée ; « Économie et environnement » de la filière Politiques économiques et territoires) — compléments par chapitre : description SEO, résumé, exercices 2 et 3, QCM.
const md = String.raw;

const chapitres = {
1: {
titre: "Environnement, ressources et défaillances du marché",
description: "Fonctions de l'environnement, externalités, biens publics et tragédie des communs, niveau optimal de pollution, valeur économique totale et loi-cadre 99-12.",
resume: md`
## L'essentiel — Environnement et marché

- Trois fonctions de l'environnement : **ressource**, **réceptacle** des rejets, **cadre de vie** et services.
- Externalité négative : $Cm_{social} = Cm_{privé} + Cm_{externe}$ ; le pollueur produit et pollue trop.
- **Bien public pur** (non rival, non excluable : climat) ; **ressource commune** (rivale, non excluable : nappe, pêche).
- Tragédie des communs (Hardin, 1968) ; gestion communautaire possible sous conditions (Ostrom).
- Niveau optimal de pollution : $Dm(E^*) = CmD(E^*)$, en général **non nul**.
- Niveau spontané $\bar{E}$ : là où $CmD = 0$.
- Taxe qui atteint l'optimum : $t = Dm(E^*)$.
- $VET$ = usage direct + usage indirect + option + existence + legs.
- Principe de précaution pour les dommages irréversibles ou très incertains.
- Maroc : **loi-cadre 99-12** (2014, pollueur-payeur, précaution), loi 11-03, loi 36-15 sur l'eau, loi 77-15 (sacs plastiques).
`,
exercices: md`
### Exercice 2 — Un oued pollué par une tannerie

Une tannerie rejette des effluents dans un oued. Coût marginal de dépollution : $CmD(E) = 90 - 3E$ ; dommage marginal pour les agriculteurs en aval : $Dm(E) = 1{,}5E$ ($E$ en tonnes, coûts en milliers de DH).

1. Calculez le niveau spontané et le niveau optimal des rejets.
2. Calculez le gain social net d'un passage à l'optimum.

<details><summary>Voir le corrigé</summary>

1. Spontané : $90 - 3E = 0$, $\bar{E} = $ **30 tonnes**. Optimum : $1{,}5E = 90 - 3E$, $E^* = $ **20 tonnes** ($Dm = CmD = 30$).
2. Dommage évité : $\int_{20}^{30} 1{,}5E\,dE = 0{,}75 (900 - 400) = 375$ ; coût de dépollution : $\frac{1}{2} \times 10 \times 30 = 150$ ; gain net : **225 milliers de DH**.

</details>

### Exercice 3 — Classer les composantes de la valeur

Pour une zone humide côtière, classez chaque élément dans la valeur économique totale.

1. Les revenus des pêcheurs qui y capturent des poissons.
2. La protection des terres voisines contre les submersions.
3. Le souhait d'habitants de Casablanca que les oiseaux migrateurs continuent d'y faire halte, sans jamais s'y rendre.
4. La possibilité d'y développer plus tard de l'écotourisme.

<details><summary>Voir le corrigé</summary>

1. **Usage direct**. 2. **Usage indirect** (service de régulation). 3. **Existence** (valeur de non-usage). 4. **Option**.

</details>
`,
qcm: [
{ q: "Une nappe phréatique sans règles de prélèvement est :", choix: ["Une ressource commune", "Un bien public pur", "Un bien de club", "Un bien privé"], bonne: 0, explication: "Rivale mais non excluable." },
{ q: "Le climat est un bien :", choix: ["Non rival et non excluable", "Rival et excluable", "Rival et non excluable", "Non rival et excluable"], bonne: 0, explication: "C'est un bien public pur mondial." },
{ q: "Le niveau optimal de pollution égalise :", choix: ["Le dommage marginal et le coût marginal de dépollution", "Le dommage total et le coût total", "Le prix et le coût moyen", "Les émissions et la production"], bonne: 0, explication: "Le coût social total est alors minimal." },
{ q: "Avec Dm = 2E et CmD = 120 - E, les émissions optimales valent :", choix: ["40", "60", "120", "80"], bonne: 0, explication: "2E = 120 - E." },
{ q: "Sans politique publique, un pollueur émet jusqu'au point où :", choix: ["Le coût marginal de dépollution est nul", "Le dommage marginal est nul", "Le dommage marginal égale le prix", "Les émissions sont nulles"], bonne: 0, explication: "Il ne fait aucun effort de dépollution." },
{ q: "La tragédie des communs a été décrite par :", choix: ["Garrett Hardin", "Elinor Ostrom", "Arthur Pigou", "Ronald Coase"], bonne: 0, explication: "En 1968 ; Ostrom en a montré les solutions communautaires." },
{ q: "La valeur d'existence d'un actif naturel est :", choix: ["Une valeur de non-usage", "Une valeur d'usage direct", "Une valeur d'usage indirect", "Le prix de marché du bien"], bonne: 0, explication: "Satisfaction de savoir qu'il existe sans l'utiliser." },
{ q: "La charte nationale de l'environnement et du développement durable est la loi-cadre :", choix: ["99-12", "36-15", "03-22", "51-17"], bonne: 0, explication: "Promulguée en 2014." },
{ q: "Le principe pollueur-payeur vise à :", choix: ["Faire supporter au pollueur le coût social de sa pollution", "Interdire toute activité industrielle", "Subventionner les pollueurs", "Indemniser l'État pour ses dépenses"], bonne: 0, explication: "C'est l'internalisation de l'externalité." },
{ q: "L'arganeraie a été reconnue réserve de biosphère par l'UNESCO en :", choix: ["1998", "2018", "1975", "2010"], bonne: 0, explication: "C'est l'une des réserves de biosphère du Maroc." },
],
},
2: {
titre: "L'évaluation monétaire de l'environnement",
description: "Consentement à payer, coûts de transport, prix hédoniques, évaluation contingente et ses biais, analyse coûts-avantages et taux d'actualisation de Ramsey.",
resume: md`
## L'essentiel — Évaluer l'environnement

- Objectif : mesurer ce que les personnes sont prêtes à sacrifier (CAP) ou à recevoir (CAR), pour ne pas compter l'environnement pour zéro.
- CAR souvent supérieur au CAP ; on retient en général le CAP.
- **Préférences révélées** : coûts de transport (demande d'un site, surplus des visiteurs), prix hédoniques (régression du prix des logements), dépenses de protection, coûts de remplacement.
- **Préférences déclarées** : évaluation contingente (question référendaire), choix expérimentaux.
- Biais : hypothétique, stratégique, effet d'inclusion.
- ACB : $VAN = \sum_t \frac{A_t - C_t}{(1+r)^t}$ ; flux constant : $VAN = -I + (A - C)\frac{1-(1+r)^{-T}}{r}$.
- Toujours raisonner par rapport à la **situation de référence** et tester la sensibilité.
- Règle de **Ramsey** : $r = \delta + \eta g$.
- Stern (2006) : taux bas, action rapide ; Nordhaus : taux plus élevé, action progressive ; taux décroissant pour les horizons longs.
`,
exercices: md`
### Exercice 2 — Le poids du futur

Un programme de protection du littoral évite un dommage de 500 millions de DH dans 60 ans.

1. Calculez la valeur actuelle de ce dommage évité à 1,5 %, à 4 % et à 8 %.
2. Le programme coûte 50 millions de DH aujourd'hui. Pour quels taux est-il justifié ?

<details><summary>Voir le corrigé</summary>

1. À 1,5 % : $500 / 1{,}015^{60} \approx $ **204,6 millions** ; à 4 % : $500 / 1{,}04^{60} \approx $ **47,5 millions** ; à 8 % : $500 / 1{,}08^{60} \approx $ **4,9 millions**.
2. Il est justifié à 1,5 % (204,6 > 50), à peine non justifié à 4 % (47,5 < 50) et nettement rejeté à 8 %. Pour un projet de très long terme, le choix du taux décide du résultat.

</details>

### Exercice 3 — Prix hédoniques

Une régression sur 800 ventes d'appartements à Mohammedia donne : $\ln P = 10{,}2 + 0{,}011\,S - 0{,}05\,D$, où $S$ est la surface (m²) et $D$ une variable qui vaut 1 si l'appartement est à moins de 500 m d'une zone industrielle polluante.

1. De combien un appartement proche de la zone industrielle est-il moins cher, à surface égale ?
2. Pour un appartement de 900 000 DH, quelle valeur les acheteurs accordent-ils à l'éloignement de la pollution ?

<details><summary>Voir le corrigé</summary>

1. $e^{-0{,}05} - 1 \approx $ **-4,88 %**.
2. $0{,}0488 \times 900\,000 \approx $ **43 900 DH** : c'est une borne de la valeur que les acheteurs attachent à un air moins pollué (elle ne capte pas les effets sur ceux qui ne déménagent pas).

</details>
`,
qcm: [
{ q: "Le consentement à payer mesure :", choix: ["La somme maximale qu'une personne paierait pour une amélioration", "Le prix de marché d'un bien environnemental", "La taxe payée par le pollueur", "Le coût de dépollution"], bonne: 0, explication: "Il sert de mesure monétaire de la valeur." },
{ q: "La méthode des coûts de transport sert surtout à mesurer :", choix: ["La valeur récréative d'un site naturel", "La valeur d'existence d'une espèce", "Le dommage climatique", "Le prix des permis"], bonne: 0, explication: "Les frais d'accès jouent le rôle d'un prix." },
{ q: "La méthode des prix hédoniques utilise :", choix: ["Le prix des logements selon leurs caractéristiques environnementales", "Les déclarations des personnes interrogées", "Les coûts de construction d'une digue", "Les taux d'intérêt"], bonne: 0, explication: "Une régression isole la part du prix due à l'environnement." },
{ q: "L'évaluation contingente est une méthode :", choix: ["De préférences déclarées", "De préférences révélées", "De coût de remplacement", "De prix de marché"], bonne: 0, explication: "On interroge directement les personnes sur un scénario." },
{ q: "Le biais hypothétique consiste à :", choix: ["Déclarer plus qu'on ne paierait vraiment", "Refuser de répondre", "Payer plus qu'annoncé", "Confondre deux biens"], bonne: 0, explication: "Le paiement n'est pas réel." },
{ q: "Selon la règle de Ramsey avec delta = 1 %, eta = 2 et g = 1,5 %, le taux vaut :", choix: ["4 %", "3,5 %", "2,5 %", "5 %"], bonne: 0, explication: "1 + 2 x 1,5." },
{ q: "Un taux d'actualisation élevé :", choix: ["Réduit le poids des dommages lointains", "Augmente le poids des dommages lointains", "N'a pas d'effet sur la VAN", "Favorise toujours les projets environnementaux"], bonne: 0, explication: "Les flux lointains sont fortement réduits." },
{ q: "Le rapport Stern de 2006 retenait un taux de préférence pure pour le présent de :", choix: ["0,1 %", "5 %", "10 %", "3 %"], bonne: 0, explication: "Ce qui donne un taux d'actualisation bas." },
{ q: "Dans une analyse coûts-avantages, l'avantage d'un projet se mesure :", choix: ["Par rapport à la situation sans le projet", "Par rapport à l'année précédente", "Par le seul chiffre d'affaires", "Par le coût d'investissement"], bonne: 0, explication: "C'est la situation de référence." },
{ q: "Compter à la fois la hausse du prix des logements et le gain de santé qui l'explique est :", choix: ["Un double comptage", "Une bonne pratique", "Une valeur d'option", "Une actualisation"], bonne: 0, explication: "Le même avantage apparaît deux fois." },
],
},
3: {
titre: "Les instruments de la politique environnementale",
description: "Normes, écotaxes, subventions et Coase, principe équimarginal, norme uniforme contre taxe, double dividende, loi 77-15 et redevances de la loi 36-15.",
resume: md`
## L'essentiel — Instruments de la politique environnementale

- Quatre familles : **réglementation** (normes, interdictions), **instruments économiques** (taxes, redevances, permis), **négociation**, **information**.
- **Principe équimarginal** : réduction totale au moindre coût si $CmD_1 = CmD_2 = \dots$
- Norme uniforme : objectif atteint, mais trop cher si les coûts diffèrent.
- Taxe $t$ : chaque pollueur choisit $CmD_i = t$, donc respecte le principe sans que l'État connaisse les coûts.
- Taxe : efficacité statique, **incitation dynamique** à innover, recettes ; mais quantité incertaine, effet régressif, fuites.
- **Double dividende** : écotaxe dont les recettes baissent d'autres impôts ; le second dividende est discuté.
- La taxe payée est un **transfert**, pas un coût social.
- Subvention à la dépollution : même incitation marginale, mais peut attirer de nouveaux pollueurs et contredit le pollueur-payeur.
- Maroc : loi 11-03, évaluation environnementale (loi 49-17), loi **77-15** (sacs plastiques, juillet 2016), redevances de prélèvement et de déversement (loi 36-15).
`,
exercices: md`
### Exercice 2 — Trois carrières et une taxe

Trois carrières émettent des poussières. Coûts marginaux de dépollution : $CmD_1 = q_1$, $CmD_2 = 2q_2$, $CmD_3 = 4q_3$. L'objectif est de dépolluer 70 tonnes au total.

1. Quelle taxe atteint l'objectif ? Répartissez la dépollution.
2. Calculez le coût total et comparez avec une norme uniforme.

<details><summary>Voir le corrigé</summary>

1. $q_1 = t$, $q_2 = \frac{t}{2}$, $q_3 = \frac{t}{4}$ ; $t\left(1 + \frac{1}{2} + \frac{1}{4}\right) = 1{,}75\,t = 70$, donc $t = $ **40** ; $q_1 = 40$, $q_2 = 20$, $q_3 = 10$.
2. Coûts totaux ($\frac{q^2}{2}$, $q^2$, $2q^2$) : $800 + 400 + 200 = $ **1 400**. Norme uniforme ($q = \frac{70}{3} \approx 23{,}33$ chacune) : $\frac{23{,}33^2}{2} + 23{,}33^2 + 2 \times 23{,}33^2 = 3{,}5 \times 544{,}4 \approx $ **1 906** : la taxe économise environ 506.

</details>

### Exercice 3 — Taxe ou subvention ?

Une autorité hésite entre une taxe de 50 DH par tonne émise et une subvention de 50 DH par tonne dépolluée, pour des usines qui émettent chacune 200 tonnes sans effort.

1. Montrez que l'incitation marginale est la même.
2. Pourquoi les deux instruments n'ont-ils pas le même effet à long terme sur le nombre d'usines ?

<details><summary>Voir le corrigé</summary>

1. Avec la taxe, une tonne émise en plus coûte 50 DH de taxe ; avec la subvention, une tonne émise en plus fait perdre 50 DH de subvention. Dans les deux cas, l'usine dépollue tant que $CmD < 50$.
2. La taxe **réduit** le profit des pollueurs : les moins rentables sortent et peu d'usines nouvelles entrent. La subvention **augmente** le profit : elle peut attirer de nouvelles usines, et les émissions totales du secteur peuvent même augmenter. Elle est en outre payée par le contribuable, et non par le pollueur.

</details>
`,
qcm: [
{ q: "Le principe équimarginal exige que :", choix: ["Les coûts marginaux de dépollution soient égaux entre pollueurs", "Chaque pollueur dépollue la même quantité", "Les dommages soient nuls", "La taxe soit nulle"], bonne: 0, explication: "C'est la condition du moindre coût total." },
{ q: "Avec une taxe t par tonne, une entreprise dépollue jusqu'à ce que :", choix: ["Son coût marginal de dépollution égale t", "Ses émissions soient nulles", "Son profit soit maximal sans tenir compte de t", "Son coût moyen égale t"], bonne: 0, explication: "Au-delà, dépolluer coûte plus que la taxe évitée." },
{ q: "Une norme uniforme imposée à des entreprises aux coûts différents :", choix: ["Atteint l'objectif à un coût trop élevé", "Atteint l'objectif au moindre coût", "N'atteint jamais l'objectif", "Ne coûte rien"], bonne: 0, explication: "Elle viole le principe équimarginal." },
{ q: "L'incitation dynamique d'une taxe vient de ce que :", choix: ["L'entreprise paie sur chaque tonne restante", "La taxe diminue avec le temps", "La taxe est remboursée", "L'entreprise ne paie rien une fois la norme atteinte"], bonne: 0, explication: "Elle a toujours intérêt à innover." },
{ q: "Pour la société, la taxe environnementale payée par les entreprises est :", choix: ["Un transfert", "Une ressource détruite", "Un coût de dépollution", "Un dommage"], bonne: 0, explication: "Elle passe des entreprises à l'État." },
{ q: "Le double dividende désigne :", choix: ["Un gain environnemental et un gain d'efficacité fiscale", "Deux taxes sur le même produit", "Le dividende versé par une entreprise verte", "Deux subventions cumulées"], bonne: 0, explication: "Les recettes servent à baisser des impôts qui faussent les choix." },
{ q: "La loi qui interdit les sacs en plastique au Maroc est la loi :", choix: ["77-15", "36-15", "99-12", "11-03"], bonne: 0, explication: "En vigueur depuis juillet 2016." },
{ q: "Au Maroc, les redevances de prélèvement et de déversement d'eau sont prévues par :", choix: ["La loi 36-15 sur l'eau", "La loi 104-12", "La loi 31-08", "Le Code du travail"], bonne: 0, explication: "Elles sont perçues par les agences de bassins hydrauliques." },
{ q: "Une subvention par tonne dépolluée peut augmenter les émissions totales parce que :", choix: ["Elle attire de nouveaux pollueurs dans le secteur", "Elle supprime l'incitation marginale", "Elle est payée par les pollueurs", "Elle réduit le profit"], bonne: 0, explication: "Elle rend l'activité plus rentable." },
{ q: "Le théorème de Coase s'applique surtout lorsque :", choix: ["Les parties sont peu nombreuses et les coûts de négociation faibles", "La pollution touche des millions de personnes", "Les droits de propriété sont flous", "L'État fixe une taxe"], bonne: 0, explication: "Il suppose une négociation facile." },
],
},
4: {
titre: "Les marchés de droits d'émission et le prix du carbone",
description: "Plafonnement et échange, prix des permis, allocation gratuite ou enchères, prix ou quantités (Weitzman), SEQE européen et MACF pour les engrais marocains.",
resume: md`
## L'essentiel — Permis et prix du carbone

- **Plafonnement et échange** : plafond total, permis échangeables, restitution d'un permis par tonne émise.
- Équilibre : $CmD_i = p$ pour tous et émissions totales = plafond ; principe équimarginal respecté.
- L'**allocation initiale** ne change pas la dépollution de chacun, seulement la répartition des coûts.
- Un permis gratuit a un **coût d'opportunité** (on renonce à le vendre).
- Gratuité : acceptabilité, protection contre les fuites ; enchères : recettes, pollueur-payeur.
- **Weitzman (1974)** : dommage marginal raide → fixer la quantité ; dommage marginal plat → fixer le prix (argument pour la taxe carbone).
- **SEQE** européen lancé en 2005 ; prix longtemps faible, puis plafond réduit et réserve de stabilité.
- **MACF** : phase définitive le 1er janvier 2026, six secteurs (acier, aluminium, ciment, engrais, hydrogène, électricité), premières obligations financières en 2027, déduction du prix du carbone payé à l'origine.
- Coût MACF $= \text{tonnes exportées} \times \text{contenu en CO}_2 \times (\text{prix UE} - \text{prix payé à l'origine})$.
- Maroc : exposition concentrée sur les engrais ; réponses : décarboner, prix national du carbone, article 6 de l'Accord de Paris.
`,
exercices: md`
### Exercice 2 — Plafond plus strict

Reprenez deux usines de 100 tonnes chacune avec $CmD_A = 2a$ et $CmD_B = 6b$. L'autorité abaisse le plafond à 90 tonnes.

1. Calculez le nouveau prix des permis et la dépollution de chaque usine.
2. Calculez le coût total de dépollution.

<details><summary>Voir le corrigé</summary>

1. Dépollution totale : $200 - 90 = 110$ ; $\frac{2p}{3} = 110$, donc $p = $ **165** ; $a = 82{,}5$, $b = 27{,}5$.
2. $82{,}5^2 + 3 \times 27{,}5^2 = 6\,806{,}25 + 2\,268{,}75 = $ **9 075 milliers de DH**. Passer de 80 à 110 tonnes dépolluées fait presque doubler le coût (4 800 → 9 075) : les coûts marginaux sont croissants.

</details>

### Exercice 3 — Gratuité ou enchères ?

Dans la situation de l'exercice 2, comparez le coût net de chaque usine si les 90 permis sont vendus aux enchères au prix d'équilibre, puis s'ils sont distribués gratuitement à raison de 45 chacune.

<details><summary>Voir le corrigé</summary>

- **Enchères** : A émet $100 - 82{,}5 = 17{,}5$ tonnes et paie $17{,}5 \times 165 = 2\,887{,}5$ ; coût net $6\,806{,}25 + 2\,887{,}5 = $ **9 693,75**. B émet 72,5 tonnes et paie $11\,962{,}5$ ; coût net $2\,268{,}75 + 11\,962{,}5 = $ **14 231,25**. L'État encaisse 14 850.
- **Gratuité (45 chacune)** : A vend $45 - 17{,}5 = 27{,}5$ permis, soit $4\,537{,}5$ ; coût net $6\,806{,}25 - 4\,537{,}5 = $ **2 268,75**. B achète 27,5 permis ; coût net $2\,268{,}75 + 4\,537{,}5 = $ **6 806,25**.

Dans les deux cas, la dépollution est la même (82,5 et 27,5) : seule la répartition des charges change.

</details>
`,
qcm: [
{ q: "Un marché de permis d'émission fixe :", choix: ["La quantité totale d'émissions", "Le prix de chaque tonne émise", "Le profit des entreprises", "Le taux d'actualisation"], bonne: 0, explication: "Le prix résulte des échanges." },
{ q: "À l'équilibre d'un marché de permis, chaque entreprise dépollue jusqu'à :", choix: ["Égaliser son coût marginal de dépollution et le prix du permis", "Annuler ses émissions", "Vendre tous ses permis", "Égaliser son coût moyen et le prix"], bonne: 0, explication: "C'est le principe équimarginal." },
{ q: "La répartition initiale gratuite des permis influence :", choix: ["La répartition des coûts entre entreprises", "La dépollution de chaque entreprise", "Le plafond total", "Le prix d'équilibre"], bonne: 0, explication: "Le résultat d'efficacité n'en dépend pas." },
{ q: "Avec a = p/2, b = p/6 et une dépollution totale de 80, le prix des permis vaut :", choix: ["120", "80", "60", "240"], bonne: 0, explication: "2p/3 = 80." },
{ q: "Selon Weitzman, si le dommage marginal est presque constant, il vaut mieux :", choix: ["Fixer un prix", "Fixer une quantité", "Ne rien faire", "Interdire la production"], bonne: 0, explication: "Se tromper sur la quantité coûte alors peu." },
{ q: "Le système européen d'échange de quotas a été lancé en :", choix: ["2005", "1997", "2015", "2026"], bonne: 0, explication: "Il couvre électricité, industrie lourde et aviation intra-européenne." },
{ q: "La phase définitive du MACF a commencé le :", choix: ["1er janvier 2026", "1er octobre 2023", "1er janvier 2030", "1er janvier 2005"], bonne: 0, explication: "Après une période transitoire de déclaration." },
{ q: "Parmi les secteurs couverts par le MACF figure :", choix: ["Les engrais", "Le textile", "L'automobile", "Le tourisme"], bonne: 0, explication: "Avec acier, aluminium, ciment, hydrogène et électricité." },
{ q: "Les fuites de carbone désignent :", choix: ["Le déplacement des émissions vers des pays sans prix du carbone", "Les fuites de gaz dans les pipelines", "La baisse du prix des permis", "La vente de permis à l'étranger"], bonne: 0, explication: "Les émissions sont déplacées, pas réduites." },
{ q: "Un prix national du carbone déductible du MACF permet surtout :", choix: ["De garder au Maroc une partie des recettes", "De supprimer toute charge pour l'exportateur", "D'augmenter la charge totale", "De sortir du champ de l'Accord de Paris"], bonne: 0, explication: "La charge totale reste la même, mais une partie va au budget national." },
],
},
5: {
titre: "Les ressources naturelles : eau, pêche et ressources épuisables",
description: "Croissance logistique et rendement maximal durable, accès libre et rente de Gordon-Schaefer, quotas, règle de Hotelling et rareté de l'eau au Maroc (loi 36-15).",
resume: md`
## L'essentiel — Ressources naturelles

- **Renouvelable** (poissons, forêts, nappes rechargées) ou **épuisable** (minerais, hydrocarbures, nappes fossiles).
- Croissance logistique : $G(S) = rS\left(1 - \frac{S}{K}\right)$, maximale en $S = \frac{K}{2}$.
- **RMD** $= \frac{rK}{4}$ ; capture $H = qES$, effort $E = \frac{H}{qS}$.
- Accès libre : rente nulle, $S = \frac{c}{pq}$ ; surexploitation si ce stock est inférieur à $\frac{K}{2}$.
- Rendement économique maximal : $S = \frac{K}{2}\left(1 + \frac{c}{pqK}\right)$ ; moins d'effort, rente maximale.
- Instruments : TAC et quotas, licences, repos biologique, tailles minimales, aires protégées ; stratégie **Halieutis** (2009).
- **Hotelling (1931)** : $p_t - c = (p_0 - c)(1+r)^t$ ; la rente croît au taux d'intérêt.
- Eau au Maroc : environ 600 à 650 m³ par habitant et par an (2 560 en 1960), sous le seuil de pénurie de 1 000 m³.
- **Loi 36-15** (2016) : domanialité, agences de bassins, autorisations, redevances.
- Dessalement : environ 1,3 milliard de m³ par an visé en 2030 pour l'eau potable ; coût énergétique, effet rebond de l'irrigation subventionnée.
`,
exercices: md`
### Exercice 2 — Une pêcherie de sardines

Pour un stock avec $r = 0{,}5$ et $K = 2\,000\,000$ t, la capture est $H = 0{,}00001\,E\,S$. Le prix est de 4 000 DH par tonne et le coût d'un jour de mer de 20 000 DH.

1. Calculez le RMD.
2. Calculez le stock et la capture en accès libre. La pêcherie est-elle surexploitée ?

<details><summary>Voir le corrigé</summary>

1. $RMD = \frac{0{,}5 \times 2\,000\,000}{4} = $ **250 000 t**, pour un stock de 1 000 000 t.
2. $S = \frac{20\,000}{4\,000 \times 0{,}00001} = $ **500 000 t** ; capture : $0{,}5 \times 500\,000 \times (1 - 0{,}25) = $ **187 500 t**. Le stock est à la moitié du niveau du RMD : la pêcherie est **surexploitée** (on pêche 25 % de moins que le RMD).

</details>

### Exercice 3 — La règle de Hotelling

Le prix d'un minerai est aujourd'hui de 800 DH par tonne, son coût d'extraction de 500 DH. Le taux d'intérêt est de 4 %.

1. Quelle est la rente aujourd'hui et dans 15 ans ?
2. Un substitut sera disponible à 1 200 DH par tonne. Dans combien d'années environ le prix l'atteindra-t-il ?

<details><summary>Voir le corrigé</summary>

1. Rente : $800 - 500 = 300$ DH ; dans 15 ans : $300 \times 1{,}04^{15} \approx $ **540,3 DH**, soit un prix d'environ 1 040 DH.
2. Il faut une rente de $1\,200 - 500 = 700$ : $1{,}04^t = \frac{700}{300}$, $t = \frac{\ln(2{,}333)}{\ln 1{,}04} \approx $ **21,6 ans**. Le gisement devrait être épuisé vers cette date, et le substitut prendra le relais.

</details>
`,
qcm: [
{ q: "Avec une croissance logistique, la croissance d'un stock est maximale lorsque :", choix: ["Le stock vaut la moitié de la capacité de charge", "Le stock est nul", "Le stock égale la capacité de charge", "Le stock vaut le quart de la capacité de charge"], bonne: 0, explication: "G(S) est maximale en S = K/2." },
{ q: "Avec r = 0,4 et K = 1 000 000 t, le rendement maximal durable vaut :", choix: ["100 000 t", "400 000 t", "250 000 t", "40 000 t"], bonne: 0, explication: "rK/4." },
{ q: "En accès libre, la rente de la pêcherie est :", choix: ["Nulle", "Maximale", "Égale à la recette", "Négative pour toujours"], bonne: 0, explication: "L'entrée continue tant que la pêche est rentable." },
{ q: "Le rendement économique maximal conserve un stock :", choix: ["Supérieur à celui du RMD", "Inférieur à celui de l'accès libre", "Nul", "Égal à la capacité de charge"], bonne: 0, explication: "Chaque tonne coûte moins cher à pêcher quand le stock est abondant." },
{ q: "La règle de Hotelling indique que croît au taux d'intérêt :", choix: ["La rente de la ressource", "Le coût d'extraction", "La quantité extraite", "Le stock restant"], bonne: 0, explication: "La rente est le prix moins le coût d'extraction." },
{ q: "La stratégie marocaine de développement de la pêche lancée en 2009 s'appelle :", choix: ["Halieutis", "Génération Green", "Maroc Vert", "Azur"], bonne: 0, explication: "Elle a mis la durabilité des stocks au premier rang." },
{ q: "Le seuil de pénurie d'eau est généralement fixé à :", choix: ["1 000 m³ par habitant et par an", "100 m³ par habitant et par an", "5 000 m³ par habitant et par an", "10 m³ par habitant et par an"], bonne: 0, explication: "Le Maroc est passé sous ce seuil." },
{ q: "La loi marocaine sur l'eau en vigueur est la loi :", choix: ["36-15", "10-95", "77-15", "11-03"], bonne: 0, explication: "Elle a remplacé la loi 10-95 en 2016." },
{ q: "Une nappe fossile qui ne se recharge pas est une ressource :", choix: ["Épuisable", "Renouvelable", "Non rivale", "Inépuisable"], bonne: 0, explication: "Chaque mètre cube prélevé manque à l'avenir." },
{ q: "L'effet rebond d'une subvention au goutte-à-goutte désigne :", choix: ["Une hausse de la consommation totale due à l'extension des surfaces irriguées", "Une baisse du prix de l'eau potable", "La recharge naturelle des nappes", "La baisse du coût du dessalement"], bonne: 0, explication: "L'eau économisée par hectare sert à irriguer plus d'hectares." },
],
},
6: {
titre: "Croissance, développement durable et changement climatique",
description: "Brundtland, durabilité faible et forte, règle de Hartwick, épargne nette ajustée, courbe de Kuznets environnementale, coût social du carbone et CDN du Maroc.",
resume: md`
## L'essentiel — Développement durable et climat

- **Brundtland (1987)** : répondre aux besoins du présent sans compromettre ceux des générations futures.
- Patrimoine total : capital produit, humain, naturel, social.
- **Durabilité faible** (capitaux substituables, Solow, Hartwick) contre **durabilité forte** (capital naturel critique irremplaçable, Daly).
- **Règle de Hartwick** : réinvestir toute la rente des ressources épuisables pour garder une consommation constante.
- $ENA$ = épargne brute - consommation de capital fixe + éducation - épuisement des ressources - dommages de la pollution.
- **Kuznets environnementale** : $E = a + bY - cY^2$, retournement en $Y^* = \frac{b}{2c}$ ; vérifiée pour les polluants locaux, beaucoup moins pour le CO₂.
- **Coût social du carbone** : dommages actualisés d'une tonne de plus ; dépend du taux d'actualisation.
- Atténuation et **adaptation** ; passager clandestin international ; Accord de Paris (2015) et CDN.
- Maroc : CDN de juin 2021, **45,5 %** de réduction en 2030 par rapport au tendanciel, dont **18,3 %** inconditionnels ; CDN 2035 soumise en septembre 2025.
- Objectif de **52 %** de capacité électrique renouvelable en 2030 (capacité, pas production) ; Noor Ouarzazate.
`,
exercices: md`
### Exercice 2 — Un pays minier qui s'appauvrit ?

Un pays exportateur de minerais présente, en % du revenu national : épargne brute 18 %, consommation de capital fixe 11 %, dépenses d'éducation 3 %, épuisement des ressources 9 %, dommages de la pollution 2 %.

1. Calculez l'épargne nette ajustée.
2. Quelle part de la rente minière faudrait-il réinvestir en plus pour respecter la règle de Hartwick ?

<details><summary>Voir le corrigé</summary>

1. $ENA = 18 - 11 + 3 - 9 - 2 = $ **-1 %** : le patrimoine total diminue, même si le PIB augmente.
2. Il faudrait au moins **1 point de revenu national** d'investissement supplémentaire (en capital produit ou humain, ou dans un fonds souverain) pour ramener l'épargne nette ajustée à zéro ; au-delà, le pays s'enrichirait réellement.

</details>

### Exercice 3 — Capacité et production

Un système électrique compte 12 000 MW de capacité installée, dont 5 400 MW renouvelables. Les centrales renouvelables produisent en moyenne 30 % du temps à pleine puissance, les centrales thermiques 60 %.

1. Calculez la part des renouvelables dans la capacité.
2. Calculez leur part dans la production.

<details><summary>Voir le corrigé</summary>

1. $\frac{5\,400}{12\,000} = $ **45 %** de la capacité.
2. Production renouvelable : $5\,400 \times 0{,}30 = 1\,620$ ; thermique : $6\,600 \times 0{,}60 = 3\,960$ (en MW moyens). Part : $\frac{1\,620}{5\,580} \approx $ **29 %** de la production. C'est pourquoi un objectif exprimé en capacité ne se lit pas comme une part de la production.

</details>
`,
qcm: [
{ q: "La définition la plus citée du développement durable vient :", choix: ["Du rapport Brundtland de 1987", "De l'Accord de Paris de 2015", "Du rapport Stern de 2006", "De la loi-cadre 99-12"], bonne: 0, explication: "Notre avenir à tous." },
{ q: "La durabilité faible suppose que :", choix: ["Les différentes formes de capital sont substituables", "Le capital naturel est irremplaçable", "La croissance doit être nulle", "Toute ressource épuisable doit rester sous terre"], bonne: 0, explication: "Seul le capital total doit être maintenu." },
{ q: "La règle de Hartwick recommande de :", choix: ["Réinvestir la rente des ressources épuisables", "Consommer la rente des ressources", "Interdire l'extraction", "Taxer les exportations"], bonne: 0, explication: "Pour maintenir une consommation constante." },
{ q: "Une épargne nette ajustée négative signifie que :", choix: ["Le patrimoine total diminue", "Le PIB diminue forcément", "L'inflation augmente", "Les exportations baissent"], bonne: 0, explication: "Le pays consomme son capital." },
{ q: "Avec E = 0,5 + 0,3Y - 0,006Y², le point de retournement est atteint pour Y égal à :", choix: ["25", "50", "12,5", "0,3"], bonne: 0, explication: "0,3 / (2 x 0,006)." },
{ q: "La courbe de Kuznets environnementale se vérifie le mieux pour :", choix: ["Les polluants locaux comme le dioxyde de soufre", "Le CO2", "Toutes les pollutions sans exception", "Aucune pollution"], bonne: 0, explication: "Leurs effets sont visibles et leur réduction profite aux habitants." },
{ q: "La CDN actualisée du Maroc de juin 2021 vise en 2030 une réduction totale de :", choix: ["45,5 %", "18,3 %", "52 %", "100 %"], bonne: 0, explication: "Dont 18,3 % sans condition." },
{ q: "L'objectif de 52 % d'énergies renouvelables en 2030 au Maroc porte sur :", choix: ["La capacité électrique installée", "La production d'électricité", "La consommation finale d'énergie", "Les exportations d'énergie"], bonne: 0, explication: "Capacité et production ne se confondent pas." },
{ q: "L'adaptation au changement climatique consiste à :", choix: ["Réduire les dommages d'un climat qui change", "Réduire les émissions", "Vendre des permis", "Supprimer les CDN"], bonne: 0, explication: "L'atténuation réduit les émissions." },
{ q: "Le coût social du carbone mesure :", choix: ["Les dommages actualisés d'une tonne de CO2 supplémentaire", "Le prix d'un permis européen", "Le coût de production d'un panneau solaire", "La taxe sur les carburants"], bonne: 0, explication: "Il sert de référence pour le prix du carbone." },
],
},
};

export default chapitres;
