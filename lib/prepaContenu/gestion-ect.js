// Prépa ECT — Gestion et Management. Compléments par chapitre : description SEO, résumé,
// exercices 2 à 6, QCM. Écrit le 2026-12-22 pour l'épreuve de gestion, management et informatique
// du CNAEM option ECT, d'après les sujets de 2012 à 2020. L'informatique a son propre cours
// (informatique-gestion-ect). Fil rouge : Boughaz Céramique SA, entreprise fictive de Tanger.
const md = String.raw;

const chapitres = {
  1: {
    titre: "Diagnostic stratégique : PESTEL, Porter, SWOT",
    description: "Diagnostic stratégique pour l'épreuve de gestion ECT du CNAEM : PESTEL, cinq forces de Porter, facteurs clés de succès, ressources et compétences, SWOT.",
    resume: md`
## L'essentiel — Diagnostic stratégique

- **Diagnostic externe** : opportunités et menaces. **Diagnostic interne** : forces et faiblesses.
- Test simple : l'entreprise peut-elle décider de changer ce point ? Oui = interne ; non = externe.
- **PESTEL** : politique, économique, socioculturel, technologique, écologique, légal.
- Phrase type : **fait** tiré des annexes, **effet** sur l'entreprise, **conclusion**.
- **Cinq forces de Porter** : rivalité, nouveaux entrants, substituts, clients, fournisseurs (plus l'État).
- Plus les forces sont élevées, plus la rentabilité du secteur est faible.
- **Barrières à l'entrée** : capital, économies d'échelle, brevets, réseaux, réputation, autorisations.
- **FCS** : ce que le marché oblige à maîtriser ; il appartient au secteur, pas à l'entreprise.
- **Ressources** : ce que l'entreprise possède ; **compétences** : ce qu'elle sait faire avec.
- **VRIO** : valeur, rareté, difficulté d'imitation, organisation.
- **SWOT** : synthèse, suivie d'une problématique stratégique en une phrase.
`,
    exercices: md`
### Exercice 2 — Interne ou externe ?

Classez chaque information en force, faiblesse, opportunité ou menace pour un fabricant de yaourts de Fès :
1. le prix du lait augmente ;
2. sa chaîne de production tombe souvent en panne ;
3. les consommateurs cherchent des produits sans sucre ajouté ;
4. sa marque est connue de 80 % des ménages de la région ;
5. un groupe étranger annonce une usine à Meknès ;
6. ses camions frigorifiques couvrent tout le nord du pays.

<details><summary>Voir le corrigé</summary>

**1)** **Menace** : l'entreprise ne fixe pas le prix du lait.

**2)** **Faiblesse** : l'état des machines dépend de ses choix d'entretien et d'investissement.

**3)** **Opportunité** : l'évolution des goûts ouvre un nouveau marché.

**4)** **Force** : la notoriété est une ressource immatérielle.

**5)** **Menace** : un nouvel entrant va augmenter la rivalité.

**6)** **Force** : la logistique du froid est un facteur clé de succès des produits frais.

</details>

### Exercice 3 — Les cinq forces d'une compagnie d'autocars

Une compagnie relie Agadir, Marrakech et Casablanca. On sait que : plusieurs compagnies se partagent les mêmes lignes ; il faut une autorisation pour ouvrir une ligne ; le covoiturage et le train se développent ; les voyageurs comparent les prix sur leur téléphone ; deux constructeurs seulement livrent des autocars adaptés.

Évaluez chaque force (faible, moyenne ou forte), puis concluez.

<details><summary>Voir le corrigé</summary>

| Force | Intensité | Justification |
|---|---|---|
| Rivalité | **Forte** | Plusieurs compagnies sur les mêmes lignes, service semblable |
| Nouveaux entrants | **Faible à moyenne** | L'autorisation et le prix des autocars sont des barrières |
| Substituts | **Forte** | Train et covoiturage rendent le même service |
| Clients | **Moyenne à forte** | Chaque voyageur est petit, mais il compare et change facilement |
| Fournisseurs | **Forte** | Deux constructeurs seulement |

**Conclusion** : l'intensité concurrentielle est **forte**. La compagnie ne peut pas augmenter ses prix librement. Elle doit se distinguer par la ponctualité, le confort ou les services à bord.

</details>

### Exercice 4 — Le test VRIO

Une entreprise de cosmétiques d'Essaouira possède : (a) une machine de remplissage du commerce ; (b) une recette d'huile parfumée protégée par un secret de fabrication ; (c) des contrats exclusifs avec quatre coopératives d'argan. Appliquez le test VRIO à chaque ressource.

<details><summary>Voir le corrigé</summary>

| Ressource | Valeur | Rare | Difficile à imiter | Organisation | Conclusion |
|---|---|---|---|---|---|
| Machine | Oui | Non | Non | Oui | Simple **parité** avec les concurrents |
| Recette secrète | Oui | Oui | Oui | Oui, si le secret est protégé | **Avantage durable** |
| Contrats exclusifs | Oui | Oui | En partie, jusqu'à la fin des contrats | Oui | **Avantage temporaire**, à renouveler |

La machine est nécessaire, mais elle ne distingue pas l'entreprise. L'avantage vient de la recette et de l'approvisionnement.

</details>

### Exercice 5 — Rédiger trois phrases d'analyse

À partir des faits suivants, rédigez pour chacun une phrase en trois temps (fait, effet, conclusion). L'entreprise est un fabricant de sacs en papier de Settat.
1. La loi 77-15 interdit les sacs en plastique à usage unique.
2. Le prix de la pâte à papier importée monte avec le dollar.
3. Les commerçants veulent des sacs imprimés à leur nom.

<details><summary>Voir le corrigé</summary>

**1)** La loi 77-15 interdit les sacs en plastique, ce qui oriente les commerçants vers le papier et augmente la demande : c'est une **opportunité légale**.

**2)** La pâte importée devient plus chère quand le dollar monte, ce qui alourdit le coût d'achat et réduit la marge : c'est une **menace économique**.

**3)** Les commerçants demandent des sacs personnalisés, un produit mieux payé que le sac standard : c'est une **opportunité socioculturelle et commerciale**, à condition de disposer d'une imprimeuse adaptée.

</details>

### Exercice 6 — Cas de synthèse : Riad Océan

**Riad Océan** est un petit groupe de trois maisons d'hôtes à Asilah. Dossier : le nombre de touristes augmente ; les plateformes de réservation prennent 18 % de commission et apportent 70 % des clients ; le personnel est stable et parle trois langues ; les chambres sont vides de novembre à février ; de nouveaux hôtels ouvrent à Tanger ; le groupe n'a pas de budget publicitaire ; ses bâtiments anciens sont très bien notés par les clients.

1. Dressez la matrice SWOT.
2. Quels sont les deux facteurs clés de succès les plus importants ?
3. Formulez la problématique et proposez deux pistes cohérentes avec votre diagnostic.

<details><summary>Voir le corrigé</summary>

**1)**

| Forces | Faiblesses |
|---|---|
| Personnel stable et multilingue | Pas de budget publicitaire |
| Bâtiments de caractère, bonnes notes | Dépendance envers les plateformes (70 % des clients) |

| Opportunités | Menaces |
|---|---|
| Hausse du nombre de touristes | Commission élevée des plateformes (pouvoir de négociation) |
| Goût pour l'hébergement authentique | Nouveaux hôtels à Tanger, forte saisonnalité de la demande |

**2)** La **réputation en ligne** (notes et avis) et la **qualité de l'accueil**. Le taux d'occupation en dépend directement.

**3)** Problématique : « Comment Riad Océan peut-il remplir ses chambres en hiver et réduire sa dépendance envers les plateformes ? » Pistes : créer un **site de réservation directe** avec un avantage pour le client (petit déjeuner offert, par exemple), et proposer des **séjours à thème en basse saison** (ateliers, séminaires d'entreprises de Tanger). Les deux pistes s'appuient sur les forces du groupe : le personnel et le cadre.

</details>
`,
    qcm: [
      { q: "Le prix mondial de l'énergie est, pour une usine marocaine :", choix: ["Une faiblesse", "Un élément du diagnostic externe", "Une ressource", "Une compétence"], bonne: 1, explication: "L'usine ne peut pas décider de ce prix." },
      { q: "Dans PESTEL, la loi 09-08 sur les données personnelles relève de la dimension :", choix: ["Politique", "Sociale", "Technologique", "Légale"], bonne: 3, explication: "C'est une règle de droit." },
      { q: "Laquelle n'est pas une des cinq forces de Porter ?", choix: ["La culture de l'entreprise", "Les produits de substitution", "Les fournisseurs", "Les nouveaux entrants"], bonne: 0, explication: "La culture est un élément interne." },
      { q: "Quand les cinq forces sont élevées, la rentabilité du secteur est en général :", choix: ["Forte", "Garantie", "Faible", "Sans rapport"], bonne: 2, explication: "La valeur est partagée avec les autres acteurs." },
      { q: "Un investissement de départ très lourd est :", choix: ["Un substitut", "Une barrière à l'entrée", "Une menace pour les entreprises installées", "Un facteur légal"], bonne: 1, explication: "Il protège les entreprises déjà présentes." },
      { q: "Un facteur clé de succès est défini par :", choix: ["Le directeur général", "Le bilan", "Le marché", "Le syndicat"], bonne: 2, explication: "Il découle des attentes des clients et de la concurrence." },
      { q: "« L'entreprise manque de techniciens qualifiés » est :", choix: ["Une faiblesse", "Une menace", "Une opportunité", "Une force"], bonne: 0, explication: "C'est un point interne défavorable." },
      { q: "Le train est, pour une compagnie d'autocars :", choix: ["Un fournisseur", "Un client", "Un nouvel entrant", "Un substitut"], bonne: 3, explication: "Il satisfait le même besoin autrement." },
      { q: "Dans VRIO, la lettre I signifie :", choix: ["Investissement", "Difficulté d'imitation", "Information", "Innovation"], bonne: 1, explication: "La ressource doit être difficile à copier." },
      { q: "Une marque connue est une ressource :", choix: ["Physique", "Financière", "Immatérielle", "Humaine"], bonne: 2, explication: "Elle n'a pas de forme matérielle mais elle a de la valeur." },
      { q: "Le pouvoir des clients est élevé quand :", choix: ["Ils sont peu nombreux et achètent de gros volumes", "Ils sont très dispersés", "Le produit est unique", "Changer de fournisseur coûte cher"], bonne: 0, explication: "Perdre un seul client serait grave." },
      { q: "Une bonne analyse PESTEL se termine par :", choix: ["La définition du modèle", "La liste des lois", "Le bilan comptable", "Une hiérarchie des opportunités et des menaces"], bonne: 3, explication: "Il faut conclure pour l'entreprise étudiée." },
    ],
  },
  2: {
    titre: "Choix stratégiques, structure et RSE",
    description: "Choix stratégiques en prépa ECT : DAS, matrices BCG et Ansoff, avantage concurrentiel, modes de croissance, structures et RSE, avec cas marocains corrigés.",
    resume: md`
## L'essentiel — Choix stratégiques, structure et RSE

- **Finalités** : économique, sociale, sociétale. Elles donnent des objectifs, puis une stratégie.
- **DAS** : mêmes clients, mêmes concurrents, mêmes facteurs clés de succès.
- **BCG** : vedette, dilemme, vache à lait, poids mort.
- **Part de marché relative** = part de l'entreprise ÷ part du principal concurrent.
- **Stratégie globale** : spécialisation, diversification, intégration, externalisation, recentrage, internationalisation.
- **Ansoff** : pénétration, développement de produits, développement de marchés, diversification.
- **Stratégie de domaine** (Porter) : coûts, différenciation, concentration.
- **Croissance** : interne (seul), externe (rachat), conjointe (avec un partenaire).
- **Structures** : fonctionnelle, divisionnelle, hiérarchico-fonctionnelle, matricielle ; pour Chandler, la structure suit la stratégie.
- **RSE** : engagement volontaire, au-delà de la loi, envers les parties prenantes.
- **Discuter un choix** : nommer, prouver, cohérence externe, cohérence interne, risque, avis.
`,
    exercices: md`
### Exercice 2 — Nommer la stratégie

Donnez le nom exact de chaque décision :
1. un fabricant d'huile d'olive de Meknès achète une oliveraie ;
2. un opérateur de téléphonie confie son service client à un centre d'appels ;
3. une chaîne de cafés s'étend en franchise ;
4. un groupe de textile vend sa filiale immobilière ;
5. une compagnie d'assurances ouvre dix agences avec ses bénéfices.

<details><summary>Voir le corrigé</summary>

**1)** **Intégration verticale en amont** (croissance interne ou externe selon qu'elle achète une terre ou une société).

**2)** **Externalisation**.

**3)** **Croissance conjointe** : le franchisé apporte le capital et le franchiseur la marque.

**4)** **Recentrage** sur le métier d'origine.

**5)** **Croissance interne**, financée par l'autofinancement.

</details>

### Exercice 3 — Matrice BCG

Un groupe agroalimentaire a quatre activités :

| Activité | Croissance du marché | Part de marché | Part du principal concurrent |
|---|---:|---:|---:|
| Farine | 1 % | 32 % | 20 % |
| Biscuits | 12 % | 24 % | 15 % |
| Plats préparés | 15 % | 6 % | 30 % |
| Vinaigre | −2 % | 5 % | 25 % |

On retient 5 % comme limite entre croissance faible et forte.
1. Calculez la part de marché relative de chaque activité.
2. Classez-les.
3. Que conseillez-vous ?

<details><summary>Voir le corrigé</summary>

**1)** Farine : 32 ÷ 20 = **1,6**. Biscuits : 24 ÷ 15 = **1,6**. Plats préparés : 6 ÷ 30 = **0,2**. Vinaigre : 5 ÷ 25 = **0,2**.

**2)** Farine : **vache à lait**. Biscuits : **vedette**. Plats préparés : **dilemme**. Vinaigre : **poids mort**.

**3)** Utiliser l'argent de la **farine** pour soutenir les **biscuits** et, si une étude le justifie, les **plats préparés**. Abandonner ou vendre le **vinaigre**, sauf s'il complète la gamme à faible coût. Le portefeuille est assez équilibré, car il contient une activité qui finance et une activité d'avenir.

</details>

### Exercice 4 — Quelle stratégie de domaine ?

Trois hôtels de Tanger : l'hôtel A propose des chambres simples à 250 DH, réservées en ligne, sans restaurant ; l'hôtel B offre spa, vue sur mer et chef connu à 2 200 DH ; l'hôtel C ne reçoit que des groupes de randonneurs, avec guide et local à matériel.

1. Identifiez la stratégie de chacun.
2. Donnez un risque pour chacun.

<details><summary>Voir le corrigé</summary>

**1)** A : **domination par les coûts** (service réduit, réservation automatisée). B : **différenciation** (service perçu comme unique). C : **concentration** sur une niche.

**2)** A : un concurrent encore moins cher ou une hausse du loyer. B : une baisse du pouvoir d'achat ou une imitation des services. C : une niche trop petite, très sensible à la météo et à la saison.

</details>

### Exercice 5 — Lire un organigramme

Une entreprise de matériel médical de Rabat a un directeur général, quatre directions (achats, technique, commerciale, administrative et financière) et une responsable des ressources humaines rattachée au directeur administratif et financier. Elle ouvre deux agences, à Oujda et à Laâyoune.

1. Quel est le type de structure ?
2. Que pensez-vous du rattachement des ressources humaines ?
3. Proposez une évolution après l'ouverture des agences.

<details><summary>Voir le corrigé</summary>

**1)** **Structure fonctionnelle** : le découpage suit les fonctions.

**2)** Les ressources humaines dépendent de la finance. Elles risquent d'être vues comme un **coût** et réduites à la paie. Un rattachement direct à la **direction générale** leur donnerait un rôle stratégique : recrutement, formation, climat social. Une question proche est tombée en 2014 sur l'organigramme d'ADM.

**3)** Créer des **responsables d'agence** avec un budget et des objectifs, donc une décentralisation partielle, et garder au siège les achats et la finance pour profiter des économies d'échelle. On obtient une structure mixte : fonctionnelle au siège, géographique pour les ventes.

</details>

### Exercice 6 — Cas de synthèse : la RSE d'une tannerie

Une tannerie de Fès investit 1 200 000 DH dans une station qui traite et réutilise l'eau. La facture d'eau passe de 420 000 à 240 000 DH par an. Un client allemand, qui exige des fournisseurs certifiés, promet une commande qui rapportera 150 000 DH de marge supplémentaire par an. L'entretien de la station coûte 30 000 DH par an.

1. Quelles parties prenantes sont concernées ?
2. Calculez le gain annuel et le délai de récupération simple de l'investissement (sans impôt ni actualisation).
3. Citez deux avantages non chiffrés et une limite.

<details><summary>Voir le corrigé</summary>

**1)** Les **riverains** et la ville (pollution), les **salariés** (conditions de travail), les **clients** étrangers, l'**État** (normes sur les rejets), les **actionnaires** et la **banque**.

**2)** Économie d'eau : 420 000 − 240 000 = 180 000 DH. Gain annuel : 180 000 + 150 000 − 30 000 = **300 000 DH**. Délai : 1 200 000 ÷ 300 000 = **4 ans**.

**3)** Avantages : meilleure **image**, **risque d'amende** réduit, accès à d'autres clients exigeants. Limite : la marge promise dépend **d'un seul client** ; sans elle, le gain tombe à 150 000 DH et le délai passe à 8 ans.

</details>
`,
    qcm: [
      { q: "Un DAS regroupe des activités qui ont :", choix: ["Les mêmes facteurs clés de succès", "Le même directeur", "Le même résultat", "La même adresse"], bonne: 0, explication: "Il a aussi les mêmes clients et les mêmes concurrents." },
      { q: "Part de marché de 12 %, leader à 30 %. La part de marché relative est :", choix: ["2,5", "18 %", "42 %", "0,4"], bonne: 3, explication: "12 ÷ 30 = 0,4." },
      { q: "Dans la matrice BCG, la vache à lait se trouve sur un marché :", choix: ["En forte croissance", "À faible croissance, avec une part de marché forte", "Sans concurrent", "Nouveau"], bonne: 1, explication: "Elle produit la trésorerie qui finance les autres activités." },
      { q: "Vendre un produit actuel dans un nouveau pays est, selon Ansoff :", choix: ["Une diversification", "Une pénétration de marché", "Un développement de marchés", "Un recentrage"], bonne: 2, explication: "Produit actuel, marché nouveau." },
      { q: "Le rachat d'un fournisseur est une croissance externe :", choix: ["Verticale", "Horizontale", "Conglomérale", "Conjointe"], bonne: 0, explication: "On remonte la filière vers l'amont." },
      { q: "La franchise est une forme de croissance :", choix: ["Interne", "Externe", "Négative", "Conjointe"], bonne: 3, explication: "Deux entreprises indépendantes coopèrent." },
      { q: "La différenciation suppose que le client :", choix: ["Cherche le prix le plus bas", "Accepte de payer la différence", "Achète en gros", "Ignore la marque"], bonne: 1, explication: "Sinon le surcoût n'est pas récupéré." },
      { q: "Les économies d'échelle viennent :", choix: ["De la baisse de la qualité", "De la hausse des prix", "Des charges fixes réparties sur plus d'unités", "Des subventions"], bonne: 2, explication: "Le coût unitaire baisse quand le volume augmente." },
      { q: "« La structure suit la stratégie » est une idée de :", choix: ["Chandler", "Porter", "Ansoff", "Freeman"], bonne: 0, explication: "Alfred Chandler l'a montrée sur de grandes entreprises américaines." },
      { q: "Le principal défaut de la structure matricielle est :", choix: ["Le manque de spécialistes", "La lenteur de la production", "L'absence de projets", "La double autorité"], bonne: 3, explication: "Un salarié dépend de deux responsables." },
      { q: "La RSE se caractérise par des actions :", choix: ["Imposées par la loi", "Volontaires, au-delà de la loi", "Réservées aux grandes entreprises", "Uniquement financières"], bonne: 1, explication: "Respecter la loi est un minimum obligatoire." },
      { q: "Une entreprise qui confie sa paie à un cabinet pratique :", choix: ["L'intégration", "La spécialisation", "L'externalisation", "La fusion"], bonne: 2, explication: "Elle confie une activité à un prestataire." },
    ],
  },
  3: {
    titre: "Comptabilité : opérations courantes et immobilisations",
    description: "Écritures au journal selon le CGNC pour le CNAEM ECT : TVA, réductions, effets, immobilisation importée, emprunt et subvention d'investissement, corrigés.",
    resume: md`
## L'essentiel — Opérations courantes et immobilisations

- **Partie double** : total des débits = total des crédits.
- **Trois principes** : spécialisation des exercices, prudence, continuité d'exploitation.
- La **TVA** n'est ni une charge ni un produit : 34551 (immobilisations), 34552 (charges), 4455 (facturée).
- **TVA due** = TVA facturée − TVA récupérable sur immobilisations − TVA récupérable sur charges.
- Réduction **sur facture** : on enregistre le net. Réduction **par avoir** : 7129, 7119, 6129 ou 6119.
- **Escompte de règlement** : 6386 chez le vendeur, 7386 chez l'acheteur.
- **Acomptes** : 2397 sur immobilisation, 3411 sur exploitation, 4421 reçus des clients.
- **Valeur d'entrée** = prix net + douane + transport + installation, hors TVA récupérable.
- Fournisseur d'immobilisation : **4481** (moins d'un an) ou **1486** (plus d'un an).
- **Annuité** = amortissement (1481) + intérêts (6311) ; seuls les intérêts sont une charge.
- **Subvention d'investissement** : 1311 à la réception, puis reprise annuelle 1319 / 7577.
- Au paiement en devises : gain au **7331**, perte au **6331**.
`,
    exercices: md`
### Exercice 2 — Déclaration de TVA

En mai 2025, une entreprise de Kénitra a facturé 620 000 DH HT de ventes. Elle a reçu des factures de matières premières pour 340 000 DH HT, d'entretien pour 40 000 DH HT et d'une machine pour 90 000 DH HT. TVA 20 %.

1. Calculez la TVA due.
2. Passez l'écriture de liquidation de la TVA.

<details><summary>Voir le corrigé</summary>

**1)** TVA facturée : 620 000 × 20 % = 124 000 DH. TVA récupérable sur charges : 380 000 × 20 % = 76 000 DH. TVA récupérable sur immobilisations : 90 000 × 20 % = 18 000 DH.

TVA due = 124 000 − 76 000 − 18 000 = **30 000 DH**.

**2)**

| Compte | Libellé | Débit | Crédit |
|---|---|---:|---:|
| 4455 | État, TVA facturée | 124 000 | |
| 34551 | État, TVA récupérable sur immobilisations | | 18 000 |
| 34552 | État, TVA récupérable sur charges | | 76 000 |
| 4456 | État, TVA due | | 30 000 |

</details>

### Exercice 3 — Une facture avec réductions en cascade

Boughaz Céramique facture à un négociant des carreaux pour 60 000 DH brut, avec une remise de 10 %, puis une remise de 5 %, et un escompte de 2 % pour paiement sous huit jours. TVA 20 %.

1. Calculez le net commercial, le net financier et le montant TTC.
2. Passez l'écriture chez le vendeur.

<details><summary>Voir le corrigé</summary>

**1)** Après la première remise : 60 000 × 0,90 = 54 000 DH. Après la seconde : 54 000 × 0,95 = **51 300 DH**, le net commercial. Escompte : 51 300 × 2 % = 1 026 DH. Net financier : **50 274 DH**. TVA : 10 054,80 DH. Total : **60 328,80 DH**.

**2)**

| Compte | Libellé | Débit | Crédit |
|---|---|---:|---:|
| 3421 | Clients | 60 328,80 | |
| 6386 | Escomptes accordés | 1 026,00 | |
| 7121 | Ventes de biens produits au Maroc | | 51 300,00 |
| 4455 | État, TVA facturée | | 10 054,80 |

Contrôle : 60 328,80 + 1 026 = 61 354,80 = 51 300 + 10 054,80. Les remises ne sont pas enregistrées ; l'escompte l'est, car c'est une charge financière.

</details>

### Exercice 4 — Escompte d'une lettre de change

Le 1er juin, un client accepte une lettre de change de 48 000 DH, à échéance du 30 juillet. Le 20 juin, l'entreprise la remet à l'escompte : il reste 40 jours, le taux est de 9 % (année de 360 jours). On néglige les commissions et la TVA.

1. Calculez l'escompte retenu par la banque et le net reçu.
2. Passez les écritures du 1er juin, du 20 juin et du 30 juillet (le client paie).

<details><summary>Voir le corrigé</summary>

**1)** Escompte : 48 000 × 9 % × 40 ÷ 360 = **480 DH**. Net : 48 000 − 480 = **47 520 DH**.

**2)**

| Date | Compte | Libellé | Débit | Crédit |
|---|---|---|---:|---:|
| 01/06 | 3425 | Clients, effets à recevoir | 48 000 | |
| | 3421 | Clients | | 48 000 |
| 20/06 | 5141 | Banques | 47 520 | |
| | 6311 | Intérêts des emprunts et dettes | 480 | |
| | 5520 | Crédits d'escompte | | 48 000 |
| 30/07 | 5520 | Crédits d'escompte | 48 000 | |
| | 3425 | Clients, effets à recevoir | | 48 000 |

La créance reste au bilan jusqu'à l'échéance, car l'entreprise doit rembourser la banque si le client ne paie pas.

</details>

### Exercice 5 — Importation de matières premières

Une papeterie de Berrechid importe de la pâte à papier pour 60 000 dollars. À la réception, 1 dollar vaut 9,30 DH. Les droits de douane (2,5 %) et la TVA à l'importation (20 %) sont payés par chèque. Le fournisseur est réglé deux mois plus tard, à 9,42 DH.

1. Calculez le coût des matières importées et la TVA.
2. Passez les deux écritures.

<details><summary>Voir le corrigé</summary>

**1)** Prix : 60 000 × 9,30 = 558 000 DH. Douane : 558 000 × 2,5 % = 13 950 DH. Coût : **571 950 DH**. TVA : 571 950 × 20 % = **114 390 DH**.

**2)** Règlement : 60 000 × 9,42 = 565 200 DH, soit une perte de change de 565 200 − 558 000 = **7 200 DH**.

| Moment | Compte | Libellé | Débit | Crédit |
|---|---|---|---:|---:|
| Réception | 6121 | Achats de matières premières | 571 950 | |
| | 34552 | État, TVA récupérable sur charges | 114 390 | |
| | 4411 | Fournisseurs | | 558 000 |
| | 5141 | Banques (13 950 + 114 390) | | 128 340 |
| Règlement | 4411 | Fournisseurs | 558 000 | |
| | 6331 | Pertes de change propres à l'exercice | 7 200 | |
| | 5141 | Banques | | 565 200 |

</details>

### Exercice 6 — Cas de synthèse : la nouvelle ligne de Lait du Gharb

La société **Lait du Gharb** met en service le 1er juillet 2025 une ligne de conditionnement : prix 1 500 000 DH HT, installation 60 000 DH HT, payable à 6 mois. Elle reçoit le même jour une subvention de 312 000 DH et un emprunt de 800 000 DH sur 5 ans, à 5,5 %, à amortissement constant, première échéance le 30 juin 2026. La ligne est amortie en linéaire sur 8 ans. TVA 20 %.

1. Passez les écritures du 1er juillet 2025.
2. Quelle part de la subvention est reprise en 2025 ?
3. Calculez les deux premières annuités de l'emprunt.
4. Passez l'écriture du 30 juin 2026 (sans tenir compte de la régularisation des intérêts).

<details><summary>Voir le corrigé</summary>

**1)** Valeur d'entrée : 1 500 000 + 60 000 = **1 560 000 DH** ; TVA 312 000 DH ; dette 1 872 000 DH.

| Compte | Libellé | Débit | Crédit |
|---|---|---:|---:|
| 2332 | Matériel et outillage | 1 560 000 | |
| 34551 | État, TVA récupérable sur immobilisations | 312 000 | |
| 4481 | Dettes sur acquisitions d'immobilisations | | 1 872 000 |
| 5141 | Banques | 312 000 | |
| 1311 | Subventions d'investissement reçues | | 312 000 |
| 5141 | Banques | 800 000 | |
| 1481 | Emprunts auprès des établissements de crédit | | 800 000 |

**2)** 312 000 ÷ 8 × 6/12 = **19 500 DH**. La reprise suit le rythme de l'amortissement, donc 6 mois seulement en 2025.

**3)** Amortissement : 800 000 ÷ 5 = 160 000 DH. Année 1 : intérêts 800 000 × 5,5 % = 44 000 DH, annuité **204 000 DH**. Année 2 : intérêts 640 000 × 5,5 % = 35 200 DH, annuité **195 200 DH**.

**4)** Débit 1481 : 160 000 ; débit 6311 : 44 000 ; crédit 5141 : **204 000**.

</details>
`,
    qcm: [
      { q: "La TVA récupérable sur l'achat d'une machine s'enregistre au :", choix: ["2332", "4455", "34551", "6167"], bonne: 2, explication: "C'est une créance sur l'État, liée à une immobilisation." },
      { q: "Machine 200 000 HT, transport 10 000 HT, TVA 20 %. La valeur d'entrée est :", choix: ["200 000", "252 000", "240 000", "210 000"], bonne: 3, explication: "Prix + transport, hors TVA récupérable." },
      { q: "Un escompte accordé à un client est :", choix: ["Une charge financière", "Une réduction de vente", "Un produit financier", "Une charge non courante"], bonne: 0, explication: "Compte 6386." },
      { q: "Une ristourne accordée après la facture, sur des biens produits, se débite au :", choix: ["6129", "7129", "7121", "6386"], bonne: 1, explication: "RRR accordés par l'entreprise." },
      { q: "Le remboursement du capital d'un emprunt :", choix: ["Est une charge", "Est un produit", "Réduit une dette", "Augmente l'actif"], bonne: 2, explication: "Débit du compte 1481." },
      { q: "Un acompte versé sur une commande de machine va au compte :", choix: ["2397", "3411", "4421", "6111"], bonne: 0, explication: "Avances sur commandes d'immobilisations corporelles." },
      { q: "Emprunt de 500 000 DH à 6 %, amortissement constant sur 5 ans. La deuxième annuité est :", choix: ["130 000", "100 000", "106 000", "124 000"], bonne: 3, explication: "100 000 + 400 000 × 6 % = 124 000." },
      { q: "Une dette de 10 000 € enregistrée à 10,80 DH est payée à 10,60 DH. On constate :", choix: ["Une perte de 2 000 DH", "Un gain de 2 000 DH", "Un gain de 200 DH", "Aucun effet"], bonne: 1, explication: "On paie 106 000 au lieu de 108 000." },
      { q: "La reprise annuelle d'une subvention d'investissement est :", choix: ["Un encaissement", "Une charge", "Un produit non courant sans encaissement", "Une dette"], bonne: 2, explication: "Compte 7577 ; l'argent a été reçu au départ." },
      { q: "TVA facturée 50 000, récupérable 62 000. L'entreprise a :", choix: ["Un crédit de TVA de 12 000", "Une TVA due de 12 000", "Une charge de 12 000", "Un produit de 12 000"], bonne: 0, explication: "Le crédit est reporté sur la période suivante." },
      { q: "Quand un client accepte une lettre de change, on débite :", choix: ["5141", "4415", "3421", "3425"], bonne: 3, explication: "La créance ordinaire devient un effet à recevoir." },
      { q: "Si la continuité d'exploitation n'est plus assurée, les biens sont évalués :", choix: ["Au coût historique", "À leur valeur de liquidation", "À zéro", "Au prix du neuf"], bonne: 1, explication: "On suppose que l'entreprise va s'arrêter et vendre." },
    ],
  },
  4: {
    titre: "Comptabilité : travaux d'inventaire",
    description: "Travaux d'inventaire au Maroc pour le CNAEM ECT : amortissement dérogatoire, provisions, régularisations, cessions, change, exercices corrigés.",
    resume: md`
## L'essentiel — Les travaux d'inventaire

- **Annuité linéaire** = valeur d'entrée ÷ durée, au prorata des mois la première année.
- **VNA** = valeur d'entrée − cumul des amortissements.
- **Taux dégressif** = taux linéaire × 1,5 (3 ou 4 ans), 2 (5 ou 6 ans) ou 3 (plus de 6 ans) ; il s'applique à la VNA.
- **Dérogatoire** = fiscal − économique : dotation 65941 / 1351, reprise 1351 / 75941.
- **Provision client** = créance TTC ÷ 1,20 × taux de perte ; dotation 6196 / 3942, reprise 3942 / 7196.
- Client insolvable : 6182 (HT) et 4455 (TVA) au débit, 3424 au crédit.
- **Régularisations** : 3491, 4491, 4417, 3427, 4427, 3417, 4493 ; contre-passées à l'ouverture.
- **Cession** : prix au 7513, dotation complémentaire, puis sortie du bien avec la VNA au 6513.
- **Résultat sur cession** = prix de cession − VNA.
- **Valeur brute cédée** = brut au début + acquisitions − brut à la fin.
- **Devises** : perte latente (3701 ou 3702) couverte par une provision 6393 / 4506 ; gain latent jamais en produit.
`,
    exercices: md`
### Exercice 2 — Amortissement linéaire

Une imprimerie d'Oujda met en service le 1er mai 2025 une machine de 360 000 DH HT, amortie sur 8 ans en linéaire.

1. Calculez l'annuité et la dotation de 2025.
2. Quelle est la VNA au 31/12/2026 ?
3. En quelle année l'amortissement se termine-t-il ? Quel est le montant de la dernière dotation ?

<details><summary>Voir le corrigé</summary>

**1)** Annuité : 360 000 ÷ 8 = **45 000 DH**. Dotation de 2025 : 45 000 × 8/12 = **30 000 DH**.

**2)** Cumul : 30 000 + 45 000 = 75 000. VNA : 360 000 − 75 000 = **285 000 DH**.

**3)** 8 ans après le 1er mai 2025, soit fin avril **2033**. Dernière dotation : 45 000 × 4/12 = **15 000 DH**. Contrôle : 30 000 + 7 × 45 000 + 15 000 = 360 000.

</details>

### Exercice 3 — Tableau dérogatoire

Une machine de 600 000 DH HT est acquise et mise en service le 1er janvier 2025, pour 5 ans. L'entreprise choisit le dégressif fiscal.

1. Dressez le tableau des amortissements fiscal, économique et dérogatoire.
2. Passez les écritures de 2025 et de 2027.

<details><summary>Voir le corrigé</summary>

**1)** Taux linéaire 20 %, taux dégressif 40 %. Fin 2027, la VNA fiscale est de 129 600 et il reste 2 ans : 1 ÷ 2 = 50 % > 40 %, donc deux annuités constantes de 64 800.

| Année | VNA fiscale au début | Fiscal | Économique | Dérogatoire |
|:--:|---:|---:|---:|---:|
| 2025 | 600 000 | 240 000 | 120 000 | +120 000 |
| 2026 | 360 000 | 144 000 | 120 000 | +24 000 |
| 2027 | 216 000 | 86 400 | 120 000 | −33 600 |
| 2028 | 129 600 | 64 800 | 120 000 | −55 200 |
| 2029 | 64 800 | 64 800 | 120 000 | −55 200 |
| Total | | 600 000 | 600 000 | 0 |

**2)** 2025 : débit 6193, crédit 2833 : 120 000 ; débit 65941, crédit 1351 : **120 000**.

2027 : débit 6193, crédit 2833 : 120 000 ; débit 1351, crédit 75941 : **33 600**.

</details>

### Exercice 4 — Ajuster les provisions clients

Situation au 31/12/2025 (TVA 20 %) :

| Client | Créance TTC fin 2024 | Provision fin 2024 | Situation fin 2025 |
|---|---:|---:|---|
| A | 24 000 | 6 000 | Rien payé, perte probable de 60 % |
| B | 60 000 | 20 000 | A payé 36 000, perte probable de 50 % sur le reste |
| C | 18 000 | 5 000 | Insolvable |

Présentez le tableau d'ajustement, puis les écritures.

<details><summary>Voir le corrigé</summary>

| Client | Reste TTC | Reste HT | Provision nécessaire | Existante | Ajustement |
|---|---:|---:|---:|---:|---|
| A | 24 000 | 20 000 | 12 000 | 6 000 | Dotation de 6 000 |
| B | 24 000 | 20 000 | 10 000 | 20 000 | Reprise de 10 000 |
| C | 18 000 | 15 000 | — | 5 000 | Perte de 15 000, reprise de 5 000 |

| Compte | Libellé | Débit | Crédit |
|---|---|---:|---:|
| 6196 | DEP pour dépréciation de l'actif circulant (A) | 6 000 | |
| 3942 | Provisions pour dépréciation des clients | | 6 000 |
| 3942 | Provisions pour dépréciation des clients (B et C) | 15 000 | |
| 7196 | Reprises sur provisions de l'actif circulant | | 15 000 |
| 6182 | Pertes sur créances irrécouvrables (C) | 15 000 | |
| 4455 | État, TVA facturée | 3 000 | |
| 3424 | Clients douteux ou litigieux | | 18 000 |

</details>

### Exercice 5 — Créance et dette en devises

Au 31/12/2025, une entreprise de câblage de Tanger a une créance de 30 000 € enregistrée à 10,80 DH et une dette fournisseur de 25 000 dollars enregistrée à 9,20 DH. Cours de clôture : 1 € = 10,65 DH et 1 dollar = 9,10 DH.

1. Calculez les écarts et passez les écritures.
2. Le client paie le 20/02/2026 à 10,70 DH. Quel est l'effet sur le résultat de 2026 ?

<details><summary>Voir le corrigé</summary>

**1)** Créance : 30 000 × (10,80 − 10,65) = **4 500 DH de perte latente**. Dette : 25 000 × (9,20 − 9,10) = **2 500 DH de gain latent**.

| Compte | Libellé | Débit | Crédit |
|---|---|---:|---:|
| 3701 | Diminution des créances circulantes | 4 500 | |
| 3421 | Clients | | 4 500 |
| 6393 | Dotations aux provisions pour risques et charges financiers | 4 500 | |
| 4506 | Provisions pour pertes de change | | 4 500 |
| 4411 | Fournisseurs | 2 500 | |
| 4702 | Diminution des dettes circulantes | | 2 500 |

Le gain latent n'a **aucun effet** sur le résultat de 2025.

**2)** Après contre-passation, la créance revient à 324 000 DH. Encaissement : 30 000 × 10,70 = 321 000 DH. Perte réelle : 3 000 DH (6331). Reprise de provision : 4 500 DH (7393). Effet net : **+1 500 DH**.

</details>

### Exercice 6 — Cas de synthèse : reconstituer une cession

Extraits des comptes d'une laiterie (matériel et outillage, en DH) :

| | 31/12/2024 | 31/12/2025 |
|---|---:|---:|
| Valeur brute | 2 400 000 | 2 900 000 |
| Cumul des amortissements | 1 000 000 | 1 090 000 |

En 2025 : acquisitions de 800 000 DH, dotations de 290 000 DH, une seule machine vendue pour 140 000 DH par chèque.

1. Retrouvez la valeur brute de la machine vendue et son amortissement cumulé.
2. Calculez la VNA et le résultat de cession.
3. Passez les écritures de cession.

<details><summary>Voir le corrigé</summary>

**1)** Brut cédé : 2 400 000 + 800 000 − 2 900 000 = **300 000 DH**. Amortissements : 1 000 000 + 290 000 − 1 090 000 = **200 000 DH**.

**2)** VNA : 300 000 − 200 000 = **100 000 DH**. Résultat : 140 000 − 100 000 = **plus-value de 40 000 DH**.

**3)**

| Compte | Libellé | Débit | Crédit |
|---|---|---:|---:|
| 5141 | Banques | 140 000 | |
| 7513 | Produits des cessions des immobilisations corporelles | | 140 000 |
| 2833 | Amortissements du matériel et outillage | 200 000 | |
| 6513 | VNA des immobilisations corporelles cédées | 100 000 | |
| 2332 | Matériel et outillage | | 300 000 |

La dotation de l'année de la machine vendue est déjà comprise dans les 290 000 DH.

</details>
`,
    qcm: [
      { q: "Machine de 240 000 DH, 6 ans, mise en service le 1er octobre. La dotation linéaire de la première année est :", choix: ["10 000", "40 000", "30 000", "20 000"], bonne: 0, explication: "40 000 × 3/12 = 10 000." },
      { q: "Pour une durée de 5 ans, le taux dégressif est de :", choix: ["20 %", "30 %", "40 %", "60 %"], bonne: 2, explication: "20 % × 2 = 40 %." },
      { q: "Quand l'amortissement fiscal dépasse l'amortissement économique, on enregistre :", choix: ["Une reprise au 75941", "Une dotation au 65941", "Une charge financière", "Rien"], bonne: 1, explication: "La différence est une dotation dérogatoire." },
      { q: "Créance de 60 000 DH TTC (TVA 20 %), perte probable 30 %. La provision est de :", choix: ["18 000", "50 000", "12 000", "15 000"], bonne: 3, explication: "50 000 HT × 30 % = 15 000." },
      { q: "Provision nécessaire 8 000, existante 11 000. On enregistre :", choix: ["Une dotation de 8 000", "Une dotation de 3 000", "Une reprise de 3 000", "Une reprise de 11 000"], bonne: 2, explication: "Il faut diminuer la provision de 3 000." },
      { q: "Une charge payée en 2025 qui concerne 2026 va au compte :", choix: ["3491", "4491", "4417", "4493"], bonne: 0, explication: "Charges constatées d'avance." },
      { q: "Les intérêts courus d'un emprunt au 31/12 se créditent au :", choix: ["1481", "4493", "3491", "5141"], bonne: 1, explication: "Débit 6311, crédit 4493." },
      { q: "Prix de cession 90 000, valeur d'entrée 300 000, amortissements 230 000. Le résultat est :", choix: ["−210 000", "+90 000", "−140 000", "+20 000"], bonne: 3, explication: "VNA = 70 000 ; 90 000 − 70 000 = 20 000." },
      { q: "Une dette en dollars augmente à cause du cours à la clôture. C'est :", choix: ["Une perte latente à provisionner", "Un gain latent", "Une perte de change définitive", "Un produit financier"], bonne: 0, explication: "Écart au 3702 et provision au 4506." },
      { q: "Un gain latent de change est enregistré :", choix: ["Au 7331", "Au 7393", "Au passif, en écart de conversion", "En réserve"], bonne: 2, explication: "Comptes 4701 ou 4702 ; il n'est jamais un produit." },
      { q: "Une facture d'électricité de décembre non reçue s'enregistre au crédit du :", choix: ["4411", "4417", "3427", "4427"], bonne: 1, explication: "Fournisseurs, factures non parvenues." },
      { q: "Sur toute la durée du bien, la somme des dérogatoires (dotations − reprises) est :", choix: ["Positive", "Négative", "Égale à la valeur d'entrée", "Nulle"], bonne: 3, explication: "Le dérogatoire déplace seulement l'impôt dans le temps." },
    ],
  },
  5: {
    titre: "Performance : ESG et capacité d'autofinancement",
    description: "État des soldes de gestion et CAF pour le CNAEM ECT : valeur ajoutée, EBE, résultats, méthodes additive et soustractive, ratios, crédit-bail, cas corrigés.",
    resume: md`
## L'essentiel — ESG et CAF

- **CPC** : exploitation, financier, non courant.
- **Marge brute** = ventes de marchandises − achats revendus.
- **Production** = ventes de biens produits ± variation de stocks + production pour soi-même.
- **VA** = marge brute + production − consommation.
- **EBE** = VA + subventions d'exploitation − impôts et taxes − charges de personnel.
- **Résultat d'exploitation** = EBE + autres produits + reprises − autres charges − dotations.
- **CAF additive** = résultat net + dotations durables − reprises durables − produits de cession + VNA cédée.
- **CAF soustractive** = EBE + autres produits encaissables − autres charges décaissables.
- Dotations et reprises sur **actif circulant** : elles restent dans la CAF.
- **Autofinancement** = CAF − dividendes.
- **Taux de marge** sur le coût d'achat, **taux de marque** sur le prix de vente.
- **Crédit-bail retraité** : redevance = dotation + intérêts ; le résultat courant ne change pas.
`,
    exercices: md`
### Exercice 2 — Marge d'un négociant

Un négociant de matériel électrique de Salé a vendu pour 5 200 000 DH HT de marchandises. Ses achats sont de 3 900 000 DH HT. Son stock est passé de 420 000 à 500 000 DH.

1. Calculez les achats revendus et la marge brute.
2. Calculez le taux de marge et le taux de marque.

<details><summary>Voir le corrigé</summary>

**1)** Achats revendus = achats + stock initial − stock final = 3 900 000 + 420 000 − 500 000 = **3 820 000 DH**. Marge brute : 5 200 000 − 3 820 000 = **1 380 000 DH**.

**2)** Taux de marge : 1 380 000 ÷ 3 820 000 = **36,1 %**. Taux de marque : 1 380 000 ÷ 5 200 000 = **26,5 %**. Sur 100 DH de ventes, l'entreprise garde 26,50 DH pour payer ses autres charges.

</details>

### Exercice 3 — Partage de la valeur ajoutée

La valeur ajoutée d'une entreprise de Mohammedia est de 8 400 KDH. Charges de personnel : 4 620 ; impôts et taxes : 420 ; impôt sur les sociétés : 378 ; charges financières : 504 ; dividendes : 630. Le reste est gardé par l'entreprise.

1. Calculez la part de chaque bénéficiaire.
2. Commentez.

<details><summary>Voir le corrigé</summary>

**1)**

| Bénéficiaire | KDH | Part |
|---|---:|---:|
| Personnel | 4 620 | 55 % |
| État (420 + 378) | 798 | 9,5 % |
| Prêteurs | 504 | 6 % |
| Actionnaires | 630 | 7,5 % |
| Entreprise | 1 848 | 22 % |
| **Total** | **8 400** | **100 %** |

**2)** Les salariés reçoivent plus de la moitié de la richesse, ce qui est courant dans l'industrie. L'entreprise garde **22 %** pour investir : c'est une part solide. Les prêteurs pèsent peu, donc l'endettement paraît supportable.

</details>

### Exercice 4 — CAF à partir de l'EBE

Données en KDH : EBE 4 600 ; autres produits d'exploitation 50 ; autres charges d'exploitation 30 ; transferts de charges d'exploitation 80 ; dotations sur actif circulant 120 ; reprises sur actif circulant 90 ; dotations sur immobilisations 1 500 ; produits financiers 110 ; charges financières 540 ; dons (non courant) 60 ; produit de cession 300 ; VNA cédée 210 ; impôt 610.

1. Calculez la CAF par la méthode soustractive.
2. Quels éléments n'avez-vous pas utilisés ? Pourquoi ?

<details><summary>Voir le corrigé</summary>

**1)** 4 600 + 50 − 30 + 80 − 120 + 90 + 110 − 540 − 60 − 610 = **3 570 KDH**.

**2)** La **dotation sur immobilisations** (1 500), car c'est une charge non décaissée ; la **VNA cédée** (210), pour la même raison ; le **produit de cession** (300), car il relève de l'investissement et non de l'activité.

</details>

### Exercice 5 — Commenter une dégradation

| KDH | 2024 | 2025 |
|---|---:|---:|
| Chiffre d'affaires HT | 20 000 | 23 000 |
| Valeur ajoutée | 7 000 | 7 360 |
| Impôts et taxes | 200 | 230 |
| Charges de personnel | 4 000 | 4 700 |

1. Calculez l'EBE des deux années et les taux d'évolution.
2. Calculez VA ÷ CA, personnel ÷ VA et EBE ÷ CA.
3. Rédigez un commentaire de cinq lignes.

<details><summary>Voir le corrigé</summary>

**1)** EBE 2024 : 7 000 − 200 − 4 000 = **2 800**. EBE 2025 : 7 360 − 230 − 4 700 = **2 430**. Évolutions : CA +15 %, VA +5,1 %, personnel +17,5 %, EBE **−13,2 %**.

**2)** VA ÷ CA : 35 % puis **32 %**. Personnel ÷ VA : 57,1 % puis **63,9 %**. EBE ÷ CA : 14 % puis **10,6 %**.

**3)** « L'activité progresse de 15 %, mais cette croissance n'est pas rentable. La valeur ajoutée n'augmente que de 5,1 % : les achats et les charges externes ont grossi plus vite que les ventes. En même temps, les charges de personnel progressent de 17,5 %. L'EBE recule donc de 13,2 %. L'entreprise doit renégocier ses achats, revoir ses prix de vente et vérifier que les embauches améliorent la production. »

</details>

### Exercice 6 — Cas de synthèse : comparer avec un crédit-bail

Deux entreprises d'emballage ont la même activité. L'entreprise X a acheté sa machine. L'entreprise Y utilise la même machine en crédit-bail : valeur 2 000 KDH, durée 5 ans, redevance annuelle 480 KDH. Soldes de Y (KDH) : VA 6 200 ; EBE 2 100 ; résultat d'exploitation 900 ; résultat financier −300.

1. Décomposez la redevance.
2. Retraitez les soldes de Y.
3. Pourquoi ce retraitement est-il utile ?

<details><summary>Voir le corrigé</summary>

**1)** Dotation : 2 000 ÷ 5 = **400 KDH**. Intérêts : 480 − 400 = **80 KDH**.

**2)**

| Solde (KDH) | Avant | Retraitement | Après |
|---|---:|---:|---:|
| VA | 6 200 | +480 | **6 680** |
| EBE | 2 100 | +480 | **2 580** |
| Résultat d'exploitation | 900 | +480 − 400 | **980** |
| Résultat financier | −300 | −80 | **−380** |
| Résultat courant | 600 | 0 | **600** |

**3)** Sans retraitement, Y paraît créer moins de richesse que X, alors qu'elle produit la même chose. Le mode de financement ne doit pas fausser la comparaison de la **performance économique**.

</details>
`,
    qcm: [
      { q: "La valeur ajoutée est égale à :", choix: ["Marge brute + production − consommation", "Ventes − salaires", "EBE − dotations", "Résultat net + impôt"], bonne: 0, explication: "Elle mesure la richesse créée." },
      { q: "Quel élément n'influence pas l'EBE ?", choix: ["Les charges de personnel", "Les impôts et taxes", "Les achats de matières", "Les dotations aux amortissements"], bonne: 3, explication: "Elles sont retirées après l'EBE." },
      { q: "VA 5 000, impôts et taxes 150, personnel 2 900, subvention d'exploitation 50. L'EBE est :", choix: ["1 950", "2 000", "2 100", "1 900"], bonne: 1, explication: "5 000 + 50 − 150 − 2 900 = 2 000." },
      { q: "Dans la CAF additive, le produit de cession est :", choix: ["Ajouté", "Ignoré", "Retranché", "Divisé par deux"], bonne: 2, explication: "Il relève de l'investissement." },
      { q: "Les dotations sur l'actif circulant, dans la méthode additive :", choix: ["Ne sont pas ajoutées", "Sont ajoutées", "Sont doublées", "Remplacent la VNA"], bonne: 0, explication: "Elles sont assimilées à des charges décaissables." },
      { q: "Résultat net 800, dotations durables 500, produit de cession 200, VNA cédée 150. La CAF est :", choix: ["1 650", "1 350", "950", "1 250"], bonne: 3, explication: "800 + 500 − 200 + 150 = 1 250." },
      { q: "Autofinancement =", choix: ["CAF + dividendes", "CAF − dividendes", "EBE − impôt", "Résultat net"], bonne: 1, explication: "C'est ce qui reste dans l'entreprise." },
      { q: "Prix de vente 125, coût d'achat 100. Le taux de marque est :", choix: ["25 %", "80 %", "20 %", "125 %"], bonne: 2, explication: "25 ÷ 125 = 20 %." },
      { q: "Le retraitement du crédit-bail laisse inchangé :", choix: ["Le résultat courant", "L'EBE", "La valeur ajoutée", "Le résultat d'exploitation"], bonne: 0, explication: "Le total des charges reste le même." },
      { q: "La CAF est une ressource :", choix: ["Certaine et déjà encaissée", "Externe", "Fiscale", "Potentielle"], bonne: 3, explication: "Les délais de paiement ne sont pas pris en compte." },
      { q: "CA en hausse de 10 %, VA en baisse de 2 %. La cause probable est :", choix: ["Une baisse des salaires", "Une hausse des consommations externes", "Une baisse de l'impôt", "Une plus-value"], bonne: 1, explication: "La VA dépend des achats et des charges externes." },
      { q: "Le résultat courant est égal à :", choix: ["EBE − dotations", "Résultat net + impôt", "Résultat d'exploitation + résultat financier", "Produits − charges non courants"], bonne: 2, explication: "Il exclut l'exceptionnel." },
    ],
  },
  6: {
    titre: "Équilibre financier, rentabilité et levier",
    description: "Bilan fonctionnel, FRNG, BFR, trésorerie nette, ETE, délais clients et effet de levier pour l'épreuve de gestion ECT du CNAEM, avec note corrigée.",
    resume: md`
## L'essentiel — Équilibre financier et rentabilité

- **Bilan fonctionnel** : valeurs brutes ; amortissements et provisions dans les ressources stables.
- **FRNG** = ressources stables − emplois stables.
- **BFRE** = actif d'exploitation − passif d'exploitation ; **BFRHE** = hors exploitation.
- **TN** = FRNG − BFR = trésorerie-actif − trésorerie-passif.
- **ETE** = EBE − variation du BFRE.
- **Délai clients** = créances TTC ÷ CA TTC × 360.
- **Délai fournisseurs** = dettes TTC ÷ achats et charges externes TTC × 360.
- **Loi 69-21** : 60 jours sans accord, 120 jours au maximum avec un contrat.
- **Autonomie financière** = capitaux propres ÷ dettes de financement (≥ 1).
- **Capacité de remboursement** = dettes de financement ÷ CAF (3 ou 4 ans au plus).
- **Re** = résultat d'exploitation ÷ (CP + D) ; **Rf** = résultat net ÷ CP.
- **Levier** : Rf = [Re + (Re − i) × D ÷ CP] × (1 − t) ; positif si Re > i.
`,
    exercices: md`
### Exercice 2 — Trois délais

Une entreprise de peinture de Témara réalise un CA de 9 000 000 DH HT. Créances clients : 2 250 000 DH TTC. Achats de l'année : 5 400 000 DH HT. Dettes fournisseurs : 1 080 000 DH TTC. Matières consommées : 4 050 000 DH ; stock initial de matières 400 000 DH, stock final 500 000 DH. TVA 20 %.

1. Calculez les trois délais.
2. Combien l'entreprise gagnerait-elle en trésorerie si les clients payaient à 60 jours ?

<details><summary>Voir le corrigé</summary>

**1)** Clients : 2 250 000 ÷ 10 800 000 × 360 = **75 jours**. Fournisseurs : 1 080 000 ÷ 6 480 000 × 360 = **60 jours**. Stock moyen : (400 000 + 500 000) ÷ 2 = 450 000 ; durée : 450 000 ÷ 4 050 000 × 360 = **40 jours**.

**2)** Créances à 60 jours : 10 800 000 × 60 ÷ 360 = 1 800 000 DH. Gain : 2 250 000 − 1 800 000 = **450 000 DH**, une seule fois, mais de façon durable.

</details>

### Exercice 3 — L'effet de levier dans les deux sens

Deux entreprises utilisent chacune 10 000 000 DH de capitaux et ont un résultat d'exploitation de 1 200 000 DH. A n'a aucune dette. B a emprunté 6 000 000 DH à 7 %. Impôt : 20 %.

1. Calculez la rentabilité financière de chacune.
2. Vérifiez celle de B avec la formule du levier.
3. Refaites les calculs avec un résultat d'exploitation de 500 000 DH. Concluez.

<details><summary>Voir le corrigé</summary>

**1)** A : 1 200 000 × 0,80 = 960 000, soit **9,6 %**. B : (1 200 000 − 420 000) × 0,80 = 624 000, soit 624 000 ÷ 4 000 000 = **15,6 %**.

**2)** Re = 12 %. Rf = [12 % + (12 % − 7 %) × 6 ÷ 4] × 0,80 = 19,5 % × 0,80 = **15,6 %**.

**3)** A : 400 000 ÷ 10 000 000 = **4 %**. B : (500 000 − 420 000) × 0,80 = 64 000, soit **1,6 %**. Re vaut 5 %, moins que le taux de 7 % : le levier devient **négatif**. La dette augmente la rentabilité quand tout va bien et l'écrase quand l'activité baisse.

</details>

### Exercice 4 — De l'EBE à l'argent réel

Données en KDH d'un fabricant de meubles de Fès : EBE 2024 : 2 900 ; EBE 2025 : 3 200. BFRE fin 2023 : 2 400 ; fin 2024 : 2 600 ; fin 2025 : 3 900.

1. Calculez l'ETE de 2024 et de 2025.
2. Le dirigeant se félicite de la hausse de l'EBE. Qu'en pensez-vous ?

<details><summary>Voir le corrigé</summary>

**1)** 2024 : 2 900 − (2 600 − 2 400) = **2 700 KDH**. 2025 : 3 200 − (3 900 − 2 600) = **1 900 KDH**.

**2)** L'EBE augmente de 10,3 %, mais l'argent dégagé par l'exploitation **baisse de 29,6 %**. La croissance s'est faite en accordant plus de crédit ou en gonflant les stocks. Si cela continue, l'entreprise aura du mal à payer ses échéances malgré de bons résultats.

</details>

### Exercice 5 — Prévoir le BFR en jours

Pour une entreprise de détergents, on exprime les composantes du BFRE en jours de CA HT : stocks 18 jours, clients 72 jours, fournisseurs 27 jours. Le CA prévu est de 12 000 000 DH HT.

1. Calculez le BFRE prévisionnel en jours et en dirhams.
2. Que devient-il si le CA augmente de 20 % ?
3. Le fonds de roulement est de 2 200 000 DH. Quel est l'effet de la croissance sur la trésorerie ?

<details><summary>Voir le corrigé</summary>

**1)** 18 + 72 − 27 = **63 jours** de CA HT. Montant : 12 000 000 × 63 ÷ 360 = **2 100 000 DH**.

**2)** CA : 14 400 000 DH. BFRE : 14 400 000 × 63 ÷ 360 = **2 520 000 DH**, soit +420 000 DH.

**3)** Trésorerie avant : 2 200 000 − 2 100 000 = **+100 000 DH**. Après : 2 200 000 − 2 520 000 = **−320 000 DH**. La croissance doit donc être financée **à l'avance**, par la CAF, un apport ou un emprunt.

</details>

### Exercice 6 — Cas de synthèse : la note d'un supermarché

Une chaîne de supermarchés de Casablanca présente en 2025 (KDH) : emplois stables 86 000 ; capitaux propres 38 000 ; amortissements et provisions 22 000 ; dettes de financement 24 000 ; stocks 19 000 ; clients et autres créances d'exploitation 3 000 ; dettes fournisseurs 25 500 ; autres dettes d'exploitation 1 700 ; trésorerie-actif 4 000 ; trésorerie-passif 800 ; CAF 8 000.

1. Calculez FRNG, BFR et TN.
2. L'entreprise est-elle en danger ?
3. Rédigez une note de six à huit lignes au directeur, avec deux recommandations.

<details><summary>Voir le corrigé</summary>

**1)** Ressources stables : 38 000 + 22 000 + 24 000 = 84 000. FRNG = 84 000 − 86 000 = **−2 000**. BFR = 22 000 − 27 200 = **−5 200**. TN = −2 000 + 5 200 = **+3 200**. Contrôle : 4 000 − 800 = 3 200.

**2)** Pas dans l'immédiat. Les clients paient au comptant et les fournisseurs plus tard : le BFR négatif est une **ressource** qui finance une partie des magasins. Mais cette ressource dépend des ventes et des délais fournisseurs.

**3)** « **Objet : situation financière 2025.** La trésorerie de l'entreprise est positive de 3 200 KDH. Elle vient du cycle d'exploitation : nos clients paient à la caisse, alors que nos fournisseurs nous accordent un délai. En revanche, le fonds de roulement est négatif de 2 000 KDH : une partie des magasins est financée par des dettes à court terme. Une baisse des ventes ou un raccourcissement des délais, encadrés par la loi 69-21, ferait vite disparaître l'excédent. Nos dettes de financement ne représentent que 3 années de CAF. Je recommande donc de **financer les prochains magasins par un emprunt à long terme** d'au moins 2 000 KDH, pour ramener le fonds de roulement à zéro, et de **limiter les dividendes** pendant deux ans. »

</details>
`,
    qcm: [
      { q: "Dans un bilan fonctionnel, les amortissements figurent :", choix: ["En moins de l'actif", "Dans le passif circulant", "En trésorerie", "Dans les ressources stables"], bonne: 3, explication: "L'actif est en valeur brute." },
      { q: "Ressources stables 900, emplois stables 760, BFR 180. La trésorerie nette est :", choix: ["−40", "140", "320", "40"], bonne: 0, explication: "FRNG = 140 ; 140 − 180 = −40." },
      { q: "Les dettes envers les fournisseurs d'immobilisations font partie :", choix: ["Du BFRE", "De la trésorerie-passif", "Du BFRHE", "Des emplois stables"], bonne: 2, explication: "Elles ne sont pas liées à l'exploitation." },
      { q: "Un BFR négatif signifie que :", choix: ["L'entreprise est en faillite", "Le passif circulant dépasse l'actif circulant", "Les ventes baissent", "Le FRNG est négatif"], bonne: 1, explication: "L'exploitation dégage une ressource." },
      { q: "ETE =", choix: ["EBE − variation du BFRE", "EBE + variation du BFRE", "CAF − dividendes", "FRNG − BFR"], bonne: 0, explication: "On retire l'argent bloqué dans le cycle d'exploitation." },
      { q: "Créances 600 TTC, CA 3 000 HT, TVA 20 %. Le délai clients est de :", choix: ["72 jours", "50 jours", "60 jours", "90 jours"], bonne: 2, explication: "600 ÷ 3 600 × 360 = 60." },
      { q: "Sans accord écrit, la loi 69-21 fixe le délai de paiement à :", choix: ["30 jours", "60 jours", "90 jours", "120 jours"], bonne: 1, explication: "120 jours est le maximum prévu par contrat." },
      { q: "Dettes de financement 9 000, CAF 3 000. La capacité de remboursement est de :", choix: ["0,33 an", "6 ans", "27 ans", "3 ans"], bonne: 3, explication: "9 000 ÷ 3 000 = 3." },
      { q: "La rentabilité financière compare le résultat net :", choix: ["Aux capitaux propres", "Au chiffre d'affaires", "Au total du bilan", "Aux dettes"], bonne: 0, explication: "Elle intéresse les actionnaires." },
      { q: "L'effet de levier est positif quand :", choix: ["La dette est nulle", "Le taux d'emprunt dépasse Re", "La rentabilité économique dépasse le taux d'emprunt", "Le BFR est négatif"], bonne: 2, explication: "Chaque dirham emprunté rapporte plus qu'il ne coûte." },
      { q: "Pour réduire le BFR, l'entreprise peut :", choix: ["Augmenter ses stocks", "Relancer les clients en retard", "Payer ses fournisseurs plus tôt", "Acheter une machine"], bonne: 1, explication: "Encaisser plus vite réduit les créances." },
      { q: "FRNG négatif et trésorerie négative. La mesure la plus adaptée est :", choix: ["Verser plus de dividendes", "Un nouveau découvert", "Accorder plus de crédit aux clients", "Un emprunt à long terme ou un apport des associés"], bonne: 3, explication: "Il faut augmenter les ressources stables." },
    ],
  },
  7: {
    titre: "Coûts complets, coût de revient et coût cible",
    description: "Coûts complets pour le CNAEM ECT : centres d'analyse, unités d'œuvre, CMUP, coût de production, coût de revient, méthode ABC et coût cible, cas corrigés.",
    resume: md`
## L'essentiel — Les coûts complets

- **Charges incorporées** = charges générales − non incorporables + supplétives.
- **Directe** : un seul produit ; **indirecte** : plusieurs produits, donc à répartir.
- Répartition **primaire**, puis **secondaire** : on vide les centres auxiliaires.
- **Coût de l'UO** = total du centre ÷ nombre d'UO.
- **Coût d'achat** (quantités achetées), **de production** (produites), **de revient** (vendues).
- **CMUP** = (valeur du stock initial + entrées) ÷ (quantités du stock initial + entrées).
- **Résultat analytique** = chiffre d'affaires − coût de revient.
- **En-cours** : + initial − final.
- **Prix avec marge sur le prix** = coût ÷ (1 − taux de marge).
- **Coût cible** = prix du marché − marge voulue.
- **ABC** : ressources, activités, inducteurs, produits ; utile quand les séries sont variées.
- **Limites** : répartition arbitraire, coût qui dépend du volume.
`,
    exercices: md`
### Exercice 2 — Prestations croisées

Une usine de Berrechid a deux centres auxiliaires, Énergie et Entretien, et deux ateliers. Répartition primaire (DH) : Énergie 51 000, Entretien 39 000, Atelier 1 120 000, Atelier 2 156 000. L'Énergie est utilisée à 10 % par l'Entretien, 50 % par l'Atelier 1 et 40 % par l'Atelier 2. L'Entretien travaille à 20 % pour l'Énergie, 30 % pour l'Atelier 1 et 50 % pour l'Atelier 2. UO : 3 000 heures (Atelier 1) et 4 500 pièces (Atelier 2).

1. Calculez le total des deux centres auxiliaires.
2. Terminez la répartition et calculez le coût des UO.

<details><summary>Voir le corrigé</summary>

**1)** On note E et M les totaux : E = 51 000 + 0,2 M et M = 39 000 + 0,1 E.

E = 51 000 + 0,2 × (39 000 + 0,1 E) = 58 800 + 0,02 E, donc 0,98 E = 58 800 et **E = 60 000 DH**. M = 39 000 + 6 000 = **45 000 DH**.

**2)**

| | Énergie | Entretien | Atelier 1 | Atelier 2 |
|---|---:|---:|---:|---:|
| Primaire | 51 000 | 39 000 | 120 000 | 156 000 |
| Énergie | −60 000 | 6 000 | 30 000 | 24 000 |
| Entretien | 9 000 | −45 000 | 13 500 | 22 500 |
| **Total** | **0** | **0** | **163 500** | **202 500** |
| UO | | | 3 000 | 4 500 |
| **Coût de l'UO** | | | **54,50** | **45,00** |

Contrôle : 163 500 + 202 500 = 366 000 = 51 000 + 39 000 + 120 000 + 156 000.

</details>

### Exercice 3 — CMUP et PEPS

Mouvements d'une matière en avril : stock initial 200 kg à 50 DH ; entrée de 300 kg à 55 DH ; sortie de 350 kg ; entrée de 100 kg à 59 DH ; sortie de 130 kg.

1. Valorisez les sorties et le stock final au CMUP de fin de période.
2. Même question avec la méthode PEPS.
3. Quelle méthode donne le coût de production le plus faible ? Pourquoi ?

<details><summary>Voir le corrigé</summary>

**1)** Total : 10 000 + 16 500 + 5 900 = 32 400 DH pour 600 kg, soit un CMUP de **54 DH**. Sorties : 480 × 54 = **25 920 DH**. Stock final : 120 × 54 = **6 480 DH**.

**2)** Première sortie : 200 × 50 + 150 × 55 = 18 250. Deuxième sortie : 130 × 55 = 7 150. Total des sorties : **25 400 DH**. Stock final : 20 × 55 + 100 × 59 = **7 000 DH**.

**3)** Le **PEPS**, car les prix montent et il fait sortir d'abord les matières anciennes, moins chères. En contrepartie, le stock final est plus élevé.

</details>

### Exercice 4 — Coût complet ou ABC ?

Un atelier fabrique 9 000 pièces A (1 heure de MOD chacune) et 500 pièces B (2 heures chacune). Charges indirectes : 400 000 DH.

| Activité | Coût | Inducteur | Total | A | B |
|---|---:|---|---:|---:|---:|
| Lancement | 120 000 | Série | 40 | 10 | 30 |
| Contrôle | 80 000 | Contrôle | 200 | 120 | 80 |
| Usinage | 200 000 | Heure de MOD | 10 000 | 9 000 | 1 000 |

1. Imputez les charges selon les heures de MOD.
2. Imputez-les avec la méthode ABC.
3. Commentez.

<details><summary>Voir le corrigé</summary>

**1)** 400 000 ÷ 10 000 = 40 DH l'heure. A : **40 DH** par pièce. B : **80 DH** par pièce.

**2)** Inducteurs : série 3 000 DH, contrôle 400 DH, heure 20 DH.

A : 10 × 3 000 + 120 × 400 + 9 000 × 20 = 258 000 DH, soit **28,67 DH** par pièce. B : 30 × 3 000 + 80 × 400 + 1 000 × 20 = 142 000 DH, soit **284 DH** par pièce. Contrôle : 258 000 + 142 000 = 400 000.

**3)** L'ancienne méthode faisait payer à A une partie des charges de B. La pièce B, fabriquée en petites séries, coûte en réalité plus de trois fois ce que l'on croyait. L'entreprise doit **augmenter son prix**, grouper les séries ou l'abandonner.

</details>

### Exercice 5 — Coût cible d'un robinet

Un robinet doit être vendu 240 DH TTC au consommateur (TVA 20 %). Le magasin garde 25 % du prix HT. Le fabricant veut une marge de 20 % de son propre prix de vente. Le coût estimé est de 132 DH. Trois idées sont proposées : corps plus léger (−5 DH), emballage simplifié (−4,50 DH), moins de rebuts (−3 DH).

1. Calculez le coût cible.
2. Les trois idées suffisent-elles ?

<details><summary>Voir le corrigé</summary>

**1)** Prix HT : 240 ÷ 1,20 = 200 DH. Prix de vente du fabricant : 200 × 0,75 = 150 DH. Coût cible : 150 × 0,80 = **120 DH**.

**2)** Écart à combler : 132 − 120 = 12 DH. Économies : 5 + 4,50 + 3 = 12,50 DH. Nouveau coût : **119,50 DH**, inférieur au coût cible. **Oui**, à condition que le client ne perçoive pas une baisse de qualité.

</details>

### Exercice 6 — Cas de synthèse : un devis de chantier

Une entreprise de menuiserie de Kénitra prépare un devis : matières 84 000 DH ; 320 heures de MOD à 35 DH ; 40 heures d'étude à 90 DH ; atelier 60 DH par heure de MOD ; transport 5 500 DH. Les frais d'administration sont de 8 % du coût de production. Elle veut une marge de 10 % du prix.

1. Calculez le coût de revient prévu et le prix à proposer.
2. Le chantier a finalement coûté 88 000 DH de matières et 350 heures de MOD, le reste suivant les mêmes règles. Calculez le résultat réel.
3. Expliquez l'écart.

<details><summary>Voir le corrigé</summary>

**1)** Coût de production : 84 000 + 11 200 + 3 600 + 19 200 + 5 500 = 123 500 DH. Administration : 9 880 DH. Coût de revient : **133 380 DH**. Prix : 133 380 ÷ 0,90 = **148 200 DH HT**.

**2)** 88 000 + 350 × 35 + 3 600 + 350 × 60 + 5 500 = 88 000 + 12 250 + 3 600 + 21 000 + 5 500 = 130 350 DH. Avec 8 % : **140 778 DH**. Résultat : 148 200 − 140 778 = **7 422 DH**, soit 5 % du prix.

**3)** Le résultat prévu était de 14 820 DH. La moitié a disparu : 4 000 DH de matières en plus et 30 heures de MOD en plus, qui coûtent 30 × (35 + 60) = 2 850 DH. Avec les 8 % d'administration, le surcoût est de 6 850 × 1,08 = **7 398 DH**. L'entreprise doit mieux estimer les heures ou suivre le chantier chaque semaine.

</details>
`,
    qcm: [
      { q: "Une charge supplétive :", choix: ["N'est pas enregistrée en comptabilité générale", "Est une amende", "Est toujours directe", "Diminue les coûts"], bonne: 0, explication: "Exemple : la rémunération théorique des capitaux propres." },
      { q: "Un centre auxiliaire :", choix: ["Vend les produits", "Travaille pour les autres centres", "N'a pas de charges", "Calcule le résultat"], bonne: 1, explication: "On le vide lors de la répartition secondaire." },
      { q: "Centre de 72 000 DH, 1 800 unités d'œuvre. Le coût de l'UO est :", choix: ["4 DH", "25 DH", "0,025 DH", "40 DH"], bonne: 3, explication: "72 000 ÷ 1 800 = 40." },
      { q: "Le coût de revient se calcule sur les quantités :", choix: ["Achetées", "Produites", "Vendues", "Stockées"], bonne: 2, explication: "Il contient les frais de distribution." },
      { q: "Stock initial 100 kg pour 1 000 DH, entrée 300 kg pour 3 800 DH. Le CMUP est :", choix: ["12 DH", "12,67 DH", "10 DH", "11,33 DH"], bonne: 0, explication: "4 800 ÷ 400 = 12." },
      { q: "En période de hausse des prix, le PEPS donne un stock final :", choix: ["Nul", "Plus faible qu'au CMUP", "Égal au CMUP", "Plus élevé qu'au CMUP"], bonne: 3, explication: "Il reste les dernières entrées, plus chères." },
      { q: "Coût de revient 90 DH, marge de 25 % du prix de vente. Le prix est :", choix: ["112,50 DH", "120 DH", "115 DH", "360 DH"], bonne: 1, explication: "90 ÷ 0,75 = 120." },
      { q: "Le coût cible est égal à :", choix: ["Coût estimé + marge", "Prix de revient × 1,2", "Prix du marché − marge voulue", "Charges fixes ÷ quantité"], bonne: 2, explication: "On part du prix accepté par le client." },
      { q: "Dans la méthode ABC, les charges sont imputées aux produits par :", choix: ["Des inducteurs", "Le chiffre d'affaires seulement", "Le nombre de salariés", "Le hasard"], bonne: 0, explication: "Chaque activité a son inducteur." },
      { q: "Coûts du mois 50 000, en-cours initial 4 000, en-cours final 6 000. Le coût des produits terminés est :", choix: ["60 000", "52 000", "44 000", "48 000"], bonne: 3, explication: "50 000 + 4 000 − 6 000 = 48 000." },
      { q: "Une limite des coûts complets est :", choix: ["L'oubli des charges fixes", "La répartition en partie arbitraire des charges indirectes", "L'absence de stock", "L'interdiction par la loi"], bonne: 1, explication: "Le choix des clés influence le résultat." },
      { q: "La MOD d'un seul produit est une charge :", choix: ["Indirecte", "Supplétive", "Directe", "Non incorporable"], bonne: 2, explication: "On l'affecte sans calcul intermédiaire." },
    ],
  },
  8: {
    titre: "Seuil de rentabilité, coûts partiels et coût marginal",
    description: "Marge sur coût variable, seuil de rentabilité, point mort, levier opérationnel, probabilité de perte et coût marginal pour le CNAEM ECT, cas corrigés.",
    resume: md`
## L'essentiel — Coûts partiels et seuil de rentabilité

- **Variable** : total proportionnel, unitaire constant. **Fixe** : total constant, unitaire décroissant.
- **MCV** = CA − charges variables ; **résultat** = MCV − charges fixes.
- **SR en valeur** = charges fixes ÷ taux de MCV ; **en quantité** = charges fixes ÷ MCV unitaire.
- **Point mort** = SR ÷ CA × 360, si l'activité est régulière.
- **Indice de sécurité** = (CA − SR) ÷ CA.
- **Levier opérationnel** = MCV ÷ résultat = 1 ÷ indice de sécurité.
- **CA pour un bénéfice B** = (charges fixes + B) ÷ taux de MCV.
- **Probabilité de perte** = P(X < SR), avec T = (SR − m) ÷ σ.
- **Coût marginal** = coût variable si la capacité suffit ; sinon, ajouter les nouvelles charges fixes.
- **Commande supplémentaire** : accepter si prix > coût marginal, à certaines conditions.
- **Abandon** : seulement si la marge sur coût variable (ou sur coût spécifique) est négative.
- **Imputation rationnelle** : charges fixes × activité réelle ÷ activité normale.
`,
    exercices: md`
### Exercice 2 — Une charge semi-variable

La facture d'électricité d'un atelier de Salé est de 52 000 DH pour 4 000 pièces et de 70 000 DH pour 6 000 pièces.

1. Séparez la partie variable et la partie fixe.
2. Prévoyez la facture pour 5 000 pièces.

<details><summary>Voir le corrigé</summary>

**1)** Variable : (70 000 − 52 000) ÷ (6 000 − 4 000) = **9 DH par pièce**. Fixe : 52 000 − 9 × 4 000 = **16 000 DH**.

**2)** 16 000 + 9 × 5 000 = **61 000 DH**.

</details>

### Exercice 3 — Faut-il abandonner le produit R ?

| DH | P | Q | R |
|---|---:|---:|---:|
| Chiffre d'affaires | 800 000 | 600 000 | 300 000 |
| Charges variables | 480 000 | 420 000 | 270 000 |

Les charges fixes communes sont de 380 000 DH. L'entreprise les répartit selon le chiffre d'affaires.

1. Calculez le résultat de chaque produit en coût complet.
2. Calculez la MCV de chaque produit et le résultat global.
3. Que se passe-t-il si l'on abandonne R ?

<details><summary>Voir le corrigé</summary>

**1)** Charges fixes : 380 000 ÷ 1 700 000 = 22,35 % du CA. P : 320 000 − 178 824 = **141 176**. Q : 180 000 − 134 118 = **45 882**. R : 30 000 − 67 059 = **−37 059**. R semble en perte.

**2)** MCV : P 320 000 (40 %), Q 180 000 (30 %), R 30 000 (10 %). Total : 530 000. Résultat : 530 000 − 380 000 = **150 000 DH**.

**3)** Les charges fixes communes restent. Le résultat devient 500 000 − 380 000 = **120 000 DH** : il **baisse de 30 000 DH**. Il faut garder R, sauf si l'atelier libéré peut fabriquer davantage de P, dont la marge est bien meilleure.

</details>

### Exercice 4 — Point mort d'une activité saisonnière

Un fabricant de glaces d'Agadir réalise en milliers de DH : 600 au premier trimestre, 900 au deuxième, 1 500 au troisième, 1 000 au quatrième. Taux de MCV : 35 %. Charges fixes : 980.

1. Calculez le seuil et l'indice de sécurité.
2. À quelle date le seuil est-il atteint ?
3. Comparez avec la formule simple en jours.

<details><summary>Voir le corrigé</summary>

**1)** SR : 980 ÷ 0,35 = **2 800**. CA annuel : 4 000. Indice de sécurité : 1 200 ÷ 4 000 = **30 %**.

**2)** Cumul fin juin : 1 500. Fin septembre : 3 000. Le seuil est donc atteint au troisième trimestre. Il manque 2 800 − 1 500 = 1 300. En jours : 1 300 ÷ 1 500 × 90 = 78 jours après le 30 juin, soit 2 mois et 18 jours : le **18 septembre**.

**3)** Formule simple : 2 800 ÷ 4 000 × 360 = 252 jours, soit le 12 septembre. Elle est fausse ici, car les ventes ne sont pas régulières.

</details>

### Exercice 5 — Imputation rationnelle

L'activité normale d'un atelier est de 10 000 pièces. En février, il en a produit 8 000. Charges fixes : 300 000 DH. Coût variable : 20 DH par pièce.

1. Calculez le coût complet unitaire réel.
2. Calculez le coût unitaire avec imputation rationnelle.
3. Quel est le coût de sous-activité ?

<details><summary>Voir le corrigé</summary>

**1)** 20 + 300 000 ÷ 8 000 = 20 + 37,50 = **57,50 DH**.

**2)** Coefficient : 8 000 ÷ 10 000 = 0,8. Charges fixes imputées : 240 000 DH, soit 30 DH par pièce. Coût : **50 DH**, le même qu'en activité normale.

**3)** 300 000 − 240 000 = **60 000 DH**. La hausse de 7,50 DH par pièce vient du manque d'activité, et non d'une mauvaise gestion de l'atelier.

</details>

### Exercice 6 — Cas de synthèse : deux commandes

Une verrerie produit 40 000 unités, vendues 95 DH. Coût variable : 60 DH. Charges fixes : 980 000 DH. Capacité : 50 000 unités.

1. Calculez le résultat actuel.
2. Un client propose 10 000 unités à 72 DH. Acceptez-vous ? Quel est le nouveau résultat ?
3. Un second client demande 10 000 unités de plus. Il faudrait 180 000 DH de charges fixes et 4 DH d'heures supplémentaires par unité. Quel est le prix minimum ?
4. Quel prix proposer pour gagner 5 % du prix sur cette commande ?

<details><summary>Voir le corrigé</summary>

**1)** (95 − 60) × 40 000 − 980 000 = 1 400 000 − 980 000 = **420 000 DH**.

**2)** La capacité suffit tout juste. Coût marginal : 60 DH. Gain : 12 × 10 000 = 120 000 DH. **On accepte** : le résultat passe à **540 000 DH**.

**3)** 60 + 4 + 180 000 ÷ 10 000 = **82 DH**.

**4)** 82 ÷ 0,95 = **86,32 DH**. Le prix de la première commande ne peut donc pas être repris : la situation de capacité a changé. Cette idée a été posée sous une forme proche en 2018.

</details>
`,
    qcm: [
      { q: "Quand la production augmente, la charge fixe unitaire :", choix: ["Augmente", "Reste constante", "Diminue", "Devient variable"], bonne: 2, explication: "Le même total est réparti sur plus d'unités." },
      { q: "CA 500 000, charges variables 300 000, charges fixes 150 000. Le seuil est :", choix: ["375 000", "250 000", "450 000", "150 000"], bonne: 0, explication: "150 000 ÷ 0,40 = 375 000." },
      { q: "Prix 80, coût variable 50, charges fixes 90 000. Le seuil en quantité est :", choix: ["1 125", "1 800", "4 500", "3 000"], bonne: 3, explication: "90 000 ÷ 30 = 3 000." },
      { q: "SR = 60 % du CA annuel, activité régulière. Le point mort est atteint au bout de :", choix: ["60 jours", "216 jours", "144 jours", "300 jours"], bonne: 1, explication: "0,60 × 360 = 216." },
      { q: "Un indice de sécurité de 20 % correspond à un levier opérationnel de :", choix: ["0,2", "2", "5", "20"], bonne: 2, explication: "1 ÷ 0,20 = 5." },
      { q: "Levier opérationnel 3 et CA en hausse de 5 %. Le résultat varie de :", choix: ["+15 %", "+5 %", "+3 %", "+8 %"], bonne: 0, explication: "3 × 5 % = 15 %." },
      { q: "Quand la capacité est suffisante, le coût marginal est égal :", choix: ["Au coût complet", "Aux charges fixes unitaires", "Au prix de vente", "Au coût variable unitaire"], bonne: 3, explication: "Les charges fixes ne changent pas." },
      { q: "On accepte une commande exceptionnelle si :", choix: ["Son prix dépasse le coût complet", "Son prix dépasse le coût marginal", "Elle est grande", "Le client est étranger"], bonne: 1, explication: "Elle augmente alors le résultat." },
      { q: "Un produit a une MCV positive mais un résultat négatif en coût complet. L'abandonner :", choix: ["Augmente le résultat", "Ne change rien", "Réduit le résultat à court terme", "Supprime les charges fixes communes"], bonne: 2, explication: "Il ne participe plus aux charges fixes." },
      { q: "Charges fixes 200 000, taux de MCV 25 %, bénéfice voulu 50 000. Le CA à réaliser est :", choix: ["1 000 000", "800 000", "250 000", "850 000"], bonne: 0, explication: "250 000 ÷ 0,25 = 1 000 000." },
      { q: "SR 40, ventes de moyenne 50 et d'écart type 10. La probabilité de perte est P(T < …) :", choix: ["1", "0", "−10", "−1"], bonne: 3, explication: "(40 − 50) ÷ 10 = −1, soit environ 15,9 %." },
      { q: "Activité réelle 90 % de la normale, charges fixes 100 000. Le coût de sous-activité est :", choix: ["90 000", "10 000", "110 000", "0"], bonne: 1, explication: "100 000 − 90 000 = 10 000." },
    ],
  },
  9: {
    titre: "Investissement et financement : VAN, TRI, emprunt",
    description: "Choix d'investissement pour le CNAEM ECT : flux nets, VAN, TRI, indice de profitabilité, délai de récupération, tableau d'emprunt et CMPC, cas corrigés.",
    resume: md`
## L'essentiel — Investissement et financement

- **Capital investi** = prix HT + frais + TVA non récupérable + augmentation du BFR.
- **FNT** = résultat net + dotations, sans les intérêts.
- **Dernière année** : + revente nette d'impôt + récupération du BFR.
- **VAN** = somme des FNT ÷ (1 + t)^n − capital investi ; accepter si VAN > 0.
- **TRI** : taux qui annule la VAN ; accepter si TRI > coût du capital.
- **IP** = flux actualisés ÷ capital investi ; accepter si IP > 1.
- **DRCI** : temps pour récupérer la mise ; interpolation dans l'année.
- Projets qui s'excluent : **VAN** la plus élevée. Budget limité : classement par **IP**.
- **Annuité constante** = C × t ÷ [1 − (1 + t)^−n].
- **Coût net de la dette** = taux × (1 − taux d'impôt).
- **CMPC** = moyenne des coûts pondérée par CP et D.
- **Règles** : ressources stables, D ≤ CP, D ≤ 3 ou 4 années de CAF.
`,
    exercices: md`
### Exercice 2 — Les quatre critères

Un projet coûte 500 000 DH. Ses flux nets sont de 150 000, 170 000, 180 000 et 160 000 DH. Taux : 9 %.

1. Calculez la VAN et l'IP.
2. Calculez le délai de récupération actualisé.
3. À 11 %, la VAN est de +10 122 DH ; à 12 %, elle est de −745 DH. Calculez le TRI et concluez.

<details><summary>Voir le corrigé</summary>

**1)** Flux actualisés : 137 615 ; 143 086 ; 138 993 ; 113 348. Total : 533 041 DH (aux arrondis près). VAN = **+33 041 DH**. IP = 533 041 ÷ 500 000 = **1,07**.

**2)** Cumul après 3 ans : 419 693 DH. Il manque 80 307 DH. 80 307 ÷ 113 348 × 360 = 255 jours, soit **3 ans, 8 mois et 15 jours**.

**3)** TRI = 11 % + 10 122 ÷ (10 122 + 745) = **11,9 %**. Le projet est acceptable, mais la marge est faible : si le taux dépasse 11,9 %, il ne crée plus de richesse.

</details>

### Exercice 3 — VAN ou TRI ?

Deux projets s'excluent. A coûte 800 000 DH et rapporte 300 000 DH par an pendant 4 ans. B coûte 400 000 DH et rapporte 170 000 DH par an pendant 4 ans. Taux : 10 %. On donne [1 − 1,1^−4] ÷ 0,1 = 3,16987.

1. Calculez la VAN et l'IP de chaque projet.
2. Le TRI de A est de 18,5 % et celui de B de 25,2 %. Que remarquez-vous ?
3. Étudiez le projet « A − B » et décidez.

<details><summary>Voir le corrigé</summary>

**1)** A : 300 000 × 3,16987 − 800 000 = **+150 960 DH**, IP = 950 960 ÷ 800 000 = **1,19**. B : 170 000 × 3,16987 − 400 000 = **+138 877 DH** (aux arrondis près), IP = **1,35**.

**2)** Les critères **se contredisent** : la VAN préfère A ; le TRI et l'IP préfèrent B, qui est plus petit.

**3)** Passer de B à A, c'est investir 400 000 DH de plus pour recevoir 130 000 DH de plus par an. VAN : 130 000 × 3,16987 − 400 000 = **+12 083 DH**. Ce supplément est rentable à 10 %. **On choisit A** si l'argent est disponible. Si le budget est limité et qu'un autre bon projet existe, B devient intéressant.

</details>

### Exercice 4 — Deux façons de rembourser

Une entreprise de Tétouan emprunte 900 000 DH sur 3 ans à 6,5 %.

1. Dressez le tableau avec des amortissements constants.
2. Dressez le tableau avec des annuités constantes de 339 818,13 DH.
3. Comparez le total des intérêts.

<details><summary>Voir le corrigé</summary>

**1)**

| Année | Capital dû | Intérêts | Amortissement | Annuité |
|:--:|---:|---:|---:|---:|
| 1 | 900 000 | 58 500 | 300 000 | 358 500 |
| 2 | 600 000 | 39 000 | 300 000 | 339 000 |
| 3 | 300 000 | 19 500 | 300 000 | 319 500 |

**2)**

| Année | Capital dû | Intérêts | Amortissement | Annuité |
|:--:|---:|---:|---:|---:|
| 1 | 900 000,00 | 58 500,00 | 281 318,13 | 339 818,13 |
| 2 | 618 681,87 | 40 214,32 | 299 603,81 | 339 818,13 |
| 3 | 319 078,06 | 20 740,07 | 319 078,06 | 339 818,13 |

**3)** 117 000 DH contre 119 454,39 DH. Les amortissements constants coûtent **2 454,39 DH de moins**, mais demandent 18 682 DH de plus la première année.

</details>

### Exercice 5 — Coût du capital

Une société a 6 000 000 DH de capitaux propres et 4 000 000 DH de dettes à 7 %. Son action cote 200 DH. Le dividende attendu est de 18 DH et il augmente de 5 % par an. Impôt : 20 %.

1. Calculez le coût des capitaux propres.
2. Calculez le CMPC.
3. Un projet a un TRI de 10,2 %. Faut-il l'accepter ?

<details><summary>Voir le corrigé</summary>

**1)** 18 ÷ 200 + 5 % = 9 % + 5 % = **14 %**.

**2)** 0,60 × 14 % + 0,40 × 7 % × 0,80 = 8,40 % + 2,24 % = **10,64 %**.

**3)** **Non** : 10,2 % < 10,64 %. Le projet rapporte plus que le taux de la banque, mais pas assez pour payer aussi les actionnaires. C'est l'erreur classique : comparer le TRI au seul taux d'emprunt.

</details>

### Exercice 6 — Cas de synthèse : emprunt ou crédit-bail ?

Une machine vaut 600 000 DH HT et s'amortit en linéaire sur 3 ans. Impôt : 20 %.

- **Emprunt** : 600 000 DH à 7 %, capital remboursé en une fois à la fin de la 3e année.
- **Crédit-bail** : trois redevances de 230 000 DH en fin d'année, puis option d'achat de 6 000 DH à la fin de la 3e année.

1. Calculez les décaissements nets de chaque solution.
2. Actualisez-les au coût net de l'emprunt.
3. Quelle solution choisir ?

<details><summary>Voir le corrigé</summary>

**1)** Emprunt : intérêts de 42 000 DH par an. Économies d'impôt : 20 % des intérêts (8 400) et 20 % de la dotation de 200 000 (40 000).

| DH | Année 1 | Année 2 | Année 3 |
|---|---:|---:|---:|
| Intérêts et remboursement | 42 000 | 42 000 | 642 000 |
| − Économies d'impôt | 48 400 | 48 400 | 48 400 |
| **Emprunt : décaissement net** | **−6 400** | **−6 400** | **593 600** |
| Redevance nette (230 000 × 0,80) | 184 000 | 184 000 | 184 000 |
| + Option d'achat | | | 6 000 |
| **Crédit-bail : décaissement net** | **184 000** | **184 000** | **190 000** |

**2)** Taux net : 7 % × 0,80 = 5,6 %. Emprunt : −6 061 − 5 739 + 504 083 = **492 283 DH**. Crédit-bail : 174 242 + 165 002 + 161 347 = **500 592 DH** (aux arrondis près).

**3)** L'**emprunt** coûte 8 309 DH de moins. Mais l'écart est faible et l'emprunt oblige à trouver 600 000 DH la dernière année. Si l'entreprise a peu de garanties ou une trésorerie fragile, le crédit-bail reste une bonne solution.

</details>
`,
    qcm: [
      { q: "Le capital investi comprend aussi :", choix: ["Les intérêts de l'emprunt", "L'augmentation du BFR", "Les dividendes", "L'impôt sur les sociétés"], bonne: 1, explication: "Un projet demande des stocks et du crédit clients." },
      { q: "Résultat net 80 000, dotation 50 000. Le flux net de l'année est :", choix: ["30 000", "80 000", "50 000", "130 000"], bonne: 3, explication: "On ajoute la dotation, qui n'est pas décaissée." },
      { q: "Le TRI est le taux pour lequel :", choix: ["La VAN est nulle", "La VAN est maximale", "L'IP est nul", "Le résultat est nul"], bonne: 0, explication: "Les flux actualisés égalent le capital investi." },
      { q: "Flux actualisés 660 000, capital investi 600 000. L'IP est de :", choix: ["0,91", "60 000", "1,10", "0,10"], bonne: 2, explication: "660 000 ÷ 600 000 = 1,10." },
      { q: "110 000 DH reçus dans un an, au taux de 10 %, valent aujourd'hui :", choix: ["121 000 DH", "99 000 DH", "110 000 DH", "100 000 DH"], bonne: 3, explication: "110 000 ÷ 1,10 = 100 000." },
      { q: "On exclut les intérêts des flux du projet, car :", choix: ["Ils sont interdits", "Le taux d'actualisation tient déjà compte du financement", "Ils sont trop faibles", "La banque les paie"], bonne: 1, explication: "Sinon, on les compterait deux fois." },
      { q: "Une machine amortie est revendue 50 000 DH, impôt de 20 %. Le flux net est :", choix: ["40 000", "50 000", "10 000", "60 000"], bonne: 0, explication: "La plus-value de 50 000 est imposée : 50 000 × 0,80." },
      { q: "Pour deux projets qui s'excluent, on retient en général :", choix: ["Le TRI le plus élevé", "Le délai le plus court", "La VAN la plus élevée", "Le moins cher"], bonne: 2, explication: "Elle mesure la richesse créée." },
      { q: "Emprunt à 8 %, impôt de 20 %. Le coût net est de :", choix: ["9,6 %", "6,4 %", "1,6 %", "8 %"], bonne: 1, explication: "8 % × 0,80 = 6,4 %." },
      { q: "Avec des amortissements constants, les annuités sont :", choix: ["Constantes", "Croissantes", "Nulles", "Décroissantes"], bonne: 3, explication: "Les intérêts baissent chaque année." },
      { q: "CP 50 % à 12 %, dettes 50 % à 5 % après impôt. Le CMPC est de :", choix: ["8,5 %", "17 %", "7 %", "6 %"], bonne: 0, explication: "6 % + 2,5 % = 8,5 %." },
      { q: "Quelle ressource n'oblige pas à un remboursement ?", choix: ["L'emprunt bancaire", "L'emprunt obligataire", "L'augmentation de capital", "Le découvert"], bonne: 2, explication: "Les associés partagent les bénéfices et le risque." },
    ],
  },
  10: {
    titre: "Marketing et prévision des ventes",
    description: "Marketing pour le CNAEM ECT : part de marché, segmentation, plan de marchéage, élasticité, prix psychologique, moindres carrés et coefficients saisonniers.",
    resume: md`
## L'essentiel — Marketing et prévision

- **Études** : documentaire, qualitative (pourquoi), quantitative (combien) ; loi 09-08 pour les données.
- **Part de marché** = ventes ÷ marché ; **relative** = ventes ÷ principal concurrent.
- **Effet marché** = variation du marché × ancienne part ; **effet part** = nouveau marché × variation de la part.
- **Segmenter**, **cibler**, **positionner**, dans cet ordre.
- **Marchéage** : produit, prix, distribution, communication ; la cohérence avant tout.
- **Prix** : écrémage, pénétration, alignement.
- **Élasticité** = variation des quantités en % ÷ variation du prix en %.
- **Prix psychologique** : accepté par le plus grand nombre ; vérifier la marge.
- **Moindres carrés** : a = [Σxy − n x̄ ȳ] ÷ [Σx² − n x̄²] ; b = ȳ − a x̄.
- **Corrélation r** : proche de 1 ou −1, lien fort ; ce n'est pas une preuve de cause.
- **Saison** : prévision annuelle ÷ 4 × coefficient ; la somme des coefficients vaut 4.
- **En ligne** : conversion, panier moyen, coût d'acquisition.
`,
    exercices: md`
### Exercice 2 — Publicité et ventes

Budget de publicité et ventes d'une marque de jus, en milliers de DH :

| Budget x | 20 | 25 | 30 | 35 | 40 |
|---|---:|---:|---:|---:|---:|
| Ventes y | 310 | 345 | 370 | 410 | 425 |

On donne Σxy = 57 275 et Σx² = 4 750.

1. Calculez la droite y = ax + b.
2. Interprétez a.
3. Quel budget faut-il pour des ventes de 490 ? Cette prévision est-elle sûre ?

<details><summary>Voir le corrigé</summary>

**1)** x̄ = 30 ; ȳ = 1 860 ÷ 5 = 372. a = (57 275 − 5 × 30 × 372) ÷ (4 750 − 5 × 900) = 1 475 ÷ 250 = **5,9**. b = 372 − 5,9 × 30 = **195**.

**2)** Chaque dirham de publicité en plus s'accompagne en moyenne de 5,90 DH de ventes en plus. La dépense est utile si la marge sur ces ventes dépasse 1 DH, donc si le taux de marge dépasse 17 %.

**3)** (490 − 195) ÷ 5,9 = **50**, soit 50 000 DH. Elle est **fragile** : ce budget est en dehors des valeurs observées (20 à 40) et l'effet de la publicité finit par diminuer.

</details>

### Exercice 3 — Prix psychologique ou prix rentable ?

Un échantillon a répondu sur un sac scolaire dont le coût variable est de 70 DH.

| Prix (DH) | Trop cher | Qualité insuffisante |
|---:|---:|---:|
| 80 | 2 % | 50 % |
| 100 | 10 % | 26 % |
| 120 | 24 % | 9 % |
| 140 | 38 % | 2 % |
| 160 | 70 % | 0 % |

1. Calculez le pourcentage d'acheteurs à chaque prix et le prix psychologique.
2. Pour 1 000 clients possibles, quel prix donne le chiffre d'affaires le plus élevé ? Et la marge la plus élevée ?
3. Que conseillez-vous ?

<details><summary>Voir le corrigé</summary>

| Prix | Acheteurs | Quantité | Chiffre d'affaires | Marge |
|---:|---:|---:|---:|---:|
| 80 | 48 % | 480 | 38 400 | 4 800 |
| 100 | 64 % | 640 | 64 000 | 19 200 |
| 120 | **67 %** | 670 | 80 400 | 33 500 |
| 140 | 60 % | 600 | **84 000** | **42 000** |
| 160 | 30 % | 300 | 48 000 | 27 000 |

**1)** Le prix psychologique est de **120 DH**, accepté par 67 % des personnes.

**2)** 140 DH donne le chiffre d'affaires et la marge les plus élevés.

**3)** **140 DH** si l'objectif est la rentabilité. **120 DH** si la marque veut gagner vite beaucoup de clients. Le choix dépend de la stratégie ; il faut aussi regarder les prix des concurrents.

</details>

### Exercice 4 — D'où vient la baisse ?

Le marché marocain d'une boisson passe de 800 à 760 millions de DH. Les ventes de la marque Atlas passent de 160 à 159,6 millions. Celles du leader passent de 240 à 220,4 millions.

1. Calculez la part de marché et la part relative d'Atlas pour les deux années.
2. Séparez l'effet marché et l'effet part.
3. Commentez.

<details><summary>Voir le corrigé</summary>

**1)** Part : 160 ÷ 800 = **20 %**, puis 159,6 ÷ 760 = **21 %**. Part relative : 160 ÷ 240 = **0,67**, puis 159,6 ÷ 220,4 = **0,72**.

**2)** Effet marché : −40 × 20 % = **−8 millions**. Effet part : 760 × 1 % = **+7,6 millions**. Total : −0,4 million.

**3)** Les ventes baissent un peu, mais c'est une **bonne performance** : le marché recule de 5 % et Atlas gagne un point de part, en se rapprochant du leader. Le problème vient du marché ; il faut donc chercher de nouveaux usages ou de nouveaux produits.

</details>

### Exercice 5 — Calculer des coefficients saisonniers

Ventes trimestrielles d'un vendeur de fournitures scolaires, en milliers de DH :

| | T1 | T2 | T3 | T4 |
|---|---:|---:|---:|---:|
| 2024 | 300 | 200 | 900 | 600 |
| 2025 | 336 | 240 | 1 056 | 768 |

1. Calculez les coefficients de chaque année, puis leur moyenne.
2. Les ventes de 2026 sont estimées à 2 800. Donnez la prévision par trimestre.

<details><summary>Voir le corrigé</summary>

**1)** Trimestre moyen : 2 000 ÷ 4 = 500 en 2024 ; 2 400 ÷ 4 = 600 en 2025.

| | T1 | T2 | T3 | T4 | Somme |
|---|---:|---:|---:|---:|---:|
| 2024 | 0,60 | 0,40 | 1,80 | 1,20 | 4 |
| 2025 | 0,56 | 0,40 | 1,76 | 1,28 | 4 |
| **Moyenne** | **0,58** | **0,40** | **1,78** | **1,24** | **4** |

**2)** Trimestre moyen : 700. Prévisions : **406 ; 280 ; 1 246 ; 868**. Somme : 2 800. La rentrée concentre 44,5 % des ventes : les commandes aux fournisseurs doivent partir au printemps.

</details>

### Exercice 6 — Cas de synthèse : ouvrir une boutique en ligne

Un fabricant de tapis de Taznakht veut vendre en ligne. Prévisions pour un an : 60 000 visites, 1,2 % de conversion, panier moyen de 1 500 DH, taux de marge sur coût variable de 40 %. Coûts : création du site 70 000 DH, entretien 24 000 DH, publicité 130 000 DH, une personne à mi-temps 48 000 DH.

1. Calculez les commandes, le chiffre d'affaires et le résultat de la première année.
2. Quel taux de conversion permet d'atteindre l'équilibre ?
3. Citez deux avantages, deux risques et deux conseils.

<details><summary>Voir le corrigé</summary>

**1)** Commandes : 60 000 × 1,2 % = **720**. Chiffre d'affaires : 720 × 1 500 = **1 080 000 DH**. Marge : 432 000 DH. Coûts : 272 000 DH. Résultat : **+160 000 DH**.

**2)** Marge par commande : 600 DH. Commandes nécessaires : 272 000 ÷ 600 = 453,3, donc **454**. Taux : 454 ÷ 60 000 = **0,76 %**.

**3)** **Avantages** : contact direct avec les clients du pays et de l'étranger ; pas d'intermédiaire, donc une meilleure marge. **Risques** : retours coûteux pour un produit lourd ; copies par des concurrents. **Conseils** : montrer des photos exactes, avec les dimensions et le certificat d'origine ; présenter clairement la livraison et le droit de retour prévu par la loi 31-08.

</details>
`,
    qcm: [
      { q: "Marché de 250 millions, ventes de l'entreprise 30 millions. La part de marché est :", choix: ["8,3 %", "30 %", "12 %", "7,5 %"], bonne: 2, explication: "30 ÷ 250 = 12 %." },
      { q: "Une étude qualitative cherche surtout :", choix: ["Le pourquoi", "Le combien", "Le prix de revient", "Le nombre de salariés"], bonne: 0, explication: "Elle utilise des entretiens." },
      { q: "Dans quel ordre travaille-t-on ?", choix: ["Positionner, segmenter, cibler", "Cibler, positionner, segmenter", "Positionner, cibler, segmenter", "Segmenter, cibler, positionner"], bonne: 3, explication: "On découpe, on choisit, puis on définit l'image." },
      { q: "Une politique d'écrémage consiste à :", choix: ["Vendre à perte", "Fixer un prix élevé au lancement", "Suivre le concurrent", "Supprimer la publicité"], bonne: 1, explication: "Elle vise d'abord les clients prêts à payer plus." },
      { q: "Prix +5 %, quantités −10 %. L'élasticité est :", choix: ["−2", "−0,5", "2", "0,5"], bonne: 0, explication: "−10 ÷ 5 = −2." },
      { q: "La demande est peu élastique (−0,4). Pour augmenter le chiffre d'affaires, on peut :", choix: ["Baisser le prix", "Ne rien faire", "Supprimer le produit", "Augmenter le prix"], bonne: 3, explication: "Les quantités baissent moins que le prix ne monte." },
      { q: "Le prix psychologique est le prix :", choix: ["Le plus rentable", "Égal au coût", "Accepté par le plus grand nombre", "Du concurrent"], bonne: 2, explication: "Il ne donne pas toujours la marge maximale." },
      { q: "Droite y = 4x + 20. La prévision pour x = 7 est :", choix: ["31", "48", "28", "24"], bonne: 1, explication: "4 × 7 + 20 = 48." },
      { q: "Un coefficient de corrélation de −0,95 indique :", choix: ["Un lien fort de sens contraire", "Aucun lien", "Une erreur de calcul", "Un lien faible"], bonne: 0, explication: "Quand x augmente, y diminue presque régulièrement." },
      { q: "Prévision annuelle 1 200, coefficient du trimestre 1,5. La prévision du trimestre est :", choix: ["1 800", "800", "300", "450"], bonne: 3, explication: "300 × 1,5 = 450." },
      { q: "En B to B, l'entreprise vend :", choix: ["À des ménages", "À l'État seulement", "À d'autres entreprises", "Uniquement en ligne"], bonne: 2, explication: "Les commandes sont moins nombreuses, mais plus grosses." },
      { q: "20 000 visites et 300 commandes. Le taux de conversion est :", choix: ["15 %", "1,5 %", "0,67 %", "3 %"], bonne: 1, explication: "300 ÷ 20 000 = 1,5 %." },
    ],
  },
  11: {
    titre: "Ressources humaines, masse salariale, motivation",
    description: "Gestion des ressources humaines pour le CNAEM ECT : tableau de bord social, masse salariale, GPEC, motivation, intérim et Code du travail, cas corrigés.",
    resume: md`
## L'essentiel — Les ressources humaines

- **Rotation** = [(entrées + sorties) ÷ 2] ÷ effectif du début.
- **Absentéisme** = heures d'absence ÷ heures théoriques.
- **GPEC** : ressources futures, besoins, écart, actions.
- **SMIG 2026** : 17,92 DH l'heure ; durée normale : 44 heures par semaine.
- **Charges patronales** = 8,98 % × brut limité à 6 000 + 12,11 % × brut.
- **Effet niveau** : décembre N ÷ décembre N−1. **Effet masse** : masse N ÷ (12 × décembre N−1).
- **Effet report** : 12 × décembre N ÷ masse N ; (1 + niveau) = (1 + masse) × (1 + report).
- **Noria** : un jeune remplace un ancien. **GVT** : promotions et ancienneté.
- **Herzberg** : hygiène et motivation. **Vroom** : attente × instrumentalité × valence.
- **Heures supplémentaires** : +25 % le jour, +50 % la nuit.
- **Intérim** : surcroît d'activité, 3 mois renouvelables une fois ; jamais pour un poste permanent.
- **Délégués** : dès 10 salariés. **Comité d'entreprise** : dès 50 salariés.
`,
    exercices: md`
### Exercice 2 — Trois effets sur la masse salariale

En décembre 2025, une entreprise de Settat verse 400 000 DH de salaires. En 2026, elle accorde 3 % le 1er mars et 5 % le 1er septembre.

1. Calculez la masse salariale de 2026.
2. Calculez les effets niveau, masse et report.
3. Quelle sera la masse de 2027 sans nouvelle hausse ?

<details><summary>Voir le corrigé</summary>

**1)** Janvier et février : 2 × 400 000 = 800 000. Mars à août : 6 × 412 000 = 2 472 000. Septembre à décembre : 4 × 432 600 = 1 730 400. Total : **5 002 400 DH**.

**2)** Niveau : 432 600 ÷ 400 000 = **+8,15 %**. Masse : 5 002 400 ÷ 4 800 000 = **+4,22 %**. Report : (12 × 432 600) ÷ 5 002 400 = 5 191 200 ÷ 5 002 400 = **+3,77 %**. Contrôle : 1,0422 × 1,0377 = 1,0815.

**3)** **5 191 200 DH**, soit 188 800 DH de plus qu'en 2026.

</details>

### Exercice 3 — Heures supplémentaires, intérim ou CDD ?

Une usine a besoin de 600 heures de travail en plus pendant deux mois. Le salaire horaire est de 25 DH et les charges patronales de 21,09 %.

- Heures supplémentaires de jour, majorées de 25 %.
- Intérim : 45 DH l'heure, tout compris.
- Deux CDD de deux mois, à 191 heures par mois, avec 1 500 DH de frais de recrutement chacun.

1. Calculez le coût de chaque solution.
2. Laquelle conseillez-vous ?

<details><summary>Voir le corrigé</summary>

**1)** Heures supplémentaires : 600 × 25 × 1,25 × 1,2109 = **22 704 DH**. Intérim : 600 × 45 = **27 000 DH**. CDD : 2 × 2 × 191 × 25 × 1,2109 = 23 128 DH, plus 3 000 DH = **26 128 DH**, pour 764 heures payées.

**2)** Les **heures supplémentaires** sont les moins chères et les salariés connaissent déjà le travail. Il faut répartir les 600 heures entre plusieurs volontaires, pour limiter la fatigue et respecter la limite fixée par décret. Si trop peu de salariés acceptent, les CDD sont préférables à l'intérim : ils coûtent un peu moins cher et donnent plus d'heures.

</details>

### Exercice 4 — Prévoir les effectifs

Une entreprise de mécanique prépare 2028 :

| | Ouvriers | Techniciens | Cadres |
|---|---:|---:|---:|
| Effectif actuel | 80 | 20 | 8 |
| Départs en retraite | 9 | 2 | 1 |
| Démissions prévues | 6 | 1 | 0 |
| Besoins en 2028 | 78 | 30 | 10 |

Elle prévoit de promouvoir 5 ouvriers au rang de technicien et 2 techniciens au rang de cadre.

1. Calculez les effectifs disponibles en 2028.
2. Calculez les écarts et proposez un plan.

<details><summary>Voir le corrigé</summary>

**1)** Ouvriers : 80 − 9 − 6 − 5 = **60**. Techniciens : 20 − 2 − 1 + 5 − 2 = **20**. Cadres : 8 − 1 + 2 = **9**.

**2)** Écarts : ouvriers **18**, techniciens **10**, cadres **1**, soit 29 recrutements. Contrôle : besoins 118 − disponibles 89 = 29.

Plan : commencer par les **techniciens**, plus rares, avec des contacts dans les instituts de l'OFPPT et des stages ; former davantage d'ouvriers pour les promouvoir ; organiser la transmission du savoir avant les 12 départs en retraite ; étaler les embauches d'ouvriers selon les commandes.

</details>

### Exercice 5 — Quel salaire pour les vendeurs ?

Un vendeur peut choisir entre deux formules : A, 4 000 DH fixes et 2 % des ventes ; B, 5 500 DH fixes et 1 % des ventes.

1. Pour quel niveau de ventes les deux formules sont-elles égales ?
2. Calculez les salaires pour des ventes de 100 000 et 220 000 DH.
3. Quels sont l'avantage et le risque de la formule A pour l'entreprise ?

<details><summary>Voir le corrigé</summary>

**1)** 4 000 + 0,02 x = 5 500 + 0,01 x, donc x = 1 500 ÷ 0,01 = **150 000 DH**.

**2)** Ventes de 100 000 : A **6 000 DH**, B **6 500 DH**. Ventes de 220 000 : A **8 400 DH**, B **7 700 DH**.

**3)** **Avantage** : le coût suit les ventes, donc le risque est plus faible, et les bons vendeurs sont récompensés. **Risque** : le vendeur peut forcer la vente, négliger le service après-vente ou refuser d'aider ses collègues. On peut ajouter une prime collective et un critère de satisfaction des clients.

</details>

### Exercice 6 — Cas de synthèse : le climat social d'une usine textile

| | 2023 | 2024 | 2025 |
|---|---:|---:|---:|
| Effectif au 1er janvier | 240 | 250 | 236 |
| Entrées | 40 | 30 | 52 |
| Sorties | 30 | 44 | 50 |
| Absentéisme | 4,5 % | 6,2 % | 8,1 % |
| Accidents du travail | 6 | 9 | 14 |

En 2025 : 460 000 heures théoriques ; une heure d'absence coûte 30 DH ; un recrutement coûte 8 000 DH.

1. Calculez le taux de rotation des trois années.
2. Calculez le coût de l'absentéisme et des recrutements de 2025.
3. Un plan de prévention de 200 000 DH ramènerait l'absentéisme à 6,1 %. Est-il rentable ?
4. Rédigez une courte note à la direction.

<details><summary>Voir le corrigé</summary>

**1)** 2023 : 35 ÷ 240 = **14,6 %**. 2024 : 37 ÷ 250 = **14,8 %**. 2025 : 51 ÷ 236 = **21,6 %**.

**2)** Absentéisme : 460 000 × 8,1 % = 37 260 heures, soit **1 117 800 DH**. Recrutements : 52 × 8 000 = **416 000 DH**.

**3)** Heures gagnées : 460 000 × 2 % = 9 200. Gain : 9 200 × 30 = **276 000 DH**, supérieur à 200 000 DH. Le plan est rentable **dès la première année**, de 76 000 DH.

**4)** « **Objet : climat social 2025.** Trois signaux se dégradent ensemble : la rotation atteint 21,6 %, l'absentéisme 8,1 % et les accidents ont plus que doublé en deux ans. Leur coût dépasse 1,5 million de DH par an. La hausse des accidents fait penser à un problème de conditions de travail et de formation des nouveaux. Je propose de lancer le plan de prévention, qui rapporte plus qu'il ne coûte, de confier chaque nouveau salarié à un ancien pendant un mois et de présenter ces mesures au comité d'entreprise. Un point sera fait chaque trimestre sur les trois indicateurs. »

</details>
`,
    qcm: [
      { q: "Effectif au 1er janvier 150, entrées 20, sorties 16. Le taux de rotation est :", choix: ["12 %", "24 %", "13,3 %", "2,7 %"], bonne: 0, explication: "[(20 + 16) ÷ 2] ÷ 150 = 12 %." },
      { q: "Le taux d'absentéisme compare :", choix: ["Les démissions à l'effectif", "Les heures d'absence aux heures théoriques", "Les cadres à l'effectif", "Les retards aux salaires"], bonne: 1, explication: "On le suit par service et par période." },
      { q: "Pour Herzberg, le salaire est surtout :", choix: ["Un facteur de motivation durable", "Sans aucun effet", "Un besoin d'estime", "Un facteur d'hygiène"], bonne: 3, explication: "S'il est insuffisant, il crée du mécontentement." },
      { q: "Selon Vroom, si la récompense n'intéresse pas le salarié :", choix: ["L'attente est nulle", "L'instrumentalité est nulle", "La valence est nulle", "La motivation double"], bonne: 2, explication: "La valence est la valeur donnée à la récompense." },
      { q: "Hausse unique de 6 % le 1er juillet. L'effet masse de l'année est de :", choix: ["6 %", "12 %", "3 %", "0 %"], bonne: 2, explication: "6 % pendant 6 mois sur 12 = 3 %." },
      { q: "Dans le même cas, l'effet niveau est de :", choix: ["6 %", "3 %", "1 %", "12 %"], bonne: 0, explication: "On compare décembre à décembre." },
      { q: "Le remplacement d'un ancien par un jeune moins payé s'appelle :", choix: ["Le GVT", "L'effet report", "L'effet niveau", "L'effet de noria"], bonne: 3, explication: "Il fait baisser la masse salariale." },
      { q: "Brut de 4 000 DH. Les charges patronales (8,98 % et 12,11 %) sont de :", choix: ["359,20 DH", "843,60 DH", "484,40 DH", "1 023,20 DH"], bonne: 1, explication: "4 000 × 21,09 % = 843,60." },
      { q: "Les heures supplémentaires faites entre 6 h et 21 h un jour ouvrable sont majorées de :", choix: ["25 %", "50 %", "100 %", "10 %"], bonne: 0, explication: "Article 201 du Code du travail." },
      { q: "Pour un surcroît d'activité, une mission d'intérim dure au maximum :", choix: ["Un mois", "Un an", "Trois mois, renouvelables une fois", "Deux ans"], bonne: 2, explication: "Article 500 du Code du travail." },
      { q: "Le comité d'entreprise est créé à partir de :", choix: ["10 salariés", "20 salariés", "100 salariés", "50 salariés"], bonne: 3, explication: "Article 464 ; les délégués sont élus dès 10 salariés." },
      { q: "La première étape d'un recrutement est de :", choix: ["Faire passer des tests", "Définir le poste et le profil", "Signer le contrat", "Publier l'annonce"], bonne: 1, explication: "Sans profil clair, on ne peut pas trier les candidatures." },
    ],
  },
};

export default chapitres;
