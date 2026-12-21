> Trois exercices en 2 heures : choix d'investissement (environ 55 minutes), écarts et politique tarifaire (40 minutes), imputation rationnelle (15 minutes). L'exercice 3 est court et sûr : traitez-le en premier. Les montants sont en MAD.

## Exercice 1 — L'investissement PAFC

**Financement :** autofinancement $960\,000 \times 30\,\% = 288\,000$ ; emprunt α $960\,000 \times 20\,\% = 192\,000$ ; emprunt β $960\,000 \times 50\,\% = 480\,000$.

### 1) Tableau d'amortissement de l'emprunt β

**Recherche du taux.** Pour des annuités constantes de fin de période :

$$480\,000 = 118\,639{,}0645 \times \frac{1 - (1+i)^{-5}}{i} \quad\Rightarrow\quad \frac{1 - (1+i)^{-5}}{i} = 4{,}045885$$

La table financière donne 4,100197 à 7 % et 3,992710 à 8 %. Par interpolation linéaire :

$$i = 7 + \frac{4{,}100197 - 4{,}045885}{4{,}100197 - 3{,}992710} = 7 + 0{,}505 \approx \mathbf{7{,}5\,\%}$$

(à 7,5 %, le facteur vaut exactement 4,045885)

| Année | C.R.D. (début) | Intérêts (7,5 %) | Amortissements | Annuités |
|---|---|---|---|---|
| 2019 | 480 000,00 | 36 000,00 | 82 639,06 | 118 639,06 |
| 2020 | 397 360,94 | 29 802,07 | 88 836,99 | 118 639,06 |
| 2021 | 308 523,94 | 23 139,30 | 95 499,77 | 118 639,06 |
| 2022 | 213 024,17 | 15 976,81 | 102 662,25 | 118 639,06 |
| 2023 | 110 361,92 | 8 277,14 | 110 361,92 | 118 639,06 |

**Contrôle :** la somme des amortissements est égale à 480 000 et chaque amortissement est le précédent multiplié par 1,075.

### 2) Intérêts enregistrés en charges

L'emprunt α est remboursé en une fois à la fin de 2021 : les intérêts sont constants, $192\,000 \times 15\,\% = 28\,800$ par an pendant 3 ans.

| | 2019 | 2020 | 2021 | 2022 | 2023 |
|---|---|---|---|---|---|
| Emprunt α | 28 800,00 | 28 800,00 | 28 800,00 | – | – |
| Emprunt β | 36 000,00 | 29 802,07 | 23 139,30 | 15 976,81 | 8 277,14 |
| **Total** | **64 800,00** | **58 602,07** | **51 939,30** | **15 976,81** | **8 277,14** |

### 3) VAN des recettes nettes de trésorerie

La dotation annuelle est de $\frac{960\,000}{5} = 192\,000$. Le tableau imprimé part du résultat brut après intérêts (la question 2 prépare cette ligne) ; on ajoute ensuite les dotations, qui ne sont pas décaissées.

| | 2019 | 2020 | 2021 | 2022 | 2023 |
|---|---|---|---|---|---|
| Chiffre d'affaires | 1 600 000 | 2 000 000 | 2 400 000 | 2 400 000 | 2 400 000 |
| − Coût de revient | 896 000 | 1 120 000 | 1 344 000 | 1 344 000 | 1 344 000 |
| − Dotations | 192 000 | 192 000 | 192 000 | 192 000 | 192 000 |
| − Intérêts | 64 800 | 58 602,07 | 51 939,30 | 15 976,81 | 8 277,14 |
| **Résultat brut** | 447 200 | 629 397,93 | 812 060,70 | 848 023,19 | 855 722,86 |
| − IS (31 %) | 138 632 | 195 113,36 | 251 738,82 | 262 887,19 | 265 274,09 |
| **Résultat net** | 308 568 | 434 284,57 | 560 321,89 | 585 136,00 | 590 448,77 |
| + Dotations | 192 000 | 192 000 | 192 000 | 192 000 | 192 000 |
| **Recette nette** | **500 568** | **626 284,57** | **752 321,89** | **777 136,00** | **782 448,77** |
| Coefficient $(1{,}15)^{-n}$ | 0,869565 | 0,756144 | 0,657516 | 0,571753 | 0,497177 |
| Recette actualisée | 435 276,52 | 473 561,11 | 494 663,85 | 444 330,03 | 389 015,33 |

