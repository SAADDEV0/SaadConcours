// Comptabilité & Mathématiques financières — 2ème Bac (chapitres 13 à 16 : analyse comptable).
// Règles et comptes : CGNC, cadre de référence et corrigés officiels du national. TVA à régulariser en 3458/4458.
const md = String.raw;

export default {
  "l-analyse-du-bilan": {
    cours: md`
## Introduction

PROMAROC MEUBLES, à Casablanca, demande un crédit. Son bilan affiche des frais préliminaires de 40 000 DH, un terrain à son prix de 2008 et des titres que l'on pourrait vendre en deux jours. Le banquier repose le document : « Votre bilan comptable respecte la loi. Mais il ne me dit pas ce que vaut vraiment l'entreprise, ni si elle peut payer ses dettes à temps. »

L'**analyse comptable** commence ici. On retravaille le bilan pour obtenir un **bilan financier**, puis on en tire le fonds de roulement. En filière Sciences Économiques, l'analyse comptable vaut 7 points sur 20 au national, et le tableau de redressement en est l'exercice vedette.

> Le **bilan financier** est un bilan comptable corrigé : les éléments y sont évalués à leur valeur réelle et classés selon leur **liquidité** (à l'actif) et leur **exigibilité** (au passif).

## I. Du bilan comptable au bilan financier

Le bilan comptable ne convient pas à l'analyse pour trois raisons.

1. Il contient des **actifs sans valeur** : les frais préliminaires ne se revendent pas.
2. Il évalue les biens au **coût historique**, parfois loin de la réalité.
3. Il classe les éléments selon leur **fonction**, et non selon leur échéance réelle.

On procède donc à deux types d'opérations, les **retraitements** :

- le **redressement** corrige une valeur : il modifie un poste d'actif et, en face, les capitaux propres ;
- le **reclassement** déplace un montant d'une masse à une autre, sans changer le total.

## II. Les masses du bilan financier

| Actif | Contenu | Passif | Contenu |
|---|---|---|---|
| Actif immobilisé | Éléments qui restent plus d'un an | Capitaux propres | Ressources des associés, sans échéance |
| Stocks (valeurs d'exploitation) | Marchandises, matières, produits, hors stock outil | Dettes à long et moyen terme (DLMT) | Dettes à plus d'un an |
| Créances (valeurs réalisables) | Créances à un an ou moins | Dettes à court terme (DCT) | Dettes à un an ou moins |
| Trésorerie-actif (valeurs disponibles) | Banque, caisse, titres très liquides | | |

Quatre masses à l'actif, trois au passif : c'est la présentation du programme. La **trésorerie-passif** (découverts, crédits de trésorerie) est toujours une dette à court terme.

## III. Le catalogue des retraitements

| Information donnée | Retraitement | Actif | Passif |
|---|---|---|---|
| Frais préliminaires (valeur nette) | Actif sans valeur, à éliminer | Actif immobilisé − | Capitaux propres − |
| Valeur réelle d'un bien supérieure à la VNA | Plus-value | Actif immobilisé + | Capitaux propres + |
| Valeur réelle inférieure, amortissement insuffisant | Moins-value | Actif immobilisé − | Capitaux propres − |
| Stock outil (stock minimum permanent) | Reclassement | Stocks − ; Actif immobilisé + | – |
| Prêt remboursable dans moins d'un an | Reclassement | Actif immobilisé − ; Créances + | – |
| Créance encaissable dans plus d'un an | Reclassement | Créances − ; Actif immobilisé + | – |
| TVP facilement cessibles | Reclassement, et redressement si la valeur diffère | Créances − ; Trésorerie + | Capitaux propres ± |
| Dividendes à distribuer | Reclassement | – | Capitaux propres − ; DCT + |
| Part d'un emprunt échéant dans l'année | Reclassement | – | DLMT − ; DCT + |
| Dette fournisseur payable dans plus d'un an | Reclassement | – | DCT − ; DLMT + |
| Provision durable sans objet | Reclassement après impôt | – | DLMT − ; Capitaux propres + ; DCT + (impôt) |
| Provision durable justifiée, échéance à moins d'un an | Reclassement | – | DLMT − ; DCT + |

Le **stock outil** mérite un mot : c'est la quantité minimale que l'entreprise garde en permanence pour ne pas s'arrêter. Il est renouvelé sans cesse, donc immobilisé de fait.

## IV. Un cas suivi : PROMAROC MEUBLES au 31/12/2025

Le bilan comptable condensé (valeurs nettes) totalise 2 100 000 DH. Informations complémentaires :

- a. les frais préliminaires nets sont de 40 000 DH ;
- b. un terrain inscrit pour 300 000 DH vaut 380 000 DH ;
- c. le stock outil est évalué à 50 000 DH ;
- d. un prêt immobilisé de 20 000 DH sera remboursé dans quatre mois ;
- e. des TVP de 40 000 DH sont facilement cessibles pour 46 000 DH ;
- f. une créance de 25 000 DH ne sera encaissée que dans 18 mois ;
- g. les dividendes à distribuer s'élèvent à 90 000 DH ;
- h. une partie des emprunts, soit 75 000 DH, est à rembourser en 2026 ;
- i. une provision durable pour risques de 30 000 DH est sans objet ; l'impôt correspondant est de 6 000 DH.

**Tableau de redressement et de reclassement** (en milliers de DH)

| Éléments | Actif immobilisé | Stocks | Créances | Trésorerie-actif | Capitaux propres | DLMT | DCT |
|---|---|---|---|---|---|---|---|
| Valeurs comptables | 1 240 | 410 | 365 | 85 | 1 120 | 480 | 500 |
| a. Frais préliminaires | − 40 | | | | − 40 | | |
| b. Terrain | + 80 | | | | + 80 | | |
| c. Stock outil | + 50 | − 50 | | | | | |
| d. Prêt | − 20 | | + 20 | | | | |
| e. TVP | | | − 40 | + 46 | + 6 | | |
| f. Créance | + 25 | | − 25 | | | | |
| g. Dividendes | | | | | − 90 | | + 90 |
| h. Emprunts | | | | | | − 75 | + 75 |
| i. Provision | | | | | + 24 | − 30 | + 6 |
| **Valeurs financières** | **1 335** | **360** | **320** | **131** | **1 100** | **375** | **671** |

**Contrôle.** Actif : 1 335 + 360 + 320 + 131 = 2 146. Passif : 1 100 + 375 + 671 = 2 146. Les deux totaux sont égaux : aucune erreur d'équilibre.

Le contrôle se fait aussi ligne par ligne : la variation de l'actif doit être égale à celle du passif. Ligne e : − 40 + 46 = + 6 à l'actif, + 6 au passif.

## V. Le bilan financier condensé

On le présente en valeurs et en pourcentages du total. Les pourcentages permettent de comparer deux années ou deux entreprises de tailles différentes.

| Actif | Montant | % | Passif | Montant | % |
|---|---|---|---|---|---|
| Actif immobilisé | 1 335 000 | 62,21 | Capitaux propres | 1 100 000 | 51,26 |
| Stocks | 360 000 | 16,78 | DLMT | 375 000 | 17,47 |
| Créances | 320 000 | 14,91 | DCT | 671 000 | 31,27 |
| Trésorerie-actif | 131 000 | 6,10 | | | |
| **Total** | **2 146 000** | **100** | **Total** | **2 146 000** | **100** |

**Lecture.** Les associés financent un peu plus de la moitié de l'entreprise. Un tiers des ressources environ devra être remboursé dans l'année.

## VI. Le fonds de roulement

### 1. Le fonds de roulement liquidité (FRL)

> Le **fonds de roulement liquidité** est la part des ressources stables qui reste disponible après le financement de l'actif immobilisé.

$$\text{FRL} = (\text{Capitaux propres} + \text{DLMT}) - \text{Actif immobilisé}$$

$$\text{FRL} = (1\,100\,000 + 375\,000) - 1\,335\,000 = 140\,000 \text{ DH}$$

On peut le vérifier par le bas du bilan : stocks + créances + trésorerie − DCT = 360 + 320 + 131 − 671 = 140.

### 2. Le fonds de roulement propre (FRP)

$$\text{FRP} = \text{Capitaux propres} - \text{Actif immobilisé}$$

$$\text{FRP} = 1\,100\,000 - 1\,335\,000 = -235\,000 \text{ DH}$$

### 3. Interpréter

| Résultat | Commentaire attendu |
|---|---|
| FRL positif | L'entreprise dispose d'un fonds de roulement. Ses ressources stables financent la totalité de ses emplois stables, et une partie de l'actif circulant. |
| FRL négatif | L'entreprise ne dispose pas de fonds de roulement. Une partie de l'actif immobilisé est financée par des dettes à court terme : le risque est réel. |
| FRP positif | Les capitaux propres suffisent à financer l'actif immobilisé. |
| FRP négatif | L'entreprise a besoin de dettes à long terme pour financer ses immobilisations. |

Pour PROMAROC : les ressources durables financent la totalité des emplois stables et laissent une marge de 140 000 DH. Mais les capitaux propres seuls ne suffisent pas : l'équilibre repose sur les emprunts à long terme.

## VII. Les erreurs à éviter

- **Oublier la contrepartie.** Tout redressement d'actif touche aussi les capitaux propres.
- **Redresser et reclasser en une fois sans distinguer.** Pour des TVP de 40 000 DH valant 46 000 DH : reclassement de 40 000, redressement de 6 000.
- **Prendre la valeur brute** des frais préliminaires au lieu de la valeur nette.
- **Déduire tout le résultat** : seuls les dividendes quittent les capitaux propres ; la part mise en réserve y reste.
- **Laisser la trésorerie-passif à part** : elle rejoint les DCT.
- **Commenter sans chiffre.** Un commentaire commence par la valeur trouvée.

## VIII. La méthode à l'examen

1. Pour chaque information, demandez-vous : la **valeur** change-t-elle, ou seulement la **place** ?
2. Inscrivez les deux effets sur la même ligne, avec leurs signes, avant de passer à la suivante.
3. Vérifiez l'équilibre de la ligne.
4. Additionnez les colonnes, puis comparez total actif et total passif.
5. Calculez le FRL en écrivant la formule, puis rédigez une phrase complète d'interprétation.

Le national retourne parfois la question : on donne la valeur financière et l'on demande la valeur comptable. Il suffit d'appliquer les retraitements **à l'envers**.

## IX. Trois questions que posent les élèves

**Une plus-value latente n'est-elle pas interdite par la prudence ?** Elle l'est en comptabilité. Le bilan financier est un document d'analyse, établi hors comptabilité : on y cherche la valeur réelle, dans les deux sens.

**Pourquoi l'impôt apparaît-il quand une provision est sans objet ?** Annuler la provision augmente le bénéfice, qui sera imposé. Le reste seulement revient aux capitaux propres.

**Un FRL négatif annonce-t-il la faillite ?** Pas toujours. Un supermarché encaisse ses ventes au comptant et paie ses fournisseurs à terme : il peut vivre avec un FRL négatif. Pour une usine, c'est un signal sérieux.

## Cas guidé — Comment améliorer un fonds de roulement ?

Le national demande parfois de proposer une solution. Partons de la formule : pour augmenter le FRL, il faut augmenter les ressources stables ou diminuer l'actif immobilisé.

| Décision | Effet sur les masses | Effet sur le FRL |
|---|---|---|
| Augmenter le capital en argent | Capitaux propres + ; trésorerie + | Hausse |
| Contracter un emprunt à cinq ans | DLMT + ; trésorerie + | Hausse |
| Mettre le bénéfice en réserve au lieu de le distribuer | Capitaux propres + ; DCT − | Hausse |
| Vendre un terrain inutilisé | Actif immobilisé − ; trésorerie + | Hausse |
| Acheter une machine au comptant | Actif immobilisé + ; trésorerie − | Baisse |
| Encaisser une créance client | Créances − ; trésorerie + | Aucun |

**Exemple.** PROMAROC vend pour 200 000 DH un terrain inscrit à cette même valeur financière. L'actif immobilisé passe à 1 135 000 DH. Le FRL devient 1 475 000 − 1 135 000 = 340 000 DH, contre 140 000 DH auparavant.

La dernière ligne du tableau surprend souvent : relancer ses clients améliore la trésorerie, mais pas le fonds de roulement, car on reste à l'intérieur de l'actif à moins d'un an.
`,
    exercices: md`
### Exercice 1 — Redressement ou reclassement ?

Pour chaque information, indiquez le type de retraitement et son effet sur les masses.

1. Frais préliminaires nets : 24 000 DH.
2. Stock outil : 36 000 DH.
3. Bâtiment inscrit pour 500 000 DH net, valeur réelle 560 000 DH.
4. Dividendes à payer : 70 000 DH.
5. Emprunt : 55 000 DH à rembourser dans six mois.
6. Matériel surévalué de 15 000 DH.

<details><summary>Voir le corrigé</summary>

| N° | Type | Effet |
|---|---|---|
| 1 | Redressement | Actif immobilisé − 24 000 ; capitaux propres − 24 000 |
| 2 | Reclassement | Stocks − 36 000 ; actif immobilisé + 36 000 |
| 3 | Redressement | Actif immobilisé + 60 000 ; capitaux propres + 60 000 |
| 4 | Reclassement | Capitaux propres − 70 000 ; DCT + 70 000 |
| 5 | Reclassement | DLMT − 55 000 ; DCT + 55 000 |
| 6 | Redressement | Actif immobilisé − 15 000 ; capitaux propres − 15 000 |

</details>

### Exercice 2 — Compléter le tableau

Valeurs comptables de la société BRIQUETERIE DU HAOUZ (en DH) : actif immobilisé 640 000 ; stocks 180 000 ; créances 150 000 ; trésorerie-actif 30 000 ; capitaux propres 560 000 ; DLMT 210 000 ; DCT 230 000.

Informations : frais préliminaires nets 18 000 ; plus-value sur bâtiment 45 000 ; stock outil 32 000 ; dividendes 60 000 ; part des emprunts à moins d'un an 25 000.

Établissez le tableau de redressement et de reclassement.

<details><summary>Voir le corrigé</summary>

| Éléments | Actif immobilisé | Stocks | Créances | Trésorerie | Capitaux propres | DLMT | DCT |
|---|---|---|---|---|---|---|---|
| Valeurs comptables | 640 000 | 180 000 | 150 000 | 30 000 | 560 000 | 210 000 | 230 000 |
| Frais préliminaires | − 18 000 | | | | − 18 000 | | |
| Bâtiment | + 45 000 | | | | + 45 000 | | |
| Stock outil | + 32 000 | − 32 000 | | | | | |
| Dividendes | | | | | − 60 000 | | + 60 000 |
| Emprunts | | | | | | − 25 000 | + 25 000 |
| **Valeurs financières** | **699 000** | **148 000** | **150 000** | **30 000** | **527 000** | **185 000** | **315 000** |

Contrôle : 1 027 000 DH de chaque côté.

</details>

### Exercice 3 — Fonds de roulement

À partir de l'exercice 2, calculez et interprétez le FRL et le FRP.

<details><summary>Voir le corrigé</summary>

- FRL = (527 000 + 185 000) − 699 000 = **13 000 DH**. L'entreprise dispose d'un fonds de roulement : ses ressources durables financent la totalité de ses emplois stables. La marge est toutefois très faible.
- FRP = 527 000 − 699 000 = **− 172 000 DH**. Les capitaux propres ne suffisent pas à financer l'actif immobilisé : l'entreprise dépend de ses dettes à long et moyen terme.

</details>

### Exercice 4 — Bilan condensé en pourcentages

Bilan financier de la société CHIMIE DE MOHAMMEDIA (en milliers de DH) : actif immobilisé 900 ; stocks 250 ; créances 270 ; trésorerie-actif 80 ; capitaux propres 750 ; DLMT 300 ; DCT 450.

Présentez le bilan condensé en pourcentages et commentez la structure en deux phrases.

<details><summary>Voir le corrigé</summary>

Total : 1 500.

| Actif | % | Passif | % |
|---|---|---|---|
| Actif immobilisé | 60 | Capitaux propres | 50 |
| Stocks | 16,67 | DLMT | 20 |
| Créances | 18 | DCT | 30 |
| Trésorerie-actif | 5,33 | | |
| Total | 100 | Total | 100 |

Les ressources stables (70 %) couvrent largement l'actif immobilisé (60 %) : il reste 10 % du total, soit 150 000 DH de FRL. En revanche, la trésorerie immédiate (5,33 %) est faible face aux dettes à court terme (30 %).

</details>

### Exercice 5 — Remonter du bilan financier au bilan comptable

Au 31/12/2025, la valeur financière de l'actif immobilisé est de 925 000 DH et celle des capitaux propres de 610 000 DH. Les retraitements effectués étaient : frais préliminaires nets 30 000 ; moins-value sur matériel 12 000 ; stock outil 27 000 ; prêt à moins d'un an 15 000 ; plus-value de 8 000 sur des TVP facilement cessibles ; dividendes 50 000.

Retrouvez les valeurs comptables de l'actif immobilisé et des capitaux propres.

<details><summary>Voir le corrigé</summary>

On inverse chaque signe.

- Actif immobilisé : 925 000 + 30 000 + 12 000 − 27 000 + 15 000 = **955 000 DH**.
- Capitaux propres : 610 000 + 30 000 + 12 000 − 8 000 + 50 000 = **694 000 DH**.

Vérification : 955 000 − 30 000 − 12 000 + 27 000 − 15 000 = 925 000 DH.

</details>

### Exercice 6 — Comparer deux exercices

| En milliers de DH | 2024 | 2025 |
|---|---|---|
| Actif immobilisé | 800 | 860 |
| Capitaux propres | 600 | 690 |
| DLMT | 150 | 250 |

1. Calculez le FRL et le FRP des deux exercices.
2. Commentez l'évolution et donnez-en l'origine.

<details><summary>Voir le corrigé</summary>

| | 2024 | 2025 | Variation |
|---|---|---|---|
| FRL | 600 + 150 − 800 = − 50 | 690 + 250 − 860 = + 80 | + 130 |
| FRP | − 200 | − 170 | + 30 |

En 2024, l'entreprise ne disposait pas de fonds de roulement : 50 000 DH d'immobilisations étaient financés par des dettes à court terme. En 2025, le FRL devient positif. L'amélioration de 130 000 DH vient surtout du nouvel emprunt à long terme (+ 100 000 DH) et de la hausse des capitaux propres (+ 90 000 DH), qui dépassent ensemble l'augmentation de l'actif immobilisé (+ 60 000 DH).

</details>
`,
    resume: md`
## L'essentiel — L'analyse du bilan

- Le **bilan financier** corrige les valeurs et classe par liquidité et exigibilité.
- **Redressement** : la valeur change, les capitaux propres aussi. **Reclassement** : le montant change de masse.
- Actif : actif immobilisé, stocks, créances, trésorerie-actif. Passif : capitaux propres, DLMT, DCT.
- Frais préliminaires (net) : à éliminer de l'actif immobilisé et des capitaux propres.
- Stock outil : des stocks vers l'actif immobilisé.
- Dividendes : des capitaux propres vers les DCT.
- TVP facilement cessibles : des créances vers la trésorerie.
- Provision durable sans objet : capitaux propres pour le net, DCT pour l'impôt.
- La trésorerie-passif est une dette à court terme.
- **FRL** = (capitaux propres + DLMT) − actif immobilisé. **FRP** = capitaux propres − actif immobilisé.
- FRL positif : les ressources durables financent la totalité des emplois stables.
- Contrôle : total actif = total passif, ligne par ligne et au total.
`,
    qcm: [
      { q: "L'élimination des frais préliminaires diminue l'actif immobilisé et :", choix: ["Les DCT", "Les stocks", "Les capitaux propres", "La trésorerie"], bonne: 2, explication: "C'est un actif sans valeur : la perte est supportée par les capitaux propres." },
      { q: "Le stock outil est reclassé :", choix: ["Dans l'actif immobilisé", "Dans la trésorerie-actif", "Dans les créances", "Dans les capitaux propres"], bonne: 0, explication: "Ce stock minimum est présent en permanence dans l'entreprise." },
      { q: "Les dividendes à distribuer sont reclassés dans :", choix: ["Les DLMT", "L'actif immobilisé", "Les capitaux propres", "Les dettes à court terme"], bonne: 3, explication: "Ils seront payés aux associés dans l'année." },
      { q: "Capitaux propres 500, DLMT 200, actif immobilisé 620. Le FRL vaut :", choix: ["−120", "80", "320", "1 320"], bonne: 1, explication: "500 + 200 − 620 = 80." },
      { q: "Avec les mêmes données, le FRP vaut :", choix: ["−120", "80", "120", "−420"], bonne: 0, explication: "500 − 620 = −120." },
      { q: "Des TVP de 30 000 DH facilement cessibles valent 34 000 DH. Le redressement est de :", choix: ["30 000 DH", "34 000 DH", "4 000 DH", "64 000 DH"], bonne: 2, explication: "Reclassement de 30 000 et redressement de 4 000 dans les capitaux propres." },
      { q: "Une dette fournisseur payable dans 20 mois est reclassée :", choix: ["En capitaux propres", "En créances", "Elle reste en DCT", "En DLMT"], bonne: 3, explication: "Son échéance dépasse un an." },
      { q: "Un reclassement :", choix: ["Augmente le total du bilan", "Laisse inchangé le total du bilan", "Modifie toujours les capitaux propres", "Concerne seulement l'actif"], bonne: 1, explication: "Un montant quitte une masse pour une autre." },
      { q: "Provision durable de 20 000 DH sans objet, impôt 4 000 DH. Les capitaux propres varient de :", choix: ["+16 000 DH", "+20 000 DH", "−20 000 DH", "+4 000 DH"], bonne: 0, explication: "L'impôt de 4 000 va en DCT ; le reste revient aux capitaux propres." },
      { q: "Un FRL négatif signifie que :", choix: ["L'entreprise est en perte", "Les stocks sont trop élevés", "Une partie des immobilisations est financée à court terme", "La trésorerie est nulle"], bonne: 2, explication: "Les ressources stables ne couvrent pas la totalité des emplois stables." },
      { q: "Dans le bilan financier, un découvert bancaire figure dans :", choix: ["La trésorerie-actif", "Les DLMT", "Les capitaux propres", "Les dettes à court terme"], bonne: 3, explication: "La trésorerie-passif est considérée comme une dette à court terme." },
      { q: "Valeur financière de l'actif immobilisé 480 000 DH après élimination de 20 000 DH de frais préliminaires et ajout de 35 000 DH de stock outil. Sa valeur comptable était :", choix: ["495 000 DH", "465 000 DH", "535 000 DH", "480 000 DH"], bonne: 1, explication: "On inverse : 480 000 + 20 000 − 35 000 = 465 000." },
    ],
  },

  "les-ratios": {
    cours: md`
## Introduction

Deux entreprises ont chacune 700 000 DH de dettes. La première possède 3 millions de DH d'actif, la seconde 800 000 DH. Le montant est identique, le danger ne l'est pas. Un chiffre isolé ne dit presque rien : il faut le **comparer** à un autre.

C'est exactement ce que fait un **ratio**. Au national, les questions sur les ratios suivent toujours le même enchaînement : rappeler la formule, calculer, interpréter. Le calcul vaut des points, mais l'interprétation en vaut presque autant. Ce chapitre vous donne les six ratios du programme, la phrase attendue pour chacun, et la façon de lire leur évolution.

> Un **ratio** est un rapport significatif entre deux grandeurs. Il se calcule à partir du **bilan financier**, c'est-à-dire après redressements et reclassements.

## I. Les six ratios du programme

Pour alléger les formules, on note CP les capitaux propres, DLMT les dettes à long et moyen terme et DCT les dettes à court terme.

### 1. Le financement permanent (RFP)

$$\text{RFP} = \frac{\text{Capitaux permanents}}{\text{Actif immobilisé}} = \frac{\text{CP} + \text{DLMT}}{\text{Actif immobilisé}}$$

Il répond à la question : les ressources durables couvrent-elles les immobilisations ? S'il est supérieur à 1, le fonds de roulement liquidité est positif.

### 2. L'autonomie financière (RAF)

$$\text{RAF} = \frac{\text{Capitaux propres}}{\text{Dettes}}$$

Les dettes comprennent les DLMT **et** les DCT. Supérieur à 1, il indique que l'entreprise se finance davantage par ses propres moyens que par ses créanciers.

### 3. La solvabilité (RS)

$$\text{RS} = \frac{\text{Actif total}}{\text{Dettes}}$$

Il mesure la capacité de l'entreprise à rembourser **toutes** ses dettes en vendant **tous** ses biens. Il doit dépasser 1.

### 4. Les trois ratios de trésorerie

Ils comparent ce qui peut devenir de l'argent en moins d'un an à ce qui doit être payé en moins d'un an, avec une exigence croissante.

$$\text{Trésorerie générale (RTG)} = \frac{\text{Stocks} + \text{Créances} + \text{Trésorerie-actif}}{\text{DCT}}$$

$$\text{Trésorerie à échéance (RTE)} = \frac{\text{Créances} + \text{Trésorerie-actif}}{\text{DCT}}$$

$$\text{Trésorerie immédiate (RTI)} = \frac{\text{Trésorerie-actif}}{\text{DCT}}$$

Chaque ratio retire l'élément le moins liquide du précédent : d'abord les stocks, puis les créances. On a donc toujours RTG ≥ RTE ≥ RTI.

## II. Un cas suivi : PROMAROC MEUBLES

Bilan financier au 31/12/2025, en DH.

| Actif | Montant | Passif | Montant |
|---|---|---|---|
| Actif immobilisé | 1 335 000 | Capitaux propres | 1 100 000 |
| Stocks | 360 000 | DLMT | 375 000 |
| Créances | 320 000 | DCT | 671 000 |
| Trésorerie-actif | 131 000 | | |
| **Total** | **2 146 000** | **Total** | **2 146 000** |

Dettes totales : 375 000 + 671 000 = 1 046 000 DH.

| Ratio | Calcul | Valeur 2025 | Interprétation |
|---|---|---|---|
| Financement permanent | 1 475 000 / 1 335 000 | **1,10** | Les ressources durables financent la totalité de l'actif immobilisé et 10 % de plus. |
| Autonomie financière | 1 100 000 / 1 046 000 | **1,05** | L'entreprise finance son activité un peu plus par ses capitaux propres que par ses dettes. |
| Solvabilité | 2 146 000 / 1 046 000 | **2,05** | L'entreprise est capable de rembourser la totalité de ses dettes. |
| Trésorerie générale | 811 000 / 671 000 | **1,21** | L'actif circulant et la trésorerie couvrent les dettes à court terme. |
| Trésorerie à échéance | 451 000 / 671 000 | **0,67** | Sans vendre ses stocks, l'entreprise ne peut rembourser que 67 % de ses dettes à court terme. |
| Trésorerie immédiate | 131 000 / 671 000 | **0,20** | La trésorerie disponible permet de rembourser tout de suite 20 % des dettes à court terme. |

**Bilan de la lecture.** La structure est solide : financement permanent supérieur à 1, solvabilité supérieure à 2. Le point faible est à court terme : la société dépend de la vente de ses stocks pour payer ses dettes de l'année.

### Une relation utile

L'actif total est égal aux capitaux propres plus les dettes. Donc :

$$\text{RS} = \frac{\text{CP} + \text{Dettes}}{\text{Dettes}} = \text{RAF} + 1$$

Ici, 1,05 + 1 = 2,05. Cette égalité permet de vérifier un calcul ou de retrouver un ratio manquant.

## III. L'interprétation : statique puis dynamique

Le cadre de référence demande de commenter les ratios dans deux optiques.

### 1. L'optique statique

On regarde la valeur à une date donnée et on la compare à une référence, le plus souvent 1.

| Ratio | Au-dessus de 1 | En dessous de 1 |
|---|---|---|
| RFP | Équilibre financier respecté | Une partie des immobilisations est financée à court terme |
| RAF | Indépendance vis-à-vis des créanciers | Les dettes dépassent les capitaux propres |
| RS | Toutes les dettes sont couvertes | Actif insuffisant : situation grave |
| RTG | Les DCT sont couvertes par l'actif à moins d'un an | Risque de cessation de paiement |

Pour le RTE et le RTI, une valeur inférieure à 1 est courante. Un RTI supérieur à 1 serait même le signe d'un argent qui dort.

### 2. L'optique dynamique

On compare plusieurs exercices. Voici l'évolution de PROMAROC.

| Ratio | 2024 | 2025 |
|---|---|---|
| Financement permanent | 0,96 | 1,10 |
| Autonomie financière | 1,12 | 1,05 |
| Solvabilité | 2,12 | 2,05 |
| Trésorerie générale | 0,92 | 1,21 |
| Trésorerie à échéance | 0,60 | 0,67 |
| Trésorerie immédiate | 0,15 | 0,20 |

**Commentaire modèle.** « Le ratio de financement permanent est passé de 0,96 à 1,10 : l'équilibre financier, absent en 2024, est rétabli en 2025. La trésorerie s'améliore à tous les niveaux. En contrepartie, l'autonomie financière recule légèrement, ce qui laisse penser que l'amélioration vient d'un emprunt à long terme. »

Un bon commentaire comporte trois éléments : le **chiffre**, le **sens** de l'évolution et une **explication** tirée des données.

## IV. Retrouver une masse à partir d'un ratio

Le national retourne souvent la formule. Méthode : écrire la définition, remplacer, isoler.

**Exemple.** On connaît le RFP (1,25), l'actif immobilisé (800 000 DH) et les capitaux propres (620 000 DH).

$$1{,}25 = \frac{620\,000 + \text{DLMT}}{800\,000} \quad \Rightarrow \quad \text{DLMT} = 1\,000\,000 - 620\,000 = 380\,000 \text{ DH}$$

Avec une seule ligne de plus, le FRL est connu : 1 000 000 − 800 000 = 200 000 DH.

## V. Pour aller plus loin : les délais

Ces ratios ne font pas partie des éléments évalués en analyse du bilan, mais ils éclairent la trésorerie et servent dans la vie de l'entreprise.

$$\text{Délai clients} = \frac{\text{Clients et comptes rattachés}}{\text{Chiffre d'affaires TTC}} \times 360$$

$$\text{Délai fournisseurs} = \frac{\text{Fournisseurs et comptes rattachés}}{\text{Achats TTC}} \times 360$$

Une entreprise saine encaisse ses clients avant de payer ses fournisseurs. Au Maroc, la loi 69-21 encadre les délais de paiement : **60 jours** si rien n'est prévu, **120 jours** au maximum en cas d'accord écrit.

## VI. Les erreurs à éviter

- **Calculer sur le bilan comptable.** Les ratios portent sur les valeurs financières.
- **Oublier les DCT dans les dettes** du RAF et du RS.
- **Inclure l'actif immobilisé** dans la trésorerie générale.
- **Ajouter une unité.** Un ratio n'est pas en DH ; il s'exprime en nombre ou en pourcentage.
- **Conclure trop vite.** « Le ratio est bon » n'est pas une interprétation. Dites ce qui finance quoi.
- **Confondre solvabilité et liquidité.** La solvabilité concerne toutes les dettes ; la liquidité, celles de l'année.

## VII. La méthode à l'examen

1. Écrivez la formule en toutes lettres : elle est notée séparément.
2. Remplacez par les montants, puis arrondissez à deux décimales.
3. Rédigez une phrase qui commence par « L'entreprise… » et qui dit ce que le ratio signifie.
4. S'il y a deux années, ajoutez une phrase sur l'évolution.
5. Vérifiez la cohérence : RFP > 1 va toujours avec un FRL positif et un RTG > 1.

## VIII. Trois questions que posent les élèves

**Pourquoi RFP et RTG sont-ils toujours du même côté de 1 ?** Parce qu'ils décrivent le même équilibre, vu par le haut et par le bas du bilan. Si les ressources stables dépassent l'actif immobilisé, l'actif circulant dépasse forcément les dettes à court terme.

**Existe-t-il une valeur idéale ?** Non. Elle dépend du secteur : une grande surface vit avec très peu de créances, une entreprise de travaux publics avec beaucoup. On compare une entreprise à elle-même et à ses concurrentes.

**Un RAF élevé est-il toujours souhaitable ?** Il rassure la banque. Mais une entreprise qui refuse tout emprunt renonce parfois à des investissements rentables.

## Cas guidé — Deux entreprises, un même total, deux lectures

Deux sociétés ont chacune un actif total de 1 300 000 DH et 500 000 DH de capitaux propres. La première, SUPERCENTRE, est une grande surface ; la seconde, FILATURE DE L'EST, est une usine (montants en milliers de DH).

| Masse | SUPERCENTRE | FILATURE DE L'EST |
|---|---|---|
| Actif immobilisé | 800 | 800 |
| Stocks | 300 | 250 |
| Créances | 20 | 230 |
| Trésorerie-actif | 180 | 20 |
| Capitaux propres | 500 | 500 |
| DLMT | 200 | 400 |
| DCT | 600 | 400 |

| Ratio | SUPERCENTRE | FILATURE DE L'EST |
|---|---|---|
| Financement permanent | 0,88 | 1,13 |
| Autonomie financière | 0,63 | 0,63 |
| Trésorerie générale | 0,83 | 1,25 |
| Trésorerie immédiate | 0,30 | 0,05 |

**Commentaire rédigé.** « Les deux sociétés ont la même autonomie financière (0,63) : elles dépendent davantage de leurs créanciers que de leurs associés. Leur équilibre diffère pourtant. La filature finance la totalité de ses immobilisations par des ressources durables, mais sa trésorerie immédiate ne couvre que 5 % de ses dettes à court terme : un retard de paiement d'un client la mettrait en difficulté. Le supermarché n'a pas de fonds de roulement, mais il encaisse ses ventes au comptant et dispose d'une trésorerie bien plus élevée. »

Ce commentaire illustre une règle : on ne juge jamais une entreprise sur un seul ratio, ni sans tenir compte de son métier.
`,
    exercices: md`
### Exercice 1 — Calculer les six ratios

Bilan financier de la société CHIMIE DE MOHAMMEDIA au 31/12/2025 (en milliers de DH) : actif immobilisé 900 ; stocks 250 ; créances 270 ; trésorerie-actif 80 ; capitaux propres 750 ; DLMT 300 ; DCT 450.

Calculez les six ratios du programme et interprétez chacun en une phrase.

<details><summary>Voir le corrigé</summary>

| Ratio | Calcul | Valeur | Interprétation |
|---|---|---|---|
| RFP | 1 050 / 900 | 1,17 | Les ressources durables financent la totalité de l'actif immobilisé. |
| RAF | 750 / 750 | 1 | L'entreprise se finance à parts égales par ses capitaux propres et par ses dettes. |
| RS | 1 500 / 750 | 2 | Elle est capable de rembourser la totalité de ses dettes. |
| RTG | 600 / 450 | 1,33 | L'actif à moins d'un an couvre les dettes à court terme. |
| RTE | 350 / 450 | 0,78 | Sans les stocks, 78 % seulement des dettes à court terme sont couvertes. |
| RTI | 80 / 450 | 0,18 | La trésorerie disponible permet de rembourser 18 % des dettes à court terme. |

</details>

### Exercice 2 — Commenter une évolution

| Ratio | 2023 | 2024 | 2025 |
|---|---|---|---|
| Financement permanent | 1,24 | 1,08 | 0,93 |
| Autonomie financière | 1,30 | 1,10 | 0,85 |
| Trésorerie immédiate | 0,25 | 0,16 | 0,07 |

Rédigez un commentaire de cinq à six lignes.

<details><summary>Voir le corrigé</summary>

La situation financière se dégrade de façon continue. Le ratio de financement permanent passe de 1,24 à 0,93 : depuis 2025, les ressources durables ne financent plus la totalité de l'actif immobilisé, et le fonds de roulement est devenu négatif. L'autonomie financière recule de 1,30 à 0,85 : les dettes dépassent maintenant les capitaux propres. Enfin, la trésorerie immédiate ne couvre plus que 7 % des dettes à court terme. L'entreprise semble avoir financé ses investissements par des dettes à court terme. Elle devrait augmenter son capital ou obtenir un emprunt à long terme.

</details>

### Exercice 3 — Retrouver des masses

La société SOUDURE EXPRESS présente un RFP de 1,3, un actif immobilisé de 600 000 DH, des capitaux propres de 480 000 DH et des DCT de 320 000 DH.

1. Calculez les DLMT.
2. Calculez le RAF et le RS.
3. Calculez le FRL.

<details><summary>Voir le corrigé</summary>

1. Capitaux permanents : 1,3 × 600 000 = 780 000 DH. DLMT = 780 000 − 480 000 = **300 000 DH**.
2. Dettes : 300 000 + 320 000 = 620 000 DH. RAF = 480 000 / 620 000 = **0,77**. Actif total = 480 000 + 620 000 = 1 100 000 DH. RS = 1 100 000 / 620 000 = **1,77**. On retrouve RS = RAF + 1.
3. FRL = 780 000 − 600 000 = **180 000 DH**.

</details>

### Exercice 4 — Reconstituer un bilan entier

On connaît, pour la société VERGERS DU SAÏS : DCT 400 000 DH ; RTI 0,15 ; RTE 0,9 ; RTG 1,4 ; RFP 1,2 ; RS 1,7.

Reconstituez le bilan financier condensé.

<details><summary>Voir le corrigé</summary>

- Trésorerie-actif : 0,15 × 400 000 = 60 000 DH.
- Créances : 0,9 × 400 000 − 60 000 = 300 000 DH.
- Stocks : 1,4 × 400 000 − 360 000 = 200 000 DH.
- FRL par le bas : 560 000 − 400 000 = 160 000 DH. Or FRL = (RFP − 1) × actif immobilisé = 0,2 × actif immobilisé, donc actif immobilisé = 800 000 DH.
- Actif total : 1 360 000 DH. Dettes : 1 360 000 / 1,7 = 800 000 DH, donc DLMT = 400 000 DH.
- Capitaux propres : 1 360 000 − 800 000 = 560 000 DH.

| Actif | Montant | Passif | Montant |
|---|---|---|---|
| Actif immobilisé | 800 000 | Capitaux propres | 560 000 |
| Stocks | 200 000 | DLMT | 400 000 |
| Créances | 300 000 | DCT | 400 000 |
| Trésorerie-actif | 60 000 | | |
| Total | 1 360 000 | Total | 1 360 000 |

Contrôle : RFP = 960 000 / 800 000 = 1,2.

</details>

### Exercice 5 — Prévoir l'effet d'une opération

Une entreprise a un RTG de 1,2 et un RTI de 0,2. Indiquez l'effet de chaque opération sur le RTG, le RTI et le RFP.

1. Encaissement par banque d'une créance de 50 000 DH.
2. Emprunt à cinq ans de 200 000 DH, versé en banque.
3. Achat d'une machine payée comptant par banque.

<details><summary>Voir le corrigé</summary>

| Opération | RTG | RTI | RFP |
|---|---|---|---|
| 1 | Inchangé (une créance devient de la trésorerie) | Augmente | Inchangé |
| 2 | Augmente | Augmente | Augmente |
| 3 | Diminue | Diminue | Diminue (l'actif immobilisé augmente) |

</details>

### Exercice 6 — Délais de paiement

La société BOIS ET DÉCO communique : créances clients 360 000 DH ; chiffre d'affaires TTC 2 880 000 DH ; dettes fournisseurs 420 000 DH ; achats TTC 2 016 000 DH.

1. Calculez les délais clients et fournisseurs.
2. La situation est-elle favorable à la trésorerie ? Respecte-t-elle la loi 69-21 si aucun délai n'est prévu au contrat ?

<details><summary>Voir le corrigé</summary>

1. Délai clients : 360 000 / 2 880 000 × 360 = **45 jours**. Délai fournisseurs : 420 000 / 2 016 000 × 360 = **75 jours**.
2. L'entreprise encaisse 30 jours avant de payer : la situation est favorable à sa trésorerie. Mais, sans accord écrit, le délai légal est de 60 jours : avec 75 jours, elle est **en infraction** et s'expose à une amende.

</details>
`,
    resume: md`
## L'essentiel — Les ratios

- Un **ratio** compare deux grandeurs du **bilan financier**.
- **RFP** = (capitaux propres + DLMT) / actif immobilisé.
- **RAF** = capitaux propres / dettes (DLMT + DCT).
- **RS** = actif total / dettes ; on a toujours RS = RAF + 1.
- **RTG** = (stocks + créances + trésorerie-actif) / DCT.
- **RTE** = (créances + trésorerie-actif) / DCT.
- **RTI** = trésorerie-actif / DCT.
- RFP > 1, RTG > 1 et FRL > 0 vont toujours ensemble.
- **Interprétation statique** : comparer à 1. **Dynamique** : comparer plusieurs années.
- Un commentaire donne le chiffre, le sens de l'évolution et une explication.
- Pour retrouver une masse, on écrit la formule et on isole l'inconnue.
- Loi 69-21 : 60 jours sans accord, 120 jours au maximum.
`,
    qcm: [
      { q: "Le ratio d'autonomie financière est égal à :", choix: ["Actif total / dettes", "Capitaux propres / dettes", "Capitaux propres / actif immobilisé", "Trésorerie / DCT"], bonne: 1, explication: "RAF = capitaux propres / (DLMT + DCT)." },
      { q: "Capitaux propres 400, DLMT 200, actif immobilisé 500. Le RFP vaut :", choix: ["0,8", "0,4", "2,5", "1,2"], bonne: 3, explication: "(400 + 200) / 500 = 1,2." },
      { q: "Le ratio de trésorerie à échéance exclut :", choix: ["Les stocks", "Les créances", "La trésorerie-actif", "Les dettes à court terme"], bonne: 0, explication: "RTE = (créances + trésorerie-actif) / DCT." },
      { q: "RTI = 0,25 signifie que :", choix: ["L'entreprise est insolvable", "25 % de l'actif est liquide", "La trésorerie permet de rembourser 25 % des DCT", "Les dettes ont baissé de 25 %"], bonne: 2, explication: "On compare la trésorerie-actif aux seules dettes à court terme." },
      { q: "Le RAF d'une société est de 0,9. Son ratio de solvabilité est de :", choix: ["0,9", "1,9", "1,1", "0,1"], bonne: 1, explication: "RS = RAF + 1." },
      { q: "Si le RFP est inférieur à 1, alors :", choix: ["Le RTG est supérieur à 1", "L'entreprise est en perte", "Le RTI est nul", "Le FRL est négatif"], bonne: 3, explication: "Les ressources durables ne couvrent pas l'actif immobilisé." },
      { q: "Actif total 1 800, dettes 1 200. Le RS vaut :", choix: ["1,5", "0,67", "0,5", "3"], bonne: 0, explication: "1 800 / 1 200 = 1,5 : toutes les dettes sont couvertes." },
      { q: "Les ratios de structure se calculent à partir :", choix: ["De la balance avant inventaire", "Du CPC", "Du bilan financier", "Du journal"], bonne: 2, explication: "Il faut des valeurs redressées et reclassées." },
      { q: "Quel classement est toujours vrai ?", choix: ["RTI ≥ RTE ≥ RTG", "RTG ≥ RTE ≥ RTI", "RTE ≥ RTG ≥ RTI", "Aucun"], bonne: 1, explication: "On retire successivement les stocks, puis les créances." },
      { q: "Interpréter un ratio dans une optique dynamique, c'est :", choix: ["Suivre son évolution sur plusieurs exercices", "Le comparer à 1", "Le multiplier par 100", "Le calculer sur le bilan comptable"], bonne: 0, explication: "L'optique statique regarde une date, la dynamique une évolution." },
      { q: "DCT 300 000 DH et RTG 1,4. Les stocks, créances et trésorerie valent ensemble :", choix: ["214 286 DH", "300 000 DH", "120 000 DH", "420 000 DH"], bonne: 3, explication: "1,4 × 300 000 = 420 000." },
      { q: "Sans accord écrit entre les parties, le délai de paiement prévu par la loi 69-21 est de :", choix: ["30 jours", "90 jours", "60 jours", "120 jours"], bonne: 2, explication: "60 jours à défaut d'accord ; 120 jours au maximum avec accord." },
    ],
  },

  "l-etat-des-soldes-de-gestion-esg": {
    cours: md`
## Introduction

ZELLIGE & ART, à Fès, termine 2025 avec un bénéfice net de 232 000 DH. Le gérant est satisfait. Son associée demande : « D'où vient ce bénéfice ? De nos ventes, d'une bonne gestion du personnel, ou de la vieille camionnette que nous avons cédée ? » Le CPC donne le résultat ; il n'explique pas sa **formation**.

L'**état des soldes de gestion (ESG)** répond à cette question. Il découpe le résultat en étapes, comme on remonte une rivière vers sa source. Il calcule ensuite ce que l'activité a réellement laissé dans l'entreprise : la capacité d'autofinancement. Le national demande de compléter un extrait, de calculer la CAF et d'en donner la signification.

> L'**état des soldes de gestion** est un état de synthèse qui décrit en cascade la formation du résultat net et celle de l'autofinancement. Il comprend deux tableaux : le **tableau de formation des résultats (TFR)** et le **tableau de calcul de la CAF et de l'autofinancement**.

## I. Le tableau de formation des résultats

Chaque solde part du précédent. Voici les données de ZELLIGE & ART, qui revend des accessoires et fabrique du carrelage.

### 1. La marge brute sur ventes en l'état

$$\text{Marge brute} = \text{Ventes de marchandises en l'état} - \text{Achats revendus de marchandises}$$

$$620\,000 - 455\,000 = 165\,000 \text{ DH}$$

Elle ne concerne que l'activité **commerciale**. « En l'état » signifie sans transformation.

### 2. La production de l'exercice

Elle ne concerne que l'activité **industrielle** ou de services.

$$\text{Production} = \text{Ventes de biens et services produits} + \text{Variation des stocks de produits} + \text{Immobilisations produites}$$

$$1\,840\,000 + 35\,000 + 25\,000 = 1\,900\,000 \text{ DH}$$

### 3. La consommation de l'exercice

$$\text{Consommation} = \text{Achats consommés} + \text{Autres charges externes}$$

$$790\,000 + 185\,000 = 975\,000 \text{ DH}$$

### 4. La valeur ajoutée (VA)

$$\text{VA} = \text{Marge brute} + \text{Production} - \text{Consommation}$$

$$165\,000 + 1\,900\,000 - 975\,000 = 1\,090\,000 \text{ DH}$$

> La **valeur ajoutée** mesure la richesse créée par l'entreprise. Elle sera partagée entre le personnel, l'État, les prêteurs, les associés et l'entreprise elle-même.

### 5. L'excédent brut d'exploitation (EBE)

$$\text{EBE} = \text{VA} + \text{Subventions d'exploitation} - \text{Impôts et taxes} - \text{Charges de personnel}$$

$$1\,090\,000 + 20\,000 - 48\,000 - 612\,000 = 450\,000 \text{ DH}$$

> L'**EBE** est la ressource que l'entreprise tire de son exploitation, avant toute décision sur l'amortissement, le financement et l'impôt. S'il est négatif, on parle d'**insuffisance brute d'exploitation (IBE)**.

L'EBE est le meilleur indicateur de la performance du métier : il ne dépend ni du mode d'amortissement ni du niveau d'endettement.

### 6. Les soldes suivants

| Solde | Calcul | Montant |
|---|---|---|
| Excédent brut d'exploitation | | 450 000 |
| + Autres produits d'exploitation | | 12 000 |
| − Autres charges d'exploitation | | 17 000 |
| + Reprises d'exploitation ; transferts de charges | | 30 000 |
| − Dotations d'exploitation | | 165 000 |
| **= Résultat d'exploitation** | | **310 000** |
| ± Résultat financier | | − 42 000 |
| **= Résultat courant** | 310 000 − 42 000 | **268 000** |
| ± Résultat non courant | | + 22 000 |
| − Impôts sur les résultats | | 58 000 |
| **= Résultat net de l'exercice** | 268 000 + 22 000 − 58 000 | **232 000** |

Le résultat net est le même que celui du CPC : l'ESG change la présentation, pas le montant.

## II. La capacité d'autofinancement (CAF)

> La **CAF** est la ressource interne que l'activité de l'entreprise a générée pendant l'exercice. Elle correspond aux produits encaissables moins les charges décaissables, hors cessions d'immobilisations.

### 1. L'idée

Le résultat net contient des éléments qui ne correspondent à aucun mouvement d'argent. Les dotations ont réduit le résultat sans rien coûter : on les **rajoute**. Les reprises l'ont augmenté sans rien rapporter : on les **retire**. La cession d'immobilisation est une opération d'investissement : on neutralise son effet.

### 2. La méthode additive

Le programme retient uniquement cette méthode : on part du résultat net.

$$\text{CAF} = \text{Résultat net} + \text{Dotations} - \text{Reprises} - \text{Produits de cession} + \text{VNA des biens cédés}$$

**La règle qui fait la différence.** On ne retient que les dotations et les reprises **durables** : celles qui concernent l'actif immobilisé et le financement permanent. On **exclut** celles qui concernent l'actif circulant, le passif circulant et la trésorerie.

| Dotation ou reprise relative à… | Dans la CAF ? |
|---|---|
| Amortissements des immobilisations | Oui |
| Dépréciation d'un terrain, d'un fonds commercial, de titres de participation | Oui |
| Provisions durables pour risques et charges (rubrique 15) | Oui |
| Stocks et clients | **Non** |
| Titres et valeurs de placement | **Non** |
| Autres provisions pour risques et charges (rubrique 45) | **Non** |

### 3. Le calcul pour ZELLIGE & ART

Les dotations d'exploitation (165 000 DH) comprennent 25 000 DH relatifs aux clients et aux stocks. Les reprises d'exploitation comprennent 12 000 DH relatifs aux immobilisations. L'entreprise a cédé une camionnette 60 000 DH, dont la VNA était de 41 000 DH.

| | Élément | Montant |
|---|---|---|
| | Résultat net de l'exercice | 232 000 |
| + | Dotations d'exploitation (165 000 − 25 000) | 140 000 |
| + | Dotations financières sur titres de participation | 8 000 |
| + | Dotations non courantes durables | 5 000 |
| − | Reprises d'exploitation durables | 12 000 |
| − | Reprises financières durables | 4 000 |
| − | Reprises non courantes durables | 3 000 |
| − | Produits des cessions d'immobilisations | 60 000 |
| + | V.N.A. des immobilisations cédées | 41 000 |
| | **Capacité d'autofinancement** | **347 000** |
| − | Distribution de bénéfices | 95 000 |
| | **Autofinancement** | **252 000** |

**Signification.** « L'activité de l'entreprise a généré des ressources internes de 347 000 DH au cours de l'exercice 2025. »

$$\text{Autofinancement} = \text{CAF} - \text{Distribution de bénéfices}$$

L'autofinancement est ce qui reste après la rémunération des associés. Il sert à investir, à rembourser les emprunts ou à renforcer la trésorerie.

Si la CAF était négative, on parlerait d'insuffisance d'autofinancement.

## III. Commenter les soldes

Le cadre de référence précise que les soldes doivent être commentés. On calcule d'abord un taux de variation :

$$\text{Taux de variation} = \frac{\text{Valeur 2025} - \text{Valeur 2024}}{\text{Valeur 2024}} \times 100$$

**Exemple.** La valeur ajoutée était de 980 000 DH en 2024. Taux de variation : (1 090 000 − 980 000) / 980 000 = 11,22 %.

Un bon commentaire relie la cause à l'effet : « La valeur ajoutée a augmenté de 11,22 % en 2025. Cette hausse s'explique par une progression de la production plus rapide que celle de la consommation. »

Quelques lectures utiles :

- la VA augmente mais l'EBE baisse : les charges de personnel ou les impôts et taxes ont augmenté plus vite que la richesse créée ;
- l'EBE augmente mais le résultat d'exploitation baisse : regarder les dotations ;
- le résultat courant est négatif mais le résultat net positif : le bénéfice vient d'une opération exceptionnelle, ce qui n'est pas rassurant.

## IV. Les erreurs à éviter

- **Mélanger commerce et industrie.** Les achats **revendus** servent à la marge brute, les achats **consommés** à la consommation.
- **Oublier le signe de la variation des stocks de produits** : un déstockage se retranche.
- **Prendre toutes les dotations** dans la CAF, sans écarter celles de l'actif circulant.
- **Inverser les signes de la cession** : le produit de cession se retranche, la VNA s'ajoute.
- **Partir du résultat avant impôts.** La CAF part du résultat **net**.
- **Confondre CAF et trésorerie.** La CAF est une ressource potentielle : une partie est encore chez les clients.

## V. La méthode à l'examen

1. Relevez les postes du CPC et rangez-les : commerce, production, consommation, personnel, impôts.
2. Calculez les soldes dans l'ordre et vérifiez chaque signe avant de poursuivre.
3. Pour la CAF, repérez le document « ventilation des dotations et des reprises » : il dit ce qu'il faut exclure.
4. Laissez un tiret dans les cases sans montant, comme dans le modèle officiel.
5. Terminez par la phrase de signification, avec le montant et l'exercice.

## VI. Trois questions que posent les élèves

**Une entreprise purement commerciale a-t-elle une production ?** Non, sauf si elle rend aussi des services. Sa valeur ajoutée est alors égale à la marge brute moins la consommation.

**Pourquoi l'EBE est-il calculé avant les amortissements ?** Pour comparer des entreprises qui n'ont pas les mêmes choix d'amortissement. Deux boulangeries identiques, l'une en linéaire et l'autre en dégressif, ont le même EBE.

**La CAF peut-elle être positive alors que l'entreprise est en perte ?** Oui, si les dotations sont importantes. Une perte de 30 000 DH avec 120 000 DH de dotations durables donne une CAF de 90 000 DH.

## Cas guidé — L'ESG d'une entreprise purement commerciale

SOUK GROS, grossiste alimentaire à Inezgane, ne fabrique rien. Son ESG est plus court. Données de 2025 (en DH) : ventes de marchandises 3 200 000 ; achats revendus 2 720 000 ; autres charges externes 110 000 ; impôts et taxes 15 000 ; charges de personnel 205 000 ; dotations d'exploitation, toutes relatives aux immobilisations, 40 000 ; résultat financier − 18 000 ; impôts sur les résultats 18 400.

| Solde | Calcul | Montant |
|---|---|---|
| Marge brute | 3 200 000 − 2 720 000 | 480 000 |
| Production | Aucune | – |
| Valeur ajoutée | 480 000 − 110 000 | 370 000 |
| EBE | 370 000 − 15 000 − 205 000 | 150 000 |
| Résultat d'exploitation | 150 000 − 40 000 | 110 000 |
| Résultat courant | 110 000 − 18 000 | 92 000 |
| Résultat net | 92 000 − 18 400 | 73 600 |
| CAF | 73 600 + 40 000 | 113 600 |

**Trois lectures possibles.**

- La marge brute représente 480 000 / 3 200 000 = 15 % des ventes : c'est faible, mais normal pour un grossiste qui vend beaucoup avec un petit écart de prix.
- Les charges de personnel absorbent 205 000 / 370 000 = 55,4 % de la valeur ajoutée.
- L'activité a généré 113 600 DH de ressources internes, soit davantage que le bénéfice : les amortissements n'ont rien coûté en argent cette année.
`,
    exercices: md`
### Exercice 1 — De la marge brute à la valeur ajoutée

Extrait du CPC 2025 de la société LUMIÈRE DU SUD (en DH) : ventes de marchandises en l'état 740 000 ; achats revendus de marchandises 518 000 ; ventes de biens et services produits 960 000 ; variation des stocks de produits − 28 000 ; achats consommés de matières et fournitures 371 000 ; autres charges externes 126 000.

Calculez la marge brute, la production, la consommation et la valeur ajoutée.

<details><summary>Voir le corrigé</summary>

- Marge brute : 740 000 − 518 000 = **222 000 DH**.
- Production : 960 000 − 28 000 = **932 000 DH**.
- Consommation : 371 000 + 126 000 = **497 000 DH**.
- Valeur ajoutée : 222 000 + 932 000 − 497 000 = **657 000 DH**.

</details>

### Exercice 2 — De la valeur ajoutée au résultat net

Suite de l'exercice 1 : impôts et taxes 31 000 ; charges de personnel 398 000 ; autres produits d'exploitation 6 000 ; autres charges d'exploitation 9 000 ; reprises d'exploitation 14 000 ; dotations d'exploitation 96 000 ; résultat financier − 27 000 ; résultat non courant 9 000 ; impôts sur les résultats 25 000.

Calculez l'EBE, le résultat d'exploitation, le résultat courant et le résultat net.

<details><summary>Voir le corrigé</summary>

- EBE : 657 000 − 31 000 − 398 000 = **228 000 DH**.
- Résultat d'exploitation : 228 000 + 6 000 − 9 000 + 14 000 − 96 000 = **143 000 DH**.
- Résultat courant : 143 000 − 27 000 = **116 000 DH**.
- Résultat net : 116 000 + 9 000 − 25 000 = **100 000 DH**.

</details>

### Exercice 3 — Calculer la CAF et l'autofinancement

Suite. Ventilation des éléments de LUMIÈRE DU SUD :

- dotations d'exploitation 96 000 DH, dont 16 000 DH relatifs aux stocks et aux créances ;
- dotations financières 5 000 DH, relatives aux TVP ;
- reprises d'exploitation 14 000 DH, dont 4 000 DH relatifs aux immobilisations, le reste aux clients ;
- produits des cessions d'immobilisations 45 000 DH ; V.N.A. des biens cédés 38 000 DH ;
- dividendes distribués 60 000 DH.

Calculez la CAF, donnez sa signification, puis calculez l'autofinancement.

<details><summary>Voir le corrigé</summary>

| | Élément | Montant |
|---|---|---|
| | Résultat net | 100 000 |
| + | Dotations d'exploitation (96 000 − 16 000) | 80 000 |
| + | Dotations financières | – |
| − | Reprises d'exploitation | 4 000 |
| − | Produits des cessions | 45 000 |
| + | V.N.A. des biens cédés | 38 000 |
| | **CAF** | **169 000** |

L'activité de l'entreprise a généré des ressources internes de 169 000 DH au cours de l'exercice 2025.

Autofinancement : 169 000 − 60 000 = **109 000 DH**.

</details>

### Exercice 4 — Compléter un ESG

Retrouvez les montants manquants (en DH).

| Élément | Montant |
|---|---|
| Marge brute sur ventes en l'état | 95 000 |
| Production de l'exercice | 1 010 000 |
| Consommation de l'exercice | ? |
| Valeur ajoutée | ? |
| Subventions d'exploitation | 15 000 |
| Impôts et taxes | 28 000 |
| Charges de personnel | 405 000 |
| Excédent brut d'exploitation | 312 000 |
| Reprises d'exploitation | 12 000 |
| Dotations d'exploitation | ? |
| Résultat d'exploitation | 207 000 |

<details><summary>Voir le corrigé</summary>

- Valeur ajoutée : 312 000 − 15 000 + 28 000 + 405 000 = **730 000 DH**.
- Consommation : 95 000 + 1 010 000 − 730 000 = **375 000 DH**.
- Dotations : 312 000 + 12 000 − 207 000 = **117 000 DH**.

</details>

### Exercice 5 — Commenter une évolution

| En DH | 2024 | 2025 |
|---|---|---|
| Valeur ajoutée | 600 000 | 657 000 |
| Impôts et taxes | 30 000 | 31 000 |
| Charges de personnel | 340 000 | 398 000 |
| EBE | ? | ? |

1. Calculez l'EBE des deux exercices.
2. Calculez les taux de variation de la valeur ajoutée, des charges de personnel et de l'EBE.
3. Commentez.

<details><summary>Voir le corrigé</summary>

1. 2024 : 600 000 − 30 000 − 340 000 = **230 000 DH**. 2025 : **228 000 DH**.
2. VA : + 9,5 %. Personnel : 58 000 / 340 000 = + 17,06 %. EBE : − 2 000 / 230 000 = − 0,87 %.
3. L'entreprise crée 9,5 % de richesse en plus, mais son EBE recule légèrement. Les charges de personnel ont augmenté presque deux fois plus vite que la valeur ajoutée : tout le surplus de richesse a été absorbé par les salaires.

</details>

### Exercice 6 — Trier les dotations et les reprises

Indiquez si l'élément est retenu dans le calcul de la CAF, et avec quel signe.

1. Dotation aux amortissements d'un bâtiment.
2. Dotation aux provisions des clients douteux.
3. Reprise sur provision d'un terrain cédé.
4. Dotation aux provisions des titres de participation.
5. Reprise sur provision des TVP.
6. Dotation pour litige, jugement attendu dans trois ans.
7. Dotation pour amende payable dans quatre mois.
8. V.N.A. d'une machine cédée.

<details><summary>Voir le corrigé</summary>

| N° | Retenu ? | Signe |
|---|---|---|
| 1 | Oui | + |
| 2 | Non, actif circulant | |
| 3 | Oui | − |
| 4 | Oui | + |
| 5 | Non, actif circulant | |
| 6 | Oui, provision durable | + |
| 7 | Non, passif circulant | |
| 8 | Oui | + |

</details>
`,
    resume: md`
## L'essentiel — L'état des soldes de gestion

- L'**ESG** comprend le **TFR** et le tableau de la **CAF et de l'autofinancement**.
- **Marge brute** = ventes de marchandises − achats revendus.
- **Production** = ventes de biens et services + variation des stocks de produits + immobilisations produites.
- **Consommation** = achats consommés + autres charges externes.
- **Valeur ajoutée** = marge brute + production − consommation : la richesse créée.
- **EBE** = VA + subventions d'exploitation − impôts et taxes − charges de personnel.
- **Résultat d'exploitation** = EBE + autres produits − autres charges + reprises − dotations.
- **CAF** (méthode additive) = résultat net + dotations durables − reprises durables − produits de cession + VNA.
- On exclut les dotations et reprises relatives aux stocks, clients, TVP et provisions de la rubrique 45.
- **Autofinancement** = CAF − distribution de bénéfices.
- Signification : l'activité a généré des ressources internes de tel montant pendant l'exercice.
- Commenter, c'est donner le taux de variation et sa cause.
`,
    qcm: [
      { q: "Ventes de marchandises 500 000, achats revendus 380 000. La marge brute est de :", choix: ["880 000", "120 000", "380 000", "500 000"], bonne: 1, explication: "500 000 − 380 000 = 120 000." },
      { q: "La valeur ajoutée est égale à :", choix: ["Production − charges de personnel", "EBE + dotations", "Résultat net + impôts", "Marge brute + production − consommation"], bonne: 3, explication: "Elle mesure la richesse créée par l'entreprise." },
      { q: "Quel élément n'entre PAS dans le calcul de l'EBE ?", choix: ["Les dotations d'exploitation", "Les charges de personnel", "Les impôts et taxes", "Les subventions d'exploitation"], bonne: 0, explication: "Les dotations interviennent après, dans le résultat d'exploitation." },
      { q: "VA 420 000, subventions 0, impôts et taxes 20 000, personnel 250 000. L'EBE est de :", choix: ["690 000", "170 000", "150 000", "400 000"], bonne: 2, explication: "420 000 − 20 000 − 250 000 = 150 000." },
      { q: "La méthode additive de la CAF part :", choix: ["Du chiffre d'affaires", "De l'EBE", "Du résultat avant impôts", "Du résultat net"], bonne: 3, explication: "C'est la seule méthode au programme." },
      { q: "Quelle dotation faut-il exclure du calcul de la CAF ?", choix: ["Celle d'une machine", "Celle des clients douteux", "Celle d'un brevet", "Celle des titres de participation"], bonne: 1, explication: "Elle concerne l'actif circulant." },
      { q: "Résultat net 80 000, dotations durables 50 000, produit de cession 30 000, VNA 20 000. La CAF est de :", choix: ["120 000", "140 000", "80 000", "180 000"], bonne: 0, explication: "80 000 + 50 000 − 30 000 + 20 000 = 120 000." },
      { q: "CAF 200 000, dividendes 70 000. L'autofinancement est de :", choix: ["270 000", "200 000", "130 000", "70 000"], bonne: 2, explication: "200 000 − 70 000 = 130 000." },
      { q: "Un déstockage de produits finis :", choix: ["Augmente la production de l'exercice", "Diminue la production de l'exercice", "N'a aucun effet", "Augmente la consommation"], bonne: 1, explication: "La variation des stocks est négative et se retranche des ventes." },
      { q: "Dans la CAF, le produit de cession d'une immobilisation est :", choix: ["Ajouté", "Ignoré", "Divisé par deux", "Retranché"], bonne: 3, explication: "La cession n'appartient pas à l'activité ; on neutralise le produit et la VNA." },
      { q: "La valeur ajoutée passe de 400 000 à 460 000 DH. Le taux de variation est de :", choix: ["15 %", "13 %", "60 %", "115 %"], bonne: 0, explication: "60 000 / 400 000 = 15 %." },
      { q: "La VA augmente mais l'EBE diminue. L'explication la plus probable est :", choix: ["Une hausse des dotations", "Une hausse de l'impôt sur les sociétés", "Une hausse des charges de personnel", "Une cession d'immobilisation"], bonne: 2, explication: "Entre la VA et l'EBE, on trouve le personnel et les impôts et taxes." },
    ],
  },

  "le-tableau-d-exploitation-differentiel-ted": {
    cours: md`
## Introduction

JUS ATLAS, à Béni Mellal, vend 60 000 bouteilles de jus par an, à 30 DH l'une. Le loyer, les salaires fixes et l'assurance tombent chaque mois, qu'il vende ou non. Les oranges et les bouteilles, elles, ne coûtent que s'il produit. Le gérant pose une question très concrète : « À partir de combien de bouteilles est-ce que je commence à gagner de l'argent ? Et quel jour de l'année ? »

Le CPC ne peut pas répondre, car il classe les charges par nature. Il faut les classer autrement, selon leur **comportement** : c'est l'objet du **tableau d'exploitation différentiel (TED)**. Il conduit au seuil de rentabilité, à la date où il est atteint et à la marge de sécurité.

> Le **tableau d'exploitation différentiel** reclasse les charges et les produits en éléments **variables** et **fixes**, afin de calculer la marge sur coût variable et le résultat courant.

## I. Reclasser les charges et les produits

| Type | Définition | Exemples |
|---|---|---|
| **Variables** (opérationnelles) | Évoluent avec le niveau d'activité | Matières, emballages, commissions sur ventes |
| **Fixes** (de structure) | Restent stables pour une capacité donnée | Loyer, assurances, dotations, salaires administratifs |
| **Mixtes** (semi-variables) | Une part fixe et une part variable | Téléphone, électricité, salaire fixe plus prime |

Les règles du programme sont précises :

- le chiffre d'affaires, les achats **revendus** et les achats **consommés** sont toujours variables ;
- la **variation des stocks de produits** est considérée comme variable ;
- les autres charges et produits sont ventilés selon les indications du sujet.

Une charge mixte se partage. Un téléphone de 24 000 DH, variable à 40 %, donne 9 600 DH de charge variable et 14 400 DH de charge fixe.

## II. Le coût variable et le coût fixe

Les produits autres que le chiffre d'affaires viennent **en déduction** des charges de même nature.

$$\text{Coût variable (CV)} = \text{Charges variables} - \text{Produits variables autres que le CA}$$

$$\text{Coût fixe (CF)} = \text{Charges fixes} - \text{Produits fixes}$$

**Données de JUS ATLAS pour 2025.** Chiffre d'affaires 1 800 000 DH ; charges variables 1 116 000 DH ; stockage de produits de 36 000 DH ; charges fixes 530 000 DH ; produits fixes 26 000 DH.

- CV = 1 116 000 − 36 000 = 1 080 000 DH.
- CF = 530 000 − 26 000 = 504 000 DH.

## III. La présentation du TED

$$\text{Marge sur coût variable (M/CV)} = \text{CA} - \text{CV}$$

$$\text{Résultat courant} = \text{M/CV} - \text{CF}$$

| Élément | Montant | % |
|---|---|---|
| Chiffre d'affaires | 1 800 000 | 100 % |
| − Coût variable | 1 080 000 | 60 % |
| **= Marge sur coût variable** | **720 000** | **40 %** |
| − Coût fixe | 504 000 | |
| **= Résultat courant** | **216 000** | 12 % |

> Le **taux de marge sur coût variable** est la part du chiffre d'affaires qui reste après paiement du coût variable. Il est constant tant que les prix et les coûts unitaires ne changent pas.

$$\text{Taux de M/CV} = \frac{\text{M/CV}}{\text{CA}}$$

**Lecture.** Sur 100 DH de ventes, 60 DH paient les oranges et les bouteilles, 40 DH servent à couvrir les frais fixes, puis à dégager un bénéfice.

La présentation peut être **simplifiée**, comme ici, ou **détaillée**, avec chaque charge sur sa ligne.

## IV. Le seuil de rentabilité

> Le **seuil de rentabilité (SR)** est le chiffre d'affaires pour lequel l'entreprise ne réalise ni bénéfice ni perte. La marge sur coût variable couvre alors exactement le coût fixe.

$$\text{SR} = \frac{\text{Coût fixe}}{\text{Taux de M/CV}} \qquad \text{ou} \qquad \text{SR} = \frac{\text{Coût fixe} \times \text{CA}}{\text{M/CV}}$$

$$\text{SR} = \frac{504\,000}{0{,}40} = 1\,260\,000 \text{ DH}$$

**Quelle formule choisir ?** Si le taux tombe juste, la première suffit. S'il comporte plusieurs décimales, le cadre de référence impose la **seconde**, pour éviter une erreur d'arrondi.

En quantités : 1 260 000 / 30 = 42 000 bouteilles. On retrouve ce nombre par la marge unitaire : 30 − 18 = 12 DH par bouteille, et 504 000 / 12 = 42 000.

**Vérification.** Pour 1 260 000 DH de ventes, la marge est de 504 000 DH, le coût fixe de 504 000 DH, le résultat est nul.

## V. La date du seuil de rentabilité

La date à laquelle le seuil est atteint s'appelle aussi le **point mort**. On suppose le chiffre d'affaires réparti régulièrement sur 12 mois.

$$\text{Point mort (en mois)} = \frac{\text{SR} \times 12}{\text{CA}} = \frac{1\,260\,000 \times 12}{1\,800\,000} = 8{,}4 \text{ mois}$$

On convertit la partie décimale en jours, avec des mois de 30 jours : 0,4 × 30 = 12 jours. Le seuil est atteint au bout de 8 mois et 12 jours, soit le **12 septembre 2025**.

**Interprétation.** « À partir du 12 septembre 2025, l'entreprise commence à réaliser des bénéfices. » Avant cette date, elle ne fait que couvrir ses frais fixes.

Un point mort précoce est une bonne nouvelle : l'entreprise a devant elle une longue période bénéficiaire. Tardif, il la rend fragile.

## VI. La marge et l'indice de sécurité

$$\text{Marge de sécurité} = \text{CA} - \text{SR}$$

$$\text{Indice de sécurité} = \frac{\text{Marge de sécurité}}{\text{CA}} \times 100$$

- Marge de sécurité : 1 800 000 − 1 260 000 = 540 000 DH.
- Indice de sécurité : 540 000 / 1 800 000 × 100 = 30 %.

**Interprétation.** « L'entreprise peut baisser son chiffre d'affaires de 540 000 DH, soit 30 %, sans subir de pertes. » Cette phrase est celle du corrigé officiel : apprenez-la.

## VII. Utiliser le TED pour décider

Le gérant hésite à louer une seconde camionnette, ce qui ajoute 60 000 DH de coût fixe.

- Nouveau coût fixe : 564 000 DH.
- Nouveau SR : 564 000 / 0,40 = 1 410 000 DH.
- La camionnette est rentable si elle apporte au moins 60 000 / 0,40 = 150 000 DH de ventes supplémentaires.

Trois leviers font baisser le seuil : réduire le coût fixe, réduire le coût variable unitaire ou augmenter le prix de vente.

### Pour approfondir : le levier opérationnel

$$\text{Levier} = \frac{\text{M/CV}}{\text{Résultat courant}} = \frac{720\,000}{216\,000} = 3{,}33$$

Si les ventes augmentent de 10 %, le résultat augmente d'environ 33 %. L'effet joue aussi à la baisse : plus le seuil est proche, plus le levier est fort, et plus le risque est grand.

## VIII. Les erreurs à éviter

- **Ajouter les produits fixes aux charges fixes.** Ils se retranchent.
- **Oublier le signe de la variation des stocks.** Un déstockage augmente le coût variable.
- **Diviser le coût fixe par le taux de coût variable.** On divise par le taux de **marge**.
- **Arrondir le taux** à 33 % quand il vaut 33,0769 % : l'écart sur le SR se compte en milliers de DH.
- **Lire 8,4 mois comme 8 mois et 4 jours.** Il faut multiplier la décimale par 30.
- **Oublier l'année** dans la date.
- **Exprimer l'indice de sécurité en DH** : c'est un pourcentage.

## IX. La méthode à l'examen

1. Calculez CV et CF au brouillon en traitant d'abord les produits.
2. Remplissez le tableau de haut en bas ; si le résultat courant est donné, remontez de bas en haut.
3. Regardez le taux de marge : deux décimales exactes ou non ? Choisissez la formule.
4. Calculez la date et rédigez une phrase.
5. Interprétez chaque résultat : le SR, la date, l'indice de sécurité. Chaque interprétation rapporte des points.

## X. Trois questions que posent les élèves

**Pourquoi s'arrête-t-on au résultat courant ?** Parce que le TED étudie l'activité habituelle. Les éléments non courants, comme une cession d'immobilisation, ne dépendent pas des ventes.

**Les salaires sont-ils fixes ou variables ?** Cela dépend. Un salaire mensuel est fixe ; une commission sur ventes ou une heure payée à la pièce est variable. Le sujet donne la répartition.

**Les coûts fixes sont-ils vraiment fixes ?** Ils le sont pour une capacité donnée. Si l'entreprise doit ouvrir un second atelier, ils changent de palier, et il faut refaire le calcul.

## Cas guidé — Remonter le TED et tenir compte des saisons

La société GLACES DE SAÏDIA communique pour 2025 : chiffre d'affaires 640 000 DH ; taux de marge sur coût variable 45 % ; résultat courant 96 000 DH ; produits fixes 7 500 DH.

**Remonter le tableau.** Le résultat est connu : on part du bas.

- M/CV : 640 000 × 45 % = 288 000 DH ; coût variable : 352 000 DH.
- Coût fixe : 288 000 − 96 000 = 192 000 DH.
- Charges fixes : 192 000 + 7 500 = 199 500 DH, puisque les produits fixes avaient été retranchés.
- SR : 192 000 / 0,45 = 426 667 DH, arrondi au dirham.

**La date avec des ventes régulières.** 426 667 × 12 / 640 000 = 8 mois. Le seuil est couvert fin août : l'entreprise réalise des bénéfices à partir du 1er septembre 2025.

**La date avec des ventes saisonnières.** Une glace se vend surtout en été. Supposons les ventes trimestrielles suivantes.

| Trimestre | Ventes | Cumul |
|---|---|---|
| 1er | 90 000 | 90 000 |
| 2e | 130 000 | 220 000 |
| 3e | 250 000 | 470 000 |
| 4e | 170 000 | 640 000 |

Le seuil tombe pendant le troisième trimestre. Il manque 426 667 − 220 000 = 206 667 DH à la fin de juin. À raison de 250 000 DH pour 90 jours, il faut environ 74 jours, soit 2 mois et 14 jours : le 14 septembre 2025.

Le sujet précise toujours si les ventes sont régulières. Cette phrase n'est pas décorative : elle vous autorise à utiliser la formule SR × 12 / CA.
`,
    exercices: md`
### Exercice 1 — Classer les charges

Une fabrique de chaussures de Marrakech supporte les charges suivantes. Classez-les en variables, fixes ou mixtes.

1. Cuir et semelles. 2. Loyer de l'atelier. 3. Commissions des vendeurs. 4. Assurance incendie. 5. Abonnement et consommation d'électricité. 6. Dotation aux amortissements des machines. 7. Boîtes d'emballage. 8. Salaire du comptable.

<details><summary>Voir le corrigé</summary>

- **Variables** : 1, 3, 7.
- **Fixes** : 2, 4, 6, 8.
- **Mixte** : 5 (abonnement fixe, consommation variable).

</details>

### Exercice 2 — Établir un TED simplifié

Données 2025 de la société SAVONS DE TAZA : chiffre d'affaires 950 000 DH ; charges variables 627 000 DH ; produits variables autres que le chiffre d'affaires 19 000 DH ; charges fixes 268 000 DH ; produits fixes 7 000 DH.

Présentez le tableau d'exploitation différentiel simplifié.

<details><summary>Voir le corrigé</summary>

- Coût variable : 627 000 − 19 000 = 608 000 DH.
- Coût fixe : 268 000 − 7 000 = 261 000 DH.

| Élément | Montant | % |
|---|---|---|
| Chiffre d'affaires | 950 000 | 100 % |
| Coût variable | 608 000 | 64 % |
| Marge sur coût variable | 342 000 | 36 % |
| Coût fixe | 261 000 | |
| Résultat courant | **81 000** | 8,53 % |

</details>

### Exercice 3 — Seuil, date et sécurité

À partir de l'exercice 2, le chiffre d'affaires étant réparti régulièrement sur 12 mois :

1. calculez et interprétez le seuil de rentabilité ;
2. déterminez sa date de réalisation ;
3. calculez et interprétez la marge et l'indice de sécurité.

<details><summary>Voir le corrigé</summary>

1. SR = 261 000 / 0,36 = **725 000 DH**. C'est le chiffre d'affaires pour lequel l'entreprise ne réalise ni bénéfice ni perte.
2. 725 000 × 12 / 950 000 = 9,16 mois, soit 9 mois et 5 jours : le **5 octobre 2025**. À partir de cette date, l'entreprise commence à réaliser des bénéfices.
3. Marge de sécurité : 950 000 − 725 000 = **225 000 DH**. Indice : 225 000 / 950 000 × 100 = **23,68 %**. L'entreprise peut baisser son chiffre d'affaires de 23,68 % sans subir de pertes.

</details>

### Exercice 4 — Quand le taux ne tombe pas juste

La société EMBALLAGES DU LOUKKOS réalise un chiffre d'affaires de 1 300 000 DH, un coût variable de 870 000 DH et un coût fixe de 258 000 DH.

1. Calculez la M/CV, son taux et le résultat courant.
2. Quelle formule du SR faut-il utiliser ? Calculez-le.
3. Déterminez la date de réalisation en 2025 et l'indice de sécurité.

<details><summary>Voir le corrigé</summary>

1. M/CV = 430 000 DH. Taux = 430 000 / 1 300 000 = 33,0769… %. Résultat courant = 430 000 − 258 000 = **172 000 DH**.
2. Le taux comporte plusieurs décimales : on utilise SR = CF × CA / M/CV = 258 000 × 1 300 000 / 430 000 = **780 000 DH**.
3. 780 000 × 12 / 1 300 000 = 7,2 mois, soit 7 mois et 6 jours : le **6 août 2025**. Indice de sécurité : 520 000 / 1 300 000 × 100 = **40 %**.

</details>

### Exercice 5 — Retrouver les données

On sait que le seuil de rentabilité d'une entreprise est de 640 000 DH, son indice de sécurité de 20 % et son taux de marge sur coût variable de 35 %.

Retrouvez le chiffre d'affaires, le coût fixe, la marge sur coût variable et le résultat courant.

<details><summary>Voir le corrigé</summary>

- Le SR représente 100 − 20 = 80 % du chiffre d'affaires : CA = 640 000 / 0,80 = **800 000 DH**.
- Coût fixe = SR × taux = 640 000 × 0,35 = **224 000 DH**.
- M/CV = 800 000 × 0,35 = **280 000 DH**.
- Résultat courant = 280 000 − 224 000 = **56 000 DH**.

Vérification : la marge de sécurité (160 000 DH) multipliée par 35 % donne aussi 56 000 DH.

</details>

### Exercice 6 — Choisir entre deux solutions

Un atelier vend 15 000 lampes par an à 120 DH. Coût variable unitaire 75 DH, coût fixe annuel 540 000 DH. Une machine plus moderne abaisserait le coût variable unitaire à 66 DH, mais porterait le coût fixe à 648 000 DH.

1. Calculez le seuil en quantités et le résultat dans les deux cas.
2. Que conseillez-vous si les ventes restent à 15 000 lampes ? Et si elles risquent de tomber à 11 000 ?

<details><summary>Voir le corrigé</summary>

1. Comparaison :

| | Situation actuelle | Avec la machine |
|---|---|---|
| Marge unitaire | 45 DH | 54 DH |
| Seuil en quantités | 540 000 / 45 = 12 000 | 648 000 / 54 = 12 000 |
| M/CV pour 15 000 lampes | 675 000 | 810 000 |
| Résultat courant | **135 000** | **162 000** |

2. À 15 000 lampes, la machine est préférable : + 27 000 DH de résultat pour le même seuil. À 11 000 lampes, les deux solutions sont en perte : 11 000 × 45 − 540 000 = − 45 000 DH contre 11 000 × 54 − 648 000 = − 54 000 DH. Au-dessus du seuil, la machine amplifie le gain ; en dessous, elle amplifie la perte.

</details>

### Exercice 7 — Du CPC au TED

Extrait du CPC 2025 de la société TISSUS D'OUARZAZATE (en DH) :

| Élément | Montant | Partie variable |
|---|---|---|
| Chiffre d'affaires | 2 400 000 | 100 % |
| Variation des stocks de produits | − 24 000 | 100 % |
| Reprises d'exploitation | 18 000 | 0 % |
| Achats consommés de matières | 1 080 000 | 100 % |
| Autres charges externes | 260 000 | 40 % |
| Charges de personnel | 540 000 | 25 % |
| Impôts et taxes | 36 000 | 0 % |
| Dotations d'exploitation | 150 000 | 0 % |
| Charges financières | 45 000 | 0 % |

1. Calculez le coût variable et le coût fixe.
2. Présentez le TED et calculez le seuil de rentabilité.

<details><summary>Voir le corrigé</summary>

1. Coût variable : 1 080 000 + 104 000 + 135 000 + 24 000 (déstockage) = **1 343 000 DH**.

Coût fixe : 156 000 + 405 000 + 36 000 + 150 000 + 45 000 − 18 000 = **774 000 DH**.

2. Tableau :

| Élément | Montant | % |
|---|---|---|
| Chiffre d'affaires | 2 400 000 | 100 % |
| Coût variable | 1 343 000 | 55,96 % |
| Marge sur coût variable | 1 057 000 | 44,04 % |
| Coût fixe | 774 000 | |
| Résultat courant | **283 000** | 11,79 % |

SR = 774 000 × 2 400 000 / 1 057 000 = **1 757 427 DH** (arrondi au dirham).

</details>
`,
    resume: md`
## L'essentiel — Le tableau d'exploitation différentiel

- Charges **variables** : évoluent avec l'activité. **Fixes** : stables pour une capacité donnée. **Mixtes** : à partager.
- CA, achats revendus, achats consommés et variation des stocks de produits sont **variables**.
- **Coût variable** = charges variables − produits variables autres que le CA.
- **Coût fixe** = charges fixes − produits fixes.
- **M/CV** = CA − CV ; **taux de M/CV** = M/CV / CA ; **résultat courant** = M/CV − CF.
- **SR** = CF / taux de M/CV, ou CF × CA / M/CV si le taux n'est pas exact.
- Le SR est le chiffre d'affaires sans bénéfice ni perte.
- **Point mort** = SR × 12 / CA ; la décimale se multiplie par 30 pour obtenir des jours.
- **Marge de sécurité** = CA − SR ; **indice de sécurité** = marge de sécurité / CA × 100.
- L'indice donne la baisse du CA que l'entreprise peut supporter sans subir de pertes.
- Pour baisser le seuil : réduire le coût fixe, réduire le coût variable ou augmenter le prix.
`,
    qcm: [
      { q: "Quelle charge est fixe ?", choix: ["Les matières premières", "Les emballages", "Le loyer de l'usine", "Les commissions sur ventes"], bonne: 2, explication: "Le loyer ne dépend pas des quantités produites." },
      { q: "CA 600 000, coût variable 390 000. Le taux de marge sur coût variable est de :", choix: ["35 %", "65 %", "210 %", "39 %"], bonne: 0, explication: "M/CV = 210 000 ; 210 000 / 600 000 = 35 %." },
      { q: "Coût fixe 140 000, taux de M/CV 35 %. Le seuil de rentabilité est de :", choix: ["49 000 DH", "215 385 DH", "189 000 DH", "400 000 DH"], bonne: 3, explication: "140 000 / 0,35 = 400 000." },
      { q: "Charges fixes 200 000, produits fixes 15 000. Le coût fixe est de :", choix: ["215 000 DH", "185 000 DH", "200 000 DH", "15 000 DH"], bonne: 1, explication: "Les produits fixes se retranchent des charges fixes." },
      { q: "Le point mort est de 7,5 mois. La date est :", choix: ["Le 5 juillet", "Le 7 mai", "Le 15 août", "Le 31 juillet"], bonne: 2, explication: "7 mois complets (fin juillet) + 0,5 × 30 = 15 jours : 15 août." },
      { q: "CA 1 000 000, SR 720 000. L'indice de sécurité est de :", choix: ["28 %", "72 %", "280 000 DH", "138 %"], bonne: 0, explication: "(1 000 000 − 720 000) / 1 000 000 = 28 %." },
      { q: "Un indice de sécurité de 28 % signifie que l'entreprise peut :", choix: ["Augmenter ses prix de 28 %", "Réduire ses charges de 28 %", "Emprunter 28 % de plus", "Baisser son CA de 28 % sans subir de pertes"], bonne: 3, explication: "C'est la formulation du corrigé officiel." },
      { q: "Le taux de M/CV vaut 27,2727… %. Pour calculer le SR, il faut :", choix: ["Arrondir à 27 %", "Utiliser CF × CA / M/CV", "Utiliser le taux de coût variable", "Renoncer au calcul"], bonne: 1, explication: "Le cadre de référence impose cette formule quand le taux n'est pas exact." },
      { q: "Au seuil de rentabilité :", choix: ["La M/CV est égale au coût fixe", "Le coût variable est nul", "Le CA est nul", "Le résultat est maximal"], bonne: 0, explication: "Le résultat est nul : la marge couvre juste le coût fixe." },
      { q: "Un déstockage de produits finis de 10 000 DH, dans le TED :", choix: ["Diminue le coût fixe", "Est ignoré", "Augmente le coût variable", "Augmente le chiffre d'affaires"], bonne: 2, explication: "La variation négative s'ajoute aux charges variables." },
      { q: "Prix 50 DH, coût variable unitaire 30 DH, coût fixe 80 000 DH. Le seuil en quantités est :", choix: ["1 600 unités", "2 667 unités", "1 000 unités", "4 000 unités"], bonne: 3, explication: "Marge unitaire 20 DH ; 80 000 / 20 = 4 000." },
      { q: "Le TED s'arrête au résultat :", choix: ["Net", "Courant", "Non courant", "Fiscal"], bonne: 1, explication: "Il étudie l'activité habituelle, hors éléments non courants." },
    ],
  },
};
