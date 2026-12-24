// Procédure pénale (Droit S6) — compléments par chapitre : description SEO, résumé, exercices 2 à 6, QCM (loi 22-01 modifiée par la loi 03-23).
const md = String.raw;

const chapitres = {
  1: {
    titre: "La procédure pénale : sources, principes et acteurs",
    description: "Procédure pénale au Maroc : loi 22-01 modifiée par la loi 03-23, présomption d'innocence, parquet, police judiciaire, juge d'instruction, victime.",
    resume: md`
## L'essentiel — Sources, principes et acteurs

- **Procédure pénale** : règles qui vont de la constatation de l'infraction à l'exécution de la peine ; pas de peine sans procès.
- **Équilibre** : efficacité de la répression et protection des libertés.
- **Constitution** : articles 22, 23 (arrestation, silence, avocat), 24 (domicile, communications), 119, 120, 122 (erreur judiciaire), 128.
- **Loi n° 22-01** (dahir du 3 octobre 2002), modifiée par la **loi n° 03-23**, en vigueur le **8 décembre 2025**.
- **Présomption d'innocence** (article 1) : l'accusation prouve ; le doute profite à l'accusé.
- **Séparation** : poursuivre, instruire, juger, trois fonctions et trois magistrats.
- **Secret** (article 15) pour l'enquête et l'instruction ; **publicité** pour le jugement.
- **Ministère public** : exerce l'action publique ; hiérarchie, indivisibilité, liberté de parole.
- **Police judiciaire** : constate et recherche après l'infraction ; la police administrative prévient.
- **Personne poursuivie** : suspect, inculpé, prévenu ou accusé, condamné.
- **Victime** : plaignante ou partie civile ; elle demande réparation, pas une peine.
`,
    exercices: md`
### Exercice 2 — Droit pénal ou procédure pénale ?

1) L'escroquerie suppose une tromperie. 2) La garde à vue dure 48 heures au plus. 3) La tentative de crime est punie comme le crime. 4) L'appel d'un jugement correctionnel se forme en dix jours. 5) L'accusé a la parole en dernier.

<details><summary>Voir le corrigé</summary>

1) et 3) **Droit pénal** : définition d'une infraction, règle sur la responsabilité. 2), 4) et 5) **Procédure pénale** : durée d'une mesure (article 66), délai de recours (article 400), droits de la défense à l'audience (article 306).

</details>

### Exercice 3 — Le bon mot au bon moment

Donnez le nom exact de M. Chafik à chaque étape : a) il est interrogé au commissariat ; b) le juge d'instruction lui notifie les faits ; c) il comparaît pour vol simple devant le tribunal ; d) sa condamnation n'est plus susceptible de recours ; e) il est acquitté.

<details><summary>Voir le corrigé</summary>

a) **Suspect**. b) **Inculpé**. c) **Prévenu**. d) **Condamné** : la présomption d'innocence tombe avec la décision définitive. e) **Acquitté** : il ne peut plus être poursuivi pour les mêmes faits, même sous une autre qualification (article 369). De a) à c), il est présumé innocent.

</details>

### Exercice 4 — Police administrative ou judiciaire ?

1) Des agents surveillent l'entrée d'un stade de Rabat. 2) Un gendarme relève des traces de pneus après un accident mortel. 3) Un caïd fait évacuer une rue menacée par une crue. 4) Un inspecteur entend le témoin d'une agression.

<details><summary>Voir le corrigé</summary>

1) et 3) **Administrative** : prévenir un trouble. 2) et 4) **Judiciaire** : une infraction est peut-être commise ; on constate et on recherche. Dans le cas 1), si une bagarre éclate et que les agents arrêtent un auteur, la mission devient **judiciaire** et le CPP s'applique.

</details>

### Exercice 5 — Principes en danger

Quel principe est violé ? 1) Le tribunal condamne « parce que l'accusé n'a pas prouvé son innocence ». 2) Un enquêteur publie la photo d'un suspect sur un réseau social. 3) Un homme acquitté de vol est poursuivi pour recel des mêmes objets, sur les mêmes faits. 4) Une accusée qui ne parle que tamazight est jugée sans interprète.

<details><summary>Voir le corrigé</summary>

1) **Présomption d'innocence** : la preuve incombe à l'accusation. 2) **Secret de l'enquête** (article 15) et respect de la réputation. 3) **Autorité de la chose jugée** (article 369), si les faits sont bien les mêmes. 4) **Droits de la défense** et procès équitable : elle doit comprendre l'accusation et les débats.

</details>

### Exercice 6 — Cas de synthèse : la chronologie d'une affaire

Remettez dans l'ordre et indiquez l'autorité : a) la chambre criminelle rend sa décision ; b) l'OPJ place Mme Tahiri en garde à vue ; c) le juge d'instruction ordonne le renvoi ; d) la Cour de cassation rejette le pourvoi ; e) le procureur général du Roi requiert une instruction ; f) une voisine de Berkane appelle la police ; g) la chambre criminelle d'appel confirme. À quel moment Mme Tahiri perd-elle la présomption d'innocence ?

<details><summary>Voir le corrigé</summary>

**Ordre** : f) dénonciation par la voisine ; b) garde à vue par l'**OPJ** ; e) réquisitions du **procureur général du Roi**, car le renvoi devant la chambre criminelle montre qu'il s'agit d'un crime ; c) renvoi par le **juge d'instruction** ; a) jugement au premier degré par la **chambre criminelle** ; g) appel devant la **chambre criminelle d'appel** ; d) rejet par la **Cour de cassation**.

**Présomption d'innocence.** L'article 1 exige une décision ayant acquis la **force de chose jugée**. La condamnation du premier degré ne suffit pas, celle d'appel non plus tant que le pourvoi suspensif est en cours. Elle la perd au rejet du pourvoi, étape d).

</details>
`,
    qcm: [
      { q: "La procédure pénale organise :", choix: ["La réponse à l'infraction, de l'enquête à l'exécution de la peine","La définition de chaque infraction","Les contrats entre commerçants","L'élection des juges"], bonne: 0, explication: "La définition des infractions relève du droit pénal spécial." },
      { q: "Le Code de procédure pénale marocain résulte de la loi :", choix: ["N° 58-25","N° 15-95","N° 65-99","N° 22-01"], bonne: 3, explication: "Promulguée par le dahir du 3 octobre 2002 et modifiée notamment par la loi n° 03-23." },
      { q: "La loi n° 03-23 est entrée en vigueur le :", choix: ["24 août 2026","1er octobre 2003","8 décembre 2025","1er janvier 2020"], bonne: 2, explication: "Trois mois après sa publication au BO du 8 septembre 2025." },
      { q: "La présomption d'innocence prend fin :", choix: ["Au moment de l'arrestation","Avec une décision de condamnation passée en force de chose jugée","Après l'aveu","Au début de l'audience"], bonne: 1, explication: "Article 1 du CPP et article 119 de la Constitution." },
      { q: "Quand un doute sérieux subsiste sur la culpabilité :", choix: ["Il profite à l'accusé","Il profite à la partie civile","Le juge ordonne une peine réduite","L'affaire est classée par la police"], bonne: 0, explication: "C'est la conséquence de la présomption d'innocence." },
      { q: "Les trois fonctions séparées sont :", choix: ["Voter, exécuter, juger","Plaider, témoigner, expertiser","Arrêter, condamner, gracier","Poursuivre, instruire, juger"], bonne: 3, explication: "Cette séparation garantit l'impartialité." },
      { q: "L'action publique est exercée principalement par :", choix: ["La victime","Le greffier","Le ministère public","L'avocat de la défense"], bonne: 2, explication: "La victime peut la déclencher dans certains cas, mais elle ne requiert pas la peine." },
      { q: "Devant le tribunal de première instance, le parquet est représenté par :", choix: ["Le procureur général du Roi près la cour d'appel","Le procureur du Roi","Le juge d'instruction","Le wali"], bonne: 1, explication: "Article 39 du CPP." },
      { q: "La police judiciaire intervient surtout :", choix: ["Après une infraction, pour la constater et en rechercher l'auteur","Avant toute infraction, pour l'empêcher","Pour exécuter les jugements civils","Pour délivrer les passeports"], bonne: 0, explication: "La prévention relève de la police administrative." },
      { q: "Le juge d'instruction travaille :", choix: ["Seulement pour l'accusation","Seulement pour la victime","Sous les ordres de l'OPJ","À charge et à décharge"], bonne: 3, explication: "Il recherche la vérité et ne juge pas l'affaire qu'il a instruite." },
      { q: "Le secret de l'enquête est prévu par l'article :", choix: ["66 du CPP","400 du CPP","15 du CPP","750 du CPP"], bonne: 2, explication: "Il s'impose aux personnes qui concourent à l'enquête et à l'instruction." },
      { q: "Le civilement responsable peut être condamné à :", choix: ["Une peine de prison","Payer des dommages-intérêts","Une déchéance de nationalité","Une réclusion"], bonne: 1, explication: "La peine est personnelle ; seule la réparation peut peser sur lui." },
    ],
  },
  2: {
    titre: "L'action publique et l'action civile",
    description: "Action publique et action civile au Maroc : poursuite, classement, conciliation pénale, prescription de 15 ans, 4 ans et 1 an, partie civile, exercices.",
    resume: md`
## L'essentiel — Action publique et action civile

- **Action publique** : peine, au nom de la société ; **action civile** : réparation du dommage.
- **Déclenchement** (article 3) : ministère public, certaines administrations, partie lésée (citation directe, plainte avec constitution de partie civile).
- **Fonds publics** : demande du procureur général du Roi près la Cour de cassation, sauf flagrance.
- **Classement** (article 40) : révocable, notifié en 15 jours, recours hiérarchique.
- **Conciliation** (article 41-1) : délits de **2 ans** au plus et **100 000 DH** au plus, ou liste légale ; amende limitée à la moitié du maximum.
- **Prescription** (article 5) : crime **15 ans**, délit **4 ans**, contravention **1 an**.
- **Interruption** (article 6) : poursuite, instruction, jugement ; pas un simple acte de police.
- **Extinction** (article 4) : mort, prescription, grâce ou amnistie, abrogation, chose jugée, transaction légale, retrait de plainte nécessaire.
- **Partie civile** (article 7) : dommage personnel, direct, corporel, matériel ou moral.
- **Option** (articles 9 à 11) : voie pénale ou civile ; le criminel tient le civil en l'état.
`,
    exercices: md`
### Exercice 2 — Quelle action ?

1) Demande de 20 000 DH pour des soins après une agression. 2) Réquisition de deux ans de prison. 3) Poursuite des héritiers de l'auteur décédé pour obtenir réparation. 4) Citation directe délivrée par la victime d'un délit.

<details><summary>Voir le corrigé</summary>

1) **Action civile** : réparation d'un dommage corporel. 2) **Action publique** : peine requise par le parquet. 3) **Action civile** : elle passe à la charge de la succession, alors que l'action publique est éteinte. 4) **Les deux** : la citation directe saisit le tribunal de l'action civile et met en mouvement l'action publique.

</details>

### Exercice 3 — Calculer la prescription

Donnez la date d'expiration, sans acte interruptif : 1) contravention du 3 février 2026 ; 2) délit du 18 septembre 2023 ; 3) crime du 7 août 2015 ; 4) délit commis par un père contre sa fille le 1er mars 2020, alors qu'elle est née le 14 avril 2008.

<details><summary>Voir le corrigé</summary>

1) Un an : **3 février 2027**. 2) Quatre ans : **18 septembre 2027**. 3) Quinze ans : **7 août 2030**. 4) L'auteur est un ascendant : un nouveau délai de quatre ans commence à la majorité (article 5). La fille a 18 ans le 14 avril 2026 ; le délai va jusqu'au **14 avril 2030**.

</details>

### Exercice 4 — Conciliation ouverte ou non ?

1) Délit puni d'un an de prison et de 20 000 DH d'amende, victime d'accord. 2) Meurtre, famille indemnisée. 3) Vol simple de l'article 505 du Code pénal, puni de plus de deux ans, victime d'accord. 4) Délit sans victime puni seulement d'une amende de 40 000 DH : amende maximale que le procureur du Roi peut proposer ?

<details><summary>Voir le corrigé</summary>

1) **Oui** : la peine entre dans le seuil. 2) **Non** : c'est un crime ; l'accord ne porte que sur les intérêts civils. 3) **Oui** : l'article 505 figure dans la liste de l'article 41-1, même au-delà du seuil. 4) **Oui** : sans plaignant, le procureur du Roi peut proposer une amende ne dépassant pas la moitié du maximum : 40 000 ÷ 2 = **20 000 DH**.

</details>

### Exercice 5 — Qui peut être partie civile ?

1) Le blessé d'un accident dû à une conduite en état d'ivresse. 2) Son assureur, qui a payé la clinique. 3) Son fils, qui souffre de voir son père handicapé. 4) Une association de consommateurs créée il y a deux ans, dans une affaire de denrées avariées.

<details><summary>Voir le corrigé</summary>

1) **Oui** : dommage corporel, personnel et direct. 2) **Non** devant le juge pénal : son préjudice vient du contrat d'assurance ; il agit au civil. 3) **Possible** : préjudice moral personnel, à prouver ; le juge apprécie le lien direct. 4) **Non** : il lui manque les quatre ans d'existence avant les faits, et il faudrait vérifier l'utilité publique et l'autorisation d'ester (article 7).

</details>

### Exercice 6 — Cas de synthèse : conseiller une victime

Mme Skalli, de Tétouan, a été blessée le 9 janvier 2025 par M. Amrani. Elle a dépensé 17 400 DH de soins et perdu 9 600 DH de revenus. En mars 2025, elle a demandé réparation au tribunal civil, qui n'a pas encore jugé. En octobre 2026, le procureur du Roi poursuit M. Amrani pour violences. 1) Que fait le juge civil ? 2) Mme Skalli peut-elle passer devant le juge pénal ? 3) Établissez sa demande avec 15 000 DH de préjudice moral. 4) M. Amrani est acquitté : conséquences ?

<details><summary>Voir le corrigé</summary>

1) Il **sursoit à statuer** jusqu'à la décision définitive sur l'action publique (article 10).

2) En principe, le choix du juge civil est irrévocable. Mais ici le **ministère public** a saisi le juge pénal **avant** tout jugement civil sur le fond : elle peut revenir devant le juge pénal (article 11).

3) 17 400 + 9 600 + 15 000 = **42 000 DH**. Elle joint factures, attestation de revenus et certificat médical, dépose un mémoire, paie la taxe forfaitaire et chiffre la demande (article 349).

4) Le tribunal pénal se déclare **incompétent** sur la demande civile (article 389). Mme Skalli peut saisir le juge civil sur un autre fondement, sans contredire ce que le juge pénal a définitivement jugé.

</details>
`,
    qcm: [
      { q: "L'action publique a pour but :", choix: ["La réparation du dommage","L'application d'une peine ou d'une mesure de sûreté","La signature d'un contrat","Le paiement de l'assurance"], bonne: 1, explication: "La réparation est l'objet de l'action civile." },
      { q: "La prescription de l'action publique pour un délit est de :", choix: ["4 ans","1 an","5 ans","15 ans"], bonne: 0, explication: "Article 5 : 15 ans pour un crime, 4 ans pour un délit, 1 an pour une contravention." },
      { q: "Interrompt la prescription :", choix: ["Une lettre de la victime à son avocat","Une simple audition par la police","Un article de presse","Une citation du procureur du Roi devant le tribunal"], bonne: 3, explication: "Article 6 : actes de poursuite, d'instruction ou de jugement." },
      { q: "Le classement par le parquet est :", choix: ["Un acquittement définitif","Un jugement susceptible d'appel","Révocable tant que la prescription n'est pas acquise","Interdit depuis 2025"], bonne: 2, explication: "Article 40 ; il n'a pas l'autorité de la chose jugée." },
      { q: "La conciliation est ouverte en règle générale aux délits punis au plus de :", choix: ["10 ans de prison","2 ans de prison et 100 000 DH d'amende","5 ans et 1 000 000 DH","1 mois et 1 000 DH"], bonne: 1, explication: "Article 41-1, qui ajoute une liste de délits." },
      { q: "Le retrait de la plainte éteint l'action publique :", choix: ["Seulement quand la plainte était une condition nécessaire","Dans tous les cas","Jamais","Uniquement pour les crimes"], bonne: 0, explication: "Article 4 du CPP." },
      { q: "La mort de l'accusé en cours de procès :", choix: ["Éteint les deux actions","Transfère la peine aux héritiers","Ne change rien","Éteint l'action publique, pas l'action civile"], bonne: 3, explication: "La peine est personnelle ; la réparation pèse sur la succession." },
      { q: "Pour être partie civile, il faut un dommage :", choix: ["Supérieur à 10 000 DH","Uniquement matériel","Personnel et directement causé par l'infraction","Constaté par un notaire"], bonne: 2, explication: "Article 7 ; le dommage peut être corporel, matériel ou moral." },
      { q: "« Le criminel tient le civil en l'état » signifie que :", choix: ["Le juge pénal attend le juge civil","Le juge civil attend la décision pénale","La victime doit renoncer","L'accusé reste en prison"], bonne: 1, explication: "Article 10 du CPP." },
      { q: "Une association peut être partie civile si elle existe, avant les faits, depuis au moins :", choix: ["4 ans","6 mois","1 an","10 ans"], bonne: 0, explication: "Article 7, avec l'utilité publique, l'autorisation d'ester et un lien avec son objet." },
      { q: "L'amnistie résulte :", choix: ["D'une décision du procureur du Roi","D'un accord avec la victime","D'un arrêté communal","D'une loi"], bonne: 3, explication: "Elle efface l'infraction ; la grâce est un acte royal qui porte sur la peine ou la poursuite." },
      { q: "Si le tribunal acquitte l'accusé, la demande de la partie civile est :", choix: ["Acceptée automatiquement","Transformée en amende","Écartée pour incompétence du juge pénal","Transmise à la police"], bonne: 2, explication: "Article 389 ; la victime garde la voie civile." },
    ],
  },
  3: {
    titre: "L'enquête de police et la garde à vue",
    description: "Garde à vue au Maroc : 48 heures plus 24 heures, six motifs, avocat dès la première heure, silence, flagrance, enquête préliminaire et perquisition.",
    resume: md`
## L'essentiel — Enquête et garde à vue

- **Point de départ** : plainte, dénonciation, constatation ; l'écrit anonyme exige une vérification et l'accord du parquet.
- **Flagrance** (article 56) : pendant ou juste après, clameur, objets ou traces, infraction dans une maison signalée par l'occupant.
- **Particulier** (article 76) : il peut arrêter l'auteur flagrant et le conduire aussitôt devant l'OPJ.
- **Enquête préliminaire** : perquisition avec **accord écrit** (article 79) ; garde à vue **autorisée** par le parquet (article 80).
- **Perquisition** (articles 59 à 63) : entre **6 h et 21 h**, occupant ou deux témoins, scellés ; sinon nullité.
- **Garde à vue** (articles 66 à 66-2) : exceptionnelle, infraction punie de prison, un des **six motifs**.
- **Durée** : **48 h + 24 h** ; sûreté de l'État 96 h × 2 ; terrorisme 96 h × 3.
- **Calcul** : à partir de l'heure d'arrestation ; transport hors ressort et soins exclus.
- **Droits** : information immédiate, silence, avocat dès la première heure (30 min), famille, médecin, interprète.
- **Contrôle** : registre papier et électronique, enregistrement audiovisuel pour les affaires graves, visites du parquet.
`,
    exercices: md`
### Exercice 2 — Flagrance ou non ?

1) Un homme est vu en train de forcer une voiture à Agadir. 2) Une victime porte plainte pour un vol commis six semaines plus tôt. 3) Vingt minutes après une agression, un suspect est trouvé avec un couteau taché. 4) La locataire d'un appartement demande à l'OPJ de constater un cambriolage découvert à son retour.

<details><summary>Voir le corrigé</summary>

1) **Oui** : pendant l'infraction. 2) **Non** : enquête préliminaire. 3) **Oui** : peu de temps après, avec un objet et des traces. 4) **Oui, par assimilation** : infraction dans une maison dont l'occupante demande la constatation (article 56).

</details>

### Exercice 3 — Calculer une garde à vue

1) Vol, arrestation lundi à 9 h, aucune interruption : fin sans et avec prolongation ? 2) Arrestation mercredi à 14 h à Nador par l'OPJ d'Al Hoceïma agissant hors de son ressort, transport de 3 h, soins de 2 h : fin de la durée initiale ? 3) Affaire de terrorisme : maximum en jours ?

<details><summary>Voir le corrigé</summary>

1) 48 h : **mercredi 9 h** ; avec 24 h : **jeudi 9 h**. 2) Le transport et les soins sont exclus : mercredi 14 h + 48 h = vendredi 14 h, + 5 h = **vendredi 19 h**. 3) 96 × 3 = 288 heures, soit 288 ÷ 24 = **12 jours**, avec deux autorisations écrites et motivées.

</details>

### Exercice 4 — Perquisitions

Régulière ou non ? 1) À 20 h 30, en flagrance, devant l'occupant ; elle se termine à 21 h 40. 2) En enquête préliminaire pour abandon de famille, avec un accord donné oralement. 3) Dans un cabinet d'avocat, par un OPJ seul. 4) À 2 h, après un appel au secours venant de la maison.

<details><summary>Voir le corrigé</summary>

1) **Régulière** : commencée à l'heure légale, elle peut se poursuivre. 2) **Irrégulière** : l'accord doit être **écrit** et exprès (article 79). 3) **Irrégulière** : un magistrat doit agir, avec le bâtonnier ou son représentant (article 59). 4) **Régulière** : l'appel venant de l'intérieur est une exception (article 62).

</details>

### Exercice 5 — Les droits de Mme Jebli

Mme Jebli, gardée à vue à Beni Mellal pour faux, demande : a) à se taire ; b) à voir un avocat alors qu'elle n'a pas d'argent ; c) à prévenir sa sœur ; d) à lire son procès-verbal ; e) à voir un médecin. L'OPJ répond que le silence prouve la culpabilité et que l'avocat viendra « après les aveux ». Répondez.

<details><summary>Voir le corrigé</summary>

a) **Droit au silence** ; il ne vaut pas aveu (article 66-2). b) **Oui** : assistance judiciaire ; l'OPJ avise le bâtonnier et le contact a lieu dès la **première heure**, sans lien avec des aveux. c) **Oui** : un proche peut être contacté et la famille est prévenue (article 67). d) **Oui** : elle relit, fait corriger et signe, ou refuse avec mention (article 24). e) **Oui** : examen médical. Les deux réponses de l'OPJ sont **contraires** à la loi. Un aveu obtenu par contrainte n'a pas de valeur (article 293).

</details>

### Exercice 6 — Cas de synthèse : la lettre anonyme

Une lettre anonyme accuse M. Benkirane, comptable à Oujda, d'avoir détourné 120 000 DH il y a huit mois. Sans prévenir le parquet, un OPJ se rend chez lui à 18 h ; son frère, en visite, laisse entrer les policiers. Ils saisissent un ordinateur, puis placent M. Benkirane en garde à vue pendant 60 heures, avec une prolongation autorisée par téléphone. Relevez les irrégularités et leurs conséquences.

<details><summary>Voir le corrigé</summary>

**Cadre.** Les faits datent de huit mois : **enquête préliminaire**.

1. **Lettre anonyme** : vérification préalable du sérieux et autorisation du parquet nécessaires (articles 21 et 40). Rien n'a été fait.
2. **Perquisition** : l'heure est légale, mais l'accord doit être **écrit** et venir de la personne chez qui on perquisitionne (article 79). Un frère de passage ne peut pas le donner. **Nullité** ; l'ordinateur est écarté.
3. **Garde à vue** : en enquête préliminaire, elle suppose l'**autorisation** du parquet dès l'origine (article 80). Elle manque.
4. **Durée** : 60 heures dépassent les 48 heures ; la prolongation exige un écrit **motivé** (article 66-2). Un appel ne suffit pas. Dépassement : 60 − 48 = **12 heures**.

**Conséquences.** La défense demande l'annulation de la visite, de la saisie et des déclarations qui en dépendent. Le parquet peut reprendre l'enquête avec des preuves indépendantes, par exemple l'audit de l'entreprise, car l'action publique n'est pas prescrite.

</details>
`,
    qcm: [
      { q: "La durée initiale de la garde à vue de droit commun est de :", choix: ["24 heures","72 heures","48 heures","96 heures"], bonne: 2, explication: "Article 66 ; une prolongation de 24 heures est possible." },
      { q: "La prolongation de la garde à vue exige :", choix: ["L'accord de la victime","Une autorisation écrite et motivée du parquet","Un simple appel téléphonique","Une décision du gouverneur"], bonne: 1, explication: "Article 66-2 du CPP." },
      { q: "Le point de départ de la garde à vue est :", choix: ["L'heure de l'arrestation","L'arrivée au tribunal","La première signature","Le lendemain à 8 h"], bonne: 0, explication: "Article 66 ; transport hors ressort et soins sont exclus." },
      { q: "L'avocat peut être contacté :", choix: ["Après 48 heures","Après l'aveu seulement","Uniquement devant le tribunal","Dès la première heure"], bonne: 3, explication: "Article 66-2 ; l'entretien dure 30 minutes au plus." },
      { q: "Le silence du suspect :", choix: ["Prouve la culpabilité","Double la durée de la mesure","N'est pas un aveu implicite","Est une infraction"], bonne: 2, explication: "Article 66-2 du CPP et article 23 de la Constitution." },
      { q: "Ne constitue pas un cas de flagrance :", choix: ["Une agression en cours","Un vol découvert trois mois après","Un suspect poursuivi par la clameur","Un suspect trouvé peu après avec l'arme"], bonne: 1, explication: "Article 56 : l'infraction doit être actuelle ou très récente." },
      { q: "En principe, une perquisition ne peut commencer :", choix: ["Avant 6 h ni après 21 h","Avant 7 h ni après 22 h","Avant 8 h ni après 18 h","Le vendredi"], bonne: 0, explication: "Article 62 du CPP ; 7 h et 22 h sont les heures de l'exécution civile." },
      { q: "En enquête préliminaire de droit commun, la perquisition exige :", choix: ["Aucune formalité","L'accord oral du voisin","La présence du maire","L'accord écrit de l'occupant"], bonne: 3, explication: "Article 79 du CPP." },
      { q: "À défaut de l'occupant ou de son représentant, la perquisition se fait devant :", choix: ["Un seul policier","La victime seule","Deux témoins étrangers à la police","Un notaire"], bonne: 2, explication: "Article 60 du CPP." },
      { q: "Un particulier qui arrête l'auteur d'un délit flagrant puni de prison doit :", choix: ["L'interroger","Le conduire aussitôt devant l'OPJ le plus proche","Le garder jusqu'au lendemain","Le fouiller et saisir ses biens"], bonne: 1, explication: "Article 76 du CPP." },
      { q: "La garde à vue est décidée par :", choix: ["Un officier de police judiciaire","Un agent de sécurité privé","Le greffier","L'avocat"], bonne: 0, explication: "Article 66, sous le contrôle du parquet." },
      { q: "Pour une affaire de terrorisme, la garde à vue peut atteindre :", choix: ["72 heures","192 heures","48 heures","288 heures"], bonne: 3, explication: "96 heures, prolongées deux fois de 96 heures (article 66-2)." },
    ],
  },
  4: {
    titre: "L'instruction préparatoire et la détention préventive",
    description: "Juge d'instruction au Maroc : saisine, mandats, contrôle judiciaire, détention préventive de 1 ou 2 mois, écoutes, non-lieu, renvoi, cas corrigés.",
    resume: md`
## L'essentiel — Instruction et détention

- **Instruction** : phase écrite et secrète ; le juge cherche à charge et à décharge.
- **Ouverture** (article 83) : **facultative** pour les crimes ; pour les délits, texte spécial ou infractions de l'article 108.
- **Saisine** : réquisitoire du parquet ou plainte avec partie civile ; saisie **des faits**, jamais d'office.
- **Première comparution** (article 134) : identité, avocat, faits, droit au silence, examen médical.
- **Écoutes** (article 108) : interdites, sauf ordre écrit du juge d'instruction ou du premier président.
- **Mandats** : comparution, amener, dépôt, arrêt.
- **Contrôle judiciaire** (articles 160 et 161) : 19 obligations ; crime 2 mois × 4, délit 1 mois × 3 au plus.
- **Détention** (articles 175 à 177) : exceptionnelle, huit motifs ; délit **1 + 1 mois**, crime **2 + 2 + 2 mois**.
- **Liberté provisoire** : réponse en **5 jours**, puis chambre correctionnelle en **15 jours**.
- **Clôture** : incompétence, non-lieu, renvoi ; **appel** : parquet le lendemain, inculpé et partie civile en 3 jours.
`,
    exercices: md`
### Exercice 2 — Le bon mandat

Quel mandat choisir ? 1) L'inculpé, adresse connue, répond toujours. 2) Il ignore deux convocations. 3) Il est parti à l'étranger après l'ouverture de l'instruction. 4) Le juge, après l'avoir entendu, décide sa détention.

<details><summary>Voir le corrigé</summary>

1) **Comparution**. 2) **Amener** : la force publique le conduit devant le juge. 3) **Arrêt** : recherche et arrestation. 4) **Dépôt** : ordre adressé au directeur de la prison, appuyé par une ordonnance motivée.

</details>

### Exercice 3 — Calculer les durées

Donnez la durée maximale pendant l'instruction : 1) détention pour abus de confiance ; 2) détention pour vol qualifié de crime ; 3) contrôle judiciaire pour un délit ; 4) contrôle judiciaire pour un crime de droit commun ; 5) détention pour terrorisme.

<details><summary>Voir le corrigé</summary>

1) Délit : 1 + 1 = **2 mois**. 2) Crime : 2 + (2 × 2) = **6 mois**. 3) 1 + (1 × 2) = **3 mois**. 4) 2 + (2 × 3) = **8 mois**. 5) 2 + (5 × 2) = **12 mois**. Chaque renouvellement est motivé ; à la fin, la liberté est de droit.

</details>

### Exercice 4 — Régulier ou nul ?

1) Un OPJ enregistre des appels sur ordre verbal d'un commissaire. 2) Le juge interroge un inculpé au fond sans convoquer son avocat. 3) Le juge ordonne par écrit l'interception d'une ligne pour un trafic de stupéfiants. 4) Le juge instruit une fraude découverte par hasard, sans réquisitions.

<details><summary>Voir le corrigé</summary>

1) **Nul** : aucune autorité judiciaire compétente (article 108). 2) **Irrégulier** : l'avocat doit être convoqué et accéder au dossier, sauf renonciation expresse ou urgence (articles 135 et 139). 3) **Régulier** : ordre écrit du juge d'instruction. 4) **Irrégulier** : fait nouveau hors de sa saisine ; il fallait communiquer au parquet (article 84).

</details>

### Exercice 5 — Rédiger des obligations

Mme Rachidi, gérante d'une société de Nador, est inculpée d'un délit financier. Risques : elle possède une maison à Malaga ; deux employés sont témoins ; elle signe encore les chèques. Proposez un contrôle judiciaire adapté et proportionné.

<details><summary>Voir le corrigé</summary>

- **Fuite** : remise du passeport, fermeture des frontières, présentation hebdomadaire à la police de Nador.
- **Pression** : interdiction de contacter les deux employés.
- **Répétition** : interdiction d'émettre des chèques et de gérer la caisse pendant la mesure.
- **Réparation** : caution fixée selon ses ressources.

Ces obligations figurent à l'article 161. Un bracelet électronique serait un pas de plus, seulement si elles ne suffisent pas. Durée : un mois, renouvelable deux fois.

</details>

### Exercice 6 — Cas de synthèse : la fin de l'instruction

Un juge d'instruction de Marrakech clôture trois dossiers le jeudi 12 novembre 2026 : a) M. Zaki, aucun indice contre lui ; b) Mme Naciri, indices suffisants d'un vol simple ; c) M. Toumi, indices suffisants d'un crime. 1) Quelle ordonnance dans chaque dossier ? 2) Le parquet conteste a) : jusqu'à quand ? 3) Six mois après, une vidéo accable M. Zaki : peut-on reprendre ? 4) M. Toumi, détenu depuis cinq mois, est-il jugé coupable ?

<details><summary>Voir le corrigé</summary>

1) a) **Non-lieu** (article 216) et libération. b) **Renvoi** devant le tribunal de première instance (article 217). c) **Renvoi** devant la chambre criminelle (article 218).

2) Le parquet fait appel le **lendemain** du jour où il est avisé (article 222) : s'il l'est le jeudi, le vendredi 13 novembre 2026.

3) **Oui** : le non-lieu n'est pas un acquittement. Une **preuve nouvelle** permet la réouverture, sur réquisitions du ministère public, si l'action n'est pas prescrite.

4) **Non** : le renvoi constate des indices suffisants, pas la culpabilité. Il reste présumé innocent. Sa détention de cinq mois respecte le maximum de six mois pendant l'instruction ; la juridiction de jugement statue ensuite sur son maintien (article 299).

</details>
`,
    qcm: [
      { q: "Depuis la loi n° 03-23, l'instruction d'un crime est :", choix: ["Toujours obligatoire","Interdite","Réservée aux mineurs","Facultative"], bonne: 3, explication: "Article 83 du CPP." },
      { q: "Le juge d'instruction peut être saisi par :", choix: ["Un article de journal","Sa propre décision","Un réquisitoire du parquet ou une plainte avec partie civile","Une demande du maire"], bonne: 2, explication: "Il ne se saisit jamais d'office." },
      { q: "Le juge d'instruction est saisi :", choix: ["D'une personne seulement","Des faits","De toute la criminalité de la ville","Du montant du dommage"], bonne: 1, explication: "Un fait nouveau exige de nouvelles réquisitions (article 84)." },
      { q: "La détention préventive pour un délit dure au plus, pendant l'instruction :", choix: ["2 mois","6 mois","12 mois","15 jours"], bonne: 0, explication: "Un mois renouvelable une fois (article 176)." },
      { q: "La détention préventive pour un crime de droit commun dure au plus, pendant l'instruction :", choix: ["2 mois","12 mois","18 mois","6 mois"], bonne: 3, explication: "Deux mois renouvelables deux fois (article 177)." },
      { q: "Le bracelet électronique fait partie :", choix: ["De la garde à vue","De la citation directe","Du contrôle judiciaire","Du casier judiciaire"], bonne: 2, explication: "Article 161, dix-neuvième obligation." },
      { q: "Une écoute téléphonique ordonnée verbalement par un policier est :", choix: ["Valable si elle est utile","Nulle","Valable pour les délits","Valable avec deux témoins"], bonne: 1, explication: "Article 108 : ordre écrit d'un magistrat compétent." },
      { q: "Le mandat qui sert à conduire la personne devant le juge par la force est le mandat :", choix: ["D'amener","De comparution","De dépôt","De visite"], bonne: 0, explication: "Il permet une rétention de 24 heures au plus." },
      { q: "Le juge d'instruction répond à une demande de liberté provisoire dans les :", choix: ["15 jours","30 jours","24 heures","5 jours"], bonne: 3, explication: "Article 179 ; à défaut, la chambre correctionnelle est saisie." },
      { q: "Si aucune preuve suffisante n'existe, le juge d'instruction rend une ordonnance de :", choix: ["Renvoi","Condamnation","Non-lieu","Acquittement"], bonne: 2, explication: "Article 216 ; l'acquittement appartient à la juridiction de jugement." },
      { q: "L'appel des ordonnances du juge d'instruction est jugé par :", choix: ["Le tribunal de commerce","La chambre correctionnelle de la cour d'appel","Le juge de l'exécution","La Cour des comptes"], bonne: 1, explication: "Articles 222 à 231 du CPP." },
      { q: "L'inculpé conteste certaines ordonnances dans un délai de :", choix: ["3 jours","10 jours","30 jours","1 an"], bonne: 0, explication: "Article 223 ; le parquet doit agir au plus tard le lendemain." },
    ],
  },
  5: {
    titre: "La compétence et la preuve pénales",
    description: "Tribunal pénal compétent et preuve au Maroc : crime, délit, contravention, connexité, procès-verbal, aveu, intime conviction, nullités, exercices.",
    resume: md`
## L'essentiel — Compétence et preuve

- **Contraventions et délits** : tribunal de première instance (article 252) ; **crimes** : chambre criminelle de la cour d'appel (article 416).
- **Ordre public** : le juge vérifie sa compétence et redonne aux faits leur exacte qualification.
- **Lieu** (article 259) : infraction, résidence, arrestation.
- **Indivisibilité et connexité** (articles 255 à 257) : la juridiction de l'infraction la plus grave juge l'ensemble ; jonction obligatoire dans le premier cas, facultative dans le second.
- **Question préjudicielle** (article 258) : droit réel immobilier sérieux ; le tribunal suspend.
- **Charge** : le ministère public prouve ; le doute profite à l'accusé.
- **Liberté de la preuve** (article 286) : tous moyens, intime conviction **motivée**, débat à l'audience.
- **Procès-verbal** : délit et contravention, foi jusqu'à preuve contraire (article 290) ; crime, simple déclaration (article 291).
- **Aveu** (article 293) : librement apprécié, sans valeur s'il est forcé.
- **Coaccusé** : indices forts et concordants nécessaires.
- **Nullités** (article 324) : ensemble et avant l'interrogatoire au fond.
`,
    exercices: md`
### Exercice 2 — Quel tribunal ?

1) Contravention routière à Chefchaouen. 2) Abus de confiance à Essaouira. 3) Assassinat à Khénifra. 4) Vol criminel à Agadir et recel des objets par un tiers. 5) Blanchiment lié à un trafic.

<details><summary>Voir le corrigé</summary>

1) **Tribunal de première instance** de Chefchaouen. 2) **Tribunal de première instance** d'Essaouira : délit. 3) **Chambre criminelle** de la cour d'appel dont relève Khénifra. 4) **Chambre criminelle** de la cour d'appel d'Agadir pour le vol ; elle peut juger aussi le recel, qui est connexe. 5) Un des **tribunaux désignés** : Rabat, Casablanca, Fès ou Marrakech, selon le ressort (article 260-1).

</details>

### Exercice 3 — La force des procès-verbaux

1) Un procès-verbal régulier constate une vitesse excessive ; l'automobiliste dit seulement : « c'est faux ». 2) Un procès-verbal régulier rapporte l'aveu d'un vol simple ; l'accusé produit un billet d'avion qui prouve son absence. 3) Un procès-verbal rapporte l'aveu d'un meurtre, sans autre élément. 4) Le procès-verbal ne porte ni date ni signature.

<details><summary>Voir le corrigé</summary>

1) Il fait **foi jusqu'à preuve contraire** (article 290) : une simple négation ne suffit pas. 2) La **preuve contraire** est apportée, par tout moyen. 3) En matière de crime, **simple déclaration** (article 291) : le juge doit rechercher d'autres éléments et motiver. 4) **Aucune valeur** : la forme n'est pas respectée (article 289).

</details>

### Exercice 4 — Indivisibilité, connexité ou question préjudicielle ?

1) Trois personnes participent à la même agression. 2) Un homme vole une voiture pour commettre un cambriolage. 3) Un accusé de dégradation de clôture affirme, titre à l'appui, être propriétaire du terrain. 4) Un accusé de vol affirme que l'objet lui a été prêté.

<details><summary>Voir le corrigé</summary>

1) **Indivisibilité** (article 255) : même infraction. 2) **Connexité** (article 257) : une infraction facilite l'autre. 3) **Question préjudicielle** : droit réel immobilier ; suspension et délai pour saisir le juge (article 258). 4) **Simple moyen de défense** : le tribunal pénal le tranche lui-même.

</details>

### Exercice 5 — Rédiger la motivation

Le tribunal de Settat a trois éléments contre Mme Hachimi, accusée d'avoir volé 3 200 DH dans un bureau : un collègue l'a vue sortir ; la caméra la montre entrant avec un sac ; aucune somme n'a été retrouvée ; deux autres personnes sont entrées dans l'heure. Le jugement écrit : « Attendu qu'elle était présente, elle est coupable. » Critiquez et concluez.

<details><summary>Voir le corrigé</summary>

La **présence** ne prouve pas la **soustraction**. Le jugement doit expliquer comment les indices établissent chaque élément du vol (articles 286 et 365). Ici, le témoin et la vidéo prouvent seulement un passage ; l'argent n'est pas retrouvé et deux autres personnes ont pu agir. La motivation est **insuffisante** ; elle entraînerait la nullité (article 370).

Rédaction possible : « Attendu que les éléments discutés à l'audience établissent la présence de la prévenue, mais ni la soustraction ni son auteur ; que le doute profite à l'accusée ; **par ces motifs**, le tribunal prononce l'**acquittement**. »

</details>

### Exercice 6 — Cas de synthèse : la nullité tardive

M. Ziani est jugé à El Jadida pour détention d'objets volés, un délit. L'audience commence ; il est interrogé sur les faits. Après l'interrogatoire, son avocat soulève la nullité de la perquisition, faite à 23 h sans accord. Le dossier contient aussi le témoignage de la victime, qui a reconnu un objet vendu en ligne par M. Ziani. 1) La demande est-elle recevable ? 2) Si elle avait été faite à temps, quel aurait été l'effet ? 3) Peut-il encore être condamné ?

<details><summary>Voir le corrigé</summary>

1) **Non** : l'article 324 exige que les demandes de nullité soient présentées ensemble et **avant** l'interrogatoire au fond, sous peine de perdre ce droit. L'avocat peut encore discuter la **valeur** des objets saisis comme preuve.

2) La perquisition nocturne sans accord ni exception est **nulle** (articles 62, 63 et 79) : procès-verbal de saisie écarté, ainsi que les déclarations faites **à partir** des objets saisis.

3) **Oui**, si les autres preuves suffisent : l'annonce en ligne et la reconnaissance de l'objet sont indépendantes de la perquisition. Le tribunal vérifie aussi la connaissance de l'origine frauduleuse et motive sa décision.

</details>
`,
    qcm: [
      { q: "Les crimes sont jugés au premier degré par :", choix: ["La chambre criminelle de la cour d'appel","Le tribunal de première instance","La Cour de cassation","Le tribunal administratif"], bonne: 0, explication: "Articles 254 et 416 du CPP." },
      { q: "Les délits sont jugés au premier degré par :", choix: ["La chambre criminelle","La chambre correctionnelle","Le Conseil régional","Le tribunal de première instance"], bonne: 3, explication: "Article 252." },
      { q: "Un délit connexe à un crime peut être jugé avec lui par :", choix: ["Le tribunal de commerce","Un arbitre","La chambre criminelle","Le juge de proximité"], bonne: 2, explication: "Articles 255 à 257 ; la jonction est facultative en cas de connexité, obligatoire en cas d'indivisibilité." },
      { q: "Ne détermine pas le tribunal compétent sur le territoire :", choix: ["Le lieu de l'infraction","La nationalité de la victime","La résidence de l'accusé","Le lieu de l'arrestation"], bonne: 1, explication: "Article 259." },
      { q: "En matière de délit, le procès-verbal régulier d'un OPJ :", choix: ["Fait foi jusqu'à preuve contraire","N'a aucune valeur","Ne peut jamais être contesté","Remplace l'audience"], bonne: 0, explication: "Article 290." },
      { q: "En matière de crime, le procès-verbal de police est :", choix: ["Une preuve irréfutable","Un jugement provisoire","Un acte notarié","Une simple déclaration soumise à l'appréciation du juge"], bonne: 3, explication: "Article 291." },
      { q: "Un aveu obtenu par la violence :", choix: ["Suffit s'il est signé","Vaut pour les délits","N'a aucune valeur","Réduit la peine"], bonne: 2, explication: "Article 293, et l'auteur de la violence peut être puni." },
      { q: "La déclaration d'un coaccusé contre un autre suffit :", choix: ["Toujours","Si des indices forts et concordants la confirment","Si elle est écrite","Si le parquet l'accepte"], bonne: 1, explication: "Article 286, dans sa version de 2025." },
      { q: "L'intime conviction du juge doit être :", choix: ["Motivée dans la décision","Tenue secrète","Approuvée par la victime","Votée par le public"], bonne: 0, explication: "Articles 286 et 365 du CPP." },
      { q: "Les demandes de nullité devant le tribunal se présentent :", choix: ["À tout moment, même après le jugement","Une par audience","Uniquement par le parquet","Ensemble et avant l'interrogatoire au fond"], bonne: 3, explication: "Article 324." },
      { q: "Le juge pénal peut fonder sa décision sur une pièce :", choix: ["Reçue en privé après les débats","Refusée à la défense","Discutée à l'audience","Trouvée sur Internet par lui-même"], bonne: 2, explication: "Article 287 : débat oral et contradictoire." },
      { q: "Une question préjudicielle naît quand l'accusé invoque sérieusement :", choix: ["Son âge avancé","Un droit réel immobilier","Une dette fiscale","Un alibi"], bonne: 1, explication: "Article 258 ; le tribunal suspend et fixe un délai." },
    ],
  },
  6: {
    titre: "Le jugement des infractions",
    description: "Procès pénal au Maroc : citation, juge unique ou trois juges, débats, défaut, chambre criminelle, contumace, mineurs, peines alternatives, cas corrigés.",
    resume: md`
## L'essentiel — Le jugement

- **Audience** : publique, orale, contradictoire ; huis clos par exception ; l'accusé parle **en dernier**.
- **Avocat obligatoire** (article 316) : crimes, mineurs, certaines infirmités, relégation.
- **Citation** (articles 308 et 309) : mentions obligatoires et **8 jours** ; 2 ou 3 mois à l'étranger.
- **Tribunal** (article 374) : juge unique ; **trois juges** si un accusé est détenu.
- **Présentation immédiate** (article 385) : audience en 3 jours, délai de défense d'au moins 3 jours.
- **Délibéré** : 15 jours au plus ; jugement motivé, nullités de l'article 370.
- **Absence** : cité en personne, réputé contradictoire ; sinon, défaut.
- **Chambre criminelle** : trois magistrats, majorité ; unanimité pour la peine de mort.
- **Contumace** : accusé d'un crime en fuite ; ordre de se présenter en **15 jours**.
- **Mineurs** : 12 et 18 ans ; peine exceptionnelle après **14 ans** (crime) ou **16 ans** (délit), réduite de moitié.
- **Peines alternatives** (loi n° 43-22) : travail d'intérêt général, bracelet, restriction de droits, jour-amende.
`,
    exercices: md`
### Exercice 2 — Remettre l'audience en ordre

Classez : plaidoirie de la défense ; vérification de l'identité ; réquisitions ; interrogatoire ; demande de la partie civile ; dernière parole ; témoins ; exposé de l'accusation ; nullités.

<details><summary>Voir le corrigé</summary>

1) Identité ; 2) exposé de l'accusation ; 3) nullités, avant toute défense au fond ; 4) interrogatoire ; 5) témoins ; 6) demande de la partie civile ; 7) réquisitions ; 8) plaidoirie ; 9) **dernière parole à l'accusé** (articles 304, 306, 319 et 324).

</details>

### Exercice 3 — Qualifier le jugement

1) M. Saidi reçoit la citation en mains propres et ne vient pas, sans raison. 2) La citation de Mme Jamal est remise à sa sœur ; elle ne vient pas. 3) M. Lamine assiste aux débats et part avant le prononcé, dont la date lui a été annoncée. 4) M. Sahli, accusé d'un crime, est en fuite.

<details><summary>Voir le corrigé</summary>

1) **Réputé contradictoire** (article 314) : appel, à partir de la notification. 2) **Par défaut** : opposition possible. 3) **Contradictoire** : il a comparu et connaissait la date ; l'appel court à partir du prononcé (article 400). 4) **Contumace** : procédure des articles 443 et suivants devant la chambre criminelle.

</details>

### Exercice 4 — Mineurs

Quelle réponse pénale ? 1) Lina, 11 ans, casse une vitre. 2) Omar, 15 ans, vole un téléphone (délit). 3) Rayan, 17 ans, commet le même vol ; peine légale supposée : 1 à 5 ans. 4) Un auteur de 17 ans et 11 mois est jugé à 19 ans.

<details><summary>Voir le corrigé</summary>

1) **Irresponsable** : classement et remise à ses parents ; la victime garde son action en réparation (article 461-1). 2) **Mesures** de protection ou d'éducation seulement : moins de 16 ans pour un délit. 3) Mesures en priorité ; à titre **exceptionnel** et motivé, peine réduite de moitié : de **6 mois à 2 ans et demi**. 4) On retient l'âge **au jour des faits** (article 459) : règles des mineurs.

</details>

### Exercice 5 — Prison ou alternative ?

Le tribunal d'Agadir condamne : a) M. Badri, premier délit, à 10 mois pour vol simple ; b) M. Karimi, récidiviste, à 2 ans ; c) M. Lotfi à 6 ans de réclusion pour un crime. Qui peut bénéficier d'une peine alternative ? Proposez-en une et dites ce qui arrive en cas de violation.

<details><summary>Voir le corrigé</summary>

a) **Oui** : délit, peine inférieure à cinq ans, pas de récidive. Un **travail d'intérêt général** convient s'il est apte et si la mesure sert sa réinsertion. b) **Non** : la récidive exclut la mesure. c) **Non** : c'est un crime et la peine dépasse cinq ans. En cas de violation par M. Badri, le **juge de l'application des peines** ordonne l'exécution de la prison, ou de ce qui en reste (article 647-3).

</details>

### Exercice 6 — Cas de synthèse : la chambre criminelle

M. Outaleb est renvoyé devant la chambre criminelle d'Errachidia pour coups ayant entraîné la mort. La chambre comprend un conseiller qui avait décidé sa détention comme juge d'instruction. Pendant les débats apparaît une circonstance aggravante, la préméditation. Sans en parler aux parties, la chambre la retient et prononce la réclusion par deux voix contre une. La famille avait demandé 300 000 DH ; l'arrêt n'en dit rien. Analysez.

<details><summary>Voir le corrigé</summary>

1. **Composition** : un magistrat qui a **instruit** l'affaire ne peut pas siéger, à peine de nullité (article 417).
2. **Qualification** : la chambre peut requalifier (article 432), mais une circonstance aggravante **nouvelle** suppose d'entendre d'abord le ministère public, l'accusé et la défense. Le contradictoire est violé.
3. **Majorité** : deux voix sur trois suffisent pour une peine de réclusion ; l'unanimité n'est exigée que pour la peine de mort (article 430).
4. **Demande civile** : la chambre devait statuer dans la même décision (article 436). L'omission est une irrégularité.

**Recours** : appel dans les **dix jours** (article 440) devant la chambre criminelle d'appel, qui rejuge les faits et, après annulation, tranche le fond.

</details>
`,
    qcm: [
      { q: "La dernière parole à l'audience appartient :", choix: ["Au ministère public","À l'accusé","À la victime","Au greffier"], bonne: 1, explication: "Article 306 du CPP." },
      { q: "Si l'accusé d'un délit est détenu, le tribunal siège :", choix: ["À trois juges","À juge unique","À cinq juges","Sans ministère public"], bonne: 0, explication: "Article 374." },
      { q: "Entre la remise de la citation et l'audience, il faut au moins :", choix: ["24 heures","3 jours","30 jours","8 jours"], bonne: 3, explication: "Article 309, pour une personne résidant au Maroc." },
      { q: "L'avocat est toujours obligatoire :", choix: ["Pour une contravention","Pour une plainte","Devant la chambre criminelle","Devant le juge de proximité"], bonne: 2, explication: "Article 316." },
      { q: "L'accusé cité en personne et absent sans excuse est jugé par jugement :", choix: ["Par défaut","Réputé contradictoire","De contumace","De non-lieu"], bonne: 1, explication: "Article 314." },
      { q: "La mise en délibéré ne peut dépasser :", choix: ["15 jours","2 mois","6 mois","1 an"], bonne: 0, explication: "Article 363." },
      { q: "La peine de mort ne peut être prononcée par la chambre criminelle qu'à :", choix: ["La majorité simple","La voix prépondérante du président","La demande de la victime","L'unanimité"], bonne: 3, explication: "Article 430 du CPP." },
      { q: "La contumace concerne :", choix: ["Le témoin absent","L'avocat en retard","L'accusé d'un crime en fuite","L'auteur d'une contravention"], bonne: 2, explication: "Articles 443 et suivants." },
      { q: "La majorité pénale est fixée à :", choix: ["12 ans","18 ans","16 ans","21 ans"], bonne: 1, explication: "Article 458, appréciée au jour des faits." },
      { q: "Un mineur de 15 ans auteur d'un délit peut recevoir :", choix: ["Une mesure de protection ou d'éducation","Une peine de prison ferme","La réclusion","Une peine d'adulte"], bonne: 0, explication: "Articles 480 à 482 : la peine suppose plus de 16 ans pour un délit." },
      { q: "Une peine alternative peut remplacer une prison ferme :", choix: ["De vingt ans, pour un crime","En cas de récidive","Pour le terrorisme","De cinq ans au plus, pour un délit"], bonne: 3, explication: "Loi n° 43-22." },
      { q: "Un jugement pénal sans motifs est :", choix: ["Valable s'il est signé","Définitif","Nul","Transformé en ordonnance"], bonne: 2, explication: "Article 370." },
    ],
  },
  7: {
    titre: "Les voies de recours et l'exécution des décisions",
    description: "Appel pénal au Maroc : 10 jours, opposition, cassation, révision, contrainte par corps, prescription des peines, réhabilitation, avec cas corrigés.",
    resume: md`
## L'essentiel — Recours et exécution

- **Délais** (article 750) : francs, prolongés jusqu'au premier jour ouvrable.
- **Opposition** (articles 391 à 395) : jugement par défaut, **10 jours** de la notification ; annulée si l'opposant ne vient pas.
- **Appel** (articles 396 à 412) : **10 jours** ; 5 jours de plus pour les autres parties ; **60 jours** pour le procureur général du Roi.
- **Accusé seul appelant** : jamais d'aggravation ; **partie civile** : intérêts civils seulement.
- **Crimes** : appel devant la chambre criminelle d'appel, cinq magistrats.
- **Cassation** (articles 521 à 556) : **10 jours**, mémoire en 60 jours, dépôt de 3 000 DH, cinq moyens de droit.
- **Révision** (articles 565 à 574) : erreur de fait, quatre cas, indemnisation par l'État.
- **Libération conditionnelle** : moitié ou deux tiers de la peine.
- **Contrainte par corps** (article 638) : à partir de 8 000 DH ; elle n'éteint pas la dette.
- **Prescription des peines** : 15 ans, 4 ans, 1 an.
- **Réhabilitation** : légale ou judiciaire.
`,
    exercices: md`
### Exercice 2 — Quel recours ?

1) Condamnation par défaut pour un délit. 2) Contravention jugée contradictoirement, avec erreur de droit. 3) Arrêt d'appel qui ne répond pas à un moyen de défense. 4) Un homme condamné pour meurtre alors que la prétendue victime est retrouvée vivante. 5) Condamnation criminelle au premier degré.

<details><summary>Voir le corrigé</summary>

1) **Opposition** (article 393) ; l'appel est aussi possible. 2) **Cassation** : pas d'appel en matière de contravention (article 396). 3) **Cassation** pour défaut de motifs (article 534). 4) **Révision** (article 566). 5) **Appel** devant la chambre criminelle d'appel (article 457).

</details>

### Exercice 3 — Calculer les délais

1) Jugement contradictoire du lundi 12 octobre 2026 : dernier jour d'appel. 2) Jugement par défaut notifié le mardi 13 octobre 2026 : dernier jour d'opposition. 3) Arrêt prononcé le jeudi 3 décembre 2026, partie présente : dernier jour du pourvoi. 4) Déclaration de pourvoi du lundi 7 décembre 2026 : dernier jour du mémoire.

<details><summary>Voir le corrigé</summary>

1) 12 octobre + 11 = **vendredi 23 octobre 2026**. 2) 13 octobre + 11 = samedi 24 octobre, donc **lundi 26 octobre 2026**. 3) 3 décembre + 11 = **lundi 14 décembre 2026**. 4) 7 décembre + 61 = samedi 6 février, donc **lundi 8 février 2027**. Règle commune : jours francs et report au premier jour ouvrable (article 750).

</details>

### Exercice 4 — Aggraver ou non ?

Premier degré : un an de prison avec sursis et 30 000 DH de réparation. Que peut décider la cour si l'appel vient : a) du condamné seul ; b) du ministère public seul ; c) de la partie civile seule, qui demandait 50 000 DH ?

<details><summary>Voir le corrigé</summary>

a) Confirmer, réduire, acquitter ; ni prison ferme, ni réparation plus élevée (article 409). b) Tout sur la **peine** : prison ferme, réduction ou acquittement ; la réparation n'est pas l'objet de son appel. c) Seulement la **réparation**, entre 30 000 et **50 000 DH** ; le sursis ne change pas (article 410).

</details>

### Exercice 5 — Contrainte par corps

Quelle durée, et est-elle possible ? 1) M. Ghazi, 35 ans, doit 27 000 DH. 2) Mme Oufkir, 41 ans, mère d'un bébé de huit mois, doit 60 000 DH. 3) M. Drissi, 63 ans, doit 240 000 DH. 4) M. Taleb, 28 ans, doit 6 000 DH. 5) M. Ghazi a fait un mois : que doit-il encore ?

<details><summary>Voir le corrigé</summary>

1) **1 à 2 mois** (article 638). 2) **Pas d'exécution** maintenant : elle allaite, dans la limite de deux ans après la naissance (article 637). 3) **Impossible** : il a dépassé 60 ans. 4) **Impossible** : moins de 8 000 DH. 5) Les **27 000 DH** : la contrainte n'éteint pas l'obligation (article 635) ; le créancier garde les saisies.

</details>

### Exercice 6 — Cas de synthèse : après la condamnation

M. Safi est condamné pour vol simple à dix mois ferme, jugement par défaut du mercredi 9 septembre 2026, notifié à sa personne le lundi 28 septembre 2026. Il a déjà passé deux mois en détention préventive. 1) Dernier jour de l'opposition ? 2) Il forme opposition, puis ne se présente pas : effet ? 3) La peine devenue définitive, combien doit-il exécuter ? 4) Il s'enfuit : quand la peine est-elle prescrite ? 5) S'il l'exécute, peut-il retrouver un casier sans effet ?

<details><summary>Voir le corrigé</summary>

1) Dix jours francs : 28 septembre + 11 = **vendredi 9 octobre 2026**.

2) L'opposition est **annulée** (article 394) : la condamnation par défaut reprend effet. Il ne peut pas former une seconde opposition ; il vérifie si l'appel est encore ouvert.

3) 10 − 2 = **8 mois** : la détention préventive est déduite.

4) **Quatre ans** à partir du jour où la condamnation est définitive (article 650), sauf arrestation avant. Il ne s'agit plus de la prescription de l'action publique.

5) **Oui** : réhabilitation **légale** après le délai de l'article 688, sans nouvelle condamnation, ou réhabilitation **judiciaire** demandée au juge de l'application des peines (article 690).

</details>
`,
    qcm: [
      { q: "Le délai d'appel d'un jugement correctionnel pour l'accusé est de :", choix: ["30 jours","15 jours","10 jours","60 jours"], bonne: 2, explication: "Article 400 ; 30 jours est le délai du procès civil." },
      { q: "Si l'accusé était présent, le délai d'appel part :", choix: ["De la rédaction du jugement","Du prononcé du jugement","De la plainte","Du paiement des frais"], bonne: 1, explication: "Article 400." },
      { q: "Le procureur général du Roi peut faire appel d'un jugement correctionnel dans les :", choix: ["60 jours","5 jours","10 jours","90 jours"], bonne: 0, explication: "Article 402, à partir du prononcé." },
      { q: "L'appel du seul accusé peut conduire à :", choix: ["Une peine plus lourde","La suppression du sursis","Une nouvelle accusation","Une peine plus légère ou un acquittement"], bonne: 3, explication: "Article 409." },
      { q: "L'appel de la seule partie civile porte sur :", choix: ["La durée de la prison","La qualification du crime","La réparation","Le casier judiciaire"], bonne: 2, explication: "Article 410." },
      { q: "L'opposition est ouverte contre un jugement :", choix: ["Contradictoire","Par défaut","De la Cour de cassation","D'acquittement contradictoire"], bonne: 1, explication: "Article 393." },
      { q: "Le pourvoi en cassation pénal est formé en principe dans les :", choix: ["10 jours","30 jours","6 mois","1 an"], bonne: 0, explication: "Article 527." },
      { q: "La révision corrige :", choix: ["Une faute d'orthographe","Une peine jugée trop légère","Une erreur de citation","Une erreur de fait qui a causé une condamnation injuste"], bonne: 3, explication: "Articles 565 et 566." },
      { q: "La contrainte par corps est exclue à partir de l'âge de :", choix: ["40 ans","50 ans","60 ans","30 ans"], bonne: 2, explication: "Articles 636 et 637 ; elle est exclue aussi pour les moins de 20 ans au jour des faits." },
      { q: "Après une contrainte par corps, la dette :", choix: ["Est effacée","Reste due","Est réduite de moitié","Passe à l'État"], bonne: 1, explication: "Article 635." },
      { q: "Une peine correctionnelle de deux ans se prescrit par :", choix: ["4 ans","1 an","2 ans","15 ans"], bonne: 0, explication: "Article 650, à partir du jour où la condamnation est définitive." },
      { q: "Une condamnation avec sursis ouvre la réhabilitation légale après :", choix: ["Un mois","Dix ans","Quinze ans","Un an d'épreuve"], bonne: 3, explication: "Article 689, si le sursis n'est pas révoqué." },
    ],
  },
};

export default chapitres;
