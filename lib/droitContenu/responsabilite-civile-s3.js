// Responsabilité civile (Droit S3) — compléments par chapitre : description SEO, résumé, exercices 2 et 3, QCM.
const md = String.raw;

const chapitres = {
  1: {
    titre: "La responsabilité civile : notion, fonctions et sources",
    description: "Responsabilité civile en droit marocain : civile et pénale, contractuelle et délictuelle, non-cumul, fonctions, sources du DOC et lois spéciales.",
    resume: md`
## L'essentiel — Notion, fonctions et sources

- **Responsabilité civile** : obligation de réparer le dommage causé à autrui par son fait, par le fait d'autrui ou des choses.
- DOC : **délits et quasi-délits** (articles 77 à 106) et **produits défectueux** (106-1 à 106-14, loi 24-09) ; inexécution du contrat : articles 263 et suivants.
- Civile ≠ pénale : réparer un dommage / punir une infraction ; l'assurance couvre la première, jamais la peine.
- **Contractuelle** (contrat valable, dommage né de son inexécution) ≠ **délictuelle** (aucun contrat) ; principe enseigné : **non-cumul**.
- Délictuel : clause contraire **sans effet** (articles 77 et 78) ; contractuel : clause valable sauf dol ou faute lourde (article 232).
- Fonctions : indemniser, prévenir, répartir les risques (assurance obligatoire, Fonds de garantie), sanctionner moralement (article 98).
- Sources : DOC, dahir du 2 octobre 1984 (loi 70-24), loi 17-99, loi 18-12, loi 11-03, loi 58-25 (procédure civile), jurisprudence.
- Plan d'analyse : contrat ? loi spéciale ? fondement du DOC ; fait générateur, dommage, causalité ; exonération ; action.
`,
    exercices: md`
### Exercice 2 — Contractuelle ou délictuelle ?

Qualifiez la responsabilité : 1) un client glisse sur le sol mouillé d'un supermarché de Rabat ; 2) un garagiste rend une voiture dont les freins, qu'il devait réparer, lâchent et blessent le propriétaire ; 3) les mêmes freins blessent un piéton ; 4) un plombier inonde l'appartement du dessous en réparant celui de son client.

<details><summary>Voir le corrigé</summary>

1) Au moment de la chute, aucun contrat de vente n'est encore formé (le client n'est pas passé en caisse) : le terrain délictuel s'impose, et l'article 88 est le plus favorable (sol mouillé, chose sous la garde du magasin, anormalité du sol). 2) Contractuelle : le dommage résulte de la mauvaise exécution du contrat de réparation. 3) Délictuelle : le piéton est un tiers ; il agit contre le gardien de la voiture (article 88) ou contre le garagiste fautif (article 78) ; les dommages corporels causés par le véhicule relèvent du dahir de 1984. 4) Délictuelle envers le voisin (tiers au contrat), contractuelle envers le client.

</details>

### Exercice 3 — Dissertation : plan détaillé

Proposez un plan pour le sujet : « De la faute au risque : l'évolution de la responsabilité civile au Maroc ».

<details><summary>Voir le corrigé</summary>

I. Un système fondé sur la faute en 1913 : A. La faute prouvée, principe des articles 77 et 78 (définition, appréciation, discernement) ; B. Des présomptions déjà présentes (articles 85, 86, 88, 89). II. Le développement de régimes fondés sur le risque et l'indemnisation : A. Les responsabilités de plein droit (produits défectueux, loi 24-09 ; exploitants, loi 11-03, article 63) ; B. L'indemnisation organisée par la loi (dahir du 2 octobre 1984 réformé en 2026, accidents du travail, assurance obligatoire et Fonds de garantie). Conclusion : limites (aléa thérapeutique non indemnisé, rédaction de l'article 85).

</details>
`,
    qcm: [
      { q: "Le DOC traite de la responsabilité délictuelle principalement aux articles :", choix: ["1 à 76", "77 à 106", "263 à 268", "387 à 392"], bonne: 1, explication: "Délits et quasi-délits, complétés par les articles 106-1 à 106-14." },
      { q: "Le délit civil de l'article 77 suppose :", choix: ["Une infraction pénale", "Un fait commis sciemment et volontairement", "Une simple négligence", "Un contrat"], bonne: 1, explication: "La négligence relève du quasi-délit (article 78)." },
      { q: "En matière délictuelle, une clause écartant la responsabilité est :", choix: ["Valable", "Valable sauf faute lourde", "Sans effet", "Valable entre commerçants"], bonne: 2, explication: "Articles 77 et 78 : toute stipulation contraire est sans effet." },
      { q: "En matière contractuelle, on ne peut s'exonérer d'avance :", choix: ["De toute faute", "De sa faute lourde ou de son dol", "D'une faute légère", "D'aucune faute"], bonne: 1, explication: "Article 232 du DOC." },
      { q: "La loi qui a introduit la responsabilité du fait des produits défectueux dans le DOC est la loi :", choix: ["24-09", "31-08", "17-99", "70-03"], bonne: 0, explication: "Loi relative à la sécurité des produits et des services (2011)." },
      { q: "Le principe du non-cumul signifie que :", choix: ["La victime choisit librement son régime", "Entre contractants, le régime contractuel s'impose pour l'inexécution", "On ne peut jamais agir contre un cocontractant", "La responsabilité pénale exclut la civile"], bonne: 1, explication: "Principe enseigné, avec des limites." },
      { q: "Le tiers victime de l'inexécution d'un contrat agit sur le terrain :", choix: ["Contractuel", "Délictuel", "Pénal uniquement", "Administratif"], bonne: 1, explication: "Il n'est pas partie au contrat." },
      { q: "L'assurance est impossible pour :", choix: ["La responsabilité civile automobile", "Une peine d'amende", "La responsabilité d'un médecin", "La responsabilité d'un commerçant"], bonne: 1, explication: "Nul ne peut s'assurer contre une peine." },
      { q: "Le régime des accidents de la circulation résulte :", choix: ["Du DOC de 1913", "Du dahir portant loi du 2 octobre 1984", "De la loi 18-12", "Du Code de commerce"], bonne: 1, explication: "Réformé par la loi 70-24 en 2026." },
      { q: "Quand une loi spéciale s'applique à un dommage :", choix: ["Elle est ignorée au profit du DOC", "Elle prime le droit commun", "Elle ne vaut qu'au pénal", "La victime doit prouver une faute"], bonne: 1, explication: "Le spécial déroge au général." },
    ],
  },
  2: {
    titre: "La faute : fondement de la responsabilité du fait personnel",
    description: "La faute en droit marocain : articles 77 et 78 du DOC, appréciation in abstracto, abus de droit, troubles de voisinage, concurrence déloyale, discernement.",
    resume: md`
## L'essentiel — La faute

- **Article 77** : fait volontaire et conscient, sans autorité de la loi, cause directe du dommage (délit civil).
- **Article 78** : faute sans intention de nuire : omettre ce qu'on devait faire ou faire ce qu'on devait éviter (quasi-délit).
- Appréciation **in abstracto** : personne prudente et diligente, mêmes circonstances, qualité professionnelle prise en compte.
- En délictuel, **la faute la plus légère suffit** ; la gravité joue sur l'évaluation (article 98) et pour l'agent public (article 80).
- **Abus de droit** (article 94) : intention de nuire, ou dommage notable évitable sans inconvénient grave.
- **Voisinage** (articles 91 et 92) : action contre les établissements insalubres ou incommodes, malgré l'autorisation ; pas pour les incommodités ordinaires.
- Fautes spéciales : renseignements (82), conseils (83 : tromperie, faute lourde professionnelle, garantie), **concurrence déloyale** (84 ; loi 17-97, articles 184 et 185).
- **Discernement** : mineur et insensé sans discernement non responsables (96), ivresse volontaire sans effet, involontaire exonère si prouvée (93).
`,
    exercices: md`
### Exercice 2 — Faute ou pas faute ?

Dites s'il y a faute : 1) un huissier saisit les meubles d'un débiteur en exécution d'un jugement ; 2) un propriétaire de Meknès élève un mur sans utilité pour priver son voisin de vue ; 3) un médecin conduit à 90 km/h en ville pour se rendre à une urgence ; 4) un conducteur ivre, qui avait bu volontairement, renverse un piéton.

<details><summary>Voir le corrigé</summary>

1) Pas de faute : il agit avec l'autorité de la loi (article 77). 2) Abus de droit : exercice d'un droit dans l'intention de nuire (article 94). 3) Faute : un conducteur prudent, même pressé, respecte les limitations ; l'urgence ne l'autorise pas à mettre autrui en danger (Code de la route, loi 52-05). 4) Faute : l'ivresse volontaire n'empêche pas la responsabilité civile (article 93).

</details>

### Exercice 3 — La boulangerie de la médina

Une boulangerie autorisée de la médina de Fès fait fonctionner son four de 4 heures à 7 heures du matin. Un voisin se plaint de la fumée et du bruit. Un autre voisin, installé dans une résidence neuve à côté d'une autre boulangerie, se plaint d'odeurs de fuel et de vibrations la nuit entière. Quelle suite donner à chaque plainte ?

<details><summary>Voir le corrigé</summary>

Premier voisin : la fumée et le bruit d'un four de boulangerie aux heures habituelles, dans un quartier commerçant de la médina, relèvent des incommodités ordinaires du voisinage qui ne dépassent pas la mesure ordinaire (article 92) : pas de suppression ; on peut seulement demander des aménagements si un excès est prouvé. Second voisin : des odeurs de fuel et des vibrations toute la nuit dépassent la mesure ordinaire ; l'article 91 permet d'exiger les changements nécessaires (filtre, isolation, horaires), voire la suppression, malgré l'autorisation administrative, et des dommages-intérêts.

</details>
`,
    qcm: [
      { q: "Selon l'article 78, la faute consiste :", choix: ["Seulement à agir avec intention de nuire", "À omettre ce qu'on devait faire ou faire ce qu'on devait éviter", "À violer un contrat", "À commettre une infraction"], bonne: 1, explication: "Sans intention de causer un dommage." },
      { q: "La faute s'apprécie en principe :", choix: ["D'après les habitudes de l'auteur", "Par rapport à une personne prudente placée dans les mêmes circonstances", "D'après l'avis de la victime", "Uniquement selon le Code pénal"], bonne: 1, explication: "Appréciation in abstracto." },
      { q: "En matière délictuelle, la responsabilité est engagée par :", choix: ["Seulement une faute lourde", "Seulement un dol", "Même une faute légère", "Seulement une infraction"], bonne: 2, explication: "La gravité joue sur l'évaluation." },
      { q: "L'abus de droit est prévu par l'article :", choix: ["88", "91", "94", "98"], bonne: 2, explication: "Intention de nuire ou dommage notable évitable." },
      { q: "Selon l'article 91, l'autorisation administrative d'un établissement incommode :", choix: ["Empêche toute action des voisins", "Ne fait pas obstacle à l'action des voisins", "Oblige les voisins à saisir le juge administratif", "Supprime le droit à dommages-intérêts"], bonne: 1, explication: "Les voisins peuvent demander suppression ou changements." },
      { q: "La fumée ordinaire d'une cheminée :", choix: ["Engage toujours la responsabilité", "Relève des obligations ordinaires du voisinage", "Est une infraction", "Justifie la démolition"], bonne: 1, explication: "Article 92." },
      { q: "Un simple conseil engage son auteur notamment s'il :", choix: ["Est donné gratuitement", "A été donné dans le but de tromper", "Est donné oralement", "Est suivi"], bonne: 1, explication: "Article 83 : tromperie, faute lourde professionnelle, garantie." },
      { q: "Le mineur répond de son fait s'il :", choix: ["A plus de 18 ans", "Possède le discernement nécessaire", "Est émancipé seulement", "A un patrimoine"], bonne: 1, explication: "Article 96." },
      { q: "L'ivresse volontaire :", choix: ["Exonère totalement", "N'empêche pas la responsabilité civile", "Réduit de moitié l'indemnité", "Transfère la responsabilité au vendeur d'alcool"], bonne: 1, explication: "Article 93 ; l'ivresse involontaire exonère si elle est prouvée." },
      { q: "La loi 17-97 qui définit l'acte de concurrence déloyale est relative :", choix: ["À la protection du consommateur", "À la propriété industrielle", "Aux sociétés anonymes", "Au commerce électronique"], bonne: 1, explication: "Articles 184 et 185." },
    ],
  },
  3: {
    titre: "Les responsabilités sans faute prouvée",
    description: "Fait d'autrui (art. 85 et 85 bis), choses sous la garde (art. 88), animaux, ruine des bâtiments, produits défectueux (loi 24-09) et loi 11-03 au Maroc.",
    resume: md`
## L'essentiel — Responsabilités sans faute prouvée

- **Article 85** : père, et mère après son décès (enfant mineur habitant avec eux, sauf preuve qu'ils n'ont pu empêcher le fait) ; **commettants** (faute du préposé dans ses fonctions, sans preuve contraire prévue) ; artisans ; gardiens d'insensés.
- **Article 85 bis** : enseignants ; faute prouvée ; **État substitué** à l'enseignant public ; tribunal de première instance ; **3 ans**.
- **Article 88** : gardien d'une chose, cause directe ; exonération seulement si **tout fait pour empêcher le dommage ET** cas fortuit, force majeure ou faute de la victime.
- **Garde** : usage, direction, contrôle ; propriétaire présumé gardien.
- **Article 86** : animaux ; exonération par précautions **OU** cause étrangère. Article 87 : animaux sauvages provenant d'un fonds.
- **Article 89** : ruine par vétusté, défaut d'entretien, vice de construction ; article 90 : action préventive.
- **Produits défectueux** (106-1 à 106-14) : producteur et importateur ; défaut = sécurité légitimement attendue ; distributeur si producteur inconnu (15 jours) ; normes non exonératoires ; risque de développement ; clauses interdites.
- **Loi 11-03, article 63** : exploitants d'installations classées, hydrocarbures et substances dangereuses responsables sans faute ; limitation avec caution (64 à 66).
`,
    exercices: md`
### Exercice 2 — Le chauffeur de la société de livraison

Un chauffeur-livreur salarié d'une société de Casablanca utilise, un dimanche et à l'insu de son employeur, la camionnette de la société pour transporter des meubles de son cousin. Il renverse un scooter (dommages matériels seulement). Le motard peut-il agir contre la société ?

<details><summary>Voir le corrigé</summary>

Sur l'article 85 (commettant) : le dommage n'a pas été causé dans les fonctions auxquelles le préposé était employé (usage personnel, un dimanche, à l'insu de l'employeur) : la société n'en répond pas à ce titre. Sur l'article 88 : la société propriétaire est présumée gardienne, mais le chauffeur, qui avait l'usage, la direction et le contrôle de la camionnette à des fins personnelles, à l'insu du propriétaire, peut être considéré comme gardien au moment de l'accident. Le motard agira donc contre le chauffeur (article 88 ou 78) pour ses dommages matériels (droit commun, le dahir de 1984 ne couvrant que les dommages corporels) et, selon les clauses du contrat d'assurance, contre l'assureur du véhicule.

</details>

### Exercice 3 — Le chien et la porte vitrée

1) Le chien de M. Amrani, tenu en laisse, mord un enfant qui l'a frappé avec un bâton. 2) Une cliente traverse la porte vitrée transparente d'une agence bancaire, non signalée, et se blesse. Les gardiens sont-ils responsables ?

<details><summary>Voir le corrigé</summary>

1) Article 86 : M. Amrani s'exonère s'il prouve soit qu'il a pris les précautions nécessaires (laisse), soit la faute de la victime (l'enfant a frappé le chien) ; les conditions étant alternatives, il a de bonnes chances d'être exonéré, sauf discussion sur le discernement de l'enfant et la surveillance par ses parents. 2) Article 88 : la porte est une chose inerte ; la victime doit montrer son rôle actif, ici son anormalité (vitre transparente non signalée). La banque gardienne ne s'exonère qu'en prouvant à la fois qu'elle a tout fait pour empêcher le dommage et une cause étrangère : l'absence de signalisation l'en empêche ; elle est responsable.

</details>
`,
    qcm: [
      { q: "Selon l'article 85, le commettant répond du dommage causé par son préposé :", choix: ["En toutes circonstances", "Dans les fonctions auxquelles il l'a employé", "Seulement s'il a donné un ordre fautif", "Seulement en cas d'infraction"], bonne: 1, explication: "Lien avec les fonctions exigé." },
      { q: "Le père s'exonère de la responsabilité du fait de son enfant mineur s'il prouve :", choix: ["Que l'enfant était majeur", "Qu'il n'a pu empêcher le fait", "Qu'il était assuré", "Que l'enfant n'avait pas de patrimoine"], bonne: 1, explication: "Article 85." },
      { q: "Pour un enseignant de l'école publique, l'article 85 bis prévoit :", choix: ["Une responsabilité personnelle de plein droit", "La substitution de la responsabilité de l'État", "Une compétence du tribunal de commerce", "Une prescription de 20 ans"], bonne: 1, explication: "Action en 3 ans devant le tribunal de première instance." },
      { q: "À l'article 88, le gardien d'une chose s'exonère s'il prouve :", choix: ["Son absence de faute", "Qu'il a tout fait pour empêcher le dommage et une cause étrangère", "Qu'il n'est pas propriétaire seulement", "Que la chose était inerte"], bonne: 1, explication: "Conditions cumulatives." },
      { q: "La garde d'une chose se définit par :", choix: ["La propriété uniquement", "Les pouvoirs d'usage, de direction et de contrôle", "La possession d'une facture", "L'assurance de la chose"], bonne: 1, explication: "Le propriétaire est seulement présumé gardien." },
      { q: "À l'article 86, les conditions d'exonération du gardien d'un animal sont :", choix: ["Cumulatives", "Alternatives", "Inexistantes", "Réservées aux animaux sauvages"], bonne: 1, explication: "Précautions nécessaires ou cause étrangère." },
      { q: "La ruine d'un bâtiment due à un défaut d'entretien engage en principe :", choix: ["L'architecte seulement", "Le propriétaire", "La commune", "Le locataire en toute hypothèse"], bonne: 1, explication: "Article 89, sauf personne tenue de l'entretien." },
      { q: "Est assimilé à un producteur pour les produits défectueux :", choix: ["Le transporteur", "L'importateur", "Le consommateur", "Le banquier"], bonne: 1, explication: "Article 106-5." },
      { q: "Le distributeur d'un produit dont le producteur est inconnu échappe à la responsabilité s'il désigne son fournisseur dans un délai de :", choix: ["8 jours", "15 jours", "30 jours", "60 jours"], bonne: 1, explication: "Article 106-6." },
      { q: "La conformité d'un produit aux normes existantes :", choix: ["Exonère toujours le producteur", "N'empêche pas sa responsabilité", "Réduit l'indemnité de moitié", "Transfère la responsabilité à l'État"], bonne: 1, explication: "Article 106-8." },
    ],
  },
  4: {
    titre: "Le dommage réparable et le lien de causalité",
    description: "Dommage matériel, corporel et moral, perte de chance, victimes par ricochet, cause directe, solidarité (art. 99-100) et force majeure (art. 95 du DOC).",
    resume: md`
## L'essentiel — Dommage et causalité

- Sans **dommage**, pas de responsabilité civile ; DOC : dommage **matériel** et **moral** (articles 77 et 78).
- Dommage matériel : **perte effective**, **dépenses nécessaires**, **gains manqués** dans la mesure normale (article 98).
- Dommage **corporel** : postes patrimoniaux (frais, revenus) et extrapatrimoniaux (souffrances, esthétique, affection).
- Caractères : **certain** (actuel ou futur certain), **direct**, **personnel**, **légitime** ; dommage éventuel exclu.
- **Perte de chance** réelle et sérieuse : on répare une fraction du résultat espéré.
- **Victimes par ricochet** : perte de ressources et préjudice d'affection des proches.
- Causalité : **cause directe** ; causalité adéquate plutôt qu'équivalence des conditions ; preuve à la charge de la victime.
- **Solidarité** : auteurs agissant de concert (99) ; auteur indéterminé parmi plusieurs (100) ; recours entre coresponsables ; succession tenue (105).
- Exonération : **force majeure** non précédée ni accompagnée d'un fait du défendeur (95 ; définition à l'article 269) ; faute de la victime (totale ou partage) ; fait d'un tiers ; **légitime défense** contre une agression imminente et injuste.
`,
    exercices: md`
### Exercice 2 — Les pierres du pont

Trois adolescents de 17 ans jettent ensemble des pierres d'un pont sur l'autoroute Rabat-Casablanca. Une pierre brise le pare-brise d'un automobiliste, blessé ; on ignore lequel l'a lancée. Contre qui la victime peut-elle agir et pour quel montant ?

<details><summary>Voir le corrigé</summary>

Les trois ont agi de concert : chacun est tenu solidairement des conséquences (article 99) ; de plus, l'auteur réel ne peut être déterminé (article 100). La victime peut réclamer la totalité à l'un quelconque d'entre eux, ou plutôt à leurs pères, civilement responsables de leurs enfants mineurs habitant avec eux (article 85). Celui qui paie se retourne contre les autres pour leur part. L'indemnité couvre l'intégralité du dommage : pare-brise, frais médicaux, ITT, souffrances.

</details>

### Exercice 3 — Force majeure ?

Qualifiez : 1) une tempête annoncée trois jours avant par la météo fait tomber l'enseigne mal fixée d'un magasin sur un passant ; 2) un séisme d'une intensité exceptionnelle fait tomber une enseigne parfaitement fixée ; 3) un piéton se jette volontairement sous un camion qui roulait normalement.

<details><summary>Voir le corrigé</summary>

1) Pas de force majeure : l'événement était prévisible et le défaut de fixation est un fait imputable au gardien qui a accompagné le dommage (article 95). 2) Force majeure possible : événement imprévisible, irrésistible et extérieur, sans fait imputable au gardien (enseigne bien fixée) : exonération (articles 88 et 95). 3) La faute de la victime, imprévisible et irrésistible pour le conducteur, présente les caractères de la force majeure : exonération totale du gardien selon le droit commun ; pour les dommages corporels, le dahir de 1984 tient compte de la part de responsabilité (article 1er ter).

</details>
`,
    qcm: [
      { q: "Un dommage simplement éventuel est :", choix: ["Réparable intégralement", "Non réparable", "Réparable à moitié", "Réparable s'il est moral"], bonne: 1, explication: "Le dommage doit être certain." },
      { q: "La perte de chance est réparée :", choix: ["Par la totalité du gain espéré", "Par une fraction mesurée selon la probabilité perdue", "Jamais", "Seulement au pénal"], bonne: 1, explication: "La chance doit être réelle et sérieuse." },
      { q: "Selon l'article 98, le dommage délictuel comprend :", choix: ["Seulement la perte effective", "La perte effective, les dépenses nécessaires et les gains manqués", "Seulement le dommage moral", "Une amende civile"], bonne: 1, explication: "Gains manqués dans la mesure normale." },
      { q: "Le préjudice d'affection des proches d'une victime décédée est un dommage :", choix: ["Matériel", "Par ricochet, moral", "Contractuel", "Non réparable au Maroc"], bonne: 1, explication: "Il est personnel aux proches." },
      { q: "Le DOC exige que le fait soit :", choix: ["Une cause quelconque", "La cause directe du dommage", "La seule cause possible", "Une infraction"], bonne: 1, explication: "Articles 77, 78 et 88." },
      { q: "Plusieurs personnes ayant agi de concert sont tenues :", choix: ["Chacune pour sa part", "Solidairement", "Seulement la plus fautive", "Aucune si l'auteur est inconnu"], bonne: 1, explication: "Article 99." },
      { q: "L'article 100 étend la solidarité au cas où :", choix: ["La victime est mineure", "On ne peut déterminer l'auteur réel parmi plusieurs", "L'auteur est insolvable", "Le dommage est moral"], bonne: 1, explication: "Ou la proportion de chacun." },
      { q: "La force majeure de l'article 95 ne doit pas avoir été :", choix: ["Imprévisible", "Précédée ni accompagnée d'un fait imputable au défendeur", "Naturelle", "Extérieure"], bonne: 1, explication: "Texte de l'article 95." },
      { q: "La faute de la victime qui n'a pas les caractères de la force majeure entraîne :", choix: ["Une exonération totale", "Un partage de responsabilité", "Aucun effet", "Une amende"], bonne: 1, explication: "L'indemnité est réduite." },
      { q: "La légitime défense de l'article 95 suppose une agression :", choix: ["Passée", "Imminente et injuste", "Verbale seulement", "Contre un bien public"], bonne: 1, explication: "Contre la personne ou les biens de soi ou d'autrui." },
    ],
  },
  5: {
    titre: "L'action en réparation et l'indemnisation",
    description: "Réparation intégrale, juge compétent, action civile devant le juge pénal, prescription de l'article 106 du DOC (loi 04-19 : 5 et 20 ans), clauses et assurance.",
    resume: md`
## L'essentiel — L'action en réparation

- **Réparation intégrale** : tout le dommage, rien que le dommage ; évaluation au jour du jugement ; article 98 : appréciation différente selon faute ou dol.
- Modes : **en nature** (démolition, suppression, remise en état) ou **par équivalent** (capital ou rente).
- Demandeurs : victime, héritiers, victimes par ricochet ; défendeurs : auteur, civilement responsable, succession (105), assureur, Fonds de garantie.
- Juges : tribunal de première instance ; tribunal de commerce (loi 58-25, article 35) ; juge pénal (partie civile) ; tribunal administratif (loi 58-25, article 38).
- Le juge civil **sursoit à statuer** tant que l'action publique n'est pas jugée ; l'acquittement n'exclut pas une responsabilité sans faute.
- **Article 106 (loi 04-19, 2019)** : **5 ans** à compter de la connaissance du dommage et du responsable ; **15 ans** pour l'explosion de mines ; **20 ans au plus** à compter du dommage.
- Délais spéciaux : 3 ans (85 bis), 5 ans (dahir de 1984). Suspension (378 à 380), interruption (381).
- Clauses délictuelles **sans effet** (77, 78, 106-13) ; pas d'assurance de la faute intentionnelle ; **transaction** (1098 et suivants).
`,
    exercices: md`
### Exercice 2 — Calcul de prescription

Un commerçant de Fès découvre le 2 avril 2025 que son entrepôt a été pollué, depuis 2022, par les fuites d'une citerne de son voisin, ce qu'un laboratoire confirme le 15 juin 2025. Jusqu'à quand peut-il agir ? Même question si la pollution date de 2004.

<details><summary>Voir le corrigé</summary>

Article 106 (loi 04-19) : 5 ans à compter de la connaissance du dommage et du responsable. Il connaît le dommage le 2 avril 2025 mais le responsable n'est établi que le 15 juin 2025 : il peut agir jusqu'au 15 juin 2030, sauf interruption. Si la pollution date de 2004 et que le dommage s'est produit en 2004, le délai butoir de 20 ans à compter du dommage a expiré en 2024 : l'action est prescrite malgré la découverte tardive (on peut discuter de la date du dommage si la pollution s'est poursuivie). Il faut aussi examiner le régime de la loi 11-03 si la citerne contient des hydrocarbures (article 63).

</details>

### Exercice 3 — Juge civil ou juge pénal ?

Rachid est blessé lors d'une bagarre provoquée par Nabil, poursuivi pour coups et blessures. Rachid assigne Nabil devant le tribunal de première instance en réparation. Nabil demande au juge de surseoir. Le juge doit-il le faire ? Quelle autre voie avait Rachid ?

<details><summary>Voir le corrigé</summary>

Oui : l'action publique étant engagée pour les mêmes faits, le juge civil doit surseoir à statuer jusqu'à la décision pénale définitive (le criminel tient le civil en l'état) ; la décision pénale s'imposera à lui sur l'existence des faits et la culpabilité. Rachid pouvait se constituer partie civile devant la juridiction pénale, qui aurait statué dans le même jugement sur la peine et sur les dommages-intérêts.

</details>
`,
    qcm: [
      { q: "La réparation intégrale signifie :", choix: ["Réparer selon la gravité de la faute", "Réparer tout le dommage et rien que le dommage", "Réparer le double du dommage", "Réparer forfaitairement"], bonne: 1, explication: "La victime ne doit ni perdre ni s'enrichir." },
      { q: "Le dommage est évalué :", choix: ["Au jour du fait", "Au jour du jugement", "Au jour de la plainte", "À une date fixée par décret"], bonne: 1, explication: "Pour tenir compte de l'évolution du dommage et des prix." },
      { q: "Depuis la loi 04-19, l'action délictuelle se prescrit par :", choix: ["3 ans et 15 ans au plus", "5 ans à compter de la connaissance et 20 ans au plus", "15 ans dans tous les cas", "1 an"], bonne: 1, explication: "Article 106, texte arabe officiel." },
      { q: "L'action en réparation des dommages dus à l'explosion de mines se prescrit par :", choix: ["5 ans", "10 ans", "15 ans", "30 ans"], bonne: 2, explication: "Exception ajoutée par la loi 04-19." },
      { q: "Le délai de 5 ans de l'article 106 court à partir :", choix: ["Du fait dommageable", "De la connaissance du dommage et du responsable", "Du jugement pénal", "De la mise en demeure"], bonne: 1, explication: "Le délai de 20 ans court du dommage." },
      { q: "Le dommage causé par l'activité d'une personne publique relève en principe :", choix: ["Du tribunal de commerce", "Du tribunal administratif", "De la Cour des comptes", "Du juge de proximité"], bonne: 1, explication: "Article 38 de la loi 58-25." },
      { q: "Quand l'action publique est engagée, le juge civil saisi de l'action en réparation :", choix: ["Statue immédiatement", "Sursoit à statuer", "Se déclare incompétent", "Renvoie au tribunal administratif"], bonne: 1, explication: "Le criminel tient le civil en l'état." },
      { q: "La prescription est interrompue notamment par :", choix: ["Une lettre simple sans date certaine", "Une demande judiciaire ou extrajudiciaire ayant date certaine", "Le silence du débiteur", "Le décès de la victime"], bonne: 1, explication: "Article 381 du DOC." },
      { q: "La transaction est définie par l'article :", choix: ["77", "106", "1098", "769"], bonne: 2, explication: "Contrat qui termine ou prévient une contestation." },
      { q: "Un panneau « nous déclinons toute responsabilité » dans un parking :", choix: ["Exonère le gardien", "Est sans effet en matière délictuelle", "Vaut transaction", "Transfère le risque à l'assureur"], bonne: 1, explication: "Articles 77 et 78." },
    ],
  },
  6: {
    titre: "Les accidents de la circulation : le dahir du 2 octobre 1984",
    description: "Indemnisation des accidents de la route au Maroc : dahir du 2 octobre 1984 et loi 70-24, capital de référence, IPP, ayants droit, offre en 60 jours.",
    resume: md`
## L'essentiel — Accidents de la circulation

- **Dahir portant loi n° 1-84-177 du 2 octobre 1984**, réformé par la **loi 70-24** (dahir n° 1-26-02 du 22 janvier 2026).
- Champ : **dommages corporels** causés à des tiers par un véhicule à moteur soumis à l'assurance obligatoire, un véhicule lié à une voie ferrée ou un véhicule électrique ; dommages **matériels** : droit commun (article 27).
- **Partage** selon la responsabilité, sauf frais funéraires, transport de la dépouille et préjudice d'affection (article 1er ter).
- Revenu : net d'impôt des 12 derniers mois, preuve libre ; à défaut, **minimum** du tableau ; étudiants : 1,5 / 2 / 3 fois le minimum.
- ITT = revenu annuel × jours / 365 ; **indemnité principale = capital de référence × taux d'IPP** ; point au moins égal au cinquième du minimum.
- Complémentaires : tierce personne 50 % et pretium doloris 5 / 7 / 10 % du capital au **revenu minimum** ; esthétique, carrière, scolarité : % du capital **de la victime**.
- Décès : conjoint 25 % ; enfant 25 / 20 / 15 / 10 % selon l'âge (30 % si handicapé) ; ascendant 10 % ; réduction (12) ou augmentation (13) proportionnelle ; affection : 2 fois le minimum pour le conjoint, 1,5 fois pour les autres.
- Procédure : médecin de l'assureur en 5 jours, rapport en 15 jours, **offre en 60 jours** (silence = refus), réponse en 30 jours, **paiement en 35 jours** ; pénalité jusqu'à 50 % ; prescription **5 ans**.
`,
    exercices: md`
### Exercice 2 — L'étudiante en master

Salma, 23 ans, étudiante en master sans revenu, est blessée par un tramway à Casablanca : IPP 10 %, interruption quasi définitive de scolarité. On suppose : minimum annuel du tableau 12 000 DH ; capital de référence pour 23 ans et 36 000 DH = 300 000 DH (valeurs fictives). Calculez l'indemnité principale et l'indemnité pour interruption de scolarité.

<details><summary>Voir le corrigé</summary>

Le tramway est un véhicule lié à une voie ferrée : le dahir s'applique (article 1er). Salma, en master, a un revenu fictif de 3 fois le minimum : 3 × 12 000 = 36 000 DH (article 8). Capital de référence : 300 000 DH. Indemnité principale : 300 000 × 10 % = 30 000 DH. Interruption quasi définitive de scolarité : 15 % du capital de référence de la victime = 45 000 DH. Total de ces deux postes : 75 000 DH, auxquels s'ajoutent les frais médicaux et, le cas échéant, le pretium doloris.

</details>

### Exercice 3 — Le silence de l'assureur

Après consolidation, Ahmed envoie le 1er février sa demande complète à l'assureur. Le 15 avril, il n'a reçu aucune offre. Que peut-il faire et dans quel délai ? Que risque l'assureur ?

<details><summary>Voir le corrigé</summary>

L'assureur avait 60 jours à compter de la réception des pièces pour notifier une offre ou un refus (article 19) ; son silence au-delà vaut refus. Ahmed peut saisir le tribunal ; il dispose de 5 ans à compter de l'expiration du délai de 60 jours (article 23). Si une créance certaine et liquide n'est pas payée, l'assureur doit des dommages-intérêts dans la limite de 50 % des sommes retenues (article 21) et s'expose aux sanctions de l'ACAPS (article 22). Ahmed peut aussi adresser une réclamation à l'ACAPS.

</details>
`,
    qcm: [
      { q: "Le dahir du 2 octobre 1984 a été réformé par la loi :", choix: ["04-19", "70-24", "17-99", "24-09"], bonne: 1, explication: "Dahir n° 1-26-02 du 22 janvier 2026." },
      { q: "Le dahir de 1984 s'applique :", choix: ["Aux dommages matériels et corporels", "Aux seuls dommages corporels", "Aux seuls dommages matériels", "Aux accidents du travail"], bonne: 1, explication: "Article 27 : dommages matériels exclus." },
      { q: "Ne sont jamais réduits par la faute de la victime :", choix: ["Les frais médicaux", "Le préjudice d'affection et les frais funéraires", "L'indemnité principale", "L'ITT"], bonne: 1, explication: "Article 1er ter." },
      { q: "L'indemnité principale d'IPP est égale à :", choix: ["Salaire × jours / 365", "Capital de référence × taux d'IPP", "Deux fois le minimum", "Un forfait fixé par le juge"], bonne: 1, explication: "Article 9." },
      { q: "Le pretium doloris « important » est indemnisé à :", choix: ["5 %", "7 %", "10 %", "15 %"], bonne: 1, explication: "Du capital correspondant à l'âge et au revenu minimum." },
      { q: "Un étudiant en licence sans revenu est réputé percevoir :", choix: ["Le minimum", "1,5 fois le minimum", "2 fois le minimum", "3 fois le minimum"], bonne: 2, explication: "Article 8 ; 3 fois en master ou doctorat." },
      { q: "La part du conjoint dans la perte de ressources est de :", choix: ["10 %", "15 %", "25 %", "50 %"], bonne: 2, explication: "Article 11 ; 40 % au plus pour l'ensemble des veuves." },
      { q: "Si les parts des ayants droit n'épuisent pas le capital de référence :", choix: ["Le reste revient à l'assureur", "Elles sont augmentées proportionnellement", "Le reste va au Trésor", "Rien ne change"], bonne: 1, explication: "Article 13." },
      { q: "L'assureur doit présenter son offre dans un délai de :", choix: ["30 jours", "35 jours", "60 jours", "90 jours"], bonne: 2, explication: "Article 19 ; le silence vaut refus." },
      { q: "Les indemnités des ayants droit mineurs sont versées :", choix: ["En capital immédiatement", "En rente jusqu'à leur majorité", "Au tuteur sans contrôle", "Au Trésor"], bonne: 1, explication: "Article 15, fonds déposés à la CNRA." },
    ],
  },
  7: {
    titre: "La responsabilité des personnes publiques et des professionnels",
    description: "Articles 79 à 81 du DOC, faute de service et faute personnelle, responsabilité médicale, obligation de moyens ou de résultat, article 769 (10 ans, 30 jours).",
    resume: md`
## L'essentiel — Personnes publiques et professionnels

- **Article 79** : État et collectivités responsables du **fonctionnement** de leurs administrations et des **fautes de service** de leurs agents.
- **Article 80** : agent personnellement responsable de son **dol** ou de sa **faute lourde** ; l'administration seulement en cas d'insolvabilité.
- **Loi 58-25, article 38** : tribunaux administratifs compétents, **sauf** dommages causés sur la voie publique par un véhicule public.
- Enseignants (85 bis) : État substitué ; magistrats (81) : prise à partie.
- Professionnels : **obligation de moyens** (prouver une faute) ou **de résultat** (présomption, exonération par cause étrangère) ; devoir de conseil.
- Responsabilité médicale : clinique privée = contrat, tribunal de première instance ; hôpital public = article 79, tribunal administratif ; faute technique, défaut d'information (perte de chance), défaut d'organisation ; aléa thérapeutique non indemnisé sans texte.
- **Article 769** : architecte, ingénieur, entrepreneur ; écroulement ou danger évident d'écroulement ; **10 ans** depuis la réception (texte arabe) ; action dans les **30 jours** de la révélation du fait, à peine d'irrecevabilité.
`,
    exercices: md`
### Exercice 2 — Faute de service ou faute personnelle ?

Qualifiez : 1) un agent communal oublie d'instruire une demande d'autorisation, qui est rejetée tacitement ; 2) un fonctionnaire falsifie un document pour nuire à un administré dont il est l'ennemi ; 3) un policier blesse un passant lors d'une poursuite conduite selon les règles.

<details><summary>Voir le corrigé</summary>

1) Faute de service ordinaire (négligence dans le fonctionnement du service) : article 79, action contre la commune devant le tribunal administratif. 2) Faute personnelle (dol, intention de nuire) : article 80, l'agent répond personnellement ; l'administration ne peut être poursuivie qu'en cas d'insolvabilité de l'agent. 3) Pas de faute de l'agent : la responsabilité de l'État peut être recherchée sur le fondement du fonctionnement du service (article 79), y compris sans faute selon la jurisprudence administrative pour les activités dangereuses ; si un véhicule de police l'a heurté sur la voie publique, le tribunal de première instance est compétent (exception de l'article 8).

</details>

### Exercice 3 — Avocat négligent

Maître Idrissi laisse expirer le délai d'appel contre un jugement condamnant son client à payer 400 000 DH. Le client estime qu'il avait de bonnes chances de gagner en appel. Que peut-il obtenir ?

<details><summary>Voir le corrigé</summary>

L'avocat est lié à son client par un contrat ; le respect des délais de procédure est une obligation de résultat : laisser passer le délai d'appel est une faute. Le préjudice n'est pas la condamnation elle-même (400 000 DH) mais la perte de chance d'obtenir une décision favorable en appel : le juge examine les chances réelles de réformation du jugement et accorde une fraction du montant (par exemple 60 % si les chances étaient jugées fortes). L'assurance de responsabilité professionnelle de l'avocat, prévue par les règles de la profession, sera mobilisée.

</details>
`,
    qcm: [
      { q: "L'article 79 du DOC rend l'État responsable :", choix: ["Seulement des fautes lourdes de ses agents", "Du fonctionnement de ses administrations et des fautes de service", "Uniquement des dommages causés par les véhicules", "De tous les dommages sur le territoire"], bonne: 1, explication: "Fondement de la responsabilité administrative." },
      { q: "L'agent public répond personnellement :", choix: ["De toute faute", "De son dol ou de sa faute lourde", "Jamais", "Seulement de ses fautes de service"], bonne: 1, explication: "Article 80." },
      { q: "Selon l'article 80, l'administration peut être poursuivie pour la faute personnelle de l'agent :", choix: ["Toujours", "En cas d'insolvabilité de l'agent", "Jamais", "Seulement devant le juge pénal"], bonne: 1, explication: "Responsabilité subsidiaire." },
      { q: "Le dommage causé sur la voie publique par un véhicule administratif relève :", choix: ["Du tribunal administratif", "Du tribunal de première instance", "De la Cour des comptes", "Du tribunal de commerce"], bonne: 1, explication: "Exception de l'article 38 de la loi 58-25." },
      { q: "Le magistrat répond civilement de ses fautes par la voie de :", choix: ["La tierce opposition", "La prise à partie", "L'appel", "La transaction"], bonne: 1, explication: "Article 81 du DOC et loi 58-25, articles 418 et suivants." },
      { q: "L'obligation de soins du médecin est en principe :", choix: ["De résultat", "De moyens", "De garantie", "Inexistante"], bonne: 1, explication: "Le médecin ne promet pas la guérison." },
      { q: "Le patient soigné dans un hôpital public agit en principe devant :", choix: ["Le tribunal de première instance", "Le tribunal administratif", "Le tribunal de commerce", "L'ordre des médecins"], bonne: 1, explication: "Faute de service, article 79." },
      { q: "Le défaut d'information du patient fait perdre :", choix: ["Rien", "Une chance de refuser l'intervention", "Le droit d'agir", "La garantie de résultat"], bonne: 1, explication: "Le préjudice est une perte de chance." },
      { q: "Selon le texte arabe officiel de l'article 769, la garantie de l'architecte dure :", choix: ["2 ans", "5 ans", "10 ans", "30 ans"], bonne: 2, explication: "À compter de la réception des travaux." },
      { q: "L'action fondée sur l'article 769 doit être intentée dans :", choix: ["Les 30 jours de la révélation du fait", "L'année de la réception", "Les 5 ans du dommage", "Les 20 ans de la construction"], bonne: 0, explication: "À peine d'irrecevabilité : particularité marocaine." },
    ],
  },
};

export default chapitres;
