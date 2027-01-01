// Guide rédigé affiché sur la page d'accueil d'une matière du Bac, d'une option
// de prépa, de /evaluation, des examens blancs et d'une classe du plan comptable, sous la liste
// (app/_shared/GuideHub.js).
// Clé : le chemin de la page. Une page absente d'ici n'affiche rien.
//
// Écrit pour les pages d'accueil trop maigres (audit du 2026-12-24) : ce que la
// matière évalue, comment, et une méthode propre à elle. Chaque guide a son
// plan : jamais un gabarit où seul le nom de la matière change (§1.6).
//
// Markdown et HTML. Pas de KaTeX sur ces pages : pas de formule entre dollars,
// et le dollar des références Excel s'écrit &#36;.
//
// À revoir chaque année : les taux de /bac/2bac/droit (loi de finances) et les
// coefficients de /prepa/ecs et /prepa/ect (notice du CNAEM, comme app/concours/cnaem/page.js).
// Les décomptes de /bac/2bac/anglais portent sur les 30 sujets 2010-2025 en
// ligne : à recompter quand une session s'ajoute.

const DROIT = String.raw`
## Comment le droit compte au Bac

Le droit n'a pas d'épreuve à l'examen national. Il est noté au **contrôle continu**, avec un **coefficient 4** en deuxième année, le même que l'informatique de gestion. C'est une matière où une note régulière se construit vite : dix chapitres courts, des règles précises, et un petit nombre de calculs et de types de cas à maîtriser.

L'année se coupe en deux blocs qui ne se travaillent pas de la même façon :

- **le premier semestre est fiscal** : il se gagne avec des calculs posés proprement (TVA, IS, IR) ;
- **le second semestre est social** : il se gagne avec des cas pratiques rédigés, article ou loi à l'appui.

## Premier semestre : une entreprise, trois impôts

Le plus simple pour ne plus confondre les impôts est de les suivre dans la même entreprise. Prenons une SARL de Fès (chiffres fictifs, taux de 2027).

**La TVA du mois.** Elle vend pour 240 000 DH HT à 20 %, achète des marchandises pour 150 000 DH HT à 20 % et paie 10 000 DH HT de transport à 10 %.

- TVA facturée : 240 000 × 20 % = 48 000 DH
- TVA récupérable : 150 000 × 20 % + 10 000 × 10 % = 31 000 DH
- TVA due : 48 000 − 31 000 = **17 000 DH**

**L'IS de l'exercice.** Son bénéfice comptable est de 300 000 DH, avec une amende de 5 000 DH parmi les charges. L'amende n'est pas déductible, on la réintègre : le résultat fiscal est de 305 000 DH. L'IS est de 305 000 × 20 % = **61 000 DH**. On le compare à la cotisation minimale, 0,25 % d'un chiffre d'affaires de 4 000 000 DH, soit 10 000 DH, et on retient le plus élevé des deux.

**L'IR d'un salarié.** Son salaire net imposable est de 90 000 DH par an ; il est marié et a un enfant.

- IR brut : 90 000 × 20 % − 14 000 = 4 000 DH
- Charges de famille : 2 personnes × 700 = 1 400 DH
- IR net : 4 000 − 1 400 = **2 600 DH par an**, soit environ 217 DH retenus chaque mois

La question à te poser devant chaque énoncé est donc : **qui supporte l'impôt ?** Le consommateur pour la [TVA](/bac/2bac/droit/la-taxe-sur-la-valeur-ajoutee-tva), la société pour l'[IS](/bac/2bac/droit/l-impot-sur-les-societes-is), la personne physique pour l'[IR](/bac/2bac/droit/l-impot-sur-le-revenu-ir). Le chapitre sur les [généralités de l'impôt](/bac/2bac/droit/generalites-sur-l-impot) donne le vocabulaire commun : assiette, fait générateur, liquidation, recouvrement.

## Second semestre : rédiger un cas pratique

Un cas de droit du travail ne demande pas ton avis. Il demande d'appliquer une règle à des faits, toujours dans cet ordre.

1. **Les faits utiles.** Qui est employeur, qui est salarié, quel contrat, quelle ancienneté, que s'est-il passé ?
2. **La question de droit.** Une phrase neutre : « Le licenciement est-il régulier ? »
3. **La règle.** Le texte et son contenu : Code du travail (loi n° 65-99), article si tu le connais.
4. **L'application.** Tu reprends chaque condition de la règle et tu la vérifies dans les faits.
5. **La conclusion.** Une réponse nette, avec ses conséquences : indemnité, préavis, dommages-intérêts.

<details><summary>Exemple rédigé : une absence et un licenciement par message</summary>

**Énoncé.** Nadia, employée en CDI à Meknès, s'absente cinq jours sans justification. Son employeur lui annonce son licenciement par un simple message téléphonique, sans l'avoir reçue.

**Règle.** L'article 39 du Code du travail range l'absence injustifiée de plus de quatre jours parmi les fautes graves. L'article 62 impose d'entendre le salarié avant de le licencier, en présence du délégué des salariés ou du représentant syndical de son choix, dans les huit jours qui suivent la constatation de la faute.

**Application.** Cinq jours dépassent quatre jours : la faute grave peut être retenue. En revanche, Nadia n'a pas été entendue et aucun procès-verbal n'a été dressé.

**Conclusion.** Le motif existe, mais la procédure n'a pas été respectée. Nadia peut contester son licenciement, d'abord devant l'inspecteur du travail pour une conciliation, puis devant le tribunal.

</details>

Les six chapitres du semestre suivent la vie du salarié : il [signe son contrat](/bac/2bac/droit/le-contrat-de-travail), il [travaille](/bac/2bac/droit/les-conditions-de-travail), son contrat est [suspendu ou rompu](/bac/2bac/droit/la-suspension-et-la-rupture-du-contrat-de-travail), il est [représenté](/bac/2bac/droit/la-representation-des-salaries-et-les-syndicats), il entre parfois en [conflit collectif](/bac/2bac/droit/les-conflits-collectifs-de-travail), et il est [protégé](/bac/2bac/droit/la-protection-sociale) quand il est malade ou à la retraite.

## Les nombres à connaître par cœur

| Sujet | À retenir |
|---|---|
| Âge minimum pour travailler | 15 ans |
| Durée légale (hors agriculture) | 44 h par semaine, 2 288 h par an |
| Heures supplémentaires un jour ouvrable | + 25 % de jour, + 50 % de nuit |
| Congé annuel payé | 1,5 jour ouvrable par mois de travail |
| Congé de maternité | 14 semaines |
| Délégués des salariés | à partir de 10 salariés |
| Comité d'entreprise | à partir de 50 salariés |
| Cotisations du salarié en 2026 | CNSS 4,48 % (salaire plafonné à 6 000 DH par mois), AMO 2,26 % |

## Le vocabulaire en français et en arabe

Les textes marocains existent dans les deux langues, et un mot mal compris suffit à rater une question.

| Français | العربية |
|---|---|
| Assiette de l'impôt | <span lang="ar" dir="rtl">وعاء الضريبة</span> |
| Taxe sur la valeur ajoutée | <span lang="ar" dir="rtl">الضريبة على القيمة المضافة</span> |
| Impôt sur les sociétés | <span lang="ar" dir="rtl">الضريبة على الشركات</span> |
| Impôt sur le revenu | <span lang="ar" dir="rtl">الضريبة على الدخل</span> |
| Contrat de travail | <span lang="ar" dir="rtl">عقد الشغل</span> |
| Licenciement | <span lang="ar" dir="rtl">الفصل من الشغل</span> |
| Préavis | <span lang="ar" dir="rtl">أجل الإخطار</span> |
| Délégué des salariés | <span lang="ar" dir="rtl">مندوب الأجراء</span> |
| Convention collective | <span lang="ar" dir="rtl">اتفاقية الشغل الجماعية</span> |
| Grève | <span lang="ar" dir="rtl">الإضراب</span> |

## Questions d'élèves

### Faut-il apprendre les numéros d'articles ?

Quelques-uns suffisent : l'article 39 (fautes graves) et l'article 62 (audition du salarié) pour le licenciement, l'article 39 de la Constitution pour l'impôt et son article 29 pour la grève. Attention, deux textes différents ont un article 39 : précise toujours lequel. Pour le reste, nommer la bonne loi vaut mieux qu'un numéro faux.

### Pourquoi mon ancien cours donne-t-il d'autres taux ?

La loi de finances change chaque année. Les taux de TVA de 7 % et 14 % ont disparu en 2026, et le barème de l'IR a changé en 2025. Lis l'année écrite dans l'énoncé avant de choisir le taux.

### Le droit du Bac sert-il après ?

Oui. La TVA et l'IS reviennent en comptabilité, à l'examen national puis en faculté, et le droit du travail revient dans les filières d'économie, de gestion et de droit.
`;

