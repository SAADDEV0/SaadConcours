// Prépa ECT — Informatique de Gestion. Compléments par chapitre : description SEO, résumé,
// exercices 2 à 6, QCM. Écrit le 2026-11-21 pour la partie informatique de l'épreuve « Gestion,
// management et informatique » du CNAEM option ECT (SQL en 2019 et 2020, Scilab en 2019) ; d'abord
// publié comme infogestion_cours (FSJES), puis séparé le même jour (lib/prepa.js). Les requêtes du cours
// ont été exécutées sur la base d'exemple Atlas Distribution (SQLite). Dans les gabarits md, pas de
// backtick : code en blocs ~~~ et formules de tableur en <code>.
const md = String.raw;

const chapitres = {
  1: {
    titre: "Système d'information et informatique de gestion",
    description: "Système d'information et ses quatre fonctions, niveaux de décision, ERP, CRM, fichiers et SGBD, sécurité et loi 09-08 : cours d'informatique de gestion corrigé.",
    resume: md`
## L'essentiel — Système d'information et informatique de gestion

- **Donnée** : fait brut ; **information** : donnée interprétée pour un destinataire ; **connaissance** : savoir tiré de nombreuses informations.
- **SI** : personnes, procédures, données, matériels et logiciels qui **collectent, mémorisent, traitent et diffusent** l'information.
- Le Moigne : système opérant, système d'information, système de pilotage.
- Le **système informatique** n'est que la partie technique du SI.
- Trois niveaux de décision : opérationnel, tactique (pilotage), stratégique.
- **ERP** : base unique partagée par toutes les fonctions ; CRM (clients), SCM (logistique), BI (décisionnel).
- Fichiers séparés : redondance, incohérence, dépendance des programmes, partage difficile.
- **SGBD** : crée, met à jour, interroge et protège la base ; garantit intégrité, confidentialité, sécurité, partage ; langage SQL.
- Démarche Merise : conceptuel (MCD), logique (tables), physique (SGBD).
- Sécurité DIC : disponibilité, intégrité, confidentialité.
- Maroc : loi 09-08 et CNDP (données personnelles), loi 05-20 (cybersécurité), loi 43-20 (signature électronique) ; SIMPL, Damancom, BADR.
`,
    exercices: md`
### Exercice 2 — Classer des décisions et des informations

Pour chacune des situations suivantes chez Atlas Distribution, indiquez le niveau de décision et le type d'application qui fournit l'information :
1. commander 200 bidons d'eau de Javel au fournisseur parce que le stock passe sous le seuil d'alerte ;
2. décider d'ouvrir un dépôt à Agadir en 2028 ;
3. fixer l'objectif de chiffre d'affaires de chaque commercial pour le trimestre ;
4. relancer les clients qui n'ont pas commandé depuis 60 jours.

<details><summary>Voir le corrigé</summary>

**1)** Décision **opérationnelle** (courante, répétitive) ; information issue de la **gestion des stocks** (module de l'ERP ou SCM).

**2)** Décision **stratégique** (long terme, engage l'entreprise) ; information synthétique et largement **externe** (études de marché, données régionales), complétée par l'**informatique décisionnelle** (ventes par région).

**3)** Décision **tactique** (allocation des moyens à moyen terme) ; information agrégée issue des **tableaux de bord** commerciaux (BI).

**4)** Décision **opérationnelle** ; information fournie par le **CRM** (historique des commandes et des contacts).

</details>

### Exercice 3 — Données personnelles et finalité

Le service des ressources humaines veut créer une base des salariés avec : nom, adresse, numéro CNSS, situation familiale, nombre d'enfants, salaire, religion, appartenance syndicale, photo. La finalité déclarée est la gestion de la paie.

1. Quelles données sont nécessaires à cette finalité ?
2. Quelles données posent problème au regard de la loi 09-08 ?
3. Quelles mesures de sécurité proposez-vous ?

<details><summary>Voir le corrigé</summary>

**1)** Nom, adresse, numéro CNSS, salaire, situation familiale et nombre d'enfants (utiles au calcul des allocations familiales et des déductions pour charges de famille de l'IR).

**2)** La **religion** et l'**appartenance syndicale** sont des données **sensibles** au sens de la loi 09-08 : leur traitement est en principe interdit sauf exceptions et autorisation de la CNDP, et elles sont inutiles pour la paie. La **photo** n'est pas nécessaire à la paie (elle peut l'être pour un badge, autre finalité à déclarer).

**3)** Accès réservé au service paie (droits dans le SGBD), mots de passe robustes, chiffrement des sauvegardes, journal des accès, durée de conservation définie, information des salariés et déclaration du traitement à la CNDP.

</details>

### Exercice 4 — Les quatre fonctions du système d'information

Un grossiste en médicaments de Meknès réalise les opérations suivantes. Pour chacune, indiquez la fonction du système d'information : acquisition, stockage, traitement ou diffusion.
1. Scanner le code-barres des cartons à la réception.
2. Calculer chaque soir la valeur du stock.
3. Envoyer aux pharmacies la liste des ruptures.
4. Conserver l'historique des commandes sur un serveur.
5. Saisir une commande reçue par téléphone.

<details><summary>Voir le corrigé</summary>

**1)** **Acquisition** : la donnée entre dans le système.

**2)** **Traitement** : quantités et prix deviennent une information, la valeur du stock.

**3)** **Diffusion** : l'information parvient à ceux qui en ont besoin.

**4)** **Stockage** : la donnée est conservée pour être retrouvée.

**5)** **Acquisition**, cette fois manuelle. Le scanner limite les erreurs de saisie, ce qui améliore la qualité de l'information.

</details>

### Exercice 5 — Quel objectif de sécurité est touché ?

Pour chaque incident, dites quel objectif est atteint (disponibilité, intégrité ou confidentialité) et proposez une mesure :
1. un logiciel malveillant chiffre les fichiers du serveur, qui deviennent illisibles ;
2. un salarié modifie des prix sans autorisation ;
3. le fichier des clients est envoyé par erreur à un concurrent.

<details><summary>Voir le corrigé</summary>

**1)** **Disponibilité** : les données ne sont plus accessibles. Mesures : sauvegardes régulières, dont une copie déconnectée du réseau, et mises à jour des logiciels.

**2)** **Intégrité** : les données ne sont plus exactes. Mesures : droits d'accès limités selon la fonction, journal des modifications.

**3)** **Confidentialité** : des tiers ont accès à des données réservées. Mesures : chiffrement du fichier, droits d'export limités, formation du personnel. Si le fichier contient des données de personnes physiques, la loi 09-08 s'applique aussi.

</details>

### Exercice 6 — Acheter un serveur ou louer un service

Une coopérative de Taza compare deux solutions pour son logiciel de gestion (chiffres d'illustration) :
- **solution A**, en ligne : 250 DH par mois et par utilisateur, pour 12 utilisateurs ;
- **solution B**, sur place : achat de 90 000 DH, puis 15 000 DH de maintenance par an.

1. Calculez le coût de chaque solution sur 4 ans.
2. Au bout de combien de temps B devient-elle moins chère ?
3. Citez deux critères non financiers à examiner.

<details><summary>Voir le corrigé</summary>

**1)** A : $250 \times 12 \times 12 = 36\,000$ DH par an, soit **144 000 DH** sur 4 ans. B : $90\,000 + 4 \times 15\,000 =$ **150 000 DH**.

**2)** On cherche $t$ tel que $36\,000t = 90\,000 + 15\,000t$, soit $t = \dfrac{90\,000}{21\,000} \approx \mathbf{4{,}3}$ ans. Avant cette date, A coûte moins cher.

**3)** Par exemple la **dépendance à la connexion Internet** et la **maîtrise des données** (lieu d'hébergement, sauvegardes, récupération des données en fin de contrat). On peut aussi citer la facilité d'ajouter des utilisateurs ou les compétences techniques disponibles sur place.

</details>
`,
    qcm: [
      { q: "Le système d'information d'une entreprise comprend :", choix: ["Uniquement les ordinateurs", "Uniquement les logiciels", "Les personnes, les procédures, les données et les outils", "Uniquement la direction"], bonne: 2, explication: "Le système informatique n'en est que la partie technique." },
      { q: "Les quatre fonctions d'un SI sont :", choix: ["Collecter, mémoriser, traiter, diffuser", "Produire, vendre, acheter, financer", "Planifier, organiser, diriger, contrôler", "Saisir, imprimer, envoyer, archiver"], bonne: 0, explication: "Fonctions classiques du SI." },
      { q: "Dans le modèle de Le Moigne, le SI fait le lien entre :", choix: ["Les clients et les fournisseurs", "Le serveur et les postes", "La comptabilité et la paie", "Le système opérant et le système de pilotage"], bonne: 3, explication: "Il remonte l'activité et transmet les décisions." },
      { q: "La caractéristique principale d'un ERP est :", choix: ["Un logiciel de paie", "Une base de données unique pour toutes les fonctions", "Un tableur partagé", "Un site web marchand"], bonne: 1, explication: "Intégration des fonctions autour d'une base commune." },
      { q: "La redondance des données dans des fichiers séparés entraîne surtout :", choix: ["Des incohérences", "Plus de sécurité", "Moins de stockage", "Des calculs plus rapides"], bonne: 0, explication: "Une même donnée mise à jour à un endroit et pas à l'autre." },
      { q: "Un SGBD est :", choix: ["Un tableur", "Un langage de programmation", "Le logiciel qui crée, met à jour, interroge et protège une base", "Un réseau"], bonne: 2, explication: "MySQL, Oracle, Access, PostgreSQL…" },
      { q: "La décision d'ouvrir un nouveau dépôt dans une autre région est :", choix: ["Opérationnelle", "Tactique", "Technique", "Stratégique"], bonne: 3, explication: "Long terme, engage l'entreprise." },
      { q: "Au Maroc, la protection des données personnelles relève :", choix: ["De la loi 09-08 et de la CNDP", "Du Code de commerce", "De la loi 17-95", "De Bank Al-Maghrib"], bonne: 0, explication: "Loi de 2009 sur les données à caractère personnel." },
      { q: "Les trois objectifs de sécurité résumés par DIC sont :", choix: ["Données, informations, connaissances", "Disponibilité, intégrité, confidentialité", "Direction, information, contrôle", "Débit, interface, capacité"], bonne: 1, explication: "Triade classique de la sécurité." },
      { q: "Dans la méthode Merise, le modèle conceptuel des données décrit :", choix: ["Les tables d'un SGBD précis", "Le réseau", "Les programmes", "Ce que l'on veut mémoriser, indépendamment du logiciel"], bonne: 3, explication: "Niveau conceptuel, avant le logique et le physique." },
      { q: "Un logiciel CRM sert surtout à :", choix: ["Gérer la relation avec les clients", "Calculer la paie", "Sauvegarder les serveurs", "Dessiner un MCD"], bonne: 0, explication: "CRM signifie Customer Relationship Management." },
      { q: "Un logiciel en mode SaaS est :", choix: ["Installé sur chaque poste", "Toujours gratuit", "Utilisé par Internet, en général sur abonnement", "Réservé aux banques"], bonne: 2, explication: "Le fournisseur héberge et met à jour le logiciel." },
    ],
  },

  2: {
    titre: "Le modèle conceptuel des données (Merise)",
    description: "Méthode Merise : dictionnaire des données, dépendances fonctionnelles, entités, associations, propriétés portées et cardinalités d'un MCD, exercices corrigés.",
    resume: md`
## L'essentiel — Le modèle conceptuel des données

- Point de départ : documents et **règles de gestion** ; chaque règle devient entité, propriété, association ou cardinalité.
- **Dictionnaire des données** : on exclut les données **calculées**, les **synonymes**, on lève les **polysèmes**.
- **DF** $A \rightarrow B$ : à une valeur de A correspond une seule valeur de B ; DF élémentaire et directe (pas de transitivité).
- DF **composée** $(NumCde, RefProd) \rightarrow Qte$ : propriété portée par une association.
- **Entité** : objets de même nature, avec un **identifiant** souligné et des propriétés.
- Chaque propriété : à un seul endroit, une seule valeur par occurrence, dépend de tout l'identifiant.
- **Association** : lien nommé par un verbe, identifiée par les identifiants des entités reliées ; binaire, ternaire ou réflexive.
- **Cardinalités** (min, max) avec min = 0 ou 1, max = 1 ou n, lues de l'entité vers l'association.
- Patte (1,1) ou (0,1) : **CIF** ; maximums n des deux côtés : association **maillée** (plusieurs à plusieurs).
- Les cardinalités se justifient par une règle de gestion.
`,
    exercices: md`
### Exercice 2 — Gestion des formations d'une banque

Une banque de Rabat gère les formations de ses salariés. Un salarié (matricule, nom, agence) peut suivre plusieurs sessions de formation ; une session (numéro, date, thème) accueille au moins un salarié. Pour chaque participation, on enregistre la note obtenue au test final. Chaque session est animée par un seul formateur (code, nom, spécialité) ; un formateur anime plusieurs sessions.

1. Écrivez les dépendances fonctionnelles.
2. Construisez le MCD.

<details><summary>Voir le corrigé</summary>

**1)** $Matricule \rightarrow Nom, Agence$ ; $NumSession \rightarrow DateSession, Theme, CodeFormateur$ ; $CodeFormateur \rightarrow NomFormateur, Specialite$ ; $(Matricule, NumSession) \rightarrow Note$.

**2)** SALARIE (0,n) — SUIVRE [Note] — (1,n) SESSION ; SESSION (1,1) — ANIMER — (1,n) FORMATEUR. La note dépend du couple salarié-session : elle est portée par SUIVRE. Un salarié peut n'avoir suivi aucune formation (0,n) ; une session accueille au moins un salarié (1,n) ; une session a un seul formateur (1,1) ; un formateur anime plusieurs sessions (1,n), ou (0,n) si l'on enregistre des formateurs avant leur première session.

</details>

### Exercice 3 — Trouver les erreurs d'un MCD

Un stagiaire propose pour une pharmacie : entité MEDICAMENT (CodeMed, Nom, Prix, QteVendue, MontantVente, CodeLabo, NomLabo) et entité VENTE (NumVente, DateVente, CodeMed, Qte). Relevez les erreurs et corrigez.

<details><summary>Voir le corrigé</summary>

- **MontantVente** est calculé ($Qte \times Prix$) : à supprimer. **QteVendue** est un cumul calculable à partir des ventes : à supprimer.
- $CodeLabo \rightarrow NomLabo$ : DF transitive dans MEDICAMENT ; il faut une entité LABORATOIRE (CodeLabo, NomLabo) reliée à MEDICAMENT par FABRIQUER, avec (1,1) côté MEDICAMENT et (1,n) côté LABORATOIRE.
- **CodeMed** dans VENTE et une seule Qte : une vente ne pourrait contenir qu'un médicament ; de plus, le lien doit passer par une association. On crée CONCERNER entre VENTE (1,n) et MEDICAMENT (0,n), portant Qte.

</details>

### Exercice 4 — Consultations dans une clinique

Une clinique de Kénitra enregistre ses consultations. Une consultation (numéro, date, motif) concerne un seul patient (code, nom, téléphone) et est assurée par un seul médecin (matricule, nom, spécialité). Un patient peut avoir plusieurs consultations, et l'on enregistre certains patients avant leur première visite. Un médecin nouvellement recruté peut n'avoir encore assuré aucune consultation. Lors d'une consultation, le médecin peut prescrire plusieurs médicaments (référence, nom), avec une posologie pour chacun. Un médicament peut n'avoir jamais été prescrit.

Construisez le MCD : entités, associations, propriétés portées et cardinalités.

<details><summary>Voir le corrigé</summary>

**Entités** : PATIENT (**CodePat**, NomPat, Tel), MEDECIN (**Matricule**, NomMed, Specialite), CONSULTATION (**NumCons**, DateCons, Motif), MEDICAMENT (**RefMedic**, NomMedic).

**Associations** :

| Association | Côté 1 | Côté 2 | Propriété portée |
|---|---|---|---|
| CONCERNER | CONSULTATION (1,1) | PATIENT (0,n) | — |
| ASSURER | CONSULTATION (1,1) | MEDECIN (0,n) | — |
| PRESCRIRE | CONSULTATION (0,n) | MEDICAMENT (0,n) | Posologie |

La posologie dépend à la fois de la consultation et du médicament : elle est donc portée par PRESCRIRE.

</details>

### Exercice 5 — Lire des cardinalités

Traduisez chaque association par deux phrases :
1. ETUDIANT (1,1) — S'INSCRIRE — (0,n) FILIERE ;
2. LIVRE (1,n) — ECRIRE — (1,n) AUTEUR ;
3. EMPLOYE (0,1) — ÊTRE DIRIGÉ PAR / DIRIGER — (0,n) EMPLOYE.

<details><summary>Voir le corrigé</summary>

**1)** Un étudiant s'inscrit dans **une et une seule** filière. Une filière peut n'avoir **aucun** étudiant ou en avoir **plusieurs**.

**2)** Un livre a **au moins un** auteur et peut en avoir plusieurs. Un auteur enregistré a écrit **au moins un** livre.

**3)** Un employé est dirigé par **au plus un** autre employé (le directeur général ne l'est par personne). Un employé peut n'en diriger **aucun** ou en diriger **plusieurs**. L'association est **réflexive**, d'où l'intérêt de nommer les deux rôles.

</details>

### Exercice 6 — De la facture au modèle

Une facture d'un grossiste de Fès contient : numéro et date de facture, numéro et nom du client, puis, pour chaque ligne, la référence, la désignation, le prix unitaire hors taxes, la quantité et le montant de la ligne ; enfin, le total hors taxes. On suppose que le prix d'un produit ne change pas.
1. Quelles données sont calculées ?
2. Écrivez les dépendances fonctionnelles entre les autres données.
3. Donnez le MCD.

<details><summary>Voir le corrigé</summary>

**1)** Le **montant de la ligne** ($PU \times Qte$) et le **total hors taxes** (somme des lignes). Elles ne figurent pas dans le modèle.

**2)** $NumFact \rightarrow DateFact, NumCli$ ; $NumCli \rightarrow NomCli$ ; $RefProd \rightarrow Designation, PU$ ; $(NumFact, RefProd) \rightarrow Qte$.

**3)** CLIENT (0,n) — RECEVOIR — (1,1) FACTURE ; FACTURE (1,n) — CONTENIR [Qte] — (0,n) PRODUIT. Si les prix changeaient, il faudrait conserver le prix facturé et le porter par CONTENIR, avec la quantité.

</details>
`,
    qcm: [
      { q: "Une donnée calculée, comme le montant d'une ligne de facture :", choix: ["Doit être une entité", "Ne doit pas figurer dans le MCD", "Est un identifiant", "Est une association"], bonne: 1, explication: "Elle se recalcule à la demande." },
      { q: "La notation A → B signifie que :", choix: ["À une valeur de A correspond une seule valeur de B", "A et B sont égaux", "B détermine A", "A et B sont dans deux tables"], bonne: 0, explication: "Dépendance fonctionnelle." },
      { q: "La quantité commandée d'un produit dans une commande dépend :", choix: ["Du numéro de commande seul", "De la référence produit seule", "Du couple commande-produit", "Du client"], bonne: 2, explication: "DF composée, propriété portée par l'association." },
      { q: "L'identifiant d'une entité :", choix: ["Peut prendre deux fois la même valeur", "Est facultatif", "Est toujours une date", "Distingue chaque occurrence"], bonne: 3, explication: "Il est unique pour chaque occurrence." },
      { q: "Une association se nomme en général par :", choix: ["Un verbe", "Un nom propre", "Un nombre", "Une date"], bonne: 0, explication: "PASSER, CONTENIR, LIVRER." },
      { q: "La cardinalité (1,1) du côté COMMANDE dans PASSER signifie :", choix: ["Un client passe une seule commande", "Une commande est passée par un et un seul client", "Une commande contient un produit", "Aucune commande"], bonne: 1, explication: "On lit depuis l'entité." },
      { q: "La cardinalité minimale 0 indique :", choix: ["Une donnée calculée", "Une erreur", "Un identifiant", "Une occurrence peut ne participer à aucune association"], bonne: 3, explication: "Participation facultative." },
      { q: "Deux noms différents pour la même information sont :", choix: ["Des polysèmes", "Des identifiants", "Des synonymes", "Des cardinalités"], bonne: 2, explication: "On n'en garde qu'un." },
      { q: "Une association dont les deux cardinalités maximales valent n est dite :", choix: ["Fonctionnelle", "Maillée (plusieurs à plusieurs)", "Réflexive", "Vide"], bonne: 1, explication: "Elle deviendra une table au niveau logique." },
      { q: "Une association qui relie une entité à elle-même est :", choix: ["Ternaire", "Maillée", "Réflexive", "Interdite"], bonne: 2, explication: "Exemple : un salarié encadre des salariés." },
      { q: "La posologie d'un médicament prescrit lors d'une consultation est portée par :", choix: ["L'entité MEDICAMENT", "L'entité PATIENT", "L'entité MEDECIN", "L'association entre CONSULTATION et MEDICAMENT"], bonne: 3, explication: "Elle dépend du couple consultation-médicament." },
      { q: "« Une commande est passée par un seul client » donne, du côté COMMANDE :", choix: ["(0,n)", "(1,1)", "(1,n)", "(0,1)"], bonne: 1, explication: "Toute commande a un client, et un seul." },
    ],
  },

  3: {
    titre: "Du MCD au modèle relationnel",
    description: "Passage du MCD aux tables : clés primaires et étrangères, règles de passage des associations, intégrité référentielle, 1FN, 2FN, 3FN, exercices corrigés.",
    resume: md`
## L'essentiel — Du MCD au modèle relationnel

- Relation = table ; attribut = colonne ; tuple = ligne ; domaine = valeurs permises.
- **Clé primaire** : identifie chaque ligne, unique et jamais vide.
- **Clé étrangère** (#) : référence la clé primaire d'une autre table.
- Règle 1 : chaque **entité** devient une table, identifiant = clé primaire.
- Règle 2 : association **(x,1)–(x,n)** : clé étrangère du côté (x,1), pas de table.
- Règle 3 : association **(x,n)–(x,n)** : nouvelle table, clé composée des identifiants, propriétés portées.
- Ternaire : table à clé composée ; réflexive CIF : clé étrangère vers la même table.
- Intégrités : **d'entité** (clé unique non vide), **référentielle** (la clé étrangère existe), **de domaine** (valeurs permises).
- **1FN** : valeurs atomiques ; **2FN** : dépendance de toute la clé ; **3FN** : pas de dépendance transitive.
- Normaliser supprime la redondance et les anomalies de mise à jour.
`,
    exercices: md`
### Exercice 2 — Traduire un MCD scolaire

MCD : ETUDIANT (NumEtu, Nom, Prenom) (0,n) — INSCRIRE [Annee] — (1,n) MODULE (CodeMod, Intitule, Coef) ; MODULE (1,1) — RATTACHER — (1,n) DEPARTEMENT (CodeDep, NomDep) ; ETUDIANT (0,n) — PASSER [Note] — (0,n) MODULE.

Écrivez le schéma relationnel.

<details><summary>Voir le corrigé</summary>

- ETUDIANT (**NumEtu**, Nom, Prenom)
- DEPARTEMENT (**CodeDep**, NomDep)
- MODULE (**CodeMod**, Intitule, Coef, CodeDep#)
- INSCRIRE (**NumEtu#**, **CodeMod#**, Annee)
- PASSER (**NumEtu#**, **CodeMod#**, Note)

RATTACHER est une CIF (clé étrangère CodeDep# dans MODULE) ; INSCRIRE et PASSER sont maillées (deux tables à clé composée). Si un étudiant peut passer le même module plusieurs années, la clé de PASSER doit inclure l'année : (**NumEtu#**, **CodeMod#**, **Annee**).

</details>

### Exercice 3 — Normaliser un relevé de stock

Un magasinier tient la table STOCK (RefArt, Designation, CodeDepot, VilleDepot, Quantite, CodeFournisseur, NomFournisseur), avec pour clé (RefArt, CodeDepot). Chaque article a un seul fournisseur ; chaque dépôt est dans une seule ville.

1. Écrivez les dépendances fonctionnelles.
2. La table est-elle en 2FN ? en 3FN ? Décomposez-la.

<details><summary>Voir le corrigé</summary>

**1)** $(RefArt, CodeDepot) \rightarrow Quantite$ ; $RefArt \rightarrow Designation, CodeFournisseur$ ; $CodeFournisseur \rightarrow NomFournisseur$ ; $CodeDepot \rightarrow VilleDepot$.

**2)** Pas en **2FN** : Designation, CodeFournisseur et NomFournisseur dépendent de RefArt seul, VilleDepot de CodeDepot seul (parties de la clé). Décomposition en 2FN : STOCK (**RefArt**, **CodeDepot**, Quantite), ARTICLE (**RefArt**, Designation, CodeFournisseur, NomFournisseur), DEPOT (**CodeDepot**, VilleDepot). ARTICLE n'est pas en **3FN** ($RefArt \rightarrow CodeFournisseur \rightarrow NomFournisseur$) : on extrait FOURNISSEUR (**CodeFournisseur**, NomFournisseur) et ARTICLE devient (**RefArt**, Designation, CodeFournisseur#).

</details>

### Exercice 4 — Les tables de la clinique

Voici le MCD d'une clinique de Kénitra : PATIENT (0,n) — CONCERNER — (1,1) CONSULTATION ; MEDECIN (0,n) — ASSURER — (1,1) CONSULTATION ; CONSULTATION (0,n) — PRESCRIRE [Posologie] — (0,n) MEDICAMENT. Les propriétés sont : CodePat, NomPat, Tel ; Matricule, NomMed, Specialite ; NumCons, DateCons, Motif ; RefMedic, NomMedic.
1. Donnez le modèle relationnel, avec les clés.
2. Justifiez la clé de la table issue de PRESCRIRE.

<details><summary>Voir le corrigé</summary>

**1)** Clés primaires en gras, clés étrangères suivies de # :
- PATIENT (**CodePat**, NomPat, Tel)
- MEDECIN (**Matricule**, NomMed, Specialite)
- MEDICAMENT (**RefMedic**, NomMedic)
- CONSULTATION (**NumCons**, DateCons, Motif, CodePat#, Matricule#)
- PRESCRIRE (**NumCons#**, **RefMedic#**, Posologie)

**2)** L'association PRESCRIRE est de type plusieurs à plusieurs. Elle devient une table dont la clé réunit les deux identifiants : un même médicament n'apparaît qu'une fois par consultation, et la posologie dépend de ce couple.

</details>

### Exercice 5 — Accepté ou refusé ?

On utilise la base Atlas Distribution du début du cours. Le prix d'un produit doit être positif. Dites si le SGBD accepte chaque opération. Si non, nommez la contrainte violée.
1. Ajouter la commande 107 du client C09.
2. Ajouter dans LIGNE_CDE la ligne (101, P1, 5).
3. Ajouter le produit P6 au prix de −10 DH.
4. Supprimer le client C05.
5. Supprimer le client C01.

<details><summary>Voir le corrigé</summary>

**1)** **Refusé** : le client C09 n'existe pas (intégrité référentielle).

**2)** **Refusé** : la clé (101, P1) existe déjà (intégrité d'entité).

**3)** **Refusé** : le prix n'appartient pas au domaine autorisé (intégrité de domaine).

**4)** **Accepté** : C05 n'a passé aucune commande, donc aucune ligne ne le référence.

**5)** **Refusé** : les commandes 101 et 103 référencent C01 (intégrité référentielle).

</details>

### Exercice 6 — Normaliser les notes d'une faculté

Une faculté de Tétouan conserve ses résultats dans une seule table : RESULTAT (**NumEtu**, **CodeMod**, NomEtu, NomMod, CodeProf, NomProf, Note). Chaque module est enseigné par un seul professeur.
1. Écrivez les dépendances fonctionnelles.
2. En quelle forme normale est cette table ?
3. Décomposez-la jusqu'à la troisième forme normale.

<details><summary>Voir le corrigé</summary>

**1)** $NumEtu \rightarrow NomEtu$ ; $CodeMod \rightarrow NomMod, CodeProf$ ; $CodeProf \rightarrow NomProf$ ; $(NumEtu, CodeMod) \rightarrow Note$.

**2)** Les attributs sont atomiques : la table est en **1FN**. Elle n'est pas en 2FN, car NomEtu ne dépend que de NumEtu, une partie de la clé.

**3)** *Deuxième forme normale* : on sépare ce qui dépend d'une partie de la clé, soit ETUDIANT (**NumEtu**, NomEtu), MODULE (**CodeMod**, NomMod, CodeProf, NomProf) et RESULTAT (**NumEtu#**, **CodeMod#**, Note).

*Troisième forme normale* : dans MODULE, NomProf dépend de CodeProf, qui n'est pas la clé. On obtient finalement :
- ETUDIANT (**NumEtu**, NomEtu)
- PROFESSEUR (**CodeProf**, NomProf)
- MODULE (**CodeMod**, NomMod, CodeProf#)
- RESULTAT (**NumEtu#**, **CodeMod#**, Note)

</details>
`,
    qcm: [
      { q: "Dans le modèle relationnel, une ligne d'une table s'appelle :", choix: ["Un attribut", "Une clé", "Un domaine", "Un tuple"], bonne: 3, explication: "Tuple ou enregistrement." },
      { q: "Une clé primaire :", choix: ["Identifie chaque ligne de façon unique", "Peut se répéter", "Peut être vide", "Est toujours numérique"], bonne: 0, explication: "Unique et non vide." },
      { q: "Une association (1,1)–(0,n) se traduit par :", choix: ["Une nouvelle table", "Une clé étrangère du côté (1,1)", "Une clé étrangère du côté (0,n)", "Rien"], bonne: 1, explication: "La commande connaît son client." },
      { q: "Une association maillée (0,n)–(1,n) se traduit par :", choix: ["Une clé étrangère", "Un attribut calculé", "Une suppression", "Une table à clé composée"], bonne: 3, explication: "Exemple : LIGNE_CDE." },
      { q: "L'intégrité référentielle interdit :", choix: ["Les dates", "Deux colonnes de même type", "Une clé étrangère qui ne correspond à aucune clé primaire", "Les tables vides"], bonne: 2, explication: "La valeur référencée doit exister." },
      { q: "Une table dont une colonne contient plusieurs valeurs viole :", choix: ["La 2FN", "La 1FN", "La 3FN", "L'intégrité de domaine seulement"], bonne: 1, explication: "Attributs atomiques exigés." },
      { q: "Un attribut non clé qui dépend d'une partie de la clé composée viole :", choix: ["La 1FN", "La 3FN", "La 2FN", "Aucune forme"], bonne: 2, explication: "Dépendance partielle." },
      { q: "NumCde → NumCli → NomCli dans une même table viole :", choix: ["La 3FN", "La 2FN", "La 1FN", "L'intégrité d'entité"], bonne: 0, explication: "Dépendance transitive." },
      { q: "Le modèle relationnel a été proposé par :", choix: ["Herbert Simon", "Henri Fayol", "Igor Ansoff", "Edgar F. Codd"], bonne: 3, explication: "En 1970." },
      { q: "Le principal bénéfice de la normalisation est :", choix: ["D'ajouter des colonnes", "De supprimer la redondance et les anomalies de mise à jour", "D'accélérer l'impression", "De crypter les données"], bonne: 1, explication: "Une donnée n'est enregistrée qu'une fois." },
      { q: "Une clé étrangère :", choix: ["Est toujours unique dans sa table", "Référence la clé primaire d'une table", "Est toujours un nombre", "Remplace la clé primaire"], bonne: 1, explication: "Elle matérialise le lien entre deux tables et peut se répéter." },
      { q: "Le type d'une association (0,n)–(0,n) portant une date devient :", choix: ["Une table avec les deux clés et la date", "Une colonne dans une des tables", "Deux tables sans lien", "Une contrainte CHECK"], bonne: 0, explication: "Une association de plusieurs à plusieurs donne toujours une table." },
    ],
  },

  4: {
    titre: "SQL : interroger une base de données",
    description: "Requêtes SQL SELECT, WHERE, ORDER BY, DISTINCT, BETWEEN, IN, LIKE, IS NULL, colonnes calculées et jointures sur plusieurs tables, avec exercices corrigés.",
    resume: md`
## L'essentiel — SQL : interroger une base

- Structure : SELECT colonnes FROM tables WHERE conditions ORDER BY colonnes ; (SELECT et FROM obligatoires).
- **Projection** : choisir les colonnes ; DISTINCT supprime les doublons ; SELECT * affiche tout.
- **Restriction** : WHERE avec =, <>, <, >, <=, >=, combinés par AND, OR, NOT (AND avant OR).
- BETWEEN a AND b (bornes comprises), IN (liste), LIKE avec % (plusieurs caractères) et _ (un caractère), IS NULL.
- Textes et dates entre apostrophes ; nombres sans apostrophes ; point décimal (1.2).
- **ORDER BY** col ASC ou DESC, sur une ou plusieurs colonnes.
- Colonne calculée nommée par **AS** : PrixUnit * 1.2 AS PrixTTC.
- **Jointure** : égaler clé étrangère et clé primaire ; n tables, n − 1 conditions de jointure.
- Écriture classique FROM A, B WHERE A.cle = B.cle, ou A INNER JOIN B ON A.cle = B.cle.
- Préfixer les colonnes ambiguës, utiliser des alias ; une jointure oubliée donne un produit cartésien.
`,
    exercices: md`
### Exercice 2 — Requêtes sur la base Atlas Distribution

Écrivez les requêtes qui affichent :
1. la désignation et le stock des produits dont le stock est nul ;
2. les clients de catégorie « Détaillant » ou « GMS » hors de Casablanca ;
3. le numéro, la date et la quantité des commandes contenant de l'eau de Javel (P1), triées par quantité décroissante.

<details><summary>Voir le corrigé</summary>

**1)**
~~~sql
SELECT Designation, QteStock
FROM PRODUIT
WHERE QteStock = 0;
~~~
Résultat : Désinfectant 1 L, 0.

**2)**
~~~sql
SELECT NomCli, VilleCli
FROM CLIENT
WHERE Categorie IN ('Détaillant', 'GMS')
  AND VilleCli <> 'Casablanca';
~~~
Résultat : Droguerie Nour (Rabat), Épicerie Baraka (Tanger).

**3)**
~~~sql
SELECT CO.NumCde, CO.DateCde, L.Qte
FROM COMMANDE CO, LIGNE_CDE L
WHERE CO.NumCde = L.NumCde
  AND L.RefProd = 'P1'
ORDER BY L.Qte DESC;
~~~
Résultat : 101 (40), 103 (25), 106 (10).

</details>

### Exercice 3 — Trouver les erreurs

Corrigez la requête suivante, censée afficher le nom des clients de Rabat qui ont passé une commande en février 2026 :

~~~sql
SELECT NomCli, NumCde
FROM CLIENT, COMMANDE
WHERE VilleCli = Rabat
  AND DateCde BETWEEN '2026-02-01' AND '2026-02-28';
~~~

<details><summary>Voir le corrigé</summary>

Deux erreurs : la **condition de jointure** manque (produit cartésien) et **Rabat** doit être entre apostrophes. Version correcte :

~~~sql
SELECT C.NomCli, CO.NumCde
FROM CLIENT C, COMMANDE CO
WHERE C.NumCli = CO.NumCli
  AND C.VilleCli = 'Rabat'
  AND CO.DateCde BETWEEN '2026-02-01' AND '2026-02-28';
~~~
Résultat : Droguerie Nour, commande 105.

</details>

### Exercice 4 — Motif, date et calcul

Sur la base Atlas Distribution, écrivez les requêtes qui affichent :
1. la désignation, le prix et le stock des produits vendus par litre, dont la désignation se termine par « 1 L », du moins cher au plus cher ;
2. le numéro et la date des commandes passées depuis le 1er février 2026 par d'autres clients que C01, de la plus récente à la plus ancienne ;
3. la valeur du stock de chaque produit disponible, dans une colonne nommée ValeurStock, par valeur décroissante.

<details><summary>Voir le corrigé</summary>

**1)**
~~~sql
SELECT Designation, PrixUnit, QteStock
FROM PRODUIT
WHERE Designation LIKE '%1 L'
ORDER BY PrixUnit;
~~~
Résultat : Savon liquide 1 L (28 ; 520), Désinfectant 1 L (38 ; 0).

**2)**
~~~sql
SELECT NumCde, DateCde
FROM COMMANDE
WHERE DateCde >= '2026-02-01'
  AND NumCli <> 'C01'
ORDER BY DateCde DESC;
~~~
Résultat : 106, 105, 104.

**3)**
~~~sql
SELECT Designation, PrixUnit * QteStock AS ValeurStock
FROM PRODUIT
WHERE QteStock > 0
ORDER BY ValeurStock DESC;
~~~
Résultat : Savon liquide 14 560 ; Eau de Javel 13 500 ; Détergent sols 9 000 ; Gants nitrile 6 000 DH.

</details>

### Exercice 5 — Traverser quatre tables

1. Affichez le détail des achats de l'Hôtel Atlas Palace : numéro de commande, désignation, quantité et montant de la ligne.
2. Affichez, avec INNER JOIN, le nom des clients qui ont acheté au moins un produit à 60 DH ou plus.

<details><summary>Voir le corrigé</summary>

**1)**
~~~sql
SELECT CO.NumCde, P.Designation, L.Qte, L.Qte * P.PrixUnit AS Montant
FROM CLIENT C, COMMANDE CO, LIGNE_CDE L, PRODUIT P
WHERE C.NumCli = CO.NumCli
  AND CO.NumCde = L.NumCde
  AND L.RefProd = P.RefProd
  AND C.NomCli = 'Hôtel Atlas Palace'
ORDER BY CO.NumCde, Montant DESC;
~~~

| NumCde | Designation | Qte | Montant |
|---|---|---:|---:|
| 102 | Détergent sols 5 L | 20 | 1200 |
| 102 | Savon liquide 1 L | 30 | 840 |
| 106 | Détergent sols 5 L | 12 | 720 |
| 106 | Eau de Javel 5 L | 10 | 450 |

**2)**
~~~sql
SELECT DISTINCT C.NomCli
FROM CLIENT C
INNER JOIN COMMANDE CO ON C.NumCli = CO.NumCli
INNER JOIN LIGNE_CDE L ON CO.NumCde = L.NumCde
INNER JOIN PRODUIT P ON L.RefProd = P.RefProd
WHERE P.PrixUnit >= 60
ORDER BY C.NomCli;
~~~
Résultat : Clinique Al Farabi, Hôtel Atlas Palace, Supermarché Al Amal.

</details>

### Exercice 6 — Le piège des parenthèses

Un stagiaire de Rabat veut les produits dont le prix est inférieur à 40 DH ou supérieur à 70 DH, et dont le stock dépasse 100. Il écrit :

~~~sql
SELECT Designation
FROM PRODUIT
WHERE PrixUnit < 40 OR PrixUnit > 70 AND QteStock > 100;
~~~

1. Que renvoie cette requête ? Pourquoi est-ce faux ?
2. Corrigez-la et donnez le bon résultat.

<details><summary>Voir le corrigé</summary>

**1)** Elle renvoie Savon liquide 1 L et **Désinfectant 1 L**, dont le stock est nul. AND est évalué avant OR : le SGBD lit « prix inférieur à 40, **ou bien** (prix supérieur à 70 et stock supérieur à 100) ». La condition de stock ne s'applique pas aux produits bon marché.

**2)**
~~~sql
SELECT Designation
FROM PRODUIT
WHERE (PrixUnit < 40 OR PrixUnit > 70)
  AND QteStock > 100;
~~~
Résultat : **Savon liquide 1 L** seulement. Les gants coûtent 75 DH, mais il n'en reste que 80 boîtes.

</details>
`,
    qcm: [
      { q: "Quelles clauses sont obligatoires dans une requête d'interrogation ?", choix: ["SELECT et WHERE", "WHERE et ORDER BY", "FROM et ORDER BY", "SELECT et FROM"], bonne: 3, explication: "WHERE et ORDER BY sont facultatives." },
      { q: "Le mot-clé DISTINCT sert à :", choix: ["Trier", "Joindre deux tables", "Supprimer les doublons du résultat", "Compter les lignes"], bonne: 2, explication: "Il s'écrit juste après SELECT." },
      { q: "La condition PrixUnit BETWEEN 30 AND 60 inclut-elle 60 ?", choix: ["Non", "Oui, les bornes sont comprises", "Seulement sous Access", "Seulement pour les dates"], bonne: 1, explication: "BETWEEN inclut les deux bornes." },
      { q: "Dans un motif LIKE, le symbole % remplace :", choix: ["Un seul caractère", "Un chiffre", "Un nombre quelconque de caractères", "Une apostrophe"], bonne: 2, explication: "Le tiret bas remplace un seul caractère." },
      { q: "Pour tester une valeur absente, on écrit :", choix: ["IS NULL", "= NULL", "= 0", "LIKE NULL"], bonne: 0, explication: "Une comparaison avec NULL n'est jamais vraie." },
      { q: "ORDER BY PrixUnit DESC trie :", choix: ["Du plus petit au plus grand prix", "Au hasard", "Par ordre alphabétique", "Du plus grand au plus petit prix"], bonne: 3, explication: "DESC signifie décroissant." },
      { q: "Pour joindre 4 tables, il faut au minimum :", choix: ["1 condition de jointure", "3 conditions", "2 conditions", "4 conditions"], bonne: 1, explication: "n − 1 conditions pour n tables." },
      { q: "Une requête sur deux tables sans condition de jointure donne :", choix: ["Un produit cartésien", "Une erreur", "Une table vide", "Le bon résultat"], bonne: 0, explication: "Toutes les combinaisons de lignes." },
      { q: "Le mot-clé AS sert à :", choix: ["Créer une table", "Supprimer une colonne", "Nommer une colonne ou une table dans la requête", "Trier"], bonne: 2, explication: "Alias." },
      { q: "Dans WHERE A AND B OR C, le SGBD évalue :", choix: ["A AND (B OR C)", "Une erreur", "A OR B OR C", "(A AND B) OR C"], bonne: 3, explication: "AND est prioritaire sur OR." },
      { q: "NomCli LIKE '_a%' retient les noms :", choix: ["Qui commencent par a", "Qui finissent par a", "Dont la deuxième lettre est a", "Qui contiennent un tiret"], bonne: 2, explication: "Le tiret bas remplace exactement un caractère." },
      { q: "VilleCli IN ('Rabat', 'Fès') équivaut à :", choix: ["VilleCli = 'Rabat' OR VilleCli = 'Fès'", "VilleCli = 'Rabat' AND VilleCli = 'Fès'", "VilleCli <> 'Rabat'", "VilleCli LIKE 'Rabat'"], bonne: 0, explication: "Une ville ne peut pas être égale à deux valeurs à la fois : c'est bien un OU." },
    ],
  },

  5: {
    titre: "SQL : calculs, regroupements et sous-requêtes",
    description: "SQL de gestion : COUNT, SUM, AVG, MAX, GROUP BY et HAVING, sous-requêtes IN et NOT IN, jointure externe LEFT JOIN, chiffre d'affaires par client, corrigés.",
    resume: md`
## L'essentiel — Calculs, regroupements, sous-requêtes

- Agrégats : COUNT(*) (lignes), COUNT(col) (valeurs non vides), COUNT(DISTINCT col), SUM, AVG, MIN, MAX.
- Un montant s'agrège : SUM(Qte * PrixUnit), avec la jointure qui amène le prix.
- **GROUP BY** : un résultat par groupe ; toute colonne non agrégée du SELECT est dans le GROUP BY.
- **WHERE** filtre les lignes avant regroupement ; **HAVING** filtre les groupes (conditions sur un agrégat).
- Ordre logique : FROM, WHERE, GROUP BY, HAVING, SELECT, ORDER BY.
- Sous-requête de valeur : WHERE PrixUnit > (SELECT AVG(PrixUnit) FROM PRODUIT) ; jamais d'agrégat directement dans WHERE.
- **IN** (sous-requête) : appartient à la liste ; **NOT IN** : « n'a jamais », « aucun ».
- **LEFT JOIN** : garde toutes les lignes de gauche, NULL sinon ; compter COUNT(col_de_droite).
- Maximum d'un total : sous-requête imbriquée MAX(SUM…), ou tri décroissant et première ligne (LIMIT, TOP).
- Sur la base Atlas : CA total 11 995 DH ; clients sans commande C05 et C06.
`,
    exercices: md`
### Exercice 2 — Statistiques du personnel

Avec la base de la papeterie de Kénitra (SERVICE, SALARIE, ACTION_SOCIALE, chapitre 4), écrivez :
1. l'effectif et le salaire de base moyen de chaque service comptant au moins deux salariés ;
2. les salariés qui n'ont bénéficié d'aucune action sociale ;
3. le montant total des actions sociales de 2026 ;
4. les salariés dont le salaire de base dépasse la moyenne de l'entreprise.

<details><summary>Voir le corrigé</summary>

**1)**
~~~sql
SELECT SV.NomServ, COUNT(*) AS Effectif, AVG(S.SalaireBase) AS SalaireMoyen
FROM SALARIE S, SERVICE SV
WHERE S.CodeServ = SV.CodeServ
GROUP BY SV.NomServ
HAVING COUNT(*) >= 2;
~~~

**2)**
~~~sql
SELECT CodeSal, Nom
FROM SALARIE
WHERE CodeSal NOT IN (SELECT CodeSal FROM ACTION_SOCIALE);
~~~

**3)**
~~~sql
SELECT SUM(Montant) AS Total
FROM ACTION_SOCIALE
WHERE DateAction BETWEEN '2026-01-01' AND '2026-12-31';
~~~

**4)**
~~~sql
SELECT Nom, SalaireBase
FROM SALARIE
WHERE SalaireBase > (SELECT AVG(SalaireBase) FROM SALARIE);
~~~

</details>

### Exercice 3 — Lire le résultat d'une requête

Sans ordinateur, donnez le résultat de cette requête sur la base Atlas Distribution :

~~~sql
SELECT CO.NumCli, COUNT(DISTINCT L.RefProd) AS NbProduits
FROM COMMANDE CO, LIGNE_CDE L
WHERE CO.NumCde = L.NumCde
GROUP BY CO.NumCli;
~~~

<details><summary>Voir le corrigé</summary>

On compte, pour chaque client, les produits **différents** commandés :
- C01 (commandes 101 et 103) : P1, P2, P4, soit **3** (P1 figure dans les deux commandes mais compte une fois) ;
- C02 (105) : P2, soit **1** ;
- C03 (102 et 106) : P2, P3, P1, soit **3** (P3 deux fois, compté une fois) ;
- C04 (104) : P4, P5, soit **2**.
C05 et C06 n'apparaissent pas (aucune commande). Avec COUNT(*), C01 et C03 auraient 4 lignes chacun.

</details>

### Exercice 4 — Palmarès des produits

1. Affichez, pour chaque produit commandé, la quantité totale et le chiffre d'affaires, par chiffre d'affaires décroissant.
2. Ne gardez que les produits dont le chiffre d'affaires dépasse 3 000 DH.

<details><summary>Voir le corrigé</summary>

**1)**
~~~sql
SELECT P.Designation, SUM(L.Qte) AS Quantite,
       SUM(L.Qte * P.PrixUnit) AS CA
FROM PRODUIT P, LIGNE_CDE L
WHERE P.RefProd = L.RefProd
GROUP BY P.RefProd, P.Designation
ORDER BY CA DESC;
~~~

| Designation | Quantite | CA |
|---|---:|---:|
| Eau de Javel 5 L | 75 | 3375 |
| Gants nitrile (boîte de 100) | 40 | 3000 |
| Savon liquide 1 L | 105 | 2940 |
| Détergent sols 5 L | 32 | 1920 |
| Désinfectant 1 L | 20 | 760 |

**2)** On ajoute, entre GROUP BY et ORDER BY :
~~~sql
HAVING SUM(L.Qte * P.PrixUnit) > 3000
~~~
Il ne reste que l'eau de Javel. Les gants, à exactement 3 000 DH, sont exclus par l'inégalité stricte.

</details>

### Exercice 5 — Montants et sous-requêtes

1. Affichez le montant hors taxes de chaque commande.
2. Affichez les produits plus chers que le prix moyen du catalogue.
3. Affichez, avec IN et une sous-requête, le nom des clients qui ont commandé des gants (P4).

<details><summary>Voir le corrigé</summary>

**1)**
~~~sql
SELECT L.NumCde, SUM(L.Qte * P.PrixUnit) AS MontantHT
FROM LIGNE_CDE L, PRODUIT P
WHERE L.RefProd = P.RefProd
GROUP BY L.NumCde;
~~~
Résultat : 101 → 3 480 ; 102 → 2 040 ; 103 → 1 875 ; 104 → 3 010 ; 105 → 420 ; 106 → 1 170 DH.

**2)**
~~~sql
SELECT Designation, PrixUnit
FROM PRODUIT
WHERE PrixUnit > (SELECT AVG(PrixUnit) FROM PRODUIT);
~~~
Le prix moyen est de 49,20 DH. Résultat : Détergent sols (60) et Gants nitrile (75).

**3)**
~~~sql
SELECT NomCli
FROM CLIENT
WHERE NumCli IN (SELECT CO.NumCli
                 FROM COMMANDE CO, LIGNE_CDE L
                 WHERE CO.NumCde = L.NumCde
                   AND L.RefProd = 'P4');
~~~
Résultat : Supermarché Al Amal, Clinique Al Farabi.

</details>

### Exercice 6 — Tableau de bord par ville

1. Affichez, par ville, le nombre de commandes et le chiffre d'affaires, par chiffre d'affaires décroissant.
2. Pourquoi faut-il écrire COUNT(DISTINCT CO.NumCde) ?
3. Quelles villes ont un client, mais aucune commande ? Utilisez une jointure externe.

<details><summary>Voir le corrigé</summary>

**1)**
~~~sql
SELECT C.VilleCli, COUNT(DISTINCT CO.NumCde) AS NbCommandes,
       SUM(L.Qte * P.PrixUnit) AS CA
FROM CLIENT C, COMMANDE CO, LIGNE_CDE L, PRODUIT P
WHERE C.NumCli = CO.NumCli
  AND CO.NumCde = L.NumCde
  AND L.RefProd = P.RefProd
GROUP BY C.VilleCli
ORDER BY CA DESC;
~~~

| VilleCli | NbCommandes | CA |
|---|---:|---:|
| Casablanca | 3 | 8365 |
| Marrakech | 2 | 3210 |
| Rabat | 1 | 420 |

**2)** La jointure avec LIGNE_CDE répète le numéro de la commande à chaque ligne. Sans DISTINCT, on compterait les **lignes** : 6 pour Casablanca au lieu de 3.

**3)**
~~~sql
SELECT C.VilleCli
FROM CLIENT C
LEFT JOIN COMMANDE CO ON C.NumCli = CO.NumCli
GROUP BY C.VilleCli
HAVING COUNT(CO.NumCde) = 0;
~~~
Résultat : Fès et Tanger. COUNT(CO.NumCde) ignore les valeurs absentes, contrairement à COUNT appliqué à l'étoile.

</details>
`,
    qcm: [
      { q: "COUNT avec une étoile en argument compte :", choix: ["Les valeurs non vides d'une colonne", "Les valeurs différentes", "Les lignes", "Les colonnes"], bonne: 2, explication: "Toutes les lignes, vides ou non." },
      { q: "Une condition sur un agrégat, comme SUM(Qte) > 100, se place dans :", choix: ["HAVING", "WHERE", "FROM", "ORDER BY"], bonne: 0, explication: "HAVING filtre les groupes après calcul." },
      { q: "Dans une requête avec GROUP BY VilleCli, on peut afficher :", choix: ["Uniquement des comptages", "NomCli sans agrégat", "Toutes les colonnes", "VilleCli et des agrégats"], bonne: 3, explication: "Les colonnes non agrégées doivent être dans le GROUP BY." },
      { q: "WHERE s'applique :", choix: ["Après le regroupement", "Avant le regroupement, aux lignes", "Uniquement aux agrégats", "Après le tri"], bonne: 1, explication: "Ordre FROM, WHERE, GROUP BY, HAVING." },
      { q: "Pour trouver les clients sans commande, on utilise :", choix: ["NOT IN avec une sous-requête", "Une jointure interne", "ORDER BY", "DISTINCT"], bonne: 0, explication: "Ou une jointure externe." },
      { q: "WHERE PrixUnit > AVG(PrixUnit) est :", choix: ["Correct", "Correct seulement sous Access", "Incorrect : il faut une sous-requête", "Équivalent à HAVING"], bonne: 2, explication: "Pas d'agrégat directement dans WHERE." },
      { q: "LEFT JOIN garde :", choix: ["Seulement les lignes avec correspondance", "Aucune ligne", "Toutes les lignes de droite", "Toutes les lignes de la table de gauche"], bonne: 3, explication: "Jointure externe gauche." },
      { q: "COUNT(DISTINCT RefProd) pour un client qui a commandé trois fois le même produit vaut :", choix: ["1", "0", "3", "Une erreur"], bonne: 0, explication: "Valeurs différentes." },
      { q: "Une sous-requête qui renvoie plusieurs valeurs s'utilise avec :", choix: ["=", "IN", "LIKE", "BETWEEN"], bonne: 1, explication: "= exige une seule valeur." },
      { q: "Le chiffre d'affaires par client s'obtient avec :", choix: ["DISTINCT NumCli", "Le nombre de lignes de COMMANDE", "MAX(PrixUnit)", "La somme des quantités multipliées par les prix, groupée par client"], bonne: 3, explication: "Somme des montants par groupe." },
      { q: "AVG(Note) sur les valeurs 10, 14 et NULL renvoie :", choix: ["8", "12", "NULL", "24"], bonne: 1, explication: "Les fonctions d'agrégat ignorent les valeurs absentes : (10 + 14)/2." },
      { q: "La date de la dernière commande s'obtient avec :", choix: ["MAX(DateCde)", "LAST DateCde", "COUNT(DateCde)", "ORDER BY DateCde"], bonne: 0, explication: "MAX fonctionne aussi sur les dates." },
    ],
  },

  6: {
    titre: "SQL : créer et mettre à jour une base",
    description: "SQL de mise à jour : CREATE TABLE et contraintes, INSERT INTO, UPDATE, DELETE, ALTER, DROP, vues, GRANT et transactions, exemples de gestion et corrigés.",
    resume: md`
## L'essentiel — Créer et mettre à jour une base

- **CREATE TABLE** : colonnes typées (INTEGER, DECIMAL(p,d), VARCHAR(n), DATE) et contraintes.
- Contraintes : PRIMARY KEY, FOREIGN KEY … REFERENCES, NOT NULL, UNIQUE, CHECK, DEFAULT.
- Créer d'abord les tables référencées, puis celles qui les référencent.
- **INSERT INTO** table (colonnes) VALUES (valeurs) ; liste des colonnes obligatoire si l'on n'en donne qu'une partie.
- **UPDATE** table SET col = expression WHERE condition ; l'expression peut utiliser l'ancienne valeur (QteStock - 50).
- **DELETE FROM** table WHERE condition ; sans WHERE, UPDATE et DELETE touchent toutes les lignes.
- Supprimer les lignes « filles » avant la ligne « mère » (intégrité référentielle), sauf ON DELETE CASCADE.
- **ALTER TABLE** ADD / DROP COLUMN ; **DROP TABLE** supprime la table ; DELETE ne la vide que de ses lignes.
- **Vue** : requête nommée, recalculée à chaque appel ; simplifie et protège.
- **GRANT / REVOKE** : droits par utilisateur ; **COMMIT / ROLLBACK** : valider ou annuler une transaction.
`,
    exercices: md`
### Exercice 2 — Le pèlerinage tiré au sort (inspiré du CNAEM ECT 2019)

Dans la base SALARIES (**CodeSal**, Nom, Prenom, NbreEnfant, Anciennete) et ACTION_SOCIALE (**CodeAct**, Nom_Action, Montant, DateAction, CodeSal#), deux salariés de codes Pap207 et Cart08 ont été tirés au sort pour un pèlerinage financé à hauteur de 50 000 DH chacun, à partir du 1er août 2026.

1. Écrivez les ordres d'insertion de ces deux actions (codes A2026-1 et A2026-2).
2. Le montant est finalement porté à 55 000 DH pour les actions de 2026. Écrivez la requête.
3. L'action A2026-2 est annulée. Écrivez la requête de suppression.

<details><summary>Voir le corrigé</summary>

**1)**
~~~sql
INSERT INTO ACTION_SOCIALE (CodeAct, Nom_Action, Montant, DateAction, CodeSal)
VALUES ('A2026-1', 'Pèlerinage', 50000, '2026-08-01', 'Pap207');
INSERT INTO ACTION_SOCIALE (CodeAct, Nom_Action, Montant, DateAction, CodeSal)
VALUES ('A2026-2', 'Pèlerinage', 50000, '2026-08-01', 'Cart08');
~~~
Les codes Pap207 et Cart08 doivent exister dans SALARIES (intégrité référentielle).

**2)**
~~~sql
UPDATE ACTION_SOCIALE
SET Montant = 55000
WHERE Nom_Action = 'Pèlerinage'
  AND DateAction BETWEEN '2026-01-01' AND '2026-12-31';
~~~

**3)**
~~~sql
DELETE FROM ACTION_SOCIALE WHERE CodeAct = 'A2026-2';
~~~

</details>

### Exercice 3 — Créer la table des salariés

Écrivez l'ordre CREATE TABLE de SALARIES, avec : un code de 6 caractères au plus, clé primaire ; un nom obligatoire ; un nombre d'enfants entier, positif ou nul, valant 0 par défaut ; une ancienneté entière positive ou nulle. Ajoutez ensuite une colonne Ville.

<details><summary>Voir le corrigé</summary>

~~~sql
CREATE TABLE SALARIES (
  CodeSal     VARCHAR(6)  PRIMARY KEY,
  Nom         VARCHAR(40) NOT NULL,
  Prenom      VARCHAR(40),
  NbreEnfant  INTEGER     DEFAULT 0 CHECK (NbreEnfant >= 0),
  Anciennete  INTEGER     CHECK (Anciennete >= 0)
);

ALTER TABLE SALARIES ADD Ville VARCHAR(30);
~~~

</details>

### Exercice 4 — Mettre à jour le catalogue

Chez Atlas Distribution, à Casablanca, écrivez les requêtes suivantes :
1. augmenter de 5 % le prix des produits à moins de 40 DH ;
2. enregistrer la réception de 200 unités du produit P5 ;
3. donner les nouvelles valeurs des produits P2 et P5.

<details><summary>Voir le corrigé</summary>

**1)**
~~~sql
UPDATE PRODUIT
SET PrixUnit = PrixUnit * 1.05
WHERE PrixUnit < 40;
~~~

**2)**
~~~sql
UPDATE PRODUIT
SET QteStock = QteStock + 200
WHERE RefProd = 'P5';
~~~

**3)** P2 passe de 28 à **29,40 DH**, avec un stock inchangé de 520. P5 passe de 38 à **39,90 DH** et son stock de 0 à **200**. Les autres produits ne changent pas. Notez le point décimal dans 1.05 : en SQL, la virgule sépare les éléments d'une liste.

</details>

### Exercice 5 — Créer la table des livraisons

Atlas Distribution veut suivre ses livraisons : un numéro entier (clé primaire), une date obligatoire, un état qui vaut « prévue », « effectuée » ou « annulée » (« prévue » par défaut), et la commande livrée.
1. Écrivez l'ordre CREATE TABLE.
2. Dans quel ordre faut-il créer COMMANDE et LIVRAISON ?
3. Ajoutez une colonne pour le nom du chauffeur.

<details><summary>Voir le corrigé</summary>

**1)**
~~~sql
CREATE TABLE LIVRAISON (
  NumLiv   INTEGER PRIMARY KEY,
  DateLiv  DATE NOT NULL,
  Etat     VARCHAR(10) DEFAULT 'prévue'
           CHECK (Etat IN ('prévue', 'effectuée', 'annulée')),
  NumCde   INTEGER NOT NULL,
  FOREIGN KEY (NumCde) REFERENCES COMMANDE(NumCde)
);
~~~

**2)** **COMMANDE d'abord** : une clé étrangère ne peut référencer qu'une table existante. Pour supprimer les tables, on suit l'ordre inverse.

**3)**
~~~sql
ALTER TABLE LIVRAISON ADD Chauffeur VARCHAR(40);
~~~

</details>

### Exercice 6 — Enregistrer, puis annuler une commande

Le 12 mars 2026, l'Épicerie Baraka de Tanger (C06) commande 24 savons liquides (P2) et 6 détergents (P3). C'est la commande 107.
1. Enregistrez la commande dans le bon ordre.
2. Mettez à jour les stocks.
3. Le client annule tout. Écrivez les suppressions dans le bon ordre.
4. Pourquoi réunir les requêtes 1 et 2 dans une même transaction ?

<details><summary>Voir le corrigé</summary>

**1)** La commande d'abord, ses lignes ensuite :
~~~sql
INSERT INTO COMMANDE (NumCde, DateCde, NumCli)
VALUES (107, '2026-03-12', 'C06');
INSERT INTO LIGNE_CDE (NumCde, RefProd, Qte) VALUES (107, 'P2', 24);
INSERT INTO LIGNE_CDE (NumCde, RefProd, Qte) VALUES (107, 'P3', 6);
~~~

**2)**
~~~sql
UPDATE PRODUIT SET QteStock = QteStock - 24 WHERE RefProd = 'P2';
UPDATE PRODUIT SET QteStock = QteStock - 6 WHERE RefProd = 'P3';
~~~

**3)** Les lignes d'abord, la commande ensuite :
~~~sql
DELETE FROM LIGNE_CDE WHERE NumCde = 107;
DELETE FROM COMMANDE WHERE NumCde = 107;
~~~
Il faut aussi remettre 24 et 6 unités en stock.

**4)** Si une panne survient au milieu, une partie seulement des modifications serait enregistrée : une commande sans lignes, ou des stocks faux. Une **transaction** garantit que tout est validé (COMMIT) ou que tout est annulé (ROLLBACK).

</details>
`,
    qcm: [
      { q: "Pour ajouter une ligne dans une table, on utilise :", choix: ["UPDATE", "INSERT INTO", "ALTER TABLE", "CREATE"], bonne: 1, explication: "INSERT INTO … VALUES." },
      { q: "UPDATE PRODUIT SET PrixUnit = PrixUnit + 5 sans WHERE :", choix: ["Modifie toutes les lignes", "Ne fait rien", "Modifie la première ligne", "Provoque une erreur"], bonne: 0, explication: "La condition limite les lignes touchées." },
      { q: "DELETE FROM CLIENT sans WHERE :", choix: ["Supprime la table", "Supprime une colonne", "Vide la table de toutes ses lignes", "Est interdit"], bonne: 2, explication: "La structure reste." },
      { q: "DROP TABLE CLIENT :", choix: ["Crée une copie", "Vide seulement les lignes", "Supprime une colonne", "Supprime la table et ses données"], bonne: 3, explication: "La table disparaît." },
      { q: "La contrainte CHECK (PrixUnit > 0) relève de l'intégrité :", choix: ["De domaine", "Référentielle", "D'entité", "Transactionnelle"], bonne: 0, explication: "Valeurs permises." },
      { q: "On ne peut pas supprimer une commande tant qu'elle a des lignes de commande, à cause :", choix: ["De la clé primaire", "De l'intégrité référentielle", "Du type DATE", "D'une vue"], bonne: 1, explication: "Les lignes filles la référencent." },
      { q: "Une vue est :", choix: ["Une copie physique d'une table", "Un utilisateur", "Un index", "Une requête enregistrée sous un nom"], bonne: 3, explication: "Recalculée à chaque appel." },
      { q: "GRANT SELECT ON V_CA_CLIENT TO commercial sert à :", choix: ["Supprimer la vue", "Modifier la vue", "Donner le droit de lire la vue", "Créer un utilisateur"], bonne: 2, explication: "Gestion des droits." },
      { q: "Pour ajouter une colonne à une table existante, on écrit :", choix: ["INSERT COLUMN", "ALTER TABLE … ADD", "UPDATE TABLE", "CREATE COLUMN"], bonne: 1, explication: "Langage de définition." },
      { q: "ROLLBACK permet :", choix: ["De valider une transaction", "De trier", "D'annuler les modifications d'une transaction", "De créer une vue"], bonne: 2, explication: "COMMIT valide, ROLLBACK annule." },
      { q: "La contrainte NOT NULL impose que la colonne :", choix: ["Soit unique", "Soit différente de zéro", "Soit une clé", "Contienne toujours une valeur"], bonne: 3, explication: "Zéro est une valeur : NULL signifie « absence de valeur »." },
      { q: "Pour enregistrer une commande et ses lignes, on insère d'abord :", choix: ["Les lignes", "La commande", "Peu importe", "Le stock"], bonne: 1, explication: "Les lignes contiennent une clé étrangère vers la commande, qui doit déjà exister." },
    ],
  },

  7: {
    titre: "Le tableur au service de la gestion",
    description: "Tableur de gestion : références et noms, SI, ET, OU, NB.SI, SOMME.SI.ENS, RECHERCHEV, VPM, VAN, TRI, valeur cible et tableau croisé, exercices corrigés.",
    resume: md`
## L'essentiel — Le tableur au service de la gestion

- Une formule commence par = ; séparateur d'arguments : point-virgule (version française).
- Référence **relative** (se décale à la recopie) ; **absolue** (fixée avec la touche F4) ; **mixte** ; mieux : une cellule **nommée** (TauxTVA).
- =SI(condition; si_vrai; si_faux) ; ET et OU combinent des conditions ; SIERREUR masque les erreurs.
- NB, NBVAL, NB.SI(plage; critère) ; SOMME.SI(plage_critère; critère; plage_somme) ; SOMME.SI.ENS(plage_somme; plage1; critère1; …).
- RECHERCHEV(valeur; table; colonne; FAUX) : correspondance exacte ; VRAI : barème par tranches, première colonne triée.
- RECHERCHEX ou INDEX/EQUIV : recherche dans n'importe quelle colonne.
- =VPM(taux; n; -capital) : annuité constante ; mensualité : taux/12 et n × 12. Exemple : 200 000 DH, 6 %, 5 ans → 47 479,28 DH.
- =VAN(taux; flux1…fluxn) − investissement initial (versé aujourd'hui, hors de la fonction) ; =TRI(I0 négatif et flux).
- Valeur cible : une cellule à ajuster pour atteindre un résultat ; solveur : plusieurs cellules, un objectif, des contraintes.
- Tableau croisé dynamique : somme par ville et par mois (équivalent d'un GROUP BY) ; graphiques adaptés au message.
`,
    exercices: md`
### Exercice 2 — Paie simplifiée

Une feuille de paie contient en B le salaire brut de chaque salarié (lignes 2 à 40), en C son ancienneté en années. Une cellule nommée TauxCNSS contient le taux salarial de la cotisation, et une plage nommée PrimeAnc donne le taux de la prime d'ancienneté selon les tranches du Code du travail : 0 % de 0 à moins de 2 ans, 5 % à partir de 2 ans, 10 % à partir de 5 ans, 15 % à partir de 12 ans, 20 % à partir de 20 ans, 25 % à partir de 25 ans.

1. Écrivez en D2 la formule du taux de prime d'ancienneté.
2. Écrivez en E2 la prime d'ancienneté, calculée sur le salaire de base en B2.
3. Écrivez en F2 une formule qui affiche « Revoir » si le brut augmenté de la prime dépasse 30 000 DH, et « OK » sinon.
4. Comptez les salariés qui ont au moins 5 ans d'ancienneté.

<details><summary>Voir le corrigé</summary>

**1)** <code>=RECHERCHEV(C2; PrimeAnc; 2; VRAI)</code>, avec la plage PrimeAnc à deux colonnes : 0 → 0 %, 2 → 5 %, 5 → 10 %, 12 → 15 %, 20 → 20 %, 25 → 25 % (première colonne triée).

**2)** <code>=B2*D2</code>.

**3)** <code>=SI(B2+E2>30000; "Revoir"; "OK")</code>.

**4)** <code>=NB.SI(C2:C40; ">=5")</code>.

Le taux de la cotisation salariale, placé dans la cellule nommée TauxCNSS, servira au calcul du net sans être répété dans chaque formule.

</details>

### Exercice 3 — Choisir un financement

Une PME de Tanger hésite entre deux crédits pour 600 000 DH : A, 6,5 % sur 5 ans par annuités constantes ; B, 6 % sur 6 ans par annuités constantes.

1. Écrivez les formules des deux annuités et calculez-les.
2. Comparez le coût total des intérêts.

<details><summary>Voir le corrigé</summary>

**1)** A : <code>=VPM(6,5%; 5; -600000)</code>, soit **144 380,72 DH** ; B : <code>=VPM(6%; 6; -600000)</code>, soit **122 017,58 DH**.

**2)** Intérêts A : $5 \times 144\,380{,}72 - 600\,000 = 121\,903{,}60$ DH. Intérêts B : $6 \times 122\,017{,}58 - 600\,000 = 132\,105{,}48$ DH. Le crédit B allège l'annuité de plus de 22 000 DH, mais coûte environ 10 200 DH d'intérêts de plus, car le capital reste dû plus longtemps. Le choix dépend de la trésorerie de l'entreprise.

</details>

### Exercice 4 — Un tableau d'amortissement

Une auberge d'Ifrane emprunte 120 000 DH à 6 % sur 4 ans, par annuités constantes (taux d'illustration). Trois cellules sont nommées Capital, Taux et Annuite. Le tableau commence en ligne 2, avec les colonnes : A année, B capital dû au début, C intérêts, D amortissement, E capital dû à la fin.
1. Écrivez la formule de la cellule Annuite.
2. Écrivez les formules des lignes 2 et 3.
3. Complétez les deux premières lignes. Quel contrôle faites-vous en dernière ligne ?

<details><summary>Voir le corrigé</summary>

**1)** <code>=VPM(Taux; 4; -Capital)</code>, soit **34 630,98 DH**.

**2)** Ligne 2 : B2 <code>=Capital</code>, C2 <code>=B2*Taux</code>, D2 <code>=Annuite-C2</code>, E2 <code>=B2-D2</code>. En ligne 3, seule la première formule change : B3 <code>=E2</code>. On recopie ensuite la ligne 3 vers le bas.

**3)**

| Année | Capital début | Intérêts | Amortissement | Capital fin |
|---|---:|---:|---:|---:|
| 1 | 120 000,00 | 7 200,00 | 27 430,98 | 92 569,02 |
| 2 | 92 569,02 | 5 554,14 | 29 076,84 | 63 492,18 |

Le capital dû à la fin de la 4ᵉ année doit être **nul**, à l'arrondi près. La somme des amortissements doit aussi être égale au capital emprunté.

</details>

### Exercice 5 — Interroger un fichier de ventes

Une feuille contient les ventes d'une librairie en ligne de Casablanca, lignes 2 à 500 : A date, B ville, C catégorie, D montant en DH. Les plages sont nommées Villes, Categories et Montants. La table TarifLivraison donne, en première colonne, la ville et, en seconde, le prix de la livraison. Écrivez les formules qui calculent :
1. le montant total des ventes de la catégorie « Scolaire » à Agadir ;
2. le nombre de ventes de 500 DH ou plus ;
3. le montant moyen des ventes à Oujda ;
4. le prix de livraison pour la ville écrite en G1, avec le message « Ville inconnue » si elle ne figure pas dans la table.

<details><summary>Voir le corrigé</summary>

**1)** <code>=SOMME.SI.ENS(Montants; Villes; "Agadir"; Categories; "Scolaire")</code>. La plage à additionner est placée en premier.

**2)** <code>=NB.SI(Montants; ">=500")</code>.

**3)** <code>=MOYENNE.SI(Villes; "Oujda"; Montants)</code>.

**4)** <code>=SIERREUR(RECHERCHEV(G1; TarifLivraison; 2; FAUX); "Ville inconnue")</code>. FAUX impose une correspondance exacte.

</details>

### Exercice 6 — Seuil de rentabilité et valeur cible

Un atelier de poterie de Safi vend un article 150 DH. Le coût variable unitaire est de 90 DH et les charges fixes sont de 84 000 DH par an (chiffres d'illustration). Les cellules sont nommées Prix, CoutVar, Fixes, Quantite et Resultat.
1. Écrivez la formule de Resultat et calculez-la pour 2 000 articles.
2. Calculez le seuil de rentabilité en quantité.
3. Comment l'obtenir avec la valeur cible ?
4. Quel prix donnerait un résultat de 50 000 DH pour 2 000 articles ?

<details><summary>Voir le corrigé</summary>

**1)** <code>=(Prix-CoutVar)*Quantite-Fixes</code>. Pour 2 000 articles : $60 \times 2\,000 - 84\,000 = \mathbf{36\,000}$ DH.

**2)** $\dfrac{84\,000}{150 - 90} = \mathbf{1\,400}$ articles.

**3)** On ouvre la valeur cible et l'on indique : cellule à définir **Resultat**, valeur à atteindre **0**, cellule à modifier **Quantite**. Le tableur affiche 1 400.

**4)** $(Prix - 90) \times 2\,000 - 84\,000 = 50\,000$ donne $Prix = 90 + 67 = \mathbf{157}$ DH. Avec la valeur cible, on modifie cette fois la cellule Prix.

</details>
`,
    qcm: [
      { q: "Quand on recopie =B2+C2 vers le bas, la formule de la ligne 3 devient :", choix: ["=B2+C2", "=B3+C2", "=C2+D2", "=B3+C3"], bonne: 3, explication: "Références relatives." },
      { q: "Pour qu'un taux de TVA reste fixe dans des formules recopiées, le plus lisible est :", choix: ["De nommer la cellule du taux", "De retaper le taux dans chaque formule", "De fusionner les cellules", "De trier la colonne"], bonne: 0, explication: "Une cellule nommée ne bouge pas à la recopie." },
      { q: "=SI(D2>=20000; \"Grand compte\"; \"Standard\") affiche pour D2 = 20 000 :", choix: ["Standard", "Grand compte", "Une erreur", "20 000"], bonne: 1, explication: "La condition >= est vraie." },
      { q: "Pour faire la somme du chiffre d'affaires d'une seule ville, on utilise :", choix: ["NB.SI", "VPM", "RECHERCHEV", "SOMME.SI"], bonne: 3, explication: "Somme sous condition." },
      { q: "Dans SOMME.SI.ENS, la plage à additionner est placée :", choix: ["Au milieu", "En dernier", "En premier", "Elle est facultative"], bonne: 2, explication: "Contrairement à SOMME.SI." },
      { q: "RECHERCHEV avec le dernier argument VRAI exige que la première colonne soit :", choix: ["Vide", "Triée par ordre croissant", "En texte", "Nommée"], bonne: 1, explication: "Mode barème par tranches." },
      { q: "=VPM(6%; 5; -200000) calcule :", choix: ["Les intérêts de la première année", "La VAN", "L'annuité constante d'un emprunt", "Le capital restant dû"], bonne: 2, explication: "Environ 47 479 DH." },
      { q: "Avec la fonction VAN d'Excel, l'investissement initial versé aujourd'hui :", choix: ["S'ajoute en dehors de la fonction", "Se met dans la fonction en premier flux", "Est ignoré", "Se divise par le taux"], bonne: 0, explication: "La fonction actualise dès la première période." },
      { q: "Pour trouver le prix qui annule le résultat, on utilise :", choix: ["NB.SI", "Le tri", "Un graphique", "La valeur cible"], bonne: 3, explication: "Une cellule à ajuster pour un objectif." },
      { q: "Le tableau croisé dynamique est l'équivalent tableur :", choix: ["D'un INSERT", "D'un regroupement GROUP BY avec agrégat", "D'un DELETE", "D'une clé primaire"], bonne: 1, explication: "Totaux par ligne et colonne." },
      { q: "Pour calculer le montant moyen des ventes d'une seule ville, on utilise :", choix: ["MOYENNE", "NB.SI", "MOYENNE.SI", "SOMME.SI"], bonne: 2, explication: "MOYENNE.SI(plage des villes; ville; plage des montants)." },
      { q: "Pour un prêt remboursé chaque mois pendant 3 ans à 6 % l'an, VPM reçoit comme taux et durée :", choix: ["6 % et 3", "6 %/12 et 36", "6 % et 36", "6 %/12 et 3"], bonne: 1, explication: "Le taux et la durée doivent être exprimés dans la même période, le mois." },
    ],
  },

  8: {
    titre: "Algorithmique et programmation en Scilab et Python",
    description: "Algorithmique de gestion en Scilab et Python : tests, boucles pour et tant que, fonctions, vecteurs, tirage au sort, simulation, VAN et TRI en code, corrigés.",
    resume: md`
## L'essentiel — Algorithmique en Scilab et Python

- Algorithme : suite finie d'instructions ; variable = case mémoire nommée ; affectation x = x + 1.
- Tests : if … then … elseif … else … end (Scilab) ; if … elif … else avec deux-points et indentation (Python).
- Comparaisons : == (égal), <> ou ~= en Scilab, != en Python ; et : & ou and ; ou : | ou or.
- Boucle **pour** (nombre de tours connu) : for k = 1:n … end ; for k in range(1, n + 1) (borne supérieure exclue).
- Boucle **tant que** (arrêt sur condition) : while condition … end ; la condition doit finir par devenir fausse.
- Fonction : function r = nom(a, b) … endfunction (Scilab) ; def nom(a, b): … return r (Python).
- Vecteurs : v(1) est le premier élément en Scilab, v[0] en Python ; length(v), len(v), sum, max.
- Initialiser total, compteur et maximum avant la boucle ; tester à la main sur deux ou trois tours.
- Aléatoire : rand() et grand(1, 1, "uin", a, b) en Scilab ; random.random() et random.randint(a, b) en Python.
- Tirage sans doublon : recommencer le second tirage tant qu'il égale le premier ; Monte-Carlo : moyenne de nombreuses simulations.
`,
    exercices: md`
### Exercice 2 — Faire tourner un algorithme à la main

Que contiennent s et n à la fin de ce programme Scilab ?

~~~scilab
s = 0; n = 0;
while s <= 20
  n = n + 1;
  s = s + 2*n;
end
~~~

<details><summary>Voir le corrigé</summary>

| Tour | n | s |
|---|---|---|
| départ | 0 | 0 |
| 1 | 1 | 2 |
| 2 | 2 | 6 |
| 3 | 3 | 12 |
| 4 | 4 | 20 |
| 5 | 5 | 30 |

Après le 4ᵉ tour, s = 20 et la condition s <= 20 est encore vraie : un 5ᵉ tour a lieu. À la fin, **n = 5** et **s = 30**. Le programme cherche le premier n tel que $2 + 4 + \dots + 2n = n(n + 1)$ dépasse 20.

</details>

### Exercice 3 — Prime de fin d'année

Écrivez en Python une fonction prime(ca, objectif) qui renvoie 0 si le chiffre d'affaires est inférieur à l'objectif, 3 % du chiffre d'affaires s'il atteint l'objectif sans le dépasser de plus de 20 %, et 5 % au-delà. Puis écrivez la boucle qui calcule la prime totale d'une équipe dont les chiffres d'affaires sont dans la liste ca = [480000, 610000, 350000] pour un objectif commun de 500 000 DH.

<details><summary>Voir le corrigé</summary>

~~~python
def prime(ca, objectif):
    if ca < objectif:
        return 0
    elif ca <= 1.2 * objectif:
        return 0.03 * ca
    else:
        return 0.05 * ca

ca = [480000, 610000, 350000]
total = 0
for x in ca:
    total = total + prime(x, 500000)
print(total)
~~~

Le premier commercial (480 000) n'a rien ; le deuxième (610 000, au-delà de 600 000) touche 5 %, soit 30 500 DH ; le troisième n'a rien. Total : **30 500 DH**.

</details>

### Exercice 4 — En combien d'années un capital double-t-il ?

Un épargnant de Larache place 10 000 DH à 5 % par an (taux d'illustration).
1. Écrivez en Python une fonction qui renvoie le nombre d'années nécessaires pour doubler un capital placé au taux t.
2. Que renvoie-t-elle pour t = 0,05 ?
3. Pourquoi utilise-t-on une boucle tant que ? Que se passe-t-il pour t = 0 ?

<details><summary>Voir le corrigé</summary>

**1)**
~~~python
def duree_double(t):
    capital = 1
    n = 0
    while capital < 2:
        capital = capital * (1 + t)
        n = n + 1
    return n

print(duree_double(0.05))
~~~
Le capital de départ n'a pas d'importance : on part de 1 et l'on s'arrête à 2.

**2)** Elle renvoie **15** : $1{,}05^{14} \approx 1{,}98$ et $1{,}05^{15} \approx 2{,}08$.

**3)** Le nombre de tours n'est **pas connu d'avance** : c'est lui que l'on cherche. Pour t = 0, le capital ne change jamais, la condition reste vraie et la boucle est **infinie**. On peut l'éviter en testant d'abord que t est strictement positif.

</details>

### Exercice 5 — Analyser une liste de ventes

La liste ventes contient les chiffres d'affaires de six mois, en milliers de DH : 42, 55, 38, 61, 47, 57. Écrivez, sans utiliser sum ni max, un programme Python qui calcule :
1. le total et la moyenne ;
2. la meilleure vente et le numéro du mois correspondant ;
3. le nombre de mois supérieurs à la moyenne.

<details><summary>Voir le corrigé</summary>

~~~python
ventes = [42, 55, 38, 61, 47, 57]

total = 0
for v in ventes:
    total = total + v
moyenne = total / len(ventes)

meilleur = ventes[0]
mois = 1
for i in range(1, len(ventes)):
    if ventes[i] > meilleur:
        meilleur = ventes[i]
        mois = i + 1

nb = 0
for v in ventes:
    if v > moyenne:
        nb = nb + 1

print(total, moyenne, meilleur, mois, nb)
~~~

Le programme affiche **300 50.0 61 4 3**. Les indices Python commencent à 0 : le mois est donc égal à l'indice plus 1. Le comptage exige une **seconde** boucle, car la moyenne n'est connue qu'à la fin de la première.

</details>

### Exercice 6 — Estimer une probabilité par simulation

On lance deux dés équilibrés et l'on s'intéresse à l'événement « la somme vaut 7 ».
1. Calculez sa probabilité exacte.
2. Écrivez en Python une fonction qui l'estime avec n simulations.
3. Que peut-on attendre du résultat quand n augmente ?

<details><summary>Voir le corrigé</summary>

**1)** 6 couples sur 36 conviennent : (1, 6), (2, 5), (3, 4), (4, 3), (5, 2) et (6, 1). La probabilité est $\dfrac{6}{36} = \mathbf{\dfrac{1}{6}} \approx 0{,}167$.

**2)**
~~~python
import random

def frequence_sept(n):
    succes = 0
    for k in range(n):
        de1 = random.randint(1, 6)
        de2 = random.randint(1, 6)
        if de1 + de2 == 7:
            succes = succes + 1
    return succes / n

print(frequence_sept(100000))
~~~

**3)** D'après la loi faible des grands nombres, la fréquence se rapproche de $\frac{1}{6}$. Avec 100 000 simulations, l'écart est en général inférieur à 0,003. Attention à l'erreur classique qui consiste à tirer directement la somme entre 2 et 12 : ces onze valeurs ne sont pas équiprobables.

</details>
`,
    qcm: [
      { q: "Pour répéter un calcul un nombre de fois connu à l'avance, on utilise :", choix: ["Une affectation", "Une boucle tant que obligatoirement", "Un test si", "Une boucle pour"], bonne: 3, explication: "for k = 1:n en Scilab." },
      { q: "En Python, range(1, 6) produit les entiers :", choix: ["De 1 à 6", "De 0 à 6", "De 1 à 5", "De 0 à 5"], bonne: 2, explication: "La borne supérieure est exclue." },
      { q: "En Scilab, le premier élément d'un vecteur v s'écrit :", choix: ["v(0)", "v(1)", "v[0]", "v[1]"], bonne: 1, explication: "Les indices Scilab commencent à 1." },
      { q: "En Python, le test d'égalité s'écrit :", choix: ["=", "===", "==", "<>"], bonne: 2, explication: "= est l'affectation." },
      { q: "Une boucle tant que dont la condition reste toujours vraie :", choix: ["Ne s'arrête jamais", "S'exécute une fois", "Provoque un arrondi", "Est ignorée"], bonne: 0, explication: "Il faut modifier la variable testée." },
      { q: "grand(1, 1, \"uin\", 1, n) en Scilab renvoie :", choix: ["Un réel entre 0 et 1", "Le nombre n", "La moyenne de n nombres", "Un entier uniforme entre 1 et n"], bonne: 3, explication: "Loi uniforme sur les entiers." },
      { q: "En Scilab, le résultat d'une fonction function r = f(x) est :", choix: ["La dernière ligne affichée", "La valeur de r à la fin de la fonction", "Toujours 0", "Le paramètre x"], bonne: 1, explication: "La variable nommée après function." },
      { q: "Pour tirer deux salariés différents, on peut :", choix: ["Recommencer le second tirage tant qu'il égale le premier", "Tirer deux fois sans vérifier", "Prendre toujours les deux premiers", "Trier le vecteur"], bonne: 0, explication: "Boucle tant que sur le second rang." },
      { q: "Avant de calculer une somme dans une boucle, il faut :", choix: ["Afficher le total", "Trier les valeurs", "Initialiser le total à 0", "Créer une fonction"], bonne: 2, explication: "Sinon le total part d'une valeur inconnue." },
      { q: "La méthode de Monte-Carlo estime une grandeur par :", choix: ["Un calcul exact", "Un tableau croisé", "Une requête SQL", "La moyenne d'un grand nombre de simulations"], bonne: 3, explication: "Loi des grands nombres." },
      { q: "En Python, L = [5, 8, 2]. L[1] vaut :", choix: ["5", "2", "3", "8"], bonne: 3, explication: "Les indices commencent à 0 : L[0] vaut 5 et L[1] vaut 8." },
      { q: "Pour trouver le nombre d'années nécessaires pour doubler un capital, la boucle naturelle est :", choix: ["Tant que", "Pour", "Aucune", "Une boucle infinie"], bonne: 0, explication: "Le nombre de tours n'est pas connu d'avance." },
    ],
  },
};

export default chapitres;
