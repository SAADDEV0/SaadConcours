> Le barème et la durée sont proportionnels : 4 points en 20 minutes, 10 points en 1 heure, 6 points en 40 minutes. Respectez l'ordre des opérations du cas AERO.MAROC, comme le N.B l'exige, et numérotez chaque écriture.

# Contrôle de gestion : système d'information, contrôle de gestion et décision

**Réponse en dix lignes.** Le **système d'information** (SI) collecte, traite, stocke et diffuse les données de l'entreprise. Le **contrôle de gestion** les transforme en outils de pilotage : coûts, budgets, écarts, tableaux de bord. Le **processus de décision** (Simon : intelligence, conception, choix, évaluation) s'appuie sur ces outils pour agir.

La relation est donc une **chaîne** : le SI fournit la matière première, le contrôle de gestion lui donne un sens, la décision en fait un usage. C'est aussi une **boucle** : la décision produit des résultats, que le SI enregistre et que le contrôle compare aux objectifs, ce qui déclenche une correction.

Chacun conditionne les autres : un SI peu fiable donne des tableaux de bord faux et de mauvaises décisions ; à l'inverse, les besoins des décideurs orientent la conception du SI. Les progiciels intégrés (ERP) renforcent ce lien en donnant à tous la même donnée en temps réel.

**Exemple :** une hausse des rebuts saisie en atelier (SI) fait apparaître un écart de coût (contrôle de gestion) et conduit à remplacer une machine (décision).

# Gestion comptable et fiscale : cas AERO.MAROC

## 1. Frais de développement et abandon du projet

**Principe.** Les frais de **recherche** (2 500 000) restent en charges. Les frais de **développement** peuvent être immobilisés si le projet est identifiable et a de sérieuses chances de réussite.

**Rappel de l'écriture du 31/12/2014 : activation**

| N° | Comptes | Débit | Crédit |
|---|---|---|---|
| 2210 | Immobilisation en recherche et développement | 3 500 000 | |
| 7142 | Immobilisations incorporelles produites | | 3 500 000 |

L'amortissement court à compter de la clôture 2014, donc une première annuité en 2015 : $3\,500\,000 / 4 = 875\,000$ (débit 6192, crédit 2821).

**Sort de l'immobilisation en 2016.** Le projet est abandonné : l'actif n'a plus aucune valeur. On amortit la valeur nette, $3\,500\,000 - 875\,000 = 2\,625\,000$, à titre **exceptionnel**, puis on sort l'immobilisation.

| N° | Comptes | Débit | Crédit |
|---|---|---|---|
| 6591 | Dotations aux amortissements exceptionnels des immobilisations | 2 625 000 | |
| 2821 | Amortissements de l'immobilisation en recherche et développement | | 2 625 000 |
| 2821 | Amortissements de l'immobilisation en recherche et développement | 3 500 000 | |
| 2210 | Immobilisation en recherche et développement | | 3 500 000 |

*Libellés : amortissement exceptionnel suite à l'abandon du projet ; sortie de l'actif.*

**Piège :** ne passez pas de dotation ordinaire de 875 000 en 2016, puisque l'abandon a lieu **au début** de l'exercice.

## 2. Acquisition du brevet contre redevances

**Valeur d'entrée** = fraction payée + redevances probables, estimées à la date d'acquisition :

| Élément | Calcul | Montant (DH) |
|---|---|---|
| Fraction payée au comptant | | 750 000 |
| Redevance 2016 | 200 000 000 × 6 % | 12 000 000 |
| Redevance 2017 | 220 000 000 × 6 % | 13 200 000 |
| Redevance 2018 | 242 000 000 × 6 % | 14 520 000 |
| **Valeur d'entrée** | | **40 470 000** |

**Écriture d'acquisition (01/01/2016)**

| N° | Comptes | Débit | Crédit |
|---|---|---|---|
| 2220 | Brevets, marques, droits et valeurs similaires | 40 470 000 | |
| 5141 | Banques | | 750 000 |
| 1486 | Fournisseurs d'immobilisation | | 39 720 000 |

**Paiement de la première redevance (31/12/2016).** La redevance versée (12 500 000) dépasse l'estimation (12 000 000). L'excédent de 500 000 est une **charge** : la valeur d'entrée n'est pas modifiée.