const INFORMATIQUE = String.raw`
## Une matière de contrôle continu qui se joue sur machine

L'informatique de gestion n'est pas à l'examen national. Elle compte au **contrôle continu avec un coefficient 4** en deuxième année, autant que le droit. Le professeur évalue deux choses : ce que tu sais **écrire** (une formule, une définition, une écriture comptable) et ce que tu sais **faire** devant l'ordinateur.

Le programme tient en deux outils. Au premier semestre, le tableur **Excel** : on calcule. Au second, le logiciel comptable **SAARI**, devenu Sage : on enregistre. Les deux partent des mêmes documents, la facture d'abord, et c'est ce lien qui rend la matière utile.

## Un exercice complet : de la feuille Excel au journal

Cet exemple fait travailler presque tout le premier semestre, puis bascule vers le second.

**La facture.** Une librairie de Kénitra vend 25 ramettes de papier à 48 DH HT et 4 imprimantes à 2 850 DH HT. Elle accorde 5 % de remise sur chaque ligne d'au moins 10 000 DH. La TVA est de 20 %, et ce taux est saisi une seule fois, en cellule J1.

| | A | B | C | D | E | F | G |
|---|---|---|---|---|---|---|---|
| 3 | Article | Quantité | Prix HT | Brut | Remise | Net HT | TTC |
| 4 | Ramette | 25 | 48 | 1 200 | 0 | 1 200 | 1 440 |
| 5 | Imprimante | 4 | 2 850 | 11 400 | 570 | 10 830 | 12 996 |
| 6 | Total | | | 12 600 | 570 | 12 030 | 14 436 |

Les formules de la ligne 4, recopiées ensuite vers le bas :

| Cellule | Formule | Ce qu'elle vérifie |
|---|---|---|
| D4 | <code>=B4\*C4</code> | les références relatives |
| E4 | <code>=SI(D4>=10000;D4\*5%;0)</code> | la fonction logique |
| F4 | <code>=D4-E4</code> | l'ordre des calculs |
| G4 | <code>=F4\*(1+&#36;J&#36;1)</code> | la référence absolue |
| G6 | <code>=SOMME(G4:G5)</code> | la fonction sur une plage |

**L'écriture dans le logiciel.** La même facture, saisie dans le journal des ventes (code VT) :

| Compte | Intitulé | Débit | Crédit |
|---|---|---|---|
| 3421 | Clients | 14 436 | |
| 7111 | Ventes de marchandises | | 12 030 |
| 4455 | État, TVA facturée | | 2 406 |

Le total des débits est égal au total des crédits : le logiciel accepte l'écriture. S'il manque un dirham, il la refuse, et l'erreur vient souvent d'un arrondi fait trop tôt dans Excel.

## Excel : lire un message d'erreur

Une cellule en erreur te dit ce qui ne va pas. Apprends ces cinq messages, ils font perdre moins de temps que de tout retaper.

| Message | Cause habituelle | Réflexe |
|---|---|---|
| #DIV/0! | division par une cellule vide ou nulle | contrôler le diviseur |
| #NOM? | fonction mal écrite ou texte sans guillemets | relire l'orthographe |
| #VALEUR! | calcul sur un texte (« 48 DH » saisi à la main) | saisir 48, puis mettre le format monétaire |
| #REF! | cellule supprimée | annuler, puis corriger la formule |
| ###### | colonne trop étroite | élargir la colonne |

## Ce qu'il faut savoir faire sans aide

**Au premier semestre**

- [Mettre en forme](/bac/2bac/informatique-de-gestion/prise-en-main-et-mise-en-forme) un tableau : fusion, bordures, format monétaire, zone d'impression.
- Choisir entre référence relative et absolue dans une [formule recopiée](/bac/2bac/informatique-de-gestion/formules-et-fonctions-de-calcul). La touche F4 pose les dollars.
- Écrire un SI, un SI imbriqué, un ET, un OU, et une [RECHERCHEV](/bac/2bac/informatique-de-gestion/fonctions-logiques-et-de-recherche) avec FAUX pour une valeur exacte.
- Choisir le [bon graphique](/bac/2bac/informatique-de-gestion/graphiques-et-tableaux-de-synthese) et construire un tableau croisé dynamique.

**Au second semestre**

- [Créer un dossier](/bac/2bac/informatique-de-gestion/creation-et-parametrage-d-un-dossier) avec les bonnes dates d'exercice.
- Préparer la structure avant de saisir : [comptes, codes journaux, tiers](/bac/2bac/informatique-de-gestion/plan-comptable-journaux-et-tiers).
- [Saisir, lettrer](/bac/2bac/informatique-de-gestion/saisie-des-ecritures-comptables) une facture avec son règlement, puis corriger une erreur.
- Lire un [grand livre et une balance](/bac/2bac/informatique-de-gestion/editions-grand-livre-et-balance), et dire quel compte est anormal.

## S'entraîner sans avoir le logiciel

**Pour Excel**, le tableur gratuit LibreOffice Calc utilise en français les mêmes noms de fonctions (SOMME, SI, RECHERCHEV) et le même point-virgule. Refais la facture ci-dessus sans regarder les formules, puis change le taux en J1 : si tous les TTC bougent, tes références sont bonnes.

**Pour SAARI**, tout le raisonnement peut se préparer sur papier. Prends dix opérations simples (achat, vente, règlement par banque, dépense de caisse) et, pour chacune, écris le code journal, les comptes, le tiers et les montants. Le jour du contrôle, il ne reste plus qu'à trouver les menus : **Structure** pour créer, **Traitement** pour saisir, **État** pour imprimer.

## Les pièges qui reviennent en devoir

- Oublier le signe = au début, ou écrire une virgule à la place du point-virgule.
- Écrire 0,2 dans dix formules au lieu de pointer une seule cellule de taux.
- Mettre une condition de texte sans guillemets : <code>=SI(B2=Payé;…)</code> renvoie #NOM?.
- Oublier de figer la table d'une RECHERCHEV avant de la recopier.
- Saisir une facture à crédit dans le journal de banque : tant que rien n'est payé, elle va en achats (AC) ou en ventes (VT).
- Confondre le compte collectif 3421, qui regroupe tous les clients, et le compte de tiers d'un client précis.

## Questions d'élèves

### Les formules sont-elles notées à l'écrit ?

Oui, c'est une question classique : un tableau est donné et il faut écrire la formule d'une cellule. Le correcteur regarde la fonction, les références et les dollars. Donner seulement le résultat ne suffit pas.

### Faut-il connaître le plan comptable ?

Une quinzaine de comptes couvre la plupart des exercices : 3421, 4411, 5141, 5161, 6111, 7111, 4455, 34552, 34551 et quelques charges. Ce sont ceux de ton cours de comptabilité.

### Un exercice SAARI ressemble-t-il à un exercice de comptabilité ?

Le raisonnement est le même. La différence est l'ordre du travail : dans le logiciel, le compte, le journal et le tiers doivent exister **avant** la première écriture.
`;

