// Planification et Développement Régional (S5, filière Politiques économiques et territoires, rangée en Économétrie appliquée) — compléments par chapitre : description SEO, résumé, exercices 2 et 3, QCM.
const md = String.raw;

const chapitres = {
1: {
titre: "Espace, région et disparités régionales",
description: "Région homogène, polarisée et plan, croissance et développement régional, disparités du Maroc (HCP), PIB par habitant relatif, convergence σ et β.",
resume: md`
## L'essentiel — Espace, région et disparités

- L'espace compte : la distance coûte, les facteurs sont imparfaitement mobiles, les ressources sont inégalement réparties.
- Trois régions selon Boudeville : **homogène**, **polarisée** (autour d'un centre), **plan** (découpage administratif).
- Maroc : **12 régions** depuis 2015, 75 préfectures et provinces, régies par la **loi organique 111-14**.
- Croissance régionale = hausse du PIB régional ; développement régional = amélioration durable des conditions de vie et de la structure productive.
- HCP 2023 : Casablanca-Settat **32,2 %** du PIB, Rabat-Salé-Kénitra 15,7 %, Tanger-Tétouan-Al Hoceima 10,6 %, soit **58,5 %** à trois.
- PIB par habitant relatif : $I_i = 100 \times \frac{\text{part du PIB}}{\text{part de la population}}$ ; Casablanca-Settat environ 1,54.
- Dispersion : rapport max/min, $CV = \frac{\sigma_y}{m_y}$, écart-type des logarithmes.
- Convergence σ : la dispersion baisse ; convergence β : les pauvres croissent plus vite, $g = (y_T / y_0)^{1/T} - 1$.
- Courbe en cloche de Williamson : disparités croissantes puis décroissantes avec le développement.
- Pauvreté multidimensionnelle 2024 (HCP) : 6,8 % au total, 3,0 % en ville, 13,1 % à la campagne.
`,
exercices: md`
### Exercice 2 — Convergence β entre deux régions

En 2015, le PIB par habitant de la région P est de 20 000 DH et celui de la région R de 40 000 DH. En 2025, ils atteignent 26 000 DH et 46 000 DH (prix constants).

1. Calculez le taux de croissance annuel moyen de chaque région.
2. Calculez la pente de la relation entre le taux de croissance et le logarithme du niveau initial. Concluez.
3. L'écart absolu entre les deux régions a-t-il diminué ? Le rapport ?

<details><summary>Voir le corrigé</summary>

1. P : $(26/20)^{0,1} - 1 = $ **2,66 %** ; R : $(46/40)^{0,1} - 1 = $ **1,41 %**.
2. $\ln 20\,000 = 9,904$ et $\ln 40\,000 = 10,597$. Pente : $\frac{0,02658 - 0,01407}{9,904 - 10,597} = \frac{0,01251}{-0,693} \approx $ **-0,018**. La pente est négative : il y a convergence β.
3. L'écart absolu reste de 20 000 DH ; le rapport passe de 2 à $46/26 = 1,77$. La convergence est relative : la région pauvre rattrape en pourcentage, pas encore en dirhams.

</details>

### Exercice 3 — Lire les parts régionales

Une région représente 15,7 % du PIB national et 13,9 % de la population. Une autre représente 4,0 % du PIB et 7,5 % de la population.

1. Calculez l'indice de PIB par habitant relatif de chaque région.
2. Si le PIB par habitant national est de 40 000 DH, quel est le PIB par habitant de chaque région ?
3. Pourquoi l'indice ne suffit-il pas à mesurer le développement ?

<details><summary>Voir le corrigé</summary>

1. Première : $100 \times 15,7 / 13,9 \approx $ **113** ; seconde : $100 \times 4,0 / 7,5 \approx $ **53**.
2. $40\,000 \times 1,13 \approx $ **45 200 DH** et $40\,000 \times 0,533 \approx $ **21 300 DH**.
3. Le PIB par habitant mesure la production localisée dans la région, pas le revenu de ses habitants (profits versés ailleurs, transferts publics) ni l'accès aux services : il faut le compléter par la pauvreté multidimensionnelle, l'accès à l'eau, à l'école et à la santé.

</details>
`,
qcm: [
{ q: "Une région définie par les flux qui convergent vers une grande ville est une région :", choix: ["Polarisée", "Homogène", "Plan", "Administrative"], bonne: 0, explication: "La région polarisée, ou nodale, est organisée autour d'un centre." },
{ q: "Depuis 2015, le Maroc compte :", choix: ["12 régions", "16 régions", "10 régions", "14 régions"], bonne: 0, explication: "Le découpage de 2015 a remplacé les 16 anciennes régions par 12 régions." },
{ q: "Selon les comptes régionaux du HCP, la part de Casablanca-Settat dans le PIB en 2023 est d'environ :", choix: ["32 %", "20 %", "45 %", "15 %"], bonne: 0, explication: "32,2 %, devant Rabat-Salé-Kénitra (15,7 %)." },
{ q: "Une région pèse 30 % du PIB et 20 % de la population. Son indice de PIB par habitant relatif vaut :", choix: ["150", "110", "67", "50"], bonne: 0, explication: "100 x 30 / 20 = 150." },
{ q: "Le coefficient de variation est préféré à l'écart-type pour comparer deux années parce que :", choix: ["Il est sans unité et corrige l'effet du niveau moyen", "Il est toujours plus petit", "Il tient compte des migrations", "Il ne dépend que des valeurs extrêmes"], bonne: 0, explication: "L'écart-type augmente mécaniquement avec la croissance et l'inflation." },
{ q: "La convergence σ désigne :", choix: ["La baisse de la dispersion des PIB par habitant", "La croissance plus rapide des régions pauvres", "L'égalité des taux de croissance", "La hausse de la population des régions riches"], bonne: 0, explication: "La convergence β désigne le rattrapage des régions pauvres." },
{ q: "Une pente négative entre taux de croissance et logarithme du niveau initial indique :", choix: ["Une convergence β", "Une divergence", "Une convergence σ certaine", "Une absence de relation"], bonne: 0, explication: "Les régions initialement pauvres croissent plus vite." },
{ q: "Selon Williamson, les disparités régionales au cours du développement :", choix: ["Augmentent puis diminuent", "Diminuent toujours", "Augmentent toujours", "Restent constantes"], bonne: 0, explication: "C'est la courbe en cloche de Williamson." },
{ q: "En 2024, selon le HCP, la pauvreté multidimensionnelle en milieu rural est d'environ :", choix: ["13,1 %", "3,0 %", "6,8 %", "25 %"], bonne: 0, explication: "Contre 3,0 % en milieu urbain et 6,8 % au niveau national." },
{ q: "Le PIB par habitant national se calcule en divisant :", choix: ["Le PIB total par la population totale", "La somme des PIB par habitant par le nombre de régions", "Le PIB de la région la plus riche par sa population", "La population par le PIB"], bonne: 0, explication: "Cette moyenne est pondérée par la population de chaque région." },
],
},
2: {
titre: "La localisation des activités",
description: "Facteurs de localisation, modèle de Weber et indice matériel, rente foncière de von Thünen, places centrales de Christaller, loi de Reilly et modèle gravitaire.",
resume: md`
## L'essentiel — Localisation des activités

- Facteurs de localisation : transport des intrants et du produit, main-d'œuvre, marché, foncier, énergie, agglomération, aides.
- Weber : choisir le site qui minimise $CT = \sum q_k t_k d_k$.
- Indice matériel $IM = \frac{\text{poids des matières localisées}}{\text{poids du produit}}$ : $IM > 1$ orientation matières, sinon orientation marché.
- Isodapane critique : surcoût de transport égal à l'économie de main-d'œuvre.
- Von Thünen : rente $R(d) = Y(p - c) - Ytd$, limite $d_{max} = \frac{p - c}{t}$.
- Les cultures intensives et coûteuses à transporter occupent les cercles proches de la ville ; frontière là où les rentes sont égales.
- Christaller : seuil et portée des services, hiérarchie urbaine, armature urbaine.
- Reilly : point de rupture depuis A, $d_A = \frac{D}{1 + \sqrt{P_B / P_A}}$.
- Modèle gravitaire : $F_{ij} = k \frac{P_i P_j}{d_{ij}^2}$.
`,
exercices: md`
### Exercice 2 — Aire d'attraction commerciale

Deux villes A (1 200 000 habitants) et B (300 000 habitants) sont distantes de 90 km.

1. Calculez le point de rupture de Reilly depuis A.
2. Une commune située à 55 km de A, sur la route de B, fréquente-t-elle surtout A ou B ?
3. Si B atteint 1 200 000 habitants, où se situe le point de rupture ?

<details><summary>Voir le corrigé</summary>

1. $d_A = \frac{90}{1 + \sqrt{300\,000 / 1\,200\,000}} = \frac{90}{1 + 0,5} = $ **60 km**.
2. La commune est à 55 km de A, donc avant le point de rupture : elle est dans l'aire de **A**.
3. Populations égales : $d_A = 90 / 2 = $ **45 km**, à mi-chemin ; la commune passe dans l'aire de B.

</details>

### Exercice 3 — Prévoir des flux par le modèle gravitaire

Une ville A (1,2 million d'habitants) est reliée à B (0,3 million, 90 km) et à C (0,6 million, 150 km). On applique $F = \frac{P_i P_j}{d^2}$ (populations en millions).

1. Calculez l'indice de flux A-B et A-C.
2. Quel flux est le plus important ? Dans quel rapport ?
3. Une autoroute réduit la distance-temps A-C à l'équivalent de 100 km. Que devient le flux A-C ?

<details><summary>Voir le corrigé</summary>

1. A-B : $\frac{1,2 \times 0,3}{8\,100} = 4,44 \times 10^{-5}$ ; A-C : $\frac{1,2 \times 0,6}{22\,500} = 3,2 \times 10^{-5}$.
2. Le flux A-B est le plus fort, environ **1,39 fois** le flux A-C : la proximité compense la taille plus faible de B.
3. $\frac{0,72}{10\,000} = 7,2 \times 10^{-5}$ : le flux A-C est multiplié par $(150/100)^2 = $ **2,25** et dépasse désormais A-B. Une infrastructure modifie fortement la géographie des échanges.

</details>
`,
qcm: [
{ q: "Selon Weber, une industrie dont l'indice matériel est très supérieur à 1 s'installe plutôt :", choix: ["Près des matières premières", "Près du marché", "N'importe où", "Dans la capitale"], bonne: 0, explication: "La perte de poids rend le transport des matières plus coûteux que celui du produit." },
{ q: "Une matière ubiquiste est :", choix: ["Disponible partout et sans effet sur la localisation", "Rare et localisée", "Toujours importée", "Plus lourde que le produit fini"], bonne: 0, explication: "Exemple : l'eau courante ou le sable ordinaire." },
{ q: "L'isodapane critique correspond au surcoût de transport égal :", choix: ["À l'économie de main-d'œuvre", "Au prix du produit", "À la rente foncière", "Au coût fixe de l'usine"], bonne: 0, explication: "Au-delà, déplacer l'usine vers la main-d'œuvre bon marché n'est plus rentable." },
{ q: "Dans le modèle de von Thünen, la rente d'une culture diminue avec la distance parce que :", choix: ["Le coût de transport vers la ville augmente", "Le rendement baisse", "Le prix de vente augmente", "Le coût de production augmente"], bonne: 0, explication: "R(d) = Y(p - c) - Ytd." },
{ q: "Avec un rendement de 10 t/ha, un prix de 500, un coût de 300 et un transport de 2 par tonne et par km, la limite de culture est de :", choix: ["100 km", "250 km", "50 km", "200 km"], bonne: 0, explication: "(500 - 300) / 2 = 100 km." },
{ q: "Chez Christaller, la portée d'un service est :", choix: ["La distance maximale que les clients acceptent de parcourir", "La demande minimale qui le rend rentable", "Le nombre de villes qui l'offrent", "Le prix du service"], bonne: 0, explication: "La demande minimale est le seuil." },
{ q: "Un CHU ou une université se trouve dans :", choix: ["Quelques grandes villes seulement", "Toutes les communes", "Les seuls centres ruraux", "Aucune ville en particulier"], bonne: 0, explication: "Ce sont des services à seuil élevé, au sommet de la hiérarchie urbaine." },
{ q: "Deux villes de même population distantes de 80 km ont un point de rupture de Reilly situé à :", choix: ["40 km de chacune", "20 km de la première", "80 km", "60 km de la première"], bonne: 0, explication: "La racine du rapport des populations vaut 1, d = 80 / 2." },
{ q: "Dans le modèle gravitaire, si la distance est divisée par 2, le flux est :", choix: ["Multiplié par 4", "Multiplié par 2", "Divisé par 2", "Inchangé"], bonne: 0, explication: "Le flux est inversement proportionnel au carré de la distance." },
{ q: "Une usine d'embouteillage de boissons s'installe plutôt près du marché car :", choix: ["Le produit fini est lourd et l'eau est presque ubiquiste", "Les matières sont rares", "La main-d'œuvre y est moins chère", "La rente foncière y est plus faible"], bonne: 0, explication: "Le produit gagne du poids par rapport aux matières localisées." },
],
},
3: {
titre: "Agglomération et nouvelle économie géographique",
description: "Économies d'agglomération de Marshall et Jacobs, grappes et écosystèmes industriels, modèle centre-périphérie de Krugman, loi rang-taille et primatie.",
resume: md`
## L'essentiel — Agglomération et NEG

- Économies d'agglomération : gains **externes** dus à la proximité d'autres entreprises et ménages.
- Marshall (localisation, même secteur) : bassin de main-d'œuvre, fournisseurs spécialisés, diffusion des connaissances.
- Jacobs (urbanisation) : la diversité des grandes villes favorise l'innovation.
- Élasticité de la productivité à la densité $e$ : doubler la densité augmente la productivité de $2^e - 1$.
- Déséconomies : congestion, foncier, pollution ; la taille des villes résulte de l'équilibre des forces.
- Grappe (Porter) ; Maroc : écosystèmes industriels, automobile à Tanger (2012) et Kénitra (2019), aéronautique à Nouaceur.
- Krugman : rendements croissants + coûts de transport + mobilité du travail = causalité cumulative, centre et périphérie.
- Coûts de transport élevés : dispersion ; intermédiaires ou faibles : agglomération ; une infrastructure peut renforcer le centre.
- Loi rang-taille $P_r = \frac{P_1}{r^q}$, $q = \frac{\ln(P_1 / P_r)}{\ln r}$ ; primatie $\frac{P_1}{P_2}$.
`,
exercices: md`
### Exercice 2 — Loi rang-taille

La plus grande ville d'un pays compte 3,6 millions d'habitants et la cinquième 0,9 million.

1. Estimez l'exposant $q$ de la loi rang-taille.
2. Avec $q = 1$ et $P_1 = 4$ millions, quelles seraient les populations des villes de rang 2 à 5 ?
3. Que signifie un exposant inférieur à 1 ?

<details><summary>Voir le corrigé</summary>

1. $q = \frac{\ln(3,6 / 0,9)}{\ln 5} = \frac{\ln 4}{\ln 5} = \frac{1,386}{1,609} \approx $ **0,86**.
2. 2 ; 1,33 ; 1 ; 0,8 million.
3. Les villes secondaires sont plus grandes que ne le prévoit la loi de Zipf : la hiérarchie est moins dominée par la première ville, l'armature est plus équilibrée.

</details>

### Exercice 3 — Mesurer un gain d'agglomération

Dans une zone industrielle, l'élasticité de la productivité à la densité d'emploi est estimée à 0,05. La valeur ajoutée par salarié est de 200 000 DH.

1. De combien la productivité augmente-t-elle si la densité d'emploi double ? Si elle augmente de 50 % ?
2. La zone compte 10 000 salariés et la densité double. Quel est le gain annuel de valeur ajoutée, à effectif constant ?
3. Citez deux coûts qui pourraient annuler ce gain.

<details><summary>Voir le corrigé</summary>

1. $2^{0,05} - 1 \approx $ **3,53 %** ; $1,5^{0,05} - 1 \approx $ **2,05 %**.
2. $10\,000 \times 200\,000 \times 0,0353 \approx $ **70,6 millions de DH** par an.
3. La congestion (temps de transport des salariés et des marchandises) et la hausse des loyers et du foncier ; on peut citer aussi la pollution et la pression sur l'eau.

</details>
`,
qcm: [
{ q: "Les économies d'agglomération sont des économies :", choix: ["Externes à l'entreprise", "Internes liées à la taille de l'usine", "Liées uniquement aux aides publiques", "Propres aux entreprises publiques"], bonne: 0, explication: "Elles dépendent de l'environnement, pas de la taille de l'entreprise." },
{ q: "Selon Marshall, une source des économies de localisation est :", choix: ["Le bassin de main-d'œuvre spécialisée", "La diversité des secteurs", "Le prix élevé du foncier", "L'éloignement des concurrents"], bonne: 0, explication: "Avec les fournisseurs spécialisés et la diffusion des connaissances." },
{ q: "Les économies d'urbanisation mises en avant par Jane Jacobs reposent sur :", choix: ["La diversité des activités de la ville", "La spécialisation dans un seul secteur", "Les coûts de transport élevés", "Les rendements décroissants"], bonne: 0, explication: "Le croisement d'idées entre secteurs favorise l'innovation." },
{ q: "Dans le modèle de Krugman, un ingrédient indispensable à l'agglomération est :", choix: ["Les rendements croissants au niveau de l'usine", "La concurrence parfaite", "L'absence de coûts de transport", "L'immobilité de tous les travailleurs"], bonne: 0, explication: "Le coût fixe pousse à produire en un seul lieu." },
{ q: "Selon la nouvelle économie géographique, des coûts de transport très élevés conduisent plutôt à :", choix: ["La dispersion des activités", "L'agglomération", "La disparition de l'industrie", "Un monopole national"], bonne: 0, explication: "Chaque région doit produire pour son propre marché." },
{ q: "Une nouvelle autoroute entre une métropole et une région pauvre peut :", choix: ["Renforcer la métropole qui dessert la région sans s'y installer", "Toujours industrialiser la région pauvre", "Supprimer les économies d'agglomération", "Augmenter les coûts de transport"], bonne: 0, explication: "La route sert dans les deux sens." },
{ q: "Une force centrifuge dans le modèle centre-périphérie est :", choix: ["La demande des agriculteurs immobiles", "L'effet de taille du marché", "L'effet du coût de la vie", "La mobilité des travailleurs industriels"], bonne: 0, explication: "Leur demande dispersée pousse à produire dans chaque région." },
{ q: "Selon la loi rang-taille avec q = 1, la ville de rang 4 compte :", choix: ["Le quart de la population de la première", "La moitié", "Le tiers", "Le seizième"], bonne: 0, explication: "P4 = P1 / 4." },
{ q: "L'indice de primatie se calcule par :", choix: ["P1 / P2", "P2 / P1", "P1 / population totale", "Le nombre de villes de plus de 1 million"], bonne: 0, explication: "Il compare la première ville à la deuxième." },
{ q: "La dépendance au chemin (path dependence) signifie que :", choix: ["Un petit avantage initial peut décider durablement du lieu de concentration", "Les entreprises suivent toujours les routes", "La localisation ne dépend que des ressources naturelles", "Les coûts de transport sont nuls"], bonne: 0, explication: "La causalité cumulative amplifie les petites différences de départ." },
],
},
4: {
titre: "Les théories du développement régional",
description: "Base économique et quotient de localisation, multiplicateur régional et fuites, pôles de croissance de Perroux, Myrdal et Hirschman, développement endogène.",
resume: md`
## L'essentiel — Théories du développement régional

- Activités **basiques** : vendent hors de la région ; activités **domestiques** : servent la demande locale.
- Multiplicateur de base $k = \frac{E}{E_B} = \frac{1}{1 - s}$, $\Delta E = k \Delta E_B$.
- Quotient de localisation $QL = \frac{E_{ir}/E_r}{E_{in}/E_n}$ ; emploi basique $E_{ir} - \frac{E_r}{E_n} E_{in}$.
- La méthode du $QL$ sous-estime l'emploi basique et surestime le multiplicateur.
- Multiplicateur régional $k_r = \frac{1}{1 - c(1-t) + m}$ : les fuites d'importations le réduisent.
- Perroux : pôle de croissance autour d'une **industrie motrice**, effets d'entraînement amont, aval et par les revenus.
- Risque de « cathédrale dans le désert » si les liens locaux sont faibles.
- Myrdal : causation circulaire cumulative, effets de **remous** contre effets de **diffusion** ; Hirschman : polarisation et diffusion.
- Développement endogène : districts (Becattini), milieux innovateurs, ressources territoriales, économie sociale, INDH (2005).
`,
exercices: md`
### Exercice 2 — L'effet des fuites

Un programme public injecte 500 millions de DH dans une région. La propension marginale à consommer est de 0,8 et le taux d'imposition de 0,2.

1. Calculez l'effet sur le revenu régional si la propension à importer vaut 0,3, puis 0,5.
2. Quel serait le multiplicateur dans une économie fermée ?
3. Proposez deux mesures pour réduire les fuites.

<details><summary>Voir le corrigé</summary>

1. $m = 0,3$ : $\frac{500}{1 - 0,64 + 0,3} = \frac{500}{0,66} \approx $ **758 millions de DH** ; $m = 0,5$ : $\frac{500}{0,86} \approx $ **581 millions de DH**.
2. $\frac{1}{1 - 0,64} \approx $ **2,78**.
3. Réserver une part des marchés publics aux entreprises locales capables de les exécuter (allotissement), développer la sous-traitance régionale et la formation des fournisseurs, favoriser l'embauche de résidents.

</details>

### Exercice 3 — Repérer la spécialisation

Une province compte 40 000 emplois, dont 8 000 dans la pêche et la conserverie. Au niveau national, ce secteur représente 2 % de l'emploi.

1. Calculez le quotient de localisation.
2. Calculez l'emploi basique du secteur.
3. Si l'emploi basique total de la province est de 12 000, quel est le multiplicateur ? Combien d'emplois sont menacés par la fermeture d'une conserverie de 600 salariés ?

<details><summary>Voir le corrigé</summary>

1. $QL = \frac{8\,000 / 40\,000}{0,02} = \frac{0,20}{0,02} = $ **10** : très forte spécialisation.
2. $8\,000 - 0,02 \times 40\,000 = $ **7 200 emplois**.
3. $k = 40\,000 / 12\,000 \approx $ **3,33** ; emplois menacés : $600 \times 3,33 = $ **2 000**, dont 1 400 emplois induits.

</details>
`,
qcm: [
{ q: "Une activité basique se caractérise par :", choix: ["Des ventes hors de la région", "Des ventes aux seuls ménages locaux", "Un emploi public", "Une petite taille"], bonne: 0, explication: "Elle fait entrer des revenus dans la région." },
{ q: "Un quotient de localisation supérieur à 1 signifie que :", choix: ["La région est plus spécialisée que le pays dans ce secteur", "Le secteur est en déclin", "La région n'exporte pas", "Le secteur emploie plus de la moitié des actifs"], bonne: 0, explication: "La part du secteur dans la région dépasse sa part nationale." },
{ q: "Si l'emploi basique est de 50 000 et l'emploi total de 200 000, le multiplicateur de base vaut :", choix: ["4", "0,25", "2", "150 000"], bonne: 0, explication: "200 000 / 50 000." },
{ q: "La méthode du quotient de localisation tend à :", choix: ["Surestimer le multiplicateur", "Surestimer l'emploi basique", "Donner des résultats exacts", "Ignorer les secteurs à QL supérieur à 1"], bonne: 0, explication: "Elle sous-estime l'emploi basique." },
{ q: "Le multiplicateur keynésien régional est plus faible que le multiplicateur national surtout à cause :", choix: ["De la forte propension à importer", "D'une propension à consommer plus élevée", "De l'absence d'impôts", "Des exportations"], bonne: 0, explication: "Les dépenses fuient vers les régions qui produisent les biens achetés." },
{ q: "Chez Perroux, l'industrie motrice :", choix: ["Entraîne d'autres secteurs par ses achats et ses ventes", "Est toujours une PME", "Ne vend qu'au marché local", "Est sans lien avec les autres secteurs"], bonne: 0, explication: "Effets d'entraînement en amont, en aval et par les revenus." },
{ q: "L'expression « cathédrale dans le désert » désigne :", choix: ["Un grand projet sans liens avec l'économie locale", "Un pôle très intégré", "Un district de PME", "Une ville nouvelle réussie"], bonne: 0, explication: "Intrants importés, cadres venus d'ailleurs, profits rapatriés." },
{ q: "Les effets de remous (backwash) selon Myrdal comprennent :", choix: ["Le départ des jeunes qualifiés vers le centre", "La demande du centre pour les produits de la périphérie", "La diffusion des techniques", "Les transferts publics"], bonne: 0, explication: "Ils creusent les écarts régionaux." },
{ q: "Les districts industriels de Becattini reposent sur :", choix: ["Des réseaux de PME spécialisées qui coopèrent et se concurrencent", "Une seule grande entreprise", "Des entreprises publiques", "L'absence de liens entre entreprises"], bonne: 0, explication: "Exemple de la Troisième Italie." },
{ q: "Selon la loi organique 111-14, la promotion de l'économie sociale et des produits régionaux relève :", choix: ["Des compétences propres de la région", "Des seules compétences de l'État", "Des communes uniquement", "D'aucune collectivité"], bonne: 0, explication: "Elle figure dans les compétences propres en matière de développement économique." },
],
},
5: {
titre: "La planification du développement régional",
description: "Planification impérative, indicative et stratégique, plans marocains, régionalisation avancée, PDR et SRAT de la loi 111-14, choix de projets multicritère.",
resume: md`
## L'essentiel — Planification régionale

- Planification **impérative** (objectifs obligatoires), **indicative** (orientations), **stratégique** (vision, priorités, indicateurs).
- Maroc : plans de développement du plan quinquennal 1960-1964 au plan 2000-2004 (indicatifs), puis stratégies sectorielles et Nouveau modèle de développement (2021).
- Régionalisation avancée : Constitution de 2011, 12 régions en 2015, lois organiques 111-14, 112-14 et 113-14, charte de la déconcentration.
- Compétences de la région : **propres** (développement régional), **partagées** avec l'État, **transférées**.
- **PDR** : établi la première année du mandat, pour **six ans**, actualisable à partir de la troisième année (article 83).
- **SRAT** : document de référence pour l'aménagement de l'espace régional (article 88).
- Exécution : contrats État-région, Agence régionale d'exécution des projets, budget sur programmation triennale.
- $VAN_{sociale} = -I_0 + B \frac{1 - (1+i)^{-n}}{i}$ ; sous contrainte de budget, indice de profitabilité $\frac{VAN}{I_0}$ et comparaison des combinaisons.
- Multicritère : normalisation $\frac{x - x_{min}}{x_{max} - x_{min}}$, score pondéré, test de sensibilité aux poids.
`,
exercices: md`
### Exercice 2 — VAN sociale d'une route rurale

Une route rurale coûte 120 millions de DH. Elle procure chaque année, pendant 20 ans, des gains de temps et de coûts de transport de 14 millions de DH, et son entretien coûte 2 millions de DH par an.

1. Calculez la VAN sociale au taux de 6 %.
2. Même calcul au taux de 10 %. Commentez.

<details><summary>Voir le corrigé</summary>

1. Avantage net annuel : 12 MDH. Facteur d'actualisation : $\frac{1 - 1,06^{-20}}{0,06} = 11,470$. $VAN = -120 + 12 \times 11,470 = $ **+17,6 MDH** : projet socialement rentable.
2. Facteur : $\frac{1 - 1,10^{-20}}{0,10} = 8,514$. $VAN = -120 + 12 \times 8,514 = $ **-17,8 MDH**. Le résultat dépend fortement du taux d'actualisation social : les projets d'infrastructure, aux avantages longs, sont pénalisés par un taux élevé. Il faut aussi chiffrer les avantages non monétaires (accès à l'école et au dispensaire).

</details>

### Exercice 3 — Financer un programme de développement régional

Le PDR d'une région prévoit 6 000 millions de DH d'investissements sur six ans : 30 % à la charge de la région, 50 % de l'État par contrat, 20 % de partenaires (établissements publics, bailleurs). Le budget d'équipement annuel disponible de la région est de 280 millions de DH.

1. Calculez la part de chaque financeur et la contribution annuelle moyenne de la région.
2. Quel est le besoin de financement non couvert de la région sur six ans ?
3. Proposez deux solutions.

<details><summary>Voir le corrigé</summary>

1. Région **1 800 MDH**, État **3 000 MDH**, partenaires **1 200 MDH** ; contribution annuelle moyenne de la région : $1\,800 / 6 = $ **300 MDH**.
2. Écart annuel : $300 - 280 = 20$ MDH, soit **120 MDH** sur six ans.
3. Recourir à l'emprunt pour les projets rentables (dans les limites prévues par les textes), étaler certains projets au-delà de la période (phasage), ou renégocier les parts dans le contrat avec l'État ; l'actualisation possible du PDR à partir de la troisième année permet d'ajuster.

</details>
`,
qcm: [
{ q: "Une planification qui fixe des orientations sans obliger les entreprises est dite :", choix: ["Indicative", "Impérative", "Centralisée obligatoire", "Sectorielle"], bonne: 0, explication: "Les plans marocains étaient indicatifs." },
{ q: "Le premier plan quinquennal marocain couvre la période :", choix: ["1960-1964", "1956-1960", "1973-1977", "2000-2004"], bonne: 0, explication: "Le dernier plan de la série couvre 2000-2004." },
{ q: "La loi organique relative aux régions est la loi :", choix: ["111-14", "112-14", "113-14", "130-13"], bonne: 0, explication: "112-14 concerne les préfectures et provinces, 113-14 les communes." },
{ q: "Le programme de développement régional fixe les actions pour une durée de :", choix: ["Six ans", "Trois ans", "Dix ans", "Un an"], bonne: 0, explication: "Article 83 de la loi organique 111-14." },
{ q: "Le PDR doit être établi :", choix: ["Au cours de la première année du mandat du conseil", "À la fin du mandat", "Tous les ans", "Par le ministère de l'Intérieur seul"], bonne: 0, explication: "Il peut être actualisé à partir de la troisième année." },
{ q: "Le document de référence pour l'aménagement de l'espace régional est :", choix: ["Le schéma régional d'aménagement du territoire", "Le budget annuel", "Le plan communal d'action", "La loi de finances"], bonne: 0, explication: "Le SRAT, prévu par l'article 88." },
{ q: "Les compétences que la région exerce seule sont les compétences :", choix: ["Propres", "Partagées", "Transférées", "Déléguées aux communes"], bonne: 0, explication: "Elles portent sur le développement régional." },
{ q: "Sous contrainte de budget, il est préférable de classer les projets selon :", choix: ["L'indice de profitabilité, puis de comparer les combinaisons", "Le coût le plus élevé", "La VAN seule", "L'ordre d'arrivée des dossiers"], bonne: 0, explication: "Un gros projet peut évincer deux projets plus rentables par dirham." },
{ q: "En normalisation min-max, un projet qui a la valeur minimale d'un critère à maximiser reçoit :", choix: ["0", "1", "0,5", "La valeur brute"], bonne: 0, explication: "(x - xmin) / (xmax - xmin) = 0." },
{ q: "Le score d'une analyse multicritère :", choix: ["Dépend des poids choisis et doit être testé", "Est indépendant des poids", "Remplace toute décision politique", "Est toujours égal à la VAN"], bonne: 0, explication: "On présente la sensibilité du classement aux poids." },
],
},
6: {
titre: "Politiques régionales, financement et évaluation",
description: "Efficacité et équité, approches par les lieux ou les personnes, PRDTS, ressources des régions (article 188), FMNS et FSIR, péréquation et double différence.",
resume: md`
## L'essentiel — Politiques régionales

- Deux objectifs : **efficacité** (valoriser chaque potentiel) et **équité** (réduire les écarts) ; approches **par les personnes** ou **par les lieux**.
- Instruments : infrastructures, incitations (loi-cadre 03-22, zones d'accélération industrielle), programmes territoriaux, formation.
- PRDTS 2017-2023 : environ **50 milliards de DH** pour le monde rural (routes, eau, électricité, écoles, santé) ; INDH depuis 2005.
- Article 188 de la loi organique 111-14 : **5 % de l'IS**, **5 % de l'IR**, **20 % de la taxe sur les contrats d'assurance**, plus des crédits du budget général (objectif de 10 milliards de DH à l'horizon 2021).
- Constitution de 2011 (article 142) : **Fonds de mise à niveau sociale** et **Fonds de solidarité interrégionale**.
- Péréquation : $F_i = F\left[\alpha \frac{P_i}{\sum P_j} + (1-\alpha)\frac{P_i \bar{y}/y_i}{\sum P_j \bar{y}/y_j}\right]$ ; juger la dotation **par habitant**.
- Double différence : $(Y_{a,après} - Y_{a,avant}) - (Y_{t,après} - Y_{t,avant})$, sous l'hypothèse de tendances parallèles.
- Coût par emploi = coût public / emplois attribuables ; corriger de l'effet de **déplacement** et de l'effet d'**aubaine**.
- Gouvernance multiniveau : contrats État-région, déconcentration, capacité d'exécution des régions.
`,
exercices: md`
### Exercice 2 — Les parts d'impôts affectées aux régions

*Montants hypothétiques.* Une année, le produit de l'IS est de 70 000 millions de DH, celui de l'IR de 50 000 millions et celui de la taxe sur les contrats d'assurance de 6 000 millions.

1. Calculez le montant transféré aux régions au titre de l'article 188 de la loi organique 111-14.
2. Quel complément du budget général faudrait-il pour atteindre 10 milliards de DH ?

<details><summary>Voir le corrigé</summary>

1. $0,05 \times 70\,000 + 0,05 \times 50\,000 + 0,20 \times 6\,000 = 3\,500 + 2\,500 + 1\,200 = $ **7 200 millions de DH**.
2. $10\,000 - 7\,200 = $ **2 800 millions de DH** de crédits du budget général.

</details>

### Exercice 3 — Effet d'aubaine d'une prime à l'investissement

Une prime territoriale de 300 millions de DH a accompagné des projets créant 2 500 emplois. Une enquête auprès des entreprises montre que 40 % de ces projets auraient été réalisés au même endroit sans la prime.

1. Calculez le coût brut par emploi.
2. Calculez le nombre d'emplois réellement dus à la prime et le coût par emploi corrigé.
3. Comment réduire l'effet d'aubaine ?

<details><summary>Voir le corrigé</summary>

1. $300\,000\,000 / 2\,500 = $ **120 000 DH** par emploi.
2. Emplois additionnels : $2\,500 \times 0,6 = $ **1 500** ; coût corrigé : $300\,000\,000 / 1\,500 = $ **200 000 DH**.
3. Cibler les territoires et les projets où la prime change réellement la décision, conditionner le versement aux emplois effectivement créés, et évaluer régulièrement avec un groupe témoin.

</details>
`,
qcm: [
{ q: "L'approche « par les personnes » d'une politique régionale consiste à :", choix: ["Aider les individus où qu'ils soient", "Aider uniquement les régions pauvres", "Subventionner les entreprises du centre", "Interdire les migrations"], bonne: 0, explication: "Éducation, protection sociale, mobilité, sans cibler un lieu." },
{ q: "Le PRDTS (2017-2023) visait principalement :", choix: ["Le monde rural", "Les grandes métropoles", "Les zones franches", "Le secteur bancaire"], bonne: 0, explication: "Routes, eau, électricité, écoles et santé en milieu rural." },
{ q: "Selon l'article 188 de la loi organique 111-14, la part de l'IS affectée aux régions est de :", choix: ["5 %", "20 %", "10 %", "1 %"], bonne: 0, explication: "5 % de l'IS, 5 % de l'IR et 20 % de la taxe sur les contrats d'assurance." },
{ q: "Le Fonds de mise à niveau sociale et le Fonds de solidarité interrégionale ont été créés par :", choix: ["La Constitution de 2011", "La loi de finances 2000", "Le plan 1960-1964", "La charte de l'investissement"], bonne: 0, explication: "Article 142 de la Constitution." },
{ q: "L'ordonnateur du Fonds de solidarité interrégionale est :", choix: ["Le ministre de l'Intérieur", "Le Chef du gouvernement", "Le président de chaque région", "Bank Al-Maghrib"], bonne: 0, explication: "Le Chef du gouvernement est l'ordonnateur du Fonds de mise à niveau sociale." },
{ q: "Une péréquation se juge surtout à :", choix: ["La dotation par habitant de chaque région", "Le montant total de chaque région", "La taille du fonds", "Le nombre de régions"], bonne: 0, explication: "Une région peuplée reçoit beaucoup en total même si elle est riche." },
{ q: "Dans une double différence, l'hypothèse clé est :", choix: ["Les tendances parallèles", "L'égalité des niveaux de départ", "L'absence de conjoncture", "Le tirage au sort des territoires"], bonne: 0, explication: "Sans la politique, aidés et témoins auraient évolué de la même façon." },
{ q: "Emploi des aidés : 100 puis 120 ; des témoins : 200 puis 220. L'effet par double différence en niveau est de :", choix: ["0", "20", "40", "10"], bonne: 0, explication: "(120 - 100) - (220 - 200) = 0." },
{ q: "L'effet de déplacement désigne :", choix: ["Des emplois transférés d'un territoire voisin sans création nette", "Des emplois qui auraient été créés sans l'aide", "Le déménagement des fonctionnaires", "La baisse des coûts de transport"], bonne: 0, explication: "L'effet d'aubaine désigne les emplois qui auraient existé sans l'aide." },
{ q: "Le Fonds de mise à niveau sociale intervient notamment dans :", choix: ["L'eau potable, l'électricité, la santé et l'éducation", "Les marchés financiers", "Le commerce extérieur", "La politique monétaire"], bonne: 0, explication: "Il résorbe les déficits en développement humain et en équipements." },
],
},
};

export default chapitres;
