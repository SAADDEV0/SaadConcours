// Management Public et Gouvernance Territoriale (S6, filière Politiques économiques et territoires, rangée en Économétrie appliquée) — compléments par chapitre : description SEO, résumé, exercices 2 et 3, QCM.
const md = String.raw;

const chapitres = {
1: {
titre: "Du management public traditionnel à la nouvelle gestion publique",
description: "Management public : bureaucratie de Weber, critique de Niskanen, nouvelle gestion publique de Hood, État néo-wébérien, valeur publique, réformes du Maroc.",
resume: md`
## L'essentiel — Les doctrines du management public

- Management public : diriger des organisations publiques vers l'intérêt général avec des ressources limitées ; pas d'indicateur unique comme le bénéfice.
- **Weber** : règles écrites, hiérarchie, concours, carrière ; égalité et neutralité, mais ritualisme (Merton) et cercle vicieux (Crozier).
- **Niskanen** (1971) : le bureau maximise son budget grâce à l'asymétrie d'information.
- Optimum social $B'(Q) = C'(Q)$ ; production du bureau $B(Q) = C(Q)$ : trop de production, surplus absorbé.
- **Nouvelle gestion publique** (Hood, 1991) : managers responsables, objectifs et indicateurs, résultats, agences, concurrence, méthodes du privé.
- Limites : fragmentation, coûts de transaction, effets pervers des indicateurs.
- Après la NGP : **État néo-wébérien** (Pollitt et Bouckaert), **nouvelle gouvernance publique** (Osborne), **valeur publique** (Moore).
- Constitution de 2011 : article 1er (bonne gouvernance, responsabilité et reddition des comptes), titre XII (articles 154 à 171).
- Réformes : loi organique 130-13, lois 55-19 et 54-19, charte de déconcentration (2018), loi 31-13, loi-cadre 50-21.
- Le Maroc combine un socle wébérien et des outils de la NGP.
`,
exercices: md`
### Exercice 2 — Classer des réformes

Rattachez chaque mesure à une doctrine (wébérienne, nouvelle gestion publique, nouvelle gouvernance publique) :

1. Recrutement des agents communaux par concours national.
2. Contrat d'objectifs entre un ministère et un établissement public, avec indicateurs et prime liée aux résultats.
3. Gestion déléguée de la collecte des déchets après appel d'offres.
4. Comité de pilotage d'un projet de quartier réunissant la commune, la région, des associations et des entreprises.
5. Procédure écrite unique pour délivrer un permis, appliquée à tous les demandeurs.
6. Création d'une agence autonome chargée d'un grand programme d'infrastructures.

<details><summary>Voir le corrigé</summary>

1. **Wébérienne** : recrutement sur concours, égalité d'accès.
2. **Nouvelle gestion publique** : pilotage par les résultats, incitations.
3. **Nouvelle gestion publique** : concurrence et externalisation.
4. **Nouvelle gouvernance publique** : coordination d'un réseau d'acteurs.
5. **Wébérienne** : règle impersonnelle, égalité de traitement (la simplification de la procédure relève aussi de la modernisation, loi 55-19).
6. **Nouvelle gestion publique** : désagrégation en unités autonomes (agences).

</details>

### Exercice 3 — Un autre bureau

La valeur accordée par les élus à la production d'un office est $B(Q) = 100Q - 2Q^2$ et son coût $C(Q) = 20Q$.

1. Calculez la production optimale et le bénéfice net.
2. Calculez la production proposée par un bureau à la Niskanen et son budget.
3. De combien le budget est-il gonflé ?

<details><summary>Voir le corrigé</summary>

1. $B'(Q) = 100 - 4Q = 20$ donne $Q^* =$ **20**. $B(20) = 2\,000 - 800 = 1\,200$ ; $C(20) = 400$ ; bénéfice net **800**.
2. $100Q - 2Q^2 = 20Q$ donne $Q_N =$ **40** ; budget $C(40) =$ **800** ; $B(40) = 4\,000 - 3\,200 = 800$, bénéfice net nul.
3. Le budget **double** (de 400 à 800) et tout le surplus de 800 est perdu.

</details>
`,
qcm: [
{ q: "La principale difficulté du pilotage public par rapport à l'entreprise est :", choix: ["L'absence d'un indicateur synthétique comme le bénéfice", "L'absence totale de budget", "L'interdiction de recruter", "L'absence de règles"], bonne: 0, explication: "Les objectifs publics sont multiples et difficiles à mesurer." },
{ q: "Le modèle bureaucratique repose notamment sur :", choix: ["Des règles écrites et impersonnelles et une hiérarchie stricte", "La concurrence entre agences", "La rémunération au résultat", "Les réseaux d'acteurs privés"], bonne: 0, explication: "C'est la bureaucratie décrite par Max Weber." },
{ q: "Selon Niskanen, le responsable d'un bureau cherche à :", choix: ["Maximiser son budget", "Minimiser ses coûts", "Maximiser le profit", "Réduire sa production"], bonne: 0, explication: "Le budget lui apporte prestige, pouvoir et postes." },
{ q: "Dans le modèle de Niskanen, le bureau choisit la production telle que :", choix: ["Le bénéfice total égale le coût total", "Le bénéfice marginal égale le coût marginal", "Le coût moyen est minimal", "La production est nulle"], bonne: 0, explication: "Il produit trop par rapport à l'optimum social." },
{ q: "Les doctrines de la nouvelle gestion publique ont été résumées par :", choix: ["Christopher Hood", "Max Weber", "Michel Crozier", "Sherry Arnstein"], bonne: 0, explication: "Hood, 1991, A public management for all seasons." },
{ q: "Le cercle vicieux bureaucratique a été analysé par :", choix: ["Michel Crozier", "Mark Moore", "Stephen Osborne", "Robert Kaplan"], bonne: 0, explication: "Le phénomène bureaucratique, 1963." },
{ q: "La valeur publique et le triangle stratégique sont associés à :", choix: ["Mark Moore", "William Niskanen", "Max Weber", "Christopher Hood"], bonne: 0, explication: "Creating Public Value, 1995." },
{ q: "L'approche qui voit l'action publique comme un réseau d'acteurs à coordonner est :", choix: ["La nouvelle gouvernance publique", "La bureaucratie wébérienne", "Le monétarisme", "Le taylorisme"], bonne: 0, explication: "Elle est associée à Stephen Osborne." },
{ q: "L'article 1er de la Constitution de 2011 mentionne :", choix: ["La corrélation entre la responsabilité et la reddition des comptes", "La suppression des collectivités territoriales", "La privatisation des services publics", "L'interdiction de l'évaluation"], bonne: 0, explication: "Il cite aussi la bonne gouvernance." },
{ q: "La loi 54-19 porte :", choix: ["Charte des services publics", "Loi de finances de l'année", "Code de commerce", "Statut de Bank Al-Maghrib"], bonne: 0, explication: "Elle met en œuvre l'article 157 de la Constitution." },
],
},
2: {
titre: "La gouvernance territoriale : acteurs, coopération et partenariats",
description: "Gouvernance territoriale au Maroc : subsidiarité, rôle de la région, coopération intercommunale, sociétés de développement local, partage des coûts.",
resume: md`
## L'essentiel — Gouvernance territoriale

- Gouvernance territoriale : coordination d'acteurs publics, privés et associatifs par négociation et contrat, plutôt que par la seule hiérarchie.
- Constitution : **libre administration** (article 136), **subsidiarité** (article 140), pas de tutelle entre collectivités et place **prééminente** de la région pour la planification (article 143), coordination par les walis et gouverneurs (article 145).
- Raisons de coopérer : **économies d'échelle**, effets de **débordement**, problèmes communs (eau, pollution, transport).
- **Établissements de coopération intercommunale** (articles 133 et 134) : personnalité morale, autonomie financière, déchets, transport, assainissement, eau, éclairage, voirie.
- Groupements de collectivités, conventions de coopération et de partenariat.
- **Sociétés de développement local** (articles 130 et 131) : sociétés anonymes, au moins **34 %** du capital pour la collectivité, **majorité publique**, pas de filiales, délibération visée par le ministre de l'Intérieur.
- Contractualisation multiniveau : mobilise les financements, mais dilue les responsabilités.
- Règles de partage : usage, population, richesse, partage égal des économies.
- **Rationalité individuelle** : chaque membre doit payer moins que s'il agissait seul.
- Ne pas oublier les coûts de coordination.
`,
exercices: md`
### Exercice 2 — Une route que personne ne construit seul

Une route reliant deux communes coûte 10 millions de DH. Elle procure des avantages évalués à 7 millions de DH aux habitants de A et 5 millions de DH à ceux de B.

1. Chaque commune construit-elle la route seule ? La route est-elle socialement souhaitable ?
2. Proposez un partage du coût au prorata des avantages, puis un partage égal du gain. Vérifiez la rationalité individuelle.
3. Quel outil juridique peut porter le projet ?

<details><summary>Voir le corrigé</summary>

1. Seule, A compare 7 à 10 et B compare 5 à 10 : **aucune** ne construit. Pourtant l'avantage total (12) dépasse le coût (10) : la route est **souhaitable**. C'est le problème des effets de débordement.
2. Au prorata des avantages : A paie $10 \times 7 / 12 \approx$ **5,83**, B **4,17** ; chacune paie moins que son avantage (gains 1,17 et 0,83). Partage égal du gain de 2 : chaque commune gagne 1, donc A paie **6** et B **4**. Les deux règles respectent la rationalité individuelle.
3. Une **convention de coopération** entre les deux communes (éventuellement avec la province ou la région, qui peut cofinancer), ou un **établissement de coopération intercommunale** si l'entretien des voies communales doit aussi être mis en commun.

</details>

### Exercice 3 — Quel niveau, quel outil ?

Pour chaque projet, proposez le niveau ou l'outil le plus adapté.

1. Un réseau de bus couvrant une ville et quatre communes périphériques.
2. Une zone d'activités industrielles d'intérêt régional.
3. Le transport scolaire dans le monde rural.
4. L'éclairage public d'un quartier.
5. La gestion d'un parc de stationnement payant, avec un partenaire privé.

<details><summary>Voir le corrigé</summary>

1. Un **établissement de coopération intercommunale** chargé du transport en commun et du plan de déplacements (article 134), éventuellement avec une gestion déléguée.
2. La **région**, compétente pour le développement économique, avec des conventions de partenariat (État, communes, investisseurs).
3. La **préfecture ou province**, compétente pour le transport scolaire rural (loi organique 112-14).
4. La **commune**, compétence de proximité.
5. Une **société de développement local** (activité commerciale relevant de la commune), avec au moins 34 % du capital pour la commune et une majorité publique, ou une gestion déléguée.

</details>
`,
qcm: [
{ q: "La gouvernance territoriale se distingue du gouvernement local par :", choix: ["La coordination de nombreux acteurs par la négociation et le contrat", "La suppression des élus", "Le monopole de l'État central", "L'absence de règles"], bonne: 0, explication: "Aucun acteur ne détient seul compétences, financements et information." },
{ q: "Selon l'article 143 de la Constitution :", choix: ["Aucune collectivité n'exerce de tutelle sur une autre", "La région exerce une tutelle sur les communes", "Les communes contrôlent la région", "Le gouverneur vote le budget régional"], bonne: 0, explication: "La région a une place prééminente pour la planification, pas un pouvoir hiérarchique." },
{ q: "Le principe de subsidiarité confie une compétence :", choix: ["À l'échelon le plus proche capable de l'exercer efficacement", "Toujours à l'État central", "Toujours à la région", "Au secteur privé"], bonne: 0, explication: "Article 140 de la Constitution." },
{ q: "La principale justification économique de l'intercommunalité pour le traitement des déchets est :", choix: ["Les économies d'échelle liées aux coûts fixes", "La hausse des coûts fixes", "La suppression de la taxe de services communaux", "La baisse de la population"], bonne: 0, explication: "Un seul coût fixe au lieu de plusieurs." },
{ q: "Un établissement de coopération intercommunale est créé :", choix: ["Par convention entre communes liées territorialement", "Par décision du gouverneur seul", "Par une loi pour chaque cas", "Par une société privée"], bonne: 0, explication: "Articles 133 et 134 de la loi organique 113-14." },
{ q: "Dans une société de développement local, la participation de la commune ne peut être inférieure à :", choix: ["34 %", "10 %", "51 %", "25 %"], bonne: 0, explication: "Article 131 ; en outre, la majorité du capital doit être publique." },
{ q: "Une société de développement local peut-elle détenir des participations dans d'autres sociétés ?", choix: ["Non", "Oui, sans limite", "Oui, si elles sont étrangères", "Oui, avec l'accord du trésorier"], bonne: 0, explication: "L'article 131 l'interdit." },
{ q: "La règle de rationalité individuelle exige que :", choix: ["Chaque membre paie moins que s'il agissait seul", "Tous les membres paient la même somme", "Le plus grand membre paie tout", "Les coûts soient partagés par la population seulement"], bonne: 0, explication: "Sinon le membre a intérêt à quitter la coopération." },
{ q: "Un effet de débordement conduit, sans coopération, à :", choix: ["Un sous-investissement dans le service", "Un surinvestissement systématique", "Une baisse des coûts fixes", "Une hausse des transferts de TVA"], bonne: 0, explication: "Chaque commune ignore les avantages des voisins." },
{ q: "Un risque de la contractualisation multiniveau est :", choix: ["La dilution des responsabilités entre partenaires", "L'absence totale de financement", "L'interdiction des conventions", "La suppression des régions"], bonne: 0, explication: "Quand tout le monde est responsable, personne ne l'est vraiment." },
],
},
3: {
titre: "Le pilotage par la performance : programmes, objectifs et indicateurs",
description: "Gestion axée sur les résultats : chaîne des résultats, budget par programmes (loi organique 130-13), projet de performance, indicateurs et effets pervers.",
resume: md`
## L'essentiel — Le pilotage par la performance

- Gestion axée sur les résultats : objectifs, indicateurs, moyens, puis compte rendu ; souplesse contre responsabilité.
- Chaîne des résultats : **intrants**, activités, **extrants**, **résultats**, **impacts** ; le lien avec l'action publique s'affaiblit le long de la chaîne.
- Cadre logique : objectifs, indicateurs, sources de vérification, hypothèses.
- Loi organique **130-13** : le **programme** (article 39), son responsable, le **projet de performance** ; rapport annuel de performance et rapport d'audit de performance joints à la loi de règlement (article 66).
- Entrée en vigueur progressive : 2016, article 39 en 2018, rapports de performance en 2020.
- Loi organique 113-14, article 158 : programmes communaux, projet de performance, **aspect genre**.
- Objectifs **SMART** ; indicateurs de moyens, d'activité, d'efficacité, de qualité, d'efficience.
- Trois points de vue : citoyen (efficacité), usager (qualité), contribuable (efficience).
- Effets pervers : seuil, tunnel, manipulation, cliquet ; loi de Goodhart.
- Taux de réalisation, taux d'exécution, coût unitaire $= \frac{\text{Crédits consommés}}{\text{Unités réalisées}}$.
`,
exercices: md`
### Exercice 2 — Rendre un objectif pilotable

Le projet de performance d'une commune contient l'objectif : « Améliorer la propreté de la ville ».

1. Pourquoi cet objectif n'est-il pas SMART ?
2. Réécrivez-le en objectif SMART.
3. Proposez un indicateur d'activité, un d'efficacité, un de qualité et un d'efficience.

<details><summary>Voir le corrigé</summary>

1. Il n'est ni **mesurable** (qu'est-ce que la propreté ?), ni **daté**, ni chiffré : impossible de dire s'il est atteint.
2. Par exemple : « Assurer d'ici fin 2027 la collecte des déchets ménagers selon le calendrier prévu dans 95 % des quartiers, contre 80 % en 2025. »
3. Activité : tonnes collectées par an ; efficacité : part des quartiers collectés selon le calendrier ; qualité : nombre de plaintes pour dépôts sauvages ou délai de traitement des plaintes ; efficience : coût par tonne collectée.

</details>

### Exercice 3 — Un programme sportif sous l'angle du genre

Une commune consacre 5 millions de DH à ses terrains de proximité, utilisés par 20 000 jeunes : 14 000 garçons et 6 000 filles. La commune compte 25 000 garçons et 25 000 filles de 12 à 25 ans.

1. Calculez la dépense par usager et la part de la dépense qui bénéficie aux filles, en supposant une dépense proportionnelle à l'usage.
2. Calculez le taux de participation des garçons et des filles.
3. Proposez un objectif et un indicateur sensibles au genre, conformément à l'article 158 de la loi organique 113-14.

<details><summary>Voir le corrigé</summary>

1. Dépense par usager : $5\,000\,000 / 20\,000 =$ **250 DH**. Part bénéficiant aux filles : $6\,000 / 20\,000 =$ **30 %**, soit 1,5 million de DH.
2. Garçons : $14\,000 / 25\,000 =$ **56 %** ; filles : $6\,000 / 25\,000 =$ **24 %**.
3. Objectif : « porter le taux de participation des filles aux activités des terrains de proximité de 24 % à 35 % d'ici 2028 ». Indicateur : taux de participation par sexe, suivi chaque année, complété par des créneaux réservés, l'éclairage et la sécurité des accès, qui expliquent souvent la faible participation des filles.

</details>
`,
qcm: [
{ q: "Dans la chaîne des résultats, le nombre de ménages raccordés à l'eau est :", choix: ["Un extrant", "Un intrant", "Un impact", "Une hypothèse"], bonne: 0, explication: "C'est le produit direct de l'activité." },
{ q: "La baisse des maladies hydriques dans une province après un programme d'eau potable est :", choix: ["Un impact", "Un intrant", "Une activité", "Un crédit de paiement"], bonne: 0, explication: "Effet de long terme sur la société." },
{ q: "Dans la loi organique 130-13, l'unité de base du budget associée à des objectifs et indicateurs est :", choix: ["Le programme", "La ligne", "Le titre", "Le compte spécial"], bonne: 0, explication: "Article 39." },
{ q: "Le projet de performance d'un ministère est présenté :", choix: ["À la commission parlementaire concernée avec son projet de budget", "Au Conseil constitutionnel", "À Bank Al-Maghrib", "Aux walis"], bonne: 0, explication: "Article 39 de la loi organique 130-13." },
{ q: "Le rapport annuel de performance accompagne :", choix: ["Le projet de loi de règlement", "Le projet de Constitution", "Le budget communal", "Les comptes des entreprises"], bonne: 0, explication: "Article 66 de la loi organique 130-13." },
{ q: "Un objectif SMART est notamment :", choix: ["Mesurable et défini dans le temps", "Vague et ambitieux", "Sans cible chiffrée", "Fixé après coup"], bonne: 0, explication: "Spécifique, mesurable, atteignable, réaliste, temporellement défini." },
{ q: "Le coût par ménage raccordé est un indicateur :", choix: ["D'efficience", "D'activité", "De qualité de service", "De moyens"], bonne: 0, explication: "Il rapporte le résultat aux moyens." },
{ q: "Crédits consommés 43,2 millions de DH pour 9 600 ménages raccordés : le coût unitaire est de :", choix: ["4 500 DH", "4 000 DH", "450 DH", "45 000 DH"], bonne: 0, explication: "43 200 000 / 9 600 = 4 500." },
{ q: "La loi de Goodhart dit qu'une mesure devenue cible :", choix: ["Cesse d'être une bonne mesure", "Devient parfaitement fiable", "Supprime l'asymétrie d'information", "Améliore toujours les résultats"], bonne: 0, explication: "Les acteurs adaptent leur comportement à la cible." },
{ q: "L'article 158 de la loi organique 113-14 impose de prendre en compte dans les objectifs et indicateurs :", choix: ["L'aspect genre", "Le cours du dirham", "Le résultat des élections", "Le taux directeur"], bonne: 0, explication: "Les programmes communaux intègrent l'approche genre." },
],
},
4: {
titre: "Le contrôle de gestion public : coûts, tableaux de bord et benchmarking",
description: "Contrôle de gestion public : coût complet d'un service, coût par usager, subvention implicite, tableau de bord prospectif adapté au public et benchmarking.",
resume: md`
## L'essentiel — Le contrôle de gestion public

- Outil interne d'**aide à la décision**, distinct des contrôles de régularité, de l'audit et de l'évaluation.
- Coût complet $=$ charges directes $+$ dotation annuelle de l'équipement $+$ charges indirectes imputées.
- Clé de répartition des fonctions centrales : effectifs, surfaces, nombre d'actes.
- Coût unitaire $= \frac{\text{Coût complet}}{\text{Unités}}$.
- Taux de couverture $= \frac{\text{Recettes tarifaires}}{\text{Coût complet}}$ ; subvention implicite $=$ coût unitaire $-$ tarif.
- Une subvention publique doit être **connue et choisie**, et peut être ciblée par une tarification différenciée.
- **Benchmarking** : comparer des services semblables, même périmètre de coût, plusieurs indicateurs, chercher les causes.
- Efficience technique (productivité) et efficience économique (coût unitaire).
- Tableau de bord prospectif (Kaplan et Norton) adapté : usagers et citoyens, financière, processus internes, apprentissage.
- Limites : résultats difficiles à mesurer, données incomplètes, risque de contrôle-sanction.
`,
exercices: md`
### Exercice 2 — Comparer deux services de collecte

| | Commune C1 | Commune C2 |
|---|---|---|
| Coût complet (millions de DH) | 18 | 9 |
| Tonnes collectées | 60 000 | 24 000 |
| Agents | 300 | 100 |

1. Calculez le coût par tonne et le nombre de tonnes par agent.
2. Quelle commune est la plus efficiente ? Expliquez le paradoxe apparent.

<details><summary>Voir le corrigé</summary>

1. C1 : $18\,000\,000 / 60\,000 =$ **300 DH par tonne** ; $60\,000 / 300 =$ **200 tonnes par agent**. C2 : $9\,000\,000 / 24\,000 =$ **375 DH par tonne** ; $24\,000 / 100 =$ **240 tonnes par agent**.
2. C2 a la meilleure **efficience technique** (productivité des agents), C1 la meilleure **efficience économique** (coût par tonne). C2 dépense sans doute beaucoup en matériel, carburant ou contrats (distances plus longues, habitat dispersé, camions plus récents), tandis que C1 bénéficie de la densité. Il faut analyser la structure des coûts avant de conclure.

</details>

### Exercice 3 — Construire un tableau de bord

Classez ces indicateurs d'un service d'état civil dans les quatre perspectives du tableau de bord public : délai moyen de délivrance d'un extrait d'acte de naissance ; coût par acte délivré ; part des demandes traitées en ligne ; heures de formation par agent ; taux d'erreurs dans les actes ; taux d'exécution du budget du service.

<details><summary>Voir le corrigé</summary>

- **Usagers et citoyens** : délai moyen de délivrance ; taux d'erreurs dans les actes (qualité perçue).
- **Financière** : coût par acte délivré ; taux d'exécution du budget.
- **Processus internes** : part des demandes traitées en ligne (organisation du traitement).
- **Apprentissage et organisation** : heures de formation par agent.

Le taux d'erreurs peut aussi être rangé dans les processus internes : l'essentiel est d'avoir un jeu équilibré, peu nombreux, avec une cible pour chacun.

</details>
`,
qcm: [
{ q: "Le contrôle de gestion public est avant tout :", choix: ["Un outil interne d'aide à la décision", "Un contrôle juridictionnel", "Un contrôle de légalité", "Une sanction disciplinaire"], bonne: 0, explication: "Il aide le gestionnaire à connaître ses coûts et à agir." },
{ q: "Le coût complet d'un service public comprend :", choix: ["Les charges directes, la dotation annuelle de l'équipement et les charges indirectes", "Les seules dépenses de personnel", "Les seules recettes tarifaires", "Uniquement les investissements de l'année"], bonne: 0, explication: "Il faut aussi imputer l'équipement et les fonctions centrales." },
{ q: "Un équipement de 30 millions de DH utilisé 20 ans donne une dotation annuelle de :", choix: ["1,5 million de DH", "30 millions de DH", "0,6 million de DH", "6 millions de DH"], bonne: 0, explication: "30 / 20 = 1,5." },
{ q: "Coût complet 6,6 millions de DH et 220 000 entrées : le coût par entrée est :", choix: ["30 DH", "33 DH", "3 DH", "300 DH"], bonne: 0, explication: "6 600 000 / 220 000 = 30." },
{ q: "Le taux de couverture d'un service rapporte :", choix: ["Les recettes tarifaires au coût complet", "Le coût complet aux recettes", "Les agents aux usagers", "Les investissements à la dette"], bonne: 0, explication: "Il mesure la part du coût payée par les usagers." },
{ q: "Un coût de 30 DH par entrée pour un tarif de 10 DH signifie une subvention implicite de :", choix: ["20 DH par entrée", "10 DH par entrée", "30 DH par entrée", "3 DH par entrée"], bonne: 0, explication: "30 - 10 = 20 DH, payés par les contribuables." },
{ q: "Le benchmarking consiste à :", choix: ["Comparer ses coûts et résultats à ceux de services comparables", "Fixer les tarifs par tirage au sort", "Supprimer les indicateurs", "Externaliser tous les services"], bonne: 0, explication: "Il compense en partie l'absence de marché." },
{ q: "Le tableau de bord prospectif a été proposé par :", choix: ["Kaplan et Norton", "Weber et Merton", "Pollitt et Bouckaert", "Banerjee et Duflo"], bonne: 0, explication: "Le balanced scorecard, 1992." },
{ q: "Dans un tableau de bord public, la perspective placée en premier est généralement :", choix: ["Les usagers et les citoyens", "Les actionnaires", "Les fournisseurs", "La Bourse"], bonne: 0, explication: "La mission de service public prime sur la perspective financière." },
{ q: "Un taux de couverture faible d'une piscine municipale :", choix: ["Peut résulter d'un choix social d'accessibilité", "Prouve toujours une mauvaise gestion", "Est interdit par la loi", "Signifie que la piscine est rentable"], bonne: 0, explication: "La subvention doit être connue et choisie, pas forcément supprimée." },
],
},
5: {
titre: "Participation citoyenne, transparence et redevabilité",
description: "Démocratie participative au Maroc : mécanismes de concertation, pétitions aux communes (loi organique 113-14), échelle d'Arnstein, loi 31-13, redevabilité.",
resume: md`
## L'essentiel — Participation, transparence, redevabilité

- Théorie de l'agence : citoyens principal, élus et administration agents ; transparence et participation réduisent l'asymétrie d'information et la **capture**.
- Redevabilité : informer, justifier, assumer les conséquences.
- Constitution : article 1er (démocratie participative), 12 à 15 (associations, concertation, motions, pétitions), **27** (accès à l'information), **139** (participation locale et pétitions), 156 (services publics à l'écoute des usagers).
- Loi organique 113-14 : mécanismes participatifs (article 119), instance de l'équité, de l'égalité des chances et de l'approche genre (article 120).
- Pétitions des citoyens : au moins **100** signataires (moins de 35 000 habitants), **200** (autres), **400** (communes à arrondissements) ; associations de **plus de trois ans**.
- Pétition recevable : inscrite à la session ordinaire suivante ; irrecevabilité motivée notifiée dans les **trois mois**.
- Échelle d'Arnstein (1969) : non-participation, participation symbolique (information, consultation, apaisement), pouvoir effectif (partenariat, délégation, contrôle).
- Loi **31-13** : accès à l'information (publication proactive, accès sur demande, Commission du droit d'accès) ; Maroc membre du Partenariat pour un gouvernement ouvert depuis 2018.
- Budget visé mis à la disposition du public (article 194) ; budgets citoyens pour la lisibilité.
- Canaux de redevabilité : politique, administratif, juridictionnel (cours des comptes), social (médias, associations, Médiateur).
`,
exercices: md`
### Exercice 2 — Classer sur l'échelle d'Arnstein

Situez chaque pratique sur l'échelle d'Arnstein :

1. Une affiche annonce la date de début des travaux d'un boulevard déjà décidés.
2. Le conseil organise des réunions de quartier pour recueillir des avis sur le plan d'action, sans engagement à les suivre.
3. Un comité mixte élus-habitants choisit, avec voix égales, l'aménagement d'une place.
4. Les habitants votent l'usage d'une enveloppe de 2 millions de DH et le conseil s'engage à réaliser les projets retenus.
5. Une campagne de communication vante un projet contesté sans donner d'information sur son coût.

<details><summary>Voir le corrigé</summary>

1. **Information** (participation symbolique) : on informe d'une décision prise.
2. **Consultation** (participation symbolique) : on écoute sans obligation de suivre.
3. **Partenariat** (pouvoir effectif) : décision partagée.
4. **Délégation de pouvoir** (pouvoir effectif) sur l'enveloppe concernée.
5. **Manipulation** (non-participation) : on cherche à convaincre sans informer.

</details>

### Exercice 3 — Une demande d'information

Une association demande à une commune : (a) le montant des marchés de voirie passés en 2026 et leurs attributaires ; (b) le dossier médical d'un agent communal ; (c) le budget visé de l'année ; (d) le compte rendu des délibérations du conseil sur le budget.

1. Sur quel texte la demande se fonde-t-elle ?
2. Quelles informations doivent être communiquées, et laquelle relève d'une exception ?
3. Pourquoi la transparence ne suffit-elle pas à garantir la redevabilité ?

<details><summary>Voir le corrigé</summary>

1. Sur l'article **27** de la Constitution et la **loi 31-13** relative au droit d'accès à l'information, qui s'applique aux institutions élues.
2. (a), (c) et (d) concernent la gestion des fonds publics et le fonctionnement du conseil : elles doivent être communiquées (le budget visé est d'ailleurs déjà mis à la disposition du public, article 194 de la loi organique 113-14). (b) relève d'une **exception** : la vie privée et les données personnelles sont protégées.
3. L'information doit encore être **lisible** et **utilisée** (médias, associations, élus d'opposition), et les décideurs doivent **justifier** leurs choix et en **assumer** les conséquences (contrôles, élections, juridictions financières). Sans ces maillons, la transparence reste formelle.

</details>
`,
qcm: [
{ q: "Dans la théorie de l'agence appliquée à l'action publique, les citoyens sont :", choix: ["Le principal", "L'agent", "Le comptable", "Le prestataire"], bonne: 0, explication: "Ils confient le pouvoir aux élus et à l'administration." },
{ q: "La capture désigne :", choix: ["L'orientation des décisions publiques par un groupe d'intérêt organisé", "L'arrestation d'un élu", "La saisie d'un budget par le gouverneur", "Une technique de recouvrement"], bonne: 0, explication: "La transparence et la participation la limitent." },
{ q: "Le droit d'accès à l'information est consacré par l'article :", choix: ["27 de la Constitution", "154 de la Constitution", "1er du Code de commerce", "39 de la loi organique 130-13"], bonne: 0, explication: "Il est mis en œuvre par la loi 31-13." },
{ q: "Dans une commune de moins de 35 000 habitants, une pétition de citoyens doit réunir au moins :", choix: ["100 signataires", "200 signataires", "400 signataires", "1 000 signataires"], bonne: 0, explication: "Article 123 de la loi organique 113-14." },
{ q: "Dans une commune à arrondissements, le seuil est de :", choix: ["400 signataires", "100 signataires", "200 signataires", "35 000 signataires"], bonne: 0, explication: "Article 123." },
{ q: "Une association pétitionnaire doit être constituée depuis plus de :", choix: ["Trois ans", "Un an", "Six mois", "Dix ans"], bonne: 0, explication: "Article 124." },
{ q: "Une pétition jugée recevable est :", choix: ["Inscrite à l'ordre du jour de la session ordinaire suivante", "Adoptée automatiquement", "Transmise au Parlement", "Soumise à référendum"], bonne: 0, explication: "Le conseil doit l'examiner, pas forcément l'adopter." },
{ q: "Sur l'échelle d'Arnstein, la consultation relève de :", choix: ["La participation symbolique", "Le pouvoir effectif", "La non-participation", "Le contrôle citoyen"], bonne: 0, explication: "On écoute sans garantie que l'avis sera suivi." },
{ q: "L'instance de l'équité, de l'égalité des chances et de l'approche genre est créée :", choix: ["Auprès du conseil de la commune", "Auprès de la Cour constitutionnelle", "Au sein de Bank Al-Maghrib", "Dans chaque entreprise"], bonne: 0, explication: "Article 120 de la loi organique 113-14." },
{ q: "La redevabilité suppose informer, justifier et :", choix: ["Assumer les conséquences", "Supprimer les contrôles", "Garder le secret", "Augmenter les impôts"], bonne: 0, explication: "Sans conséquences, la transparence reste formelle." },
],
},
6: {
titre: "L'évaluation des politiques publiques",
description: "Évaluer une politique publique : rôle du Parlement (articles 70 et 101), critères de l'OCDE, contrefactuel, biais de sélection, tirage au sort, coût-efficacité.",
resume: md`
## L'essentiel — L'évaluation des politiques publiques

- Évaluer : apprécier les effets réels d'une politique, leur attribution, leur coût et leur pertinence, pour décider.
- Ne pas confondre avec le contrôle de régularité, l'audit et le **suivi**.
- Ex ante, à mi-parcours, ex post.
- Constitution : article **70** (le Parlement évalue les politiques publiques), **101** (séance annuelle), 156 ; Cour des comptes (articles 147 et 148) ; CESE, Conseil supérieur de l'éducation, ONDH.
- Critères du CAD de l'OCDE (2019) : **pertinence, cohérence, efficacité, efficience, impact, viabilité**.
- **Contrefactuel** : ce qui se serait passé sans la politique ; effet $=$ observé $-$ contrefactuel.
- Avant-après (attribue la tendance au programme), avec-sans (**biais de sélection**), double différence, **tirage au sort**.
- Expérimentation aléatoire : Banerjee, Duflo, Kremer (Nobel 2019) ; tirer au sort l'ordre de déploiement d'un programme.
- Ratio coût-efficacité $= \frac{\text{Coût}}{\text{Unités de résultat}}$ pour des programmes au même objectif ; analyse coût-avantages pour tout monétiser.
- Conditions d'une évaluation utile : question précise, situation de référence, indépendance, publication, utilisation.
`,
exercices: md`
### Exercice 2 — À quel critère se rattache chaque question ?

Programme : construction de maisons de santé rurales dans une région.

1. Les douars desservis manquaient-ils réellement de soins de premier niveau ?
2. Le coût par consultation est-il inférieur à celui des caravanes médicales ?
3. Le nombre de consultations prénatales a-t-il augmenté comme prévu ?
4. Le ministère de la Santé affecte-t-il des médecins aux maisons construites par la région ?
5. La mortalité maternelle a-t-elle baissé dans la région à dix ans ?
6. Qui paiera l'entretien des bâtiments après la fin de la convention de financement ?

<details><summary>Voir le corrigé</summary>

1. **Pertinence**. 2. **Efficience**. 3. **Efficacité**. 4. **Cohérence** (articulation avec la politique de santé de l'État). 5. **Impact**. 6. **Viabilité**.

</details>

### Exercice 3 — Le biais de sélection d'un programme de formation

Un programme de formation pour jeunes chômeurs coûte 6 millions de DH pour 1 000 participants volontaires. Un an après, 60 % des participants ont un emploi, contre 45 % des jeunes qui n'ont pas participé. Une expérience pilote, où les places avaient été tirées au sort parmi les candidats, donne 52 % d'emploi pour les participants contre 45 % pour les candidats non retenus.

1. Calculez l'effet estimé par la comparaison simple et par le tirage au sort. Expliquez l'écart.
2. Calculez le coût par emploi supplémentaire selon chaque estimation.

<details><summary>Voir le corrigé</summary>

1. Comparaison simple : $60 - 45 =$ **15 points** ; tirage au sort : $52 - 45 =$ **7 points**. L'écart de 8 points est un **biais de sélection** : les volontaires sont plus motivés, plus diplômés ou mieux informés, et auraient plus souvent trouvé un emploi même sans formation.
2. Comparaison simple : $1\,000 \times 15\,\% = 150$ emplois, soit $6\,000\,000 / 150 =$ **40 000 DH** par emploi. Tirage au sort : $1\,000 \times 7\,\% = 70$ emplois, soit $6\,000\,000 / 70 \approx$ **85 700 DH** par emploi. La comparaison naïve divise par deux le coût réel d'un emploi créé.

</details>
`,
qcm: [
{ q: "Le suivi d'un programme répond à la question :", choix: ["Le programme avance-t-il comme prévu ?", "Le programme a-t-il causé les effets observés ?", "Les comptes sont-ils réguliers ?", "Faut-il changer la Constitution ?"], bonne: 0, explication: "L'évaluation, elle, cherche les effets et leur attribution." },
{ q: "Selon l'article 70 de la Constitution, le Parlement :", choix: ["Vote les lois, contrôle le gouvernement et évalue les politiques publiques", "Exécute le budget", "Nomme les gouverneurs", "Juge les comptes publics"], bonne: 0, explication: "L'article 101 lui réserve aussi une séance annuelle d'évaluation." },
{ q: "Le critère qui vérifie si un programme répond à un vrai besoin est :", choix: ["La pertinence", "L'efficience", "La viabilité", "L'impact"], bonne: 0, explication: "Premier critère du CAD de l'OCDE." },
{ q: "Le critère de cohérence, ajouté en 2019 par le CAD de l'OCDE, examine :", choix: ["L'articulation du programme avec les autres politiques", "Le coût par bénéficiaire", "La durée des effets", "La régularité des dépenses"], bonne: 0, explication: "Un programme peut être efficace mais contredit par une autre politique." },
{ q: "Le contrefactuel est :", choix: ["La situation qu'auraient connue les bénéficiaires sans la politique", "Le budget prévisionnel", "Le rapport de la Cour des comptes", "L'objectif du programme"], bonne: 0, explication: "L'effet est la différence entre l'observé et le contrefactuel." },
{ q: "La comparaison avant-après tend à :", choix: ["Attribuer au programme la tendance générale", "Toujours sous-estimer l'effet", "Supprimer le biais de sélection", "Mesurer exactement le contrefactuel"], bonne: 0, explication: "Elle ignore ce qui se serait passé sans le programme." },
{ q: "Le biais de sélection apparaît quand :", choix: ["Les bénéficiaires diffèrent des non-bénéficiaires dès le départ", "Le programme est tiré au sort", "Le budget est équilibré", "Les indicateurs sont nombreux"], bonne: 0, explication: "La différence observée mélange l'effet et les différences initiales." },
{ q: "Le tirage au sort des bénéficiaires permet :", choix: ["De rendre les deux groupes comparables en moyenne", "De supprimer le coût du programme", "D'éviter toute collecte de données", "De garantir un effet positif"], bonne: 0, explication: "Seul le programme distingue alors systématiquement les groupes." },
{ q: "Un programme coûte 12 millions de DH et évite 800 abandons : le ratio coût-efficacité est :", choix: ["15 000 DH par abandon évité", "1 500 DH par abandon évité", "9 600 DH par abandon évité", "66 DH par abandon évité"], bonne: 0, explication: "12 000 000 / 800 = 15 000." },
{ q: "L'analyse coût-efficacité sert à comparer des programmes qui :", choix: ["Visent le même résultat", "Ont des objectifs totalement différents", "N'ont pas de coût", "Ne sont pas encore conçus"], bonne: 0, explication: "Pour des objectifs différents, on recourt à l'analyse coût-avantages." },
],
},
};

export default chapitres;
