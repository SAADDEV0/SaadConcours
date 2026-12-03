// Réglementation et Code des Assurances (S5, filière Banque et assurance, rangée en Techniques de banque et assurance) — compléments par chapitre : description SEO, résumé, exercices 2 et 3, QCM.
const md = String.raw;

const chapitres = {
1: {
titre: "L'opération d'assurance et son cadre juridique",
description: "Code des assurances marocain (loi 17-99) : opération d'assurance, classifications, architecture du code, agrément ACAPS, takaful et réassurance.",
resume: md`
## L'essentiel — L'opération d'assurance et son cadre juridique

- Opération d'assurance (art. 159) : couverture de risques concernant une **personne**, un **bien** ou une **responsabilité**.
- Quatre éléments : **risque** (futur, incertain, indépendant de la volonté de l'assuré), **prime**, **prestation**, **mutualité** (compensation des risques, loi des grands nombres).
- Pas d'assurance d'une chose déjà périe (art. 50) ; jamais de garantie de la **faute intentionnelle ou dolosive** (art. 17).
- Dommages (biens + responsabilité) = **indemnitaires** (art. 39) ; personnes = **forfaitaires** (art. 65).
- Livre I : assurances **terrestres** seulement ; exclus : maritime, assurance-crédit, réassurance (art. 2). Règles **impératives** sauf facultés énumérées (art. 3).
- Code en 5 livres : contrat (1-114), assurances obligatoires (115-157-25), entreprises (158-288), intermédiaires (289-330), dispositions diverses (331 et s.).
- Agrément par l'**ACAPS** (loi 64-12), par catégorie d'opérations (art. 161, 165) ; vie et non-vie dans des sociétés **séparées**, sauf takaful.
- SA (capital ≥ **50 M DH**, art. 171) ou mutuelle (art. 168) ; risques situés au Maroc assurés par des entreprises **agréées au Maroc** (art. 162).
- Takaful : fonds des participants, excédents aux participants, avis conforme du Conseil supérieur des Ouléma (art. 10-1 à 10-3).
- Provisions techniques représentées à l'actif (art. 238), marge de solvabilité (art. 239), privilège des assurés (art. 276) ; réassurance : l'assureur reste **seul responsable** (art. 4).
`,
exercices: md`
### Exercice 2 — Classer des contrats

Pour chaque contrat, indiquez s'il s'agit d'une assurance de dommages (de chose ou de responsabilité) ou de personnes, s'il est indemnitaire ou forfaitaire, et si le livre premier du code s'applique.

1. Une assurance couvrant le stock de dattes d'une coopérative d'Erfoud contre l'incendie.
2. Une assurance garantissant un capital de 200 000 DH à l'épouse d'un fonctionnaire s'il décède avant 60 ans.
3. Une assurance couvrant un médecin contre les réclamations de ses patients.
4. Une assurance de la cargaison d'un navire entre Casablanca et Marseille.
5. Le traité par lequel un assureur marocain cède 40 % de son portefeuille incendie à un réassureur.

<details><summary>Voir le corrigé</summary>

1. Assurance de **dommages**, de **chose** : **indemnitaire** (article 39), livre premier applicable.
2. Assurance de **personnes** (temporaire décès) : **forfaitaire** (article 65), livre premier applicable.
3. Assurance de **dommages**, de **responsabilité** (responsabilité civile professionnelle) : **indemnitaire**, livre premier applicable (articles 61 à 64).
4. Assurance **maritime** : le livre premier **ne s'applique pas** (article 2) ; elle obéit à ses règles propres.
5. **Réassurance** : le livre premier **ne s'applique pas** aux traités de réassurance (article 2) ; l'assureur cédant reste seul responsable envers ses assurés (article 4).

</details>

### Exercice 3 — Une mutuelle takaful

Un groupe d'investisseurs veut lancer une offre d'assurance takaful à Oujda.

1. Quelle différence fondamentale y a-t-il entre une assurance takaful et une assurance classique quant à la personne qui supporte les risques ?
2. À qui reviennent les excédents du fonds ?
3. Quelle instance doit se prononcer sur la conformité des produits ?
4. L'entreprise pourra-t-elle pratiquer à la fois le takaful famille et le takaful dommages ?

<details><summary>Voir le corrigé</summary>

1. Dans l'assurance classique, l'**assureur** prend les risques en charge contre la prime. En takaful, les risques sont supportés par la **collectivité des participants**, réunis dans un fonds, dans la limite de leurs contributions (article 10-2) ; l'entreprise **gère** le fonds.
2. Les **excédents** reviennent aux **participants** et non à l'entreprise gestionnaire (article 10-3).
3. Les opérations takaful reçoivent l'**avis conforme du Conseil supérieur des Ouléma** (article 10-1).
4. **Oui** : la séparation entre la vie et les autres opérations prévue à l'article 165 ne s'applique pas aux entreprises takaful, qui peuvent être agréées pour les deux.

</details>
`,
qcm: [
{ q: "Le code des assurances marocain est issu de la loi :", choix: ["17-99", "103-12", "64-12", "15-95"], bonne: 0, explication: "Loi 17-99 promulguée par le dahir du 3 octobre 2002 ; la loi 64-12 a créé l'ACAPS." },
{ q: "L'agrément des entreprises d'assurances est accordé aujourd'hui par :", choix: ["L'ACAPS", "Bank Al-Maghrib", "L'AMMC", "Le tribunal de commerce"], bonne: 0, explication: "Depuis la loi 64-12, l'Autorité de contrôle des assurances et de la prévoyance sociale délivre l'agrément (article 161)." },
{ q: "L'assurance-vie est une assurance :", choix: ["Forfaitaire", "Indemnitaire", "De responsabilité", "De chose"], bonne: 0, explication: "Les sommes assurées sont fixées par le contrat (article 65)." },
{ q: "Le livre premier du code ne s'applique pas :", choix: ["Aux assurances maritimes", "Aux assurances incendie", "Aux assurances automobiles", "Aux assurances sur la vie"], bonne: 0, explication: "Article 2 : sont exclues les assurances maritimes et fluviales, l'assurance-crédit et la réassurance." },
{ q: "Le capital minimum d'une société anonyme d'assurances est de :", choix: ["50 millions de DH", "3 millions de DH", "10 millions de DH", "200 millions de DH"], bonne: 0, explication: "Article 171, l'Autorité pouvant exiger davantage selon les opérations." },
{ q: "Quand l'assureur se réassure :", choix: ["Il reste seul responsable envers l'assuré", "Le réassureur devient débiteur direct de l'assuré", "L'assuré doit consentir au traité", "La prime de l'assuré diminue de plein droit"], bonne: 0, explication: "Article 4 du code." },
{ q: "Une même entreprise classique peut-elle être agréée pour l'assurance-vie et l'assurance automobile ?", choix: ["Non, sauf en takaful", "Oui, sans condition", "Oui, si son capital dépasse 100 millions de DH", "Oui, avec l'accord du ministre de l'intérieur"], bonne: 0, explication: "Article 165 : séparation de la vie et capitalisation des autres opérations." },
{ q: "Dans l'assurance takaful, les excédents du fonds reviennent :", choix: ["Aux participants", "Aux actionnaires de l'entreprise gestionnaire", "À l'État", "Au réassureur"], bonne: 0, explication: "Article 10-3 du code." },
{ q: "Les règles du livre premier sont :", choix: ["Impératives, sauf les facultés énumérées par la loi", "Supplétives de volonté", "Applicables seulement aux particuliers", "Facultatives pour les grandes entreprises"], bonne: 0, explication: "Article 3 : elles ne peuvent être modifiées par convention, sauf celles qui donnent une simple faculté." },
{ q: "Les assurés et bénéficiaires ont sur l'actif de l'entreprise d'assurances :", choix: ["Un privilège", "Aucun droit particulier", "Un droit de propriété", "Une hypothèque légale sur les immeubles du dirigeant"], bonne: 0, explication: "Article 276 du code." },
],
},
2: {
titre: "La formation et la vie du contrat d'assurance",
description: "Contrat d'assurance au Maroc : proposition, police, note de couverture, résiliation annuelle, non-paiement de la prime, aggravation du risque.",
resume: md`
## L'essentiel — La formation et la vie du contrat d'assurance

- Information préalable : projet de contrat ou **notice d'information** (art. 10).
- La **proposition n'engage ni l'assuré ni l'assureur** ; une demande de prolongation, modification ou remise en vigueur par lettre recommandée est acceptée faute de refus dans les **10 jours** (sauf vie).
- Contrat **écrit**, en caractères apparents ; modifications par **avenant** ; **note de couverture** avant la police (art. 11).
- Mentions obligatoires (art. 12), rappel de la règle proportionnelle et de la prescription (art. 13) ; nullités, déchéances et exclusions en caractères **très apparents** (art. 14).
- **Exclusion** : le risque n'est pas couvert dès l'origine ; **déchéance** : perte du droit à indemnité pour manquement après sinistre.
- **Résiliation annuelle** par chacune des parties, préavis de **30 à 90 jours** (art. 6) ; tacite reconduction ≤ **1 an** (art. 7).
- Non-paiement : impayé **10 jours** après l'échéance → **mise en demeure** recommandée → **suspension 20 jours** après l'envoi → **résiliation** au **30e jour** (art. 21 à 23) ; délais doublés à l'étranger.
- Délais **francs** (art. 331) ; reprise de la garantie à **midi le lendemain** du paiement ; clause réduisant les délais réputée non écrite.
- Aggravation : déclaration **préalable** (fait de l'assuré) ou sous **8 jours** ; l'assureur résilie ou propose une nouvelle prime (art. 24). Diminution : baisse de prime ou résiliation après 20 jours (art. 25).
- Décès de l'assuré, vente de la chose : l'assurance continue (art. 28) ; vente d'un véhicule : résiliation **de plein droit** (art. 29).
`,
exercices: md`
### Exercice 2 — Un calendrier de non-paiement

M. Bennani, assuré en multirisque habitation, n'a pas payé sa prime échue le 1er mai 2026. L'assureur lui envoie une mise en demeure régulière par lettre recommandée le 20 mai 2026.

1. À partir de quelle date la garantie est-elle suspendue ? À partir de quelle date la résiliation peut-elle prendre effet ?
2. Même question si M. Bennani réside à l'étranger.
3. Un cambriolage a lieu le 12 juin 2026 (M. Bennani réside au Maroc). Est-il garanti ?
4. M. Bennani paie le 15 juin à 10 heures. Un dégât des eaux survient le 15 juin à 18 heures, puis un second le 17 juin. Lesquels sont garantis ?

<details><summary>Voir le corrigé</summary>

1. Les délais sont **francs** (article 331) : on ne compte pas le jour de l'envoi. Le délai de 20 jours court du 21 mai au 9 juin : la garantie est **suspendue à partir du 10 juin 2026**. Le délai de 30 jours court du 21 mai au 19 juin : la résiliation peut prendre effet **à partir du 20 juin 2026** (articles 21 et 23).
2. Le délai de 20 jours est **doublé** : 40 jours, du 21 mai au 29 juin, suspension à partir du **30 juin** ; résiliation au 50e jour, soit à partir du **10 juillet 2026**.
3. Le 12 juin, la garantie est suspendue depuis le 10 juin : le cambriolage **n'est pas garanti**.
4. Le contrat reprend ses effets **à midi le lendemain** du paiement, soit le 16 juin à midi (article 21). Le sinistre du 15 juin à 18 heures **n'est pas garanti** ; celui du 17 juin **est garanti**.

</details>

### Exercice 3 — La vie du contrat

1. Mme Alaoui a souscrit le 1er janvier 2025 une assurance de son local commercial pour cinq ans. Elle veut résilier au 1er janvier 2027. Le peut-elle, et comment ?
2. M. Tazi vend sa voiture le 10 mars ; elle est immatriculée au nom de l'acheteur le 20 mars. Que devient son contrat ?
3. Une demande de modification envoyée par lettre recommandée le 1er avril reste sans réponse de l'assureur. Quelle est sa valeur au 15 avril ?
4. Un artisan transforme son garage en atelier de peinture au pistolet sans prévenir son assureur. Quelles règles a-t-il méconnues ?

<details><summary>Voir le corrigé</summary>

1. **Oui** : malgré la durée de cinq ans, l'assuré a le droit de se retirer à l'expiration de chaque période d'**un an** (article 6), avec le préavis prévu au contrat (entre 30 et 90 jours). Elle résilie par lettre recommandée, déclaration contre récépissé, acte extrajudiciaire ou tout autre moyen prévu au contrat (article 8).
2. Le contrat est **résilié de plein droit** à la date d'**immatriculation** au nom du nouveau propriétaire, le 20 mars ; la prime non courue lui est remboursée, ou la garantie peut être transférée sur un autre véhicule (article 29).
3. Une proposition de **modification** faite par lettre recommandée est **réputée acceptée** si l'assureur ne la refuse pas dans les **10 jours** (article 10). Au 15 avril, les 10 jours sont expirés : la modification est acquise (hors assurance-vie).
4. L'aggravation résulte de son **fait** : il devait la déclarer **préalablement** par lettre recommandée (article 24). En ne le faisant pas, il s'expose aux sanctions de la déclaration inexacte : nullité s'il est de mauvaise foi (article 30), réduction proportionnelle de l'indemnité sinon (article 31).

</details>
`,
qcm: [
{ q: "La proposition d'assurance :", choix: ["N'engage ni l'assuré ni l'assureur", "Engage l'assureur dès sa réception", "Engage l'assuré seul", "Vaut contrat définitif"], bonne: 0, explication: "Article 10 : seul le contrat constate l'engagement des parties." },
{ q: "Le document provisoire qui garantit l'assuré avant l'établissement de la police est :", choix: ["La note de couverture", "L'avenant", "La quittance", "Le constat amiable"], bonne: 0, explication: "La note de couverture engage les parties en attendant la police." },
{ q: "Toute modification du contrat d'assurance est constatée par :", choix: ["Un avenant signé", "Un simple appel téléphonique", "Une mention sur la quittance", "Un acte notarié obligatoire"], bonne: 0, explication: "Article 11 du code." },
{ q: "En dehors de l'assurance-vie, chaque partie peut résilier le contrat :", choix: ["À l'expiration de chaque période d'un an", "Seulement au terme fixé par la police", "Tous les cinq ans", "Seulement après un sinistre"], bonne: 0, explication: "Article 6, avec un préavis de 30 à 90 jours." },
{ q: "En cas de non-paiement, la garantie est suspendue :", choix: ["20 jours après l'envoi de la mise en demeure", "Le lendemain de l'échéance", "10 jours après l'échéance", "60 jours après l'échéance"], bonne: 0, explication: "Article 21 : 20 jours après la mise en demeure, elle-même possible 10 jours après l'échéance." },
{ q: "Après la suspension, le contrat reprend ses effets :", choix: ["À midi le lendemain du paiement", "Le jour même du paiement", "Trente jours après le paiement", "À la prochaine échéance annuelle"], bonne: 0, explication: "Article 21 du code." },
{ q: "Les délais du code des assurances sont :", choix: ["Des délais francs", "Des délais comptés en heures", "Des délais à compter de l'échéance de la prime", "Librement réductibles par le contrat"], bonne: 0, explication: "Article 331 : ni le jour de départ ni le dernier jour ne sont comptés." },
{ q: "Une aggravation du risque qui ne résulte pas du fait de l'assuré doit être déclarée :", choix: ["Dans les 8 jours où il en a connaissance", "Préalablement", "Dans les 60 jours", "À la prochaine échéance"], bonne: 0, explication: "Article 24 du code." },
{ q: "La vente d'un véhicule assuré entraîne :", choix: ["La résiliation de plein droit à l'immatriculation au nom de l'acquéreur", "Le transfert automatique du contrat à l'acquéreur", "La nullité du contrat depuis l'origine", "La suspension pendant un an"], bonne: 0, explication: "Article 29 du code." },
{ q: "La tacite reconduction ne peut pas porter la prorogation au-delà de :", choix: ["Un an", "Six mois", "Trois ans", "Dix ans"], bonne: 0, explication: "Article 7 du code." },
],
},
3: {
titre: "Les obligations de l'assuré, les nullités et la prescription",
description: "Obligations de l'assuré, fausse déclaration intentionnelle (nullité) ou de bonne foi (réduction proportionnelle), clauses interdites et prescription.",
resume: md`
## L'essentiel — Les obligations de l'assuré, les nullités et la prescription

- Obligations de l'assuré (art. 20) : payer la prime, **déclarer exactement** le risque, déclarer les éléments d'une prime variable, les **aggravations**, et tout **sinistre sous 5 jours**.
- Délais non réductibles ; **60 jours** pour un événement catastrophique (art. 64-5), **48 heures** pour la mortalité du bétail (art. 57).
- L'assureur garantit le **cas fortuit** et la **faute non intentionnelle**, jamais la faute intentionnelle ou dolosive (art. 17).
- Fausse déclaration **intentionnelle** : **nullité**, même sans influence sur le sinistre ; primes acquises à l'assureur (art. 30).
- Sans mauvaise foi établie : avant sinistre, **prime augmentée** ou **résiliation** (10 jours) ; après sinistre, **réduction proportionnelle** (art. 31).
- $\text{Indemnité réduite} = \text{Dommage} \times \frac{\text{Prime payée}}{\text{Prime due}}$
- Prime sur salaires ou chiffre d'affaires : indemnité d'au plus **20 % de la prime omise** (art. 32).
- Clauses nulles (art. 35) : déchéance pour violation des lois (sauf crime ou délit intentionnel), déchéance pour **simple retard**, arbitrage non accepté expressément.
- Prescription (art. 36) : **2 ans** ; **5 ans** en assurances de personnes ; **10 ans** en vie avec bénéficiaire distinct ; jamais abrégée (art. 37) ; interrompue par lettre recommandée avec accusé de réception ou désignation d'experts (art. 38).
`,
exercices: md`
### Exercice 2 — Calculer une indemnité réduite

La société Oasis Textile (Fès) a assuré ses ateliers pour une prime annuelle de 4 500 DH. Elle a omis, sans mauvaise foi, de déclarer une chaudière au fioul ; avec cette chaudière, la prime aurait été de 6 000 DH. Un sinistre cause un dommage indemnisable de 80 000 DH.

1. Calculez l'indemnité.
2. Le contrat d'assurance accidents du travail de la société est calculé sur la masse salariale. Elle a déclaré 600 000 DH de salaires au lieu de 750 000 DH ; au taux de 2 %, quelle est la prime omise et quelle indemnité supplémentaire au maximum le contrat peut-il prévoir ?

<details><summary>Voir le corrigé</summary>

1. Omission **de bonne foi** découverte **après** sinistre : réduction proportionnelle (article 31).

$$80\,000 \times \frac{4\,500}{6\,000} = 80\,000 \times 0{,}75 = 60\,000 \text{ DH}$$

2. Salaires omis : $750\,000 - 600\,000 = 150\,000$ DH ; prime omise : $150\,000 \times 2\,\% = 3\,000$ DH. Le contrat peut prévoir que l'assurée paie, en plus de cette prime, une indemnité d'au plus **20 %** de la prime omise, soit au maximum $3\,000 \times 20\,\% = 600$ DH (article 32). Si l'erreur était frauduleuse, l'assureur pourrait répéter les sinistres payés.

</details>

### Exercice 3 — Clauses et prescription

1. Un contrat incendie prévoit la déchéance de l'assuré « en cas d'infraction à la réglementation sur le stockage ». L'assuré stockait par négligence des bouteilles de gaz au-delà de la limite. La clause joue-t-elle ?
2. Un contrat prévoit que tout litige sera tranché par un arbitre ; l'assuré n'a jamais accepté expressément cette clause. Peut-il saisir le tribunal ?
3. Un sinistre survient le 10 janvier 2024 ; l'assuré n'agit que le 20 février 2026. Il n'a envoyé aucune lettre recommandée. Son action est-elle recevable ?
4. La bénéficiaire d'une assurance-vie, distincte du souscripteur, réclame le capital 7 ans après le décès de l'assuré. Est-elle dans les délais ?

<details><summary>Voir le corrigé</summary>

1. **Non**, sauf si la violation constitue un **crime ou un délit intentionnel** : la clause frappant de déchéance l'assuré pour **violation des lois ou règlements** est nulle (article 35). Une négligence ne suffit pas.
2. **Oui** : la clause compromissoire non **expressément acceptée** lors de la souscription est nulle (article 35).
3. **Non** : plus de **2 ans** se sont écoulés depuis le sinistre (article 36), sans cause d'interruption (article 38). L'action est prescrite.
4. **Oui** : en assurance sur la vie, lorsque le bénéficiaire est distinct du souscripteur, la prescription est de **10 ans** (article 36).

</details>
`,
qcm: [
{ q: "Le délai de droit commun pour déclarer un sinistre est de :", choix: ["5 jours", "48 heures", "30 jours", "60 jours"], bonne: 0, explication: "Article 20 ; 48 heures pour la mortalité du bétail, 60 jours pour les événements catastrophiques." },
{ q: "Une fausse déclaration intentionnelle du risque entraîne :", choix: ["La nullité du contrat", "La réduction proportionnelle de l'indemnité", "Une simple amende", "Une augmentation de prime"], bonne: 0, explication: "Article 30, même si le risque omis a été sans influence sur le sinistre." },
{ q: "Après une nullité pour fausse déclaration intentionnelle, les primes payées :", choix: ["Restent acquises à l'assureur", "Sont intégralement restituées", "Sont versées au Fonds de garantie", "Sont partagées par moitié"], bonne: 0, explication: "Article 30 du code." },
{ q: "Une omission de bonne foi découverte après sinistre entraîne :", choix: ["La réduction de l'indemnité selon le rapport des primes", "La nullité du contrat", "Le paiement intégral sans réduction", "La réduction selon le rapport des capitaux"], bonne: 0, explication: "Article 31 du code." },
{ q: "Prime payée 3 000 DH, prime due 4 000 DH, dommage 40 000 DH, bonne foi : l'indemnité est de :", choix: ["30 000 DH", "40 000 DH", "10 000 DH", "0 DH"], bonne: 0, explication: "40 000 x 3 000 / 4 000 = 30 000 DH." },
{ q: "Qui doit prouver la mauvaise foi de l'assuré ?", choix: ["L'assureur", "L'assuré", "L'expert", "Le juge d'office, sans preuve"], bonne: 0, explication: "À défaut de preuve de l'intention, c'est l'article 31 qui s'applique." },
{ q: "Est nulle la clause de déchéance pour :", choix: ["Simple retard dans la production de pièces", "Fraude dans la déclaration du sinistre", "Défaut de paiement après mise en demeure", "Faute intentionnelle de l'assuré"], bonne: 0, explication: "Article 35 : l'assureur peut seulement réclamer une indemnité proportionnée au préjudice." },
{ q: "La prescription de droit commun des actions dérivant du contrat d'assurance est de :", choix: ["2 ans", "5 ans", "10 ans", "15 ans"], bonne: 0, explication: "Article 36 ; 5 ans pour les assurances de personnes." },
{ q: "En assurance-vie avec un bénéficiaire distinct du souscripteur, la prescription est de :", choix: ["10 ans", "2 ans", "5 ans", "30 ans"], bonne: 0, explication: "Article 36 du code." },
{ q: "Une clause qui réduit la prescription à un an est :", choix: ["Interdite", "Valable si elle est en caractères très apparents", "Valable en assurance de dommages seulement", "Valable avec l'accord de l'ACAPS"], bonne: 0, explication: "Article 37 : la durée de la prescription ne peut être abrégée." },
],
},
4: {
titre: "Les assurances de dommages",
description: "Assurances de dommages au Maroc : principe indemnitaire, surassurance, règle proportionnelle de capitaux, cumul d'assurances, subrogation et EVCAT.",
resume: md`
## L'essentiel — Les assurances de dommages

- Principe **indemnitaire** : l'indemnité ne dépasse pas la **valeur de la chose au jour du sinistre** (art. 39) ; **franchise** possible.
- Tout intérêt à la conservation d'une chose peut être assuré (art. 40).
- **Surassurance** : avec fraude, nullité et dommages et intérêts ; sans fraude, contrat valable jusqu'à la valeur réelle (art. 41).
- **Sous-assurance** : règle proportionnelle de **capitaux** (art. 43), sauf clause contraire.
- $\text{Indemnité} = \text{Dommage} \times \frac{\text{Capital assuré}}{\text{Valeur réelle}}$
- **Cumul** (art. 42) : informer chaque assureur ; sans fraude, indemnité totale ≤ dommage ; l'assuré choisit son assureur ; part de chacun = indemnité × (ce qu'il aurait payé seul ÷ total de ces montants).
- Exclusions légales : **vice propre** (art. 44), guerre et émeutes sauf convention contraire (art. 45).
- **Subrogation** de l'assureur contre le tiers responsable (art. 47), **sauf contre les proches et préposés**, hors malveillance.
- Incendie : dommages de secours et sauvetage couverts, cataclysmes exclus sauf convention (art. 51 à 56).
- Responsabilité : réclamation du tiers (art. 61), indemnité réservée à la **victime** (art. 62), frais de procès à l'assureur (art. 63).
- **EVCAT** (loi 110-14) : garantie réputée incluse dans les contrats de dommages aux biens et de RC automobile ; déclaration sous **60 jours** ; plafonds minimaux 2 Md DH par événement et 4 Md DH par an (naturel), 300 M DH et 600 M DH (action humaine) ; **FSEC** pour les non-assurés.
`,
exercices: md`
### Exercice 2 — Règle proportionnelle et cumul

1. Un hangar agricole valant 1 200 000 DH est assuré pour 900 000 DH, avec une franchise de 5 000 DH par sinistre. Une tempête cause 300 000 DH de dommages. Calculez l'indemnité.
2. Un matériel de 400 000 DH est assuré, sans fraude, chez l'assureur A pour 300 000 DH et chez l'assureur B pour 200 000 DH. Il est entièrement détruit. Combien l'assuré peut-il recevoir au total ? Comment A et B se répartissent-ils la charge ?
3. Le même matériel aurait été assuré pour 600 000 DH chez un seul assureur, sans fraude. Combien l'assuré reçoit-il ?

<details><summary>Voir le corrigé</summary>

1. Sous-assurance : règle proportionnelle de capitaux (article 43).

$$300\,000 \times \frac{900\,000}{1\,200\,000} = 300\,000 \times 0{,}75 = 225\,000 \text{ DH}$$

Après franchise : $225\,000 - 5\,000 = 220\,000$ DH.

2. Perte totale : seul, A aurait payé 300 000 DH et B 200 000 DH. L'indemnité totale ne peut pas dépasser le dommage : **400 000 DH** (article 42). Répartition : A supporte $400\,000 \times \frac{300\,000}{500\,000} = 240\,000$ DH, B supporte $400\,000 \times \frac{200\,000}{500\,000} = 160\,000$ DH.

3. **Surassurance sans fraude** : le contrat ne vaut que jusqu'à la valeur réelle (article 41) ; l'assuré reçoit **400 000 DH**.

</details>

### Exercice 3 — Subrogation et catastrophe

1. Le fils de M. Rami, qui vit chez lui, provoque par imprudence l'incendie de la maison familiale. L'assureur, après avoir indemnisé, peut-il agir contre lui ? Et s'il avait mis le feu volontairement ?
2. Un voisin a causé un dégât des eaux chez Mme Fassi. Avant que l'assureur ne l'indemnise, elle signe une renonciation à tout recours contre ce voisin. Conséquence ?
3. Une inondation déclarée événement catastrophique endommage le commerce de M. Ouazzani, assuré en multirisque. Son contrat ne mentionne pas l'EVCAT. Est-il couvert ? Dans quel délai doit-il déclarer le sinistre ?

<details><summary>Voir le corrigé</summary>

1. **Non** : l'assureur n'a aucun recours contre les **descendants** et les personnes vivant au foyer de l'assuré (article 47). En revanche, en cas de **malveillance** (incendie volontaire), le recours est possible.
2. Par son fait, la **subrogation** ne peut plus s'opérer : l'assureur peut être **déchargé**, en tout ou en partie, de sa garantie (article 47).
3. **Oui** : un contrat de dommages aux biens est **réputé** comporter la garantie contre les conséquences d'événements catastrophiques (article 64-1, loi 110-14). Il doit aviser l'assureur au plus tard dans les **60 jours** de la survenance (article 64-5), sauf impossibilité absolue, motif légitime, cas fortuit ou force majeure.

</details>
`,
qcm: [
{ q: "Dans l'assurance de biens, l'indemnité ne peut pas dépasser :", choix: ["La valeur de la chose au jour du sinistre", "Le capital assuré multiplié par deux", "La valeur à neuf dans tous les cas", "Le prix d'achat initial"], bonne: 0, explication: "Article 39 : contrat d'indemnité." },
{ q: "En cas de surassurance sans fraude, le contrat est :", choix: ["Valable jusqu'à la valeur réelle", "Nul", "Valable pour le capital entier", "Résilié de plein droit"], bonne: 0, explication: "Article 41 du code." },
{ q: "Valeur 500 000 DH, capital 400 000 DH, dommage 100 000 DH : l'indemnité est de :", choix: ["80 000 DH", "100 000 DH", "125 000 DH", "400 000 DH"], bonne: 0, explication: "100 000 x 400 000 / 500 000 = 80 000 DH (article 43)." },
{ q: "La règle proportionnelle de capitaux sanctionne :", choix: ["Une sous-évaluation de la chose assurée", "Une fausse déclaration intentionnelle", "Un retard de paiement de la prime", "Une aggravation du risque"], bonne: 0, explication: "Article 43 ; la fausse déclaration relève des articles 30 et 31." },
{ q: "En cas de cumul d'assurances sans fraude, l'assuré :", choix: ["S'adresse à l'assureur de son choix, sans dépasser le dommage", "Additionne toutes les garanties", "Ne reçoit rien", "Doit poursuivre tous les assureurs à la fois"], bonne: 0, explication: "Article 42 du code." },
{ q: "L'assureur n'a aucun recours, sauf malveillance, contre :", choix: ["Le conjoint de l'assuré", "Un voisin négligent", "Un transporteur", "Une entreprise de travaux"], bonne: 0, explication: "Article 47 : conjoint, ascendants, descendants, préposés, personnes vivant au foyer." },
{ q: "Sauf convention contraire, l'assureur ne garantit pas les dommages dus :", choix: ["À la guerre", "À un incendie accidentel", "À un dégât des eaux", "À la foudre"], bonne: 0, explication: "Article 45 du code." },
{ q: "Dans l'assurance de responsabilité, l'assureur doit payer l'indemnité :", choix: ["Au tiers lésé", "À l'assuré", "Aux créanciers de l'assuré", "Au Fonds de garantie"], bonne: 0, explication: "Article 62 : tant que le tiers n'a pas été désintéressé." },
{ q: "Le délai pour déclarer un événement catastrophique est de :", choix: ["60 jours", "5 jours", "48 heures", "1 an"], bonne: 0, explication: "Article 64-5, modifié par la loi 43-24 de 2024." },
{ q: "Le fonds qui indemnise les victimes non assurées d'événements catastrophiques est :", choix: ["Le FSEC", "Le FGAC", "La CDG", "Le Fonds Hassan II"], bonne: 0, explication: "Fonds de solidarité contre les événements catastrophiques, créé par la loi 110-14." },
],
},
5: {
titre: "Les assurances de personnes",
description: "Assurance-vie au Maroc : caractère forfaitaire, consentement de l'assuré, mineurs, bénéficiaire hors succession, réduction, rachat et erreur sur l'âge.",
resume: md`
## L'essentiel — Les assurances de personnes

- Sommes **forfaitaires**, fixées par le contrat (art. 65) ; **pas de subrogation** contre le tiers responsable (art. 66), sauf prestations indemnitaires.
- Takaful famille : désignation des bénéficiaires conforme aux règles de **succession, testament, donation** (art. 66-1).
- Assurance décès sur un tiers : **consentement écrit** de l'assuré avec la somme (art. 68) ; **interdite** sur un mineur de moins de **12 ans** (art. 69) ; dès 12 ans, autorisation du représentant + consentement du mineur (art. 70).
- Contrat **à ordre** possible, jamais **au porteur** (art. 73) ; information annuelle (art. 72) ; démarchage : **15 jours** pour renoncer (art. 97).
- Bénéficiaire désigné par avenant ou testament (art. 75) ; acceptation = **irrévocabilité** (art. 76) ; capital **hors succession** (art. 79) ; créanciers : seulement les **primes exagérées** (art. 80).
- Bénéficiaire meurtrier : perd son droit ; provision versée au souscripteur ou à ses héritiers si les primes ont été payées pendant au moins 3 ans (art. 92).
- **Pas d'action** en paiement des primes (art. 85) ; impayé : lettre après 10 jours, résiliation ou réduction 20 jours après (art. 86).
- **Réduction** obligatoire après **3 primes annuelles** (art. 87) ; **rachat** obligatoire sur demande (art. 89) ; ni réduction ni rachat en **temporaire décès** (art. 90, 91).
- Erreur sur l'âge : nullité seulement hors tarif ; sinon $\text{Capital} \times \frac{\text{Prime payée}}{\text{Prime due}}$ ou restitution du trop-perçu (art. 94).
- Fausse déclaration intentionnelle : versement de la **provision mathématique** (art. 95).
- Unités de compte (art. 98), participation aux bénéfices (art. 100), assurances populaires (art. 101), assurance de groupe : notice, exclusion encadrée, aucune rétribution du souscripteur (art. 103 à 109).
`,
exercices: md`
### Exercice 2 — L'erreur sur l'âge

Deux assurés ont souscrit chez Vie Atlas un capital décès de 300 000 DH.

1. M. Idrissi s'est rajeuni : il a payé une prime annuelle de 5 400 DH au lieu de 6 000 DH correspondant à son âge réel, qui reste dans les limites du tarif. Quel capital sera versé ?
2. Mme Berrada s'est vieillie par erreur : elle a payé 9 000 DH par an pendant 4 ans au lieu de 7 500 DH. Que doit faire l'assureur ?
3. Que se passerait-il si l'âge réel de M. Idrissi était en dehors des limites d'âge du tarif ?

<details><summary>Voir le corrigé</summary>

1. Prime payée inférieure à la prime due : le capital est **réduit en proportion** (article 94).

$$300\,000 \times \frac{5\,400}{6\,000} = 300\,000 \times 0{,}9 = 270\,000 \text{ DH}$$

2. Prime trop forte : l'assureur **restitue** la portion de prime reçue en trop, **sans intérêts** (article 94) : $(9\,000 - 7\,500) \times 4 = 6\,000$ DH. Le capital de 300 000 DH est maintenu.
3. L'erreur sur l'âge entraîne la **nullité** lorsque l'âge véritable est **en dehors des limites** fixées par les tarifs de l'assureur (article 94).

</details>

### Exercice 3 — Le bénéficiaire

M. Kettani a souscrit une assurance-vie de 500 000 DH et désigné sa nièce Salma comme bénéficiaire. Salma a accepté par écrit en 2024.

1. En 2026, M. Kettani veut remplacer Salma par son fils. Le peut-il ?
2. Au décès de M. Kettani, ses héritiers soutiennent que le capital doit être partagé selon les règles successorales. Ont-ils raison ?
3. Salma est condamnée comme complice du meurtre de M. Kettani. Que devient le capital, sachant que les primes ont été payées pendant 6 ans ?
4. Un démarcheur a fait souscrire à M. Kettani, chez lui, un second contrat il y a 10 jours. Peut-il y renoncer ?

<details><summary>Voir le corrigé</summary>

1. **Non** : l'**acceptation** du bénéficiaire rend sa désignation **irrévocable** (article 76).
2. **Non** : le capital payable à un **bénéficiaire déterminé** ne fait pas partie de la succession (article 79). Seul un contrat takaful famille obéirait aux règles successorales (article 66-1).
3. Le contrat cesse d'avoir effet à l'égard de Salma (article 92). Les primes ayant été payées pendant **au moins 3 ans**, l'assureur verse la **provision mathématique** correspondant à sa part aux héritiers du souscripteur.
4. **Oui** : en cas de démarchage, il dispose d'au moins **15 jours** à compter de la souscription pour dénoncer son engagement, avec restitution intégrale des sommes versées et sans dommages et intérêts (article 97).

</details>
`,
qcm: [
{ q: "Dans les assurances de personnes, l'assureur qui a payé :", choix: ["N'est pas subrogé contre le tiers responsable", "Est subrogé de plein droit", "Peut se retourner contre les héritiers", "Peut récupérer le capital auprès du bénéficiaire"], bonne: 0, explication: "Article 66 du code." },
{ q: "Une assurance en cas de décès souscrite par un tiers exige :", choix: ["Le consentement écrit de l'assuré avec la somme assurée", "L'accord de l'ACAPS", "Un acte notarié", "L'accord des héritiers de l'assuré"], bonne: 0, explication: "Article 68 du code." },
{ q: "Il est interdit de contracter une assurance en cas de décès sur la tête d'un mineur de moins de :", choix: ["12 ans", "18 ans", "16 ans", "7 ans"], bonne: 0, explication: "Article 69 du code." },
{ q: "Le capital payable au décès à un bénéficiaire déterminé :", choix: ["Ne fait pas partie de la succession", "Est partagé entre les héritiers", "Revient à l'État", "Est saisissable par tous les créanciers"], bonne: 0, explication: "Article 79 du code." },
{ q: "La désignation du bénéficiaire devient irrévocable :", choix: ["Par son acceptation", "Dès la signature du contrat", "Au décès des parents du souscripteur", "Après dix ans"], bonne: 0, explication: "Article 76 du code." },
{ q: "En assurance-vie, l'assureur peut-il agir en justice pour obtenir le paiement des primes ?", choix: ["Non", "Oui, toujours", "Oui, après trois primes", "Oui, si le contrat est à ordre"], bonne: 0, explication: "Article 85 du code." },
{ q: "La réduction est obligatoire pour un contrat vie entière dès que l'assuré a payé :", choix: ["3 primes annuelles", "1 prime annuelle", "10 primes annuelles", "La moitié des primes"], bonne: 0, explication: "Article 87 du code." },
{ q: "Ne comporte pas de rachat :", choix: ["L'assurance temporaire en cas de décès", "L'assurance mixte", "L'assurance vie entière", "Le contrat de capitalisation"], bonne: 0, explication: "Article 91 du code." },
{ q: "Après un démarchage à domicile, le souscripteur d'une assurance-vie peut renoncer pendant au moins :", choix: ["15 jours", "48 heures", "30 jours", "3 mois"], bonne: 0, explication: "Article 97 du code." },
{ q: "Capital 200 000 DH, prime payée 4 000 DH, prime due selon l'âge réel 5 000 DH : le capital versé est de :", choix: ["160 000 DH", "200 000 DH", "250 000 DH", "40 000 DH"], bonne: 0, explication: "200 000 x 4 000 / 5 000 = 160 000 DH (article 94)." },
],
},
6: {
titre: "Les assurances obligatoires, les intermédiaires et le contrôle",
description: "Assurance automobile obligatoire, FGAC, agents, courtiers, bancassurance et pouvoirs de contrôle et de sanction de l'ACAPS dans le code des assurances.",
resume: md`
## L'essentiel — Les assurances obligatoires, les intermédiaires et le contrôle

- Assurances obligatoires du livre II : **chasse** (art. 115), **automobile** (art. 120 et s.), **construction** (art. 157-1 et s.).
- RC automobile obligatoire pour tout véhicule terrestre à moteur (art. 120) ; couvre souscripteur, propriétaire et conducteur autorisé (art. 122).
- Refus d'assurer : l'**ACAPS** fixe la prime que l'assureur est tenu d'accepter (art. 120).
- Minimum de garantie (art. 123) : **50 M DH** par véhicule et par événement ; **25 M DH** pour un deux-roues ≤ 2 CV ; transport payant de voyageurs : max(**1 M DH × places** ; 50 M DH).
- Exclus (art. 124) : souscripteur, propriétaire, gardien, **conducteur**, salariés de l'assuré en service.
- Déchéances **inopposables aux victimes**, l'assureur paie puis exerce une action en remboursement ; sauf **suspension régulière pour non-paiement** (art. 125).
- Défaut d'assurance : **1 à 6 mois** et **1 200 à 6 000 DH** (art. 131).
- **FGAC** (1955) : dommages corporels quand le responsable est **inconnu** ou **non assuré et insolvable** (art. 134).
- Intermédiaires agréés par l'ACAPS (art. 304) : **agent** (mandataire de l'assureur, au plus 2 compagnies, art. 292) ; **courtier** (représente le client, encaissement libératoire si autorisé, art. 297) ; **démarcheur** (pas intermédiaire, art. 290).
- **Bancassurance** limitée aux assurances de personnes, à l'assistance et à l'assurance-crédit (art. 306).
- ACAPS : provisions et solvabilité (art. 238 à 240), audit (art. 249), amende de **1 000 DH par jour** de retard (art. 278), sanctions de l'avertissement au **retrait d'agrément** (art. 279).
`,
exercices: md`
### Exercice 2 — Le minimum de garantie automobile

Une société de transport touristique de Marrakech exploite un autocar de 40 places, un car de 60 places et loue des scooters de 2 CV.

1. Quel minimum de garantie doit couvrir la responsabilité de la société envers les **passagers** de l'autocar ? Et pour le car de 60 places ?
2. Quel minimum pour les tiers non transportés ?
3. Quel minimum pour les scooters ?
4. Un client loue un scooter et se blesse seul en tombant. L'assurance obligatoire le couvre-t-elle ?

<details><summary>Voir le corrigé</summary>

1. Pour les personnes transportées à titre onéreux, le minimum est le plus élevé de 1 million de DH par place et de 50 millions de DH (article 123). Autocar : $1\,000\,000 \times 40 = 40\,000\,000$ DH, inférieur à 50 millions : **50 millions de DH**. Car de 60 places : $1\,000\,000 \times 60 =$ **60 millions de DH**.
2. Tiers non transportés : au moins **50 millions de DH** par véhicule et par événement.
3. Deux-roues d'une puissance fiscale n'excédant pas 2 CV : **25 millions de DH**.
4. **Non** : le **conducteur** est exclu de l'assurance obligatoire (article 124). Il n'est couvert que par une garantie facultative.

</details>

### Exercice 3 — Intermédiaires et bancassurance

1. M. Amrani, agent d'Atlas Assurances, veut devenir aussi agent de deux autres compagnies. Le peut-il ?
2. Il est par ailleurs comptable salarié d'une entreprise industrielle. Est-ce compatible ?
3. Une banque propose à ses clients une assurance incendie de leur maison. Est-ce permis ?
4. Une jeune diplômée titulaire d'une licence veut devenir intermédiaire d'assurances. Quelles conditions doit-elle remplir ?

<details><summary>Voir le corrigé</summary>

1. **Non** : l'agent peut représenter **au plus deux** entreprises, et seulement avec l'accord de la première (article 292). Il peut en ajouter une, pas deux.
2. **Non** : l'incompatibilité avec un **emploi salarié** s'étend à toute entreprise, quel que soit son domaine d'activité (article 296).
3. **Non** : la présentation d'opérations d'assurances par les banques, après agrément de l'ACAPS, est limitée aux **assurances de personnes**, à l'**assistance** et à l'**assurance-crédit** (article 306). L'incendie en est exclu.
4. Elle doit obtenir l'**agrément de l'ACAPS** et remplir notamment les conditions de l'article 304 : nationalité marocaine, **licence** universitaire ou diplôme équivalent, **stage** de formation ou **deux ans** d'expérience continue dans l'assurance, et réussite à l'**examen professionnel**.

</details>
`,
qcm: [
{ q: "Le minimum de garantie de la RC automobile est, dans le cas général, de :", choix: ["50 millions de DH par véhicule et par événement", "5 millions de DH", "1 million de DH", "25 millions de DH"], bonne: 0, explication: "Article 123 ; 25 millions pour un deux-roues de 2 CV au plus." },
{ q: "L'assurance automobile obligatoire ne couvre pas les dommages subis par :", choix: ["Le conducteur", "Un piéton", "Un passager transporté gratuitement", "Un cycliste"], bonne: 0, explication: "Article 124 du code." },
{ q: "Les déchéances prévues au contrat automobile sont, à l'égard des victimes :", choix: ["Inopposables, sauf suspension régulière pour non-paiement", "Toujours opposables", "Opposables si elles sont en caractères très apparents", "Opposables après accord de l'ACAPS"], bonne: 0, explication: "Article 125 du code." },
{ q: "Le Fonds de garantie des accidents de la circulation intervient quand le responsable est :", choix: ["Inconnu, ou non assuré et insolvable", "Assuré et solvable", "Un fonctionnaire", "Un étranger assuré par carte verte"], bonne: 0, explication: "Article 134 du code." },
{ q: "Rouler sciemment sans assurance est puni de :", choix: ["1 à 6 mois et 1 200 à 6 000 DH, ou l'une de ces peines", "Une simple amende de 300 DH", "5 à 10 ans de prison", "Le seul retrait de la carte grise"], bonne: 0, explication: "Article 131 du code." },
{ q: "L'agent d'assurances est le mandataire :", choix: ["De l'entreprise d'assurances", "De l'assuré", "De l'ACAPS", "De la banque"], bonne: 0, explication: "Article 292 ; le courtier, lui, représente ses clients (article 297)." },
{ q: "Un agent d'assurances peut représenter au plus :", choix: ["Deux entreprises", "Une entreprise", "Cinq entreprises", "Un nombre illimité d'entreprises"], bonne: 0, explication: "Article 292, avec l'accord de la première entreprise." },
{ q: "Les banques agréées peuvent présenter :", choix: ["Les assurances de personnes, l'assistance et l'assurance-crédit", "Toutes les assurances", "Uniquement l'assurance automobile", "Aucune opération d'assurance"], bonne: 0, explication: "Article 306 du code." },
{ q: "Quand le courtier est autorisé par l'assureur à encaisser les primes, le paiement au courtier est :", choix: ["Libératoire pour le client", "Sans effet tant que l'assureur n'a rien reçu", "Nul", "Soumis à l'accord de l'ACAPS"], bonne: 0, explication: "Article 297 du code." },
{ q: "La sanction disciplinaire la plus lourde que l'ACAPS peut prononcer contre un assureur est :", choix: ["Le retrait d'agrément", "L'avertissement", "Le blâme", "L'amende de 1 000 DH par jour"], bonne: 0, explication: "Article 279 : de l'avertissement au retrait total ou partiel d'agrément." },
],
},
};

export default chapitres;
