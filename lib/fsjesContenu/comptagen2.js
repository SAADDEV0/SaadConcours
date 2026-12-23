// Comptabilité générale 2 (S2, tronc commun Gestion et Économie) — compléments par chapitre : description SEO, résumé, exercices 2 à 6, QCM.
const md = String.raw;

const chapitres = {
  1: {
    titre: "Les travaux d'inventaire : principes et démarche",
    description: "Travaux d'inventaire en comptabilité générale 2 : inventaire physique et comptable, principes du CGNC, balances avant et après inventaire, extournes.",
    resume: md`
## L'essentiel — Les travaux d'inventaire

- La balance du 31/12 ne donne qu'un **résultat provisoire** : elle ignore l'usure des biens, les risques et le décalage entre paiement et consommation.
- **Travaux d'inventaire** : contrôles + écritures de clôture, pour une **image fidèle** (CGNC).
- Loi 9-88 : inventaire au moins **une fois par exercice**, livre d'inventaire, états de synthèse.
- Inventaire **physique** (comptages, constats) ≠ inventaire **comptable** (écritures d'ajustement).
- **Prudence** → provisions (pertes probables) ; **spécialisation des exercices** → amortissements et régularisations ; **coût historique** → pas de plus-value latente.
- Ordre : amortissements, cessions, provisions sur immobilisations et titres, stocks, créances, risques et charges, régularisations, IS.
- Balance avant inventaire → écritures d'inventaire → balance après inventaire → bilan et CPC.
- $\text{Résultat définitif} = \text{Résultat provisoire} + \sum \text{incidences}$.
- **Extournées** au 1ᵉʳ janvier : charges et produits constatés d'avance, charges à payer, produits à recevoir. **Non extournés** : amortissements, provisions, stocks.
- Une balance équilibrée ne prouve pas que les montants sont justes : une opération oubliée ne la déséquilibre pas.
- Délais marocains : états de synthèse et déclaration fiscale **dans les trois mois** de la clôture, assemblée dans les six mois, conservation des pièces **dix ans**.
`,
    exercices: md`
### Exercice 2 — Sens de l'incidence

Pour chaque écriture d'inventaire, indiquez si elle augmente (+) ou diminue (−) le résultat, et si elle sera extournée le 1ᵉʳ janvier :
1. Dotation aux amortissements d'un camion.
2. Stock final de marchandises supérieur au stock initial.
3. Loyer payé en décembre pour janvier.
4. Intérêts d'emprunt courus non échus.
5. Reprise d'une provision sur un client qui a finalement payé.
6. Commission due par un partenaire, non encore facturée.

<details><summary>Voir le corrigé</summary>

| N° | Incidence | Extourne |
|:--:|:--:|:--:|
| 1 | − | Non |
| 2 | + | Non (le stock final devient le stock initial) |
| 3 | + (charge constatée d'avance) | Oui |
| 4 | − (charge à payer) | Oui |
| 5 | + | Non |
| 6 | + (produit à recevoir) | Oui |

</details>

### Exercice 3 — Du résultat provisoire au résultat définitif

L'« Atelier Zellige de Fès » a un résultat provisoire de 80 000 DH. Informations d'inventaire : a) dotations aux amortissements 14 000 DH ; b) stock initial de marchandises 50 000 DH, stock final 42 000 DH ; c) loyer payé d'avance, part de N+1 : 4 500 DH ; d) intérêts courus à payer : 1 800 DH ; e) provision de 3 000 DH devenue sans objet.

Calculez le résultat définitif.

<details><summary>Voir le corrigé</summary>

| Élément | Incidence |
|---|---:|
| a) Dotations | − 14 000 |
| b) Variation de stock : $SI - SF = 8\,000$ de charge en plus | − 8 000 |
| c) Charge constatée d'avance | + 4 500 |
| d) Charge à payer | − 1 800 |
| e) Reprise de provision | + 3 000 |
| **Total** | **− 16 300** |

Résultat définitif : $80\,000 - 16\,300 = \mathbf{63\,700}$ DH. La baisse du stock pèse sur le résultat : une partie des marchandises en stock au début a été vendue, son coût devient une charge de l'exercice.

</details>

### Exercice 4 — Corriger des soldes de comptes

La « Droguerie Sidi Moumen » (Casablanca) présente au 31 décembre N, avant inventaire, les soldes suivants : 3111 Marchandises 52 000 DH ; 28340 Amortissements du matériel de transport 30 000 DH ; 6134 Primes d'assurances 9 600 DH ; 6145 Frais postaux et frais de télécommunications 5 400 DH.

Informations : le stock compté est de 47 000 DH ; le matériel de transport (90 000 DH) s'amortit au taux linéaire de 20 % ; la prime d'assurance couvre un an à partir du 1ᵉʳ avril N ; la facture de téléphone de décembre, estimée à 500 DH HT, n'est pas reçue.

1. Calculez le solde de chacun des quatre comptes après inventaire.
2. Calculez l'incidence totale sur le résultat.

<details><summary>Voir le corrigé</summary>

**1) Soldes après inventaire**

| Compte | Avant | Mouvement | Après |
|---|---:|---|---:|
| 3111 | 52 000 D | − 52 000 (stock initial), + 47 000 (stock final) | 47 000 D |
| 28340 | 30 000 C | Dotation $90\,000 \times 20\,\% = 18\,000$ | 48 000 C |
| 6134 | 9 600 D | Trois mois de N+1 : $9\,600 \times 3/12 = 2\,400$ au crédit | 7 200 D |
| 6145 | 5 400 D | Facture non reçue : 500 au débit | 5 900 D |

**2) Incidences** : stock $47\,000 - 52\,000 = -5\,000$ ; dotation $-18\,000$ ; assurance $+2\,400$ ; téléphone $-500$. Total : **− 21 100 DH**.

La baisse du stock est une charge : les marchandises manquantes ont été vendues, leur coût appartient à l'exercice.

</details>

### Exercice 5 — Questions de cours type examen

Répondez en trois ou quatre lignes, avec un exemple :
1. Pourquoi une balance avant inventaire équilibrée peut-elle donner un résultat faux ?
2. Quelle différence y a-t-il entre l'inventaire physique et l'inventaire comptable ?
3. Pourquoi extourne-t-on une facture non parvenue, mais pas une dotation aux amortissements ?

<details><summary>Voir le corrigé</summary>

**1)** L'équilibre montre seulement que chaque écriture a un débit égal à son crédit. Il ne dit rien des opérations **oubliées** : usure des biens, risque sur un client, loyer payé pour l'année suivante. Exemple : un camion non amorti de 200 000 DH ne déséquilibre pas la balance, mais il manque 40 000 DH de charge si son taux est de 20 %.

**2)** L'inventaire **physique** constate ce qui existe : on compte 135 cartons dans le dépôt. L'inventaire **comptable** compare ce constat aux comptes et passe l'écriture : on annule le stock initial et on inscrit la valeur des 135 cartons.

**3)** La facture non parvenue est une **estimation provisoire** : la vraie facture sera enregistrée en N+1. Sans extourne, la charge serait comptée deux fois. La dotation est **définitive** : aucune pièce ne viendra la remplacer, et l'usure de N reste une charge de N.

</details>

### Exercice 6 — Retrouver les écritures à partir de deux balances

Voici des soldes relevés au 31 décembre N dans une entreprise commerciale :

| Compte | Avant inventaire | Après inventaire |
|---|---:|---:|
| 28332 Amortissements du matériel et outillage | 45 000 C | 60 000 C |
| 3111 Marchandises | 64 000 D | 58 000 D |
| 3458 État – autres comptes débiteurs | 0 | 600 D |
| 3491 Charges constatées d'avance | 0 | 1 500 D |
| 3942 Provisions pour dépréciation des clients | 7 000 C | 4 000 C |
| 4417 Fournisseurs – factures non parvenues | 0 | 3 600 C |
| 6131 Locations et charges locatives | 37 500 D | 36 000 D |
| 6133 Entretien et réparations | 22 000 D | 25 000 D |

1. Retrouvez les écritures d'inventaire passées.
2. Calculez leur incidence sur le résultat.

<details><summary>Voir le corrigé</summary>

**1) Écritures**

| Compte débité | Compte crédité | Montant |
|---|---|---:|
| 6193 Dotations aux amortissements | 28332 | 15 000 |
| 6114 Variation des stocks | 3111 (stock initial) | 64 000 |
| 3111 (stock final) | 6114 Variation des stocks | 58 000 |
| 3942 | 7196 Reprises sur provisions | 3 000 |
| 6133 (3 000) et 3458 (600) | 4417 | 3 600 |
| 3491 | 6131 | 1 500 |

La méthode consiste à partir de la **variation** de chaque compte de bilan, puis à chercher le compte de charge ou de produit qui lui correspond.

**2) Incidence** : $-15\,000 - 6\,000 + 3\,000 - 3\,000 + 1\,500 = \mathbf{-19\,500}$ DH.

</details>
`,
    qcm: [
      { q: "La balance établie au 31 décembre avant les écritures d'inventaire donne :", choix: ["Un résultat provisoire", "Le résultat définitif", "Le résultat fiscal", "Le bilan d'ouverture"], bonne: 0, explication: "Les écritures d'inventaire modifient encore les charges et les produits." },
      { q: "La loi marocaine qui impose un inventaire au moins une fois par exercice est la loi :", choix: ["17-95", "5-96", "15-95", "9-88"], bonne: 3, explication: "Loi relative aux obligations comptables des commerçants." },
      { q: "Le comptage des marchandises dans l'entrepôt relève de :", choix: ["L'inventaire comptable", "L'inventaire physique", "La balance après inventaire", "L'extourne"], bonne: 1, explication: "C'est un constat extracomptable." },
      { q: "Constater une provision pour un client en difficulté applique le principe :", choix: ["De coût historique", "De prudence", "De permanence des méthodes", "De continuité"], bonne: 1, explication: "Une perte probable est constatée dès qu'elle est connue." },
      { q: "Rattacher à N les intérêts courus d'un emprunt payés en N+1 applique le principe :", choix: ["De prudence", "De clarté", "De coût historique", "De spécialisation des exercices"], bonne: 3, explication: "Chaque exercice supporte ses propres charges." },
      { q: "Un terrain acheté 500 000 DH vaut 650 000 DH à la clôture. On :", choix: ["Ne constate rien", "Constate un produit de 150 000 DH", "Constate une provision", "Amortit le terrain"], bonne: 0, explication: "Coût historique et prudence : pas de gain latent." },
      { q: "Quelle écriture n'est pas extournée le 1er janvier ?", choix: ["Une charge à payer", "Un produit constaté d'avance", "Une dotation aux amortissements", "Une charge constatée d'avance"], bonne: 2, explication: "Les amortissements sont définitifs." },
      { q: "Le stock final de marchandises de N devient :", choix: ["Une charge de N+1", "Une provision", "Un produit de N+1", "Le stock initial de N+1"], bonne: 3, explication: "Il sera annulé à l'inventaire de N+1." },
      { q: "Un stock final supérieur au stock initial :", choix: ["Diminue le résultat", "Augmente le résultat", "Est sans effet", "Augmente les achats"], bonne: 1, explication: "La variation 6114 devient créditrice et réduit les charges." },
      { q: "Dans la balance avant inventaire, le compte 3111 Marchandises indique en général :", choix: ["Le stock initial", "Le stock final", "Les achats de l'année", "Les ventes"], bonne: 0, explication: "En inventaire intermittent, les achats vont en charges." },
      { q: "Selon la loi 9-88, les états de synthèse doivent être établis au plus tard :", choix: ["Un mois après la clôture", "Six mois après la clôture", "Trois mois après la clôture", "Un an après la clôture"], bonne: 2, explication: "Pour une clôture au 31 décembre, le délai se termine le 31 mars." },
      { q: "Une balance après inventaire équilibrée prouve que :", choix: ["Chaque débit enregistré a un crédit égal", "Aucune écriture n'a été oubliée", "Les montants estimés sont exacts", "Le résultat est positif"], bonne: 0, explication: "Une écriture oubliée ne déséquilibre pas la balance." },
    ],
  },

  2: {
    titre: "L'amortissement des immobilisations : notion et mode linéaire",
    description: "Amortissement linéaire selon le CGNC : coût d'acquisition, taux, prorata temporis, plan d'amortissement, dotation 6193 / 28, non-valeurs et bilan.",
    resume: md`
## L'essentiel — L'amortissement linéaire

- Coût d'acquisition = prix d'achat net **HT** + frais accessoires (transport, installation) ; la TVA récupérable va en **34551**.
- Acquisition : D 23.. et D 34551 / C **4481** Dettes sur acquisitions d'immobilisations (ou 5141).
- **Amortissement** : dépréciation **irréversible** (usage, temps, obsolescence), répartie sur la durée d'utilisation.
- Non amortissables : terrains, fonds commercial (en règle générale), titres, prêts.
- $t = 100/n$ ; $\text{Annuité} = VO \times t$ ; **prorata temporis** à partir de la **mise en service**.
- Première annuité : $VO \times t \times \text{mois}/12$ ; le plan s'étend alors sur $n+1$ exercices.
- $VNA = VO - \text{amortissements cumulés}$.
- Écriture : D **6193** (corporelles), 6192 (incorporelles), 6191 (non-valeurs) / C **28..** (2340 → 28340).
- Non-valeurs (frais de constitution…) : annuités égales sur **5 ans au plus**.
- Bilan : Brut − Amortissements = Net.
- Retrouver une donnée : $\text{cumul} = VO \times t \times \text{années écoulées}$ ; dans une balance **avant inventaire**, le cumul s'arrête au 31/12/N−1.
- Bien totalement amorti : plus de dotation, mais il reste au bilan (brut = cumul) jusqu'à sa sortie ; non-valeurs : **pas de prorata**.
`,
    exercices: md`
### Exercice 2 — Acquisition et première dotation

Le 15 mars N, la société « Souss Primeurs » acquiert un véhicule utilitaire : prix catalogue 200 000 DH HT, remise de 5 %, transport 2 000 DH HT, TVA 20 %, paiement par virement. Durée d'utilisation : 5 ans ; mise en service immédiate.

1. Calculez le coût d'acquisition et enregistrez l'acquisition.
2. Calculez la dotation de N (prorata en mois et demi-mois).
3. Calculez la VNA au 31 décembre N+1.

<details><summary>Voir le corrigé</summary>

**1)** Prix net : $200\,000 \times 0{,}95 = 190\,000$ ; VO $= 190\,000 + 2\,000 = \mathbf{192\,000}$ DH ; TVA $= 192\,000 \times 20\,\% = 38\,400$ DH.

D 2340 Matériel de transport 192 000 ; D 34551 État – TVA récupérable sur les immobilisations 38 400 / C 5141 Banques 230 400.

**2)** Annuité complète : $192\,000 / 5 = 38\,400$ DH. Du 15 mars au 31 décembre : 9,5 mois. Dotation N : $38\,400 \times 9{,}5/12 = \mathbf{30\,400}$ DH (D 6193 / C 28340).

**3)** Cumul au 31/12/N+1 : $30\,400 + 38\,400 = 68\,800$ ; VNA $= 192\,000 - 68\,800 = \mathbf{123\,200}$ DH.

</details>

### Exercice 3 — Retrouver la date de mise en service

Au 31 décembre N, une machine (VO 120 000 DH, taux linéaire 10 %) présente des amortissements cumulés de 39 000 DH. Déterminez sa date de mise en service, puis l'année de la dernière dotation.

<details><summary>Voir le corrigé</summary>

Annuité complète : $120\,000 \times 10\,\% = 12\,000$ DH. Durée d'amortissement écoulée : $39\,000 / 12\,000 = 3{,}25$ ans, soit 3 ans et 3 mois. Les trois exercices N−2, N−1 et N sont complets (36 000 DH) ; la première annuité de N−3 vaut 3 000 DH, soit 3 mois : mise en service le **1ᵉʳ octobre N−3**.

Le bien sera totalement amorti 10 ans plus tard, le 30 septembre N+7 : la dernière dotation, en N+7, sera de $12\,000 \times 9/12 = 9\,000$ DH.

</details>

### Exercice 4 — Des biens déjà amortis dans la balance

La « Conserverie Safi Mer » présente au 31 décembre N, avant inventaire :

| Compte | Solde |
|---|---:|
| 2321 Bâtiments | 1 200 000 D |
| 2332 Matériel et outillage | 360 000 D |
| 2355 Matériel informatique | 45 000 D |
| 28321 Amortissements des bâtiments | 210 000 C |
| 28332 Amortissements du matériel et outillage | 165 000 C |

Le bâtiment s'amortit à 5 %, le matériel à 10 %, l'informatique à 20 %. Dans le compte 2332, une machine de 60 000 DH est totalement amortie. Le matériel informatique a été acheté et mis en service le 1ᵉʳ mai N.

1. Vérifiez la date de mise en service du bâtiment.
2. Calculez les dotations de N.
3. Donnez la valeur nette de chaque poste au 31 décembre N.

<details><summary>Voir le corrigé</summary>

**1)** Annuité du bâtiment : $1\,200\,000 \times 5\,\% = 60\,000$ DH. Durée écoulée au 31/12/N−1 : $210\,000 / 60\,000 = 3{,}5$ ans, soit une mise en service le **1ᵉʳ juillet N−4**.

**2) Dotations**

| Poste | Calcul | Dotation |
|---|---|---:|
| Bâtiments | $1\,200\,000 \times 5\,\%$ | 60 000 |
| Matériel | $(360\,000 - 60\,000) \times 10\,\%$ | 30 000 |
| Informatique | $45\,000 \times 20\,\% \times 8/12$ | 6 000 |
| **Total** (D 6193) | | **96 000** |

**3) Valeurs nettes**

| Poste | Brut | Cumul | Net |
|---|---:|---:|---:|
| Bâtiments | 1 200 000 | 270 000 | 930 000 |
| Matériel | 360 000 | 195 000 | 165 000 |
| Informatique | 45 000 | 6 000 | 39 000 |

La machine amortie reste dans le brut (60 000 DH) et dans le cumul (60 000 DH) : elle n'ajoute rien au net.

</details>

### Exercice 5 — Deux véhicules dans un seul compte

Au 31 décembre N, avant inventaire, le compte 2340 Matériel de transport d'un grossiste de Khémisset est débiteur de 390 000 DH et le compte 28340 créditeur de 96 000 DH. Le compte 2340 contient deux véhicules amortis au taux linéaire de 20 % : le véhicule A (150 000 DH), mis en service le 1ᵉʳ janvier N−2, et le véhicule B, acheté en N−1.

1. Retrouvez la valeur d'origine et la date de mise en service du véhicule B.
2. Calculez la dotation de N et la valeur nette totale au 31 décembre N.

<details><summary>Voir le corrigé</summary>

**1)** VO de B : $390\,000 - 150\,000 = \mathbf{240\,000}$ DH.
- Cumul de A au 31/12/N−1 : $150\,000 \times 20\,\% \times 2 = 60\,000$ DH.
- Cumul de B au 31/12/N−1 : $96\,000 - 60\,000 = 36\,000$ DH.
- Annuité complète de B : 48 000 DH ; $36\,000 / 48\,000 = 0{,}75$ an, soit 9 mois : mise en service le **1ᵉʳ avril N−1**.

**2)** Dotation de N : $390\,000 \times 20\,\% = \mathbf{78\,000}$ DH. Cumul : $96\,000 + 78\,000 = 174\,000$ DH. Valeur nette : $390\,000 - 174\,000 = \mathbf{216\,000}$ DH.

</details>

### Exercice 6 — Les premiers investissements d'une jeune entreprise

« Technopolis Numérique » (Rabat) démarre en septembre N. Elle engage 20 000 DH de frais de constitution (5 ans), met en service un logiciel de 36 000 DH HT le 1ᵉʳ octobre (3 ans) et du mobilier de 54 000 DH HT le 16 septembre (10 ans).

1. Calculez la dotation de N de chaque élément, à partir de la date de mise en service.
2. Que devient la dotation du mobilier si l'on part du premier jour du mois ?
3. Passez les écritures de la question 1.

<details><summary>Voir le corrigé</summary>

**1)**
- Frais de constitution : annuité entière, $20\,000 / 5 = 4\,000$ DH (aucun prorata pour les non-valeurs).
- Logiciel : $36\,000 / 3 \times 3/12 = 3\,000$ DH.
- Mobilier : du 16 septembre au 31 décembre, 3,5 mois : $5\,400 \times 3{,}5/12 = 1\,575$ DH.
- Total : **8 575 DH**.

**2)** Du 1ᵉʳ septembre au 31 décembre, 4 mois : $5\,400 \times 4/12 = \mathbf{1\,800}$ DH.

**3)** Trois comptes de dotation différents :

| Compte débité | Compte crédité | Montant |
|---|---|---:|
| 6191 Dotations aux amortissements de l'immobilisation en non-valeurs | 28111 Amortissements des frais de constitution | 4 000 |
| 6192 Dotations aux amortissements des immobilisations incorporelles | 28220 Amortissements des brevets, marques, droits et valeurs similaires | 3 000 |
| 6193 Dotations aux amortissements des immobilisations corporelles | 28351 Amortissements du mobilier de bureau | 1 575 |

</details>
`,
    qcm: [
      { q: "Le coût d'acquisition d'une machine comprend :", choix: ["Le prix TTC", "Le prix HT seulement, jamais les frais", "Le prix HT et la TVA récupérable", "Le prix HT et les frais d'installation"], bonne: 3, explication: "Les frais accessoires font partie du coût ; la TVA récupérable non." },
      { q: "La dette envers le fournisseur d'une immobilisation s'enregistre au compte :", choix: ["4411", "4481", "3421", "1481"], bonne: 1, explication: "Dettes sur acquisitions d'immobilisations." },
      { q: "Lequel de ces biens n'est pas amortissable ?", choix: ["Un camion", "Un terrain", "Un logiciel", "Des frais de constitution"], bonne: 1, explication: "Un terrain ne s'use pas." },
      { q: "Un matériel amorti sur 8 ans a un taux linéaire de :", choix: ["8 %", "15 %", "10 %", "12,5 %"], bonne: 3, explication: "100 / 8 = 12,5 %." },
      { q: "Une machine de 60 000 DH (taux 10 %) mise en service le 1er septembre N : dotation de N ?", choix: ["2 000 DH", "6 000 DH", "4 000 DH", "1 500 DH"], bonne: 0, explication: "6 000 × 4/12 = 2 000 DH." },
      { q: "La dotation aux amortissements d'un véhicule se passe au débit du compte :", choix: ["28340", "2340", "6193", "6191"], bonne: 2, explication: "Le compte 28340 est crédité." },
      { q: "Le compte d'amortissement du mobilier de bureau 2351 est :", choix: ["23518", "29351", "6351", "28351"], bonne: 3, explication: "On insère un 8 après le 2." },
      { q: "Les frais de constitution s'amortissent sur une durée maximale de :", choix: ["3 ans", "5 ans", "10 ans", "20 ans"], bonne: 1, explication: "Immobilisations en non-valeurs : 5 ans au plus." },
      { q: "Un bien de 50 000 DH a 32 000 DH d'amortissements cumulés : sa VNA est de :", choix: ["18 000 DH", "82 000 DH", "32 000 DH", "50 000 DH"], bonne: 0, explication: "VNA = VO − cumul." },
      { q: "Au bilan, la colonne « Net » d'une immobilisation correspond à :", choix: ["Sa valeur de marché", "Son prix TTC", "Sa VNA", "Son annuité"], bonne: 2, explication: "Brut − amortissements et provisions." },
      { q: "Des frais de constitution de 25 000 DH, engagés le 1er novembre N, s'amortissent sur 5 ans. La dotation de N est de :", choix: ["833 DH", "417 DH", "2 500 DH", "5 000 DH"], bonne: 3, explication: "Les non-valeurs s'amortissent par annuités entières, sans prorata." },
      { q: "Une machine totalement amortie mais encore utilisée :", choix: ["Reste au bilan pour un net nul", "Sort immédiatement de l'actif", "Continue à être amortie", "Est réévaluée à son prix de marché"], bonne: 0, explication: "Le brut et le cumul restent égaux jusqu'à la vente ou la mise au rebut." },
    ],
  },

  3: {
    titre: "L'amortissement dégressif",
    description: "Amortissement dégressif au Maroc : coefficients 1,5, 2 et 3, taux, annuités sur la valeur résiduelle, prorata du mois d'acquisition, passage au linéaire.",
    resume: md`
## L'essentiel — L'amortissement dégressif

- Annuités **décroissantes** : forte usure au début, avantage de **trésorerie** (moins d'impôt les premières années).
- Réservé aux **biens d'équipement** ; exclus : **immeubles** et **véhicules de transport de personnes**.
- $\text{Taux dégressif} = (100/n) \times \text{coefficient}$.
- Coefficients : **1,5** (3-4 ans), **2** (5-6 ans), **3** (plus de 6 ans).
- $\text{Annuité} = VNA_{\text{début}} \times \text{taux dégressif}$ (jamais sur la VO après la 1ʳᵉ année).
- 1ʳᵉ annuité : prorata en mois **depuis le 1ᵉʳ jour du mois d'acquisition**.
- Contrôle : $VNA_{\text{début}} / \text{années restantes}$ ; dès que le dégressif est inférieur → **passage au linéaire** jusqu'à la fin.
- Même écriture qu'en linéaire : D 6193 / C 28...
- Total amorti identique au linéaire ; seule la répartition change. Écart fiscal/comptable → dérogatoires (S5).
- **Taux constant** = 12 / mois restants : on retient chaque année le plus élevé des deux taux (très pratique quand la première année est incomplète).
- L'avantage fiscal est un **report** d'impôt, pas une économie définitive ; le supplément fiscal peut passer en dérogatoires (6594 / 1351).
`,
    exercices: md`
### Exercice 2 — Première année avec prorata

Le 15 septembre N, une entreprise acquiert un matériel de 96 000 DH HT, durée 4 ans, amorti en dégressif.

1. Calculez le taux dégressif et l'annuité de N.
2. Calculez l'annuité de N+1.
3. Quelle aurait été la dotation de N en linéaire ?

<details><summary>Voir le corrigé</summary>

**1)** Taux : $25\,\% \times 1{,}5 = 37{,}5\,\%$. Prorata depuis le **1ᵉʳ septembre** : 4 mois. Annuité N : $96\,000 \times 37{,}5\,\% \times 4/12 = \mathbf{12\,000}$ DH.

**2)** VNA début N+1 : $96\,000 - 12\,000 = 84\,000$ ; annuité N+1 : $84\,000 \times 37{,}5\,\% = \mathbf{31\,500}$ DH.

**3)** En linéaire, le prorata part de la date de mise en service (15 septembre), soit 3,5 mois : $96\,000 / 4 \times 3{,}5/12 = \mathbf{7\,000}$ DH.

</details>

### Exercice 3 — Retrouver les données d'un plan

Un matériel amorti en dégressif présente une première annuité complète de 45 000 DH et une deuxième annuité de 31 500 DH.

1. Retrouvez le taux dégressif, la valeur d'origine et la durée d'utilisation.
2. Calculez la troisième annuité et vérifiez s'il faut passer au linéaire.

<details><summary>Voir le corrigé</summary>

**1)** La deuxième annuité est calculée sur $VO - 45\,000$ au même taux que la première, calculée sur $VO$ : $31\,500 / 45\,000 = 0{,}7 = 1 - \text{taux}$, donc taux $= \mathbf{30\,\%}$. $VO = 45\,000 / 0{,}30 = \mathbf{150\,000}$ DH. Un taux de 30 % correspond au coefficient 3 et à un taux linéaire de 10 % : durée **10 ans**.

**2)** VNA début de la 3ᵉ année : $150\,000 - 45\,000 - 31\,500 = 73\,500$ ; annuité dégressive $73\,500 \times 30\,\% = 22\,050$ DH ; contrôle linéaire $73\,500 / 8 = 9\,187{,}50$ DH. On reste en **dégressif** : 22 050 DH.

</details>

### Exercice 4 — Un plan complet en mois restants

Une unité de conditionnement d'Azrou acquiert le 5 juillet N un matériel de 125 000 DH HT, durée 5 ans, amorti en dégressif.

Établissez le plan complet avec la méthode du taux constant en mois restants.

<details><summary>Voir le corrigé</summary>

Taux dégressif : $20\,\% \times 2 = 40\,\%$. Juillet compte en entier : 6 mois en N, il reste 54 mois au début de N+1.

| Exercice | Mois restants | Taux constant | VNA début | Annuité | VNA fin |
|---|---:|---:|---:|---:|---:|
| N (6 mois) | 60 | 20 % | 125 000 | 25 000 | 100 000 |
| N+1 | 54 | 22,22 % | 100 000 | 40 000 | 60 000 |
| N+2 | 42 | 28,57 % | 60 000 | 24 000 | 36 000 |
| N+3 | 30 | 40 % | 36 000 | 14 400 | 21 600 |
| N+4 | 18 | 66,67 % | 21 600 | 14 400 | 7 200 |
| N+5 (6 mois) | 6 | — | 7 200 | 7 200 | 0 |

En N+3, les deux taux sont égaux (40 %) : l'annuité est la même avec l'un ou l'autre. À partir de N+4, le taux constant l'emporte : la VNA est répartie sur 18 mois, soit 1 200 DH par mois.

Contrôle : $25\,000 + 40\,000 + 24\,000 + 14\,400 + 14\,400 + 7\,200 = 125\,000$ DH.

</details>

### Exercice 5 — Le dégressif fait-il gagner de l'argent ?

Une minoterie bénéficiaire achète le 2 janvier N un matériel de 320 000 DH HT, durée 8 ans. IS au taux de 20 %.

1. Calculez les annuités linéaires et dégressives de N, N+1 et N+2.
2. Calculez l'impôt payé en moins sur ces trois exercices grâce au dégressif.
3. Peut-on dire que l'entreprise a gagné définitivement cette somme ?

<details><summary>Voir le corrigé</summary>

**1)** Linéaire : $320\,000 / 8 = 40\,000$ DH par an. Dégressif : $12{,}5\,\% \times 3 = 37{,}5\,\%$.

| Exercice | VNA début | Dégressif | Linéaire | Écart |
|---|---:|---:|---:|---:|
| N | 320 000 | 120 000 | 40 000 | 80 000 |
| N+1 | 200 000 | 75 000 | 40 000 | 35 000 |
| N+2 | 125 000 | 46 875 | 40 000 | 6 875 |
| **Total** | | **241 875** | **120 000** | **121 875** |

Chaque annuité dégressive reste supérieure au linéaire sur la durée restante (en N+2 : $125\,000 / 6 \approx 20\,833$).

**2)** $121\,875 \times 20\,\% = \mathbf{24\,375}$ DH d'impôt en moins.

**3)** Non. De N+3 à N+7, il ne reste que 78 125 DH à amortir, au lieu de 200 000 DH en linéaire : les dotations seront plus faibles et l'impôt plus élevé, de $121\,875 \times 20\,\% = 24\,375$ DH aussi. L'entreprise a seulement **reporté** l'impôt.

</details>

### Exercice 6 — Le plan faux du stagiaire

Une société acquiert le 20 avril N un matériel de 96 000 DH HT, durée 3 ans, amorti en dégressif. Un stagiaire propose : taux $33{,}33\,\% \times 2 = 66{,}67\,\%$ ; annuité de N calculée du 20 avril au 31 décembre, soit 44 444 DH ; annuité de N+1 : $96\,000 \times 66{,}67\,\% = 64\,000$ DH.

1. Relevez les trois erreurs.
2. Quel signe montrait que le plan était impossible ?
3. Établissez le plan exact.

<details><summary>Voir le corrigé</summary>

**1)** Le coefficient d'un bien de 3 ans est **1,5** et non 2 ; le prorata part du **1ᵉʳ avril** ; l'annuité de N+1 se calcule sur la **VNA** et non sur la valeur d'origine.

**2)** En deux exercices, il amortit $44\,444 + 64\,000 = 108\,444$ DH : plus que le coût du bien.

**3)** Taux : $33{,}33\,\% \times 1{,}5 = 50\,\%$. Neuf mois en N ; il reste 27 mois au début de N+1.

| Exercice | Mois restants | Taux constant | VNA début | Annuité | VNA fin |
|---|---:|---:|---:|---:|---:|
| N (9 mois) | 36 | 33,33 % | 96 000 | 36 000 | 60 000 |
| N+1 | 27 | 44,44 % | 60 000 | 30 000 | 30 000 |
| N+2 | 15 | 80 % | 30 000 | 24 000 | 6 000 |
| N+3 (3 mois) | 3 | — | 6 000 | 6 000 | 0 |

En N+2, le taux constant dépasse 50 % : on répartit 30 000 DH sur 15 mois, soit 2 000 DH par mois.

</details>
`,
    qcm: [
      { q: "Le coefficient fiscal applicable à un bien amorti sur 5 ans est :", choix: ["1,5", "2", "2,5", "3"], bonne: 1, explication: "5 ou 6 ans : coefficient 2." },
      { q: "Le taux dégressif d'un bien amorti sur 10 ans est :", choix: ["10 %", "30 %", "20 %", "25 %"], bonne: 1, explication: "10 % × 3 = 30 %." },
      { q: "Lequel de ces biens ne peut pas être amorti en dégressif ?", choix: ["Une machine-outil", "Un camion de livraison", "Un serveur informatique", "Un bâtiment industriel"], bonne: 3, explication: "Les immeubles sont exclus." },
      { q: "L'annuité dégressive se calcule sur :", choix: ["La VNA de début d'exercice", "La valeur d'origine chaque année", "La valeur de marché", "Le prix TTC"], bonne: 0, explication: "C'est ce qui rend les annuités décroissantes." },
      { q: "Un bien acquis le 20 juin N en dégressif : nombre de mois retenus pour N :", choix: ["6 mois et 10 jours", "6 mois", "7 mois", "12 mois"], bonne: 2, explication: "On part du 1er juin : juin à décembre." },
      { q: "On passe au linéaire lorsque :", choix: ["La VNA devient nulle", "On arrive à la moitié de la durée", "Le bien est cédé", "L'annuité dégressive devient inférieure à la VNA divisée par les années restantes"], bonne: 3, explication: "On garde ensuite cette annuité jusqu'à la fin." },
      { q: "Un bien de 100 000 DH, taux dégressif 40 % : annuité de la 2e année (1re année complète) ?", choix: ["40 000 DH", "24 000 DH", "20 000 DH", "16 000 DH"], bonne: 1, explication: "(100 000 − 40 000) × 40 %." },
      { q: "Par rapport au linéaire, le dégressif les premières années :", choix: ["Diminue le résultat et l'impôt", "Augmente le résultat", "Est sans effet", "Augmente l'impôt"], bonne: 0, explication: "Les dotations sont plus fortes au début." },
      { q: "Sur toute la durée du plan, le total amorti en dégressif est :", choix: ["Supérieur à la VO", "Inférieur à la VO", "Égal à la VO", "Égal à la VO multipliée par le coefficient"], bonne: 2, explication: "Seule la répartition change." },
      { q: "L'écriture de dotation d'un bien amorti en dégressif est :", choix: ["D 28.. / C 6193", "D 6594 / C 1351", "D 6193 / C 28..", "D 2332 / C 6193"], bonne: 2, explication: "Même écriture qu'en linéaire." },
      { q: "Au début d'un exercice, il reste 30 mois à amortir. Le taux constant de comparaison est de :", choix: ["30 %", "25 %", "40 %", "33,33 %"], bonne: 2, explication: "12 divisé par 30, soit 40 %." },
      { q: "Pour une société bénéficiaire, l'avantage fiscal du dégressif est :", choix: ["Une exonération définitive", "Un report de l'impôt dans le temps", "Une baisse du taux de l'IS", "Un remboursement de TVA"], bonne: 1, explication: "Le total amorti est le même ; l'impôt économisé au début est payé plus tard." },
    ],
  },

  4: {
    titre: "Les cessions d'immobilisations",
    description: "Cession d'immobilisation selon le CGNC : dotation complémentaire, sortie 6513, prix 7513 et 3481, VNA, plus ou moins-value, mise au rebut, exercices corrigés.",
    resume: md`
## L'essentiel — Les cessions d'immobilisations

- Sorties : **cession**, **mise au rebut**, **destruction** ; toujours en **non courant** (651 / 751).
- $VNA = VO - \text{amortissements cumulés à la date de cession}$.
- $\text{Résultat de cession} = \text{Prix} - VNA$ (plus-value si positif, moins-value si négatif).
- Écriture 1 : **dotation complémentaire** du 1ᵉʳ janvier à la date de cession (D 6193 / C 28..).
- Écriture 2 : D **28..** (cumul) + D **6513** (VNA) / C **23..** (VO totale).
- Écriture 3 : D **3481** (ou 5141) / C **7513** (prix) ; à l'encaissement D 5141 / C 3481.
- Bien totalement amorti mis au rebut : D 28.. / C 23.., sans effet sur le résultat.
- Incidence totale = − dotation complémentaire − VNA + prix.
- Prix toujours **HT** dans les exercices ; TVA sur cession : cours de fiscalité.
- Cession avec TVA : 7513 pour le prix **HT**, **4455** pour la TVA, 3481 ou 5141 pour le TTC ; le résultat de cession se calcule en HT.
- Cession incomplète dans la balance : passer la dotation complémentaire et la sortie, puis amortir seulement les **autres** biens du compte.
`,
    exercices: md`
### Exercice 2 — Cession avec plus-value

Un camion acquis le 1ᵉʳ avril N−3 pour 240 000 DH HT (linéaire, 5 ans) est cédé le 30 septembre N pour 120 000 DH, payables le 31 janvier N+1.

1. Calculez la VNA à la date de cession.
2. Passez les écritures de N.
3. Calculez le résultat de cession et l'incidence totale sur le résultat de N. Que figure-t-il au bilan du 31/12/N ?

<details><summary>Voir le corrigé</summary>

**1)** Annuité : 48 000 DH. N−3 (9 mois) : 36 000 ; N−2 et N−1 : 96 000 ; N (9 mois) : 36 000. Cumul : **168 000** DH ; VNA : $240\,000 - 168\,000 = \mathbf{72\,000}$ DH.

**2)** D 6193 / C 28340 : 36 000 ; D 28340 168 000 et D 6513 72 000 / C 2340 240 000 ; D 3481 / C 7513 : 120 000.

**3)** Plus-value : $120\,000 - 72\,000 = \mathbf{+48\,000}$ DH. Incidence totale : $-36\,000 - 72\,000 + 120\,000 = \mathbf{+12\,000}$ DH. Au bilan du 31/12/N, la créance de 120 000 DH (3481) figure à l'actif circulant, parmi les autres débiteurs.

</details>

### Exercice 3 — Retrouver la valeur d'origine

Une machine acquise le 1ᵉʳ janvier N−6 et amortie en linéaire au taux de 10 % est cédée le 31 décembre N pour 30 000 DH. La plus-value est de 6 000 DH. Retrouvez la VNA, la valeur d'origine et les amortissements cumulés.

<details><summary>Voir le corrigé</summary>

VNA $=$ prix $-$ plus-value $= 30\,000 - 6\,000 = \mathbf{24\,000}$ DH. De N−6 à N, la machine a été amortie 7 ans à 10 % : cumul $= 0{,}7 \times VO$, donc $VNA = 0{,}3 \times VO = 24\,000$ et $VO = \mathbf{80\,000}$ DH. Amortissements cumulés : $0{,}7 \times 80\,000 = \mathbf{56\,000}$ DH.

</details>

### Exercice 4 — Deux cessions avec TVA

Une fabrique de carrelage d'Ouarzazate vend en N deux biens (TVA 20 %) :
- le 30 septembre, à crédit, une machine acquise le 1ᵉʳ janvier N−2 pour 72 000 DH HT (linéaire, 10 %), au prix de 50 000 DH HT ;
- le 15 octobre, par chèque, du mobilier de 20 000 DH totalement amorti, au prix de 3 000 DH HT.

Calculez les VNA et les résultats de cession, puis passez les écritures.

<details><summary>Voir le corrigé</summary>

**Machine.** Annuité 7 200 DH ; cumul au 01/01/N : 14 400 DH ; dotation complémentaire (9 mois) : 5 400 DH ; cumul total 19 800 DH ; VNA : $72\,000 - 19\,800 = \mathbf{52\,200}$ DH ; moins-value : $50\,000 - 52\,200 = \mathbf{-2\,200}$ DH.

**Mobilier.** VNA nulle ; plus-value : **+ 3 000 DH**.

| Compte débité | Compte crédité | Montant |
|---|---|---:|
| 6193 Dotations aux amortissements | 28332 | 5 400 |
| 28332 | 2332 Matériel et outillage | 19 800 |
| 6513 VNA des immobilisations corporelles cédées | 2332 Matériel et outillage | 52 200 |
| 3481 Créances sur cessions d'immobilisations (60 000) | 7513 (50 000) et 4455 (10 000) | 60 000 |
| 28351 Amortissements du mobilier de bureau | 2351 Mobilier de bureau | 20 000 |
| 5141 Banques (3 600) | 7513 (3 000) et 4455 (600) | 3 600 |

Un bien totalement amorti peut encore se vendre : tout le prix hors taxes devient alors une plus-value.

</details>

### Exercice 5 — Compléter une cession au 31 décembre

Balance avant inventaire au 31 décembre N d'un centre d'appels de Fès : 2355 Matériel informatique 96 000 D ; 28355 Amortissements 34 800 C ; 7513 Produits des cessions 9 000 C. Un serveur de 36 000 DH, mis en service le 1ᵉʳ juillet N−2 (linéaire, 20 %), a été vendu le 31 mars N pour 9 000 DH : seul le prix a été enregistré. Le reste du matériel, au même taux, date du 1ᵉʳ janvier N−2.

1. Vérifiez le solde du compte 28355.
2. Passez les écritures qui manquent pour la cession.
3. Calculez la dotation du matériel restant et les soldes de 2355 et 28355 après inventaire.

<details><summary>Voir le corrigé</summary>

**1)** Au 31/12/N−1 : serveur $7\,200 \times 1{,}5 = 10\,800$ ; autre matériel $60\,000 \times 20\,\% \times 2 = 24\,000$ ; total **34 800 DH**.

**2)** Dotation complémentaire : $7\,200 \times 3/12 = 1\,800$ ; cumul 12 600 ; VNA 23 400 DH.
- D 6193 / C 28355 : 1 800.
- D 28355 : 12 600 et D 6513 : 23 400 / C 2355 : 36 000.

Résultat de cession : $9\,000 - 23\,400 = \mathbf{-14\,400}$ DH. Le prix est déjà au compte 7513.

**3)** Dotation du matériel restant : $60\,000 \times 20\,\% = 12\,000$ DH. Solde de 2355 : 60 000 DH. Solde de 28355 : $34\,800 + 1\,800 - 12\,600 + 12\,000 = \mathbf{36\,000}$ DH, soit bien trois annuités de 12 000 DH.

</details>

### Exercice 6 — Le mode d'amortissement change-t-il le bilan de l'opération ?

Une machine de 240 000 DH HT, durée 5 ans, est acquise le 3 janvier N−1 et vendue le 30 avril N pour 130 000 DH.

1. Calculez la VNA et le résultat de cession si la machine est amortie en dégressif, puis en linéaire.
2. Comparez l'effet total sur les résultats de N−1 et N. Commentez.

<details><summary>Voir le corrigé</summary>

**1)**

| Étape | Dégressif (40 %) | Linéaire (20 %) |
|---|---:|---:|
| Dotation de N−1 | 96 000 | 48 000 |
| VNA au 01/01/N | 144 000 | 192 000 |
| Dotation complémentaire (4 mois) | 19 200 | 16 000 |
| VNA à la cession | 124 800 | 176 000 |
| Résultat de cession | **+ 5 200** | **− 46 000** |

**2)** Dégressif : $-96\,000 - 19\,200 + 5\,200 = -110\,000$ DH. Linéaire : $-48\,000 - 16\,000 - 46\,000 = -110\,000$ DH. Dans les deux cas, la machine a coûté $240\,000 - 130\,000 = 110\,000$ DH. Le mode d'amortissement répartit cette perte autrement entre les exercices et entre résultat d'exploitation et résultat non courant ; il ne la change pas.

</details>
`,
    qcm: [
      { q: "La VNA d'une immobilisation cédée est enregistrée au débit du compte :", choix: ["7513", "6513", "2340", "3481"], bonne: 1, explication: "VNA des immobilisations corporelles cédées." },
      { q: "Le prix de cession d'une machine est crédité au compte :", choix: ["7111", "6513", "7121", "7513"], bonne: 3, explication: "Produits des cessions des immobilisations corporelles." },
      { q: "Le prix de cession payable à 60 jours est débité au compte :", choix: ["3481", "3421", "4481", "5141"], bonne: 0, explication: "Créances sur cessions d'immobilisations." },
      { q: "Avant de sortir un bien cédé le 30 avril, il faut :", choix: ["Annuler tous ses amortissements", "Constater une provision", "Passer la dotation du 1er janvier au 30 avril", "Passer une dotation pour l'année entière"], bonne: 2, explication: "Dotation complémentaire au prorata." },
      { q: "VO 100 000, amortissements cumulés 70 000, prix 25 000 : résultat de cession ?", choix: ["+ 25 000", "+ 5 000", "− 45 000", "− 5 000"], bonne: 3, explication: "25 000 − 30 000." },
      { q: "À la sortie du bien, le compte d'immobilisation est crédité pour :", choix: ["La VNA", "La valeur d'origine", "Le prix de cession", "Les amortissements"], bonne: 1, explication: "Il doit être soldé." },
      { q: "Dans le CPC, la VNA et le prix de cession figurent dans le :", choix: ["Résultat non courant", "Résultat d'exploitation", "Résultat financier", "Résultat net seulement"], bonne: 0, explication: "Comptes 651 et 751." },
      { q: "La mise au rebut d'un bien totalement amorti :", choix: ["Diminue le résultat", "Augmente le résultat", "Est sans effet sur le résultat", "Exige une provision"], bonne: 2, explication: "VNA nulle : D 28.. / C 23.." },
      { q: "La dotation complémentaire de l'année de cession est une charge :", choix: ["Non courante", "Financière", "D'exploitation", "Hors CPC"], bonne: 2, explication: "Compte 6193." },
      { q: "Si le prix de cession est inférieur à la VNA, on a :", choix: ["Une moins-value", "Une plus-value", "Une provision", "Un produit à recevoir"], bonne: 0, explication: "Résultat de cession négatif." },
      { q: "Une machine est cédée 30 000 DH HT, TVA 20 %. Le compte 7513 est crédité de :", choix: ["36 000 DH", "6 000 DH", "24 000 DH", "30 000 DH"], bonne: 3, explication: "Le produit est enregistré hors taxes ; la TVA de 6 000 DH va au crédit de 4455." },
      { q: "En dégressif, la dotation complémentaire d'un bien vendu en cours d'année se calcule sur :", choix: ["La VNA au début de l'exercice", "La valeur d'origine", "Le prix de cession", "La VNA de l'année d'achat"], bonne: 0, explication: "VNA de début d'exercice, multipliée par le taux dégressif et par le nombre de mois sur 12." },
    ],
  },

  5: {
    titre: "Les provisions pour dépréciation des immobilisations et des titres",
    description: "Provisions pour dépréciation des terrains, du fonds commercial, des titres de participation et des TVP : calcul, dotation, reprise, cession, exercices corrigés.",
    resume: md`
## L'essentiel — Provisions sur immobilisations et titres

- **Amortissement** = perte irréversible, plan fixé ; **provision** = perte **probable et réversible**, revue à chaque inventaire (prudence).
- Provision nécessaire = valeur comptable − valeur actuelle (si positif).
- Nécessaire > existante → **dotation** du complément ; nécessaire < existante → **reprise** de l'excédent.
- Terrain : D **6194** / C **2930** ; reprise D 2930 / C **7194**. Fonds commercial : 6194 / 2920.
- Titres de participation : D **6392** / C **2951** ; reprise **7392** (financier).
- TVP : D **6394** / C **3950** ; reprise **7394** ; cours d'inventaire = **cours moyen du dernier mois**.
- Calcul **ligne par ligne** : pas de compensation entre plus et moins-values latentes.
- Plus-value latente : jamais comptabilisée (coût historique).
- Cession d'un bien provisionné : reprise de la provision (D 29.. / C 7596).
- Bilan : Brut − Provisions = Net.
- **TVP vendus** : 3500 au coût d'achat, gain en **7385**, perte en **6385** (résultat financier) ; commission en 6147 avec TVA à 10 %.
- **Titres de participation vendus** : D 6514 / C 2510 et D 5141 / C 7514 (non courant), provision reprise en 7392.
`,
    exercices: md`
### Exercice 2 — Des actions sur trois inventaires

Une entreprise détient 1 000 actions C, achetées 85 DH l'action (TVP). Cours moyen du dernier mois : 78 DH fin N ; 81 DH fin N+1 ; 90 DH fin N+2.

Passez les écritures d'inventaire de chaque exercice et indiquez la valeur nette au bilan.

<details><summary>Voir le corrigé</summary>

| Exercice | Provision nécessaire | Existante | Écriture | Net au bilan |
|---|---:|---:|---|---:|
| N | $1\,000 \times 7 = 7\,000$ | 0 | D 6394 / C 3950 : 7 000 | 78 000 |
| N+1 | $1\,000 \times 4 = 4\,000$ | 7 000 | D 3950 / C 7394 : 3 000 | 81 000 |
| N+2 | 0 (cours > coût) | 4 000 | D 3950 / C 7394 : 4 000 | 85 000 |

En N+2, les titres restent à leur coût de 85 000 DH : la plus-value latente de 5 000 DH n'est pas constatée.

</details>

### Exercice 3 — Titres de participation et lecture du bilan

Une société détient 1 500 titres de participation acquis 200 DH l'un. Valeur d'usage : 170 DH fin N, 185 DH fin N+1, 210 DH fin N+2.

1. Calculez la provision nécessaire et l'ajustement de chaque exercice.
2. Dans quel résultat du CPC figurent ces écritures ?

<details><summary>Voir le corrigé</summary>

**1)**

| Exercice | Provision nécessaire | Ajustement |
|---|---:|---|
| N | $1\,500 \times 30 = 45\,000$ | Dotation 45 000 (D 6392 / C 2951) |
| N+1 | $1\,500 \times 15 = 22\,500$ | Reprise 22 500 (D 2951 / C 7392) |
| N+2 | 0 | Reprise 22 500 (D 2951 / C 7392) |

**2)** Dans le **résultat financier** : dotations 639 et reprises 739. Valeur nette au bilan : 255 000 DH fin N, 277 500 DH fin N+1, 300 000 DH fin N+2.

</details>

### Exercice 4 — Une vente partielle de TVP

Une entreprise de Mohammédia détient 500 actions achetées 145 DH l'une (TVP). Une provision de 2 500 DH existe au 31 décembre N−1. Le 12 mai N, sa banque vend 300 actions à 152 DH et retient une commission de 450 DH HT (TVA 10 %). Le cours moyen de décembre N est de 138 DH.

1. Passez l'écriture du 12 mai N.
2. Calculez et passez l'ajustement de la provision au 31 décembre N.
3. Calculez l'incidence totale sur le résultat de N.

<details><summary>Voir le corrigé</summary>

**1)** Prix : $300 \times 152 = 45\,600$ ; coût : $300 \times 145 = 43\,500$ ; gain : 2 100 DH. Commission TTC : 495 DH.

| Compte débité | Compte crédité | Montant |
|---|---|---:|
| 5141 Banques | | 45 105 |
| 6147 Services bancaires | | 450 |
| 34552 État – TVA récupérable sur les charges | | 45 |
| | 3500 Titres et valeurs de placement | 43 500 |
| | 7385 Produits nets sur cessions de TVP | 2 100 |

**2)** Il reste 200 actions : provision nécessaire $200 \times (145 - 138) = 1\,400$ DH. Provision existante : 2 500 DH. Reprise de **1 100 DH** : D 3950 / C 7394.

**3)** $+2\,100 - 450 + 1\,100 = \mathbf{+2\,750}$ DH.

Le cours a baissé et pourtant on reprend une partie de la provision : il reste moins de titres à couvrir.

</details>

### Exercice 5 — Céder une partie d'une participation

Un groupe d'Agadir possède 800 titres de participation achetés 250 DH l'un, provisionnés pour 16 000 DH au 31 décembre N−1. Le 30 septembre N, il en vend 600 à 262 DH, par virement. Au 31 décembre N, la valeur d'usage est de 225 DH.

1. Passez les écritures de la vente.
2. Ajustez la provision au 31 décembre N.
3. Répartissez l'incidence entre résultat non courant et résultat financier.

<details><summary>Voir le corrigé</summary>

**1)** D 6514 / C 2510 Titres de participation : $600 \times 250 = 150\,000$ DH. D 5141 / C 7514 : $600 \times 262 = 157\,200$ DH. Plus-value : 7 200 DH.

**2)** Titres restants : 200. Provision nécessaire : $200 \times (250 - 225) = 5\,000$ DH ; existante 16 000 DH ; reprise de **11 000 DH** : D 2951 / C 7392.

**3)** Non courant : $157\,200 - 150\,000 = +7\,200$ DH. Financier : $+11\,000$ DH. Total : **+ 18 200 DH**.

</details>

### Exercice 6 — Une machine amortie qui se déprécie

Au 31 décembre N, une entreprise de confection de Salé possède :
- une machine de 200 000 DH, dont les amortissements cumulés atteignent 80 000 DH après la dotation de N ; une commande annulée fait tomber sa valeur actuelle à 95 000 DH, baisse jugée réversible ;
- un terrain de 480 000 DH, provisionné pour 40 000 DH, estimé à 455 000 DH ;
- un fonds commercial de 300 000 DH, estimé à 320 000 DH, sans provision.

Passez les écritures d'inventaire et présentez ces trois éléments au bilan.

<details><summary>Voir le corrigé</summary>

- **Machine** : valeur comptable $200\,000 - 80\,000 = 120\,000$ ; provision $120\,000 - 95\,000 = \mathbf{25\,000}$ DH : D 6194 / C 2930 Provisions pour dépréciation des immobilisations corporelles.
- **Terrain** : provision nécessaire 25 000 ; existante 40 000 ; **reprise de 15 000 DH** : D 2930 / C 7194.
- **Fonds commercial** : la valeur actuelle dépasse le coût ; aucune écriture.

| Élément | Brut | Amortissements et provisions | Net |
|---|---:|---:|---:|
| Fonds commercial | 300 000 | — | 300 000 |
| Terrain | 480 000 | 25 000 | 455 000 |
| Machine | 200 000 | $80\,000 + 25\,000 = 105\,000$ | 95 000 |

Un même bien peut donc porter à la fois un amortissement (usure certaine) et une provision (baisse supplémentaire, réversible).

</details>
`,
    qcm: [
      { q: "Un terrain qui perd de la valeur fait l'objet :", choix: ["D'un amortissement", "D'une cession", "D'une régularisation", "D'une provision pour dépréciation"], bonne: 3, explication: "Il n'est pas amortissable." },
      { q: "La provision pour dépréciation d'un terrain est créditée au compte :", choix: ["2930", "2831", "3911", "1511"], bonne: 0, explication: "Provisions pour dépréciation des immobilisations corporelles, terrains compris." },
      { q: "Provision nécessaire 25 000 DH, provision existante 40 000 DH : on passe :", choix: ["Une dotation de 25 000", "Une dotation de 15 000", "Une reprise de 15 000", "Une reprise de 40 000"], bonne: 2, explication: "On ajuste à la baisse." },
      { q: "Les TVP cotés sont évalués à l'inventaire au :", choix: ["Cours du 1er janvier", "Coût d'acquisition seulement", "Cours le plus haut de l'année", "Cours moyen du dernier mois"], bonne: 3, explication: "Règle du CGNC pour les titres cotés." },
      { q: "La dotation aux provisions sur TVP se passe au compte :", choix: ["6194", "6394", "6196", "6392"], bonne: 1, explication: "Charge financière." },
      { q: "Actions A : moins-value latente 8 000 ; actions B : plus-value latente 10 000. On provisionne :", choix: ["8 000", "0", "2 000", "18 000"], bonne: 0, explication: "Pas de compensation entre lignes." },
      { q: "La reprise d'une provision sur titres de participation se passe au compte :", choix: ["7194", "7394", "7392", "7196"], bonne: 2, explication: "Reprises sur provisions pour dépréciation des immobilisations financières." },
      { q: "La différence essentielle entre amortissement et provision est que la provision :", choix: ["Est définitive", "Ne touche pas le résultat", "Peut être reprise", "Concerne seulement les stocks"], bonne: 2, explication: "La perte est probable et réversible." },
      { q: "Un terrain provisionné est vendu ; la provision :", choix: ["Est reprise", "Reste au bilan", "Devient un amortissement", "Est transférée en capital"], bonne: 0, explication: "Elle devient sans objet." },
      { q: "Terrain coût 500 000, valeur actuelle 560 000, provision existante 20 000 :", choix: ["Produit de 60 000", "Dotation de 60 000", "Rien", "Reprise de 20 000"], bonne: 3, explication: "La provision devient inutile ; aucun gain au-delà." },
      { q: "Des TVP achetés 80 000 DH sont vendus 74 000 DH. La différence est enregistrée :", choix: ["Au débit de 6513", "Au crédit de 7385", "Au débit de 6385", "Au débit de 6394"], bonne: 2, explication: "Une vente sous le coût d'achat donne une charge nette sur cession de TVP." },
      { q: "Le prix de vente de titres de participation est crédité au compte :", choix: ["7514", "7385", "7513", "7392"], bonne: 0, explication: "Ce sont des immobilisations financières : le prix va en produit non courant." },
    ],
  },

  6: {
    titre: "L'inventaire des stocks et leur dépréciation",
    description: "Inventaire des stocks selon le CGNC : annulation du stock initial, stock final, comptes 6114, 6124 et 7132, provisions 391 sur stocks, exercice corrigé.",
    resume: md`
## L'essentiel — Les stocks à l'inventaire

- **Inventaire intermittent** : achats en charges (6111, 6121) ; le compte de stock garde le **SI** jusqu'au 31/12.
- Annulation du SI : D **6114** (ou 6124) / C 3111 (ou 3121) ; constatation du SF : D 3111 / C 6114.
- $\text{Achats revendus} = \text{Achats} + SI - SF$ ; une hausse du stock **augmente** le résultat.
- Produits fabriqués : D **7132** / C 3151 (SI) ; D 3151 / C 7132 (SF) ; 7132 est un **produit**.
- Évaluation au **coût** (acquisition ou production) ; CMUP ou premier entré-premier sorti ; permanence des méthodes.
- Valeur actuelle = prix de vente probable − frais de vente.
- Provision = coût − valeur actuelle : D **6196** / C **391..** (3911 marchandises, 3912 matières, 3915 produits finis).
- Pratique : reprise totale de l'ancienne provision (D 391.. / C **7196**) puis nouvelle dotation.
- Bilan : stock brut − provisions = stock net.
- Lire la balance avant d'écrire : 3111 seul = stock initial ; 6114 débiteur seul = stock initial déjà annulé ; les deux = écritures déjà passées.
- Achats revendus = 6111 − 6119 + 6114 ; on évalue les quantités **réellement comptées** (CMUP ou PEPS, même méthode chaque année).
`,
    exercices: md`
### Exercice 2 — Achats revendus et marge

Une entreprise commerciale a acheté pour 600 000 DH de marchandises en N ; SI 70 000 DH, SF 85 000 DH ; ventes 900 000 DH.

1. Passez les écritures de stocks.
2. Calculez les achats revendus et la marge brute.

<details><summary>Voir le corrigé</summary>

**1)** D 6114 / C 3111 : 70 000 ; D 3111 / C 6114 : 85 000.

**2)** Achats revendus : $600\,000 + 70\,000 - 85\,000 = \mathbf{585\,000}$ DH. Marge brute : $900\,000 - 585\,000 = \mathbf{315\,000}$ DH.

</details>

### Exercice 3 — Provisions sur deux inventaires

Fin N−1, une provision de 9 000 DH a été constituée sur des marchandises. Fin N, les articles dépréciés du stock final sont les suivants : article X, coût 12 000 DH, prix de vente probable 10 000 DH, frais de vente 500 DH ; article Y, coût 7 000 DH, prix de vente probable 8 000 DH, frais de vente 400 DH.

1. Calculez la provision nécessaire fin N.
2. Passez les écritures selon la pratique « reprise totale puis nouvelle dotation », puis indiquez l'écriture unique d'ajustement.

<details><summary>Voir le corrigé</summary>

**1)** X : valeur actuelle $10\,000 - 500 = 9\,500$ ; provision $12\,000 - 9\,500 = 2\,500$. Y : valeur actuelle $8\,000 - 400 = 7\,600$ > coût : pas de provision. Provision nécessaire : **2 500 DH**.

**2)** D 3911 / C 7196 : 9 000 ; D 6196 / C 3911 : 2 500. Écriture unique équivalente : reprise nette D 3911 / C 7196 : **6 500** DH. Dans les deux cas, le résultat augmente de 6 500 DH.

</details>

### Exercice 4 — Trois stocks, trois situations dans la balance

Une entreprise de meubles de Khouribga présente au 31 décembre N, avant inventaire :

| Compte | Solde |
|---|---:|
| 3121 Matières premières | 31 000 D |
| 3151 Produits finis | 26 000 D |
| 6114 Variation des stocks de marchandises | 74 000 D |

Le compte 3111 n'apparaît pas. Comptage du 31 décembre : marchandises 81 000 DH ; matières premières 27 500 DH ; produits finis 34 000 DH.

1. Passez les écritures nécessaires.
2. Quelle est leur incidence sur le résultat provisoire ?

<details><summary>Voir le corrigé</summary>

**1)** Pour les marchandises, le stock initial (74 000 DH) est déjà annulé : il ne manque que le stock final.

| Compte débité | Compte crédité | Montant |
|---|---|---:|
| 3111 Marchandises | 6114 | 81 000 |
| 6124 Variation des stocks de matières et fournitures | 3121 | 31 000 |
| 3121 Matières premières | 6124 | 27 500 |
| 7132 Variation des stocks de biens produits | 3151 | 26 000 |
| 3151 Produits finis | 7132 | 34 000 |

**2)** Marchandises $+81\,000$ ; matières $27\,500 - 31\,000 = -3\,500$ ; produits finis $34\,000 - 26\,000 = +8\,000$ ; total **+ 85 500 DH**.

Les 81 000 DH s'expliquent : le résultat provisoire supportait déjà la charge de 74 000 DH. L'effet réel des marchandises sur l'année est de $81\,000 - 74\,000 = +7\,000$ DH.

</details>

### Exercice 5 — CMUP ou PEPS ?

Un marchand de semences de Berkane a en stock 50 sacs à 200 DH au 1ᵉʳ janvier N. Il achète 150 sacs à 212 DH en février, puis 100 sacs à 221 DH en septembre. Il vend 240 sacs. Le comptage du 31 décembre donne 58 sacs.

1. Combien de sacs manquent ?
2. Évaluez le stock final au CMUP de fin de période, puis en PEPS.
3. Calculez la variation de stock dans chaque cas et son effet sur le résultat.

<details><summary>Voir le corrigé</summary>

**1)** Stock théorique : $50 + 150 + 100 - 240 = 60$ sacs. Il en manque **2**.

**2)** Valeur disponible : $10\,000 + 31\,800 + 22\,100 = 63\,900$ DH pour 300 sacs.
- CMUP : $63\,900 / 300 = 213$ DH ; stock final : $58 \times 213 = \mathbf{12\,354}$ DH.
- PEPS : les 58 sacs restants viennent de l'achat de septembre : $58 \times 221 = \mathbf{12\,818}$ DH.

**3)** Stock initial : 10 000 DH. Le stock augmente de 2 354 DH (CMUP) ou de 2 818 DH (PEPS) : le compte 6114 est créditeur et le résultat augmente d'autant. On évalue les 58 sacs réellement comptés, jamais les 60 théoriques.

</details>

### Exercice 6 — Achats consommés et production d'une savonnerie

Une savonnerie fournit au 31 décembre N : achats de matières premières 310 000 DH ; ristournes obtenues sur ces achats 6 000 DH ; achats non stockés (eau, électricité, fournitures) 14 000 DH ; ventes de produits finis 620 000 DH. Stocks de matières : 45 000 puis 52 000 DH. Stocks de produits finis : 60 000 puis 48 000 DH. Provision sur matières : 4 000 DH existante, 2 500 DH nécessaire.

1. Calculez les achats consommés de matières et fournitures.
2. Calculez la production de l'exercice.
3. Passez l'ajustement de la provision.

<details><summary>Voir le corrigé</summary>

**1)** Variation des matières : $45\,000 - 52\,000 = -7\,000$ DH. Achats consommés : $310\,000 - 6\,000 + 14\,000 - 7\,000 = \mathbf{311\,000}$ DH.

**2)** Variation des produits finis : $48\,000 - 60\,000 = -12\,000$ DH. Production : $620\,000 - 12\,000 = \mathbf{608\,000}$ DH : l'entreprise a vendu une partie de ce qu'elle avait fabriqué l'année précédente.

**3)** Reprise de $4\,000 - 2\,500 = \mathbf{1\,500}$ DH : D 3912 Provisions pour dépréciation des matières et fournitures / C 7196.

L'écart entre production et achats consommés, soit 297 000 DH, sert ensuite à payer les autres charges.

</details>
`,
    qcm: [
      { q: "En inventaire intermittent, les achats de marchandises de l'année sont enregistrés :", choix: ["Au compte 6111", "Au compte 3111", "Au compte 7111", "Au compte 4411 seulement"], bonne: 0, explication: "Le stock n'est mis à jour qu'à l'inventaire." },
      { q: "L'annulation du stock initial de marchandises se fait par :", choix: ["D 3111 / C 6114", "D 7132 / C 3111", "D 6114 / C 3111", "D 6111 / C 3111"], bonne: 2, explication: "Le SI devient une charge de l'exercice." },
      { q: "SI 50 000, SF 65 000 de marchandises : la variation 6114 est :", choix: ["Débitrice de 15 000", "Débitrice de 65 000", "Nulle", "Créditrice de 15 000"], bonne: 3, explication: "SI − SF = − 15 000." },
      { q: "Achats 400 000, SI 30 000, SF 45 000 : achats revendus ?", choix: ["415 000", "385 000", "400 000", "475 000"], bonne: 1, explication: "400 000 + 30 000 − 45 000." },
      { q: "La variation des stocks de produits finis s'enregistre au compte :", choix: ["7132", "6114", "6124", "7111"], bonne: 0, explication: "C'est un compte de produit." },
      { q: "Produits finis : SI 100 000, SF 80 000. Effet sur le résultat ?", choix: ["+ 20 000", "Aucun", "− 20 000", "+ 80 000"], bonne: 2, explication: "La production stockée est négative." },
      { q: "La valeur actuelle d'un stock destiné à la vente est en général :", choix: ["Son coût d'achat", "Son prix de vente TTC", "Son prix de vente probable moins les frais de vente", "Son prix de vente sans déduction"], bonne: 2, explication: "C'est ce que l'entreprise en retirera." },
      { q: "La dotation aux provisions pour dépréciation des stocks se passe au compte :", choix: ["6196", "6194", "6195", "6394"], bonne: 0, explication: "Actif circulant." },
      { q: "La provision sur produits finis est créditée au compte :", choix: ["3911", "2930", "3942", "3915"], bonne: 3, explication: "Provisions pour dépréciation des produits finis." },
      { q: "Une hausse du stock final de marchandises :", choix: ["Diminue le résultat", "Augmente le résultat", "N'a pas d'effet", "Augmente les achats"], bonne: 1, explication: "Les achats revendus diminuent." },
      { q: "Avant inventaire, 3111 n'apparaît pas et 6114 est débiteur de 40 000 DH. Il reste à :", choix: ["Annuler le stock initial", "Ne rien passer", "Passer les deux écritures", "Constater le stock final"], bonne: 3, explication: "Le débit de 6114 montre que le stock initial a déjà été annulé." },
      { q: "Achats 200 000 DH, RRR obtenus 5 000 DH, stock initial 30 000 DH, stock final 36 000 DH. Achats revendus :", choix: ["189 000 DH", "201 000 DH", "211 000 DH", "195 000 DH"], bonne: 0, explication: "200 000 − 5 000 + (30 000 − 36 000) = 189 000 DH." },
    ],
  },

  7: {
    titre: "Les créances douteuses et irrécouvrables",
    description: "Créances douteuses selon le CGNC : reclassement en 3424, provision sur le HT, ajustement, perte 6182 et TVA, tableau de suivi des clients, exercices corrigés.",
    resume: md`
## L'essentiel — Créances douteuses et irrécouvrables

- Créance **saine** (rien), **douteuse** (paiement incertain → provision), **irrécouvrable** (perte certaine → solde).
- Reclassement au **TTC** : D **3424** Clients douteux ou litigieux / C 3421 Clients.
- $\text{Provision} = \dfrac{\text{TTC}}{1+t} \times \%\ \text{de perte}$ : toujours sur le **HT** (la TVA n'est pas perdue).
- Dotation : D **6196** / C **3942** ; reprise : D 3942 / C **7196**.
- Chaque année : provision nécessaire sur le **solde restant** ; ajustement = nécessaire − existante.
- Encaissement partiel : D 5141 / C 3424 (TTC).
- Perte définitive : D **6182** (HT) + D **4455** (TVA) / C 3424 (TTC), puis reprise de **toute** la provision.
- Perte exceptionnelle : 6585 Créances devenues irrécouvrables (non courant).
- Fiscal : provision maintenue si recours en justice dans les **12 mois** suivant la clôture.
- **Rentrée sur créance soldée** : D 5141 (TTC) / C **7585** (HT) et C 4455 (TVA).
- Total des effets sur tous les exercices = perte **hors taxes** réelle : la provision déplace la perte, elle ne la change pas.
`,
    exercices: md`
### Exercice 2 — Un client suivi sur trois exercices

Fin N, le client Tazi doit 54 000 DH TTC (TVA 20 %) ; il devient douteux, perte probable 30 %. En N+1, il verse 18 000 DH ; fin N+1, la perte probable est estimée à 60 % du solde. En N+2, il verse 6 000 DH puis le solde est déclaré irrécouvrable.

1. Passez les écritures de N, N+1 et N+2.
2. Calculez l'incidence sur le résultat de chaque exercice et le total. Commentez.

<details><summary>Voir le corrigé</summary>

**N** : D 3424 / C 3421 : 54 000 ; provision $45\,000 \times 30\,\% = 13\,500$ : D 6196 / C 3942 13 500. Incidence : − 13 500.

**N+1** : D 5141 / C 3424 : 18 000 ; solde 36 000 TTC, soit 30 000 HT ; provision nécessaire $30\,000 \times 60\,\% = 18\,000$ ; dotation 4 500 : D 6196 / C 3942. Incidence : − 4 500.

**N+2** : D 5141 / C 3424 : 6 000 ; solde 30 000 TTC irrécouvrable : D 6182 25 000 et D 4455 5 000 / C 3424 30 000 ; reprise D 3942 / C 7196 : 18 000. Incidence : $-25\,000 + 18\,000 = -7\,000$.

Total sur trois ans : $-13\,500 - 4\,500 - 7\,000 = \mathbf{-25\,000}$ DH, exactement la perte hors taxes définitive. Les provisions ont seulement **anticipé** la perte sur les exercices où le risque est apparu.

</details>

### Exercice 3 — Perte sans provision et perte totale probable

1. Un client sain, qui doit 13 200 DH TTC, disparaît sans laisser d'adresse ; la créance est jugée irrécouvrable. Passez l'écriture.
2. Un autre client, qui doit 9 600 DH TTC, est en liquidation ; le liquidateur annonce qu'aucun paiement n'est à espérer, mais la procédure n'est pas close. Que faites-vous ?

<details><summary>Voir le corrigé</summary>

**1)** HT $= 13\,200 / 1{,}2 = 11\,000$ ; TVA 2 200. D 6182 11 000 et D 4455 2 200 / C 3421 13 200.

**2)** La perte est quasi certaine mais pas encore définitive : reclassement D 3424 / C 3421 9 600, puis provision à **100 % du HT** : D 6196 / C 3942 **8 000** DH. La perte sera constatée, avec la reprise de la provision, à la clôture de la liquidation.

</details>

### Exercice 4 — Le portefeuille d'un installateur électrique

« Électricité du Gharb » (Sidi Kacem) prépare l'inventaire du 31 décembre N (TVA 20 %). Les règlements de N sont déjà enregistrés.

| Client | Créance TTC au 01/01/N | Provision au 01/01/N | Réglé en N | Situation au 31/12/N |
|---|---:|---:|---:|---|
| E (douteux) | 30 000 | 5 000 | 6 000 | Perte probable 45 % |
| F (douteux) | 18 000 | 7 500 | 18 000 | Soldé |
| G (douteux) | 42 000 | 14 000 | 4 200 | Solde irrécouvrable |
| H (ordinaire) | 9 600 | — | 0 | Disparu : irrécouvrable |

Établissez le tableau d'ajustement, passez les écritures et calculez l'incidence sur le résultat.

<details><summary>Voir le corrigé</summary>

| Client | Solde TTC | Solde HT | Provision nécessaire | Dotation | Reprise | Perte HT |
|---|---:|---:|---:|---:|---:|---:|
| E | 24 000 | 20 000 | 9 000 | 4 000 | | |
| F | 0 | 0 | 0 | | 7 500 | |
| G | 37 800 | 31 500 | 0 | | 14 000 | 31 500 |
| H | 9 600 | 8 000 | 0 | | | 8 000 |
| **Total** | | | **9 000** | **4 000** | **21 500** | **39 500** |

| Compte débité | Compte crédité | Montant |
|---|---|---:|
| 6196 Dotations aux provisions de l'actif circulant | 3942 Provisions pour dépréciation des clients | 4 000 |
| 3942 Provisions pour dépréciation des clients | 7196 Reprises sur provisions de l'actif circulant | 21 500 |
| 6182 (31 500) et 4455 (6 300) | 3424 Clients douteux ou litigieux (G) | 37 800 |
| 6182 (8 000) et 4455 (1 600) | 3421 Clients (H) | 9 600 |

Incidence : $-4\,000 + 21\,500 - 39\,500 = \mathbf{-22\,000}$ DH. Le client H n'était pas en 3424 : sa créance se solde directement dans le compte 3421.

</details>

### Exercice 5 — Une rentrée inattendue et un taux de TVA différent

1. Une créance de 14 400 DH TTC (TVA 20 %) a été soldée comme irrécouvrable en N−2. Le 3 juin N, l'ancien client envoie un chèque de 7 200 DH. Passez l'écriture.
2. Un restaurant doit 8 800 DH TTC à une société qui lui facture des repas livrés (TVA 10 %) ; perte probable 25 %. Calculez la provision.

<details><summary>Voir le corrigé</summary>

**1)** La somme reçue est TTC : HT $7\,200 / 1{,}2 = 6\,000$ ; TVA 1 200. D 5141 Banques 7 200 / C 7585 Rentrées sur créances soldées 6 000 et C 4455 État – TVA facturée 1 200. Le produit est non courant.

**2)** HT : $8\,800 / 1{,}1 = 8\,000$ DH ; provision : $8\,000 \times 25\,\% = \mathbf{2\,000}$ DH. Diviser par 1,2 donnerait 1 833 DH : c'est faux, car le taux de l'opération est de 10 %.

</details>

### Exercice 6 — Retrouver les pourcentages de perte

Le client Ziani, facturé à 20 % de TVA, est douteux. Au 31 décembre N, il doit 24 000 DH TTC et la provision est de 7 200 DH. En N+1, il verse 8 400 DH TTC. Au 31 décembre N+1, le comptable passe une **reprise** de 700 DH.

1. Quel pourcentage de perte avait-on estimé fin N ?
2. Quel pourcentage retient-on fin N+1 ?
3. Le risque a-t-il diminué ?

<details><summary>Voir le corrigé</summary>

**1)** HT : 20 000 DH ; $7\,200 / 20\,000 = \mathbf{36\,\%}$.

**2)** Provision fin N+1 : $7\,200 - 700 = 6\,500$ DH. Solde : $24\,000 - 8\,400 = 15\,600$ DH TTC, soit 13 000 DH HT. Pourcentage : $6\,500 / 13\,000 = \mathbf{50\,\%}$.

**3)** Non : le risque sur chaque dirham restant est passé de 36 % à 50 %. La provision baisse seulement parce que le montant dû a diminué. Une reprise ne veut donc pas toujours dire que le client va mieux.

</details>
`,
    qcm: [
      { q: "Une créance douteuse est reclassée au compte :", choix: ["3421", "3942", "3424", "6182"], bonne: 2, explication: "Clients douteux ou litigieux." },
      { q: "Le reclassement en créance douteuse se fait pour le montant :", choix: ["HT", "De la provision", "De la TVA", "TTC"], bonne: 3, explication: "C'est la somme due par le client." },
      { q: "Créance 24 000 TTC (TVA 20 %), perte probable 25 % : provision ?", choix: ["6 000", "5 000", "4 800", "4 000"], bonne: 1, explication: "20 000 × 25 %." },
      { q: "La provision se calcule sur le HT parce que :", choix: ["La TVA non encaissée vient en diminution de la TVA due", "La loi l'impose sans raison", "La TVA est une charge", "Le client paie toujours la TVA"], bonne: 0, explication: "La seule vraie perte est le HT." },
      { q: "Provision existante 12 000, provision nécessaire 7 000 :", choix: ["Dotation 7 000", "Dotation 5 000", "Reprise 5 000", "Reprise 12 000"], bonne: 2, explication: "On ajuste à la baisse." },
      { q: "La reprise de provision sur clients se passe au crédit du compte :", choix: ["7194", "7394", "7196", "7195"], bonne: 2, explication: "Reprises sur provisions pour dépréciation de l'actif circulant." },
      { q: "La perte définitive sur une créance se débite (HT) au compte :", choix: ["6182", "6196", "3942", "6513"], bonne: 0, explication: "Pertes sur créances irrécouvrables." },
      { q: "Lors d'une perte définitive, la TVA correspondante est débitée au compte :", choix: ["34552", "4456", "3458", "4455"], bonne: 3, explication: "Elle diminue la TVA facturée." },
      { q: "Quand une créance provisionnée devient irrécouvrable, la provision :", choix: ["Reste au bilan", "Est reprise en totalité", "Est augmentée", "Devient une dette"], bonne: 1, explication: "Elle est devenue sans objet." },
      { q: "Le reclassement d'une créance en douteuse :", choix: ["Diminue le résultat", "Est sans effet sur le résultat", "Augmente le résultat", "Diminue la TVA"], bonne: 1, explication: "C'est un mouvement entre deux comptes de bilan." },
      { q: "Un client dont la créance avait été soldée l'an dernier verse 2 400 DH TTC (TVA 20 %). On crédite 7585 pour :", choix: ["2 400 DH", "2 000 DH", "400 DH", "2 880 DH"], bonne: 1, explication: "Le produit est hors taxes ; la TVA de 400 DH redevient due (4455)." },
      { q: "Créance de 11 000 DH TTC sur une agence hôtelière, TVA 10 %, perte probable 50 %. La provision est de :", choix: ["5 500 DH", "4 583 DH", "5 000 DH", "4 950 DH"], bonne: 2, explication: "Créance HT : 11 000 / 1,1 = 10 000 DH, puis 50 %." },
    ],
  },

  8: {
    titre: "Les provisions pour risques et charges",
    description: "Provisions pour risques et charges selon le CGNC : litiges, garanties, amendes, grosses réparations, comptes 15 et 450, dotations 6195 et 6595, reprises.",
    resume: md`
## L'essentiel — Provisions pour risques et charges

- **Passif** probable : objet **précis**, montant ou échéance **incertain**, événement déjà survenu.
- ≠ dette (certaine), ≠ charge à payer (prestation reçue, montant quasi certain), ≠ provision pour dépréciation (actif).
- Cas : **litiges**, **garanties** données aux clients, **amendes et pénalités**, pertes de change, **grosses réparations**.
- Plus d'un an : **15..** (1511 litiges, 1512 garanties, 1515 amendes, 1555 charges à répartir) ; un an au plus : **450..** (4501, 4502, 4505, 4508).
- Dotation : **6195** (exploitation), **6393** (financier), **6595** (non courant) ; reprises 7195, 7393, 7595.
- Risque réalisé : charge réelle (6581, 6583, 6133…) + **reprise** totale de la provision.
- Risque disparu : reprise totale ; risque modifié : dotation ou reprise de l'écart.
- Grosses réparations : coût réparti sur les exercices qui précèdent la dépense (D 6195 / C 1555).
- Pas de provision pour un risque **général** ou pour des pertes futures d'exploitation.
- Échéance passée à moins d'un an : **reclassement** D 1511 / C 4501, sans effet sur le résultat (après ajustement du montant).
- Amendes et pénalités : **1515** (plus d'un an) ou **4505** (un an au plus), dotation 6595 ; jamais déductibles fiscalement.
`,
    exercices: md`
### Exercice 2 — Un procès sur trois ans

Fin N, un ancien salarié poursuit l'entreprise ; jugement attendu dans deux ans ; condamnation probable : 60 000 DH. Fin N+1, l'avocat relève l'estimation à 70 000 DH. En N+2, l'entreprise gagne le procès.

Passez les écritures de N, N+1 et N+2 et indiquez l'incidence sur chaque résultat.

<details><summary>Voir le corrigé</summary>

- **N** : échéance supérieure à un an : D 6195 / C 1511 Provisions pour litiges 60 000. Incidence : − 60 000.
- **N+1** : dotation complémentaire D 6195 / C 1511 10 000. Incidence : − 10 000. (Le jugement étant désormais attendu dans l'année, la provision peut être reclassée en 4501 : D 1511 / C 4501 70 000, sans effet sur le résultat.)
- **N+2** : procès gagné, la provision est sans objet : D 4501 (ou 1511) / C 7195 70 000. Incidence : + 70 000.

Sur les trois ans, l'incidence totale est nulle : aucune charge réelle n'a été supportée.

</details>

### Exercice 3 — Provision ou pas ?

Pour chaque situation, indiquez s'il faut constituer une provision pour risques et charges et, si oui, avec quels comptes :
1. Le dirigeant craint une baisse générale des ventes l'an prochain.
2. Une entreprise de BTP accorde une garantie décennale sur ses ouvrages ; les sinistres probables sur les chantiers livrés sont estimés à 80 000 DH, à régler sur plusieurs années.
3. La facture de l'expert-comptable pour la mission de décembre n'est pas encore reçue (6 000 DH HT).
4. Un redressement douanier de 25 000 DH est contesté ; l'issue défavorable est probable dans l'année.

<details><summary>Voir le corrigé</summary>

1. **Non** : risque général, sans objet précis.
2. **Oui** : D 6195 / C 1512 Provisions pour garanties données aux clients 80 000 (plus d'un an).
3. **Non** : c'est une **charge à payer** (prestation reçue) : D 6136 Rémunérations d'intermédiaires et honoraires et D 3458 (TVA) / C 4417 (chapitre 9).
4. **Oui** : charge non courante : D 6595 / C 4505 Provisions pour amendes, doubles droits et pénalités 25 000.

</details>

### Exercice 4 — Réviser toutes les provisions d'une carrière

Au 31 décembre N−1, le passif d'une carrière de Khénifra comprend : 1511 Provisions pour litiges 75 000 DH ; 1555 Provisions pour charges à répartir (réfection d'un hangar de 80 000 DH, provisionnée par quarts) 40 000 DH ; 4505 Provisions pour amendes 18 000 DH.

Au 31 décembre N : le procès sera jugé dans six mois et l'estimation est de 82 000 DH ; le tribunal a annulé l'amende ; la réfection est toujours prévue en N+1.

1. Passez les écritures du 31 décembre N.
2. Calculez leur incidence sur le résultat.
3. Présentez les provisions au passif.

<details><summary>Voir le corrigé</summary>

**1) Écritures**

| Compte débité | Compte crédité | Montant |
|---|---|---:|
| 6195 | 1511 (ajustement : $82\,000 - 75\,000$) | 7 000 |
| 1511 | 4501 (reclassement à moins d'un an) | 82 000 |
| 4505 | 7595 Reprises non courantes | 18 000 |
| 6195 | 1555 (troisième quart : $80\,000 / 4$) | 20 000 |

**2) Incidence** : $-7\,000 + 18\,000 - 20\,000 = \mathbf{-9\,000}$ DH. Le reclassement n'a aucun effet.

**3) Passif** : financement permanent, 1555 pour 60 000 DH ; passif circulant, 4501 pour 82 000 DH.

</details>

### Exercice 5 — La garantie d'une année sur l'autre

Un fabricant de chauffe-eau de Témara garantit ses appareils un an. Le coût de la garantie est estimé à 1,2 % des ventes. Ventes de N : 4 200 000 DH HT ; ventes de N+1 : 3 900 000 DH HT. En N+1, les réparations sous garantie des appareils vendus en N, confiées à un atelier, coûtent 38 000 DH HT (TVA 20 %), réglées par chèque.

1. Passez l'écriture du 31 décembre N.
2. Passez les écritures de N+1.
3. Calculez l'effet sur le résultat de N+1 et jugez l'estimation de N.

<details><summary>Voir le corrigé</summary>

**1)** $4\,200\,000 \times 1{,}2\,\% = 50\,400$ DH : D 6195 / C 4502.

**2)** Réparations : D 6133 Entretien et réparations 38 000 et D 34552 7 600 / C 5141 45 600. Au 31 décembre N+1 :
- la garantie des ventes de N est terminée : D 4502 / C 7195 pour 50 400 DH ;
- celle des ventes de N+1 commence : $3\,900\,000 \times 1{,}2\,\% = 46\,800$ DH, D 6195 / C 4502.

On peut aussi passer une seule reprise de $50\,400 - 46\,800 = 3\,600$ DH : l'effet net est le même.

**3)** $-38\,000 + 50\,400 - 46\,800 = \mathbf{-34\,400}$ DH. Les réparations ont coûté 38 000 DH pour 50 400 DH prévus : l'estimation de N était trop forte de 12 400 DH. Le taux de 1,2 % mérite d'être revu.

</details>

### Exercice 6 — Reconstituer l'histoire à partir des soldes

Voici les provisions d'une société au début et à la fin de N. Un litige classé en 4501 a été réglé pour 12 000 DH, déjà enregistrés en 6581.

| Compte | 01/01/N | 31/12/N |
|---|---:|---:|
| 1511 Provisions pour litiges | 60 000 | 45 000 |
| 4501 Provisions pour litiges | 14 000 | 0 |
| 4502 Provisions pour garanties | 22 000 | 30 000 |
| 4505 Provisions pour amendes | 0 | 9 500 |

Retrouvez les écritures du 31 décembre N, puis l'effet total sur le résultat, règlement du litige compris.

<details><summary>Voir le corrigé</summary>

| Compte débité | Compte crédité | Montant | Explication |
|---|---|---:|---|
| 1511 | 7195 | 15 000 | Risque en baisse |
| 4501 | 7195 | 14 000 | Litige réglé, provision sans objet |
| 6195 | 4502 | 8 000 | Garanties en hausse |
| 6595 | 4505 | 9 500 | Nouvelle amende probable |

Effet : $+15\,000 + 14\,000 - 8\,000 - 9\,500 - 12\,000 = \mathbf{-500}$ DH.

Sur le litige réglé, l'entreprise gagne 2 000 DH par rapport à la prévision : 14 000 DH provisionnés, 12 000 DH payés.

</details>
`,
    qcm: [
      { q: "Une provision pour risques et charges figure :", choix: ["À l'actif", "Hors bilan", "Au CPC seulement", "Au passif"], bonne: 3, explication: "C'est une dette probable." },
      { q: "Un litige dont le jugement est attendu dans trois ans se provisionne au compte :", choix: ["4501", "1511", "3942", "2930"], bonne: 1, explication: "Provision durable pour litiges." },
      { q: "La dotation pour un litige commercial se passe au compte :", choix: ["6195", "6196", "6595", "6393"], bonne: 0, explication: "Risque d'exploitation." },
      { q: "Une amende fiscale contestée se provisionne par une dotation :", choix: ["D'exploitation", "Financière", "Non courante", "Aucune"], bonne: 2, explication: "Compte 6595." },
      { q: "On ne peut pas provisionner :", choix: ["Une garantie donnée aux clients", "Un procès en cours", "Un risque général de baisse d'activité", "Des grosses réparations prévues"], bonne: 2, explication: "Pas d'objet précis." },
      { q: "Le risque se réalise pour 30 000 DH, provision existante 36 000 DH. Incidence nette ?", choix: ["+ 6 000", "− 30 000", "− 36 000", "− 6 000"], bonne: 0, explication: "Charge 30 000, reprise 36 000." },
      { q: "La provision pour grosses réparations est créditée au compte :", choix: ["6133", "2832", "4417", "1555"], bonne: 3, explication: "Provisions pour charges à répartir sur plusieurs exercices." },
      { q: "La reprise d'une provision pour risques d'exploitation se passe au compte :", choix: ["7196", "7195", "7595", "7194"], bonne: 1, explication: "Reprises sur provisions pour risques et charges." },
      { q: "La facture de décembre non reçue d'un fournisseur d'électricité est :", choix: ["Une provision pour risques", "Une charge à payer", "Une charge constatée d'avance", "Une créance douteuse"], bonne: 1, explication: "La prestation a eu lieu, le montant est quasi certain." },
      { q: "Garantie estimée à 2 % de 1 500 000 DH de ventes, provision existante 25 000 DH :", choix: ["Dotation 30 000", "Reprise 5 000", "Reprise 25 000", "Dotation 5 000"], bonne: 3, explication: "Besoin 30 000 − existant 25 000." },
      { q: "Une provision pour une amende fiscale payable dans cinq mois est créditée au compte :", choix: ["4501", "1515", "4505", "3942"], bonne: 2, explication: "4505 Provisions pour amendes, doubles droits et pénalités ; 1515 si l'échéance dépasse un an." },
      { q: "Transférer une provision du compte 1511 au compte 4501 :", choix: ["Diminue le résultat", "N'a aucun effet sur le résultat", "Augmente le résultat", "Annule la provision"], bonne: 1, explication: "C'est un reclassement entre deux postes du passif, dû à l'échéance plus proche." },
    ],
  },

  9: {
    titre: "La régularisation des charges",
    description: "Régularisation des charges selon le CGNC : charges constatées d'avance 3491, charges à payer 4417, 4437, 4493, TVA 3458, avoirs à recevoir 3417, extournes.",
    resume: md`
## L'essentiel — La régularisation des charges

- **Spécialisation des exercices** : N supporte exactement les charges consommées en N.
- **CCA** (payée pour N+1) : D **3491** / C charge ; montant **HT** au prorata de N+1.
- **Charge à payer** (consommée en N, sans pièce) : D charge / C dette spécifique.
- Facture non parvenue : D 61.. (HT) + D **3458** (TVA) / C **4417** (TTC).
- Personnel : 6171 / **4437** ; charges sociales : 6174 / **4447** ; impôts et taxes : 6167 / **4457**.
- Intérêts courus : 6311 / **4493** ; $C \times t \times \text{mois depuis la dernière échéance}/12$.
- Avoir à recevoir : D **3417** (TTC) / C 6119 (HT) + C **4458** (TVA).
- **Extourne** de toutes ces écritures au 1ᵉʳ janvier N+1.
- Effet : CCA et avoirs à recevoir **augmentent** le résultat ; charges à payer le **diminuent**.
- **La livraison compte, pas la facture** : facturé non livré → D 3491 / C 6111 ; livré non facturé → D 6111 + D 3458 / C 4417.
- Intérêts d'escompte retenus d'avance : la part de N+1 est une charge constatée d'avance (D 3491 / C 6311).
`,
    exercices: md`
### Exercice 2 — Intérêts courus d'un emprunt remboursé par annuités

Un emprunt de 500 000 DH à 6 % a été contracté le 1ᵉʳ avril N−1 ; il est remboursé par amortissements constants de 100 000 DH, avec les intérêts, chaque 31 mars.

1. Quel est le capital restant dû après l'échéance du 31 mars N ?
2. Calculez et comptabilisez les intérêts courus au 31 décembre N.

<details><summary>Voir le corrigé</summary>

**1)** $500\,000 - 100\,000 = \mathbf{400\,000}$ DH (une échéance payée, le 31/03/N).

**2)** Intérêts du 1ᵉʳ avril au 31 décembre N : $400\,000 \times 6\,\% \times 9/12 = \mathbf{18\,000}$ DH. D 6311 Intérêts des emprunts et dettes / C 4493 Intérêts courus et non échus à payer 18 000. Les intérêts ne supportent pas de TVA dans cette écriture : ils seront payés avec l'échéance du 31 mars N+1.

</details>

### Exercice 3 — Deux charges payées d'avance

1. Le 1ᵉʳ septembre N, une entreprise paie un contrat annuel de maintenance informatique (septembre N à août N+1), enregistré en 6133 Entretien et réparations : 9 600 DH HT, soit 11 520 DH TTC.
2. Le 1ᵉʳ décembre N, elle paie le loyer du trimestre (décembre à février) : 15 000 DH.

Calculez et comptabilisez les régularisations ; indiquez l'incidence sur le résultat.

<details><summary>Voir le corrigé</summary>

**1)** Part de N+1 (janvier à août) : $9\,600 \times 8/12 = 6\,400$ DH, calculée sur le **HT** (la TVA a été récupérée au paiement) : D 3491 / C 6133 Entretien et réparations 6 400.

**2)** Part de N+1 (janvier et février) : $15\,000 \times 2/3 = 10\,000$ DH : D 3491 / C 6131 Locations et charges locatives 10 000.

Incidence : $+6\,400 + 10\,000 = \mathbf{+16\,400}$ DH ; les deux écritures seront extournées le 1ᵉʳ janvier N+1.

</details>

### Exercice 4 — Les achats de fin d'année d'un grossiste

Un grossiste de Nador présente, avant inventaire, un compte 6111 débiteur de 510 000 DH et un stock initial de 70 000 DH. Au 31 décembre N (TVA 20 %) :
- une facture de 25 000 DH HT, enregistrée le 22 décembre, concerne des marchandises livrées le 6 janvier ;
- des marchandises de 8 000 DH HT, livrées le 30 décembre, ne sont pas facturées ;
- le stock compté est de 64 000 DH, livraison du 30 décembre comprise.

1. Passez les écritures de régularisation.
2. Calculez les achats revendus de N.

<details><summary>Voir le corrigé</summary>

**1)**

| Compte débité | Compte crédité | Montant |
|---|---|---:|
| 3491 Charges constatées d'avance | 6111 Achats de marchandises | 25 000 |
| 6111 (8 000) et 3458 (1 600) | 4417 Fournisseurs – factures non parvenues | 9 600 |

**2)** Achats de N : $510\,000 - 25\,000 + 8\,000 = 493\,000$ DH. Variation de stock : $70\,000 - 64\,000 = 6\,000$ DH. Achats revendus : $493\,000 + 6\,000 = \mathbf{499\,000}$ DH.

Sans régularisation, on aurait trouvé 516 000 DH : 17 000 DH de charges en trop, donc un résultat trop faible.

</details>

### Exercice 5 — Escompte, abonnement et timbres

Au 31 décembre N, une agence immobilière de Tétouan relève :
- un effet de 90 000 DH, remis à l'escompte le 16 novembre N, échéance 14 février N+1 ; la banque a retenu des intérêts au taux de 8 % pour 90 jours ;
- un abonnement d'un an à une revue juridique, 1 440 DH HT, payé pour la période du 1ᵉʳ octobre N au 30 septembre N+1 ;
- 350 DH de timbres fiscaux non utilisés, enregistrés en 6167.

Calculez et passez les régularisations. Comptez 45 jours en N et 45 jours en N+1 pour l'escompte.

<details><summary>Voir le corrigé</summary>

- Intérêts retenus : $90\,000 \times 8\,\% \times 90/360 = 1\,800$ DH ; part de N+1 : $1\,800 \times 45/90 = 900$ DH.
- Abonnement : $1\,440 \times 9/12 = 1\,080$ DH.
- Timbres : 350 DH.

| Compte débité | Compte crédité | Montant |
|---|---|---:|
| 3491 Charges constatées d'avance | | 2 330 |
| | 6311 Intérêts des emprunts et dettes | 900 |
| | 6141 Études, recherches et documentation | 1 080 |
| | 6167 Impôts, taxes et droits assimilés | 350 |

Le résultat de N augmente de **2 330 DH**.

</details>

### Exercice 6 — Lire les comptes de régularisation d'un bilan

Le bilan au 31 décembre N d'une clinique vétérinaire d'El Kelaa indique :
- 3491 Charges constatées d'avance 11 000 DH : 2 250 DH de fournitures et une partie d'une assurance annuelle de 15 000 DH ;
- 4493 Intérêts courus et non échus à payer 3 500 DH, sur un emprunt au taux de 6 % dont les intérêts sont payés chaque 31 mai ;
- 4417 Fournisseurs – factures non parvenues 7 320 DH (TVA 20 %).

1. À quelle date l'assurance a-t-elle été payée ?
2. Quel est le montant de l'emprunt ?
3. Quelle charge correspond au compte 4417 ?

<details><summary>Voir le corrigé</summary>

**1)** Assurance d'avance : $11\,000 - 2\,250 = 8\,750$ DH ; $8\,750 / 15\,000 = 7/12$ : sept mois de N+1, donc une couverture jusqu'au 31 juillet N+1. La prime a été payée le **1ᵉʳ août N**.

**2)** Du 1ᵉʳ juin au 31 décembre : 7 mois. Emprunt : $3\,500 / (6\,\% \times 7/12) = \mathbf{100\,000}$ DH.

**3)** $7\,320 / 1{,}2 = \mathbf{6\,100}$ DH hors taxes ; la TVA de 1 220 DH attend en 3458.

</details>
`,
    qcm: [
      { q: "Une charge payée en N pour une période de N+1 est :", choix: ["Une charge à payer", "Une charge constatée d'avance", "Un produit constaté d'avance", "Une provision"], bonne: 1, explication: "On la retire des charges de N." },
      { q: "Le compte des charges constatées d'avance est :", choix: ["3491", "4491", "4417", "3427"], bonne: 0, explication: "Actif de régularisation." },
      { q: "Assurance de 12 000 DH payée le 1er juillet N pour un an : CCA ?", choix: ["12 000", "3 000", "6 000", "0"], bonne: 2, explication: "Six mois de N+1." },
      { q: "Facture non parvenue de 4 000 DH HT (TVA 20 %) : la TVA est débitée au compte :", choix: ["34552", "4455", "3458", "4458"], bonne: 2, explication: "Sans facture, la TVA n'est pas encore récupérable." },
      { q: "Le compte crédité pour une facture non parvenue est :", choix: ["4417", "4411", "3417", "4427"], bonne: 0, explication: "Fournisseurs – factures non parvenues." },
      { q: "Emprunt 240 000 DH à 5 %, échéance annuelle le 30 juin : intérêts courus au 31/12 ?", choix: ["12 000", "1 000", "3 000", "6 000"], bonne: 3, explication: "240 000 × 5 % × 6/12." },
      { q: "Les intérêts courus non échus à payer sont crédités au compte :", choix: ["3493", "4493", "4491", "6311"], bonne: 1, explication: "Dette de régularisation." },
      { q: "Un avoir à recevoir d'un fournisseur se débite au compte :", choix: ["4427", "3417", "4417", "3427"], bonne: 1, explication: "Rabais, remises et ristournes à obtenir." },
      { q: "Une charge à payer :", choix: ["Augmente le résultat", "Est sans effet", "Augmente l'actif", "Diminue le résultat"], bonne: 3, explication: "On ajoute une charge à N." },
      { q: "Au 1er janvier N+1, une charge constatée d'avance est :", choix: ["Extournée", "Conservée telle quelle", "Transformée en provision", "Soldée par la banque"], bonne: 0, explication: "Elle redevient une charge de N+1." },
      { q: "Des marchandises facturées le 27 décembre et livrées le 5 janvier donnent lieu au 31/12 à :", choix: ["D 3491 / C 6111", "D 6111 / C 4417", "D 4417 / C 6111", "Aucune écriture"], bonne: 0, explication: "La charge est déjà enregistrée, mais les marchandises concernent N+1." },
      { q: "Un effet est escompté le 1er novembre N pour 90 jours ; intérêts retenus : 900 DH. Part de N+1 (30 jours) :", choix: ["600 DH", "900 DH", "450 DH", "300 DH"], bonne: 3, explication: "900 × 30/90 = 300 DH, à passer en charges constatées d'avance." },
    ],
  },

  10: {
    titre: "La régularisation des produits",
    description: "Régularisation des produits selon le CGNC : produits constatés d'avance 4491, factures à établir 3427, TVA 4458, intérêts courus 3493, avoirs à établir 4427.",
    resume: md`
## L'essentiel — La régularisation des produits

- N n'enregistre que les produits **acquis** en N (livraison faite, service rendu, intérêts courus).
- **PCA** (produit enregistré en N pour N+1) : D produit / C **4491** ; montant **HT** au prorata de N+1.
- **Facture à établir** : D **3427** (TTC) / C produit (HT) + C **4458** (TVA).
- **Intérêts courus à percevoir** : D **3493** / C **7381** ; depuis la dernière échéance.
- **Avoir à établir** : D 7119 (HT) + D **3458** (TVA) / C **4427** (TTC).
- **Avance reçue** d'un client (4421) ≠ PCA : rien à régulariser.
- PCA et avoirs à établir **diminuent** le résultat ; produits à recevoir l'**augmentent**.
- Bilan : 3491, 3493 en régularisation-actif ; 4491, 4493 en régularisation-passif.
- Toutes ces écritures sont **extournées** au 1ᵉʳ janvier N+1.
- Vente facturée non livrée → D 7111 / C 4491 ; vente livrée non facturée → D 3427 / C 7111 + C 4458.
- **Miroir** : 4491 ↔ 3491, 3427 ↔ 4417, 4427 ↔ 3417, 3493 ↔ 4493. Loyer payé au début → 4491 ; payé à la fin → 3427.
`,
    exercices: md`
### Exercice 2 — Un dépôt à terme

Le 1ᵉʳ octobre N, une entreprise place 500 000 DH sur un dépôt à terme d'un an au taux de 3,5 % ; les intérêts seront versés à l'échéance, le 30 septembre N+1.

1. Calculez et comptabilisez les intérêts courus au 31 décembre N.
2. Quelle écriture passe-t-on le 1ᵉʳ janvier N+1 ? Quel produit d'intérêts figurera finalement dans le CPC de N+1 ?

<details><summary>Voir le corrigé</summary>

**1)** $500\,000 \times 3{,}5\,\% \times 3/12 = \mathbf{4\,375}$ DH : D 3493 Intérêts courus et non échus à percevoir / C 7381 Intérêts et produits assimilés 4 375.

**2)** Extourne : D 7381 / C 3493 4 375. Le 30 septembre N+1, l'entreprise encaisse $500\,000 \times 3{,}5\,\% = 17\,500$ DH (D 5141 / C 7381). Produit net de N+1 : $17\,500 - 4\,375 = \mathbf{13\,125}$ DH, soit les neuf mois de N+1.

</details>

### Exercice 3 — Les frais de scolarité d'une école privée

Une école privée de Casablanca encaisse en septembre N les frais de scolarité de l'année scolaire (septembre N à juin N+1) : 1 200 000 DH HT, enregistrés en 7124. Elle a aussi reçu en décembre N des avances de 60 000 DH pour l'année scolaire N+1/N+2, enregistrées en 4421.

1. Calculez et comptabilisez la régularisation au 31 décembre N.
2. Faut-il régulariser les avances de 60 000 DH ?

<details><summary>Voir le corrigé</summary>

**1)** L'année scolaire compte 10 mois, dont 6 en N+1 (janvier à juin) : $1\,200\,000 \times 6/10 = \mathbf{720\,000}$ DH. D 7124 / C 4491 Produits constatés d'avance 720 000. Le chiffre d'affaires de N ne retient que septembre à décembre : 480 000 DH.

**2)** **Non** : ces avances n'ont jamais été enregistrées en produit ; elles restent en 4421 Clients – avances et acomptes reçus jusqu'à la rentrée concernée.

</details>

### Exercice 4 — Des deux côtés du contrat

« Net Propre Services » nettoie les locaux d'une clinique de Beni Mellal (TVA 20 %). Au 31 décembre N :
- le contrat annuel de 36 000 DH HT a été facturé et payé le 1ᵉʳ août N, pour la période du 1ᵉʳ août N au 31 juillet N+1 ;
- un nettoyage exceptionnel fait en décembre, 4 500 DH HT, n'est pas facturé ;
- le prestataire a promis une ristourne de 1 200 DH HT sur les prestations de N.

Passez les écritures du 31 décembre N chez les deux partenaires. La clinique enregistre le nettoyage en 6133.

<details><summary>Voir le corrigé</summary>

Part de N+1 du contrat : $36\,000 \times 7/12 = 21\,000$ DH.

| Opération | Chez le prestataire | Chez la clinique | Montants |
|---|---|---|---|
| Contrat | D 7124 / C 4491 | D 3491 / C 6133 | 21 000 |
| Nettoyage de décembre | D 3427 / C 7124 et C 4458 | D 6133 et D 3458 / C 4417 | 5 400 TTC ; 4 500 HT ; 900 TVA |
| Ristourne | D 7129 et D 3458 / C 4427 | D 3417 / C 6149 et C 4458 | 1 440 TTC ; 1 200 HT ; 240 TVA |

Les prestations de services utilisent **7129** (réductions sur ventes de biens et services produits) et **6149** (réductions obtenues sur autres charges externes), et non 7119 et 6119, réservés aux marchandises.

Effet sur le résultat : prestataire $-21\,000 + 4\,500 - 1\,200 = -17\,700$ DH ; clinique $+17\,700$ DH. Les deux effets sont exactement opposés.

</details>

### Exercice 5 — Le chiffre d'affaires exact d'un négociant

Le compte 7111 d'un négociant de Larache est créditeur de 1 340 000 DH avant inventaire. Au 31 décembre N (TVA 20 %) :
- une facture de 46 000 DH HT correspond à une livraison du 9 janvier ;
- une livraison du 30 décembre, 19 500 DH HT, n'est pas facturée ;
- une ristourne de 1,5 % est promise à un client qui a acheté pour 1 200 000 DH HT en N ;
- un autre client a versé une avance de 30 000 DH, enregistrée en 4421.

1. Passez les écritures.
2. Calculez le chiffre d'affaires net de N.

<details><summary>Voir le corrigé</summary>

**1)**

| Compte débité | Compte crédité | Montant |
|---|---|---:|
| 7111 Ventes de marchandises | 4491 Produits constatés d'avance | 46 000 |
| 3427 Clients – factures à établir (23 400) | 7111 (19 500) et 4458 (3 900) | 23 400 |
| 7119 RRR accordés (18 000) et 3458 (3 600) | 4427 RRR à accorder – avoirs à établir | 21 600 |

L'avance de 30 000 DH ne se régularise pas : elle n'a jamais été passée en vente.

**2)** $1\,340\,000 - 46\,000 + 19\,500 - 18\,000 = \mathbf{1\,295\,500}$ DH.

</details>

### Exercice 6 — Trois produits, trois calculs de durée

Une société d'Al Hoceïma relève au 31 décembre N :
- un entrepôt loué 8 500 DH par mois ; le locataire paie chaque trimestre à terme échu, le prochain paiement (décembre à février) étant dû le 28 février N+1 ;
- un prêt de 360 000 DH à une filiale, au taux de 5 %, intérêts payés chaque 30 avril et chaque 31 octobre ;
- au passif, 4491 Produits constatés d'avance 45 000 DH, déjà enregistré, sur un contrat d'un an de 72 000 DH HT encaissé d'avance.

1. Passez les écritures pour le loyer et le prêt (TVA laissée de côté).
2. À quelle date le contrat d'un an a-t-il commencé ?

<details><summary>Voir le corrigé</summary>

**1)** Loyer : décembre est acquis, 8 500 DH : D 3427 / C 7127. Prêt : depuis le 31 octobre, 2 mois : $360\,000 \times 5\,\% \times 2/12 = 3\,000$ DH : D 3493 / C 7381.

**2)** $45\,000 / 72\,000 = 0{,}625$ an, soit 7,5 mois restant à courir en N+1. Le contrat finit donc le 15 août N+1 et a commencé le **16 août N**.

Pour chaque calcul, on repère d'abord la dernière date réglée ou la fin de la période, puis on compte les mois de l'exercice.

</details>
`,
    qcm: [
      { q: "Un loyer encaissé en N pour une période de N+1 donne lieu à :", choix: ["Un produit constaté d'avance", "Un produit à recevoir", "Une charge constatée d'avance", "Une avance client"], bonne: 0, explication: "On retire ce produit de N." },
      { q: "Le compte des produits constatés d'avance est :", choix: ["3491", "3427", "4491", "4427"], bonne: 2, explication: "Passif de régularisation." },
      { q: "Une prestation réalisée en décembre et facturée en janvier se débite au 31/12 au compte :", choix: ["3421", "4491", "3427", "3493"], bonne: 2, explication: "Clients – factures à établir." },
      { q: "La TVA d'une facture à établir est créditée au compte :", choix: ["4458", "4455", "3458", "34552"], bonne: 0, explication: "Elle n'est pas encore facturée." },
      { q: "Prêt de 120 000 DH à 5 % accordé le 1er novembre N : intérêts courus au 31/12 ?", choix: ["6 000", "500", "2 000", "1 000"], bonne: 3, explication: "120 000 × 5 % × 2/12." },
      { q: "Les intérêts courus à percevoir se débitent au compte :", choix: ["4493", "3493", "7381", "3427"], bonne: 1, explication: "Intérêts courus et non échus à percevoir." },
      { q: "Une ristourne promise à un client mais non encore facturée se crédite (TTC) au compte :", choix: ["3417", "4427", "7119", "4417"], bonne: 1, explication: "Rabais, remises et ristournes à accorder." },
      { q: "Un produit constaté d'avance :", choix: ["Augmente le résultat de N", "Est sans effet", "Augmente l'actif", "Diminue le résultat de N"], bonne: 3, explication: "On débite le produit." },
      { q: "Une avance reçue d'un client sur une commande non livrée :", choix: ["Reste au compte 4421 sans régularisation", "Est un produit constaté d'avance", "Est un produit à recevoir", "Est un produit de l'exercice"], bonne: 0, explication: "Elle n'a jamais été passée en produit." },
      { q: "Au bilan CGNC, le compte 4491 figure :", choix: ["À l'actif circulant", "Au financement permanent", "Au passif circulant", "En trésorerie"], bonne: 2, explication: "Comptes de régularisation – passif." },
      { q: "Une vente facturée le 29 décembre sera livrée le 10 janvier. Au 31/12, on passe :", choix: ["D 3427 / C 7111", "D 7111 / C 3421", "Aucune écriture", "D 7111 / C 4491"], bonne: 3, explication: "Le produit est enregistré en N mais il sera acquis à la livraison, en N+1." },
      { q: "Une facture à établir (3427) chez le fournisseur correspond, chez son client, au compte :", choix: ["4417", "3417", "4427", "3491"], bonne: 0, explication: "Le client constate une facture non parvenue pour la même livraison." },
    ],
  },

  11: {
    titre: "De la balance après inventaire aux états de synthèse",
    description: "Clôture de l'exercice : balance après inventaire, IS et cotisation minimale 2026, CPC du CGNC, bilan brut-net et cas de synthèse corrigé.",
    resume: md`
## L'essentiel — Balance après inventaire et états de synthèse

- **Balance après inventaire** = balance avant inventaire + écritures d'inventaire ; toujours équilibrée.
- Classes 1 à 5 → **bilan** ; classes 6 et 7 → **CPC**.
- IS 2026 : **20 %** (bénéfice < 100 MDH), 35 % au-delà, 40 % établissements de crédit et assurances.
- **Cotisation minimale** : 0,25 % du CA, minimum **3 000 DH** ; on paie le plus élevé, même en cas de perte.
- IS : D **6701** / C **4453** ; acomptes : D **3453** / C 5141, imputés D 4453 / C 3453.
- CPC : exploitation (RE), financier (RF), non courant (RNC) ; $RC = RE + RF$, $RAI = RC + RNC$, $RN = RAI - IS$.
- Achats revendus = 6111 + 6114 ; dotations d'exploitation = comptes 619.
- Bilan actif : **Brut − Amortissements et provisions = Net** ; régularisations en postes distincts.
- Contrôles : actif = passif ; RN du bilan = RN du CPC ; résultat provisoire + incidences = RAI.
- **Acomptes** : quatre fois 25 % de l'IS de N−1 (3453) ; reliquat payé dans les trois mois de la clôture ; un acompte est un paiement, pas une charge.
- Clôture : comptes 6 et 7 soldés, résultat en 1191 ou 1199 ; le bilan de clôture de N est le bilan d'ouverture de N+1.
`,
    exercices: md`
### Exercice 2 — IS ou cotisation minimale ?

Calculez l'impôt dû (IS au taux de 20 %, cotisation minimale 0,25 % du chiffre d'affaires, minimum 3 000 DH) :
1. Chiffre d'affaires 4 000 000 DH ; résultat fiscal 300 000 DH.
2. Chiffre d'affaires 2 000 000 DH ; résultat fiscal 20 000 DH.
3. Chiffre d'affaires 800 000 DH ; perte fiscale 50 000 DH.

<details><summary>Voir le corrigé</summary>

| Cas | IS théorique | Cotisation minimale | Impôt dû |
|:--:|---:|---:|---:|
| 1 | $300\,000 \times 20\,\% = 60\,000$ | $4\,000\,000 \times 0{,}25\,\% = 10\,000$ | **60 000** |
| 2 | $20\,000 \times 20\,\% = 4\,000$ | $2\,000\,000 \times 0{,}25\,\% = 5\,000$ | **5 000** |
| 3 | 0 (perte) | $800\,000 \times 0{,}25\,\% = 2\,000$, porté à 3 000 | **3 000** |

Dans les cas 2 et 3, l'entreprise paie la cotisation minimale, même avec un faible bénéfice ou une perte.

</details>

### Exercice 3 — Établir un CPC

Soldes des comptes de gestion après inventaire : ventes de marchandises 1 200 000 ; achats de marchandises 700 000 ; variation des stocks de marchandises (débitrice) 20 000 ; autres charges externes 90 000 ; impôts et taxes 10 000 ; charges de personnel 200 000 ; dotations d'exploitation 60 000 ; reprises d'exploitation 8 000 ; intérêts des emprunts 15 000 ; produits financiers 5 000 ; VNA des immobilisations cédées 40 000 ; produits des cessions 55 000. IS au taux de 20 %.

Calculez RE, RF, RC, RNC, RAI, l'IS et le RN.

<details><summary>Voir le corrigé</summary>

- Produits d'exploitation : $1\,200\,000 + 8\,000 = 1\,208\,000$ ; charges d'exploitation : $700\,000 + 20\,000 + 90\,000 + 10\,000 + 200\,000 + 60\,000 = 1\,080\,000$ ; **RE = 128 000**.
- **RF** $= 5\,000 - 15\,000 = $ **− 10 000** ; **RC = 118 000**.
- **RNC** $= 55\,000 - 40\,000 = $ **15 000** (plus-value de cession).
- **RAI = 133 000** ; IS $= 133\,000 \times 20\,\% = 26\,600$ (supérieur à la cotisation minimale de 3 000) ; **RN = 106 400** DH.

</details>

### Exercice 4 — Acomptes, reliquat et cotisation minimale

Une société de Casablanca a payé 72 000 DH d'IS au titre de N−1. Son chiffre d'affaires de N est de 9 600 000 DH HT et son résultat avant impôt, égal au résultat fiscal, de 410 000 DH. IS 20 % ; cotisation minimale 0,25 %.

1. Calculez les acomptes versés en N et l'impôt dû.
2. Passez les écritures du 31 décembre N et du règlement.
3. Refaites le calcul si le résultat n'est que de 90 000 DH.

<details><summary>Voir le corrigé</summary>

**1)** Acomptes : $72\,000 \times 25\,\% = 18\,000$ DH, quatre fois, soit 72 000 DH. IS : $410\,000 \times 20\,\% = 82\,000$ DH ; cotisation minimale : $9\,600\,000 \times 0{,}25\,\% = 24\,000$ DH. Impôt dû : **82 000 DH**.

**2)**

| Date | Compte débité | Compte crédité | Montant |
|---|---|---|---:|
| 31/12/N | 6701 Impôts sur les bénéfices | 4453 État – impôts sur les résultats | 82 000 |
| 31/12/N | 4453 | 3453 Acomptes sur impôts sur les résultats | 72 000 |
| Au plus tard le 31/03/N+1 | 4453 | 5141 Banques | 10 000 |

**3)** IS : $90\,000 \times 20\,\% = 18\,000$ DH, inférieur à la cotisation minimale : l'entreprise doit **24 000 DH**. Elle a versé 72 000 DH : l'excédent de **48 000 DH** est une créance sur l'État, imputée sur les acomptes suivants.

</details>

### Exercice 5 — Un bilan dont le résultat est inconnu

Après toutes les écritures d'inventaire, impôt compris, une confection d'Aït Melloul présente ces soldes de bilan au 31 décembre N :

| Débiteurs | Solde | Créditeurs | Solde |
|---|---:|---|---:|
| 2230 Fonds commercial | 90 000 | 1111 Capital social | 400 000 |
| 2332 Matériel et outillage | 520 000 | 1140 Réserve légale | 22 000 |
| 2355 Matériel informatique | 48 000 | 1481 Emprunts | 180 000 |
| 3111 Marchandises | 134 000 | 1555 Provisions pour charges à répartir | 30 000 |
| 3421 Clients | 156 000 | 28332 Amortissements du matériel | 208 000 |
| 3424 Clients douteux | 24 000 | 28355 Amortissements de l'informatique | 19 200 |
| 3458 État – autres comptes débiteurs | 900 | 3911 Provisions sur marchandises | 6 500 |
| 3491 Charges constatées d'avance | 7 200 | 3942 Provisions sur clients | 8 000 |
| 5141 Banques | 146 500 | 4411 et 4417 Fournisseurs | 176 400 |
| | | 4453 État – impôts sur les résultats | 11 940 |
| | | 4491 Produits constatés d'avance | 4 800 |
| | | 4501 Provisions pour litiges | 12 000 |

1. Établissez l'actif du bilan (brut, amortissements et provisions, net).
2. Déduisez le résultat net, puis établissez le passif.
3. L'impôt, au taux de 20 %, est-il cohérent avec ce résultat ?

<details><summary>Voir le corrigé</summary>

**1) Actif**

| Poste | Brut | Amort. et provisions | Net |
|---|---:|---:|---:|
| Fonds commercial | 90 000 | | 90 000 |
| Matériel et outillage | 520 000 | 208 000 | 312 000 |
| Matériel informatique | 48 000 | 19 200 | 28 800 |
| Marchandises | 134 000 | 6 500 | 127 500 |
| Clients ($156\,000 + 24\,000$) | 180 000 | 8 000 | 172 000 |
| État | 900 | | 900 |
| Comptes de régularisation – actif | 7 200 | | 7 200 |
| Banques | 146 500 | | 146 500 |
| **Total** | **1 126 600** | **241 700** | **884 900** |

**2)** Total des postes connus du passif : $400\,000 + 22\,000 + 180\,000 + 30\,000 + 176\,400 + 11\,940 + 4\,800 + 12\,000 = 837\,140$ DH. Résultat net : $884\,900 - 837\,140 = \mathbf{47\,760}$ DH.

| Passif | Montant |
|---|---:|
| Capital social et réserve légale | 422 000 |
| Résultat net de l'exercice | 47 760 |
| Emprunts | 180 000 |
| Provisions durables pour risques et charges | 30 000 |
| **Financement permanent** | **679 760** |
| Fournisseurs | 176 400 |
| État | 11 940 |
| Comptes de régularisation – passif | 4 800 |
| Autres provisions pour risques et charges | 12 000 |
| **Passif circulant** | **205 140** |
| **Total** | **884 900** |

**3)** Résultat avant impôt : $47\,760 + 11\,940 = 59\,700$ DH ; $59\,700 \times 20\,\% = 11\,940$ DH. L'impôt est cohérent.

</details>

### Exercice 6 — Remonter un CPC depuis le résultat net

Le CPC d'un négociant de Taza indique : résultat net 68 000 DH ; impôt au taux de 20 % ; résultat non courant − 6 000 DH ; résultat financier − 14 000 DH ; dotations d'exploitation 45 000 DH ; autres charges d'exploitation 780 000 DH ; reprises d'exploitation 12 000 DH. Les achats de marchandises sont de 540 000 DH, les achats revendus de 532 000 DH et le stock initial de 60 000 DH.

Retrouvez le résultat avant impôt, le résultat courant, le résultat d'exploitation, le chiffre d'affaires et le stock final.

<details><summary>Voir le corrigé</summary>

- $RAI = 68\,000 / 0{,}8 = \mathbf{85\,000}$ DH (impôt : 17 000 DH).
- $RC = 85\,000 + 6\,000 = \mathbf{91\,000}$ DH.
- $RE = 91\,000 + 14\,000 = \mathbf{105\,000}$ DH.
- Produits d'exploitation : $105\,000 + 780\,000 + 45\,000 = 930\,000$ DH ; chiffre d'affaires : $930\,000 - 12\,000 = \mathbf{918\,000}$ DH.
- Variation de stock : $532\,000 - 540\,000 = -8\,000$ DH : le stock a augmenté ; stock final : $60\,000 + 8\,000 = \mathbf{68\,000}$ DH.

On remonte le CPC de bas en haut en inversant chaque opération. L'erreur fréquente est de calculer l'impôt sur le résultat net : 20 % s'applique au résultat **avant** impôt.

</details>
`,
    qcm: [
      { q: "La balance après inventaire :", choix: ["N'a pas besoin d'être équilibrée", "Ne contient que les comptes de bilan", "Intègre les écritures d'inventaire et reste équilibrée", "Remplace le CPC"], bonne: 2, explication: "Chaque écriture d'inventaire est équilibrée." },
      { q: "Le taux normal de l'IS en 2026 pour un bénéfice de 2 millions de DH est :", choix: ["10 %", "31 %", "20 %", "35 %"], bonne: 2, explication: "Bénéfice inférieur à 100 millions de DH." },
      { q: "La cotisation minimale est égale à :", choix: ["0,25 % du CA, minimum 3 000 DH", "1 % du résultat", "20 % du CA", "3 000 DH fixes"], bonne: 0, explication: "Elle est due même en cas de perte." },
      { q: "L'écriture de l'IS de l'exercice est :", choix: ["D 4453 / C 6701", "D 3453 / C 6701", "D 6701 / C 5141", "D 6701 / C 4453"], bonne: 3, explication: "Charge d'impôt et dette envers l'État." },
      { q: "Les acomptes d'IS versés en cours d'année sont débités au compte :", choix: ["4453", "3453", "6701", "4457"], bonne: 1, explication: "Acomptes sur impôts sur les résultats." },
      { q: "RE 80 000, RF − 15 000, RNC 5 000 : le RAI est de :", choix: ["90 000", "70 000", "100 000", "60 000"], bonne: 1, explication: "80 000 − 15 000 + 5 000." },
      { q: "Les achats revendus de marchandises sont égaux à :", choix: ["6111 seul", "6111 − 7111", "6114 seul", "6111 + 6114"], bonne: 3, explication: "Achats corrigés de la variation de stock." },
      { q: "Au bilan, la colonne « Brut » d'un camion indique :", choix: ["Sa valeur d'origine", "Sa VNA", "Son prix de revente", "Ses amortissements"], bonne: 0, explication: "Les amortissements sont dans la colonne suivante." },
      { q: "Le résultat net figure au bilan :", choix: ["À l'actif circulant", "Dans les dettes de financement", "Dans les capitaux propres", "En trésorerie"], bonne: 2, explication: "Pour le même montant qu'au CPC." },
      { q: "Les intérêts courus non échus à payer figurent au bilan dans :", choix: ["Les dettes de financement", "Les capitaux propres", "L'actif circulant", "Les comptes de régularisation – passif"], bonne: 3, explication: "Compte 4493." },
      { q: "IS de l'exercice 75 000 DH, acomptes versés 60 000 DH. La charge d'impôt au CPC est de :", choix: ["15 000 DH", "60 000 DH", "75 000 DH", "135 000 DH"], bonne: 2, explication: "La charge est l'impôt de l'exercice ; les acomptes réduisent seulement ce qui reste à payer." },
      { q: "Au 1er janvier N+1, avant les extournes, un compte de la classe 6 a un solde :", choix: ["Nul", "Égal à celui du 31 décembre N", "Créditeur", "Égal au résultat net"], bonne: 0, explication: "Les comptes de gestion sont soldés à la clôture et repartent de zéro." },
    ],
  },
};

export default chapitres;
