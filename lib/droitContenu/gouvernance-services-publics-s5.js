// Gouvernance des services publics (S5) — compléments par chapitre : description SEO, résumé, exercices 2 à 6, QCM.
const md = String.raw;

const chapitres = {
  1: {
    titre: "Service public et gouvernance : notions, histoire, Constitution",
    description: "Gouvernance des services publics au Maroc : définition du service public et de la gouvernance, histoire, articles 154 à 160 de la Constitution, acteurs.",
    resume: md`
- Le **service public** est une activité d'intérêt général, assurée par une personne publique ou sous son contrôle.
- La **gestion** utilise des moyens. La **gouvernance** organise la décision, la participation, le contrôle et l'explication.
- Le mot gouvernance se répand après **1989** (Banque mondiale) et **1997** (PNUD) : efficacité d'un côté, démocratie de l'autre.
- Au Maroc : Makhzen et habous, concessions du Protectorat, offices après l'indépendance, réformes depuis 1983, constitutionnalisation en 2011.
- **Article 154** : égal accès, couverture équitable, continuité ; qualité, transparence, reddition des comptes, responsabilité.
- **Article 155** : devoirs des agents. **Article 156** : écoute des usagers, contrôle et évaluation. **Article 157** : charte.
- **Articles 158 à 160** : déclaration de patrimoine, instances indépendantes, rapport annuel débattu au Parlement.
- Six rôles : décider, organiser, exécuter, utiliser, contrôler, veiller. Une main ne doit pas tenir deux rôles opposés.
- **Efficacité** = résultat / objectif. **Efficience** = résultat comparé aux moyens.
- Analyse d'un cas : service, fait, principe, cause, réponse.
`,
    exercices: md`
### Exercice 2 — Gestion ou gouvernance ?

Classez chaque fait et justifiez en une phrase.

1. L'imprimante du bureau d'état civil est en panne depuis dix jours.
2. Le conseil communal décide de fermer une annexe sans consulter ni expliquer.
3. Le planning des congés laisse le guichet vide en août.
4. Le même chef de service passe la commande, reçoit la livraison et contrôle la facture.

<details><summary>Voir le corrigé</summary>

1. **Gestion** : un moyen manque. Cela devient un problème de gouvernance si personne n'est chargé de le signaler ni d'y répondre.
2. **Gouvernance** : la décision est prise sans participation ni transparence.
3. **Gestion**, avec un effet sur la **continuité** du service (article 154).
4. **Gouvernance** : trois rôles sont tenus par une seule personne. Le contrôle ne vaut rien.

</details>

### Exercice 3 — Associer l'article et la situation

Reliez chaque situation à un article : 27, 154, 155, 156, 158.

1. Un agent refuse de servir une personne à cause de son opinion politique.
2. Une délégation ne répond jamais aux doléances déposées.
3. Un habitant demande combien a coûté la rénovation d'une école.
4. Un douar entier n'a aucun service de soins à moins de 60 km.
5. Un haut responsable doit déclarer ses biens.

<details><summary>Voir le corrigé</summary>

| Situation | Article | Raison |
|---|---|---|
| 1 | 155 | Neutralité de l'agent (et 154 : égal accès) |
| 2 | 156 | Écoute des usagers et suivi des doléances |
| 3 | 27 | Droit d'accès à l'information |
| 4 | 154 | Couverture équitable du territoire |
| 5 | 158 | Déclaration du patrimoine |

</details>

### Exercice 4 — Deux centres, deux chiffres

Un guichet A traite 5 400 dossiers sur 6 000 prévus, avec 270 000 DH. Un guichet B traite 4 200 dossiers sur 4 000 prévus, avec 252 000 DH.

1. Calculez l'efficacité et le coût par dossier.
2. Quel guichet est « le meilleur » ?

<details><summary>Voir le corrigé</summary>

| | A | B |
|---|---|---|
| Efficacité | 5 400 / 6 000 = 90 % | 4 200 / 4 000 = 105 % |
| Coût par dossier | 270 000 / 5 400 = 50 DH | 252 000 / 4 200 = 60 DH |

**B** dépasse son objectif, **A** coûte moins par dossier. Avant de conclure, il faut trois informations : l'objectif de B était-il trop facile ? Les dossiers ont-ils la même difficulté ? Les usagers sont-ils satisfaits ? Un chiffre isolé ne mesure pas la qualité.

</details>

### Exercice 5 — Question de cours

En une quinzaine de lignes : « La Constitution de 2011 a-t-elle changé la place de l'usager ? »

<details><summary>Voir le corrigé</summary>

**Accroche** : avant 2011, l'usager était surtout protégé par le juge, après coup.

**Ce qui change.** L'article 154 lui reconnaît un accès égal et un service de qualité. L'article 156 oblige l'administration à l'écouter et à suivre ses doléances. L'article 27 lui donne le droit de savoir. Les articles 12 à 15 lui ouvrent la concertation et la pétition. L'usager passe du rang de demandeur à celui d'acteur.

**Ce qui reste difficile.** Ces articles ont eu besoin de lois : 2018 pour l'information, 2020 pour la simplification, 2021 pour la Charte. Et un droit écrit n'ouvre pas un guichet fermé.

**Conclusion** : la Constitution a donné les droits ; leur valeur dépend des délais, des recours et du contrôle étudiés dans les chapitres suivants.

</details>

### Exercice 6 — Repérer les rôles

Dans une ville, le conseil communal vote un contrat de propreté. Une société ramasse les déchets. Un service communal note les passages manqués. Une association publie des photos de bennes pleines. La cour régionale des comptes examine le contrat.

1. Donnez le rôle de chacun.
2. Que se passerait-il si la société notait elle-même ses passages manqués ?

<details><summary>Voir le corrigé</summary>

1. Conseil communal : **décide** et organise. Société : **exécute**. Service communal : **contrôle** au quotidien. Association : voix de ceux qui **utilisent**. Cour régionale des comptes : **contrôle** externe.
2. La société serait juge de sa propre faute. Elle aurait intérêt à ne rien noter, car un passage manqué peut coûter une pénalité. La séparation entre exécution et contrôle est la première condition d'un suivi honnête.

</details>
`,
    qcm: [
      { q: "Quelle question distingue la gouvernance de la simple gestion ?", choix: ["Qui décide, qui contrôle et qui rend compte ?","Combien d'agents travaillent au guichet ?","Quel logiciel le service utilise-t-il ?","Où acheter le matériel au meilleur prix ?"], bonne: 0, explication: "La gestion porte sur les moyens. La gouvernance porte sur la décision, la participation, le contrôle et l'explication." },
      { q: "Quel article de la Constitution pose l'égal accès, la couverture équitable et la continuité ?", choix: ["L'article 27","L'article 158","L'article 167","L'article 154"], bonne: 3, explication: "L'article 154 ouvre le titre XII, consacré à la bonne gouvernance." },
      { q: "Que prévoit l'article 157 de la Constitution ?", choix: ["La déclaration du patrimoine","Le droit de pétition","Une charte des services publics","Le statut du Médiateur"], bonne: 2, explication: "Cette charte a été adoptée en 2021 par la loi n° 54-19." },
      { q: "Un service atteint 95 % de son objectif. On mesure ici :", choix: ["son efficience","son efficacité","sa neutralité","sa continuité"], bonne: 1, explication: "L'efficacité compare le résultat à l'objectif fixé." },
      { q: "Pour mesurer l'efficience, on compare le résultat :", choix: ["aux moyens utilisés","à l'objectif de départ","à l'avis des élus","aux chiffres d'un pays voisin"], bonne: 0, explication: "Le coût moyen par dossier ou par patient en est un indicateur simple." },
      { q: "Que désigne le service public au sens organique ?", choix: ["L'activité d'intérêt général elle-même","La règle de droit applicable","Le tarif payé par l'usager","L'organisme qui rend la prestation"], bonne: 3, explication: "Au sens matériel, le mot vise l'activité ; au sens organique, l'hôpital, l'école ou la commune." },
      { q: "Quelle institution popularise l'expression « crise de la gouvernance » en 1989 ?", choix: ["L'Union africaine","La Cour des comptes","La Banque mondiale","La Ligue arabe"], bonne: 2, explication: "Le PNUD reprend ensuite la notion en 1997, avec un accent plus démocratique." },
      { q: "Sous le Protectorat, beaucoup de grands réseaux ont été confiés à des sociétés par :", choix: ["la privatisation du capital","la concession","le partenariat de la loi 86-12","la société régionale multiservices"], bonne: 1, explication: "Ports, voies ferrées, eau et électricité ont souvent été concédés." },
      { q: "Quel article impose aux agents la neutralité et la probité ?", choix: ["L'article 155","L'article 31","L'article 145","L'article 160"], bonne: 0, explication: "Il cite le respect de la loi, la neutralité, la transparence, la probité et l'intérêt général." },
      { q: "À quelle fréquence minimale les instances de bonne gouvernance présentent-elles leur rapport ?", choix: ["Une fois par mois","Tous les trois ans","À chaque élection","Une fois par an"], bonne: 3, explication: "L'article 160 prévoit aussi un débat au Parlement sur ce rapport." },
      { q: "Dans un contrat de propreté, pourquoi la société ne doit-elle pas noter seule ses fautes ?", choix: ["Elle n'a pas la personnalité morale","Elle ignore le droit administratif","Elle serait à la fois exécutante et contrôleuse","Elle ne perçoit pas d'argent public"], bonne: 2, explication: "Séparer exécution et contrôle est une condition de base de la bonne gouvernance." },
      { q: "Quel droit garantit l'article 27 de la Constitution ?", choix: ["Le recours au Médiateur","L'accès à l'information","La gratuité des soins","La grève des agents"], bonne: 1, explication: "La loi n° 31-13 en fixe les conditions et les limites." },
      { q: "Quel texte de 1999 lance le « nouveau concept de l'autorité » ?", choix: ["Un discours royal prononcé à Casablanca","Une loi organique sur les régions","Un décret sur les réclamations","Une circulaire de la Trésorerie"], bonne: 0, explication: "Le discours du 12 octobre 1999 oriente l'autorité vers la protection et le service du citoyen." },
    ],
  },
  2: {
    titre: "La Charte des services publics : principes et engagements",
    description: "Charte des services publics au Maroc (loi 54-19 de 2021) : champ d'application, dix principes, accueil, permanence, réclamations, éthique et Observatoire.",
    resume: md`
- La Charte des services publics est la **loi n° 54-19**, promulguée le **14 juillet 2021** (dahir n° 1-21-58), en 38 articles.
- Elle applique l'**article 157** de la Constitution et a pleine valeur de loi.
- Elle vise l'État, les tribunaux, les collectivités, les établissements et entreprises publics et les **délégataires** (article 36).
- **Dix principes** : loi, égalité, équité territoriale ; continuité, adaptabilité, qualité ; transparence, reddition des comptes, probité, ouverture.
- **Égalité** : même situation, même traitement. **Équité territoriale** : faire plus là où il y a moins.
- Envers l'usager : information, accueil, permanence, simplification, chartes de services, réclamations, règlement amiable.
- Le bilan des réclamations est publié au **premier trimestre** de l'année suivante.
- Les jugements définitifs sont exécutés **sans délai** (article 32).
- L'agent reste neutre et refuse les cadeaux (article 33) ; le **conflit d'intérêts** est visé par l'article 36 de la Constitution.
- L'**Observatoire national** est créé par l'article 35 ; son installation effective était encore attendue fin 2026.
- Limites : verbes souples, peu de sanctions propres, dépendance envers les textes d'application.
`,
    exercices: md`
### Exercice 2 — Qui est concerné ?

La loi n° 54-19 s'applique-t-elle ?

1. Le greffe d'un tribunal de première instance.
2. Un café privé.
3. Une société délégataire du transport urbain.
4. Une université publique.
5. Un document classé d'un service de défense.

<details><summary>Voir le corrigé</summary>

1. **Oui** : les tribunaux entrent dans la définition des services publics.
2. **Non** : activité privée, sans mission de service public.
3. **Oui**, par l'article 36, avec les règles de la gestion déléguée.
4. **Oui** : établissement public.
5. Le service peut être visé par la Charte, mais l'article 37 écarte la **publication** de ce qui touche à la défense et à la sécurité. Ce document reste secret.

</details>

### Exercice 3 — Transformer une promesse en engagement

Réécrivez chaque phrase pour qu'on puisse la vérifier.

1. « Nous répondons rapidement au téléphone. »
2. « Nos locaux sont propres. »
3. « Nous sommes à l'écoute. »

<details><summary>Voir le corrigé</summary>

1. « Huit appels sur dix sont pris en moins de trois minutes. »
2. « Les sanitaires sont nettoyés quatre fois par jour ; la fiche de passage est affichée. »
3. « Chaque réclamation reçoit un numéro le jour même et une réponse écrite en 15 jours. »

Un bon engagement contient un **chiffre**, un **délai** et un **moyen de vérifier**.

</details>

### Exercice 4 — Égalité ou équité ?

Une province reçoit 900 000 DH pour des bibliothèques scolaires. Trois communes : A (3 000 élèves, une bibliothèque), B (2 000 élèves, aucune), C (1 000 élèves, aucune).

1. Répartissez selon le nombre d'élèves.
2. Proposez une répartition plus équitable et justifiez.
3. Quelle précaution prendre avant de décider ?

<details><summary>Voir le corrigé</summary>

1. Total : 6 000 élèves, soit 900 000 / 6 000 = **150 DH** par élève. A : 450 000 DH ; B : 300 000 DH ; C : 150 000 DH.
2. A est déjà équipée. On peut par exemple donner 150 000 DH à A pour renouveler des livres, puis partager les 750 000 DH restants entre B et C selon leurs élèves (3 000 au total, 250 DH par élève) : B reçoit 500 000 DH et C 250 000 DH. Total : 150 000 + 500 000 + 250 000 = 900 000 DH.
3. Fixer et **publier le critère avant** la décision. Un critère trouvé après coup ressemble à une excuse.

</details>

### Exercice 5 — Le cadeau de fin d'année

Une entreprise titulaire de marchés offre un téléphone de 4 000 DH à l'agent qui suit ses factures. Il accepte : « Mes factures sont exactes, je n'ai rien changé. »

1. Quel texte s'applique ?
2. L'exactitude des factures change-t-elle la réponse ?
3. Que devait-il faire ?

<details><summary>Voir le corrigé</summary>

1. L'article 33 de la loi n° 54-19 et l'article 155 de la Constitution (probité). Selon les faits, le droit disciplinaire et le droit pénal peuvent aussi s'appliquer.
2. **Non.** Le cadeau est lié à la fonction. Il crée un doute sur l'impartialité, même sans falsification.
3. Refuser, l'écrire à son supérieur et laisser une trace. Le service, lui, doit prévoir la règle dans son code d'éthique (article 34).

</details>

### Exercice 6 — Dissertation guidée

« La Charte des services publics : loi véritable ou simple catalogue de bonnes intentions ? » Construisez un plan en deux parties, avec deux arguments par sous-partie.

<details><summary>Voir le corrigé</summary>

**I. Une véritable loi.**
A. Par son rang : prévue par l'article 157, votée, promulguée, publiée.
B. Par son contenu : champ étendu aux délégataires et aux tribunaux ; obligations précises (rapport annuel, bilan des réclamations au premier trimestre, exécution des jugements définitifs).

**II. Une loi qui a besoin des autres.**
A. Des formules souples : obligations de moyens, peu de sanctions propres, textes d'application.
B. Une efficacité construite ailleurs : lois n° 55-19 et n° 31-13 pour les délais, juge administratif, juridictions financières, Médiateur.

**Conclusion** : la Charte n'est pas un catalogue, c'est une clé de voûte. Une voûte ne tient pas par sa seule clé.

</details>
`,
    qcm: [
      { q: "Quelle loi porte la Charte des services publics ?", choix: ["La loi n° 55-19","La loi n° 54-19","La loi n° 54-05","La loi n° 31-13"], bonne: 1, explication: "La loi n° 55-19 traite de la simplification, la loi n° 54-05 de la gestion déléguée." },
      { q: "En quelle année cette Charte a-t-elle été promulguée ?", choix: ["2021","2011","2006","2018"], bonne: 0, explication: "Le dahir n° 1-21-58 date du 14 juillet 2021. La Constitution l'annonçait depuis 2011." },
      { q: "Combien de principes l'article 5 de la Charte énumère-t-il ?", choix: ["Trois","Cinq","Quinze","Dix"], bonne: 3, explication: "Ils vont du respect de la loi à l'ouverture, en passant par l'équité territoriale et la probité." },
      { q: "Une société délégataire de la propreté est-elle concernée ?", choix: ["Non, car c'est une société commerciale","Oui, mais seulement si l'État est actionnaire","Oui, avec les règles de la gestion déléguée","Non, sauf pour ses agents publics"], bonne: 2, explication: "L'article 36 étend la Charte aux organismes investis d'une mission de service public." },
      { q: "Quand le bilan des réclamations est-il publié ?", choix: ["À la fin de chaque mois","Au premier trimestre de l'année suivante","Tous les cinq ans","Après accord du Médiateur"], bonne: 1, explication: "L'article 30 organise ce rapport annuel et sa publication." },
      { q: "Donner plus de caravanes médicales aux communes sans médecin illustre :", choix: ["l'équité territoriale","la neutralité","la probité","le règlement amiable"], bonne: 0, explication: "On accepte une différence de moyens pour réduire une différence de situation, avec un critère expliqué." },
      { q: "Quel est le meilleur engagement de qualité ?", choix: ["« Un accueil toujours souriant »","« Un service proche de vous »","« Des agents très motivés »","« Attente maximale de 20 minutes »"], bonne: 3, explication: "Un engagement utile contient un élément mesurable et vérifiable." },
      { q: "Que demande l'article 32 face à un jugement définitif ?", choix: ["Un second vote du conseil","Une négociation obligatoire","Son exécution sans délai","Un avis de l'Observatoire"], bonne: 2, explication: "Le respect des décisions de justice fait partie de la bonne gouvernance." },
      { q: "Un agent instruit le dossier de son beau-frère. On parle de :", choix: ["concussion établie","conflit d'intérêts","force majeure","subsidiarité"], bonne: 1, explication: "Son impartialité peut être mise en doute. Il doit le signaler et se retirer." },
      { q: "Que peut-on externaliser selon la Charte ?", choix: ["Des services non stratégiques","La fonction de juger","Le pouvoir réglementaire","La police administrative"], bonne: 0, explication: "Le gardiennage ou le nettoyage en sont des exemples courants." },
      { q: "Auprès de qui l'article 35 place-t-il l'Observatoire national des services publics ?", choix: ["La Cour des comptes","La Chambre des conseillers","Le Conseil de la concurrence","L'autorité chargée de la réforme de l'administration"], bonne: 3, explication: "Un décret doit fixer son organisation et son fonctionnement." },
      { q: "Quelle est la principale faiblesse de la Charte ?", choix: ["L'absence de publication au Bulletin officiel","L'oubli des collectivités territoriales","Des formules souples et peu de sanctions propres","La contradiction avec l'article 157"], bonne: 2, explication: "Il faut souvent s'appuyer sur une loi spéciale, le juge ou le contrôle financier." },
      { q: "Quel article traite de la permanence et des horaires étendus ?", choix: ["L'article 2","L'article 26","L'article 35","L'article 38"], bonne: 1, explication: "La continuité du service devient ici une obligation pratique d'organisation." },
    ],
  },
  3: {
    titre: "Organiser et piloter : objectifs, agents, performance, évaluation",
    description: "Piloter un service public au Maroc : plan d'action, objectifs et indicateurs (LOF 130-13), déconcentration, compétences, contrôle de gestion, évaluation.",
    resume: md`
- Piloter : fixer un cap, organiser les moyens, mesurer, apprendre.
- Escalier : **mission, objectif, action, moyen, indicateur, responsable**.
- Trois familles d'indicateurs : **moyens, activité, résultat**. Seul le dernier parle de l'usager.
- Un indicateur unique crée un **effet pervers** : croiser quantité, délai et qualité.
- **Loi organique n° 130-13**, article 39 : programme, objectifs, indicateurs chiffrés, responsable de programme.
- **Projet de performance** avant l'année, **rapport de performance** après, **audit de performance** en contrôle.
- **Déconcentration** : vers un service de l'État. **Décentralisation** : vers une collectivité élue.
- Décret n° **2-17-618** du 26 décembre 2018 : région comme cadre, wali coordonnateur, schémas directeurs.
- Charte, articles 17 à 19 : référentiels, gestion prévisionnelle, formation, contrat des responsables, évaluation.
- **Contrôle interne** en continu, **contrôle de gestion** par tableau de bord, **audit** du dispositif, **inspection** de la faute, **évaluation** de l'utilité.
- Cinq questions d'évaluation : pertinence, cohérence, efficacité, efficience, impact.
`,
    exercices: md`
### Exercice 2 — Trier les indicateurs

Moyens, activité ou résultat ?

1. Nombre de formations organisées.
2. Part des usagers satisfaits.
3. Nombre d'agents au guichet.
4. Baisse du délai moyen.
5. Nombre de courriers envoyés.
6. Budget consacré à l'informatique.

<details><summary>Voir le corrigé</summary>

| Indicateur | Famille |
|---|---|
| 1 | Activité |
| 2 | Résultat |
| 3 | Moyens |
| 4 | Résultat |
| 5 | Activité |
| 6 | Moyens |

Question utile : « Qu'est-ce que l'usager remarque ? » S'il ne remarque rien, ce n'est pas un résultat.

</details>

### Exercice 3 — Réparer un objectif

Améliorez ces objectifs et ajoutez un indicateur.

1. « Moderniser le service du courrier. »
2. « Réduire l'absentéisme. »
3. « Satisfaire tous les usagers. »

<details><summary>Voir le corrigé</summary>

1. « D'ici le 31 décembre, enregistrer 95 % du courrier le jour de son arrivée. » Indicateur : courriers enregistrés le jour même / courriers reçus.
2. « Passer de 9 % à 6 % de jours d'absence en un an. » Indicateur : jours d'absence / jours théoriques. Indicateur de prudence : distinguer la maladie, pour ne pas pousser un agent malade à se présenter.
3. « Atteindre 80 % d'usagers satisfaits au prochain questionnaire. » *Tous* n'est pas réaliste.

</details>

### Exercice 4 — Prévoir les départs

Un bureau compte 40 agents, dont 16 instructeurs. Dans les quatre ans, 12 agents partent, dont 8 instructeurs. Le volume de dossiers augmentera de 25 %.

1. Combien d'instructeurs resteront ?
2. Combien en faudra-t-il si la productivité ne change pas ?
3. Quel est l'écart ? Donnez trois leviers.

<details><summary>Voir le corrigé</summary>

1. 16 − 8 = **8** instructeurs.
2. 16 × 1,25 = **20** instructeurs.
3. Écart : 20 − 8 = **12**. Leviers : former des agents déjà présents ; recruter ou accueillir par mobilité ; simplifier la procédure pour réduire le temps par dossier. Le troisième est souvent le moins cher, et il profite aussi à l'usager.

</details>

### Exercice 5 — Déconcentrer ou décentraliser ?

Pour chaque cas, dites de quoi il s'agit.

1. Le ministre délègue sa signature à la directrice régionale pour des agréments.
2. Une loi confie aux régions une compétence de formation.
3. Le schéma directeur d'un ministère transfère la gestion des congés aux directions régionales.

<details><summary>Voir le corrigé</summary>

1. **Déconcentration**, par délégation de signature : la directrice agit au nom du ministre, qui garde sa compétence.
2. **Décentralisation** : la compétence passe à une collectivité élue, dotée de la personnalité morale.
3. **Déconcentration** : le pouvoir reste dans l'État mais se rapproche du terrain.

</details>

### Exercice 6 — Contrôle, audit, inspection ou évaluation ?

1. Une équipe vérifie si le dispositif de caisse empêche les erreurs.
2. On enquête sur la disparition de 45 000 DH.
3. On mesure, trois ans après, si le transport scolaire a réduit l'abandon des filles.
4. On compare chaque mois le délai réel et le délai cible.

<details><summary>Voir le corrigé</summary>

1. **Audit interne** : il porte sur le dispositif.
2. **Inspection** : elle cherche un fait et un responsable. Selon le résultat, la discipline ou le parquet peuvent suivre.
3. **Évaluation**, et plus précisément l'**impact**.
4. **Contrôle de gestion** : il suit la trajectoire.

</details>
`,
    qcm: [
      { q: "Lequel est un indicateur de résultat ?", choix: ["Le nombre de réunions tenues","Le nombre d'ordinateurs achetés","La baisse du délai moyen de réponse","Le montant des crédits ouverts"], bonne: 2, explication: "Il décrit un changement que l'usager remarque." },
      { q: "Quel texte associe les programmes budgétaires à des objectifs et à des indicateurs ?", choix: ["La loi n° 54-05","La loi organique n° 130-13","La loi n° 31-13","La loi organique n° 44-14"], bonne: 1, explication: "Son article 39 définit le programme et la fonction de responsable de programme." },
      { q: "Quand le projet de performance est-il présenté ?", choix: ["Avec le projet de budget du ministère","Après la clôture des comptes","À chaque changement de ministre","Sur demande d'un usager"], bonne: 0, explication: "Il annonce des objectifs à la commission parlementaire. Le rapport de performance vient après l'année." },
      { q: "La déconcentration transfère un pouvoir de décision :", choix: ["à un conseil élu autonome","à une entreprise délégataire","à une instance indépendante","à un service de l'État dans le territoire"], bonne: 3, explication: "Le lien hiérarchique demeure. Avec la décentralisation, la compétence passe à une collectivité élue." },
      { q: "Quel décret porte la charte nationale de la déconcentration administrative ?", choix: ["Le décret n° 2-17-265","Le décret n° 2-20-660","Le décret n° 2-17-618","Le décret n° 2-15-45"], bonne: 2, explication: "Il date du 26 décembre 2018 et retient la région comme cadre privilégié." },
      { q: "Qui coordonne les services déconcentrés au niveau régional ?", choix: ["Le président de la cour d'appel","Le wali de la région","Le Médiateur du Royaume","Le trésorier ministériel"], bonne: 1, explication: "La charte de la déconcentration confirme ce rôle de coordination." },
      { q: "Un service est noté seulement sur le nombre de dossiers traités. Quel risque ?", choix: ["Traiter d'abord les dossiers faciles","Perdre la personnalité morale","Dépasser le plafond des impôts","Devoir changer de mode de gestion"], bonne: 0, explication: "C'est l'effet pervers. Il faut croiser quantité, délai et qualité." },
      { q: "5 200 dossiers pour 780 000 DH, cela donne un coût moyen de :", choix: ["104 DH","160 DH","200 DH","150 DH"], bonne: 3, explication: "780 000 / 5 200 = 150." },
      { q: "Quelle question pose l'audit interne ?", choix: ["Qui a commis la faute pénale ?","Quel candidat faut-il élire ?","Nos dispositifs fonctionnent-ils vraiment ?","Quelle loi faut-il abroger ?"], bonne: 2, explication: "L'inspection cherche la faute ; l'audit examine la solidité du dispositif." },
      { q: "« Qu'est-ce qui a changé durablement ? » C'est le critère :", choix: ["de cohérence","d'impact","d'efficience","de régularité"], bonne: 1, explication: "Les autres critères sont la pertinence, la cohérence, l'efficacité et l'efficience." },
      { q: "Que prévoit la Charte pour les postes de responsabilité ?", choix: ["Un cadre contractuel avec des objectifs","Une nomination à vie","Une élection par les usagers","Une rotation chaque mois"], bonne: 0, explication: "Le responsable s'engage sur des objectifs et rend un bilan." },
      { q: "Quelle loi organique encadre la nomination aux fonctions supérieures ?", choix: ["La loi organique n° 113-14","La loi organique n° 64-14","La loi organique n° 97-15","La loi organique n° 02-12"], bonne: 3, explication: "Elle applique les articles 49 et 92 de la Constitution et cite le mérite et l'égalité des chances." },
      { q: "Que signifie la subsidiarité dans l'organisation d'un service ?", choix: ["Verser une aide financière aux usagers","Remplacer les agents absents","Décider au niveau le plus proche capable de bien décider","Confier tout le service au privé"], bonne: 2, explication: "L'échelon supérieur n'intervient que pour ce que l'échelon proche ne peut pas bien faire." },
    ],
  },
  4: {
    titre: "Simplifier et numériser : la loi n° 55-19 et les procédures",
    description: "Simplification administrative au Maroc (loi 55-19) : recueils, pièces interdites, récépissé, délais de 30 et 60 jours, silence valant accord, Idarati.",
    resume: md`
- Une procédure floue coûte du temps, de l'argent et nourrit l'arbitraire.
- **Loi n° 55-19** (dahir du **6 mars 2020**), décret n° 2-20-660 : confiance, transparence, délais, « une seule fois », motivation.
- **Article 3** : seul un acte prévu par un texte et **publié** peut être exigé.
- **Article 7** : un seul exemplaire, pas de légalisation de signature, pas de copie certifiée, sauf doute, une seule fois.
- **Récépissé** immédiat ; 30 jours pour compléter un dossier.
- Délai maximal : **60 jours** ; **30 jours** pour les actes d'investissement listés. Il court du dossier complet.
- **Délais francs** : ni le premier ni le dernier jour ne comptent.
- **Silence valant accord** : seulement pour la liste réglementaire ; remise de la décision en **7 jours**.
- Recours administratif : **30 jours** pour agir, **15 jours** pour répondre.
- Portail national **Idarati** ; Commission nationale présidée par le Chef du gouvernement ; numérisation prévue en cinq ans.
- Supprimer, simplifier, **puis** numériser. Garder une aide humaine pour l'égal accès.
`,
    exercices: md`
### Exercice 2 — Permis ou interdit ?

L'agent peut-il demander :

1. deux exemplaires du dossier ?
2. l'original d'un diplôme dont la copie paraît modifiée ?
3. une signature légalisée sur la demande, « par habitude » ?
4. une pièce qui n'est pas dans la fiche publiée ?

<details><summary>Voir le corrigé</summary>

1. **Non** : un seul exemplaire (article 7).
2. **Oui**, une seule fois, dans la première moitié du délai : il existe un doute réel.
3. **Non** : l'article 7 l'interdit, même contre un ancien texte. Une habitude pèse encore moins.
4. **Non** : article 3.

</details>

### Exercice 3 — Compter les jours

Délais francs. Indiquez le dernier jour où l'administration peut répondre.

1. Dossier complet le 1ᵉʳ juin 2026, délai de 30 jours.
2. Dossier complet le 10 septembre 2026, délai de 60 jours.

<details><summary>Voir le corrigé</summary>

1. Trente jours pleins : du 2 juin au 1ᵉʳ juillet. Dernier jour utile : **2 juillet 2026**.
2. Soixante jours pleins : du 11 septembre au 9 novembre (20 jours en septembre, 31 en octobre, 9 en novembre). Dernier jour utile : **10 novembre 2026**.

</details>

### Exercice 4 — Le coût d'une procédure

Une procédure concerne 8 000 usagers par an. Chacun fait trois déplacements à 40 DH et paie 30 DH de copies. Une réforme supprime deux déplacements et toutes les copies. Elle coûte 500 000 DH la première année.

1. Calculez le coût annuel pour les usagers avant et après.
2. Quel est le gain collectif la première année ?
3. Que ne dit pas ce calcul ?

<details><summary>Voir le corrigé</summary>

1. Avant : 3 × 40 + 30 = 150 DH par personne, soit 8 000 × 150 = **1 200 000 DH**. Après : 40 DH, soit **320 000 DH**.
2. Gain des usagers : 1 200 000 − 320 000 = 880 000 DH. Moins le coût : 880 000 − 500 000 = **380 000 DH**. Les années suivantes, le gain est plus élevé.
3. Il ignore le temps de travail perdu, la baisse du risque de favoritisme, et la difficulté des personnes qui ne peuvent pas utiliser le nouveau système.

</details>

### Exercice 5 — Le silence

Dites si l'usager a obtenu son autorisation.

1. Acte de la liste, dossier complet, délai expiré.
2. Acte de la liste, dossier incomplet, 70 jours passés.
3. Acte hors liste, dossier complet, délai expiré.

<details><summary>Voir le corrigé</summary>

1. **Oui** : silence valant accord. Il demande la remise de la décision (7 jours).
2. **Non** : le délai n'a jamais commencé. Il doit compléter ou déposer à nouveau.
3. **Non** : recours administratif dans les 30 jours, et juge si nécessaire.

</details>

### Exercice 6 — Débat

« Avec une application, la corruption disparaît. » Discutez en une dizaine de lignes.

<details><summary>Voir le corrigé</summary>

**Ce qui est vrai.** Le numérique supprime une partie des contacts directs, garde une trace et impose un ordre. Il rend visible ce qui était caché : dates, auteurs, modifications.

**Ce qui est faux.** La fraude peut se déplacer : intermédiaires payés pour remplir un formulaire, accès vendu, exception accordée hors du système. Et une règle floue reste floue sur un écran.

**Conclusion.** L'application aide si trois conditions sont réunies : une procédure simple et publiée, des journaux de connexion contrôlés, une voie de réclamation. L'outil limite l'occasion ; il ne remplace ni la règle ni le contrôle.

</details>
`,
    qcm: [
      { q: "Quelle loi organise la simplification des procédures administratives ?", choix: ["La loi n° 54-19","La loi n° 86-12","La loi n° 46-19","La loi n° 55-19"], bonne: 3, explication: "Elle a été promulguée le 6 mars 2020." },
      { q: "Quel est le délai maximal général pour répondre à une demande ?", choix: ["15 jours","90 jours","60 jours","6 mois"], bonne: 2, explication: "Il descend à 30 jours pour les actes d'investissement inscrits sur la liste." },
      { q: "Le silence de l'administration vaut accord :", choix: ["pour toutes les demandes sans exception","pour les actes d'une liste réglementaire","seulement si le juge le déclare","jamais, dans aucun cas"], bonne: 1, explication: "L'article 19 limite la règle à une liste fixée par voie réglementaire." },
      { q: "À partir de quand court le délai ?", choix: ["Du dépôt d'un dossier complet","De la première visite au guichet","De la date de rédaction de la demande","De la publication du recueil"], bonne: 0, explication: "Le récépissé « dossier déposé » fait foi." },
      { q: "Que contient le récépissé d'un dossier incomplet ?", choix: ["Le refus définitif de la demande","Le montant d'une amende","Le nom du juge compétent","La liste des pièces manquantes"], bonne: 3, explication: "L'usager dispose de 30 jours pour compléter." },
      { q: "Combien d'exemplaires d'un dossier peut-on exiger ?", choix: ["Deux","Trois","Un seul","Autant que nécessaire"], bonne: 2, explication: "L'article 7 interdit de demander plus d'un exemplaire." },
      { q: "L'agent a un doute sérieux sur une copie. Que peut-il faire ?", choix: ["Refuser le dossier sans explication","Demander l'original ou une copie certifiée, une seule fois","Demander la pièce à chaque visite","Garder la carte nationale de l'usager"], bonne: 1, explication: "Il doit agir dans la première moitié du délai, qui est alors suspendu." },
      { q: "Délai franc de 30 jours, dossier complet le 4 mai. Dernier jour utile ?", choix: ["Le 4 juin","Le 3 mai de l'année suivante","Le 30 mai","Le 14 juin"], bonne: 0, explication: "Trente jours pleins du 5 mai au 3 juin, et le jour d'échéance ne compte pas." },
      { q: "Quel est le rôle du portail Idarati ?", choix: ["Juger les litiges administratifs","Recruter les fonctionnaires","Voter les tarifs communaux","Publier les procédures et leurs pièces"], bonne: 3, explication: "L'article 26 de la loi crée ce portail national." },
      { q: "Qui préside la Commission nationale de la simplification ?", choix: ["Le Médiateur du Royaume","Le premier président de la Cour des comptes","Le Chef du gouvernement","Le wali de la région capitale"], bonne: 2, explication: "L'article 27 place la réforme au plus haut niveau du gouvernement." },
      { q: "Quel ordre faut-il suivre pour réformer une procédure ?", choix: ["Numériser, acheter, puis simplifier","Supprimer, simplifier, puis numériser","Former, scanner, puis archiver","Publier, taxer, puis supprimer"], bonne: 1, explication: "Numériser une mauvaise procédure la rend seulement plus rapide à subir." },
      { q: "Le silence vaut accord. En combien de jours la décision est-elle remise sur demande ?", choix: ["7 jours","30 jours","45 jours","60 jours"], bonne: 0, explication: "Sinon, l'article 20 ouvre un recours auprès de l'autorité supérieure, du wali ou du gouverneur." },
      { q: "Quelle loi protège les données personnelles échangées entre services ?", choix: ["La loi n° 83-21","La loi n° 54-05","La loi n° 39-89","La loi n° 09-08"], bonne: 3, explication: "L'échange de documents se fait avec l'accord de l'usager et dans le respect de cette loi." },
    ],
  },
  5: {
    titre: "Transparence et participation : informer et écouter l'usager",
    description: "Droit d'accès à l'information (loi 31-13), réclamations (décret 2-17-265, Chikaya), pétitions, concertation et satisfaction des usagers au Maroc.",
    resume: md`
- Trois marches : **savoir, dire, peser**. La transparence passe avant la participation.
- **Loi n° 31-13** (22 février 2018) : accès gratuit, pour les citoyens et les étrangers en séjour légal, sans avoir à justifier d'un intérêt.
- **Publication proactive** (article 10) : l'administration publie sans attendre la demande.
- Réponse : **20 jours ouvrables**, prolongeables une fois ; **3 jours** en urgence.
- Suite : chef de l'organisme (20 jours ouvrables), **Commission** (30 jours), tribunal administratif (60 jours).
- Exceptions de l'article 7 ; **communication partielle** (article 8) ; refus écrit et motivé (article 18).
- **Décret n° 2-17-265** : observation, proposition, réclamation. Réponse en **60 jours** ; portail Chikaya.
- Réclamation imprécise : réponse motivée en 15 jours pour la compléter.
- **Pétition** : 4 000 signatures. **Motion** : 20 000 signatures, depuis 2021.
- Participation : informer, consulter, concerter, codécider.
- Une moyenne de satisfaction cache souvent l'avis des personnes refusées.
`,
    exercices: md`
### Exercice 2 — Quelle voie choisir ?

1. Un habitant veut le budget de sa commune.
2. Une usagère a attendu cinq heures et veut le signaler.
3. Des citoyens souhaitent un plan national pour les aires de jeux.
4. Un usager suggère un guichet du samedi.
5. Une association propose de modifier une loi.

<details><summary>Voir le corrigé</summary>

1. **Accès à l'information** ; le budget des collectivités fait partie de la publication proactive.
2. **Réclamation**.
3. **Pétition** nationale : 4 000 signatures, intérêt général.
4. **Proposition**.
5. **Motion** en matière législative, portée par des citoyens : 20 000 signatures.

</details>

### Exercice 3 — Refus valable ou non ?

1. « Ce rapport contient le nom d'un malade. Nous refusons tout le rapport de 60 pages. »
2. « Le plan de protection de ce site militaire n'est pas communicable. »
3. « Vous n'avez pas dit pourquoi vous voulez ce document. »

<details><summary>Voir le corrigé</summary>

1. **Non valable** : on masque le nom et l'on donne le reste (article 8).
2. **Valable** sur le fond : défense nationale (article 7). Le refus doit citer l'exception par écrit.
3. **Non valable** : la loi ne demande pas de prouver un intérêt personnel.

</details>

### Exercice 4 — Lire une enquête

Un service interroge 500 usagers. 350 ont obtenu un accord : 301 sont satisfaits. 150 ont essuyé un refus : 24 sont satisfaits.

1. Calculez la satisfaction globale et celle de chaque groupe.
2. Quelle action proposez-vous en premier ?

<details><summary>Voir le corrigé</summary>

1. Global : (301 + 24) / 500 = 325 / 500 = **65 %**. Accords : 301 / 350 = **86 %**. Refus : 24 / 150 = **16 %**.
2. Un refus déplaît toujours, mais 16 % est très bas. On améliore la lettre de refus : raison précise, pièce ou condition manquante, voie de recours, personne à contacter. On mesure de nouveau après six mois, en gardant les deux groupes séparés.

</details>

### Exercice 5 — Réécrire une réclamation

Voici le texte : « Votre service est nul, tout le monde est corrompu, faites quelque chose. » Réécrivez-le pour qu'il puisse être traité.

<details><summary>Voir le corrigé</summary>

**Proposition :**

« Objet : réclamation sur le traitement de mon dossier n° 418.

Le 9 mars 2026, j'ai déposé un dossier complet au guichet 3 (récépissé joint). Le 11 mai, je n'ai reçu ni décision ni demande de complément. Le 12 mai, l'agent présent m'a dit de revenir "un autre jour", sans explication.

Je demande : la décision, ou les raisons écrites du retard ; le nom du service compétent si ce n'est pas le vôtre.

Pièces : copie du récépissé, copie de la demande. »

On y trouve des **dates**, un **fait**, une **demande**, des **preuves**. L'accusation générale a disparu : elle empêchait le traitement.

</details>

### Exercice 6 — Fausse concertation

Un organisme signe le 1ᵉʳ avril un contrat pour fermer trois bureaux. Le 10 avril, il invite les habitants à une « grande concertation ». Analysez en une dizaine de lignes.

<details><summary>Voir le corrigé</summary>

**Le constat** : la décision est prise avant la réunion. Il ne reste rien à discuter. C'est de l'**information**, au mieux.

**Les principes** : l'article 13 de la Constitution parle de concertation pour l'élaboration, la mise en œuvre et l'évaluation des politiques. La Charte cite la transparence et l'ouverture. Nommer « concertation » une annonce trompe les habitants.

**Les conséquences** : perte de confiance, opposition au projet, réclamations.

**La réponse utile** : dire franchement ce qui est décidé, puis ouvrir ce qui ne l'est pas encore : calendrier, transport vers le nouveau bureau, guichet mobile pour les personnes âgées. Et la prochaine fois, réunir avant de signer.

</details>
`,
    qcm: [
      { q: "Quel délai ordinaire pour répondre à une demande d'information ?", choix: ["20 jours ouvrables","20 jours de calendrier","60 jours","3 mois"], bonne: 0, explication: "L'article 16 parle de jours de travail et permet une prolongation motivée." },
      { q: "En cas d'urgence pour la vie ou la liberté d'une personne, le délai est de :", choix: ["7 jours","10 jours","15 jours","3 jours"], bonne: 3, explication: "C'est l'article 17 de la loi n° 31-13." },
      { q: "Un document contient une donnée personnelle. Que fait l'organisme ?", choix: ["Il refuse tout le document","Il le communique sans rien masquer","Il masque la donnée et communique le reste","Il demande l'avis du Parlement"], bonne: 2, explication: "L'article 8 prévoit la communication partielle." },
      { q: "Qui peut utiliser la loi n° 31-13 ?", choix: ["Les journalistes uniquement","Les citoyens et les étrangers en séjour légal","Les seuls habitants de la commune concernée","Les personnes qui prouvent un préjudice"], bonne: 1, explication: "Aucun intérêt particulier n'est exigé." },
      { q: "Que signifie la publication proactive ?", choix: ["Publier sans attendre une demande","Publier après un jugement","Répondre plus vite aux avocats","Diffuser les données personnelles"], bonne: 0, explication: "L'article 10 dresse la liste des informations concernées." },
      { q: "Quel délai maximal pour répondre à une réclamation selon le décret n° 2-17-265 ?", choix: ["20 jours ouvrables","7 jours","6 mois","60 jours"], bonne: 3, explication: "Une réclamation imprécise reçoit une réponse motivée dans les 15 jours." },
      { q: "« Un ticket numéroté éviterait les disputes. » C'est :", choix: ["une réclamation","une pétition","une proposition","une motion"], bonne: 2, explication: "L'usager n'expose pas un tort, il suggère une amélioration." },
      { q: "Combien de signatures pour une pétition nationale depuis 2021 ?", choix: ["5 000","4 000","20 000","25 000"], bonne: 1, explication: "La loi organique n° 70-21 a abaissé le seuil, qui était de 5 000." },
      { q: "Quel droit permet de proposer un texte au Parlement avec 20 000 signatures ?", choix: ["La motion en matière législative","La réclamation collective","Le référendum d'initiative locale","La demande d'accès à l'information"], bonne: 0, explication: "Elle repose sur l'article 14 de la Constitution et la loi organique n° 64-14." },
      { q: "Devant quel juge conteste-t-on un refus d'information ?", choix: ["La Cour constitutionnelle","Le tribunal de commerce","La Cour des comptes","Le tribunal administratif"], bonne: 3, explication: "Le recours se fait dans les 60 jours, après la plainte à la Commission." },
      { q: "Pourquoi séparer accords et refus dans une enquête de satisfaction ?", choix: ["La loi interdit d'interroger les refusés","Les refus sont toujours illégaux","La moyenne peut cacher un groupe très mécontent","Le calcul devient plus rapide"], bonne: 2, explication: "Un refus bien expliqué est aussi un service rendu." },
      { q: "Une réunion tenue après la signature du contrat relève surtout :", choix: ["de la codécision","de l'information","de la concertation","de la consultation"], bonne: 1, explication: "Il ne reste rien à discuter sur le principe de la décision." },
      { q: "Un refus d'information valable est toujours :", choix: ["écrit et motivé","oral et rapide","signé par un juge","publié au Bulletin officiel"], bonne: 0, explication: "L'article 18 demande de citer l'exception invoquée." },
    ],
  },
  6: {
    titre: "Gouverner les modes de gestion : délégation, PPP, sociétés",
    description: "Gouvernance de la gestion déléguée (loi 54-05), des PPP (loi 86-12), des établissements publics (loi-cadre 50-21) et des SRM (loi 83-21) au Maroc.",
    resume: md`
- On délègue la **gestion**, jamais la responsabilité d'organiser le service.
- **Loi n° 54-05** : concurrence, durée limitée, risques et périls du délégataire, contrôle sur pièces et sur place.
- Contrat de plus de **10 ans** : évaluation commune au moins tous les **5 ans** (article 19).
- Problème central : l'**asymétrie d'information**. Remèdes : indicateurs, service de suivi, pénalités.
- **Loi n° 86-12**, modifiée par la loi n° 46-18 : mission globale, évaluation préalable, performance, partage des risques, durée de **5 à 30 ans**, 50 ans au plus par exception.
- Délégation : l'usager paie surtout. Partenariat : la personne publique paie surtout.
- Chaque risque va à celui qui peut le réduire au moindre coût.
- **Loi-cadre n° 50-21** : regrouper, dissoudre, transformer en sociétés anonymes, étudier avant de créer, contracter, contrôler la performance.
- L'État stratège, actionnaire et régulateur : trois rôles à séparer. L'agence de la loi n° 82-20 porte le rôle d'actionnaire.
- **Loi n° 83-21** : une société régionale multiservices par région, contrat par entente directe, révision tous les 5 ans, État à 10 % au moins.
- Privatisation : transfert de propriété. Délégation : gestion confiée pour un temps.
`,
    exercices: md`
### Exercice 2 — Nommer le montage

1. Une société construit un hôpital, l'entretient 25 ans et reçoit un loyer annuel de la personne publique.
2. Une société exploite les déchets d'une ville pendant 7 ans, sous contrat et contrôle.
3. L'État vend 60 % du capital d'une entreprise publique.
4. Une commune ramasse les déchets avec ses agents et ses camions.

<details><summary>Voir le corrigé</summary>

1. **Partenariat public-privé** : mission globale, paiement public.
2. **Gestion déléguée**.
3. **Privatisation** : la propriété change de mains.
4. **Régie**.

</details>

### Exercice 3 — Répartir les risques

Pour une école construite en partenariat, qui doit porter : le retard du chantier, la hausse du nombre d'élèves décidée par le ministère, la panne du chauffage, la découverte de vestiges sur un terrain fourni par l'État ?

<details><summary>Voir le corrigé</summary>

| Risque | Porteur | Raison |
|---|---|---|
| Retard du chantier | Partenaire privé | Il organise les travaux |
| Hausse du nombre d'élèves | Personne publique | Elle décide de la carte scolaire |
| Panne du chauffage | Partenaire privé | Il assure la maintenance |
| Vestiges | Personne publique, ou partage | Elle a fourni le terrain |

Tout mettre à la charge du privé n'est pas prudent : il fait payer sa peur dans son prix.

</details>

### Exercice 4 — Comparer deux solutions

Solution A (marché classique) : 80 millions de DH de travaux, 5 millions par an d'entretien, 15 ans. Solution B (partenariat) : 11 millions par an pendant 15 ans. On estime que A subirait en plus 10 millions de surcoûts.

1. Calculez le coût de chaque solution sans actualisation.
2. Quelle est la conclusion si les surcoûts estimés sont de 10 millions, puis de 25 millions ?

<details><summary>Voir le corrigé</summary>

1. A : 80 + 5 × 15 = 80 + 75 = 155 millions, plus les surcoûts. B : 11 × 15 = **165 millions**.
2. Avec 10 millions de surcoûts, A coûte 165 millions : les deux se valent. Avec 25 millions, A coûte 180 millions : B gagne 15 millions. La décision dépend d'une **hypothèse**. L'évaluation préalable doit donc montrer d'où vient ce chiffre.

</details>

### Exercice 5 — La société régionale multiservices

Vrai ou faux ? Justifiez.

1. La commune perd toute compétence sur l'eau.
2. La société peut sous-traiter la distribution d'eau elle-même.
3. L'État doit garder au moins 10 % du capital si le privé y entre.
4. Le contrat est revu au moins tous les cinq ans.

<details><summary>Voir le corrigé</summary>

1. **Faux** : la commune, ou l'établissement de coopération, reste l'autorité qui possède le service et signe le contrat de gestion.
2. **Faux** : la sous-traitance ne peut pas porter sur les missions principales.
3. **Vrai** : article 3.
4. **Vrai** : article 6.

</details>

### Exercice 6 — Un conseil qui dort

Le conseil d'administration d'un établissement public compte 28 membres. Il s'est réuni une fois en deux ans. Les procès-verbaux ne contiennent aucune question. Un membre dirige aussi une entreprise fournisseur. Que recommandez-vous au regard de la loi-cadre n° 50-21 ?

<details><summary>Voir le corrigé</summary>

- **Taille** : la réduire. Un conseil trop large écoute, il ne délibère pas.
- **Rythme** : des réunions régulières, avec un calendrier et des documents remis avant la séance.
- **Compétences** : des membres indépendants, une représentation équilibrée des femmes et des hommes.
- **Comités** : un comité d'audit, qui examine comptes et risques.
- **Conflit d'intérêts** : le membre fournisseur déclare son lien et ne participe ni au débat ni au vote sur ses contrats. S'il est toujours concerné, sa place au conseil pose problème.
- **Résultats** : un contrat d'objectifs pour le directeur et une évaluation annuelle.

</details>
`,
    qcm: [
      { q: "Que garde toujours la personne publique qui délègue un service ?", choix: ["La conduite quotidienne des agents du délégataire","La responsabilité d'organiser et de contrôler le service","La totalité des recettes payées par les usagers","Le droit de changer seule tout le contrat"], bonne: 1, explication: "Déléguer la gestion n'efface pas la responsabilité publique." },
      { q: "Contrat de gestion déléguée de 15 ans : quelle évaluation la loi impose-t-elle ?", choix: ["Une évaluation commune au moins tous les cinq ans","Une évaluation unique à la fin du contrat","Une évaluation chaque mois par le juge","Aucune évaluation si le service fonctionne"], bonne: 0, explication: "L'article 19 vise les contrats de plus de dix ans." },
      { q: "Qu'appelle-t-on asymétrie d'information ?", choix: ["Deux usagers paient un tarif différent","Le contrat est rédigé en deux langues","La commune publie trop de documents","Le délégataire en sait plus que celui qui le contrôle"], bonne: 3, explication: "Indicateurs, service de suivi et contrôles sur place réduisent cet écart." },
      { q: "54 tournées manquées avec 1 500 DH de pénalité chacune donnent :", choix: ["54 000 DH","75 000 DH","81 000 DH","90 000 DH"], bonne: 2, explication: "54 × 1 500 = 81 000." },
      { q: "Dans un partenariat public-privé, qui paie principalement le partenaire ?", choix: ["Les seuls usagers, par leurs tarifs","La personne publique, selon la performance","Les banques, pendant toute la durée","Les agents publics transférés"], bonne: 1, explication: "C'est la différence la plus utile avec la gestion déléguée." },
      { q: "Quelle durée ordinaire la loi n° 86-12 prévoit-elle ?", choix: ["De 5 à 30 ans","De 1 à 5 ans","De 30 à 99 ans","Une durée illimitée"], bonne: 0, explication: "Une durée de 50 ans au plus est possible à titre exceptionnel." },
      { q: "Que faut-il faire avant de lancer un partenariat public-privé ?", choix: ["Une vente aux enchères du terrain","Une pétition signée par les usagers","Une loi-cadre propre au projet","Une évaluation préalable qui compare les solutions"], bonne: 3, explication: "Elle examine le coût global, les risques et la performance. Un seuil peut la rendre facultative." },
      { q: "Qui doit porter un risque dans un bon contrat ?", choix: ["Toujours le partenaire privé","Toujours la personne publique","Celui qui peut le réduire au moindre coût","Celui qui a signé en dernier"], bonne: 2, explication: "Un risque mal placé se paie dans le prix ou dans les litiges." },
      { q: "Quel texte engage la réforme des établissements et entreprises publics ?", choix: ["La loi n° 55-19","La loi-cadre n° 50-21","La loi organique n° 64-14","La loi n° 31-13"], bonne: 1, explication: "Elle prévoit regroupements, dissolutions, transformations et nouvelle gouvernance." },
      { q: "Comment le contrat de gestion est-il confié à la société régionale multiservices ?", choix: ["Par entente directe","Par appel d'offres international obligatoire","Par tirage au sort entre les régions","Par décision du tribunal administratif"], bonne: 0, explication: "L'article 5 de la loi n° 83-21 le permet malgré les règles contraires." },
      { q: "Quelle part minimale l'État garde-t-il si une société régionale s'ouvre au privé ?", choix: ["33 %","51 %","100 %","10 %"], bonne: 3, explication: "C'est le seuil de l'article 3 de la loi n° 83-21." },
      { q: "Quelle opération transfère la propriété d'une entreprise publique ?", choix: ["La gestion déléguée","La déconcentration","La privatisation","La mise en régie"], bonne: 2, explication: "La gestion déléguée confie une gestion, pour une durée limitée." },
      { q: "Pourquoi séparer l'État actionnaire et l'État régulateur ?", choix: ["Pour supprimer le contrôle du Parlement","Pour éviter qu'il favorise sa propre entreprise","Pour augmenter le nombre de ministères","Pour rendre les tarifs identiques partout"], bonne: 1, explication: "Celui qui fixe la règle du jeu ne doit pas jouer en même temps." },
    ],
  },
  7: {
    titre: "Probité et contrôle : INPPLC, Médiateur, Cour des comptes",
    description: "Probité et reddition des comptes au Maroc : INPPLC (loi 46-19), Médiateur (loi 14-16), Cour des comptes, juge administratif et exécution des jugements.",
    resume: md`
- Rendre des comptes : **expliquer, être contrôlé, assumer**.
- La loi n° 46-19 retient une définition **large** de la corruption, pénale, administrative et financière.
- Prévention : déclaration du patrimoine (article 158), règle publiée, séparation des tâches, protection de celui qui signale.
- **INPPLC** : articles 36 et 167, loi n° 46-19. Elle reçoit, enquête, recommande, **transmet**. Elle ne juge pas.
- Entrave à l'instance : amende de **10 000 à 100 000 DH**.
- **Médiateur** : article 162, loi n° 14-16. Il veille à la loi **et** à l'équité.
- Première saisine : elle **interrompt** le délai de recours et suspend la prescription ; décision sous **6 mois**.
- L'administration répond au Médiateur en 2 mois, ou 1 mois en urgence.
- **Cour des comptes** (article 147) et **cours régionales** (article 149) : comptes, fautes de gestion, évaluation.
- Juge administratif : annulation, réparation, urgence. Un jugement définitif s'impose à tous (article 126).
- Paiement par l'État : 90 jours, avec un étalement de 4 ans au plus si les crédits manquent ; pas de saisie.
`,
    exercices: md`
### Exercice 2 — Qualifier

1. Un agent invente une « taxe de dossier » de 50 DH et la garde.
2. Une directrice note l'offre de l'entreprise de son mari, sans le dire.
3. Un comptable utilise 20 000 DH de la caisse pour sa voiture.
4. Un homme promet, contre 3 000 DH, d'intervenir auprès d'un « ami bien placé ».

<details><summary>Voir le corrigé</summary>

1. **Concussion** : perception d'une somme non due. Les faits peuvent aussi être examinés sous d'autres qualifications.
2. **Conflit d'intérêts** non déclaré. S'il y a eu avantage prouvé, d'autres infractions sont possibles.
3. **Détournement** de deniers publics.
4. **Trafic d'influence**, même si l'ami n'existe pas : l'influence peut être seulement supposée.

</details>

### Exercice 3 — À quelle porte frapper ?

1. Une pension est versée avec huit mois de retard et l'administration ne répond pas.
2. Un marché communal semble avoir été payé deux fois.
3. Un usager veut faire annuler un arrêté.
4. Un agent demande de l'argent pour délivrer un acte.

<details><summary>Voir le corrigé</summary>

| Situation | Porte | Raison |
|---|---|---|
| 1 | Réclamation, puis **Médiateur** | Retard et injustice dans une relation administrative |
| 2 | **Cour régionale des comptes** | Gestion d'une collectivité ; parquet si infraction |
| 3 | **Tribunal administratif** | Seul le juge annule (ou l'administration elle-même) |
| 4 | **Ministère public** ou instance de probité | Fait de corruption |

</details>

### Exercice 4 — Interrompre ou suspendre

Un délai de 60 jours court depuis 45 jours.

1. Il est **interrompu**. Combien de jours restera-t-il après la reprise ?
2. Il est **suspendu**. Combien ?
3. Lequel des deux protège mieux l'usager ?

<details><summary>Voir le corrigé</summary>

1. **60 jours** : le délai repart à zéro.
2. **15 jours** : il reprend là où il s'était arrêté.
3. L'interruption. C'est l'effet de la première saisine du Médiateur sur les délais de recours. La prescription, elle, est seulement suspendue.

</details>

### Exercice 5 — Lire des chiffres

En 2025, le Médiateur enregistre 9 958 dossiers, dont 6 770 de sa compétence. L'instance de probité reçoit 420 dossiers, dont 212 hors compétence.

1. Calculez les pourcentages utiles.
2. Peut-on conclure que « l'administration va plus mal » ?
3. Proposez une mesure.

<details><summary>Voir le corrigé</summary>

1. Médiateur : 6 770 / 9 958 = **68 %** dans la compétence, donc 32 % en dehors. Instance : 212 / 420 = **50,5 %** hors compétence.
2. **Pas directement.** Une hausse des plaintes peut venir de services moins bons, mais aussi d'une institution mieux connue ou plus facile à saisir. Il faut comparer avec d'autres données : délais, enquêtes, jugements.
3. Un guichet commun d'orientation, ou un court questionnaire en ligne en arabe, en amazighe et en français, qui dirige chacun vers la bonne institution dès le départ.

</details>

### Exercice 6 — Dissertation

« Une administration contrôlée est-elle une administration paralysée ? » Proposez un plan détaillé.

<details><summary>Voir le corrigé</summary>

**Introduction** : l'agent qui craint la signature ne signe plus. Faut-il donc moins contrôler ?

**I. Le contrôle est une condition de la confiance.**
A. Il protège l'argent et l'égalité : articles 1, 147, 154 et 156.
B. Il protège aussi l'agent honnête : une règle claire et une trace écrite prouvent sa bonne foi.

**II. Mal conçu, il ralentit.**
A. Contrôles empilés, qui demandent dix fois la même pièce et cherchent la forme plutôt que le résultat.
B. Des solutions : contrôle fondé sur le risque, audit qui conseille, droit à l'erreur de bonne foi distingué de la fraude, délais imposés aussi au contrôleur.

**Conclusion** : la question n'est pas « combien de contrôles ? » mais « à quoi sert chacun d'eux ? ».

</details>
`,
    qcm: [
      { q: "Quel est l'effet de la première saisine du Médiateur sur le délai de recours ?", choix: ["Elle le réduit de moitié","Elle le supprime pour toujours","Elle l'interrompt","Elle n'a aucun effet"], bonne: 2, explication: "Un nouveau délai entier courra ensuite. La prescription est seulement suspendue." },
      { q: "Que peut faire l'instance de probité après son enquête ?", choix: ["Prononcer une peine de prison","Transmettre le dossier à l'autorité compétente","Annuler l'arrêté contesté","Révoquer elle-même l'agent"], bonne: 1, explication: "Selon le cas : discipline, autorité administrative ou financière, ministère public." },
      { q: "Qui peut signaler un cas de corruption à l'instance de probité ?", choix: ["Toute personne, y compris un fonctionnaire","Les seuls magistrats du parquet","Les seules victimes directes","Les seuls élus locaux"], bonne: 0, explication: "C'est l'article 21 de la loi n° 46-19." },
      { q: "Quel critère ajoute le Médiateur à celui de la légalité ?", choix: ["La rentabilité","L'ancienneté","La popularité","L'équité"], bonne: 3, explication: "Il peut critiquer une décision légale mais injuste dans ses effets." },
      { q: "Quel article de la Constitution consacre le Médiateur ?", choix: ["L'article 147","L'article 158","L'article 162","L'article 126"], bonne: 2, explication: "L'article 147 concerne la Cour des comptes et l'article 158 la déclaration du patrimoine." },
      { q: "Qui contrôle la gestion d'une commune ?", choix: ["La Cour constitutionnelle","La cour régionale des comptes","Le tribunal de commerce","Le Conseil de la concurrence"], bonne: 1, explication: "L'article 149 lui confie le contrôle des collectivités territoriales et de leurs groupements." },
      { q: "Que mesure l'indice de Transparency International ?", choix: ["Une perception de la corruption","Le nombre de condamnations","Le montant des sommes détournées","Le nombre de plaintes déposées"], bonne: 0, explication: "Il repose sur des avis d'experts et d'entreprises. Il ne compte pas les infractions." },
      { q: "Un homme vend une influence supposée auprès d'un directeur. C'est :", choix: ["un détournement","une faute de service","une médiation privée","un trafic d'influence"], bonne: 3, explication: "L'influence peut être réelle ou seulement prétendue." },
      { q: "L'entrave aux missions de l'instance de probité est punie :", choix: ["d'un simple avertissement","d'une amende fixe de 500 DH","d'une amende de 10 000 à 100 000 DH","de la perte de la nationalité"], bonne: 2, explication: "L'article 35 réserve les sanctions pénales plus lourdes." },
      { q: "Dans quel délai l'administration répond-elle au Médiateur en temps normal ?", choix: ["Dix jours","Deux mois","Six mois","Un an"], bonne: 1, explication: "Le délai tombe à un mois en cas d'urgence." },
      { q: "Une affaire est déjà devant le tribunal. Le Médiateur :", choix: ["ne peut pas l'examiner","la juge à la place du tribunal","suspend le procès","nomme un autre juge"], bonne: 0, explication: "L'article 12 de la loi n° 14-16 exclut les affaires soumises à la justice." },
      { q: "L'État manque de crédits pour payer une condamnation. Le paiement :", choix: ["est annulé de plein droit","passe par la saisie de ses bâtiments","est transféré à la commune voisine","s'étale, sans dépasser quatre ans"], bonne: 3, explication: "C'est la règle de l'article 9 de la loi de finances pour 2020." },
      { q: "Noter l'offre de son frère sans le dire constitue d'abord :", choix: ["une concussion","un cas de force majeure","un conflit d'intérêts","une voie de fait"], bonne: 2, explication: "Le risque de partialité suffit, même avant de prouver un avantage." },
    ],
  },
};

export default chapitres;