| N° | Comptes | Débit | Crédit |
|---|---|---|---|
| 1486 | Fournisseurs d'immobilisation | 12 000 000 | |
| 6137 | Redevances pour brevets, marques, droits et valeurs similaires | 500 000 | |
| 5141 | Banques | | 12 500 000 |

**Amortissement 2016** : $40\,470\,000 \times 1/3 = 13\,490\,000$

| N° | Comptes | Débit | Crédit |
|---|---|---|---|
| 6192 | Dotations d'exploitation aux amortissements des immobilisations incorporelles | 13 490 000 | |
| 2822 | Amortissements des brevets, marques, droits et valeurs similaires | | 13 490 000 |

## 3. Révision du plan d'amortissement de l'équipement

L'amortissement commence à la **mise en service**, début avril 2014, et non à la réception.

- Annuité initiale : $920\,000 / 5 = 184\,000$
- 2014 (9 mois) : $184\,000 \times 9/12 = 138\,000$
- 2015 : $184\,000$
- VNA au 01/01/2016 : $920\,000 - 322\,000 = 598\,000$

La durée totale passe de 5 à 4 ans, soit 48 mois. Il en a été consommé $9 + 12 = 21$ ; il reste **27 mois**.

$$\text{Dotation 2016} = 598\,000 \times \frac{12}{27} = 265\,777{,}78 \approx \mathbf{265\,778}$$

| N° | Comptes | Débit | Crédit |
|---|---|---|---|
| 6193 | Dotations d'exploitation aux amortissements des immobilisations corporelles | 265 778 | |
| 2833 | Amortissements des installations techniques, matériel et outillage | | 265 778 |

**À savoir.** La révision est **prospective** : on répartit la VNA sur la durée restante, sans corriger 2014 et 2015. Les frais de mise en service (34 250) font déjà partie des 920 000 : ne les ajoutez pas une seconde fois.

## 4. Réévaluation de l'outillage

- Amortissements cumulés fin 2015 (5 ans sur 8) : $840\,000 \times 5/8 = 525\,000$
- VNA avant réévaluation : $315\,000$
- Écart de réévaluation : $456\,000 - 315\,000 = \mathbf{141\,000}$

**Rappel de l'écriture du 31/12/2015**

| N° | Comptes | Débit | Crédit |
|---|---|---|---|
| 2332 | Matériel et outillage | 141 000 | |
| 1130 | Écarts de réévaluation | | 141 000 |

**Amortissement 2016** : durée restante $8 - 5 = 3$ ans, donc $456\,000 / 3 = \mathbf{152\,000}$

| N° | Comptes | Débit | Crédit |
|---|---|---|---|
| 6193 | Dotations d'exploitation aux amortissements des immobilisations corporelles | 152 000 | |
| 2833 | Amortissements des installations techniques, matériel et outillage | | 152 000 |

**Point fiscal.** L'écart de réévaluation s'inscrit en capitaux propres, sans passer par le résultat. En réévaluation **libre**, il n'est pas neutre : il entre dans la base imposable, et la réévaluation doit porter sur **l'ensemble** des immobilisations corporelles et financières, ce que l'énoncé respecte.

## 5. Construction de l'entrepôt

**Au 31/12/2015** : les dépenses déjà passées en charges sont transférées à l'actif en cours.

| N° | Comptes | Débit | Crédit |
|---|---|---|---|
| 2392 | Immobilisations corporelles en cours des terrains et constructions | 1 900 000 | |
| 7143 | Immobilisations corporelles produites | | 1 900 000 |

**Fin septembre 2016** : achèvement. Dépenses de 2016 : $3\,400\,000 - 1\,900\,000 = 1\,500\,000$.

| N° | Comptes | Débit | Crédit |
|---|---|---|---|
| 2321 | Bâtiments | 3 400 000 | |
| 2392 | Immobilisations corporelles en cours des terrains et constructions | | 1 900 000 |
| 7143 | Immobilisations corporelles produites | | 1 500 000 |

**Amortissement** (octobre à décembre) : $3\,400\,000 / 20 \times 3/12 = \mathbf{42\,500}$

| N° | Comptes | Débit | Crédit |
|---|---|---|---|
| 6193 | Dotations d'exploitation aux amortissements des immobilisations corporelles | 42 500 | |
| 2832 | Amortissements des constructions | | 42 500 |

## 6. Prestation facturée en francs suisses

- Facture du 12/12/2016 : $2\,500 \times 9{,}5961 = 23\,990{,}25$
- Règlement du 30/12/2016 : $2\,500 \times 9{,}9106 = 24\,776{,}50$
- **Perte de change** : $24\,776{,}50 - 23\,990{,}25 = 786{,}25$

