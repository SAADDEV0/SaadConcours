// Histoire des faits et des institutions sociales (Droit S1) — compléments par chapitre : description SEO, résumé, exercices 2 et 3, QCM.
const md = String.raw;

const chapitres = {
  1: {
    titre: "Objet, méthodes et sources de l'histoire des institutions",
    description: "Institution et fait social, place de l'histoire des institutions, périodisation de l'histoire du Maroc, sources et critique, méthode du commentaire.",
    resume: md`
## L'essentiel — Objet, méthodes et sources

- **Institution** : ensemble organisé et **durable** de règles, de rôles et de pratiques, reconnu par le groupe (califat, Makhzen, jmaâ, habous, mariage).
- **Fait social** (Durkheim, 1895) : manière d'agir ou de penser extérieure à l'individu et qui s'impose à lui ; le fait social est la matière, l'institution la forme.
- Utilité pour le juriste : **expliquer** le droit positif (bay'a, terres collectives, DOC de 1913), **relativiser**, **former** à la lecture critique.
- Catégories : institutions politiques, administratives, judiciaires, financières, sociales.
- **Périodisation** du Maroc : Antiquité, islamisation et Idrissides (788), grands empires, chorfas (Saadiens, Alaouites depuis 1666), crise de 1844-1912, Protectorat 1912-1956, indépendance.
- **Longue durée** (Braudel) : les institutions locales changent plus lentement que les dynasties.
- Sources : juridiques (dahirs, actes d'adouls, nawazil, louh), narratives (chroniques, voyageurs), matérielles, orales, archives étrangères ; loi 69-99 sur les archives (2007).
- **Critique externe** (authenticité, date, auteur) et **critique interne** (information, intérêt de l'auteur) ; exemple : la thèse bled makhzen / bled siba, nuancée.
- Commentaire : présenter, problématiser, expliquer en deux parties, conclure ; toujours **partir du texte**.
`,
    exercices: md`
### Exercice 2 — Classer des sources

Classez chaque document dans sa catégorie et indiquez une précaution de lecture : 1) un acte d'adoul de 1850 constituant une boutique en habous au profit d'une mosquée de Fès ; 2) la chronique d'un historien de cour du XVIIᵉ siècle ; 3) une monnaie d'or almohade ; 4) le rapport d'un consul britannique de Tanger en 1860 ; 5) une généalogie tribale récitée par un ancien en 1990.

<details><summary>Voir le corrigé</summary>

1) Source **juridique** (acte notarié) : vérifier s'il s'agit de l'original ou d'une copie, et l'identité des témoins adouls. 2) Source **narrative** : auteur proche du pouvoir, risque d'éloge du souverain. 3) Source **matérielle** : renseigne sur la souveraineté (titulature, lieu de frappe) et l'économie, mais pas sur le fonctionnement interne de l'administration. 4) **Archive étrangère** : bien informée sur le commerce et la diplomatie, mais regard extérieur et intéressé (intérêts britanniques). 5) Source **orale** : précieuse pour les solidarités tribales, mais reconstruite au fil des générations, souvent pour légitimer des droits sur la terre.

</details>

### Exercice 3 — Sujet de dissertation : « Le droit marocain actuel est-il l'héritier de son histoire ? »

Proposez une problématique et un plan détaillé en deux parties.

<details><summary>Voir le corrigé</summary>

**Problématique** : dans quelle mesure les institutions juridiques actuelles prolongent-elles des institutions anciennes, et dans quelle mesure résultent-elles de ruptures ?

**I. Des continuités nombreuses.** A. Dans les institutions politiques : la bay'a et la commanderie des croyants (article 41 de la Constitution), le Makhzen comme appareil d'État. B. Dans les institutions sociales : habous (code de 2010), terres collectives (lois 62-17, 63-17 et 64-17 de 2019), rôle du cadi et des adouls en matière familiale.

**II. Des ruptures décisives.** A. La rupture du Protectorat : codification de 1913 (DOC, immatriculation foncière), administration centralisée, justice moderne. B. La rupture de l'indépendance : constitutions écrites, séparation des pouvoirs, droits fondamentaux, décentralisation. Conclusion : un droit **hybride**, où des institutions anciennes ont été réécrites dans des formes modernes.

</details>
`,
    qcm: [
      { q: "Une institution se caractérise d'abord par :", choix: ["Sa durée et son organisation, au-delà des personnes qui l'incarnent", "Le fait d'être écrite dans une constitution", "Son caractère religieux", "Son origine étrangère"], bonne: 0, explication: "L'institution est durable, organisée et reconnue par le groupe." },
      { q: "La définition du fait social comme manière d'agir extérieure à l'individu et qui s'impose à lui est due à :", choix: ["Ibn Khaldoun", "Émile Durkheim", "Maurice Hauriou", "Fernand Braudel"], bonne: 1, explication: "Les Règles de la méthode sociologique, 1895." },
      { q: "La touiza est :", choix: ["Un impôt sur les récoltes", "Un travail collectif organisé au profit d'un membre du groupe", "Un tribunal coutumier", "Une forme de mariage"], bonne: 1, explication: "C'est l'institution d'un fait social de solidarité." },
      { q: "La dynastie alaouite règne au Maroc depuis :", choix: ["788", "1269", "1554", "1666"], bonne: 3, explication: "Avènement de Moulay Rachid." },
      { q: "Le Mi'yar d'al-Wansharisi est :", choix: ["Une chronique de voyage", "Un recueil de nawazil (consultations juridiques)", "Un traité de commerce", "Un registre fiscal"], bonne: 1, explication: "Al-Wansharisi est mort en 1508." },
      { q: "La critique externe d'un document porte sur :", choix: ["La sincérité de l'auteur", "L'authenticité, la date et l'origine du document", "La qualité du style", "La conclusion du commentaire"], bonne: 1, explication: "La critique interne porte sur le contenu et l'intention." },
      { q: "La notion de longue durée est associée à :", choix: ["Fernand Braudel", "Montesquieu", "Al-Nasiri", "Lyautey"], bonne: 0, explication: "Les structures lentes sous l'histoire des événements." },
      { q: "La thèse d'un Maroc coupé entre bled makhzen et bled siba est aujourd'hui :", choix: ["Acceptée sans réserve", "Nuancée : la soumission était graduelle et négociée", "Une invention des chroniqueurs almohades", "Inscrite dans la Constitution"], bonne: 1, explication: "Les correspondances du Makhzen montrent des liens même avec les tribus dites dissidentes." },
      { q: "La loi relative aux archives qui crée Archives du Maroc est la loi :", choix: ["09-08", "69-99", "62-17", "43-20"], bonne: 1, explication: "Promulguée en 2007." },
      { q: "Dans un commentaire de document, l'erreur la plus sanctionnée est :", choix: ["Citer le texte", "Réciter le cours sans partir du document", "Dater le document", "Annoncer un plan"], bonne: 1, explication: "Le commentaire part toujours du texte." },
    ],
  },
  2: {
    titre: "Les institutions de l'Antiquité : cité grecque, Rome et Maurétanie",
    description: "Code de Hammurabi, démocratie athénienne, magistratures et Sénat de la République romaine, Empire, royaume de Maurétanie, Tingitane et Volubilis.",
    resume: md`
## L'essentiel — Les institutions de l'Antiquité

- **Code de Hammurabi** (Babylone, vers 1750 av. J.-C.) : loi écrite, pouvoir légitimé par les dieux, société hiérarchisée, **talion** qui mesure la peine.
- **Athènes** : Solon (vers 594 av. J.-C.) abolit l'esclavage pour dettes ; **Clisthène** (508-507) crée dix tribus territoriales et fonde la démocratie.
- Organes athéniens : **ecclésia** (vote), **boulè** des 500 tirés au sort, **héliée** (jurés), 10 **stratèges élus** ; ostracisme, misthos.
- Démocratie **restreinte** : citoyen = homme adulte né de parents athéniens (loi de 451) ; femmes, métèques, esclaves exclus.
- **République romaine** (509-27 av. J.-C.) : magistrats **annuels** et **collégiaux** (cursus honorum : questeur, édile, préteur, consul ; censeurs ; dictateur 6 mois), **Sénat**, **comices**.
- **Tribuns de la plèbe** (494 av. J.-C., intercessio) et **Loi des XII Tables** (vers 450) : la loi écrite protège les plébéiens.
- **Empire** : Auguste (27 av. J.-C.) ; édit de **Caracalla** (212) ; fin de l'Empire d'Occident en **476** ; compilation de Justinien au VIᵉ siècle.
- **Maroc antique** : comptoirs phéniciens et puniques (**Lixus**, **Mogador**) ; royaume de **Maurétanie** (Bocchus, **Juba II** en 25 av. J.-C., Ptolémée tué en 40 apr. J.-C.).
- Province de **Maurétanie Tingitane** (capitale Tingis) sous Claude ; **Volubilis**, municipe administré par ses magistrats et ses décurions.
`,
    exercices: md`
### Exercice 2 — Chronologie

Rangez dans l'ordre chronologique et datez : édit de Caracalla ; réforme de Clisthène ; avènement de Juba II ; Code de Hammurabi ; fin de l'Empire romain d'Occident ; Loi des XII Tables ; mort de Ptolémée de Maurétanie.

<details><summary>Voir le corrigé</summary>

1) Code de Hammurabi (vers 1750 av. J.-C.) ; 2) réforme de Clisthène (508-507 av. J.-C.) ; 3) Loi des XII Tables (vers 450 av. J.-C.) ; 4) avènement de Juba II (25 av. J.-C.) ; 5) mort de Ptolémée, assassiné sur l'ordre de Caligula (40 apr. J.-C.), suivie de l'annexion du royaume ; 6) édit de Caracalla (212) ; 7) fin de l'Empire d'Occident (476).

</details>

### Exercice 3 — Question de réflexion : la loi écrite protège-t-elle les faibles ?

Répondez en une quinzaine de lignes, à partir des exemples du chapitre.

<details><summary>Voir le corrigé</summary>

La loi écrite **protège** dans la mesure où elle rend la règle **connue et stable** : avec la Loi des XII Tables, les plébéiens ne dépendent plus de l'interprétation secrète des pontifes patriciens ; avec le talion, la vengeance est limitée par une mesure. Mais elle peut aussi **consacrer les inégalités** : le Code de Hammurabi fixe des peines différentes selon le rang social de la victime ; les lois d'Athènes réservent la citoyenneté à une minorité. La loi écrite est donc un **progrès de sécurité juridique**, qui ne garantit l'égalité que si son contenu est lui-même égalitaire. Cette tension traverse toute l'histoire des institutions.

</details>
`,
    qcm: [
      { q: "Le Code de Hammurabi provient de :", choix: ["Athènes", "Babylone", "Carthage", "Rome"], bonne: 1, explication: "Roi de Babylone, vers 1792-1750 av. J.-C." },
      { q: "La réforme qui fonde la démocratie athénienne en créant dix tribus territoriales est celle de :", choix: ["Solon", "Périclès", "Clisthène", "Dracon"], bonne: 2, explication: "508-507 av. J.-C." },
      { q: "À Athènes, les stratèges étaient :", choix: ["Tirés au sort", "Élus", "Héréditaires", "Nommés par le roi"], bonne: 1, explication: "Dix stratèges élus chaque année." },
      { q: "Étaient exclus de la citoyenneté athénienne :", choix: ["Les paysans", "Les femmes, les métèques et les esclaves", "Les marins", "Les artisans"], bonne: 1, explication: "La démocratie athénienne est restreinte." },
      { q: "Les magistratures de la République romaine sont :", choix: ["Viagères et individuelles", "Annuelles et collégiales", "Héréditaires", "Tirées au sort"], bonne: 1, explication: "Un an, au moins deux titulaires." },
      { q: "Les tribuns de la plèbe disposent d'un pouvoir :", choix: ["De battre monnaie", "D'opposition aux décisions des magistrats (intercessio)", "De nommer les sénateurs", "De commander l'armée"], bonne: 1, explication: "Ils protègent les plébéiens." },
      { q: "L'Empire romain commence en :", choix: ["509 av. J.-C.", "27 av. J.-C.", "212", "476"], bonne: 1, explication: "Octave reçoit le titre d'Auguste." },
      { q: "Juba II monte sur le trône de Maurétanie en :", choix: ["105 av. J.-C.", "25 av. J.-C.", "40 apr. J.-C.", "212"], bonne: 1, explication: "Placé sur le trône par Auguste." },
      { q: "La capitale de la Maurétanie Tingitane était :", choix: ["Volubilis", "Tingis (Tanger)", "Lixus", "Sala"], bonne: 1, explication: "La province porte le nom de sa capitale." },
      { q: "Volubilis était administrée à l'époque romaine par :", choix: ["Un cadi", "Ses magistrats et un conseil de décurions", "Un sultan", "Une jmaâ"], bonne: 1, explication: "C'était un municipe." },
    ],
  },
  3: {
    titre: "Les institutions de l'État musulman classique",
    description: "Califat des Rachidoun aux Abbassides, bay'a et choura, vizir et diwans, cadi et mazalim, hisba et muhtasib, bayt al-mal, zakat, kharaj et jizya.",
    resume: md`
## L'essentiel — L'État musulman classique

- **Califat** : chef de la communauté, gardien de la religion et gouvernant ; Rachidoun (632-661), **Omeyyades** (661-750, Damas, califat dynastique), **Abbassides** (750-1258, Bagdad fondée en 762).
- Omar (634-644) : titre d'**Amir al-Mouminine**, premier **diwan** (combattants et pensions).
- **Bay'a** : allégeance contractuelle, spéciale (notables) puis générale (population) ; **choura** : consultation sans procédure fixe (Al Imran, 159).
- Héritage : article **41** de la Constitution de 2011 (Roi Amir Al Mouminine).
- **Vizir** (Abbassides) : dirige l'administration, dépend de la confiance du souverain ; **diwans** tenus par les **kuttab** ; gouverneurs (wali, amir) souvent autonomes.
- **Cadi** : juge délégué du souverain, rite **malékite** au Maghreb, assisté des **adouls** ; **grand cadi** sous les Abbassides.
- **Mazalim** : justice contre les abus des agents publics ; héritage : Diwan Al Madalim (2001) puis **Institution du Médiateur** (2011, article 162).
- **Hisba** : le **muhtasib** contrôle poids, mesures, fraudes et morale publique ; au Maroc, **loi 02-82** (1982) sur les mohtassibs et oumanas.
- **Bayt al-mal** : zakat, **ouchour** (10 % ou 5 %), **kharaj** (terre), **jizya** (dhimmis), khums du butin ; **mukus** contestés par les oulémas.
`,
    exercices: md`
### Exercice 2 — Question de cours : la bay'a, contrat ou formalité ?

Répondez de façon structurée en une vingtaine de lignes.

<details><summary>Voir le corrigé</summary>

**Définition** : acte d'allégeance par lequel les représentants de la communauté reconnaissent un chef. **Une logique contractuelle** : la bay'a crée des obligations réciproques ; le chef s'engage à gouverner selon la loi religieuse et dans l'intérêt de la communauté, les sujets à l'obéissance ; elle est donnée en deux temps (spéciale, générale), ce qui suppose un consentement. **Une pratique souvent formelle** : dès les Omeyyades, la succession est dynastique et la bay'a consacre un choix déjà fait par le prédécesseur ou imposé par la force ; il n'existe pas de procédure pour retirer l'allégeance à un chef injuste. **Conclusion** : contrat dans son principe, la bay'a a surtout servi à **légitimer** un pouvoir ; elle reste au Maroc un fondement de la légitimité monarchique, à côté de la Constitution écrite.

</details>

### Exercice 3 — Vrai ou faux ? Justifiez.

1) La jizya était payée par tous les habitants. 2) Le kharaj disparaissait quand l'exploitant se convertissait. 3) Le muhtasib attendait une plainte pour agir. 4) Les mazalim jugeaient les litiges de mariage. 5) Le vizirat se développe sous les Abbassides.

<details><summary>Voir le corrigé</summary>

1) **Faux** : seulement par les **dhimmis**, en contrepartie de la protection et de l'exemption militaire. 2) **Faux** : le kharaj est attaché à la **terre** conquise et reste dû. 3) **Faux** : il agit **d'office**. 4) **Faux** : c'est la compétence du **cadi** ; les mazalim visent les abus des agents publics. 5) **Vrai** : le vizir devient le chef de l'administration sous les Abbassides.

</details>
`,
    qcm: [
      { q: "Le premier calife est :", choix: ["Omar", "Abou Bakr", "Ali", "Mu'awiya"], bonne: 1, explication: "Choisi à la Saqifa des Banou Sa'ida en 632." },
      { q: "Le titre d'Amir al-Mouminine est d'abord porté par :", choix: ["Abou Bakr", "Omar", "Othman", "Haroun al-Rachid"], bonne: 1, explication: "Omar, calife de 634 à 644." },
      { q: "Le califat devient dynastique avec :", choix: ["Les Rachidoun", "Les Omeyyades", "Les Abbassides", "Les Idrissides"], bonne: 1, explication: "Mu'awiya fait reconnaître son fils comme successeur." },
      { q: "La capitale des Abbassides est :", choix: ["Damas", "Médine", "Bagdad", "Fès"], bonne: 2, explication: "Fondée en 762." },
      { q: "Le premier diwan créé par Omar enregistrait :", choix: ["Les marchés", "Les combattants et leurs pensions", "Les mariages", "Les terres habous"], bonne: 1, explication: "Diwan al-jund." },
      { q: "La juridiction des mazalim vise :", choix: ["Les litiges successoraux", "Les abus des agents de l'État et des puissants", "Les fraudes sur les poids", "Les affaires des dhimmis"], bonne: 1, explication: "Justice d'équité exercée par le souverain ou son délégué." },
      { q: "Le muhtasib est chargé surtout :", choix: ["De lever l'armée", "Du contrôle des marchés et des poids et mesures", "De rédiger les dahirs", "De juger les crimes de sang"], bonne: 1, explication: "C'est la fonction de hisba." },
      { q: "La jizya est :", choix: ["Un impôt foncier", "Une capitation payée par les dhimmis", "La dîme sur les récoltes", "Une taxe de marché"], bonne: 1, explication: "Contrepartie de la protection et de l'exemption du service militaire." },
      { q: "L'ouchour sur une terre irriguée artificiellement est de :", choix: ["2,5 %", "5 %", "10 %", "20 %"], bonne: 1, explication: "10 % pour une terre arrosée naturellement." },
      { q: "L'héritier marocain actuel de la juridiction des mazalim est :", choix: ["La Cour des comptes", "L'Institution du Médiateur", "Le Conseil de la concurrence", "La CNDP"], bonne: 1, explication: "Créée en 2011, article 162 de la Constitution." },
    ],
  },
  4: {
    titre: "Les dynasties marocaines et la formation du Makhzen",
    description: "Des Idrissides aux Alaouites : bay'a et chérifisme, organisation du Makhzen central et local, caïds, mahalla, tribus guich, comparaison avec la féodalité.",
    resume: md`
## L'essentiel — Dynasties et Makhzen

- **Idrissides** : bay'a des Awraba à Idriss Iᵉʳ en **788** ; Idriss II développe Fès ; Al Quaraouiyine fondée en **859**.
- **Almoravides** (Marrakech vers 1070, Zallaqa 1086) : *Amir al-Muslimin*, sans califat ; **Almohades** (Marrakech prise en 1147) : premier **califat** marocain, conseils des Dix et des Cinquante.
- **Mérinides** (1269, Fès Jdid 1276) : médersas, appui sur les chorfas ; théorie de la **'asabiyya** d'Ibn Khaldoun.
- **Chérifisme** : légitimité par la descendance du Prophète ; **Saadiens** (Oued al-Makhazin, 4 août 1578, Ahmed al-Mansour) ; **Alaouites** depuis **1666**.
- **Moulay Ismaïl** (1672-1727) : Meknès, armée des **Abid al-Boukhari**, tribus **guich** (cavaliers contre terres et exemptions), kasbahs.
- **Makhzen** (de *kh-z-n*, entreposer) : sultan, hajib, grand vizir, vizir de la mer, allaf, amin al-oumana, vizir des plaintes, kuttab.
- Pouvoir **itinérant** : la **mahalla** perçoit l'impôt, reçoit les soumissions, arbitre.
- Makhzen local : **caïds** (tribus) et **pachas** (villes) nommés par dahir et **révocables**, cheikhs, moqaddems, cadis, mohtassibs.
- Ressources : zakat, ouchour, hadiyya, douanes, mukus contestés ; relation **négociée** avec les tribus.
- Comparaison : féodalité = fief **héréditaire**, pouvoir fragmenté ; Makhzen = délégation **révocable**, à nuancer pour les grands caïds du Sud.
`,
    exercices: md`
### Exercice 2 — Associer dynastie et repère

Associez : 1) Almohades ; 2) Mérinides ; 3) Saadiens ; 4) Alaouites ; 5) Idrissides — avec : a) Oued al-Makhazin ; b) bay'a des Awraba ; c) Fès Jdid ; d) premier califat marocain ; e) Abid al-Boukhari.

<details><summary>Voir le corrigé</summary>

1-d (Abd al-Moumen prend le titre de calife) ; 2-c (Fès Jdid fondée en 1276) ; 3-a (4 août 1578, Ahmed al-Mansour) ; 4-e (armée de Moulay Ismaïl) ; 5-b (788, Walili).

</details>

### Exercice 3 — Pourquoi le pouvoir du sultan était-il itinérant ?

Expliquez en une quinzaine de lignes.

<details><summary>Voir le corrigé</summary>

Le pouvoir du sultan était itinérant parce que l'autorité reposait sur des **relations personnelles** et sur la **présence physique** du souverain plutôt que sur une administration permanente implantée partout. La **mahalla** remplissait plusieurs fonctions : **fiscale** (percevoir l'impôt, recevoir les cadeaux), **politique** (recevoir les soumissions, nommer ou révoquer les caïds), **judiciaire** (arbitrer les conflits entre tribus, recevoir les plaintes) et **militaire** (réprimer les révoltes). Cette mobilité compensait la faiblesse des moyens de communication et la **négociation permanente** avec les tribus. Elle prendra fin avec le Protectorat, qui implante une administration territoriale fixe.

</details>
`,
    qcm: [
      { q: "Idriss Iᵉʳ reçoit l'allégeance de la tribu des Awraba en :", choix: ["711", "788", "859", "1062"], bonne: 1, explication: "À Walili (Volubilis)." },
      { q: "Le premier souverain marocain à prendre le titre de calife est :", choix: ["Youssef ibn Tachfine", "Abd al-Moumen", "Idriss II", "Moulay Ismaïl"], bonne: 1, explication: "Les Almoravides se disaient Amir al-Muslimin." },
      { q: "La bataille d'Oued al-Makhazin a lieu le :", choix: ["4 août 1578", "14 août 1844", "30 mars 1912", "2 mars 1956"], bonne: 0, explication: "Bataille dite des Trois Rois." },
      { q: "La dynastie alaouite commence avec :", choix: ["Moulay Ismaïl", "Moulay Rachid", "Sidi Mohammed ben Abdallah", "Moulay Slimane"], bonne: 1, explication: "En 1666." },
      { q: "Les Abid al-Boukhari sont :", choix: ["Des savants de Fès", "L'armée permanente de Moulay Ismaïl", "Des agents des douanes", "Une confrérie"], bonne: 1, explication: "Armée créée sous Moulay Ismaïl (1672-1727)." },
      { q: "Le mot Makhzen vient d'une racine qui signifie :", choix: ["Combattre", "Entreposer", "Juger", "Prier"], bonne: 1, explication: "Le magasin où l'on gardait les impôts en nature." },
      { q: "Au XIXᵉ siècle, le vizir chargé des relations avec les étrangers est :", choix: ["L'allaf", "Le wazir al-bahr", "L'amin al-oumana", "Le hajib"], bonne: 1, explication: "Le vizir de la mer." },
      { q: "Les tribus guich fournissent au sultan :", choix: ["Des secrétaires", "Des cavaliers, en échange de terres et d'exemptions", "Des cadis", "Des navires"], bonne: 1, explication: "Les terres guich sont encore un statut foncier." },
      { q: "À la différence du seigneur féodal, le caïd est en principe :", choix: ["Héréditaire", "Nommé par dahir et révocable", "Élu par la tribu", "Indépendant du sultan"], bonne: 1, explication: "Il tient son pouvoir d'une délégation." },
      { q: "La théorie de la 'asabiyya est due à :", choix: ["Al-Mawardi", "Ibn Khaldoun", "Al-Nasiri", "Ibn Toumert"], bonne: 1, explication: "Mort en 1406." },
    ],
  },
  5: {
    titre: "Les institutions sociales traditionnelles du Maroc",
    description: "Tribu et jmaâ, azref et orf, agadir et touiza, eau, terres collectives (lois 62-17 à 64-17), habous et code de 2010, zaouïas, corporations et famille.",
    resume: md`
## L'essentiel — Les institutions sociales traditionnelles

- **Tribu** (*qabila*) : ancêtre commun réel ou supposé, territoire, structure **emboîtée** (fractions, lignages, douars) ; théorie **segmentaire** (Gellner) discutée : inégalités et liens avec le Makhzen.
- **Jmaâ** : assemblée des chefs de famille ou notables (**inflas**), chef temporaire (**amghar**) ; gère pâturages, eau, corvées, amendes.
- **Azref / orf** : coutume, parfois écrite ; la **charia** (cadi) régit statut personnel, successions, contrats.
- **Al-kadd wa al-si'aya** (Souss) : droit de l'épouse sur les biens acquis par le travail commun ; inspire l'**article 49** du Code de la famille (2004).
- **Agadir** : grenier collectif fortifié, règlement écrit (**louh**) ; **touiza** : travail collectif réciproque ; tours d'eau (**nouba**), **khettaras**.
- **Terres collectives** : propriété de la communauté, jouissance des membres ; tutelle de l'Intérieur par le dahir du **27 avril 1919** ; lois **62-17** (tutelle, égalité femmes-hommes), **63-17** (délimitation), **64-17** (melkisation) en **2019**.
- **Habous** : bien immobilisé et inaliénable ; public ou de famille ; géré par un **nadir** ; **Code des Habous** de **2010**.
- **Zaouïas** : enseignement, hospitalité, refuge (horm), arbitrage ; **Dila** détruite par Moulay Rachid en **1668**.
- **Corporations** (*hanta*) : un **amine** par métier, sous le contrôle du muhtasib ; famille patriarcale, mariage par contrat devant **adouls** (sadaq, tuteur) ; **mellah** et tribunaux rabbiniques.
`,
    exercices: md`
### Exercice 2 — Le grenier pillé

Dans un village de l'Anti-Atlas, au XIXᵉ siècle, la case d'une famille de l'agadir est vidée pendant la nuit. Le règlement du grenier prévoit une amende contre le gardien en cas de négligence et une amende plus lourde contre le voleur. Qui décide de la sanction, et selon quelle règle ? Que révèle ce cas ?

<details><summary>Voir le corrigé</summary>

La sanction est décidée par la **jmaâ**, assemblée des chefs de famille, qui applique le **règlement écrit de l'agadir** (louh), expression de la **coutume** (azref). Le gardien répond de sa négligence, le voleur de son acte. Le cas révèle : 1) l'existence d'un **droit coutumier écrit** et précis ; 2) une **justice de proximité** distincte de celle du cadi ; 3) une logique de **réparation** et d'amende plutôt que de peine corporelle ; 4) l'importance de l'agadir comme institution de **sécurité collective** des biens.

</details>

### Exercice 3 — Habous public ou habous de famille ?

Qualifiez : 1) un commerçant de Fès affecte les loyers de trois boutiques à l'entretien d'une fontaine ; 2) un propriétaire de Salé affecte les revenus de sa maison à ses enfants, puis, après eux, à la mosquée du quartier ; 3) une femme de Marrakech donne un jardin dont les fruits iront aux pauvres de l'hôpital.

<details><summary>Voir le corrigé</summary>

1) **Habous public** : les revenus vont directement à une œuvre d'utilité générale. 2) **Habous de famille** : les bénéficiaires sont d'abord les descendants ; l'œuvre pieuse (la mosquée) ne recueille les revenus qu'à l'extinction de la descendance. 3) **Habous public** au profit des pauvres et d'un hôpital (*maristane*). Dans les trois cas, le bien devient **inaliénable** et il est administré par un **nadir** ; il relève aujourd'hui du Code des Habous de 2010.

</details>
`,
    qcm: [
      { q: "La jmaâ est :", choix: ["Un impôt tribal", "L'assemblée des chefs de famille ou notables", "Un grenier collectif", "Un tribunal rabbinique"], bonne: 1, explication: "Elle gère les affaires communes et règle les conflits." },
      { q: "Le mot azref désigne :", choix: ["La coutume amazighe", "Le chef de tribu", "La dîme", "Le grenier"], bonne: 0, explication: "En arabe : orf." },
      { q: "La théorie segmentaire de la tribu est associée à :", choix: ["Ernest Gellner", "Émile Durkheim", "Ibn Battouta", "Lyautey"], bonne: 0, explication: "Elle a été discutée par des chercheurs marocains." },
      { q: "La notion d'al-kadd wa al-si'aya a inspiré l'article du Code de la famille :", choix: ["4", "16", "49", "400"], bonne: 2, explication: "Gestion des biens acquis pendant le mariage." },
      { q: "Un agadir est :", choix: ["Une assemblée", "Un grenier collectif fortifié", "Une zaouïa", "Une corporation"], bonne: 1, explication: "Avec un règlement écrit appelé louh." },
      { q: "Le dahir qui place les terres collectives sous tutelle date du :", choix: ["12 août 1913", "27 avril 1919", "16 mai 1930", "2 mars 1956"], bonne: 1, explication: "Remplacé par les lois de 2019." },
      { q: "La loi qui consacre l'égalité des femmes et des hommes membres des communautés soulaliyates est la loi :", choix: ["62-17", "63-17", "64-17", "02-82"], bonne: 0, explication: "Loi sur la tutelle administrative des communautés soulaliyates." },
      { q: "Le habous de famille profite d'abord :", choix: ["Aux pauvres", "Aux descendants du constituant", "À l'État", "Au cadi"], bonne: 1, explication: "L'œuvre pieuse vient à l'extinction de la descendance." },
      { q: "L'administrateur d'un bien habous est le :", choix: ["Caïd", "Nadir", "Muhtasib", "Amghar"], bonne: 1, explication: "Sous le contrôle du cadi puis de l'administration des Habous." },
      { q: "La zaouïa de Dila a été détruite en 1668 par :", choix: ["Moulay Ismaïl", "Moulay Rachid", "Ahmed al-Mansour", "Hassan Iᵉʳ"], bonne: 1, explication: "Fondateur de la dynastie alaouite." },
    ],
  },
  6: {
    titre: "Le Maroc au XIXᵉ siècle : pressions extérieures et réformes",
    description: "Isly (1844), Tétouan et Wad-Ras (1860), traité de 1856, protection consulaire et Madrid (1880), réformes de Hassan Iᵉʳ, tertib, Algésiras (1906).",
    resume: md`
## L'essentiel — Le XIXᵉ siècle marocain

- Défaites : **Isly** (14 août 1844) face à la France ; guerre de **Tétouan** et traité de **Wad-Ras** (26 avril 1860) face à l'Espagne : lourde indemnité, emprunt, douanes engagées.
- **Traité inégal** : avantages sans contrepartie, souveraineté limitée ; modèle : traité britannique du **9 décembre 1856** (monopoles supprimés, douanes à **10 %**, juridiction consulaire, nation la plus favorisée).
- **Protection consulaire** : soustrait des Marocains à l'impôt et à la justice ; étendue par la convention **Béclard** (19 août 1863) aux censaux et associés agricoles.
- Convention de **Madrid** (3 juillet 1880) : protection **réglementée et internationalisée**, propriété des étrangers admise.
- **Hassan Iᵉʳ** (1873-1894) : armée du **nizam**, instructeurs de plusieurs pays, Makina de Fès, **rial hassani**, multiplication des caïds, mahallas au Souss et au Tafilalet.
- **Tertib** (1901, Moulay Abdelaziz) : impôt unique pour tous, y compris protégés et privilégiés ; **échec** ; emprunt de 1904 gagé sur les douanes ; révolte de Bou Hmara.
- **Entente cordiale** (8 avril 1904) ; Guillaume II à Tanger (31 mars 1905) ; **Acte d'Algésiras** (7 avril 1906) : souveraineté proclamée, mais Banque d'État, police des ports, contrôle international.
- **Bay'a conditionnelle** de Moulay Abdelhafid (Fès, 1908) : programme imposé par les oulémas ; projet de constitution de *Lisan al-Maghrib* (1908).
- Crise d'Agadir (1911), accord franco-allemand du 4 novembre 1911, **traité de Fès** (30 mars 1912).
`,
    exercices: md`
### Exercice 2 — L'engrenage

Montrez, en reliant au moins cinq faits datés, comment la faiblesse militaire a conduit à la perte de la souveraineté entre 1844 et 1912.

<details><summary>Voir le corrigé</summary>

1) **Isly** (1844) révèle le retard militaire face à la France. 2) Le traité britannique de **1856** ouvre le commerce et limite les douanes, ressource du trésor. 3) La guerre de Tétouan et le traité de **Wad-Ras** (1860) imposent une indemnité qui oblige à emprunter et à engager les douanes. 4) La **protection** (Béclard 1863, Madrid 1880) prive le Makhzen d'impôts et de justice sur une partie de ses sujets. 5) L'échec du **tertib** (1901) et l'emprunt de **1904** aggravent l'endettement. 6) L'**Acte d'Algésiras** (1906) installe un contrôle international. 7) Les occupations de 1907 et la crise de 1911 aboutissent au **traité de Fès** (1912). Chaque étape réduit les moyens du Makhzen et augmente la dépendance : c'est un **engrenage** financier et militaire.

</details>

### Exercice 3 — Pourquoi la bay'a de 1908 est-elle originale ?

Répondez en une douzaine de lignes.

<details><summary>Voir le corrigé</summary>

Traditionnellement, la bay'a reconnaît un souverain sans lui fixer de programme précis. En 1908, les oulémas de Fès subordonnent leur allégeance à Moulay Abdelhafid à des **conditions écrites** : suppression des **mukus**, libération des territoires occupés, refus des clauses d'Algésiras contraires à la souveraineté, consultation de la communauté. La bay'a devient un **contrat politique** au contenu déterminé, qui s'approche de l'idée d'un pouvoir limité. Elle coïncide avec la publication d'un **projet de constitution** (1908). Mais faute de moyens, le sultan ne peut tenir ses engagements, et le Protectorat interrompt cette évolution.

</details>
`,
    qcm: [
      { q: "La bataille d'Isly a lieu le :", choix: ["14 août 1844", "26 avril 1860", "3 juillet 1880", "7 avril 1906"], bonne: 0, explication: "Défaite face à l'armée française." },
      { q: "Le traité de Wad-Ras met fin à la guerre contre :", choix: ["La France", "L'Espagne", "La Grande-Bretagne", "L'Allemagne"], bonne: 1, explication: "26 avril 1860, après l'occupation de Tétouan." },
      { q: "Le traité britannique de 1856 limite les droits de douane à l'importation à :", choix: ["5 %", "10 %", "20 %", "25 %"], bonne: 1, explication: "De la valeur des marchandises." },
      { q: "La convention Béclard étend la protection :", choix: ["Aux caïds", "Aux censaux et associés agricoles", "Aux oulémas", "Aux chorfas"], bonne: 1, explication: "Conclue avec la France le 19 août 1863." },
      { q: "La conférence de Madrid de 1880 a :", choix: ["Supprimé la protection", "Réglementé et internationalisé la protection", "Établi le Protectorat", "Créé la Banque d'État"], bonne: 1, explication: "Convention du 3 juillet 1880." },
      { q: "Le nizam désigne :", choix: ["Un impôt", "Les unités régulières de l'armée réformée", "Un tribunal", "Une monnaie"], bonne: 1, explication: "Réforme militaire de Hassan Iᵉʳ." },
      { q: "Le tertib de 1901 devait frapper :", choix: ["Seulement les commerçants", "Tous les contribuables, y compris protégés et privilégiés", "Seulement les étrangers", "Seulement les villes"], bonne: 1, explication: "Son échec aggrave la crise financière." },
      { q: "L'Acte général d'Algésiras date du :", choix: ["8 avril 1904", "31 mars 1905", "7 avril 1906", "30 mars 1912"], bonne: 2, explication: "Il crée notamment la Banque d'État du Maroc." },
      { q: "La bay'a de Moulay Abdelhafid à Fès en 1908 est dite :", choix: ["Spéciale", "Conditionnelle", "Héréditaire", "Coutumière"], bonne: 1, explication: "Les oulémas lui fixent un programme." },
      { q: "Le Protectorat est établi par le traité de Fès du :", choix: ["4 novembre 1911", "30 mars 1912", "27 novembre 1912", "16 mai 1930"], bonne: 1, explication: "Signé par Moulay Abdelhafid." },
    ],
  },
  7: {
    titre: "Le Protectorat : institutions et transformations sociales (1912-1956)",
    description: "Traité de Fès, Résidence générale et Makhzen, zones espagnoles et Tanger, dahirs de 1913 (DOC), dahir du 16 mai 1930, mouvement national, indépendance.",
    resume: md`
## L'essentiel — Le Protectorat (1912-1956)

- **Protectorat** : le protecteur prend en charge défense, relations extérieures et réformes ; le protégé garde en principe sa souveraineté et son souverain.
- **Traité de Fès** (30 mars 1912) : réformes décidées par la France, respect de la religion et du prestige du sultan ; **Résident général** seul intermédiaire avec l'étranger, qui promulgue les dahirs.
- Zones : convention franco-espagnole du **27 novembre 1912** (nord, Tarfaya, Ifni ; **khalifa** à Tétouan) ; **Tanger** internationale (convention de Paris, 1923 ; **mendoub**).
- **Dualité** : Makhzen chérifien (sultan, grand vizir, justice, habous) / **directions** françaises ; caïds encadrés par les **contrôleurs civils** ; administration directe de fait ; fin de la mahalla.
- **Dahirs du 12 août 1913** : tribunaux français, **DOC**, **immatriculation des immeubles**, procédure civile, code de commerce.
- Justice éclatée : chraâ (cadis), tribunaux makhzen (pachas, caïds), tribunaux rabbiniques, tribunaux français.
- **Dahir du 16 mai 1930** : jmaâs judiciaires coutumières, crimes aux tribunaux français ; prière du **Latif** ; naissance du mouvement national urbain.
- Société : colonisation, **OCP** (1920), essor de **Casablanca**, bidonvilles, prolétariat, **UMT** (1955), écoles libres.
- Étapes : Anoual (1921), Plan de réformes (1934), **Manifeste du 11 janvier 1944**, discours de Tanger (1947), exil (**20 août 1953**), retour (16 novembre 1955), **indépendance** (2 mars 1956), Tanger (29 octobre 1956).
`,
    exercices: md`
### Exercice 2 — La justice en 1925

Indiquez la juridiction compétente : 1) un litige entre un commerçant français et un commerçant marocain de Casablanca sur une vente ; 2) un divorce entre deux époux musulmans de Fès ; 3) une rixe sur un souk entre deux Marocains de la Chaouia ; 4) une succession entre Marocains juifs de Meknès ; 5) la propriété d'un terrain immatriculé à Rabat.

<details><summary>Voir le corrigé</summary>

1) **Tribunal français** : un Européen est partie au litige (dahirs du 12 août 1913). 2) **Tribunal du chraâ** (cadi) : statut personnel des musulmans. 3) **Tribunal makhzen** (caïd ou pacha) : affaire pénale courante entre Marocains. 4) **Tribunal rabbinique** : statut personnel et successions des Marocains juifs. 5) **Tribunal français** : les immeubles immatriculés relèvent de la juridiction française, les immeubles non immatriculés du chraâ. Le cas montre l'**éclatement** de la justice selon la nationalité, la religion et le statut du bien.

</details>

### Exercice 3 — Pourquoi le dahir du 16 mai 1930 a-t-il eu un tel retentissement ?

Répondez en une quinzaine de lignes.

<details><summary>Voir le corrigé</summary>

Le dahir confiait la justice civile des tribus « de coutume berbère » à des **jmaâs coutumières** et la justice pénale aux **tribunaux français**, en retirant ces tribus à la juridiction du **chraâ** et du **sultan**. Il a été perçu comme une tentative de **diviser** la nation (Amazighs et Arabes) et d'éloigner une partie des Marocains de l'islam et de l'autorité religieuse du souverain. La protestation a pris une forme religieuse et collective (prière du **Latif** dans les mosquées), puis politique (campagne de presse, pétitions). Elle a soudé une génération de jeunes lettrés de Fès, Salé et Rabat, qui ont créé les premières organisations nationalistes et présenté le **Plan de réformes** de 1934. Le dahir a été modifié en 1934, mais il reste le **point de départ** du mouvement national urbain.

</details>
`,
    qcm: [
      { q: "Le traité de Fès est signé le :", choix: ["30 mars 1912", "27 novembre 1912", "12 août 1913", "16 mai 1930"], bonne: 0, explication: "Entre la France et Moulay Abdelhafid." },
      { q: "Le premier Résident général est :", choix: ["Lyautey", "Steeg", "Juin", "Guillaume"], bonne: 0, explication: "De 1912 à 1925." },
      { q: "Dans la zone espagnole, le sultan est représenté par :", choix: ["Un mendoub", "Un khalifa", "Un pacha", "Un contrôleur civil"], bonne: 1, explication: "Résidant à Tétouan." },
      { q: "À Tanger, le représentant du sultan est le :", choix: ["Khalifa", "Mendoub", "Grand vizir", "Caïd"], bonne: 1, explication: "La ville a un statut international depuis 1923." },
      { q: "Le Dahir des obligations et des contrats date du :", choix: ["30 mars 1912", "12 août 1913", "27 avril 1919", "2 mars 1956"], bonne: 1, explication: "Il est toujours en vigueur." },
      { q: "Les affaires de statut personnel des musulmans relevaient sous le Protectorat :", choix: ["Des tribunaux français", "Des tribunaux du chraâ", "Des tribunaux makhzen", "Des contrôleurs civils"], bonne: 1, explication: "Le cadi applique le droit musulman." },
      { q: "La protestation contre le dahir du 16 mai 1930 prend d'abord la forme :", choix: ["D'une grève générale", "De la prière du Latif dans les mosquées", "D'une insurrection armée", "D'un référendum"], bonne: 1, explication: "Prière réservée aux calamités." },
      { q: "Le Manifeste de l'Indépendance est présenté le :", choix: ["18 novembre 1933", "11 janvier 1944", "10 avril 1947", "20 août 1953"], bonne: 1, explication: "Par le parti de l'Istiqlal." },
      { q: "L'Office chérifien des phosphates est créé en :", choix: ["1912", "1920", "1934", "1956"], bonne: 1, explication: "Monopole de l'exploitation des phosphates." },
      { q: "La déclaration commune franco-marocaine mettant fin au traité de Fès date du :", choix: ["16 novembre 1955", "2 mars 1956", "7 avril 1956", "29 octobre 1956"], bonne: 1, explication: "Le 7 avril concerne l'Espagne, le 29 octobre Tanger." },
    ],
  },
};

export default chapitres;