const ANGLAIS = String.raw`
## L'épreuve du national en bref

L'anglais se passe à l'examen national : **2 heures, coefficient 2**, le même sujet pour les filières SE et SGC, qui composent avec les filières scientifiques et techniques. La copie est notée sur 40, puis ramenée à 20.

| Partie | Points | Ce qu'on te demande | Temps conseillé |
|---|---|---|---|
| Comprehension | 15 | un texte de 250 à 350 mots et cinq à sept questions | 45 min |
| Language | 15 | vocabulaire (4), grammaire (7), fonctions (4) | 30 min |
| Writing | 10 | un paragraphe à compléter (4) et un texte libre (6) | 35 min |

Garde les dix dernières minutes pour relire. La répartition des points vient du cadre de référence officiel de la matière.

## Ce qui tombe vraiment : 30 sujets relus

Nous avons relu la partie Language des 30 sujets de 2010 à 2025 publiés plus bas. Quelques exercices reviennent presque à chaque session.

| Point de langue | Sessions sur 30 | Chapitre à revoir |
|---|---|---|
| Discours indirect (*She said that…*, *He advised me…*) | 29 | [Citizenship](/bac/2bac/anglais/citizenship) |
| Passif à former en réécrivant une phrase | 27 | [Sustainable development](/bac/2bac/anglais/sustainable-development) |
| Mot à transformer (*manage* → *management*) | 26 | le vocabulaire de chaque unité |
| *If*, *wish* ou *if only* en réécriture | 24 | [Education](/bac/2bac/anglais/education), [Gifts of youth](/bac/2bac/anglais/gifts-of-youth) |
| Pronoms relatifs (*who, which, whose, where*) | 23 | [Women and power](/bac/2bac/anglais/women-and-power) |
| *Future perfect* (*By the end of June, we will have…*) | 17 | [International organisations](/bac/2bac/anglais/international-organisations) |

Si tu manques de temps, commence par les deux premières lignes : ce sont les points les plus sûrs de l'épreuve.

## Réécrire une phrase : les quatre modèles

La consigne est « Rewrite the sentences as indicated ». Tu gardes le sens et tu commences par les mots donnés.

| Phrase de départ | Réécriture | À retenir |
|---|---|---|
| "I will call you tomorrow," Salma said. | Salma said that she would call me the next day. | *will* → *would*, *tomorrow* → *the next day* |
| They have built a new library in Agadir. | A new library has been built in Agadir. | *be* prend le temps du verbe de départ |
| He failed because he didn't revise. | If he had revised, he wouldn't have failed. | fait passé → *had* + participe |
| Although it was raining, they went out. | In spite of the rain, they went out. | *in spite of* + nom ou verbe en *-ing* |

*In spite of*, *despite*, *although* et *however* sont expliqués dans [Cultural values](/bac/2bac/anglais/cultural-values), et l'expression du but (*so that*, *in order to*) dans [Science and technology](/bac/2bac/anglais/advances-in-science-and-technology).

## Comprehension : prendre les 15 points dans l'ordre

1. Lis les questions avant le texte. Dans un même exercice, elles suivent l'ordre du texte.
2. Lis le texte une fois en entier, sans t'arrêter aux mots inconnus.
3. **True or false, justify** : la justification est une phrase du texte. Écrire seulement *true* ou *false* ne suffit pas.
4. **Find words that mean the same as** : le paragraphe est indiqué. Cherche un mot de même nature, un verbe pour un verbe, un nom pour un nom.
5. **What do the underlined words refer to** : remplace le mot par ta réponse et relis la phrase. Si elle garde son sens, c'est bon.

Le cadre de référence interdit d'enlever des points pour une faute de grammaire ou d'orthographe dans cette partie. Réponds donc à tout, même avec une phrase imparfaite.

## Writing : ce qu'on te fera écrire

Depuis 2016, chaque sujet propose deux tâches obligatoires. La première donne le début d'un paragraphe : ton sport préféré, les raisons d'apprendre l'anglais, pourquoi respecter les enseignants (2025). La seconde est un texte libre de **50 à 100 mots**. Sur les 18 sessions de 2016 à 2025, elle a demandé :

- **un article** dix fois : la violence à l'école (2019), la propreté du quartier (2020), les forêts qui disparaissent (2022), la vie dans les grandes villes (2023) ;
- **une réponse à un e-mail** six fois : conseiller un père inquiet (2016), choisir un club (2018), expliquer un déménagement (2024) ;
- **une histoire drôle** (rattrapage 2023) et **un billet de blog** sur le Maroc (2025).

<details><summary>Un exemple d'article court, avec son plan</summary>

**Sujet d'entraînement :** *Write a short article for your school magazine about how students can save water.*

**Water is everyone's business**

Morocco has faced several years of drought, so every drop counts. Students can help in simple ways. First, we should turn off the tap while we are washing our hands. Second, broken taps at school must be repaired quickly because they waste a lot of water. Finally, clubs could organise a campaign in order to raise awareness in the neighbourhood. If each of us changes one habit, our town will save a precious resource.

**Le plan :** un titre, une phrase qui pose le problème, trois idées reliées par *first, second, finally*, une phrase de conclusion. On y retrouve un modal, un passif, un but et une condition : c'est ce que le correcteur cherche.

</details>

La note tient compte de cinq critères : le respect du sujet, l'organisation, le vocabulaire, la grammaire, puis l'orthographe et la ponctuation. Un texte hors sujet ou qui recopie la consigne vaut 0. Ne signe jamais ton e-mail : le sujet l'interdit.

## Les expressions à placer dans les dialogues

La partie « functions » vaut 4 points et se prépare avec une petite liste.

| Situation | Expressions qui marchent |
|---|---|
| Se plaindre | *I'm sorry to say this, but… / I'm not satisfied with…* |
| S'excuser | *I'm terribly sorry. It won't happen again.* |
| Conseiller | *You should… / If I were you, I would…* |
| Demander un service | *Could you…, please? / Would you mind helping me?* |
| Ne pas comprendre | *I'm afraid I didn't get your point. / What do you mean by…?* |
| Réagir à une mauvaise nouvelle | *I'm sorry to hear that.* |
| Être en désaccord | *I'm afraid I don't share your view.* |

## Un programme de révision en cinq semaines

- **Semaine 1** : discours indirect et passif, avec les unités Citizenship et Sustainable development.
- **Semaine 2** : *if*, *wish* et pronoms relatifs, avec Gifts of youth, Education et Women and power.
- **Semaine 3** : futur, but, cause et opposition, avec International organisations, Science, [Brain drain](/bac/2bac/anglais/brain-drain) et Cultural values.
- **Semaine 4** : une rédaction tous les deux jours, un article puis un e-mail, et le vocabulaire de [Humour](/bac/2bac/anglais/humour).
- **Semaine 5** : trois sujets complets en deux heures, corrigés le lendemain. Note tes erreurs : ce sont souvent les mêmes.
`;