| Date | N° | Comptes | Débit | Crédit |
|---|---|---|---|---|
| 12/12 | 6136 | Rémunérations d'intermédiaires et honoraires | 23 990,25 | |
| | 4411 | Fournisseurs | | 23 990,25 |
| 30/12 | 4411 | Fournisseurs | 23 990,25 | |
| | 6331 | Pertes de change propres à l'exercice | 786,25 | |
| | 5141 | Banques | | 24 776,50 |

**Piège :** la dette est réglée avant la clôture. La perte est donc **réalisée** (6331) ; il n'y a ni écart de conversion ni provision pour risque de change. Aucune TVA n'apparaît, l'entreprise opérant en zone franche.

## 7. Statut fiscal de la filiale

AERO.MAROC est une **société résidente**.

- C'est une **filiale** : une personne morale distincte de sa mère, de droit marocain, avec son siège au Maroc. Une **succursale**, sans personnalité propre, relèverait au contraire d'une société étrangère.
- Le contrôle par un groupe étranger ne change rien à sa résidence : seul compte le siège ou la direction effective.
- Elle est imposable au Maroc à l'**IS**, selon le régime des zones franches d'exportation en vigueur à la date du sujet : exonération totale les 5 premiers exercices, puis **8,75 %** pendant les 20 exercices suivants (art. 6-II-A du CGI 2016). Implantée en 2010, elle est donc passée au taux réduit en 2015.

# Politiques financières : cas SO-TEX

## 1. Rentabilité et risque des deux lignes

### Données communes

**Quantités vendues :** 91 000 ; 100 100 ; 110 110 ; 121 121 ; 121 121 ; 121 121. La production nécessaire, rebuts compris, reste inférieure aux capacités de 123 000 et 127 000 pièces : aucune commande n'est perdue.

**Conventions**

- Rebuts : quantité × taux de défectuosité × 80 DH, à déduire de la marge.
- Charges fixes : montant bimestriel × 6, soit 6 600 000 (Bosch) et 7 020 000 (Schneider).
- Dotations : machine sur 10 ans ; frais d'acquisition (compte 2121) sur 5 ans.
- BFR : 5 % du CA ; sa variation est financée au **début** de l'année concernée et il est récupéré à la fin de la 6ᵉ année.
- Valeur résiduelle : 35 % du prix TTC, moins l'impôt sur la plus-value.

### Ligne Bosch (DH)

Dotations : $150\,000 + 44\,000 = 194\,000$ (150 000 la 6ᵉ année).

| | An 1 | An 2 | An 3 | An 4 | An 5 | An 6 |
|---|---|---|---|---|---|---|
| CA | 17 745 000 | 19 519 500 | 21 471 450 | 23 618 595 | 23 618 595 | 23 618 595 |
| MCV (49 %) | 8 695 050 | 9 564 555 | 10 521 011 | 11 573 112 | 11 573 112 | 11 573 112 |
| − Rebuts | 7 280 | 8 008 | 8 809 | 9 690 | 9 690 | 9 690 |
| − Charges fixes | 6 600 000 | 6 600 000 | 6 600 000 | 6 600 000 | 6 600 000 | 6 600 000 |
| − Dotations | 194 000 | 194 000 | 194 000 | 194 000 | 194 000 | 150 000 |
| **Résultat avant IS** | 1 893 770 | 2 762 547 | 3 718 202 | 4 769 422 | 4 769 422 | 4 813 422 |
| Résultat net (70 %) | 1 325 639 | 1 933 783 | 2 602 741 | 3 338 595 | 3 338 595 | 3 369 395 |
| **CAF** | **1 519 639** | **2 127 783** | **2 796 741** | **3 532 595** | **3 532 595** | **3 519 395** |

Valeur résiduelle : $1\,800\,000 \times 35\,\% = 630\,000$ ; VNA $600\,000$ ; impôt $30\,000 \times 30\,\% = 9\,000$ ; **net 621 000**.

### Ligne Schneider (DH)

Dotations : $185\,000 + 30\,000 = 215\,000$ (185 000 la 6ᵉ année).

