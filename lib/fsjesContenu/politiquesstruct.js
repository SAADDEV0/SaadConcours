// Politiques Économiques Structurelles (S6, filière Économétrie appliquée ; aussi S5 Politiques économiques et territoires) — compléments par chapitre : description SEO, résumé, exercices 2 et 3, QCM.
const md = String.raw;

const chapitres = {
1: {
titre: "Politiques conjoncturelles et politiques structurelles",
description: "Politique conjoncturelle ou structurelle, croissance potentielle, écart de production, contributions du capital, du travail et de la productivité, NMD.",
resume: md`
## L'essentiel — Conjoncturel et structurel

- **Politique conjoncturelle** : court terme, agit sur la demande globale (budget, monnaie) pour ramener la production vers son potentiel.
- **Politique structurelle** : moyen et long terme, modifie règles, institutions et incitations pour élever la production potentielle.
- **Production potentielle** : production obtenue avec une utilisation normale des facteurs, sans tensions inflationnistes.
- Écart de production $= \frac{Y - Y^*}{Y^*} \times 100$ ; négatif = capacités inutilisées, positif = surchauffe.
- Temps de doublement $T = \frac{\ln 2}{\ln(1+g)} \approx \frac{70}{g\,(\%)}$.
- Décomposition : $g_Y = g_A + \alpha g_K + (1-\alpha) g_L$ ; chaque réforme agit sur un terme.
- Cinq domaines : marchés des biens, industrie et investissement, travail, capital humain et innovation, État.
- Le coût d'une réforme vient souvent avant son bénéfice, et elle fait des perdants visibles.
- **NMD (mai 2021)**, cibles 2035 : doubler le PIB par habitant, 45 % d'activité féminine, 80 % d'emploi formel.
- Activité féminine à 19 % en 2025 : l'écart avec la cible montre qu'une réforme se mesure, pas seulement s'annonce.
`,
exercices: md`
### Exercice 2 — Qualifier des mesures

Classez chaque mesure (conjoncturelle, structurelle ou les deux) et justifiez.

1. Bank Al-Maghrib baisse son taux directeur de 25 points de base.
2. Une loi simplifie la création d'entreprise et réduit les délais d'obtention des autorisations.
3. L'État lance un programme de construction de barrages et de stations de dessalement.
4. Une prime exceptionnelle est versée aux ménages modestes pendant une hausse des prix.

<details><summary>Voir le corrigé</summary>

1. **Conjoncturelle** : action monétaire de court terme sur la demande.
2. **Structurelle** : changement durable des règles, qui agit sur l'entrée d'entreprises et la productivité.
3. **Les deux** : le chantier soutient la demande, puis les ouvrages augmentent la capacité de production (eau pour l'agriculture et l'industrie).
4. **Conjoncturelle** : mesure temporaire de soutien du pouvoir d'achat.

</details>

### Exercice 3 — Écart de production et contribution des facteurs

Une économie a $\alpha = 0{,}35$. Le capital croît de 4 %, l'emploi de 2 % et la PGF de 1 %. Le PIB effectif est de 980 milliards de DH, le potentiel de 950 milliards.

1. Calculez la croissance potentielle.
2. Calculez l'écart de production et interprétez.

<details><summary>Voir le corrigé</summary>

1. $g_Y = 1 + 0{,}35 \times 4 + 0{,}65 \times 2 = 1 + 1{,}4 + 1{,}3 = $ **3,7 %**.
2. $\frac{980 - 950}{950} \times 100 \approx $ **+3,16 %** : la production dépasse le potentiel, l'économie est en surchauffe. Le risque est l'inflation ; la politique conjoncturelle devrait être resserrée, pas assouplie.

</details>
`,
qcm: [
{ q: "Une politique structurelle vise principalement :", choix: ["La production potentielle", "L'écart de production de l'année", "Le taux de change du mois", "Le solde budgétaire trimestriel"], bonne: 0, explication: "Elle déplace le potentiel en modifiant les règles et les institutions." },
{ q: "Un écart de production négatif signifie que :", choix: ["La production effective est inférieure au potentiel", "Le potentiel a baissé", "L'économie est en surchauffe", "L'inflation accélère forcément"], bonne: 0, explication: "Il y a des capacités inutilisées." },
{ q: "Avec un PIB effectif de 900 et un potentiel de 1 000, l'écart de production vaut :", choix: ["-10 %", "+10 %", "-11,1 %", "+11,1 %"], bonne: 0, explication: "(900 - 1 000) / 1 000." },
{ q: "Selon la règle des 70, une croissance de 3,5 % par an double le PIB en environ :", choix: ["20 ans", "35 ans", "7 ans", "14 ans"], bonne: 0, explication: "70 / 3,5 = 20." },
{ q: "Avec alpha = 0,4, une croissance du capital de 5 % contribue à la croissance potentielle pour :", choix: ["2 points", "5 points", "3 points", "0,4 point"], bonne: 0, explication: "0,4 x 5." },
{ q: "Une hausse du taux d'activité des femmes agit sur :", choix: ["La croissance du travail", "La croissance du capital", "Le taux directeur", "La seule demande globale"], bonne: 0, explication: "Elle augmente le terme (1 - alpha) gL." },
{ q: "Le rapport sur le Nouveau modèle de développement a été présenté en :", choix: ["Mai 2021", "Mai 2011", "Juin 2016", "Janvier 2025"], bonne: 0, explication: "Avec des cibles à l'horizon 2035." },
{ q: "Parmi les cibles du NMD pour 2035 figure :", choix: ["Un taux d'activité des femmes de 45 %", "Un taux de chômage de 0 %", "Une inflation de 10 %", "La fin de l'investissement public"], bonne: 0, explication: "Avec le doublement du PIB par habitant et 80 % d'emploi formel." },
{ q: "Un investissement en infrastructures relève :", choix: ["Des deux familles de politique", "De la seule politique monétaire", "D'aucune politique économique", "De la seule politique conjoncturelle"], bonne: 0, explication: "Il soutient la demande puis augmente la capacité de production." },
{ q: "Une croissance fondée surtout sur l'accumulation du capital est fragile parce que :", choix: ["Le capital a des rendements décroissants", "Le capital ne se déprécie jamais", "Le travail n'a aucun rôle", "La productivité ne peut pas croître"], bonne: 0, explication: "C'est l'enseignement du modèle de Solow." },
],
},
2: {
titre: "La politique industrielle et la politique d'investissement",
description: "Pourquoi une politique industrielle, instruments horizontaux et verticaux, plans marocains, charte de l'investissement 03-22, coût par emploi, effet d'aubaine.",
resume: md`
## L'essentiel — Politique industrielle et investissement

- **Politique industrielle** : interventions qui modifient la structure de la production (secteurs, technologies, territoires).
- Justifications : externalités d'apprentissage, industrie naissante (aide **temporaire**, List), coordination, découverte des coûts (Hausmann-Rodrik).
- Instruments **horizontaux** (formation, infrastructures, simplification) et **verticaux** (primes et zones sectorielles).
- Risques : capture, effet d'aubaine, coût d'opportunité, course aux subventions.
- Bonnes pratiques : aides conditionnées, limitées dans le temps, évaluées et retirées en cas d'échec.
- Maroc : Plan Émergence (2005), Pacte national (2009-2015), Plan d'accélération industrielle (2014-2020, écosystèmes).
- **Loi-cadre 03-22** (charte de l'investissement, 2022) : prime commune, prime territoriale (10 % liste A, 15 % liste B), prime sectorielle ; cumul plafonné à 30 % du primable.
- Coût par emploi additionnel $= \frac{\text{Aide}}{(1-p) \times E}$.
- $VAN_{sociale} = (1-p) E\, b\, \frac{1-(1+i)^{-n}}{i} - \text{Aide}$.
`,
exercices: md`
### Exercice 2 — Plafond et liste territoriale

Un projet agro-industriel de 250 millions de DH d'investissement primable s'installe dans une province de la liste A. On suppose une prime commune de 12 % et une prime sectorielle de 10 %.

1. Calculez la prime.
2. Même question si la province relevait de la liste B.

<details><summary>Voir le corrigé</summary>

1. Taux : $12 + 10 + 10 = 32\ \%$, ramené à **30 %** ; prime : $0{,}30 \times 250 = $ **75 millions de DH**.
2. Taux : $12 + 10 + 15 = 37\ \%$, ramené aussi à **30 %** : prime inchangée, **75 millions de DH**. Au-delà du plafond, la prime territoriale ne joue plus : la différence entre les listes n'est réelle que pour les projets dont les autres primes sont faibles.

</details>

### Exercice 3 — Effet d'aubaine

Un programme d'aide a coûté 45 millions de DH et les entreprises aidées déclarent 600 emplois. Une évaluation compare ces entreprises à des entreprises semblables non aidées et conclut que 55 % des emplois auraient été créés sans le programme.

1. Calculez le coût apparent et le coût réel par emploi.
2. Le gain social annuel d'un emploi additionnel est de 20 000 DH pendant 6 ans, au taux de 5 %. Le programme est-il rentable pour la collectivité ?

<details><summary>Voir le corrigé</summary>

1. Coût apparent : $45\,000\,000 / 600 = $ **75 000 DH** ; emplois additionnels : $0{,}45 \times 600 = 270$ ; coût réel : $45\,000\,000 / 270 \approx $ **166 667 DH**.
2. Facteur : $\frac{1 - 1{,}05^{-6}}{0{,}05} \approx 5{,}0757$ ; gain actualisé : $270 \times 20\,000 \times 5{,}0757 \approx 27{,}41$ millions de DH ; VAN sociale $\approx 27{,}41 - 45 = $ **-17,59 millions** : le programme détruit de la valeur, à cause d'un effet d'aubaine trop fort.

</details>
`,
qcm: [
{ q: "L'argument de l'industrie naissante justifie une protection :", choix: ["Temporaire", "Définitive", "Réservée aux secteurs en déclin", "Sans condition de résultat"], bonne: 0, explication: "Le temps que l'activité atteigne sa taille efficace." },
{ q: "L'effet d'aubaine désigne :", choix: ["Une aide qui finance un projet qui aurait eu lieu sans elle", "Une hausse des exportations due à l'aide", "Un emploi créé dans une autre région", "La baisse du coût de l'aide"], bonne: 0, explication: "L'aide n'a alors aucun effet additionnel." },
{ q: "Un instrument horizontal de politique industrielle est par exemple :", choix: ["La formation professionnelle ouverte à tous les secteurs", "Une prime réservée aux constructeurs automobiles", "Une zone dédiée à l'aéronautique", "Un accord avec un seul investisseur"], bonne: 0, explication: "Il ne choisit pas de secteur gagnant." },
{ q: "Le Plan d'accélération industrielle couvrait la période :", choix: ["2014-2020", "2005-2008", "1995-2000", "2022-2035"], bonne: 0, explication: "Il a introduit les écosystèmes industriels." },
{ q: "La charte de l'investissement de 2022 est la loi-cadre :", choix: ["03-22", "104-12", "15-18", "36-15"], bonne: 0, explication: "Elle remplace la charte de 1995." },
{ q: "La prime territoriale pour une province de la liste B est de :", choix: ["15 %", "10 %", "30 %", "5 %"], bonne: 0, explication: "10 % pour la liste A, 15 % pour la liste B." },
{ q: "Une aide de 90 millions de DH pour 1 000 emplois dont 40 % auraient existé sans elle coûte par emploi additionnel :", choix: ["150 000 DH", "90 000 DH", "36 000 DH", "225 000 DH"], bonne: 0, explication: "90 000 000 / 600." },
{ q: "La capture désigne :", choix: ["La pression des bénéficiaires pour garder une aide devenue inutile", "Le rachat d'une entreprise par l'État", "Le transfert de technologie", "La hausse des exportations"], bonne: 0, explication: "C'est un risque majeur des aides sectorielles." },
{ q: "L'argument de découverte des coûts est associé à :", choix: ["Hausmann et Rodrik", "Adam Smith", "Coase", "Hotelling"], bonne: 0, explication: "Le premier entrant supporte le risque, les imitateurs captent le gain." },
{ q: "Pour juger une aide, il faut comparer sa VAN sociale :", choix: ["Aux autres usages possibles des fonds publics", "Au seul chiffre d'affaires de l'entreprise", "Au taux de change", "Au nombre d'entreprises du secteur"], bonne: 0, explication: "C'est le coût d'opportunité des fonds publics." },
],
},
3: {
titre: "La politique de la concurrence et la régulation des marchés",
description: "Coût du pouvoir de marché, ententes, abus de position dominante, concentrations (lois 104-12 et 40-21), indice de Herfindahl et secteurs de réseau.",
resume: md`
## L'essentiel — Concurrence et régulation

- La concurrence est une politique structurelle de **productivité** : entrée, sortie, innovation.
- Monopole avec $P = a - bQ$ et coût $c$ : $Q_m = \frac{a-c}{2b}$, $P_m = \frac{a+c}{2}$.
- Transfert $= (P_m - c) Q_m$ ; perte sèche (Harberger) $= \frac{1}{2}(P_m - c)(Q_c - Q_m)$.
- Trois piliers : **ententes**, **abus de position dominante** (et de dépendance économique), **contrôle des concentrations**.
- Être dominant n'est pas interdit ; l'abus l'est. La clémence aide à détecter les cartels.
- Maroc : loi **104-12** (2014) modifiée par la loi **40-21** (2022), Conseil de la concurrence (loi 20-13, Constitution de 2011).
- Seuils de notification relevés : 1,2 milliard de DH de chiffre d'affaires mondial, 400 millions au Maroc, critère de 40 % de part de marché.
- $HHI = \sum s_i^2$ (parts en points) ; au-delà de 2 000, marché très concentré ; fusion : $\Delta HHI = 2 s_1 s_2$.
- Secteurs de réseau : séparer infrastructure et services, accès non discriminatoire, régulateur sectoriel (ANRT, ANRE).
`,
exercices: md`
### Exercice 2 — Perte sèche d'un monopole

La demande d'un service est $P = 200 - 2Q$ et le coût marginal est constant, égal à 40.

1. Calculez l'équilibre de concurrence et l'équilibre de monopole.
2. Calculez le transfert et la perte sèche.

<details><summary>Voir le corrigé</summary>

1. Concurrence : $200 - 2Q = 40$, $Q_c = 80$, $P_c = 40$. Monopole : $Rm = 200 - 4Q = 40$, $Q_m = 40$, $P_m = 200 - 80 = 120$.
2. Transfert : $(120 - 40) \times 40 = $ **3 200** ; perte sèche : $\frac{1}{2} \times 80 \times 40 = $ **1 600**.

</details>

### Exercice 3 — Une concentration dans la distribution

Sur un marché de la grande distribution, les parts sont : A 30 %, B 22 %, C 18 %, D 15 %, autres 15 enseignes de 1 % chacune.

1. Calculez le HHI.
2. B rachète D. Calculez la variation et le nouvel indice. Commentez.

<details><summary>Voir le corrigé</summary>

1. $30^2 + 22^2 + 18^2 + 15^2 + 15 \times 1^2 = 900 + 484 + 324 + 225 + 15 = $ **1 948** : concentration modérée, proche du seuil de 2 000.
2. $\Delta HHI = 2 \times 22 \times 15 = $ **660** ; nouvel HHI : **2 608**. L'opération fait passer le marché en zone très concentrée avec une forte hausse : examen approfondi, et éventuelle cession de magasins dans les villes où B et D sont tous deux présents.

</details>
`,
qcm: [
{ q: "En droit de la concurrence, être en position dominante est :", choix: ["Autorisé, seul l'abus est interdit", "Toujours interdit", "Autorisé seulement pour les entreprises publiques", "Interdit au-delà de 20 % de part de marché"], bonne: 0, explication: "L'abus de position dominante est sanctionné, pas la domination." },
{ q: "La perte sèche d'un monopole correspond :", choix: ["Aux échanges avantageux qui n'ont plus lieu", "Au profit du monopole", "Aux impôts payés", "À la dépense des consommateurs"], bonne: 0, explication: "C'est le triangle de Harberger." },
{ q: "Avec P = 100 - Q et un coût marginal de 20, le prix de monopole vaut :", choix: ["60", "20", "40", "80"], bonne: 0, explication: "Rm = 100 - 2Q = 20 donne Q = 40 et P = 60." },
{ q: "Un monopole a un HHI de :", choix: ["10 000", "100", "1 000", "1"], bonne: 0, explication: "100 au carré." },
{ q: "La fusion de deux entreprises de 20 % et 10 % augmente le HHI de :", choix: ["400", "200", "900", "30"], bonne: 0, explication: "2 x 20 x 10." },
{ q: "La loi marocaine sur la liberté des prix et de la concurrence est la loi :", choix: ["104-12", "03-22", "31-08", "09-08"], bonne: 0, explication: "Modifiée par la loi 40-21." },
{ q: "La loi 40-21 a porté le seuil de chiffre d'affaires mondial de notification à :", choix: ["1,2 milliard de DH", "750 millions de DH", "400 millions de DH", "5 milliards de DH"], bonne: 0, explication: "Le seuil marocain est passé à 400 millions de DH." },
{ q: "La procédure de clémence sert à :", choix: ["Détecter les ententes grâce à la dénonciation d'un membre", "Autoriser les fusions", "Fixer les prix réglementés", "Réduire l'impôt des PME"], bonne: 0, explication: "Le premier dénonciateur obtient une exonération ou une réduction de sanction." },
{ q: "Le régulateur des télécommunications au Maroc est :", choix: ["L'ANRT", "L'ANRE", "L'AMMC", "L'ACAPS"], bonne: 0, explication: "L'ANRE régule l'électricité." },
{ q: "Dans un secteur de réseau, la réforme type consiste à :", choix: ["Séparer l'infrastructure des services ouverts à la concurrence", "Supprimer toute régulation", "Créer un monopole sur les services", "Interdire l'accès des nouveaux entrants au réseau"], bonne: 0, explication: "Avec un accès non discriminatoire au réseau." },
],
},
4: {
titre: "Les politiques du marché du travail",
description: "Chômage structurel, chômage d'équilibre par les flux, politiques actives et passives (IPE, ANAPEC, Awrach), SMIG, informalité et activité des femmes.",
resume: md`
## L'essentiel — Marché du travail

- Chômage **conjoncturel** (demande), **frictionnel** (temps de recherche), **structurel** (qualifications, mobilité, règles, coûts).
- Maroc (HCP, 2025) : chômage **13 %**, 16,4 % en ville, 20,5 % chez les femmes, 37,2 % chez les 15-24 ans ; activité des femmes autour de 19 %.
- Flux : stabilité si $sE = fU$, d'où $u^* = \frac{s}{s+f}$.
- Leviers : réduire les séparations $s$, augmenter le retour à l'emploi $f$.
- Courbe de Beveridge qui s'éloigne de l'origine = appariement dégradé.
- Politiques **passives** (indemnisation, IPE de la CNSS) et **actives** (ANAPEC : Idmaj, Taehil, Tahfiz ; Awrach et Forsa en 2022).
- Flexisécurité : indemnisation correcte, accompagnement, souplesse d'embauche.
- **SMIG** : 17,92 DH de l'heure au 1er janvier 2026 ; effet sur l'emploi négatif en concurrence, possiblement positif en monopsone.
- Évaluer un programme avec un **groupe témoin** ; coût par chômeur en moins = coût / baisse du chômage.
`,
exercices: md`
### Exercice 2 — Flux annuels

Sur une année, 18 % des chômeurs d'une région trouvent un emploi chaque trimestre et 2 % des actifs occupés perdent le leur chaque trimestre. La région compte 900 000 actifs.

1. Calculez le taux de chômage d'équilibre et le nombre de chômeurs.
2. Une saison agricole difficile porte le taux de séparation à 3 %. Que deviennent ces chiffres ?

<details><summary>Voir le corrigé</summary>

1. $u^* = \frac{0{,}02}{0{,}02 + 0{,}18} = $ **10 %** ; chômeurs : $0{,}10 \times 900\,000 = $ **90 000**.
2. $u^* = \frac{0{,}03}{0{,}03 + 0{,}18} \approx $ **14,29 %** ; chômeurs : $\approx 128\,571$, soit environ 38 600 de plus. La dépendance aux saisons agricoles se lit directement dans $s$.

</details>

### Exercice 3 — Politique active ou passive ?

Classez chaque mesure et indiquez le levier ($s$ ou $f$).

1. Une indemnité versée pendant trois mois après un licenciement économique.
2. Une plateforme qui met en relation chômeurs et entreprises de la région.
3. Une exonération de charges pour l'embauche d'un premier salarié par une jeune entreprise.
4. Une formation de reconversion vers les métiers de l'automobile.

<details><summary>Voir le corrigé</summary>

1. **Passive** : elle protège le revenu sans agir directement sur $f$ (elle peut même le réduire si elle dure longtemps sans accompagnement).
2. **Active**, levier $f$ (intermédiation, meilleure information).
3. **Active**, levier $f$ (baisse du coût d'embauche, type Tahfiz).
4. **Active**, levier $f$ (adéquation des qualifications, type Taehil) ; elle réduit le chômage structurel.

</details>
`,
qcm: [
{ q: "Le chômage d'équilibre par les flux s'écrit :", choix: ["s / (s + f)", "s / f", "f / (s + f)", "s x f"], bonne: 0, explication: "Les entrées s x E égalent les sorties f x U." },
{ q: "Avec s = 2 % et f = 18 %, le chômage d'équilibre vaut :", choix: ["10 %", "11,1 %", "9 %", "20 %"], bonne: 0, explication: "0,02 / 0,20." },
{ q: "Le chômage structurel tient principalement :", choix: ["Au fonctionnement du marché du travail", "À une récession passagère", "À la saison touristique", "Au taux directeur"], bonne: 0, explication: "Qualifications, mobilité, règles et coûts d'embauche." },
{ q: "Selon le HCP, le taux de chômage au Maroc en 2025 est de :", choix: ["13 %", "8 %", "20 %", "4 %"], bonne: 0, explication: "Contre 13,3 % en 2024." },
{ q: "Le programme de l'ANAPEC fondé sur des contrats d'insertion des diplômés est :", choix: ["Idmaj", "Forsa", "Awrach", "Tahfiz"], bonne: 0, explication: "Taehil concerne la formation, Tahfiz l'embauche dans les jeunes entreprises." },
{ q: "L'indemnité pour perte d'emploi au Maroc est gérée par :", choix: ["La CNSS", "L'ANAPEC", "Bank Al-Maghrib", "Le HCP"], bonne: 0, explication: "Pour les salariés déclarés qui perdent involontairement leur emploi." },
{ q: "Un déplacement de la courbe de Beveridge vers l'extérieur signale :", choix: ["Un appariement dégradé entre offres et demandes", "Une baisse du chômage structurel", "Une hausse du taux directeur", "La fin de l'informalité"], bonne: 0, explication: "Plus de postes vacants et plus de chômeurs à la fois." },
{ q: "En situation de monopsone, un salaire minimum modéré peut :", choix: ["Augmenter l'emploi", "Toujours réduire l'emploi", "Supprimer le chômage frictionnel", "Supprimer l'informel"], bonne: 0, explication: "Il rapproche le salaire de la productivité." },
{ q: "Pour mesurer l'effet d'un programme actif, on compare les bénéficiaires :", choix: ["À un groupe témoin semblable", "À la moyenne nationale", "Aux salariés du secteur public", "Aux chômeurs d'un autre pays"], bonne: 0, explication: "Seul l'effet additionnel compte." },
{ q: "Une protection forte des emplois en place a tendance à :", choix: ["Repousser les jeunes vers les contrats temporaires ou l'informel", "Augmenter fortement les embauches", "Supprimer le chômage", "Réduire le coût du licenciement"], bonne: 0, explication: "Elle réduit les séparations mais aussi les embauches." },
],
},
5: {
titre: "Capital humain, éducation et innovation",
description: "Capital humain et signal, équation de Mincer, VAN privée et sociale d'une formation, loi-cadre 51-17, brevets et politique d'innovation.",
resume: md`
## L'essentiel — Capital humain et innovation

- **Capital humain** (Schultz, Becker) : connaissances, compétences et santé qui augmentent la productivité ; l'éducation est un investissement.
- Théorie du **signal** (Spence) : le diplôme révèle des capacités ; le rendement social peut alors être inférieur au privé.
- **Mincer** : $\ln w = a + rS + bX - cX^2$ ; $r = \frac{\ln(w_2/w_1)}{\Delta S}$, hausse exacte $e^r - 1$.
- Coût d'une formation = coûts directs + **coût d'opportunité** (salaire perdu).
- $VAN = \frac{G \frac{1-(1+i)^{-n}}{i}}{(1+i)^d} - \text{coûts actualisés}$.
- Rendement **social** : ajouter le coût public et les externalités (impôts, diffusion, santé).
- Sous-investissement : externalités et **contrainte de crédit** (le capital humain ne sert pas de garantie).
- Maroc : **loi-cadre 51-17** (2019) ; l'enjeu principal est la qualité des apprentissages.
- Connaissance : bien non rival et peu excluable ; leviers : brevets (OMPIC), subventions et crédits d'impôt, diffusion.
- Brevet : arbitrage entre incitation à innover et diffusion.
`,
exercices: md`
### Exercice 2 — Lecture d'une équation de Mincer

Une estimation sur des salariés urbains donne : $\ln w = 7{,}2 + 0{,}09\,S + 0{,}04\,X - 0{,}0006\,X^2$.

1. De combien augmente le salaire avec une année d'études de plus (approximation, puis valeur exacte) ?
2. Comparez le salaire d'un diplômé bac + 5 ($S = 17$) et d'un bachelier ($S = 12$) à expérience égale.
3. Pour quelle expérience le salaire est-il maximal ?

<details><summary>Voir le corrigé</summary>

1. Environ **9 %** ; exactement $e^{0{,}09} - 1 \approx $ **9,42 %**.
2. $\frac{w_{17}}{w_{12}} = e^{0{,}09 \times 5} = e^{0{,}45} \approx $ **1,568** : salaire supérieur de 56,8 %.
3. Dérivée par rapport à $X$ : $0{,}04 - 0{,}0012\,X = 0$, donc $X \approx $ **33,3 ans** d'expérience.

</details>

### Exercice 3 — Faut-il subventionner la recherche ?

Une entreprise envisage un projet de recherche coûtant 10 millions de DH, qui lui rapporterait une valeur actuelle de 8 millions. Les autres entreprises du secteur, qui imiteront l'innovation, en retireraient une valeur actuelle de 6 millions.

1. L'entreprise réalise-t-elle le projet seule ?
2. Le projet est-il souhaitable pour la collectivité ?
3. Quelle subvention minimale rend le projet rentable pour l'entreprise ? Quel autre instrument était possible ?

<details><summary>Voir le corrigé</summary>

1. VAN privée $= 8 - 10 = -2$ millions : **non**.
2. VAN sociale $= 8 + 6 - 10 = +4$ millions : **oui**, le projet crée de la valeur grâce à l'externalité de connaissance.
3. Une subvention (ou un crédit d'impôt) d'au moins **2 millions** de DH. Autre instrument : un **brevet** qui empêche l'imitation pendant une durée et permet à l'entreprise de capter une partie des 6 millions (par des licences), au prix d'une diffusion plus lente.

</details>
`,
qcm: [
{ q: "Le principal coût d'une année d'études supérieures est souvent :", choix: ["Le salaire auquel on renonce", "Les frais d'inscription", "Le prix des livres", "Le transport"], bonne: 0, explication: "C'est le coût d'opportunité." },
{ q: "Dans l'équation de Mincer, le coefficient de S mesure :", choix: ["Le rendement d'une année d'études", "Le rendement de l'expérience", "Le taux d'actualisation", "Le salaire minimum"], bonne: 0, explication: "Une année de plus augmente le salaire d'environ r x 100 %." },
{ q: "Si deux années d'études font passer le salaire de 100 à 121, le rendement annuel r vaut environ :", choix: ["9,5 %", "21 %", "10,5 %", "4,8 %"], bonne: 0, explication: "ln(1,21) / 2 = 0,1906 / 2." },
{ q: "Selon la théorie du signal, le diplôme :", choix: ["Révèle des capacités aux employeurs", "Augmente toujours la productivité", "N'a aucun effet sur le salaire", "Supprime l'expérience"], bonne: 0, explication: "Le rendement social peut alors être inférieur au rendement privé." },
{ q: "Le marché investit trop peu dans l'éducation notamment parce que :", choix: ["Les étudiants peuvent difficilement emprunter sur leurs revenus futurs", "L'éducation n'a pas de rendement", "Les salaires ne dépendent pas des études", "L'État interdit les études privées"], bonne: 0, explication: "Le capital humain ne peut pas servir de garantie." },
{ q: "La loi-cadre marocaine sur le système d'éducation, de formation et de recherche est la loi :", choix: ["51-17", "36-15", "65-99", "103-12"], bonne: 0, explication: "Adoptée en 2019." },
{ q: "Une idée est un bien :", choix: ["Non rival", "Rival et excluable", "Toujours privé", "Épuisable"], bonne: 0, explication: "Son usage par l'un ne la retire pas à l'autre." },
{ q: "Au Maroc, les brevets sont déposés auprès de :", choix: ["L'OMPIC", "L'ANRT", "La CNSS", "L'AMMC"], bonne: 0, explication: "Office marocain de la propriété industrielle et commerciale." },
{ q: "Le brevet crée un arbitrage entre :", choix: ["Incitation à innover et diffusion de l'innovation", "Inflation et chômage", "Épargne et consommation", "Importations et exportations"], bonne: 0, explication: "Le monopole temporaire rémunère l'innovateur mais retarde l'imitation." },
{ q: "Le rendement social d'une formation se calcule en ajoutant au calcul privé :", choix: ["Le coût public et les externalités", "Uniquement les frais d'inscription", "Le seul salaire perdu", "Le taux de chômage national"], bonne: 0, explication: "Les coûts et gains supportés ou reçus par la collectivité." },
],
},
6: {
titre: "Les réformes de l'État et l'économie politique des réformes",
description: "Subvention généralisée ou transfert ciblé, RSU et aide sociale directe, erreurs d'inclusion et d'exclusion, retraites, courbe en J et biais du statu quo.",
resume: md`
## L'essentiel — Réformes de l'État

- Subvention **généralisée** : simple, mais profite surtout aux gros consommateurs, fausse les prix, coût instable.
- Transfert **ciblé** : plus efficace par dirham, mais exige d'identifier les éligibles.
- Inclusion $= \frac{\text{non éligibles bénéficiaires}}{\text{bénéficiaires}}$ ; exclusion $= \frac{\text{éligibles exclus}}{\text{éligibles}}$.
- Maroc : carburants libéralisés fin 2015 ; **RSU** et indice socio-économique ; **aide sociale directe** depuis décembre 2023 (au moins 500 DH par mois et par ménage, environ 25 milliards de DH en 2024).
- Règle : installer le transfert ciblé avant ou avec la hausse des prix.
- Retraite par répartition : $\tau^* = \text{taux de remplacement} \times \text{ratio de dépendance}$ ; réforme CMR de 2016 (âge porté de 60 à 63 ans).
- **Courbe en J** : coûts immédiats, bénéfices différés.
- Perdants concentrés, gagnants dispersés (Olson) ; **biais du statu quo** (Fernandez et Rodrik, 1991).
- Stratégies : séquencer, compenser, saisir les fenêtres d'opportunité, mesurer, ancrer la réforme pour la rendre crédible.
`,
exercices: md`
### Exercice 2 — Le taux de cotisation d'équilibre

Un régime de retraite par répartition compte 1 000 000 de cotisants et 400 000 retraités. La pension moyenne représente 70 % du salaire moyen.

1. Calculez le taux de cotisation d'équilibre.
2. Dans quinze ans, le régime comptera 550 000 retraités pour 1 000 000 de cotisants. Que devient le taux d'équilibre ?
3. Quel taux de remplacement permettrait de garder le taux de la question 1 ?

<details><summary>Voir le corrigé</summary>

1. $\tau^* = 0{,}70 \times \frac{400\,000}{1\,000\,000} = $ **28 %**.
2. $\tau^* = 0{,}70 \times 0{,}55 = $ **38,5 %**.
3. $\frac{0{,}28}{0{,}55} \approx $ **50,9 %** : il faudrait baisser fortement les pensions. En pratique, on combine les leviers, et le recul de l'âge de départ agit sur les deux termes (plus de cotisants, moins de retraités).

</details>

### Exercice 3 — Qui gagne, qui perd ?

Le gouvernement veut ouvrir à la concurrence un service de transport urbain réservé à 2 000 détenteurs de licences. L'ouverture ferait baisser le prix moyen d'une course de 2 DH pour 1,5 million d'usagers qui font en moyenne 200 courses par an ; chaque détenteur de licence perdrait 60 000 DH de rente par an.

1. Calculez le gain annuel des usagers, la perte des détenteurs de licences et le gain net.
2. Pourquoi la réforme risque-t-elle d'être bloquée ? Que proposer ?

<details><summary>Voir le corrigé</summary>

1. Gain des usagers : $1\,500\,000 \times 200 \times 2 = $ **600 millions de DH** (400 DH par usager) ; perte des détenteurs : $2\,000 \times 60\,000 = $ **120 millions de DH** (60 000 DH chacun) ; gain net : **480 millions de DH** par an.
2. Les perdants sont **peu nombreux et très touchés** (60 000 DH chacun), les gagnants nombreux mais peu touchés (400 DH chacun) : les premiers s'organisent, les seconds rarement (Olson). Proposition : racheter les licences ou indemniser sur quelques années (le gain net de 480 millions par an le permet), et ouvrir progressivement.

</details>
`,
qcm: [
{ q: "Une subvention généralisée profite surtout, en montant :", choix: ["Aux ménages qui consomment le plus le bien", "Aux seuls ménages pauvres", "Aux seules entreprises exportatrices", "À l'État"], bonne: 0, explication: "La baisse de prix vaut pour chaque unité achetée." },
{ q: "L'erreur d'inclusion se rapporte :", choix: ["Au nombre total de bénéficiaires", "Au nombre d'éligibles", "À la population totale", "Au budget de l'État"], bonne: 0, explication: "Part des bénéficiaires qui ne sont pas éligibles." },
{ q: "Sur 5 millions d'éligibles, 4 millions sont retenus : l'erreur d'exclusion vaut :", choix: ["20 %", "25 %", "80 %", "10 %"], bonne: 0, explication: "1 / 5." },
{ q: "L'aide sociale directe est entrée en vigueur au Maroc en :", choix: ["Décembre 2023", "Janvier 2015", "Mai 2021", "Juin 2010"], bonne: 0, explication: "Avec un minimum de 500 DH par mois et par ménage." },
{ q: "Les prix de l'essence et du gasoil ont été libéralisés au Maroc en :", choix: ["2015", "2005", "2023", "1995"], bonne: 0, explication: "Après une période d'indexation." },
{ q: "Le ciblage des programmes sociaux marocains s'appuie sur :", choix: ["Le Registre social unifié", "Le registre du commerce", "Le cadastre", "Le fichier des contribuables à l'IS"], bonne: 0, explication: "Qui attribue un indice socio-économique à chaque ménage." },
{ q: "Avec un taux de remplacement de 60 % et un ratio de dépendance de 0,5, le taux de cotisation d'équilibre vaut :", choix: ["30 %", "60 %", "50 %", "110 %"], bonne: 0, explication: "0,6 x 0,5." },
{ q: "La courbe en J signifie qu'une réforme :", choix: ["Coûte d'abord avant de rapporter", "Rapporte d'abord avant de coûter", "N'a jamais d'effet", "Est toujours populaire"], bonne: 0, explication: "Les coûts sont immédiats, les bénéfices différés." },
{ q: "Selon Fernandez et Rodrik, une réforme bénéfique peut être rejetée parce que :", choix: ["Chacun ignore s'il fera partie des gagnants", "Les gagnants sont connus à l'avance", "Elle ne coûte rien", "Elle est imposée par la Constitution"], bonne: 0, explication: "C'est le biais du statu quo." },
{ q: "Selon Olson, les groupes qui se mobilisent le plus facilement sont :", choix: ["Les petits groupes très touchés", "Les grands groupes peu touchés", "Les consommateurs", "Les contribuables en général"], bonne: 0, explication: "Le gain individuel de l'action collective y est élevé." },
],
},
};

export default chapitres;
