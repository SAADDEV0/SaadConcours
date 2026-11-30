// Statistiques Territoriales (S5, filière Politiques économiques et territoires, rangée en Économétrie appliquée) — compléments par chapitre : description SEO, résumé, exercices 2 et 3, QCM.
const md = String.raw;

const chapitres = {
1: {
titre: "L'information statistique territoriale",
description: "Sources territoriales au Maroc (RGPH 2024, enquêtes, comptes régionaux), maillages et MAUP, densité, taux d'accroissement annuel moyen et urbanisation.",
resume: md`
## L'essentiel — Information statistique territoriale

- Sources : **RGPH** (exhaustif, environ tous les dix ans), enquêtes du HCP (emploi, consommation), **comptes régionaux**, données administratives, SIG.
- RGPH 2024 : **36 828 330** habitants au 1er septembre 2024 (33 848 242 en 2014) ; urbanisation **62,8 %** (60,4 % en 2014).
- Maillages : 12 régions, 75 préfectures et provinces, environ 1 500 communes ; milieux urbain et rural.
- **MAUP** : les résultats dépendent de l'échelle et du zonage ; comparer des territoires de même niveau et de même découpage.
- Densité = population / superficie (hab./km²).
- TAAM $r = (P_t / P_0)^{1/n} - 1$ ; Maroc 2014-2024 : environ **0,85 %** (1,25 % en 2004-2014).
- Temps de doublement $T = \frac{\ln 2}{\ln(1 + r)} \approx \frac{70}{r(\%)}$.
- Projection simple $P_{t+k} = P_t(1+r)^k$ (taux constant).
- Croissance urbaine = accroissement naturel + solde migratoire + reclassement.
`,
exercices: md`
### Exercice 2 — Le piège du taux moyen

Une province passe de 500 000 à 600 000 habitants en 10 ans.

1. Un rapport indique un taux annuel de 2 %. D'où vient ce chiffre ? Est-il juste ?
2. Calculez le vrai TAAM.
3. Avec le taux faux, quelle population aurait-on projetée à 20 ans, et avec le vrai ?

<details><summary>Voir le corrigé</summary>

1. Le rapport a divisé la croissance totale (+20 %) par 10. C'est faux : les taux se composent.
2. $r = 1,2^{0,1} - 1 \approx $ **1,84 %**.
3. Taux faux : $600\,000 \times 1,02^{10} \approx 731\,400$ ; vrai taux : $600\,000 \times 1,2 = $ **720 000** (puisque $(1+r)^{10} = 1,2$). L'erreur atteint plus de 11 000 habitants.

</details>

### Exercice 3 — L'effet du découpage

Deux provinces voisines ont les populations et nombres de pauvres suivants : P1 : 200 000 habitants, 30 000 pauvres ; P2 : 300 000 habitants, 9 000 pauvres. P1 comprend une commune C de 50 000 habitants dont 20 000 pauvres.

1. Calculez le taux de pauvreté de chaque province et de l'ensemble.
2. La commune C est rattachée à P2 par un nouveau découpage. Recalculez les taux.
3. Qu'illustre cet exemple ?

<details><summary>Voir le corrigé</summary>

1. P1 : **15 %** ; P2 : **3 %** ; ensemble : $39\,000 / 500\,000 = $ **7,8 %**.
2. P1 : $10\,000 / 150\,000 = $ **6,7 %** ; P2 : $29\,000 / 350\,000 = $ **8,3 %** ; ensemble inchangé.
3. L'effet de zonage du MAUP : avec les mêmes ménages, la province « la plus pauvre » change selon le découpage. Il faut des séries recalculées sur un découpage constant.

</details>
`,
qcm: [
{ q: "La seule source exhaustive sur la population à l'échelle de la commune est :", choix: ["Le recensement général de la population et de l'habitat", "L'enquête nationale sur l'emploi", "Les comptes régionaux", "La balance des paiements"], bonne: 0, explication: "Le RGPH dénombre toute la population." },
{ q: "La population légale du Maroc au RGPH 2024 est d'environ :", choix: ["36,8 millions", "33,8 millions", "40,2 millions", "30,1 millions"], bonne: 0, explication: "36 828 330 habitants au 1er septembre 2024." },
{ q: "Le taux d'accroissement annuel moyen se calcule par :", choix: ["(Pt / P0) puissance 1/n, moins 1", "(Pt - P0) / n", "(Pt / P0 - 1) / n", "Pt / P0"], bonne: 0, explication: "Les taux annuels se composent." },
{ q: "Selon le HCP, le taux d'urbanisation en 2024 est de :", choix: ["62,8 %", "60,4 %", "51,4 %", "70,2 %"], bonne: 0, explication: "Contre 60,4 % en 2014." },
{ q: "Avec un taux de croissance de 2 % par an, une population double en environ :", choix: ["35 ans", "50 ans", "20 ans", "70 ans"], bonne: 0, explication: "70 / 2 = 35 ans." },
{ q: "Le problème de l'unité spatiale modifiable signifie que :", choix: ["Les résultats dépendent de l'échelle et du découpage", "Les cartes sont toujours fausses", "Les communes changent de nom", "Les enquêtes sont exhaustives"], bonne: 0, explication: "Effet d'échelle et effet de zonage." },
{ q: "Plus les unités territoriales sont grandes, plus les écarts entre elles tendent à :", choix: ["Se réduire", "Augmenter", "Rester identiques", "Devenir négatifs"], bonne: 0, explication: "Les moyennes de grands ensembles lissent les écarts." },
{ q: "Un reclassement de localités rurales en urbaines :", choix: ["Augmente le taux d'urbanisation sans déplacement de population", "Diminue la population totale", "Est un exode rural", "N'a aucun effet statistique"], bonne: 0, explication: "C'est un changement de statut administratif." },
{ q: "Une région de 20 000 km² et 1 600 000 habitants a une densité de :", choix: ["80 hab./km²", "8 hab./km²", "800 hab./km²", "12,5 hab./km²"], bonne: 0, explication: "1 600 000 / 20 000." },
{ q: "Pour comparer des régions avant et après 2015, il faut :", choix: ["Recalculer les séries selon le découpage en 12 régions", "Comparer directement les 16 anciennes et les 12 nouvelles régions", "Ignorer les données antérieures à 2015", "Utiliser uniquement les communes"], bonne: 0, explication: "Le découpage a changé en 2015." },
],
},
2: {
titre: "Mesurer les inégalités entre territoires",
description: "Rapport interextrême, coefficient de variation, coefficient de Williamson, Gini interrégional pondéré, indice de Theil et sa décomposition par groupes.",
resume: md`
## L'essentiel — Inégalités entre territoires

- Notations : $p_i$ part de population, $\mu = \sum p_i y_i$ moyenne pondérée, $s_i = \frac{P_i y_i}{\sum P_j y_j}$ part de richesse.
- Propriétés attendues : indépendance d'échelle, principe de transfert, décomposabilité.
- Rapport interextrême $\frac{y_{max}}{y_{min}}$ : simple mais ignore les territoires intermédiaires.
- $CV$ non pondéré $\frac{\sigma}{m}$ : chaque territoire compte pour un.
- Williamson $V_W = \frac{\sqrt{\sum p_i (y_i - \mu)^2}}{\mu}$ : pondéré par la population.
- Gini $G = \frac{1}{2\mu}\sum_i\sum_j p_i p_j |y_i - y_j|$, lié à la courbe de Lorenz territoriale ; non décomposable.
- Theil $T = \sum s_i \ln\frac{s_i}{p_i}$, nul si $s_i = p_i$ partout.
- Décomposition : $T = \sum_g S_g \ln\frac{S_g}{P_g} + \sum_g S_g T_g$ (entre groupes + dans les groupes).
- L'inégalité interrégionale ignore l'inégalité à l'intérieur de chaque territoire.
`,
exercices: md`
### Exercice 2 — Gini et courbe de Lorenz de trois régions

Trois régions représentent 50 %, 30 % et 20 % de la population ; leurs revenus moyens par habitant sont 40, 20 et 10 (milliers de DH).

1. Calculez la moyenne pondérée et les parts de revenu.
2. Calculez l'indice de Gini par la double somme.
3. Donnez les points de la courbe de Lorenz.

<details><summary>Voir le corrigé</summary>

1. $\mu = 0,5 \times 40 + 0,3 \times 20 + 0,2 \times 10 = $ **28**. Parts : $20/28 = 0,714$ ; $6/28 = 0,214$ ; $2/28 = 0,071$.
2. Paires (chaque paire compte deux fois) : $2[0,5 \times 0,3 \times 20 + 0,5 \times 0,2 \times 30 + 0,3 \times 0,2 \times 10] = 2[3 + 3 + 0,6] = 13,2$. $G = \frac{13,2}{2 \times 28} \approx $ **0,236**.
3. Du plus pauvre au plus riche : (0 ; 0), (0,2 ; 0,071), (0,5 ; 0,286), (1 ; 1).

</details>

### Exercice 3 — Theil de deux régions

Une région regroupe 60 % de la population et 75 % du revenu ; l'autre 40 % de la population et 25 % du revenu.

1. Calculez l'indice de Theil.
2. Que vaudrait-il si les parts de revenu étaient égales aux parts de population ?

<details><summary>Voir le corrigé</summary>

1. $T = 0,75 \ln\frac{0,75}{0,60} + 0,25 \ln\frac{0,25}{0,40} = 0,1674 - 0,1175 = $ **0,0499**.
2. **0** : chaque $\ln(s_i / p_i)$ serait nul, il n'y aurait aucune inégalité entre les deux régions.

</details>
`,
qcm: [
{ q: "Le coefficient de Williamson est :", choix: ["Un coefficient de variation pondéré par la population", "Un rapport entre la région la plus riche et la plus pauvre", "Un indice de spécialisation", "Une mesure d'autocorrélation spatiale"], bonne: 0, explication: "Il donne plus de poids aux territoires peuplés." },
{ q: "Un indicateur indépendant de l'échelle :", choix: ["Ne change pas si tous les revenus sont multipliés par 2", "Ne dépend pas du nombre de territoires", "Est toujours égal à 0", "Ne dépend pas de la population"], bonne: 0, explication: "C'est une propriété des indicateurs relatifs." },
{ q: "L'indice de Theil est nul quand :", choix: ["Chaque territoire a une part de richesse égale à sa part de population", "Un territoire concentre toute la richesse", "Tous les territoires ont la même superficie", "La moyenne est nulle"], bonne: 0, explication: "Alors ln(s/p) = 0 pour tous." },
{ q: "Le principal avantage de l'indice de Theil est :", choix: ["Sa décomposition entre groupes et dans les groupes", "Sa simplicité de calcul", "Son indépendance vis-à-vis de la population", "Sa lecture sur une carte"], bonne: 0, explication: "Le Gini n'est pas additivement décomposable." },
{ q: "Dans l'indice de Theil, un territoire pauvre apporte une contribution :", choix: ["Négative", "Positive", "Nulle", "Égale à sa part de population"], bonne: 0, explication: "s < p donne un logarithme négatif, mais la somme reste positive ou nulle." },
{ q: "Si le CV simple est supérieur au Williamson, c'est que :", choix: ["Les territoires extrêmes sont peu peuplés", "Les territoires extrêmes sont très peuplés", "Les calculs sont faux", "La moyenne est négative"], bonne: 0, explication: "La pondération réduit le poids des écarts dans les petits territoires." },
{ q: "Le rapport interextrême :", choix: ["Ignore les territoires intermédiaires", "Utilise toute la distribution", "Est pondéré par la population", "Est décomposable"], bonne: 0, explication: "Il ne regarde que le maximum et le minimum." },
{ q: "Un Gini interrégional faible signifie que :", choix: ["Les niveaux moyens des territoires sont proches", "Il n'y a aucune inégalité entre ménages", "Les territoires ont la même population", "La pauvreté est nulle"], bonne: 0, explication: "Il ignore les inégalités au sein de chaque territoire." },
{ q: "Dans la décomposition du Theil, le terme entre groupes vaut :", choix: ["La somme des Sg ln(Sg / Pg)", "La somme des Tg", "Le Theil total moins 1", "La moyenne des Theil des groupes"], bonne: 0, explication: "Le terme dans les groupes est la somme des Sg Tg." },
{ q: "Pour calculer la moyenne utilisée dans le Gini interrégional pondéré, on prend :", choix: ["La richesse totale divisée par la population totale", "La moyenne simple des niveaux des territoires", "La médiane des territoires", "Le maximum"], bonne: 0, explication: "C'est la moyenne pondérée par la population." },
],
},
3: {
titre: "Concentration, spécialisation et localisation",
description: "Tableau secteurs par territoires, quotient de localisation, indice de spécialisation de Krugman, Herfindahl et diversité, coefficient de localisation de Hoover.",
resume: md`
## L'essentiel — Spécialisation et localisation

- Tableau de base $E_{ir}$ : lecture en ligne (structure du territoire), en colonne (répartition du secteur).
- Quotient de localisation $QL = \frac{E_{ir}/E_r}{E_i/E} = \frac{E_{ir}/E_i}{E_r/E}$ ; $QL > 1$ : spécialisation relative.
- Krugman $K_r = \sum_i \left|\frac{E_{ir}}{E_r} - \frac{E_i}{E}\right|$, de 0 à 2 (ou de 0 à 1 avec le facteur 1/2).
- Herfindahl $H_r = \sum_i \left(\frac{E_{ir}}{E_r}\right)^2$, de $1/k$ à 1 ; $1/H_r$ = nombre équivalent de secteurs.
- Hoover $CL_i = \frac{1}{2}\sum_r \left|\frac{E_{ir}}{E_i} - \frac{E_r}{E}\right|$ : concentration géographique d'un secteur.
- Courbe de localisation : territoires classés par $QL$ décroissant, construite comme une courbe de Lorenz.
- Mesures relatives (QL, Krugman, Hoover) et absolues (Herfindahl).
- Spécialisation : économies de localisation mais vulnérabilité aux chocs ; diversité : résilience.
- Les résultats dépendent de la nomenclature et des petits effectifs.
`,
exercices: md`
### Exercice 2 — Une province textile

Une province compte 40 000 emplois, dont 6 000 dans le textile et l'habillement. Au niveau national, le secteur représente 3 % de l'emploi.

1. Calculez le quotient de localisation.
2. Si le pays compte 10 millions d'emplois, quelle part de l'emploi textile national la province détient-elle ? Vérifiez la seconde écriture du QL.

<details><summary>Voir le corrigé</summary>

1. $QL = \frac{6\,000 / 40\,000}{0,03} = \frac{0,15}{0,03} = $ **5**.
2. Emploi textile national : 300 000 ; part de la province : $6\,000 / 300\,000 = 2\,\%$. Part de la province dans l'emploi total : $40\,000 / 10\,000\,000 = 0,4\,\%$. $QL = 2 / 0,4 = $ **5** : les deux lectures concordent.

</details>

### Exercice 3 — Diversification d'une région agricole

Une région emploie 60 % de ses actifs dans l'agriculture, 10 % dans l'industrie et 30 % dans les services. Dix ans plus tard, la structure est de 45 %, 20 % et 35 %.

1. Calculez l'indice de Herfindahl et le nombre équivalent de secteurs aux deux dates.
2. Commentez du point de vue de la vulnérabilité aux sécheresses.

<details><summary>Voir le corrigé</summary>

1. Début : $0,36 + 0,01 + 0,09 = $ **0,46**, soit **2,17** secteurs équivalents. Fin : $0,2025 + 0,04 + 0,1225 = $ **0,365**, soit **2,74**.
2. La région s'est diversifiée : un choc agricole (sécheresse) touche désormais une part plus faible de l'emploi, et l'industrie et les services peuvent amortir la baisse des revenus agricoles.

</details>
`,
qcm: [
{ q: "Un quotient de localisation de 1,6 signifie que :", choix: ["Le secteur pèse 60 % de plus dans le territoire que dans le pays", "Le secteur emploie 1,6 % des actifs", "Le secteur est en croissance de 60 %", "Le territoire exporte 60 % de sa production"], bonne: 0, explication: "C'est un rapport de poids relatifs." },
{ q: "L'indice de spécialisation de Krugman vaut 0 lorsque :", choix: ["La structure du territoire est identique à celle du pays", "Le territoire n'a qu'un secteur", "Le territoire est très diversifié en absolu", "Le QL de tous les secteurs vaut 2"], bonne: 0, explication: "Tous les écarts de structure sont nuls." },
{ q: "Avec 4 secteurs à parts égales, l'indice de Herfindahl vaut :", choix: ["0,25", "1", "4", "0"], bonne: 0, explication: "4 x 0,25 au carré = 0,25." },
{ q: "L'inverse de l'indice de Herfindahl s'interprète comme :", choix: ["Le nombre équivalent de secteurs", "Le quotient de localisation", "Le taux de chômage", "La part du premier secteur"], bonne: 0, explication: "C'est un indice de diversité." },
{ q: "Le coefficient de Hoover mesure :", choix: ["La concentration géographique d'un secteur", "La spécialisation d'un territoire", "La croissance de l'emploi", "L'autocorrélation spatiale"], bonne: 0, explication: "Il compare la répartition du secteur à celle de l'emploi total." },
{ q: "Les services de proximité ont en général un coefficient de localisation :", choix: ["Faible, car ils suivent la population", "Très élevé", "Égal à 1", "Négatif"], bonne: 0, explication: "Les secteurs liés à une ressource naturelle sont au contraire très localisés." },
{ q: "Le quotient de localisation peut aussi s'écrire :", choix: ["Part du territoire dans le secteur / part du territoire dans l'emploi total", "Emploi du secteur / emploi national", "Part du secteur au carré", "Emploi total / emploi du secteur"], bonne: 0, explication: "Les deux lectures, en ligne et en colonne, sont équivalentes." },
{ q: "Un territoire très spécialisé est surtout vulnérable :", choix: ["À un choc touchant son secteur dominant", "À une baisse de la natalité", "À un changement de nomenclature", "À la diversification"], bonne: 0, explication: "Exemple : une sécheresse pour une région agricole." },
{ q: "Plus la nomenclature des secteurs est fine, plus les indices de spécialisation ont tendance à :", choix: ["Augmenter", "Diminuer", "Rester identiques", "Devenir négatifs"], bonne: 0, explication: "Il faut comparer des indices calculés avec la même nomenclature." },
{ q: "L'indice d'Ellison et Glaeser corrige la mesure de concentration :", choix: ["De la taille des établissements", "De la superficie des territoires", "De l'inflation", "Du taux d'urbanisation"], bonne: 0, explication: "Quelques grandes usines donnent une concentration apparente même si elles sont placées au hasard." },
],
},
4: {
titre: "L'analyse structurelle-résiduelle",
description: "Méthode shift-share : composantes nationale, structurelle et régionale de la variation de l'emploi, variation nette, grille d'interprétation et limites.",
resume: md`
## L'essentiel — Analyse structurelle-résiduelle

- Question : la croissance d'une région vient-elle de sa **spécialisation** ou de son **dynamisme propre** ?
- Notations : $E_{ir}^0$ emploi initial, $g_{ir}$ croissance régionale du secteur, $g_i$ croissance nationale du secteur, $g$ croissance de l'emploi total national.
- Composante nationale $NS = E_{ir}^0 \, g$.
- Composante structurelle $IM = E_{ir}^0 (g_i - g)$ : positive si la région est orientée vers des secteurs porteurs.
- Composante régionale $RS = E_{ir}^0 (g_{ir} - g_i)$ : dynamisme propre, c'est un résidu.
- Identité : $\Delta E_r = NS + IM + RS$ ; variation nette $= IM + RS = \Delta E_r - NS$.
- Grille : (+, +) bien spécialisée et dynamique ; (−, −) région en difficulté ; signes opposés à interpréter.
- Limites : dépend de la nomenclature, de la structure initiale, ne prévoit pas ; variante d'Esteban-Marquillas (1972).
`,
exercices: md`
### Exercice 2 — Le tourisme d'une province

Dans une province, l'emploi touristique passe de 20 000 à 26 000 en cinq ans. Au niveau national, l'emploi touristique augmente de 15 % et l'emploi total de 8 %.

1. Calculez les trois composantes.
2. Interprétez.

<details><summary>Voir le corrigé</summary>

1. NS : $20\,000 \times 0,08 = $ **1 600** ; IM : $20\,000 \times (0,15 - 0,08) = $ **1 400** ; RS : $20\,000 \times (0,30 - 0,15) = $ **3 000** ; total : 6 000 = variation observée.
2. Le tourisme est un secteur porteur (composante structurelle positive), mais la moitié de la croissance vient de l'attractivité propre de la province, dont l'emploi touristique croît deux fois plus vite que la moyenne nationale du secteur.

</details>

### Exercice 3 — Lire un tableau de composantes

Une région affiche, sur dix ans : composante nationale +30 000 emplois, composante structurelle −12 000, composante régionale +4 000.

1. Calculez la variation observée et la variation nette.
2. Diagnostiquez la région et proposez une orientation de politique.

<details><summary>Voir le corrigé</summary>

1. Variation observée : $30\,000 - 12\,000 + 4\,000 = $ **22 000** ; variation nette : $-12\,000 + 4\,000 = $ **−8 000**.
2. La région a moins progressé que le pays parce que sa structure est défavorable (secteurs en déclin national, par exemple l'agriculture pluviale ou des industries traditionnelles), malgré un léger dynamisme local. La priorité est la **diversification** vers des secteurs porteurs, en s'appuyant sur ce dynamisme (formation, zones d'activités, attraction d'investissements).

</details>
`,
qcm: [
{ q: "La composante nationale de l'analyse structurelle-résiduelle utilise :", choix: ["Le taux de croissance de l'emploi total du pays", "Le taux de croissance national du secteur", "Le taux de croissance régional du secteur", "L'emploi de fin de période"], bonne: 0, explication: "NS = E0 x g." },
{ q: "Une composante structurelle positive signifie que la région :", choix: ["Est orientée vers des secteurs qui croissent plus vite que la moyenne nationale", "Gagne des parts de marché dans tous ses secteurs", "A une population en hausse", "Est plus grande que les autres"], bonne: 0, explication: "C'est un effet de composition sectorielle." },
{ q: "La composante régionale mesure :", choix: ["L'écart entre la croissance du secteur dans la région et dans le pays", "La croissance de l'emploi total du pays", "La part de la région dans le PIB", "Le poids du secteur dans la région"], bonne: 0, explication: "RS = E0 (gir - gi)." },
{ q: "Un secteur régional de 50 emplois croît de 10 % alors que le secteur national croît de 10 % et l'emploi total de 5 %. La composante régionale vaut :", choix: ["0", "2,5", "5", "-2,5"], bonne: 0, explication: "50 x (0,10 - 0,10) = 0." },
{ q: "Dans le même cas, la composante structurelle vaut :", choix: ["2,5", "0", "5", "7,5"], bonne: 0, explication: "50 x (0,10 - 0,05) = 2,5." },
{ q: "La variation nette d'une région est égale à :", choix: ["La composante structurelle plus la composante régionale", "La composante nationale seule", "La variation observée plus la composante nationale", "La composante régionale moins la structurelle"], bonne: 0, explication: "C'est la variation observée moins la composante nationale." },
{ q: "Une région avec une composante structurelle négative et une composante régionale positive :", choix: ["Compense une structure défavorable par un dynamisme local", "Est en difficulté sur tous les plans", "Est bien spécialisée et dynamique", "N'a aucune croissance"], bonne: 0, explication: "Les signes opposés se lisent séparément." },
{ q: "L'analyse structurelle-résiduelle est :", choix: ["Une identité comptable de décomposition", "Un modèle de prévision", "Un test statistique", "Une mesure d'inégalité"], bonne: 0, explication: "Elle ne dit pas pourquoi la composante régionale est positive." },
{ q: "Avec une nomenclature sectorielle plus fine, une partie de l'effet régional tend à devenir :", choix: ["Structurelle", "Nationale", "Nulle", "Négative"], bonne: 0, explication: "Les résultats dépendent du niveau de détail." },
{ q: "La variante d'Esteban-Marquillas introduit :", choix: ["Un emploi homothétique pour isoler un effet d'allocation", "Une pondération par la superficie", "Un indice de Theil", "Une matrice de contiguïté"], bonne: 0, explication: "Elle sépare l'effet de spécialisation et l'effet compétitif." },
],
},
5: {
titre: "Statistique spatiale : autocorrélation et accessibilité",
description: "Dépendance spatiale, matrice de poids et standardisation en ligne, indice de Moran, indice de Geary, LISA et quadrants, potentiel d'accessibilité de Hansen.",
resume: md`
## L'essentiel — Statistique spatiale

- Première loi de Tobler : les choses proches sont plus liées que les choses éloignées.
- Autocorrélation spatiale **positive** : regroupements ; **négative** : damier.
- Matrice $W$ : contiguïté (tour, reine), seuil de distance, $1/d^\beta$, $k$ plus proches voisins ; $w_{ii} = 0$.
- Standardisation en ligne : $\sum_j w_{ij} = 1$, le décalage spatial $\sum_j w_{ij} z_j$ est la moyenne des voisins.
- Moran $I = \frac{n}{S_0}\frac{\sum\sum w_{ij} z_i z_j}{\sum z_i^2}$, avec $z_i = x_i - \bar{x}$ ; espérance $E(I) = -\frac{1}{n-1}$.
- Geary $C = \frac{(n-1)\sum\sum w_{ij}(x_i - x_j)^2}{2 S_0 \sum z_i^2}$ ; $C < 1$ : autocorrélation positive.
- LISA $I_i = \frac{z_i}{m_2}\sum_j w_{ij} z_j$, $m_2 = \frac{\sum z_i^2}{n}$ ; quadrants Haut-Haut, Bas-Bas, Haut-Bas, Bas-Haut.
- Significativité : test par permutations.
- Accessibilité de Hansen $A_i = \sum_j \frac{M_j}{d_{ij}^\beta}$.
`,
exercices: md`
### Exercice 2 — L'accessibilité de deux communes

Trois villes offrent des emplois : V1 (500 milliers d'habitants), V2 (200) et V3 (1 000). La commune A est à 20, 50 et 100 km de ces villes ; la commune B à 60, 15 et 40 km.

1. Calculez le potentiel de Hansen de chaque commune avec $\beta = 2$.
2. Même calcul avec $\beta = 1$. Le classement change-t-il ?

<details><summary>Voir le corrigé</summary>

1. A : $\frac{500}{400} + \frac{200}{2\,500} + \frac{1\,000}{10\,000} = 1,25 + 0,08 + 0,10 = $ **1,43** ; B : $\frac{500}{3\,600} + \frac{200}{225} + \frac{1\,000}{1\,600} = 0,139 + 0,889 + 0,625 = $ **1,653**. B est plus accessible.
2. A : $25 + 4 + 10 = $ **39** ; B : $8,33 + 13,33 + 25 = $ **46,67**. Le classement est le même, mais l'écart relatif change (B dépasse A de 16 % avec $\beta = 2$, de 20 % avec $\beta = 1$) : le choix de $\beta$ doit être justifié.

</details>

### Exercice 3 — Moran avec une matrice binaire

On reprend les cinq provinces de la vallée (taux 12, 10, 7, 4, 3 ; écarts 4,8 ; 2,8 ; −0,2 ; −3,2 ; −4,2) mais avec la matrice binaire non standardisée ($S_0 = 8$).

1. Calculez $\sum_i \sum_j w_{ij} z_i z_j$.
2. Calculez l'indice de Moran et comparez avec la version standardisée (0,687).

<details><summary>Voir le corrigé</summary>

1. Chaque paire voisine compte deux fois : $2 \times [4,8 \times 2,8 + 2,8 \times (-0,2) + (-0,2) \times (-3,2) + (-3,2) \times (-4,2)] = 2 \times 26,96 = $ **53,92**.
2. $I = \frac{5}{8} \times \frac{53,92}{58,8} \approx $ **0,573**. La conclusion (autocorrélation positive) est la même, mais la valeur dépend de la matrice : on compare des indices calculés avec la même définition du voisinage.

</details>
`,
qcm: [
{ q: "Une autocorrélation spatiale positive signifie que :", choix: ["Les territoires voisins ont des valeurs semblables", "Les voisins ont des valeurs opposées", "Les valeurs sont réparties au hasard", "Toutes les valeurs sont positives"], bonne: 0, explication: "Regroupements de valeurs fortes ou faibles." },
{ q: "Dans une matrice standardisée en ligne, la somme de chaque ligne vaut :", choix: ["1", "0", "n", "Le nombre de voisins"], bonne: 0, explication: "Le décalage spatial devient la moyenne des voisins." },
{ q: "Sous l'hypothèse d'absence d'autocorrélation, l'espérance de l'indice de Moran pour 11 territoires vaut :", choix: ["-0,1", "0", "1", "-1"], bonne: 0, explication: "-1 / (n - 1) = -1 / 10." },
{ q: "Un indice de Geary inférieur à 1 indique :", choix: ["Une autocorrélation positive", "Une autocorrélation négative", "Une absence d'autocorrélation", "Une erreur de calcul"], bonne: 0, explication: "Les voisins diffèrent peu." },
{ q: "Une structure en damier donne un indice de Moran :", choix: ["Négatif", "Positif proche de 1", "Égal à E(I)", "Égal à 1"], bonne: 0, explication: "Chaque territoire est entouré de valeurs opposées." },
{ q: "Un territoire pauvre entouré de territoires pauvres est dans le quadrant :", choix: ["Haut-Haut, si la variable est le taux de pauvreté", "Bas-Bas", "Haut-Bas", "Bas-Haut"], bonne: 0, explication: "Le taux de pauvreté est élevé chez lui et chez ses voisins." },
{ q: "Avant de calculer l'indice de Moran, il faut :", choix: ["Centrer la variable sur sa moyenne", "Trier les territoires par superficie", "Diviser par la population", "Prendre le logarithme"], bonne: 0, explication: "Le Moran utilise les écarts z = x - moyenne." },
{ q: "La contiguïté de type « reine » considère comme voisins deux territoires qui partagent :", choix: ["Une frontière ou un sommet", "Uniquement une frontière", "La même province", "Une distance inférieure à 100 km"], bonne: 0, explication: "La contiguïté « tour » exige une frontière commune." },
{ q: "Dans le potentiel de Hansen, augmenter le paramètre β :", choix: ["Réduit le poids des opportunités lointaines", "Augmente le poids des opportunités lointaines", "Ne change rien", "Supprime les opportunités proches"], bonne: 0, explication: "La distance freine davantage." },
{ q: "Le test de significativité par permutations consiste à :", choix: ["Redistribuer au hasard les valeurs entre territoires et comparer l'indice observé", "Changer la matrice de voisinage", "Augmenter le nombre de territoires", "Supprimer les valeurs extrêmes"], bonne: 0, explication: "On regarde si l'indice observé est exceptionnel parmi les tirages." },
],
},
6: {
titre: "Indicateurs composites et pauvreté multidimensionnelle",
description: "Construire un indicateur composite : normalisation, poids, agrégation arithmétique ou géométrique, IDH, méthode d'Alkire-Foster (H, A, M0) et sensibilité.",
resume: md`
## L'essentiel — Indicateurs composites et pauvreté

- Étapes : choisir les variables, les orienter, **normaliser**, **pondérer**, **agréger**, tester la sensibilité.
- Min-max $\frac{x - x_{min}}{x_{max} - x_{min}}$ ; variable défavorable $\frac{x_{max} - x}{x_{max} - x_{min}}$ ; bornes fixes pour comparer dans le temps.
- Agrégation arithmétique : compensatoire ; géométrique $\prod x_k^{w_k}$ : pénalise une dimension faible.
- IDH $= (I_{santé} \times I_{éducation} \times I_{revenu})^{1/3}$, santé $\frac{e - 20}{85 - 20}$, revenu en logarithme.
- Alkire-Foster : score de privation $c_i$, pauvre si $c_i \geq k$ (souvent $k = 1/3$).
- Taux $H = q/n$ ; intensité $A$ = score moyen des pauvres ; indice ajusté $M_0 = H \times A$.
- Contribution d'une privation = poids × taux censuré / $M_0$ ; $M_0$ se décompose aussi par territoire.
- Maroc, HCP 2024 : pauvreté multidimensionnelle **6,8 %** (3,0 % urbain, 13,1 % rural).
- Toujours publier la méthode et vérifier la robustesse du classement.
`,
exercices: md`
### Exercice 2 — Un IDH territorial

Une province a une espérance de vie de 76 ans, un indice d'éducation de 0,62 et un revenu par habitant de 8 000 dollars en parité de pouvoir d'achat.

1. Calculez l'indice de santé et l'indice de revenu (bornes 100 et 75 000).
2. Calculez l'IDH par la moyenne géométrique, puis par la moyenne arithmétique. Pourquoi la première est-elle plus faible ?

<details><summary>Voir le corrigé</summary>

1. Santé : $\frac{76 - 20}{65} = $ **0,862** ; revenu : $\frac{\ln 8\,000 - \ln 100}{\ln 75\,000 - \ln 100} = \frac{4,382}{6,620} = $ **0,662**.
2. Géométrique : $(0,862 \times 0,62 \times 0,662)^{1/3} \approx $ **0,707** ; arithmétique : $\frac{0,862 + 0,62 + 0,662}{3} \approx $ **0,715**. La moyenne géométrique est toujours inférieure ou égale à l'arithmétique et pénalise davantage les dimensions faibles (ici l'éducation).

</details>

### Exercice 3 — Changer le seuil de pauvreté

On reprend les six ménages de l'exercice du cours (scores 0,75 ; 0,25 ; 0,50 ; 0 ; 1 ; 0,25) mais avec un seuil $k = 3/4$.

1. Quels ménages sont pauvres ?
2. Calculez $H$, $A$ et $M_0$ et comparez avec le seuil $k = 1/3$.

<details><summary>Voir le corrigé</summary>

1. Les ménages 1 (0,75) et 5 (1).
2. $H = 2/6 = $ **0,333** ; $A = \frac{0,75 + 1}{2} = $ **0,875** ; $M_0 = $ **0,292**. Avec un seuil plus exigeant, on compte moins de pauvres mais leur intensité de privation est plus forte ; $M_0$ baisse de 0,375 à 0,292.

</details>
`,
qcm: [
{ q: "Avant d'agréger un taux de pauvreté avec des taux d'accès aux services, il faut :", choix: ["L'inverser pour qu'une valeur élevée soit favorable", "Le multiplier par 100", "Le supprimer", "Le mettre au carré"], bonne: 0, explication: "Toutes les variables doivent avoir la même orientation." },
{ q: "L'agrégation arithmétique est dite compensatoire parce que :", choix: ["Un bon score dans une dimension compense un mauvais score dans une autre", "Elle donne toujours le même résultat que la géométrique", "Elle ignore les poids", "Elle pénalise les dimensions faibles"], bonne: 0, explication: "La moyenne géométrique compense moins." },
{ q: "Depuis 2010, l'IDH du PNUD agrège ses dimensions par :", choix: ["Une moyenne géométrique", "Une moyenne arithmétique", "Un maximum", "Une somme simple"], bonne: 0, explication: "Racine cubique du produit des trois indices." },
{ q: "Dans l'IDH, le revenu entre en logarithme parce que :", choix: ["Un dirham supplémentaire compte moins pour un ménage aisé", "Le revenu est toujours négatif", "C'est plus simple à calculer", "Les données sont en pourcentage"], bonne: 0, explication: "Rendements décroissants du revenu sur le bien-être." },
{ q: "Dans la méthode d'Alkire-Foster, un ménage est pauvre si :", choix: ["Son score de privation atteint le seuil k", "Il est privé d'au moins une dimension", "Son revenu est sous le seuil monétaire", "Il vit en milieu rural"], bonne: 0, explication: "On retient souvent k = 1/3." },
{ q: "L'intensité A de la pauvreté multidimensionnelle est :", choix: ["Le score de privation moyen des pauvres", "La part des pauvres dans la population", "Le score moyen de toute la population", "Le nombre de dimensions"], bonne: 0, explication: "Elle se calcule sur les seuls pauvres." },
{ q: "Avec H = 0,4 et A = 0,5, l'indice M0 vaut :", choix: ["0,2", "0,9", "0,8", "0,1"], bonne: 0, explication: "M0 = H x A." },
{ q: "M0 augmente lorsqu'un ménage déjà pauvre subit une privation de plus, contrairement à :", choix: ["H", "A", "M0 lui-même", "Aucun indicateur"], bonne: 0, explication: "Le taux H ne change pas, l'intensité A augmente." },
{ q: "Selon le HCP, la pauvreté multidimensionnelle au Maroc en 2024 est d'environ :", choix: ["6,8 %", "13,1 %", "3,0 %", "20 %"], bonne: 0, explication: "13,1 % en milieu rural et 3,0 % en milieu urbain." },
{ q: "Pour suivre l'évolution d'un indice dans le temps, il vaut mieux normaliser avec :", choix: ["Des bornes fixes choisies à l'avance", "Un min-max recalculé chaque année", "Le rang des territoires", "Aucune normalisation"], bonne: 0, explication: "Avec le min-max annuel, le meilleur vaut toujours 1." },
],
},
};

export default chapitres;
