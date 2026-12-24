// Guide rédigé affiché sur la page d'accueil d'une matière du Bac ou d'une
// option de prépa, sous la liste des chapitres (app/_shared/GuideHub.js).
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
// coefficients de /prepa/ecs (notice du CNAEM, comme app/concours/cnaem/page.js).
// Les décomptes de /bac/2bac/anglais portent sur les 30 sujets 2010-2025 en
// ligne : à recompter quand une session s'ajoute.

const DROIT = String.raw`
## Comment le droit compte au Bac

Le droit n'a pas d'épreuve à l'examen national. Il est noté au **contrôle continu**, avec un **coefficient 4** en deuxième année, le même que l'informatique de gestion. C'est une matière où une note régulière se construit vite : dix chapitres courts, des règles précises, et un petit nombre de calculs et de types de cas à maîtriser.

L'année se coupe en deux blocs qui ne se travaillent pas de la même façon :

- **le premier semestre est fiscal** : il se gagne avec des calculs posés proprement (TVA, IS, IR) ;
- **le second semestre est social** : il se gagne avec des cas pratiques rédigés, article ou loi à l'appui.

## Premier semestre : une entreprise, trois impôts

Le plus simple pour ne plus confondre les impôts est de les suivre dans la même entreprise. Prenons une SARL de Fès (chiffres fictifs, taux de 2026).

**La TVA du mois.** Elle vend pour 240 000 DH HT à 20 %, achète des marchandises pour 150 000 DH HT à 20 % et paie 10 000 DH HT de transport à 10 %.

- TVA facturée : 240 000 × 20 % = 48 000 DH
- TVA récupérable : 150 000 × 20 % + 10 000 × 10 % = 31 000 DH
- TVA due : 48 000 − 31 000 = **17 000 DH**

**L'IS de l'exercice.** Son bénéfice comptable est de 300 000 DH, avec une amende de 5 000 DH parmi les charges. L'amende n'est pas déductible, on la réintègre : le résultat fiscal est de 305 000 DH. L'IS est de 305 000 × 20 % = **61 000 DH**. On le compare à la cotisation minimale, 0,25 % d'un chiffre d'affaires de 4 000 000 DH, soit 10 000 DH, et on retient le plus élevé des deux.

**L'IR d'un salarié.** Son salaire net imposable est de 90 000 DH par an ; il est marié et a un enfant.

- IR brut : 90 000 × 30 % − 18 000 = 9 000 DH
- Charges de famille : 2 personnes × 600 = 1 200 DH
- IR net : 9 000 − 1 200 = **7 800 DH par an**, soit 650 DH retenus chaque mois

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

const GUIDES = {
  "/bac/2bac/droit": DROIT,
  "/bac/2bac/informatique-de-gestion": INFORMATIQUE,
  "/bac/2bac/anglais": ANGLAIS,
  "/prepa/ecs": ECS,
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
