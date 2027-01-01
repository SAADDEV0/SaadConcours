// Droit des affaires (S5, GFF) — compléments par chapitre : description SEO, résumé, exercices 2 à 6, 13 QCM. Code de commerce (loi 15-95) et réformes jusqu'à la loi 71-24 (2026).
const md = String.raw;

const chapitres = {
  1: {
    titre: "Introduction au droit des affaires : notion, sources et juridictions",
    description: "Droit des affaires au Maroc : définition, règles propres (preuve libre, solidarité, prescription), sources (art. 2 et 3), tribunaux de commerce et arbitrage.",
    resume: md`
## L'essentiel — Introduction au droit des affaires

- **Droit commercial** : actes de commerce et commerçants (art. 1 C. com.). **Droit des affaires** : notion plus large, toutes les règles de l'activité économique de l'entreprise (sociétés, effets, banque, concurrence, difficultés).
- **Preuve libre** en matière commerciale (art. 334), sauf écrit exigé par la loi ou le contrat ; en droit civil, écrit obligatoire au-delà de **10 000 DH** (art. 443 DOC).
- **Solidarité présumée** entre codébiteurs d'une obligation commerciale (art. 335).
- **Prescription de 5 ans** pour les obligations nées du commerce (art. 5), contre **15 ans** en droit commun (art. 387 DOC).
- **Ordre des sources** (art. 2) : loi commerciale, puis coutumes et usages du commerce, puis droit civil s'il ne contredit pas les principes du droit commercial.
- **Usages spéciaux et locaux** priment les usages généraux (art. 3).
- Textes clés : loi 15-95 (Code de commerce, 1996), 58-25 (procédure et compétence des tribunaux de commerce, 2026), 49-16 (baux), 73-17 (difficultés), 21-18 (sûretés), 95-17 (arbitrage), 71-24 (chèque, 2026).
- **Tribunaux de commerce** (loi 58-25, art. 35) : contrats commerciaux, litiges entre commerçants, effets de commerce, associés, fonds de commerce ; seuil de **80 000 DH** en principal.
- **Acte mixte** : le non-commerçant choisit son juge ; le commerçant agit en principe devant le tribunal de première instance.
- **Arbitrage** (loi 95-17) : clause compromissoire ou compromis ; sentence exécutoire après **exequatur**.
- **Tribunal compétent** : domicile réel ou élu du **défendeur** (loi 58-25, art. 66).
- **Injonction de payer** : effet de commerce, titre authentique ou reconnaissance de dette ; plus de **80 000 DH** ; opposition en **15 jours** ; notification dans l'**année** (art. 233 à 240).
`,
    exercices: md`
### Exercice 2 — Classer les sources

Pour chaque situation, indiquez la source applicable et son rang selon l'article 2 du Code de commerce :
a) Le Code de commerce prévoit un délai de 15 jours pour former opposition au paiement du prix d'un fonds de commerce.
b) Les transitaires du port de Tanger Med facturent habituellement leurs frais en fin de mois ; le contrat ne dit rien.
c) Un contrat de prêt entre deux commerçants ne précise pas qui supporte les frais de remboursement ; ni la loi commerciale ni un usage ne règlent la question.
d) Un usage général du commerce de gros admet une tolérance de poids de 2 %, mais un usage des minotiers de Fès en admet 1 %.
e) La Constitution garantit la liberté d'entreprendre.

<details><summary>Voir le corrigé</summary>

| Situation | Source | Rang et justification |
|---|---|---|
| a) | Loi commerciale (Code de commerce, art. 84) | 1er rang : la loi commerciale s'applique avant tout |
| b) | Usage professionnel local | 2e rang : à défaut de loi et de clause, l'usage du commerce complète le contrat (art. 2) |
| c) | Droit civil (DOC) | 3e rang : le DOC s'applique faute de loi commerciale et d'usage, car il ne contredit pas ici un principe du droit commercial |
| d) | Usage des minotiers de Fès (1 %) | L'usage spécial et local prime l'usage général (art. 3) |
| e) | Constitution (art. 35) | Norme suprême : elle fonde le droit des affaires et s'impose au législateur |

</details>

### Exercice 3 — Quel juge saisir ?

Déterminez la juridiction compétente dans chaque cas :
1. La SA Souss Emballages réclame 350 000 DH à un client commerçant pour des cartons livrés.
2. Un pharmacien de Rabat conteste devant un juge le refus de paiement d'une lettre de change de 85 000 DH.
3. Un fournisseur réclame 12 000 DH de factures impayées à un supermarché.
4. Un particulier veut poursuivre un concessionnaire automobile, qui lui a vendu un véhicule défectueux de 240 000 DH.
5. Deux sociétés ont inséré dans leur contrat une clause compromissoire désignant le CIMAC.

<details><summary>Voir le corrigé</summary>

1. **Tribunal de commerce** : contrat commercial entre commerçants, montant supérieur à 80 000 DH (art. 35 de la loi 58-25).
2. **Tribunal de commerce** : les actions relatives aux **effets de commerce** relèvent de cette juridiction quelle que soit la qualité des parties, et le montant dépasse le seuil. Le porteur pourrait aussi demander une **injonction de payer** au président du tribunal de commerce.
3. **Tribunal de première instance** : le litige est commercial, mais le principal (12 000 DH) ne dépasse pas **80 000 DH**.
4. Acte **mixte** : le particulier, non-commerçant, peut **choisir** le tribunal de commerce (montant supérieur au seuil) ou le tribunal de première instance.
5. **Arbitrage** : la clause compromissoire écarte les tribunaux étatiques pour le fond ; le juge n'interviendra que pour accorder l'**exequatur** à la sentence ou, le cas échéant, statuer sur un recours.

</details>

### Exercice 4 — Quatre créances à recouvrer

Mme Filali, grossiste en produits d'entretien à Kénitra, n'arrive pas à se faire payer. Nous sommes en septembre 2026. Elle détient :
a) une lettre de change **acceptée** de 126 000 DH sur un droguiste de Sidi Kacem, échue le 31 août ;
b) une facture **non signée** de 95 000 DH, que le client de Larache conteste ;
c) une reconnaissance de dette de 32 000 DH signée par un commerçant d'Ouezzane, échue ;
d) un billet à ordre de 150 000 DH souscrit par une société de Valence (Espagne), qui n'a aucune adresse au Maroc.

1. Pour chaque créance, dites si l'injonction de payer est possible et devant quel tribunal.
2. L'ordonnance obtenue contre le droguiste est rendue le 20 septembre 2026, mais Mme Filali ne la fait notifier que le 5 octobre 2027. Que vaut-elle ?
3. Supposez une notification régulière. Le droguiste fait opposition seulement pour gagner du temps. Entre quels montants l'amende peut-elle être fixée ?

<details><summary>Voir le corrigé</summary>

1. Réponse créance par créance :

| Créance | Injonction de payer ? | Tribunal |
|---|---|---|
| a) Traite de 126 000 DH | **Oui** : effet de commerce, échu, supérieur à 80 000 DH | Président du tribunal de **commerce** dont dépend Sidi Kacem, domicile du débiteur |
| b) Facture contestée | **Non** : aucun titre, dette discutée | **Action au fond** devant le tribunal de commerce (litige entre commerçants de plus de 80 000 DH) |
| c) Reconnaissance de 32 000 DH | **Oui** : titre écrit, montant entre 5 000 et 80 000 DH | Président du tribunal de **première instance** d'Ouezzane |
| d) Billet de 150 000 DH | **Non** : l'ordonnance devrait être notifiée à l'étranger et le débiteur n'a pas de domicile au Maroc (art. 235) | Action au fond ; à défaut de domicile ou de résidence au Maroc, le tribunal du domicile de Mme Filali est compétent (art. 66) |

2. Plus d'un an s'est écoulé entre l'ordonnance et la notification : elle est **réputée non avenue** (art. 240). Mme Filali doit recommencer par une action ordinaire ; sa créance, elle, existe toujours.
3. L'amende va de **5 % à 15 %** de la dette (art. 243) : de $126\,000 \times 5\,\% = 6\,300$ DH à $126\,000 \times 15\,\% = 18\,900$ DH.

</details>

### Exercice 5 — La commande de zellige passée par messagerie

Le 3 mars 2026, M. Ouali et Mme Sqalli, deux décorateurs commerçants, commandent ensemble par messagerie 220 000 DH de carreaux à la SARL Zellij du Nord (Tétouan), payables le 30 avril 2026. Le même jour, Mme Jaidi, infirmière, commande par téléphone des carreaux pour sa cuisine : 36 000 DH. Personne ne paie. La société possède les messages des décorateurs, les bons de livraison et sa comptabilité, mais aucun écrit signé de Mme Jaidi.

1. La société peut-elle prouver la commande des deux décorateurs ? Celle de Mme Jaidi ?
2. Peut-elle réclamer les 220 000 DH à Mme Sqalli seule ? Que fera ensuite Mme Sqalli ?
3. Jusqu'à quelle date peut-elle agir contre les décorateurs ?
4. La société insère désormais une clause « tout litige relève du tribunal de commerce » dans les bons de commande de ses clients particuliers. Est-ce possible ?

<details><summary>Voir le corrigé</summary>

1. **Décorateurs** : oui. Entre commerçants, la preuve est **libre** (art. 334) : messages, bons de livraison et comptabilité régulière suffisent. **Mme Jaidi** : l'acte est **mixte**. Les règles commerciales ne peuvent pas lui être opposées (art. 4) ; au-delà de 10 000 DH, il faut en principe un **écrit** (art. 443 du DOC). Le seul témoignage du vendeur ne suffira pas.
2. **Oui** : la solidarité se présume entre codébiteurs commerçants (art. 335). Après avoir payé, Mme Sqalli se retourne contre M. Ouali pour sa part, soit **110 000 DH** s'ils ont commandé à parts égales.
3. L'action se prescrit par **cinq ans** (art. 5) à partir de l'échéance : jusqu'au **30 avril 2031**.
4. **Oui** : l'article 35 de la loi 58-25 permet à un commerçant et à un non-commerçant de **convenir** de la compétence du tribunal de commerce pour les litiges nés des actes du commerçant. Encore faut-il que le client ait réellement accepté la clause ; et le tribunal de commerce ne statue en principe que sur les demandes de plus de 80 000 DH.

</details>

### Exercice 6 — Dissertation guidée : « Le droit des affaires est-il un droit d'exception ? »

1. Dégagez la problématique en une phrase.
2. Proposez un plan en deux parties et deux sous-parties, avec un article pour chaque idée.
3. Rédigez la conclusion en trois phrases.

<details><summary>Voir le corrigé</summary>

**1. Problématique.** Le droit des affaires écarte-t-il le droit civil, ou se contente-t-il de l'adapter aux besoins du commerce ?

**2. Plan proposé.**

**I. Un droit qui déroge au droit civil**
- **A. Des règles plus rapides** : preuve libre (art. 334) contre écrit au-delà de 10 000 DH (art. 443 du DOC) ; prescription de cinq ans (art. 5) contre quinze ans (art. 387 du DOC).
- **B. Des règles qui protègent le crédit** : solidarité présumée (art. 335), rigueur des effets de commerce (art. 159 et 201), publicité de la vente du fonds (art. 83).

**II. Un droit qui reste appuyé sur le droit civil**
- **A. Le DOC comme droit commun** : l'article 2 du Code de commerce renvoie au droit civil quand la loi commerciale et les usages se taisent ; la formation du contrat commercial obéit au DOC.
- **B. Une limite : le non-commerçant** : l'article 4 empêche d'opposer les règles commerciales à celui pour qui l'acte est civil.

**3. Conclusion.** Le droit des affaires est un droit **spécial** plutôt qu'un droit isolé. Il déroge au droit civil quand la rapidité ou le crédit l'exigent, et y revient pour tout le reste. Les réformes récentes vont plus loin : elles créent des règles que le droit civil ne connaît pas, comme la sauvegarde ou les délais de paiement.

**Conseil de notation** : un plan « I. Définition, II. Sources » récite le cours et ne répond pas à la question posée.

</details>
`,
    qcm: [
      { q: "Selon l'article premier du Code de commerce, celui-ci régit :", choix: ["Les contrats de travail", "Les actes de commerce et les commerçants", "Les sociétés civiles", "Les impôts des entreprises"], bonne: 1, explication: "Le droit des affaires est plus large que ce noyau commercial." },
      { q: "En matière commerciale, la preuve est en principe :", choix: ["Libre", "Toujours écrite", "Réservée aux actes notariés", "Interdite par témoins"], bonne: 0, explication: "Article 334 du Code de commerce, sauf écrit exigé par la loi ou la convention." },
      { q: "Deux commerçants achètent ensemble une marchandise sans clause particulière. Ils sont :", choix: ["Tenus chacun de la moitié seulement", "Libérés si l'un paie la moitié", "Tenus seulement si le contrat est notarié", "Tenus solidairement, car la solidarité se présume"], bonne: 3, explication: "Article 335 : en matière d'obligations commerciales, la solidarité se présume." },
      { q: "Les obligations nées entre commerçants à l'occasion de leur commerce se prescrivent par :", choix: ["1 an", "3 ans", "5 ans", "15 ans"], bonne: 2, explication: "Article 5 du Code de commerce, sauf dispositions spéciales contraires." },
      { q: "Selon l'article 2 du Code de commerce, à défaut de loi commerciale, le juge applique d'abord :", choix: ["Le droit civil", "La doctrine", "Les coutumes et usages du commerce", "Le droit français"], bonne: 2, explication: "Le droit civil ne vient qu'ensuite, s'il ne contredit pas les principes du droit commercial." },
      { q: "Un usage local des négociants de Casablanca et un usage général du commerce se contredisent. Le juge applique :", choix: ["L'usage général", "L'usage local", "Aucun des deux", "Le plus ancien"], bonne: 1, explication: "Article 3 : les usages spéciaux et locaux priment les usages généraux." },
      { q: "Les tribunaux de commerce ont été créés par :", choix: ["La loi 15-95", "La loi 53-95", "La loi 17-95", "La loi 31-08"], bonne: 1, explication: "Loi promulguée en 1997, remplacée par la loi 58-25 depuis le 24 août 2026." },
      { q: "Le tribunal de commerce est compétent pour les demandes dont le principal dépasse :", choix: ["5 000 DH", "10 000 DH", "80 000 DH", "100 000 DH"], bonne: 2, explication: "Article 35 de la loi 58-25 ; en dessous, tribunal de première instance." },
      { q: "La loi 95-17 de 2022 organise :", choix: ["L'arbitrage et la médiation conventionnelle", "Les baux commerciaux", "Le chèque", "Le registre du commerce"], bonne: 0, explication: "Elle permet de régler les litiges d'affaires hors des tribunaux étatiques." },
      { q: "L'article 35 de la Constitution de 2011 garantit notamment :", choix: ["Le monopole de l'État sur le commerce", "La gratuité du crédit", "L'interdiction des sociétés étrangères", "La liberté d'entreprendre et la libre concurrence"], bonne: 3, explication: "C'est le fondement constitutionnel du droit des affaires." },
      { q: "L'injonction de payer devant le tribunal de commerce suppose notamment :", choix: ["L'accord du débiteur", "Une dette contestée", "Un titre comme une lettre de change et une somme supérieure à 80 000 DH", "Un débiteur domicilié à l'étranger"], bonne: 2, explication: "Loi 58-25, art. 233 : effet de commerce, titre authentique ou reconnaissance de dette." },
      { q: "Une ordonnance d'injonction de payer qui n'est pas notifiée dans l'année :", choix: ["Reste exécutoire cinq ans", "Est réputée non avenue", "Devient un jugement définitif", "Est transmise à la cour d'appel"], bonne: 1, explication: "Loi 58-25, art. 240 ; le créancier peut encore agir au fond." },
      { q: "En principe, le tribunal territorialement compétent est celui :", choix: ["Du domicile du défendeur", "Du demandeur", "De Casablanca", "Choisi par le greffier"], bonne: 0, explication: "Loi 58-25, art. 66 : domicile réel ou élu du défendeur." },
    ],
  },

  2: {
    titre: "Les actes de commerce",
    description: "Actes de commerce en droit marocain : activités des articles 6 à 8, lettre de change et billet à ordre (art. 9), accessoire (art. 10) et actes mixtes (art. 4).",
    resume: md`
## L'essentiel — Les actes de commerce

- La qualification commande le régime : **preuve libre**, **solidarité présumée**, **prescription de 5 ans**, **tribunal de commerce**.
- Critères doctrinaux : **spéculation**, **entremise**, **entreprise** ; aucun ne suffit seul.
- **Par nature** (art. 6) : 19 activités exercées de façon **habituelle ou professionnelle** (achat pour revendre, industrie et artisanat, transport, banque, assurances à primes fixes, entremise, BTP, services, télécoms…).
- Spécificités marocaines : l'**achat d'immeubles pour revendre** et l'**activité artisanale** sont commerciaux.
- Art. 7 : commerce **maritime et aérien** ; art. 8 : liste ouverte par **assimilation**.
- Restent civils : **agriculture**, **professions libérales**, achats pour **usage personnel**, vente de ses propres œuvres.
- **Par la forme** (art. 9) : la **lettre de change** toujours ; le **billet à ordre** seulement s'il résulte d'une **transaction commerciale** ; sociétés commerciales par la forme (SA, SARL, SNC, SCS, SCA).
- **Par accessoire** (art. 10) : actes du commerçant pour son commerce, **présomption simple** ; s'étend aux faits juridiques (concurrence déloyale, accident de livraison).
- **Acte mixte** (art. 4) : règles commerciales appliquées seulement à la partie pour qui l'acte est commercial ; le non-commerçant prouve librement et choisit son juge.
- Méthode : forme → nature (habitude) → accessoire → situation de l'autre partie → conséquences.
- **Cautionnement** : civil en principe ; commercial si la caution s'engage pour son commerce, et alors **solidaire** (art. 1133 du DOC).
- **Cas discutés** : vente en ligne habituelle = commerce ; plateforme = entremise ; agriculteur qui achète sa matière première = activité industrielle.
`,
    exercices: md`
### Exercice 2 — Commercial ou civil ?

Indiquez pour chaque opération si elle est commerciale, civile ou mixte, et justifiez :
a) Une coopérative laitière vend le lait de ses membres à une centrale laitière.
b) Un architecte de Rabat achète des logiciels de dessin pour son cabinet.
c) Une société de location de voitures loue un véhicule à un touriste.
d) Un particulier achète un terrain, y construit une villa et la vend dix ans plus tard pour partir à l'étranger.
e) Un menuisier qui travaille seul dans son atelier de Salé fabrique et vend des portes sur commande.
f) Un salarié souscrit, pour payer son voyage, un billet à ordre au profit d'une agence de voyages.

<details><summary>Voir le corrigé</summary>

a) **Civil pour la coopérative** (pas de recherche de profit pour elle-même, régime de la loi 112-12), **commercial pour la centrale laitière** qui achète pour transformer et revendre (art. 6-1° et 5°) : acte **mixte**.
b) **Civil pour l'architecte** (profession libérale) ; commercial pour l'éditeur ou le revendeur des logiciels : acte **mixte**.
c) **Commercial pour le loueur** : location de meubles corporels achetés en vue de les louer (art. 6-1°) ; civil pour le touriste : acte **mixte**.
d) **Civil** : l'achat n'a pas été fait « en vue de revendre » ; il s'agit de la gestion d'un patrimoine personnel, sans habitude.
e) **Commercial** : l'activité **artisanale** exercée de façon habituelle figure à l'article 6-5° ; le menuisier est commerçant en droit marocain. Pour ses clients particuliers, l'acte est civil : acte mixte.
f) Le billet à ordre **résulte d'une transaction commerciale** (la vente d'un voyage par une agence, art. 6-13°) : il est commercial même pour le salarié non commerçant (art. 9). Le contrat de voyage lui-même reste mixte.

</details>

### Exercice 3 — Les conséquences d'un acte mixte

M. Alaoui, fonctionnaire, a acheté à crédit un téléviseur de 14 000 DH au magasin Électro Plus (SARL). Il n'existe ni contrat ni facture signée, seulement un message vocal où M. Alaoui reconnaît « devoir encore 8 000 DH ». Électro Plus a par ailleurs vendu un lot de climatiseurs à deux hôtels de Marrakech, la SA Palmeraie et la SA Oasis, qui ont commandé ensemble pour 600 000 DH.
1. Électro Plus peut-elle prouver librement sa créance contre M. Alaoui ?
2. Si M. Alaoui reproche à Électro Plus un vice du téléviseur, comment peut-il prouver ?
3. Électro Plus peut-elle réclamer 600 000 DH à la seule SA Palmeraie ?
4. Dans quel délai Électro Plus doit-elle agir contre M. Alaoui ?

<details><summary>Voir le corrigé</summary>

1. **Non.** L'acte est mixte ; selon l'article 4, les règles commerciales ne sont pas opposables à la partie pour qui l'acte est civil. Électro Plus doit respecter la preuve civile : le montant initial (14 000 DH) dépasse 10 000 DH, un écrit serait en principe exigé (art. 443 DOC). L'aveu de M. Alaoui (message vocal reconnaissant 8 000 DH) peut toutefois être retenu par le juge comme commencement de preuve ou aveu extrajudiciaire, selon les règles du DOC.
2. Par **tout moyen** : contre le commerçant, la preuve est libre (art. 334 combiné avec l'art. 4).
3. **Oui.** Entre Électro Plus et les deux hôtels, l'acte est commercial pour tous ; la **solidarité se présume** entre codébiteurs d'une obligation commerciale (art. 335).
4. **Cinq ans** : l'article 5 vise les obligations nées à l'occasion du commerce entre commerçants **et non-commerçants**.

</details>

### Exercice 4 — Trois garants, trois régimes

1. Mme Lahrichi, enseignante, se porte caution du prêt de son frère, sans rien recevoir en échange.
2. La SARL Nord Ciment se porte caution de son plus gros client, une entreprise de BTP, pour que celui-ci obtienne un crédit et continue à lui acheter du ciment.
3. M. Bouayad, retraité, signe « bon pour aval » sur une lettre de change acceptée par son voisin.

Pour chacun : quelle est la nature de l'engagement ? Le créancier peut-il l'attaquer directement, sans poursuivre d'abord le débiteur ?

<details><summary>Voir le corrigé</summary>

| Garant | Nature | Poursuite directe ? |
|---|---|---|
| **Mme Lahrichi** | **Acte civil** : service rendu à un proche | **Non**, sauf clause de solidarité : elle peut demander que le créancier saisisse d'abord les biens de son frère (bénéfice de discussion, art. 1136 du DOC) |
| **SARL Nord Ciment** | **Acte de commerce** : société commerciale par la forme, qui s'engage dans l'intérêt de son commerce | **Oui** : quand le cautionnement est un acte de commerce pour la caution, les règles de la **solidarité** s'appliquent (art. 1133 du DOC) |
| **M. Bouayad** | **Acte de commerce par la forme** : il signe une lettre de change (art. 9) | **Oui** : tous les signataires sont solidaires envers le porteur (art. 201) |

Le même mot, « garantir », cache donc trois régimes. L'erreur classique consiste à protéger M. Bouayad parce qu'il est retraité : sa qualité ne compte pas, seule compte la **forme** du titre. Attention aussi à sa formule : il n'a pas dit pour qui il s'engage ; son aval est donc réputé donné pour le **tireur** (art. 180), pas pour son voisin.

</details>

### Exercice 5 — Huit opérations en un tableau

Qualifiez chaque opération (par nature, par la forme, par accessoire, civil, mixte) et citez l'article :
a) une agence vend un voyage à Istanbul à une famille ;
b) un pêcheur vend les poissons qu'il a pris ;
c) une mareyeuse achète ce poisson et le revend aux restaurants ;
d) un architecte facture les plans d'une villa ;
e) un libraire achète des étagères pour sa boutique ;
f) une start-up héberge le siège de trente petites entreprises contre un abonnement ;
g) un étudiant vend son vélo sur un site d'annonces ;
h) une SARL loue une ferme et y cultive des fraises.

<details><summary>Voir le corrigé</summary>

| Cas | Qualification | Justification |
|---|---|---|
| a) | **Mixte** | Par nature pour l'agence (art. 6-13°), civil pour la famille |
| b) | **Civil** | Le pêcheur n'a rien acheté avant de vendre ; il vend le produit de son travail |
| c) | **Par nature** | Achat de meubles pour les revendre, de façon habituelle (art. 6-1°) |
| d) | **Civil** | Profession libérale |
| e) | **Par accessoire** | Acte accompli par un commerçant pour son commerce (art. 10) |
| f) | **Par nature** | Domiciliation d'entreprises (art. 6-19°) |
| g) | **Civil** | Acte isolé, objet acheté pour un usage personnel |
| h) | **Par la forme** | La SARL est commerciale quel que soit son objet (loi 5-96), même si l'activité est agricole |

**Méthode** : cherchez d'abord la **forme** (h), puis l'**achat préalable** et l'habitude (b, c, g), puis le **lien avec le commerce** (e). Regardez enfin l'autre partie pour repérer l'acte mixte (a).

</details>

### Exercice 6 — La boutique en ligne de Ghita

Depuis janvier 2026, Ghita, employée de bureau à El Jadida, achète chaque semaine des soins à l'argan chez une coopérative et les revend sur son site, une soixantaine de commandes par mois. Elle n'est inscrite nulle part. En mai, elle achète un appareil photo à 14 000 DH pour ses photos de produits, puis un téléviseur pour sa mère. En juin, une cliente, professeure, commande pour 12 500 DH de produits destinés à un mariage et refuse de payer ; Ghita n'a qu'un échange téléphonique.

1. Les ventes de Ghita sont-elles des actes de commerce ? Est-elle commerçante ?
2. Qualifiez les deux achats de mai.
3. Comment la cliente peut-elle prouver contre Ghita ? Et Ghita contre la cliente ?
4. Un avocat conseille à Ghita de demander un écrit au-dessus d'un certain montant. Lequel, et pourquoi ?

<details><summary>Voir le corrigé</summary>

1. **Oui.** Elle achète pour revendre (art. 6-1°) et le fait chaque semaine : l'**habitude** est établie. Vendre en ligne ou en boutique ne change rien. Elle est **commerçante** en fait, même si elle est aussi salariée. Non inscrite, elle ne peut pas invoquer cette qualité contre les tiers, mais elle en supporte les obligations (art. 59).
2. **Appareil photo** : acte de commerce **par accessoire** (art. 10), car il sert à la vente. **Téléviseur** : acte **civil**, car il est offert à sa mère ; Ghita peut renverser la présomption de l'article 10 en prouvant cet usage familial.
3. L'acte est **mixte**. La cliente prouve contre Ghita **par tout moyen**. Ghita, elle, doit respecter le droit civil (art. 4) : au-delà de **10 000 DH**, il faut un écrit (art. 443 du DOC). Pour 12 500 DH, le souvenir d'un appel ne suffit pas.
4. Au-dessus de **10 000 DH**. En pratique, Ghita doit faire valider la commande par un écrit, même électronique, que la cliente accepte clairement. C'est une règle de prudence pour tout commerçant qui vend à des particuliers.

</details>
`,
    qcm: [
      { q: "L'agriculteur qui vend sa propre récolte réalise :", choix: ["Un acte civil", "Un acte de commerce par nature", "Un acte de commerce par la forme", "Un acte de commerce par accessoire"], bonne: 0, explication: "L'activité agricole ne figure pas à l'article 6 : il n'y a pas d'achat pour revendre." },
      { q: "En droit marocain, l'achat d'immeubles en vue de les revendre est :", choix: ["Toujours civil", "Interdit aux particuliers", "Commercial seulement pour les sociétés", "Une activité commerciale de l'article 6"], bonne: 3, explication: "Article 6-3° du Code de commerce." },
      { q: "La qualité de commerçant s'acquiert par l'exercice des activités de l'article 6 :", choix: ["De façon occasionnelle", "Uniquement après immatriculation", "De façon habituelle ou professionnelle", "Uniquement en société"], bonne: 2, explication: "Un acte isolé ne fait pas un commerçant." },
      { q: "L'article 8 du Code de commerce rend la liste des activités commerciales :", choix: ["Limitative", "Ouverte par assimilation", "Applicable aux seules sociétés", "Facultative"], bonne: 1, explication: "Toute activité assimilable à celles des articles 6 et 7 est commerciale." },
      { q: "La lettre de change est commerciale :", choix: ["Quelle que soit la qualité des signataires", "Seulement entre commerçants", "Seulement si elle dépasse 20 000 DH", "Seulement si elle est acceptée"], bonne: 0, explication: "Article 9 : acte de commerce par la forme." },
      { q: "Le billet à ordre signé par un non-commerçant est commercial :", choix: ["Toujours", "Jamais", "S'il est avalisé", "Lorsqu'il résulte d'une transaction commerciale"], bonne: 3, explication: "Article 9, second tiret." },
      { q: "L'achat d'un camion de livraison par un épicier est :", choix: ["Un acte civil", "Un acte de commerce par la forme", "Un acte de commerce par accessoire", "Un acte mixte pour l'épicier"], bonne: 2, explication: "Article 10 : acte accompli par le commerçant à l'occasion de son commerce." },
      { q: "La présomption de l'article 10 est :", choix: ["Irréfragable", "Simple : le commerçant peut prouver le caractère personnel de l'acte", "Réservée aux sociétés", "Applicable aux salariés"], bonne: 1, explication: "La loi dit : sauf preuve contraire." },
      { q: "Dans un acte mixte, le non-commerçant qui agit contre le commerçant peut prouver :", choix: ["Par tout moyen", "Uniquement par écrit", "Uniquement par acte notarié", "Uniquement par témoins"], bonne: 0, explication: "La liberté de la preuve s'applique contre la partie pour qui l'acte est commercial (art. 4)." },
      { q: "Une SARL qui exploite une exploitation agricole est :", choix: ["Une société civile", "Une coopérative", "Un groupement d'intérêt économique", "Une société commerciale par la forme"], bonne: 3, explication: "La SARL est commerciale quel que soit son objet (loi 5-96)." },
      { q: "Le cautionnement donné par un père pour le prêt de son fils est :", choix: ["Un acte de commerce par nature", "Un acte de commerce par la forme", "Un acte civil", "Toujours solidaire"], bonne: 2, explication: "Sans intérêt commercial ni clause de solidarité, il reste civil (art. 1133 du DOC)." },
      { q: "La domiciliation d'entreprises est :", choix: ["Une activité civile", "Une activité commerciale de l'article 6", "Une profession libérale", "Réservée aux notaires"], bonne: 1, explication: "Article 6-19°, ajouté par la loi 89-17." },
      { q: "Un agriculteur qui achète les olives de ses voisins pour produire et vendre de l'huile :", choix: ["Exerce une activité industrielle et commerciale", "Fait seulement des actes civils", "Ne peut pas vendre son huile", "Devient artisan d'art"], bonne: 0, explication: "L'achat de matière première à des tiers le fait sortir de l'activité agricole." },
    ],
  },

  3: {
    titre: "Le commerçant : qualité, capacité et obligations",
    description: "Qualité de commerçant : habitude et indépendance, capacité (art. 12 à 17), incompatibilités, registre du commerce, comptabilité et auto-entrepreneur.",
    resume: md`
## L'essentiel — Le commerçant

- **Trois conditions** : activité des art. 6 à 8, exercée de façon **habituelle ou professionnelle**, **en son nom et pour son compte** (indépendance).
- Ne sont pas commerçants : salariés, dirigeants de société, mandataires ; le sont : associé en nom collectif, gérant libre (art. 153).
- **Présomptions** : l'immatriculé est présumé commerçant (art. 58) ; celui qui exerce malgré une interdiction, une déchéance ou une incompatibilité est **réputé commerçant** (art. 11).
- **Capacité** (art. 12) : statut personnel, majorité à **18 ans** ; mineur autorisé ou émancipé (tarchid, dès 16 ans) avec **inscription au registre** (art. 13) ; femme mariée libre, convention contraire **nulle** (art. 17).
- **Incompatibilités** (fonctionnaires, magistrats, professions libérales), **interdictions**, **déchéances** : sanctions pour l'auteur, actes valables pour les tiers.
- **Compte bancaire** obligatoire (art. 18) ; **comptabilité** selon la loi 9-88, conservation **10 ans**.
- Force probante : comptabilité régulière admise **entre commerçants** (art. 19) ; opposable au commerçant **même irrégulière** (art. 20).
- **Registre du commerce** : registres locaux (greffe) et registre central (**OMPIC**, certificat négatif) ; électronique depuis la loi **89-17** ; immatriculation dans les **3 mois** (art. 75), modifications dans le **mois**.
- Non-immatriculé : ne peut se prévaloir de sa qualité mais en supporte les obligations (art. 59) ; amende de **1 000 à 5 000 DH** après mise en demeure d'un mois (art. 62).
- **Auto-entrepreneur** (loi 114-13) : plafonds de CA de **500 000 DH** (commerce, industrie, artisanat) et **200 000 DH** (services), pas d'immatriculation au RC, comptabilité allégée, impôt sur le CA encaissé.
- **Nom commercial** : certificat négatif, puis inscription dans les **90 jours** (art. 74) ; droit perdu après plus de **3 ans** sans usage (art. 73).
- **Radiation d'office** : décès depuis plus d'un an, interdiction définitive, arrêt depuis plus de 3 ans (art. 54) ; fausse déclaration de mauvaise foi = délit (art. 64).
`,
    exercices: md`
### Exercice 2 — Commerçant ou non ?

Dites si chaque personne a la qualité de commerçant, en justifiant :
a) Nadia, directrice générale salariée de la SA Maghreb Textile.
b) Hicham, associé d'une SNC qui exploite une station-service à Kénitra.
c) Rim, qui loue en gérance libre le restaurant d'un tiers à Essaouira.
d) Brahim, notaire, qui achète et revend chaque année plusieurs terrains.
e) Fatima, inscrite au registre du commerce depuis 2015 mais qui a cessé toute activité en 2020 sans se faire radier.
f) Saïd, qui vend une seule fois la voiture qu'il utilisait pour aller au travail.

<details><summary>Voir le corrigé</summary>

a) **Non** : dirigeante salariée, elle agit au nom de la société ; c'est la SA qui est commerçante.
b) **Oui** : l'associé en nom collectif a la qualité de commerçant et répond indéfiniment et solidairement des dettes sociales (loi 5-96).
c) **Oui** : le gérant libre exploite le fonds à ses risques et périls ; l'article 153 lui reconnaît la qualité de commerçant.
d) **Oui**, par application de l'**article 11** : l'achat d'immeubles pour revendre est commercial (art. 6-3°) et l'habitude est établie ; l'incompatibilité avec la fonction de notaire ne l'empêche pas d'être réputé commerçant, mais l'expose à des sanctions disciplinaires.
e) **Présumée commerçante** (art. 58) tant qu'elle reste immatriculée ; elle peut renverser la présomption en prouvant la cessation d'activité, mais elle a intérêt à demander sa **radiation** pour ne plus être exposée à cette présomption.
f) **Non** : acte isolé, achat initial fait pour un usage personnel et non en vue de revendre.

</details>

### Exercice 3 — Les délais du registre du commerce

La SARL Rif Logistique a été constituée le 10 janvier 2026 à Tanger. Son gérant a changé le 3 mars 2026, et le siège a été transféré le 20 avril 2026. Le 15 juin 2026, aucune formalité n'a été faite.
1. Jusqu'à quelle date la société devait-elle demander son immatriculation ?
2. Jusqu'à quelle date fallait-il inscrire le changement de gérant et le transfert du siège ?
3. Le nouveau gérant peut-il opposer à un fournisseur la révocation de l'ancien gérant, qui a continué à commander au nom de la société ?
4. Quelle sanction l'administration peut-elle infliger, et à quelle condition ?

<details><summary>Voir le corrigé</summary>

1. Dans les **trois mois** de la constitution (art. 75) : au plus tard le **10 avril 2026**.
2. Les inscriptions sans délai spécial doivent être requises dans le **mois** de l'acte ou du fait (art. 75, dernier alinéa) : au plus tard le **3 avril 2026** pour le changement de gérant et le **20 mai 2026** pour le transfert du siège.
3. **Non**, en principe : seuls les faits et actes régulièrement inscrits sont **opposables aux tiers** (art. 61). La société reste engagée envers le fournisseur de bonne foi, sauf à prouver que celui-ci connaissait la révocation au moment où il a traité.
4. Une amende de **1 000 à 5 000 DH** frappant le gérant tenu de requérir les inscriptions (art. 62), mais seulement à l'expiration d'un délai d'**un mois** après une **mise en demeure** de l'administration restée sans effet.

</details>

### Exercice 4 — Deux entrepreneurs pour un seul nom

Meryem obtient de l'OMPIC un certificat négatif pour le nom « Saveurs du Rif » le 12 janvier 2026. Occupée par ses travaux, elle demande l'inscription du nom au registre le 20 avril 2026. Entre-temps, le 15 avril, Anouar a obtenu à son tour un certificat négatif pour ce nom et l'a fait inscrire et publier.

1. Jusqu'à quelle date Meryem pouvait-elle inscrire le nom ?
2. Qui a le droit d'utiliser « Saveurs du Rif » ?
3. Un cousin d'Anouar, qui porte le même nom de famille que lui, veut ouvrir un commerce concurrent sous ce nom de famille, déjà inscrit par Anouar pour une autre boutique. Que doit-il faire ?
4. Anouar n'utilise finalement jamais « Saveurs du Rif ». Que peut faire Meryem en 2030 ?

<details><summary>Voir le corrigé</summary>

1. Le nom doit être inscrit dans les **90 jours** de la délivrance du certificat (art. 74) : 19 jours en janvier, 28 en février, 31 en mars et 12 en avril, soit au plus tard le **12 avril 2026**. La demande du 20 avril arrive trop tard : le certificat ne permet plus l'inscription.
2. **Anouar**. L'usage exclusif appartient à celui dont le nom est **inscrit et publié** dans un journal d'annonces légales (art. 70). L'antériorité du certificat de Meryem ne compte plus.
3. Il peut utiliser son nom de famille, mais en y **ajoutant une indication** qui le distingue clairement du nom déjà inscrit (art. 70), par exemple son prénom et son activité.
4. Le privilège se perd quand le nom n'a pas été utilisé pendant **plus de trois ans** à partir de l'inscription (art. 73). Meryem peut demander au tribunal la **radiation** de cette inscription, puis demander un nouveau certificat négatif.

</details>

### Exercice 5 — Hamza, graphiste auto-entrepreneur

En 2027, Hamza, auto-entrepreneur à Beni Mellal, encaisse 185 000 DH de prestations de graphisme, dont 130 000 DH versés par une seule agence. Sa sœur Lina, auto-entrepreneuse elle aussi, vend des vêtements : 520 000 DH encaissés la même année.

1. Hamza et Lina respectent-ils les plafonds ?
2. Que doit faire l'agence quand elle paie Hamza ? Calculez le montant.
3. Hamza doit-il s'immatriculer au registre du commerce ? Tenir une comptabilité complète ?
4. Un fournisseur impayé de Lina peut-il saisir sa voiture personnelle ?

<details><summary>Voir le corrigé</summary>

1. **Hamza** : oui, 185 000 DH est inférieur au plafond de **200 000 DH** des prestations de services. **Lina** : non, 520 000 DH dépasse le plafond de **500 000 DH** des activités commerciales ; elle doit passer au régime de droit commun (immatriculation, comptabilité).
2. L'agence retient à la source **20 %** de la partie qui dépasse **100 000 DH** pour un même client : $(130\,000 - 100\,000) \times 20\,\% = 6\,000$ DH, qu'elle verse à l'État. Hamza reçoit donc 124 000 DH de ce client.
3. **Non** aux deux questions : il est inscrit au **registre national de l'auto-entrepreneur** et tient un simple registre des recettes et des achats.
4. **Oui** en principe : l'auto-entrepreneur répond de ses dettes professionnelles sur son **patrimoine personnel**. C'est la grande différence avec l'associé d'une SARL.

</details>

### Exercice 6 — Le magasin après le décès du père

M. Haddad, commerçant immatriculé à Khouribga, meurt le 3 mars 2026. Il laisse sa veuve, une fille majeure, Kawtar, et un fils de 15 ans, Ilyas. La famille veut continuer le commerce ensemble. Le frère de M. Haddad est désigné pour gérer les biens d'Ilyas.

1. Quelle formalité la famille doit-elle accomplir au registre du commerce ?
2. Que se passe-t-il si personne ne fait rien ?
3. Le gérant des biens d'Ilyas peut-il investir librement la part de l'enfant dans le magasin ?
4. Deux ans plus tard, le partage attribue le magasin à Kawtar seule. Que doit-elle demander ?

<details><summary>Voir le corrigé</summary>

1. La poursuite du commerce en **indivision** oblige tous les copropriétaires à demander une **nouvelle immatriculation** (art. 53). L'ancienne inscription, au nom du père, ne peut pas servir.
2. L'inscription du père sera **radiée d'office** quand le décès remonte à plus d'**un an**, donc après le **3 mars 2027** (art. 54).
3. **Non.** Le tuteur testamentaire ou datif ne peut investir l'argent du mineur dans le commerce qu'avec une **autorisation spéciale du juge**, inscrite à son registre du commerce (art. 14). S'il mène l'affaire à la procédure collective par une mauvaise gestion, il risque les sanctions prévues pour les dirigeants.
4. Elle demande la **radiation** des copropriétaires et une **nouvelle immatriculation** à son seul nom (art. 53).

</details>
`,
    qcm: [
      { q: "Le directeur général salarié d'une société anonyme est :", choix: ["Non commerçant : c'est la société qui est commerçante", "Commerçant", "Commerçant s'il détient des actions", "Commerçant s'il signe des chèques"], bonne: 0, explication: "Il agit au nom et pour le compte de la société, sans indépendance." },
      { q: "Toute personne immatriculée au registre du commerce est :", choix: ["Définitivement commerçante", "Dispensée de comptabilité", "Exemptée de procédures collectives", "Présumée commerçante, sauf preuve contraire"], bonne: 3, explication: "Article 58 du Code de commerce." },
      { q: "Un fonctionnaire qui exerce habituellement le commerce malgré l'incompatibilité est :", choix: ["Jamais commerçant", "Commerçant seulement s'il est immatriculé", "Réputé commerçant", "Protégé contre la liquidation judiciaire"], bonne: 2, explication: "Article 11 du Code de commerce." },
      { q: "La femme mariée qui veut exercer le commerce :", choix: ["Doit obtenir l'autorisation de son mari", "N'a besoin d'aucune autorisation de son mari", "Doit obtenir l'autorisation du juge", "Doit exercer en société"], bonne: 1, explication: "Article 17 : toute convention contraire est réputée nulle." },
      { q: "L'autorisation du mineur à exercer le commerce doit être :", choix: ["Inscrite au registre du commerce", "Publiée au Bulletin officiel", "Approuvée par la CNSS", "Notifiée à Bank Al-Maghrib"], bonne: 0, explication: "Article 13 du Code de commerce." },
      { q: "L'immatriculation d'une personne physique au registre du commerce doit être demandée dans :", choix: ["Les 15 jours", "Le mois", "Les 3 mois", "L'année"], bonne: 2, explication: "Article 75 : trois mois après l'ouverture de l'établissement ou l'acquisition du fonds." },
      { q: "Le registre central du commerce est tenu par :", choix: ["Bank Al-Maghrib", "La DGI", "Le tribunal de commerce de Rabat", "L'OMPIC"], bonne: 3, explication: "L'OMPIC délivre notamment le certificat négatif." },
      { q: "Les documents comptables du commerçant doivent être conservés pendant :", choix: ["3 ans", "5 ans", "10 ans", "20 ans"], bonne: 2, explication: "Loi 9-88 relative aux obligations comptables des commerçants." },
      { q: "Les tiers peuvent opposer au commerçant le contenu de sa comptabilité :", choix: ["Seulement si elle est régulière", "Seulement devant un arbitre", "Même si elle est irrégulièrement tenue", "Jamais"], bonne: 2, explication: "Article 20 du Code de commerce." },
      { q: "Le plafond de chiffre d'affaires de l'auto-entrepreneur pour une activité de services est de :", choix: ["100 000 DH", "200 000 DH", "500 000 DH", "1 000 000 DH"], bonne: 1, explication: "500 000 DH pour les activités commerciales, industrielles et artisanales (loi 114-13)." },
      { q: "Après la délivrance du certificat négatif, le nom commercial doit être inscrit dans :", choix: ["30 jours", "60 jours", "90 jours", "Un an"], bonne: 2, explication: "Article 74 du Code de commerce." },
      { q: "Un commerçant étranger est capable de faire le commerce au Maroc :", choix: ["À 18 ans, même si sa loi nationale exige davantage", "À 21 ans", "Selon sa seule loi nationale", "Jamais sans associé marocain"], bonne: 0, explication: "Article 15 du Code de commerce." },
      { q: "L'inscription d'un commerçant décédé depuis plus d'un an est :", choix: ["Transmise à l'aîné des enfants", "Radiée d'office", "Valable dix ans", "Suspendue par l'OMPIC"], bonne: 1, explication: "Article 54 ; les héritiers qui continuent demandent une nouvelle immatriculation (art. 53)." },
    ],
  },

  4: {
    titre: "Le fonds de commerce et le bail commercial",
    description: "Fonds de commerce : définition (art. 79), clientèle et autres éléments (art. 80), droit au bail, renouvellement et indemnité d'éviction (loi 49-16).",
    resume: md`
## L'essentiel — Fonds de commerce et bail commercial

- **Fonds de commerce** (art. 79) : **bien meuble incorporel**, ensemble de biens mobiliers affectés à une activité commerciale ; universalité de fait **sans créances ni dettes**.
- **Élément obligatoire** (art. 80) : la **clientèle** (attachée à la personne) et l'**achalandage** (attiré par l'emplacement) ; clientèle réelle, actuelle et **propre**, avec autonomie de l'exploitant.
- **Incorporels** : nom commercial, enseigne, **droit au bail**, marques, brevets, dessins et modèles (loi 17-97, OMPIC, marque protégée 10 ans renouvelables), licences transmissibles.
- **Corporels** : matériel, outillage, mobilier, **marchandises** (exclues du nantissement).
- Exclus : **immeubles**, créances, dettes ; mais les **contrats de travail** se poursuivent avec l'acquéreur (art. 19 du Code du travail).
- Protection : action en **concurrence déloyale** (art. 84 DOC), action en contrefaçon, garantie d'éviction et clause de **non-concurrence** limitée.
- **Loi 49-16** : bail **écrit à date certaine** (art. 3), état des lieux.
- **Renouvellement** : après **2 ans** de jouissance effective et continue (art. 4) ou versement d'un **pas-de-porte** écrit ; droit d'ordre public.
- **Indemnité d'éviction** (art. 7) : valeur du fonds sur la base des **déclarations fiscales des 4 dernières années** + aménagements + éléments perdus + frais de déménagement.
- Dispense d'indemnité : loyers impayés après mise en demeure de **15 jours**, détérioration, changement d'activité non autorisé, immeuble menaçant ruine.
- **Congé** motivé : **15 jours** (loyers, ruine) ou **3 mois** (reprise, démolition, motif sérieux) ; loyers impayés : au moins **3 mois** dus (art. 8 et 26).
- **Démolition** : 3 ans de loyer et priorité de retour (art. 9) ; **cession du bail** libre, avec préférence du bailleur pendant **30 jours** (art. 25).
`,
    exercices: md`
### Exercice 2 — Élément du fonds ou non ?

Pour la boutique de prêt-à-porter « Dar Nour » à Rabat, dites si chaque élément fait partie du fonds de commerce, et à quel titre :
a) La marque « Nour Couture » déposée à l'OMPIC.
b) Les murs de la boutique, dont la commerçante est propriétaire.
c) Un stock de 400 caftans.
d) Une créance de 35 000 DH sur une cliente.
e) Le compte Instagram de la boutique, suivi par 50 000 personnes.
f) Un emprunt bancaire de 200 000 DH.
g) Le contrat de travail de la couturière.

<details><summary>Voir le corrigé</summary>

a) **Oui**, élément incorporel (propriété industrielle, art. 80 ; loi 17-97).
b) **Non** : un immeuble n'est jamais un élément du fonds, bien meuble (art. 79).
c) **Oui**, élément corporel (marchandises), mais exclu d'un éventuel nantissement (art. 108).
d) **Non** : le fonds ne comprend pas les créances ; elle reste à la vendeuse sauf cession expresse.
e) **Oui**, en pratique : il participe à la **clientèle** et peut être assimilé aux éléments incorporels attachés au fonds ; l'acte de vente doit le prévoir expressément.
f) **Non** : le fonds n'a pas de passif ; l'emprunt reste une dette personnelle de la vendeuse.
g) Il ne fait pas partie du fonds au sens strict, mais il est **transmis par la loi** à l'acquéreur (art. 19 du Code du travail).

</details>

### Exercice 3 — Renouvellement du bail et indemnité

Trois locataires de Marrakech reçoivent un refus de renouvellement :
1. **Anas** exploite un magasin de téléphonie depuis 18 mois ; il n'a pas versé de pas-de-porte.
2. **Hind** exploite une boulangerie depuis 6 ans ; elle doit quatre mois de loyers et n'a pas réagi à la mise en demeure reçue il y a un mois.
3. **Mehdi** exploite un restaurant depuis 10 ans, loyers à jour. Bénéfices déclarés : 300 000, 280 000, 320 000 et 340 000 DH sur les quatre dernières années. L'expert valorise le fonds à 2,5 fois le bénéfice moyen ; aménagements justifiés : 150 000 DH ; déménagement : 30 000 DH.

Indiquez pour chacun s'il a droit au renouvellement ou à une indemnité, et chiffrez l'indemnité de Mehdi.

<details><summary>Voir le corrigé</summary>

1. **Anas** : moins de **deux ans** de jouissance et pas de pas-de-porte : il n'a pas encore droit au renouvellement (art. 4 de la loi 49-16). Il ne peut pas réclamer d'indemnité d'éviction.
2. **Hind** : elle remplit la condition de durée, mais le **non-paiement des loyers** permet au bailleur de refuser **sans indemnité** : elle doit quatre mois, donc au moins les **trois mois** exigés, et n'a pas payé dans les **15 jours** de la mise en demeure (art. 8).
3. **Mehdi** : droit au renouvellement (10 ans de jouissance) ; le refus ouvre droit à une **indemnité d'éviction** (art. 7).

Bénéfice moyen : $(300\,000 + 280\,000 + 320\,000 + 340\,000) / 4 = 1\,240\,000 / 4 = 310\,000$ DH.
Valeur du fonds : $310\,000 \times 2{,}5 = 775\,000$ DH.
Indemnité : $775\,000 + 150\,000 + 30\,000 = \mathbf{955\,000\ DH}$.

</details>

### Exercice 4 — Quatre congés à contrôler

Dites si chaque congé est régulier et si une indemnité d'éviction est due :
a) Un bailleur d'Azrou donne 15 jours à un horloger pour reprendre le local et y installer son propre bureau.
b) Une bailleresse donne 15 jours à un fleuriste qui doit deux mois de loyer.
c) Un acheteur est propriétaire d'un immeuble depuis huit mois et donne congé au cordonnier pour démolir et reconstruire.
d) Un bailleur constate que la mercerie qu'il loue est fermée depuis 26 mois et que plus aucun client ne la connaît.

<details><summary>Voir le corrigé</summary>

a) **Irrégulier** : la reprise pour usage personnel exige un délai de **trois mois** (art. 26). Avec un congé régulier, le bailleur devrait en plus verser l'**indemnité d'éviction** (art. 7), car la reprise n'est pas un cas de dispense.
b) Le délai de 15 jours correspond au motif, mais le bailleur ne peut pas évincer sans indemnité : la dette doit atteindre au moins **trois mois** de loyer (art. 8).
c) **Irrégulier** : l'éviction pour démolir et reconstruire suppose d'être propriétaire depuis au moins **un an** à la date du congé (art. 9).
d) **Aucune indemnité** : le fonds a perdu sa clientèle et son achalandage après une fermeture d'au moins **deux ans** (art. 8). Comme le local est fermé en permanence, le bailleur fait constater cette fermeture par procès-verbal et demande ensuite la validation du congé (art. 26).

</details>

### Exercice 5 — Démolir pour reconstruire à Guéliz

Mme Alami, propriétaire depuis 2015 d'un petit immeuble à Marrakech, obtient en justice l'éviction de son locataire, un opticien, pour démolir et reconstruire. Loyer mensuel : 6 500 DH. L'éviction a lieu le 1er juin 2026. L'opticien justifie 120 000 DH de préjudice pendant les travaux ; son bénéfice déclaré pour 2025 est de 144 000 DH. Le nouvel immeuble comprendra des boutiques.

1. Calculez l'indemnité provisoire.
2. Quelle part des frais d'attente le juge mettra-t-il au minimum à la charge de Mme Alami ?
3. Quand doit-elle commencer les travaux, et quand doit-elle remettre le nouveau local ?
4. En septembre 2029, le local n'est toujours pas livré, par la faute de Mme Alami. Que peut demander l'opticien ?

<details><summary>Voir le corrigé</summary>

1. L'indemnité provisoire est égale à **trois ans de loyer** (art. 9) : $6\,500 \times 36 = 234\,000$ DH.
2. Le juge ne peut pas accorder moins de **la moitié** des frais d'attente prouvés : $120\,000 \div 2 = 60\,000$ DH. Le préjudice retenu ne peut pas dépasser le bénéfice déclaré de l'exercice précédent (144 000 DH) ; 120 000 DH respecte ce plafond.
3. Travaux : dans les **deux mois** de l'éviction, donc avant le **1er août 2026** environ (art. 10). Remise du local : au plus tard **trois ans** après l'éviction, soit le **1er juin 2029** (art. 11).
4. Le délai est dépassé : il peut demander l'**indemnité d'éviction complète** de l'article 7 (valeur du fonds sur quatre ans de déclarations fiscales, aménagements, frais de déménagement). Pour l'éviter, Mme Alami devrait prouver que le retard ne vient pas d'elle.

</details>

### Exercice 6 — Vendre seulement son droit au bail

Mme Sekkat loue une boutique à Agadir depuis 2019. Son bail interdit toute cession « sans accord écrit du bailleur ». Elle veut vendre son seul droit au bail à une parfumeuse pour 350 000 DH. Le bailleur reçoit la notification de la cession le 4 mai 2026.

1. La clause du bail empêche-t-elle la cession ?
2. Que peut faire le bailleur, et jusqu'à quelle date ?
3. Que se passerait-il si personne n'avait notifié la cession ?
4. Mme Sekkat devait quatre mois de loyer au moment de la cession. Le bailleur a-t-il perdu ses droits ?

<details><summary>Voir le corrigé</summary>

1. **Non.** Le locataire peut céder son bail sans l'accord du bailleur, **malgré toute clause contraire** (art. 25).
2. Il peut exercer son **droit de préférence** : prendre le bail pour lui en payant les 350 000 DH proposés par la parfumeuse. Il dispose de **30 jours** à partir de la notification. Les délais de la loi 49-16 sont **francs** (art. 36) : on ne compte ni le jour de la notification ni le dernier jour. Il peut donc agir jusqu'au **4 juin 2026**.
3. La cession resterait valable entre Mme Sekkat et la parfumeuse, mais elle serait **inopposable au bailleur** : il pourrait ignorer la nouvelle occupante et continuer à réclamer le loyer à Mme Sekkat.
4. **Non.** La cédante reste responsable de ses dettes antérieures, et la cession n'empêche pas le bailleur de demander l'éviction si les conditions de l'article 8 sont réunies. Quatre mois dépassent le seuil de trois mois : après une mise en demeure de 15 jours restée sans effet, il peut agir.

</details>
`,
    qcm: [
      { q: "Selon l'article 79, le fonds de commerce est :", choix: ["Un immeuble", "Un bien meuble incorporel", "Une personne morale", "Un contrat"], bonne: 1, explication: "Il est constitué d'un ensemble de biens mobiliers affectés à une activité commerciale." },
      { q: "Le seul élément obligatoire du fonds de commerce est :", choix: ["La clientèle et l'achalandage", "Le droit au bail", "Le matériel", "La marque"], bonne: 0, explication: "Article 80 : sans clientèle, pas de fonds." },
      { q: "L'achalandage désigne :", choix: ["Les clients fidèles au commerçant", "Le stock de marchandises", "Les fournisseurs du commerçant", "Les clients attirés par l'emplacement"], bonne: 3, explication: "La clientèle est attachée à la personne, l'achalandage à l'emplacement." },
      { q: "L'acquéreur d'un fonds de commerce reprend en principe :", choix: ["Toutes les dettes du vendeur", "Les seules dettes fiscales", "Aucune dette, le fonds n'ayant pas de passif", "Les dettes de moins d'un an"], bonne: 2, explication: "Le fonds est une universalité de fait sans créances ni dettes." },
      { q: "En cas de vente du fonds, les contrats de travail des salariés :", choix: ["Prennent fin automatiquement", "Se poursuivent avec l'acquéreur", "Sont suspendus six mois", "Doivent être renégociés"], bonne: 1, explication: "Article 19 du Code du travail." },
      { q: "La concurrence déloyale est sanctionnée notamment sur le fondement de :", choix: ["L'article 84 du DOC", "L'article 335 du Code de commerce", "La loi 9-88", "La loi 114-13"], bonne: 0, explication: "Elle est aussi visée par la loi 17-97 sur la propriété industrielle." },
      { q: "La loi 49-16 exige que le bail commercial soit conclu :", choix: ["Par écrit et à date certaine", "Verbalement", "Devant un notaire uniquement", "Pour 9 ans minimum"], bonne: 0, explication: "Article 3 de la loi 49-16, avec un état des lieux." },
      { q: "Le locataire a droit au renouvellement après une jouissance effective d'au moins :", choix: ["6 mois", "1 an", "2 ans", "5 ans"], bonne: 2, explication: "Article 4 de la loi 49-16, ou dès le versement d'un pas-de-porte écrit." },
      { q: "La valeur du fonds dans l'indemnité d'éviction est calculée à partir :", choix: ["Du loyer annuel", "Du capital social", "Du prix d'achat du local", "Des déclarations fiscales des quatre dernières années"], bonne: 3, explication: "Article 7 de la loi 49-16." },
      { q: "Le bailleur peut refuser le renouvellement sans indemnité notamment si :", choix: ["Il veut louer plus cher", "Le locataire a changé de comptable", "Le locataire n'a pas payé ses loyers malgré une mise en demeure", "Le bail a plus de cinq ans"], bonne: 2, explication: "C'est l'un des motifs légaux de dispense d'indemnité." },
      { q: "Le bailleur peut évincer sans indemnité pour loyers impayés si la dette atteint au moins :", choix: ["Un mois de loyer", "Trois mois de loyer", "Deux mois de loyer", "Six mois de loyer"], bonne: 1, explication: "Loi 49-16, art. 8, après une mise en demeure de 15 jours restée sans effet." },
      { q: "Une clause du bail qui interdit de céder le droit au bail :", choix: ["Est sans effet : la cession est libre", "Est valable", "Rend le bail nul", "Oblige à payer une amende"], bonne: 0, explication: "Loi 49-16, art. 25 ; il faut seulement notifier la cession au bailleur." },
      { q: "L'indemnité provisoire due en cas de démolition pour reconstruire est égale à :", choix: ["Un an de loyer", "Cinq ans de loyer", "La valeur de l'immeuble", "Trois ans de loyer"], bonne: 3, explication: "Loi 49-16, art. 9 ; le locataire a aussi une priorité de retour." },
    ],
  },

  5: {
    titre: "Les opérations sur le fonds de commerce : vente, nantissement et location-gérance",
    description: "Vente du fonds de commerce (art. 81 à 103), délais d'opposition, privilège du vendeur, apport, nantissement (art. 106 à 110) et gérance libre (art. 152 à 158).",
    resume: md`
## L'essentiel — Opérations sur le fonds de commerce

- **Vente** (art. 81) : acte authentique ou sous seing privé ; prix **déposé** chez un dépositaire habilité ; mentions : vendeur, prix d'acquisition ventilé (incorporels, matériel, marchandises), inscriptions, **bail**, origine de propriété.
- Mention absente ou inexacte : **annulation** ou **réduction du prix** si préjudice, action dans **1 an** (art. 82).
- **Publicité** (art. 83) : dépôt au greffe dans les **15 jours**, inscription au registre, insertions au **BO** et dans un journal d'annonces légales, seconde insertion **entre le 8e et le 15e jour**.
- **Opposition** des créanciers du vendeur dans les **15 jours après la seconde insertion** (art. 84) ; l'acquéreur qui paie trop tôt **n'est pas libéré** (art. 89).
- **Privilège du vendeur** : inscription au **registre électronique des sûretés mobilières** dans les **15 jours**, à peine de nullité (art. 91 et 92) ; prix garantis distinctement ; paiements partiels imputés sur **marchandises puis matériel** (art. 91) ; action résolutoire si réservée (art. 99).
- **Surenchère du sixième** dans les **30 jours** de la seconde insertion, sur le prix hors matériel et marchandises (art. 94).
- **Apport en société** : déclaration des créances en 15 jours ; à défaut d'annulation demandée en 30 jours, la société est **solidaire** du passif déclaré (art. 104 et 105).
- **Nantissement** (loi 21-18) : tous éléments **sauf marchandises** (art. 108) ; **opposable** dès l'inscription au même registre (art. 109) ; rang par date d'inscription (art. 110).
- **Gérance libre** : gérant **commerçant** (art. 153), publication en **15 jours** ; bailleur **solidaire** jusqu'à la publication et **6 mois** après (art. 155) ; dettes exigibles à la fin (art. 157) ; nullité inopposable aux tiers (art. 158).
- Vendeur ou loueur non radié : **solidaire** des dettes du successeur ou du locataire (art. 60).
- **Réalisation** : mise en demeure d'au moins **15 jours** (art. 1219 du DOC), puis vente ou attribution ; **purge** par l'acheteur dans les **30 jours** de la sommation et l'année de l'achat (art. 122).
`,
    exercices: md`
### Exercice 2 — La gérance libre de l'hôtel Atlas Bleu

Mme Ouazzani, propriétaire de l'hôtel « Atlas Bleu » à Ifrane, le donne en gérance libre à M. Lahlou par contrat du 1er février 2026, publié au Bulletin officiel le 25 février 2026. M. Lahlou ne s'est pas immatriculé au registre du commerce. Il contracte trois dettes d'exploitation : 60 000 DH auprès d'un fournisseur de linge le 20 février, 90 000 DH auprès d'un chauffagiste le 10 juillet, 45 000 DH auprès d'un grossiste le 15 septembre 2026. Il cesse de payer en octobre.
1. La publication est-elle régulière ?
2. Quelles dettes les créanciers peuvent-ils réclamer à Mme Ouazzani ?
3. Quelles sont les conséquences du défaut d'immatriculation de M. Lahlou ?
4. Que se passe-t-il pour les dettes si le contrat prend fin le 31 octobre 2026 ?

<details><summary>Voir le corrigé</summary>

1. **Non** : le contrat devait être publié dans la **quinzaine** de sa date (art. 153), soit avant le 16 février 2026. La publication du 25 février est tardive, mais elle fait tout de même courir le délai de six mois de l'article 155.
2. Le bailleur est solidaire des dettes d'exploitation **jusqu'à la publication** et pendant **six mois** après, soit jusqu'au **25 août 2026** (art. 155). Mme Ouazzani peut donc être poursuivie pour la dette du 20 février (60 000 DH) et celle du 10 juillet (90 000 DH), soit **150 000 DH**. La dette du 15 septembre (45 000 DH) relève du seul gérant.
3. M. Lahlou a la qualité de commerçant (art. 153) et devait s'immatriculer dans les trois mois (art. 75). Non immatriculé, il ne peut pas se prévaloir de sa qualité à l'égard des tiers, mais il en supporte toutes les obligations (art. 59) et s'expose à l'amende de l'article 62 après mise en demeure. Il doit aussi mentionner sa qualité de gérant libre sur ses documents (art. 154).
4. La fin de la gérance libre rend **immédiatement exigibles** les dettes d'exploitation contractées par le gérant (art. 157) ; elle doit faire l'objet des mêmes mesures de publicité que le contrat (art. 153).

</details>

### Exercice 3 — Les créanciers nantis de la SARL Rif Bois

La SARL Rif Bois (Tétouan) a consenti trois nantissements sur son fonds de commerce :
- à la banque A, acte du 5 janvier 2026, inscrit le 15 janvier 2026, pour 400 000 DH ;
- à la banque B, acte du 1er février 2026, inscrit le 25 février 2026, pour 300 000 DH ;
- à la société de financement C, acte du 10 janvier 2026, inscrit le 12 janvier 2026, pour 200 000 DH.

Toutes les inscriptions sont faites au registre national électronique des sûretés mobilières. Le 20 février 2026, un acheteur intéressé par le fonds consulte ce registre.

Le nantissement de la banque A porte sur « le fonds » sans autre précision. La banque A souhaite se faire attribuer le fonds en paiement.
1. Quels nantissements sont valables ? Lesquels sont opposables à l'acheteur le 20 février ?
2. Classez les créanciers nantis.
3. Sur quels éléments porte le nantissement de la banque A ?
4. La banque A peut-elle se faire attribuer le fonds ? Quelle est la procédure ?

<details><summary>Voir le corrigé</summary>

1. Les trois nantissements sont **valables** entre les parties : un acte écrit suffit (art. 107). Ils ne sont **opposables aux tiers** qu'à partir de leur inscription (art. 109). Le 20 février, l'acheteur peut se voir opposer ceux de **A** et de **C**, pas celui de **B**, inscrit le 25 février. Depuis la loi 21-18, un retard d'inscription ne rend plus le nantissement nul.
2. Le rang dépend de la date d'**inscription**, et non de l'acte (art. 110) : **C** (12 janvier), puis **A** (15 janvier), puis **B** (25 février). L'acte de A est pourtant le plus ancien : la société C a été plus rapide au registre.
3. À défaut de désignation précise, le nantissement ne comprend que le **nom commercial, l'enseigne, le droit au bail, la clientèle et l'achalandage** (art. 108) ; il ne porte ni sur le matériel ni, en tout état de cause, sur les marchandises.
4. **Oui, mais pas seule ni tout de suite.** Elle adresse d'abord une **mise en demeure** d'au moins **15 jours** et l'inscrit au registre (art. 1219 du DOC). Ensuite, elle peut devenir propriétaire si le contrat l'a prévu, ou demander au juge de lui **attribuer** le bien après expertise (art. 1218 et 1224 du DOC). Elle peut aussi faire **ordonner la vente** du fonds (art. 114). Dans tous les cas, il faut respecter le droit de **C**, mieux classée, et reverser ce qui dépasse la dette.

</details>

### Exercice 4 — Acheter un fonds grevé : la boutique d'optique

Le 1er juin 2026, M. Benjelloun achète une boutique d'optique à Oujda : 900 000 DH pour les éléments incorporels, 120 000 DH pour le matériel et 80 000 DH pour les montures en stock. Il paie tout au vendeur. Il apprend ensuite qu'une banque a inscrit un nantissement de 650 000 DH au registre national électronique des sûretés mobilières le 10 janvier 2026. Le 1er septembre, la banque le somme de payer.

1. Pourquoi la banque peut-elle agir contre lui alors qu'il ne lui doit rien ?
2. Que peut-il faire pour se protéger, et jusqu'à quelle date ?
3. La banque trouve le prix trop faible. Quel prix minimum doit-elle offrir pour obtenir la mise aux enchères ?
4. Quelle vérification aurait évité ce problème ?

<details><summary>Voir le corrigé</summary>

1. Le nantissement donne un **droit de suite** : il suit le fonds en quelques mains qu'il passe (art. 122). Inscrit avant la vente, il est opposable à M. Benjelloun (art. 109).
2. Il peut **purger** : notifier à la banque son achat, le prix et la liste des inscriptions, en se déclarant prêt à payer les dettes inscrites dans la limite du prix. Il doit le faire dans les **30 jours** de la sommation, donc avant le **1er octobre 2026**, et en tout cas dans l'année de l'achat (avant le 1er juin 2027).
3. La banque peut demander la vente aux enchères en offrant **un dixième de plus** que le prix hors matériel et marchandises (art. 123) : $900\,000 \times 1{,}10 = 990\,000$ DH. Elle a **30 jours** après la notification de l'acheteur.
4. La consultation du **registre électronique des sûretés** avant la signature. Il aurait alors payé la banque (650 000 DH) sur le prix, et le reste au vendeur après le délai d'opposition.

</details>

### Exercice 5 — Le vendeur à crédit mal protégé

Le 4 mai 2026, Mme Zniber vend son pressing de Témara : éléments incorporels 600 000 DH, matériel 150 000 DH, produits et cintres 50 000 DH. L'acheteur paiera en plusieurs fois. Elle inscrit son privilège le 18 mai au registre électronique, sans réserver l'action résolutoire. L'acheteur lui verse 120 000 DH, puis cesse de payer. Une banque a inscrit un nantissement sur le même fonds le 12 mai, du chef de l'acheteur.

1. Le privilège est-il valable ?
2. Comment les 120 000 DH s'imputent-ils ? Que reste-t-il dû ?
3. Mme Zniber passe-t-elle avant la banque ?
4. Peut-elle reprendre son pressing ?

<details><summary>Voir le corrigé</summary>

1. **Oui** : il est inscrit 14 jours après l'acte, dans le délai de **15 jours** (art. 92).
2. Les paiements partiels s'imputent d'abord sur les **marchandises**, puis sur le **matériel** (art. 91) :

| Élément | Prix | Imputation | Reste dû |
|---|---:|---:|---:|
| Marchandises | 50 000 | 50 000 | 0 |
| Matériel | 150 000 | 70 000 | 80 000 |
| Éléments incorporels | 600 000 | 0 | 600 000 |
| **Total** | **800 000** | **120 000** | **680 000** |

3. **Oui.** L'inscription prise par le vendeur dans les 15 jours **passe avant** toute inscription prise dans le même délai du chef de l'acheteur (art. 92), même si celle de la banque porte une date plus ancienne.
4. **Non**, pas contre les tiers comme la banque : l'action résolutoire doit être **mentionnée et réservée** expressément dans l'inscription du privilège (art. 99). Elle garde son privilège et peut faire vendre le fonds. C'est l'oubli le plus coûteux du vendeur à crédit.

</details>

### Exercice 6 — Partir à l'étranger sans perdre son salon

Mme Naciri, propriétaire d'un salon de coiffure à Mohammedia, part deux ans au Canada. Elle hésite entre vendre, recruter une directrice salariée ou conclure une gérance libre. Elle choisit la gérance libre avec Mme Ayadi, par contrat du 10 juin 2026 publié le 20 juin. Mme Ayadi s'endette ensuite : 25 000 DH le 15 juin (produits), 40 000 DH le 2 octobre (matériel), 30 000 DH le 15 janvier 2027 (publicité).

1. Comparez les trois solutions : qui supporte le risque ? Qui est commerçant ?
2. La publication est-elle faite à temps ?
3. Quelles dettes peut-on réclamer à Mme Naciri ?
4. Que doit-elle faire au registre du commerce, et pourquoi est-ce important ?

<details><summary>Voir le corrigé</summary>

1. Comparaison :

| Solution | Risque | Qualité de commerçant |
|---|---|---|
| Vente | L'acheteuse | L'acheteuse seule |
| Directrice salariée | **Mme Naciri** | Mme Naciri : la directrice agit pour elle |
| Gérance libre | La **gérante**, contre une redevance | La **gérante** (art. 153) |

2. **Oui** : 10 jours après l'acte, donc dans la **quinzaine** (art. 153).
3. La solidarité dure jusqu'à la publication puis pendant **six mois**, soit jusqu'au **20 décembre 2026** (art. 155). Mme Naciri peut être poursuivie pour les 25 000 DH et les 40 000 DH, soit **65 000 DH**. La dette de janvier 2027 reste à la charge de Mme Ayadi.
4. Elle doit se faire **radier** ou faire mentionner la gérance libre. Sinon, la loi la tient pour **solidaire** des dettes de celle qui exploite (art. 60), même au-delà des six mois.

</details>
`,
    qcm: [
      { q: "Le prix de vente d'un fonds de commerce doit être :", choix: ["Remis en espèces au vendeur", "Versé à Bank Al-Maghrib", "Payé au bailleur", "Déposé auprès d'une instance habilitée à conserver les dépôts"], bonne: 3, explication: "Article 81 : le montant est déposé, ce qui permet les oppositions." },
      { q: "L'action de l'acheteur pour mention absente ou inexacte dans l'acte doit être intentée dans :", choix: ["15 jours", "3 mois", "1 an", "5 ans"], bonne: 2, explication: "Article 82 du Code de commerce." },
      { q: "L'acte de vente doit être déposé au greffe dans :", choix: ["Les 8 jours", "Les 15 jours de sa date", "Le mois", "Les 3 mois"], bonne: 1, explication: "Article 83, après enregistrement." },
      { q: "La seconde insertion de l'extrait de vente intervient :", choix: ["Le lendemain de la première", "Entre le 8e et le 15e jour après la première", "Un mois après la première", "Au choix du vendeur"], bonne: 1, explication: "Article 83, à la diligence de l'acquéreur." },
      { q: "Les créanciers du vendeur peuvent former opposition au paiement du prix :", choix: ["Dans les 15 jours après la seconde insertion", "Dans les 30 jours après l'acte", "À tout moment", "Seulement si leur créance est exigible"], bonne: 0, explication: "Article 84, que la créance soit exigible ou non." },
      { q: "L'acquéreur qui paie le vendeur avant l'expiration du délai d'opposition :", choix: ["Est libéré", "Obtient une réduction du prix", "N'est pas libéré à l'égard des créanciers", "Devient créancier du vendeur"], bonne: 2, explication: "Article 89 : il risque de payer deux fois." },
      { q: "Les paiements partiels non comptants du prix du fonds s'imputent d'abord sur :", choix: ["Les éléments incorporels", "Les marchandises, puis le matériel", "Le matériel, puis les incorporels", "Le droit au bail"], bonne: 1, explication: "Article 91 : le privilège reste ainsi sur les incorporels." },
      { q: "Le nantissement d'un fonds de commerce ne peut pas porter sur :", choix: ["Les marchandises", "La clientèle", "Le droit au bail", "Le matériel"], bonne: 0, explication: "Article 108 : marchandises exclues." },
      { q: "L'inscription du privilège du vendeur de fonds doit être prise dans :", choix: ["Les 8 jours", "Les 15 jours de l'acte, à peine de nullité", "Les 3 mois", "L'année"], bonne: 1, explication: "Article 92 du Code de commerce ; pour le nantissement, l'inscription fixe seulement l'opposabilité et le rang." },
      { q: "Le bailleur d'un fonds en gérance libre est solidaire des dettes d'exploitation du gérant :", choix: ["Jamais", "Pendant toute la durée du contrat", "Seulement pour les dettes fiscales", "Jusqu'à la publication du contrat et pendant six mois après"], bonne: 3, explication: "Article 155 du Code de commerce." },
      { q: "Depuis la loi 21-18, le nantissement du fonds de commerce s'inscrit :", choix: ["À la Conservation foncière", "Au Bulletin officiel", "Au registre national électronique des sûretés mobilières", "À la CNSS"], bonne: 2, explication: "Articles 109 et 110 : il est opposable et prend rang à la date de cette inscription." },
      { q: "L'acheteur d'un fonds grevé d'inscriptions peut se libérer par :", choix: ["Le protêt", "La purge", "L'aval", "La radiation du vendeur"], bonne: 1, explication: "Article 122 : notification aux créanciers inscrits dans les 30 jours de la sommation." },
      { q: "L'action résolutoire du vendeur n'est opposable aux tiers que si :", choix: ["Elle est réservée dans l'inscription du privilège", "Le prix dépasse 1 million de DH", "Le bailleur l'accepte", "Elle est publiée à la CNSS"], bonne: 0, explication: "Article 99 du Code de commerce." },
    ],
  },

  6: {
    titre: "La lettre de change",
    description: "Lettre de change au Maroc : mentions obligatoires (art. 159), provision, acceptation, endossement, aval, protêt, recours et prescriptions (art. 228).",
    resume: md`
## L'essentiel — La lettre de change

- Trois personnes : **tireur** (créancier du tiré, débiteur du bénéficiaire), **tiré**, **bénéficiaire** ; fonctions de paiement, de **crédit** (escompte) et de garantie ; acte de commerce **par la forme** (art. 9).
- **8 mentions** (art. 159) : dénomination, mandat pur et simple de payer une somme déterminée, tiré, échéance, lieu de paiement, bénéficiaire, date et lieu de création, nom et signature du tireur.
- Suppléances (art. 160) : sans échéance, payable **à vue** ; lieux tirés des adresses à côté des noms ; à défaut, simple titre ordinaire de créance.
- Tireur garant de l'acceptation (exonération possible) et du **paiement** (exonération réputée non écrite, art. 165).
- **Provision** (art. 166) : créance du tireur sur le tiré, exigible **à l'échéance**, transmise aux porteurs ; l'acceptation la suppose.
- **Acceptation** : le tiré devient débiteur cambiaire principal ; refus = recours **avant l'échéance** (art. 196).
- **Endossement** (art. 167) : pur et simple, partiel nul ; translatif, de procuration ou pignoratif ; **inopposabilité des exceptions** au porteur de bonne foi (art. 171).
- **Aval** (art. 180) : « bon pour aval » ; sans indication, **pour le tireur** ; avaliseur tenu comme le garanti.
- Impayé : **protêt** dans les **5 jours ouvrables** (art. 197), sauf clause **retour sans frais** ; avis en **6 jours ouvrables** (art. 199) ; tous les signataires **solidaires** (art. 201) ; montant + intérêts légaux + frais (art. 202).
- Porteur négligent **déchu** sauf contre l'**accepteur** (art. 206) ; **prescription** : **3 ans** contre l'accepteur, **1 an** contre endosseurs et tireur, **6 mois** entre endosseurs (art. 228).
- **Traite tirée sur une banque** (art. 231-1 à 231-4, loi 71-24) : modèle fixé par Bank Al-Maghrib, support électronique possible, plus de carnet pendant **5 ans** après un impayé non régularisé.
- **Effet de complaisance** : aucune dette réelle ; nul entre complices, mais le tiré accepteur **paie le porteur de bonne foi** (art. 171).
`,
    exercices: md`
### Exercice 2 — Lettre de change ou non ?

Les titres suivants valent-ils comme lettre de change ? Justifiez.
a) Le titre ne précise pas l'échéance.
b) Le titre porte « Payez la somme de 50 000 DH si la marchandise est conforme ».
c) Le lieu de paiement n'est pas indiqué ; l'adresse du tiré à Oujda figure à côté de son nom.
d) Le tireur n'a pas signé.
e) Le titre est payable « en trois fractions, les 30 avril, 31 mai et 30 juin ».
f) La lettre est tirée par la SARL Atlas Bois à l'ordre d'elle-même, sur l'un de ses clients.

<details><summary>Voir le corrigé</summary>

a) **Oui** : la lettre sans échéance est considérée comme **payable à vue** (art. 160).
b) **Non** : le mandat de payer doit être **pur et simple** (art. 159-2°) ; une condition le rend invalide comme lettre de change. Le titre peut valoir reconnaissance de dette ordinaire.
c) **Oui** : le lieu désigné à côté du nom du tiré est réputé être le **lieu de paiement** (art. 160).
d) **Non** : la signature du tireur est une mention obligatoire (art. 159-8°) que la loi ne supplée pas.
e) **Non** : les lettres à **échéances successives sont nulles** (art. 181).
f) **Oui** : la lettre de change peut être **à l'ordre du tireur lui-même** (art. 161) ; c'est la pratique courante du fournisseur qui tire sur son client puis endosse la lettre à sa banque.

</details>

### Exercice 3 — Escompte et recours de la banque

Reprenez la lettre de 300 000 DH du cas Saïss Confection. Textima l'a remise à l'escompte à la Banque Al Wifaq 60 jours avant l'échéance. Conditions de la banque : taux d'escompte 7,2 % par an (année de 360 jours), commission fixe 150 DH, TVA de 10 % sur les intérêts et commissions bancaires.
1. Calculez l'agio et le montant net crédité à Textima.
2. Quelle est la nature juridique de l'escompte ? La banque peut-elle se retourner contre Textima en cas d'impayé ?
3. Textima a remboursé la banque le 20 juillet 2026. Dans quel délai doit-elle agir contre Sofitex ?

<details><summary>Voir le corrigé</summary>

**1)** Escompte : $300\,000 \times 0{,}072 \times \frac{60}{360} = 3\,600$ DH. Commission : 150 DH. TVA : $(3\,600 + 150) \times 10\,\% = 375$ DH.

| Élément | Montant (DH) |
|---|---:|
| Escompte | 3 600 |
| Commission | 150 |
| TVA (10 %) | 375 |
| **Agio TTC** | **4 125** |
| **Net crédité** | **295 875** |

**2)** Selon l'**article 526** du Code de commerce, l'escompte est la convention par laquelle la banque paie par anticipation au porteur le montant d'effets de commerce que celui-ci lui cède, **à charge pour lui d'en rembourser le montant à défaut de paiement** par le principal obligé. L'escompte est donc consenti « **sauf bonne fin** » : en cas d'impayé, la banque peut débiter le compte de Textima. Elle dispose en outre de ses droits cambiaires contre tous les signataires, dans la limite des déchéances encourues.

**3)** L'action d'un endosseur contre le tireur se prescrit par **six mois** à partir du jour où il a remboursé la lettre (art. 228) : Textima doit agir contre Sofitex au plus tard le **20 janvier 2027**.

</details>

### Exercice 4 — Cinq titres à contrôler

Dites si chaque titre vaut comme lettre de change et, sinon, ce qu'il vaut :
a) un écrit signé, avec toutes les mentions, mais sans les mots « lettre de change » ;
b) une traite sans date d'échéance ;
c) une traite payable « à la fin du chantier de Nador » ;
d) une traite qui ordonne de payer « si les machines sont conformes » ;
e) une traite de 90 000 DH sur laquelle le porteur écrit « endossée pour 40 000 DH au profit de ma banque ».

<details><summary>Voir le corrigé</summary>

| Titre | Solution | Article |
|---|---|---|
| a) | **Ne vaut pas** lettre de change : la dénomination est obligatoire et la loi ne la remplace pas. Il peut prouver la dette comme un écrit ordinaire | 159 et 160 |
| b) | **Valable** : payable **à vue** | 160 |
| c) | **Nulle** : l'échéance doit être à vue, à un certain délai de vue ou de date, ou à jour fixe ; un événement incertain n'est pas admis | 181 |
| d) | **Ne vaut pas** lettre de change : le mandat de payer doit être **pur et simple** | 159 |
| e) | La traite reste **valable**, mais l'**endossement partiel est nul** : la banque n'a rien acquis | 167 |

**À retenir** : distinguez ce qui touche le **titre** (a à d) et ce qui touche seulement un **engagement** porté dessus (e).

</details>

### Exercice 5 — La chaîne des recours

La SARL Cuirs d'Ouazzane tire une traite de 90 000 DH sur un maroquinier de Marrakech, M. Lamrani, qui l'accepte. Échéance : lundi 15 juin 2026. La traite est à l'ordre de la SA Tannerie Moderne, qui l'endosse à un transporteur, M. Jabri, porteur final. M. Lamrani ne paie pas. Le protêt est dressé le 18 juin 2026. Tannerie Moderne rembourse M. Jabri le 10 septembre 2026.

1. Le protêt est-il fait à temps ?
2. Pourquoi M. Jabri a-t-il pu s'adresser directement à Tannerie Moderne ?
3. Combien pouvait-il demander au 13 septembre 2026 si personne n'avait payé ? Hypothèses : intérêt légal de 6 % l'an, année de 360 jours, 90 jours de retard, 400 DH de frais de protêt.
4. Datez la prescription : a) de l'action de M. Jabri contre M. Lamrani ; b) contre la SARL ; c) de l'action de Tannerie Moderne contre la SARL.

<details><summary>Voir le corrigé</summary>

1. **Oui** : il est dressé trois jours après l'échéance, donc dans les **cinq jours ouvrables** (art. 197).
2. Tireur, accepteur et endosseurs sont **solidaires** envers le porteur, qui choisit qui poursuivre **sans suivre l'ordre** des signatures (art. 201).
3. Principal : 90 000 DH. Intérêts : $90\,000 \times 0{,}06 \times \frac{90}{360} = 1\,350$ DH. Frais : 400 DH. Total : **91 750 DH** (art. 202).
4. Trois délais différents (art. 228) :
   - a) contre l'**accepteur** : trois ans après l'échéance, soit le **15 juin 2029** ;
   - b) contre le **tireur** : un an après le protêt, soit le **18 juin 2027** ;
   - c) entre **endosseur et tireur** : six mois après le remboursement, soit le **10 mars 2027**.

</details>

### Exercice 6 — Les traites croisées de deux menuiseries

Les menuiseries Cèdre d'Ifrane et Bois d'Azrou manquent d'argent. Sans aucune livraison, chacune tire sur l'autre une traite de 200 000 DH à 90 jours, acceptée le jour même, puis l'escompte dans sa banque. À l'échéance, elles recommencent avec des traites de 210 000 DH pour payer les premières. En octobre 2026, Bois d'Azrou s'effondre. Sa traite acceptée de 210 000 DH est détenue par la banque de Cèdre d'Ifrane.

1. Comment appelle-t-on ce montage ? Quels indices le révèlent ?
2. Bois d'Azrou soutient qu'elle ne devait rien à Cèdre d'Ifrane. Peut-elle refuser de payer la banque ?
3. La réponse change-t-elle si le directeur de l'agence connaissait le montage ?
4. Cèdre d'Ifrane paie la banque. Peut-elle se retourner contre Bois d'Azrou ?

<details><summary>Voir le corrigé</summary>

1. Ce sont des **effets de complaisance**, ici des **tirages croisés** (cavalerie). Indices : aucune livraison, montants égaux et ronds, acceptation immédiate, escompte, puis nouvelles traites un peu plus élevées pour couvrir les agios.
2. **Non**, si la banque est de bonne foi. L'absence de dette est une exception tirée des rapports entre tireur et tiré ; elle est **inopposable** au porteur (art. 171). En acceptant, Bois d'Azrou est devenue débitrice principale.
3. **Oui.** Le porteur qui acquiert la traite en agissant **sciemment au détriment du débiteur** perd la protection de l'article 171. La banque pourrait aussi devoir réparer le dommage causé aux autres créanciers, pour avoir entretenu une apparence trompeuse de solvabilité.
4. **Non** sur le fondement de la traite : entre les deux complices, l'engagement est **nul**, car sa cause est illicite. Aucune des deux ne peut se servir d'un titre créé pour tromper.

</details>
`,
    qcm: [
      { q: "Dans une lettre de change, la personne qui reçoit l'ordre de payer est :", choix: ["Le tiré", "Le tireur", "Le bénéficiaire", "L'avaliseur"], bonne: 0, explication: "Le tireur donne l'ordre, le tiré paie, le bénéficiaire reçoit." },
      { q: "Une lettre de change qui n'indique pas son échéance est :", choix: ["Nulle", "Payable à un mois", "Payable à la fin de l'année", "Payable à vue"], bonne: 3, explication: "Article 160 du Code de commerce." },
      { q: "La provision doit exister :", choix: ["À la création de la lettre", "Au moment de l'endossement", "À l'échéance", "Au moment du protêt"], bonne: 2, explication: "Article 166 : créance certaine, liquide et exigible à l'échéance." },
      { q: "Le tireur qui insère une clause l'exonérant de la garantie du paiement :", choix: ["Est exonéré", "Voit la clause réputée non écrite", "Rend la lettre nulle", "Transfère la garantie au tiré"], bonne: 1, explication: "Article 165 : il peut seulement s'exonérer de la garantie de l'acceptation." },
      { q: "L'endossement partiel d'une lettre de change est :", choix: ["Nul", "Valable", "Valable si la banque l'accepte", "Valable entre commerçants"], bonne: 0, explication: "Article 167 du Code de commerce." },
      { q: "Le tiré accepteur poursuivi par un porteur de bonne foi peut lui opposer :", choix: ["Le défaut de la marchandise livrée par le tireur", "La compensation avec une dette du tireur", "Le paiement déjà fait au tireur", "Un vice de forme du titre"], bonne: 3, explication: "Les exceptions personnelles sont inopposables (art. 171) ; celles qui tiennent au titre restent opposables." },
      { q: "Un aval qui n'indique pas pour qui il est donné est réputé donné pour :", choix: ["Le tiré", "Le dernier endosseur", "Le tireur", "Le bénéficiaire"], bonne: 2, explication: "Article 180 du Code de commerce." },
      { q: "Le protêt faute de paiement doit être dressé dans :", choix: ["Les 2 jours ouvrables", "Les 5 jours ouvrables qui suivent le jour de paiement", "Les 15 jours", "Le mois"], bonne: 1, explication: "Article 197 du Code de commerce." },
      { q: "Le porteur qui n'a pas fait dresser le protêt dans les délais conserve son recours contre :", choix: ["Les endosseurs", "L'accepteur", "Le tireur dans tous les cas", "Personne"], bonne: 1, explication: "Article 206 : la déchéance ne joue jamais contre l'accepteur." },
      { q: "L'action contre l'accepteur d'une lettre de change se prescrit par :", choix: ["6 mois", "1 an", "3 ans", "5 ans"], bonne: 2, explication: "Article 228 : 3 ans à compter de l'échéance." },
      { q: "Après un impayé sur une traite tirée sur une banque, le client non régularisé ne reçoit plus de carnet pendant :", choix: ["1 an", "3 ans", "5 ans", "10 ans"], bonne: 2, explication: "Article 231-3, ajouté par la loi 71-24." },
      { q: "Un effet de complaisance est une lettre de change :", choix: ["Qui ne correspond à aucune dette réelle", "Payable à vue", "Garantie par l'État", "Tirée à l'étranger"], bonne: 0, explication: "Il sert à obtenir de l'argent d'une banque par l'escompte." },
      { q: "Le tiré qui a accepté un effet de complaisance :", choix: ["Ne doit jamais rien", "Paie seulement la moitié", "Est libéré par le protêt", "Doit payer le porteur de bonne foi"], bonne: 3, explication: "Article 171 : l'absence de provision est inopposable au porteur de bonne foi." },
    ],
  },

  7: {
    titre: "Le billet à ordre et le chèque",
    description: "Billet à ordre et chèque au Maroc : provision dès l'émission, délai de 20 jours, opposition, paiement partiel, injonction bancaire et réforme 71-24.",
    resume: md`
## L'essentiel — Billet à ordre et chèque

- **Billet à ordre** : **promesse** de payer du **souscripteur** au bénéficiaire ; 7 mentions (art. 232) ; sans échéance, payable à vue (art. 233).
- Renvoi au régime de la lettre de change (art. 234) ; souscripteur tenu **comme un accepteur** (art. 237) : prescription de **3 ans** ; aval sans indication **pour le souscripteur** (art. 236) ; ni acceptation ni provision.
- **Chèque** : ordre de payer **à vue** donné à un **établissement bancaire** (art. 241, 267) ; pas d'intérêts (art. 245) ; 6 mentions (art. 239), bénéficiaire facultatif, formule bancaire obligatoire (art. 240).
- **Provision dès l'émission** : préalable, suffisante, disponible ; pas d'acceptation, mais **certification** possible avec blocage (art. 242).
- **Présentation** : **20 jours** (émis et payable au Maroc), **60 jours** (émis à l'étranger) depuis la date du chèque (art. 268) ; chèque **postdaté** payable dès la présentation (art. 267).
- **Paiement partiel** obligatoire jusqu'à la provision, **non refusable** par le porteur (art. 273).
- **Opposition** limitée : perte, vol, utilisation frauduleuse, falsification, procédure collective du porteur (art. 271) ; sinon **mainlevée** par le président du tribunal.
- Protêt **avant la fin du délai de présentation** (art. 284) ; avis en **8 jours ouvrables** (art. 285) ; prescription **1 an** (porteur contre tireur et endosseurs), **2 ans** contre le tiré (art. 295, loi 71-24).
- **Sans provision, volet bancaire** : injonction dans les 2 jours, interdiction d'émettre **5 ans** (art. 313) ; amende fiscale de **0,5 %, 1 % ou 1,5 %**, entre 500 et 50 000 DH, **nulle** si le chèque est régularisé en **3 mois** (art. 314).
- **Volet pénal** : 6 mois à 3 ans et 5 000 à 20 000 DH (art. 316) ; mise en demeure du parquet de **30 jours** ; paiement + **2 %** = fin des poursuites (art. 325).
- **Pas d'infraction** entre époux, ni entre parents et enfants ; accepter un **chèque de garantie** coûte une amende de **2 %**.
`,
    exercices: md`
### Exercice 2 — Le billet à ordre de la SARL Doukkala Agri

Le 2 février 2026, la SARL Doukkala Agri (El Jadida) souscrit un billet à ordre de 120 000 DH, payable le 31 mai 2026, au profit de la SA Agrimat, qui lui a vendu un tracteur. M. Rami signe au recto « bon pour aval » sans préciser pour qui. Agrimat endosse le billet à sa banque. À l'échéance, Doukkala Agri ne paie pas, en invoquant une panne du tracteur.
1. Qui est le débiteur principal ? Pour qui M. Rami s'est-il engagé ?
2. Doukkala Agri peut-elle opposer la panne à la banque ?
3. Le billet est-il commercial ?
4. Jusqu'à quand la banque peut-elle agir contre Doukkala Agri ?

<details><summary>Voir le corrigé</summary>

1. Le **souscripteur**, Doukkala Agri, est obligé de la même manière que l'accepteur d'une lettre de change (art. 237). L'aval sans indication est réputé donné **pour le souscripteur** (art. 236) : M. Rami garantit Doukkala Agri.
2. **Non** : la panne est une exception tirée des rapports personnels entre Doukkala Agri et Agrimat ; elle est **inopposable** au porteur de bonne foi (art. 171, applicable par renvoi de l'art. 234).
3. **Oui** : il est souscrit par une société commerciale pour son activité et résulte d'une **transaction commerciale** (achat d'un tracteur), conformément aux articles 9 et 10.
4. L'action contre le souscripteur se prescrit par **trois ans** à compter de l'échéance (art. 228 par renvoi de l'art. 234) : jusqu'au **31 mai 2029**.

</details>

### Exercice 3 — Vrai ou faux sur le chèque

Dites si chaque affirmation est vraie ou fausse et justifiez :
a) Un chèque peut être tiré sur une société commerciale qui n'est pas une banque.
b) Le tireur peut faire opposition s'il a perdu son chéquier.
c) La banque peut refuser de payer un chèque présenté 30 jours après sa date, même si la provision existe.
d) Un chèque peut stipuler des intérêts de 5 % par an.
e) Une banque peut accepter un chèque comme on accepte une lettre de change.
f) Le porteur d'un chèque émis en France et payable à Casablanca dispose de 60 jours pour le présenter.
g) Un commerçant peut exiger d'être payé « par chèque à encaisser dans trois mois » sans risque.

<details><summary>Voir le corrigé</summary>

a) **Faux** : le chèque ne peut être tiré que sur un **établissement bancaire** (art. 241) ; un titre tiré sur une autre personne ne vaut pas chèque.
b) **Vrai** : la **perte** est un cas d'opposition admis (art. 271).
c) **Faux** : le tiré **doit payer même après l'expiration du délai de présentation** si la provision existe (art. 271) ; le retard prive seulement le porteur de ses recours contre les endosseurs.
d) **Faux** : toute stipulation d'intérêts dans un chèque est **réputée non écrite** (art. 245).
e) **Faux** : le chèque ne peut pas être accepté (art. 242) ; il peut seulement être **certifié**.
f) **Vrai** : délai de **60 jours** pour le chèque émis hors du Maroc et payable au Maroc (art. 268).
g) **Faux** : le chèque est payable à vue et celui qui accepte en connaissance de cause un **chèque de garantie** encourt une amende de **2 %** de son montant (art. 316, loi 71-24). Le chèque reste encaissable tout de suite.

</details>

### Exercice 4 — Calculer l'amende fiscale

Un grossiste de Nador reçoit trois injonctions de sa banque en 2026 :
- 1re : chèque de 300 000 DH, compte vide ; il ne régularise qu'après cinq mois ;
- 2e : chèque de 90 000 DH, provision de 50 000 DH ; il régularise après quatre mois ;
- 3e : chèque de 4 000 000 DH, compte vide ; il régularise après six mois.

1. Calculez chaque amende.
2. Qu'aurait-il payé s'il avait régularisé la première injonction au bout de deux mois ?
3. Il a payé les trois chèques et les amendes. Pendant combien de temps reste-t-il interdit de chéquier ?
4. La banque avait envoyé trois injonctions pour trois chèques présentés le même jour. Était-ce régulier ?

<details><summary>Voir le corrigé</summary>

1. L'article 314 fixe le taux selon le rang de l'injonction, sur la **partie manquante**, entre 500 et 50 000 DH :

| Injonction | Base | Taux | Calcul | Amende due |
|---|---:|:--:|---:|---:|
| 1re | 300 000 | 0,5 % | 1 500 | **1 500** |
| 2e | 90 000 − 50 000 = 40 000 | 1 % | 400 | **500** (minimum) |
| 3e | 4 000 000 | 1,5 % | 60 000 | **50 000** (maximum) |

2. **Rien** : aucune amende n'est due quand le chèque est régularisé dans les **trois mois** de l'injonction. Il aurait seulement payé les 300 000 DH.
3. **Il n'est plus interdit** : le paiement des chèques et des amendes lui rend la faculté d'en émettre (art. 313). Sans régularisation, l'interdiction aurait duré **cinq ans**. Seule une interdiction prononcée par un juge pénal continuerait à courir.
4. **Non** : pour plusieurs chèques présentés le même jour, la banque adresse **une seule injonction** (art. 313). La différence compte, car le taux dépend du nombre d'injonctions.

</details>

### Exercice 5 — Poursuites ou pas ?

Dites dans chaque cas si des poursuites pénales sont possibles et comment y mettre fin :
a) Mme Tahiri, propriétaire, exige de son locataire un chèque de 80 000 DH « à garder en garantie » et le range dans un tiroir.
b) Un père encaisse un chèque sans provision de 45 000 DH signé par son fils.
c) M. Jalal a émis un chèque de 60 000 DH sans provision à un fournisseur, qui a porté plainte. Il peut payer dans cinquante jours.
d) Une femme divorcée depuis deux ans porte plainte pour un chèque impayé signé par son ancien mari après le divorce.
e) Un commerçant déjà condamné définitivement à six mois de prison paie le chèque et l'amende.

<details><summary>Voir le corrigé</summary>

a) **Oui, contre Mme Tahiri** : accepter en connaissance de cause un chèque de garantie est puni d'une amende de **2 %** du montant, soit $80\,000 \times 2\,\% = 1\,600$ DH (art. 316). Si elle règle cette amende avant le jugement définitif, les poursuites s'arrêtent. Le chèque, lui, reste encaissable.
b) **Non** : il n'y a pas d'infraction entre ascendants et descendants du **premier degré** (art. 325). Le père peut seulement agir au **civil**.
c) **Pas tout de suite** : le parquet le met d'abord en demeure de régulariser dans les **30 jours**. Comme il lui faut 50 jours, il doit obtenir l'**accord du fournisseur** pour une prolongation. En payant 60 000 DH et l'amende de 2 % (1 200 DH), il évite les poursuites.
d) **Non** : l'exclusion prévue entre époux continue pendant **quatre ans** après la fin du mariage. Elle peut agir devant le juge civil.
e) Le paiement du chèque et de l'amende prononcée met fin à la **peine d'emprisonnement**, même après un jugement définitif (art. 325).

</details>

### Exercice 6 — Deux chèques et un billet : quel délai ?

Un armateur d'Al Hoceïma détient trois titres impayés :
- un chèque émis à Nador le 10 février 2026 et payable au Maroc ;
- un chèque émis à Lille le 10 février 2026 et payable à Casablanca ;
- un billet à ordre souscrit par un mareyeur, échu le 10 février 2026.

1. Jusqu'à quand devait-il présenter chaque chèque ?
2. Jusqu'à quand peut-il agir contre le tireur du premier chèque ? Contre la banque, si elle avait la provision ?
3. Jusqu'à quand peut-il agir contre le mareyeur ?
4. Quel titre conseiller à un client qui demande 90 jours pour payer ?

<details><summary>Voir le corrigé</summary>

1. **Chèque de Nador** : **20 jours** (art. 268), soit le **2 mars 2026** (18 jours en février, puis 2 en mars). **Chèque de Lille** : **60 jours**, soit le **11 avril 2026**.
2. Contre le **tireur** : un an après la fin du délai de présentation, soit le **2 mars 2027**. Contre la **banque** : deux ans, soit le **2 mars 2028** (art. 295, modifié par la loi 71-24).
3. Le souscripteur d'un billet à ordre est tenu comme l'accepteur d'une traite (art. 237) : **trois ans**, soit le **10 février 2029**.
4. Le **billet à ordre** ou la **lettre de change**, qui sont des instruments de **crédit** avec une échéance. Un chèque est payable **à vue** : le client qui remet un chèque daté de juillet en avril risque de le voir encaissé le jour même.

</details>
`,
    qcm: [
      { q: "Le billet à ordre est :", choix: ["Un ordre de payer donné à une banque", "Un titre toujours payable à vue", "Un titre qui doit être accepté", "Une promesse de payer du souscripteur"], bonne: 3, explication: "Il ne met en scène que deux personnes au départ : souscripteur et bénéficiaire." },
      { q: "Le souscripteur d'un billet à ordre est obligé de la même manière que :", choix: ["Un endosseur", "Un avaliseur", "L'accepteur d'une lettre de change", "Le tiré non accepteur"], bonne: 2, explication: "Article 237 du Code de commerce." },
      { q: "Dans un billet à ordre, l'aval qui n'indique pas pour qui il est donné garantit :", choix: ["Le bénéficiaire", "Le souscripteur", "Le dernier endosseur", "La banque"], bonne: 1, explication: "Article 236 du Code de commerce." },
      { q: "Le chèque ne peut être tiré que sur :", choix: ["Un établissement bancaire", "Un commerçant", "Le tireur lui-même", "Un notaire"], bonne: 0, explication: "Article 241 du Code de commerce." },
      { q: "La provision d'un chèque doit exister :", choix: ["À l'échéance", "Dans les 20 jours suivant l'émission", "Au moment du protêt", "Au moment de la création du titre"], bonne: 3, explication: "Article 241 : à la différence de la lettre de change." },
      { q: "Un chèque émis et payable au Maroc doit être présenté au paiement dans :", choix: ["8 jours", "20 jours", "60 jours", "3 mois"], bonne: 1, explication: "Article 268 ; 60 jours s'il est émis hors du Maroc." },
      { q: "Un chèque présenté avant la date d'émission qu'il indique est :", choix: ["Nul", "Payable à la date indiquée seulement", "Payable le jour de la présentation", "Transformé en lettre de change"], bonne: 2, explication: "Article 267 du Code de commerce." },
      { q: "L'opposition au paiement d'un chèque est admise notamment en cas de :", choix: ["Litige commercial avec le bénéficiaire", "Vol du chèque", "Changement d'avis du tireur", "Retard de livraison"], bonne: 1, explication: "Article 271 : perte, vol, utilisation frauduleuse, falsification, procédure collective du porteur." },
      { q: "Après un incident de paiement, l'injonction bancaire interdit d'émettre des chèques pendant :", choix: ["1 an", "5 ans", "10 ans", "15 ans"], bonne: 1, explication: "Article 313 modifié par la loi 71-24, sauf régularisation ; c'était dix ans avant 2026." },
      { q: "Depuis la loi 71-24, l'action publique pour chèque sans provision est éteinte par :", choix: ["Le paiement du montant et d'une amende de 2 %", "La seule plainte du tireur", "L'écoulement d'un mois", "La clôture du compte"], bonne: 0, explication: "Article 325 ; le retrait de la plainte, avec la même amende, a le même effet." },
      { q: "L'action du porteur d'un chèque contre le tireur se prescrit par :", choix: ["6 mois", "1 an", "3 ans", "5 ans"], bonne: 1, explication: "Article 295 modifié par la loi 71-24, à partir de la fin du délai de présentation." },
      { q: "L'amende fiscale n'est pas due si le chèque est régularisé dans :", choix: ["L'année de l'injonction", "Les deux ans de l'injonction", "Les cinq ans de l'injonction", "Les trois mois de l'injonction"], bonne: 3, explication: "Article 314 du Code de commerce." },
      { q: "Celui qui accepte en connaissance de cause un chèque de garantie encourt :", choix: ["Rien", "Dix ans d'interdiction bancaire", "Une amende de 2 % du montant du chèque", "La perte de sa créance"], bonne: 2, explication: "Article 316 ; le chèque reste encaissable." },
    ],
  },

  8: {
    titre: "Les contrats commerciaux, les contrats bancaires et les sûretés",
    description: "Contrats d'affaires : agent commercial, courtier, commissionnaire, crédit-bail, escompte, cession de créances, cautionnement et nantissement (loi 21-18).",
    resume: md`
## L'essentiel — Contrats commerciaux et sûretés

- Formation selon le **DOC** ; règles commerciales : preuve libre (art. 334), solidarité présumée (art. 335), **délais de paiement** encadrés (lois 32-10 et 69-21).
- **Agent commercial** (art. 393) : conclut de façon habituelle **au nom** du mandant, pas salarié, pas de concurrents ; contrat **écrit** (art. 397) ; préavis **1, 2 puis 3 mois** (art. 396) ; **indemnité compensatrice** malgré toute clause contraire, demande dans **1 an** (art. 402) ; non-concurrence **2 ans** max (art. 403).
- **Courtier** (art. 405) : met en relation ; rémunéré si le contrat est conclu (art. 415).
- **Commissionnaire** (art. 422) : agit **en son propre nom** pour le commettant ; **ducroire** = garantie du paiement (art. 430).
- **Crédit-bail** (art. 431) : location avec **option d'achat** ; la société de crédit-bail reste propriétaire ; **publicité** au registre électronique des sûretés mobilières (art. 436) pour revendiquer le bien.
- **Transport** (art. 443) : obligation de **résultat** ; exonération par force majeure, vice propre, faute de l'expéditeur ou du destinataire (art. 459).
- **Ouverture de crédit** (art. 524) : à durée illimitée, résiliation écrite avec préavis d'au moins **60 jours**, sauf cessation notoire des paiements ou faute lourde (art. 525).
- **Escompte** (art. 526) : avance sur effets « **sauf bonne fin** » ; **cession de créances professionnelles** par simple **bordereau**, même créances futures (art. 529 et 530).
- **Sûretés personnelles** : cautionnement (art. 1117 DOC) simple (discussion, division) ou **solidaire** ; aval ; garantie autonome ; garanties **Tamwilcom**.
- **Sûretés réelles** : nantissement du fonds et du matériel, gages sans dépossession, tous inscrits au **registre électronique national** (loi **21-18**), **hypothèque** sur titre foncier (loi 39-08).
- **Délais de paiement** : **60 jours** à défaut d'accord, **120 jours** au plus, depuis la **facture** (art. 78-2) ; amende au Trésor : taux directeur, puis **0,85 %** par mois suivant (art. 78-3).
`,
    exercices: md`
### Exercice 2 — Quel intermédiaire ?

Qualifiez chaque intermédiaire et indiquez une règle qui lui est applicable :
a) La SARL Transit Atlas dédouane en son nom, pour le compte de ses clients, les marchandises importées au port de Casablanca.
b) M. Filali présente des acheteurs de terrains à des promoteurs et touche 2 % sur chaque vente conclue.
c) Mme Saïdi prospecte en permanence la clientèle du Nord pour un fabricant de carrelage de Fès et signe les commandes au nom du fabricant.
d) Un commissionnaire à la vente garantit à son commettant le paiement de toutes les ventes qu'il conclut.

<details><summary>Voir le corrigé</summary>

a) **Commissionnaire** (en douane) : il agit **en son propre nom** pour le compte de ses clients (art. 422) ; sa rémunération est due dès que l'opération est conclue (art. 424).
b) **Courtier** : il met en relation acheteurs et promoteurs sans conclure lui-même (art. 405) ; sa commission n'est due que si la vente est conclue grâce à son entremise (art. 415).
c) **Agent commercial** : mandataire permanent, non salarié, qui négocie et conclut au nom et pour le compte du fabricant (art. 393) ; contrat écrit, préavis, indemnité compensatrice en cas de rupture (art. 396, 397, 402).
d) Commissionnaire **ducroire** : il est garant envers le commettant, solidairement avec les acheteurs, de l'exécution de leurs obligations (art. 430).

</details>

### Exercice 3 — La banque coupe le découvert

La SA Tadla Laits bénéficie depuis 2019 d'un découvert autorisé de 800 000 DH, sans durée. Le 2 juin 2026, sa banque lui notifie par écrit que le découvert est supprimé à compter du 10 juin. Tadla Laits n'est pas en cessation des paiements et n'a commis aucune faute. La banque détient en garantie un nantissement sur le fonds de commerce et la caution simple du directeur général.
1. La banque peut-elle supprimer le découvert dans ces conditions ?
2. Si Tadla Laits ne rembourse pas, la banque peut-elle poursuivre immédiatement le directeur général ?
3. Quel aurait été l'intérêt pour la banque d'une caution solidaire ?

<details><summary>Voir le corrigé</summary>

1. **Non.** Une ouverture de crédit à durée illimitée ne peut être résiliée ou réduite que sur notification écrite et après un **délai d'au moins 60 jours** (art. 525). Un préavis de huit jours est insuffisant, sauf cessation notoire des paiements ou faute lourde du client, absentes ici. La banque engage sa responsabilité si la rupture brutale cause un préjudice à Tadla Laits.
2. **Non** : la caution **simple** bénéficie du **bénéfice de discussion** ; elle peut exiger que la banque poursuive d'abord le débiteur principal et réalise ses biens, notamment le fonds nanti.
3. Avec une caution **solidaire**, la banque aurait pu poursuivre directement le directeur général pour le tout, sans discussion préalable des biens de la société.

</details>

### Exercice 4 — Deux factures payées en retard

La société Emballages de la Chaouia (Settat, chiffre d'affaires 40 MDH) achète à deux fournisseurs, tous deux commerçants :
- **facture A** : 180 000 DH TTC, datée du 10 mars 2026 ; le contrat prévoit un paiement « à 150 jours » ; elle paie le 25 septembre 2026 ;
- **livraison B** : marchandises reçues le 12 mai 2026 ; le fournisseur n'a jamais envoyé la facture et aucun délai n'est convenu.

Hypothèse : taux directeur de Bank Al-Maghrib de 2,25 %.

1. Quelle est l'échéance légale de la facture A ?
2. Calculez l'amende due. Qui la reçoit ?
3. À quelle date la somme de la livraison B doit-elle être payée au plus tard ?
4. L'absence de facture protège-t-elle l'acheteur ?

<details><summary>Voir le corrigé</summary>

1. Le délai convenu ne peut pas dépasser **120 jours** à partir de la facture (art. 78-2). Les 150 jours sont ramenés à 120 : 21 jours en mars, 30 en avril, 31 en mai, 30 en juin et 8 en juillet, soit le **8 juillet 2026**.
2. Retard du 8 juillet au 25 septembre : un **premier mois** (jusqu'au 8 août), un deuxième (jusqu'au 8 septembre) et un troisième **commencé**. Taux : $2{,}25 + 2 \times 0{,}85 = 3{,}95\,\%$. Amende : $180\,000 \times 3{,}95\,\% = 7\,110$ DH, versée au **Trésor** et non au fournisseur (art. 78-3).
3. La facture devait être émise au plus tard le dernier jour du mois de livraison. À défaut, le délai court à partir du **31 mai 2026** ; avec 60 jours, l'échéance tombe le **30 juillet 2026**.
4. **Non** : la loi fait partir le délai de la fin du mois de livraison. L'oubli du fournisseur ne donne que quelques jours de plus.

</details>

### Exercice 5 — Escompter ou céder ses factures ?

La SARL Argan du Haouz (Marrakech) a besoin de liquidités. Elle détient une traite de 250 000 DH à 90 jours et 400 000 DH de factures sur trois supermarchés, sans effet de commerce. Sa banque propose : escompte à 6,5 % l'an (360 jours), commission fixe de 200 DH, TVA de 10 % sur l'escompte et la commission.

1. Calculez le coût de l'escompte de la traite et la somme reçue.
2. Quel instrument utiliser pour les factures ? Quelle est la formalité entre la société et la banque ?
3. Un supermarché est mis en liquidation et ne paie pas. Comparez la situation de la SARL si elle a cédé la facture à sa banque et si elle l'a confiée à une société d'affacturage qui garantit l'impayé.

<details><summary>Voir le corrigé</summary>

1. Calcul de l'agio :

| Élément | Calcul | Montant (DH) |
|---|---|---:|
| Escompte | $250\,000 \times 0{,}065 \times \frac{90}{360}$ | 4 062,50 |
| Commission | | 200,00 |
| TVA | $4\,262{,}50 \times 10\,\%$ | 426,25 |
| **Agio** | | **4 688,75** |
| **Somme reçue** | $250\,000 - 4\,688{,}75$ | **245 311,25** |

2. La **cession de créances professionnelles** (art. 529 et suivants) : la société remet à la banque un **bordereau** qui identifie les factures. Cette remise suffit à transférer les créances.
3. **Cession à la banque** : en principe, la SARL reste garante du paiement ; elle devra rembourser l'avance. **Affacturage avec garantie** : le factor supporte l'impayé. Cette sécurité a un prix : sa commission est plus élevée. Le bon choix dépend donc de la solidité des clients.

</details>

### Exercice 6 — Les tapis mouillés

Un négociant de Khénifra confie 80 tapis à un transporteur pour une galerie de Casablanca. À l'arrivée, la galeriste constate que les tapis sont mouillés ; elle note ses réserves et demande un examen en présence du chauffeur. En bon état, les tapis valaient 160 000 DH ; abîmés, ils valent 112 000 DH. Le transporteur répond : « il pleuvait, c'est la force majeure », puis « les tapis étaient mal emballés ».

1. Quelle est l'obligation du transporteur ?
2. Ses deux arguments sont-ils recevables ?
3. Calculez l'indemnité.
4. Pourquoi la galeriste a-t-elle eu raison d'agir tout de suite ?

<details><summary>Voir le corrigé</summary>

1. Il doit livrer la marchandise **dans l'état où il l'a reçue** : c'est une obligation de **résultat**. Le client n'a pas à prouver une faute.
2. Il peut se libérer par la force majeure, le vice propre de la chose ou le fait de l'expéditeur (art. 459). La **pluie** n'est pas un cas de force majeure : elle est prévisible et un camion doit être bâché. Le **mauvais emballage** est un argument recevable, mais c'est à **lui** de le prouver.
3. En cas d'avarie, le dommage est la **différence** entre la valeur en bon état et la valeur réelle (art. 463) : $160\,000 - 112\,000 = 48\,000$ DH. En cas de dol ou de faute lourde, les règles ordinaires de la responsabilité s'appliquent.
4. L'article 472 permet au destinataire de faire constater l'état des marchandises **au moment de la livraison**, en présence du transporteur. Sans ce constat, le transporteur pourrait soutenir que l'eau a touché les tapis dans la galerie.

</details>
`,
    qcm: [
      { q: "L'agent commercial agit :", choix: ["En son propre nom pour le compte du mandant", "Comme salarié du mandant", "Au nom et pour le compte du mandant, de façon habituelle", "Seulement pour rapprocher les parties"], bonne: 2, explication: "Article 393 du Code de commerce." },
      { q: "Le préavis de rupture d'un contrat d'agence commerciale à durée indéterminée la troisième année est de :", choix: ["1 mois", "2 mois", "3 mois", "6 mois"], bonne: 2, explication: "Article 396 : 1 mois la première année, 2 la deuxième, 3 ensuite." },
      { q: "L'indemnité compensatrice de l'agent commercial en cas de rupture :", choix: ["Peut être exclue par une clause du contrat", "Est due nonobstant toute clause contraire, sauf exceptions légales", "N'existe pas en droit marocain", "Est due seulement après dix ans"], bonne: 1, explication: "Article 402 ; elle n'est pas due notamment en cas de faute grave." },
      { q: "Le commissionnaire se distingue de l'agent commercial parce qu'il :", choix: ["Agit en son propre nom", "Est salarié", "Ne perçoit pas de rémunération", "Ne peut pas conclure de contrat"], bonne: 0, explication: "Article 422 : il agit en son nom pour le compte du commettant." },
      { q: "Le commissionnaire ducroire :", choix: ["Est dispensé de rendre compte", "Agit au nom du commettant", "Ne peut pas être rémunéré", "Garantit au commettant l'exécution des obligations du tiers"], bonne: 3, explication: "Article 430 du Code de commerce." },
      { q: "Dans un crédit-bail mobilier, pendant le contrat, le bien appartient :", choix: ["Au locataire", "Au fournisseur", "À la société de crédit-bail", "À la banque centrale"], bonne: 2, explication: "Le locataire ne devient propriétaire qu'en levant l'option d'achat." },
      { q: "Une ouverture de crédit à durée illimitée ne peut être résiliée qu'après un préavis d'au moins :", choix: ["8 jours", "30 jours", "60 jours", "6 mois"], bonne: 2, explication: "Article 525, sauf cessation notoire des paiements ou faute lourde." },
      { q: "L'escompte est consenti en principe :", choix: ["Sans recours contre le cédant", "Sauf bonne fin, avec remboursement par le cédant en cas d'impayé", "Uniquement sur des chèques", "Gratuitement"], bonne: 1, explication: "Article 526 du Code de commerce." },
      { q: "La caution solidaire :", choix: ["Peut être poursuivie directement par le créancier", "Bénéficie du bénéfice de discussion", "N'est tenue que si le débiteur est en liquidation", "Ne garantit que les intérêts"], bonne: 0, explication: "Elle renonce aux bénéfices de discussion et de division." },
      { q: "La loi 21-18 de 2019 a créé pour les sûretés mobilières :", choix: ["Une interdiction du gage sans dépossession", "Une taxe sur les crédits", "Un monopole des banques publiques", "Un registre national électronique"], bonne: 3, explication: "Les sûretés y sont inscrites et consultables en ligne." },
      { q: "Sans accord entre les parties, une facture entre commerçants se paie dans :", choix: ["30 jours", "60 jours", "90 jours", "120 jours"], bonne: 1, explication: "Article 78-2 : 60 jours à partir de la date de la facture." },
      { q: "L'amende pour retard de paiement de l'article 78-3 est versée :", choix: ["Au fournisseur", "À la banque", "Au Trésor", "Au tribunal de commerce"], bonne: 2, explication: "Les pénalités prévues au contrat, elles, reviennent au fournisseur." },
      { q: "La publicité d'un crédit-bail mobilier se fait :", choix: ["À la Conservation foncière", "Au registre national électronique des sûretés mobilières", "À l'OMPIC", "Par affichage à la mairie"], bonne: 1, explication: "Article 436 modifié par la loi 21-18." },
    ],
  },

  9: {
    titre: "Les entreprises en difficulté : prévention et sauvegarde",
    description: "Loi 73-17 sur les entreprises en difficulté : signaux d'alerte, prévention interne et externe, mandataire spécial, conciliation et procédure de sauvegarde.",
    resume: md`
## L'essentiel — Prévention et sauvegarde

- **Loi 73-17 (2018)** : remplace le livre V ; objectifs : **sauvegarder l'activité**, **maintenir l'emploi**, **apurer le passif** ; création de la **sauvegarde** ; compétence du **tribunal de commerce**.
- Signaux : pertes, CAF négative, **capitaux propres < ¼ du capital** (vote sur la dissolution anticipée), trésorerie négative, impayés, incidents de paiement.
- **Alerte** : le commissaire aux comptes informe le chef d'entreprise dans les **8 jours** ; à défaut de résultat dans les **15 jours**, assemblée générale dans les **15 jours** suivants ; puis information du **président du tribunal**.
- **Président du tribunal** : convoque le dirigeant, obtient des informations malgré le secret professionnel, peut désigner un **mandataire spécial**.
- **Conciliation** : entreprise **non en cessation des paiements** ; requête du **chef d'entreprise** ; conciliateur pour **3 mois** au plus, prorogeables **une fois** ; suspension provisoire des poursuites possible.
- L'accord **homologué** n'impose aucune remise aux créanciers **non signataires** ; inexécution : résolution constatée par le président, puis redressement ou liquidation.
- **Sauvegarde** : pas de cessation des paiements, difficultés **insurmontables** menant à la cessation ; **demande du seul chef d'entreprise** avec un projet de plan ; jugement dans les **15 jours**.
- Organes : **juge-commissaire** et **syndic** ; le dirigeant **reste aux commandes**.
- Effets : **arrêt des poursuites**, **interdiction de payer** les créances antérieures, arrêt du cours des intérêts, **continuation des contrats en cours**, **déclaration des créances**.
- **Plan de sauvegarde** (**5 ans** au plus) arrêté par le tribunal après consultation des créanciers ; exécution surveillée par le syndic ; résolution si inexécution ; **conversion** en redressement si cessation des paiements.
- **Conciliation ou sauvegarde ?** La première est confidentielle et ne lie que les signataires ; la seconde est publiée et arrête **toutes** les poursuites.
- **Cautions personnes physiques** : elles profitent du plan de sauvegarde et de l'arrêt des intérêts (art. 572).
`,
    exercices: md`
### Exercice 2 — Quelle procédure ?

Pour chaque entreprise, indiquez la procédure la plus adaptée et justifiez :
a) La SARL Ouarzazate Tours a perdu 30 % de son chiffre d'affaires ; elle paie toutes ses dettes mais veut négocier discrètement un rééchelonnement avec ses deux banques.
b) La SA Gharb Sucre ne paie plus ses fournisseurs depuis trois mois ; sa trésorerie est vide, mais ses carnets de commandes sont pleins.
c) La SNC Hamdi & Fils paie ses dettes, mais un créancier va saisir ses machines indispensables ; elle ne pourra pas surmonter seule la baisse de ses ventes et sera en cessation des paiements dans quelques mois.
d) Une fabrique de meubles de Salé est en cessation des paiements, sans commandes ni actifs de valeur, et son activité est arrêtée depuis six mois.

<details><summary>Voir le corrigé</summary>

a) **Mandataire spécial** ou **conciliation** : pas de cessation des paiements, difficultés négociables avec quelques créanciers, besoin de **confidentialité**.
b) **Redressement judiciaire** : l'entreprise est en **cessation des paiements** (elle ne peut faire face à son passif exigible), mais l'activité est viable. La sauvegarde et la conciliation lui sont fermées.
c) **Sauvegarde** : pas encore de cessation des paiements, difficultés insurmontables qui y conduiront, et besoin d'une **protection judiciaire** contre les poursuites (arrêt des saisies). Elle doit être demandée par les associés-gérants.
d) **Liquidation judiciaire** : cessation des paiements et situation **irrémédiablement compromise** (chapitre 10).

</details>

### Exercice 3 — Le calendrier de l'alerte

Le commissaire aux comptes de la SA Tanger Pièces Auto découvre le 2 février 2026 que la société a perdu un contrat représentant 60 % de son chiffre d'affaires. Il envoie sa lettre au directeur général le 16 février ; celui-ci la reçoit le 18 février et ne répond pas. L'assemblée générale ordinaire suivante est prévue le 29 juin 2026.
1. La lettre du commissaire aux comptes a-t-elle été envoyée dans les délais ?
2. Le directeur général peut-il attendre l'assemblée du 29 juin ?
3. Que se passe-t-il si l'assemblée ne délibère pas sur la question ?
4. Pourquoi la loi impose-t-elle la confidentialité de cette procédure ?

<details><summary>Voir le corrigé</summary>

1. **Non** : le commissaire doit informer le chef d'entreprise dans les **huit jours** de la découverte des faits, soit au plus tard le **10 février 2026**. L'envoi du 16 février est tardif, ce qui peut engager sa responsabilité si le retard cause un préjudice.
2. **Non.** Il a **quinze jours** à compter de la réception (18 février) pour réagir, soit jusqu'au **5 mars 2026**. Faute de résultat, il doit faire tenir une assemblée générale dans un nouveau délai de **quinze jours**, soit au plus tard le **20 mars 2026**, sur rapport du commissaire aux comptes (art. 547).
3. Faute de délibération, ou si la continuité reste compromise malgré les décisions prises, le **président du tribunal de commerce** est informé par le commissaire aux comptes, par le chef d'entreprise ou par tout associé (art. 548) ; il peut convoquer le dirigeant et désigner un mandataire spécial.
4. Une publicité des difficultés ferait fuir les clients, pousserait les fournisseurs à exiger des paiements comptants et les banques à réduire leurs crédits : elle **aggraverait** la situation qu'on veut corriger.

</details>

### Exercice 4 — Trois dirigeants, trois conseils

Conseillez la procédure adaptée à chaque entreprise et justifiez :
1. **Riad Jasmin** (Fès) paie ses dettes, mais deux banques refusent de prolonger ses crédits. Le propriétaire craint que ses clients étrangers apprennent ses difficultés.
2. **Plastiques de Berrechid** paie encore, mais quarante fournisseurs la poursuivent et elle ne tiendra pas plus de quatre mois.
3. **Transports Moulouya** ne paie plus ni ses salaires ni son carburant depuis six semaines et n'a aucune réserve.

<details><summary>Voir le corrigé</summary>

1. **Mandataire spécial** ou **conciliation** : pas de cessation des paiements, deux créanciers à convaincre, besoin de **confidentialité**. Le conciliateur a trois mois, prorogeables une fois (art. 553). L'accord signé avec les deux banques peut être homologué par le président (art. 556).
2. **Sauvegarde** : pas encore de cessation des paiements, mais des difficultés que l'entreprise ne peut pas surmonter seule (art. 561). Avec quarante créanciers, un accord amiable est peu réaliste ; il faut l'**arrêt général des poursuites**. Le dirigeant doit déposer un **projet de plan** avec sa demande (art. 562).
3. **Redressement** ou **liquidation** : l'actif disponible ne couvre plus le passif exigible ; l'entreprise est en **cessation des paiements**. La sauvegarde est impossible. Le délai de **30 jours** pour demander l'ouverture est même dépassé après six semaines : le dirigeant est déjà en faute et doit agir sans attendre.

</details>

### Exercice 5 — Lire un accord de conciliation

La SARL Conserves du Loukkos conclut en avril 2026 un accord homologué :
- la banque A (2 000 000 DH) abandonne 10 % de sa créance ;
- la banque B (1 000 000 DH) accepte un paiement sur quatre ans ;
- un fournisseur de boîtes (400 000 DH) refuse de signer ;
- un partenaire apporte 500 000 DH d'argent frais pour relancer la production.

1. Combien la société doit-elle à ses trois créanciers anciens après l'accord ?
2. Le fournisseur peut-il poursuivre la société ? Que peut décider le président ?
3. Une liquidation est ouverte en 2027. Dans quel ordre le partenaire est-il payé ?
4. La société n'a pas respecté l'accord. Qui le constate, et avec quel effet ?

<details><summary>Voir le corrigé</summary>

1. Banque A : $2\,000\,000 \times 0{,}90 = 1\,800\,000$ DH. Banque B : 1 000 000 DH, étalés mais non réduits. Fournisseur : 400 000 DH. Total : **3 200 000 DH**.
2. L'accord suspend seulement les poursuites des **signataires**. Le fournisseur garde toute sa créance, mais le président peut accorder à la société des **délais de paiement** qui s'imposent à lui (art. 556). Il doit en être informé.
3. Il est payé **avant toutes les autres créances**, à hauteur de son apport de 500 000 DH (art. 558). Cette priorité encourage les partenaires à prêter au moment où personne ne veut le faire. Elle ne profite pas à l'associé qui apporte de l'argent dans une augmentation de capital.
4. Le **président du tribunal** constate la résolution par une ordonnance **sans recours**. Les délais accordés tombent et le dossier part au tribunal, qui ouvre un redressement ou une liquidation (art. 559).

</details>

### Exercice 6 — La gérante, la société mère et la banque

La SARL Verrerie de Salé obtient une sauvegarde. Elle doit 900 000 DH à sa banque, au taux de 6 %. Deux cautions solidaires garantissent ce prêt : Mme Belkadi, gérante, et la SA Groupe Verre, société mère. Le plan étale la dette sur cinq ans, en parts égales, sans intérêts pendant la période où leur cours est arrêté.

1. La banque réclame immédiatement 900 000 DH à Mme Belkadi. Peut-elle le faire ?
2. Peut-elle les réclamer à la SA Groupe Verre ?
3. Combien la société doit-elle payer chaque année selon le plan ? Quels intérêts annuels l'arrêt du cours des intérêts évite-t-il, calculés sur 900 000 DH ?
4. Après deux annuités, la société ne paie plus. Que peut décider le tribunal ?

<details><summary>Voir le corrigé</summary>

1. **Non.** Mme Belkadi est une **personne physique** : même solidaire, elle bénéficie du **plan** et de l'**arrêt des intérêts** (art. 572). On ne peut lui demander plus que ce que le plan prévoit, aux dates prévues.
2. **Oui** : la société mère est une **personne morale**. L'article 572 ne la protège pas ; elle reste tenue selon son contrat de caution.
3. Annuité : $900\,000 \div 5 = 180\,000$ DH. Intérêts évités : $900\,000 \times 6\,\% = 54\,000$ DH par an au départ. On mesure l'intérêt concret de la mesure.
4. Il peut prononcer la **résolution du plan** et ouvrir un redressement ou une liquidation judiciaires (art. 573). Les créanciers déclarent alors leurs créances après déduction des **360 000 DH** déjà reçus, pour la part de chacun.

</details>
`,
    qcm: [
      { q: "La loi 73-17 de 2018 a principalement créé :", choix: ["La liquidation judiciaire", "La procédure de sauvegarde", "Le registre du commerce", "La lettre de change électronique"], bonne: 1, explication: "Procédure judiciaire préventive, ouverte avant la cessation des paiements." },
      { q: "Le premier objectif du droit des entreprises en difficulté est :", choix: ["Sauvegarder l'activité", "Punir le dirigeant", "Payer d'abord les banques", "Vendre les actifs"], bonne: 0, explication: "Puis maintenir l'emploi et apurer le passif." },
      { q: "Le commissaire aux comptes qui découvre des faits compromettant la continuité de l'exploitation informe le chef d'entreprise dans :", choix: ["Les 8 jours", "Le mois", "Les 3 mois", "L'année"], bonne: 0, explication: "Par lettre recommandée, en l'invitant à redresser la situation." },
      { q: "La conciliation est ouverte à l'entreprise qui :", choix: ["Est en cessation des paiements", "Est en liquidation", "N'a aucune dette", "N'est pas en cessation des paiements mais éprouve des difficultés"], bonne: 3, explication: "Elle vise un accord amiable avec les créanciers." },
      { q: "La mission du conciliateur dure au plus :", choix: ["15 jours", "1 mois", "3 mois, prorogeables une seule fois", "1 an"], bonne: 2, explication: "Article 553 du Code de commerce ; la prorogation est demandée par le conciliateur." },
      { q: "Les remises de dettes prévues par l'accord de conciliation s'imposent :", choix: ["À tous les créanciers", "Aux seuls salariés", "Aux seuls créanciers signataires", "À l'administration fiscale uniquement"], bonne: 2, explication: "Pour les autres, le président peut seulement accorder des délais de paiement (art. 556)." },
      { q: "La procédure de sauvegarde peut être demandée par :", choix: ["Tout créancier", "Le chef d'entreprise seulement", "Le ministère public", "Les salariés"], bonne: 1, explication: "C'est une procédure volontaire." },
      { q: "Une entreprise en cessation des paiements peut-elle bénéficier de la sauvegarde ?", choix: ["Non, elle relève du redressement ou de la liquidation", "Oui, toujours", "Oui, si un créancier l'accepte", "Oui, si elle a plus de 50 salariés"], bonne: 0, explication: "La sauvegarde suppose l'absence de cessation des paiements." },
      { q: "Pendant la sauvegarde, la direction de l'entreprise est assurée par :", choix: ["Le syndic seul", "Le juge-commissaire", "Les créanciers", "Le chef d'entreprise, sous le contrôle du syndic"], bonne: 3, explication: "Le contrôle porte sur les actes de disposition et l'exécution du plan (art. 566)." },
      { q: "Le jugement d'ouverture de la sauvegarde a pour effet :", choix: ["De résilier tous les contrats", "D'annuler les dettes", "D'arrêter les poursuites individuelles des créanciers antérieurs", "De licencier les salariés"], bonne: 2, explication: "Il interdit aussi de payer les créances antérieures." },
      { q: "L'article 572 protège, pendant le plan de sauvegarde :", choix: ["Toutes les sociétés cautions", "Les cautions personnes physiques", "Les fournisseurs étrangers", "Les actionnaires"], bonne: 1, explication: "Elles profitent du plan et de l'arrêt du cours des intérêts." },
      { q: "Une demande de sauvegarde déposée sans projet de plan est :", choix: ["Irrecevable", "Acceptée provisoirement", "Transformée en conciliation", "Transmise au parquet"], bonne: 0, explication: "Article 562 du Code de commerce." },
      { q: "La personne qui apporte de l'argent frais dans un accord de conciliation homologué :", choix: ["Devient associée", "Est payée après les salariés seulement", "Perd son argent en cas de liquidation", "Est payée avant toutes les autres créances"], bonne: 3, explication: "Article 558 : c'est le privilège de l'argent frais." },
    ],
  },

  10: {
    titre: "Le redressement et la liquidation judiciaires",
    description: "Redressement et liquidation judiciaires : cessation des paiements, déclaration en 30 jours, créances, période suspecte, plans et sanctions des dirigeants.",
    resume: md`
## L'essentiel — Redressement et liquidation judiciaires

- **Cessation des paiements** : impossibilité de faire face au **passif exigible** avec l'**actif disponible** ; notion de **trésorerie**, distincte des pertes.
- Saisine : le **chef d'entreprise** dans les **30 jours** (15 jours avant la loi 73-17), un **créancier**, le **ministère public** ; redressement si la situation n'est pas irrémédiablement compromise, sinon **liquidation**.
- Organes : **juge-commissaire**, **syndic**, **contrôleurs** ; le dirigeant reste en place, sous contrôle, pendant le redressement.
- Date de cessation fixée par le tribunal, **18 mois au plus** avant le jugement : **période suspecte**.
- **Période d'observation** de **4 mois**, renouvelable **une fois** (8 mois au maximum).
- Effets : arrêt des poursuites, interdiction de payer les créances antérieures, arrêt des intérêts, contrats en cours continués à l'option du syndic, priorité des **créanciers postérieurs**.
- **Déclaration des créances** : **2 mois** après l'avis du syndic (créanciers connus) ou la publication au **Bulletin officiel** (les autres), **+ 2 mois** hors du Maroc ; même les créanciers munis de sûretés ; sinon **forclusion**.
- Issues : **plan de continuation** (**10 ans** au plus), **plan de cession** (maintien de l'emploi), **liquidation**.
- **Nullités** : de droit pour les actes **gratuits** après la cessation ; facultatives pour les actes gratuits des **6 mois** antérieurs et pour les paiements, actes onéreux et sûretés après la cessation ; sûretés **concomitantes** à la créance inattaquables.
- **Liquidation** : dessaisissement, exigibilité des créances, vente des actifs, paiement par rang (frais, salaires, postérieurs, sûretés, privilèges généraux, chirographaires) ; sanctions : **insuffisance d'actif** (faute de gestion), extension, **déchéance commerciale** (au moins 5 ans), **banqueroute**.
- **Assemblée des créanciers** (commissaire aux comptes, ou plus de **25 MDH** et 25 salariés) : quorum **2/3**, majorité **1/2**, calculés en montant des créances (art. 606 et 611).
- **Cautions** : elles profitent du plan de continuation et de l'arrêt des intérêts ; pas de recours pour une créance **non déclarée** (art. 695).
`,
    exercices: md`
### Exercice 2 — Cessation des paiements ou non ?

Le 31 mai 2026, la situation de quatre entreprises est la suivante (en milliers de DH) :

| Entreprise | Trésorerie disponible | Découvert autorisé non utilisé | Dettes échues réclamées | Dettes à échoir dans 6 mois | Résultat 2025 |
|---|---:|---:|---:|---:|---:|
| A | 200 | 300 | 450 | 2 000 | Perte de 900 |
| B | 50 | 0 | 700 | 100 | Bénéfice de 400 |
| C | 900 | 0 | 300 | 500 | Perte de 1 200 |
| D | 20 | 30 | 600 | 0 | Perte de 2 500 |

Indiquez pour chacune si elle est en cessation des paiements et quelle procédure peut être envisagée.

<details><summary>Voir le corrigé</summary>

On compare l'**actif disponible** (trésorerie + découvert non utilisé) au **passif exigible** (dettes échues réclamées) :

| Entreprise | Actif disponible | Passif exigible | Cessation ? | Procédure envisageable |
|---|---:|---:|---|---|
| A | 200 + 300 = 500 | 450 | Non | Prévention, conciliation ou **sauvegarde** (les échéances à venir de 2 000 menacent) |
| B | 50 | 700 | **Oui** | **Redressement** : l'entreprise est rentable, le problème est de trésorerie |
| C | 900 | 300 | Non | Prévention ou conciliation : pertes importantes mais trésorerie suffisante pour l'instant |
| D | 20 + 30 = 50 | 600 | **Oui** | **Liquidation** si la situation est irrémédiablement compromise (pertes massives), sinon redressement |

L'exemple B montre qu'une entreprise **bénéficiaire** peut être en cessation des paiements, et l'exemple C qu'une entreprise **en pertes** peut ne pas l'être.

</details>

### Exercice 3 — Le rang des créanciers en liquidation

La liquidation de la SARL Fès Textile a produit 2 000 000 DH. Les créances déclarées sont les suivantes : frais de justice et de liquidation 100 000 DH ; salaires des derniers mois 400 000 DH ; banque titulaire d'une hypothèque sur l'usine vendue 1 200 000 DH ; Trésor et CNSS (privilèges généraux) 500 000 DH ; fournisseurs chirographaires 1 600 000 DH. On retient l'ordre simplifié du cours et l'on suppose que l'hypothèque porte sur l'usine, dont la vente a rapporté 1 500 000 DH.
1. Répartissez le produit de la liquidation.
2. Quel pourcentage de leurs créances les fournisseurs reçoivent-ils ?
3. Le gérant peut-il être condamné à payer le passif restant ?

<details><summary>Voir le corrigé</summary>

**1)** Répartition dans l'ordre simplifié :

| Rang | Créancier | Dû | Payé | Reste disponible |
|---|---|---:|---:|---:|
| 1 | Frais de justice | 100 000 | 100 000 | 1 900 000 |
| 2 | Salaires | 400 000 | 400 000 | 1 500 000 |
| 3 | Banque hypothécaire (sur le prix de l'usine) | 1 200 000 | 1 200 000 | 300 000 |
| 4 | Trésor et CNSS | 500 000 | 300 000 | 0 |
| 5 | Fournisseurs chirographaires | 1 600 000 | 0 | 0 |

**2)** Les fournisseurs reçoivent **0 %** : c'est la situation fréquente des créanciers chirographaires, d'où l'intérêt pour un fournisseur de prendre des garanties (clause de réserve de propriété, caution, effets avalisés).

**3)** Oui, si une **faute de gestion** du gérant a contribué à l'**insuffisance d'actif** (poursuite d'une activité déficitaire, retard de déclaration, rémunérations excessives) : le tribunal peut mettre tout ou partie du passif non couvert à sa charge, l'action se prescrivant par trois ans. Une simple erreur de gestion ou la conjoncture ne suffit pas.

</details>

### Exercice 4 — Le plan est-il adopté ?

La SA Minoterie du Gharb (commissaire aux comptes, 60 salariés) est en redressement. Créances déclarées : 20 000 000 DH.
- **Première réunion** : les créanciers présents détiennent 12 000 000 DH.
- **Seconde réunion**, neuf jours plus tard : les présents détiennent 9 000 000 DH. Pour le plan : deux banques, 4 600 000 DH. Contre : trente fournisseurs, 4 400 000 DH.

1. Pourquoi une assemblée est-elle obligatoire ici ?
2. Le quorum est-il atteint à la première réunion ? Et à la seconde ?
3. Le plan est-il adopté, alors que trente créanciers sur trente-deux votent contre ?
4. Que doivent faire ensuite le syndic et le tribunal ?

<details><summary>Voir le corrigé</summary>

1. La société est tenue d'avoir un **commissaire aux comptes** : ce critère suffit (art. 606).
2. **Première réunion** : il faut les deux tiers des créances déclarées, soit $20\,000\,000 \times \frac{2}{3} \approx 13\,333\,333$ DH ; 12 000 000 DH ne suffisent pas. **Seconde réunion** : elle se tient dans les dix jours et aucun quorum n'est exigé (art. 611).
3. **Oui.** On compte les **montants**. La moitié des créances des votants vaut $9\,000\,000 \div 2 = 4\,500\,000$ DH ; les votes favorables représentent 4 600 000 DH. Le nombre de créanciers n'a pas d'importance.
4. Le syndic transmet le plan au tribunal le jour ouvrable suivant. Le tribunal l'homologue dans les **dix jours** (art. 615), après avoir vérifié que les créanciers reçoivent au moins ce qu'une **liquidation** leur aurait donné (art. 616).

</details>

### Exercice 5 — La période suspecte de la SARL Papeterie de l'Atlas

Le redressement est ouvert le 15 mai 2026. Le tribunal fixe la cessation des paiements au 1er décembre 2025. Le gérant avait :
a) donné un véhicule à sa fille le 10 juillet 2025 ;
b) remboursé le 20 janvier 2026 un prêt qui n'était exigible qu'en décembre 2026 ;
c) abandonné gratuitement une créance de 70 000 DH sur un ami le 3 février 2026 ;
d) obtenu le 12 février 2026 un prêt garanti le même jour par une hypothèque ;
e) acheté du papier au prix normal, payé comptant, le 1er octobre 2025.

1. Jusqu'où le tribunal pouvait-il faire remonter la cessation des paiements ?
2. Indiquez le sort de chaque acte.

<details><summary>Voir le corrigé</summary>

1. **Dix-huit mois** au plus avant le jugement (art. 713), soit le **15 novembre 2024**.
2. Sort des actes :

| Acte | Nature et date | Sort |
|---|---|---|
| a) Véhicule | Gratuit, dans les **six mois avant** la cessation (1er juin au 1er décembre 2025) | Nullité **facultative** (art. 714) |
| b) Prêt remboursé d'avance | Paiement, **après** la cessation | Nullité **facultative** (art. 715) ; très probable, car rien n'obligeait à payer |
| c) Créance abandonnée | Gratuit, **après** la cessation | Nullité **de droit** (art. 714) |
| d) Hypothèque | Sûreté née **en même temps** que la dette | **Valable** (art. 716) |
| e) Achat de papier | À titre onéreux, **avant** la cessation | **Valable** : hors de la période suspecte |

**Méthode** : tracez une ligne du temps avec trois dates (six mois avant, cessation, jugement), puis placez chaque acte avant de le qualifier.

</details>

### Exercice 6 — Insuffisance d'actif et caution oubliée

La liquidation de la SARL Jouets de Tamesna laisse un passif de 6 000 000 DH ; la vente des biens rapporte 1 500 000 DH. L'enquête montre que le gérant, M. Rahmouni, a continué dix-huit mois une activité à perte pour garder son salaire. Il était aussi caution d'un prêt de 800 000 DH, mais la banque a oublié de déclarer cette créance.

1. Calculez l'insuffisance d'actif.
2. Le tribunal met 30 % de cette insuffisance à la charge de M. Rahmouni. Combien doit-il ? Sur quel fondement ?
3. La banque peut-elle le poursuivre comme caution ?
4. Quelles autres sanctions risque-t-il ?
5. Un dirigeant honnête, ruiné par la perte d'un client, risque-t-il la même chose ?

<details><summary>Voir le corrigé</summary>

1. $6\,000\,000 - 1\,500\,000 = 4\,500\,000$ DH.
2. $4\,500\,000 \times 30\,\% = 1\,350\,000$ DH. Le fondement est l'article 738 : une **faute de gestion** a contribué à l'insuffisance d'actif. L'action se prescrit par **trois ans**.
3. **Non** : les cautions ne peuvent être poursuivies que pour les créances **déclarées** (art. 695). L'oubli de la banque lui fait perdre aussi cette garantie.
4. La **déchéance commerciale**, pour cinq ans au moins (art. 752), car il a poursuivi abusivement une activité déficitaire dans son intérêt. L'**extension** de la procédure à sa personne est possible s'il a utilisé la société à son profit (art. 740). La **banqueroute** supposerait des faits plus graves, comme une comptabilité fictive ou un détournement.
5. **Non.** Sans faute de gestion, l'article 738 ne s'applique pas. La loi sanctionne la faute, pas l'échec.

</details>
`,
    qcm: [
      { q: "La cessation des paiements est la situation de l'entreprise qui :", choix: ["Réalise des pertes", "A des capitaux propres négatifs", "N'a plus de clients", "Ne peut faire face à son passif exigible avec son actif disponible"], bonne: 3, explication: "C'est une notion de trésorerie." },
      { q: "Depuis la loi 73-17, le chef d'entreprise doit demander l'ouverture d'une procédure dans :", choix: ["Les 8 jours", "Les 15 jours", "Les 30 jours", "Les 3 mois"], bonne: 2, explication: "Le délai était de 15 jours avant la réforme." },
      { q: "La date de cessation des paiements ne peut pas être fixée plus de :", choix: ["6 mois avant le jugement", "12 mois avant le jugement", "18 mois avant le jugement", "5 ans avant le jugement"], bonne: 2, explication: "Cette période définit la période suspecte." },
      { q: "La période d'observation du redressement dure :", choix: ["1 mois", "4 mois renouvelables une fois", "1 an", "10 ans"], bonne: 1, explication: "Soit 8 mois au maximum." },
      { q: "Pour un créancier inconnu du syndic, le délai de déclaration des créances court à compter :", choix: ["De la date de cessation des paiements", "De la première audience", "De la publication du jugement d'ouverture au Bulletin officiel", "De la nomination du syndic"], bonne: 2, explication: "Pour les créanciers connus, il court de l'avis du syndic. Deux mois, plus deux mois hors du Maroc." },
      { q: "Le créancier titulaire d'une hypothèque doit-il déclarer sa créance ?", choix: ["Non, jamais", "Oui, comme tous les créanciers antérieurs", "Seulement si la créance dépasse 1 million de DH", "Seulement en liquidation"], bonne: 1, explication: "À défaut, il est forclos." },
      { q: "La durée maximale d'un plan de continuation est de :", choix: ["2 ans", "5 ans", "10 ans", "20 ans"], bonne: 2, explication: "La durée est fixée par le tribunal dans cette limite." },
      { q: "Une donation consentie par le débiteur après la date de cessation des paiements est :", choix: ["Nulle de droit", "Valable", "Annulable seulement si le donataire était de mauvaise foi", "Transformée en vente"], bonne: 0, explication: "Les actes à titre gratuit de la période suspecte sont nuls de droit." },
      { q: "La liquidation judiciaire entraîne pour le débiteur :", choix: ["Le maintien de ses pouvoirs", "L'annulation de ses dettes", "Une prime de départ", "Le dessaisissement de l'administration de ses biens"], bonne: 3, explication: "Le syndic exerce ses droits pendant la liquidation." },
      { q: "La déchéance commerciale emporte :", choix: ["Une amende fiscale", "La confiscation de tous les biens", "L'interdiction de diriger, gérer, administrer ou contrôler une entreprise", "La dissolution de la société"], bonne: 2, explication: "Sa durée, fixée par le tribunal, est d'au moins cinq ans." },
      { q: "Dans l'assemblée des créanciers, la majorité se calcule :", choix: ["En nombre de créanciers", "En montant des créances des votants", "Par tirage au sort", "En nombre de salariés"], bonne: 1, explication: "Article 611 : au moins la moitié du montant des créances des participants au vote." },
      { q: "La caution d'une créance que le créancier n'a pas déclarée :", choix: ["Ne peut pas être poursuivie", "Doit payer le double", "Paie à la place de l'État", "Doit payer immédiatement"], bonne: 0, explication: "Article 695 : le recours suppose une créance déclarée." },
      { q: "L'action en responsabilité pour insuffisance d'actif suppose :", choix: ["La seule perte de l'entreprise", "L'accord des salariés", "Une condamnation pénale préalable", "Une faute de gestion du dirigeant"], bonne: 3, explication: "Article 738 ; elle se prescrit par trois ans." },
    ],
  },
};

export default chapitres;
