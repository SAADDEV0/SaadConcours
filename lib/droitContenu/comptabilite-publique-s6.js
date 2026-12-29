// Comptabilité publique (S6) — compléments par chapitre : description SEO, résumé, exercices 2 à 6, QCM.
const md = String.raw;

const chapitres = {
  1: {
    titre: "La comptabilité publique : notion, champ et sources",
    description: "Comptabilité publique au Maroc : définition du décret royal 330-66, différences avec la comptabilité privée, organismes concernés, sources et principes.",
    resume: md`
- La comptabilité publique réunit des règles de droit (qui fait quoi, qui répond) et une technique (la tenue des comptes).
- Définition : article premier du décret royal n° 330-66 du 21 avril 1967.
- Les finances publiques traitent du vote du budget ; la comptabilité publique traite de son exécution.
- Dans une entreprise, décider et payer peuvent se confondre ; dans un organisme public, ces tâches sont séparées.
- Champ : État, collectivités territoriales, établissements et groupements. Pas les paiements d'une société anonyme publique.
- Collectivités territoriales : décrets n° 2-17-449, 2-17-450 et 2-17-451 de 2017.
- Autres textes clés : lois n° 61-99, 62-99 et 15-97, loi organique n° 130-13, décret n° 2-07-1235.
- Cinq principes : séparation des fonctions, non-contraction, unité de caisse, service fait, justification.
- La comptabilité générale de l'État s'inspire des règles des entreprises (article 33 de la loi organique n° 130-13).
- La Cour des comptes est l'institution supérieure de contrôle des finances publiques (article 147 de la Constitution).
`,
    exercices: md`
### Exercice 2 — Finances publiques ou comptabilité publique ?

Classez les questions : (a) le Parlement peut-il augmenter les crédits d'un ministère ? ; (b) le comptable peut-il refuser de payer une facture sans attestation de service fait ? ; (c) quel est le taux de l'impôt sur les sociétés ? ; (d) qui signe l'ordre de payer un loyer ?

<details><summary>Voir le corrigé</summary>

- **(a) Finances publiques** : pouvoir budgétaire et recevabilité financière des amendements.
- **(b) Comptabilité publique** : contrôle du comptable avant paiement.
- **(c) Finances publiques et droit fiscal** : la règle est votée dans la loi de finances.
- **(d) Comptabilité publique** : compétence de l'ordonnateur.

Le repère : dès que l'on demande **comment** une opération votée se réalise, on est en comptabilité publique.

</details>

### Exercice 3 — Vrai ou faux, avec justification

1. Le décret royal n° 330-66 est une loi votée par le Parlement.
2. Une dépense réelle et utile est toujours régulière.
3. Une commune peut compenser le loyer qu'elle doit avec une taxe que lui doit son bailleur, et n'écrire que la différence.
4. La comptabilité publique intéresse aussi le citoyen.

<details><summary>Voir le corrigé</summary>

1. **Faux.** C'est un texte pris pendant l'état d'exception. Il se modifie aujourd'hui par décret.
2. **Faux.** Il faut un crédit, un agent compétent, un service fait et des pièces justificatives.
3. **Faux.** La non-contraction impose d'écrire la recette et la dépense pour leur montant entier.
4. **Vrai.** L'article 154 de la Constitution soumet les services publics à la reddition des comptes. Les comptes disent au citoyen où va son argent.

</details>

### Exercice 4 — Le principe de non-contraction en chiffres

Une direction encaisse 145 000 DH de ventes de matériel réformé. Elle paie 25 000 DH de frais d'annonces et de gardiennage pour organiser cette vente. Le chef de service propose d'écrire une recette nette de 120 000 DH. Que répondez-vous ? Quelles écritures faut-il ?

<details><summary>Voir le corrigé</summary>

**Règle.** Les recettes sont prises en compte pour leur montant intégral, sans contraction avec les dépenses (article 21 du décret royal).

**Écritures correctes**

| Opération | Montant |
|---|---|
| Recette : vente de matériel | 145 000 DH |
| Dépense : frais de vente | 25 000 DH |

**Pourquoi refuser 120 000 DH ?** Le total final est le même, mais l'information disparaît. Personne ne verrait que les frais représentent 25 000 ÷ 145 000 = 17,2 % du produit. De plus, la dépense de 25 000 DH aurait échappé au contrôle du crédit et du visa.

</details>

### Exercice 5 — Commentaire guidé

Commentez en quinze lignes : « Ces règles déterminent les obligations et les responsabilités des agents qui en sont chargés. »

<details><summary>Voir le corrigé</summary>

**Situer.** La formule résume l'article premier du décret royal n° 330-66, qui définit la comptabilité publique.

**Première idée : une matière tournée vers les agents.** Le texte ne se limite pas aux chiffres. Il vise des personnes : ordonnateurs, comptables, contrôleurs. Chacun a des tâches précises et exclusives.

**Seconde idée : pas d'obligation sans responsabilité.** La loi n° 61-99 complète le décret. Le comptable répond sur son patrimoine. L'ordonnateur répond de ses irrégularités. Les juridictions financières sanctionnent.

**Intérêt.** Cette approche distingue la comptabilité publique d'une simple technique. Elle en fait une branche du droit public.

**Limite.** Une responsabilité trop lourde peut paralyser l'agent. D'où les assurances, les décharges et les remises étudiées au chapitre 7.

</details>

### Exercice 6 — Sujet de dissertation

La comptabilité publique : une contrainte inutile ou une garantie nécessaire ?

<details><summary>Voir le corrigé</summary>

**Introduction.** Partir du fournisseur qui attend son argent. Définir la matière. Problématique : les lourdeurs de la comptabilité publique sont-elles justifiées ?

**I. Une garantie nécessaire**
- A. Protéger l'argent commun : séparation des fonctions, justification, unité de caisse.
- B. Rendre des comptes : loi de règlement, Cour des comptes, article 154 de la Constitution.

**II. Une contrainte qu'il faut alléger**
- A. Des coûts réels : délais, double vérification, prudence excessive des agents.
- B. Des réponses marocaines : contrôle modulé de la dépense, virement, dématérialisation, comptabilité patrimoniale.

**Conclusion.** La question n'est plus « contrôler ou non », mais « contrôler au bon endroit ».

</details>
`,
    qcm: [
      { q: "Quel texte définit la comptabilité publique au Maroc ?", choix: ["Le décret royal n° 330-66 du 21 avril 1967","La loi n° 9-88 sur les obligations comptables","Le décret n° 2-22-431 sur les marchés publics","La loi n° 17-95 sur les sociétés anonymes"], bonne: 0, explication: "Son article premier donne la définition ; c'est le règlement général." },
      { q: "Quelle est la question centrale de la comptabilité publique ?", choix: ["Quel taux d'impôt faut-il voter cette année ?","Comment mesurer le bénéfice d'une entreprise ?","Comment partager le capital entre associés ?","Comment exécuter le budget voté et qui en répond ?"], bonne: 3, explication: "Le vote relève des finances publiques, l'exécution de la comptabilité publique." },
      { q: "Quel organisme applique le décret n° 2-17-451 ?", choix: ["La région","La province","La commune","Le ministère"], bonne: 2, explication: "Régions : 2-17-449. Préfectures et provinces : 2-17-450." },
      { q: "Une société anonyme à capital public paie ses fournisseurs. Par qui ?", choix: ["Par le Trésorier général du Royaume","Par ses propres services, comme une société","Par le ministre chargé des finances","Par la Cour des comptes"], bonne: 1, explication: "Sa forme juridique la place en comptabilité commerciale." },
      { q: "Que signifie la non-contraction ?", choix: ["Recettes et dépenses figurent pour leur montant entier","Les crédits ne peuvent jamais être réduits","Un marché ne peut pas être modifié","Le comptable ne peut pas refuser un paiement"], bonne: 0, explication: "On ne compense pas une recette avec une dépense." },
      { q: "Quelle loi organise la responsabilité des ordonnateurs et des comptables ?", choix: ["La loi n° 15-97","La loi n° 69-00","La loi n° 47-06","La loi n° 61-99"], bonne: 3, explication: "La loi n° 15-97 traite du recouvrement des créances publiques." },
      { q: "Quel article de la Constitution consacre la Cour des comptes ?", choix: ["L'article 75","L'article 107","L'article 147","L'article 49"], bonne: 2, explication: "Elle est l'institution supérieure de contrôle des finances publiques." },
      { q: "Pourquoi le texte de 1967 s'appelle-t-il « décret royal » ?", choix: ["Il a été approuvé par référendum","Il date de l'état d'exception","Il ne concerne que la liste civile","Il est supérieur à la Constitution"], bonne: 1, explication: "Aucun Parlement n'était en fonction entre 1965 et 1970." },
      { q: "Une dépense utile, réelle, mais sans pièce justificative est :", choix: ["irrégulière","régulière si le montant est faible","régulière si le ministre l'approuve","imputée au budget suivant"], bonne: 0, explication: "La justification est un principe de base de la matière." },
      { q: "Que disent les règles de la comptabilité générale de l'État ?", choix: ["Elles ignorent le patrimoine de l'État","Elles remplacent la comptabilité budgétaire","Elles sont fixées par chaque ministre","Elles s'inspirent de celles des entreprises"], bonne: 3, explication: "Article 33 de la loi organique n° 130-13, sous réserve des spécificités de l'État." },
      { q: "Que dit le principe du service fait ?", choix: ["On paie dès la commande","On paie le 31 décembre","On paie après la livraison ou l'exécution","On paie seulement les fonctionnaires"], bonne: 2, explication: "Les exceptions, comme les avances, sont prévues par les textes." },
      { q: "Une association achète du matériel avec une subvention régionale. Qui applique la comptabilité publique ?", choix: ["L'association, pour chacun de ses achats","La région, au moment de verser la subvention","Le vendeur du matériel","Personne dans cette opération"], bonne: 1, explication: "L'emploi des fonds par l'association peut toutefois être contrôlé." },
      { q: "Quel mot emploie la Constitution de 2011 pour les régions, provinces et communes ?", choix: ["Collectivités territoriales","Collectivités locales","Établissements communaux","Circonscriptions financières"], bonne: 0, explication: "Le décret de 1967 garde l'ancienne expression « collectivités locales »." },
    ],
  },
  2: {
    titre: "Ordonnateurs et comptables : la séparation des fonctions",
    description: "La séparation des ordonnateurs et des comptables publics au Maroc : ordonnateurs de droit, délégués et sous-ordonnateurs, régisseurs, caisse unique.",
    resume: md`
- Les fonctions d'ordonnateur et de comptable sont incompatibles (article 4 du décret royal n° 330-66).
- Trois raisons : division du travail, contrôle mutuel, unité de l'action financière.
- L'ordonnateur engage, constate, liquide et ordonnance, en recettes comme en dépenses.
- Les ministres sont ordonnateurs de droit (article 64) ; des directeurs peuvent être désignés par décret.
- Le délégataire signe à la place de l'ordonnateur ; le sous-ordonnateur reçoit des crédits délégués.
- L'accréditation auprès du comptable est obligatoire (article 5).
- Le comptable encaisse, vise, paie, garde les fonds, conserve les pièces et tient les comptes (article 9).
- Le Trésorier général est le comptable supérieur du Royaume.
- Un poste comptable n'a qu'une caisse, et jamais de compte au nom personnel du comptable (article 17).
- Le régisseur manie de petites sommes pour le compte du comptable (article 19).
- Le comptable contrôle la régularité, jamais l'opportunité.
`,
    exercices: md`
### Exercice 2 — Qui suis-je ?

Donnez la qualité de chaque personne : (a) le président d'un conseil communal signe un ordre de paiement ; (b) une agente vend des tickets au musée des Oudayas pour le compte du percepteur ; (c) un directeur régional ordonnance sur des crédits délégués par son ministre ; (d) un trésorier provincial vire un salaire.

<details><summary>Voir le corrigé</summary>

- **(a) Ordonnateur** de la commune.
- **(b) Régisseuse de recettes**, si elle a été nommée régulièrement.
- **(c) Sous-ordonnateur** : il dispose d'une part de crédits.
- **(d) Comptable public** : il paie après contrôle.

</details>

### Exercice 3 — Délégation ou sous-ordonnance ?

Un ministre prend deux décisions. Première décision : « M. Benali, directeur du budget, signe en mon nom les ordres de paiement de l'administration centrale. » Seconde décision : « Des crédits de 8 millions de DH sont délégués à Mme Tazi, directrice régionale à Oujda. » Qualifiez et comparez.

<details><summary>Voir le corrigé</summary>

| | M. Benali | Mme Tazi |
|---|---|---|
| Qualification | Délégataire de signature | Sous-ordonnatrice |
| Objet | Un pouvoir de signer | Une part de crédits |
| Lieu | Administration centrale | Région |
| Comptable compétent | Celui de l'administration centrale | Celui de son ressort |

**Point commun** : les deux doivent être accrédités auprès du comptable qui paie.

</details>

### Exercice 4 — La régie du dispensaire

Un régisseur reçoit une avance de 10 000 DH. Le 20 du mois, il a payé 2 340 DH, 1 875 DH et 3 060 DH, avec factures. Il a aussi prêté 500 DH à un collègue. Un contrôle a lieu. Combien doit-il y avoir en caisse ? Combien trouve-t-on ? Quelles suites ?

<details><summary>Voir le corrigé</summary>

**Dépenses justifiées** : 2 340 + 1 875 + 3 060 = 7 275 DH.

**Solde attendu** : 10 000 - 7 275 = **2 725 DH**.

**Solde trouvé** : 2 725 - 500 = **2 225 DH**. Il manque 500 DH.

**Suites.** Le prêt n'est pas une dépense publique. Aucune pièce ne peut le justifier. Le régisseur doit reverser 500 DH immédiatement. Sa responsabilité est engagée. Le fait que le collègue promette de rembourser ne change rien : l'argent public ne se prête pas.

</details>

### Exercice 5 — Cas : le directeur pressé

Le directeur d'un établissement public demande au comptable de lui remettre trois chèques signés en blanc « pour les urgences du week-end ». Il lui rappelle qu'il est son supérieur dans l'établissement. Que doit répondre le comptable ?

<details><summary>Voir le corrigé</summary>

**Refuser.** Un chèque en blanc donne au directeur la disposition des fonds. L'article 8 l'interdit à l'ordonnateur, et l'article 4 sépare les fonctions.

**L'argument hiérarchique ne tient pas.** Pour ses tâches de comptable, l'agent ne reçoit pas d'ordre de l'ordonnateur. S'il cède, c'est lui qui répond des sommes sur ses biens.

**Proposer une solution légale.** Créer une régie de dépenses avec une avance limitée, pour les achats urgents et modestes. L'urgence se prépare : elle ne justifie pas de supprimer le contrôle.

</details>

### Exercice 6 — Sujet de dissertation

La séparation des ordonnateurs et des comptables a-t-elle encore un sens à l'heure du paiement électronique ?

<details><summary>Voir le corrigé</summary>

**Introduction.** Le principe est ancien. Il est né à l'époque des pièces et des coffres. Problématique : le système informatique rend-il la seconde clé inutile ?

**I. Un principe bousculé**
- A. Les contrôles arithmétiques et de crédits sont automatisés.
- B. Le double examen allonge les délais. Le contrôle modulé admet déjà que tout ne soit pas vérifié avant.

**II. Un principe toujours utile**
- A. Le logiciel ne vérifie pas la réalité d'une livraison ni la sincérité d'une pièce.
- B. L'indépendance du comptable protège contre la pression et contre la fraude, y compris informatique. Un accès unique serait plus dangereux qu'avant.

**Conclusion.** La forme du contrôle change. L'idée de deux personnes indépendantes demeure.

</details>
`,
    qcm: [
      { q: "Que dit l'article 4 du décret royal n° 330-66 ?", choix: ["Le comptable est nommé par l'ordonnateur","Les fonctions d'ordonnateur et de comptable sont incompatibles","L'ordonnateur prête serment avant le comptable","Le comptable peut remplacer l'ordonnateur absent"], bonne: 1, explication: "C'est la base de toute la matière." },
      { q: "Qui sont les ordonnateurs de droit de l'État ?", choix: ["Les ministres","Les percepteurs","Les parlementaires","Les magistrats de la Cour des comptes"], bonne: 0, explication: "Article 64 : chacun pour les recettes et dépenses de son département." },
      { q: "L'ordonnateur intervient :", choix: ["en dépenses seulement","en recettes seulement","en trésorerie seulement","en recettes et en dépenses"], bonne: 3, explication: "Il engage, constate, liquide et ordonnance des deux côtés." },
      { q: "Qui reçoit une part des crédits pour l'utiliser dans son ressort ?", choix: ["Le délégataire de signature","Le régisseur de recettes","Le sous-ordonnateur","Le contrôleur des engagements"], bonne: 2, explication: "Le délégataire, lui, signe seulement à la place de l'ordonnateur." },
      { q: "À quoi sert l'accréditation ?", choix: ["À augmenter les crédits d'un service en cours d'année","À faire connaître la qualité et la signature de l'ordonnateur au comptable","À assurer le comptable contre les risques de sa gestion","À autoriser le comptable à refuser une dépense inutile"], bonne: 1, explication: "Article 5 du décret royal." },
      { q: "Laquelle de ces tâches est réservée au comptable public ?", choix: ["La garde des fonds","Le choix du fournisseur","La signature du marché","La décision de recruter"], bonne: 0, explication: "Article 9 : garde, maniement, visa, paiement, tenue des comptes." },
      { q: "Combien de caisses un poste comptable peut-il avoir ?", choix: ["Deux au plus","Une par ministère","Autant que d'agents","Une seule"], bonne: 3, explication: "Article 17. L'unité de caisse facilite le contrôle." },
      { q: "Un comptable peut-il refuser une dépense parce qu'il la juge inutile ?", choix: ["Oui, au-delà de 20 000 DH","Oui, si le Trésorier général est d'accord","Non, il ne juge pas l'opportunité","Oui, en fin d'année budgétaire"], bonne: 2, explication: "Il vérifie la régularité : crédits, qualité, service fait, pièces." },
      { q: "Qui est le comptable supérieur du Royaume ?", choix: ["Le wali de Bank Al-Maghrib","Le Trésorier général du Royaume","Le ministre chargé des finances","Le premier président de la Cour des comptes"], bonne: 1, explication: "Il centralise les opérations des comptables de l'État." },
      { q: "Un régisseur agit pour le compte :", choix: ["d'un comptable public","d'un parlementaire","d'un fournisseur","de l'inspection du travail"], bonne: 0, explication: "Il est nommé dans les formes prévues et rend compte au comptable." },
      { q: "Un ordonnateur garde l'argent des usagers dans son bureau. Il risque :", choix: ["une simple observation orale","la perte de sa nationalité","une hausse de ses crédits","une déclaration de gestion de fait"], bonne: 3, explication: "Il manie des fonds publics sans en avoir la qualité." },
      { q: "Où sont centralisés les fonds de l'État ?", choix: ["Dans la caisse de chaque ministre","Sur le compte personnel du comptable","Au compte courant du Trésor à Bank Al-Maghrib","À la Bourse de Casablanca"], bonne: 2, explication: "Article 18 du décret royal." },
      { q: "Le contrôle de caisse révèle un excédent de 700 DH. Que faut-il en penser ?", choix: ["C'est une bonne gestion à féliciter","C'est une anomalie à expliquer","C'est une prime pour le comptable","C'est sans importance"], bonne: 1, explication: "Il peut cacher une recette non enregistrée ou un paiement non effectué." },
    ],
  },
  3: {
    titre: "L'exécution des recettes publiques",
    description: "Exécution des recettes publiques au Maroc : constatation, liquidation, ordre de recettes, recouvrement amiable et forcé, admission en non-valeur.",
    resume: md`
- Aucune perception sans texte : l'agent risque des poursuites pour concussion ; restitution possible pendant trois ans.
- Les recettes sont comptées pour leur montant intégral (article 21).
- Phases administratives, par l'ordonnateur : constatation, liquidation, ordre de recettes.
- L'ordre de recettes contient les bases de la liquidation et il est notifié au débiteur.
- Phase comptable : contrôle, prise en charge, recouvrement.
- Paiement en espèces, par chèque, virement ou carte bancaire ; quittance pour le numéraire.
- Recouvrement forcé : dernier avis sans frais, commandement, saisie, vente (loi n° 15-97). Prescription des impôts : quatre ans.
- Opposition possible dans les trois mois de la notification (article 30).
- Créance non recouvrée : sursis, admission en non-valeur ou mise à la charge du comptable (article 73).
- La non-valeur libère le comptable, pas le débiteur ; la remise éteint la dette.
- Budget : année d'encaissement. Comptabilité générale : année du droit constaté.
`,
    exercices: md`
### Exercice 2 — Remettez les étapes en ordre

Classez : prise en charge par le comptable ; constatation ; commandement ; ordre de recettes ; dernier avis sans frais ; liquidation ; saisie. Indiquez qui agit à chaque étape.

<details><summary>Voir le corrigé</summary>

1. Constatation : ordonnateur.
2. Liquidation : ordonnateur.
3. Ordre de recettes : ordonnateur.
4. Prise en charge : comptable.
5. Dernier avis sans frais : comptable.
6. Commandement : comptable, par ses agents.
7. Saisie : comptable, par ses agents.

La frontière passe entre les étapes 3 et 4. C'est la séparation des fonctions appliquée aux recettes.

</details>

### Exercice 3 — Vérifiez la liquidation

Une redevance est de 45 DH par mètre carré et par mois. Un kiosque occupe 18 m² pendant 7 mois. L'administration réclame 6 570 DH. Vérifiez. Quel titre faut-il émettre ?

<details><summary>Voir le corrigé</summary>

**Calcul exact** : 45 × 18 × 7 = **5 670 DH**.

**Écart** : 6 570 - 5 670 = 900 DH réclamés en trop. Deux chiffres ont été inversés.

**Titre** : un **ordre de réduction** de 900 DH, avec les bases du nouveau calcul (article 23). On ne rature pas l'ordre initial : la trace de l'erreur et de sa correction doit rester.

**Si le redevable a déjà payé 6 570 DH**, les 900 DH doivent lui être restitués.

</details>

### Exercice 4 — Trois créances au 31 décembre

Un comptable présente trois créances non recouvrées : (a) 6 000 DH dus par une personne décédée sans aucun bien, recherches prouvées ; (b) 40 000 DH dus par une société qui paie 5 000 DH par mois selon un échéancier ; (c) 15 000 DH dus par un commerçant solvable, à qui aucun avis n'a jamais été envoyé. Quelle issue pour chacune ?

<details><summary>Voir le corrigé</summary>

- **(a) Admission en non-valeur.** L'insolvabilité est établie et les diligences sont prouvées. Le comptable est déchargé de 6 000 DH.
- **(b) Sursis de versement.** Le recouvrement se poursuit normalement. Il faut encore 40 000 ÷ 5 000 = 8 mois.
- **(c) Risque de mise à la charge du comptable.** Aucune diligence, alors que le débiteur peut payer. Le mieux est d'engager immédiatement le recouvrement. Tant que la créance n'est pas prescrite, la perte peut encore être évitée.

</details>

### Exercice 5 — Le ticket sans texte

Pour financer la peinture de l'école, un directeur demande 20 DH à chacun des 640 élèves lors de l'inscription. Il garde l'argent dans une boîte et montre toutes les factures de peinture. Analysez.

<details><summary>Voir le corrigé</summary>

**Montant** : 640 × 20 = 12 800 DH.

**1. Perception sans texte.** Aucune contribution ne peut être exigée sans autorisation (articles 24 et 26). Le but généreux n'y change rien. Les familles peuvent demander la restitution pendant trois ans.

**2. Maniement irrégulier.** Le directeur a encaissé et gardé des fonds sans être comptable ni régisseur. Il s'expose à une gestion de fait.

**3. Contraction.** Il a dépensé directement la recette, sans budget ni ordre de paiement.

**Voie légale.** Demander un crédit au budget, ou passer par une association de parents, avec des contributions réellement **volontaires** et sa propre comptabilité.

</details>

### Exercice 6 — Sujet de dissertation

Le recouvrement des créances publiques : l'équilibre entre l'efficacité et les droits du débiteur.

<details><summary>Voir le corrigé</summary>

**Introduction.** Une recette non recouvrée est une charge transférée aux autres contribuables. Mais l'État est un créancier très puissant. Problématique : comment concilier ces deux constats ?

**I. Un créancier armé**
- A. Un titre rendu exécutoire sans jugement préalable.
- B. Une échelle de poursuites et l'avis à tiers détenteur.

**II. Un débiteur protégé**
- A. Pas de perception sans texte, un titre motivé par les bases de liquidation, une notification.
- B. Des étapes obligatoires, l'opposition dans les trois mois, la correction des erreurs, la remise dans certains cas.

**Conclusion.** Le meilleur recouvrement reste celui qui n'a pas besoin de force : un titre clair, un paiement simple, un rappel rapide.

</details>
`,
    qcm: [
      { q: "Qui émet l'ordre de recettes ?", choix: ["Le comptable","Le juge","L'ordonnateur","Le débiteur"], bonne: 2, explication: "Le comptable le contrôle, le prend en charge et le recouvre." },
      { q: "Que contient obligatoirement un ordre de recettes ?", choix: ["La signature du Parlement","Les bases de la liquidation","Le casier judiciaire du débiteur","Le visa de Bank Al-Maghrib"], bonne: 1, explication: "Le débiteur doit comprendre comment la somme est calculée." },
      { q: "Une taxe est perçue sans aucun texte. Quel délai a la victime pour demander restitution ?", choix: ["Trois ans","Trois mois","Un an","Dix ans"], bonne: 0, explication: "L'agent risque aussi des poursuites pour concussion." },
      { q: "30 m² à 50 DH le m² par trimestre, pendant 3 trimestres. Combien ?", choix: ["1 500 DH","3 000 DH","6 000 DH","4 500 DH"], bonne: 3, explication: "30 × 50 × 3 = 4 500." },
      { q: "Une erreur gonfle un ordre de recettes. Comment la corriger ?", choix: ["Par une rature signée","Par un accord oral","Par un ordre de réduction","Par une nouvelle loi"], bonne: 2, explication: "Article 23 : annulation ou réduction selon le cas." },
      { q: "Quand une recette budgétaire est-elle prise en compte ?", choix: ["L'année de la loi qui la crée","L'année de son encaissement","L'année de l'émission du titre","L'année de la contestation"], bonne: 1, explication: "Article 67 du décret royal et article 32 de la loi organique n° 130-13." },
      { q: "Quel est l'effet de l'admission en non-valeur ?", choix: ["Elle décharge le comptable","Elle éteint la dette du débiteur","Elle annule l'impôt pour tous","Elle supprime le service gestionnaire"], bonne: 0, explication: "Le débiteur peut encore être poursuivi si la créance n'est pas prescrite." },
      { q: "Quel texte organise le recouvrement forcé ?", choix: ["La loi n° 61-99","La loi n° 69-00","La loi n° 55-24","La loi n° 15-97"], bonne: 3, explication: "C'est le code de recouvrement des créances publiques." },
      { q: "Quelle étape précède le commandement ?", choix: ["La vente des biens","La saisie","Le dernier avis sans frais","L'admission en non-valeur"], bonne: 2, explication: "Un rappel gratuit est adressé avant les poursuites." },
      { q: "Quel délai a le débiteur pour former opposition selon l'article 30 ?", choix: ["Quinze jours","Trois mois","Un mois","Un an"], bonne: 1, explication: "Il court à compter de la notification." },
      { q: "Quand le comptable doit-il délivrer une quittance ?", choix: ["Quand il reçoit du numéraire","Quand il refuse une dépense","Quand il reçoit un crédit","Quand il quitte son poste"], bonne: 0, explication: "Article 28. La quittance prouve la libération du redevable." },
      { q: "Un titre de 50 000 DH est émis en 2026 et payé en 2027. Que montre la comptabilité générale ?", choix: ["Un produit en 2027","Aucun produit","Deux produits de 50 000 DH","Un produit en 2026"], bonne: 3, explication: "Elle suit le droit constaté, pas l'encaissement." },
      { q: "Un comptable n'a fait aucune démarche contre un débiteur solvable. Que risque-t-il ?", choix: ["Une simple note de service","Rien, le débiteur est seul fautif","De verser la somme lui-même","La fermeture de son poste"], bonne: 2, explication: "Il est responsable du recouvrement régulier des recettes prises en charge." },
    ],
  },
  4: {
    titre: "Les dépenses publiques : de l'engagement au paiement",
    description: "Les phases de la dépense publique au Maroc : engagement, liquidation, ordonnancement et paiement, délais de 45 et 15 jours, intérêts moratoires et régies.",
    resume: md`
- Pas de dépense sans crédit : plafond, spécialité, annualité.
- Quatre phases : engagement, liquidation, ordonnancement (ordonnateur), puis paiement (comptable).
- L'engagement crée ou constate une obligation (article 33). On réserve le crédit avant de s'obliger.
- La liquidation vérifie la réalité de la dette et arrête le montant exact (article 34).
- Service fait : pas de paiement avant l'exécution, sauf exceptions prévues par les textes.
- L'avance précède le travail ; l'acompte rémunère un travail déjà exécuté.
- L'ordonnancement est l'ordre de payer (article 35), avec imputation, créancier et pièces.
- Commandes publiques : 45 jours pour ordonnancer, 15 jours pour viser et payer, 60 jours au total.
- Intérêts moratoires de plein droit après 60 jours : créance × jours × taux ÷ 365.
- Au-delà de 1 500 DH, paiement par virement ; l'opposition se fait entre les mains du comptable.
- Prescription des dettes de l'État : quatre ans, cinq ans pour les créanciers résidant à l'étranger (loi n° 56-03).
`,
    exercices: md`
### Exercice 2 — Quelle phase ?

Donnez la phase et l'agent : (a) signature d'un bail ; (b) comptage de 40 chaises livrées ; (c) virement à un fournisseur ; (d) émission d'un mandat de 12 000 DH ; (e) jugement condamnant une commune à verser 90 000 DH.

<details><summary>Voir le corrigé</summary>

- **(a) Engagement**, par l'ordonnateur. L'acte **crée** l'obligation.
- **(b) Liquidation**, première partie : constatation du service fait, côté ordonnateur.
- **(c) Paiement**, par le comptable.
- **(d) Ordonnancement**, par l'ordonnateur.
- **(e) Engagement** : l'ordonnateur **constate** une obligation née d'un jugement.

</details>

### Exercice 3 — Crédit disponible

Une ligne est dotée de 600 000 DH. Engagements déjà pris : 185 000 DH et 240 000 DH. Sur le premier, 100 000 DH ont été payés. Le service veut engager 190 000 DH. Est-ce possible ?

<details><summary>Voir le corrigé</summary>

**Crédits réservés** : 185 000 + 240 000 = 425 000 DH. Les paiements ne changent rien : ils consomment un crédit déjà réservé.

**Disponible** : 600 000 - 425 000 = **175 000 DH**.

**Réponse** : non. Il manque 190 000 - 175 000 = 15 000 DH.

**L'erreur fréquente** : déduire les paiements et non les engagements. On trouverait 500 000 DH, ce qui est faux.

**Solutions** : réduire la commande, ou obtenir un virement de crédits régulier.

</details>

### Exercice 4 — Liquidation avec pénalités

Un prestataire doit livrer une étude de 240 000 DH le 1er juin. Il la remet le 21 juin. Pénalité : 1 pour mille par jour. Il a déjà reçu un acompte de 90 000 DH. Quelle somme faut-il ordonnancer ?

<details><summary>Voir le corrigé</summary>

- Retard : 20 jours.
- Pénalité : 240 000 × 0,001 × 20 = **4 800 DH**.
- Montant dû au total : 240 000 - 4 800 = 235 200 DH.
- Déjà payé : 90 000 DH.
- Reste à ordonnancer : 235 200 - 90 000 = **145 200 DH**.

L'acompte est régulier : il correspondait à une partie déjà exécutée de l'étude. On le déduit pour ne pas payer deux fois.

</details>

### Exercice 5 — Un fournisseur patient

Une entreprise marocaine a livré du matériel en mai 2022. Elle n'a jamais déposé de facture ni réclamé. Elle se manifeste en février 2026. L'administration peut-elle payer ? Et si le retard venait d'un dossier perdu par le service ?

<details><summary>Voir le corrigé</summary>

**1. Le délai.** La loi n° 56-03 donne quatre ans à partir du premier jour de l'exercice où le droit est né : du 1er janvier 2022 au **31 décembre 2025**. En février 2026, la créance est prescrite. L'ordonnateur n'a pas le droit de renoncer à la prescription (article 3).

**2. Le dossier perdu.** Tout change : le retard vient du fait de l'administration. La prescription ne s'applique pas dans ce cas (article 2). L'ordonnateur peut présenter un certificat de relèvement de la prescription, qui expose les raisons du retard et qui est visé par le ministre chargé des finances ou son délégué.

**Conseil au fournisseur** : déposer sa facture tout de suite et conserver le récépissé.

</details>

### Exercice 6 — Sujet de dissertation

Les phases administratives de la dépense publique : une simple procédure ?

<details><summary>Voir le corrigé</summary>

**Introduction.** Définir la dépense publique et ses quatre phases. Trois d'entre elles relèvent de l'ordonnateur. Problématique : ne sont-elles que des formalités ?

**I. Une succession d'étapes techniques**
- A. L'engagement réserve et oblige.
- B. La liquidation et l'ordonnancement chiffrent, puis ordonnent.

**II. Une protection à chaque étape**
- A. Pour le budget : on ne dépasse pas le crédit et on ne paie que le service fait.
- B. Pour le créancier : des délais de 45, 15 et 60 jours, et des intérêts de plein droit.

**Conclusion.** Chaque étape répond à une question que tout citoyen se pose : avait-on le droit, a-t-on reçu, combien doit-on, à qui ?

</details>
`,
    qcm: [
      { q: "Quel est l'ordre exact des phases de la dépense ?", choix: ["Liquidation, engagement, ordonnancement, paiement","Engagement, ordonnancement, liquidation, paiement","Ordonnancement, engagement, paiement, liquidation","Engagement, liquidation, ordonnancement, paiement"], bonne: 3, explication: "Les trois premières relèvent de l'ordonnateur, la dernière du comptable." },
      { q: "Un jugement condamne l'État. Pour l'ordonnateur, c'est :", choix: ["une dépense sans crédit","une recette à émettre","une obligation à constater","une avance à régulariser"], bonne: 2, explication: "L'engagement crée ou constate une obligation (article 33)." },
      { q: "Que vérifie la liquidation ?", choix: ["La signature du comptable","La réalité de la dette et son montant","L'utilité politique de la dépense","La fortune du fournisseur"], bonne: 1, explication: "Article 34 du décret royal." },
      { q: "50 bureaux à 1 200 DH sont commandés, 46 sont acceptés. Somme liquidée ?", choix: ["55 200 DH","60 000 DH","4 800 DH","50 200 DH"], bonne: 0, explication: "46 × 1 200 = 55 200 DH." },
      { q: "Quel délai a l'ordonnateur pour ordonnancer une commande publique ?", choix: ["15 jours après la commande","90 jours après la facture","60 jours après la fin de l'année","45 jours après la constatation du service fait"], bonne: 3, explication: "Article 2 du décret n° 2-16-344." },
      { q: "Quel délai a ensuite le comptable ?", choix: ["5 jours","30 jours","15 jours","45 jours"], bonne: 2, explication: "Pour viser et régler, à partir de la réception de l'ordre." },
      { q: "L'administration ne constate jamais le service fait. Que se passe-t-il ?", choix: ["La créance disparaît au bout de trente jours","La date est fixée au 31e jour après le dépôt de la facture","Le délai de paiement ne commence jamais à courir","Le comptable constate le service fait à sa place"], bonne: 1, explication: "Article 6 du décret n° 2-16-344." },
      { q: "Une dépense de 8 000 DH se règle :", choix: ["par virement","en espèces","au choix du fournisseur","par compensation"], bonne: 0, explication: "Au-delà de 1 500 DH, seul le virement est admis (article 45)." },
      { q: "Quelle est la différence entre avance et acompte ?", choix: ["L'avance paie un travail déjà exécuté","L'acompte est interdit dans les marchés","Il n'y a aucune différence","L'acompte paie un travail déjà exécuté"], bonne: 3, explication: "L'avance est versée avant l'exécution, dans des cas prévus par les textes." },
      { q: "Entre quelles mains un créancier doit-il former opposition ?", choix: ["Celles du ministre","Celles du chef de service","Celles du comptable qui paie","Celles du Parlement"], bonne: 2, explication: "Article 42 : c'est lui qui détient les fonds." },
      { q: "Créance de 73 000 DH, 30 jours de retard, taux de 4 %. Intérêts ?", choix: ["2 920 DH","240 DH","24 DH","730 DH"], bonne: 1, explication: "73 000 × 30 × 4 % ÷ 365 = 240." },
      { q: "Quel est le délai de prescription d'une dette de l'État envers une entreprise marocaine ?", choix: ["Quatre ans","Deux ans","Dix ans","Quinze ans"], bonne: 0, explication: "Loi n° 56-03, à partir du premier jour de l'exercice où le droit est né." },
      { q: "Que deviennent les crédits de fonctionnement non utilisés en fin d'année ?", choix: ["Ils sont versés aux agents","Ils sont doublés","Ils passent au comptable","Ils sont annulés"], bonne: 3, explication: "Le report concerne surtout l'investissement, dans des limites légales." },
    ],
  },
  5: {
    titre: "Le contrôle de la dépense : visa, contrôle modulé, réquisition",
    description: "Contrôle des dépenses de l'État au Maroc : visa d'engagement, contrôle du paiement, contrôle modulé, passer outre et réquisition selon le décret 2-07-1235.",
    resume: md`
- Texte de base : décret n° 2-07-1235 du 4 novembre 2008, confié au comptable public à l'engagement et au paiement.
- À l'engagement : contrôle de régularité financière et contrôle budgétaire (article 3).
- Réponses : visa, suspension, refus motivé. Observations groupées, envoyées une seule fois.
- Délais de droit commun : 12 jours ouvrables francs pour les marchés, 5 pour le reste. Le silence sur un marché oblige à viser.
- Dispense de contrôle de régularité jusqu'à 20 000 DH de biens et services ; le contrôle budgétaire reste.
- Au paiement : calculs, visa préalable, caractère libératoire, signature, crédits, pièces (article 8).
- Contrôle modulé : marchés au-dessus de 400 000 DH ; allègement supplémentaire : au-dessus de 1 000 000 DH.
- Les marchés négociés sont toujours contrôlés, quel que soit le montant.
- Passer outre (article 28) : refus de visa, décision du Chef du gouvernement, impossible contre une loi ou sans crédit.
- Réquisition (article 29) : ordre écrit de payer, qui dégage le comptable.
- Refus obligatoire de la réquisition : crédits, caractère libératoire, visa absent (article 30).
`,
    exercices: md`
### Exercice 2 — Le bon seuil

Indiquez si le contrôle de régularité s'applique à l'engagement : (a) achat de fournitures de 18 000 DH, droit commun ; (b) achat de services de 85 000 DH, service en contrôle modulé ; (c) marché de 1 200 000 DH, service en allègement supplémentaire ; (d) recrutement d'un technicien, service en allègement supplémentaire.

<details><summary>Voir le corrigé</summary>

- **(a) Non.** Biens et services jusqu'à 20 000 DH : dispense. Le contrôle budgétaire reste.
- **(b) Non.** Le seuil est de 100 000 DH en contrôle modulé.
- **(c) Oui.** Le marché dépasse 1 000 000 DH.
- **(d) Oui.** Les actes de recrutement sont contrôlés dans tous les régimes.

</details>

### Exercice 3 — Calculer un délai franc

Une proposition d'engagement pour un marché, en droit commun, est déposée le lundi 2 novembre 2026. Les samedis et dimanches ne sont pas ouvrables. Le vendredi 6 et le mercredi 18 novembre sont fériés. Quand le délai de 12 jours ouvrables francs est-il écoulé ? Que se passe-t-il ensuite en cas de silence ?

<details><summary>Voir le corrigé</summary>

**Départ** : on ne compte pas le jour du dépôt. Le premier jour est le mardi 3 novembre.

**Décompte**

- Du 3 au 5 novembre : 3 jours.
- Du 9 au 13 novembre : 5 jours, total 8.
- 16 et 17 novembre : 2 jours, total 10.
- 19 et 20 novembre : 2 jours, total **12**.

Les douze jours pleins sont écoulés le vendredi 20 novembre au soir.

**Conséquence** : il s'agit d'un marché. Sans réponse, le comptable est tenu d'apposer son visa dès l'expiration du délai (article 6).

</details>

### Exercice 4 — Passer outre ou non ?

Le comptable refuse son visa dans trois affaires et le Trésorier général confirme : (a) une disposition d'un décret n'est pas respectée ; (b) aucun poste budgétaire n'est disponible pour un recrutement ; (c) le contrat viole un article de loi. Le Chef du gouvernement peut-il intervenir ?

<details><summary>Voir le corrigé</summary>

- **(a) Oui.** La règle violée est réglementaire. Il peut passer outre par décision, au besoin après consultation de l'organe compétent.
- **(b) Non.** L'indisponibilité de postes budgétaires est une limite expresse.
- **(c) Non.** Le non-respect d'une disposition législative est l'autre limite.

**Explication.** Les postes et les crédits viennent de la loi de finances. Le pouvoir exécutif ne peut pas s'accorder lui-même ce que seul le Parlement donne.

</details>

### Exercice 5 — Le faux héritier

Un ordre de paiement de 75 000 DH est émis au profit d'un entrepreneur décédé. Son neveu, sans aucun document, demande l'argent. L'ordonnateur, ému par la situation, réquisitionne le comptable par écrit. Analysez.

<details><summary>Voir le corrigé</summary>

**Le motif.** Payer une personne sans qualité ne libère pas l'État. C'est un défaut du **caractère libératoire**.

**La réquisition.** L'article 30 impose au comptable de la refuser pour ce motif. L'émotion et l'écrit n'y changent rien.

**La procédure.** Le comptable rend compte immédiatement au ministre chargé des finances.

**La solution.** Demander aux héritiers les actes qui prouvent leur qualité et leurs parts, puis payer chacun selon ses droits. Si l'on payait le neveu, l'État pourrait devoir payer une seconde fois : 150 000 DH au total pour une dette de 75 000 DH.

</details>

### Exercice 6 — Sujet de dissertation

Le contrôle modulé de la dépense : un recul du contrôle ?

<details><summary>Voir le corrigé</summary>

**Introduction.** Partir du décret de 2008. Définir le contrôle modulé. Problématique : alléger, est-ce abandonner ?

**I. Un allègement réel**
- A. Des seuils relevés : 400 000 DH, puis un million pour les marchés.
- B. Des délais réduits, et l'interdiction de refaire au paiement le contrôle de régularité.

**II. Un contrôle déplacé plutôt que supprimé**
- A. Il passe du comptable au service : contrôle interne, audit de capacité de gestion.
- B. Il passe d'avant à après : suivi de la qualité, échantillons, juridictions financières.
- C. Un noyau dur demeure : recrutements, marchés négociés, crédits.

**Conclusion.** Le système choisit une confiance vérifiée. Sa réussite dépend de la qualité réelle du contrôle interne.

</details>
`,
    qcm: [
      { q: "Quel texte organise le contrôle des dépenses de l'État ?", choix: ["Le décret n° 2-07-1235 du 4 novembre 2008","Le décret n° 2-16-344 du 22 juillet 2016","La loi n° 15-97 sur le recouvrement","La loi n° 56-03 sur la prescription"], bonne: 0, explication: "Il confie au comptable public le contrôle de l'engagement et du paiement." },
      { q: "Quel délai a le comptable pour un marché de l'État, en droit commun ?", choix: ["5 jours ouvrables francs","15 jours calendaires","30 jours calendaires","12 jours ouvrables francs"], bonne: 3, explication: "Article 6 ; il est de 5 jours pour les autres dépenses." },
      { q: "Le comptable garde le silence sur un marché. Que se passe-t-il à la fin du délai ?", choix: ["Le marché est annulé","Le crédit est supprimé","Il est tenu d'apposer son visa","Le ministre est révoqué"], bonne: 2, explication: "Cet effet du silence concerne les marchés de l'État." },
      { q: "Un achat de biens de 14 000 DH, en droit commun, est soumis :", choix: ["à aucun contrôle","au contrôle budgétaire seulement","au contrôle de régularité seulement","à l'autorisation du Parlement"], bonne: 1, explication: "Dispense de contrôle de régularité jusqu'à 20 000 DH (article 10)." },
      { q: "Quel seuil déclenche le contrôle de régularité des marchés en contrôle modulé ?", choix: ["Plus de 400 000 DH","Plus de 100 000 DH","Plus de 200 000 DH","Plus de 1 000 000 DH"], bonne: 0, explication: "Le seuil d'un million vaut pour l'allègement supplémentaire." },
      { q: "Pourquoi un marché négocié est-il toujours contrôlé ?", choix: ["Parce que son montant est toujours élevé","Parce qu'il est interdit par la loi","Parce qu'il est signé par le comptable","Parce que la concurrence y est limitée"], bonne: 3, explication: "Le risque est plus grand, quel que soit le montant." },
      { q: "Lequel de ces points le comptable vérifie-t-il au paiement ?", choix: ["Le besoin réel du service","Le choix de la marque achetée","Le caractère libératoire du règlement","Le programme du gouvernement"], bonne: 2, explication: "Avec les calculs, le visa, la signature, les crédits et les pièces." },
      { q: "Qui peut passer outre à un refus de visa confirmé par le Trésorier général ?", choix: ["Le directeur du service","Le Chef du gouvernement","Le président de la région","Le fournisseur"], bonne: 1, explication: "Article 28 ; le texte parle encore du Premier ministre." },
      { q: "Dans quel cas le passer outre est-il impossible ?", choix: ["Quand une loi n'est pas respectée","Quand une circulaire n'est pas respectée","Quand le dossier est urgent","Quand le montant dépasse 20 000 DH"], bonne: 0, explication: "Même limite en cas d'indisponibilité de crédits ou de postes." },
      { q: "Quel est l'effet d'une réquisition régulière ?", choix: ["La dépense est annulée définitivement","Le crédit de la ligne est augmenté","Le comptable change de poste comptable","La responsabilité du comptable est dégagée"], bonne: 3, explication: "L'ordonnateur agit par écrit et sous sa responsabilité (article 29)." },
      { q: "Le comptable reçoit une réquisition, mais les crédits sont insuffisants. Il doit :", choix: ["payer la partie possible et oublier le reste","payer puis demander des crédits au Parlement","refuser et rendre compte au ministre des finances","attendre l'exercice suivant sans rien dire"], bonne: 2, explication: "C'est l'un des trois cas de refus de l'article 30." },
      { q: "En contrôle modulé, le comptable peut-il refaire le contrôle de régularité au paiement ?", choix: ["Oui, s'il a un doute","Non, jamais","Oui, au-delà de 100 000 DH","Oui, avec l'accord du fournisseur"], bonne: 1, explication: "Article 18 : ni faire ni refaire ce contrôle au stade du paiement." },
      { q: "Quelle phrase dépasse la compétence du comptable ?", choix: ["« Cette dépense est inutile »","« Le crédit est épuisé »","« Le visa manque »","« Le calcul est faux »"], bonne: 0, explication: "Le jugement d'opportunité ne lui appartient pas." },
    ],
  },
  6: {
    titre: "Les comptabilités de l'État et la reddition des comptes",
    description: "Comptabilité de l'État au Maroc : comptabilité budgétaire et générale, plan en 9 classes, compte administratif, compte de gestion, loi de règlement.",
    resume: md`
- L'État tient une comptabilité budgétaire et une comptabilité générale ; il peut analyser ses coûts (article 31 de la loi organique n° 130-13).
- Budget : recettes à l'encaissement, dépenses au visa du comptable (article 32).
- Comptabilité générale : droits et obligations constatés, sans attendre le paiement (article 33).
- Les comptes doivent être réguliers, sincères et donner une image fidèle ; la Cour des comptes les certifie.
- Plan de comptes : neuf classes (article 103 du décret royal n° 330-66).
- Situation nette = ce que l'État possède moins ce qu'il doit.
- Clôture au 31 décembre, centralisation par la Trésorerie générale, états financiers au 31 mars.
- Compte administratif : ordonnateur. Compte de gestion : comptable, transmis au juge des comptes.
- États financiers : situation nette, compte de résultat, flux de trésorerie, notes.
- Loi de règlement : projet déposé avant la fin du premier trimestre du deuxième exercice suivant.
- La Cour des comptes délivre une déclaration générale de conformité.
`,
    exercices: md`
### Exercice 2 — Trouvez la classe

Donnez la classe de comptes : (a) un tribunal construit par l'État ; (b) les recettes de TVA ; (c) les salaires des enseignants ; (d) un emprunt sur 15 ans ; (e) une facture de fournisseur non payée ; (f) la garantie donnée à l'emprunt d'un office public.

<details><summary>Voir le corrigé</summary>

- **(a) Classe 2** : actif immobilisé.
- **(b) Classe 7** : produits.
- **(c) Classe 6** : charges.
- **(d) Classe 1** : financement permanent.
- **(e) Classe 4** : passif circulant.
- **(f) Classe 8** : engagement hors bilan. L'État ne doit rien aujourd'hui, mais il pourrait devoir payer demain.

</details>

### Exercice 3 — Rapprocher deux comptes

Compte administratif : ordres émis 5 620 000 DH. Compte de gestion : dépenses visées 5 555 000 DH. On découvre un ordre de 40 000 DH rejeté faute de pièces et un ordre de 25 000 DH reçu le 2 janvier. Expliquez l'écart.

<details><summary>Voir le corrigé</summary>

**Écart** : 5 620 000 - 5 555 000 = 65 000 DH.

**Explication** : 40 000 + 25 000 = 65 000 DH. L'écart est entièrement justifié.

**Suites**
- L'ordre rejeté doit être régularisé, puis présenté de nouveau, ou annulé.
- L'ordre arrivé le 2 janvier n'a pas été visé pendant l'année close. Il relève de l'année du visa.

**Leçon** : un écart expliqué n'est pas une faute. Un écart inexpliqué, même de 100 DH, empêche de clôturer.

</details>

### Exercice 4 — Lire une situation nette

Une collectivité fictive présente, en millions de DH : immobilisations 640 ; créances 45 ; trésorerie 30 ; emprunts 410 ; dettes envers les fournisseurs 95. Calculez la situation nette et commentez la dette fournisseurs.

<details><summary>Voir le corrigé</summary>

**Actif** : 640 + 45 + 30 = 715 millions.

**Passif** : 410 + 95 = 505 millions.

**Situation nette** : 715 - 505 = **210 millions de DH**. Elle est positive.

**Commentaire.** La trésorerie, 30 millions, ne couvre pas les dettes envers les fournisseurs, 95 millions. Même avec toutes les créances encaissées, on aurait 75 millions. Il manque **20 millions**. La collectivité est solide par son patrimoine, mais tendue à court terme. On ne vend pas une route pour payer une facture.

</details>

### Exercice 5 — Le calendrier de la reddition

Pour l'exercice 2027, indiquez dans l'ordre : la date d'arrêt des livres, la date des états financiers et la date limite de dépôt du projet de loi de règlement. Expliquez l'utilité de chaque étape.

<details><summary>Voir le corrigé</summary>

1. **31 décembre 2027** : arrêt des livres. On fige l'année.
2. **31 mars 2028** : états financiers. On présente le patrimoine et le résultat après centralisation.
3. **31 mars 2029** : date limite de dépôt du projet de loi de règlement, fin du premier trimestre du **deuxième** exercice suivant. Le Parlement contrôle l'exécution.

**Critique possible** : plus d'un an sépare la fin de l'exercice et l'examen parlementaire. Le contrôle est complet, mais il arrive tard pour corriger le budget suivant.

</details>

### Exercice 6 — Sujet de dissertation

La comptabilité générale de l'État : une révolution ou un simple changement de présentation ?

<details><summary>Voir le corrigé</summary>

**Introduction.** Rappeler la tradition : l'État comptait surtout ses encaissements et ses décaissements. La loi organique n° 130-13 généralise la constatation des droits. Problématique : que change-t-elle vraiment ?

**I. Un changement profond du regard**
- A. L'État découvre son patrimoine, ses dettes et ses engagements futurs.
- B. La Cour des comptes certifie : une exigence nouvelle de sincérité.

**II. Un changement qui a des limites**
- A. L'autorisation du Parlement reste budgétaire : on vote des crédits, pas des charges.
- B. Certains biens sont difficiles à évaluer : monuments, forêts, routes. La situation nette ne se lit pas comme celle d'une société.

**Conclusion.** Une révolution pour l'information. Pour la décision, tout dépend de l'usage que le Parlement et les gestionnaires font de ces comptes.

</details>
`,
    qcm: [
      { q: "En comptabilité budgétaire, à quelle année rattache-t-on une dépense ?", choix: ["À l'année de l'engagement","À l'année du visa par le comptable","À l'année de la commande","À l'année du vote du crédit"], bonne: 1, explication: "Article 32 de la loi organique n° 130-13." },
      { q: "En comptabilité générale, on enregistre une opération :", choix: ["dès la naissance du droit ou de l'obligation","au moment du paiement seulement","au moment du vote du budget","à la fin de la législature"], bonne: 0, explication: "Article 33 : constatation des droits et obligations." },
      { q: "Combien de classes compte le plan de comptes de l'État ?", choix: ["Cinq","Sept","Douze","Neuf"], bonne: 3, explication: "Article 103 du décret royal n° 330-66." },
      { q: "Où classer les routes appartenant à l'État ?", choix: ["Classe 4","Classe 6","Classe 2","Classe 8"], bonne: 2, explication: "Actif immobilisé." },
      { q: "Qui établit le compte administratif ?", choix: ["Le comptable","L'ordonnateur","La Cour des comptes","Bank Al-Maghrib"], bonne: 1, explication: "Le comptable établit le compte de gestion." },
      { q: "À qui est destiné le compte de gestion ?", choix: ["Au juge des comptes","Au fournisseur","Au tribunal de commerce","Au conseil des ministres"], bonne: 0, explication: "Il déclenche la vérification puis le jugement des comptes." },
      { q: "Qui certifie la régularité et la sincérité des comptes de l'État ?", choix: ["Le Conseil économique, social et environnemental","Un cabinet choisi par le ministre","La Chambre des représentants","La Cour des comptes"], bonne: 3, explication: "Article 31 de la loi organique n° 130-13." },
      { q: "Actif 820, passif 1 000. Quelle est la situation nette ?", choix: ["180","1 820","- 180","820"], bonne: 2, explication: "820 - 1 000 = - 180." },
      { q: "Date limite de dépôt du projet de loi de règlement pour l'exercice 2025 ?", choix: ["31 décembre 2025","31 mars 2027","31 mars 2026","31 décembre 2027"], bonne: 1, explication: "Fin du premier trimestre du deuxième exercice suivant." },
      { q: "Quel article de la Constitution prévoit la loi de règlement ?", choix: ["L'article 76","L'article 49","L'article 100","L'article 133"], bonne: 0, explication: "Le Gouvernement la soumet chaque année au Parlement." },
      { q: "Un matériel de 480 000 DH dure 6 ans. Perte de valeur par année pleine ?", choix: ["48 000 DH","60 000 DH","480 000 DH","80 000 DH"], bonne: 3, explication: "480 000 ÷ 6 = 80 000." },
      { q: "Où figure une garantie accordée par l'État à un emprunt ?", choix: ["Dans les charges de l'année","Dans la trésorerie","Dans les engagements hors bilan","Dans les produits"], bonne: 2, explication: "Classe 8 : l'obligation est seulement possible." },
      { q: "Quel document ne fait pas partie des états financiers de l'État ?", choix: ["Le tableau de la situation nette","La liste des marchés publics de l'année","Le compte de résultat","Le tableau des flux de trésorerie"], bonne: 1, explication: "Les quatre états sont ces trois documents et les notes." },
    ],
  },
  7: {
    titre: "Responsabilités, débet, gestion de fait et Cour des comptes",
    description: "Responsabilité des ordonnateurs et des comptables publics au Maroc : loi 61-99, débet, décharge, remise, gestion de fait, discipline budgétaire.",
    resume: md`
- Loi n° 61-99 : un seul texte pour ordonnateurs, contrôleurs et comptables, de la prise de fonctions au départ.
- Comptable : responsabilité personnelle et pécuniaire. Il verse ce qui manque.
- Débet : manque en caisse, recette perdue par sa faute ou dépense irrégulière. Il est déclaré par le ministre ou par le juge.
- Assurance obligatoire du comptable, aux frais de l'administration (article 9).
- Jugement des comptes : le comptable est déclaré quitte, en avance ou en débet.
- Appel : 30 jours. Cassation : 60 jours. Révision : jusqu'à 10 ans.
- Gestion de fait : manier des fonds publics sans qualité (article 41 de la loi n° 62-99). La bonne intention ne l'efface pas.
- Amende du comptable de fait : jamais plus que le total des sommes maniées.
- Discipline budgétaire : de 1 000 DH à une année de rémunération nette par infraction, quatre années au total, plus la perte.
- L'ordre écrit du supérieur transfère la responsabilité.
- Décharge : force majeure. Remise gracieuse : situation financière. Jamais en cas de profit personnel.
`,
    exercices: md`
### Exercice 2 — Quelle voie ?

Indiquez la procédure principale : (a) il manque 9 000 DH dans la caisse d'un percepteur ; (b) un sous-ordonnateur divise un marché en dix bons de commande pour éviter l'appel d'offres ; (c) un gardien encaisse des droits de stationnement pour une commune, sans être nommé régisseur ; (d) un agent garde pour lui 50 000 DH de recettes.

<details><summary>Voir le corrigé</summary>

- **(a) Jugement des comptes**, avec un débet possible de 9 000 DH. Le ministre peut aussi le déclarer.
- **(b) Discipline budgétaire** : violation de la réglementation des marchés publics.
- **(c) Gestion de fait** : encaissement sans qualité.
- **(d) Voie pénale** d'abord. Si l'agent n'avait pas qualité pour encaisser, la gestion de fait peut aussi être déclarée.

</details>

### Exercice 3 — Calculs de sanctions

Une responsable perçoit 15 000 DH nets par mois. Elle est poursuivie pour six infractions. La perte prouvée est de 85 000 DH. Calculez le minimum légal des amendes, le plafond par infraction, le plafond total et le maximum à payer hors intérêts.

<details><summary>Voir le corrigé</summary>

- Minimum : 6 × 1 000 = **6 000 DH**.
- Plafond par infraction : 15 000 × 12 = **180 000 DH**.
- Six infractions donneraient 1 080 000 DH, mais le total est limité à 4 × 180 000 = **720 000 DH**.
- Maximum hors intérêts : 720 000 + 85 000 = **805 000 DH**.

Le remboursement n'est pas une amende : il ne compte pas dans le plafond.

</details>

### Exercice 4 — Décharge ou remise ?

(a) Une inondation exceptionnelle détruit la caisse d'une perception. (b) Une comptable a payé par erreur une facture deux fois ; elle a trois enfants à charge et un salaire modeste. (c) Un comptable a utilisé 30 000 DH pour rembourser sa voiture, puis il est tombé malade. Que peuvent-ils demander ?

<details><summary>Voir le corrigé</summary>

- **(a) Décharge de responsabilité** : force majeure, sans profit personnel. Il faut prouver que les précautions normales avaient été prises.
- **(b) Remise gracieuse** : l'erreur n'est pas une force majeure, mais la situation financière peut justifier une aide. Il faut d'abord chercher à récupérer la somme auprès du fournisseur payé deux fois.
- **(c) Ni l'une ni l'autre** : il a tiré un profit personnel. La maladie ne change pas ce point.

</details>

### Exercice 5 — L'ordre du chef

Un agent reçoit de son directeur l'ordre oral d'attester une livraison qui n'a pas eu lieu, « pour ne pas perdre le crédit ». Il signe. Six mois plus tard, une vérification découvre le faux. Quels sont les risques ? Que devait-il faire ?

<details><summary>Voir le corrigé</summary>

**Les risques.** L'agent a certifié un service non fait. Il peut être poursuivi en discipline budgétaire, et au pénal pour le faux. Il peut devoir rembourser la perte.

**L'ordre oral** ne le protège pas : l'article 53 suppose un ordre **écrit**. Même avec un écrit, un ordre manifestement illégal de fabriquer un faux ne le mettrait pas à l'abri du juge pénal.

**Ce qu'il fallait faire.** Refuser de signer. Proposer une solution légale : demander le report si les textes le permettent, ou programmer la dépense l'année suivante. Un crédit perdu vaut mieux qu'un casier judiciaire.

**Le directeur** répond de son côté, si l'agent prouve l'instruction par tout moyen.

</details>

### Exercice 6 — Sujet de dissertation

La responsabilité des gestionnaires publics au Maroc : entre sanction et protection.

<details><summary>Voir le corrigé</summary>

**Introduction.** Partir de l'article 154 de la Constitution : responsabilité et reddition des comptes. Problématique : comment punir les fautes sans décourager ceux qui agissent ?

**I. Des sanctions nombreuses**
- A. Le comptable : une responsabilité sur ses biens, administrative et juridictionnelle.
- B. L'ordonnateur et les autres : discipline budgétaire, gestion de fait, pénal.

**II. Des protections nécessaires**
- A. Avant la décision : contradictoire, réponse, appel, cassation, révision.
- B. Après la décision : assurance, décharge, remise.
- C. Une limite discutée : l'immunité des ministres en discipline budgétaire.

**Conclusion.** Une responsabilité utile est prévisible et proportionnée. Trop faible, elle encourage la négligence. Trop lourde, elle pousse l'agent à ne plus rien signer.

</details>
`,
    qcm: [
      { q: "Quelle est la responsabilité du comptable public ?", choix: ["Politique et collective","Purement morale","Personnelle et pécuniaire","Limitée à une mutation"], bonne: 2, explication: "Article 6 de la loi n° 61-99 : il répond sur ses biens." },
      { q: "Qu'est-ce qu'un débet ?", choix: ["L'amende payée par un fournisseur en retard","La somme que le comptable doit à l'organisme public","Le crédit non utilisé en fin d'année","L'avance remise à un régisseur"], bonne: 1, explication: "Il naît d'un manque, d'une recette perdue ou d'une dépense irrégulière." },
      { q: "Qui paie l'assurance du comptable public ?", choix: ["L'administration","Le comptable","Le fournisseur","La Cour des comptes"], bonne: 0, explication: "Article 9 de la loi n° 61-99, dans sa rédaction applicable depuis 2011." },
      { q: "Solde de caisse attendu : 95 000 DH ; trouvé : 88 500 DH. Montant du débet ?", choix: ["7 500 DH","88 500 DH","183 500 DH","6 500 DH"], bonne: 3, explication: "95 000 - 88 500 = 6 500." },
      { q: "Que peut déclarer la décision définitive sur un compte ?", choix: ["Le comptable élu, nommé ou révoqué","La dépense utile, inutile ou urgente","Le comptable quitte, en avance ou en débet","Le budget voté, modifié ou refusé"], bonne: 2, explication: "Article 40 de la loi n° 62-99." },
      { q: "Quel est le délai d'appel contre une décision de la Cour des comptes ?", choix: ["8 jours","30 jours","3 mois","1 an"], bonne: 1, explication: "L'appel est porté devant les chambres réunies." },
      { q: "Qui est comptable de fait ?", choix: ["Celui qui manie des fonds publics sans y être habilité","Tout comptable qui a plus de vingt ans de service","Le régisseur nommé dans les formes","Le comptable d'une société privée"], bonne: 0, explication: "Article 41 de la loi n° 62-99." },
      { q: "Quel est le plafond de l'amende du comptable de fait ?", choix: ["Un mois de rémunération nette de l'intéressé","1 000 DH, quel que soit le montant manié","Dix fois le montant des fonds maniés","Le total des sommes détenues ou utilisées irrégulièrement"], bonne: 3, explication: "Article 44 ; pas d'amende si les faits sont poursuivis au pénal." },
      { q: "Une rémunération nette annuelle est de 150 000 DH. Plafond total des amendes de discipline budgétaire ?", choix: ["150 000 DH","300 000 DH","600 000 DH","1 500 000 DH"], bonne: 2, explication: "Quatre fois la rémunération annuelle nette." },
      { q: "Qui échappe à la discipline budgétaire et financière ?", choix: ["Les sous-ordonnateurs","Les membres du gouvernement, dans leurs fonctions","Les agents placés sous un ordonnateur","Les directeurs d'établissements publics"], bonne: 1, explication: "Article 52 ; les parlementaires sont aussi exclus." },
      { q: "Un vol avec effraction survient malgré toutes les précautions. Que demande le comptable ?", choix: ["La décharge de responsabilité","La réquisition de l'ordonnateur","L'admission en non-valeur","Une loi de règlement"], bonne: 0, explication: "La force majeure fonde la décharge (article 10)." },
      { q: "Quel motif fonde la remise gracieuse ?", choix: ["L'ancienneté du demandeur","L'accord du fournisseur","L'approche de la retraite","La situation financière du demandeur"], bonne: 3, explication: "Sans profit personnel, ni insolvabilité organisée." },
      { q: "Un agent reçoit un ordre irrégulier de son chef. Quel document peut transférer la responsabilité ?", choix: ["Un témoin de la conversation","Le relevé d'appels","L'ordre écrit","Le tableau des congés"], bonne: 2, explication: "Article 53 de la loi n° 62-99." },
    ],
  },
};

export default chapitres;