Somme des recettes actualisées : 2 236 846,84.

$$VAN = 2\,236\,846{,}84 - 960\,000 = \mathbf{1\,276\,846{,}84 \text{ MAD}}$$

**La VAN est positive : l'investissement est rentable au taux de 15 %.**

**Piège théorique à signaler dans la copie.** En théorie financière, les flux d'un projet se calculent **hors financement**, car le coût des capitaux est déjà dans le taux d'actualisation. Sans les intérêts, les recettes nettes deviennent 545 280, 666 720 puis 788 160 pendant trois ans, leur valeur actuelle est de 2 339 008,48 et la VAN de 1 379 008,48. La décision est la même.

### 4) Indice de profitabilité

$$IP = \frac{\text{Somme des recettes actualisées}}{\text{Capital investi}} = \frac{2\,236\,846{,}84}{960\,000} = \mathbf{2{,}33}$$

Chaque dirham investi rapporte 2,33 dirhams actualisés, soit un gain net de 1,33. **IP > 1 : le projet est à retenir.** Il est relatif, donc utile pour comparer des projets de tailles différentes.

## Exercice 2 — Le parc Tamaris

### 1) Chiffre d'affaires des deux saisons

| | N-2 : prix | N-2 : entrées | N-2 : CA | N-1 : prix | N-1 : entrées | N-1 : CA |
|---|---|---|---|---|---|---|
| Adulte | 330 | 60 000 | 19 800 000 | 320 | 58 800 | 18 816 000 |
| Enfant | 280 | 90 000 | 25 200 000 | 270 | 92 400 | 24 948 000 |
| FDJ17h | – | – | – | 170 | 16 800 | 2 856 000 |
| **Total** | | **150 000** | **45 000 000** | | **168 000** | **46 620 000** |

### 2) Écart total et décomposition

**Écart total :** $46\,620\,000 - 45\,000\,000 = \mathbf{+1\,620\,000}$ (soit + 3,6 %).

Conventions : écart sur prix $= (P_{N-1} - P_{N-2}) \times Q_{N-1}$ ; écart sur quantités $= (Q_{N-1} - Q_{N-2}) \times P_{N-2}$. Le tarif FDJ17h n'existait pas en N-2 : tout son chiffre d'affaires est un effet de quantité, valorisé à 170.

| | Écart sur prix | Écart sur quantités | Écart total |
|---|---|---|---|
| Adulte | − 10 × 58 800 = − 588 000 | − 1 200 × 330 = − 396 000 | − 984 000 |
| Enfant | − 10 × 92 400 = − 924 000 | + 2 400 × 280 = + 672 000 | − 252 000 |
| FDJ17h | – | 16 800 × 170 = + 2 856 000 | + 2 856 000 |
| **Total** | **− 1 512 000** | **+ 3 132 000** | **+ 1 620 000** |

**Interprétation :**
- L'écart sur prix est défavorable : la baisse de 10 MAD coûte 1,512 million.
- L'écart sur quantités est favorable, mais il vient presque entièrement du nouveau tarif.
- Les entrées adultes baissent malgré la baisse du prix : une partie de cette clientèle est sans doute passée au tarif de fin de journée (**cannibalisation**).
- Les entrées enfants augmentent de 2,7 % pour une baisse de prix de 3,6 % : la demande est peu élastique, le chiffre d'affaires enfant recule.

### 3) Intérêt de la nouvelle grille

**Pour la clientèle : oui.** Les prix baissent et le choix s'élargit, avec une formule adaptée aux budgets réduits et aux visites courtes.

