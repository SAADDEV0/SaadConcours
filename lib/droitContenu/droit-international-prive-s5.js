// Droit international privé (Droit S5) — compléments par chapitre : description SEO, résumé, exercices 2 et 3, QCM.
const md = String.raw;

const chapitres = {
  1: {
    titre: "Objet, sources et méthodes du droit international privé",
    description: "Élément d'extranéité, quatre matières du DIP marocain, dahir de 1913, primauté des conventions, règle de conflit, règles matérielles et lois de police.",
    resume: md`
## L'essentiel — Objet, sources et méthodes

- **Objet** : les relations entre personnes privées qui présentent un **élément d'extranéité** (nationalité, domicile, lieu d'un fait, situation d'un bien, lieu d'exécution d'un contrat).
- **Nature** : le DIP est surtout du **droit interne** ; il est international par son objet, non par sa source.
- **Quatre matières** : nationalité, condition des étrangers, conflits de lois, conflits de juridictions.
- **Sources internes** : Code de la nationalité (1958, lois 62-06 et 08-23) ; dahir du 12 août 1913 sur la condition civile des étrangers (**DCC**) ; Code de la famille (article 2, articles 14, 15, 128) ; Code de procédure civile (**loi 58-25**, en vigueur depuis le 24 août 2026, articles 72 à 75 et 451 à 456) ; loi 95-17 sur l'arbitrage (articles 71 à 82).
- **Lecture du DCC** : ses références à la « loi française » se lisent aujourd'hui comme des références à la **loi du for** marocaine.
- **Conventions** : primauté des conventions ratifiées et publiées (préambule de la Constitution ; article 1er du Code de la nationalité) ; New York 1958, La Haye 1961 (apostille, 14 août 2016), 1980 (enlèvement d'enfants, 1er juin 2010), 1996 (protection des enfants, 1er décembre 2002), convention franco-marocaine du 10 août 1981.
- **Méthodes** : règle de conflit (indirecte, désigne une loi) ; règle matérielle (donne directement la solution, ex. article 14 du Code de la famille) ; lois de police (s'appliquent quelle que soit la loi désignée).
- **Spécificité marocaine** : statut personnel fondé sur la **nationalité** et la **religion** ; statut hébraïque pour les Marocains juifs.
`,
    exercices: md`
### Exercice 2 — Règle de conflit, règle matérielle ou loi de police ?

Classez chacune des règles suivantes : 1) « L'état et la capacité sont régis par la loi nationale » (DCC, article 3). 2) Les Marocains résidant à l'étranger peuvent se marier selon les formalités locales s'ils respectent les conditions de fond marocaines et la présence de deux témoins musulmans (Code de la famille, article 14). 3) Le contrat de travail d'un salarié étranger doit être visé par l'autorité chargée du travail (Code du travail, article 516). 4) « Les biens situés au Maroc sont régis par la loi marocaine » (DCC, article 17).

<details><summary>Voir le corrigé</summary>

1) **Règle de conflit** bilatérale : elle désigne la loi nationale, marocaine ou étrangère, sans donner la solution. 2) **Règle matérielle** de DIP : elle règle directement la validité du mariage des MRE. 3) **Loi de police** : elle s'applique à tout emploi d'un étranger au Maroc, quelle que soit la loi choisie pour le contrat. 4) **Règle de conflit** formulée de façon unilatérale, que la doctrine bilatéralise (loi du lieu de situation).

</details>

### Exercice 3 — Hiérarchie des sources

Un litige oppose un Français et une Marocaine sur la garde de leur enfant à Rabat. L'avocat du père invoque le DCC, celui de la mère le Code de la famille ; le juge relève l'existence de la convention franco-marocaine du 10 août 1981. Dans quel ordre le juge doit-il examiner ces textes ?

<details><summary>Voir le corrigé</summary>

Le juge examine d'abord la **convention franco-marocaine**, ratifiée et publiée, qui prime sur le droit interne selon le préambule de la Constitution. Si elle ne règle pas la question, il applique le droit interne : la mère étant marocaine, la relation relève du **Code de la famille** (article 2, 3°), qui l'emporte ici sur le DCC, applicable seulement aux relations entre étrangers.

</details>
`,
    qcm: [
      { q: "L'élément d'extranéité désigne :", choix: ["Une règle de droit étranger", "Un lien d'une situation avec un ou plusieurs pays étrangers", "Une juridiction internationale", "Un traité bilatéral"], bonne: 1, explication: "C'est ce lien qui rend la situation internationale." },
      { q: "La source principale des règles de conflit de lois pour les étrangers au Maroc est :", choix: ["Le DOC", "Le dahir du 12 août 1913 sur la condition civile des étrangers", "Le Code pénal", "La loi 15-01"], bonne: 1, explication: "Le DCC fixe la loi applicable à l'état, au mariage, aux contrats, aux biens et aux successions." },
      { q: "Le nouveau Code de procédure civile marocain est :", choix: ["La loi 02-23 entrée en vigueur en 2023", "La loi 58-25 en vigueur depuis le 24 août 2026", "Le dahir de 1974", "La loi 95-17"], bonne: 1, explication: "Le projet 02-23 a abouti à la loi 58-25, publiée au BO du 23 février 2026." },
      { q: "Les conventions internationales ratifiées et publiées ont, par rapport à la loi interne :", choix: ["Une valeur inférieure", "La primauté", "Une valeur seulement indicative", "Une valeur égale"], bonne: 1, explication: "Préambule de la Constitution de 2011." },
      { q: "La Convention de La Haye sur l'apostille est en vigueur au Maroc depuis :", choix: ["1961", "2002", "Le 14 août 2016", "2026"], bonne: 2, explication: "Elle supprime l'exigence de légalisation des actes publics étrangers." },
      { q: "Une règle qui désigne la loi applicable sans donner la solution est :", choix: ["Une règle matérielle", "Une règle de conflit", "Une loi de police", "Une règle de procédure"], bonne: 1, explication: "La règle de conflit est indirecte." },
      { q: "Les lois de police s'appliquent :", choix: ["Seulement si la règle de conflit désigne la loi marocaine", "Quelle que soit la loi désignée par la règle de conflit", "Seulement aux Marocains", "Seulement devant l'arbitre"], bonne: 1, explication: "Elles protègent l'organisation politique, sociale ou économique du pays." },
      { q: "Les Marocains de confession juive sont soumis, pour le statut personnel :", choix: ["Au Code de la famille sans exception", "Au statut personnel hébraïque marocain", "À la loi du domicile", "Au DCC"], bonne: 1, explication: "Article 2 du Code de la famille." },
      { q: "Les références du DCC à la « loi française » se lisent aujourd'hui comme visant :", choix: ["Le droit français actuel", "La loi du for marocaine", "Le droit de l'Union européenne", "La loi du domicile"], bonne: 1, explication: "Lecture retenue par la doctrine dominante après l'indépendance." },
      { q: "Les quatre matières classiques du DIP sont :", choix: ["Contrats, biens, délits, successions", "Nationalité, condition des étrangers, conflits de lois, conflits de juridictions", "Traités, coutume, jurisprudence, doctrine", "Famille, travail, commerce, fiscalité"], bonne: 1, explication: "Tradition française reprise dans les facultés marocaines." },
    ],
  },
  2: {
    titre: "La nationalité marocaine : attribution et acquisition",
    description: "Code de la nationalité de 1958, réforme 62-06 : filiation paternelle ou maternelle, naissance au Maroc, kafala, mariage, naturalisation, réintégration.",
    resume: md`
## L'essentiel — Attribution et acquisition

- **Textes** : dahir du 6 septembre 1958, réformé par la loi 62-06 (2007) et la loi 08-23 (2024) ; majorité à **18 ans grégoriens** (article 4).
- **Nationalité d'origine** : enfant né d'un **père marocain ou d'une mère marocaine** (article 6, depuis 2007, avec effet pour les personnes nées avant) ; enfant né au Maroc de **parents inconnus** (article 7).
- **Conditions de la filiation** : établie **pendant la minorité** et selon le statut personnel du parent (article 8).
- **Bienfait de la loi (déclaration)** : naissance au Maroc de parents eux-mêmes nés au Maroc, déclaration dans les **deux ans avant la majorité** (article 9, 1°) ; **kafala** de plus de **cinq ans** d'un enfant né hors du Maroc de parents inconnus (article 9, 2°).
- **Mariage** : seulement l'**épouse étrangère** d'un Marocain, après **cinq ans** de résidence du ménage au Maroc ; le ministre a **un an** pour statuer, son silence vaut opposition (article 10).
- **Naturalisation** (article 11) : 5 ans de résidence, majorité, santé, bonne conduite, langue arabe et/ou amazighe, ressources ; dérogations (article 12) ; par décret ou dahir (article 13) ; retrait dans un an, sans délai en cas de fraude (article 14). C'est une **faveur**.
- **Réintégration** : pour l'ancien Marocain **d'origine** (article 15).
- **Effets** : droits immédiats (article 16) ; incapacités de **cinq ans** du naturalisé (article 17) ; effet collectif sur les enfants mineurs (article 18).
`,
    exercices: md`
### Exercice 2 — Calculs de délais

1) Sara, née le 10 mars 2008 à Tanger de parents étrangers eux-mêmes nés au Maroc, veut acquérir la nationalité par déclaration. Pendant quelle période doit-elle agir ? 2) Une Brésilienne mariée à un Marocain dépose sa déclaration le 2 février 2026 ; le ministre ne répond pas. Quelle est sa situation au 3 février 2027 ? 3) Un naturalisé par décret publié le 1er juillet 2026 peut-il être élu conseiller communal en 2029 ?

<details><summary>Voir le corrigé</summary>

1) Elle sera majeure le 10 mars 2026 (18 ans) : elle doit déclarer **dans les deux ans précédant sa majorité**, soit entre le 10 mars 2024 et le 10 mars 2026 (article 9, 1°), sous réserve d'une résidence habituelle et régulière au Maroc. 2) Le ministre disposait d'**un an** : au 3 février 2027, son **silence vaut opposition** (article 10) ; la déclaration est rejetée. 3) Non : pendant **cinq ans** à compter de la naturalisation, soit jusqu'au 1er juillet 2031, il ne peut exercer un mandat électif réservé aux Marocains, sauf s'il en est relevé (article 17).

</details>

### Exercice 3 — L'enfant de la kafala

M. et Mme Alaoui, marocains, assurent depuis 2019 la kafala de Youssef, né en Espagne de parents inconnus. Peuvent-ils lui faire acquérir la nationalité marocaine en 2026 ? Et si Youssef était né à Casablanca de parents inconnus ?

<details><summary>Voir le corrigé</summary>

Né **hors du Maroc** de parents inconnus et pris en kafala depuis **plus de cinq ans** (2019-2026), Youssef peut acquérir la nationalité par **déclaration** des kafils (article 9, 2°), sauf opposition du ministre ; à défaut, il pourra le faire lui-même dans les deux ans précédant sa majorité. S'il était **né au Maroc de parents inconnus**, il serait **marocain d'origine** (article 7), sans déclaration.

</details>
`,
    qcm: [
      { q: "Depuis la loi 62-06, est marocain d'origine l'enfant né :", choix: ["D'un père marocain seulement", "D'un père marocain ou d'une mère marocaine", "Au Maroc, quels que soient ses parents", "D'une mère marocaine et d'un père inconnu seulement"], bonne: 1, explication: "Article 6 du Code de la nationalité." },
      { q: "Pour produire effet sur la nationalité, la filiation doit être établie :", choix: ["Avant la naissance", "Pendant la minorité de l'enfant", "Avant 25 ans", "À tout moment"], bonne: 1, explication: "Article 8 du Code de la nationalité." },
      { q: "L'enfant né au Maroc de parents inconnus est :", choix: ["Apatride", "Marocain d'origine", "Marocain par naturalisation", "Étranger jusqu'à sa majorité"], bonne: 1, explication: "Article 7 du Code de la nationalité." },
      { q: "L'acquisition par mariage (article 10) est ouverte :", choix: ["Au mari étranger d'une Marocaine", "À l'épouse étrangère d'un Marocain", "Aux deux époux", "À aucun des deux"], bonne: 1, explication: "Le texte ne vise que la femme étrangère d'un Marocain." },
      { q: "La durée de résidence exigée du ménage pour l'acquisition par mariage est de :", choix: ["Deux ans", "Trois ans", "Cinq ans", "Dix ans"], bonne: 2, explication: "Article 10 : cinq ans au moins de résidence habituelle et régulière." },
      { q: "Le silence du ministre de la Justice pendant un an sur une déclaration de mariage vaut :", choix: ["Acceptation", "Opposition", "Sursis à statuer", "Renvoi au tribunal"], bonne: 1, explication: "Article 10 du Code de la nationalité." },
      { q: "La naturalisation exige une résidence habituelle et régulière au Maroc de :", choix: ["Deux ans", "Cinq ans", "Sept ans", "Dix ans"], bonne: 1, explication: "Article 11, 1°." },
      { q: "La naturalisation est :", choix: ["Un droit dès que les conditions sont remplies", "Une faveur de l'État", "Automatique après dix ans", "Accordée par le tribunal"], bonne: 1, explication: "La demande peut être rejetée même si les conditions sont réunies (article 26)." },
      { q: "La réintégration est réservée à la personne qui a eu la nationalité marocaine :", choix: ["Par naturalisation", "Par mariage", "D'origine", "Par kafala"], bonne: 2, explication: "Article 15 du Code de la nationalité." },
      { q: "Les incapacités du naturalisé durent :", choix: ["Un an", "Trois ans", "Cinq ans", "Dix ans"], bonne: 2, explication: "Article 17, sauf relèvement par dahir ou décret." },
    ],
  },
  3: {
    titre: "Perte et preuve de la nationalité, condition des étrangers",
    description: "Perte sur décret, déchéance du Marocain par acquisition, possession d'état et certificat de nationalité, droits privés des étrangers, séjour et travail.",
    resume: md`
## L'essentiel — Perte, preuve, étrangers

- **Allégeance** : un Marocain qui acquiert une autre nationalité **reste marocain** sauf décret l'autorisant à renoncer (article 19, 1°).
- **Cas de perte (article 19)** : nationalité étrangère acquise volontairement + décret ; nationalité étrangère d'origine + décret ; femme qui acquiert la nationalité du mari + décret avant le mariage ; répudiation (article 18) ; emploi au service d'un État ou d'une armée étrangère conservé **plus de six mois** après injonction.
- **Effets** : à la date du décret, du mariage ou de la déclaration (article 20) ; extension aux enfants mineurs (article 21).
- **Déchéance (articles 22 à 24)** : sanction réservée au **Marocain par acquisition** ; condamnations graves (atteinte au Roi, sûreté de l'État, terrorisme, crime puni de plus de cinq ans), soustraction aux obligations militaires, actes au profit d'un État étranger ; fait dans les **10 ans** de l'acquisition, déchéance dans les **5 ans** du jugement.
- **Preuve** : charge sur celui qui allègue (article 30) ; nationalité d'origine par la **possession d'état** (article 31) ; acquisition par le dahir ou décret (article 32) ; **certificat de nationalité** (article 33).
- **Contentieux** : tribunaux de première instance (article 36) ; contestation d'une déclaration pendant **cinq ans** (article 28).
- **Étrangers** : mêmes droits privés que les nationaux (DCC, article 2) ; libertés fondamentales et vote local possible (Constitution, article 30) ; séjour (loi 02-03) ; travail : **visa** du contrat, prise d'effet à la date du visa (Code du travail, article 516).
- **Réfugiés et apatrides** : soumis au Code de la famille (article 2, 2°).
`,
    exercices: md`
### Exercice 2 — Perte ou déchéance ?

Qualifiez chaque situation et dites si la nationalité marocaine est perdue : 1) Hind, marocaine d'origine, devient canadienne en 2024 sans aucune démarche auprès des autorités marocaines. 2) Omar, marocain d'origine, est officier dans une armée étrangère ; le gouvernement lui enjoint de quitter cet emploi le 1er mars 2026 ; il est toujours en poste le 15 septembre 2026. 3) Pedro, naturalisé marocain en 2010, est condamné en 2023 pour un crime puni de dix ans de réclusion.

<details><summary>Voir le corrigé</summary>

1) **Aucune perte** : il faut un **décret** autorisant à renoncer (article 19, 1°). Hind est binationale. 2) **Perte** possible (article 19, 5°) : il a conservé l'emploi **plus de six mois** après l'injonction (le délai expirait le 1er septembre 2026), à condition que l'emploi soit contraire à l'intérêt national ; elle prend effet au décret qui la constate (article 20). 3) **Déchéance impossible** : le fait (2023) s'est produit **plus de dix ans** après l'acquisition (2010) (article 22).

</details>

### Exercice 3 — Prouver qu'on est marocain

Brahim, né en 1960 dans un douar près de Taroudant, n'a jamais eu d'acte de naissance de ses parents. On lui conteste la nationalité marocaine dans un litige successoral. Comment la prouver, et devant quel juge ?

<details><summary>Voir le corrigé</summary>

Il s'agit d'une nationalité **d'origine** : elle se prouve **par tous moyens**, notamment par la **possession d'état** (article 31) : faits publics et constants montrant que Brahim et ses parents ont vécu et été traités comme Marocains (carte nationale, service militaire, inscription sur les listes électorales, témoignages). Il peut aussi produire un **certificat de nationalité** (article 33). La contestation relève du **tribunal de première instance** (article 36), la charge de la preuve pesant sur celui qui conteste ou allègue (article 30).

</details>
`,
    qcm: [
      { q: "Un Marocain d'origine qui acquiert volontairement une nationalité étrangère :", choix: ["Perd automatiquement la nationalité marocaine", "Reste marocain sauf décret l'autorisant à renoncer", "Perd la nationalité après cinq ans", "Est déchu"], bonne: 1, explication: "Article 19, 1° du Code de la nationalité." },
      { q: "La déchéance de la nationalité peut frapper :", choix: ["Tout Marocain", "Seulement le Marocain par acquisition", "Seulement les binationaux", "Seulement les mineurs"], bonne: 1, explication: "Article 22 : jamais un Marocain d'origine." },
      { q: "Le fait justifiant la déchéance doit s'être produit dans un délai de :", choix: ["Cinq ans après l'acquisition", "Dix ans après l'acquisition", "Quinze ans après l'acquisition", "Sans délai"], bonne: 1, explication: "Article 22 du Code de la nationalité." },
      { q: "La nationalité marocaine d'origine se prouve notamment par :", choix: ["La seule carte de séjour", "La possession d'état", "Un acte notarié étranger", "Le passeport d'un autre État"], bonne: 1, explication: "Article 31 du Code de la nationalité." },
      { q: "Les contestations sur la nationalité relèvent :", choix: ["Du tribunal administratif", "Du tribunal de première instance", "De la Cour constitutionnelle", "Du ministre de l'Intérieur"], bonne: 1, explication: "Article 36 du Code de la nationalité." },
      { q: "Selon le DCC, les étrangers jouissent au Maroc :", choix: ["D'aucun droit privé", "Des mêmes droits privés que les nationaux", "Des seuls droits commerciaux", "Des droits prévus par leur visa"], bonne: 1, explication: "Article 2 du DCC, sous réserve de leur loi nationale." },
      { q: "Le contrat de travail d'un salarié étranger prend effet :", choix: ["À la signature", "À la date du visa de l'autorité chargée du travail", "À l'arrivée au Maroc", "Après la période d'essai"], bonne: 1, explication: "Article 516 du Code du travail." },
      { q: "L'entrée et le séjour des étrangers au Maroc sont régis par :", choix: ["La loi 02-03", "La loi 15-01", "La loi 39-08", "La loi 31-08"], bonne: 0, explication: "Loi 02-03 de 2003." },
      { q: "Le statut personnel d'un réfugié reconnu au Maroc relève :", choix: ["De la loi du pays qu'il a fui", "Du Code de la famille", "Du DCC", "Du droit international public"], bonne: 1, explication: "Article 2, 2° du Code de la famille, conformément à la Convention de Genève de 1951." },
      { q: "La validité d'une déclaration acceptée peut être contestée pendant :", choix: ["Un an", "Deux ans", "Cinq ans", "Dix ans"], bonne: 2, explication: "Article 28 du Code de la nationalité." },
    ],
  },
  4: {
    titre: "La théorie générale des conflits de lois",
    description: "Règle de conflit, qualification lege fori, conflit de nationalités, conflit mobile, renvoi, preuve de la loi étrangère, ordre public, fraude.",
    resume: md`
## L'essentiel — Théorie générale des conflits de lois

- **Règle de conflit** : une **catégorie** (succession), un **rattachement** (nationalité du défunt), une **loi désignée** (DCC, article 18). Les règles du DCC sont surtout **bilatérales** ; l'article 2 du Code de la famille est **unilatéral**.
- **Méthode en cinq étapes** : convention ? qualification ? rattachement ? contenu de la loi étrangère ? contrôle (ordre public, fraude, lois de police).
- **Qualification** : *lege fori*, selon les catégories du juge saisi ; la kafala est une mesure de protection, pas une adoption (Code de la famille, article 149).
- **Conflit de nationalités** : binational marocain = marocain (Code de la famille, article 2, 1°) ; plurinational étranger : le juge choisit (DCC, article 4), en pratique la nationalité **effective** ; sans nationalité connue : loi du for (DCC, article 5).
- **Conflit mobile** : régime des biens fixé au jour du mariage, changement de nationalité sans effet (DCC, articles 14 et 15).
- **Renvoi** : au premier degré (vers la loi du for) ou au second degré (vers un État tiers) ; silence du DCC ; exclu en matière de contrats.
- **Loi étrangère** : preuve par la partie qui l'invoque (certificat de coutume, textes traduits) ; à défaut, loi marocaine.
- **Ordre public international** : plus étroit que l'ordre public interne ; principes religieux du statut personnel (articles 39, 4°, 332, 149) et constitutionnels ; effet d'éviction et de substitution ; effet atténué pour les situations acquises à l'étranger.
- **Fraude à la loi** : manipulation volontaire du rattachement pour échapper à la loi normale (DCC, article 7, « sans fraude ») ; sanction : inopposabilité.
`,
    exercices: md`
### Exercice 2 — Le Franco-Italien de Tétouan

Marco, à la fois français et italien, vit à Tétouan depuis trente ans ; il a toujours vécu en Italie avant de s'installer au Maroc et ne parle pas français. Un litige sur sa capacité est porté devant le tribunal de Tétouan. Quelle loi le juge peut-il appliquer ? Que changerait le fait que Marco ait aussi la nationalité marocaine ?

<details><summary>Voir le corrigé</summary>

La capacité relève de la **loi nationale** (DCC, article 3). Marco a deux nationalités étrangères : l'**article 4 du DCC** laisse au juge le soin de déterminer le statut applicable. Le juge retiendra la nationalité **effective** : l'**italienne** (vie passée en Italie, langue). Si Marco était aussi **marocain**, le juge retiendrait la **nationalité marocaine** et appliquerait le droit marocain, comme le confirme, pour le statut personnel, l'article 2, 1° du Code de la famille.

</details>

### Exercice 3 — Ordre public et effet atténué

Deux Égyptiens, mariés en Égypte selon leur loi nationale, sont installés à Rabat. 1) Le mari, déjà marié, veut épouser une seconde femme égyptienne devant son consulat à Rabat sans l'accord de la première. 2) La seconde épouse d'un autre Égyptien, mariée au Caire, demande une pension alimentaire devant le tribunal de Rabat. Le juge marocain peut-il opposer l'ordre public ?

<details><summary>Voir le corrigé</summary>

Le mariage entre étrangers relève de leur **loi nationale** (DCC, articles 8 et 11). 1) Il s'agit de **créer** une situation au Maroc : le juge vérifiera la compatibilité avec les principes essentiels du for ; la polygamie, admise par le droit marocain sous contrôle du juge (articles 40 et suivants du Code de la famille), n'est pas en soi contraire à l'ordre public marocain, mais les garanties de la première épouse peuvent être prises en compte. 2) Il s'agit de faire produire des effets à une situation **acquise à l'étranger** : l'**effet atténué** de l'ordre public joue pleinement, la pension est due selon la loi nationale.

</details>
`,
    qcm: [
      { q: "Une règle de conflit comprend :", choix: ["Une catégorie, un critère de rattachement et une loi désignée", "Un fait, une sanction et un juge", "Une offre et une acceptation", "Un traité et une loi"], bonne: 0, explication: "Exemple : succession, nationalité du défunt, loi nationale (DCC, article 18)." },
      { q: "La qualification se fait en principe :", choix: ["Selon la loi étrangère", "Lege fori, selon les catégories du juge saisi", "Selon la volonté des parties", "Selon la Convention de New York"], bonne: 1, explication: "Le juge applique sa propre règle de conflit, donc ses propres catégories." },
      { q: "Devant le juge marocain, un binational franco-marocain est traité comme :", choix: ["Français", "Marocain", "Apatride", "Selon son domicile"], bonne: 1, explication: "La nationalité du for l'emporte ; article 2, 1° du Code de la famille." },
      { q: "Pour un plurinational étranger, l'article 4 du DCC :", choix: ["Impose la première nationalité acquise", "Laisse le juge déterminer le statut applicable", "Impose la loi marocaine", "Impose la loi du domicile"], bonne: 1, explication: "La doctrine conseille la nationalité effective." },
      { q: "Le renvoi au premier degré se produit lorsque la loi étrangère désignée renvoie :", choix: ["À la loi d'un État tiers", "À la loi du for", "Au droit international public", "À la volonté des parties"], bonne: 1, explication: "Le juge applique alors sa propre loi s'il accepte le renvoi." },
      { q: "En matière de contrats, le renvoi est :", choix: ["Obligatoire", "Exclu", "Limité au second degré", "Laissé aux arbitres"], bonne: 1, explication: "Les parties choisissent une loi interne (DCC, article 13)." },
      { q: "Lorsque le contenu de la loi étrangère ne peut être établi, le juge applique :", choix: ["La loi du domicile", "La loi marocaine à titre subsidiaire", "Le droit français", "Rien, il rejette la demande"], bonne: 1, explication: "Solution subsidiaire de la loi du for." },
      { q: "L'ordre public international est, par rapport à l'ordre public interne :", choix: ["Plus large", "Plus restreint", "Identique", "Sans rapport"], bonne: 1, explication: "Seuls les principes essentiels justifient l'éviction de la loi étrangère." },
      { q: "L'effet atténué de l'ordre public signifie que le juge est plus tolérant :", choix: ["Pour créer une situation au Maroc", "Pour reconnaître une situation acquise à l'étranger", "Envers les Marocains", "Envers les sociétés"], bonne: 1, explication: "Une situation régulièrement acquise à l'étranger est mieux accueillie." },
      { q: "La fraude à la loi suppose :", choix: ["Une simple erreur sur la loi", "La modification volontaire d'un rattachement pour échapper à la loi normale", "Une loi étrangère inconnue", "Un conflit de nationalités"], bonne: 1, explication: "Sanction : la manœuvre est inopposable." },
    ],
  },
  5: {
    titre: "Le statut personnel dans les relations internationales",
    description: "Article 2 du Code de la famille, dahir de 1913, mariage des MRE (articles 14 et 15), mariage mixte, divorce, régime des biens, successions et kafala.",
    resume: md`
## L'essentiel — Statut personnel international

- **Code de la famille (article 2)** : tous les Marocains même binationaux ; réfugiés et apatrides ; relations où **une partie est marocaine** ; relations entre deux Marocains dont l'un est musulman. Règle **unilatérale** et large.
- **DCC pour les étrangers entre eux** : état et capacité (3), fond du mariage selon la loi nationale de **chacun** (8), forme (11), divorce (9), contrat de mariage (12, 14), régime sans contrat : loi nationale du **mari** au mariage, changement de nationalité sans effet (15), successions et testaments : loi nationale du **défunt** (18).
- **Mariage des MRE** : formes locales admises si consentement, capacité, wali le cas échéant, absence d'empêchement, sadaq non supprimé et **deux témoins musulmans** (article 14) ; **copie au consulat dans les trois mois** (article 15).
- **Mariage mixte** : Code de la famille ; dossier avec certificat de capacité et autorisation (article 65) ; empêchement de religion (article 39, 4°).
- **Enfants** : interdiction judiciaire de voyager avec l'enfant hors du Maroc (article 179) ; Convention de La Haye de 1980 sur l'enlèvement.
- **Biens des époux** : patrimoines séparés, accord possible dans un document distinct (article 49).
- **Successions** : pas d'héritage entre musulman et non-musulman (332) ; legs limité au **tiers** (277) ; pas de legs à un héritier sans accord des autres (280).
- **Kafala** : pas d'adoption (149) ; loi 15-01 (kafils musulmans, autorisation du juge des tutelles pour quitter le territoire) ; Convention de La Haye de 1996.
`,
    exercices: md`
### Exercice 2 — Quel texte appliquer ?

Pour chaque situation, indiquez si le juge marocain applique le Code de la famille ou le DCC, et quelle loi en résulte : 1) Divorce de deux Espagnols domiciliés à Tanger. 2) Divorce d'une Marocaine et d'un Allemand domiciliés à Agadir. 3) Succession d'un Belge décédé à Marrakech, propriétaire d'un riad. 4) Garde de l'enfant d'un couple de Marocains binationaux franco-marocains vivant à Rabat.

<details><summary>Voir le corrigé</summary>

1) **DCC, article 9** : loi nationale, donc **loi espagnole**. 2) Une partie est marocaine : **Code de la famille** (article 2, 3°). 3) **DCC, article 18** : loi nationale du défunt, la **loi belge**, même pour l'immeuble ; la transmission de la propriété sur le titre foncier suit la loi marocaine (article 17). 4) Marocains même binationaux : **Code de la famille** (article 2, 1°), sous réserve de la convention franco-marocaine de 1981.

</details>

### Exercice 3 — Le legs à l'épouse chrétienne

Karim, marocain musulman, meurt à Fès en laissant une épouse française chrétienne, Anne, deux fils et un patrimoine de 1 200 000 DH. Par testament, il lègue 500 000 DH à Anne. Quels sont les droits d'Anne ?

<details><summary>Voir le corrigé</summary>

La succession relève du **Code de la famille** (article 2). Anne, non musulmane, **n'hérite pas** de Karim (article 332). Elle n'est donc pas héritière, et le legs en sa faveur est permis, mais seulement dans la limite du **tiers** des biens (article 277), calculé sur ce qui reste après paiement des dettes et frais (article 301) : si le patrimoine net est de 1 200 000 DH, le tiers est de **400 000 DH**. Le legs est réduit à 400 000 DH, sauf accord des héritiers pour l'excédent ; les 800 000 DH restants reviennent aux deux fils.

</details>
`,
    qcm: [
      { q: "Le Code de la famille s'applique à un mariage entre une Marocaine et un Suédois :", choix: ["Non, car le mari est étranger", "Oui, car une partie est marocaine", "Seulement s'ils vivent au Maroc", "Seulement si le mari est musulman"], bonne: 1, explication: "Article 2, 3° du Code de la famille." },
      { q: "Les conditions de fond du mariage entre deux étrangers sont régies par :", choix: ["La loi marocaine", "La loi nationale de chacun des futurs époux", "La loi du lieu de célébration", "La loi du mari"], bonne: 1, explication: "Article 8 du DCC." },
      { q: "Le mariage civil d'un Marocain à l'étranger exige, selon l'article 14 :", choix: ["La présence d'un adoul", "Deux témoins musulmans", "Un jugement d'autorisation", "La présence du consul"], bonne: 1, explication: "Avec le consentement, la capacité, l'absence d'empêchement et le sadaq." },
      { q: "La copie du mariage conclu à l'étranger doit être déposée au consulat dans un délai de :", choix: ["Un mois", "Trois mois", "Six mois", "Un an"], bonne: 1, explication: "Article 15 du Code de la famille." },
      { q: "Le divorce de deux étrangers devant le juge marocain est régi par :", choix: ["Le Code de la famille", "Leur loi nationale", "La loi du lieu du mariage", "La loi choisie par le mari"], bonne: 1, explication: "Article 9 du DCC." },
      { q: "En l'absence de contrat, le régime des biens de deux époux étrangers est régi par :", choix: ["La loi du domicile actuel", "La loi nationale du mari au moment de la célébration", "La loi marocaine", "La loi de l'épouse"], bonne: 1, explication: "Article 15 du DCC ; le changement de nationalité est sans effet." },
      { q: "La succession d'un étranger qui laisse un immeuble au Maroc est régie, pour la dévolution, par :", choix: ["La loi marocaine", "La loi nationale du défunt", "La loi du domicile des héritiers", "La loi choisie par le notaire"], bonne: 1, explication: "Article 18 du DCC." },
      { q: "Entre un musulman et un non-musulman, le Code de la famille prévoit :", choix: ["Un héritage réduit de moitié", "L'absence de succession", "Un héritage normal", "Un héritage soumis à l'accord du juge"], bonne: 1, explication: "Article 332 du Code de la famille." },
      { q: "Le legs (wasiya) est limité :", choix: ["Au quart", "Au tiers", "À la moitié", "À aucun plafond"], bonne: 1, explication: "Article 277 du Code de la famille." },
      { q: "La kafala :", choix: ["Crée un lien de filiation", "Ne crée ni filiation ni droit successoral", "Est une adoption simple", "N'existe qu'entre parents"], bonne: 1, explication: "L'adoption est sans effet en droit marocain (article 149)." },
    ],
  },
  6: {
    titre: "Conflits de lois : biens, contrats et responsabilité",
    description: "Lieu de situation (article 17), loi d'autonomie (article 13), forme des actes (article 10), délits (article 16), sociétés et arbitrage international.",
    resume: md`
## L'essentiel — Biens, contrats, responsabilité

- **Biens (DCC, article 17)** : biens meubles et immeubles situés au Maroc régis par la **loi marocaine** (lex rei sitae, bilatéralisée) ; statut réel : qualification, droits réels, transmission, publicité, sûretés (loi 39-08, immatriculation foncière).
- **Meubles** : conflit mobile (réserve de propriété constituée à l'étranger) ; navires et aéronefs : loi du pavillon ou de l'immatriculation.
- **Contrats (DCC, article 13)** : loi choisie **expressément ou tacitement** ; à défaut, nature du contrat, condition des parties, situation des biens, puis **domicile commun**, **nationalité commune**, **lieu du contrat**. Capacité : loi nationale (article 3).
- **Limites** : lois de police (changes, concurrence, visa du contrat de travail, protection du consommateur), ordre public, fraude.
- **Forme (article 10)** : règle **alternative** : loi nationale, loi du for, loi marocaine ou loi locale ; réserves : mariage (articles 11 et 14) et immeubles (loi 39-08, article 4).
- **Délits (article 16)** : loi du **lieu du délit** ; délit complexe : fait générateur ou dommage, liens les plus étroits.
- **Sociétés (articles 6 et 7)** : assimilées aux personnes physiques ; nationalité selon le **siège social établi sans fraude**.
- **Arbitrage international (loi 95-17)** : intérêts du commerce international **et** une partie à l'étranger (article 72) ; procédure fixée par la convention ou le tribunal (74) ; **règles de droit** choisies ou appropriées, contrat et usages (75) ; amiable composition sur pouvoir exprès (76).
`,
    exercices: md`
### Exercice 2 — La forme du testament et de la vente

1) Un Allemand résidant à Essaouira rédige un testament olographe (écrit de sa main) conforme au droit allemand. Le testament est-il valable en la forme au Maroc ? 2) Le même Allemand vend son riad à un Suisse par un simple acte sous seing privé signé à Genève. La vente peut-elle être inscrite sur le titre foncier ?

<details><summary>Voir le corrigé</summary>

1) **Oui** : l'article 10 du DCC admet la forme prévue par la **loi nationale** des parties ; la validité intrinsèque et les effets du testament relèvent de la loi nationale du défunt (article 18). 2) **Non en l'état** : l'immeuble est situé au Maroc, son statut réel relève de la loi marocaine (article 17), et l'article 4 de la loi 39-08 exige, **sous peine de nullité**, un **acte authentique** ou un acte à date certaine rédigé par un **avocat agréé près la Cour de cassation**. L'acte devra être refait dans la forme requise pour être inscrit.

</details>

### Exercice 3 — Le choix tacite de loi

Une société de Safi et une société espagnole concluent en espagnol un contrat de fourniture de poisson. Le contrat attribue compétence aux tribunaux de Madrid et vise plusieurs articles du Code civil espagnol, sans clause de loi applicable. Quelle loi régit le contrat ?

<details><summary>Voir le corrigé</summary>

L'article 13 du DCC retient la loi à laquelle les parties ont eu l'intention **expresse ou tacite** de se référer. Ici, plusieurs **indices concordants** révèlent un choix tacite : clause attribuant compétence aux tribunaux de **Madrid**, référence aux articles du **Code civil espagnol**, langue espagnole. Le juge retiendra la **loi espagnole**, sous réserve des **lois de police** marocaines (réglementation des changes, règles sanitaires à l'exportation).

</details>
`,
    qcm: [
      { q: "Un immeuble situé au Maroc appartenant à un étranger est régi, pour les droits réels, par :", choix: ["La loi nationale du propriétaire", "La loi marocaine", "La loi choisie par les parties", "La loi du domicile du propriétaire"], bonne: 1, explication: "Article 17 du DCC (lex rei sitae)." },
      { q: "Selon l'article 13 du DCC, le contrat international est d'abord régi par :", choix: ["La loi du lieu de conclusion", "La loi choisie expressément ou tacitement par les parties", "La loi du vendeur", "La loi marocaine"], bonne: 1, explication: "C'est la loi d'autonomie." },
      { q: "À défaut de tout autre critère, l'article 13 retient en dernier lieu :", choix: ["La loi du domicile du demandeur", "La loi du lieu du contrat", "La loi marocaine", "La loi de la monnaie"], bonne: 1, explication: "Après le domicile commun et la nationalité commune." },
      { q: "La capacité de contracter d'un étranger relève :", choix: ["De la loi du contrat", "De sa loi nationale", "De la loi du lieu de signature", "De la loi marocaine"], bonne: 1, explication: "Article 3 du DCC." },
      { q: "La règle de forme de l'article 10 du DCC est :", choix: ["Cumulative", "Alternative", "Impérative au profit de la loi marocaine", "Applicable aux seuls contrats commerciaux"], bonne: 1, explication: "Il suffit de respecter l'une des lois énumérées." },
      { q: "La responsabilité pour un accident causé au Maroc par un touriste étranger est régie par :", choix: ["La loi nationale du touriste", "La loi marocaine", "La loi de la victime", "La loi de l'assureur"], bonne: 1, explication: "Article 16 du DCC : loi du lieu du délit." },
      { q: "La nationalité d'une société est déterminée par :", choix: ["La nationalité de ses associés", "Le pays de son siège social établi sans fraude", "Le lieu de ses usines", "Le lieu de son immatriculation fiscale"], bonne: 1, explication: "Article 7 du DCC." },
      { q: "Un arbitrage est international au sens de la loi 95-17 si :", choix: ["Une partie est étrangère", "Il met en cause des intérêts du commerce international et une partie au moins a son domicile ou son siège à l'étranger", "L'arbitre est étranger", "La sentence est rédigée en anglais"], bonne: 1, explication: "Article 72 : conditions cumulatives." },
      { q: "À défaut de choix des parties, le tribunal arbitral international applique :", choix: ["Le droit marocain", "Les règles de droit qu'il estime appropriées", "La loi du demandeur", "L'équité"], bonne: 1, explication: "Article 75 de la loi 95-17, avec les usages du commerce international." },
      { q: "Le tribunal arbitral statue en amiable compositeur :", choix: ["Toujours", "Seulement si les parties lui ont expressément donné ce pouvoir", "Si la loi choisie est étrangère", "Jamais"], bonne: 1, explication: "Article 76 de la loi 95-17." },
    ],
  },
  7: {
    titre: "Conflits de juridictions : compétence et exequatur",
    description: "Compétence internationale (loi 58-25, art. 72 à 75), exequatur des jugements étrangers (451 à 456), divorces étrangers, apostille et sentences arbitrales.",
    resume: md`
## L'essentiel — Conflits de juridictions

- **Compétence internationale** : vérifiée avant la loi applicable ; la loi 58-25 (en vigueur depuis le 24 août 2026) l'organise pour la première fois (articles 72 à 75).
- **Compétence générale** : défendeur **marocain**, même sans domicile au Maroc (72) ; défendeur étranger **domicilié ou résidant** au Maroc (73) ; jamais pour un **immeuble situé à l'étranger**.
- **Compétences spéciales (74)** contre un défendeur étranger sans domicile au Maroc : biens ou obligations au Maroc ; délit dont le fait ou le dommage est au Maroc ; propriété intellectuelle ; procédure collective ; pluralité de défendeurs ; aliments ; filiation et tutelle ; statut personnel (demandeur marocain) ; dissolution du mariage (mariage conclu au Maroc, époux marocain, abandon ou expulsion) ; demandes connexes et mesures provisoires.
- **Accord du défendeur (75)** : exprès ou tacite ; défendeur défaillant : incompétence d'office.
- **Exequatur (451 à 456)** : pas d'exécution sans formule exécutoire ; pas de révision au fond ; conditions de l'article 453 : pas de compétence exclusive marocaine, pas de fraude, défense respectée, décision définitive, pas de jugement marocain inconciliable, ordre public, conventions ; actes publics (455) ; réciprocité et conventions (456).
- **Divorces étrangers (Code de la famille, article 128)** : juridiction compétente et motifs compatibles avec le Code de la famille.
- **Apostille** : Convention de La Haye de 1961, en vigueur au Maroc depuis le 14 août 2016.
- **Sentences arbitrales (loi 95-17)** : exequatur du président du tribunal de commerce (77) ; original et traduction arabe (78) ; appel dans cinq cas (80), en **15 jours** devant la cour d'appel de commerce (81) ; recours en annulation des sentences rendues au Maroc (82).
`,
    exercices: md`
### Exercice 2 — Le tribunal marocain est-il compétent ?

Pour chaque action, dites si les tribunaux marocains sont compétents et sur quel article de la loi 58-25 : 1) Une banque de Casablanca assigne un Marocain vivant à Dubaï en remboursement d'un prêt. 2) Un Marocain assigne un Italien domicilié à Milan en partage d'une maison située à Naples. 3) Une Marocaine de Kénitra demande une pension alimentaire contre son ex-mari tunisien domicilié à Tunis. 4) Un fournisseur turc assigne à Rabat un acheteur égyptien domicilié au Caire, qui ne comparaît pas ; aucun lien avec le Maroc.

<details><summary>Voir le corrigé</summary>

1) **Compétents** : défendeur **marocain** (article 72). 2) **Incompétents** : l'action porte sur un **immeuble situé à l'étranger**, exclu dans tous les cas. 3) **Compétents** : pension alimentaire dont la créancière **réside au Maroc** (article 74, 6°). 4) **Incompétents** : aucun chef de compétence, et le défendeur **défaillant** n'a pas accepté la compétence ; le tribunal se déclare incompétent d'office (article 75).

</details>

### Exercice 3 — La sentence de Paris

Une société de Meknès a perdu un arbitrage à Paris contre une société française. La sentence la condamne à payer 2 millions de dirhams. 1) Devant quel juge la société française demande-t-elle l'exequatur ? 2) Quelles pièces produit-elle ? 3) La société de Meknès conteste l'ordonnance d'exequatur, notifiée le 4 mai : jusqu'à quand peut-elle agir, et pour quels motifs ?

<details><summary>Voir le corrigé</summary>

1) Le siège de l'arbitrage est à l'étranger : la demande va au **président du tribunal de commerce du lieu d'exécution** (Meknès), après convocation des parties (article 77 de la loi 95-17), dans le cadre de la Convention de New York. 2) L'**original** de la sentence et de la convention d'arbitrage, ou des **copies certifiées conformes**, avec leur **traduction en arabe** par un traducteur agréé (article 78). 3) L'appel est porté devant la **cour d'appel de commerce** dans les **15 jours** de la notification, soit jusqu'au **19 mai** (article 81), et seulement pour les cinq motifs de l'article 80 : absence ou nullité de la convention ou expiration du délai d'arbitrage, irrégularité de la composition du tribunal, non-respect de la mission, violation des droits de la défense, contrariété à l'ordre public.

</details>
`,
    qcm: [
      { q: "Les règles écrites de compétence internationale figurent désormais :", choix: ["Dans le DCC", "Aux articles 72 à 75 de la loi 58-25", "Dans le Code de la famille", "Dans la loi 95-17"], bonne: 1, explication: "Chapitre sur la compétence judiciaire internationale du nouveau Code de procédure civile." },
      { q: "Selon l'article 72, les tribunaux marocains sont compétents contre un défendeur :", choix: ["Étranger domicilié à l'étranger", "Marocain, même sans domicile au Maroc", "Seulement résidant au Maroc", "Seulement commerçant"], bonne: 1, explication: "La nationalité marocaine du défendeur fonde la compétence générale." },
      { q: "La compétence des tribunaux marocains est exclue lorsque l'action porte sur :", choix: ["Une créance à l'étranger", "Un immeuble situé à l'étranger", "Un divorce de Marocains", "Un contrat conclu à l'étranger"], bonne: 1, explication: "Limite commune aux articles 72, 73 et 75." },
      { q: "Lorsque le défendeur ne comparaît pas et qu'aucun autre chef ne s'applique, le tribunal :", choix: ["Juge par défaut", "Se déclare incompétent d'office", "Renvoie à l'arbitrage", "Applique la loi étrangère"], bonne: 1, explication: "Article 75 in fine de la loi 58-25." },
      { q: "Le juge marocain de l'exequatur :", choix: ["Rejuge entièrement l'affaire", "Contrôle les conditions sans réviser le fond", "Peut modifier le montant de la condamnation", "Statue seulement sur les dépens"], bonne: 1, explication: "Principe ancien, déjà posé par l'article 19 du DCC." },
      { q: "N'est pas une condition de l'exequatur selon l'article 453 :", choix: ["Le respect des droits de la défense", "Le caractère définitif du jugement", "La nationalité marocaine du demandeur", "La conformité à l'ordre public"], bonne: 2, explication: "La nationalité du demandeur est indifférente." },
      { q: "Un jugement étranger de divorce est exécutoire au Maroc, selon l'article 128 du Code de la famille, s'il :", choix: ["A été rendu entre deux étrangers", "Émane d'une juridiction compétente et repose sur des motifs compatibles avec le Code", "A été rendu dans l'Union européenne", "A été traduit en français"], bonne: 1, explication: "Après exequatur." },
      { q: "L'apostille certifie :", choix: ["Le contenu de l'acte", "L'origine de l'acte public (signature, qualité, sceau)", "La traduction de l'acte", "La nationalité du signataire"], bonne: 1, explication: "Convention de La Haye du 5 octobre 1961." },
      { q: "L'exequatur d'une sentence arbitrale internationale est accordé par :", choix: ["Le premier président de la Cour de cassation", "Le président du tribunal de commerce", "Le juge de la famille", "Le ministre de la Justice"], bonne: 1, explication: "Article 77 de la loi 95-17." },
      { q: "Le délai d'appel contre l'ordonnance d'exequatur d'une sentence internationale est de :", choix: ["8 jours", "15 jours", "30 jours", "2 mois"], bonne: 1, explication: "Article 81 de la loi 95-17, devant la cour d'appel de commerce." },
    ],
  },
};

export default chapitres;
