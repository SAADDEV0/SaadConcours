// Gestion des biens publics (S6) — compléments par chapitre : description SEO, résumé, exercices 2 à 6, QCM.
const md = String.raw;

const chapitres = {
  1: {
    titre: "Les biens publics : domaine public et domaine privé",
    description: "Qu'est-ce qu'un bien public au Maroc ? Critères du domaine public (dahir de 1914), domaine privé, biens exclus, gestionnaires, méthode de qualification.",
    resume: md`
- **Qualifier d'abord** : la qualification du bien commande la vente, l'occupation et le juge.
- **Bien public** : bien, meuble ou immeuble, appartenant à une personne publique.
- **Domaine public** : dahir du **1er juillet 1914** ; biens à l'usage de tous. Liste ouverte par une clause générale.
- Rivage : plus hautes marées + **six mètres**.
- Deux critères : **usage direct du public**, ou **service public avec aménagement particulier**.
- Domaine naturel : on **constate**. Domaine artificiel : on **décide**.
- **Domaine privé** : défini par élimination ; réserve, logement des services, revenus.
- Au Maroc, même le domaine privé de l'État est **imprescriptible** (article 261 de la loi n° 39-08) et insaisissable.
- Hors domaine : habous, terres collectives, biens des sociétés.
- Gestionnaires : Équipement, agences, communes ; **Direction des domaines de l'État** pour le domaine privé.
- Environ **12 millions d'hectares** de domaine privé géré fin 2025.
`,
    exercices: md`
### Exercice 2 — Public, privé ou autre ?

Classez et justifiez en une phrase : 1. un phare ; 2. un terrain nu de l'État en périphérie de Berrechid ; 3. une mosquée habous ; 4. un trottoir de Larache ; 5. le siège d'une société anonyme dont l'État détient 60 % du capital ; 6. une nappe d'eau souterraine.

<details><summary>Voir le corrigé</summary>

1. **Domaine public de l'État** : cité par l'article 1 du dahir de 1914.
2. **Domaine privé de l'État** : aucun usage public, aucun aménagement.
3. **Habous** : régime du Code des habous.
4. **Domaine public communal** : voirie (article 4 de la loi n° 57-19).
5. **Bien privé de la société** : l'État possède des actions, pas le bâtiment.
6. **Domaine public hydraulique** : loi n° 36-15.

</details>

### Exercice 3 — Mesurer le rivage

À un endroit de la côte de Safi, la limite des plus hautes marées se trouve à 42 m d'un muret. Un restaurateur a posé une terrasse en bois entre le muret et un point situé à 38 m de celui-ci, en direction de la mer.

1. Jusqu'à quelle distance du muret s'étend le domaine public maritime ?
2. Quelle longueur de terrasse l'occupe ?

<details><summary>Voir le corrigé</summary>

1. La bande de six mètres se mesure vers l'intérieur des terres à partir des plus hautes marées : 42 − 6 = **36 m** du muret. Le domaine public commence donc à 36 m du muret et va jusqu'à la mer.
2. La terrasse va de 0 à 38 m. Elle dépasse la limite de 38 − 36 = **2 m**.

Ces deux mètres exigent une autorisation d'occupation. Il faut aussi regarder les règles du littoral de la loi n° 81-12, étudiées au chapitre 3.

</details>

### Exercice 4 — Service public et aménagement

Une administration utilise deux bâtiments : (A) un hangar ordinaire loué pour ranger des archives ; (B) une station de pompage qu'elle a construite, avec des cuves et des conduites fixes. Appliquez le second critère.

<details><summary>Voir le corrigé</summary>

**A.** Le hangar est **loué** : il n'appartient pas à l'administration. Le premier test échoue. Ce n'est pas un bien public.

**B.** La station appartient à l'administration, sert un service public et a été **spécialement aménagée** pour lui. Elle remplit le critère et relève du domaine public. Les cuves et les conduites fixes suivent le bâtiment comme accessoires.

**À retenir** : la propriété se vérifie avant l'affectation.

</details>

### Exercice 5 — Lire un chiffre

Fin 2025, le domaine privé de l'État géré par la Direction des domaines atteint environ 12 millions d'hectares : 30,30 % sont titrés et 69,67 % en cours d'immatriculation.

1. Calculez les deux surfaces.
2. Un journaliste écrit : « L'État possède 12 millions d'hectares disponibles pour les investisseurs. » Critiquez.

<details><summary>Voir le corrigé</summary>

1. Titrés : 12 000 000 × 30,30 % = **3 636 000 ha** environ. En cours : 12 000 000 × 69,67 % = **8 360 400 ha** environ.
2. La phrase confond **posséder** et **disposer**. Une grande partie n'a pas encore de titre définitif : une opposition reste possible. Plus de 95 % se trouve en milieu rural, parfois loin de toute route. Certains terrains sont déjà loués, affectés à des services ou en litige. Il faudrait connaître la surface titrée, libre, équipée et compatible avec le document d'urbanisme.

</details>

### Exercice 6 — Conserver ou valoriser ?

« Un bien public qui ne rapporte rien est un bien mal géré. » Discutez cette phrase en une quinzaine de lignes, avec deux exemples marocains.

<details><summary>Voir le corrigé</summary>

**Ce qui est vrai.** Un terrain de l'État abandonné pendant vingt ans coûte : il attire les occupations illégales et retarde une école ou une usine. Une commune qui oublie de réviser la redevance de ses kiosques prive ses habitants d'une recette. Le domaine privé a bien une fonction financière.

**Ce qui est faux.** Une plage publique gratuite ne produit pas de recette directe ; elle remplit pourtant exactement sa mission. Un jardin coûte de l'argent et améliore la vie du quartier. Mesurer tous les biens par leur revenu conduirait à fermer ce qui est à l'usage de tous.

**Conclusion.** Le bon critère est l'**usage conforme à la fonction du bien**. Pour le domaine public, on demande s'il sert bien le public. Pour le domaine privé, on demande s'il est utile, entretenu et correctement évalué.

</details>
`,
    qcm: [
      { q: "Quelle est la première question à poser devant un bien ?", choix: ["Qui en est le propriétaire ?","Combien rapporte-t-il ?","Est-il ouvert la nuit ?","Depuis quand est-il construit ?"], bonne: 0, explication: "Sans propriétaire public, il n'y a pas de bien public." },
      { q: "Quel texte fonde le domaine public au Maroc ?", choix: ["Le dahir du 12 août 1913","La loi n° 7-81","La loi n° 49-16","Le dahir du 1er juillet 1914"], bonne: 3, explication: "Le dahir de 1913 concerne l'immatriculation foncière." },
      { q: "La bande ajoutée au rivage par le dahir de 1914 mesure :", choix: ["10 mètres","50 mètres","6 mètres","100 mètres"], bonne: 2, explication: "Elle se mesure à partir de la limite des plus hautes marées. Les 100 m viennent de la loi sur le littoral." },
      { q: "Le domaine privé de l'État appartient :", choix: ["à des particuliers","à l'État","aux habitants du quartier","aux sociétés qui l'exploitent"], bonne: 1, explication: "« Privé » désigne le régime, pas le propriétaire." },
      { q: "Un bien affecté à un service public entre dans le domaine public s'il est aussi :", choix: ["spécialement aménagé pour ce service","rentable pour le budget","situé en centre-ville","plus ancien que le service"], bonne: 0, explication: "C'est le second critère de la domanialité publique." },
      { q: "Le rivage de la mer est un exemple de domaine public :", choix: ["artificiel","forestier","communal","naturel"], bonne: 3, explication: "L'administration constate un phénomène physique." },
      { q: "Un occupant de longue date peut-il devenir propriétaire du domaine privé de l'État ?", choix: ["Oui, après dix ans de possession","Oui, s'il paie les impôts locaux","Non, l'article 261 de la loi n° 39-08 l'exclut","Oui, si le terrain n'est pas clôturé"], bonne: 2, explication: "L'imprescriptibilité couvre au Maroc les deux domaines." },
      { q: "Lequel de ces biens n'appartient pas à l'État ?", choix: ["Un phare","Une terre soulaliyate","Une route nationale","Un logement de fonction du parc domanial"], bonne: 1, explication: "Elle appartient à la communauté concernée." },
      { q: "Qui gère le domaine privé « ordinaire » de l'État ?", choix: ["La Direction des domaines de l'État","L'Agence nationale des ports","La Cour des comptes","Le conseil communal"], bonne: 0, explication: "Elle relève du ministère chargé des Finances." },
      { q: "Le talus d'une route relève du domaine public parce qu'il est :", choix: ["cultivable","très ancien","inscrit au cadastre","un accessoire de la route"], bonne: 3, explication: "L'accessoire suit le régime du bien principal." },
      { q: "Quel régime s'applique aux nappes souterraines ?", choix: ["Le domaine privé communal","La propriété du voisin","Le domaine public hydraulique","Le régime forestier"], bonne: 2, explication: "La loi n° 36-15 place toutes les eaux dans le domaine public." },
      { q: "Une société anonyme à capitaux publics possède un immeuble. Ce bien est :", choix: ["un bien du domaine public","un bien de la société","un bien habous","un bien du domaine forestier"], bonne: 1, explication: "La société a sa propre personnalité et son propre patrimoine." },
      { q: "Comment définit-on le domaine privé ?", choix: ["Par élimination : ce qui n'est pas domaine public","Par la liste fermée du dahir de 1914","Par la valeur vénale du bien","Par la durée de détention"], bonne: 0, explication: "La loi n° 57-19 procède ainsi dans son article 29." },
    ],
  },
  2: {
    titre: "Constituer et délimiter le domaine public",
    description: "Incorporation, délimitation (décret 2-22-150, dahir de 1916), classement, déclassement et expropriation (loi 7-81) : comment naît et finit un bien public.",
    resume: md`
- Quatre opérations : **acquérir, incorporer, délimiter, immatriculer**. Chacune répond à une question différente.
- L'acquisition **amiable** est la voie normale ; l'expropriation (loi n° 7-81) vient en cas de refus.
- Expropriation : déclaration d'utilité publique, acte de cessibilité dans les **deux ans**, enquête de **deux mois**, juge administratif.
- Indemnité : dommage actuel, certain et direct ; pas de spéculation (article 20).
- On n'exproprie pas le domaine public (article 4).
- Domaine naturel : incorporation automatique. Domaine artificiel : propriété, affectation, acte.
- **Décret n° 2-22-150** (6 mai 2022) : enquête de **deux mois**, commission, décret, affichage de **six mois**.
- Le décret n° 2-22-150 ne s'applique pas au domaine **hydraulique**.
- Domaine privé de l'État : dahir du **3 janvier 1916**.
- Un titre foncier ne fait pas disparaître une piste publique.
- **Déclassement** : un fait (désaffectation) et un acte. Le bien passe au domaine privé, il n'est pas encore vendu.
`,
    exercices: md`
### Exercice 2 — Quelle opération ?

Nommez l'opération : 1. une commune achète une villa pour en faire une bibliothèque ; 2. un décret fixe la limite du rivage ; 3. un tronçon de route abandonné rejoint le domaine privé ; 4. le juge transfère une parcelle à l'État contre indemnité ; 5. un conservateur établit un titre au nom de la province.

<details><summary>Voir le corrigé</summary>

1. **Acquisition** amiable.
2. **Délimitation** du domaine public naturel.
3. **Déclassement**.
4. **Expropriation**.
5. **Immatriculation**.

</details>

### Exercice 3 — Le calendrier de la délimitation

La décision d'ouverture paraît au Bulletin officiel le 2 mars 2026. L'enquête commence le 6 avril 2026 et dure deux mois. Le décret est affiché le 1er septembre 2026.

1. Le délai entre la publication et l'ouverture est-il respecté ?
2. Quand l'enquête se termine-t-elle ?
3. Jusqu'à quand peut-on réclamer après l'affichage ?

<details><summary>Voir le corrigé</summary>

1. **Oui** : il faut au moins un mois. Du 2 mars au 6 avril, il y a plus d'un mois.
2. Deux mois à partir du 6 avril : l'enquête se termine le **6 juin 2026**.
3. Six mois à partir du 1er septembre 2026 : jusqu'au **1er mars 2027**.

</details>

### Exercice 4 — La crue

Un champ de la région de Kénitra a été recouvert par l'eau une fois en trente ans. L'administration soutient qu'il fait désormais partie du domaine public. Le propriétaire conteste.

<details><summary>Voir le corrigé</summary>

**Règle.** Le domaine public naturel correspond à un phénomène normal et répété, pas à un événement exceptionnel. La Cour d'appel de Rabat l'a jugé le 21 mars 1934 pour une parcelle cultivable touchée seulement par des crues exceptionnelles.

**Application.** Une inondation en trente ans est exceptionnelle. Le champ reste cultivable et privé.

**Nuance.** La législation sur l'eau permet de délimiter les bords des oueds et de prévoir des règles contre les inondations. Le propriétaire peut donc supporter des **servitudes**, par exemple une interdiction de construire, sans perdre sa propriété.

</details>

### Exercice 5 — Intérêts de retard

Le jugement accordant 360 000 DH est notifié le 1er juin 2026. L'administration paie le 1er décembre 2026. Prenez, pour l'exercice, un taux légal de 6 % par an et comptez en mois.

1. À partir de quand les intérêts courent-ils ?
2. Calculez-les.

<details><summary>Voir le corrigé</summary>

1. L'article 31 accorde **un mois** : jusqu'au 1er juillet 2026. Les intérêts courent ensuite, sans demande particulière.
2. Du 1er juillet au 1er décembre : 5 mois. 360 000 × 6 % × 5/12 = **9 000 DH**.

Total payé : 369 000 DH. Le retard a un prix, et ce prix est payé par l'impôt : un bon gestionnaire réserve le crédit **avant** de lancer la procédure.

</details>

### Exercice 6 — Vendre l'ancienne place

Le maire d'une ville imaginaire veut vendre une place publique fréquentée, pour y construire un centre commercial. Il propose un déclassement le lundi et une vente le mardi. Analysez.

<details><summary>Voir le corrigé</summary>

**1. Le bien.** Une place ouverte au public appartient au domaine public communal. Elle est inaliénable.

**2. Le déclassement.** Il suppose que la place ne serve plus au public. Ici, elle est fréquentée. Un déclassement purement formel, pris seulement pour permettre la vente, risque l'annulation pour détournement de pouvoir ou erreur dans l'appréciation des faits.

**3. La compétence.** Le maire ne décide pas seul. La loi n° 57-19 exige une délibération du conseil et un acte pris dans les formes, avec les visas nécessaires.

**4. La vente.** Même après un déclassement régulier, la vente passe en principe par une adjudication publique et vise des objectifs précis (article 32).

**5. Conseil.** Étudier d'abord le besoin des habitants, chercher un autre terrain du domaine privé communal, ou autoriser une occupation temporaire limitée.

</details>
`,
    qcm: [
      { q: "Fixer la frontière entre une plage et un terrain voisin, c'est :", choix: ["une expropriation","une délimitation","un échange","une affectation"], bonne: 1, explication: "On constate une limite ; on ne prend pas un terrain." },
      { q: "Quel décret organise depuis 2022 la délimitation du domaine public de l'État ?", choix: ["Le décret n° 2-22-150","Le décret n° 2-17-265","Le décret n° 2-22-431","Le décret royal n° 330-66"], bonne: 0, explication: "Il date du 6 mai 2022 et exclut le domaine hydraulique." },
      { q: "Quelle est la durée de l'enquête publique prévue par ce décret ?", choix: ["Quinze jours","Six mois","Un an","Deux mois"], bonne: 3, explication: "Les six mois concernent l'affichage du décret de délimitation." },
      { q: "Pendant combien de temps le décret de délimitation reste-t-il affiché ?", choix: ["Un mois","Deux mois","Six mois","Deux ans"], bonne: 2, explication: "C'est le temps laissé aux voisins pour faire valoir leurs droits." },
      { q: "Que produit le déclassement ?", choix: ["Le bien est vendu aux enchères","Le bien passe au domaine privé","Le bien est détruit","Le bien devient habous"], bonne: 1, explication: "La personne publique reste propriétaire." },
      { q: "Quel bien ne peut pas être exproprié ?", choix: ["Une route du domaine public","Un champ titré","Un immeuble en copropriété","Un terrain agricole loué"], bonne: 0, explication: "C'est l'article 4 de la loi n° 7-81." },
      { q: "L'acte de cessibilité doit intervenir après la déclaration d'utilité publique dans un délai de :", choix: ["six mois","un an","cinq ans","deux ans"], bonne: 3, explication: "Passé ce délai, il faut renouveler la déclaration (article 7)." },
      { q: "L'indemnité d'expropriation tient-elle compte de la spéculation née du projet ?", choix: ["Oui, toujours","Oui, pour les terrains titrés","Non","Oui, si le maire l'accepte"], bonne: 2, explication: "L'article 20 l'écarte expressément." },
      { q: "L'incorporation du rivage au domaine public est :", choix: ["décidée par le voisin","automatique, l'acte la constate","soumise à un achat préalable","soumise à un vote du conseil communal"], bonne: 1, explication: "Le domaine naturel dépend d'un phénomène physique." },
      { q: "Une piste publique a été labourée par un voisin. Elle :", choix: ["reste publique","devient la propriété du voisin","devient un bien sans maître","est déclassée d'office"], bonne: 0, explication: "La Cour de Rabat l'a jugé en 1945." },
      { q: "Qui tranche un désaccord entre deux administrations sur une délimitation ?", choix: ["Le conservateur foncier","Le président de la commune","Le tribunal de première instance","Le Chef du gouvernement"], bonne: 3, explication: "C'est la solution du décret n° 2-22-150." },
      { q: "Quel texte régit la délimitation du domaine privé de l'État ?", choix: ["Le dahir du 30 novembre 1918","La loi n° 31-13","Le dahir du 3 janvier 1916","La loi n° 63-17"], bonne: 2, explication: "La loi n° 63-17 concerne les terres soulaliyates." },
      { q: "Les rues d'un lotissement entrent dans le domaine communal :", choix: ["à la vente du premier lot","à la réception provisoire des travaux","après dix ans d'usage","à la demande du lotisseur"], bonne: 1, explication: "C'est l'article 44 de la loi n° 57-19." },
    ],
  },
  3: {
    titre: "Protéger le domaine public : règles, polices et sanctions",
    description: "Inaliénabilité, imprescriptibilité, insaisissabilité, servitudes, littoral (loi 81-12), constat et sanctions : comment le Maroc protège le domaine public.",
    resume: md`
- **Inaliénabilité** : pas de vente tant que le bien est dans le domaine public. Elle vise l'administration et l'acheteur.
- **Imprescriptibilité** : pas d'acquisition par le temps. Elle vise l'occupant.
- **Insaisissabilité** : pas de saisie. Elle vise le créancier (loi n° 58-25, articles 502 et 572).
- L'indemnité d'occupation, elle, peut se prescrire : il faut agir vite.
- **Servitudes** : le voisin garde sa propriété, mais en limite l'usage.
- Mer : **6 m** de domaine public, **3 m** de passage, **100 m** sans construction.
- **Libre accès** au rivage : article 29 de la loi n° 81-12.
- Police de la **conservation** : le bien. Police **générale** : les personnes.
- Réaction : constater, mettre en demeure, réclamer, expulser, poursuivre.
- Indemnité : **triple** pour le domaine public de l'État ; **cinq fois** pour les collectivités.
- Code pénal : article 595 (dégradation), article 241 (détournement par un agent).
- Protéger, c'est aussi **entretenir**.
`,
    exercices: md`
### Exercice 2 — Quelle règle ?

Indiquez la règle qui répond à chaque argument : 1. « J'occupe cette piste depuis 1990. » 2. « La banque va faire vendre la station d'épuration de la commune. » 3. « Le responsable m'a vendu ce bout de place. » 4. « Je veux hypothéquer le quai où se trouve mon entrepôt. »

<details><summary>Voir le corrigé</summary>

1. **Imprescriptibilité** : le temps ne joue pas.
2. **Insaisissabilité** : la banque ne peut pas saisir.
3. **Inaliénabilité** : la vente est nulle.
4. **Inaliénabilité** encore : pas d'hypothèque sur le domaine public au profit d'un particulier.

</details>

### Exercice 3 — Les distances

Sur une côte, la limite terrestre du littoral se confond, pour l'exercice, avec celle du domaine public maritime. On la prend comme point 0. Dites ce qu'il faut penser : a. d'un mur continu à 2 m ; b. d'une maison à 85 m ; c. d'une maison à 130 m ; d. d'une serre légère et démontable à 50 m.

<details><summary>Voir le corrigé</summary>

- **a.** Il coupe la bande de passage de **3 m** (article 30) : interdit.
- **b.** 85 < 100 : zone non constructible. Interdite, sauf exception qui n'apparaît pas ici.
- **c.** 130 > 100 : la règle des 100 m ne s'y oppose pas. Il faut encore un permis, le respect du document d'urbanisme et vérifier que la zone n'a pas été élargie par le schéma régional (article 16).
- **d.** Installation agricole légère et amovible : l'exception de l'article 15 est possible, avec une étude d'impact.

</details>

### Exercice 4 — Quelle police ?

Classez : 1. un habitant creuse une tranchée dans la rue sans autorisation ; 2. un concert bruyant réveille le quartier ; 3. des voitures garées bloquent les ambulances ; 4. un riverain déplace la borne de la plage.

<details><summary>Voir le corrigé</summary>

1. Police de la **conservation** : le bien est abîmé. La tranchée ouverte peut aussi mettre en danger les passants.
2. Police **générale** : tranquillité.
3. Police **générale** : sécurité et circulation.
4. Police de la **conservation** : les limites du bien sont touchées.

</details>

### Exercice 5 — Rédiger une mise en demeure

Un dépôt de matériaux occupe 40 m² d'un trottoir à Berrechid, sans autorisation. Rédigez une mise en demeure courte.

<details><summary>Voir le corrigé</summary>

**Proposition :**

« Objet : occupation sans autorisation du domaine public communal.

Le 4 mai 2026, l'agent assermenté de la commune a constaté que vous occupez 40 m² du trottoir, devant le n° 18, avec du sable et des briques (procès-verbal et photos joints). Vous n'avez présenté aucune autorisation.

Je vous demande de libérer et de nettoyer ce trottoir dans un délai de 48 heures à compter de la réception de cette lettre.

À défaut, la commune engagera les mesures prévues par la loi n° 57-19 : indemnité égale à cinq fois la redevance, enlèvement à vos frais et action en justice.

Vous pouvez présenter vos observations au service du domaine, bureau 6. »

La lettre contient un **fait daté**, un **texte**, une **demande claire**, un **délai** et une **suite**.

</details>

### Exercice 6 — Dissertation courte

« L'inaliénabilité protège-t-elle encore le domaine public quand on peut déclasser ? » Donnez une introduction et un plan détaillé.

<details><summary>Voir le corrigé</summary>

**Introduction.** Le dahir de 1914 déclare le domaine public inaliénable. Le même texte permet pourtant à l'administration de déclasser un bien devenu inutile. La protection serait-elle une porte fermée dont l'administration garde la clé ?

**I. Une protection réelle**
- A. Elle annule les ventes directes et protège contre l'erreur et la fraude.
- B. Elle bloque aussi l'hypothèque, l'expropriation, l'occupation durable.

**II. Une protection liée à l'affectation**
- A. Le déclassement suppose une inutilité réelle, une autorité compétente, un acte publié.
- B. Le juge peut annuler un déclassement de pure forme ; l'intérêt du public reste la limite.

**Ouverture.** L'inaliénabilité n'empêche pas de décider ; elle oblige à décider **ouvertement**, en deux temps.

</details>
`,
    qcm: [
      { q: "La règle qui empêche un créancier de faire vendre un bien public est :", choix: ["l'inaliénabilité","l'imprescriptibilité","l'insaisissabilité","l'inconstructibilité"], bonne: 2, explication: "Elle figure aux articles 502 et 572 de la loi n° 58-25." },
      { q: "Occuper une place publique pendant trente ans donne :", choix: ["la propriété après dix ans","aucun droit de propriété","la propriété après trente ans","un droit d'hypothèque"], bonne: 1, explication: "Le domaine public est imprescriptible." },
      { q: "Une commune vend un jardin public sans déclassement. La vente est :", choix: ["nulle","valable si le prix est juste","valable si l'acheteur est de bonne foi","valable après cinq ans"], bonne: 0, explication: "L'inaliénabilité s'impose aux deux parties." },
      { q: "Quelle est la largeur de la zone non constructible du littoral ?", choix: ["6 m","3 m","50 m","100 m"], bonne: 3, explication: "Article 15 de la loi n° 81-12 ; elle peut être étendue." },
      { q: "La servitude de passage le long du littoral mesure :", choix: ["10 m","100 m","3 m","2 000 m"], bonne: 2, explication: "Article 30 de la loi n° 81-12." },
      { q: "Une maison privée se trouve à 70 m de la limite du littoral. Le terrain :", choix: ["appartient automatiquement à l'État","reste privé, mais la zone n'est pas constructible","appartient à la commune","devient une terre collective"], bonne: 1, explication: "L'interdiction de construire ne transfère pas la propriété." },
      { q: "La police de la conservation protège d'abord :", choix: ["l'intégrité du bien","la tranquillité des voisins","la moralité publique","les recettes fiscales"], bonne: 0, explication: "La police générale protège l'ordre public." },
      { q: "Quel est le premier acte face à une occupation illégale ?", choix: ["Une vente aux enchères","Une expropriation","Un déclassement","Un procès-verbal de constat"], bonne: 3, explication: "Sans preuve datée, la suite est fragile." },
      { q: "L'administration n'a pas réagi pendant huit ans. Ce silence :", choix: ["vaut autorisation","vaut vente","ne vaut pas autorisation","vaut déclassement"], bonne: 2, explication: "La tolérance ne crée pas de droit sur le domaine public." },
      { q: "Quelle indemnité pour l'occupation illégale du domaine public de l'État ?", choix: ["La moitié de la redevance","Le triple de la redevance annuelle","Cinq fois la redevance annuelle","Dix fois la redevance annuelle"], bonne: 1, explication: "Article 12 du dahir de 1918 ; les cinq fois concernent les collectivités territoriales." },
      { q: "Une servitude imposée à un riverain :", choix: ["limite l'usage sans prendre la propriété","transfère la propriété à l'État","supprime l'accès à la rue","dure trois mois au plus"], bonne: 0, explication: "Le riverain reste propriétaire." },
      { q: "Un passant est blessé par une plaque d'égout absente. On peut reprocher à la commune :", choix: ["une délimitation tardive","une aliénation illégale","une adjudication irrégulière","un défaut d'entretien"], bonne: 3, explication: "Protéger le domaine, c'est aussi l'entretenir." },
      { q: "Qui est visé par l'article 241 du Code pénal ?", choix: ["Le touriste qui photographie un phare","Le voisin qui demande un permis","L'agent public qui détourne un bien confié","Le créancier impayé"], bonne: 2, explication: "Le texte prévoit des peines lourdes pour le détournement par un fonctionnaire." },
    ],
  },
  4: {
    titre: "Occuper le domaine public : autorisation, redevance, retrait",
    description: "Usage commun et privatif, dahir du 30 novembre 1918, durée, redevance, retrait avec préavis de trois mois, indemnité triple : règles et calculs en DH.",
    resume: md`
- **Usage commun** : liberté, égalité, gratuité de principe. **Usage privatif** : titre et redevance.
- Domaine public de l'État : **dahir du 30 novembre 1918**, toujours en vigueur. Le projet n° 03-19 a été retiré en janvier 2022.
- Demande écrite, avis des services, avis des Domaines sur la redevance, **arrêté**.
- Durée : **10 ans**, exceptionnellement **20**. Elle se compte à partir du 1er janvier suivant.
- **Redevance** : annuelle, payée d'avance le 1er janvier, révisée tous les cinq ans au plus.
- L'autorisation est **précaire, révocable et personnelle**.
- Retrait pour faute : cinq cas, sans préavis ni indemnité.
- Retrait d'intérêt public : préavis de **trois mois**, sans indemnité, avec remboursement du surplus.
- Occupation sans titre : mise en demeure et **triple** de la redevance, par année **ou fraction**.
- Payer l'indemnité ne régularise pas l'occupation.
- Transparence : publier les emplacements et motiver le choix.
`,
    exercices: md`
### Exercice 2 — Commun ou privatif ?

1. Une famille pique-nique sur la plage. 2. Un loueur installe quarante parasols fixes pour tout l'été. 3. Une entreprise fait passer une conduite sous une route nationale. 4. Des élèves traversent une place. 5. Un cirque s'installe dix jours sur une esplanade.

<details><summary>Voir le corrigé</summary>

1. **Commun** : usage normal de la plage.
2. **Privatif** : il réserve une surface et en tire un revenu. Titre et redevance.
3. **Privatif**, même sous le sol.
4. **Commun**.
5. **Privatif**, même pour dix jours : la durée courte ne supprime pas le besoin d'un titre.

</details>

### Exercice 3 — Première année et durée

Une autorisation de dix ans est délivrée le 1er octobre 2026 et notifiée le même jour. Redevance : 7 300 DH par an.

1. Quand la durée commence-t-elle à se compter et quand finit-elle ?
2. Combien doit-on pour 2026 ? (92 jours)

<details><summary>Voir le corrigé</summary>

1. Elle se compte à partir du **1er janvier 2027** et finit le **31 décembre 2036**. L'occupant peut pourtant utiliser les lieux dès le 1er octobre 2026.
2. 7 300 × 92 / 365 = **1 840 DH**, à payer dans les quinze jours de la notification.

</details>

### Exercice 4 — Faute ou intérêt public ?

Pour chaque cas, dites s'il y a retrait pour faute ou pour intérêt public, et donnez le préavis : a. l'occupant a transformé un kiosque à journaux en station de lavage ; b. un hôpital doit être agrandi ; c. l'occupant a laissé son frère exploiter le kiosque contre de l'argent, sans prévenir ; d. une digue doit être renforcée d'urgence.

<details><summary>Voir le corrigé</summary>

- **a.** Faute : usage différent. Pas de préavis.
- **b.** Intérêt public : trois mois, remboursement du surplus.
- **c.** Faute : cession à un tiers sans accord. Pas de préavis.
- **d.** Intérêt public. Le préavis reste la règle ; si un danger immédiat menace les personnes, l'administration utilise en plus ses pouvoirs de **police** pour faire évacuer.

</details>

### Exercice 5 — Le tableau du service

Un service gère cinq occupations sans titre. Redevance normale : 100 DH le mètre carré par an.

| Occupant | Surface | Durée |
|---|---|---|
| 1 | 10 m² | 8 mois |
| 2 | 25 m² | 12 mois |
| 3 | 40 m² | 2 ans et 1 mois |

Calculez les trois indemnités et le total.

<details><summary>Voir le corrigé</summary>

1. 10 × 100 = 1 000 DH ; une fraction compte pour 1 : 1 000 × 3 × 1 = **3 000 DH**.
2. 25 × 100 = 2 500 DH ; une année : 2 500 × 3 × 1 = **7 500 DH**.
3. 40 × 100 = 4 000 DH ; deux ans et une fraction comptent pour 3 : 4 000 × 3 × 3 = **36 000 DH**.

Total : 3 000 + 7 500 + 36 000 = **46 500 DH**.

</details>

### Exercice 6 — Faut-il réformer le dahir de 1918 ?

Répondez en une quinzaine de lignes, avec deux arguments pour et une précaution.

<details><summary>Voir le corrigé</summary>

**Premier argument : l'investissement.** Le titre est limité, personnel et retirable sans indemnité. Un projet coûteux exige plus de sécurité : durée liée à l'amortissement, droits sur les constructions, réparation en cas de retrait anticipé.

**Deuxième argument : l'égalité.** Le dahir n'organise pas la concurrence entre candidats. Des règles de publicité protégeraient les commerçants et augmenteraient les recettes.

**Précaution.** Un titre trop solide finirait par ressembler à une propriété. Le public perdrait sa plage. La réforme doit garder la précarité de principe, l'accès de tous et la remise en état.

**Conclusion.** La loi n° 57-19 montre une voie moyenne pour les collectivités : adjudication, durée plus longue à titre exceptionnel, réparation limitée. L'État attend encore son texte.

</details>
`,
    qcm: [
      { q: "Quel texte régit les occupations temporaires du domaine public de l'État ?", choix: ["La loi n° 03-19","La loi n° 57-19","Le dahir du 12 août 1913","Le dahir du 30 novembre 1918"], bonne: 3, explication: "Le projet n° 03-19 a été retiré du Parlement en janvier 2022." },
      { q: "Marcher dans une rue est un usage :", choix: ["privatif","contractuel","commun","précaire"], bonne: 2, explication: "Aucune autorisation n'est nécessaire." },
      { q: "Quelle est la durée normale maximale d'une autorisation ?", choix: ["Trois ans","Dix ans","Trente ans","Quarante ans"], bonne: 1, explication: "Vingt ans sont possibles à titre exceptionnel." },
      { q: "À partir de quand la durée se compte-t-elle ?", choix: ["Du 1er janvier suivant la délivrance","Du jour de la demande","Du jour où les travaux finissent","Du premier paiement"], bonne: 0, explication: "L'occupation, elle, commence dès la notification." },
      { q: "Quand la redevance annuelle est-elle payée ?", choix: ["À la fin de l'année","Chaque semaine","À la fin de l'occupation","D'avance, le 1er janvier"], bonne: 3, explication: "C'est l'article 7 du dahir." },
      { q: "Qui donne toujours son avis sur la redevance ?", choix: ["Le conservateur foncier","Le tribunal administratif","Le service des domaines","La chambre de commerce"], bonne: 2, explication: "L'article 3 impose cette consultation." },
      { q: "Un retrait pour un motif d'intérêt public exige :", choix: ["un préavis de dix jours","un préavis de trois mois","l'accord de l'occupant","une vente aux enchères"], bonne: 1, explication: "Sur le domaine de l'État, aucune indemnité n'est due." },
      { q: "L'occupant a payé l'année entière et part au 30 juin sur demande de l'administration. Elle :", choix: ["rembourse la part non utilisée","garde toute la somme","double la redevance","offre un autre terrain"], bonne: 0, explication: "L'article 7 prévoit la restitution du trop-perçu." },
      { q: "Yasmine cède son autorisation sans accord. Elle risque :", choix: ["une simple majoration","une expropriation","un déclassement","la révocation sans indemnité"], bonne: 3, explication: "L'autorisation est personnelle." },
      { q: "Une occupation sans titre de quatorze mois compte pour :", choix: ["une année","1,17 année","deux années","trois années"], bonne: 2, explication: "On compte par année ou fraction d'année." },
      { q: "Redevance normale 5 000 DH, occupation illégale de six mois sur le domaine de l'État. Indemnité :", choix: ["2 500 DH","15 000 DH","5 000 DH","25 000 DH"], bonne: 1, explication: "5 000 × 3 × 1, car une fraction compte pour une année." },
      { q: "La redevance diffère de l'impôt parce qu'elle :", choix: ["rémunère un avantage précis","est votée par les voisins","se paie une seule fois","est toujours symbolique"], bonne: 0, explication: "Elle doit suivre la valeur de l'avantage." },
      { q: "Après paiement de l'indemnité, l'occupant sans titre :", choix: ["devient titulaire d'un bail","devient propriétaire","garde les lieux dix ans","doit partir ou demander une autorisation"], bonne: 3, explication: "L'indemnité sanctionne le passé, elle ne donne pas de titre." },
    ],
  },
  5: {
    titre: "Le domaine privé de l'État : acquérir, affecter, vendre, louer",
    description: "Domaine privé de l'État au Maroc : acquisition, affectation, vente aux enchères ou de gré à gré (article 82), location, règle des 10 %, investissement.",
    resume: md`
- Pas encore de code : article 82 et 83 du **décret royal n° 330-66**, dahir de 1916, loi n° 7-81, loi n° 47-18.
- Acquisitions et ventes autorisées par le **ministre des Finances**.
- Prix fixé par une **commission d'expertise**, le plus souvent par comparaison.
- **Affectation** : usage, pas propriété. Le service paie la valeur, entretient et supporte les charges.
- Vente : **enchères** en principe ; gré à gré dans les cas prévus.
- Investisseur : terrain ≤ **10 %** du coût total du projet.
- **Wali** : projets de moins de **200 millions de DH** dans des secteurs listés.
- **Cahier des charges** et clause résolutoire : 5 862 ha récupérés en 2025.
- **Location** : 86,25 % des surfaces mobilisées en 2025 ; l'État garde le terrain.
- Terres agricoles : partenariat de **17 à 40 ans**, par appel d'offres.
- Recettes 2025 : 44 525 millions de DH, surtout par le Fonds de remploi domanial et les financements innovants.
`,
    exercices: md`
### Exercice 2 — Quelle voie ?

Choisissez la voie : 1. un ministère cherche des bureaux ; 2. une commune veut acheter un terrain de l'État pour une piscine ; 3. un particulier veut acheter un terrain sans projet précis ; 4. une société veut cultiver des oliviers pendant 30 ans ; 5. Leïla possède avec l'État un petit terrain de 90 m² impossible à partager.

<details><summary>Voir le corrigé</summary>

1. **Affectation** (article 83).
2. **Vente de gré à gré** à une collectivité territoriale.
3. **Enchères** publiques.
4. **Location** longue dans le cadre du partenariat agricole, par appel d'offres.
5. **Vente de gré à gré** au copropriétaire : le partage est impossible.

</details>

### Exercice 3 — La règle des 10 %

| Projet | Terrain | Coût total |
|---|---|---|
| A | 4 000 000 DH | 50 000 000 DH |
| B | 9 000 000 DH | 60 000 000 DH |
| C | 21 000 000 DH | 240 000 000 DH |

Pour chaque projet industriel : la vente de gré à gré est-elle possible ? Qui l'autorise ?

<details><summary>Voir le corrigé</summary>

- **A** : 4 / 50 = **8 %**. Possible. Moins de 200 millions : **wali**.
- **B** : 9 / 60 = **15 %**. Impossible en l'état.
- **C** : 21 / 240 = **8,75 %**. Possible. Plus de 200 millions : **ministre des Finances**, selon l'article 82.

</details>

### Exercice 4 — Estimer

Trois ventes comparables : 900, 960 et 1 020 DH le mètre carré. Le terrain de l'État, 1 500 m², est mieux placé : + 5 %.

1. Calculez la valeur.
2. Donnez deux vérifications à faire avant de retenir ce chiffre.

<details><summary>Voir le corrigé</summary>

1. Moyenne : (900 + 960 + 1 020) / 3 = 960 DH. Avec 5 % : 960 × 1,05 = 1 008 DH. Valeur : 1 500 × 1 008 = **1 512 000 DH**.
2. Vérifier la **date** des ventes et leur **ressemblance** : surface, règles d'urbanisme, accès, réseaux, situation juridique. On peut aussi chercher plus de trois références : une seule vente anormale fausse une moyenne si courte.

</details>

### Exercice 5 — Vendre ou louer ?

Un terrain vaut 6 000 000 DH. On peut le vendre, ou le louer 4 % de sa valeur par an, sans révision, pendant 30 ans.

1. Combien rapporte la location en 30 ans ?
2. Après combien d'années égale-t-elle la vente ?
3. Donnez une raison de vendre et une raison de louer.

<details><summary>Voir le corrigé</summary>

1. Loyer annuel : 6 000 000 × 4 % = 240 000 DH. En 30 ans : **7 200 000 DH**.
2. 6 000 000 / 240 000 = **25 ans**.
3. **Vendre** : besoin immédiat d'argent pour acheter un terrain plus utile, ou parcelle isolée coûteuse à surveiller. **Louer** : zone en croissance, où le terrain prendra de la valeur, et projet limité dans le temps.

</details>

### Exercice 6 — Note au directeur

Le terrain de Kénitra (2 hectares) est demandé par le ministère de l'Éducation et par l'industriel. Le quartier manque de collège ; une zone industrielle existe à 4 km. Rédigez une note courte avec une recommandation.

<details><summary>Voir le corrigé</summary>

**Objet : proposition pour le terrain de 2 hectares.**

**Faits.** Le terrain vaut 11 700 000 DH après expertise. Il est libre. Deux demandes sérieuses.

**Analyse.** Le collège doit être proche des élèves ; il y a peu d'autres terrains publics dans le quartier. L'usine crée 90 emplois, mais elle peut s'installer dans la zone industrielle, mieux équipée et moins gênante pour les habitants.

**Proposition.** Affecter le terrain au ministère de l'Éducation, avec paiement au Fonds de remploi domanial et calendrier de construction. Orienter l'industriel vers le CRI pour un lot dans la zone existante, en location.

**Réserve.** Vérifier si 2 hectares sont nécessaires au collège. Une surface trop grande empêcherait un autre équipement.

</details>
`,
    qcm: [
      { q: "L'affectation d'un immeuble à un ministère lui donne :", choix: ["l'usage du bien","la propriété du bien","le droit de le vendre","un fonds de commerce"], bonne: 0, explication: "L'État reste propriétaire." },
      { q: "Quelle est la règle pour vendre un immeuble du domaine privé de l'État ?", choix: ["Le gré à gré","Le tirage au sort","La donation","L'adjudication publique"], bonne: 3, explication: "Les ventes de gré à gré sont des exceptions de l'article 82." },
      { q: "Le terrain vendu de gré à gré à un investisseur ne doit pas dépasser :", choix: ["10 % du capital de la société","25 % du coût total du projet","10 % du coût total du projet","50 % de la valeur du marché"], bonne: 2, explication: "Cette condition figure à l'article 82." },
      { q: "Terrain : 6 millions de DH. Projet : 50 millions. Le ratio est de :", choix: ["8 %, la condition est remplie","12 %, la condition n'est pas remplie","10 %, la condition est remplie","5 %, la condition n'est pas remplie"], bonne: 1, explication: "6 / 50 = 0,12." },
      { q: "Qui autorise en principe les acquisitions et les ventes de l'État ?", choix: ["Le ministre des Finances","Le conservateur foncier","Le président de la région","Le Médiateur du Royaume"], bonne: 0, explication: "Les walis interviennent pour certains projets d'investissement." },
      { q: "Le wali autorise la vente pour des projets listés de moins de :", choix: ["20 millions de DH","500 millions de DH","2 milliards de DH","200 millions de DH"], bonne: 3, explication: "Seuil de l'article 82 du décret royal n° 330-66." },
      { q: "Où le service affectataire verse-t-il la valeur du bien ?", choix: ["À la commune","Au Fonds Hassan II","Au Fonds de remploi domanial","À la Caisse nationale de sécurité sociale"], bonne: 2, explication: "Cet argent aide l'État à acheter d'autres terrains." },
      { q: "Quel est l'avantage principal de la location pour l'État ?", choix: ["Il reçoit tout le prix immédiatement","Il garde la propriété du terrain","Il n'a plus rien à contrôler","Il évite toute expertise"], bonne: 1, explication: "La location demande au contraire un suivi régulier." },
      { q: "La durée des locations du partenariat agricole va de :", choix: ["17 à 40 ans","1 à 3 ans","5 à 10 ans","50 à 99 ans"], bonne: 0, explication: "Elle dépend du type de projet." },
      { q: "À quoi sert la clause résolutoire du cahier des charges ?", choix: ["À augmenter le prix chaque année","À supprimer le contrôle de l'État","À exproprier les voisins","À reprendre le bien si le projet n'est pas réalisé"], bonne: 3, explication: "Plus de 5 800 hectares ont été récupérés en 2025." },
      { q: "Quelle méthode les experts utilisent-ils le plus souvent ?", choix: ["Le prix d'achat historique","Le choix du demandeur","La comparaison avec des ventes semblables","Le nombre d'habitants"], bonne: 2, explication: "Il faut citer les ventes et expliquer les corrections." },
      { q: "Le code domanial est, en 2026 :", choix: ["une loi de 1914","un projet en consultation","un décret de 1967","une loi abrogée"], bonne: 1, explication: "Les textes en vigueur restent dispersés." },
      { q: "Une recette de financement innovant doit être lue avec prudence, car :", choix: ["l'État paiera ensuite des loyers","elle est toujours illégale","elle supprime le service public","elle provient des amendes"], bonne: 0, explication: "L'argent reçu aujourd'hui crée une charge demain." },
    ],
  },
  6: {
    titre: "Les biens des collectivités territoriales : la loi n° 57-19",
    description: "Loi 57-19 sur les biens des collectivités territoriales : domaine public et privé, occupation, adjudication, vente, location, visa, indemnité.",
    resume: md`
- **Loi n° 57-19** (dahir du 14 juillet 2021) : un seul régime pour régions, provinces, préfectures et communes ; elle remplace notamment le dahir de 1921.
- Elle porte sur les **immeubles**.
- **Sommier de consistance** : deux parties, mis à jour, changements présentés au conseil chaque année, publié.
- Domaine public : rues, jardins, réseaux, souks hebdomadaires, abattoirs. Ni bail commercial ni fonds de commerce.
- Occupation **sans** construction : arrêté. **Avec** construction et activité économique : délibération et adjudication.
- Durée : **10 ans**, exceptionnellement **40**.
- Retrait d'intérêt public : **trois mois** et réparation limitée au dommage matériel direct.
- Occupation illégale : **cinq fois** la redevance, par année ou fraction.
- Vente du domaine privé : adjudication, pour acheter ou **investir**.
- Décision : **conseil**, **président**, **visa** (20 jours pour les communes).
- Anciens baux : ils vont à leur terme ; au renouvellement, on regarde la **valeur locative** du jour (article 40).
- Logement : gré à gré possible pour les locataires depuis **15 ans**.
`,
    exercices: md`
### Exercice 2 — Arrêté ou adjudication ?

Un occupant demande : 1. six tables sur un trottoir ; 2. une station de lavage en dur sur une place ; 3. un échafaudage pour trois semaines ; 4. un transformateur, par l'entreprise publique d'électricité. Indiquez la voie.

<details><summary>Voir le corrigé</summary>

1. **Sans construction** : arrêté du président, selon l'arrêté réglementaire.
2. **Avec construction et activité commerciale** : délibération et **adjudication**, cahier des charges.
3. **Sans construction**, temporaire : arrêté du président.
4. Personne publique ou gestionnaire d'un service public : **gré à gré** possible (article 17), après délibération puisqu'il y a une construction.

</details>

### Exercice 3 — État ou commune ?

Un vendeur occupe 20 m² sans titre pendant trente mois. Redevance normale : 250 DH le mètre carré par an. Calculez l'indemnité si le bien appartient : a. à l'État ; b. à la commune.

<details><summary>Voir le corrigé</summary>

Redevance annuelle : 20 × 250 = 5 000 DH. Trente mois font deux ans et demi : on compte **3**.

- **a. État** : 5 000 × 3 × 3 = **45 000 DH**.
- **b. Commune** : 5 000 × 5 × 3 = **75 000 DH**.

Avant de calculer, il faut donc toujours chercher **à qui** appartient le trottoir ou la route.

</details>

### Exercice 4 — Vente sans acheteur

Une commune met en vente un terrain. Prix de départ : 900 000 DH. Deux adjudications échouent. Un voisin propose 820 000 DH, un commerçant 905 000 DH.

1. La commune peut-elle vendre de gré à gré ?
2. À qui ?

<details><summary>Voir le corrigé</summary>

1. **Oui** : deux adjudications infructueuses ouvrent cette voie (article 33).
2. Le prix ne peut pas être inférieur au prix de départ. L'offre de 820 000 DH est exclue. Celle de **905 000 DH** est possible, après délibération et visa. La commune doit garder les procès-verbaux des deux adjudications.

</details>

### Exercice 5 — Échange de terrains

La commune échange une parcelle de 600 m², estimée à 1 100 DH le mètre carré, contre une parcelle de 800 m², estimée à 950 DH, mieux placée pour une crèche.

1. Calculez la différence et dites qui la paie.
2. Citez deux conditions.

<details><summary>Voir le corrigé</summary>

1. Parcelle communale : 600 × 1 100 = 660 000 DH. Parcelle privée : 800 × 950 = 760 000 DH. Différence : **100 000 DH**, payée par la **commune**.
2. Une **expertise** des deux biens et une **délibération** du conseil, suivie du visa. On vérifie aussi que la parcelle reçue est titrée et libre de charges.

</details>

### Exercice 6 — Conseiller le conseil

Un élu dit : « L'adjudication est trop lente. Louons nos locaux à des personnes de confiance. » Répondez en dix à quinze lignes.

<details><summary>Voir le corrigé</summary>

**Ce qu'il a raison de dire.** Une adjudication demande du temps, une expertise et des annonces. Un local vide trois mois ne rapporte rien.

**Ce qu'il oublie.** D'abord, la loi : l'adjudication est la règle, le gré à gré une liste fermée. Ensuite, le prix : sans concurrence, la commune ne sait pas ce que vaut son local. Enfin, la confiance : les habitants demanderont pourquoi cette personne et pas une autre. L'élu lui-même s'expose au soupçon.

**Une réponse pratique.** Préparer un cahier des charges type, lancer la procédure six mois avant la fin du contrat, grouper plusieurs locaux, publier en ligne. La lenteur vient souvent du manque de préparation, pas de la concurrence.

</details>
`,
    qcm: [
      { q: "La loi n° 57-19 concerne :", choix: ["les marchés de l'État","les biens immobiliers des collectivités territoriales","les terres soulaliyates","les véhicules administratifs"], bonne: 1, explication: "Elle est promulguée par le dahir du 14 juillet 2021." },
      { q: "Le registre qui décrit les biens d'une collectivité s'appelle :", choix: ["le sommier de consistance","le titre exécutoire","le cahier des clauses","le registre du commerce"], bonne: 0, explication: "Il comprend une partie domaine public et une partie domaine privé." },
      { q: "Un souk hebdomadaire communal relève :", choix: ["du domaine privé","du domaine forestier","des terres collectives","du domaine public"], bonne: 3, explication: "L'article 4 de la loi le cite." },
      { q: "Pour un kiosque en dur à usage commercial, l'occupant est choisi :", choix: ["par le premier arrivé","par le comptable public","par adjudication publique, en principe","par tirage au sort"], bonne: 2, explication: "Articles 16 et 17 ; le gré à gré est limité à certains cas." },
      { q: "La durée exceptionnelle d'une occupation du domaine public territorial peut atteindre :", choix: ["15 ans","40 ans","20 ans","99 ans"], bonne: 1, explication: "La durée ordinaire est de dix ans au plus." },
      { q: "Indemnité pour occupation illégale du domaine public communal :", choix: ["cinq fois la redevance","deux fois la redevance","trois fois la redevance","dix fois la redevance"], bonne: 0, explication: "Article 27 ; le triple concerne le domaine public de l'État." },
      { q: "Une commune peut vendre un terrain privé pour :", choix: ["payer les salaires du mois","régler ses factures d'eau","organiser une fête","financer un projet d'investissement"], bonne: 3, explication: "L'article 32 limite l'usage du produit de la vente." },
      { q: "Qui délibère sur la vente d'un bien communal ?", choix: ["Le secrétaire général","Le conservateur foncier","Le conseil communal","L'acheteur"], bonne: 2, explication: "Le président exécute ensuite la délibération." },
      { q: "Après un retrait d'intérêt public, l'occupant peut obtenir réparation :", choix: ["de la valeur du fonds de commerce","du dommage matériel direct lié au bâtiment autorisé","de tous ses gains futurs","du prix du terrain"], bonne: 1, explication: "Article 23 ; le fonds de commerce n'est jamais réparé." },
      { q: "Une bande de route déclassée est trop petite pour être construite. Qui a une priorité d'achat ?", choix: ["Les propriétaires voisins","Les anciens présidents","Les entreprises de travaux","Les agents communaux"], bonne: 0, explication: "Ils ont trois mois pour l'exercer." },
      { q: "Dans une vente après deux adjudications infructueuses, le prix ne peut pas être :", choix: ["supérieur au prix de départ","égal au prix de départ","payé par virement","inférieur au prix de départ"], bonne: 3, explication: "Cette limite protège le patrimoine communal." },
      { q: "Les locataires d'un logement communal peuvent l'acheter de gré à gré après :", choix: ["deux ans","cinq ans","quinze ans","trente ans"], bonne: 2, explication: "C'est l'un des cas de l'article 33." },
      { q: "Une présidente de commune signe seule la vente d'un terrain. L'acte est :", choix: ["valable si le prix est élevé","irrégulier","valable après affichage","valable pour un petit terrain"], bonne: 1, explication: "Il manque la délibération et le visa." },
    ],
  },
  7: {
    titre: "Inventorier, valoriser et contrôler les biens publics",
    description: "Inventaire, immatriculation, biens meubles, entretien, contentieux, Cour des comptes et projet de code domanial : piloter les biens publics au Maroc.",
    resume: md`
- **Inventaire** : quoi, où, à qui, état, usage. Il faut le comparer au réel.
- **Immatriculer** pour sécuriser : 30,30 % de surface titrée fin 2025, 69,67 % en cours.
- Meubles : achat, prise en charge, entretien, **réforme**, sortie. Vente aux **enchères** en principe (article 83).
- **Coût complet** : achat + fonctionnement + réparations.
- Indicateurs : occupation, surface par agent, recouvrement, part titrée.
- **Valoriser n'est pas vendre** : réutiliser, regrouper, louer, restaurer.
- Juge **administratif** : autorisations, expropriation, domaine public. Juge **judiciaire** : propriété, contrats du domaine privé en général.
- Contentieux : 6 608 affaires en cours fin 2025 ; l'amiable règle beaucoup d'occupations.
- Contrôle : interne, inspections, **Cour des comptes**, conseils, citoyens.
- Cour des comptes, 2015 : définition, recensement, délais, prix, suivi.
- **Code domanial** : toujours à l'état de projet fin 2026.
`,
    exercices: md`
### Exercice 2 — Quel juge ?

1. Un café conteste le retrait de son autorisation de terrasse sur une place.
2. L'État et un particulier se disputent la propriété d'un terrain pendant l'immatriculation.
3. Un propriétaire trouve son indemnité d'expropriation trop faible.
4. Un locataire d'un local du domaine privé ne paie plus son loyer.
5. Un agent a emporté deux ordinateurs.

<details><summary>Voir le corrigé</summary>

1. **Juge administratif** : acte unilatéral sur le domaine public.
2. **Juge judiciaire** : propriété et immatriculation.
3. **Juge administratif** : loi n° 7-81.
4. **Juge judiciaire**, en général : exécution d'un bail du domaine privé.
5. **Juge pénal** : article 241 du Code pénal. L'administration peut aussi sanctionner l'agent et demander réparation.

</details>

### Exercice 3 — Coût complet

Deux bâtiments rendent le même service pendant 25 ans. A : 6 000 000 DH à l'achat, 320 000 DH par an. B : 7 200 000 DH, 240 000 DH par an.

1. Lequel choisir ?
2. Au bout de combien d'années B devient-il plus avantageux ?

<details><summary>Voir le corrigé</summary>

1. A : 6 000 000 + 320 000 × 25 = 14 000 000 DH. B : 7 200 000 + 240 000 × 25 = 13 200 000 DH. **B** coûte 800 000 DH de moins.
2. Écart à l'achat : 1 200 000 DH. Économie annuelle : 80 000 DH. 1 200 000 / 80 000 = **15 ans**. Si l'on pense quitter le bâtiment avant 15 ans, A redevient le meilleur choix.

</details>

### Exercice 4 — Les redevances impayées

Une collectivité attend 1 250 000 DH de redevances. Elle encaisse 875 000 DH. Trois occupants doivent à eux seuls 240 000 DH.

1. Calculez le taux de recouvrement.
2. Quelle part des impayés vient des trois occupants ?
3. Que proposez-vous ?

<details><summary>Voir le corrigé</summary>

1. 875 000 / 1 250 000 = **70 %**.
2. Impayés : 375 000 DH. 240 000 / 375 000 = **64 %**.
3. Commencer par ces trois dossiers : rappel, mise en demeure, échéancier, ordre de recettes, puis retrait de l'autorisation pour non-paiement. Vérifier en même temps la date des créances, pour éviter la prescription.

</details>

### Exercice 5 — Lire les chiffres de 2025

Sur 1 416 opérations contre les occupations illégales, 998 ont fini à l'amiable, 366 en justice et 52 par une libération effective des lieux.

1. Calculez les trois parts.
2. Un journal titre : « L'État échoue : 52 expulsions seulement ! » Que répondez-vous ?

<details><summary>Voir le corrigé</summary>

1. Amiable : 998 / 1 416 = **70,5 %**. Justice : 366 / 1 416 = **25,8 %**. Libération : 52 / 1 416 = **3,7 %**.
2. Le titre compare une seule colonne. Une occupation réglée à l'amiable peut donner une location régulière ou un départ volontaire. Mais le chiffre de 70,5 % ne prouve pas non plus une réussite totale : il faut connaître les **conditions** des accords, les sommes payées et le nombre d'occupations qui recommencent.

</details>

### Exercice 6 — Dissertation : faut-il un code domanial ?

Proposez une introduction, un plan et une conclusion.

<details><summary>Voir le corrigé</summary>

**Introduction.** Un agent des domaines applique en même temps un dahir de 1916, un décret royal de 1967 et une loi de 2018. La Cour des comptes demandait un code dès 2015. Le projet est encore discuté en 2026. Un code peut-il améliorer la gestion des biens de l'État ?

**I. Un code utile**
- A. Il donnerait une définition du domaine privé et des règles connues de tous.
- B. Il renforcerait l'égalité : publicité, critères de prix, garanties des investisseurs, sanctions.

**II. Un code insuffisant**
- A. Une règle claire sans inventaire exact reste difficile à appliquer.
- B. Il faut des agents formés, un suivi des projets et un contrôle public des résultats.

**Conclusion.** Le code est une carte ; il faut aussi des marcheurs. Son succès se mesurera aux terrains titrés, aux délais et aux projets vraiment réalisés.

</details>
`,
    qcm: [
      { q: "Un bon inventaire commence par :", choix: ["une vente aux enchères","la copie du registre précédent","une vérification sur place","un emprunt"], bonne: 2, explication: "Copier le registre reproduit ses erreurs." },
      { q: "Une réquisition d'immatriculation est :", choix: ["un titre foncier définitif","une demande, pas encore un titre","une autorisation de construire","un jugement d'expulsion"], bonne: 1, explication: "Une opposition reste possible avant l'établissement du titre." },
      { q: "Comment vend-on en principe un meuble de l'État qui ne peut plus servir ?", choix: ["Aux enchères publiques","Au premier agent intéressé","Au fournisseur d'origine","Par tirage au sort"], bonne: 0, explication: "C'est la règle de l'article 83 du décret royal n° 330-66." },
      { q: "Avant de vendre un ordinateur réformé, il faut surtout :", choix: ["changer le clavier","le repeindre","l'immatriculer","effacer les données"], bonne: 3, explication: "Il peut contenir des données personnelles ou confidentielles." },
      { q: "1 500 m² utilisés sur 2 500 m². Le taux d'occupation est de :", choix: ["40 %","66 %","60 %","75 %"], bonne: 2, explication: "1 500 / 2 500 = 0,60." },
      { q: "Le coût complet d'un bâtiment comprend :", choix: ["le prix d'achat seulement","l'achat et toutes les dépenses d'usage","la taxe de la première année","le prix de vente espéré"], bonne: 1, explication: "Il évite de choisir un bien bon marché mais cher à utiliser." },
      { q: "Valoriser un bien public, c'est d'abord :", choix: ["en améliorer l'utilité","le vendre vite","le fermer au public","augmenter sa surface"], bonne: 0, explication: "La vente n'est qu'une possibilité." },
      { q: "Le litige sur la propriété d'un terrain en cours d'immatriculation relève :", choix: ["du juge administratif","de la Cour constitutionnelle","du Médiateur","du juge judiciaire"], bonne: 3, explication: "Le tribunal de première instance est saisi des oppositions." },
      { q: "Quel système d'information utilise la Direction des domaines ?", choix: ["CHIKAYA","DAMANCOM","AMLACS","MASSAR"], bonne: 2, explication: "Il est complété par un système d'information géographique." },
      { q: "Que recommandait la Cour des comptes dans sa mission de 2015 ?", choix: ["Vendre tous les terrains","Élaborer un code domanial","Supprimer la Direction des domaines","Interdire toute location"], bonne: 1, explication: "Elle demandait aussi un recensement complet." },
      { q: "Qui contrôle la gestion des biens d'une commune ?", choix: ["La cour régionale des comptes","La Bourse de Casablanca","Le tribunal de commerce","L'Agence nationale des ports"], bonne: 0, explication: "Elle agit à côté du contrôle interne et du débat au conseil." },
      { q: "Sur 200 occupations illégales, 150 sont réglées à l'amiable. Leur part est de :", choix: ["50 %","60 %","80 %","75 %"], bonne: 3, explication: "150 / 200 = 0,75." },
      { q: "Le principal danger d'une vente faite pour équilibrer un budget est :", choix: ["de créer un loyer pour l'acheteur","d'agrandir le domaine public","de perdre un bien pour une recette unique","d'interdire toute expertise"], bonne: 2, explication: "Le terrain vendu ne sera plus disponible pour les besoins futurs." },
    ],
  },
};

export default chapitres;