**Pour l'activité commerciale : oui.** La fréquentation passe de 150 000 à 168 000 entrées (+ 12 %) et le chiffre d'affaires augmente de 3,6 %. Les heures creuses sont mieux remplies.

**Pour la trésorerie et la rentabilité : l'effet est nul.**

| | N-2 | N-1 |
|---|---|---|
| Chiffre d'affaires | 45 000 000 | 46 620 000 |
| − Coûts variables (90 par entrée) | 13 500 000 | 15 120 000 |
| **Marge sur coûts variables** | **31 500 000** | **31 500 000** |
| − Coûts fixes | 20 880 000 | 20 880 000 |
| **Résultat** | **10 620 000** | **10 620 000** |

Les 1 620 000 de recettes en plus sont absorbés par 1 620 000 de coûts variables ($18\,000 \times 90$). Le résultat ne change pas, et le prix moyen tombe de 300 à 277,5 MAD. Le seuil de rentabilité passe de $\frac{20\,880\,000}{300 - 90} = 99\,429$ entrées à $\frac{20\,880\,000}{277{,}5 - 90} = 111\,360$ entrées.

**Bilan :** l'opération est un succès commercial, neutre pour le résultat. Elle devient rentable si les visiteurs supplémentaires dépensent sur place (restauration, boutiques) ou s'ils reviennent à plein tarif.

### 4) Le « pass » à 400 MAD

**La proposition est intéressante, sous conditions.**

**Raisonnement économique.** L'essentiel des coûts est fixe et le coût d'un visiteur supplémentaire est très faible : tant que le parc n'est pas saturé, toute entrée payée au-dessus du coût variable participe à la couverture des coûts fixes. Le pass est encaissé **en début de saison**, ce qui améliore la trésorerie et sécurise une partie des recettes. La limite : chaque visite du porteur coûte au parc sans rapporter de billet ; un client qui vient très souvent finit par coûter plus qu'il n'a payé.

**Raisonnement mercatique.** Le pass **fidélise** et crée une relation avec le client ; il vise les habitants de la région, sensibles au prix et capables de venir plusieurs fois. Son prix, proche de celui d'une seule entrée adulte, donne une forte impression de bonne affaire. Le porteur vient accompagné et consomme sur place. C'est une discrimination par les prix, cœur du **Yield Management** : adapter l'offre à chaque segment pour remplir une capacité fixe.

**Précautions :** pass nominatif, exclusion des jours de forte affluence, suivi du nombre de visites et du risque de cannibalisation du billet adulte.

## Exercice 3 — L'entreprise ADU

### 1) Charges variables unitaires et charges de structure

Coût total $= v \times Q + F$, avec $v$ et $F$ inchangés entre les périodes.

- Période 1 : $19{,}5 \times 800 = 15\,600 = 800 v + F$
- Période 2 : $17 \times 1\,200 = 20\,400 = 1\,200 v + F$

Par différence : $4\,800 = 400 v$, d'où $\mathbf{v = 12}$ **MAD par unité**.

$F = 15\,600 - 800 \times 12 = \mathbf{6\,000}$ **MAD par période**. Contrôle : $1\,200 \times 12 + 6\,000 = 20\,400$.

### 2) Activité normale

Avec l'imputation rationnelle, les charges fixes sont imputées selon le coefficient $\frac{\text{activité réelle}}{\text{activité normale}}$. Le coût unitaire devient constant :

$$18 = v + \frac{F}{N} = 12 + \frac{6\,000}{N} \quad\Rightarrow\quad N = \frac{6\,000}{6} = \mathbf{1\,000 \text{ unités d'équivalence}}$$

**Interprétation :** en période 1, l'activité (800) est inférieure à la normale : coefficient de 0,8 et **coût de sous-activité** de $6\,000 \times 0{,}2 = 1\,200$ MAD. En période 2 (1 200), le coefficient est de 1,2 : **boni de suractivité** de 1 200 MAD.