const ECS = String.raw`
## Le poids de chaque épreuve écrite

En option scientifique, les coefficients de l'écrit du CNAEM font 30 au total (notice 2026). Les traduire en pourcentage aide à répartir son temps.

| Épreuve | Durée | Coefficient | Part de l'écrit |
|---|---|---|---|
| Mathématiques et informatique | 4 h | 10 | 33 % |
| L'entreprise et son environnement | 4 h | 5 | 17 % |
| Histoire, géographie et géopolitique | 4 h | 5 | 17 % |
| Dissertation de culture générale | 3 h | 3 | 10 % |
| Anglais | 2 h | 3 | 10 % |
| Résumé de texte | 2 h | 2 | 7 % |
| Culture arabe et traduction | 2 h | 2 | 7 % |

Les mathématiques pèsent un tiers, mais les quatre épreuves de langue et de culture font ensemble autant : 10 sur 30. Un candidat fort en calcul qui les néglige perd l'avance prise en mathématiques. L'écrit compte pour la moitié de la note finale, l'oral pour l'autre moitié ; les règles d'admission sont sur la page des [sujets du CNAEM](/concours/cnaem).

## Mathématiques : ce que six sujets ont demandé

La calculatrice est interdite et la rédaction est notée. Voici le contenu des six sujets corrigés sur le site.

| Session | Algèbre linéaire | Analyse | Probabilités et statistiques |
|---|---|---|---|
| [2020](/concours/2020_CNAEM_ECS_Maths) | diagonalisation, puissances, système de suites | fonctions génératrices | variable à densité, minimum d'un échantillon |
| [2019](/concours/2019_CNAEM_ECS_Maths) | puissances, racine carrée d'une matrice | fonction définie par une intégrale | mobile sur un carré, estimateurs, biais et risque |
| [2017](/concours/2017_CNAEM_ECS_Maths) | polynôme annulateur, puissances | suite récurrente, intégrale généralisée | loi exponentielle, marche aléatoire |
| [2016](/concours/2016_CNAEM_ECS_Maths) | matrices de rang 1, projection et moindres carrés | suites récurrentes linéaires | maximum de lois uniformes |
| [2014](/concours/2014_CNAEM_ECS_Maths) | réduction et suites récurrentes | intégrale généralisée | loi de Poisson, estimateurs |
| [2013](/concours/2013_CNAEM_ECS_Maths) | matrice symétrique, forme quadratique | série et suites adjacentes | loi géométrique, marche aléatoire, estimateurs |

Trois constantes se dégagent :

- **une matrice à réduire à chaque session**, presque toujours pour calculer ses puissances ;
- **des probabilités partout**, souvent mêlées à l'algèbre par une chaîne de Markov ou une marche aléatoire ;
- **des programmes à écrire** dans les sujets de 2016, 2017, 2019 et 2020. Ils sont en Scilab ; le programme demande maintenant Python, et l'algorithme reste le même.

Le [cours d'algèbre linéaire](/prepa/ecs/algebre) suit cet ordre : [changement de base](/prepa/ecs/algebre/espaces-vectoriels-applications-lineaires-changement-de-base), [diagonalisation](/prepa/ecs/algebre/valeurs-propres-et-diagonalisation), [puissances et chaînes de Markov](/prepa/ecs/algebre/puissances-de-matrices-suites-et-chaines-de-markov), puis [projection et matrices symétriques](/prepa/ecs/algebre/produit-scalaire-projection-et-matrices-symetriques).

<details><summary>Une question type résolue : le minimum de plusieurs lois exponentielles</summary>

**Énoncé.** Quatre guichets d'une agence de Rabat servent chacun un client. Les durées de service sont indépendantes et suivent la même loi exponentielle, de moyenne 12 minutes. Combien de temps attend-on en moyenne qu'un guichet se libère ?

**Résolution.** Le paramètre de la loi est λ = 1/12. Soit M la plus petite des quatre durées. Pour t positif, M dépasse t si et seulement si les quatre durées dépassent t. Par indépendance :

P(M > t) = (e<sup>−λt</sup>)<sup>4</sup> = e<sup>−4λt</sup>

M suit donc la loi exponentielle de paramètre 4λ = 1/3, et son espérance est de **3 minutes**.

**Contrôle en Python :**

<pre><code>import numpy as np
T = np.random.exponential(12, size=(10000, 4))
print(T.min(axis=1).mean())   # valeur proche de 3</code></pre>

**Ce que le correcteur attend :** le passage par P(M > t), le mot « indépendance » écrit au bon endroit, et la loi reconnue avec son paramètre. Dans NumPy, on donne la moyenne (12) et non λ : les confondre fausse tout le résultat.

</details>

## L'entreprise et son environnement : deux copies en quatre heures

L'épreuve réunit deux sous-épreuves de même poids : management et gestion d'un côté, économie et droit de l'autre. La liste des comptes et une calculatrice de poche sont autorisées. Le sujet part d'une entreprise marocaine réelle.

| Session | Entreprise | Gestion | Économie | Droit |
|---|---|---|---|---|
| [2020](/concours/2020_CNAEM_ECS_Entreprise) | Auto Hall | TVA non récupérable, amortissement | avantages comparatifs, commerce extérieur | contrat d'entreprise |
| [2019](/concours/2019_CNAEM_ECS_Entreprise) | ONCF | paie, agios, provisions | partage de la valeur ajoutée, inégalités | responsabilité du transporteur |
| [2018](/concours/2018_CNAEM_ECS_Entreprise) | Colorado | amortissement, emprunt | offre, demande, prix d'équilibre | contrat de bail |
| [2017](/concours/2017_CNAEM_ECS_Entreprise) | Afriquia Gaz | plan d'amortissement, cession | chômage, investissement | tribunal compétent |
| [2015](/concours/2015_CNAEM_ECS_Entreprise) | Eaux minérales d'Oulmès | factures, amortissement, cession | taux de couverture, libre-échange | contrat de vente |

L'**amortissement linéaire** est présent dans quatre sujets sur cinq : c'est la révision la plus rentable en gestion. En management, les questions tournent autour du diagnostic, des métiers de l'entreprise et de ses choix de croissance. Partage ton temps en deux moitiés strictes : une sous-épreuve bâclée coûte la moitié de la note.

## Histoire, géographie et géopolitique : choisir vite, construire longtemps

Le candidat traite un sujet sur deux. En [2019](/concours/2019_CNAEM_ECS_HGGMC), il avait le choix entre une dissertation sans documents, sur les espaces maritimes, et une dissertation avec dossier, sur la gouvernance européenne depuis Maastricht.

- **Prends dix minutes pour choisir**, pas plus. Le dossier rassure, mais il doit nourrir ton plan, pas le remplacer.
- **Définis chaque mot du sujet** avant de chercher des idées. « Enjeux » appelle des acteurs qui s'opposent.
- **Donne un exemple situé par idée** : un lieu, une date, un acteur. Les exemples marocains (Tanger Med, la pêche atlantique) sont bienvenus quand ils servent la démonstration.

## Anglais et épreuves communes

L'anglais est commun aux options ECT et ECS. Les sujets de [2014](/concours/2014_CNAEM_Anglais), [2015](/concours/2015_CNAEM_Anglais) et [2019](/concours/2019_CNAEM_Anglais) contiennent tous une **version** et un **essai** ; le format change autour de ces deux exercices (compréhension en 2014, commentaire et thème en 2019). Traduire dix lignes de presse par semaine, puis écrire un essai en quatre paragraphes tous les quinze jours, prépare les trois formats.

## Une semaine type en deuxième année

Hors des cours et des devoirs surveillés, ce partage respecte les coefficients :

- **quatre séances de mathématiques**, dont une entière sur un problème de concours en temps limité ;
- **deux séances pour l'entreprise** : une de gestion chiffrée, une d'économie ou de droit ;
- **deux séances pour la géopolitique** : une fiche de cours, un plan détaillé ;
- **deux séances courtes** pour l'anglais, et une pour le résumé ou la culture générale.

À partir du second semestre, remplace une séance de mathématiques par un sujet complet de quatre heures. Beaucoup de candidats connaissent le cours mais n'ont jamais tenu la durée.

## Questions fréquentes

### Quelle différence avec la prépa ECT ?

L'option ECS est ouverte sur les mathématiques approfondies et la géopolitique ; l'option ECT est construite autour de la gestion et de l'économie-droit. Les deux passent le même concours, avec des épreuves propres et quatre épreuves communes. Leurs cours sont séparés sur le site : si tu es en option technologique, va sur la page [prépa ECT](/prepa/ect).

### Quel sujet de mathématiques faire en premier ?

Celui de [2020](/concours/2020_CNAEM_ECS_Maths) : trois problèmes indépendants, chacun en deux parties progressives, qui couvrent les trois domaines. Garde [2016](/concours/2016_CNAEM_ECS_Maths), plus abstrait, pour la fin de l'année.

### Faut-il encore apprendre Scilab ?

Travaille en Python, le langage du programme. Il suffit de savoir lire un programme Scilab pour profiter des anciens sujets : une boucle, un test et un tirage aléatoire s'y reconnaissent facilement.
`;

