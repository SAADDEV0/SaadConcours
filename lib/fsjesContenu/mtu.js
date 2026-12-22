// Méthodologie de travail universitaire (MTU, S1) — compléments par chapitre : description SEO, résumé, exercices 2 à 6, QCM.
// Les chapitres 4, 5, 6 et 9 viennent de languessoft_cours (déplacés le 2026-12-22, 301 dans public/_redirects).
const md = String.raw;

const chapitres = {
  1: {
    titre: "L'université marocaine et la licence LMD",
    description: "Université marocaine et licence LMD : établissements, 42 modules, 180 crédits, validation, compensation, note éliminatoire et rattrapage, exercices corrigés.",
    resume: md`
## L'essentiel — L'université marocaine et la licence

- Trois missions de l'université publique : **former**, **chercher**, **servir la société** (loi n° 01-00).
- Accès **ouvert** (FSJES, lettres, sciences) ou **régulé** (ENCG, EST, FST, médecine).
- Interlocuteurs : scolarité, enseignant, chef de département, vice-doyen, bibliothèque, ONOUSC.
- **LMD** : licence en 6 semestres, master en 4 semestres, doctorat.
- Licence : **42 modules** (34 disciplinaires, 4 de langues, 4 transversaux) et **180 crédits**, soit 30 par semestre.
- MTU au S1, numérique et intelligence artificielle au S2, module au choix au S5, culture entrepreneuriale au S6.
- Module validé : note ≥ 10. Semestre validé : moyenne ≥ 10 **et** aucune note sous 5.
- Compensation annuelle entre S1-S2, S3-S4 et S5-S6, aux mêmes conditions.
- Rattrapage : on garde **la meilleure des deux notes** ; un module validé ne se repasse pas.
- DEUG à 120 crédits ; mentions à partir de 12, 14 et 16.
`,
    exercices: md`
### Exercice 2 — Accès ouvert ou accès régulé ?

Classez ces établissements : FSJES d'Agadir, ENCG de Settat, faculté des lettres de Meknès, EST de Fès, faculté de médecine d'Oujda, faculté des sciences de Rabat. Expliquez ensuite, en deux phrases, pourquoi l'autonomie est plus décisive dans la première catégorie.

<details><summary>Voir le corrigé</summary>

**Accès ouvert** : FSJES d'Agadir, faculté des lettres de Meknès, faculté des sciences de Rabat. **Accès régulé** : ENCG de Settat, EST de Fès, faculté de médecine d'Oujda.

Dans un établissement à accès ouvert, les effectifs sont importants et l'enseignant ne peut pas suivre chaque étudiant. C'est donc à l'étudiant de fixer son rythme, de relire ses cours et de demander de l'aide.

</details>

### Exercice 3 — Compter les crédits

Le S1 d'une filière comprend six modules disciplinaires et un module transversal de 3 crédits.

1. Combien de crédits se partagent les six modules disciplinaires ?
2. Sachant que chaque module disciplinaire vaut 4 ou 5 crédits, combien y en a-t-il de chaque sorte ?
3. Hiba a validé S1, S2 et S3. Combien de crédits possède-t-elle, et combien lui en manque-t-il pour demander le DEUG ?

<details><summary>Voir le corrigé</summary>

**1)** Un semestre vaut 30 crédits : 30 − 3 = **27 crédits** pour les six modules.

**2)** Si les six modules valaient 4 crédits, le total serait 24. Il manque 27 − 24 = 3 crédits : **trois modules à 5 crédits et trois à 4** (15 + 12 = 27).

**3)** Hiba possède 3 × 30 = **90 crédits**. Le DEUG en demande 120 : il lui en manque **30**, soit un semestre.

</details>

### Exercice 4 — La compensation annuelle

Yassine a 9,2 de moyenne au S1 et 11 au S2. Aucune de ses notes n'est inférieure à 5.

1. Le S1 est-il validé seul ? Et le S2 ?
2. L'année est-elle validée ?
3. Même question si l'une de ses notes du S1 est 4,5.

<details><summary>Voir le corrigé</summary>

**1)** Le S1 n'est pas validé seul (9,2 est inférieur à 10). Le S2 l'est (11 ≥ 10 et aucune note sous 5).

**2)** Moyenne des deux semestres : (9,2 + 11) ÷ 2 = **10,1**. Elle atteint 10 et aucune note n'est inférieure à 5 : le S1 est validé **par compensation annuelle**.

**3)** Non. La note de 4,5 est éliminatoire. Yassine doit d'abord la porter à 5 au moins, au rattrapage, pour que la compensation joue.

</details>

### Exercice 5 — À qui s'adresser ?

Indiquez l'interlocuteur adapté : a) obtenir une attestation d'inscription pour un dossier de bourse ; b) demander une chambre en cité universitaire ; c) consulter sa copie de microéconomie ; d) passer de la filière droit à la filière économie ; e) emprunter un manuel.

<details><summary>Voir le corrigé</summary>

a) Le **service de la scolarité**. b) L'**ONOUSC**, qui gère les cités universitaires. c) L'**enseignant du module**, selon la procédure de consultation des copies. d) Le **vice-doyen chargé des affaires pédagogiques**, au titre des passerelles. e) La **bibliothèque** de la faculté.

Dans chaque cas, on écrit depuis son adresse institutionnelle, avec son nom, sa filière, son groupe et un objet précis.

</details>

### Exercice 6 — Une question de cours

« Présentez en une dizaine de lignes l'architecture de la licence au Maroc. »

<details><summary>Voir le corrigé</summary>

La licence est le premier cycle du système LMD marocain. Elle dure **six semestres** et vaut **180 crédits**, soit 30 par semestre.

Chaque semestre comprend **sept modules**, donc 42 modules au total. On distingue trois familles : 34 modules disciplinaires, qui portent les savoirs de la filière ; 4 modules de langues étrangères ; 4 modules transversaux, dont la méthodologie de travail universitaire au S1.

Les quatre premiers semestres forment un tronc commun national. Ils donnent droit, sur demande, au DEUG (120 crédits). Les deux derniers permettent la spécialisation.

Cette organisation vise deux buts : rendre les parcours **lisibles et transférables**, et ajouter aux savoirs des **compétences** utiles dans l'emploi. (Conclusion.)

Ce qui rapporte des points : les trois chiffres (6, 42, 180), les trois familles, et une phrase qui explique le **but** du système.

</details>
`,
    qcm: [
      { q: "Combien de crédits la licence compte-t-elle ?", choix: ["120", "240", "180", "42"], bonne: 2, explication: "30 crédits par semestre pendant 6 semestres." },
      { q: "Selon le cahier des normes en vigueur, la licence comprend :", choix: ["34 modules disciplinaires, 4 de langues et 4 transversaux", "30 modules disciplinaires, 6 de langues et 6 transversaux", "38 modules disciplinaires et 4 de langues", "36 modules disciplinaires et 6 transversaux"], bonne: 0, explication: "Arrêté n° 1890-25 ; la répartition 30 / 6 / 6 date de 2023." },
      { q: "Un semestre est validé si :", choix: ["la moyenne atteint 10, quelles que soient les notes", "au moins quatre modules sur sept sont validés", "la moyenne atteint 12 et aucune note n'est inférieure à 10", "la moyenne atteint 10 et aucune note n'est inférieure à 5"], bonne: 3, explication: "Les deux conditions sont nécessaires ensemble." },
      { q: "Un module noté 8 dans un semestre validé est :", choix: ["à repasser obligatoirement", "acquis par compensation", "définitivement perdu", "validé avec mention"], bonne: 1, explication: "Ses crédits comptent grâce à la validation du semestre." },
      { q: "Quel établissement est à accès régulé ?", choix: ["Une FSJES", "Une faculté des lettres", "Une ENCG", "Une faculté des sciences"], bonne: 2, explication: "Sélection sur notes puis concours." },
      { q: "La méthodologie de travail universitaire est programmée au :", choix: ["S1", "S2", "S5", "S6"], bonne: 0, explication: "Le S2 accueille les compétences numériques et l'intelligence artificielle." },
      { q: "Au rattrapage, l'étudiant conserve :", choix: ["la note du rattrapage, même plus basse", "la moyenne des deux notes", "la note de la session ordinaire", "la meilleure des deux notes"], bonne: 3, explication: "Le rattrapage ne peut donc pas faire baisser la note." },
      { q: "La compensation annuelle peut jouer entre :", choix: ["S2 et S3", "S1 et S2", "S4 et S5", "S1 et S6"], bonne: 1, explication: "Les deux semestres appartiennent à la même année." },
      { q: "Le DEUG peut être demandé avec :", choix: ["60 crédits", "90 crédits", "120 crédits", "150 crédits"], bonne: 2, explication: "Soit les quatre premiers semestres." },
      { q: "Les cités et les restaurants universitaires relèvent :", choix: ["de l'ONOUSC", "du chef de département", "de la bibliothèque", "du conseil de discipline"], bonne: 0, explication: "Office national des œuvres universitaires, sociales et culturelles." },
      { q: "Une moyenne générale de 13,5 correspond à la mention :", choix: ["Passable", "Bien", "Très bien", "Assez bien"], bonne: 3, explication: "De 12 à moins de 14." },
      { q: "Un étudiant a 13 de moyenne et une note de 4. Son semestre est :", choix: ["validé avec la mention Assez bien", "non validé, à cause de la note éliminatoire", "validé par compensation annuelle automatique", "validé, car 13 dépasse 10"], bonne: 1, explication: "Toute note inférieure à 5 bloque la compensation." },
    ],
  },

  2: {
    titre: "Outils numériques et modes d'enseignement",
    description: "Apprentissage synchrone et asynchrone, outils numériques, Moodle, cours hybride, comodal ou à distance : définitions, tableau comparatif et exercices.",
    resume: md`
## L'essentiel — Outils numériques et modes d'enseignement

- L'enseignement reste **principalement en présentiel** : au plus 30 % à distance pour un module disciplinaire, 50 % pour un module transversal.
- **Synchrone** : au même moment (amphi, classe virtuelle). **Asynchrone** : en différé (vidéo, forum, courriel).
- Le critère est le **moment**, pas le lieu.
- Synchrone : échange immédiat. Asynchrone : souplesse et retour en arrière. On les combine.
- Moodle : ressources, devoirs, tests, forums.
- Six modes : en classe, présentiel-hybride, distance-hybride, distance synchrone, distance asynchrone, comodal.
- **Hybride** : l'enseignant fixe l'alternance. **Comodal** : l'étudiant choisit à chaque séance.
- En ligne : vrai nom, micro coupé, question précise, pas d'enregistrement sans accord (loi n° 09-08).
- Méthode : préparer, installer, noter, participer, rappeler de mémoire, s'exercer.
`,
    exercices: md`
### Exercice 2 — Synchrone ou asynchrone ?

Classez : 1) webinaire en direct ; 2) webinaire enregistré ; 3) courriel à l'enseignant ; 4) appel téléphonique ; 5) TD en salle ; 6) forum Moodle ; 7) message vocal ; 8) quiz projeté pendant le cours.

<details><summary>Voir le corrigé</summary>

**Synchrone** : 1, 4, 5, 8. Les participants sont présents au même moment.

**Asynchrone** : 2, 3, 6, 7. Le message ou le contenu attend celui qui le consulte.

Remarque : 1 et 2 portent sur le même contenu. Seul le **moment** change, ce qui montre bien que c'est le critère décisif.

</details>

### Exercice 3 — Nommer le mode

Reconnaissez le mode d'enseignement :

a) Chaque mercredi à 14 h, l'enseignant fait cours dans la salle 5. La séance est diffusée en direct et chacun choisit de venir ou non.
b) Le cours a lieu à la faculté dix semaines sur quatorze. Les quatre autres séances sont en ligne pour tout le monde.
c) Les étudiants suivent des modules sur une plateforme, déposent un devoir tous les quinze jours et échangent sur un forum.
d) Tout le groupe se retrouve chaque lundi à 10 h dans une classe virtuelle.

<details><summary>Voir le corrigé</summary>

a) **Comodal** : même heure, choix de l'étudiant. b) **Présentiel-hybride** : majorité en salle, alternance fixée par l'enseignant. c) **À distance asynchrone** : aucun rendez-vous commun. d) **À distance synchrone** : rendez-vous commun, en ligne.

</details>

### Exercice 4 — Vérifier la norme

Un module disciplinaire de 50 heures comprend 28 heures de cours et 22 heures de TD. Le département souhaite placer 12 heures de cours et 5 heures de TD à distance.

1. Calculez la part à distance.
2. La norme est-elle respectée ? Combien d'heures faut-il ramener en salle ?

<details><summary>Voir le corrigé</summary>

**1)** 12 + 5 = 17 heures, soit 17 ÷ 50 = **34 %**.

**2)** La limite est de 30 %, soit 15 heures. La norme n'est **pas** respectée. Il faut ramener 17 − 15 = **2 heures** en salle.

</details>

### Exercice 5 — Corriger un message

Un étudiant écrit sur le forum du module : « slt prof g rien compri o chap 3 c possible de mexpliké ?? ». Relevez les défauts, puis réécrivez le message.

<details><summary>Voir le corrigé</summary>

**Défauts** : langage de messagerie, pas de salutation correcte, pas de signature, demande trop vague pour recevoir une réponse utile.

**Réécriture** : « Bonjour Professeur, dans le chapitre 3, je n'ai pas compris la différence entre un cours hybride et un cours comodal, présentée à la diapositive 14. Est-ce l'étudiant ou l'enseignant qui choisit les séances à distance ? Je vous remercie par avance. Hamza Idrissi, S1, groupe C. »

Le message corrigé donne le **chapitre**, le **point précis** et une **question fermée** : l'enseignant peut répondre en une phrase, et la réponse sert à tout le groupe.

</details>

### Exercice 6 — Question de réflexion

« L'enseignement à distance peut-il remplacer l'amphi ? » Répondez en une quinzaine de lignes, avec deux arguments pour, deux arguments contre et une conclusion.

<details><summary>Voir le corrigé</summary>

**Introduction.** L'enseignement à distance désigne un cours suivi hors de la salle, en direct ou en différé. Il s'est développé dans les universités marocaines, sans devenir la règle. Peut-il remplacer l'amphi ?

**Il offre de vrais avantages.** D'abord la souplesse : un étudiant salarié ou éloigné peut suivre le cours. Ensuite la répétition : une explication enregistrée se revoit autant de fois que nécessaire.

**Il a pourtant des limites.** Il suppose une connexion et un lieu calme, ce que tous n'ont pas : l'égalité des chances en souffre. Il isole aussi l'étudiant, qui perd les questions de ses voisins et l'entraide du groupe.

**Conclusion.** Le distance complète l'amphi, il ne le remplace pas. C'est le choix de la norme marocaine, qui le limite à une partie du volume horaire et garde l'examen en salle.

**Barème indicatif** : définition (2 points), arguments illustrés (4 points), conclusion qui répond (2 points), langue (2 points).

</details>
`,
    qcm: [
      { q: "Un apprentissage est synchrone quand :", choix: ["tous les participants sont présents au même moment", "tous les participants sont dans la même salle", "chacun avance à son propre rythme", "le cours est enregistré puis diffusé"], bonne: 0, explication: "Le critère est le moment, pas le lieu." },
      { q: "Lequel de ces outils est asynchrone ?", choix: ["La classe virtuelle en direct", "L'appel téléphonique", "Le forum de discussion", "Le cours en amphi"], bonne: 2, explication: "On y répond quand on veut." },
      { q: "Dans un cours comodal, qui choisit la salle ou la classe virtuelle ?", choix: ["L'enseignant, pour tout le groupe", "L'étudiant, à chaque séance", "Le doyen, en début d'année", "Le service de la scolarité"], bonne: 1, explication: "C'est ce qui le distingue du cours hybride." },
      { q: "La part à distance d'un module disciplinaire ne dépasse pas :", choix: ["10 %", "50 %", "70 %", "30 %"], bonne: 3, explication: "La limite est de 50 % pour un module transversal." },
      { q: "Un cours avec dix séances en salle et quatre en ligne, fixées par l'enseignant, est :", choix: ["présentiel-hybride", "comodal", "à distance asynchrone", "distance-hybride"], bonne: 0, explication: "La majorité des séances a lieu sur place." },
      { q: "Le principal avantage de l'asynchrone est :", choix: ["la réponse immédiate", "l'émulation du groupe", "la souplesse du rythme", "l'absence de tout travail personnel"], bonne: 2, explication: "On peut aussi revenir en arrière." },
      { q: "Pour un module transversal de 40 heures, le maximum à distance est de :", choix: ["12 heures", "20 heures", "30 heures", "40 heures"], bonne: 1, explication: "40 × 50 % = 20 heures." },
      { q: "Un webinaire en direct est :", choix: ["asynchrone et à distance", "synchrone et en présentiel", "asynchrone et en présentiel", "synchrone et à distance"], bonne: 3, explication: "Même moment, lieux différents." },
      { q: "Sur Moodle, on trouve en général :", choix: ["des ressources, des devoirs, des tests et des forums", "uniquement des vidéos en direct", "les diplômes à imprimer", "les inscriptions en cité universitaire"], bonne: 0, explication: "C'est la plateforme pédagogique la plus répandue." },
      { q: "L'examen écrit de fin de semestre d'un module suivi en partie à distance se déroule :", choix: ["en ligne, à domicile", "sur le forum du module", "en présentiel", "au choix de l'étudiant"], bonne: 2, explication: "Règle du cahier des normes." },
      { q: "Pour enregistrer une classe virtuelle, il faut d'abord :", choix: ["éteindre sa caméra", "obtenir l'autorisation", "changer de pseudonyme", "prévenir un camarade"], bonne: 1, explication: "La loi n° 09-08 protège les données personnelles." },
      { q: "Le meilleur réflexe juste après une séance en ligne est :", choix: ["de revoir toute la vidéo en accéléré", "de télécharger d'autres supports", "d'attendre la fin du chapitre", "d'écrire de mémoire les idées principales"], bonne: 3, explication: "Le rappel de mémoire fixe l'essentiel." },
    ],
  },

  3: {
    titre: "Styles d'apprentissage, procrastination et stress",
    description: "Styles d'apprentissage visuel, auditif, kinesthésique, causes de la procrastination, temps créateur et niveaux de stress : cours et exercices corrigés.",
    resume: md`
## L'essentiel — Styles d'apprentissage, procrastination et stress

- Registres sensoriels : vue, ouïe, toucher, goût, odorat.
- Trois profils : **visuel** (schémas), **auditif** (parole), **kinesthésique** (pratique). La plupart des étudiants sont mixtes.
- Une préférence n'est pas une étiquette : aucune preuve solide que « son style » fasse mieux réussir (Pashler, 2008). Il faut **varier**.
- **Procrastination** : remettre une tâche importante malgré le coût. Elle existe face au devoir et face au vouloir.
- Causes : peur de l'échec, perfectionnisme, motivation, émotions, organisation, impulsivité, confiance.
- Agir sur le **démarrage** : petite étape, date, cinq minutes.
- Trois temps : **créateur**, **nécessaire**, **inutile**.
- Trois stress : **productif**, **improductif**, **paralysant**.
- Yerkes et Dodson (1908) : la performance monte avec la tension, puis chute.
- Syndrome de l'imposteur, burn-out, manque de concentration : nommer, puis demander de l'aide.
`,
    exercices: md`
### Exercice 2 — Reconnaître un profil

Associez un profil dominant à chaque étudiant et donnez-lui deux techniques : a) Reda retient la place d'une formule sur la page ; b) Kawtar explique le cours à sa sœur pour l'apprendre ; c) Anas comprend seulement après avoir refait l'exercice lui-même.

<details><summary>Voir le corrigé</summary>

a) **Visuel** : carte mentale, tableau comparatif avec un code de couleurs. b) **Auditif** : récitation à voix haute, groupe de discussion. c) **Kinesthésique** : exercices répétés, fiches à trier.

Il faut ajouter une nuance : Kawtar pratique aussi le **rappel de mémoire** en expliquant. Cette technique est efficace pour tous les profils, pas seulement pour les auditifs.

</details>

### Exercice 3 — Trouver la cause

Pour chaque phrase, nommez la cause de la procrastination et proposez une réponse :

1. « Je dois d'abord lire dix livres avant d'écrire une ligne. »
2. « Je regarde juste une notification… et il est minuit. »
3. « Il y a tellement de chapitres que je ne sais pas lequel ouvrir. »
4. « De toute façon, je suis nul en statistiques. »

<details><summary>Voir le corrigé</summary>

1. **Perfectionnisme** : fixer une limite (trois sources, deux heures) et rédiger une première version.
2. **Impulsivité** : téléphone dans une autre pièce pendant des séances courtes.
3. **Manque d'organisation** : lister les chapitres, classer par date d'examen, écrire la première action.
4. **Faible confiance en soi** : commencer par un exercice déjà corrigé en TD, noter les progrès, travailler en binôme.

</details>

### Exercice 4 — Le bilan d'une journée

Hier, Soufiane a passé 4 h en cours et TD actifs, 1 h 30 en transport, 2 h de repas et courses, 1 h 30 à résoudre des exercices et 3 h à faire défiler son téléphone.

1. Classez ces durées dans les trois catégories de temps.
2. Il veut récupérer un tiers de son temps inutile, cinq jours par semaine. Combien d'heures gagne-t-il en 16 semaines ?

<details><summary>Voir le corrigé</summary>

**1)** Temps **créateur** : 4 h + 1 h 30 = 5 h 30. Temps **nécessaire** : 1 h 30 + 2 h = 3 h 30. Temps **inutile** : 3 h.

**2)** Un tiers de 3 h fait 1 h par jour, donc 5 h par semaine. Sur 16 semaines : 5 × 16 = **80 heures**, soit presque le volume de deux modules. Il garde deux heures de détente par jour : l'objectif est réaliste.

</details>

### Exercice 5 — Quel niveau de stress ?

Qualifiez chaque situation et donnez un conseil : a) Lina a le cœur qui bat avant son oral, puis parle avec énergie ; b) Mehdi relit la même page depuis une heure, il ne retient rien ; c) Sara a quitté la salle d'examen sans écrire une ligne.

<details><summary>Voir le corrigé</summary>

a) **Productif** : la tension la stimule. Conseil : garder le même rituel de préparation.

b) **Improductif** : l'effort ne produit plus de résultat. Conseil : dix minutes de pause, puis une méthode active, comme trois questions à résoudre sans le cours.

c) **Paralysant** : elle ne peut plus agir. Conseil : en parler rapidement à un enseignant ou à un proche, s'entraîner sur des sujets en temps réel, et prévoir une stratégie de départ (respirer, puis commencer par la question la plus facile).

</details>

### Exercice 6 — Question de réflexion

« Faut-il connaître son style d'apprentissage pour réussir ? » Répondez en trois paragraphes.

<details><summary>Voir le corrigé</summary>

**Oui, dans une certaine mesure.** Connaître ses préférences aide à choisir un outil agréable. Un étudiant qui aime les schémas commencera plus volontiers par une carte mentale. Il démarre plus vite, donc il procrastine moins.

**Mais ce n'est pas suffisant.** Les travaux de Pashler et de ses collègues (2008) ne montrent pas de lien solide entre le style déclaré et la réussite. Le contenu impose souvent la méthode : on n'apprend pas la comptabilité sans passer d'écritures. Se dire « visuel » peut même devenir une excuse.

**La bonne démarche est de varier.** Il faut combiner les canaux et garder pour tous les profils les deux techniques les plus sûres : se tester sans ses notes et répartir ses révisions. Connaître son style est donc un point de départ, pas une condition de la réussite.

</details>
`,
    qcm: [
      { q: "Un étudiant kinesthésique apprend surtout en :", choix: ["écoutant des enregistrements", "regardant des schémas", "recopiant sans réfléchir", "pratiquant et en manipulant"], bonne: 3, explication: "Exercices, études de cas, mouvement." },
      { q: "L'étude de Pashler et de ses collègues (2008) conclut que :", choix: ["les visuels réussissent mieux que les auditifs", "l'adaptation au style déclaré n'a pas de preuve solide", "il existe exactement cinq styles", "le style est fixé à la naissance"], bonne: 1, explication: "D'où le conseil de varier les méthodes." },
      { q: "La procrastination consiste à :", choix: ["refuser toute activité", "travailler trop vite", "remettre à plus tard une tâche importante malgré le coût", "déléguer ses tâches à un camarade"], bonne: 2, explication: "Le procrastinateur s'active, mais sur autre chose." },
      { q: "« Je commencerai quand j'aurai tout lu » traduit surtout :", choix: ["le perfectionnisme", "l'impulsivité", "le manque de sommeil", "le stress productif"], bonne: 0, explication: "Réponse : viser une première version suffisante." },
      { q: "Repousser un projet que l'on désire, comme apprendre l'anglais, est une procrastination :", choix: ["face au devoir", "productive", "kinesthésique", "face au vouloir"], bonne: 3, explication: "Face au devoir : la tâche est obligatoire et désagréable." },
      { q: "Résoudre un exercice de comptabilité relève du temps :", choix: ["nécessaire", "créateur", "inutile", "libre"], bonne: 1, explication: "Il produit un progrès visible." },
      { q: "Le trajet entre la maison et la faculté est un temps :", choix: ["créateur", "paralysant", "nécessaire", "asynchrone"], bonne: 2, explication: "Indispensable, sans progrès direct." },
      { q: "Le stress qui empêche d'écrire une seule ligne à l'examen est :", choix: ["paralysant", "productif", "improductif", "modéré"], bonne: 0, explication: "Il bloque l'action et la décision." },
      { q: "Selon la courbe attribuée à Yerkes et Dodson, la performance :", choix: ["augmente toujours avec la tension", "baisse toujours avec la tension", "ne dépend pas de la tension", "augmente puis diminue quand la tension monte"], bonne: 3, explication: "Il existe un niveau optimal." },
      { q: "Attribuer ses bonnes notes à la chance est typique :", choix: ["du burn-out", "du syndrome de l'imposteur", "du perfectionnisme", "de l'impulsivité"], bonne: 1, explication: "Décrit par Clance et Imes en 1978." },
      { q: "Pour débloquer une tâche, la première action doit être :", choix: ["la plus difficile", "la plus longue", "très petite et datée", "reportée au week-end"], bonne: 2, explication: "Le démarrage est le moment le plus dur." },
      { q: "Le burn-out est :", choix: ["un épuisement dû à une surcharge prolongée", "une technique de concentration", "un style d'apprentissage", "un trac passager avant l'oral"], bonne: 0, explication: "Il touche le corps et les émotions." },
    ],
  },

  4: {
    titre: "La prise de notes et l'écoute active en amphi",
    description: "Prise de notes en amphi : courbe de l'oubli, écoute active, signaux de l'enseignant, abréviations, méthode Cornell, carte mentale et fiches de révision.",
    resume: md`
## L'essentiel — Prise de notes et écoute active

- Prendre des notes = sélectionner, reformuler, structurer ; impossible de tout écrire.
- **Courbe de l'oubli** (Ebbinghaus, 1885) : relire et compléter ses notes dans les **24 heures**.
- Écoute active : avant (relire), pendant (plan, définitions, exemples), après (questions).
- Signaux : annonce de plan, définition, insistance, tableau, allusion à l'examen.
- Abréviations et symboles personnels mais stables (↗, ↘, →, def., ex.).
- **Cornell** : notes / indices (questions) / résumé ; réviser en cachant les notes.
- Carte mentale pour résumer et relier ; papier ou numérique : titrer, dater, classer.
- Formes de notes : linéaire, tableau, arborescente, Cornell ; on choisit selon le cours.
- Cours trop rapide : noter les titres, laisser un blanc, compléter le soir.
`,
    exercices: md`
### Exercice 2 — Abréviations

Réécrivez en style télégraphique : « Le gouvernement a décidé d'augmenter les investissements publics dans le développement des infrastructures, ce qui devrait entraîner une augmentation de la croissance économique au Maroc. »

<details><summary>Voir le corrigé</summary>

« Gvt : ↗ invest. publics ds infrastructures → ↗ croissance éco (Mar.) attendue. » La phrase passe de 27 à une dizaine de mots, sans perte de sens.

</details>

### Exercice 3 — Organiser sa relecture

Karim a trois cours magistraux le lundi (économie, droit, comptabilité). Il ne relit jamais ses notes avant les révisions finales. Proposez-lui une routine de relecture réaliste.

<details><summary>Voir le corrigé</summary>

Lundi soir (ou mardi matin) : 15 minutes par cours pour relire, compléter avec le support et remplir la colonne des questions. Fin de semaine : 30 minutes pour répondre aux questions de la semaine sans regarder les notes. Fin de chapitre : une fiche ou une carte mentale. Cette routine, courte mais régulière, freine la courbe de l'oubli.

</details>

### Exercice 4 — Construire une page Cornell

Extrait d'un cours de management : « Planifier, organiser, diriger, contrôler : ces fonctions viennent d'Henri Fayol. Planifier, c'est fixer des objectifs et les moyens de les atteindre. Organiser, c'est répartir les tâches. Diriger, c'est animer les équipes. Contrôler, c'est comparer les résultats aux objectifs. »

Rédigez les trois zones de la page Cornell.

<details><summary>Voir le corrigé</summary>

**Notes (à droite)** : « Fonctions du mgt (Fayol) : 1. Planifier = obj. + moyens. 2. Organiser = répartir tâches. 3. Diriger = animer équipes. 4. Contrôler = résultats / obj. »

**Indices (à gauche)** : « Quelles sont les fonctions du management ? — Quel auteur ? — Différence entre organiser et diriger ? — À quoi sert le contrôle ? »

**Résumé (en bas)** : « Selon Fayol, le manager fixe des objectifs, répartit le travail, anime les équipes et vérifie les résultats. »

La troisième question est la plus utile : elle oblige à **comparer** deux notions proches, comme le ferait un sujet d'examen.

</details>

### Exercice 5 — Repérer les signaux

Dans ces phrases d'un enseignant, dites ce qu'il faut noter : a) « Il y a trois raisons à cela. » b) « Mon voisin a une voiture bleue, d'ailleurs. » c) « On appelle valeur ajoutée la différence entre… » d) « Beaucoup se trompent sur ce point à l'examen. »

<details><summary>Voir le corrigé</summary>

a) **Annonce de plan** : préparer trois lignes numérotées, puis les remplir. b) **Digression** : ne rien noter, poser le stylo. c) **Définition** : la noter en entier, avec les mots exacts. d) **Allusion à l'examen** : une étoile dans la marge et l'erreur à éviter.

</details>

### Exercice 6 — Choisir la forme

Quelle forme de notes conseillez-vous ? a) Un cours qui compare la SARL et la SA. b) Un cours magistral avec un plan annoncé en quatre parties. c) Une séance de révision qui relie tout le semestre. d) Une vidéo de vingt minutes que l'on veut réviser dans trois semaines.

<details><summary>Voir le corrigé</summary>

a) Un **tableau** : une ligne par critère (capital, nombre d'associés, direction). b) Des notes **linéaires structurées**, qui suivent les numéros du plan. c) Une **carte mentale**, car elle montre les liens. d) Une page **Cornell** : la colonne des indices servira à se tester sans revoir la vidéo.

</details>
`,
    qcm: [
      { q: "La règle d'or de la prise de notes est de relire ses notes :", choix: ["La veille de l'examen", "Dans les 24 heures", "Jamais", "Une fois par an"], bonne: 1, explication: "Pour freiner la courbe de l'oubli." },
      { q: "La courbe de l'oubli a été mise en évidence par :", choix: ["Taylor", "Keynes", "Pauk", "Ebbinghaus"], bonne: 3, explication: "En 1885." },
      { q: "Dans la méthode Cornell, la colonne de gauche contient :", choix: ["Les mots-clés et questions", "Les notes du cours", "Le résumé", "Rien"], bonne: 0, explication: "Remplie après le cours." },
      { q: "La méthode Cornell a été mise au point par :", choix: ["Tony Buzan", "Hermann Ebbinghaus", "Walter Pauk", "Peter Drucker"], bonne: 2, explication: "Université Cornell, années 1950." },
      { q: "Un signal indiquant une information importante est :", choix: ["Une pause café", "« Retenez bien que… »", "Un exemple hors sujet", "La fin du cours"], bonne: 1, explication: "L'insistance de l'enseignant." },
      { q: "Le symbole → signifie généralement :", choix: ["Diminue", "Égal", "Environ", "Entraîne, donc"], bonne: 3, explication: "Relation de conséquence." },
      { q: "La carte mentale est particulièrement utile pour :", choix: ["Résumer un chapitre et relier les notions", "Recopier le cours mot à mot", "Calculer une moyenne", "Remplacer le cours"], bonne: 0, explication: "Vision d'ensemble sur une page." },
      { q: "Réviser en se posant des questions sans regarder ses notes relève de :", choix: ["La relecture passive", "La copie", "La récupération active", "La prise de notes linéaire"], bonne: 2, explication: "Méthode plus efficace que la relecture." },
      { q: "Prendre ses notes sur ordinateur présente le risque de :", choix: ["Trop reformuler", "Tout transcrire sans réfléchir", "Écrire trop lentement", "Perdre la mémoire"], bonne: 1, explication: "Et les distractions." },
      { q: "Le résumé Cornell se place :", choix: ["En haut de page", "Dans la marge droite", "Sur une autre feuille", "En bas de page"], bonne: 3, explication: "Trois à cinq lignes." },
      { q: "Pour un cours qui compare deux sociétés, la forme la plus adaptée est :", choix: ["le tableau", "la phrase complète", "l'enregistrement seul", "la photo du tableau"], bonne: 0, explication: "Une ligne par critère de comparaison." },
      { q: "Si l'enseignant parle trop vite, il vaut mieux :", choix: ["arrêter de noter jusqu'à la pause", "écrire chaque phrase en entier", "noter les titres, laisser un blanc et compléter le soir", "recopier les notes du voisin pendant le cours"], bonne: 2, explication: "Un blanc signalé se répare facilement." },
    ],
  },

  5: {
    titre: "Organiser son semestre : la méthodologie de travail",
    description: "Méthodologie du travail universitaire : planning semestriel, matrice d'Eisenhower, Pomodoro, révisions espacées, récupération active, fiches et examens.",
    resume: md`
## L'essentiel — Organiser son semestre

- Autonomie : environ 1 heure de travail personnel par heure de cours.
- Planning semestriel (échéances, jalons) et hebdomadaire (créneaux fixes, blocs de travail, marge, bilan).
- **Eisenhower** : important/urgent ; privilégier « important non urgent » (planifier).
- **Pomodoro** : 25 minutes de concentration, 5 minutes de pause ; objectif précis ; téléphone éloigné.
- Mémoriser : **récupération active**, **révisions espacées** (J1, J3, J7, J21), entrelacement, sommeil.
- Fiches d'une page, flashcards ; annales, entraînement en conditions réelles, gestion du temps le jour J.
- Une semaine compte **168 heures** : on calcule le temps disponible avant de dire qu'il manque.
- Compte à rebours : fiches à S−4, TD refaits à S−3, sujets complets à S−2, erreurs à S−1.
`,
    exercices: md`
### Exercice 2 — Planning de révisions espacées

Un cours de droit a lieu le lundi 3 mars. Donnez les dates de révision selon le calendrier J1, J3, J7, J21.

<details><summary>Voir le corrigé</summary>

J1 : mardi 4 mars ; J3 : jeudi 6 mars ; J7 : lundi 10 mars ; J21 : lundi 24 mars. Chaque séance commence par un rappel sans notes (questions, flashcards), puis correction avec le cours.

</details>

### Exercice 3 — Diagnostic

Salma travaille 5 heures d'affilée le dimanche, en relisant et en surlignant ses cours, le téléphone à côté d'elle. Ses résultats sont décevants. Identifiez trois problèmes et proposez une solution pour chacun.

<details><summary>Voir le corrigé</summary>

1) Travail **concentré** sur un seul jour : répartir sur la semaine (régularité, révisions espacées). 2) Méthode **passive** (relecture, surlignage) : remplacer par des questions, exercices et flashcards (récupération active). 3) **Distractions** : cycles Pomodoro avec le téléphone dans une autre pièce.

</details>

### Exercice 4 — Le calcul des 168 heures

Chaque semaine, Ikram dort 52 heures, suit 22 heures de cours et de TD, passe 12 heures dans les transports, 26 heures en repas et tâches de la maison, 14 heures dans un magasin et 20 heures avec sa famille ou au repos.

1. Combien d'heures lui reste-t-il ?
2. Est-ce suffisant selon la règle « une heure de travail personnel pour une heure de cours » ?
3. Un trajet sur deux se fait assise dans le bus. Comment gagner du temps ?

<details><summary>Voir le corrigé</summary>

**1)** Total occupé : 52 + 22 + 12 + 26 + 14 + 20 = 146 heures. Il reste 168 − 146 = **22 heures**.

**2)** Oui, tout juste : 22 heures de cours demandent environ 22 heures de travail personnel. Elle n'a cependant **aucune marge**.

**3)** Les trajets assis représentent 6 heures. En y révisant des flashcards la moitié du temps, elle gagne **3 heures** et retrouve une marge pour les imprévus.

</details>

### Exercice 5 — Remplir la matrice

Classez ces tâches de Taha dans la matrice d'Eisenhower : a) réviser l'examen de demain ; b) commencer les fiches d'un module évalué dans deux mois ; c) répondre à un message de groupe sur le choix d'un restaurant ce soir ; d) regarder une série ; e) déposer un dossier de bourse dont la date limite est vendredi ; f) améliorer son anglais.

<details><summary>Voir le corrigé</summary>

| | Urgent | Non urgent |
|---|---|---|
| **Important** | a, e | b, f |
| **Non important** | c | d |

Les tâches **a** et **e** se font tout de suite. Les tâches **b** et **f** reçoivent un créneau fixe : sans date, elles seront toujours repoussées. La tâche **c** prend une minute, à un moment choisi. La tâche **d** est un loisir : elle a sa place dans le temps libre, pas dans un créneau de travail.

</details>

### Exercice 6 — Compter en Pomodoros

Amal doit résoudre 12 exercices de statistique. Elle en fait deux par période de 25 minutes. Les pauses durent 5 minutes, et 20 minutes après la quatrième période.

1. De combien de périodes a-t-elle besoin ?
2. À quelle heure finit-elle si elle commence à 15 h ?

<details><summary>Voir le corrigé</summary>

**1)** 12 ÷ 2 = **6 périodes** de 25 minutes, soit 150 minutes de travail.

**2)** Pauses : 5 minutes après les périodes 1, 2 et 3, puis 20 minutes après la quatrième, puis 5 minutes après la cinquième. Total : 15 + 20 + 5 = 40 minutes. Durée totale : 150 + 40 = 190 minutes, soit 3 h 10. Elle finit à **18 h 10**.

Il n'y a pas de pause à compter après la sixième période, puisque le travail est terminé.

</details>
`,
    qcm: [
      { q: "Selon la règle simple du cours, une heure de cours appelle environ :", choix: ["10 minutes de travail personnel", "5 heures", "1 heure de travail personnel", "Aucun travail"], bonne: 2, explication: "Davantage pour les matières quantitatives." },
      { q: "Dans la matrice d'Eisenhower, la case la plus rentable est :", choix: ["Important non urgent", "Urgent et important", "Urgent non important", "Ni urgent ni important"], bonne: 0, explication: "Elle évite l'accumulation des urgences." },
      { q: "La technique Pomodoro alterne classiquement :", choix: ["60 min de travail et 30 min de pause", "10 min et 10 min", "2 h et 1 h", "25 min de travail et 5 min de pause"], bonne: 3, explication: "Proposée par Francesco Cirillo." },
      { q: "La méthode de mémorisation la plus efficace parmi celles-ci est :", choix: ["Relire", "Se tester sans notes", "Surligner", "Recopier"], bonne: 1, explication: "Récupération active." },
      { q: "Les révisions espacées consistent à :", choix: ["Tout réviser la veille", "Réviser une seule fois", "Revoir une notion à intervalles croissants", "Réviser en groupe uniquement"], bonne: 2, explication: "J1, J3, J7, J21…" },
      { q: "L'entrelacement consiste à :", choix: ["Mélanger différents types d'exercices", "Réviser une seule matière par semaine", "Travailler la nuit", "Recopier ses fiches"], bonne: 0, explication: "Il entraîne à choisir la bonne méthode." },
      { q: "Une bonne fiche de révision tient idéalement sur :", choix: ["Dix pages", "Une ligne", "Tout le cours", "Une page par chapitre"], bonne: 3, explication: "Définitions, formules, exemple, pièges." },
      { q: "La veille d'un examen, il est conseillé :", choix: ["De faire une nuit blanche", "De réviser légèrement et de bien dormir", "D'apprendre un nouveau chapitre", "De ne rien préparer"], bonne: 1, explication: "Le sommeil consolide la mémoire." },
      { q: "Les annales servent à :", choix: ["Remplacer le cours", "Copier les réponses", "Repérer les questions récurrentes et s'entraîner", "Rien"], bonne: 2, explication: "Entraînement en conditions réelles." },
      { q: "Un planning hebdomadaire réaliste :", choix: ["Garde des marges pour les imprévus", "Remplit 100 % du temps", "Ne contient que des cours", "Change chaque jour sans bilan"], bonne: 0, explication: "Et se termine par un bilan." },
      { q: "Combien d'heures une semaine compte-t-elle ?", choix: ["148", "120", "200", "168"], bonne: 3, explication: "24 × 7. C'est le point de départ de tout planning." },
      { q: "Deux semaines avant l'examen, la priorité est de :", choix: ["commencer les fiches du premier chapitre", "faire des sujets complets en temps réel", "relire tout le cours une fois", "dormir moins pour gagner du temps"], bonne: 1, explication: "Les sujets montrent les vraies lacunes." },
    ],
  },

  6: {
    titre: "Recherche documentaire, sources et plagiat",
    description: "Recherche documentaire : types de sources, mots-clés et opérateurs, fiabilité, citation APA, bibliographie, plagiat, loi 2-00 et usage responsable de l'IA.",
    resume: md`
## L'essentiel — Recherche documentaire et plagiat

- Documents : ouvrages, articles scientifiques, rapports institutionnels (HCP, Bank Al-Maghrib), textes juridiques, presse, thèses, sites ; sources primaires / secondaires.
- Délimiter le sujet ; mots-clés et synonymes (français, anglais).
- Opérateurs : ET, OU, SAUF, guillemets, troncature, filtres.
- Fiabilité : auteur, date, éditeur, sources citées, objectif, recoupement ; remonter à la source officielle.
- Citer : citation directe (guillemets) ou paraphrase, toujours avec la source ; norme APA auteur-date ; bibliographie cohérente.
- **Plagiat** : copier, paraphraser ou traduire sans citer ; sanctions ; loi 2-00 sur les droits d'auteur.
- IA : respecter les consignes, vérifier, ne jamais citer une référence non consultée.
- Moteurs **ouverts** (Google, Bing) ou **restrictifs** (Google Scholar, LinkedIn) ; recherche simple, avancée, booléenne.
- Cinq critères de sélection : pertinence, validité, exactitude, intégralité, récence.
- Lire vite : survol, repérage, écrémage, puis lecture approfondie des meilleures sources.
`,
    exercices: md`
### Exercice 2 — Opérateurs

Quel est l'effet de chaque requête ? a) PME ET export ; b) PME OU TPE ; c) marketing SAUF digital ; d) "politique monétaire".

<details><summary>Voir le corrigé</summary>

a) Documents contenant les deux mots : moins de résultats, plus précis. b) Documents contenant l'un ou l'autre : plus de résultats. c) Documents sur le marketing excluant ceux qui parlent de digital. d) Uniquement l'expression exacte.

</details>

### Exercice 3 — Paraphrase ou plagiat ?

Texte source (Alami, 2023) : « Les PME représentent l'essentiel du tissu productif, mais peinent à accéder au financement bancaire. » Trois versions d'étudiants : 1) « Les PME représentent l'essentiel du tissu productif mais peinent à accéder au crédit. » 2) « Selon Alami (2023), si les PME forment la majorité des entreprises, leur accès aux prêts bancaires reste difficile. » 3) « Les PME ont du mal à obtenir des crédits bancaires alors qu'elles sont majoritaires. » Qualifiez.

<details><summary>Voir le corrigé</summary>

1) **Plagiat** : quasi-copie sans guillemets ni source. 2) **Paraphrase correcte** : reformulation et source citée. 3) **Plagiat** par paraphrase non citée : l'idée vient d'Alami, il faut le citer.

</details>

### Exercice 4 — Quel critère n'est pas respecté ?

Associez à chaque cas l'un des cinq critères (pertinence, validité, exactitude, intégralité, récence) : a) un taux de TVA tiré d'un manuel de 2008 ; b) un article sur le tourisme en Espagne pour un dossier sur Agadir ; c) un tableau dont l'unité n'est pas indiquée ; d) une capture d'écran sans auteur ni date ; e) une enquête sur l'emploi qui ignore les femmes.

<details><summary>Voir le corrigé</summary>

a) **Récence** : le taux a pu changer. b) **Pertinence** : le document ne répond pas au sujet, sauf pour une comparaison. c) **Exactitude** : un nombre sans unité ne veut rien dire. d) **Validité** : impossible de vérifier l'origine. e) **Intégralité** : une partie de la population manque, la conclusion serait fausse.

</details>

### Exercice 5 — Survol, repérage ou écrémage ?

Quel mode de lecture choisir ? a) Trouver l'année de création de Bank Al-Maghrib dans un rapport. b) Savoir si un livre de 300 pages concerne votre sujet. c) Retenir les idées principales d'un article de presse. d) Préparer le commentaire d'un texte de deux pages.

<details><summary>Voir le corrigé</summary>

a) **Repérage** : on cherche une date. b) **Survol** : titre, sommaire, introduction, conclusion. c) **Écrémage** : la première phrase de chaque paragraphe. d) **Lecture approfondie**, plusieurs fois, crayon en main : un commentaire porte sur le détail.

</details>

### Exercice 6 — Le temps de lecture

Un étudiant lit 200 mots par minute. Son dossier s'appuie sur un rapport de 12 000 mots et deux articles de 3 000 mots.

1. Combien de temps prend la lecture complète ?
2. Après un survol de 5 minutes par document, il ne garde qu'un chapitre de 4 000 mots et un seul article. Combien de temps gagne-t-il ?

<details><summary>Voir le corrigé</summary>

**1)** Total : 12 000 + 2 × 3 000 = 18 000 mots. Durée : 18 000 ÷ 200 = **90 minutes**.

**2)** Survol : 3 × 5 = 15 minutes. Lecture utile : 4 000 + 3 000 = 7 000 mots, soit 35 minutes. Total : 50 minutes. Il gagne **40 minutes**, qu'il peut consacrer à la fiche de lecture.

</details>
`,
    qcm: [
      { q: "Une source primaire est par exemple :", choix: ["Un texte de loi publié au Bulletin officiel", "Un manuel de synthèse", "Un article de blog", "Un commentaire d'arrêt"], bonne: 0, explication: "Document original." },
      { q: "L'opérateur ET dans une requête :", choix: ["Élargit les résultats", "Exclut un mot", "Restreint les résultats", "Cherche une expression exacte"], bonne: 2, explication: "Les deux termes doivent figurer." },
      { q: "Pour un chiffre de l'inflation au Maroc, la source la plus fiable est :", choix: ["Un réseau social", "Le HCP ou Bank Al-Maghrib", "Un forum", "Une vidéo sans source"], bonne: 1, explication: "Sources officielles." },
      { q: "Une paraphrase :", choix: ["Dispense de citer la source", "Est toujours interdite", "Doit être entre guillemets", "Doit aussi citer la source"], bonne: 3, explication: "L'idée reste celle de l'auteur." },
      { q: "La norme APA est une norme :", choix: ["Auteur-date", "Numérique uniquement", "Juridique", "Comptable"], bonne: 0, explication: "(Nom, année) dans le texte." },
      { q: "Traduire un texte étranger sans le citer est :", choix: ["Autorisé", "Une paraphrase correcte", "Du plagiat", "Obligatoire"], bonne: 2, explication: "L'origine doit être indiquée." },
      { q: "Au Maroc, les droits d'auteur sont protégés par la loi :", choix: ["9-88", "2-00", "15-95", "65-99"], bonne: 1, explication: "Droits d'auteur et droits voisins." },
      { q: "Les guillemets dans une requête servent à :", choix: ["Exclure un mot", "Élargir la recherche", "Filtrer par date", "Chercher une expression exacte"], bonne: 3, explication: "Ex. : \"taux directeur\"." },
      { q: "Face à une référence proposée par un outil d'IA, il faut :", choix: ["Vérifier qu'elle existe et la consulter", "La citer directement", "L'ignorer toujours", "La modifier"], bonne: 0, explication: "Les IA peuvent inventer des références." },
      { q: "Le critère « date » est essentiel surtout pour :", choix: ["Les œuvres littéraires", "Les dictionnaires", "Les chiffres et les lois", "Les romans"], bonne: 2, explication: "Ils évoluent vite." },
      { q: "Google Scholar est un moteur :", choix: ["ouvert à tous les types de contenus", "restrictif, spécialisé dans les travaux universitaires", "réservé aux offres d'emploi", "de calcul mathématique"], bonne: 1, explication: "Un moteur restrictif limite le type de contenu." },
      { q: "Chercher une date précise dans un rapport, sans lire le reste, relève :", choix: ["du survol", "de l'écrémage", "de la lecture approfondie", "du repérage"], bonne: 3, explication: "Le survol donne l'idée générale." },
    ],
  },

  7: {
    titre: "Reformuler, mémoriser et schématiser",
    description: "Reformulation reflet et inversée, encodage, conservation, restitution, mémoire à court et long terme, schéma conceptuel ou heuristique : cours et exercices.",
    resume: md`
## L'essentiel — Reformuler, mémoriser et schématiser

- Traiter l'information : reformuler, mémoriser, schématiser, résoudre, critiquer.
- **Reflet** : même idée, autres mots. **Inversée** : affirmatif vers négatif, ou l'inverse.
- Bonne méthode : lire, fermer, écrire de mémoire, comparer, **citer la source**.
- Mémoire en trois étapes : **encodage**, **conservation**, **restitution**. L'examen évalue la restitution.
- **Court terme** : quelques secondes ou minutes, capacité très limitée. **Long terme** : durable, très grande capacité.
- Miller (1956) : environ sept éléments ; il faut **regrouper**.
- Aides : acronyme, association, auto-explication.
- Schéma **conceptuel** (flèches avec verbe), **heuristique** (carte mentale), **imagé** (dessin, courbe).
- Signes pré-attentifs : taille, gras, encadré, espace, couleur, forme. Trois couleurs au maximum.
`,
    exercices: md`
### Exercice 2 — Reflet ou inversée ?

Donnez pour chaque phrase une reformulation « reflet » et une reformulation « inversée » :

1. « Tout étudiant absent à l'examen obtient zéro. »
2. « Les petites entreprises accèdent difficilement au crédit. »

<details><summary>Voir le corrigé</summary>

**1)** Reflet : « L'absence à l'épreuve entraîne la note de zéro. » Inversée : « Aucun étudiant absent à l'examen ne peut obtenir de points. »

**2)** Reflet : « Obtenir un prêt bancaire reste compliqué pour les PME. » Inversée : « Les petites entreprises n'accèdent pas facilement au crédit. »

Vérification : dans chaque cas, le **sens** est identique. Si la reformulation ajoute une idée (« parce qu'elles n'ont pas de garanties »), ce n'est plus une reformulation, c'est un commentaire.

</details>

### Exercice 3 — Quelle étape de la mémoire a échoué ?

a) Omar a suivi le cours en regardant son téléphone ; le soir, rien ne lui revient. b) Rim avait bien compris en octobre ; en janvier, sans relecture, elle a tout oublié. c) Zakaria reconnaît toutes les réponses en relisant ses fiches, mais reste bloqué devant la copie.

<details><summary>Voir le corrigé</summary>

a) L'**encodage** : sans attention, l'information n'est jamais entrée. Remède : écoute active et notes.

b) La **conservation** : la trace s'est effacée faute de reprises. Remède : révisions espacées.

c) La **restitution** : il sait reconnaître, pas retrouver. Remède : se tester sur feuille blanche, sans les fiches.

</details>

### Exercice 4 — Regrouper pour retenir

Regroupez ces dix éléments en trois familles, puis proposez une phrase ou un acronyme pour chaque famille : publicité, salaire, crédit bancaire, promotion des ventes, recrutement, capital, formation, relations publiques, réserves, évaluation du personnel.

<details><summary>Voir le corrigé</summary>

- **Communication** : publicité, promotion des ventes, relations publiques. Acronyme : **PPR**.
- **Ressources humaines** : recrutement, formation, évaluation, salaire. Acronyme : **RFES**, dans l'ordre logique du parcours d'un salarié.
- **Financement** : capital, réserves, crédit bancaire. Phrase : « du plus interne au plus externe : mes réserves, mes associés, ma banque ».

Dix éléments isolés dépassent la mémoire immédiate. Trois familles de trois ou quatre éléments y tiennent.

</details>

### Exercice 5 — Choisir le bon schéma

Quel schéma choisissez-vous ? a) Résumer le chapitre 1 du cours de management. b) Expliquer comment une hausse du prix du carburant agit sur les prix des légumes. c) Présenter le trajet d'un colis entre Casablanca et Dakhla. d) Préparer le plan d'un exposé.

<details><summary>Voir le corrigé</summary>

a) **Heuristique** : les notions se ramifient à partir d'un thème. b) **Conceptuel** : une chaîne de causes et d'effets, avec un verbe sur chaque flèche. c) **Imagé** : étapes concrètes, pictogrammes, carte. d) **Heuristique** : on réunit les idées avant de les ordonner.

</details>

### Exercice 6 — Corriger une mauvaise reformulation

Texte source (Bennani, 2022) : « La formation continue améliore la productivité des salariés, mais les petites entreprises y recourent peu, faute de temps et de budget. » Un étudiant écrit dans son dossier : « La formation continue augmente la productivité des employés, mais les petites entreprises l'utilisent peu, faute de temps et d'argent. »

1. Quels sont les deux problèmes ?
2. Proposez une version correcte.

<details><summary>Voir le corrigé</summary>

**1)** Premier problème : la phrase garde la **même structure** et ne change que quelques mots. Second problème : l'auteur n'est **pas cité**. C'est un plagiat, même sans copie exacte.

**2)** « D'après Bennani (2022), former ses salariés les rend plus productifs. Les PME restent pourtant à l'écart, car elles manquent à la fois de moyens et de disponibilité. »

La nouvelle version coupe la phrase en deux, inverse l'ordre des raisons et donne la source.

</details>
`,
    qcm: [
      { q: "« Aucun retard n'est accepté » devient « Seule la ponctualité est admise ». C'est une reformulation :", choix: ["reflet", "imagée", "plagiée", "inversée"], bonne: 3, explication: "On passe de la forme négative à la forme affirmative." },
      { q: "La reformulation « reflet » consiste à :", choix: ["recopier la phrase entre guillemets", "garder l'idée en changeant le vocabulaire et l'ordre des mots", "ajouter son opinion", "traduire le texte mot à mot"], bonne: 1, explication: "Le sens ne change pas." },
      { q: "Les trois étapes de la mémorisation sont, dans l'ordre :", choix: ["restitution, encodage, conservation", "lecture, copie, relecture", "encodage, conservation, restitution", "attention, sommeil, examen"], bonne: 2, explication: "L'examen évalue surtout la dernière." },
      { q: "Un numéro entendu puis oublié une minute plus tard était dans la mémoire :", choix: ["à court terme", "à long terme", "sémantique", "heuristique"], bonne: 0, explication: "Durée et capacité limitées." },
      { q: "Selon Miller (1956), la mémoire immédiate retient environ :", choix: ["deux éléments", "vingt éléments", "cent éléments", "sept éléments"], bonne: 3, explication: "D'où l'intérêt de regrouper." },
      { q: "Dans un schéma conceptuel, chaque flèche porte :", choix: ["une couleur au hasard", "un verbe qui nomme la relation", "un numéro de page", "le nom de l'auteur"], bonne: 1, explication: "Le schéma peut ainsi se lire à voix haute." },
      { q: "La carte mentale est un schéma :", choix: ["conceptuel", "imagé", "heuristique", "comptable"], bonne: 2, explication: "Un thème central et des branches." },
      { q: "Une caractéristique pré-attentive est :", choix: ["un signe perçu avant même la lecture", "un test passé avant le cours", "une question posée à l'enseignant", "une fiche écrite la veille"], bonne: 0, explication: "Taille, couleur, forme, espace." },
      { q: "Reconnaître une réponse en relisant sa fiche prouve :", choix: ["que l'on est prêt pour l'examen", "que la conservation est parfaite", "que la fiche est complète", "que l'on reconnaît, pas que l'on sait restituer"], bonne: 3, explication: "Il faut se tester sur feuille blanche." },
      { q: "Pour reformuler sans copier, il vaut mieux :", choix: ["garder le texte sous les yeux", "fermer le document avant d'écrire", "remplacer trois mots par des synonymes", "supprimer la référence"], bonne: 1, explication: "Puis comparer et citer la source." },
      { q: "Grouper dix idées en trois familles aide surtout parce que :", choix: ["le correcteur compte les familles", "les listes sont interdites", "la mémoire immédiate est limitée", "trois est un nombre pair"], bonne: 2, explication: "On retient des blocs, pas des éléments isolés." },
      { q: "Combien de couleurs conseille-t-on au maximum sur une fiche ?", choix: ["Trois, avec un sens fixe", "Une par ligne", "Six au minimum", "Aucune"], bonne: 0, explication: "Si tout est marqué, rien ne ressort." },
    ],
  },

  8: {
    titre: "Résoudre un problème et exercer sa pensée critique",
    description: "QQOQCCP, cinq pourquoi, diagramme d'Ishikawa, brainstorming, problématique, induction et déduction, sept raisonnements : cours et exercices corrigés.",
    resume: md`
## L'essentiel — Résolution de problèmes et pensée critique

- Un problème est un **écart** entre la situation observée et la situation souhaitée.
- Cinq étapes : identifier, analyser les causes, imaginer, choisir, planifier et évaluer.
- **QQOQCCP** : qui, quoi, où, quand, comment, combien, pourquoi.
- Causes : **cinq pourquoi** et **diagramme d'Ishikawa** (5M : main-d'œuvre, matière, matériel, méthode, milieu).
- **Remue-méninges** (Osborn) : quantité d'abord, critique après.
- Choix : tableau de critères ; leur poids peut changer le résultat.
- Question de recherche : précise, claire, pertinente, originale, réaliste.
- **Déduction** : règle vers cas, conclusion certaine. **Induction** : cas vers règle, conclusion probable.
- Autres raisonnements : analogie, absurde, dialectique, concessif, a fortiori.
- Pensée critique : fait ou opinion, source, preuve, autre explication. Corrélation n'est pas causalité.
`,
    exercices: md`
### Exercice 2 — Reconnaître le raisonnement

Nommez le raisonnement :

1. « Tous les étudiants du groupe B passent l'oral lundi. Ilyas est dans le groupe B. Il passe donc l'oral lundi. »
2. « Trois boutiques de la rue ont fermé cette année. Le commerce du quartier va mal. »
3. « Si dormir suffisait pour réussir, les examens seraient inutiles. »
4. « Certes, le bus est lent, mais il reste le moyen le moins cher. »
5. « Un mémoire est comme une maison : sans fondations, il s'écroule. »
6. « Elle a traduit un contrat de vingt pages ; elle peut à plus forte raison traduire ce courriel. »

<details><summary>Voir le corrigé</summary>

1. **Déductif** : règle générale, cas, conclusion certaine.
2. **Inductif** : des cas vers une règle. La conclusion est fragile, car trois boutiques ne représentent pas tout le quartier.
3. **Par l'absurde** : la conséquence est inacceptable, donc l'idée de départ est fausse.
4. **Concessif** : on accorde un point et on maintient sa position.
5. **Par analogie** : comparaison entre deux domaines.
6. **A fortiori** : ce qui vaut pour le difficile vaut pour le facile.

</details>

### Exercice 3 — Les cinq pourquoi

Une boulangerie de Safi jette chaque soir 60 pains. Remontez à une cause sur laquelle le gérant peut agir.

<details><summary>Voir le corrigé</summary>

*Pourquoi jette-t-on 60 pains ?* La production dépasse les ventes. *Pourquoi ?* On cuit chaque jour la même quantité. *Pourquoi ?* Le boulanger ne connaît pas les ventes par jour. *Pourquoi ?* Personne ne les note. *Pourquoi ?* Aucun outil n'a été prévu à la caisse.

**Cause utile** : l'absence de relevé quotidien. **Action** : noter les ventes par jour pendant un mois, puis adapter la cuisson. Remarquez que la première idée, « baisser le prix le soir », traitait l'effet et non la cause.

</details>

### Exercice 4 — Remplir un diagramme en 5M

Un restaurant de Nador reçoit des plaintes : les plats arrivent froids. Donnez une cause possible par famille, puis dites comment vérifier la plus probable.

<details><summary>Voir le corrigé</summary>

- **Main-d'œuvre** : un seul serveur le vendredi.
- **Matière** : assiettes froides, aliments sortis trop tôt du réfrigérateur.
- **Matériel** : lampe chauffante en panne.
- **Méthode** : tous les plats d'une table attendent le dernier.
- **Milieu** : cuisine éloignée de la terrasse.

**Vérification** : mesurer pendant trois jours le temps entre la sortie de cuisson et l'arrivée à table. Si l'attente en cuisine est longue, la cause est la méthode ; si c'est le trajet, c'est le milieu.

</details>

### Exercice 5 — Améliorer une question de recherche

Dites ce qui ne va pas, puis réécrivez : a) « L'eau au Maroc. » b) « Le tourisme est-il bien ? » c) « Comment supprimer la pauvreté dans le monde ? »

<details><summary>Voir le corrigé</summary>

a) C'est un **thème**, pas une question. Version corrigée : « Comment les agriculteurs du Souss adaptent-ils leurs cultures au manque d'eau ? »

b) Question **vague** : « bien » n'est pas mesurable. Version corrigée : « Le tourisme crée-t-il des emplois stables à Chefchaouen ? »

c) Question **irréaliste** pour un étudiant. Version corrigée : « Quel effet une coopérative féminine a-t-elle sur le revenu des familles d'un village ? »

</details>

### Exercice 6 — Démonter un argument

« Depuis que la faculté a ouvert une cafétéria, les notes ont augmenté. La cafétéria améliore donc les résultats. » Critiquez cet argument en six à huit lignes.

<details><summary>Voir le corrigé</summary>

L'argument confond **corrélation** et **causalité**. Deux faits se suivent dans le temps ; rien ne prouve que le premier a produit le second.

D'autres explications sont possibles : des sujets plus faciles, un nouveau tutorat, une promotion différente. Une cause commune peut aussi exister, comme un budget plus élevé pour toute la vie étudiante.

Pour trancher, il faudrait comparer avec une faculté semblable **sans** cafétéria, ou comparer les résultats de ceux qui la fréquentent et des autres. En attendant, on peut écrire : « L'ouverture de la cafétéria s'accompagne d'une hausse des notes », mais pas « elle provoque ».

</details>
`,
    qcm: [
      { q: "Un problème se définit comme :", choix: ["une solution qui manque", "un écart entre la situation observée et la situation souhaitée", "une opinion négative", "une question sans intérêt"], bonne: 1, explication: "On le formule si possible avec un chiffre." },
      { q: "La première étape de la résolution d'un problème est :", choix: ["choisir une solution", "planifier l'action", "faire un budget", "l'identifier et le formuler"], bonne: 3, explication: "Chercher la solution trop tôt est l'erreur classique." },
      { q: "Le QQOQCCP sert à :", choix: ["décrire complètement une situation", "noter des solutions", "calculer un coût", "rédiger une conclusion"], bonne: 0, explication: "Sept questions, de « qui » à « pourquoi »." },
      { q: "Le diagramme en arête de poisson a été créé par :", choix: ["Alex Osborn", "Tony Buzan", "Kaoru Ishikawa", "George Miller"], bonne: 2, explication: "On l'appelle aussi diagramme causes-effets." },
      { q: "Lequel ne fait pas partie des 5M ?", choix: ["Méthode", "Motivation", "Milieu", "Matériel"], bonne: 1, explication: "Les deux autres sont la main-d'œuvre et la matière." },
      { q: "Pendant un remue-méninges, il est interdit de :", choix: ["proposer une idée étonnante", "compléter l'idée d'un autre", "produire beaucoup d'idées", "critiquer les idées"], bonne: 3, explication: "Le tri se fait après." },
      { q: "Partir d'une règle générale pour conclure sur un cas, c'est :", choix: ["déduire", "induire", "comparer par analogie", "concéder"], bonne: 0, explication: "La conclusion est certaine si la règle est vraie." },
      { q: "« Les cinq élèves interrogés aiment le module, donc tous l'aiment » est une :", choix: ["déduction correcte", "concession", "généralisation hâtive", "preuve par l'absurde"], bonne: 2, explication: "Cinq cas ne suffisent pas." },
      { q: "« Il est vrai que c'est cher ; c'est pourtant nécessaire » est un raisonnement :", choix: ["inductif", "concessif", "par analogie", "a fortiori"], bonne: 1, explication: "On accorde un point, puis on maintient sa position." },
      { q: "Deux phénomènes augmentent ensemble. On peut affirmer :", choix: ["que le premier cause le second", "que le second cause le premier", "qu'ils n'ont aucun lien", "qu'ils sont corrélés"], bonne: 3, explication: "La causalité demande une preuve supplémentaire." },
      { q: "Ne chercher que les informations qui donnent raison, c'est :", choix: ["le biais de confirmation", "la pensée critique", "le raisonnement déductif", "l'esprit de synthèse"], bonne: 0, explication: "Le remède : chercher un contre-exemple." },
      { q: "Une bonne question de recherche est :", choix: ["la plus large possible", "sans rapport avec des faits", "précise, claire et réaliste", "une question à réponse évidente"], bonne: 2, explication: "Elle est aussi pertinente et originale." },
    ],
  },

  9: {
    titre: "Les écrits universitaires",
    description: "Écrits universitaires : analyse du sujet, problématique, plans dialectique et analytique, introduction, conclusion, résumé, note de synthèse et commentaire.",
    resume: md`
## L'essentiel — Les écrits universitaires

- Exercices : dissertation, commentaire, résumé, compte rendu, note de synthèse, cas pratique, rapport.
- Analyse du sujet : mots-clés définis, délimitation, forme de la question, remue-méninges.
- **Problématique** : question précise qui révèle une tension.
- Plans : dialectique (oui / mais), analytique (constat, causes, conséquences, solutions), thématique, comparatif ; parties équilibrées.
- Paragraphe : idée, explication, exemple, mini-conclusion.
- **Introduction** : accroche, définitions, problématique, annonce du plan ; **conclusion** : réponse + ouverture ; transitions.
- Résumé : ordre et point de vue de l'auteur, rien ajouté, nombre de mots ; synthèse : plan thématique, objectivité, documents cités.
- Dossier : page de garde, sommaire, introduction, développement, conclusion, bibliographie, annexes.
- Le correcteur juge la compréhension du sujet, le plan, les exemples et la langue.
`,
    exercices: md`
### Exercice 2 — Choisir le plan

Quel type de plan convient ? a) « Faut-il augmenter le salaire minimum ? » ; b) « Le chômage des jeunes diplômés au Maroc » ; c) « Comparez la SARL et la SA » ; d) « Les enjeux de l'eau pour l'économie marocaine ».

<details><summary>Voir le corrigé</summary>

a) Dialectique (débat). b) Analytique (constat et causes, conséquences, solutions). c) Comparatif (points communs, différences). d) Thématique (enjeux agricoles, industriels, sociaux) ou analytique.

</details>

### Exercice 3 — Corriger une introduction

« Dans cette dissertation nous allons parler de l'inflation. L'inflation c'est quand les prix augmentent. Il y a beaucoup de choses à dire. » Identifiez les défauts et réécrivez.

<details><summary>Voir le corrigé</summary>

Défauts : pas d'accroche, définition imprécise, pas de problématique, pas d'annonce de plan, style oral. Réécriture : « En quelques mois, la hausse des prix alimentaires et de l'énergie a pesé sur le budget des ménages. L'inflation, hausse générale et durable du niveau des prix, n'est pourtant pas toujours néfaste. Faut-il donc la combattre à tout prix ? Nous verrons ses coûts pour les ménages et les entreprises (I), avant d'examiner les limites des politiques qui cherchent à la réduire (II). »

</details>

### Exercice 4 — Rédiger un paragraphe argumenté

Sujet : « Le travail à côté des études nuit-il à la réussite ? » Rédigez un paragraphe en quatre phrases qui défend l'idée que ce travail peut être utile. Nommez chaque étape.

<details><summary>Voir le corrigé</summary>

- **Idée** : « Un emploi à temps partiel développe d'abord des compétences que l'amphi n'enseigne pas. »
- **Explication** : « L'étudiant apprend à respecter des horaires, à parler à des clients et à régler des désaccords. »
- **Exemple** : « Ainsi, une étudiante qui tient la caisse d'une librairie à Rabat le samedi s'exerce à l'accueil et aux calculs rapides. »
- **Mini-conclusion** : « Ce travail devient donc un atout, tant que sa durée laisse assez de temps aux révisions. »

La réserve finale prépare la seconde partie du devoir, qui traitera des limites.

</details>

### Exercice 5 — Résoudre un cas pratique de méthode

Une enseignante distribue ce sujet : « Un étudiant de 17 ans achète à crédit un téléphone à 9 000 DH. Ses parents refusent de payer. Que peuvent-ils faire ? » Sans chercher la règle de droit exacte, écrivez le **squelette** de la réponse.

<details><summary>Voir le corrigé</summary>

1. **Faits** : une personne mineure a conclu un contrat de vente à crédit d'un montant de 9 000 DH ; ses parents ne l'ont pas autorisé.
2. **Problème** : un contrat conclu par un mineur sans l'accord de ses parents est-il valable ?
3. **Règle** : énoncer le principe sur la capacité, avec sa source (Code de la famille, Dahir des obligations et contrats).
4. **Application** : relier chaque condition de la règle aux faits, notamment l'âge, l'absence d'autorisation et le montant.
5. **Conclusion** : répondre en une phrase à la question posée, « que peuvent faire les parents ? ».

Le squelette seul rapporte déjà des points : il prouve que l'on sait **appliquer** une règle, et pas seulement la réciter.

</details>

### Exercice 6 — Répartir son temps

Une épreuve de 3 heures comprend une question de cours sur 6 points et une dissertation sur 14 points. Vous gardez 15 minutes de relecture. Combien de temps consacrez-vous à chaque partie ?

<details><summary>Voir le corrigé</summary>

Temps utile : 180 − 15 = **165 minutes** pour 20 points, soit 8,25 minutes par point.

- Question de cours : 6 × 8,25 = 49,5, soit environ **50 minutes**.
- Dissertation : 14 × 8,25 = 115,5, soit environ **1 h 55**, dont 35 minutes de brouillon.

Commencez par la question de cours si vous la maîtrisez : elle met en confiance. Mais arrêtez-vous à 50 minutes, même si elle n'est pas parfaite.

</details>
`,
    qcm: [
      { q: "La première étape face à un sujet de dissertation est :", choix: ["Rédiger directement", "Écrire la conclusion", "Analyser et définir les mots-clés", "Recopier le cours"], bonne: 2, explication: "Pour éviter le hors-sujet." },
      { q: "Un plan dialectique convient surtout à un sujet :", choix: ["De débat (« faut-il… »)", "Descriptif", "De calcul", "De comparaison"], bonne: 0, explication: "Thèse, antithèse, éventuel dépassement." },
      { q: "L'introduction comprend notamment :", choix: ["La conclusion", "Uniquement une citation", "Les exemples détaillés", "Accroche, définitions, problématique, annonce du plan"], bonne: 3, explication: "Environ 10 % du devoir." },
      { q: "La problématique est :", choix: ["Le titre du sujet recopié", "La question centrale qui révèle une tension", "Une liste d'idées", "La bibliographie"], bonne: 1, explication: "Fil conducteur du devoir." },
      { q: "Dans un résumé, il faut :", choix: ["Donner son avis", "Ajouter des exemples", "Respecter l'ordre des idées de l'auteur", "Recopier des phrases"], bonne: 2, explication: "Fidélité au texte." },
      { q: "La note de synthèse doit être :", choix: ["Objective et organisée par thèmes", "Personnelle et engagée", "Un résumé de chaque document l'un après l'autre", "Sans référence aux documents"], bonne: 0, explication: "Elle croise les documents." },
      { q: "Une conclusion comporte :", choix: ["Un nouveau développement", "L'annonce du plan", "Les définitions", "Une réponse à la problématique et une ouverture"], bonne: 3, explication: "L'ouverture doit rester liée au sujet." },
      { q: "Un paragraphe argumentatif suit le schéma :", choix: ["Exemple seul", "Idée, explication, exemple, mini-conclusion", "Question, question, question", "Citation, citation"], bonne: 1, explication: "Structure claire." },
      { q: "Les transitions servent à :", choix: ["Allonger la copie", "Remplacer la conclusion", "Montrer le fil du raisonnement entre les parties", "Poser des questions au correcteur"], bonne: 2, explication: "Bilan de la partie et annonce de la suivante." },
      { q: "Le temps de relecture conseillé pour une épreuve de 2 heures est d'environ :", choix: ["10 minutes", "0 minute", "1 heure", "2 minutes"], bonne: 0, explication: "Orthographe, chiffres, cohérence." },
      { q: "Dans un dossier, la bibliographie se place :", choix: ["sur la page de garde", "avant le sommaire", "au milieu du développement", "après la conclusion"], bonne: 3, explication: "Suivie, s'il y en a, des annexes." },
      { q: "Le cas pratique suit l'ordre :", choix: ["règle, conclusion, faits, problème", "faits, problème, règle, application, conclusion", "accroche, thèse, antithèse, synthèse", "problème, avis personnel, exemples"], bonne: 1, explication: "Il s'agit d'appliquer une règle, pas de la réciter." },
    ],
  },
};

export default chapitres;