| | An 1 | An 2 | An 3 | An 4 | An 5 | An 6 |
|---|---|---|---|---|---|---|
| CA | 17 745 000 | 19 519 500 | 21 471 450 | 23 618 595 | 23 618 595 | 23 618 595 |
| MCV (52 %) | 9 227 400 | 10 150 140 | 11 165 154 | 12 281 669 | 12 281 669 | 12 281 669 |
| − Rebuts | 3 640 | 4 004 | 4 404 | 4 845 | 4 845 | 4 845 |
| − Charges fixes | 7 020 000 | 7 020 000 | 7 020 000 | 7 020 000 | 7 020 000 | 7 020 000 |
| − Dotations | 215 000 | 215 000 | 215 000 | 215 000 | 215 000 | 185 000 |
| **Résultat avant IS** | 1 988 760 | 2 911 136 | 3 925 750 | 5 041 825 | 5 041 825 | 5 071 825 |
| Résultat net (70 %) | 1 392 132 | 2 037 795 | 2 748 025 | 3 529 277 | 3 529 277 | 3 550 277 |
| **CAF** | **1 607 132** | **2 252 795** | **2 963 025** | **3 744 277** | **3 744 277** | **3 735 277** |

Valeur résiduelle : $2\,220\,000 \times 35\,\% = 777\,000$ ; VNA $740\,000$ ; impôt $11\,100$ ; **net 765 900**.

### Flux nets et VAN (DH)

| | Début | An 1 | An 2 | An 3 | An 4 | An 5 | An 6 |
|---|---|---|---|---|---|---|---|
| Variation du BFR (commune) | −887 250 | −88 725 | −97 598 | −107 357 | 0 | 0 | +1 180 930 |
| **Flux Bosch** | −2 607 250 | 1 430 914 | 2 030 185 | 2 689 384 | 3 532 595 | 3 532 595 | 5 321 325 |
| Flux Bosch actualisé | −2 607 250 | 1 300 831 | 1 677 839 | 2 020 574 | 2 412 810 | 2 193 464 | 3 003 749 |
| **Flux Schneider** | −2 887 250 | 1 518 407 | 2 155 198 | 2 855 667 | 3 744 277 | 3 744 277 | 5 682 107 |
| Flux Schneider actualisé | −2 887 250 | 1 380 370 | 1 781 155 | 2 145 505 | 2 557 392 | 2 324 902 | 3 207 401 |

La variation du BFR nécessaire à l'année 2 est versée en fin d'année 1, et ainsi de suite.

### Comparaison

| Critère | Bosch | Schneider |
|---|---|---|
| Mise initiale (investissement + BFR) | 2 607 250 | 2 887 250 |
| **VAN à 10 %** | 10 002 017 | **10 509 475** |
| Indice de profitabilité (sur la mise initiale) | **4,84** | 4,64 |
| TRI | **78,8 %** | 76,0 % |
| Délai de récupération actualisé | 1 an et 9,3 mois | 1 an et 10,2 mois |
| Seuil de rentabilité, année 1 | 71 164 pièces | 71 379 pièces |
| Marge de sécurité, année 1 | 21,8 % | 21,6 % |

Le seuil de rentabilité est le rapport des charges fixes, dotations comprises, au taux de marge après rebuts.

**Choix : la ligne Schneider.** Les deux projets sont très rentables et leur **risque est presque identique**. L'indice et le TRI favorisent légèrement Bosch, parce que sa mise est plus faible, mais les projets s'excluent : on retient alors celui qui crée le plus de valeur en montant. Les 280 000 DH supplémentaires rapportent $10\,509\,475 - 10\,002\,017 = 507\,458$ DH de VAN. S'y ajoutent une réserve de capacité supérieure et deux fois moins de rebuts.

## 2. Valeur d'émission et valeur nominale

La différence est la **prime d'émission** : $1\,875 - 1\,700 = 175$ DH par titre. C'est le droit d'entrée payé par les nouveaux associés pour participer aux réserves et aux plus-values déjà accumulées. Elle protège les **anciens** associés contre la dilution de la valeur de leurs titres.

- Capital : $1\,600 \times 1\,700 = 2\,720\,000$
- Prime : $1\,600 \times 175 = 280\,000$
- Total des apports : $1\,600 \times 1\,875 = 3\,000\,000$

| N° | Comptes | Débit | Crédit |
|---|---|---|---|
| 3461 | Associés – comptes d'apport en société | 3 000 000 | |
| 1111 | Capital social | | 2 720 000 |
| 1121 | Primes d'émission | | 280 000 |

