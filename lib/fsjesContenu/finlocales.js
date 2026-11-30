// Finances Locales (S5, filière Politiques économiques et territoires, rangée en Économétrie appliquée) — compléments par chapitre : description SEO, résumé, exercices 2 et 3, QCM.
const md = String.raw;

const chapitres = {
1: {
titre: "Les finances locales : cadre, acteurs et fédéralisme financier",
description: "Finances locales au Maroc : Constitution de 2011, lois organiques 111-14 à 113-14, Musgrave, théorème d'Oates, Tiebout, dépendance aux transferts de TVA.",
resume: md`
## L'essentiel — Cadre et fédéralisme financier

- Finances locales : budgets, ressources et charges des **régions**, **préfectures et provinces** et **communes**.
- Constitution de 2011 : article 136 (libre administration), 140 (compétences propres, partagées, transférées), **141** (ressources et transfert concomitant), 142 (fonds de mise à niveau sociale et de solidarité interrégionale).
- Lois organiques de 2015 : **111-14** (régions), **112-14** (préfectures et provinces), **113-14** (communes).
- Musgrave : allocation, redistribution, stabilisation ; seule l'allocation des biens publics locaux se décentralise bien.
- Oates : avec des préférences différentes, un niveau uniforme crée une perte que la décentralisation supprime, au prix de coûts administratifs et d'économies d'échelle perdues.
- Tiebout : les ménages mobiles « votent avec les pieds ».
- Déséquilibre vertical : besoins locaux supérieurs aux recettes propres, comblé par les transferts.
- Part des collectivités dans la TVA : 30 % depuis 1986, **32 %** depuis la loi de finances 2025.
- Taux de dépendance $= \frac{\text{Transferts}}{\text{Recettes de fonctionnement}}$ ; ressources propres par habitant.
- Effet papier tue-mouches : un dirham de transfert stimule plus la dépense locale qu'un dirham de revenu des habitants.
`,
exercices: md`
### Exercice 2 — Un transfert de compétence mal financé

L'État transfère à une province le transport scolaire rural, dont le coût est estimé à 6 millions de DH par an. Il lui transfère en contrepartie 4 millions de DH par an. Les ressources totales de la province sont de 40 millions de DH.

1. Quel principe constitutionnel est en jeu ? Citez l'article.
2. Calculez le montant non financé et sa part dans les ressources de la province.
3. Quelles conséquences économiques peut-on craindre ?

<details><summary>Voir le corrigé</summary>

1. Le principe de **connexité** : tout transfert de compétences s'accompagne du transfert des ressources correspondantes (article 141 de la Constitution, repris pour les communes par l'article 173 de la loi organique 113-14).
2. Montant non financé : $6 - 4 =$ **2 millions de DH**, soit $2 / 40 =$ **5 %** des ressources de la province. C'est un **mandat non financé**.
3. La province doit réduire d'autres dépenses (souvent l'investissement, plus facile à couper), augmenter ses ressources propres (marges faibles) ou offrir un service de moindre qualité. Le risque est aussi politique : les habitants reprochent aux élus un service que l'État n'a pas financé.

</details>

### Exercice 3 — La hausse de la part de TVA

Une commune avait en 2024 des recettes de fonctionnement de 80 millions de DH, dont 44 millions de part de TVA et 36 millions de ressources propres. En 2025, sa part de TVA passe à 52 millions de DH ; ses ressources propres restent à 36 millions.

1. Calculez le taux de dépendance de chaque année et la hausse de la part de TVA.
2. Interprétez l'évolution.
3. Pourquoi l'effet papier tue-mouches inquiète-t-il les économistes ?

<details><summary>Voir le corrigé</summary>

1. 2024 : $44 / 80 =$ **55 %** ; 2025 : $52 / 88 \approx$ **59,1 %**. La part de TVA augmente de $52 / 44 - 1 \approx$ **18,2 %**.
2. Les recettes totales progressent de 10 %, mais uniquement grâce au transfert : la commune devient **plus dépendante** de l'État, ses ressources propres stagnant.
3. Si chaque dirham transféré est dépensé sans effort de mobilisation des ressources propres, la hausse des transferts entretient la dépendance et affaiblit le lien entre l'impôt payé par l'habitant et les services reçus. D'où l'intérêt d'introduire l'**effort fiscal** dans les critères de répartition.

</details>
`,
qcm: [
{ q: "Les collectivités territoriales du Maroc sont :", choix: ["Les régions, les préfectures et provinces, les communes", "Les régions et les wilayas seulement", "Les communes et les cercles", "Les ministères et leurs directions régionales"], bonne: 0, explication: "Ce sont les trois niveaux régis par les lois organiques 111-14, 112-14 et 113-14." },
{ q: "L'article 141 de la Constitution impose que tout transfert de compétences soit accompagné :", choix: ["Du transfert des ressources correspondantes", "D'un référendum local", "D'une hausse des impôts locaux", "D'un avis de la Cour constitutionnelle"], bonne: 0, explication: "C'est le principe de connexité ou de concomitance." },
{ q: "La loi organique relative aux communes porte le numéro :", choix: ["113-14", "111-14", "112-14", "130-13"], bonne: 0, explication: "111-14 concerne les régions, 112-14 les préfectures et provinces, 130-13 la loi de finances." },
{ q: "Selon la théorie du fédéralisme budgétaire, la fonction la plus facilement décentralisable est :", choix: ["L'allocation des biens publics locaux", "La redistribution des revenus", "La stabilisation de la conjoncture", "La politique monétaire"], bonne: 0, explication: "La redistribution et la stabilisation relèvent surtout de l'État central à cause de la mobilité et des fuites." },
{ q: "Le théorème de décentralisation d'Oates repose notamment sur :", choix: ["Des préférences différentes selon les territoires", "Des préférences identiques partout", "L'absence de biens publics", "Une fiscalité uniquement nationale"], bonne: 0, explication: "Si les préférences diffèrent, un niveau uniforme crée une perte de bien-être." },
{ q: "L'expression voter avec les pieds est associée à :", choix: ["Tiebout", "Musgrave", "Keynes", "Oates"], bonne: 0, explication: "Charles Tiebout, 1956 : les ménages choisissent leur commune selon le couple impôts-services." },
{ q: "La part des collectivités territoriales dans le produit de la TVA est passée de 30 % à :", choix: ["32 %", "35 %", "40 %", "25 %"], bonne: 0, explication: "La loi de finances 2025 l'a portée à 32 %, première hausse depuis 1986." },
{ q: "Une commune a 18 millions de DH de recettes de fonctionnement dont 15 millions de part de TVA. Son taux de dépendance est d'environ :", choix: ["83 %", "17 %", "120 %", "65 %"], bonne: 0, explication: "15 / 18 = 0,833." },
{ q: "Un effet de débordement désigne :", choix: ["Un service local qui profite aussi à des non-résidents", "Un dépassement de crédits", "Un excédent de fonctionnement", "Une hausse du taux de TVA"], bonne: 0, explication: "Les bénéficiaires extérieurs ne paient pas, ce qui conduit à une offre insuffisante." },
{ q: "L'effet papier tue-mouches signifie qu'un dirham de transfert :", choix: ["Augmente davantage la dépense locale qu'un dirham de revenu des habitants", "Réduit toujours la dépense locale", "Est intégralement rendu aux contribuables", "N'a aucun effet sur la dépense"], bonne: 0, explication: "L'argent reste là où il tombe : il est dépensé par la collectivité." },
],
},
2: {
titre: "Le budget de la collectivité : structure et principes",
description: "Budget communal (loi organique 113-14) : sincérité, deux parties équilibrées, règle d'or, crédits d'engagement, comptes spéciaux, dépenses obligatoires.",
resume: md`
## L'essentiel — Structure du budget

- Budget = acte de **prévision** et d'**autorisation** des ressources et des charges de l'année (article 152), qui doit être **sincère**.
- Année budgétaire du 1er janvier au 31 décembre (article 153).
- **Deux parties** (article 154) : fonctionnement et équipement, **équilibrées chacune**.
- L'excédent prévisionnel de la première partie est **obligatoirement** affecté à la deuxième.
- Règle d'or : les recettes de la deuxième partie (emprunts, subventions d'équipement) ne financent jamais le fonctionnement ; pas de personnel en équipement (article 180).
- Intérêts de la dette en fonctionnement, **capital** en équipement (article 179).
- Non-affectation dans la première partie (article 155) ; affectation possible en deuxième partie, budgets annexes, comptes spéciaux.
- Chapitres, **programmes** avec objectifs et indicateurs (projet de performance, genre), projets, lignes (articles 157 à 160).
- Crédits d'engagement (ce qu'on peut signer) et crédits de paiement (ce qu'on peut payer dans l'année) ; fonctionnement non engagé annulé, équipement reporté.
- Dépenses obligatoires (article 181) : personnel, eau-électricité-télécoms, dettes exigibles, contributions aux groupements, jugements.
`,
exercices: md`
### Exercice 2 — Crédits d'engagement et de paiement

Une commune signe en 2026 un marché de voirie de 30 millions de DH, payable 12 millions en 2026, 10 millions en 2027 et 8 millions en 2028. En 2026, elle ne mandate que 9 millions de DH (retard du chantier).

1. Quels crédits d'engagement et quels crédits de paiement faut-il ouvrir en 2026 ?
2. Que deviennent les crédits de paiement non consommés ?
3. Quels crédits de paiement la commune pourra-t-elle utiliser en 2027 pour ce marché ?

<details><summary>Voir le corrigé</summary>

1. Crédits d'engagement : **30 millions de DH** (la totalité du marché signé) ; crédits de paiement 2026 : **12 millions de DH** (article 164).
2. Les $12 - 9 = 3$ millions de DH de crédits de paiement d'équipement non consommés sont **reportés** sur le budget suivant (article 167) ; ils ouvrent droit à une dotation de même montant (article 168).
3. $10 + 3 =$ **13 millions de DH** en 2027.

</details>

### Exercice 3 — Le budget annexe de l'abattoir

L'abattoir communal, géré en régie, a un budget annexe. Ses recettes de fonctionnement (droits d'abattage) sont prévues à 4,2 millions de DH et ses dépenses de fonctionnement à 4,8 millions de DH. Il doit renouveler sa chaîne frigorifique pour 1,5 million de DH, sans ressource d'équipement propre.

1. Le budget annexe peut-il être présenté en déséquilibre ?
2. Comment le budget principal intervient-il ? Chiffrez.
3. Quelle question de gestion ces dotations doivent-elles faire poser ?

<details><summary>Voir le corrigé</summary>

1. Non : les budgets annexes sont obligatoirement présentés en **équilibre** (article 169).
2. L'insuffisance de fonctionnement, $4{,}8 - 4{,}2 =$ **0,6 million de DH**, est couverte par une **dotation de fonctionnement** inscrite en première partie du budget principal. L'équipement de **1,5 million de DH** est couvert, après approbation du conseil et dans la limite des crédits disponibles, par une **dotation d'équipement** inscrite en deuxième partie du budget principal.
3. Un service rémunéré qui ne couvre pas ses charges de fonctionnement est subventionné par tous les contribuables : il faut examiner les tarifs, les coûts (énergie, personnel) et le volume d'activité, et comparer la régie avec d'autres modes de gestion.

</details>
`,
qcm: [
{ q: "Selon l'article 154 de la loi organique 113-14, le budget communal comprend :", choix: ["Une partie fonctionnement et une partie équipement", "Un budget unique sans subdivision", "Trois parties : recettes, dépenses, dette", "Un budget de l'État et un budget local"], bonne: 0, explication: "Deux parties, chacune devant être équilibrée." },
{ q: "L'excédent prévisionnel de la première partie est :", choix: ["Obligatoirement affecté à la deuxième partie", "Reversé à l'État", "Distribué aux contribuables", "Placé en banque sans emploi"], bonne: 0, explication: "Il finance l'équipement." },
{ q: "Un emprunt peut financer :", choix: ["Des dépenses d'équipement", "Les salaires du personnel", "Les factures d'électricité", "Les intérêts de la dette"], bonne: 0, explication: "Les recettes de la deuxième partie ne peuvent avoir pour contrepartie des dépenses de la première partie." },
{ q: "Le remboursement du capital emprunté est inscrit :", choix: ["En dépenses d'équipement", "En dépenses de fonctionnement", "Hors budget", "En recettes de fonctionnement"], bonne: 0, explication: "Article 179 : l'amortissement du capital emprunté fait partie des dépenses d'équipement." },
{ q: "Les intérêts de la dette sont inscrits :", choix: ["En dépenses de fonctionnement", "En dépenses d'équipement", "Dans un compte spécial obligatoire", "En recettes de la deuxième partie"], bonne: 0, explication: "Les frais relatifs au remboursement de la dette figurent parmi les dépenses de fonctionnement." },
{ q: "Les crédits de fonctionnement non engagés à la clôture de l'exercice :", choix: ["Tombent en annulation", "Sont reportés automatiquement", "Deviennent des crédits d'équipement", "Sont versés au trésorier"], bonne: 0, explication: "Article 166 : seuls les crédits engagés et non payés sont reportés." },
{ q: "Les crédits qui fixent le plafond des dépenses pouvant être mandatées dans l'année sont :", choix: ["Les crédits de paiement", "Les crédits d'engagement", "Les autorisations de programme", "Les crédits évaluatifs"], bonne: 0, explication: "Les crédits d'engagement plafonnent ce que l'on peut engager, les crédits de paiement ce que l'on peut payer." },
{ q: "Un budget annexe concerne :", choix: ["Un service sans personnalité morale qui rend des services rémunérés", "Une société anonyme de la commune", "Le budget de la région", "Une association subventionnée"], bonne: 0, explication: "Article 169 : par exemple un abattoir géré en régie." },
{ q: "Parmi ces dépenses, laquelle est obligatoire selon l'article 181 ?", choix: ["Les dettes exigibles", "Une subvention libre à un club sportif", "La construction d'un stade", "Un festival culturel"], bonne: 0, explication: "Les dettes exigibles figurent dans la liste des dépenses obligatoires." },
{ q: "Le projet de performance d'un programme communal doit prendre en compte :", choix: ["L'aspect genre", "L'avis de la Banque mondiale", "Le cours de la Bourse", "Les résultats électoraux"], bonne: 0, explication: "Article 158 : l'aspect genre est pris en considération dans les objectifs et indicateurs." },
],
},
3: {
titre: "Le cycle budgétaire local : de la programmation à l'arrêté du budget",
description: "Plan d'action, programmation triennale, vote du budget communal avant le 15 novembre, visa du gouverneur, exécution et résultat arrêté au 31 janvier.",
resume: md`
## L'essentiel — Le cycle budgétaire

- Trois horizons : **plan d'action** de la commune (6 ans, article 78), **programmation triennale** glissante (article 183), **budget** annuel.
- Préparation par le **président** ; projet soumis à la commission du budget **10 jours** au moins avant la session (article 185).
- Adoption **au plus tard le 15 novembre** ; recettes votées avant les dépenses ; recettes votées globalement, dépenses par chapitre (article 186).
- Rejet : session extraordinaire sous 15 jours, transmission au gouverneur au plus tard le 10 décembre ; à défaut, **budget de fonctionnement** établi par le gouverneur avant le 31 décembre (articles 187 et 188).
- **Visa** du gouverneur : présentation au plus tard le **20 novembre** ; contrôle de la légalité, de l'équilibre sincère et des dépenses obligatoires (article 189).
- Refus motivé sous 15 jours, nouveau vote sous 10 jours, nouveau visa avant le 1er janvier (article 191).
- Exécution : président **ordonnateur**, **trésorier** comptable, fonds déposés à la Trésorerie générale du Royaume (articles 196 et 197).
- Modification : budget modificatif, virements dans un programme ou un chapitre (article 201).
- Résultat général $=$ recettes perçues $-$ dépenses mandatées, arrêté au **31 janvier** ; l'excédent va en deuxième partie (article 203).
- Taux d'exécution $= \frac{\text{Dépenses mandatées}}{\text{Crédits ouverts}}$ : un gros excédent peut cacher une sous-exécution.
`,
exercices: md`
### Exercice 2 — Lire les taux d'exécution

Une commune a ouvert 50 millions de DH de crédits de fonctionnement et en a mandaté 47 millions. Elle avait prévu 12 millions de DH de taxe de services communaux et en a encaissé 8,4 millions. Elle avait ouvert 30 millions de DH de crédits d'équipement et en a mandaté 12 millions.

1. Calculez les trois taux d'exécution.
2. Quel principe budgétaire la prévision de recette semble-t-elle méconnaître ?
3. Quel diagnostic faites-vous ?

<details><summary>Voir le corrigé</summary>

1. Fonctionnement : $47 / 50 =$ **94 %** ; taxe de services communaux : $8{,}4 / 12 =$ **70 %** ; équipement : $12 / 30 =$ **40 %**.
2. La **sincérité** (article 152) : inscrire 12 millions alors que le recouvrement réel tourne autour de 70 % surestime les recettes et masque un déséquilibre.
3. Le fonctionnement est exécuté presque en totalité (dépenses rigides), les recettes propres sont surestimées et l'investissement est très sous-exécuté. La commune doit prévoir ses recettes sur la base des encaissements observés et renforcer sa capacité de réalisation des projets (études, marchés, foncier).

</details>

### Exercice 3 — Qui fait quoi ?

Indiquez l'acteur compétent et l'article applicable dans chaque situation.

1. Le budget n'a pas été visé au 1er janvier ; il faut payer les salaires de janvier.
2. Le président n'a pas présenté le budget au visa dans le délai légal.
3. Le budget visé doit être porté à la connaissance du public.
4. En cours d'année, la commune veut déplacer des crédits entre deux lignes d'un même programme.

<details><summary>Voir le corrigé</summary>

1. Le **gouverneur** peut habiliter par arrêté le président à recouvrer les recettes et à exécuter les dépenses de fonctionnement dans la limite du dernier budget visé, jusqu'au visa (article 193).
2. Le **ministre de l'Intérieur** peut établir, avant le 1er janvier et après avoir demandé des explications au président, un budget de fonctionnement sur la base du dernier budget visé (article 195).
3. Le **président** dépose le budget au siège de la commune dans les 15 jours suivant le visa ; il est mis à la disposition du public et notifié au trésorier (article 194).
4. Un **virement de crédits** à l'intérieur du même programme, dans les conditions fixées par décret ; une modification plus large exige un **budget modificatif** voté et visé comme le budget initial (article 201).

</details>
`,
qcm: [
{ q: "Le plan d'action de la commune couvre une durée de :", choix: ["Six ans", "Trois ans", "Un an", "Dix ans"], bonne: 0, explication: "Article 78 de la loi organique 113-14." },
{ q: "Le budget communal doit être établi sur la base d'une programmation :", choix: ["Triennale actualisée chaque année", "Quinquennale fixe", "Décennale", "Mensuelle"], bonne: 0, explication: "Article 183." },
{ q: "Le budget de la commune doit être adopté au plus tard le :", choix: ["15 novembre", "31 décembre", "1er octobre", "20 novembre"], bonne: 0, explication: "Article 185 ; le 20 novembre est la date limite de présentation au visa." },
{ q: "Lors du vote, les recettes sont votées :", choix: ["Avant les dépenses", "Après les dépenses", "En même temps que chaque chapitre de dépenses", "Uniquement par le gouverneur"], bonne: 0, explication: "Article 186 : vote global des recettes, puis vote des dépenses par chapitre." },
{ q: "Le visa du budget communal est donné par :", choix: ["Le gouverneur de la préfecture ou de la province", "La Cour des comptes", "Le trésorier communal", "Le chef du gouvernement"], bonne: 0, explication: "Article 189." },
{ q: "En cas de refus de visa, le gouverneur notifie ses motifs dans un délai maximum de :", choix: ["15 jours", "3 jours", "2 mois", "1 an"], bonne: 0, explication: "Article 191." },
{ q: "Si le budget n'est pas adopté malgré la session extraordinaire, le gouverneur établit :", choix: ["Un budget de fonctionnement sur la base du dernier budget visé", "Un budget complet avec de nouveaux investissements", "Une loi de finances rectificative", "Rien, la commune ne peut plus dépenser"], bonne: 0, explication: "Article 188 : seulement un budget de fonctionnement." },
{ q: "Les fonds de la commune sont obligatoirement déposés :", choix: ["À la Trésorerie générale du Royaume", "Dans la banque de son choix", "Au Fonds d'équipement communal", "À Bank Al-Maghrib directement par le président"], bonne: 0, explication: "Article 197." },
{ q: "Le résultat général du budget est arrêté au plus tard le :", choix: ["31 janvier de l'année suivante", "31 décembre de l'année", "30 juin de l'année suivante", "15 novembre"], bonne: 0, explication: "Article 203, dans le bilan d'exécution du budget." },
{ q: "L'excédent de l'exercice précédent est repris :", choix: ["En recette de la deuxième partie", "En recette de la première partie", "Au budget de l'État", "Dans un compte bloqué"], bonne: 0, explication: "Article 203 : rubrique Excédent de l'exercice précédent." },
],
},
4: {
titre: "Les ressources des collectivités : fiscalité, transferts et recouvrement",
description: "Ressources des communes (loi organique 113-14, article 174), bon impôt local, part de TVA, transferts, potentiel fiscal et restes à recouvrer.",
resume: md`
## L'essentiel — Les ressources

- Trois sources (article 173) : ressources **propres**, ressources **affectées par l'État**, **emprunts** ; liste détaillée à l'article 174 ; avances de trésorerie de l'État (article 176).
- Fiscalité locale : loi **47-06** modifiée par la loi **07-20** ; taxes professionnelle, d'habitation et de services communaux gérées par la DGI.
- Bon impôt local : base **peu mobile** (immobilier), rendement stable, équité, **visibilité** pour le citoyen.
- Potentiel fiscal : produit aux taux moyens nationaux avec recouvrement complet ; coefficient de mobilisation $= \frac{\text{Produit encaissé}}{\text{Potentiel}}$.
- Transferts : inconditionnels, conditionnels, de contrepartie, péréquateurs ; part de TVA portée à **32 %** en 2025.
- Risque d'un transfert inconditionnel : décourager l'effort fiscal.
- Redevances : logique du bénéficiaire, adaptée aux services divisibles.
- Taux de recouvrement $= \frac{\text{Recouvrements de l'année}}{\text{Émissions de l'année}}$.
- $\text{RAR}_{fin} = \text{RAR}_{début} + \text{Émissions} - \text{Recouvrements} - \text{Non-valeurs}$.
- Leviers avant toute hausse de taux : recensement des bases, recouvrement, révision des loyers du patrimoine.
`,
exercices: md`
### Exercice 2 — Les locaux commerciaux de la commune

Une commune loue 120 locaux commerciaux à 300 DH par mois en moyenne ; les loyers n'ont pas été révisés depuis vingt ans. Les locaux comparables du quartier se louent 1 200 DH par mois. Le conseil envisage de porter les loyers à 900 DH par mois lors du renouvellement des contrats.

1. Calculez le gain annuel de recettes.
2. Ce gain relève-t-il de la fiscalité propre ? Dans quelle partie du budget est-il inscrit ?
3. Quelles précautions prendre ?

<details><summary>Voir le corrigé</summary>

1. Gain : $120 \times (900 - 300) \times 12 =$ **864 000 DH par an**.
2. Non : ce sont des **revenus de la propriété** (recettes non fiscales, article 174), inscrits en **première partie** (fonctionnement), puisqu'ils se répètent chaque année.
3. Respecter les contrats et les règles de révision en vigueur, procéder par étapes pour ne pas mettre en faillite les petits commerçants, régulariser les occupations sans titre, et inscrire au budget une recette **sincère** (tenir compte des locaux vacants et des impayés).

</details>

### Exercice 3 — Transfert de contrepartie ou transfert global ?

Une commune dépense 2 millions de DH par an pour la restauration scolaire. L'État propose de payer 50 % de chaque dirham dépensé pour ce service. Avec cette aide, la commune porte la dépense à 3 millions de DH.

1. Combien paient l'État et la commune ? La commune dépense-t-elle plus ou moins de ses propres ressources qu'avant ?
2. L'État aurait pu verser la même somme sous forme de transfert global. Expliquez pourquoi l'effet sur la restauration scolaire serait probablement plus faible.

<details><summary>Voir le corrigé</summary>

1. L'État paie $50\,\% \times 3 =$ **1,5 million de DH** et la commune **1,5 million de DH**, soit 0,5 million de moins qu'avant, pour un service accru de 50 %. Le transfert de contrepartie divise par deux le **prix** du service pour la commune.
2. Un transfert global de 1,5 million de DH augmente le revenu de la commune sans changer le prix relatif de la restauration scolaire : la commune en répartirait l'usage entre tous ses services selon ses préférences, et la restauration n'en recevrait qu'une partie. Le transfert de contrepartie combine un effet revenu et un **effet de substitution** en faveur du service subventionné.

</details>
`,
qcm: [
{ q: "Selon l'article 173 de la loi organique 113-14, la commune dispose de ressources propres, de ressources affectées par l'État et :", choix: ["Du produit des emprunts", "Des bénéfices de Bank Al-Maghrib", "De l'impôt sur les sociétés intégral", "Des droits de douane"], bonne: 0, explication: "Les trois sources sont propres, affectées et emprunts." },
{ q: "La fiscalité des collectivités territoriales est régie par la loi :", choix: ["47-06 modifiée par la loi 07-20", "17-95", "15-95", "09-08"], bonne: 0, explication: "Loi relative à la fiscalité des collectivités locales." },
{ q: "La meilleure base pour un impôt local est une base :", choix: ["Peu mobile, comme l'immobilier", "Très mobile, comme les bénéfices", "Internationale, comme les importations", "Volatile, comme les plus-values boursières"], bonne: 0, explication: "Une base mobile fuit vers la commune voisine." },
{ q: "Le potentiel fiscal mesure :", choix: ["La richesse fiscale aux taux moyens nationaux", "Le produit effectivement encaissé", "Le montant de la dette", "La part de TVA reçue"], bonne: 0, explication: "Il neutralise les choix de taux et l'efficacité du recouvrement." },
{ q: "Une commune encaisse 24 millions de DH pour un potentiel fiscal de 30 millions. Son coefficient de mobilisation est :", choix: ["80 %", "125 %", "20 %", "54 %"], bonne: 0, explication: "24 / 30 = 0,80." },
{ q: "Un transfert de contrepartie :", choix: ["Paie une fraction de chaque dirham dépensé par la collectivité", "Est libre d'emploi", "Est un prêt remboursable", "Est un impôt local"], bonne: 0, explication: "Il réduit le prix du service pour la collectivité." },
{ q: "Un transfert inconditionnel risque de :", choix: ["Décourager l'effort fiscal local", "Augmenter automatiquement les taux locaux", "Supprimer le budget communal", "Interdire l'emprunt"], bonne: 0, explication: "D'où l'intérêt d'un critère d'effort fiscal dans la répartition." },
{ q: "L'admission en non-valeur consiste à :", choix: ["Constater qu'une créance est irrécouvrable", "Annuler un impôt par délibération politique", "Augmenter un taux d'imposition", "Reporter un crédit d'équipement"], bonne: 0, explication: "Elle sort la créance des restes à recouvrer." },
{ q: "Restes à recouvrer au début 25, émissions 12, recouvrements 11, non-valeurs 1 : les restes à la fin valent :", choix: ["25", "27", "23", "37"], bonne: 0, explication: "25 + 12 - 11 - 1 = 25." },
{ q: "Les droits perçus pour l'occupation d'un souk communal sont :", choix: ["Des recettes non fiscales (redevances)", "Une part d'impôt de l'État", "Un emprunt", "Une subvention d'équipement"], bonne: 0, explication: "Ce sont des redevances liées à l'usage d'un service ou du domaine." },
],
},
5: {
titre: "L'analyse financière d'une collectivité : épargnes et ratios",
description: "Analyse financière d'une commune : épargnes de gestion, brute et nette, financement de l'investissement, capacité de désendettement, effet de ciseaux.",
resume: md`
## L'essentiel — Épargnes et ratios

- On analyse les comptes **exécutés** sur plusieurs années, pas seulement le budget voté.
- Épargne de gestion $=$ RRF $-$ dépenses réelles de fonctionnement hors intérêts.
- Épargne brute $=$ épargne de gestion $-$ intérêts (équivalent de la capacité d'autofinancement).
- Épargne nette $=$ épargne brute $-$ remboursement du capital ; négative, elle signale un problème grave.
- Dépenses d'équipement $=$ épargne nette $+$ recettes d'équipement propres $+$ emprunts $+$ prélèvement sur l'excédent.
- Taux d'épargne brute $= \frac{\text{EB}}{\text{RRF}}$ ; zone de vigilance d'usage sous 10 % environ (convention, pas une règle légale).
- Capacité de désendettement $= \frac{\text{Encours}}{\text{EB}}$, en années.
- Rigidité $= \frac{\text{Personnel} + \text{Intérêts} + \text{Contributions obligatoires}}{\text{RRF}}$.
- Effet de ciseaux : dépenses de fonctionnement plus dynamiques que les recettes, l'épargne fond.
- Leviers : masse salariale, énergie, recouvrement, prise en compte des charges induites.
`,
exercices: md`
### Exercice 2 — Comparer deux communes

| Millions de DH | Commune C1 | Commune C2 |
|---|---|---|
| RRF | 60 | 200 |
| Dépenses de fonctionnement hors intérêts | 48 | 180 |
| Intérêts | 2 | 9 |
| Remboursement du capital | 5 | 14 |
| Encours de dette | 40 | 150 |

1. Calculez pour chaque commune les trois épargnes, le taux d'épargne brute et la capacité de désendettement.
2. Laquelle est la plus solide ? Que doit faire l'autre ?

<details><summary>Voir le corrigé</summary>

1. C1 : épargne de gestion $60 - 48 = 12$ ; épargne brute $12 - 2 = 10$ ; épargne nette $10 - 5 = 5$ ; taux d'épargne brute $10 / 60 \approx$ **16,7 %** ; capacité de désendettement $40 / 10 =$ **4 ans**.
C2 : épargne de gestion $200 - 180 = 20$ ; épargne brute $20 - 9 = 11$ ; épargne nette $11 - 14 =$ **−3** ; taux d'épargne brute $11 / 200 =$ **5,5 %** ; capacité de désendettement $150 / 11 \approx$ **13,6 ans**.
2. C1 est solide malgré sa petite taille. C2, plus grande, est en difficulté : son épargne nette est **négative**, elle ne rembourse pas le capital de sa dette avec ses ressources courantes. Elle doit suspendre les nouveaux emprunts, réduire ses charges de fonctionnement, améliorer ses recettes propres et étaler son programme d'investissement.

</details>

### Exercice 3 — Le financement de l'équipement

Une commune réalise 25 millions de DH d'équipements. Son épargne nette est de 6 millions de DH, elle reçoit 7 millions de DH de subventions d'équipement et emprunte 9 millions de DH.

1. Calculez le prélèvement sur l'excédent disponible.
2. Calculez le taux d'autofinancement.
3. Ce financement est-il durable ?

<details><summary>Voir le corrigé</summary>

1. Ressources de l'année : $6 + 7 + 9 = 22$ ; prélèvement : $25 - 22 =$ **3 millions de DH**.
2. Taux d'autofinancement : $(6 + 7) / 25 =$ **52 %**.
3. Il l'est tant que l'excédent disponible suffit et que l'emprunt reste compatible avec la capacité de désendettement. Répété chaque année, le prélèvement épuiserait l'excédent ; la commune devrait alors réduire ses investissements ou augmenter son épargne.

</details>
`,
qcm: [
{ q: "L'épargne brute est égale à :", choix: ["L'épargne de gestion moins les intérêts", "L'épargne de gestion moins le capital remboursé", "Les recettes totales moins l'investissement", "L'encours de dette divisé par les recettes"], bonne: 0, explication: "Le capital remboursé n'est retiré qu'au niveau de l'épargne nette." },
{ q: "Une épargne nette négative signifie que la commune :", choix: ["Ne rembourse pas le capital de sa dette avec ses ressources courantes", "A un excédent important", "N'a aucune dette", "Investit uniquement par autofinancement"], bonne: 0, explication: "Elle doit puiser dans ses réserves, céder des biens ou réemprunter." },
{ q: "RRF 120, dépenses hors intérêts 96, intérêts 4 : l'épargne brute vaut :", choix: ["20", "24", "16", "28"], bonne: 0, explication: "120 - 96 - 4 = 20." },
{ q: "Encours de dette 90 et épargne brute 20 : la capacité de désendettement est de :", choix: ["4,5 ans", "0,22 an", "70 ans", "110 ans"], bonne: 0, explication: "90 / 20 = 4,5 années." },
{ q: "Le ratio de rigidité des charges structurelles rapporte aux RRF :", choix: ["Le personnel, les intérêts et les contributions obligatoires", "Les seules dépenses d'équipement", "Le capital remboursé uniquement", "Les subventions reçues"], bonne: 0, explication: "Ce sont les charges difficiles à réduire à court terme." },
{ q: "L'effet de ciseaux apparaît quand :", choix: ["Les dépenses de fonctionnement croissent plus vite que les recettes de fonctionnement", "Les recettes croissent plus vite que les dépenses", "La dette diminue", "Les investissements sont tous subventionnés"], bonne: 0, explication: "L'épargne se réduit d'année en année." },
{ q: "L'excédent reporté de l'année précédente :", choix: ["N'entre pas dans les recettes réelles de fonctionnement de l'année", "Est la principale RRF", "Est un emprunt", "Est un impôt local"], bonne: 0, explication: "Ce n'est pas une recette de l'année analysée." },
{ q: "Le taux d'autofinancement de l'investissement rapporte aux dépenses d'équipement :", choix: ["L'épargne nette et les recettes d'équipement propres", "Les emprunts nouveaux", "L'encours de dette", "Les intérêts payés"], bonne: 0, explication: "L'emprunt est exclu de l'autofinancement." },
{ q: "Un taux d'épargne brute inférieur à 10 % environ est :", choix: ["Une zone de vigilance selon une convention d'analyse", "Interdit par la loi organique 113-14", "Une obligation fixée par la Constitution", "Sans aucune signification"], bonne: 0, explication: "C'est un repère d'analyste, pas une norme juridique marocaine." },
{ q: "Pour comparer la dette de deux communes de tailles différentes, on la rapporte surtout :", choix: ["À l'épargne brute", "Au nombre de conseillers", "Au taux de TVA", "À la superficie"], bonne: 0, explication: "La capacité de désendettement neutralise l'effet de taille." },
],
},
6: {
titre: "L'emprunt et la prospective financière pluriannuelle",
description: "Emprunt des communes : règle d'or, FEC, annuités constantes ou amortissement constant, capacité d'emprunt, programme pluriannuel et charges induites.",
resume: md`
## L'essentiel — Emprunt et prospective

- L'emprunt répartit le coût d'un équipement durable entre générations d'usagers.
- **Règle d'or** (article 154) : l'emprunt ne finance que l'équipement ; règles d'emprunt fixées par voie réglementaire (article 175).
- **FEC** : principal prêteur des collectivités.
- Annuité constante : $a = K \frac{i}{1 - (1+i)^{-n}}$ ; intérêts en fonctionnement, capital en équipement.
- Amortissement constant : capital $K/n$ par an, première annuité plus forte, intérêts totaux plus faibles.
- Capacité d'emprunt sous une limite de $D$ ans : $X \le \frac{D \times EB - E}{1 + D\,i}$.
- Prospective triennale : recettes, dépenses avec **charges induites**, épargnes, PPI, subventions, besoin d'emprunt.
- Besoin d'emprunt $=$ PPI $-$ épargnes nettes $-$ subventions $-$ excédent mobilisable.
- Si besoin > capacité : étaler le PPI, chercher des cofinancements, améliorer l'épargne.
- Risques : taux, refinancement, surinvestissement, garanties, aléa moral.
`,
exercices: md`
### Exercice 2 — Tableau d'amortissement

Une commune emprunte 10 millions de DH sur 5 ans au taux de 4 %, par annuités constantes.

1. Calculez l'annuité.
2. Établissez le tableau d'amortissement des trois premières années.
3. Quel montant inscrit-on en première partie et en deuxième partie la deuxième année ?

<details><summary>Voir le corrigé</summary>

1. $a = 10 \times \frac{0{,}04}{1 - 1{,}04^{-5}} \approx$ **2,2463 millions de DH**.
2.

| Année | Capital dû en début | Intérêts | Capital remboursé | Capital dû en fin |
|---|---|---|---|---|
| 1 | 10,0000 | 0,4000 | 1,8463 | 8,1537 |
| 2 | 8,1537 | 0,3261 | 1,9201 | 6,2336 |
| 3 | 6,2336 | 0,2493 | 1,9969 | 4,2367 |

3. Deuxième année : **0,3261 million** d'intérêts en première partie (fonctionnement) et **1,9201 million** de capital en deuxième partie (équipement).

</details>

### Exercice 3 — Le vrai coût d'une piscine

Une piscine coûte 18 millions de DH, financés par une subvention de 6 millions et un emprunt de 12 millions sur 15 ans à 5 % (annuités constantes). Elle entraîne 2,2 millions de DH de charges de fonctionnement par an et rapporte 0,8 million de DH de droits d'entrée.

1. Calculez l'annuité et sa décomposition la première année.
2. Calculez la baisse de l'épargne brute et de l'épargne nette la première année.
3. Quelle leçon pour la programmation des investissements ?

<details><summary>Voir le corrigé</summary>

1. $a = 12 \times \frac{0{,}05}{1 - 1{,}05^{-15}} \approx$ **1,1561 million de DH** ; intérêts $12 \times 5\,\% = 0{,}6$ ; capital $\approx 0{,}5561$.
2. Charges nettes induites : $2{,}2 - 0{,}8 = 1{,}4$. Épargne brute : $-(1{,}4 + 0{,}6) =$ **−2,0 millions de DH**. Épargne nette : $-(2{,}0 + 0{,}5561) \approx$ **−2,56 millions de DH** par an.
3. Le coût annuel d'un équipement ne se limite pas à son annuité : les charges induites nettes (1,4) pèsent plus que l'annuité elle-même. Un investissement ne doit être programmé que si la prospective montre que l'épargne nette reste positive après sa mise en service.

</details>
`,
qcm: [
{ q: "L'argument d'équité intergénérationnelle justifie l'emprunt parce que :", choix: ["Les usagers futurs d'un équipement durable participent à son coût", "L'emprunt est gratuit", "Les impôts locaux sont interdits", "L'État rembourse toujours les dettes locales"], bonne: 0, explication: "On étale la charge sur la durée de vie de l'équipement." },
{ q: "Une commune peut emprunter pour :", choix: ["Construire une station de traitement des eaux", "Payer les salaires", "Régler ses factures d'électricité", "Financer les primes du personnel"], bonne: 0, explication: "La règle d'or réserve l'emprunt à l'équipement." },
{ q: "Le principal prêteur des collectivités territoriales marocaines est :", choix: ["Le Fonds d'équipement communal", "Le Fonds monétaire international", "La Bourse de Casablanca", "L'Agence nationale des ports"], bonne: 0, explication: "Le FEC est spécialisé dans le financement des collectivités." },
{ q: "Avec des annuités constantes, au fil des années :", choix: ["La part des intérêts diminue et celle du capital augmente", "Les intérêts augmentent", "Le capital remboursé diminue", "L'annuité augmente"], bonne: 0, explication: "Les intérêts sont calculés sur un capital restant dû qui baisse." },
{ q: "Par rapport aux annuités constantes, l'amortissement constant donne :", choix: ["Une première annuité plus forte et moins d'intérêts au total", "Une première annuité plus faible", "Plus d'intérêts au total", "Une annuité identique chaque année"], bonne: 0, explication: "Le capital est remboursé plus vite au début." },
{ q: "Emprunt de 20 millions de DH sur 10 ans à 5 % en annuités constantes : l'annuité vaut environ :", choix: ["2,59 millions de DH", "2,00 millions de DH", "3,00 millions de DH", "1,00 million de DH"], bonne: 0, explication: "20 x 0,05 / (1 - 1,05 puissance -10) = 2,59 environ." },
{ q: "Les charges induites d'un équipement sont :", choix: ["Les dépenses de fonctionnement après sa mise en service", "Le prix d'achat du terrain", "Les intérêts de l'emprunt seulement", "Les subventions reçues"], bonne: 0, explication: "Personnel, énergie, entretien, assurance." },
{ q: "Le besoin d'emprunt d'un plan pluriannuel se calcule comme :", choix: ["Le programme d'investissement moins les épargnes nettes, les subventions et l'excédent mobilisable", "Les recettes de fonctionnement moins les intérêts", "L'encours de dette multiplié par le taux", "Les subventions plus l'épargne brute"], bonne: 0, explication: "C'est ce qui reste à financer une fois les autres ressources mobilisées." },
{ q: "Si le besoin d'emprunt dépasse la capacité d'emprunt, la commune peut :", choix: ["Étaler son programme d'investissement", "Emprunter pour payer le fonctionnement", "Supprimer ses dépenses obligatoires", "Créer un nouvel impôt par délibération"], bonne: 0, explication: "Elle peut aussi chercher des cofinancements et améliorer son épargne." },
{ q: "L'aléa moral en matière d'endettement local apparaît quand :", choix: ["Les collectivités comptent sur un sauvetage de l'État", "Les taux d'intérêt baissent", "Les annuités sont constantes", "Le budget est visé à temps"], bonne: 0, explication: "Elles sont alors tentées d'emprunter trop." },
],
},
};

export default chapitres;