const MATHS_BAC = String.raw`
## Ce que vaut chaque chapitre à l'examen

L'épreuve nationale dure **2 heures**, avec un **coefficient 4**, et le même sujet est donné aux élèves de Sciences Économiques et de Sciences de Gestion Comptable. La calculatrice non programmable est autorisée. Voici comment les vingt points se répartissent dans quatre sessions normales :

| Session | Suites | Probabilités | Fonctions et intégrales |
|---|:--:|:--:|:--:|
| 2019 | 4 | 4 | 12 |
| 2022 | 4,5 | 4,5 | 11 |
| 2024 | 5 | 3 | 12 |
| 2025 | 4 | 4 | 12 |

La leçon est claire : l'étude de fonctions vaut plus de la moitié de la note, mais **les suites et les probabilités rapportent huit à neuf points** avec des questions qui se ressemblent d'une année à l'autre. Un élève fragile en analyse a intérêt à commencer par là.

## Trois exercices, trois façons de travailler

**[Les suites](/bac/2bac/mathematiques/suites-numeriques) : une chaîne de questions.** Premiers termes, récurrence, variation, convergence, suite auxiliaire, limite. Refais cette chaîne sur dix suites différentes : au dixième essai, tu l'écris sans réfléchir. Si tu bloques sur une question, admets son résultat et passe à la suivante, car l'énoncé le donne presque toujours.

**[Les probabilités](/bac/2bac/mathematiques/probabilites) : un problème de lecture.** Avant tout calcul, souligne un mot : « simultanément », « successivement », « avec remise » ou « sachant que ». Il décide de la formule. Le chapitre [dénombrement](/bac/2bac/mathematiques/denombrement) donne les outils pour compter.

**L'étude de fonction : un problème d'ordre.** Limites, asymptotes, dérivée, tableau, courbe. La fonction contient presque toujours un [logarithme](/bac/2bac/mathematiques/fonctions-logarithmiques) ou une [exponentielle](/bac/2bac/mathematiques/fonctions-exponentielles). Un tableau de variations incohérent se voit tout de suite : vérifie les flèches avant de continuer.

## Dans quel ordre réviser

Les chapitres s'appuient les uns sur les autres. La [dérivation](/bac/2bac/mathematiques/derivation-et-etude-des-fonctions) sert partout ; sans elle, ni logarithme, ni exponentielle, ni primitive. Le [calcul intégral](/bac/2bac/mathematiques/calcul-integral) demande de savoir reconnaître une [primitive](/bac/2bac/mathematiques/fonctions-primitives). En revanche, les suites et les probabilités peuvent se réviser à n'importe quel moment.

Trois semaines avant l'examen, fais un sujet complet tous les quatre jours, en deux heures, sans cours. Entre deux sujets, retravaille seulement les questions manquées.

## Bien utiliser les deux heures

- **5 minutes** pour lire tout le sujet et choisir ton premier exercice : l'ordre est libre.
- **25 à 30 minutes** pour chacun des exercices de suites et de probabilités.
- **50 minutes** pour l'étude de fonction et l'intégrale.
- **10 minutes** pour relire : signes, bornes, fractions simplifiées, questions oubliées.

Une réponse juste sans justification perd une partie de ses points. « Croissante et majorée, donc convergente » ou « continue et strictement monotone » : ces quelques mots font la différence entre deux copies qui ont trouvé le même résultat.
`;

