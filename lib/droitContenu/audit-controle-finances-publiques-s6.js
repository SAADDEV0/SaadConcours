// Audit et contrôle des finances publiques (S6) — compléments par chapitre : description SEO, résumé, exercices 2 à 6, QCM.
const md = String.raw;

const chapitres = {
  1: {
    titre: "Contrôler et auditer l'argent public : notions et normes",
    description: "Contrôle, audit, inspection, évaluation : définitions, trois types d'audit, trois intervenants, normes INTOSAI et étapes de l'histoire marocaine.",
    resume: md`
- **Contrôle** : comparer le réel et la règle. **Audit** : examen méthodique, indépendant, fondé sur des preuves.
- **Inspection** : elle cherche des faits et des responsabilités. **Contrôle de gestion** : il accompagne le responsable toute l'année.
- **Évaluation** : elle juge les effets d'une politique.
- Trois audits : **financier**, **conformité**, **performance**.
- Trois « E » : économie (bon prix), efficience (bon usage des moyens), efficacité (but atteint).
- Trois intervenants : **auditeur**, **partie responsable**, **utilisateurs**.
- Pas de constat sans **critère**.
- INTOSAI (1953), Déclaration de **Lima** (1977), Déclaration de **Mexico** (2007), normes **ISSAI**.
- Normes générales, normes de travail, normes de rapport.
- Dates : 1960 (IGF), 1979 (Cour des comptes), 1996, 2002 (loi n° 62-99), 2011, 2026 (contrôle interne des ministères).
- L'auditeur donne une **assurance raisonnable** et vise les anomalies **significatives**.
- Constitution : articles 1, 147, 149 et 156.
`,
    exercices: md`
### Exercice 2 — Économie, efficience ou efficacité ?

Associez chaque constat à un des trois « E » : 1. le ministère a payé ses tablettes 18 % plus cher que le prix du marché ; 2. la campagne visait 10 000 vaccinations et en a fait 9 800 ; 3. deux centres ont le même personnel, l'un reçoit 40 usagers par jour, l'autre 90 ; 4. le centre de formation fonctionne bien, mais un seul diplômé sur dix trouve un emploi, alors que l'objectif était six.

<details><summary>Voir le corrigé</summary>

1. **Économie** : le prix d'achat est trop élevé.
2. **Efficacité** : 9 800 / 10 000 = 98 % de l'objectif.
3. **Efficience** : même moyen, résultats très différents.
4. **Efficacité** : l'objectif d'insertion n'est pas atteint (1 au lieu de 6 sur 10).

</details>

### Exercice 3 — Trouver les trois intervenants

La Cour des comptes publie un rapport sur la gestion d'un office public chargé de l'eau dans une région. Désignez les trois intervenants et proposez un critère d'audit.

<details><summary>Voir le corrigé</summary>

- **Auditeur** : la Cour des comptes.
- **Partie responsable** : la direction de l'office, qui gère les moyens.
- **Utilisateurs** : le Gouvernement, le Parlement, le conseil d'administration, les abonnés et le public.
- **Critère possible** : le taux de pertes d'eau fixé dans le contrat-programme signé avec l'État, ou un article du règlement des achats de l'office.

</details>

### Exercice 4 — Quelle norme est violée ?

Dites quelle famille de normes est en cause : a. l'auditrice est la sœur du directeur audité ; b. aucun document ne prouve le chiffre cité page 4 ; c. l'auditeur raconte ses découvertes dans un café ; d. le rapport dit « la situation semble curieuse » sans conclure.

<details><summary>Voir le corrigé</summary>

- **a.** Norme **générale** : l'indépendance. Le lien familial suffit à créer le doute.
- **b.** Norme de **travail** : la preuve et le dossier.
- **c.** Norme **générale** : le secret professionnel.
- **d.** Norme de **rapport** : l'avis doit être clair et motivé.

</details>

### Exercice 5 — Transformer une opinion en constat

Réécrivez cette phrase en constat d'audit : « Les voitures du service sont utilisées n'importe comment. » Inventez des données réalistes.

<details><summary>Voir le corrigé</summary>

**Proposition :** « Entre le 1er avril et le 30 juin 2026, 47 sorties sur les 130 examinées n'ont pas d'ordre de mission, soit 36 %. La note interne du service impose pourtant un ordre signé avant chaque départ. »

La phrase contient une **période**, un **nombre**, une **part** (47 / 130 = 36,15 %) et un **critère**. Elle ne juge personne et elle peut être vérifiée.

</details>

### Exercice 6 — Dissertation courte

« L'audit des finances publiques protège-t-il l'argent ou la confiance ? » Donnez une introduction et un plan détaillé.

<details><summary>Voir le corrigé</summary>

**Introduction.** Le citoyen verse l'impôt sans choisir chaque dépense. Il s'en remet à des responsables. L'article premier de la Constitution lie la responsabilité à la reddition des comptes. L'audit vérifie l'usage de l'argent ; il permet surtout de croire celui qui rend compte. Que protège-t-il en premier ?

**I. L'audit protège l'argent**
- A. Il repère les erreurs, les pertes et les dépenses sans résultat.
- B. Il propose des corrections et renforce le contrôle interne.

**II. L'audit construit la confiance**
- A. L'indépendance et les normes rendent l'avis crédible.
- B. La publication met le rapport entre les mains du Parlement et du public.

**Ouverture.** La confiance baisse si les recommandations restent sans suite : le suivi compte autant que le rapport.

</details>
`,
    qcm: [
      { q: "Un examen méthodique et indépendant, fondé sur des preuves, qui finit par des recommandations est :", choix: ["un audit","une inspection","une ordonnance","un visa"], bonne: 0, explication: "L'inspection recherche surtout des faits et des responsabilités." },
      { q: "L'ISSAI 100 distingue trois types d'audit public. Lequel n'en fait pas partie ?", choix: ["L'audit financier","L'audit de conformité","L'audit de performance","L'audit électoral"], bonne: 3, explication: "Les trois types sont financier, conformité et performance." },
      { q: "Acheter au bon prix, pour une qualité donnée, relève de :", choix: ["l'efficacité","l'équité","l'économie","la régularité"], bonne: 2, explication: "L'efficacité regarde le but ; l'efficience compare moyens et résultats." },
      { q: "Les trois intervenants d'un audit sont l'auditeur, la partie responsable et :", choix: ["le juge pénal","les utilisateurs du rapport","le comptable public","le fournisseur"], bonne: 1, explication: "Le rapport est écrit pour un lecteur : Parlement, Gouvernement, public." },
      { q: "La Déclaration de Lima de 1977 insiste sur :", choix: ["l'indépendance de l'institution de contrôle","le prix des missions d'audit","la suppression du contrôle préalable","la fusion des corps de contrôle"], bonne: 0, explication: "Elle est le texte de base de l'INTOSAI." },
      { q: "L'Inspection générale des finances est :", choix: ["une juridiction financière","une commission du Parlement","une autorité élue","un corps administratif rattaché au ministre"], bonne: 3, explication: "Elle est organisée par le dahir du 14 avril 1960." },
      { q: "Quel article de la Constitution présente la Cour des comptes comme l'institution supérieure de contrôle des finances publiques ?", choix: ["L'article 49","L'article 100","L'article 147","L'article 133"], bonne: 2, explication: "L'article 148 traite de son assistance au Parlement et de son rapport annuel." },
      { q: "Le « critère » d'audit désigne :", choix: ["le montant de la facture d'audit","la référence à laquelle on compare la réalité","le grade de l'auditeur","le nombre de pages du rapport"], bonne: 1, explication: "Une loi, une norme ou un objectif peut servir de critère." },
      { q: "L'auditeur donne une assurance :", choix: ["raisonnable","absolue","symbolique","personnelle"], bonne: 0, explication: "Il travaille par sondage et ne peut pas promettre une certitude." },
      { q: "Une somme faible détournée par un responsable peut être significative à cause de :", choix: ["son arrondi","sa date d'impression","sa monnaie","sa nature"], bonne: 3, explication: "Le montant n'est pas le seul critère de signification." },
      { q: "Le suivi mensuel des objectifs à côté du responsable relève :", choix: ["de l'inspection","du jugement des comptes","du contrôle de gestion","de la certification"], bonne: 2, explication: "Il est permanent, alors que l'audit est une mission limitée." },
      { q: "La loi n° 62-99 est aussi appelée :", choix: ["charte des services publics","code des juridictions financières","loi organique relative à la loi de finances","code des marchés"], bonne: 1, explication: "Elle régit la Cour des comptes et les cours régionales." },
      { q: "L'adjectif « interne » appliqué à un contrôle dépend :", choix: ["du point de vue de l'organisme considéré","de la taille du bureau de l'auditeur","du montant contrôlé","de la langue du rapport"], bonne: 0, explication: "L'IGF est externe pour un office public et interne à l'État." },
    ],
  },
  2: {
    titre: "Contrôle interne et risques : la première protection",
    description: "Décret 2-22-381 de 2026, cinq composantes du COSO, séparation des tâches, carte des risques, audit de capacité : organiser le contrôle interne.",
    resume: md`
- **Contrôle interne** : procédures et mesures prises par tous les agents pour bien gérer (décret n° 2-22-381, article 2).
- Quatre fonctions : diagnostic, risques, respect des textes, information fiable.
- Comité sectoriel : secrétaire général, inspecteur général, responsables de programmes.
- **Rapport annuel** du comité ; **évaluation annuelle** par l'inspection générale du ministère.
- Cinq composantes : environnement, risques, activités de contrôle, information, pilotage. Dix-sept principes.
- Quatre tâches à séparer : **décision, détention, enregistrement, contrôle**.
- **Criticité = probabilité × impact.**
- Réponses : réduire, partager, éviter, accepter. Il reste un risque **résiduel**.
- Contrôles préventifs ou détectifs, manuels ou automatiques.
- **Contrôle modulé** : allègement pour les services qui savent se contrôler (décret n° 2-07-1235).
- Audit de capacité : finances, exécution de la dépense, contrôle interne, information.
- Limites : collusion, erreur, ordre de passer outre, procédure non appliquée.
`,
    exercices: md`
### Exercice 2 — Ranger dans la bonne composante

Associez chaque fait à une composante : 1. le directeur déclare lui-même ses cadeaux reçus ; 2. le logiciel bloque une commande sans crédit ; 3. le service dresse la liste des fraudes possibles dans les bourses ; 4. les agents reçoivent un guide clair des achats ; 5. une équipe vérifie en décembre si les corrections de juin sont faites.

<details><summary>Voir le corrigé</summary>

1. **Environnement de contrôle** : l'exemplarité du responsable.
2. **Activités de contrôle** : contrôle préventif automatique.
3. **Évaluation des risques** : le principe 8 vise la fraude.
4. **Information et communication**.
5. **Pilotage**.

</details>

### Exercice 3 — Classer les risques d'un chantier

Une délégation note quatre risques : retard du fournisseur (probabilité 4, impact 3) ; accident grave (2, 5) ; travaux payés mais non faits (3, 5) ; perte d'un plan (3, 1). Calculez les criticités, classez-les et choisissez une réponse pour le premier.

<details><summary>Voir le corrigé</summary>

- Retard : 4 × 3 = **12**
- Accident : 2 × 5 = **10**
- Travaux payés mais non faits : 3 × 5 = **15**
- Perte d'un plan : 3 × 1 = **3**

Classement : 15, 12, 10, 3. Le premier risque est le paiement de travaux non faits. **Réponse : réduire.** Un technicien du service mesure les travaux sur place et signe avec le bureau d'études avant chaque décompte. Si la probabilité passe de 3 à 1, le risque résiduel vaut 1 × 5 = 5.

</details>

### Exercice 4 — Un contrôle vaut-il son prix ?

Une direction perd environ 24 000 DH par an en doubles paiements. Solution A : un agent relit tout, 60 000 DH par an, pertes presque nulles. Solution B : un réglage du logiciel, 15 000 DH une seule fois, pertes réduites de 75 %. Comparez sur trois ans.

<details><summary>Voir le corrigé</summary>

- **Sans rien faire** : 24 000 × 3 = 72 000 DH de pertes.
- **A** : 60 000 × 3 = **180 000 DH** de coût. Le contrôle coûte plus que les pertes évitées (72 000).
- **B** : 15 000 DH de coût. Pertes restantes : 24 000 × 25 % = 6 000 par an, soit 18 000. Total : **33 000 DH**.

La solution B est la meilleure : 72 000 − 33 000 = 39 000 DH de gain sur trois ans. Il faut tout de même suivre les 6 000 DH restants.

</details>

### Exercice 5 — Peut-on alléger ?

Un service ordonnateur demande l'allègement supplémentaire de l'article 14 du décret n° 2-07-1235. Il a un manuel de procédures et un logiciel sûr. Il n'a pas d'audit interne et n'a jamais été évalué. Que répondre ?

<details><summary>Voir le corrigé</summary>

La demande ne peut pas aboutir en l'état.

- L'article 15 exige, en plus du contrôle interne, un **système d'audit** et de contrôle internes.
- L'article 14 exige une **évaluation de la capacité de gestion**, faite selon l'article 27.

Le service doit organiser un audit interne, puis demander l'évaluation. L'audit de capacité examinera la gestion financière, l'exécution de la dépense, le contrôle interne et l'information. L'allègement résulte ensuite d'un **arrêté** du ministre chargé des finances.

</details>

### Exercice 6 — Question de réflexion

« Le contrôle interne protège aussi l'agent honnête. » Commentez en une quinzaine de lignes.

<details><summary>Voir le corrigé</summary>

**Idées attendues :**

- Un agent seul face à un manque ne peut pas prouver sa bonne foi. Un registre signé par deux personnes parle pour lui.
- La procédure écrite le protège d'un ordre irrégulier : il peut montrer la règle.
- La séparation des tâches partage la responsabilité et réduit la tentation.
- L'article 54 de la loi n° 62-99 vise les carences graves dans les contrôles et les négligences répétées dans le rôle de direction. Organiser le contrôle protège donc aussi le **chef**.
- Limite : trop de signatures diluent la responsabilité. Chacun signe en pensant que l'autre a vérifié.

**Conclusion possible :** un bon système ne soupçonne pas les personnes ; il évite qu'on ait à les soupçonner.

</details>
`,
    qcm: [
      { q: "Le décret n° 2-22-381 du 23 juillet 2026 concerne :", choix: ["la certification des comptes de l'État","le contrôle interne des départements ministériels","le statut des inspecteurs des finances","le contrôle des partis politiques"], bonne: 1, explication: "Il a été publié au Bulletin officiel du 30 juillet 2026." },
      { q: "Qui évalue chaque année le système de contrôle interne d'un ministère selon ce décret ?", choix: ["L'inspection générale du ministère","La Chambre des représentants","Le commissaire aux comptes","Le wali de la région"], bonne: 0, explication: "Article 6 du décret." },
      { q: "Le référentiel dont s'inspire l'annexe du décret est :", choix: ["le CGNC","le code de commerce","le plan de Lima","le COSO"], bonne: 3, explication: "Version de 2013, avec cinq composantes et dix-sept principes." },
      { q: "Quelle composante correspond à l'exemplarité des dirigeants ?", choix: ["Le pilotage","L'information","L'environnement de contrôle","L'évaluation des risques"], bonne: 2, explication: "Les principes 1 à 5 portent sur l'intégrité, l'organisation et les compétences." },
      { q: "La même personne garde le stock et fait l'inventaire. Quelles fonctions cumule-t-elle ?", choix: ["Décision et paiement","Détention et contrôle","Décision et enregistrement","Vote et exécution"], bonne: 1, explication: "Celui qui garde ne doit pas être le seul à compter." },
      { q: "Un risque a une probabilité de 3 et un impact de 4. Sa criticité est :", choix: ["12","7","1","34"], bonne: 0, explication: "On multiplie : 3 × 4 = 12." },
      { q: "Prendre une assurance contre l'incendie revient à :", choix: ["accepter le risque","éviter le risque","cacher le risque","partager le risque"], bonne: 3, explication: "Une part des conséquences est portée par l'assureur." },
      { q: "Le logiciel refuse une facture déjà payée. Ce contrôle est :", choix: ["détectif et manuel","détectif et automatique","préventif et automatique","préventif et manuel"], bonne: 2, explication: "Il agit avant le paiement et sans intervention humaine." },
      { q: "Ce qui reste d'un risque après la mise en place d'un contrôle est :", choix: ["le risque initial","le risque résiduel","le risque nul","le risque fiscal"], bonne: 1, explication: "Aucun contrôle ne supprime tous les risques." },
      { q: "L'audit de capacité de gestion de l'article 27 du décret n° 2-07-1235 peut être mené par :", choix: ["l'IGF ou la Trésorerie générale du Royaume","le fournisseur principal du service","le service audité lui-même","le Conseil économique, social et environnemental"], bonne: 0, explication: "D'autres corps d'inspection ou un organisme accrédité peuvent aussi le faire." },
      { q: "Si un service ne remplit plus les conditions du contrôle modulé, le ministre chargé des finances peut :", choix: ["supprimer le service ordonnateur","juger pénalement le responsable","augmenter le budget du service","suspendre le contrôle modulé et ordonner un audit"], bonne: 3, explication: "Article 26 du décret n° 2-07-1235." },
      { q: "L'audit interne est :", choix: ["le système lui-même","un autre nom du budget","une fonction qui vérifie le système","une phase de la dépense"], bonne: 2, explication: "Le contrôle interne appartient à tous ; l'audit interne l'examine par missions." },
      { q: "L'entente secrète entre deux agents pour contourner une procédure s'appelle :", choix: ["la délégation","la collusion","la prescription","la consolidation"], bonne: 1, explication: "C'est une limite classique du contrôle interne." },
    ],
  },
  3: {
    titre: "Conduire une mission d'audit, du plan au rapport",
    description: "Préparer, tester, prouver, écrire : les étapes d'une mission d'audit public, le sondage, la fiche de constat, la contradiction et les recommandations.",
    resume: md`
- Cinq phases : **préparation, exécution, contradiction, rapport, suivi**.
- On part d'une **question**, puis d'un critère, puis d'une preuve.
- Une preuve est **suffisante, pertinente et fiable**.
- Une source extérieure écrite vaut mieux qu'une parole interne.
- **Recouper** : confirmer par deux sources.
- Intervalle du tirage systématique = population / échantillon.
- On ne projette que le résultat d'un tirage **aléatoire**, et on parle d'estimation.
- Fiche : **constat, critère, cause, conséquence, recommandation**.
- Contradiction : 30 jours (inspection de ministère), 15 jours (IGF, performance), 2 mois (Cour des comptes, article 80).
- Opinion sur des comptes : sans réserve, avec réserves, refus, impossibilité.
- Une recommandation dit **quoi, qui et quand**.
- Suivi : réalisée, en cours, non commencée.
`,
    exercices: md`
### Exercice 2 — Remettre dans l'ordre

Classez ces actes : a. envoyer le rapport provisoire ; b. tirer l'échantillon ; c. vérifier un an après si les mesures sont prises ; d. lire l'organigramme et le budget ; e. écrire le programme de travail ; f. signer le rapport définitif.

<details><summary>Voir le corrigé</summary>

Ordre : **d, e, b, a, f, c**.

- d et e : **préparation** ;
- b : **exécution** ;
- a : **contradiction** ;
- f : **rapport** ;
- c : **suivi**.

</details>

### Exercice 3 — Tirer un échantillon

Une équipe veut 75 factures parmi 2 250. Le nombre tiré au sort est 8. Donnez l'intervalle, les quatre premières factures et la dernière. Six factures sont irrégulières : que peut-on écrire ?

<details><summary>Voir le corrigé</summary>

- Intervalle : 2 250 / 75 = **30**.
- Premières factures : **8, 38, 68, 98**.
- Dernière : 8 + 74 × 30 = 8 + 2 220 = **2 228**.
- Taux : 6 / 75 = **8 %**. Estimation sur l'ensemble : 2 250 × 8 % = **180** factures environ.

Phrase correcte : « Sur 75 factures tirées de façon systématique, 6 sont irrégulières, soit 8 %. Ce taux conduit à estimer le nombre de cas à environ 180. »

</details>

### Exercice 4 — Quelle preuve choisir ?

Proposez la meilleure preuve pour savoir si : 1. un groupe électrogène existe ; 2. le solde bancaire d'une association est exact ; 3. les pénalités de retard d'un marché ont été bien calculées ; 4. une formation de trois jours a vraiment eu lieu.

<details><summary>Voir le corrigé</summary>

1. **Observation physique** : voir l'appareil et relever son numéro de série, à comparer avec la facture.
2. **Confirmation** écrite de la banque.
3. **Recalcul** à partir de l'ordre de service, du délai et de la date de réception.
4. **Recoupement** : feuilles de présence signées, appel à quelques participants, facture de la salle. Une seule de ces pièces ne suffit pas.

</details>

### Exercice 5 — Cause ou conséquence ?

Un rapport dit : « Les médicaments périment au dépôt de Midelt. Le stock n'est pas classé par date. Les centres de santé manquent de produits. La perte est de 84 000 DH sur un stock de 1 200 000 DH. » Classez les éléments, calculez le taux de perte et proposez une recommandation.

<details><summary>Voir le corrigé</summary>

- **Constat** : des médicaments périment ; perte de 84 000 / 1 200 000 = **7 %** du stock.
- **Cause** : pas de classement par date. On peut creuser : y a-t-il une procédure ? un logiciel ?
- **Conséquences** : perte d'argent et manque de produits pour les patients.
- **Critère** à rechercher : la règle « premier périmé, premier sorti » dans la procédure de gestion des stocks.
- **Recommandation** : étiqueter les lots par date, faire sortir d'abord les plus proches de la péremption et éditer chaque mois la liste des lots qui expirent dans les six mois. Responsable : le pharmacien du dépôt.

</details>

### Exercice 6 — La réponse de l'audité

Le rapport provisoire reproche à un service l'absence de trois procès-verbaux de réception. Le service répond : il joint deux procès-verbaux signés à la bonne date ; pour le troisième, il écrit « tout le monde sait que le matériel est là ». Que doit faire l'auditeur ?

<details><summary>Voir le corrigé</summary>

- **Deux procès-verbaux** : il vérifie les dates, les signatures et la cohérence avec les bons de livraison. Si tout concorde, il **retire** ces deux cas.
- **Troisième cas** : une affirmation ne remplace pas une pièce. Il maintient le constat. Il peut aussi aller **voir** le matériel : sa présence réduit le risque de paiement sans livraison, mais l'absence de procès-verbal reste un manquement à la procédure.
- Le rapport définitif cite la réponse et explique la position finale.

La contradiction a servi : un constat de trois cas devient un constat d'un cas, exact et plus solide.

</details>
`,
    qcm: [
      { q: "Quelle est la première chose à fixer dans une mission ?", choix: ["Le titre du rapport","Les sanctions","Les questions d'audit","Le nombre de photos"], bonne: 2, explication: "Les questions commandent les critères, les preuves et l'échantillon." },
      { q: "Écrire à la banque pour connaître un solde est une technique de :", choix: ["recalcul","confirmation par un tiers","observation physique","sondage raisonné"], bonne: 1, explication: "La source est extérieure au service audité, donc plus fiable." },
      { q: "On veut 100 dossiers parmi 4 000. L'intervalle du tirage systématique est :", choix: ["40","100","25","400"], bonne: 0, explication: "4 000 / 100 = 40." },
      { q: "Un auditeur choisit exprès les 20 dossiers les plus suspects. Le taux d'erreur trouvé :", choix: ["vaut pour toute la population","doit être doublé","prouve une fraude générale","ne se projette pas sur l'ensemble"], bonne: 3, explication: "Seul un tirage aléatoire permet une estimation de l'ensemble." },
      { q: "Dans la fiche de constat, « la procédure ne prévoit pas de relecture » est plutôt :", choix: ["une conséquence","un critère","une cause","une opinion"], bonne: 2, explication: "Elle explique pourquoi l'erreur n'a pas été vue." },
      { q: "Le délai maximal laissé aux services pour répondre à l'inspection générale de leur ministère est de :", choix: ["15 jours","30 jours","2 mois","6 mois"], bonne: 1, explication: "Article 5 du décret n° 2-11-112." },
      { q: "Pour l'audit de performance, les ministères répondent au rapport provisoire de l'IGF dans un délai de :", choix: ["15 jours","30 jours","2 mois","1 an"], bonne: 0, explication: "Article 10 de l'arrêté n° 740-18." },
      { q: "La procédure contradictoire permet à l'audité :", choix: ["de choisir les auditeurs","d'annuler la mission","de signer le rapport à leur place","de répondre avant le rapport définitif"], bonne: 3, explication: "Elle protège l'audité et améliore la qualité du rapport." },
      { q: "Un entretien avec le chef de service est une preuve :", choix: ["suffisante dans tous les cas","interdite en audit public","à recouper avec d'autres sources","plus forte qu'un relevé bancaire"], bonne: 2, explication: "Une parole interne a une force limitée." },
      { q: "Les comptes sont corrects, sauf les stocks. L'auditeur donne une opinion :", choix: ["sans réserve","avec réserves","impossible à formuler","orale"], bonne: 1, explication: "La réserve vise un point nommé." },
      { q: "Quelle recommandation est la plus utile ?", choix: ["« Le chef du magasin fera un inventaire chaque trimestre dès avril »","« Il faut plus de rigueur »","« Le magasin doit être meilleur »","« Les agents feront des efforts »"], bonne: 0, explication: "Elle dit qui, quoi et quand." },
      { q: "Suivre un seul dossier du début à la fin s'appelle :", choix: ["une opinion avec réserves","une réunion d'ouverture","une confirmation","un test de cheminement"], bonne: 3, explication: "Il permet de comparer la procédure écrite et la réalité." },
      { q: "Sur 60 pièces tirées au hasard, 3 sont fausses. Le taux d'anomalie est de :", choix: ["3 %","20 %","5 %","0,5 %"], bonne: 2, explication: "3 / 60 = 0,05." },
    ],
  },
  4: {
    titre: "L'IGF, l'IGAT et les inspections des ministères",
    description: "Inspection générale des finances, IGAT, inspections générales des ministères : rattachement, missions, programme annuel, délais et suites des rapports.",
    resume: md`
- Trois corps de l'exécutif : **IGF**, **IGAT**, **inspections générales des ministères**. Ils ne jugent pas.
- **IGF** : dahir n° 1-59-269 du 14 avril 1960 ; ministre des finances ; compétence interministérielle.
- Elle vérifie la **régularité**, la **sincérité** et la **matérialité** des opérations.
- Elle audite aussi les projets à financement étranger, la performance et la capacité de gestion.
- **IGAT** : ministre de l'Intérieur ; décret n° 2-94-100 du 16 juin 1994 ; collectivités territoriales.
- **Inspections des ministères** : décret n° 2-11-112 du 23 juin 2011 ; rattachées au **ministre**.
- Réponse des services : **30 jours** au maximum. Rapport annuel : avant le **31 mars**.
- Elles suivent les recommandations de la Cour des comptes et de l'IGF.
- Elles évaluent le **contrôle interne** chaque année depuis le décret de 2026.
- Suites : correction, Cour des comptes (article 57 de la loi n° 62-99), justice.
- Un rapport contient des **présomptions**, pas une condamnation.
- L'agent contrôlé répond, communique les pièces et peut s'expliquer.
`,
    exercices: md`
### Exercice 2 — Vrai ou faux

Répondez et justifiez : 1. L'IGF dépend du Chef du gouvernement. 2. L'inspection générale d'un ministère peut suivre une recommandation de la Cour des comptes. 3. L'IGAT peut révoquer un président de commune. 4. Une vérification de caisse doit être annoncée une semaine avant.

<details><summary>Voir le corrigé</summary>

1. **Faux.** Elle dépend du ministre chargé des finances.
2. **Vrai.** Le décret n° 2-11-112 lui confie ce suivi.
3. **Faux.** Elle rédige un rapport. La révocation relève du juge administratif.
4. **Faux.** Elle est inopinée : l'annonce lui ferait perdre son intérêt.

</details>

### Exercice 3 — Calculer les délais

Une inspection générale envoie son projet de rapport ; un service le reçoit le 12 janvier 2026. a. Jusqu'à quelle date peut-il répondre, si on lui laisse le délai maximal ? b. Quand l'inspection doit-elle remettre la synthèse de ses activités de 2026 ?

<details><summary>Voir le corrigé</summary>

- **a.** 12 janvier + 30 jours = **11 février 2026**.
- **b.** Avant le **31 mars 2027** : l'article 5 vise l'année qui suit celle des activités.

Le délai de 30 jours est un **maximum**. L'inspection peut en fixer un plus court.

</details>

### Exercice 4 — Régularité, sincérité, matérialité

Quelle qualité manque ? a. Une facture porte « 50 chaises », on en a reçu 50, mais le bon de commande n'a jamais été signé. b. La facture porte « 50 chaises », aucune chaise n'est arrivée. c. Des travaux de peinture sont décrits comme « achat de fournitures de bureau » pour utiliser une autre ligne.

<details><summary>Voir le corrigé</summary>

- **a.** La **régularité** : la procédure d'engagement n'a pas été suivie. L'opération est réelle.
- **b.** La **matérialité** : l'opération n'existe pas. C'est le cas le plus grave.
- **c.** La **sincérité** : l'opération existe, mais sa description est fausse. La règle d'imputation est aussi violée.

</details>

### Exercice 5 — Organiser la coordination

Un office public a reçu, entre février et juin, l'IGF, son auditeur externe et l'inspection de son ministère. Chacun a demandé les mêmes contrats. Le directeur se plaint. Proposez trois mesures qui ne réduisent pas le contrôle.

<details><summary>Voir le corrigé</summary>

1. **Partager les programmes** annuels entre corps de contrôle, pour éviter les mêmes dates.
2. **Créer un dossier permanent** dans l'office : statuts, contrats, organigramme, procès-verbaux, à jour et numérisés.
3. **Désigner un correspondant** unique qui remet les pièces contre une liste signée et suit toutes les recommandations.

On peut ajouter que chaque auditeur lit les rapports précédents avant de venir. Le contrôle reste entier : on supprime seulement les demandes répétées.

</details>

### Exercice 6 — Étude de texte

« Les observations issues des rapports d'inspection ne sont que des présomptions. » Expliquez cette idée, puis son intérêt pour l'agent et pour l'administration.

<details><summary>Voir le corrigé</summary>

**Sens.** L'inspecteur relève des faits selon les règles de son corps. Il n'organise pas un procès. Ses observations sont transmises au procureur général du Roi près la Cour des comptes, qui décide de poursuivre ou de classer. Le juge examine ensuite l'affaire.

**Pour l'agent.** Il garde le droit de se défendre, d'apporter des preuves et de contester. Un rapport négatif n'est pas une condamnation.

**Pour l'administration.** Le rapport reste précieux. Il permet de corriger sans attendre la fin du procès. Il doit être soigné : une observation mal prouvée sera écartée.

**Conclusion.** La phrase sépare deux moments : **chercher** et **juger**.

</details>
`,
    qcm: [
      { q: "L'Inspection générale des finances est organisée par :", choix: ["le dahir du 12 août 1913","la loi n° 62-99 du 13 juin 2002","le décret n° 2-11-112 du 23 juin 2011","le dahir n° 1-59-269 du 14 avril 1960"], bonne: 3, explication: "Elle relève du ministre chargé des finances." },
      { q: "L'IGAT dépend du ministre :", choix: ["des Finances","de la Justice","de l'Intérieur","de l'Agriculture"], bonne: 2, explication: "Son terrain est l'administration territoriale et les collectivités." },
      { q: "L'inspection générale d'un ministère est rattachée :", choix: ["au secrétaire général","directement au ministre","au trésorier ministériel","au contrôleur d'État"], bonne: 1, explication: "Ce rattachement protège son indépendance à l'égard des directions." },
      { q: "Une facture décrit un travail qui n'a jamais été fait. Il manque surtout :", choix: ["la matérialité","la publicité","la prescription","la solidarité"], bonne: 0, explication: "L'opération n'existe pas." },
      { q: "Une vérification de caisse est en principe :", choix: ["annoncée un mois avant","faite par courrier","réservée au juge","inopinée"], bonne: 3, explication: "L'effet de surprise permet de voir la situation réelle." },
      { q: "Avant quelle date la synthèse annuelle d'une inspection générale est-elle remise au ministre ?", choix: ["Le 31 décembre de l'année en cours","Le 30 juin de l'année suivante","Le 31 mars de l'année suivante","Le 1er janvier de l'année suivante"], bonne: 2, explication: "Article 5 du décret n° 2-11-112." },
      { q: "Qui fixe le programme annuel d'une inspection générale de ministère ?", choix: ["Le Parlement, en séance publique","Le ministre, sur proposition de l'inspecteur général","La Cour des comptes, par ordonnance","Le wali, après avis du conseil régional"], bonne: 1, explication: "Article 3 ; des missions urgentes peuvent s'ajouter." },
      { q: "L'IGF peut auditer un projet financé par une banque étrangère de développement :", choix: ["oui, c'est une de ses missions","non, seul le prêteur le peut","non, c'est interdit par la Constitution","oui, mais après dix ans"], bonne: 0, explication: "Le prêteur reçoit ainsi une assurance sur l'emploi des fonds." },
      { q: "Un rapport d'inspection révèle une irrégularité financière. Le ministre des finances peut :", choix: ["mettre lui-même le responsable en débet","annuler le budget du ministère","dissoudre le service","saisir la Cour des comptes par l'intermédiaire de son procureur général"], bonne: 3, explication: "Article 57 de la loi n° 62-99." },
      { q: "Les observations d'un rapport d'inspection ont la valeur :", choix: ["d'un jugement définitif","d'une loi","de présomptions","d'un aveu"], bonne: 2, explication: "Elles sont discutées devant le juge." },
      { q: "Quel organe reçoit les plaintes des usagers et travaille avec les inspections générales ?", choix: ["Bank Al-Maghrib","Le Médiateur","La Chambre des conseillers","Le Conseil de la concurrence"], bonne: 1, explication: "Le décret de 2011 prévoit ce lien." },
      { q: "Un audit se distingue d'une inspection, car il part surtout :", choix: ["d'un programme fondé sur les risques","d'une lettre anonyme","d'une condamnation","d'une élection"], bonne: 0, explication: "L'inspection répond souvent à une plainte ou à un incident." },
      { q: "L'agent contrôlé doit en priorité :", choix: ["refuser l'accès aux locaux","corriger les anciens registres","choisir l'inspecteur","communiquer les pièces demandées"], bonne: 3, explication: "Il peut ensuite s'expliquer et joindre ses propres documents." },
    ],
  },
  5: {
    titre: "Auditer les entreprises publiques, les communes et les marchés",
    description: "Loi 69-00, comité d'audit, audit annuel des communes (loi organique 113-14), audit obligatoire des marchés de plus de 3 millions de dirhams.",
    resume: md`
- **Loi n° 69-00** : contrôle financier de l'État sur les établissements et entreprises publics.
- Trois régimes : **préalable**, **d'accompagnement**, **conventionnel**. Concession : selon le contrat.
- Passage à l'accompagnement : outils de gestion, comptes certifiés, plan de trois ans (article 17) ou contrat-programme (article 18).
- **Comité d'audit** (article 14) : contrôleur d'État et 2 à 4 membres non dirigeants.
- **Commune** : audit annuel (article 214) par l'IGF, l'IGAT, les deux, ou une instance déléguée.
- Rapport au président, au gouverneur, à la cour régionale des comptes ; débat sans délibération.
- Article 274 : audit à la demande. Article 272 : contrôle interne, audit, évaluation, publication.
- **Marchés** : audit obligatoire au-dessus de **3 000 000 DH TTC** ; **1 000 000 DH TTC** pour un marché négocié.
- Le rapport d'audit d'un marché est détaillé ; des extraits sont publiés sur le portail.
- Signes d'alerte : besoin flou, achats découpés, gagnant unique, réception fictive.
- Montant TTC = montant hors taxe × (1 + taux de TVA).
`,
    exercices: md`
### Exercice 2 — Quel régime de contrôle ?

Indiquez le contrôle applicable : a. un établissement public récent, sans manuel de procédures ; b. une société dont l'État détient directement tout le capital ; c. une filiale publique liée à sa société mère par une convention de contrôle ; d. un établissement public lié à l'État par un contrat-programme.

<details><summary>Voir le corrigé</summary>

- **a.** Contrôle **préalable** (article 3).
- **b.** Contrôle **d'accompagnement** (article 4).
- **c.** Contrôle **conventionnel** (articles 5 et 15), suivi par un commissaire du Gouvernement.
- **d.** Contrôle **d'accompagnement** (article 18).

</details>

### Exercice 3 — Composer un comité d'audit

Un office soumis au contrôle d'accompagnement propose ce comité : le directeur général, le directeur financier, le contrôleur d'État et un membre du conseil qui ne dirige pas. Est-ce conforme ? Proposez une composition.

<details><summary>Voir le corrigé</summary>

**Non.** L'article 14 demande, avec le contrôleur d'État, **deux à quatre** membres choisis parmi les membres **non dirigeants**. Le directeur général et le directeur financier dirigent : ils ne peuvent pas siéger. Il ne reste qu'un membre valable.

**Composition possible** : le contrôleur d'État et trois membres non dirigeants du conseil, dont une personne compétente en comptabilité. Le directeur peut être **entendu** par le comité, sans en être membre.

</details>

### Exercice 4 — Le rapport du président

Le président d'une commune reçoit le rapport d'audit annuel. Il le juge injuste et décide de ne pas en parler au conseil. Il ajoute : « De toute façon, le conseil ne peut pas voter. » Qu'en pensez-vous ?

<details><summary>Voir le corrigé</summary>

Le président a **tort sur le silence** : l'article 214 l'oblige à transmettre une copie du rapport au conseil.

Il a **raison sur le vote** : le conseil peut débattre du rapport, mais sans prendre de délibération.

Son silence serait inutile, car le rapport est aussi adressé au gouverneur et à la cour régionale des comptes. S'il conteste un constat, il doit l'expliquer par écrit, avec des pièces.

</details>

### Exercice 5 — Des achats découpés

Un service a passé, en 2026, cinq commandes de mobilier au même fournisseur : 88 000, 92 000, 76 000, 95 000 et 84 000 DH. Calculez le total et la moyenne. Quel risque l'auditeur voit-il ? Quels tests propose-t-il ?

<details><summary>Voir le corrigé</summary>

- Total : 88 000 + 92 000 + 76 000 + 95 000 + 84 000 = **435 000 DH**. Moyenne : 435 000 / 5 = **87 000 DH**.
- **Risque** : un besoin unique découpé en plusieurs commandes pour éviter une procédure plus concurrentielle.
- **Tests** : comparer les dates ; vérifier si le besoin était connu dès janvier ; lire les devis concurrents ; comparer les prix avec ceux du marché ; vérifier la règle de plafond des bons de commande pour des prestations de même nature.

On ne conclut pas à la fraude avec les seuls montants. Ils donnent une raison de chercher.

</details>

### Exercice 6 — Cas pratique complet

Un ministère signe un marché de 3 400 000 DH TTC pour équiper des ateliers. Le contrat prévoit 1 pour 1 000 de pénalité par jour, avec un plafond de 10 %. Retard : 45 jours. Aucune pénalité n'est retenue. Un quart du matériel, d'une valeur de 850 000 DH, n'est pas branché. Rédigez deux constats et dites si l'audit est obligatoire.

<details><summary>Voir le corrigé</summary>

**Obligation.** 3 400 000 > 3 000 000 DH TTC : audit obligatoire (article 159).

**Constat 1 — conformité.** Pénalité par jour : 3 400 000 / 1 000 = 3 400 DH. Pour 45 jours : 3 400 × 45 = **153 000 DH**. Plafond : 340 000 DH, non atteint. 153 000 DH n'ont pas été retenus. Critère : le contrat. À chercher : un ordre d'arrêt ou une décision de remise motivée.

**Constat 2 — performance.** Du matériel pour 850 000 DH, soit 850 000 / 3 400 000 = **25 %**, n'est pas utilisé. Cause possible : des locaux non prêts. Conséquence : une garantie qui court pour rien et des stagiaires sans équipement. Recommandation : ne lancer l'achat qu'après une attestation de disponibilité des locaux.

</details>
`,
    qcm: [
      { q: "La loi n° 69-00 organise :", choix: ["le contrôle financier de l'État sur les entreprises publiques","le jugement des comptes des communes","la passation des marchés de l'État","le statut des inspecteurs des ministères"], bonne: 0, explication: "Elle a été modifiée notamment par la loi n° 54-22." },
      { q: "En règle générale, un établissement public relève du contrôle :", choix: ["conventionnel","juridictionnel seulement","parlementaire seulement","préalable"], bonne: 3, explication: "Il peut passer au contrôle d'accompagnement s'il remplit les conditions." },
      { q: "Le comité d'audit de l'article 14 comprend, avec le contrôleur d'État :", choix: ["le directeur et ses adjoints","cinq magistrats de la Cour des comptes","deux à quatre membres non dirigeants du conseil","trois représentants des fournisseurs"], bonne: 2, explication: "Les dirigeants en sont exclus pour garantir l'indépendance." },
      { q: "Qui paie les audits commandés par le comité d'audit ?", choix: ["Les membres du comité","L'organisme contrôlé","La cour régionale des comptes","La commune voisine"], bonne: 1, explication: "Article 14 de la loi n° 69-00." },
      { q: "Le contrôle conventionnel est suivi par :", choix: ["un commissaire du Gouvernement","un trésorier communal","un juge administratif","un notaire"], bonne: 0, explication: "Articles 15 et 16 de la loi n° 69-00." },
      { q: "L'audit annuel des opérations financières d'une commune est prévu par :", choix: ["l'article 14 de la loi n° 69-00","l'article 66 de la loi organique n° 130-13","l'article 159 du décret n° 2-22-431","l'article 214 de la loi organique n° 113-14"], bonne: 3, explication: "Il peut être confié à l'IGF, à l'IGAT, aux deux ou à une instance déléguée." },
      { q: "Après le rapport d'audit annuel, le conseil communal :", choix: ["doit voter une sanction","peut annuler le rapport","peut en débattre sans délibérer","n'en est jamais informé"], bonne: 2, explication: "Le président doit lui en transmettre une copie." },
      { q: "L'audit d'un marché ordinaire devient obligatoire au-dessus de :", choix: ["1 000 000 DH hors taxe","3 000 000 DH TTC","500 000 DH TTC","10 000 000 DH hors taxe"], bonne: 1, explication: "Article 159 du décret n° 2-22-431." },
      { q: "Pour un marché négocié, le seuil est de :", choix: ["1 000 000 DH TTC","3 000 000 DH TTC","5 000 000 DH TTC","200 000 DH TTC"], bonne: 0, explication: "La concurrence est plus faible, donc le seuil est plus bas." },
      { q: "Un marché vaut 2 550 000 DH hors taxe, TVA de 20 %. Son montant TTC est de :", choix: ["2 570 000 DH","3 000 000 DH","2 125 000 DH","3 060 000 DH"], bonne: 3, explication: "2 550 000 × 1,20 = 3 060 000." },
      { q: "Où sont publiés des extraits du rapport d'audit d'un marché ?", choix: ["Dans un journal étranger","Sur la porte du fournisseur","Sur le portail des marchés publics","Nulle part"], bonne: 2, explication: "La publicité renforce la transparence." },
      { q: "Un procès-verbal de réception porte une date antérieure à la livraison. C'est un signe :", choix: ["de bonne gestion","de réception fictive","d'économie","de concurrence"], bonne: 1, explication: "L'auditeur recoupe les dates du bon de livraison et du procès-verbal." },
      { q: "Un bon de commande de régularisation sert à :", choix: ["payer une prestation déjà faite sans engagement préalable","corriger une faute de frappe","baisser le prix d'un marché","prolonger une garantie"], bonne: 0, explication: "L'engagement intervient trop tard ; la pratique est irrégulière." },
    ],
  },
  6: {
    titre: "La Cour des comptes et les cours régionales en mission",
    description: "Contrôle de la gestion, emploi des fonds publics, délais de réponse, rapports et suivi des recommandations : la Cour des comptes vue de l'intérieur.",
    resume: md`
- Deux métiers : **juger** et **apprécier la gestion**.
- Article 75 : résultats, coûts, régularité, sincérité, réalité, procédures, évaluation de projets.
- Article 76 : État, établissements publics, sociétés publiques, concessionnaires, certains organismes sociaux.
- Réponse aux observations du conseiller : **2 mois** (article 80).
- Lettres du président de chambre et rapport aux ministres : au moins **1 mois** (articles 82 et 85).
- Délibération : formation de **cinq** membres.
- **Emploi des fonds** : associations et entreprises aidées ; une question, l'objectif prévu (articles 86 et 154).
- Constat grave : discipline budgétaire, gestion de fait, discipline, justice pénale (articles 84 et 111).
- Obstacle au contrôle : amende de **5 000 à 10 000 DH** (article 104).
- Suivi 2025-2026 : Cour, 20 % réalisées ; cours régionales, 40 %.
- Rapport annuel : réponses en **30 jours**, présenté au Roi, publié au Bulletin officiel, débattu au Parlement.
`,
    exercices: md`
### Exercice 2 — Juge ou auditeur ?

Classez ces actes : 1. arrêt qui met un comptable en débet ; 2. rapport sur la gestion d'un centre hospitalier ; 3. amende pour marché irrégulier ; 4. recommandation d'installer un logiciel de stock ; 5. vérification du compte d'emploi d'une subvention.

<details><summary>Voir le corrigé</summary>

- **Juge** : 1 et 3.
- **Auditeur** : 2, 4 et 5.

Le résultat permet de trancher : un **arrêt** ou une amende dans le premier cas, un **rapport** ou une recommandation dans le second.

</details>

### Exercice 3 — Le calendrier d'une mission

Un établissement public reçoit les observations du conseiller le 15 avril 2026. Plus tard, le président de chambre lui écrit une lettre reçue le 21 septembre 2026, avec le délai minimal de la loi. Donnez les deux dates limites.

<details><summary>Voir le corrigé</summary>

- Observations : deux mois après le 15 avril 2026, soit le **15 juin 2026** (article 80).
- Lettre : un mois après le 21 septembre 2026, soit le **21 octobre 2026** (article 82).

Dans le second cas, la loi fixe un **minimum**. Le président de chambre peut accorder davantage. Il faut lire la lettre.

</details>

### Exercice 4 — Lire les chiffres du suivi

Avec le tableau du point 6.8 : a. vérifiez les pourcentages de la Cour ; b. calculez le taux de réalisation pour l'ensemble des 1 858 recommandations ; c. écrivez une phrase de commentaire.

<details><summary>Voir le corrigé</summary>

- **a.** 154 / 771 = 19,97 %, soit 20 %. 366 / 771 = 47,47 %, soit 47 %. 251 / 771 = 32,56 %, soit 33 %. Le total fait 100 %.
- **b.** Réalisées : 154 + 430 = 584. Taux : 584 / 1 858 = **31,4 %**. On ne fait pas la moyenne de 20 % et 40 %, car les deux groupes n'ont pas la même taille.
- **c.** « Près d'un tiers des recommandations suivies sont réalisées ; le taux est deux fois plus élevé pour les cours régionales, dont les recommandations portent souvent sur des actes plus précis. »

</details>

### Exercice 5 — Où envoyer le dossier ?

Pendant une mission de gestion, un conseiller découvre : a. des recettes d'un parking encaissées par une personne sans qualité ; b. une fausse facture ; c. un chef de service qui arrive chaque jour à midi ; d. un marché payé avant toute livraison.

<details><summary>Voir le corrigé</summary>

- **a.** **Gestion de fait** : maniement d'argent public sans titre (articles 41 et 84).
- **b.** Fait pouvant être **pénal** : transmission au procureur général du Roi près la Cour de cassation (article 111). Une poursuite en discipline budgétaire reste possible.
- **c.** Faute **disciplinaire** : information de l'autorité compétente (article 111).
- **d.** **Discipline budgétaire et financière** : violation des règles de liquidation et des marchés (articles 54 et 84).

</details>

### Exercice 6 — Dissertation courte

« Un rapport sans sanction est-il un rapport sans effet ? » Donnez une introduction et un plan détaillé à partir du cas marocain.

<details><summary>Voir le corrigé</summary>

**Introduction.** Le contrôle de la gestion finit par des recommandations. Le responsable ne paie pas d'amende. Le public conclut parfois que « rien ne se passe ». Les chiffres et les textes montrent une réalité plus riche.

**I. Un rapport sans sanction produit des effets**
- A. Des corrections pendant la mission : 535,50 millions de DH d'effet financier signalés dans le rapport 2025-2026.
- B. Des effets publics : publication, débat au Parlement, comparaison entre organismes.

**II. Ces effets dépendent de la suite donnée**
- A. Le suivi reste inégal : 33 % des recommandations de la Cour n'ont pas commencé.
- B. La sanction garde sa place : le constat grave part vers le juge.

**Ouverture.** Le bon indicateur n'est pas le nombre de pages, mais la part des recommandations prouvées comme réalisées.

</details>
`,
    qcm: [
      { q: "Le contrôle de la gestion finit en principe par :", choix: ["un arrêt de débet","un rapport avec des recommandations","une peine de prison","une loi de règlement"], bonne: 1, explication: "Le débet appartient au jugement des comptes." },
      { q: "Quel délai l'article 80 laisse-t-il pour répondre aux observations du conseiller ?", choix: ["Deux mois","Dix jours","Six mois","Un an"], bonne: 0, explication: "Les responsables répondent avant le rapport à la chambre." },
      { q: "Pour délibérer sur la gestion, la chambre réunit :", choix: ["deux membres","neuf membres","douze membres","cinq membres"], bonne: 3, explication: "Article 82 de la loi n° 62-99." },
      { q: "Une association reçoit une subvention communale. Quelle juridiction financière contrôle l'emploi de cette aide ?", choix: ["Le tribunal de commerce","La Cour constitutionnelle","La cour régionale des comptes","Le Conseil de la concurrence"], bonne: 2, explication: "Article 154 de la loi n° 62-99." },
      { q: "Le contrôle de l'emploi des fonds vérifie surtout :", choix: ["la vie privée des adhérents","le respect de l'objectif prévu par l'aide","le nombre de membres du bureau","la couleur des affiches"], bonne: 1, explication: "Il ne s'étend pas à toute l'activité de l'association." },
      { q: "Un constat peut constituer un délit pénal. Le dossier est adressé :", choix: ["au procureur général du Roi près la Cour de cassation","au président de la commune","au trésorier ministériel","au directeur de l'organisme"], bonne: 0, explication: "Article 111 de la loi n° 62-99." },
      { q: "Faire obstacle au travail de la Cour expose à une amende de :", choix: ["50 à 100 DH","200 000 à 500 000 DH","1 à 3 millions de DH","5 000 à 10 000 DH"], bonne: 3, explication: "Article 104 de la loi n° 62-99." },
      { q: "Selon le rapport 2025-2026, quelle part des recommandations suivies de la Cour est réalisée ?", choix: ["75 %","5 %","20 %","95 %"], bonne: 2, explication: "154 sur 771." },
      { q: "Pour les cours régionales, cette part atteint :", choix: ["10 %","40 %","20 %","90 %"], bonne: 1, explication: "430 sur 1 087." },
      { q: "Les organismes cités dans le projet de rapport annuel répondent dans un délai de :", choix: ["30 jours","3 jours","6 mois","2 ans"], bonne: 0, explication: "Article 99 de la loi n° 62-99." },
      { q: "Peut-on faire appel d'un rapport sur la gestion ?", choix: ["Oui, dans les trente jours","Oui, devant le gouverneur","Oui, devant le tribunal de commerce","Non, on y répond pendant la procédure"], bonne: 3, explication: "L'appel concerne les jugements, pas les rapports." },
      { q: "La Cour peut contrôler l'emploi de fonds récoltés par appel à la générosité publique, à la demande :", choix: ["d'un fournisseur","d'une banque","du Chef du gouvernement","d'un maire"], bonne: 2, explication: "Articles 89 à 91 de la loi n° 62-99." },
      { q: "Le « contrôle de gestion » dans un ministère est :", choix: ["une chambre de la Cour des comptes","un outil interne de pilotage","un recours administratif","un type d'amende"], bonne: 1, explication: "À ne pas confondre avec le contrôle de la gestion exercé par la Cour." },
    ],
  },
  7: {
    titre: "Performance, comptes de l'État et responsabilités",
    description: "Audit de performance de l'IGF, indicateurs, certification des comptes de l'État, rôle du Parlement et responsabilités du gestionnaire au Maroc.",
    resume: md`
- **Audit de performance** : article 66 de la loi organique n° 130-13 et arrêté n° 740-18 ; mené par l'**IGF**.
- Cinq points : structure, objectifs, indicateurs, résultats, pilotage.
- Calendrier : documents fin juillet, réponse en **15 jours**, tous les programmes en **3 ans**.
- Un indicateur est **pertinent, adapté et fiable**.
- Taux de réalisation = résultat / cible. Attention aux objectifs de baisse.
- **Certification** : la Cour se prononce sur les comptes de l'État, pas sur la politique (article 31).
- Obligation à partir de l'exercice **2020**. Pour 2020-2023, la Cour **ne peut pas exprimer d'opinion**.
- Causes : contrôle interne comptable, inventaire, droits constatés, normes.
- Le **Parlement** reçoit les rapports et peut demander une mission (article 92 de la loi n° 62-99).
- Trois situations : **aléa, mauvaise gestion, faute**.
- Amende : au moins 1 000 DH ; plafond d'un an de rémunération par infraction, quatre ans au total ; prescription de cinq ans.
`,
    exercices: md`
### Exercice 2 — Améliorer des indicateurs

Critiquez puis réécrivez : 1. « Améliorer l'accueil à l'hôpital » ; 2. « Nombre d'affiches collées contre l'abandon scolaire » ; 3. « Crédits dépensés pour la formation ».

<details><summary>Voir le corrigé</summary>

1. C'est un objectif, sans mesure. Indicateur : « temps moyen d'attente avant le premier contact aux urgences, relevé chaque mois ».
2. Il mesure une activité. Indicateur : « taux d'abandon scolaire au collège, par province et par an ».
3. Il mesure un moyen. Indicateur : « part des agents formés qui réussissent l'évaluation de fin de stage ».

Chaque proposition répond aux trois qualités : pertinence, adéquation, fiabilité.

</details>

### Exercice 3 — Hausse ou baisse ?

Calculez et commentez : a. cible de 1 200 plants d'arbres survivants, résultat 1 020 ; b. cible de 15 jours pour délivrer un document, résultat 18 jours ; c. cible de 8 % d'absences, résultat 6 %.

<details><summary>Voir le corrigé</summary>

- **a.** 1 020 / 1 200 = **85 %** : cible non atteinte, écart de 180 plants.
- **b.** On veut un délai court. 18 − 15 = 3 jours de trop, soit 3 / 15 = **20 %** au-dessus : cible non atteinte.
- **c.** On veut peu d'absences. 6 % est inférieur à 8 % : cible **dépassée dans le bon sens**, de 2 points.

Un pourcentage supérieur à 100 % n'est donc pas toujours une bonne nouvelle.

</details>

### Exercice 4 — Quelle opinion ?

Choisissez l'opinion de l'auditeur : a. comptes fiables, sauf des terrains non évalués ; b. pièces introuvables pour la moitié des soldes ; c. comptes conformes et bien justifiés ; d. des dettes énormes cachées volontairement.

<details><summary>Voir le corrigé</summary>

- **a.** Opinion **avec réserve** sur les terrains.
- **b.** **Impossibilité** d'exprimer une opinion : l'auditeur manque de preuves.
- **c.** Opinion **sans réserve**.
- **d.** Opinion **défavorable** : les comptes ne donnent pas une image fidèle. Le fait peut aussi être transmis aux autorités compétentes.

</details>

### Exercice 5 — Aléa, gestion ou faute ?

Un programme de plantation échoue à 70 %. Selon les cas : a. une sécheresse exceptionnelle a touché toute la région ; b. personne n'avait prévu d'arrosage la première année ; c. 40 % des plants payés n'ont jamais été livrés. Qualifiez et proposez une suite.

<details><summary>Voir le corrigé</summary>

- **a.** **Aléa.** On explique, on adapte le calendrier et le choix des espèces. Il faut vérifier que l'alerte météo avait été prise en compte.
- **b.** **Mauvaise gestion.** Recommandation : inclure l'entretien dans chaque contrat de plantation. Une négligence répétée pourrait devenir une faute au sens de l'article 54.
- **c.** **Faute.** Un paiement sans livraison viole les règles de liquidation. Saisine du juge financier, et de la justice si la fausse attestation est établie.

</details>

### Exercice 6 — Dissertation de synthèse

« Du contrôle des pièces à l'audit de la performance : quelle évolution pour le contrôle des finances publiques au Maroc ? » Donnez une introduction et un plan détaillé.

<details><summary>Voir le corrigé</summary>

**Introduction.** Pendant longtemps, bien gérer voulait dire respecter la règle et garder la facture. Depuis la loi organique n° 130-13, le budget parle aussi d'objectifs et de résultats. Le contrôle doit suivre. A-t-il changé de nature ?

**I. Un contrôle qui s'élargit**
- A. Le contrôle de régularité reste la base : visa, jugement des comptes, discipline budgétaire.
- B. De nouvelles missions apparaissent : audit de performance de l'IGF, certification des comptes, contrôle interne obligatoire dans les ministères.

**II. Une évolution inachevée**
- A. Les conditions manquent encore : inventaire de l'État, données fiables, indicateurs solides.
- B. Les suites restent lentes : un tiers des recommandations de la Cour n'a pas commencé.

**Ouverture.** Les deux contrôles se complètent : une dépense utile mais irrégulière pose problème, une dépense régulière mais inutile aussi.

</details>
`,
    qcm: [
      { q: "L'arrêté n° 740-18 confie le rapport d'audit de performance à :", choix: ["la Cour des comptes","la Chambre des conseillers","l'Inspection générale des finances","la Trésorerie générale du Royaume"], bonne: 2, explication: "Le rapport accompagne le projet de loi de règlement." },
      { q: "Selon cet arrêté, tous les programmes sont audités dans un délai de :", choix: ["six mois","trois ans","dix ans","vingt ans"], bonne: 1, explication: "Chaque année, l'IGF choisit un échantillon (article 9)." },
      { q: "Une cible est de 500 bénéficiaires et le résultat de 425. Le taux de réalisation est de :", choix: ["85 %","75 %","117 %","15 %"], bonne: 0, explication: "425 / 500 = 0,85." },
      { q: "La certification des comptes de l'État porte sur :", choix: ["la popularité du Gouvernement","le nombre de fonctionnaires","le choix des investissements","leur régularité et leur sincérité"], bonne: 3, explication: "Article 31 de la loi organique n° 130-13." },
      { q: "Pour les exercices 2020 à 2023, la Cour des comptes :", choix: ["a certifié sans réserve","a annulé les comptes","n'a pas pu exprimer d'opinion","a refusé d'examiner les comptes"], bonne: 2, explication: "Les informations fournies étaient insuffisantes." },
      { q: "Depuis quel exercice la certification est-elle exigée ?", choix: ["1960","2020","2002","2026"], bonne: 1, explication: "La date résulte de l'article 69 de la loi organique n° 130-13." },
      { q: "Le document qui présente les promesses chiffrées d'un ministère est :", choix: ["le projet de performance","le rapport de performance","le procès-verbal de réception","l'arrêt de débet"], bonne: 0, explication: "Le rapport de performance présente ensuite les résultats." },
      { q: "« Nombre de réunions organisées » est un indicateur faible, car il mesure :", choix: ["un effet à long terme","une recette fiscale","une dette","une activité et non un résultat"], bonne: 3, explication: "Une réunion peut ne rien changer pour l'usager." },
      { q: "La déclaration générale de conformité est établie par :", choix: ["le Médiateur","l'IGAT","la Cour des comptes","la Cour de cassation"], bonne: 2, explication: "Elle est transmise au Parlement avec le rapport sur l'exécution de la loi de finances." },
      { q: "L'amende de discipline budgétaire et financière est d'au moins :", choix: ["10 DH par infraction","1 000 DH par infraction","1 000 000 DH par infraction","50 000 DH par infraction"], bonne: 1, explication: "Article 66 de la loi n° 62-99." },
      { q: "Une crue détruit un chantier bien préparé. Il s'agit d'abord :", choix: ["d'un aléa","d'une faute pénale","d'une gestion de fait","d'un faux"], bonne: 0, explication: "L'auditeur vérifie tout de même si le risque avait été prévu." },
      { q: "À la demande d'une Chambre du Parlement, la Cour peut :", choix: ["voter la loi de finances","dissoudre une commune","nommer un ministre","inscrire une mission à son programme annuel"], bonne: 3, explication: "Article 92 de la loi n° 62-99, réécrit par la loi n° 55-16." },
      { q: "L'infraction de discipline budgétaire non découverte se prescrit par :", choix: ["un an","trente ans","cinq ans","deux mois"], bonne: 2, explication: "Article 107 de la loi n° 62-99." },
    ],
  },
};

export default chapitres;
