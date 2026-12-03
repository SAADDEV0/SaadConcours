// Droit des transactions électroniques (Droit S2) — compléments par chapitre : description SEO, résumé, exercices 2 et 3, QCM.
const md = String.raw;

const chapitres = {
  1: {
    titre: "Les transactions électroniques : notion, enjeux et sources",
    description: "Transactions électroniques au Maroc : définition de la loi 43-20, neutralité technologique, sources (DOC, lois 53-05, 31-08, 09-08) et autorités.",
    resume: md`
## L'essentiel — Notion, enjeux et sources

- **Transaction électronique** (loi 43-20, article 2) : échange, correspondance, contrat ou acte conclu ou exécuté **en tout ou en partie** par voie électronique.
- **Voie électronique** : tout moyen numérique, magnétique, optique, sans fil… ; principe de **neutralité technologique**.
- Quatre risques : identité, intégrité, consentement, date et preuve ; s'y ajoutent la protection du consommateur et des données.
- Sources : DOC complété par la **loi 53-05** (2007) ; **loi 43-20** (BO du 18 mars 2021) ; lois **31-08**, **09-08** ; Code pénal 607-3 à 607-11 (**loi 07-03**) ; **loi 05-20**.
- Le titre II de la loi 53-05 (signature sécurisée, certification) est **abrogé** par l'article 83 de la loi 43-20.
- Autorités : **DGSSI** (services de confiance, cybersécurité), **CNDP** (données), **ANRT** (télécoms, « .ma »), **Bank Al-Maghrib** (paiement), juge.
- Principes : **équivalence fonctionnelle**, **non-discrimination** du document électronique, **graduation** simple / avancé / qualifié.
- Méthode : qualifier, identifier les parties, formation, forme et preuve, protections spéciales, conclusion.
`,
    exercices: md`
### Exercice 2 — Quel texte s'applique ?

Pour chaque situation, indiquez le ou les textes marocains à consulter : 1) un étudiant de Meknès achète un ordinateur sur un site marocain ; 2) une banque fait signer un contrat de crédit à la consommation sur tablette ; 3) un pirate s'introduit dans le système de gestion d'une clinique de Marrakech ; 4) une société de Tanger veut faire reconnaître la signature délivrée par un prestataire étranger ; 5) une agence de voyages envoie des SMS publicitaires à des numéros achetés.

<details><summary>Voir le corrigé</summary>

1) Articles 65-1 à 65-7 du DOC et loi 31-08 (vente à distance, rétractation), loi 09-08 pour les données. 2) DOC (articles 2-1 et 417-1 à 417-3), loi 43-20 pour le niveau de signature (l'article 2-1 vise expressément les actes des établissements de crédit) et loi 31-08 pour le crédit à la consommation. 3) Code pénal, articles 607-3 et suivants (accès frauduleux, atteinte aux données) ; la loi 09-08 pour la sécurité des données de santé, qui sont des données sensibles. 4) Loi 43-20, article 36 : reconnaissance par un accord multilatéral ou bilatéral. 5) Loi 09-08, article 10 (prospection directe sans consentement préalable) et articles 59 et 61 pour les sanctions.

</details>

### Exercice 3 — Dissertation : plan détaillé

Proposez un plan pour le sujet : « L'équivalence entre le papier et l'électronique en droit marocain ».

<details><summary>Voir le corrigé</summary>

I. Une équivalence affirmée : A. L'écrit électronique admis pour la validité et la preuve (articles 2-1, 417 et 417-1 du DOC) ; B. La signature électronique reconnue (article 417-2, loi 43-20, article 7 : non-discrimination). II. Une équivalence conditionnée et graduée : A. Des conditions communes (identification, intégrité, conservation) ; B. Des niveaux de confiance et des exclusions (signature qualifiée et horodatage qualifié pour la date certaine, article 417-3 ; actes du Code de la famille et sûretés exclus par l'article 2-1). Conclusion : une équivalence technique qui dépend du prestataire et de l'appréciation du juge.

</details>
`,
    qcm: [
      { q: "Selon la loi 43-20, une transaction est électronique lorsqu'elle est conclue ou exécutée par voie électronique :", choix: ["Entièrement", "En tout ou en partie", "Uniquement par internet", "Uniquement entre professionnels"], bonne: 1, explication: "Article 2 : en tout ou en partie." },
      { q: "Le principe de neutralité technologique signifie que la loi :", choix: ["Interdit les nouvelles technologies", "Ne vise aucune technologie précise", "Favorise internet", "Ne s'applique qu'aux SMS"], bonne: 1, explication: "La définition de la voie électronique couvre tout moyen numérique ou similaire." },
      { q: "La loi qui a inséré les articles 65-1 à 65-7 dans le DOC est la loi :", choix: ["43-20", "53-05", "31-08", "09-08"], bonne: 1, explication: "Loi relative à l'échange électronique de données juridiques (2007)." },
      { q: "Le titre II de la loi 53-05 sur la signature sécurisée et la certification :", choix: ["Est toujours en vigueur", "A été abrogé par la loi 43-20", "A été transféré au Code pénal", "N'a jamais été publié"], bonne: 1, explication: "Article 83 de la loi 43-20." },
      { q: "L'autorité nationale des services de confiance est :", choix: ["La CNDP", "L'ANRT", "La DGSSI", "Bank Al-Maghrib"], bonne: 2, explication: "Désignée par le décret d'application de la loi 43-20." },
      { q: "La CNDP est compétente pour :", choix: ["Agréer les prestataires de signature", "Contrôler les traitements de données personnelles", "Gérer les noms de domaine", "Réguler les banques"], bonne: 1, explication: "Loi 09-08." },
      { q: "La loi 43-20 entre en vigueur :", choix: ["Le jour de sa promulgation", "À la publication des textes pris pour son application", "Le 1er janvier 2020", "Six mois après le vote"], bonne: 1, explication: "Article 84 de la loi." },
      { q: "Le principe d'équivalence fonctionnelle exige que l'écrit électronique :", choix: ["Soit imprimé", "Remplisse les mêmes fonctions que l'écrit papier", "Soit toujours signé de manière qualifiée", "Soit enregistré au tribunal"], bonne: 1, explication: "Identification de l'auteur et intégrité, articles 417-1 et 417-2 du DOC." },
      { q: "Les atteintes aux systèmes de traitement automatisé des données sont réprimées par :", choix: ["Les articles 607-3 à 607-11 du Code pénal", "Le DOC", "La loi 31-08", "La loi 43-20 uniquement"], bonne: 0, explication: "Chapitre ajouté par la loi 07-03." },
      { q: "Quand une loi spéciale ne règle pas une question, on applique :", choix: ["Le Code civil français", "Le DOC comme droit commun", "Le règlement intérieur du site", "Aucune règle"], bonne: 1, explication: "Le DOC reste le droit commun des obligations." },
    ],
  },
  2: {
    titre: "La formation du contrat électronique",
    description: "Contrat électronique au Maroc : articles 65-1 à 65-7 du DOC, sept mentions de l'offre, publicité, vérification, confirmation et accusé de réception.",
    resume: md`
## L'essentiel — La formation du contrat électronique

- Chapitre premier bis du DOC (loi 53-05) : **articles 65-1 à 65-7**.
- 65-1 : validité régie par le **droit commun** (capacité, consentement, objet, cause) sous réserve du chapitre bis.
- 65-2 : articles **23 à 30 et 32** (offre et acceptation classiques) **non applicables**.
- 65-3 : courriel possible si le destinataire l'a **accepté expressément** ; entre professionnels, adresse communiquée suffit.
- 65-4 : offre d'un professionnel = **7 mentions** (caractéristiques, conditions, étapes, correction des erreurs, langues, archivage, règles professionnelles) ; sinon **simple publicité** qui n'engage pas.
- Durée : celle fixée dans l'offre, sinon **tant qu'elle est accessible du fait de l'offrant**.
- 65-5 : **vérifier et corriger** la commande et le prix total, **confirmer**, puis **accusé de réception** sans délai injustifié par voie électronique.
- Messages **réputés reçus** quand le destinataire **peut y avoir accès**.
- 65-6 : formulaire détachable électronique ; 65-7 : pluralité d'originaux satisfaite si chaque partie dispose d'un exemplaire ou y a accès.
`,
    exercices: md`
### Exercice 2 — Offre ou publicité ?

Un agent immobilier de Kénitra publie sur son site une annonce : « Appartement de 85 m², 720 000 DH, contactez-nous ». Un internaute répond par courriel : « J'accepte votre offre, je l'achète ». L'agent a-t-il conclu un contrat ?

<details><summary>Voir le corrigé</summary>

L'annonce est faite à titre professionnel par voie électronique, mais elle ne contient pas les mentions de l'article 65-4 (conditions de vente, étapes de conclusion, outils de correction, langues…). Elle reste une **simple publicité** et n'engage pas son auteur. Le courriel de l'internaute est au mieux une offre d'achat ; aucun contrat n'est formé. De plus, une vente immobilière obéit à des règles de forme propres (acte établi par un professionnel habilité), que la voie électronique ne supprime pas.

</details>

### Exercice 3 — L'accusé de réception tardif

Un client d'Oujda confirme le 10 mai une commande de 1 200 DH après avoir vérifié son panier. Le site n'envoie l'accusé de réception que le 25 mai et refuse ensuite de livrer, en soutenant que le contrat n'était pas formé avant l'accusé de réception. Qu'en pensez-vous ?

<details><summary>Voir le corrigé</summary>

L'article 65-5 fait de l'accusé de réception une **obligation** de l'offrant (sans délai injustifié, par voie électronique), non une condition de formation. La confirmation, intervenue après vérification, était accessible au vendeur le 10 mai : le contrat est formé à cette date. Le retard de quinze jours est une faute du professionnel, qui ne peut s'en prévaloir pour refuser d'exécuter. Le client peut exiger la livraison ou, en cas de vente à distance, invoquer aussi les délais d'exécution de la loi 31-08.

</details>
`,
    qcm: [
      { q: "Le contrat conclu sous forme électronique est régi par les articles :", choix: ["1 à 22 du DOC", "65-1 à 65-7 du DOC", "417-1 à 417-3 seulement", "443 à 448 du DOC"], bonne: 1, explication: "Chapitre premier bis ajouté par la loi 53-05." },
      { q: "Selon l'article 65-2, ne s'appliquent pas au contrat électronique les articles :", choix: ["2 à 10", "23 à 30 et 32", "77 et 78", "230 à 235"], bonne: 1, explication: "Règles classiques de l'offre et de l'acceptation." },
      { q: "Une proposition électronique qui ne contient pas toutes les mentions de l'article 65-4 est :", choix: ["Nulle de plein droit", "Une simple publicité qui n'engage pas son auteur", "Une offre valable un mois", "Une promesse de vente"], bonne: 1, explication: "Dernier alinéa de l'article 65-4." },
      { q: "À défaut de durée précisée, l'offre électronique engage son auteur :", choix: ["Huit jours", "Tant qu'elle est accessible par voie électronique de son fait", "Jusqu'à la première commande", "Un an"], bonne: 1, explication: "Article 65-4, alinéa 2." },
      { q: "Avant de confirmer, le destinataire de l'offre doit pouvoir :", choix: ["Négocier le prix", "Vérifier le détail de sa commande et son prix total et corriger ses erreurs", "Consulter un avocat", "Payer d'avance"], bonne: 1, explication: "Article 65-5, alinéa 1." },
      { q: "L'accusé de réception de l'acceptation doit être envoyé :", choix: ["Par lettre recommandée", "Sans délai injustifié et par voie électronique", "Dans les trente jours", "Seulement si le client le demande"], bonne: 1, explication: "Article 65-5, alinéa 2." },
      { q: "Un message est réputé reçu lorsque son destinataire :", choix: ["L'a lu", "Peut y avoir accès", "L'a imprimé", "Y a répondu"], bonne: 1, explication: "Article 65-5, dernier alinéa." },
      { q: "Entre professionnels, des informations peuvent être transmises par courriel :", choix: ["Jamais", "Dès lors qu'ils ont communiqué leur adresse électronique", "Seulement avec signature qualifiée", "Avec l'accord de la CNDP"], bonne: 1, explication: "Article 65-3, alinéa 3." },
      { q: "L'exigence d'une pluralité d'originaux est satisfaite pour un acte électronique si :", choix: ["Il est imprimé en deux exemplaires", "Chaque partie peut disposer d'un exemplaire ou y avoir accès", "Il est déposé au greffe", "Il est signé deux fois"], bonne: 1, explication: "Article 65-7." },
      { q: "L'erreur commise par un acheteur en ligne relève :", choix: ["Uniquement de la loi 43-20", "Aussi du droit commun des vices du consentement", "D'aucune règle", "Du Code pénal"], bonne: 1, explication: "Article 65-1 : renvoi aux règles générales." },
    ],
  },
  3: {
    titre: "L'écrit électronique et la preuve",
    description: "Écrit et preuve électroniques au Maroc : articles 2-1, 417 à 417-3, 425, 426, 440 et 443 du DOC, actes exclus, date certaine et conflits de preuve.",
    resume: md`
## L'essentiel — L'écrit électronique et la preuve

- Écrit de **validité** (sans lui, nullité) ≠ écrit de **preuve** ; article **443** : écrit exigé au-delà de **10 000 DH**, éventuellement électronique.
- Article **2-1** : l'écrit de validité peut être électronique (conditions des articles 417-1 et 417-2) ; mention manuscrite possible si seul le signataire peut l'apposer.
- **Exclus** : actes du **Code de la famille** ; actes sous seing privé de **sûretés**, sauf actes **professionnels** et actes des **établissements de crédit**.
- Article **417** : preuve littérale quel que soit le support ; conflit tranché **par tous moyens** à défaut de convention.
- Article **417-1** : même force probante que le papier si **auteur identifié** et **intégrité** garantie à l'établissement et à la conservation.
- Article **417-2** : la signature **identifie** et **exprime le consentement** ; électronique : procédé fiable lié à l'acte.
- Article **417-3** : signature **qualifiée** = fiabilité présumée ; qualifiée **+ horodatage qualifié** = force d'un acte **légalisé à date certaine**.
- Loi 43-20 : « sécurisée » remplacé par « **qualifiée** » (articles 76 et 77) ; article **425 6°** date certaine ; **440** copies admises.
`,
    exercices: md`
### Exercice 2 — Le prêt entre amis prouvé par WhatsApp

Karim a prêté 15 000 DH à Youssef par virement. Aucun contrat n'a été signé, mais Youssef a écrit sur une messagerie : « Merci pour les 15 000, je te les rends en juin ». Karim peut-il prouver le prêt ?

<details><summary>Voir le corrigé</summary>

Au-delà de 10 000 DH, l'article 443 exige un écrit ; le témoignage seul est exclu. Le message est un écrit électronique (article 417 : tout signe intelligible quel que soit le support). Il vaut comme écrit si son auteur est identifié (compte de Youssef, numéro de téléphone) et si son intégrité est garantie (conservation sans modification, éventuellement constat d'huissier de justice sur le téléphone). Combiné avec la preuve du virement, il permet de prouver le prêt ; le juge apprécie la fiabilité de l'ensemble.

</details>

### Exercice 3 — Vrai ou faux ?

1) Un acte de mariage peut être conclu par signature électronique qualifiée. 2) Une signature électronique simple est irrecevable en justice. 3) Un acte signé de manière qualifiée et horodaté de manière qualifiée a date certaine. 4) En cas de conflit entre un écrit papier et un écrit électronique, le papier l'emporte.

<details><summary>Voir le corrigé</summary>

1) Faux : les actes relevant du Code de la famille sont exclus par l'article 2-1. 2) Faux : son effet ne peut être refusé au seul motif qu'elle est électronique ou non qualifiée (loi 43-20, article 7) ; sa fiabilité doit être prouvée. 3) Vrai : article 417-3, dans sa rédaction issue de la loi 43-20. 4) Faux : le juge statue par tous moyens, quel que soit le support (article 417).

</details>
`,
    qcm: [
      { q: "Au-delà de quel montant une convention doit-elle être prouvée par écrit selon l'article 443 du DOC ?", choix: ["1 000 DH", "5 000 DH", "10 000 DH", "50 000 DH"], bonne: 2, explication: "L'écrit peut être électronique depuis la loi 53-05." },
      { q: "L'article 417-1 subordonne la force probante de l'écrit électronique à :", choix: ["Un dépôt au greffe", "L'identification de son auteur et la garantie de son intégrité", "Une signature qualifiée", "Une traduction en arabe"], bonne: 1, explication: "Deux conditions cumulatives." },
      { q: "Sont exclus de la forme électronique par l'article 2-1 :", choix: ["Les contrats de vente", "Les actes relevant du Code de la famille", "Les baux commerciaux", "Les contrats de travail"], bonne: 1, explication: "Ainsi que certaines sûretés sous seing privé." },
      { q: "Une sûreté sous seing privé peut être électronique si elle est établie :", choix: ["Entre membres d'une même famille", "Pour les besoins d'une profession ou par un établissement de crédit", "Pour moins de 10 000 DH", "Jamais"], bonne: 1, explication: "Exceptions de l'article 2-1, alinéa 3, complété par la loi 43-20." },
      { q: "La fiabilité d'un procédé de signature électronique est présumée lorsque la signature est :", choix: ["Simple", "Avancée", "Qualifiée", "Scannée"], bonne: 2, explication: "Article 417-3, alinéa 1, modifié par la loi 43-20." },
      { q: "Un acte a la force d'un acte à signature légalisée et à date certaine s'il porte :", choix: ["Une signature avancée", "Une signature qualifiée et un horodatage qualifié", "Un cachet simple", "Une capture d'écran"], bonne: 1, explication: "Article 417-3, alinéa 3, réécrit par l'article 76 de la loi 43-20." },
      { q: "Le mot « sécurisée » dans les articles 417-3, 425 et 426 du DOC a été remplacé par :", choix: ["Certifiée", "Qualifiée", "Avancée", "Authentique"], bonne: 1, explication: "Article 77 de la loi 43-20." },
      { q: "En cas de conflit de preuve littérale sans convention des parties, le juge statue :", choix: ["En faveur du papier", "En faveur de l'électronique", "Par tous moyens, quel que soit le support", "En faveur du demandeur"], bonne: 2, explication: "Article 417, dernier alinéa." },
      { q: "La signature, selon l'article 417-2, a pour fonctions :", choix: ["D'identifier son auteur et d'exprimer son consentement", "De dater l'acte", "De rendre l'acte authentique dans tous les cas", "De chiffrer le document"], bonne: 0, explication: "Devant un officier public, elle confère en outre l'authenticité." },
      { q: "Les copies d'un acte électronique sont admises en preuve si notamment :", choix: ["Elles sont imprimées en couleur", "Le procédé de conservation permet à chaque partie d'en disposer ou d'y avoir accès", "Elles sont certifiées par la CNDP", "Elles datent de moins d'un an"], bonne: 1, explication: "Article 440 du DOC." },
    ],
  },
  4: {
    titre: "La signature électronique et les services de confiance",
    description: "Loi 43-20 : signature électronique simple, avancée et qualifiée, cachet, horodatage, envoi recommandé électronique et authentification de site.",
    resume: md`
## L'essentiel — Signature électronique et services de confiance

- **Services de confiance** (article 3) : signatures, cachets, horodatage, envoi recommandé, certificats (dont authentification de site), validation, conservation.
- Mécanisme : **clé privée** (données de création) + **clé publique** (données de validation) + **empreinte** + **certificat** qui rattache la clé à une personne.
- Signature **simple** : procédé fiable d'identification lié à l'acte, exprimant le consentement.
- Signature **avancée** (article 5) : propre au signataire, l'identifie, contrôle exclusif, certificat ou équivalent, **modification ultérieure détectable**.
- Signature **qualifiée** (article 6) : avancée + **dispositif qualifié** (article 8) + **certificat qualifié** d'un **prestataire agréé** (article 9) ; fiabilité **présumée**.
- **Non-discrimination** : effet non refusable au seul motif de la forme électronique ou de l'absence de qualification (articles 7, 16, 25, 29).
- **Cachet** = outil des **personnes morales** ; qualifié : présomption d'**intégrité** et d'**origine** (article 15).
- **Horodatage qualifié** (article 24) : horloge liée au temps universel coordonné ; présomption d'exactitude de la date et d'intégrité.
- **Envoi recommandé électronique qualifié** (article 28) : présomption d'intégrité, d'envoi, de réception et de dates ; **authentification de site** par certificat qualifié (articles 30-31).
`,
    exercices: md`
### Exercice 2 — Classer les signatures

Classez : 1) un PDF dans lequel on a collé l'image scannée d'une signature ; 2) une acceptation par code reçu par SMS après connexion à un compte personnel ; 3) une signature avec certificat logiciel d'un prestataire non agréé, qui rend détectable toute modification ; 4) une signature sur carte certifiée avec certificat qualifié d'un prestataire agréé.

<details><summary>Voir le corrigé</summary>

1) Ce n'est pas un procédé fiable d'identification lié à l'acte : au mieux un commencement de preuve, la fiabilité étant très difficile à démontrer. 2) Signature électronique **simple**, dont la fiabilité dépend de la journalisation. 3) Signature **avancée** si les autres conditions de l'article 5 sont remplies (contrôle exclusif, identification). 4) Signature **qualifiée** (article 6) : fiabilité présumée.

</details>

### Exercice 3 — La résiliation par courriel

Un client de Fès veut résilier son abonnement internet ; le contrat exige « une lettre recommandée ». Il envoie un simple courriel ; l'opérateur prétend ne l'avoir jamais reçu. Quel service de confiance aurait sécurisé sa démarche ?

<details><summary>Voir le corrigé</summary>

Un **envoi recommandé électronique qualifié** (article 28 de la loi 43-20) : il identifie expéditeur et destinataire, sécurise l'envoi par signature ou cachet avancé et date l'envoi et la réception par horodatage qualifié. Les données bénéficient d'une présomption d'envoi par l'expéditeur identifié, de réception par le destinataire identifié et d'exactitude des dates : l'opérateur ne pourrait plus se contenter de nier la réception. Le simple courriel reste recevable, mais le client devrait prouver sa réception.

</details>
`,
    qcm: [
      { q: "Selon l'article 4 de la loi 43-20, une signature électronique est :", choix: ["Uniquement qualifiée", "Simple, avancée ou qualifiée", "Manuscrite ou numérisée", "Personnelle ou collective"], bonne: 1, explication: "Trois niveaux." },
      { q: "Le signataire, au sens de la loi 43-20, est :", choix: ["Toute personne physique ou morale", "Toute personne physique qui crée une signature électronique", "Le prestataire de services", "L'autorité nationale"], bonne: 1, explication: "La personne morale utilise un cachet électronique." },
      { q: "Une condition de la signature avancée est que :", choix: ["Toute modification ultérieure des données soit détectable", "Elle soit manuscrite", "Elle soit déposée à la DGSSI", "Elle soit horodatée"], bonne: 0, explication: "Article 5." },
      { q: "La signature qualifiée repose sur :", choix: ["Un code SMS", "Un dispositif qualifié et un certificat qualifié délivré par un prestataire agréé", "Une image scannée", "Un mot de passe"], bonne: 1, explication: "Articles 6, 8 et 9." },
      { q: "Le cachet électronique qualifié bénéficie d'une présomption :", choix: ["De consentement du dirigeant", "D'intégrité des données et d'exactitude de leur origine", "De date certaine", "De validité du contrat"], bonne: 1, explication: "Article 15." },
      { q: "L'horodatage qualifié doit être fondé sur :", choix: ["L'horloge de l'ordinateur de l'utilisateur", "Une horloge exacte liée au temps universel coordonné", "La date du serveur de messagerie", "Une déclaration sur l'honneur"], bonne: 1, explication: "Article 24." },
      { q: "L'envoi recommandé électronique qualifié bénéficie notamment d'une présomption :", choix: ["De réception par le destinataire identifié", "De validité du contenu", "D'accord du destinataire", "De paiement"], bonne: 0, explication: "Article 28, dernier alinéa." },
      { q: "Le certificat qualifié d'authentification de site internet ne peut être délivré que par :", choix: ["L'ANRT", "Un prestataire de services de confiance agréé", "La CNDP", "Tout hébergeur"], bonne: 1, explication: "Article 30." },
      { q: "La liste des dispositifs qualifiés de création de signature est publiée :", choix: ["Au Bulletin officiel uniquement", "Sur le site internet de l'autorité nationale", "Par les tribunaux", "Par Bank Al-Maghrib"], bonne: 1, explication: "Article 8, dernier alinéa." },
      { q: "Dans la cryptographie asymétrique, le document est signé avec :", choix: ["La clé publique", "La clé privée du signataire", "Le certificat du destinataire", "Un mot de passe partagé"], bonne: 1, explication: "La clé publique sert à vérifier la signature." },
    ],
  },
  5: {
    titre: "Prestataires de services de confiance et cryptologie",
    description: "Loi 43-20 : agrément et déclaration des prestataires, DGSSI, obligations du titulaire du certificat, cryptologie et sanctions pénales.",
    resume: md`
## L'essentiel — Prestataires et cryptologie

- Prestataire = **personne morale** ; **agréé** (services et certificats **qualifiés**, article 32) ou **non agréé** (**déclaration préalable**, article 35).
- Agrément (article 33) : **société de droit marocain**, systèmes fiables, personnel qualifié, **assurance**, **plan de continuité** ; vérification d'**identité** pour les certificats qualifiés ; révocation possible à tout moment.
- Obligations : **secret professionnel** (38), conservation et communication aux autorités judiciaires (39), **notification des incidents** (40), préavis de **2 mois** avant cessation (37).
- Prestataires étrangers : même valeur si reconnus par accord multilatéral ou bilatéral (36).
- Titulaire : **seul responsable** de ses données de signature qualifiée ; toute utilisation **réputée être son fait** sauf preuve contraire (41) ; révocation immédiate en cas de doute (43) ; certificat expiré ou révoqué inutilisable (44).
- Contrôle : mise en demeure puis **retrait de l'agrément**, radiation et publication au Bulletin officiel (article 61) ; liste des prestataires agréés publiée par la DGSSI (article 53).
- Cryptologie : **déclaration** (authentification, intégrité ; 30 jours avant) ou **autorisation** (confidentialité ; 5 ans au plus).
- Sanctions : 62 (sans agrément : 3 mois-1 an, 100 000-500 000 DH) ; 68 (usage des données d'autrui : 1-5 ans) ; 72 (faux agrément) ; amendes **doublées** pour personnes morales, peines **doublées** en récidive.
`,
    exercices: md`
### Exercice 2 — La faillite du prestataire

Le prestataire agréé TrustMaroc annonce la fin de ses activités dans quinze jours. Quelles règles a-t-il méconnues et que deviennent les certificats délivrés ?

<details><summary>Voir le corrigé</summary>

L'article 37 impose d'informer l'autorité nationale **au moins deux mois** avant la cessation. TrustMaroc doit assurer la **reprise** de ses activités par un prestataire garantissant le même niveau de qualité et de sécurité ; à défaut, il **révoque** les certificats. Le non-respect de l'obligation d'information est puni de 3 à 6 mois d'emprisonnement et de 10 000 à 100 000 DH d'amende (article 69). Les titulaires doivent vérifier le statut de leurs certificats et en obtenir de nouveaux si nécessaire.

</details>

### Exercice 3 — Logiciel de chiffrement importé

Une start-up de Casablanca veut importer et revendre un logiciel de messagerie chiffrée garantissant la confidentialité des échanges. Quelle formalité ?

<details><summary>Voir le corrigé</summary>

Le moyen ne sert pas uniquement à authentifier ou à garantir l'intégrité : il assure la **confidentialité**. L'article 46 b) impose donc une **autorisation** de l'autorité nationale, d'une durée de cinq ans au plus (article 48), sauf dispense prévue par voie réglementaire. Toute modification des éléments de l'autorisation doit être communiquée dans les huit jours. Agir sans autorisation expose aux peines de l'article 66.

</details>
`,
    qcm: [
      { q: "Seuls peuvent fournir un service de confiance qualifié :", choix: ["Les banques", "Les prestataires agréés", "Les prestataires déclarés", "Les administrations"], bonne: 1, explication: "Article 32 de la loi 43-20." },
      { q: "Pour être agréé, le prestataire doit notamment être :", choix: ["Une personne physique", "Une société de droit marocain", "Un établissement public", "Une société étrangère cotée"], bonne: 1, explication: "Article 33, 1, a." },
      { q: "Le prestataire qui fournit un service non qualifié doit :", choix: ["Être agréé", "Se déclarer au préalable auprès de l'autorité nationale", "Obtenir l'accord de la CNDP", "Rien faire"], bonne: 1, explication: "Article 35." },
      { q: "Avant de cesser ses activités, le prestataire informe l'autorité nationale au moins :", choix: ["8 jours avant", "1 mois avant", "2 mois avant", "1 an avant"], bonne: 2, explication: "Article 37." },
      { q: "Toute utilisation des données de création d'une signature qualifiée est réputée :", choix: ["Être le fait du prestataire", "Être le fait du titulaire, sauf preuve contraire", "Nulle", "Être le fait de l'autorité nationale"], bonne: 1, explication: "Article 41." },
      { q: "En cas de doute sur la confidentialité de ses données de signature, le titulaire doit :", choix: ["Attendre l'expiration", "Faire révoquer immédiatement son certificat", "Changer de mot de passe seulement", "Prévenir la police uniquement"], bonne: 1, explication: "Article 43." },
      { q: "Un moyen de cryptologie servant uniquement à assurer l'intégrité des données est soumis à :", choix: ["Autorisation", "Déclaration préalable", "Agrément", "Aucune formalité"], bonne: 1, explication: "Article 46 a)." },
      { q: "La durée de l'autorisation de cryptologie ne peut dépasser :", choix: ["1 an", "3 ans", "5 ans", "10 ans"], bonne: 2, explication: "Article 48." },
      { q: "L'utilisation illégale des données de création de signature d'autrui est punie de :", choix: ["Une simple amende", "1 à 5 ans d'emprisonnement et 10 000 à 100 000 DH", "La réclusion perpétuelle", "Un avertissement"], bonne: 1, explication: "Article 68." },
      { q: "Lorsque l'auteur d'une infraction à la loi 43-20 est une personne morale, les amendes sont :", choix: ["Réduites de moitié", "Portées au double", "Supprimées", "Remplacées par un avertissement"], bonne: 1, explication: "Article 73." },
    ],
  },
  6: {
    titre: "Le commerce électronique avec le consommateur",
    description: "Vente en ligne au Maroc, loi 31-08 : informations, confirmation, rétractation de 7 ou 30 jours, remboursement en 15 jours, prospection par courriel.",
    resume: md`
## L'essentiel — Commerce électronique et consommateur

- Loi **31-08**, articles **25 à 44** (contrats à distance), **d'ordre public** (article 44) ; cumul avec la loi 53-05 (article 27).
- **Exclus** (article 28) : distributeurs automatiques, cabines publiques, **construction et vente d'immeubles** (pas la location), enchères publiques.
- Offre (article 29) : caractéristiques, **identité** du fournisseur (registre de commerce, identifiant fiscal…), livraison, **droit de rétractation**, paiement, validité, coût, durée minimale ; rappel des choix avant confirmation.
- Conditions générales accessibles et **expressément acceptées** (article 30) ; **confirmation écrite** au plus tard à la livraison (article 32).
- Rétractation (article 36) : **7 jours**, ou **30 jours** sans confirmation écrite ; à compter de la **réception** (biens) ou de l'**acceptation** (services) ; seuls frais de retour.
- Remboursement intégral sous **15 jours**, puis intérêts au taux légal (article 37).
- Exceptions (article 38) : services commencés avec accord, prix liés aux marchés financiers, biens **personnalisés** ou périssables, logiciels et enregistrements **descellés**, presse.
- Exécution sous **30 jours** (article 39) ; responsabilité **de plein droit** du fournisseur (article 26) ; **preuve à sa charge** (article 34).
- Prospection électronique : **consentement préalable** (loi 09-08, article 10), sauf clients existants pour produits analogues avec opposition simple.
`,
    exercices: md`
### Exercice 2 — Le logiciel téléchargé

Une étudiante de Béni Mellal achète en ligne une licence de logiciel de statistiques à 900 DH, la télécharge et l'installe immédiatement. Deux jours plus tard, elle veut se rétracter. Le peut-elle ?

<details><summary>Voir le corrigé</summary>

L'article 38, 4°, exclut la rétractation pour les logiciels informatiques **descellés** par le consommateur ; pour un logiciel livré par téléchargement, l'installation et l'activation jouent le même rôle. De plus, s'il s'agit d'un service dont l'exécution a commencé avec son accord avant la fin du délai, le 1° s'applique. Sauf accord contraire du vendeur, elle ne peut pas se rétracter. Le vendeur devait toutefois l'informer de cette exclusion (article 29, 4°).

</details>

### Exercice 3 — La réservation d'hôtel en ligne

Un client réserve et paie en ligne une chambre d'hôtel à Essaouira pour le week-end du 20 juin, puis veut se rétracter trois jours plus tard en invoquant la loi 31-08. Qu'en est-il ?

<details><summary>Voir le corrigé</summary>

L'article 42 écarte les articles 36 et 37 (rétractation et remboursement) pour les services d'**hébergement** fournis à une date déterminée. Le client ne dispose donc pas du droit légal de rétractation ; seules les conditions d'annulation de l'hôtel s'appliquent. En revanche, la réservation ayant été conclue **par voie électronique**, les obligations d'information des articles 29 et 32 restent applicables (article 42, dernier alinéa).

</details>
`,
    qcm: [
      { q: "Le chapitre de la loi 31-08 sur les contrats à distance est :", choix: ["Supplétif", "D'ordre public", "Facultatif pour les petites entreprises", "Applicable entre professionnels"], bonne: 1, explication: "Article 44." },
      { q: "Le délai normal de rétractation pour un achat à distance est de :", choix: ["3 jours", "7 jours", "15 jours", "30 jours"], bonne: 1, explication: "Article 36." },
      { q: "Le délai de rétractation passe à 30 jours lorsque :", choix: ["Le produit est cher", "Le fournisseur n'a pas confirmé par écrit les informations des articles 29 et 32", "Le consommateur habite loin", "Le paiement est fait par carte"], bonne: 1, explication: "Article 36." },
      { q: "Pour un bien, le délai de rétractation court à compter :", choix: ["De la commande", "Du paiement", "De la réception du bien", "De la facture"], bonne: 2, explication: "Pour un service : de l'acceptation de l'offre." },
      { q: "Après rétractation, le fournisseur rembourse au plus tard dans :", choix: ["7 jours", "15 jours", "30 jours", "60 jours"], bonne: 1, explication: "Article 37 ; au-delà, intérêts au taux légal." },
      { q: "La rétractation est exclue pour :", choix: ["Un téléphone neuf", "Un bien nettement personnalisé", "Un livre", "Un vêtement standard"], bonne: 1, explication: "Article 38, 3°." },
      { q: "Sauf accord contraire, la commande doit être exécutée dans un délai maximum de :", choix: ["7 jours", "15 jours", "30 jours", "90 jours"], bonne: 2, explication: "Article 39, à compter de la confirmation de réception de la commande." },
      { q: "En cas de litige sur l'information du consommateur, la charge de la preuve incombe :", choix: ["Au consommateur", "Au fournisseur", "Au transporteur", "Au juge"], bonne: 1, explication: "Article 34 ; clause contraire nulle." },
      { q: "Le fournisseur répond de la mauvaise exécution due à son transporteur :", choix: ["Jamais", "De plein droit, sauf recours contre le transporteur", "Seulement en cas de faute prouvée", "Seulement au-delà de 10 000 DH"], bonne: 1, explication: "Article 26." },
      { q: "La prospection directe par courriel vers un particulier suppose en principe :", choix: ["Son consentement préalable", "Une autorisation de l'ANRT", "Un simple avis", "Aucune condition"], bonne: 0, explication: "Loi 09-08, article 10." },
    ],
  },
  7: {
    titre: "Données personnelles et cybercriminalité",
    description: "Loi 09-08 et CNDP, droits des personnes et sanctions, atteintes aux systèmes informatiques (Code pénal 607-3 à 607-11) et loi 05-20 sur la cybersécurité.",
    resume: md`
## L'essentiel — Données personnelles et cybercriminalité

- **Donnée personnelle** (loi 09-08, article 1er) : toute information, y compris son et image, sur une personne **identifiée ou identifiable** ; **données sensibles** : origine, opinions, religion, syndicat, **santé**, génétique.
- Principes (article 3) : loyauté, **finalités** déterminées, **minimisation**, exactitude, durée limitée ; **consentement** ou autre base légale (article 4) : loi, contrat, intérêts vitaux, intérêt public, intérêt légitime.
- Sécurité (articles 23-24), sous-traitant lié par contrat ; transfert à l'étranger si protection suffisante (43).
- Droits : information (5), accès (7), rectification sous **10 jours francs** (8), opposition et refus de prospection (9), pas de décision fondée seulement sur un profilage (11).
- **CNDP** : déclarations, **autorisations** (données sensibles), plaintes, contrôles ; sanctions 52-64, amendes **doublées** pour les personnes morales.
- Code pénal (**loi 07-03**) : accès et **maintien** frauduleux (607-3), STAD de l'État (607-4), entrave (607-5), atteinte aux données (607-6), **faux informatique** (607-7), tentative (607-8), association (607-9), **outils** (607-10), confiscation (607-11).
- Sanctions 09-08 : sans déclaration 10 000-100 000 DH (52) ; refus des droits 20 000-200 000 DH (53) ; données sensibles sans consentement 6 mois-2 ans (57) ; défaut de sécurité (58) ; prospection illicite (59).
- **Loi 05-20** : sécurité des systèmes d'information de l'État et des infrastructures d'importance vitale ; **DGSSI** autorité de cybersécurité.
`,
    exercices: md`
### Exercice 2 — La caméra du magasin

Le gérant d'un magasin d'Oujda installe des caméras filmant les clients et les caisses, et conserve les images pendant deux ans. Un client demande à voir les images où il apparaît. Analysez.

<details><summary>Voir le corrigé</summary>

L'image d'une personne identifiable est une donnée personnelle (article 1er) ; la vidéosurveillance est un traitement soumis à déclaration à la CNDP (article 12). La finalité (sécurité) est légitime, mais la **durée de conservation** de deux ans paraît excessive au regard de cette finalité (article 3, e) : elle doit être limitée au temps nécessaire. Les clients doivent être **informés** (panneau, article 5). Le client a un **droit d'accès** aux images le concernant (article 7) ; un refus est puni d'une amende de 20 000 à 200 000 DH (article 53).

</details>

### Exercice 3 — Accès par erreur

En consultant son espace étudiant, Salma accède par erreur, à cause d'un défaut du site, au dossier d'une autre étudiante. Elle le lit pendant une heure puis prévient l'administration. A-t-elle commis une infraction ?

<details><summary>Voir le corrigé</summary>

L'accès par erreur n'est pas frauduleux. Mais l'article 607-3, alinéa 2, punit celui qui **se maintient** dans tout ou partie d'un système auquel il a accédé par erreur alors qu'il n'en a pas le droit. En restant une heure pour lire le dossier, Salma s'est maintenue sans droit : l'élément matériel est constitué ; l'intention résulte de la conscience de lire un dossier qui ne lui appartenait pas. Le parquet appréciera l'opportunité des poursuites, compte tenu du signalement spontané. L'université, de son côté, a manqué à son obligation de sécurité (loi 09-08, article 23).

</details>
`,
    qcm: [
      { q: "Selon la loi 09-08, l'image d'une personne identifiable est :", choix: ["Une donnée anonyme", "Une donnée à caractère personnel", "Une donnée publique libre", "Une donnée sensible dans tous les cas"], bonne: 1, explication: "Article 1er : y compris le son et l'image." },
      { q: "Sont des données sensibles :", choix: ["Le nom et l'adresse", "Les données relatives à la santé", "Le numéro de téléphone", "L'historique d'achats"], bonne: 1, explication: "Article 1er, 3°." },
      { q: "Le consentement n'est pas exigé lorsque le traitement est nécessaire :", choix: ["À la publicité", "À l'exécution d'un contrat auquel la personne est partie", "À la revente des données", "Au profilage commercial"], bonne: 1, explication: "Article 4, b)." },
      { q: "Le responsable du traitement procède aux rectifications demandées dans un délai franc de :", choix: ["48 heures", "10 jours", "30 jours", "3 mois"], bonne: 1, explication: "Article 8." },
      { q: "Le traitement de données sensibles est soumis en principe à :", choix: ["Une simple déclaration", "Une autorisation préalable de la CNDP", "Aucune formalité", "Un agrément de la DGSSI"], bonne: 1, explication: "Article 12." },
      { q: "Le maintien sans droit dans un système auquel on a accédé par erreur est réprimé par l'article :", choix: ["607-3", "607-7", "607-10", "540"], bonne: 0, explication: "Alinéa 2 de l'article 607-3." },
      { q: "La peine de l'accès frauduleux est doublée lorsqu'il en résulte :", choix: ["Une simple consultation", "La suppression ou la modification de données ou une altération du fonctionnement", "Une plainte", "Un accès de nuit"], bonne: 1, explication: "Article 607-3, dernier alinéa." },
      { q: "Le faux informatique de l'article 607-7 est puni d'une amende pouvant atteindre :", choix: ["10 000 DH", "200 000 DH", "1 000 000 DH", "5 000 000 DH"], bonne: 2, explication: "1 à 5 ans et 10 000 à 1 000 000 DH." },
      { q: "Détenir un logiciel conçu pour commettre des atteintes aux STAD relève de l'article :", choix: ["607-5", "607-8", "607-10", "607-11"], bonne: 2, explication: "2 à 5 ans et 50 000 à 2 000 000 DH." },
      { q: "L'autorité nationale de la cybersécurité au sens de la loi 05-20 est :", choix: ["La CNDP", "La DGSSI", "L'ANRT", "La Cour des comptes"], bonne: 1, explication: "Direction générale de la sécurité des systèmes d'information." },
    ],
  },
};

export default chapitres;