const ECT = String.raw`
## Où se gagnent les points en ECT

À l'écrit du CNAEM, l'option technologique totalise **30 coefficients** (notice 2026). Trois épreuves de quatre heures en réunissent vingt :

| Épreuve | Durée | Coefficient | Cours du site |
|---|:--:|:--:|---|
| Gestion, management et informatique | 4 h | 8 | [Gestion](/prepa/ect/gestion), [Informatique de gestion](/prepa/ect/informatique-gestion) |
| Mathématiques | 4 h | 6 | [Analyse](/prepa/ect/analyse), [Algèbre](/prepa/ect/algebre), [Probabilités](/prepa/ect/probabilites) |
| Économie-droit | 4 h | 6 | [Économie](/prepa/ect/economie) |
| Culture générale | 3 h | 3 | |
| Anglais | 2 h | 3 | |
| Résumé de texte | 2 h | 2 | |
| Culture arabe et traduction | 2 h | 2 | |

L'épreuve de gestion pèse donc plus que les mathématiques. Beaucoup d'élèves passent pourtant l'essentiel de leurs soirées sur les mathématiques, parce qu'elles leur font plus peur.

## Trois épreuves, trois manières de travailler

**La gestion se prépare avec des dossiers.** Un sujet raconte la vie d'une entreprise, avec des annexes. La difficulté n'est pas seulement de calculer : il faut trouver la bonne information dans dix pages, choisir la méthode et rédiger une conclusion pour un dirigeant. Entraîne-toi à lire les questions **avant** les annexes. La partie informatique (modèle de données, requêtes, tableur, algorithme) est courte et régulière.

**Les mathématiques se préparent avec des enchaînements.** Une matrice se diagonalise pour calculer une puissance, qui sert à étudier une suite, qui décrit une chaîne de Markov. Apprendre les chapitres séparément ne suffit pas ; il faut avoir vu ces passages plusieurs fois.

**L'économie se prépare avec des textes.** Une note de synthèse demande de comprendre un dossier et de le restituer sans donner son avis. La réflexion argumentée demande l'inverse : une position, des mécanismes, des exemples marocains. Garde une fiche de dix chiffres à jour sur le Maroc : croissance, chômage, inflation, dette, commerce extérieur.

## Répartir deux années

**En première année**, construis les bases : pivot de Gauss, probabilités conditionnelles, comptabilité, analyse financière, grands mécanismes économiques. Rends des copies rédigées, même courtes.

**Pendant l'été**, reprends les chapitres où tu as eu moins de 10, et seulement ceux-là.

**En deuxième année**, traite un sujet du CNAEM par quinzaine dans chaque grande épreuve. Le site propose les sujets corrigés d'économie-droit et de gestion de 2012 à 2020, et cinq sujets de mathématiques de 2014 à 2019. Commence par les plus anciens et garde les plus récents pour le printemps.

**Le dernier mois**, fais des épreuves entières de quatre heures. Tenir la durée est une compétence, et elle ne s'acquiert pas avec des exercices d'une demi-heure.

## Et l'oral ?

L'oral compte pour la **moitié** de la note finale : un entretien sur ton projet, un entretien sur un texte de presse et un entretien en anglais. Lis un article économique par jour et résume-le à voix haute en deux minutes. Cet exercice sert aussi à la culture générale, au résumé et à l'anglais si tu alternes les langues.

Avec une moyenne inférieure à 4/20 à l'écrit, on ne peut pas être admissible. Cela arrive surtout quand une épreuve a été abandonnée : mieux vaut un 8 partout qu'un 14 et un 2.
`;

const CLASSE8 = String.raw`
## Exemple : du chiffre d'affaires au résultat net

Voici les totaux d'une société de commerce de Tanger à la fin de l'exercice, avant toute écriture de regroupement (chiffres fictifs, en DH) :

| Classe de comptes | Total |
|---|--:|
| 71 Produits d'exploitation | 2 400 000 |
| 61 Charges d'exploitation | 2 050 000 |
| 73 Produits financiers | 12 000 |
| 63 Charges financières | 62 000 |
| 75 Produits non courants | 40 000 |
| 65 Charges non courantes | 15 000 |
| 67 Impôts sur les résultats | 65 000 |

Les résultats se calculent dans l'ordre des comptes :

| Compte | Calcul | Résultat |
|---|---|--:|
| 8100 Résultat d'exploitation | 2 400 000 − 2 050 000 | 350 000 |
| 8300 Résultat financier | 12 000 − 62 000 | − 50 000 |
| 8400 Résultat courant | 350 000 − 50 000 | 300 000 |
| 8500 Résultat non courant | 40 000 − 15 000 | 25 000 |
| 8600 Résultat avant impôts | 300 000 + 25 000 | 325 000 |
| 8800 Résultat après impôts | 325 000 − 65 000 | **260 000** |

Le bénéfice net est de 260 000 DH. Il passe au crédit du compte 1191, en attendant la décision des associés.

## Lire ce que disent ces résultats

- L'activité est rentable : 350 000 DH de résultat d'exploitation, soit 14,6 % des produits d'exploitation.
- Le **financement coûte cher** : les intérêts absorbent un septième de ce résultat.
- Le résultat non courant (25 000 DH) vient d'opérations qui ne se répéteront pas forcément, comme la vente d'un véhicule. Pour comparer deux années, on regarde donc d'abord le **résultat courant**.

Deux sociétés peuvent avoir le même résultat net et des situations opposées : l'une grâce à son métier, l'autre grâce à la vente d'un terrain. C'est tout l'intérêt de cette présentation en étages.

## Les erreurs fréquentes aux examens

- **Passer une facture en classe 8.** Ces comptes ne servent qu'à la clôture ; pendant l'année, on utilise les classes 6 et 7.
- **Oublier le signe du résultat financier.** S'il est négatif, il se retranche du résultat d'exploitation.
- **Confondre 8100 et 8171.** L'excédent brut d'exploitation (8171) se calcule avant les dotations d'exploitation et les autres charges et produits d'exploitation ; il est donc différent du résultat d'exploitation.
- **Reprendre l'impôt dans le résultat courant.** Il n'intervient qu'à la dernière étape, entre 8600 et 8800.

Pour t'entraîner, le chapitre sur le CPC du cours de [comptabilité générale S1](/cours/comptagen1_cours) propose des exercices corrigés, et la page de la [classe 1](/plan-comptable/classe-1) détaille les comptes 1191 et 1199.
`;

