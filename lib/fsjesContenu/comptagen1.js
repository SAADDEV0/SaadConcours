// Comptabilité générale 1 (S1) — compléments par chapitre : description SEO, résumé, exercices 2 à 6, QCM.
// Cours refait le 2026-12-08 à partir du manuel de Fechtali et Fouguig, du module OFPPT et des supports FSJES ; chapitre 11 ajouté.
const md = String.raw;

const chapitres = {

  1: {
    titre: "Introduction à la comptabilité générale",
    description: "Introduction à la comptabilité générale au Maroc : rôles, utilisateurs, loi 9-88, CGNC, états de synthèse et principes comptables fondamentaux.",
    resume: md`
## L'essentiel — Introduction à la comptabilité générale

- Comptabilité générale : saisir, classer, enregistrer les opérations à partir de **pièces justificatives** ; présenter le **bilan** (patrimoine) et le **CPC** (résultat) ; ≠ comptabilité analytique (coûts, facultative).
- Rôles : outil de gestion, moyen de preuve, information des tiers, base fiscale, source statistique.
- Utilisateurs : dirigeants, associés, banques, fournisseurs, clients, salariés, fisc.
- **Loi 9-88** : comptabilité obligatoire pour les commerçants ; livre-journal, grand livre, livre d'inventaire ; inventaire annuel ; états de synthèse ; conservation **10 ans**.
- **CGNC** (CNC) : principes, évaluation, plan comptable, 5 états de synthèse (bilan, CPC, ESG, TF, ETIC) ; modèle simplifié pour les petites entreprises.
- 7 principes : continuité, permanence des méthodes, coût historique, spécialisation des exercices, prudence, clarté, importance significative.
- Deux familles d'opérations : **investissement et financement** (engagent l'entreprise plusieurs années) et **cycle d'exploitation** (achats, production, ventes, salaires, règlements).
- Flux **réel** (bien ou service) et flux **monétaire** (paiement) ; à crédit, le décalage entre les deux crée une dette ou une créance.
- Chaîne comptable : pièce justificative → journal → grand livre → balance → inventaire → états de synthèse.
- Exercice de **12 mois** ; modèle **simplifié** des états de synthèse si le chiffre d'affaires ne dépasse pas **10 millions de DH** (loi 44-03).
`,
    exercices: md`
### Exercice 2 — Quel principe ?

Identifiez le principe comptable en jeu :
1. Une entreprise constate une provision pour un litige probable.
2. Elle n'enregistre pas la hausse de valeur de son terrain.
3. Elle rattache à N les intérêts courus d'un emprunt payés en N+1.
4. Elle ne compense pas sa dette envers un fournisseur avec la créance qu'elle a sur lui.
5. Elle évalue ses stocks comme l'an dernier.

<details><summary>Voir le corrigé</summary>

1. **Prudence**. 2. **Coût historique** (et prudence). 3. **Spécialisation des exercices**. 4. **Clarté** (non-compensation). 5. **Permanence des méthodes**.

</details>

### Exercice 3 — Utilisateurs et informations

Associez chaque utilisateur à l'information qu'il recherche en priorité : 1) une banque ; 2) un actionnaire ; 3) la DGI ; 4) un fournisseur ; 5) le dirigeant.
Informations : a) résultat fiscal ; b) capacité de remboursement ; c) coût et marge par produit ; d) dividendes et valeur de l'entreprise ; e) délai de paiement et solvabilité à court terme.

<details><summary>Voir le corrigé</summary>

1-b ; 2-d ; 3-a ; 4-e ; 5-c.

</details>

### Exercice 4 — Classer les opérations de Tadla Lait

La coopérative Tadla Lait (Béni Mellal) réalise en janvier les opérations suivantes. Pour chacune, indiquez le cycle (investissement, financement, exploitation) et les flux (réel, monétaire, ou les deux) :
1. Achat d'une citerne réfrigérée 180 000 DH, payée par virement.
2. Achat de lait aux éleveurs, payable à 30 jours.
3. Obtention d'un crédit de 150 000 DH auprès d'une banque.
4. Vente de yaourts à une supérette, réglée par chèque.
5. Paiement de la facture d'électricité.
6. Remboursement d'une échéance d'emprunt de 12 000 DH.

<details><summary>Voir le corrigé</summary>

| N° | Cycle | Flux |
|:--:|---|---|
| 1 | Investissement | Réel (entrée de la citerne) et monétaire (sortie de banque) |
| 2 | Exploitation | Réel (entrée du lait) ; le flux monétaire est différé : naissance d'une dette fournisseur |
| 3 | Financement | Monétaire seulement (entrée en banque) ; naissance d'une dette envers la banque |
| 4 | Exploitation | Réel (sortie de yaourts) et monétaire (entrée d'un chèque) |
| 5 | Exploitation | Réel (énergie consommée) et monétaire (sortie de trésorerie) |
| 6 | Financement | Monétaire seulement : la dette diminue, la banque diminue |

</details>

### Exercice 5 — Remettre la chaîne comptable dans l'ordre

Un étudiant a noté les étapes du travail comptable dans le désordre : a) établir la balance ; b) recevoir la facture du fournisseur ; c) établir le bilan et le CPC ; d) passer l'écriture au journal ; e) reporter les montants au grand livre ; f) faire l'inventaire de fin d'exercice.
1. Remettez les étapes dans l'ordre.
2. Quel document sert de preuve en cas de contrôle fiscal ?
3. Pourquoi la balance est-elle établie avant les états de synthèse ?

<details><summary>Voir le corrigé</summary>

1. b → d → e → a → f → c : pièce, journal, grand livre, balance, inventaire, états de synthèse.
2. La **pièce justificative** (ici la facture), conservée **dix ans**, appuyée par le journal qui la référence.
3. La balance vérifie que le total des débits est égal au total des crédits et donne les soldes de tous les comptes : ce sont ces soldes, corrigés par l'inventaire, qui alimentent le bilan et le CPC.

</details>

### Exercice 6 — Cas de synthèse : l'épicerie fine Zahra

Mme Zahra ouvre à Rabat une épicerie fine sous forme de SARL, avec un chiffre d'affaires prévu de 3 millions de DH par an. Elle demande :
1. Doit-elle tenir une comptabilité ? Sur quel texte repose cette obligation ?
2. Quels livres doit-elle tenir et combien de temps doit-elle les conserver ?
3. Peut-elle présenter des états de synthèse simplifiés ?
4. Son associé veut enregistrer le stock de safran au prix de vente prévu, plus élevé que le prix d'achat. Quel principe s'y oppose ?
5. Elle clôture son premier exercice le 31 décembre N après avoir commencé le 1ᵉʳ avril N. Est-ce possible ?

<details><summary>Voir le corrigé</summary>

1. Oui : la SARL est commerçante ; la **loi 9-88** impose une comptabilité conforme au **CGNC**.
2. Livre-journal, grand livre et livre d'inventaire ; conservation des documents et des pièces pendant **dix ans**.
3. Oui : avec un chiffre d'affaires inférieur à **10 millions de DH**, elle peut utiliser le **modèle simplifié** (loi 44-03).
4. Le **coût historique** (et la **prudence**) : le stock reste évalué au coût d'achat ; un gain non réalisé n'est pas enregistré.
5. Oui : le **premier exercice** peut être plus court que douze mois (ici neuf mois) ; les exercices suivants dureront douze mois.

</details>
`,
    qcm: [
      { q: "Le document qui présente le patrimoine de l'entreprise à une date donnée est :", choix: ["Le CPC", "Le bilan", "Le grand livre", "La balance"], bonne: 1, explication: "Le CPC présente l'activité d'une période." },
      { q: "La loi relative aux obligations comptables des commerçants au Maroc est la loi :", choix: ["17-95", "9-88", "5-96", "15-89"], bonne: 1, explication: "Elle rend le CGNC obligatoire." },
      { q: "Les documents comptables doivent être conservés :", choix: ["3 ans", "5 ans", "10 ans", "20 ans"], bonne: 2, explication: "Ainsi que les pièces justificatives." },
      { q: "Les états de synthèse du CGNC sont au nombre de :", choix: ["3", "5", "7", "2"], bonne: 1, explication: "Bilan, CPC, ESG, TF, ETIC." },
      { q: "Le principe qui interdit de réévaluer librement un terrain est :", choix: ["La prudence seule", "Le coût historique", "La clarté", "La continuité"], bonne: 1, explication: "Les biens restent à leur coût d'entrée." },
      { q: "Constater une provision pour une perte probable applique le principe :", choix: ["De prudence", "De clarté", "De permanence", "D'importance significative"], bonne: 0, explication: "Les pertes probables sont constatées." },
      { q: "La comptabilité analytique :", choix: ["Est obligatoire", "Sert au calcul des coûts pour la gestion interne", "Remplace la comptabilité générale", "Est tenue par la DGI"], bonne: 1, explication: "Elle est facultative." },
      { q: "Au Maroc, la normalisation comptable relève du :", choix: ["Conseil national de la comptabilité", "Bank Al-Maghrib", "Conseil de la concurrence", "HCP"], bonne: 0, explication: "Il a élaboré le CGNC." },
      { q: "Une assurance annuelle payée en décembre : la part de l'exercice est :", choix: ["La totalité", "Un douzième", "Rien", "La moitié"], bonne: 1, explication: "Spécialisation des exercices." },
      { q: "L'exercice comptable dure en général :", choix: ["Un mois", "Douze mois", "Deux ans", "Trois mois"], bonne: 1, explication: "Souvent du 1er janvier au 31 décembre." },
      { q: "L'achat d'une machine payée par chèque est une opération :", choix: ["D'exploitation", "D'investissement", "De financement", "Hors comptabilité"], bonne: 1, explication: "Un bien durable entre dans l'entreprise : c'est un investissement, avec un flux réel et un flux monétaire." },
      { q: "L'obtention d'un emprunt bancaire comporte :", choix: ["Un flux réel seulement", "Un flux monétaire seulement", "Aucun flux", "Deux flux réels"], bonne: 1, explication: "La banque verse de la monnaie ; aucun bien ni service n'est échangé." },
      { q: "Dans la chaîne comptable, l'étape qui suit le journal est :", choix: ["La balance", "Le grand livre", "Le bilan", "L'inventaire"], bonne: 1, explication: "On reporte les écritures du journal dans les comptes du grand livre, puis on établit la balance." },
      { q: "Une entreprise peut présenter des états de synthèse simplifiés si son chiffre d'affaires ne dépasse pas :", choix: ["1 million de DH", "10 millions de DH", "50 millions de DH", "100 millions de DH"], bonne: 1, explication: "Seuil fixé par la loi 44-03 qui a complété la loi 9-88." },
    ],
  },
  2: {
    titre: "Le patrimoine et le bilan",
    description: "Le patrimoine et le bilan selon le CGNC : actif, passif, masses du bilan, équilibre, incidence des opérations et résultat par différence, exercices corrigés.",
    resume: md`
## L'essentiel — Le patrimoine et le bilan

- Patrimoine : biens et créances − dettes = **situation nette** (capitaux propres).
- Bilan : photographie à une **date** ; actif = **emplois**, passif = **ressources** ; toujours équilibré.
- Masses CGNC : actif immobilisé (classe 2), actif circulant (classe 3), trésorerie-actif (classe 5) / financement permanent (classe 1), passif circulant (classe 4), trésorerie-passif (classe 5).
- Capitaux propres : capital, réserves, report à nouveau, résultat (négatif si perte).
- Toute opération touche au moins deux postes ; quatre cas : A+/P+, A−/P−, A+/A−, P+/P−.
- Résultat = SN fin − SN début − apports + prélèvements.
- Bilan de départ : apports **en numéraire** (banque, caisse) et **en nature** (fonds commercial, matériel, véhicule, marchandises) ; leur total forme le capital.
- Société : **capital social** (1111) ; entreprise individuelle : **capital personnel** (1117), avec le compte de l'exploitant (11175).
- FR = financement permanent − actif immobilisé ; BFG = actif circulant HT − passif circulant HT ; trésorerie nette = FR − BFG.
`,
    exercices: md`
### Exercice 2 — Classer les éléments

Indiquez la masse du bilan de chaque élément : 1) brevet ; 2) prêt accordé à un salarié pour 3 ans ; 3) stock de matières premières ; 4) avances reçues des clients ; 5) découvert bancaire ; 6) emprunt obligataire ; 7) chèques à encaisser ; 8) dépôts et cautionnements versés.

<details><summary>Voir le corrigé</summary>

1) Actif immobilisé (incorporelle). 2) Actif immobilisé (financière : prêt immobilisé). 3) Actif circulant (stocks). 4) Passif circulant (clients créditeurs, avances reçues). 5) Trésorerie-passif. 6) Financement permanent (dettes de financement). 7) Trésorerie-actif. 8) Actif immobilisé (financière).

</details>

### Exercice 3 — Résultat par différence

Situation nette au 01/01/N : 420 000 DH ; au 31/12/N : 505 000 DH. Pendant N, l'associé a apporté un véhicule de 60 000 DH et prélevé 18 000 DH pour ses besoins personnels.

1. Calculez le résultat de N.
2. Quel serait le résultat sans apport ni prélèvement ?

<details><summary>Voir le corrigé</summary>

**1)** $R = 505\,000 - 420\,000 - 60\,000 + 18\,000 = \mathbf{43\,000}$ DH (bénéfice).

**2)** $505\,000 - 420\,000 = 85\,000$ DH : ce chiffre surestimerait le résultat, car l'augmentation de 85 000 DH vient en partie de l'apport (+60 000) et a été réduite par le prélèvement (−18 000).

</details>

### Exercice 4 — Bilan de départ de l'entreprise Benali

Le 1ᵉʳ mars N, M. Benali crée à Oujda une entreprise individuelle de distribution de matériaux. Il apporte : un terrain 150 000 DH, un camion 210 000 DH, des marchandises 64 000 DH, un chèque de 90 000 DH déposé à la banque et 6 000 DH en espèces. Le même jour, l'entreprise obtient un emprunt bancaire de 100 000 DH sur 4 ans, versé en banque.
1. Calculez le capital personnel.
2. Présentez le bilan de départ.
3. Calculez le fonds de roulement.

<details><summary>Voir le corrigé</summary>

1. Capital $= 150\,000 + 210\,000 + 64\,000 + 90\,000 + 6\,000 = 520\,000$ DH (l'emprunt n'est pas un apport).
2. Bilan au 1ᵉʳ mars N :

| Actif | Montant | Passif | Montant |
|---|--:|---|--:|
| Terrains | 150 000 | Capital personnel | 520 000 |
| Matériel de transport | 210 000 | Emprunts auprès des établissements de crédit | 100 000 |
| Marchandises | 64 000 | | |
| Banque | 190 000 | | |
| Caisse | 6 000 | | |
| **Total** | **620 000** | **Total** | **620 000** |

Banque $= 90\,000 + 100\,000 = 190\,000$ DH.

3. FR $= (520\,000 + 100\,000) - (150\,000 + 210\,000) = 260\,000$ DH. Contrôle : BFG $= 64\,000 - 0 = 64\,000$ ; trésorerie nette $= 260\,000 - 64\,000 = 196\,000 = 190\,000 + 6\,000$ ✓.

</details>

### Exercice 5 — Suivre le bilan opération par opération

Bilan de départ de la société Ifrane Bois (en DH) : matériel 90 000 ; marchandises 30 000 ; banque 80 000 ; capital social 200 000. En avril :
1. Achat de marchandises à crédit 25 000.
2. Achat d'une scie électrique au comptant par chèque 12 000.
3. Paiement de la moitié de la dette fournisseur par chèque.
4. Emprunt bancaire de 50 000 sur trois ans, versé en banque.

Pour chaque opération, donnez les postes touchés, le sens de la variation et le type (A+/P+, A−/P−, A+/A−, P+/P−). Présentez le bilan après les quatre opérations.

<details><summary>Voir le corrigé</summary>

| N° | Postes touchés | Type |
|:--:|---|---|
| 1 | Marchandises +25 000 ; Fournisseurs +25 000 | A+/P+ |
| 2 | Matériel +12 000 ; Banque −12 000 | A+/A− |
| 3 | Fournisseurs −12 500 ; Banque −12 500 | A−/P− |
| 4 | Banque +50 000 ; Emprunts +50 000 | A+/P+ |

Banque $= 80\,000 - 12\,000 - 12\,500 + 50\,000 = 105\,500$ DH.

| Actif | Montant | Passif | Montant |
|---|--:|---|--:|
| Matériel | 102 000 | Capital social | 200 000 |
| Marchandises | 55 000 | Emprunts | 50 000 |
| Banque | 105 500 | Fournisseurs | 12 500 |
| **Total** | **262 500** | **Total** | **262 500** |

</details>

### Exercice 6 — Retrouver le capital et le résultat

Au 31 décembre N, la société Doukkala Plast présente les éléments suivants (en DH) : constructions 400 000 ; matériel industriel 260 000 ; stocks 95 000 ; clients 130 000 ; banque 48 000 ; caisse 4 000 ; emprunts 5 ans 220 000 ; fournisseurs 112 000 ; État créditeur 18 000 ; découvert bancaire 27 000 ; réserves 60 000 ; capital social ?. Le résultat de l'exercice est un bénéfice de 50 000 DH.
1. Calculez le capital social.
2. Calculez le FR, le BFG et la trésorerie nette ; vérifiez l'égalité.

<details><summary>Voir le corrigé</summary>

1. Total actif $= 400\,000 + 260\,000 + 95\,000 + 130\,000 + 48\,000 + 4\,000 = 937\,000$ DH. Dettes $= 220\,000 + 112\,000 + 18\,000 + 27\,000 = 377\,000$ DH. Capitaux propres $= 937\,000 - 377\,000 = 560\,000$ DH, donc capital $= 560\,000 - 60\,000 - 50\,000 = 450\,000$ DH.
2. Financement permanent $= 560\,000 + 220\,000 = 780\,000$ ; actif immobilisé $= 660\,000$ ; FR $= 120\,000$ DH. BFG $= (95\,000 + 130\,000) - (112\,000 + 18\,000) = 95\,000$ DH. Trésorerie nette $= 120\,000 - 95\,000 = 25\,000$ DH $= (48\,000 + 4\,000) - 27\,000$ ✓.

</details>
`,
    qcm: [
      { q: "La situation nette est égale à :", choix: ["Actif + dettes", "Biens et créances moins dettes", "Total du passif", "Chiffre d'affaires moins charges"], bonne: 1, explication: "Elle correspond aux capitaux propres." },
      { q: "L'actif du bilan représente :", choix: ["Les ressources", "Les emplois", "Les charges", "Les produits"], bonne: 1, explication: "L'utilisation des fonds." },
      { q: "Un emprunt bancaire à 5 ans figure dans :", choix: ["La trésorerie-passif", "Le financement permanent", "Le passif circulant", "L'actif circulant"], bonne: 1, explication: "Dettes de financement." },
      { q: "Les créances clients figurent dans :", choix: ["L'actif circulant", "Le passif circulant", "L'actif immobilisé", "Les capitaux propres"], bonne: 0, explication: "L'entreprise attend un encaissement." },
      { q: "Un découvert bancaire figure dans :", choix: ["La trésorerie-actif", "La trésorerie-passif", "Les dettes de financement", "L'actif circulant"], bonne: 1, explication: "Banque solde créditeur." },
      { q: "Achat d'un ordinateur au comptant : effet sur le total du bilan :", choix: ["Augmentation", "Diminution", "Aucun effet", "Doublement"], bonne: 2, explication: "Actif + et actif −." },
      { q: "Paiement d'un fournisseur par chèque : effet sur le total du bilan :", choix: ["Augmentation", "Diminution", "Aucun effet", "Impossible à dire"], bonne: 1, explication: "Actif − et passif −." },
      { q: "Une perte de l'exercice apparaît :", choix: ["À l'actif", "Au passif en négatif dans les capitaux propres", "En trésorerie", "Nulle part"], bonne: 1, explication: "Elle diminue les capitaux propres." },
      { q: "SN début 200 000, SN fin 260 000, apport 30 000. Le résultat est :", choix: ["60 000", "30 000", "90 000", "−30 000"], bonne: 1, explication: "260 000 − 200 000 − 30 000." },
      { q: "Le bilan est établi :", choix: ["Pour une période", "À une date donnée", "Chaque jour", "Seulement à la création"], bonne: 1, explication: "C'est une photographie du patrimoine." },
      { q: "Un fonds commercial apporté par l'exploitant à la création de son entreprise augmente :", choix: ["Les dettes", "Le capital", "Le résultat", "La trésorerie"], bonne: 1, explication: "C'est un apport en nature : il entre à l'actif immobilisé et forme le capital au passif." },
      { q: "Dans une entreprise individuelle, le capital est inscrit au compte :", choix: ["1111 Capital social", "1117 Capital personnel", "1481 Emprunts", "4411 Fournisseurs"], bonne: 1, explication: "Le capital social concerne les sociétés ; l'exploitant individuel a un capital personnel." },
      { q: "Le fonds de roulement est égal à :", choix: ["Actif circulant moins passif circulant", "Financement permanent moins actif immobilisé", "Trésorerie-actif moins actif immobilisé", "Capital moins dettes"], bonne: 1, explication: "Il mesure la part des ressources stables qui reste après le financement des immobilisations." },
      { q: "FR 150 000 DH et BFG 110 000 DH : la trésorerie nette est de :", choix: ["260 000 DH", "40 000 DH", "-40 000 DH", "110 000 DH"], bonne: 1, explication: "Trésorerie nette égale FR moins BFG, soit 40 000 DH." },
    ],
  },
  3: {
    titre: "Le compte de produits et charges (CPC)",
    description: "Le CPC selon le CGNC : charges et produits d'exploitation, financiers et non courants, achats revendus, variation de stocks et résultats intermédiaires.",
    resume: md`
## L'essentiel — Le CPC

- CPC : flux de l'exercice ; résultat = produits − charges (bénéfice ou perte), identique au résultat du bilan.
- Comptabilité d'**engagement** : une charge n'est pas une dépense ; l'achat d'immobilisation et le remboursement d'emprunt ne sont pas des charges.
- Trois niveaux : **exploitation** (61/71), **financier** (63/73), **non courant** (65/75) ; puis impôts sur les résultats (67).
- Achats revendus = achats + SI − SF ; variation de stocks de produits = SF − SI (en produits).
- Cascade : RE = I − II ; RF = IV − V ; RC = RE + RF ; RNC = VIII − IX ; RAI = RC + RNC ; RN = RAI − IS.
- Marge brute = ventes de marchandises − achats revendus.
- Comptes types : électricité 6125, loyer 6131, publicité 6144, honoraires 6136, impôts et taxes 6161, salaires 6171, intérêts 6311, escomptes accordés 6386, amendes 6583, IS 6701 ; ventes de services 7124, production immobilisée 7143, subventions 7161, escomptes obtenus 7386.
- Une charge est **non courante** par sa **nature** (événement exceptionnel), jamais par son montant.
- ESG : valeur ajoutée = marge brute + production − consommation de l'exercice ; EBE = VA + subventions − impôts et taxes − personnel ; RE = EBE − dotations (cas simple).
`,
    exercices: md`
### Exercice 2 — Trier les opérations

Indiquez si chaque élément est une charge, un produit ou une opération de bilan, et précisez le niveau : 1) intérêts d'un emprunt ; 2) achat d'un camion ; 3) loyer du local ; 4) dividendes reçus ; 5) prix de cession d'un vieux matériel ; 6) remboursement d'un emprunt ; 7) amende pour infraction ; 8) vente de marchandises à crédit.

<details><summary>Voir le corrigé</summary>

1) Charge financière. 2) Bilan (immobilisation). 3) Charge d'exploitation (autres charges externes). 4) Produit financier. 5) Produit non courant. 6) Bilan (diminution de dette). 7) Charge non courante. 8) Produit d'exploitation (ventes).

</details>

### Exercice 3 — Marge et stocks

Une entreprise commerciale : ventes de marchandises 480 000 DH ; achats 300 000 DH ; SI 45 000 DH ; SF 60 000 DH ; autres charges d'exploitation 110 000 DH.

1. Calculez les achats revendus, la marge brute et le taux de marge (marge / achats revendus).
2. Calculez le résultat d'exploitation.
3. Que devient la marge si le stock final est surévalué de 10 000 DH par erreur ?

<details><summary>Voir le corrigé</summary>

**1)** Achats revendus $= 300\,000 + 45\,000 - 60\,000 = 285\,000$ ; marge $= 480\,000 - 285\,000 = \mathbf{195\,000}$ ; taux $= 195\,000 / 285\,000 \approx \mathbf{68{,}4\,\%}$.

**2)** $RE = 195\,000 - 110\,000 = \mathbf{85\,000}$ DH.

**3)** Un SF trop élevé réduit les achats revendus de 10 000 DH : la marge et le résultat sont **surévalués** de 10 000 DH. D'où l'importance de l'inventaire physique.

</details>

### Exercice 4 — Compte et rubrique

Pour chaque opération de la société Fès Cuir, indiquez le compte du CGNC (4 chiffres) et la rubrique du CPC :
1. Facture d'eau et d'électricité de l'atelier.
2. Commission versée à un agent commercial.
3. Paiement de la taxe professionnelle.
4. Intérêts d'un crédit bancaire.
5. Amende pour retard de déclaration fiscale.
6. Prestation de réparation facturée à un client.
7. Subvention d'exploitation reçue de l'Agence nationale pour la promotion de l'emploi.
8. Prix de vente d'une ancienne machine.

<details><summary>Voir le corrigé</summary>

| N° | Compte | Rubrique |
|:--:|---|---|
| 1 | 6125 Achats non stockés de matières et fournitures | Charges d'exploitation (achats consommés) |
| 2 | 6136 Rémunérations d'intermédiaires et honoraires | Charges d'exploitation (autres charges externes) |
| 3 | 6161 Impôts et taxes directs | Charges d'exploitation (impôts et taxes) |
| 4 | 6311 Intérêts des emprunts et dettes | Charges financières |
| 5 | 6583 Pénalités et amendes fiscales ou pénales | Charges non courantes |
| 6 | 7124 Ventes de services produits au Maroc | Produits d'exploitation |
| 7 | 7161 Subventions d'exploitation reçues | Produits d'exploitation |
| 8 | 7513 Produits des cessions des immobilisations corporelles | Produits non courants |

</details>

### Exercice 5 — Valeur ajoutée et EBE de Sebou Conserves

La société industrielle Sebou Conserves fournit pour N (en DH) : ventes de biens produits 800 000 ; variation de stocks de produits +20 000 ; achats consommés de matières 350 000 ; autres charges externes 60 000 ; subventions d'exploitation 10 000 ; impôts et taxes 8 000 ; charges de personnel 210 000 ; dotations d'exploitation 40 000.
1. Calculez la production de l'exercice et la consommation de l'exercice.
2. Calculez la valeur ajoutée et l'EBE.
3. Retrouvez le résultat d'exploitation et vérifiez-le par le CPC.

<details><summary>Voir le corrigé</summary>

1. Production $= 800\,000 + 20\,000 = 820\,000$ DH ; consommation $= 350\,000 + 60\,000 = 410\,000$ DH.
2. VA $= 820\,000 - 410\,000 = 410\,000$ DH (pas de marge commerciale) ; EBE $= 410\,000 + 10\,000 - 8\,000 - 210\,000 = 202\,000$ DH.
3. RE $= 202\,000 - 40\,000 = 162\,000$ DH. Vérification par le CPC : produits d'exploitation $= 800\,000 + 20\,000 + 10\,000 = 830\,000$ ; charges d'exploitation $= 350\,000 + 60\,000 + 8\,000 + 210\,000 + 40\,000 = 668\,000$ ; RE $= 162\,000$ DH ✓.

</details>

### Exercice 6 — Retrouver le stock final (type examen)

La société commerciale Saïdia Shop présente pour N (en DH) : ventes de marchandises 520 000 ; achats de marchandises 330 000 ; stock initial 40 000 ; stock final inconnu ; autres charges externes 45 000 ; charges de personnel 70 000 ; impôts et taxes 5 000 ; dotations d'exploitation 15 000 ; intérêts d'emprunt 8 000 ; amende fiscale 2 000. Le résultat d'exploitation est de 75 000 DH. IS : 20 % du résultat avant impôts.
1. Retrouvez les achats revendus et le stock final.
2. Calculez la marge brute, le taux de marque (marge / ventes) et le taux de marge (marge / achats revendus).
3. Calculez le résultat courant, le résultat avant impôts et le résultat net.

<details><summary>Voir le corrigé</summary>

1. Charges d'exploitation $= 520\,000 - 75\,000 = 445\,000$ DH ; achats revendus $= 445\,000 - 45\,000 - 70\,000 - 5\,000 - 15\,000 = 310\,000$ DH ; SF $= 330\,000 + 40\,000 - 310\,000 = 60\,000$ DH.
2. Marge brute $= 520\,000 - 310\,000 = 210\,000$ DH ; taux de marque $= 210\,000 / 520\,000 \approx 40{,}38\,\%$ ; taux de marge $= 210\,000 / 310\,000 \approx 67{,}74\,\%$.
3. RF $= -8\,000$ ; RC $= 75\,000 - 8\,000 = 67\,000$ ; RNC $= -2\,000$ ; RAI $= 65\,000$ ; IS $= 13\,000$ ; **RN = 52 000 DH**.

</details>
`,
    qcm: [
      { q: "Le CPC présente :", choix: ["Le patrimoine à une date", "Les charges et produits d'un exercice", "Les seuls encaissements", "La liste des comptes"], bonne: 1, explication: "C'est un document de flux." },
      { q: "Achats 200 000, SI 30 000, SF 50 000. Les achats revendus valent :", choix: ["180 000", "220 000", "200 000", "280 000"], bonne: 0, explication: "200 000 + 30 000 − 50 000." },
      { q: "Les intérêts d'un emprunt sont des charges :", choix: ["D'exploitation", "Financières", "Non courantes", "Hors CPC"], bonne: 1, explication: "Rubrique 63." },
      { q: "Le remboursement du capital d'un emprunt :", choix: ["Est une charge financière", "N'est pas une charge", "Est une charge non courante", "Est un produit"], bonne: 1, explication: "Il diminue une dette." },
      { q: "Le prix de cession d'une immobilisation est un produit :", choix: ["D'exploitation", "Financier", "Non courant", "Exceptionnel hors CPC"], bonne: 2, explication: "Compte 7513 par exemple." },
      { q: "Le résultat courant est égal à :", choix: ["RE + RF", "RE + RNC", "RAI − IS", "RF + RNC"], bonne: 0, explication: "Exploitation plus financier." },
      { q: "Une hausse du stock de produits finis :", choix: ["Est une charge", "Est un produit", "N'a pas d'effet", "Diminue le chiffre d'affaires"], bonne: 1, explication: "Variation de stocks de produits positive." },
      { q: "L'achat d'une machine au comptant :", choix: ["Est une charge d'exploitation", "Est une immobilisation inscrite au bilan", "Est une charge non courante", "Est un produit"], bonne: 1, explication: "Seul l'amortissement sera une charge." },
      { q: "Une vente à crédit est un produit :", choix: ["Au moment de l'encaissement", "Au moment de la facture", "À la fin de l'exercice seulement", "Jamais"], bonne: 1, explication: "Comptabilité d'engagement." },
      { q: "RC 100 000, RNC −10 000, IS 18 000. Le résultat net est :", choix: ["72 000", "90 000", "128 000", "82 000"], bonne: 0, explication: "100 000 − 10 000 − 18 000." },
      { q: "La quittance d'électricité d'un magasin est enregistrée au compte :", choix: ["6131 Locations", "6125 Achats non stockés de matières et fournitures", "6161 Impôts et taxes", "6311 Intérêts"], bonne: 1, explication: "L'énergie est une fourniture non stockable, classée parmi les achats consommés." },
      { q: "Une amende fiscale de 800 DH est une charge :", choix: ["D'exploitation", "Financière", "Non courante", "Sans effet sur le résultat"], bonne: 2, explication: "Le caractère non courant dépend de la nature de l'opération, pas de son montant." },
      { q: "La consommation de l'exercice comprend :", choix: ["Les charges de personnel", "Les achats consommés et les autres charges externes", "Les dotations", "Les impôts et taxes"], bonne: 1, explication: "Ce sont les biens et services achetés à d'autres entreprises." },
      { q: "Valeur ajoutée 300 000, impôts et taxes 10 000, personnel 180 000, pas de subvention : l'EBE est de :", choix: ["300 000", "110 000", "120 000", "490 000"], bonne: 1, explication: "EBE égale 300 000 moins 10 000 moins 180 000." },
    ],
  },
  4: {
    titre: "Le compte et la partie double",
    description: "Le compte et la partie double : compte en T, débit et crédit, solde, règles de fonctionnement des comptes, analyse d'opérations et exercices corrigés.",
    resume: md`
## L'essentiel — Le compte et la partie double

- Compte : débit à gauche, crédit à droite ; solde = débits − crédits (débiteur, créditeur ou nul).
- Actif et charges : augmentent au **débit** ; passif et produits : augmentent au **crédit**.
- Partie double : chaque opération débite au moins un compte et en crédite au moins un autre ; total débits = total crédits.
- Analyse en 4 questions : quels comptes ? augmentation ou diminution ? nature ? débit ou crédit ?
- Encaissement : débit 5141 ; paiement : crédit 5141 ; vente : crédit 7111 ; achat : débit 6111.
- Contrôle : somme des soldes débiteurs = somme des soldes créditeurs.
- Trois formes de compte : en T (raisonnement), classique, à colonnes avec solde progressif (logiciels, relevés bancaires).
- Ouverture des comptes : poste d'actif au **débit**, poste de passif au **crédit**, du même côté que dans le bilan.
- Charges et produits repartent de zéro chaque exercice ; contrepartie habituelle : trésorerie (5141, 5161) ou tiers (3421, 4411).
`,
    exercices: md`
### Exercice 2 — Débit ou crédit ?

Pour chaque opération, indiquez le compte débité et le compte crédité : 1) paiement de l'électricité par chèque 1 800 DH ; 2) un client règle en espèces 5 000 DH ; 3) achat d'un ordinateur à crédit 9 000 DH ; 4) remboursement d'une partie de l'emprunt par banque 10 000 DH ; 5) retrait d'espèces de la banque pour la caisse 3 000 DH.

<details><summary>Voir le corrigé</summary>

1) D 6125 Achats non stockés de matières et fournitures / C 5141. 2) D 5161 / C 3421. 3) D 2355 Matériel informatique / C 4481 Dettes sur acquisitions d'immobilisations. 4) D 1481 / C 5141. 5) D 5161 / C 5141.

</details>

### Exercice 3 — Retrouver l'opération

Retrouvez l'opération qui correspond à chaque écriture : a) D 4411 / C 5141 ; b) D 3421 / C 7111 ; c) D 5141 / C 1111 ; d) D 6171 / C 5161 ; e) D 2340 / C 1481.

<details><summary>Voir le corrigé</summary>

a) Règlement d'un fournisseur par banque. b) Vente de marchandises à crédit. c) Apport en capital en banque. d) Paiement de salaires en espèces. e) Acquisition d'un véhicule financée directement par un emprunt (le prêteur paie le vendeur).

</details>

### Exercice 4 — Compte à colonnes de la banque

Le compte 5141 Banques de la société Agadir Pêche présente au 1ᵉʳ juin un solde débiteur de 18 000 DH. En juin : 3/06 chèque remis par un client 12 500 ; 8/06 paiement d'un fournisseur par chèque 21 000 ; 15/06 prélèvement du loyer 6 000 ; 22/06 virement reçu d'un client 9 800 ; 29/06 paiement des salaires par virement 16 000.
1. Présentez le compte sous forme de compte à colonnes avec solde progressif.
2. Que signifie le solde au 29 juin ? Où figure-t-il au bilan ?

<details><summary>Voir le corrigé</summary>

| Date | Libellé | Débit | Crédit | Solde |
|---|---|--:|--:|--:|
| 01/06 | Solde à nouveau | 18 000 | | 18 000 D |
| 03/06 | Chèque client | 12 500 | | 30 500 D |
| 08/06 | Règlement fournisseur | | 21 000 | 9 500 D |
| 15/06 | Loyer | | 6 000 | 3 500 D |
| 22/06 | Virement client | 9 800 | | 13 300 D |
| 29/06 | Salaires | | 16 000 | 2 700 C |

2. Le solde est **créditeur** de 2 700 DH : la société doit 2 700 DH à sa banque (découvert). Ce montant figure en **trésorerie-passif** (banques, soldes créditeurs), et non en trésorerie-actif.

</details>

### Exercice 5 — Ouvrir les comptes et enregistrer

Bilan au 1ᵉʳ janvier de la société Ziz Services (en DH) : matériel de bureau 40 000 ; mobilier 25 000 ; clients 18 000 ; banque 32 000 ; caisse 5 000 ; capital social 90 000 ; fournisseurs 30 000. En janvier : (a) un client règle 10 000 par chèque ; (b) paiement du loyer en espèces 2 500 ; (c) prestations facturées à crédit 14 000 (compte 7124) ; (d) paiement d'un fournisseur par chèque 12 000.
1. Ouvrez les comptes (débit ou crédit d'ouverture).
2. Passez les quatre écritures.
3. Calculez les soldes et vérifiez l'égalité des soldes débiteurs et créditeurs.

<details><summary>Voir le corrigé</summary>

1. Débits d'ouverture : 2352 Matériel de bureau 40 000 ; 2351 Mobilier de bureau 25 000 ; 3421 18 000 ; 5141 32 000 ; 5161 5 000 (total 120 000). Crédits d'ouverture : 1111 90 000 ; 4411 30 000 (total 120 000).
2. (a) D 5141 / C 3421 10 000 ; (b) D 6131 / C 5161 2 500 ; (c) D 3421 / C 7124 14 000 ; (d) D 4411 / C 5141 12 000.
3. Soldes : matériel 40 000 D ; mobilier 25 000 D ; clients $18\,000 - 10\,000 + 14\,000 = 22\,000$ D ; banque $32\,000 + 10\,000 - 12\,000 = 30\,000$ D ; caisse $5\,000 - 2\,500 = 2\,500$ D ; loyer 2 500 D ; capital 90 000 C ; fournisseurs $30\,000 - 12\,000 = 18\,000$ C ; prestations 14 000 C.
Total des soldes débiteurs $= 40\,000 + 25\,000 + 22\,000 + 30\,000 + 2\,500 + 2\,500 = 122\,000$ ; total des soldes créditeurs $= 90\,000 + 18\,000 + 14\,000 = 122\,000$ ✓.

</details>

### Exercice 6 — Repérer les erreurs

Un stagiaire de la société Tétouan Meubles a passé les écritures suivantes. Corrigez-les :
1. Encaissement d'un client par virement 7 000 : D 3421 / C 5141.
2. Vente de meubles au comptant en espèces 4 200 : D 7111 / C 5161.
3. Remboursement du capital d'un emprunt 10 000 par chèque : D 6311 / C 5141.
4. Versement de 5 000 DH de la caisse à la banque : D 5141 / C 7111.
5. Paiement de la taxe professionnelle 1 800 par chèque : D 6131 / C 5141.

<details><summary>Voir le corrigé</summary>

1. Sens inversé : la banque augmente, la créance diminue → **D 5141 / C 3421** 7 000.
2. Sens inversé : **D 5161 / C 7111** 4 200 (s'il s'agit de meubles fabriqués par l'entreprise, le compte de vente est 7121).
3. Le remboursement du capital n'est pas une charge : **D 1481 / C 5141** 10 000.
4. Simple virement de fonds, pas un produit : **D 5141 / C 5161** 5 000.
5. Mauvais compte de charge : c'est un impôt, **D 6161 / C 5141** 1 800.

</details>
`,
    qcm: [
      { q: "Un compte d'actif augmente :", choix: ["Au débit", "Au crédit", "Des deux côtés", "Jamais"], bonne: 0, explication: "L'actif est à gauche du bilan." },
      { q: "Un compte de produits augmente :", choix: ["Au débit", "Au crédit", "Au solde", "Au bilan"], bonne: 1, explication: "Les produits sont assimilés à des ressources." },
      { q: "Débits 80 000, crédits 95 000. Le solde est :", choix: ["Débiteur de 15 000", "Créditeur de 15 000", "Nul", "Débiteur de 175 000"], bonne: 1, explication: "Crédits supérieurs aux débits." },
      { q: "L'encaissement d'un chèque client se traduit par :", choix: ["Un crédit de 5141", "Un débit de 5141 et un crédit de 3421", "Un débit de 3421", "Un crédit de 7111"], bonne: 1, explication: "La banque augmente, la créance diminue." },
      { q: "Le principe de la partie double signifie que :", choix: ["Chaque opération est enregistrée deux fois dans le même compte", "Total des débits = total des crédits", "Chaque compte a deux soldes", "On tient deux comptabilités"], bonne: 1, explication: "Au moins un compte débité et un crédité." },
      { q: "Un compte banque à solde créditeur représente :", choix: ["Un excédent de trésorerie", "Un découvert", "Un produit", "Une erreur obligatoirement"], bonne: 1, explication: "Dette envers la banque." },
      { q: "Paiement du loyer par chèque : compte débité :", choix: ["5141", "6131", "4411", "7111"], bonne: 1, explication: "Charge qui augmente." },
      { q: "Le versement d'espèces de la caisse à la banque :", choix: ["Est un produit", "Débite 5141 et crédite 5161", "Débite 5161 et crédite 5141", "N'est pas enregistré"], bonne: 1, explication: "Virement de fonds interne." },
      { q: "Un compte de charges a normalement un solde :", choix: ["Débiteur", "Créditeur", "Nul", "Variable"], bonne: 0, explication: "Les charges augmentent au débit." },
      { q: "Achat de marchandises payé moitié chèque, moitié à crédit : l'écriture comporte :", choix: ["Deux comptes", "Trois comptes", "Quatre comptes", "Un compte"], bonne: 1, explication: "6111 au débit, 5141 et 4411 au crédit." },
      { q: "Dans un compte à colonnes, la colonne solde :", choix: ["Ne contient que le solde final", "Est mise à jour après chaque opération", "Indique la date", "Remplace le débit"], bonne: 1, explication: "C'est un compte à solde progressif, comme un relevé bancaire." },
      { q: "À l'ouverture des comptes, le capital du bilan est inscrit :", choix: ["Au débit du compte capital", "Au crédit du compte capital", "Au débit de la banque", "Dans le CPC"], bonne: 1, explication: "Un poste de passif est inscrit au crédit, du même côté que dans le bilan." },
      { q: "Un compte caisse créditeur signifie :", choix: ["Un découvert normal", "Une erreur d'enregistrement", "Un bénéfice", "Une dette fournisseur"], bonne: 1, explication: "On ne peut pas sortir plus d'espèces qu'il n'y en a." },
      { q: "La vignette d'un véhicule de service payée en espèces se comptabilise :", choix: ["D 5161 / C 6167", "D 6167 / C 5161", "D 2340 / C 5161", "D 6131 / C 5161"], bonne: 1, explication: "C'est un impôt : charge au débit, caisse au crédit." },
    ],
  },
  5: {
    titre: "Le plan comptable général des entreprises (PCGE)",
    description: "Le plan comptable marocain (PCGE) : classes 0 à 9, codification décimale, comptes soustractifs, principaux comptes utilisés en S1 et exercices corrigés.",
    resume: md`
## L'essentiel — Le PCGE

- Classes : 1 financement permanent, 2 actif immobilisé, 3 actif circulant, 4 passif circulant, 5 trésorerie, 6 charges, 7 produits, 8 résultats, 9 analytique, 0 comptes spéciaux.
- Classes 1 à 5 : bilan ; 6 et 7 : CPC.
- Codification : classe (1 chiffre), rubrique (2), poste (3), compte (4), sous-compte (5 et plus).
- Soustractifs : 28.. amortissements ; 29.. et 39.. provisions pour dépréciation ; 6119 / 7119 RRR (9 en 4ᵉ position).
- Miroir charges / produits : 61/71, 63/73, 65/75 ; 6386 escomptes accordés / 7386 escomptes obtenus.
- Immobilisation à crédit : 4481 (et non 4411) ; TVA : 34551 immobilisations, 34552 charges.
- Classe 1 : capital (1111 société, 1117 entreprise individuelle), réserves (1140, 1151, 1152), report à nouveau (1161 / 1169), résultat (1191 bénéfice / 1199 perte), emprunts 1481.
- Réserve légale : **5 %** du bénéfice net jusqu'à **10 %** du capital (loi 17-95, loi 5-96).
- Comptes de tiers en miroir : 3411 ↔ 4411, 3421 ↔ 4421, 3413 ↔ 4425, 3425 ↔ 4415 ; avance reçue d'un client = 4421, pas un produit.
- Trésorerie : 5111 chèques à encaisser, 5113 effets à l'encaissement, 5115 virements de fonds, 5141 banques, 5161 caisses / 5520 crédits d'escompte, 5541 banques créditrices.
`,
    exercices: md`
### Exercice 2 — Décoder les numéros

Donnez l'intitulé et la place dans les états de synthèse : 2332 ; 3111 ; 4432 ; 5161 ; 6174 ; 7381.

<details><summary>Voir le corrigé</summary>

2332 Matériel et outillage (actif immobilisé). 3111 Marchandises (actif circulant, stocks). 4432 Rémunérations dues au personnel (passif circulant). 5161 Caisses (trésorerie-actif). 6174 Charges sociales (charges d'exploitation, CPC). 7381 Intérêts et produits assimilés (produits financiers, CPC).

</details>

### Exercice 3 — Corriger les erreurs de compte

Un stagiaire a enregistré : a) l'achat à crédit d'un ordinateur en D 6111 / C 4411 ; b) une ristourne hors facture reçue d'un fournisseur en C 7119 ; c) les intérêts d'emprunt en D 1481. Corrigez.

<details><summary>Voir le corrigé</summary>

a) C'est une immobilisation : D 2355 Matériel informatique (et 34551 pour la TVA) / C 4481 Dettes sur acquisitions d'immobilisations.
b) Chez l'acheteur, la ristourne obtenue se crédite en **6119** RRR obtenus sur achats de marchandises (7119 est le compte du vendeur).
c) Les intérêts sont une charge : D **6311** Intérêts des emprunts et dettes ; 1481 ne se débite que pour le remboursement du capital.

</details>

### Exercice 4 — Classe 3 ou classe 4 ?

Pour chaque situation de la société Safi Céramique, donnez le compte (4 chiffres) et dites s'il est à l'actif ou au passif :
1. Avance de 15 000 DH versée à un fournisseur sur une commande de terre.
2. Avance de 8 000 DH reçue d'un client sur une commande de vases.
3. Cotisations CNSS du mois à verser.
4. Salaires de décembre non encore payés au 31 décembre.
5. Emballages consignés facturés à un client.
6. Achat d'un four à crédit, payable dans 6 mois.

<details><summary>Voir le corrigé</summary>

1. **3411** Fournisseurs, avances et acomptes versés : actif.
2. **4421** Clients, avances et acomptes reçus : passif.
3. **4441** Caisse nationale de sécurité sociale : passif.
4. **4432** Rémunérations dues au personnel : passif.
5. **4425** Clients, dettes pour emballages et matériel consignés : passif.
6. **4481** Dettes sur acquisitions d'immobilisations : passif (et non 4411).

</details>

### Exercice 5 — Réserve légale

La SA Atlas Moulins a un capital de 2 000 000 DH. Sa réserve légale s'élève à 185 000 DH au début de N+1. Le bénéfice net de N est de 420 000 DH, sans pertes antérieures.
1. Calculez la dotation à la réserve légale.
2. Quel serait le montant si la réserve légale n'était que de 100 000 DH ?
3. Dans quels comptes figurent la réserve légale et le bénéfice avant affectation ?

<details><summary>Voir le corrigé</summary>

1. Plafond : $2\,000\,000 / 10 = 200\,000$ DH. Dotation théorique : $420\,000 \times 5\,\% = 21\,000$ DH ; elle est limitée à $200\,000 - 185\,000 = 15\,000$ DH.
2. Avec 100 000 DH de réserve, le plafond n'est pas atteint : la dotation est de **21 000 DH**.
3. Réserve légale : **1140** ; bénéfice avant affectation : **1191** Résultat net de l'exercice (créditeur).

</details>

### Exercice 6 — Plan de comptes d'une nouvelle entreprise

M. Tazi crée à Meknès une SARL de distribution de fournitures scolaires. Proposez le numéro et l'intitulé du compte pour : 1) capital apporté par les associés ; 2) honoraires du notaire pour la constitution de la société ; 3) achat d'un fonds commercial ; 4) camionnette de livraison ; 5) ordinateurs ; 6) stock de cahiers ; 7) clients ; 8) dettes envers la banque à 5 ans ; 9) espèces en caisse ; 10) achats de cahiers ; 11) ventes de cahiers ; 12) frais de transport payés à un transporteur.

<details><summary>Voir le corrigé</summary>

1) 1111 Capital social. 2) 2111 Frais de constitution. 3) 2230 Fonds commercial. 4) 2340 Matériel de transport. 5) 2355 Matériel informatique. 6) 3111 Marchandises. 7) 3421 Clients. 8) 1481 Emprunts auprès des établissements de crédit. 9) 5161 Caisses. 10) 6111 Achats de marchandises. 11) 7111 Ventes de marchandises au Maroc. 12) 6142 Transports.

</details>
`,
    qcm: [
      { q: "La classe 4 regroupe les comptes :", choix: ["D'actif circulant", "De passif circulant", "De trésorerie", "De charges"], bonne: 1, explication: "Fournisseurs, État, personnel…" },
      { q: "Dans le numéro 6111, le poste est :", choix: ["6", "61", "611", "6111"], bonne: 2, explication: "Trois chiffres : achats revendus de marchandises." },
      { q: "Le compte 2834 est :", choix: ["Un compte d'immobilisation", "Un compte d'amortissement", "Un compte de provision", "Un compte de charges"], bonne: 1, explication: "8 en deuxième position." },
      { q: "Le compte des RRR obtenus sur achats de marchandises est :", choix: ["7119", "6119", "6111", "7386"], bonne: 1, explication: "9 en quatrième position." },
      { q: "Les comptes de gestion sont ceux des classes :", choix: ["1 et 2", "3 et 4", "6 et 7", "8 et 9"], bonne: 2, explication: "Charges et produits." },
      { q: "L'achat à crédit d'un camion se crédite au compte :", choix: ["4411", "4481", "3421", "5141"], bonne: 1, explication: "Dettes sur acquisitions d'immobilisations." },
      { q: "Le compte 5520 Crédits d'escompte figure :", choix: ["À l'actif circulant", "En trésorerie-passif", "Au financement permanent", "Au CPC"], bonne: 1, explication: "Classe 5, rubrique 55." },
      { q: "La TVA sur l'achat d'une machine se débite au compte :", choix: ["34552", "34551", "4455", "4456"], bonne: 1, explication: "TVA récupérable sur immobilisations." },
      { q: "Le compte 3942 correspond à :", choix: ["Clients", "Provisions pour dépréciation des clients", "Clients, effets à recevoir", "Clients douteux"], bonne: 1, explication: "9 en deuxième position dans la classe 3." },
      { q: "La classe 0 concerne :", choix: ["Les charges", "Les comptes spéciaux (engagements hors bilan)", "Les stocks", "Le capital"], bonne: 1, explication: "Informations données dans l'ETIC." },
      { q: "Une avance reçue d'un client sur une commande est inscrite au compte :", choix: ["7111 Ventes", "4421 Clients, avances et acomptes reçus", "3421 Clients", "3411 Fournisseurs, avances versées"], bonne: 1, explication: "La prestation n'est pas faite : c'est une dette envers le client, pas un produit." },
      { q: "Le compte 1199 enregistre :", choix: ["Un bénéfice", "Une perte de l'exercice", "Le capital", "Une réserve"], bonne: 1, explication: "1191 pour un résultat créditeur (bénéfice), 1199 pour un résultat débiteur (perte)." },
      { q: "Capital 500 000, réserve légale 48 000, bénéfice 100 000 : la dotation à la réserve légale est de :", choix: ["5 000", "2 000", "10 000", "0"], bonne: 1, explication: "5 pour cent donnerait 5 000, mais le plafond de 50 000 limite la dotation à 2 000." },
      { q: "Le compte 5115 Virements de fonds :", choix: ["Enregistre les virements reçus des clients", "Est un compte de passage entre deux comptes de trésorerie", "Est une dette bancaire", "Est un compte de produit"], bonne: 1, explication: "Son solde est normalement nul une fois le transfert terminé." },
    ],
  },
  6: {
    titre: "L'organisation comptable",
    description: "L'organisation comptable : pièces justificatives, livre-journal, grand livre, balance et ses limites, journaux auxiliaires et centralisation, exercice corrigé.",
    resume: md`
## L'essentiel — L'organisation comptable

- Pas d'écriture sans **pièce justificative** (facture, avoir, relevé bancaire, bulletin de paie…), conservée 10 ans.
- **Journal** : ordre chronologique ; date, comptes, libellé, montants ; pas de rature, corrections par contre-passation ; coté et paraphé.
- **Grand livre** : ensemble des comptes ; report de chaque montant du journal.
- **Balance** : mouvements et soldes de chaque compte ; total mvts D = total mvts C ; total SD = total SC.
- Limites : omissions, doublons, erreurs d'imputation, inversions et erreurs compensées ne sont pas détectées.
- Journaux auxiliaires (achats, ventes, banque, caisse, OD) centralisés chaque mois ; comptes individuels clients et fournisseurs ; virements internes (5115).
- Rapprochement bancaire : partir des deux soldes (compte 5141 et relevé), corriger chacun des opérations que l'autre n'a pas encore vues ; les soldes rectifiés doivent être égaux.
- Seules les opérations connues de la banque et pas de l'entreprise (frais, virements reçus, prélèvements) donnent lieu à des écritures chez l'entreprise.
- Cas complet : bilan d'ouverture → journal → grand livre → balance → inventaire → CPC et bilan ; contrôle du résultat par différence des situations nettes.
`,
    exercices: md`
### Exercice 2 — Erreurs et balance

Pour chaque erreur, dites si la balance reste équilibrée : 1) une facture d'achat de 12 000 DH oubliée ; 2) un loyer de 3 000 DH enregistré en 6134 au lieu de 6131 ; 3) une vente de 8 000 DH reportée au grand livre pour 8 000 au débit de 3421 mais 800 au crédit de 7111 ; 4) un chèque fournisseur saisi deux fois.

<details><summary>Voir le corrigé</summary>

1) Équilibrée (omission complète). 2) Équilibrée (erreur d'imputation). 3) **Déséquilibrée** : les débits dépassent les crédits de 7 200 DH, la balance révèle l'erreur. 4) Équilibrée (doublon). Seule l'erreur 3 est détectée par la balance.

</details>

### Exercice 3 — Centralisation du journal des ventes

En mai, le journal auxiliaire des ventes totalise : clients 312 000 DH ; ventes de marchandises 260 000 DH ; TVA facturée 52 000 DH. Passez l'écriture de centralisation au journal général.

<details><summary>Voir le corrigé</summary>

D 3421 Clients 312 000 / C 7111 Ventes de marchandises 260 000 ; C 4455 État, TVA facturée 52 000. Libellé : « Centralisation du journal des ventes de mai ». Contrôle : $260\,000 + 52\,000 = 312\,000$.

</details>

### Exercice 4 — Du journal à la balance : Ouarzazate Tours

Bilan d'ouverture au 1ᵉʳ mai de l'agence Ouarzazate Tours (en DH) : matériel informatique 24 000 ; mobilier de bureau 16 000 ; clients 9 000 ; banque 38 000 ; caisse 3 000 ; capital social 75 000 ; fournisseurs 15 000. En mai :
1. Prestations de voyage facturées à crédit : 22 000.
2. Paiement d'un fournisseur par chèque : 10 000.
3. Encaissement d'un client en espèces : 6 000.
4. Achat d'une imprimante par chèque : 3 500.
5. Facture d'électricité payée en espèces : 800.
6. Commission versée par virement à un intermédiaire : 2 000.

Passez les écritures, établissez la balance et calculez le résultat de mai (TVA ignorée).

<details><summary>Voir le corrigé</summary>

Écritures : (1) D 3421 / C 7124 22 000 ; (2) D 4411 / C 5141 10 000 ; (3) D 5161 / C 3421 6 000 ; (4) D 2355 / C 5141 3 500 ; (5) D 6125 / C 5161 800 ; (6) D 6136 / C 5141 2 000.

| Compte | Mvts D | Mvts C | SD | SC |
|---|--:|--:|--:|--:|
| 1111 | | 75 000 | | 75 000 |
| 2351 | 16 000 | | 16 000 | |
| 2355 | 27 500 | | 27 500 | |
| 3421 | 31 000 | 6 000 | 25 000 | |
| 4411 | 10 000 | 15 000 | | 5 000 |
| 5141 | 38 000 | 15 500 | 22 500 | |
| 5161 | 9 000 | 800 | 8 200 | |
| 6125 | 800 | | 800 | |
| 6136 | 2 000 | | 2 000 | |
| 7124 | | 22 000 | | 22 000 |
| **Totaux** | **134 300** | **134 300** | **102 000** | **102 000** |

Résultat de mai $= 22\,000 - 800 - 2\,000 = 19\,200$ DH (bénéfice).

</details>

### Exercice 5 — Rapprochement bancaire de Nador Froid

Au 30 avril, le compte 5141 de la société Nador Froid présente un solde débiteur de 18 250 DH ; le relevé de la banque, un solde créditeur de 21 640 DH. Le pointage fait apparaître :
- un chèque de 5 300 DH émis au profit d'un fournisseur, non encore présenté ;
- des frais d'encaissement d'effet de 120 DH HT, TVA 10 %, prélevés par la banque ;
- le prélèvement de la prime d'assurance du véhicule, 1 500 DH, non enregistré par l'entreprise ;
- un virement d'un client de 2 600 DH, non enregistré par l'entreprise ;
- un chèque client déposé le 30 avril, non encore crédité par la banque.
1. Calculez le montant du chèque client non encore crédité.
2. Présentez l'état de rapprochement.
3. Passez les écritures nécessaires chez Nador Froid.

<details><summary>Voir le corrigé</summary>

1. Solde rectifié de l'entreprise $= 18\,250 - 132 - 1\,500 + 2\,600 = 19\,218$ DH. Côté banque : $21\,640 - 5\,300 + x = 19\,218$, donc $x = 2\,878$ DH.
2.

| Entreprise | Montant | Banque | Montant |
|---|--:|---|--:|
| Solde | 18 250 | Solde | 21 640 |
| − frais TTC | −132 | − chèque fournisseur | −5 300 |
| − assurance | −1 500 | + chèque client | +2 878 |
| + virement client | +2 600 | | |
| **Solde rectifié** | **19 218** | **Solde rectifié** | **19 218** |

3. D 6147 120 ; D 34552 12 / C 5141 132. D 6134 Primes d'assurances 1 500 / C 5141 1 500. D 5141 / C 3421 2 600.

</details>

### Exercice 6 — La balance détecte-t-elle l'erreur ?

Pour chaque erreur commise chez Kénitra Agro, dites si la balance sera déséquilibrée, puis proposez la correction :
1. Achat de marchandises de 6 000 DH à crédit enregistré D 6111 6 000 / C 4411 600.
2. Facture de vente de 3 200 DH oubliée.
3. Loyer de 2 500 DH enregistré en 6134 au lieu de 6131.
4. Vente de 4 000 DH enregistrée deux fois.
5. Au grand livre, un débit de 4 500 DH au compte Clients reporté pour 5 400 DH.

<details><summary>Voir le corrigé</summary>

1. **Détectée** (débits ≠ crédits de 5 400). Correction : rectifier le montant crédité pour qu'il atteigne 6 000 DH, soit 5 400 DH de plus au crédit de 4411. En pratique, un logiciel comptable refuse de valider une écriture déséquilibrée : cette erreur n'existe que dans une comptabilité manuelle.
2. **Non détectée** (omission). Correction : passer l'écriture D 3421 / C 7111 3 200.
3. **Non détectée** (erreur d'imputation). Correction : D 6131 / C 6134 2 500.
4. **Non détectée** (doublon). Correction : contre-passation D 7111 / C 3421 4 000.
5. **Détectée** (les soldes débiteurs dépassent les soldes créditeurs de 900). Correction du report dans le compte Clients : le journal est juste, seule la reprise au grand livre est rectifiée.

</details>
`,
    qcm: [
      { q: "Le journal enregistre les opérations :", choix: ["Par compte", "Par ordre chronologique", "Par montant", "Par client"], bonne: 1, explication: "Jour par jour." },
      { q: "Le grand livre regroupe :", choix: ["Les pièces justificatives", "L'ensemble des comptes", "Les états de synthèse", "Les déclarations fiscales"], bonne: 1, explication: "Classement par compte." },
      { q: "Une erreur au journal se corrige :", choix: ["En raturant", "Par une écriture de contre-passation ou de correction", "Au crayon", "En arrachant la page"], bonne: 1, explication: "Pas de rature ni de surcharge." },
      { q: "La balance vérifie que :", choix: ["Les comptes sont justes", "Total des débits = total des crédits", "Le bénéfice est positif", "La TVA est payée"], bonne: 1, explication: "Et total SD = total SC." },
      { q: "L'omission d'une écriture :", choix: ["Déséquilibre la balance", "N'est pas détectée par la balance", "Est détectée par le CPC", "Est impossible"], bonne: 1, explication: "Débits et crédits manquent du même montant." },
      { q: "Le journal auxiliaire des ventes enregistre :", choix: ["Les factures et avoirs clients", "Les paiements aux fournisseurs", "Les salaires", "Les amortissements"], bonne: 0, explication: "Il est centralisé périodiquement." },
      { q: "Le compte 5115 Virements de fonds sert à :", choix: ["Payer les fournisseurs", "Éviter d'enregistrer deux fois un transfert entre trésoreries", "Enregistrer les ventes", "Calculer la TVA"], bonne: 1, explication: "Transit entre caisse et banque par exemple." },
      { q: "Les pièces justificatives doivent être conservées :", choix: ["1 an", "5 ans", "10 ans", "Jusqu'à la clôture"], bonne: 2, explication: "Loi 9-88." },
      { q: "Le lettrage d'un compte client consiste à :", choix: ["Le renommer", "Rapprocher factures et règlements correspondants", "Le solder par un produit", "Le supprimer"], bonne: 1, explication: "Il fait apparaître les factures non réglées." },
      { q: "Une balance comprend pour chaque compte :", choix: ["Uniquement le solde", "Les mouvements débit et crédit et le solde", "La date de chaque opération", "Les pièces justificatives"], bonne: 1, explication: "Deux contrôles d'égalité." },
      { q: "Lors du rapprochement bancaire, les frais prélevés par la banque :", choix: ["Corrigent le solde de la banque", "Corrigent le solde de l'entreprise et donnent lieu à une écriture", "Sont ignorés", "Sont un produit"], bonne: 1, explication: "L'entreprise ne les connaissait pas : elle doit les enregistrer." },
      { q: "Un chèque émis par l'entreprise et non encore présenté à la banque :", choix: ["Se corrige chez l'entreprise", "Se retranche du solde de la banque dans l'état de rapprochement", "Donne lieu à une écriture", "Est une erreur"], bonne: 1, explication: "La banque ne l'a pas encore débité : simple décalage, pas d'écriture." },
      { q: "Dans la balance, les mouvements comprennent :", choix: ["Seulement les opérations de la période", "Les soldes d'ouverture et les opérations de la période", "Seulement les soldes", "Les écritures d'inventaire uniquement"], bonne: 1, explication: "Sinon le total des mouvements ne correspondrait pas aux soldes." },
      { q: "Un solde débiteur du compte 5141 chez l'entreprise apparaît sur le relevé bancaire :", choix: ["Au débit", "Au crédit", "Il n'apparaît pas", "En négatif"], bonne: 1, explication: "La banque tient le compte de son point de vue : elle doit cette somme au client." },
    ],
  },
  7: {
    titre: "La taxe sur la valeur ajoutée (TVA)",
    description: "La TVA au Maroc en 2026 : mécanisme, taux de 20 % et 10 %, calculs HT/TTC, comptes 4455, 34551, 34552, 4456, 3456, liquidation, crédit de TVA et déclaration.",
    resume: md`
## L'essentiel — La TVA

- Impôt indirect supporté par le consommateur final ; **neutre** pour l'entreprise (comptes de tiers, jamais au CPC).
- Taux 2026 : **20 %** (normal), **10 %** (réduit) ; appliquer le taux de l'énoncé.
- HT = TTC / (1 + t) ; TVA d'un TTC = TTC / 6 à 20 %, TTC / 11 à 10 %.
- Comptes : 4455 facturée ; 34551 récupérable sur immobilisations ; 34552 sur charges ; 4456 due ; 3456 crédit.
- TVA due = facturée − récupérable (charges + immobilisations) − crédit antérieur ; si négatif : crédit de TVA (D 3456).
- Déduction : facture régulière, dépense liée à l'activité, paiement ; exclusions (voitures de tourisme…).
- Déclaration mensuelle (CA ≥ 1 000 000 DH) ou trimestrielle, avant la fin du mois suivant.
- Champ : opérations imposables ; exonérées **avec** droit à déduction (exportations : crédit de TVA remboursable) ; exonérées **sans** droit à déduction (produits de base : la TVA des achats devient une charge) ; hors champ.
- Régime de l'**encaissement** (droit commun) : TVA facturée exigible le mois du paiement du client ; option pour le régime des **débits** (mois de la facture).
- La règle du décalage d'un mois des anciens manuels est supprimée depuis la loi de finances 2014.
`,
    exercices: md`
### Exercice 2 — HT, TVA, TTC

Complétez : a) HT 45 000, taux 20 % : TVA ? TTC ? b) TTC 26 400, taux 10 % : HT ? TVA ? c) TTC 74 400, taux 20 % : HT ? TVA ? d) TVA 3 600 au taux de 20 % : HT ? TTC ?

<details><summary>Voir le corrigé</summary>

a) TVA 9 000 ; TTC 54 000. b) HT $26\,400 / 1{,}10 = 24\,000$ ; TVA 2 400. c) HT $74\,400 / 1{,}20 = 62\,000$ ; TVA 12 400. d) HT $3\,600 / 0{,}20 = 18\,000$ ; TTC 21 600.

</details>

### Exercice 3 — Liquidation avec TVA non récupérable

En juin : ventes HT 500 000 (20 %) ; achats de marchandises HT 300 000 (20 %) ; achat d'une voiture de tourisme pour le directeur commercial 240 000 HT (20 %) ; achat d'un ordinateur 20 000 HT (20 %) ; pas de crédit antérieur.

1. Calculez la TVA due.
2. Comment enregistrer la voiture ?

<details><summary>Voir le corrigé</summary>

**1)** TVA facturée 100 000 ; récupérable sur charges 60 000 ; sur immobilisations : ordinateur seulement 4 000 (la TVA de la voiture de tourisme est exclue). TVA due $= 100\,000 - 60\,000 - 4\,000 = \mathbf{36\,000}$ DH.

**2)** La voiture est inscrite **TTC** : D 2340 Matériel de transport 288 000 / C 4481 Dettes sur acquisitions d'immobilisations 288 000. La TVA non récupérable fait partie du coût (et sera amortie).

</details>

### Exercice 4 — TVA exigible sous le régime de l'encaissement

L'entreprise Fès Textiles (régime de l'encaissement, déclaration mensuelle) réalise : le 5 juin, une vente de 90 000 DH HT (TVA 20 %) ; le client règle 48 000 DH le 20 juin et le solde le 10 juillet. Le 12 juin, elle achète des marchandises 40 000 DH HT (TVA 20 %), payées le 3 juillet. Le 18 juin, elle paie par chèque une facture d'entretien de 6 000 DH HT (TVA 20 %) reçue le même jour.
1. Calculez la TVA exigible de juin et de juillet au titre de la vente.
2. Calculez la TVA récupérable de juin et de juillet.
3. Déterminez la TVA due de juin (aucun crédit antérieur).

<details><summary>Voir le corrigé</summary>

1. Vente TTC $= 108\,000$ DH. Juin : $48\,000 / 6 = 8\,000$ DH ; juillet : $(108\,000 - 48\,000) / 6 = 10\,000$ DH.
2. Juin : entretien payé en juin, $6\,000 \times 20\,\% = 1\,200$ DH. Juillet : marchandises payées en juillet, $40\,000 \times 20\,\% = 8\,000$ DH.
3. TVA due de juin $= 8\,000 - 1\,200 = 6\,800$ DH.

</details>

### Exercice 5 — Liquidation avec crédit de TVA

En septembre, la société Tadla Équipements a enregistré : TVA facturée 46 000 DH ; TVA récupérable sur charges 31 500 DH ; TVA sur l'achat d'une machine 24 000 DH ; crédit de TVA d'août 3 200 DH.
1. Calculez le résultat de la liquidation de septembre.
2. Passez l'écriture de liquidation.
3. En octobre, TVA facturée 52 000 DH et TVA récupérable sur charges 28 000 DH. Calculez la TVA due d'octobre et passez les écritures de liquidation et de paiement par chèque en novembre.

<details><summary>Voir le corrigé</summary>

1. $46\,000 - 31\,500 - 24\,000 - 3\,200 = -12\,700$ DH : crédit de TVA de 12 700 DH.
2. D 4455 46 000 ; D 3456 12 700 / C 34552 31 500 ; C 34551 24 000 ; C 3456 3 200 (totaux 58 700).
3. TVA due d'octobre $= 52\,000 - 28\,000 - 12\,700 = 11\,300$ DH. Liquidation : D 4455 52 000 / C 34552 28 000 ; C 3456 12 700 ; C 4456 11 300. Paiement en novembre : D 4456 / C 5141 11 300.

</details>

### Exercice 6 — Exportateur et produits exonérés

1. La société Souss Primeurs exporte toute sa production. En mai, elle achète des emballages 80 000 DH HT et des engrais 45 000 DH HT, TVA 20 % sur les deux. Quel est le sort de la TVA de ses achats ? Quel compte est débité en fin de mois ?
2. Une boulangerie artisanale de Salé vend du pain ordinaire (exonéré sans droit à déduction) et achète un four 120 000 DH HT, TVA 20 %. Pour quel montant le four est-il inscrit à l'actif ? Pourquoi ?
3. Un commerçant reçoit une facture de 7 200 DH TTC pour l'entretien de la voiture de tourisme de son gérant. Combien peut-il récupérer de TVA ?

<details><summary>Voir le corrigé</summary>

1. Les exportations sont exonérées **avec** droit à déduction : la TVA des achats, $125\,000 \times 20\,\% = 25\,000$ DH, est récupérable. Comme aucune TVA n'est facturée, elle forme un crédit de TVA : D 3456 / C 34552 25 000 ; l'exportateur peut en demander le remboursement selon les conditions du CGI.
2. L'activité est exonérée **sans** droit à déduction : la TVA de 24 000 DH n'est pas récupérable et s'ajoute au coût ; le four est inscrit pour **144 000 DH** (TTC).
3. **Rien** : la TVA sur les voitures de tourisme et leurs frais est exclue du droit à déduction ; la charge est enregistrée pour 7 200 DH TTC.

</details>
`,
    qcm: [
      { q: "La TVA est supportée en définitive par :", choix: ["L'entreprise productrice", "Le consommateur final", "Le fournisseur", "La banque"], bonne: 1, explication: "L'entreprise ne fait que la collecter." },
      { q: "Le taux normal de TVA au Maroc en 2026 est :", choix: ["14 %", "20 %", "10 %", "7 %"], bonne: 1, explication: "Le taux réduit est de 10 %." },
      { q: "La TVA contenue dans 12 000 DH TTC au taux de 20 % est :", choix: ["2 400", "2 000", "1 200", "2 200"], bonne: 1, explication: "12 000 divisé par 6." },
      { q: "La TVA sur une vente est créditée au compte :", choix: ["34552", "4455", "4456", "3456"], bonne: 1, explication: "État, TVA facturée." },
      { q: "La TVA sur l'achat d'un matériel est débitée au compte :", choix: ["34552", "34551", "4455", "6111"], bonne: 1, explication: "TVA récupérable sur immobilisations." },
      { q: "TVA facturée 40 000, récupérable 46 000. Il en résulte :", choix: ["Une TVA due de 6 000", "Un crédit de TVA de 6 000", "Une TVA due de 86 000", "Rien"], bonne: 1, explication: "Débit du compte 3456." },
      { q: "Le compte 4456 État, TVA due est soldé :", choix: ["Lors de la vente", "Lors du paiement à l'État", "Lors de l'achat", "À la clôture seulement"], bonne: 1, explication: "D 4456 / C 5141." },
      { q: "Une entreprise dont le CA taxable dépasse 1 000 000 DH déclare la TVA :", choix: ["Chaque année", "Chaque trimestre", "Chaque mois", "Tous les deux ans"], bonne: 2, explication: "Régime mensuel." },
      { q: "La TVA sur une voiture de tourisme d'une entreprise commerciale ordinaire :", choix: ["Est récupérable", "N'est pas récupérable et s'ajoute au coût", "Est un produit", "Est remboursée par l'État"], bonne: 1, explication: "Exclusion du droit à déduction." },
      { q: "Pour l'entreprise assujettie, la TVA est :", choix: ["Une charge", "Un produit", "Neutre", "Une immobilisation"], bonne: 2, explication: "Elle transite par des comptes de tiers." },
      { q: "Une entreprise exportatrice est :", choix: ["Exonérée sans droit à déduction", "Exonérée avec droit à déduction", "Hors champ", "Imposable à 10 pour cent"], bonne: 1, explication: "Elle ne facture pas de TVA mais récupère celle de ses achats, d'où un crédit de TVA." },
      { q: "Sous le régime de l'encaissement, la TVA d'une vente de mars payée en mai est déclarée au titre de :", choix: ["Mars", "Mai", "Avril", "Décembre"], bonne: 1, explication: "La TVA devient exigible lors de l'encaissement." },
      { q: "Pour une activité exonérée sans droit à déduction, la TVA payée sur un achat de matériel :", choix: ["Est récupérée en 34551", "S'ajoute au coût du matériel", "Est un produit", "Est remboursée par l'État"], bonne: 1, explication: "Non récupérable, elle fait partie du coût d'acquisition." },
      { q: "TVA facturée 30 000, récupérable sur charges 22 000, sur immobilisations 12 000 : le résultat est :", choix: ["TVA due de 4 000", "Crédit de TVA de 4 000", "TVA due de 64 000", "Crédit de 34 000"], bonne: 1, explication: "30 000 moins 34 000 donne moins 4 000 : un crédit de TVA." },
    ],
  },
  8: {
    titre: "La facturation « doit »",
    description: "La facture doit : rabais, remises, ristournes, escompte, port, cascade jusqu'au net à payer, écritures chez le vendeur et l'acheteur, exercices corrigés.",
    resume: md`
## L'essentiel — La facturation « doit »

- Réductions commerciales : **rabais** (défaut), **remise** (volume, qualité du client), **ristourne** (chiffre d'affaires de la période) ; en cascade.
- Taux global = 1 − (1 − t1)(1 − t2) ; ne jamais additionner.
- **Escompte** (réduction financière) sur le **net commercial** : 6386 chez le vendeur, 7386 chez l'acheteur.
- Cascade : brut → RRR → net commercial → escompte → net financier → port → HT → TVA → TTC (+ consignation).
- Sur facture, les RRR ne sont pas comptabilisés : on enregistre le net commercial (7111 / 6111).
- Port facturé : 71276 (vendeur) / 6142 (acheteur), soumis à TVA.
- Remonter la cascade : diviser par (1 + t), (1 − e), (1 − r).
- Comptes selon la nature : 6111/7111 marchandises, 6121 matières premières, 6122 fournitures consommables, 6123 emballages, 7121 biens produits, 7124 services ; à l'étranger 7113, 7122, 7125 (sans TVA).
- Avance reçue sur commande : 4421 chez le vendeur (3411 chez l'acheteur), déduite à la facture.
- Vente en devises : créance au cours du jour de la facture ; écart au règlement en **6331 Pertes de change** ou **7331 Gains de change** ; la vente n'est pas modifiée.
- Délais de paiement (loi 69-21) : 60 jours à défaut d'accord, 120 jours au maximum s'ils sont convenus.
`,
    exercices: md`
### Exercice 2 — Facture avec deux remises

Brut 120 000 DH ; remises 8 % et 5 % ; escompte 1 % ; franco de port ; TVA 20 %. Établissez la facture et l'écriture chez l'acheteur (paiement par chèque).

<details><summary>Voir le corrigé</summary>

Net 1 $= 110\,400$ ; net commercial $= 110\,400 \times 0{,}95 = 104\,880$ ; escompte $1\,048{,}80$ ; net financier = HT $= 103\,831{,}20$ ; TVA $20\,766{,}24$ ; TTC $124\,597{,}44$.

Acheteur : D 6111 104 880,00 ; D 34552 20 766,24 / C 7386 1 048,80 ; C 5141 124 597,44. Contrôle : $125\,646{,}24$ de part et d'autre.

</details>

### Exercice 3 — Remonter la cascade

Une facture indique un net à payer de 29 400 DH TTC (TVA 20 %) dont un port de 500 DH HT. Les conditions sont : remise 4 %, escompte 2 %. Retrouvez le brut.

<details><summary>Voir le corrigé</summary>

HT $= 29\,400 / 1{,}20 = 24\,500$ ; net financier $= 24\,500 - 500 = 24\,000$ ; net commercial $= 24\,000 / 0{,}98 \approx 24\,489{,}80$ ; brut $= 24\,489{,}80 / 0{,}96 \approx \mathbf{25\,510{,}20}$ DH.

</details>

### Exercice 4 — Exportation d'huile d'argan

La coopérative Atlas Argan exporte le 5 juin vers la France de l'huile d'argan pour 8 000 euros ; cours du jour : 1 euro = 10,85 DH. Le client paie par virement le 15 juillet ; cours : 1 euro = 10,95 DH.
1. Passez l'écriture de la vente (biens produits par la coopérative).
2. Passez l'écriture du règlement.
3. Que se passerait-il si le cours du 15 juillet était de 10,70 DH ?

<details><summary>Voir le corrigé</summary>

1. $8\,000 \times 10{,}85 = 86\,800$ DH, sans TVA (exportation) : D 3421 / C 7122 Ventes de biens produits à l'étranger 86 800.
2. Reçu : $8\,000 \times 10{,}95 = 87\,600$ DH ; gain de change de 800 DH : D 5141 87 600 / C 3421 86 800 ; C 7331 Gains de change 800.
3. Reçu : $8\,000 \times 10{,}70 = 85\,600$ DH ; perte de change de 1 200 DH : D 5141 85 600 ; D 6331 Pertes de change 1 200 / C 3421 86 800.

</details>

### Exercice 5 — Avance, facture et transporteur chez l'acheteur

Le magasin Oasis Meubles (Errachidia) commande des chaises à un fabricant de Fès et lui verse le 3 octobre une avance de 5 000 DH par chèque. Le 20 octobre, il reçoit la facture : brut 30 000 DH ; remise 5 % ; TVA 20 % ; avance déduite. Le même jour, il paie en espèces le transporteur routier : 1 500 DH HT, TVA 10 %.
1. Établissez la facture du fabricant et le net à payer.
2. Passez les écritures chez Oasis Meubles (3 octobre et 20 octobre).
3. Quel est le coût d'achat HT des chaises ?

<details><summary>Voir le corrigé</summary>

1. Net commercial $= 30\,000 \times 0{,}95 = 28\,500$ DH ; TVA $= 5\,700$ ; TTC $= 34\,200$ ; avance $-5\,000$ ; **net à payer 29 200 DH**.
2. 3 octobre : D 3411 Fournisseurs, avances et acomptes versés / C 5141 5 000.
20 octobre : D 6111 28 500 ; D 34552 5 700 / C 3411 5 000 ; C 4411 29 200.
20 octobre (transporteur) : D 6142 1 500 ; D 34552 150 / C 5161 1 650.
3. Coût d'achat HT $= 28\,500 + 1\,500 = 30\,000$ DH (prix net et transport ; la TVA récupérable n'en fait pas partie).

</details>

### Exercice 6 — Facture complète chez les deux parties (type examen)

Le Grossiste Drâa vend à la supérette Assafa : brut 40 000 DH ; remise 10 % ; remise supplémentaire 5 % ; escompte 2 % pour paiement rapide ; port facturé 484 DH ; TVA 20 %. La supérette remet un chèque de 10 800 DH à la livraison ; le solde est payable à 30 jours.
1. Établissez la facture et calculez le taux global des remises.
2. Passez l'écriture chez le vendeur et chez l'acheteur.

<details><summary>Voir le corrigé</summary>

1. Net 1 $= 36\,000$ ; net commercial $= 36\,000 \times 0{,}95 = 34\,200$ ; escompte $= 684$ ; net financier $= 33\,516$ ; port $+484$ ; **HT 34 000** ; TVA $6\,800$ ; **TTC 40 800 DH**. Taux global des remises $= 1 - 0{,}90 \times 0{,}95 = 14{,}5\,\%$.
2. Vendeur : D 5141 10 800 ; D 3421 30 000 ; D 6386 684 / C 7111 34 200 ; C 71276 484 ; C 4455 6 800 (totaux 41 484).
Acheteur : D 6111 34 200 ; D 6142 484 ; D 34552 6 800 / C 7386 684 ; C 5141 10 800 ; C 4411 30 000 (totaux 41 484).

</details>
`,
    qcm: [
      { q: "Une réduction pour défaut de qualité est :", choix: ["Une remise", "Un rabais", "Une ristourne", "Un escompte"], bonne: 1, explication: "Réduction exceptionnelle." },
      { q: "L'escompte est calculé sur :", choix: ["Le brut", "Le net commercial", "Le TTC", "Le net financier"], bonne: 1, explication: "Après les réductions commerciales." },
      { q: "Remises successives de 10 % et 10 % : taux global :", choix: ["20 %", "19 %", "21 %", "10 %"], bonne: 1, explication: "1 − 0,9 × 0,9 = 0,19." },
      { q: "Chez le vendeur, l'escompte accordé est débité au compte :", choix: ["7386", "6386", "7119", "6119"], bonne: 1, explication: "Charge financière." },
      { q: "Sur la facture doit, une remise :", choix: ["Est enregistrée en 7119", "N'est pas comptabilisée séparément", "Est enregistrée en 6386", "Est un produit"], bonne: 1, explication: "On enregistre le net commercial." },
      { q: "La TVA est calculée sur :", choix: ["Le brut", "Le net commercial", "Le net financier augmenté du port", "Le TTC"], bonne: 2, explication: "Base HT de la facture." },
      { q: "Le port facturé est, chez l'acheteur, débité au compte :", choix: ["6111", "6142", "71276", "4411"], bonne: 1, explication: "Transports." },
      { q: "Net commercial 20 000, escompte 2 %, TVA 20 %, pas de port. Le TTC est :", choix: ["24 000", "23 520", "23 600", "19 600"], bonne: 1, explication: "19 600 × 1,2." },
      { q: "Chez l'acheteur, l'escompte obtenu est :", choix: ["Une charge financière", "Un produit financier", "Un produit d'exploitation", "Une diminution des achats"], bonne: 1, explication: "Compte 7386." },
      { q: "Le brut correspondant à un net commercial de 19 000 après une remise de 5 % est :", choix: ["19 950", "20 000", "18 050", "19 500"], bonne: 1, explication: "19 000 / 0,95." },
      { q: "Une vente de marchandises à un client étranger est enregistrée au compte :", choix: ["7111", "7113", "7124", "7386"], bonne: 1, explication: "7113 Ventes de marchandises à l'étranger, sans TVA." },
      { q: "Le client étranger paie à un cours inférieur à celui de la facture : l'écart est :", choix: ["Un gain de change 7331", "Une perte de change 6331", "Une réduction de la vente", "Un escompte"], bonne: 1, explication: "L'entreprise reçoit moins de dirhams que prévu : c'est une charge financière." },
      { q: "Une avance reçue d'un client sur commande est créditée au compte :", choix: ["7111", "4421", "3421", "3411"], bonne: 1, explication: "C'est une dette envers le client jusqu'à la livraison." },
      { q: "À défaut d'accord entre commerçants, le délai de paiement légal est de :", choix: ["30 jours", "60 jours", "90 jours", "120 jours"], bonne: 1, explication: "Loi 69-21 : 60 jours à compter de la facture, 120 jours au maximum s'il est convenu." },
    ],
  },
  9: {
    titre: "La facture d'avoir et les emballages",
    description: "Facture d'avoir et emballages : retours, RRR hors facture (7119/6119), escompte hors facture, consignation, déconsignation, boni et mali, avec exercices.",
    resume: md`
## L'essentiel — Avoirs et emballages

- Avoir : diminue la dette du client après la facture ; réduit aussi la TVA.
- Retour : écriture inverse sur 7111 / 6111. Réduction commerciale hors facture : **7119** (vendeur) / **6119** (acheteur). Escompte hors facture : 6386 / 7386.
- Emballages : perdus (dans le prix), récupérables non identifiables (stocks), identifiables (immobilisations), **consignés**.
- Consignation : non soumise à TVA ; ajoutée au TTC ; **4425** chez le vendeur, **3413** chez le client.
- Déconsignation : retour au prix de consigne (annulation) ; reprise inférieure : **boni** 71275 + TVA (vendeur), **mali** 61317 (client) ; emballages conservés : vente 7127 + TVA.
- Le compte 4425 est toujours soldé à la déconsignation.
- Matériel d'emballage (2332) et emballages récupérables identifiables (2333) : immobilisations, TVA en 34551.
- Emballages perdus (61231) et récupérables non identifiables (61232) : achats, puis stock 3123 à l'inventaire ; revente d'emballages : 7127 + TVA.
- Emballages perdus facturés avec les produits : aucune écriture séparée.
- Retenue de garantie : 3423 chez le fournisseur, 4413 chez le client ; somme due mais payée à la réception définitive.
`,
    exercices: md`
### Exercice 2 — Avoir mixte

Un avoir comprend : retour de marchandises 5 000 DH HT et rabais hors facture 1 500 DH HT, TVA 20 %. Passez l'écriture chez le vendeur et chez l'acheteur.

<details><summary>Voir le corrigé</summary>

TVA $= 6\,500 \times 20\,\% = 1\,300$ ; avoir $7\,800$.

Vendeur : D 7111 5 000 ; D 7119 1 500 ; D 4455 1 300 / C 3421 7 800.
Acheteur : D 4411 7 800 / C 6111 5 000 ; C 6119 1 500 ; C 34552 1 300.

</details>

### Exercice 3 — Déconsignation

300 bouteilles consignées à 20 DH. Le client rend 240 bouteilles reprises à 16 DH et garde les autres, facturées 20 DH HT (TVA 20 %). Passez les écritures chez le vendeur.

<details><summary>Voir le corrigé</summary>

Rendues : consignation $4\,800$ ; reprise $3\,840$ ; boni $960$ ; TVA $192$ ; D 4425 4 800 / C 71275 960 ; C 4455 192 ; C 3421 3 648.

Conservées : 60 bouteilles, $1\,200$ HT, TVA $240$ : D 4425 1 200 ; D 3421 240 / C 7127 1 200 ; C 4455 240.

</details>

### Exercice 4 — Quel compte pour quel emballage ?

La société Meknès Olives réalise les achats suivants (TVA 20 %, à crédit). Donnez l'écriture de chacun :
1. Une machine de mise en bocaux : 80 000 DH HT.
2. 10 000 bocaux en verre non récupérés par les clients : 9 000 DH HT.
3. 20 citernes inox numérotées, réutilisées pendant plusieurs années : 60 000 DH HT.
4. 500 caisses en plastique réutilisables, non suivies individuellement : 7 500 DH HT.

<details><summary>Voir le corrigé</summary>

1. D 2332 80 000 ; D 34551 16 000 / C 4481 96 000 (matériel d'emballage : immobilisation).
2. D 61231 9 000 ; D 34552 1 800 / C 4411 10 800 (emballages perdus).
3. D 2333 60 000 ; D 34551 12 000 / C 4481 72 000 (récupérables identifiables : immobilisation).
4. D 61232 7 500 ; D 34552 1 500 / C 4411 9 000 (récupérables non identifiables).

</details>

### Exercice 5 — Avoir pour retour et rabais

Le 10 mars, la société Kénitra Textile a facturé à la boutique Lina des marchandises pour 60 000 DH HT, TVA 20 %. Le 18 mars, elle lui adresse un avoir : retour de marchandises défectueuses 5 000 DH HT ; rabais de 4 % sur le reste de la livraison pour retard.
1. Calculez le montant de l'avoir.
2. Passez l'écriture chez le vendeur et chez l'acheteur.
3. Quel montant la boutique doit-elle encore ?

<details><summary>Voir le corrigé</summary>

1. Rabais $= (60\,000 - 5\,000) \times 4\,\% = 2\,200$ DH ; réductions HT $= 5\,000 + 2\,200 = 7\,200$ ; TVA $= 1\,440$ ; **avoir TTC 8 640 DH**.
2. Vendeur : D 7111 5 000 ; D 7119 2 200 ; D 4455 1 440 / C 3421 8 640. Acheteur : D 4411 8 640 / C 6111 5 000 ; C 6119 2 200 ; C 34552 1 440.
3. $72\,000 - 8\,640 = 63\,360$ DH.

</details>

### Exercice 6 — Consignation et déconsignation complètes (type examen)

La Source Tazekka vend à un café de Taza des boissons pour 20 000 DH HT, TVA 20 %, et consigne 200 casiers à 40 DH. Un mois plus tard, le café rend 150 casiers, repris à 35 DH ; il conserve les 50 autres.
1. Établissez la facture et passez l'écriture chez les deux parties.
2. Passez les écritures de la déconsignation chez les deux parties.
3. Calculez ce que le café doit finalement et vérifiez le résultat.

<details><summary>Voir le corrigé</summary>

1. HT 20 000 ; TVA 4 000 ; TTC 24 000 ; consignation 8 000 ; **net à payer 32 000 DH**. Vendeur : D 3421 32 000 / C 7111 20 000 ; C 4455 4 000 ; C 4425 8 000. Café : D 6111 20 000 ; D 34552 4 000 ; D 3413 8 000 / C 4411 32 000.
2. Retour : consignation $150 \times 40 = 6\,000$ ; reprise $150 \times 35 = 5\,250$ ; boni 750 HT ; TVA 150 ; avoir $6\,000 - 900 = 5\,100$.
Vendeur : D 4425 6 000 / C 71275 750 ; C 4455 150 ; C 3421 5 100. Café : D 4411 5 100 ; D 61317 750 ; D 34552 150 / C 3413 6 000.
Conservés : $50 \times 40 = 2\,000$ HT ; TVA 400.
Vendeur : D 4425 2 000 ; D 3421 400 / C 7127 2 000 ; C 4455 400. Café : D 61232 2 000 ; D 34552 400 / C 3413 2 000 ; C 4411 400.
3. Dette du café $= 32\,000 - 5\,100 + 400 = 27\,300$ DH. Vérification : boissons 24 000 + casiers conservés TTC 2 400 + mali TTC 900 = 27 300 DH ✓. Le compte 4425 est soldé : $8\,000 - 6\,000 - 2\,000 = 0$.

</details>
`,
    qcm: [
      { q: "Une facture d'avoir :", choix: ["Augmente la dette du client", "Diminue la dette du client", "Est une facture de vente", "N'a pas d'effet sur la TVA"], bonne: 1, explication: "Elle réduit aussi la TVA." },
      { q: "Un rabais accordé après la facture est enregistré chez le vendeur au débit du compte :", choix: ["7111", "7119", "6386", "6119"], bonne: 1, explication: "RRR accordés par l'entreprise." },
      { q: "Chez l'acheteur, une ristourne obtenue hors facture est créditée au compte :", choix: ["6111", "6119", "7386", "7119"], bonne: 1, explication: "Compte soustractif des achats." },
      { q: "La consignation d'emballages est :", choix: ["Soumise à TVA", "Non soumise à TVA", "Un produit", "Une charge"], bonne: 1, explication: "C'est un dépôt de garantie." },
      { q: "Chez le vendeur, la consignation est créditée au compte :", choix: ["3413", "4425", "7127", "4411"], bonne: 1, explication: "Dette envers le client." },
      { q: "Chez le client, la consignation versée est débitée au compte :", choix: ["4425", "3413", "6123", "3421"], bonne: 1, explication: "Créance sur le fournisseur." },
      { q: "Emballages consignés 40 DH, repris 35 DH : pour le vendeur, la différence est :", choix: ["Un mali", "Un boni", "Une remise", "Un escompte"], bonne: 1, explication: "Produit soumis à TVA (71275)." },
      { q: "Les emballages conservés par le client deviennent :", choix: ["Une consignation", "Une vente soumise à TVA", "Un escompte", "Une immobilisation du vendeur"], bonne: 1, explication: "Compte 7127." },
      { q: "Un retour de marchandises chez le vendeur se débite au compte :", choix: ["7119", "7111", "6111", "6119"], bonne: 1, explication: "Il annule la vente." },
      { q: "Le mali sur emballages rendus est, chez le client :", choix: ["Un produit", "Une charge (61317)", "Une créance", "Une dette"], bonne: 1, explication: "Il récupère moins que la consignation versée." },
      { q: "Des conteneurs immatriculés achetés pour plusieurs années sont enregistrés au compte :", choix: ["61231", "2333", "3413", "6123"], bonne: 1, explication: "Emballages récupérables identifiables : immobilisation." },
      { q: "Les pots de yaourt vendus avec leur contenu donnent lieu à :", choix: ["Une écriture séparée en 7127", "Aucune écriture séparée", "Une consignation", "Un avoir"], bonne: 1, explication: "L'emballage perdu est un accessoire de la marchandise, inclus dans son prix." },
      { q: "Chez le fournisseur, une retenue de garantie est enregistrée au compte :", choix: ["4413", "3423", "4425", "7119"], bonne: 1, explication: "C'est une créance sur le client, payable plus tard : 3423 Clients, retenues de garantie." },
      { q: "Un avoir pour retour de marchandises de 3 000 DH HT, TVA 20 pour cent, a un montant TTC de :", choix: ["3 000", "3 600", "2 400", "3 300"], bonne: 1, explication: "3 000 plus 600 de TVA." },
    ],
  },
  10: {
    titre: "Les règlements et les effets de commerce",
    description: "Règlements et effets de commerce : chèque, virement, lettre de change, billet à ordre, encaissement, endossement, escompte, agio et effets impayés.",
    resume: md`
## L'essentiel — Règlements et effets de commerce

- Règlements : espèces (5161, plafonnées), chèque (5111 puis 5141), virement et carte (5141).
- Lettre de change : tireur (créancier), tiré (débiteur), bénéficiaire ; acceptation ; billet à ordre : souscripteur (débiteur).
- Création : D 3425 / C 3421 (tireur) ; D 4411 / C 4415 (tiré) : simple reclassement.
- Encaissement : D 5113 / C 3425, puis D 5141 + 6147 + 34552 / C 5113. Endossement : D 4411 / C 3425.
- Escompte = VN × t × n / 360 ; agio = escompte + commissions + TVA 10 % ; net = VN − agio ; D 5141, 63115, 6147, 34552 / C 5520.
- À l'échéance : D 5520 / C 3425 ; impayé : D 5520 / C 5141 puis D 3424 / C 3425 et C 5141 (frais).
- Retrait de banque vers la caisse (ou versement inverse) : passage par **5115 Virements de fonds**, soldé une fois le transfert terminé.
- Jours d'escompte : du lendemain de la remise jusqu'à l'échéance incluse, plus les jours de banque ; année de 360 jours.
- Renouvellement : annulation de l'ancien effet, nouvel effet = VN + intérêts de retard (7381 chez le tireur, 6311 chez le tiré).
- LCN (lettre de change normalisée) : forme courante au Maroc ; chèque payable à vue, présentation sous 20 jours au Maroc ; aval = garantie d'un tiers ; protêt = constat officiel de l'impayé.
`,
    exercices: md`
### Exercice 2 — Calcul d'agio

Un effet de 45 000 DH, échéance le 30/09, est remis à l'escompte le 16/08. Taux 10 % ; commission 90 DH HT ; TVA 10 %. Calculez le net et passez l'écriture.

<details><summary>Voir le corrigé</summary>

Jours : du 16/08 au 30/09 = $15 + 30 = 45$ jours. Escompte $= 45\,000 \times 0{,}10 \times 45 / 360 = 562{,}50$. Agio TTC $= 562{,}50 + 90 + 9 = 661{,}50$ ; net $= 44\,338{,}50$ DH.

D 5141 44 338,50 ; D 63115 562,50 ; D 6147 90 ; D 34552 9 / C 5520 45 000.

</details>

### Exercice 3 — Chez le tiré

L'entreprise Z a accepté le 10/05 une traite de 32 400 DH tirée par son fournisseur, échéance 10/07. Passez les écritures du 10/05 et du 10/07 (paiement par la banque). Que se passe-t-il si Z ne peut pas payer ?

<details><summary>Voir le corrigé</summary>

10/05 : D 4411 Fournisseurs / C 4415 Fournisseurs, effets à payer 32 400. 10/07 : D 4415 / C 5141 32 400.

En cas de défaut, l'effet est protesté ou revient impayé ; la dette redevient une dette fournisseur ordinaire (D 4415 / C 4411), augmentée des frais que le fournisseur refacture. Z peut négocier un **renouvellement** (nouvel effet à échéance plus lointaine, avec intérêts de retard).

</details>

### Exercice 4 — Caisse, banque et virements de fonds

La société Taza Bureautique tient un journal de caisse et un journal de banque. En juin : (1) le 2, retrait de 8 000 DH à la banque pour alimenter la caisse ; (2) le 9, un client règle 3 600 DH en espèces ; (3) le 15, versement de 6 000 DH d'espèces à la banque ; (4) le 20, un client remet un chèque de 12 000 DH, déposé en banque le 22.
Passez les écritures dans chaque journal.

<details><summary>Voir le corrigé</summary>

1. Journal de banque : D 5115 / C 5141 8 000 ; journal de caisse : D 5161 / C 5115 8 000.
2. Journal de caisse : D 5161 / C 3421 3 600.
3. Journal de caisse : D 5115 / C 5161 6 000 ; journal de banque : D 5141 / C 5115 6 000.
4. Le 20 : D 5111 Chèques à encaisser / C 3421 12 000 ; le 22 (journal de banque) : D 5141 / C 5111 12 000.

Le compte 5115 est soldé : $8\,000 + 6\,000$ au débit, $8\,000 + 6\,000$ au crédit.

</details>

### Exercice 5 — Renouvellement d'une traite

Le grossiste Fès Électro détient une lettre de change acceptée par son client Rabat Lumière : 36 000 DH, échéance 31 mai. Le client demande le report de l'échéance à 90 jours ; les parties conviennent d'intérêts de retard au taux de 10 % (hors TVA).
1. Calculez la valeur nominale du nouvel effet.
2. Passez les écritures chez Fès Électro (l'effet est en portefeuille) et chez Rabat Lumière.

<details><summary>Voir le corrigé</summary>

1. Intérêts $= 36\,000 \times 10\,\% \times 90 / 360 = 900$ DH ; nouvel effet **36 900 DH**.
2. Fès Électro : annulation D 3421 / C 3425 36 000 ; nouvel effet D 3425 36 900 / C 3421 36 000 ; C 7381 900.
Rabat Lumière : annulation D 4415 / C 4411 36 000 ; nouvel effet D 4411 36 000 ; D 6311 900 / C 4415 36 900.

</details>

### Exercice 6 — Escompte puis impayé (type examen)

Le 20 mai, la société Nador Plast remet à l'escompte un effet de 80 000 DH à échéance du 15 juillet. Taux 9 % ; pas de jour de banque ; commission 40 DH HT ; TVA 10 %. À l'échéance, le tiré ne paie pas ; la banque débite Nador Plast de la valeur nominale et de frais d'impayé de 60 DH HT, TVA 10 %, que Nador Plast refacture à son client.
1. Calculez le nombre de jours, l'escompte, l'agio TTC et le net.
2. Passez l'écriture de remise à l'escompte.
3. Passez les écritures de l'impayé.

<details><summary>Voir le corrigé</summary>

1. Jours : du 21 au 31 mai, 11 ; juin, 30 ; juillet, 15 ; **56 jours**. Escompte $= 80\,000 \times 9\,\% \times 56 / 360 = 1\,120$ DH. Commission 40 ; TVA 4 ; agio TTC $= 1\,164$ DH ; net $= 78\,836$ DH.
2. D 5141 78 836 ; D 63115 1 120 ; D 6147 40 ; D 34552 4 / C 5520 80 000.
3. D 5520 / C 5141 80 000 (la banque reprend la somme avancée). Puis D 3421 Clients 80 066 / C 3425 80 000 ; C 5141 66 (frais TTC refacturés au client ; en 3424 si le recouvrement devient douteux).

</details>
`,
    qcm: [
      { q: "Dans une lettre de change, le tireur est :", choix: ["Le débiteur", "Le créancier", "La banque", "L'État"], bonne: 1, explication: "Il donne l'ordre de payer au tiré." },
      { q: "Le billet à ordre est émis par :", choix: ["Le créancier", "Le débiteur (souscripteur)", "La banque", "Le notaire"], bonne: 1, explication: "Il promet de payer." },
      { q: "La création d'un effet chez le tireur se traduit par :", choix: ["D 3425 / C 3421", "D 3421 / C 3425", "D 4415 / C 4411", "D 5141 / C 7111"], bonne: 0, explication: "Reclassement de la créance." },
      { q: "Chez le tiré, l'acceptation se traduit par :", choix: ["D 4411 / C 4415", "D 4415 / C 4411", "D 3425 / C 3421", "D 6111 / C 4415"], bonne: 0, explication: "La dette devient un effet à payer." },
      { q: "Escompte d'un effet de 36 000 DH, taux 10 %, 30 jours :", choix: ["300 DH", "360 DH", "3 600 DH", "30 DH"], bonne: 0, explication: "36 000 × 0,10 × 30 / 360." },
      { q: "La TVA sur les commissions bancaires est au taux de :", choix: ["20 %", "10 %", "7 %", "0 %"], bonne: 1, explication: "Opérations bancaires." },
      { q: "Le compte 5520 Crédits d'escompte est :", choix: ["Un compte d'actif", "Un compte de trésorerie-passif", "Un compte de produit", "Un compte de charge"], bonne: 1, explication: "Engagement envers la banque." },
      { q: "L'endossement d'un effet au profit d'un fournisseur :", choix: ["D 4411 / C 3425", "D 3425 / C 4411", "D 5141 / C 3425", "D 4415 / C 3425"], bonne: 0, explication: "La dette fournisseur est réglée par l'effet." },
      { q: "Un effet escompté revient impayé : l'entreprise :", choix: ["N'a rien à faire", "Rembourse la banque et se retourne contre le client", "Enregistre un produit", "Annule la vente"], bonne: 1, explication: "Le risque reste chez le porteur." },
      { q: "Un chèque client reçu mais pas encore remis en banque est débité au compte :", choix: ["5141", "5111", "3425", "5161"], bonne: 1, explication: "Chèques à encaisser." },
      { q: "Un retrait d'espèces à la banque pour alimenter la caisse passe par le compte :", choix: ["7111", "5115 Virements de fonds", "3421", "6147"], bonne: 1, explication: "Compte de passage qui évite d'enregistrer deux fois le mouvement dans les journaux de caisse et de banque." },
      { q: "Un effet remis à l'escompte le 10 juin à échéance du 30 juin compte :", choix: ["21 jours", "20 jours", "19 jours", "30 jours"], bonne: 1, explication: "Du 11 au 30 juin inclus, sans jour de banque." },
      { q: "Lors du renouvellement d'un effet, les intérêts de retard sont chez le tireur :", choix: ["Une charge 6311", "Un produit 7381", "Une réduction de la vente", "Hors comptabilité"], bonne: 1, explication: "Il est rémunéré pour le délai supplémentaire accordé." },
      { q: "L'aval d'un effet de commerce est :", choix: ["Le transfert de l'effet à un tiers", "La garantie de paiement donnée par un tiers", "Le refus de paiement", "L'acceptation du tiré"], bonne: 1, explication: "Le donneur d'aval paiera si le tiré est défaillant." },
    ],
  },
  11: {
    titre: "L'acquisition des immobilisations",
    description: "Acquisition des immobilisations (CGNC) : coût d'entrée, frais accessoires, TVA 34551, avances 2397, dette 4481, frais préliminaires et production immobilisée.",
    resume: md`
## L'essentiel — L'acquisition des immobilisations

- Immobilisation : bien durable destiné à l'usage de l'entreprise pendant plus d'un exercice ; son achat est inscrit à l'**actif**, pas en charges.
- Classes CGNC : 21 non-valeurs (2111, 2116, 2117), 22 incorporelles (2220, 2230), 23 corporelles (2311 à 2355), 24-25 financières (2411, 2486, 2510).
- Valeur d'entrée : coût d'acquisition, coût de production, valeur d'apport, valeur actuelle (échange, gratuit), ventilation d'un prix global.
- **Coût d'acquisition** = prix net de réductions commerciales + droits de douane et taxes non récupérables + frais accessoires (transport, installation, montage).
- Hors coût : formation, intérêts d'emprunt, entretien ; frais d'acquisition (actes, enregistrement) : au coût ou en 2121.
- TVA sur immobilisations : **34551** ; voitures de tourisme exclues (coût TTC).
- Contrepartie : 5141, **4481** (moins d'un an, jamais 4411), 1486 (plus d'un an) ; avance à la commande : **2397**.
- Production par l'entreprise : D 23.. / C **7143** au coût de production ; en cours à la clôture : 2392 à 2395.
- Achat global terrain + construction : ventiler, car le terrain ne s'amortit pas.
`,
    exercices: md`
### Exercice 2 — Classer les immobilisations

Indiquez le compte (4 chiffres) de chaque élément acquis par la société Ifrane Tourisme : 1) frais de constitution ; 2) logiciel de réservation acheté ; 3) fonds commercial d'un hôtel racheté ; 4) terrain nu ; 5) minibus ; 6) prêt accordé à un salarié pour 3 ans ; 7) caution versée au propriétaire d'une agence ; 8) actions d'une société de transport détenues durablement ; 9) aménagement des locaux.

<details><summary>Voir le corrigé</summary>

1) 2111 Frais de constitution. 2) 2220 Brevets, marques, droits et valeurs similaires. 3) 2230 Fonds commercial. 4) 2311 Terrains nus. 5) 2340 Matériel de transport. 6) 2411 Prêts au personnel. 7) 2486 Dépôts et cautionnements versés. 8) 2510 Titres de participation. 9) 2327 Agencements et aménagements des constructions.

</details>

### Exercice 3 — Coût d'une machine importée

La société Berkane Agro importe une machine de tri : prix converti en dirhams au cours du jour 327 000 DH ; droits de douane 2,5 % ; TVA à l'importation 20 % sur la valeur en douane augmentée des droits ; frais de transit 4 000 DH ; transport jusqu'à l'usine 5 000 DH ; assurance du transport 1 500 DH ; formation des opérateurs 6 000 DH ; intérêts de l'emprunt de financement pour l'année 9 000 DH.
1. Calculez le coût d'acquisition.
2. Calculez la TVA à l'importation et indiquez son compte.

<details><summary>Voir le corrigé</summary>

1. Prix : 327 000 DH ; droits de douane $= 327\,000 \times 2{,}5\,\% = 8\,175$ DH. Coût $= 327\,000 + 8\,175 + 4\,000 + 5\,000 + 1\,500 = \mathbf{345\,675}$ DH. La formation (6 000) et les intérêts (9 000) sont des charges.
2. TVA $= (327\,000 + 8\,175) \times 20\,\% = 67\,035$ DH, récupérable en **34551** ; elle n'entre pas dans le coût.

</details>

### Exercice 4 — Frais préliminaires

La SARL Dakhla Pêche, créée le 2 janvier, paie par chèque : frais de constitution 18 000 DH (sans TVA) ; étude de marché 9 600 DH TTC ; publicité de lancement 6 000 DH TTC (TVA 20 % sur les deux).
1. Calculez les montants HT et la TVA.
2. Passez l'écriture.

<details><summary>Voir le corrigé</summary>

1. Étude : $9\,600 / 1{,}2 = 8\,000$ HT, TVA 1 600 ; publicité : $6\,000 / 1{,}2 = 5\,000$ HT, TVA 1 000.
2. D 2111 18 000 ; D 2116 8 000 ; D 2117 5 000 ; D 34551 2 600 / C 5141 33 600.

</details>

### Exercice 5 — Un atelier construit par l'entreprise

La société Fès Mécanique construit avec son personnel un atelier de maintenance. Les charges de l'exercice, déjà enregistrées en classe 6, comprennent : matériaux 85 000 DH ; main-d'œuvre affectée 40 000 DH ; charges indirectes 15 000 DH.
1. Calculez le coût de production et passez l'écriture d'achèvement au 31 octobre.
2. Quelle écriture passer si l'atelier n'est pas terminé au 31 décembre ?
3. Quel est l'effet de ces écritures sur le résultat ?

<details><summary>Voir le corrigé</summary>

1. Coût $= 85\,000 + 40\,000 + 15\,000 = 140\,000$ DH : D 2321 Bâtiments / C 7143 Immobilisations corporelles produites 140 000.
2. D 2392 Immobilisations corporelles en cours / C 7143 140 000 ; à l'achèvement l'année suivante, D 2321 / C 2392.
3. Effet **nul** : le produit 7143 compense exactement les charges engagées pour construire l'atelier ; seul l'amortissement futur pèsera sur le résultat.

</details>

### Exercice 6 — Valeurs d'entrée particulières

Déterminez la valeur d'entrée et le compte :
1. La société échange un terrain estimé 300 000 DH contre un entrepôt dont la valeur est mal connue.
2. Un associé apporte un camion évalué 90 000 DH dans l'acte d'apport.
3. La société achète pour 1 200 000 DH un immeuble de bureaux ; le terrain représente 25 % de la valeur.
4. Une voiture de tourisme est achetée 210 000 DH TTC (TVA 20 % incluse) par une entreprise commerciale.

<details><summary>Voir le corrigé</summary>

1. Valeur actuelle du bien le mieux estimé : l'entrepôt entre pour **300 000 DH** (2321).
2. Valeur d'apport : **90 000 DH** (2340), en contrepartie du capital.
3. Ventilation : terrain $1\,200\,000 \times 25\,\% = 300\,000$ DH (2311) ; construction **900 000 DH** (2321).
4. TVA non récupérable : la voiture entre pour **210 000 DH TTC** (2340).

</details>
`,
    qcm: [
      { q: "L'achat d'une machine destinée à l'usage de l'entreprise est enregistré :", choix: ["En charges, classe 6", "À l'actif, classe 2", "Au passif", "Dans le CPC en produits"], bonne: 1, explication: "C'est une immobilisation ; seul l'amortissement sera une charge." },
      { q: "Une machine achetée à crédit à 60 jours est créditée au compte :", choix: ["4411 Fournisseurs", "4481 Dettes sur acquisitions d'immobilisations", "1481 Emprunts", "5141 Banques"], bonne: 1, explication: "Les dettes sur immobilisations ne se confondent pas avec les fournisseurs d'exploitation." },
      { q: "La TVA récupérable sur l'achat d'un camion est débitée au compte :", choix: ["34552", "34551", "4455", "4456"], bonne: 1, explication: "34551 pour les immobilisations, 34552 pour les charges." },
      { q: "Les frais de transport et d'installation d'une machine :", choix: ["Sont des charges de l'exercice", "Font partie du coût d'acquisition", "Sont des produits", "Sont ignorés"], bonne: 1, explication: "Ils sont nécessaires pour mettre le bien en état de fonctionner." },
      { q: "La formation du personnel à l'utilisation d'une nouvelle machine est :", choix: ["Incluse dans le coût", "Une charge de l'exercice", "Une immobilisation incorporelle", "Un produit"], bonne: 1, explication: "Elle ne sert pas à mettre le bien en état de fonctionner." },
      { q: "Une voiture de tourisme achetée par une entreprise commerciale est inscrite :", choix: ["Pour son prix HT", "Pour son prix TTC", "En charges", "Pour la TVA seulement"], bonne: 1, explication: "La TVA est exclue du droit à déduction et s'ajoute au coût." },
      { q: "Une avance versée à la commande d'une machine est débitée au compte :", choix: ["3411", "2397", "4421", "2332"], bonne: 1, explication: "Avances et acomptes versés sur commandes d'immobilisations corporelles." },
      { q: "Un hangar construit par l'entreprise elle-même est enregistré par le crédit du compte :", choix: ["7121", "7143", "7111", "7513"], bonne: 1, explication: "Immobilisations corporelles produites par l'entreprise pour elle-même." },
      { q: "Les frais de constitution d'une société sont inscrits au compte :", choix: ["6131", "2111", "2230", "1111"], bonne: 1, explication: "Immobilisation en non-valeurs, amortie sur cinq ans au plus." },
      { q: "Un immeuble acheté 800 000 DH dont le terrain vaut 20 pour cent : la construction est inscrite pour :", choix: ["800 000", "640 000", "160 000", "720 000"], bonne: 1, explication: "800 000 moins 160 000 de terrain, qui ne s'amortit pas." },
      { q: "Un dépôt de garantie versé au propriétaire du local loué est enregistré en :", choix: ["6131 Locations", "2486 Dépôts et cautionnements versés", "3421 Clients", "4481"], bonne: 1, explication: "C'est une somme récupérable à la fin du bail : immobilisation financière." },
      { q: "Un bien reçu par échange est évalué :", choix: ["À zéro", "À la valeur actuelle du bien le mieux estimé", "Au prix de vente futur", "Au coût historique du bien remis"], bonne: 1, explication: "Règle du CGNC reprise par Fechtali et Fouguig." },
      { q: "Les intérêts de l'emprunt qui finance une immobilisation sont :", choix: ["Inclus dans son coût", "Une charge financière 6311", "Un produit", "Une immobilisation en non-valeurs"], bonne: 1, explication: "Le financement est distinct de l'acquisition." },
      { q: "Une dette envers un fournisseur d'immobilisation payable dans trois ans figure en :", choix: ["4481", "1486 Fournisseurs d'immobilisations", "4411", "5520"], bonne: 1, explication: "À plus d'un an, c'est une dette de financement." },
    ],
  },
};

export default chapitres;
