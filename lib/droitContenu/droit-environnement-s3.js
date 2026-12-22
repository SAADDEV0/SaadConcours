// Droit de l'environnement (Droit S3) — compléments par chapitre : description SEO, résumé, exercices 2 et 3, QCM.
const md = String.raw;

const chapitres = {
  1: {
    titre: "Le droit de l'environnement : notion, caractères et sources",
    description: "Droit de l'environnement au Maroc : définition légale de la loi 11-03, caractères, Constitution de 2011, conventions, loi-cadre 99-12 et lois sectorielles.",
    resume: md`
## L'essentiel — Notion, caractères et sources

- **Environnement** (loi 11-03, article 3) : éléments naturels, établissements humains et facteurs économiques, sociaux et culturels favorables à la vie.
- **Pollution** et **pollueur** sont définis par la même loi (article 3) ; la **norme** est une valeur limite obligatoire.
- Caractères : droit **transversal**, **technique**, **finaliste et prospectif** (générations futures), d'origine largement **internationale**, à l'**effectivité** difficile.
- Sources internationales : Stockholm 1972, Rio 1992, Kyoto 1997, Paris 2015 ; COP7 (2001) et COP22 (2016) à Marrakech ; conventions Ramsar, CITES, Bâle, Barcelone.
- Constitution de 2011 : **article 31** (eau, environnement sain, développement durable), **article 35** (ressources naturelles, générations futures), **articles 151 à 153** (CESE).
- Deux textes de base : **loi 11-03** (2003) et **loi-cadre 99-12** (2014) ; la loi-cadre fixe les objectifs que les autres lois doivent respecter (Constitution, article 71).
- Lois sectorielles : 12-03 puis 49-17, 13-03, 28-00, 36-15, 81-12, 22-07, 29-05, 77-15, Code forestier.
`,
    exercices: md`
### Exercice 2 — Rattacher un problème aux textes

Indiquez le ou les textes marocains à citer en priorité : 1) une usine de Kénitra dépasse les valeurs limites d'émission de fumées ; 2) une commune veut fermer sa décharge sauvage ; 3) un promoteur construit à 50 mètres du rivage à Tétouan ; 4) un agriculteur fore un puits sans autorisation ; 5) un étudiant veut fonder sa dissertation sur le droit à un environnement sain.

<details><summary>Voir le corrigé</summary>

1) Loi 13-03 relative à la lutte contre la pollution de l'air et loi 11-03 (articles 30 à 32) ; contrôle par la police de l'environnement. 2) Loi 28-00 relative à la gestion des déchets (plans communaux, décharges contrôlées) et loi organique 113-14 (compétences des communes). 3) Loi 81-12 relative au littoral (zone non constructible de 100 mètres). 4) Loi 36-15 sur l'eau (domaine public hydraulique, autorisation de l'agence de bassin). 5) Constitution, article 31, loi-cadre 99-12, article 3, et loi 11-03, article premier.

</details>

### Exercice 3 — Dissertation : plan détaillé

Proposez un plan pour le sujet : « La constitutionnalisation du droit de l'environnement au Maroc ».

<details><summary>Voir le corrigé</summary>

I. Une consécration constitutionnelle en 2011 : A. Le droit à un environnement sain et au développement durable (article 31), objectif des pouvoirs publics ; B. La préservation des ressources et les droits des générations futures (article 35), et une institution, le CESE (articles 151 à 153). II. Une portée encore limitée : A. Une formulation en obligation de moyens qui oriente surtout le législateur (loi-cadre 99-12, lois sectorielles) ; B. Des voies d'effectivité à développer : interprétation des lois, exception d'inconstitutionnalité (article 133), participation des citoyens et des associations.

</details>
`,
    qcm: [
      { q: "La définition légale de l'environnement figure à l'article 3 de la loi :", choix: ["12-03", "11-03", "28-00", "36-15"], bonne: 1, explication: "Loi relative à la protection et à la mise en valeur de l'environnement (2003)." },
      { q: "Selon la loi 11-03, l'environnement comprend :", choix: ["Uniquement les éléments naturels", "Les éléments naturels et les établissements humains, ainsi que des facteurs économiques, sociaux et culturels", "Uniquement la faune et la flore", "Uniquement l'eau et l'air"], bonne: 1, explication: "Définition large, qui inclut le cadre de vie et le patrimoine." },
      { q: "L'article de la Constitution de 2011 qui vise l'accès à un environnement sain est :", choix: ["L'article 19", "L'article 31", "L'article 71", "L'article 133"], bonne: 1, explication: "Il vise aussi l'accès à l'eau et le développement durable." },
      { q: "Les droits des générations futures sont mentionnés à l'article :", choix: ["35 de la Constitution", "2 de la loi 11-03", "106 du DOC", "13 de la loi 49-17"], bonne: 0, explication: "Article 35 : développement humain et durable, préservation des ressources naturelles." },
      { q: "La loi-cadre 99-12 porte :", choix: ["Code de l'eau", "Charte nationale de l'environnement et du développement durable", "Code forestier", "Statut de la police de l'environnement"], bonne: 1, explication: "Dahir du 6 mars 2014." },
      { q: "La possibilité de voter des lois-cadres est prévue par l'article de la Constitution :", choix: ["31", "35", "71", "151"], bonne: 2, explication: "Lois-cadres sur les objectifs fondamentaux de l'activité économique, sociale, environnementale et culturelle de l'État." },
      { q: "La COP22 s'est tenue à Marrakech en :", choix: ["2001", "2009", "2016", "2022"], bonne: 2, explication: "La COP7 de 2001 s'était aussi tenue à Marrakech." },
      { q: "La convention CITES est mise en œuvre au Maroc par la loi :", choix: ["29-05", "22-07", "77-15", "13-09"], bonne: 0, explication: "Protection des espèces de flore et de faune sauvages et contrôle de leur commerce." },
      { q: "Le droit de l'environnement est dit transversal parce que :", choix: ["Il ne relève que du droit public", "Il emprunte au droit administratif, pénal, civil, fiscal et international", "Il ne s'applique qu'aux entreprises", "Il n'a pas de sources écrites"], bonne: 1, explication: "D'où son intérêt pour les publicistes comme pour les privatistes." },
      { q: "Selon la loi 11-03, la norme est :", choix: ["Une simple recommandation", "Une valeur limite obligatoire à ne pas dépasser", "Une méthode d'analyse", "Un objectif à long terme"], bonne: 1, explication: "À distinguer du standard, qui sert de référence aux méthodes d'analyse." },
    ],
  },
  2: {
    titre: "Les principes du droit de l'environnement",
    description: "Principes du droit de l'environnement marocain : les sept principes de la loi-cadre 99-12, précaution et prévention, pollueur-payeur, droits et devoirs.",
    resume: md`
## L'essentiel — Les principes

- Loi-cadre 99-12, article 2 : **intégration**, **territorialité**, **solidarité**, **précaution**, **prévention**, **responsabilité**, **participation**.
- **Prévention** : risque connu (étude d'impact, autorisation, normes). **Précaution** : risque incertain mais grave ou irréversible, mesures viables et proportionnées.
- **Pollueur-payeur** et **usager-payeur** : loi 11-03, article 2 ; redevances de l'eau (loi 36-15), fiscalité environnementale (loi-cadre, article 30).
- Droits (article 3) : environnement sain, **accès à l'information**, **participation** ; devoirs (articles 4, 5 et 23) : s'abstenir de nuire, contribuer, signaler.
- **Développement durable** (article 9) : dimensions économique, sociale, culturelle et environnementale indissociables ; SNDD adoptée en 2017.
- Portée : les principes orientent et servent à interpréter ; un recours exige en général la violation d'une règle précise qui les met en œuvre.
`,
    exercices: md`
### Exercice 2 — Quel principe ?

Associez chaque mesure à un principe : 1) une redevance sur les prélèvements d'eau ; 2) une enquête publique avant un grand projet ; 3) un moratoire sur un produit dont la toxicité est débattue ; 4) des filtres imposés à une cimenterie ; 5) un programme qui tient compte des oasis et des zones de montagne.

<details><summary>Voir le corrigé</summary>

1) Usager-payeur (loi 11-03, article 2 ; loi 36-15). 2) Participation (loi-cadre, article 2, et loi 49-17, article 9). 3) Précaution : risque incertain, mesure provisoire et proportionnée. 4) Prévention : risque connu. 5) Territorialité : prise en compte des spécificités régionales et locales.

</details>

### Exercice 3 — Commentaire guidé

Commentez la phrase : « Le principe de précaution n'est pas un principe d'abstention. »

<details><summary>Voir le corrigé</summary>

Définir la précaution (loi-cadre 99-12, article 2) : agir face à un risque incertain de dommage grave ou irréversible, même sans certitude scientifique absolue. Montrer que le texte exige des mesures « adéquates », économiquement et socialement « viables et acceptables » : la précaution impose une démarche proportionnée (évaluer, prendre des mesures provisoires, poursuivre la recherche, réviser), et non une interdiction systématique de toute innovation. Distinguer de la prévention (risque connu). Conclure sur le rôle du juge, qui contrôle la proportionnalité des mesures prises.

</details>
`,
    qcm: [
      { q: "Les principes généraux du droit de l'environnement figurent principalement à l'article 2 de :", choix: ["La loi-cadre 99-12", "La loi 28-00", "Le DOC", "La loi 81-12"], bonne: 0, explication: "La loi 11-03 (article 2) en posait déjà certains." },
      { q: "Le principe qui s'applique à un risque connu est :", choix: ["La précaution", "La prévention", "La solidarité", "La territorialité"], bonne: 1, explication: "La précaution vise un risque incertain." },
      { q: "La précaution suppose :", choix: ["Un risque certain", "Un dommage grave ou irréversible, même sans certitude scientifique absolue", "Un dommage déjà réalisé", "Une faute"], bonne: 1, explication: "Avec des mesures viables et acceptables." },
      { q: "Le principe du pollueur-payeur est déjà prévu par :", choix: ["La loi 11-03, article 2", "La loi 49-17, article 26", "Le Code forestier", "La loi 77-15"], bonne: 0, explication: "Avec le principe de l'usager-payeur." },
      { q: "L'enquête publique est une application du principe de :", choix: ["Solidarité", "Participation", "Intégration", "Précaution"], bonne: 1, explication: "Loi 49-17, article 9." },
      { q: "Le droit d'accéder à l'information environnementale est consacré par l'article 3 de la loi-cadre et par :", choix: ["La loi 31-13", "La loi 70-24", "La loi 17-99", "La loi 24-09"], bonne: 0, explication: "Loi relative au droit d'accès à l'information, fondée sur l'article 27 de la Constitution." },
      { q: "Le devoir de prévenir les autorités des atteintes à l'environnement est prévu pour les citoyens à l'article :", choix: ["23 de la loi-cadre", "63 de la loi 11-03", "91 du DOC", "15 de la loi 81-12"], bonne: 0, explication: "Les articles 4 et 5 posent les devoirs généraux de s'abstenir et de contribuer." },
      { q: "La stratégie nationale de développement durable a été adoptée en :", choix: ["2003", "2011", "2017", "2022"], bonne: 2, explication: "Le 25 juin 2017, en application de l'article 14 de la loi-cadre." },
      { q: "La solidarité intergénérationnelle relève du principe de :", choix: ["Solidarité", "Responsabilité", "Prévention", "Participation"], bonne: 0, explication: "Solidarité sociale, territoriale et intergénérationnelle." },
      { q: "Devant le juge, un principe environnemental :", choix: ["Suffit toujours seul à annuler une décision", "Sert surtout à interpréter et à appuyer la violation d'une règle précise", "N'a aucune valeur", "A une valeur supérieure à la Constitution"], bonne: 1, explication: "Les principes ont une valeur législative mais sont rédigés en termes généraux." },
    ],
  },
  3: {
    titre: "Les acteurs et les institutions de l'environnement",
    description: "Acteurs de l'environnement au Maroc : ministère, gouverneurs, collectivités territoriales, agences de bassin, CESE, juges, entreprises et associations.",
    resume: md`
## L'essentiel — Les acteurs

- **État** : autorité gouvernementale chargée de l'environnement (politique, normes, acceptabilité, police de l'environnement) ; autres départements (eau, forêts, industrie, intérieur) ; Commission nationale de développement durable.
- **Gouverneur** : reçoit les procès-verbaux, met en demeure, peut suspendre en urgence (loi 49-17, articles 23 et 24).
- Organismes : **commission nationale** d'évaluation environnementale (loi 49-17, article 20), **CRI** (loi 47-18), **agences de bassin hydraulique** (loi 36-15), Observatoire national (loi 11-03, article 57), **Fonds national** (loi-cadre, article 29).
- **Collectivités** (lois organiques 111-14, 112-14, 113-14) : la commune gère les déchets ménagers, l'assainissement, l'eau potable ; le président exerce la police de l'hygiène et de la salubrité.
- **CESE** : avis consultatifs (Constitution, articles 151 à 153).
- **Juges** : administratif (recours, carence), pénal (infractions), civil (pollueurs, voisinage), référés.
- **Entreprises** (loi-cadre, article 21), **associations** (article 22, intérêt à agir), **citoyens** : demande d'enquête dans les 90 jours (loi 11-03, article 76).
`,
    exercices: md`
### Exercice 2 — Qui est compétent ?

Indiquez l'acteur compétent : 1) autoriser un prélèvement d'eau dans un oued ; 2) collecter les ordures ménagères d'une ville ; 3) examiner l'étude d'impact d'une autoroute traversant trois régions ; 4) adresser une mise en demeure après un procès-verbal de la police de l'environnement ; 5) rendre un avis sur la transition énergétique.

<details><summary>Voir le corrigé</summary>

1) L'agence de bassin hydraulique (loi 36-15). 2) La commune, qui peut recourir à la gestion déléguée (loi organique 113-14 ; loi 28-00). 3) La commission nationale d'évaluation environnementale, car le projet concerne plusieurs régions (loi 49-17, article 20). 4) Le gouverneur de la préfecture ou de la province (loi 49-17, article 23). 5) Le Conseil économique, social et environnemental (Constitution, articles 151 à 153).

</details>

### Exercice 3 — Question de cours

Montrez que la commune est un acteur central de l'environnement de proximité, mais qu'elle ne décide pas seule.

<details><summary>Voir le corrigé</summary>

Acteur central : services publics de proximité (déchets ménagers, assainissement, eau potable, espaces verts), police administrative du président (hygiène, salubrité), plan communal de gestion des déchets (loi 28-00), plan d'action communal. Mais pas seule : l'acceptabilité environnementale des projets relève de l'État et des commissions (loi 49-17), l'eau relève des agences de bassin, la police de l'environnement contrôle, le gouverneur met en demeure, et les grands équipements exigent souvent la coopération intercommunale. Le juge administratif sanctionne sa carence.

</details>
`,
    qcm: [
      { q: "La police de l'environnement est organisée par le décret :", choix: ["2-14-782", "2-04-564", "2-97-875", "2-12-349"], bonne: 0, explication: "Décret du 19 mai 2015, modifié par le décret 2-25-432 publié le 5 février 2026." },
      { q: "Les projets concernant plusieurs régions sont examinés par :", choix: ["La commission régionale unifiée d'investissement", "La commission nationale de l'évaluation environnementale", "Le conseil communal", "Le CESE"], bonne: 1, explication: "Loi 49-17, article 20." },
      { q: "La gestion de l'eau par bassin relève :", choix: ["Des communes", "Des agences de bassin hydraulique", "Du CESE", "Des tribunaux administratifs"], bonne: 1, explication: "Loi 36-15 sur l'eau." },
      { q: "La loi organique relative aux communes est la loi :", choix: ["111-14", "112-14", "113-14", "128-12"], bonne: 2, explication: "111-14 : régions ; 112-14 : préfectures et provinces." },
      { q: "Le CESE rend des avis :", choix: ["Obligatoires et contraignants", "Consultatifs", "Juridictionnels", "Uniquement sur demande du Roi"], bonne: 1, explication: "Ses avis ne lient pas le gouvernement." },
      { q: "La victime d'une pollution peut demander une enquête à l'administration dans un délai de :", choix: ["30 jours", "60 jours", "90 jours", "1 an"], bonne: 2, explication: "Loi 11-03, article 76 ; le refus doit être motivé." },
      { q: "L'Observatoire national de l'environnement est prévu par :", choix: ["La loi 11-03, article 57", "Le DOC, article 91", "La loi 81-12", "La loi 77-15"], bonne: 0, explication: "Surveillance et rapports sur l'état de l'environnement." },
      { q: "Le Fonds national de l'environnement et du développement durable résulte de :", choix: ["La loi-cadre 99-12, article 29", "La loi 28-00", "Le Code forestier", "La loi 47-18"], bonne: 0, explication: "Transformation du fonds créé par la loi 11-03, article 60." },
      { q: "Pour agir en justice, une association de protection de l'environnement doit :", choix: ["Ne rien justifier", "Justifier d'un intérêt à agir", "Obtenir l'accord du ministère", "Être reconnue d'utilité publique dans tous les cas"], bonne: 1, explication: "Son objet statutaire doit correspondre au litige." },
      { q: "La carence d'une commune dans sa police de la salubrité relève du :", choix: ["Juge pénal", "Tribunal administratif", "Tribunal de commerce", "CESE"], bonne: 1, explication: "Article 38 de la loi 58-25 et article 79 du DOC." },
    ],
  },
  4: {
    titre: "Les instruments de prévention et l'évaluation environnementale",
    description: "Prévention en droit marocain : installations classées de la loi 11-03, normes, loi 49-17 sur l'évaluation environnementale, étude d'impact, notice et audit.",
    resume: md`
## L'essentiel — Prévention et évaluation

- **Installations classées** (loi 11-03, articles 9 à 16 ; dahir du 25 août 1914) : autorisation ou déclaration ; permis de construire subordonné (article 10) ; **suspension** en cas de risque majeur et certain, après mise en demeure, jusqu'au juge des référés (article 13).
- **Normes** (articles 54 à 56) : valeurs limites, plus rigoureuses dans les zones fragiles ; **plans d'urgence** (articles 51 à 53).
- **Loi 49-17** (dahir du 8 août 2020, BO du 3 novembre 2022) : entrée en vigueur avec ses **textes d'application** (article 32) ; elle remplace alors la loi 12-03.
- Quatre outils : **évaluation stratégique** (plans et programmes), **étude d'impact** (projets à impacts notables), **notice d'impact** (faibles impacts), **audit environnemental** (activités existantes).
- Procédure : projet **global** (article 6), **enquête publique** (article 9), commission nationale ou régionale (article 20), **décision d'acceptabilité** et cahier des charges (article 8) ; validité 5 ans (étude) ou 3 ans (notice).
- Aires protégées (loi 11-03, articles 38 à 40 ; loi 22-07) : indemnité en cas de préjudice direct et certain.
`,
    exercices: md`
### Exercice 2 — Étude, notice ou audit ?

On suppose les textes d'application de la loi 49-17 publiés. Quel outil s'applique : 1) un nouveau port de pêche soumis à la liste des études d'impact ; 2) un petit atelier à faibles impacts non soumis à l'étude ; 3) une raffinerie en activité depuis 1995 ; 4) le schéma régional d'aménagement d'une région ; 5) l'extension d'une usine soumise à l'étude d'impact ?

<details><summary>Voir le corrigé</summary>

1) Étude d'impact (articles 5 à 11), puis décision d'acceptabilité. 2) Notice d'impact (articles 12 à 16). 3) Audit environnemental (articles 17 à 19) et décision de conformité. 4) Évaluation stratégique environnementale (articles 2 à 4) si le schéma figure sur la liste réglementaire. 5) Étude d'impact : la loi vise aussi l'extension et la modification des projets.

</details>

### Exercice 3 — L'installation classée autorisée

Une fonderie de Berrechid dispose de toutes ses autorisations. Les voisins se plaignent de fumées et de bruits continus. L'administration constate un risque majeur pour la santé. Que peuvent faire les voisins et l'administration ?

<details><summary>Voir le corrigé</summary>

Les voisins : action de l'article 91 du DOC contre l'établissement incommode, pour obtenir sa suppression ou les changements nécessaires ; l'autorisation administrative ne fait pas obstacle à cette action ; ils doivent montrer que les nuisances dépassent la mesure ordinaire du voisinage (article 92). L'administration : en cas de risque majeur et certain dûment constaté, après mise en demeure, elle peut suspendre totalement ou partiellement l'activité jusqu'à la décision du juge des référés (loi 11-03, article 13) ; elle peut aussi imposer le respect des normes et des mesures de surveillance (articles 11, 12 et 14).

</details>
`,
    qcm: [
      { q: "Le régime de base des établissements insalubres, incommodes ou dangereux date du dahir du :", choix: ["25 août 1914", "12 août 1913", "10 octobre 1917", "2 octobre 1984"], bonne: 0, explication: "La loi 11-03 demande sa révision (article 16)." },
      { q: "La loi 49-17 est relative :", choix: ["À l'eau", "À l'évaluation environnementale", "Au littoral", "Aux déchets"], bonne: 1, explication: "Dahir du 8 août 2020, publié au BO du 3 novembre 2022." },
      { q: "L'entrée en vigueur de la loi 49-17 dépend :", choix: ["De sa seule publication", "De la publication de ses textes d'application", "D'un référendum", "D'une décision du CESE"], bonne: 1, explication: "Article 32 ; la loi 12-03 est abrogée à la même date." },
      { q: "Une activité existante qui serait soumise à l'étude d'impact doit réaliser :", choix: ["Une notice", "Un audit environnemental", "Une évaluation stratégique", "Rien"], bonne: 1, explication: "Décision de conformité environnementale (articles 17 à 19)." },
      { q: "La décision obtenue après une étude d'impact est la décision :", choix: ["De conformité", "D'acceptabilité environnementale", "De classement", "De quitus"], bonne: 1, explication: "Accompagnée d'un cahier des charges (article 8)." },
      { q: "L'étude d'impact porte sur l'ensemble du projet réalisé en plusieurs phases selon l'article :", choix: ["6 de la loi 49-17", "13 de la loi 11-03", "91 du DOC", "20 de la loi 49-17"], bonne: 0, explication: "Pour éviter le fractionnement artificiel des projets." },
      { q: "L'enquête publique sur l'étude d'impact est à la charge :", choix: ["De la commune", "Du pétitionnaire", "De l'État", "Des associations"], bonne: 1, explication: "Loi 49-17, article 9." },
      { q: "Si la réalisation d'un projet soumis à étude d'impact n'a pas commencé dans un délai de, une nouvelle évaluation est nécessaire :", choix: ["2 ans", "3 ans", "5 ans", "10 ans"], bonne: 2, explication: "3 ans pour la notice d'impact." },
      { q: "La suspension d'une installation classée en cas de risque majeur et certain est prévue par l'article :", choix: ["13 de la loi 11-03", "63 de la loi 11-03", "25 de la loi 49-17", "88 du DOC"], bonne: 0, explication: "Après mise en demeure, jusqu'à la décision du juge des référés." },
      { q: "Le classement d'une aire protégée ouvre droit à indemnité lorsqu'il cause :", choix: ["Tout préjudice", "Un préjudice matériel direct et certain", "Un simple désagrément", "Une perte de chance hypothétique"], bonne: 1, explication: "Loi 11-03, article 39." },
    ],
  },
  5: {
    titre: "La protection des milieux et des ressources naturelles",
    description: "Protection des milieux au Maroc : eau (loi 36-15), air (13-03), sol, forêts, littoral (81-12, bande de 100 m), déchets (28-00) et sacs plastiques (77-15).",
    resume: md`
## L'essentiel — Les milieux protégés

- **Eau** (loi 11-03, articles 27 à 29 ; **loi 36-15**) : domaine public hydraulique, autorisations et concessions, gestion par bassin, **redevances**, eaux non conventionnelles, gestion des pénuries.
- **Air** (articles 30 à 32 ; **loi 13-03**) : valeurs limites des sources fixes et mobiles ; **nuisances** sonores et olfactives (articles 47 et 48) ; rejets dépassant les normes interdits (article 43).
- **Sol** (articles 17 à 19), **forêts** (articles 23 à 26, Code forestier de 1917), **biodiversité** (articles 20 et 21, lois 29-05 et 22-07).
- **Littoral** (**loi 81-12**) : plan national et schémas régionaux, **zone non constructible de 100 mètres** (article 15), accès du public, extraction de sable encadrée.
- **Déchets** (**loi 28-00**) : classification, plans (national, régionaux, provinciaux, communaux), décharges contrôlées, déchets dangereux, interdiction d'importation.
- **Sacs plastiques** (**loi 77-15**) : interdiction depuis le 1er juillet 2016, sauf catégories exclues.
`,
    exercices: md`
### Exercice 2 — Vrai ou faux ?

1) Le propriétaire d'un terrain peut librement pomper l'eau de la nappe sous son terrain. 2) Un hôtel peut être construit à 80 mètres du rivage sans dérogation. 3) Une commune peut brûler ses déchets à l'air libre faute de moyens. 4) La loi 77-15 interdit tous les produits en plastique. 5) Le déboisement d'une forêt est interdit sauf autorisation préalable.

<details><summary>Voir le corrigé</summary>

1) Faux : l'eau relève du domaine public hydraulique et le prélèvement est soumis à autorisation (loi 36-15). 2) Faux : la zone non constructible est de 100 mètres (loi 81-12, article 15) ; un hôtel n'est pas une activité qui exige la proximité immédiate de la mer. 3) Faux : la loi 28-00 impose des décharges contrôlées et interdit l'incinération à l'air libre. 4) Faux : elle vise les sacs en matières plastiques, avec des catégories exclues. 5) Vrai : loi 11-03, article 26.

</details>

### Exercice 3 — Question de synthèse

Montrez comment le droit marocain répond au stress hydrique.

<details><summary>Voir le corrigé</summary>

Principes de la loi 11-03 (articles 27 à 29 : gestion rationnelle, autorisation préalable, périmètres de protection) ; loi 36-15 : domaine public hydraulique, planification (plan national de l'eau, plans directeurs par bassin), gestion par les agences de bassin, autorisations et redevances de prélèvement et de déversement (usager-payeur et pollueur-payeur), ressources non conventionnelles (dessalement, réutilisation des eaux usées traitées), mesures de pénurie. Constitution, article 31 : accès à l'eau. Limites : forages illégaux, contrôle difficile, effectivité des sanctions.

</details>
`,
    qcm: [
      { q: "La loi sur l'eau en vigueur est la loi :", choix: ["10-95", "36-15", "13-03", "81-12"], bonne: 1, explication: "Elle a remplacé la loi 10-95 en 2016." },
      { q: "Au Maroc, l'eau relève :", choix: ["Du propriétaire du sol", "Du domaine public hydraulique", "Des communes uniquement", "Du domaine privé de l'État"], bonne: 1, explication: "Son utilisation est soumise à autorisation ou concession." },
      { q: "La loi relative à la lutte contre la pollution de l'air est la loi :", choix: ["13-03", "28-00", "22-07", "77-15"], bonne: 0, explication: "Valeurs limites des sources fixes et mobiles." },
      { q: "La zone non constructible du littoral a une largeur de :", choix: ["50 mètres", "100 mètres", "200 mètres", "500 mètres"], bonne: 1, explication: "Loi 81-12, article 15, à partir de la limite terrestre du littoral." },
      { q: "La loi relative à la gestion des déchets et à leur élimination est la loi :", choix: ["28-00", "36-15", "12-03", "47-09"], bonne: 0, explication: "Elle date de 2006." },
      { q: "L'importation des déchets dangereux au Maroc est :", choix: ["Libre", "Interdite", "Soumise à simple déclaration", "Autorisée par les communes"], bonne: 1, explication: "Conformément à la convention de Bâle." },
      { q: "L'interdiction des sacs en plastique s'applique depuis :", choix: ["Le 1er janvier 2010", "Le 1er juillet 2016", "Le 1er janvier 2020", "Le 1er juillet 2022"], bonne: 1, explication: "Loi 77-15." },
      { q: "Le plan de gestion des déchets ménagers relève :", choix: ["De la commune ou d'un groupement intercommunal", "Du CESE", "Des agences de bassin", "Du ministère public"], bonne: 0, explication: "Loi 28-00." },
      { q: "Le Code forestier date du dahir du :", choix: ["10 octobre 1917", "12 août 1913", "25 août 1914", "6 mars 2014"], bonne: 0, explication: "Il régit le domaine forestier de l'État." },
      { q: "Les aires protégées sont organisées par la loi :", choix: ["22-07", "29-05", "81-12", "13-09"], bonne: 0, explication: "Parcs nationaux, réserves, sites d'intérêt biologique et écologique." },
    ],
  },
  6: {
    titre: "La responsabilité et la réparation des dommages environnementaux",
    description: "Réparation des dommages environnementaux au Maroc : DOC et voisinage, responsabilité sans faute de la loi 11-03, limitation, caution et remise en état.",
    resume: md`
## L'essentiel — Responsabilité et réparation

- Deux dommages : aux **personnes et aux biens** par la pollution ; à l'**environnement lui-même** (préjudice écologique pur).
- **DOC** : faute (articles 77 et 78), fait des choses (88), **établissements incommodes** (91 : l'autorisation ne fait pas obstacle ; 92 : troubles ordinaires exclus), abus de droit (94), **solidarité** (99 et 100).
- **Loi 11-03, article 63** : responsabilité **sans faute** de qui stocke, transporte ou utilise des hydrocarbures ou des substances dangereuses, et de l'exploitant d'installation classée, pour les dommages **corporels ou matériels**.
- **Limitation** par incident (article 64), **perdue en cas de faute** (65), sous condition de **caution** (66), répartie proportionnellement (67), imputation des indemnités versées (68).
- **Remise en état** (articles 69 à 72) : imposée à l'auteur d'une infraction, et même **sans infraction** (70) ; objectifs, dates, quitus ; exécution d'office aux frais du pollueur après mise en demeure.
- Loi-cadre, article 34 : régime de responsabilité environnementale à mettre en place, avec garantie financière.
- Responsabilité de l'administration : faute de service, carence, ouvrages publics (DOC 79, loi 58-25).
`,
    exercices: md`
### Exercice 2 — Les trois usines de l'oued

Trois usines rejettent leurs effluents dans le même oued près de Fès. Les cultures d'un agriculteur en aval sont détruites, mais l'expertise ne peut pas déterminer la part de chaque usine. Contre qui agit-il et sur quel fondement ?

<details><summary>Voir le corrigé</summary>

Si les usines sont des installations classées ou utilisent des substances nocives et dangereuses, l'agriculteur invoque l'article 63 de la loi 11-03 : il n'a pas à prouver de faute, mais doit établir son dommage matériel et son lien, même indirect, avec les rejets. Comme il est impossible de déterminer laquelle des usines est l'auteur ou dans quelle proportion chacune a contribué, l'article 100 du DOC étend la règle de l'article 99 : les usines sont tenues solidairement. Il peut donc demander la réparation intégrale à l'une d'elles, qui se retournera contre les autres.

</details>

### Exercice 3 — Réparation ou remise en état ?

Distinguez la réparation civile et la remise en état de l'environnement : bénéficiaire, auteur de la demande, fondement, condition d'infraction.

<details><summary>Voir le corrigé</summary>

Réparation civile : au profit des victimes (personnes et biens), demandée par elles devant le juge, fondée sur le DOC ou l'article 63 de la loi 11-03, sans exiger d'infraction pénale. Remise en état : au profit de l'environnement lui-même, imposée par l'administration (articles 69 à 72), à l'auteur d'une infraction (article 69) ou à tout exploitant même sans infraction (article 70), avec exécution d'office aux frais du pollueur (article 72). Les deux peuvent se cumuler, avec les sanctions pénales.

</details>
`,
    qcm: [
      { q: "Le régime spécial de responsabilité sans faute figure aux articles :", choix: ["63 à 68 de la loi 11-03", "77 et 78 du DOC", "23 à 30 de la loi 49-17", "9 à 16 de la loi 11-03"], bonne: 0, explication: "Section sur le régime spécial de responsabilité civile." },
      { q: "L'article 63 de la loi 11-03 couvre les dommages :", choix: ["Corporels ou matériels", "Écologiques purs uniquement", "Moraux uniquement", "Contractuels"], bonne: 0, explication: "Le préjudice écologique pur relève surtout de la remise en état." },
      { q: "La limitation de responsabilité est exclue lorsque :", choix: ["La victime est un étranger", "L'incident est causé par la faute du responsable", "Le dommage est corporel", "L'installation est autorisée"], bonne: 1, explication: "Article 65 de la loi 11-03." },
      { q: "Pour bénéficier de la limitation, le responsable doit :", choix: ["Payer une amende", "Déposer une caution égale à la limite auprès du tribunal saisi", "Obtenir l'accord des victimes", "Fermer son installation"], bonne: 1, explication: "Article 66 : somme, garantie bancaire ou autre garantie admise." },
      { q: "Selon l'article 91 du DOC, l'autorisation administrative d'un établissement incommode :", choix: ["Interdit toute action des voisins", "Ne fait pas obstacle à l'action des voisins", "Supprime la responsabilité", "Transfère la responsabilité à l'État"], bonne: 1, explication: "Les voisins peuvent demander la suppression ou les changements nécessaires." },
      { q: "Les incommodités qui ne dépassent pas la mesure ordinaire du voisinage :", choix: ["Donnent toujours lieu à réparation", "Ne permettent pas d'en réclamer la suppression", "Sont des infractions pénales", "Relèvent de la loi 49-17"], bonne: 1, explication: "Article 92 du DOC." },
      { q: "L'administration peut imposer la remise en état même sans infraction selon l'article :", choix: ["69", "70", "72", "76"], bonne: 1, explication: "Article 70 de la loi 11-03." },
      { q: "À défaut de remise en état, l'administration peut, après mise en demeure :", choix: ["Exécuter les travaux d'office aux frais de la personne concernée", "Confisquer l'entreprise", "Emprisonner le dirigeant", "Rien faire"], bonne: 0, explication: "Article 72 de la loi 11-03." },
      { q: "Lorsqu'on ne peut déterminer lequel de plusieurs pollueurs est l'auteur du dommage, ils sont tenus :", choix: ["Chacun pour un tiers", "Solidairement", "Pas du tout", "Selon leur chiffre d'affaires"], bonne: 1, explication: "Articles 99 et 100 du DOC." },
      { q: "Le régime de responsabilité environnementale avec garantie financière est annoncé par :", choix: ["La loi-cadre 99-12, article 34", "La loi 77-15", "Le Code forestier", "La loi 31-13"], bonne: 0, explication: "Réparation, remise en état et indemnisation des dégâts causés à l'environnement." },
    ],
  },
  7: {
    titre: "Le contrôle, la répression et les incitations",
    description: "Contrôle de l'environnement au Maroc : police de l'environnement, procès-verbaux, mise en demeure, amendes de la loi 49-17, transaction et incitations.",
    resume: md`
## L'essentiel — Contrôle, répression, incitations

- **Police de l'environnement** (loi-cadre, article 35 ; décret 2-14-782 modifié en 2025) : contrôle des lois 11-03, 12-03, 13-03, 28-00 et 81-12 ; inspecteurs assermentés ; plans national et régionaux de contrôle ; bilan annuel publié.
- **Constatation** (loi 11-03, articles 77 à 79) : OPJ, agents délégués, accès aux lieux **hors habitation**, procès-verbal au tribunal et au gouverneur.
- **Procédure de la loi 49-17** : PV au gouverneur en **10 jours ouvrables**, mise en demeure en **15 jours ouvrables**, **30 jours** pour obtempérer, puis ministère public ; suspension d'urgence ; arrêt jusqu'à régularisation (articles 23 à 25).
- **Amendes** : 20 000 à 200 000 DH sans décision d'acceptabilité (étude) ou sans audit ; 10 000 à 100 000 DH pour le cahier des charges, la notice, l'entrave ; **doublées** en récidive (article 30).
- **Transaction** (loi 11-03, articles 73 à 75) : après **jugement définitif**, montant au moins égal à l'amende, sans préjudice des réparations civiles.
- **Incitations** : loi 11-03 (articles 58 et 59), Fonds national (loi-cadre, article 29), fiscalité environnementale (30), écolabel (31).
`,
    exercices: md`
### Exercice 2 — Calcul des amendes

On suppose les textes d'application de la loi 49-17 publiés. Donnez la fourchette d'amende : 1) une usine soumise à étude d'impact fonctionne sans décision d'acceptabilité ; 2) la même usine en récidive ; 3) un atelier soumis à notice sans décision d'acceptabilité ; 4) un bureau d'études qui fournit des données erronées pour la troisième fois.

<details><summary>Voir le corrigé</summary>

1) 20 000 à 200 000 DH (article 26). 2) Amende doublée : 40 000 à 400 000 DH (article 30). 3) 10 000 à 100 000 DH (article 27, alinéa 1). 4) Après une première récidive punie d'une amende doublée, la deuxième récidive entraîne le retrait de l'agrément du bureau d'études et l'interdiction pour son propriétaire de réaliser des études d'impact pendant 5 ans (article 27, alinéa 3).

</details>

### Exercice 3 — La transaction

Une entreprise poursuivie pour une contravention à la loi 11-03 propose à l'administration, dès le procès-verbal, de transiger pour un montant inférieur à l'amende légale. Que répondre ?

<details><summary>Voir le corrigé</summary>

La proposition n'est pas recevable en l'état. Selon l'article 73 de la loi 11-03, la transaction ne peut intervenir qu'après le prononcé du jugement définitif, et son montant ne peut être inférieur à l'amende prévue par la loi. Une fois conclue, elle n'éteint les poursuites qu'après paiement total, et son inexécution entraîne la reprise de la procédure pénale (article 75). Elle ne prive pas les victimes de leur droit à réparation devant les tribunaux civils (article 74).

</details>
`,
    qcm: [
      { q: "La police de l'environnement a été créée par l'article :", choix: ["35 de la loi-cadre 99-12", "63 de la loi 11-03", "31 de la Constitution", "15 de la loi 81-12"], bonne: 0, explication: "Organisée par le décret 2-14-782 du 19 mai 2015." },
      { q: "Le décret sur la police de l'environnement a été modifié par le décret :", choix: ["2-25-432", "2-04-563", "2-09-631", "2-20-80"], bonne: 0, explication: "Décret du 3 octobre 2025, publié au BO du 5 février 2026." },
      { q: "Les agents chargés de constater les infractions peuvent pénétrer dans :", choix: ["Toute maison d'habitation", "Un terrain, une installation, un édifice autre qu'une habitation ou un véhicule", "Uniquement les bureaux administratifs", "Aucun lieu privé"], bonne: 1, explication: "Loi 11-03, article 78, conformément au Code de procédure pénale." },
      { q: "Selon la loi 49-17, le procès-verbal est transmis au gouverneur dans un délai de :", choix: ["10 jours ouvrables", "15 jours ouvrables", "30 jours", "90 jours"], bonne: 0, explication: "Le gouverneur met en demeure dans les 15 jours ouvrables (article 23)." },
      { q: "Si le contrevenant n'obtempère pas dans les 30 jours de la mise en demeure, le gouverneur :", choix: ["Classe l'affaire", "Transmet le procès-verbal au ministère public", "Prononce lui-même l'amende", "Saisit le CESE"], bonne: 1, explication: "Loi 49-17, article 24." },
      { q: "Exploiter une activité soumise à étude d'impact sans décision d'acceptabilité est puni d'une amende de :", choix: ["1 000 à 10 000 DH", "10 000 à 100 000 DH", "20 000 à 200 000 DH", "200 000 à 2 000 000 DH"], bonne: 2, explication: "Loi 49-17, article 26." },
      { q: "En cas de récidive, les amendes des articles 26, 27 (alinéa 1), 28 et 29 de la loi 49-17 sont :", choix: ["Inchangées", "Doublées", "Triplées", "Remplacées par la prison"], bonne: 1, explication: "Article 30." },
      { q: "La transaction de la loi 11-03 ne peut intervenir :", choix: ["Qu'avant toute poursuite", "Qu'après le jugement définitif", "Qu'avec l'accord des victimes", "Que devant le CESE"], bonne: 1, explication: "Article 73, pour un montant au moins égal à l'amende." },
      { q: "Le tribunal qui constate une infraction à la loi 49-17 ordonne l'arrêt de l'activité :", choix: ["Définitivement", "Jusqu'à la régularisation de sa situation juridique", "Pour un mois", "Jamais"], bonne: 1, explication: "Article 25." },
      { q: "Le système d'écolabel est prévu par l'article :", choix: ["31 de la loi-cadre 99-12", "58 de la loi 11-03", "13 de la loi 49-17", "8 de la loi 28-00"], bonne: 0, explication: "Il promeut les produits et services à impact réduit." },
    ],
  },
};

export default chapitres;