const EVALUATION = String.raw`
## Choisir le bon entraînement

Tout dépend du moment de l'année et de l'épreuve qui t'attend.

| Ta situation | Ce qu'il te faut |
|---|---|
| Tu viens de finir un chapitre | Le QCM du chapitre, dans la page du cours |
| Ton examen de semestre approche | Une série d'exercices corrigés |
| Tu prépares un concours de master avec QCM | Un concours blanc de 100 questions |
| Tu prépares un concours de master rédigé | Un [sujet réel de concours](/concours) avec son corrigé |

Un QCM vérifie que tu **reconnais** une bonne réponse. Un exercice vérifie que tu sais la **construire**. Les examens de licence demandent surtout la seconde compétence : n'arrive pas à l'épreuve en n'ayant fait que des QCM.

## Faire un concours blanc de 100 questions

1. **Bloque une heure et demie**, téléphone éloigné. Coupé en petits morceaux, l'exercice ne mesure plus rien.
2. **Avance sans t'arrêter.** Une question qui résiste plus d'une minute se laisse de côté.
3. **Note tes hésitations** sur une feuille, même quand la réponse se révèle juste. Une bonne réponse due au hasard est un point faible caché.
4. **Classe tes erreurs en trois groupes** : cours non su, calcul faux, énoncé mal lu. Le remède n'est pas le même.
5. **Refais seulement les questions manquées** trois jours plus tard, puis dix jours plus tard.

Lire la correction juste après avoir répondu donne l'impression d'avoir compris. La vraie vérification vient quelques jours plus tard, quand tu dois retrouver la réponse sans aide.

## Interpréter ton score

- **Moins de 50 sur 100** : les bases manquent. Retourne aux chapitres, un par un, avant de refaire un test.
- **De 50 à 70** : le cours est connu, mais fragile. Regarde quels chapitres concentrent les erreurs ; il s'agit souvent de deux ou trois.
- **Plus de 70** : passe aux sujets réels et travaille la rapidité.

Ce score n'est pas une prévision de ta note au concours. Il sert à comparer ton niveau d'aujourd'hui à celui du mois dernier, et à décider quoi réviser demain.

## Travailler une série d'exercices

Essaie chaque exercice **par écrit** avant d'ouvrir le corrigé, même si tu ne vas pas jusqu'au bout. Dix minutes de recherche rendent le corrigé beaucoup plus utile, parce que tu sais exactement où tu t'es arrêté. Ensuite, compare la **méthode** autant que le résultat : le correcteur note les étapes, la présentation des tableaux et les justifications.
`;

// Examens blancs (/cours, /droit et /prepa/ect) : la composition, les durées et
// le barème décrits ici sont ceux de composition() et de score dans
// app/cours/examen-blanc/ExamenClient.js. Les changer là-bas = corriger ici.
const EXAMEN_LICENCE = String.raw`
## Ce que contient l'examen type

Un examen de mathématiques et un examen de management ne se ressemblent pas. L'examen type s'adapte donc au module choisi :

| Module | Épreuve tirée | Barème | Durée |
|---|---|---|:--:|
| De calcul : comptabilité, finance, statistiques, microéconomie, macroéconomie, fiscalité | 10 QCM et 2 exercices | 6 + 14 points | 1 h 30 |
| De cours : management, marketing, GRH, droit, économie descriptive | 20 QCM et 1 exercice | 12 + 8 points | 1 h 30 |

Deux autres formats existent : **QCM seuls** (10 à 40 questions), pour contrôler vite un chapitre, et **exercices seuls** (1 à 3), quand le cours est su mais que la rédaction reste lente.

Les questions viennent des cours du site, pas d'anciens sujets de ta faculté. Chaque professeur a ses habitudes : demande aussi les sujets des années passées à ton groupe, et sers-toi de l'examen blanc pour trouver ce que tu ne sais pas encore faire.

## Partiel ou examen final : régler le programme

- **Avant un partiel**, clique sur « Choisir les chapitres » et coche seulement ceux que le professeur a annoncés.
- **Avant l'examen final**, garde tout le module. Le tirage prend les chapitres à tour de rôle : tu ne peux pas tomber dix fois sur ton chapitre préféré.
- **Si ton professeur retire des points** pour une mauvaise réponse, choisis la même pénalité (0,25 ou 0,5). Tu apprendras à laisser vide une question que tu ne sais pas.
- **Le chronomètre** se garde pour les derniers essais. Au début, prends le temps de chercher.

## Noter un exercice sans se mentir

Les QCM sont corrigés automatiquement. Les exercices, c'est toi qui les notes après avoir lu le corrigé. Écris ta solution sur une feuille **avant** de l'ouvrir, puis choisis :

- **Tout juste** : la méthode, le résultat et la phrase de conclusion y sont ;
- **Presque tout** : la méthode est bonne, avec une erreur de calcul ou une unité oubliée ;
- **À moitié** : tu as su commencer, mais pas finir sans le corrigé ;
- **Raté** : tu n'as pas trouvé quelle méthode utiliser.

Si tu hésites entre deux cases, prends la plus basse. Une note trop généreuse te ferait sauter un chapitre à revoir.

## Un exemple de note

Imane passe un examen blanc de Microéconomie. Elle a 7 QCM justes et 3 faux, réussit « presque tout » le premier exercice et « à moitié » le second.

- QCM : 7 ÷ 10 × 6 = **4,2 points** ;
- exercices : (0,75 + 0,5) ÷ 2 × 14 = **8,75 points** ;
- total : **12,95 sur 20**.

Avec une pénalité de 0,25 par erreur, ses QCM ne valent plus que (7 − 0,75) ÷ 10 × 6 = 3,75 points, et sa note descend à 12,5. Le plus utile n'est pourtant pas la note, mais la liste placée dessous : les chapitres du plus faible au plus solide, avec le lien vers chaque cours.

## Les sept derniers jours

| Jour | À faire |
|---|---|
| J − 7 | Un examen type sur tout le module, sans chronomètre, pour repérer les deux chapitres les plus faibles |
| J − 6 et J − 5 | Relire ces deux chapitres et refaire leurs exercices |
| J − 4 | Un examen réduit à ces deux chapitres |
| J − 3 | 30 QCM sur tout le module |
| J − 2 | Un examen type avec le chronomètre, sur feuille, téléphone éloigné |
| J − 1 | Le bouton pour refaire tes erreurs, puis les résumés des chapitres. Pas de nouveau sujet le soir |

## Questions fréquentes

### Peut-on refaire exactement le même examen ?

Oui. L'adresse de la page garde le tirage : copie le lien et envoie-le à un camarade, il aura les mêmes questions dans le même ordre. C'est pratique pour comparer vos copies.

### Peut-on l'imprimer ?

Oui, en PDF, avec ou sans la correction. Sans la correction, tu peux le faire sur feuille ou le donner à un groupe de révision.

### Faut-il un compte ?

Non. C'est gratuit et sans inscription.

Pour t'entraîner sur un module précis, il y a aussi les [séries d'exercices corrigés](/evaluation) : elles avancent dans l'ordre du programme, du plus simple au plus difficile. Les étudiants en droit ont leur propre [examen blanc de Droit](/droit/examen-blanc).
`;