*Libellé : augmentation de capital en numéraire selon PV de l'assemblée.* À la libération : débit 5141 et crédit 3461 pour 3 000 000.

**Remarque :** les 1 600 titres nouveaux dépassent les 1 000 anciens. Si X et Y ne souscrivent pas, ils perdent la majorité, avec 38,5 % des titres.

## 3. Choix de la modalité de financement

**Méthode.** On compare la **valeur actuelle des décaissements nets d'impôt** de chaque modalité, pour le même besoin : $1\,850\,000 + 150\,000 = 2\,000\,000$ DH HT. La TVA, récupérable, est neutre.

**Économie d'impôt sur les dotations.** Dans les modalités 1 à 3, SO-TEX est propriétaire et amortit : $64\,500$ par an pendant 5 ans ($215\,000 \times 30\,\%$), puis $55\,500$ pendant 5 ans. Valeur actuelle : **375 141 DH**.

**Modalité 1 : désinvestissement et capital.** Les fonds de l'entreprise paient l'investissement, plus l'impôt sur la plus-value de cession, $100\,000 \times 30\,\% = 30\,000$ :

$$2\,000\,000 + 30\,000 - 375\,141 = \mathbf{1\,654\,859}$$

**Modalités 2 et 3 : emprunts.** Le taux de la BMCE est exprimé TTC : $9{,}9\,\% / 1{,}10 = 9\,\%$ HT. **Les deux banques proposent donc le même taux.** Le capital est remboursé par 500 000 de l'année 3 à l'année 6. Seule change la durée d'amortissement des frais de dossier ($2\,000\,000 \times 3\,\% = 60\,000$).

| | Début | An 1 | An 2 | An 3 | An 4 | An 5 | An 6 |
|---|---|---|---|---|---|---|---|
| Intérêts HT | | 180 000 | 180 000 | 180 000 | 135 000 | 90 000 | 45 000 |
| Remboursement | | 0 | 0 | 500 000 | 500 000 | 500 000 | 500 000 |
| **Net BMCE** | 60 000 | 117 000 | 117 000 | 626 000 | 594 500 | 563 000 | 531 500 |
| **Net BMCI** | 60 000 | 120 000 | 120 000 | 620 000 | 594 500 | 563 000 | 531 500 |

*Net = intérêts × 70 % + remboursement − 30 % des frais de dossier amortis dans l'année.*

- **BMCE** : $1\,789\,029 - 375\,141 = \mathbf{1\,413\,888}$
- **BMCI** : $1\,789\,728 - 375\,141 = \mathbf{1\,414\,587}$

**Modalité 4 : leasing.** Redevance HT : $506\,000/1{,}10 = 460\,000$, versée en début d'année. Option HT : $70\,000/1{,}10 = 63\,636$. SO-TEX n'amortit pas le bien pendant le contrat ; elle déduit les redevances.

| | Début | An 1 à An 4 (chaque année) | An 5 | An 6 et An 7 (chaque année) |
|---|---|---|---|---|
| Redevance | 460 000 | 460 000 | | |
| Caution | 150 000 | | −150 000 | |
| Option d'achat | | | 63 636 | |
| Économie d'impôt sur redevance | | −138 000 | −138 000 | |
| Économie d'impôt sur dotation de l'option | | | | −9 545 |
| **Décaissement net** | **610 000** | **322 000** | **−224 364** | **−9 545** |

Valeur actuelle : **1 481 098 DH**.

**Classement**

| Rang | Modalité | Décaissements nets actualisés (DH) |
|---|---|---|
| **1** | **Emprunt BMCE** | **1 413 888** |
| 2 | Emprunt BMCI | 1 414 587 |
| 3 | Leasing | 1 481 098 |
| 4 | Cession et augmentation de capital | 1 654 859 |

**Conclusion : l'emprunt BMCE** est la modalité la plus viable. L'avantage sur la BMCI n'est que de 699 DH et vient d'une économie d'impôt plus rapide sur les frais de dossier. L'emprunt conserve aussi le contrôle de X et Y, et la CAF (plus de 1,6 million dès la première année) couvre largement les échéances.

**Pièges**

- Comparer 9,9 % et 9 % sans ramener les taux à la même base : l'un est TTC, l'autre HT.
- Arrêter les économies d'impôt sur dotations à la 6ᵉ année : la machine s'amortit sur 10 ans, et cet oubli avantagerait à tort le leasing.
- Déduire la caution de l'option d'achat : le contrat l'interdit.