const EXAMEN_DROIT = String.raw`
## Une épreuve de droit en deux temps

L'examen type dure **1 h 30** : 20 QCM sur 12 points, puis un exercice rédigé sur 8 points, souvent un cas pratique. Les deux parties ne testent pas la même chose. Le QCM demande une règle **exacte** : un délai, une majorité, une juridiction compétente. L'exercice demande de **s'en servir** sur une situation que tu n'as jamais vue.

Commence par le QCM sans dépasser 35 minutes. Il te remet les règles en tête, et il te reste près d'une heure pour rédiger.

Les questions viennent des cours du site, pas d'anciens sujets de ta faculté. Regarde aussi comment ton professeur interroge : certains préfèrent une question de cours ou un commentaire, que cet outil ne remplace pas.

## Rédiger le cas pratique avant d'ouvrir le corrigé

Prenons un cas court. *Salma achète une voiture d'occasion. Le vendeur lui affirme qu'elle n'a jamais été accidentée, alors qu'il l'a fait réparer après un choc grave. Salma avait précisé que ce point était décisif pour elle.*

1. **Les faits, en langage juridique.** Un contrat de vente a été conclu ; l'une des parties a menti sur une qualité déterminante.
2. **La question de droit.** Le mensonge du vendeur vicie-t-il le consentement de l'acheteuse ?
3. **La règle.** L'article 39 du DOC vise le consentement surpris par le dol. L'article 52 exige que, sans les manœuvres, l'autre partie n'aurait pas contracté.
4. **L'application.** Le mensonge vient du vendeur et porte sur un point que Salma avait annoncé comme décisif : le dol est déterminant.
5. **La conclusion.** Salma peut demander la rescision de la vente.

Une copie qui saute de l'étape 1 à l'étape 5 donne parfois la bonne réponse, mais perd l'essentiel des points : en droit, c'est le **raisonnement** qui est noté.

## Se noter sur huit points

| Ce que contient ta copie | Case à choisir |
|---|---|
| La règle, son fondement, l'application aux faits et une conclusion nette | Tout juste |
| Le bon raisonnement, mais un article ou une condition oubliés | Presque tout |
| La bonne règle, récitée sans être appliquée aux faits | À moitié |
| Une autre règle que celle du corrigé | Raté |

Un numéro d'article oublié coûte peu si la règle est bien énoncée. Un numéro inventé coûte plus cher : dans le doute, écris « le DOC prévoit que… ».

## En français ou en arabe

Le filtre **Langue** sépare les modules en français et en arabe. Passe l'examen dans la langue de ton épreuve, même si tu as révisé dans les deux : le vocabulaire juridique ne se traduit pas mot à mot, et c'est sur lui que l'on hésite le jour de l'examen.

<div dir="rtl" lang="ar">

## امتحان تجريبي في القانون

اختر الوحدة ثم المحاور المقررة، وستحصل على امتحان مدته ساعة ونصف: عشرون سؤالا متعدد الاختيارات على 12 نقطة، وتمرين تحريري على 8 نقط. بعد الانتهاء تظهر الأجوبة الصحيحة مع الشرح، والنقطة على 20، والمحاور التي تحتاج إلى مراجعة.

قبل الاطلاع على حل التمرين، اكتب جوابك على ورقة بهذا الترتيب: الوقائع، ثم الإشكال القانوني، ثم القاعدة القانونية، ثم تطبيقها على الوقائع، ثم الخلاصة.

</div>

## Après la note

La page classe les chapitres du plus faible au plus solide. Ouvre le premier de la liste, relis son résumé, puis relance un examen réduit à ce chapitre. Le bouton pour refaire tes erreurs reprend les QCM ratés et les exercices notés moins de la moitié : utilise-le deux jours plus tard, pas tout de suite, sinon tu testes ta mémoire immédiate.

L'outil est gratuit et sans inscription. Le sujet se télécharge en PDF, avec ou sans correction, et son lien redonne le même tirage.
`;

const EXAMEN_ECT = String.raw`
## À quoi sert cet examen blanc en prépa

Un devoir surveillé de prépa arrive toutes les deux ou trois semaines et porte sur quelques chapitres. C'est l'usage le plus utile ici : clique sur « Choisir les chapitres », coche ceux du prochain devoir et fais l'examen type **quatre jours avant**, quand il reste du temps pour corriger ce qui ne va pas.

| Cours choisi | Épreuve tirée | Barème | Durée |
|---|---|---|:--:|
| Analyse, algèbre, probabilités | 10 QCM et 2 exercices | 6 + 14 points | 1 h 30 |
| Gestion, économie, informatique de gestion | 20 QCM et 1 exercice | 12 + 8 points | 1 h 30 |

## Ce qu'il ne remplace pas

Les grandes épreuves du CNAEM durent quatre heures et suivent un fil : un dossier d'entreprise, une note de synthèse, un problème dont chaque question prépare la suivante. Ici, les exercices sont indépendants et plus courts. Ils vérifient que **chaque outil est acquis** ; ils n'entraînent pas l'endurance.

Garde donc les deux, dans cet ordre :

1. **pendant l'année**, un examen blanc par groupe de chapitres, avant chaque devoir ;
2. **dès qu'une matière est terminée**, les [sujets du CNAEM corrigés](/concours/cnaem), en temps réel.

## Choisir le format selon la matière

- **En mathématiques**, prends « Exercices » avec deux sujets. Un QCM ne montre pas si tu sais rédiger une diagonalisation ou justifier une convergence.
- **En gestion**, l'examen type convient : les QCM contrôlent le vocabulaire (CAF, BFR, seuil de rentabilité), l'exercice contrôle le calcul.
- **En économie**, commence par 20 QCM pour vérifier les mécanismes, puis rédige l'exercice en phrases complètes, comme dans une copie.
- **En informatique**, écris tes requêtes et tes algorithmes **à la main** avant d'ouvrir le corrigé, puisque l'épreuve se passe sur papier.

## Se noter comme un correcteur

Après le corrigé, tu choisis la part des points que tu t'accordes. En prépa, sois strict : un résultat juste sans justification vaut « À moitié », pas « Tout juste ». Le jour du concours, la question suivante s'appuie souvent sur ce que tu viens de démontrer.

La page te donne ensuite une note sur 20 et les chapitres à reprendre, du plus faible au plus solide. L'examen se télécharge en PDF ; il est gratuit et sans inscription.
`;

const GUIDES = {
  "/bac/2bac/mathematiques": MATHS_BAC,
  "/bac/2bac/droit": DROIT,
  "/bac/2bac/informatique-de-gestion": INFORMATIQUE,
  "/bac/2bac/anglais": ANGLAIS,
  "/prepa/ecs": ECS,
  "/prepa/ect": ECT,
  "/plan-comptable/classe-8": CLASSE8,
  "/evaluation": EVALUATION,
  "/cours/examen-blanc": EXAMEN_LICENCE,
  "/droit/examen-blanc": EXAMEN_DROIT,
  "/prepa/ect/examen-blanc": EXAMEN_ECT,
};

// Espaces insécables : sur téléphone, « 1 200 » et « 20 % » se coupaient en
// deux lignes dans les tableaux. Le code (formules, Python) reste intact.
const NBSP = "\u00a0";
function insecables(md) {
  return md
    .split(/(<pre>[\s\S]*?<\/pre>|<code>[\s\S]*?<\/code>)/)
    .map((bloc, i) =>
      i % 2
        ? bloc
        : bloc
            .replace(/(\d) (?=\d{3}(?!\d))/g, `$1${NBSP}`)
            .replace(/(\d) (?=(?:%|DH|h|min)(?![\wÀ-ÿ]))/g, `$1${NBSP}`)
            .replace(/(\S) (?=[;:?!»])/g, `$1${NBSP}`)
            .replace(/« /g, `«${NBSP}`),
    )
    .join("");
}

export function guideHub(path) {
  return GUIDES[path] ? insecables(GUIDES[path]) : null;
}
