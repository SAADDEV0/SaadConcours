// Analyse des Données avec le Logiciel R (S5, filière Économétrie appliquée) — compléments par chapitre : description SEO, résumé, exercices 2 et 3, QCM.

const chapitres = {
  "1": {
    "titre": "Prise en main de R et RStudio",
    "description": "Débuter avec R et RStudio : script et console, objets et affectation, vecteurs et indexation, types de données, fonctions, aide et packages, exemples marocains.",
    "resume": "## L'essentiel — Prise en main de R et RStudio\n\n- On installe **R** (le moteur, gratuit sur le CRAN) puis **RStudio** (l'éditeur) ; RStudio a 4 panneaux : script, console, environnement, fichiers-graphiques-aide.\n- On écrit dans un **script** `.R` et on exécute avec **Ctrl + Entrée** ; `#` introduit un commentaire.\n- Affectation : `x <- valeur` ; R distingue majuscules et minuscules ; pas d'espace ni d'accent dans un nom.\n- Vecteur : `c(...)`, valeurs de même type ; opérations **élément par élément** (vectorisation).\n- Fonctions utiles : `length`, `sum`, `mean`, `cumsum`, `diff`, `round(x, 2)`, `which`, `which.max`, `seq`, `rep`.\n- Indexation à partir de **1** : `x[2]`, `x[2:4]`, `x[-6]` (sans le 6ᵉ), `x[x > 140]` (filtre logique).\n- Types : numérique (point décimal), caractère (guillemets), logique (`TRUE` = 1), facteur (qualitatif à modalités) ; `class(x)` donne le type.\n- `sum(x > a)` compte, `mean(x > a)` donne une proportion.\n- `na.rm = TRUE` pour calculer en présence de valeurs manquantes `NA`.\n- Package : `install.packages(\"nom\")` une fois, `library(nom)` à chaque session ; aide : `?fonction`.\n- Fonction personnelle : `f <- function(a, b = 2) { ... }` ; le dernier calcul est renvoyé.",
    "exercices": "### Exercice 2 — Le prix des tomates au marché de Meknès\n\nUn étudiant relève le prix du kilo de tomates (en DH) pendant 7 jours : 6 ; 5,5 ; 7 ; 8 ; 7,5 ; 6,5 ; 9.\n\n1. Écrivez la commande qui crée le vecteur `prix`.\n2. Que renvoient `sum(prix)`, `mean(prix)` (arrondie à 2 décimales) et `range(prix)` ?\n3. Que renvoie `which(prix > 7)` ? Et `prix[prix > 7]` ?\n4. Le prix augmente de 10 % chaque jour par rapport au relevé. Écrivez la commande et donnez le résultat.\n5. Que renvoie `mean(prix > 7)` ? Interprétez.\n\n<details><summary>Voir le corrigé</summary>\n\n1. `prix <- c(6, 5.5, 7, 8, 7.5, 6.5, 9)` (point décimal, pas de virgule).\n2. `sum(prix)` = **49.5** ; `round(mean(prix), 2)` = **7.07** (49,5 / 7) ; `range(prix)` = **5.5 9** (minimum et maximum).\n3. `which(prix > 7)` renvoie les **positions** `4 5 7` ; `prix[prix > 7]` renvoie les **valeurs** `8 7.5 9`. Le 3ᵉ jour (7 DH) n'est pas retenu : la condition est stricte.\n4. `prix * 1.1` renvoie `6.6 6.05 7.7 8.8 8.25 7.15 9.9` : la multiplication s'applique à chaque élément.\n5. `prix > 7` donne 3 `TRUE` sur 7 ; la moyenne vaut 3/7 = **0,43** : le prix dépasse 7 DH 43 % des jours.\n\n</details>\n\n### Exercice 3 — Écrire une fonction de calcul de TVA\n\n1. Écrivez une fonction `ttc(ht, taux = 0.20)` qui renvoie le prix toutes taxes comprises.\n2. Que renvoient `ttc(100)`, `ttc(c(100, 250, 1200))` et `ttc(500, 0.10)` ?\n3. Écrivez une fonction `tva_due(ht, taux = 0.20)` qui renvoie seulement le montant de la TVA, et calculez la TVA d'une facture hors taxes de 3 750 DH.\n4. Un camarade écrit `ttc(1500, taux = 20)`. Quel résultat obtient-il ? Quelle est son erreur ?\n\n<details><summary>Voir le corrigé</summary>\n\n1. Fonction :\n\n```r\nttc <- function(ht, taux = 0.20) {\n  ht * (1 + taux)\n}\n```\n\n2. `ttc(100)` = **120** ; `ttc(c(100, 250, 1200))` = **120 300 1440** (la fonction est vectorisée) ; `ttc(500, 0.10)` = **550**.\n3. Fonction et calcul :\n\n```r\ntva_due <- function(ht, taux = 0.20) {\n  ht * taux\n}\ntva_due(3750)   # 750\n```\n\n4. Il obtient $1\\,500 \\times (1 + 20) = 31\\,500$. Le taux doit être écrit en proportion (0.20) et non en pourcentage (20).\n\n</details>",
    "qcm": [
      {
        "q": "Dans quel ordre installe-t-on les logiciels pour travailler avec RStudio ?",
        "choix": [
          "D'abord R, puis RStudio",
          "D'abord RStudio, puis R",
          "RStudio seul suffit",
          "R seul, RStudio est payant"
        ],
        "bonne": 0,
        "explication": "RStudio est un éditeur qui a besoin du moteur R : on installe donc R en premier."
      },
      {
        "q": "Quel raccourci exécute la ligne du script où se trouve le curseur ?",
        "choix": [
          "Ctrl + S",
          "Ctrl + Entrée",
          "Alt + F4",
          "Ctrl + Z"
        ],
        "bonne": 1,
        "explication": "Ctrl + Entrée envoie la ligne ou la sélection du script vers la console."
      },
      {
        "q": "Que renvoie length(c(120, 135, 128, 150)) ?",
        "choix": [
          "533",
          "133,25",
          "4",
          "150"
        ],
        "bonne": 2,
        "explication": "length donne le nombre d'éléments du vecteur."
      },
      {
        "q": "Que renvoie x[-2] si x contient 5, 8 et 11 ?",
        "choix": [
          "8",
          "5 8",
          "5 11",
          "Une erreur"
        ],
        "bonne": 2,
        "explication": "Un indice négatif retire l'élément correspondant."
      },
      {
        "q": "Quel est le résultat de c(12, \"Rabat\") ?",
        "choix": [
          "Une erreur",
          "Un vecteur numérique",
          "Un vecteur de caractères \"12\" et \"Rabat\"",
          "Un facteur à deux niveaux"
        ],
        "bonne": 2,
        "explication": "Un vecteur ne contient qu'un type : le nombre est converti en texte."
      },
      {
        "q": "Si x vaut 3, 9, 4 et 10, que renvoie sum(x > 5) ?",
        "choix": [
          "19",
          "2",
          "0,5",
          "TRUE"
        ],
        "bonne": 1,
        "explication": "x > 5 donne deux TRUE, et chaque TRUE compte pour 1."
      },
      {
        "q": "Que renvoie mean(c(10, NA, 14)) ?",
        "choix": [
          "12",
          "NA",
          "8",
          "24"
        ],
        "bonne": 1,
        "explication": "Une valeur manquante rend la moyenne manquante ; il faut ajouter na.rm = TRUE pour obtenir 12."
      },
      {
        "q": "Quelle commande charge un package déjà installé ?",
        "choix": [
          "install.packages(\"dplyr\")",
          "library(dplyr)",
          "load(\"dplyr\")",
          "require.install(dplyr)"
        ],
        "bonne": 1,
        "explication": "library charge le package dans la session ; install.packages ne s'utilise qu'une fois."
      },
      {
        "q": "Comment R affiche-t-il le nombre trois et demi ?",
        "choix": [
          "3,5",
          "3.5",
          "3½",
          "3:5"
        ],
        "bonne": 1,
        "explication": "R utilise le point comme séparateur décimal ; la virgule sépare les arguments."
      },
      {
        "q": "Que renvoie which.max(c(120, 135, 162, 158)) ?",
        "choix": [
          "162",
          "3",
          "4",
          "158"
        ],
        "bonne": 1,
        "explication": "which.max renvoie la position du maximum, pas sa valeur."
      }
    ]
  },
  "2": {
    "titre": "Importer et préparer les données",
    "description": "Data frame, import CSV (read.csv2) et Excel (read_excel), valeurs manquantes, facteurs et cut, verbes dplyr filter, mutate, group_by, summarise et jointures.",
    "resume": "## L'essentiel — Importer et préparer les données\n\n- **Data frame** : lignes = individus, colonnes = variables (vecteurs de même longueur, types différents possibles).\n- Contrôles systématiques : `dim`, `head`, `names`, `str`, `summary`.\n- Une colonne : `tab[[\"var\"]]` (ou nom du tableau, signe dollar, nom de la variable) ; une cellule : `tab[ligne, \"var\"]`.\n- CSV français (point-virgule, virgule décimale) : `read.csv2` ; Excel : `readxl::read_excel(fichier, sheet = ...)`.\n- Mauvais séparateur → une seule colonne, ou des nombres lus en texte (`chr`).\n- Manquants : `is.na`, `colSums(is.na(tab))`, `na.rm = TRUE`, `na.omit` (suppression), imputation (à justifier).\n- Qualitatif : `factor()`, `levels()`, `table()` ; ordinal : `ordered = TRUE` ; classes : `cut(x, breaks, right = FALSE)`.\n- `dplyr` : `select` (colonnes), `filter` (lignes), `mutate` (nouvelle variable), `arrange(desc())` (tri), `group_by` + `summarise` (agrégats), `count`.\n- Pipe `|>` (ou `%>%`) : « puis » ; dans `filter`, la virgule vaut « et », `%in%` = « appartient à ».\n- `n()` compte toutes les lignes du groupe, même celles où la variable résumée est manquante.\n- `left_join(x, y, by = \"cle\")` garde toutes les lignes de x ; clé mal écrite → `NA`.",
    "exercices": "### Exercice 2 — Les coopératives du Souss-Massa\n\nOn a saisi dans `coop` six coopératives (données fictives) : type (argan, miel, safran), chiffre d'affaires `ca` (milliers de DH) et nombre de membres.\n\n| nom | type | ca | membres |\n|---|---|---|---|\n| A | argan | 850 | 40 |\n| B | miel | 320 | 16 |\n| C | argan | 1200 | 60 |\n| D | safran | 410 | 10 |\n| E | miel | 150 | 12 |\n| F | argan | 640 | 25 |\n\n1. Écrivez la commande qui ajoute la variable `ca_membre` (chiffre d'affaires par membre) et donnez ses valeurs.\n2. Que renvoie `coop |> filter(type == \"argan\", membres >= 30) |> select(nom)` ?\n3. Écrivez la commande qui donne, par type, le nombre de coopératives et le chiffre d'affaires total, trié du plus grand au plus petit total. Donnez le résultat.\n4. Quelle coopérative a le plus fort chiffre d'affaires par membre ? Écrivez la commande qui la trouve.\n\n<details><summary>Voir le corrigé</summary>\n\n1. `coop <- coop |> mutate(ca_membre = ca / membres)` → A 21,25 ; B 20 ; C 20 ; D 41 ; E 12,5 ; F 25,6 (milliers de DH par membre).\n2. Les coopératives d'argan d'au moins 30 membres : **A** (40) et **C** (60). F (25 membres) est écartée.\n3. Commande :\n\n```r\ncoop |>\n  group_by(type) |>\n  summarise(n = n(), ca_total = sum(ca)) |>\n  arrange(desc(ca_total))\n```\n\nRésultat : argan 3 coopératives, 2 690 ; miel 2, 470 ; safran 1, 410.\n\n4. **D** (safran, 41 000 DH par membre) : `coop |> arrange(desc(ca_membre)) |> head(1)` ou `coop[which.max(coop[[\"ca_membre\"]]), ]`. Le safran, produit à forte valeur, donne le chiffre d'affaires par membre le plus élevé malgré un petit chiffre d'affaires total.\n\n</details>\n\n### Exercice 3 — Diagnostiquer un import raté\n\nUn étudiant importe `notes.csv` (séparateur point-virgule, virgule décimale) avec `notes <- read.csv(\"notes.csv\")`. `dim(notes)` renvoie `120 1`.\n\n1. Expliquez ce résultat et corrigez la commande.\n2. Après correction, `str(notes)` montre `moyenne : chr \"12,5\" \"9,75\" ...`. Que s'est-il passé ? Que renvoie `as.numeric(\"12,5\")` ?\n3. Proposez une correction qui ne demande pas de réimporter le fichier.\n4. `summary(notes[[\"moyenne\"]])` indique ensuite `NA's : 7`. Proposez deux traitements et dites lequel choisir pour calculer le taux de réussite d'un groupe.\n\n<details><summary>Voir le corrigé</summary>\n\n1. `read.csv` attend des virgules entre colonnes ; ne trouvant pas de virgule séparatrice, il lit chaque ligne comme une seule colonne (120 lignes, 1 colonne). Il faut `read.csv2(\"notes.csv\")` ou `read.csv(\"notes.csv\", sep = \";\", dec = \",\")`.\n2. Le séparateur de colonnes est bon, mais pas le séparateur décimal : les notes sont lues comme texte. `as.numeric(\"12,5\")` renvoie **NA** avec un avertissement, car R attend un point.\n3. Remplacer la virgule par un point puis convertir : `notes[[\"moyenne\"]] <- as.numeric(gsub(\",\", \".\", notes[[\"moyenne\"]]))`.\n4. Soit calculer sur les notes présentes (`mean(notes[[\"moyenne\"]] >= 10, na.rm = TRUE)`), soit supprimer les lignes incomplètes (`na.omit`). Pour un taux de réussite, mieux vaut d'abord savoir **pourquoi** les notes manquent : si ce sont des absents à l'examen, les compter comme non-validés est plus honnête que de les ignorer ; il faut en tout cas indiquer le choix retenu.\n\n</details>",
    "qcm": [
      {
        "q": "Quelle fonction lit un fichier CSV enregistré avec des points-virgules et une virgule décimale ?",
        "choix": [
          "read.csv",
          "read.csv2",
          "read_excel",
          "read.table sans argument"
        ],
        "bonne": 1,
        "explication": "read.csv2 utilise par défaut le point-virgule comme séparateur et la virgule comme séparateur décimal."
      },
      {
        "q": "Que donne dim(tab) pour un tableau de 150 individus et 8 variables ?",
        "choix": [
          "8 150",
          "150 8",
          "1200",
          "150"
        ],
        "bonne": 1,
        "explication": "dim renvoie le nombre de lignes puis le nombre de colonnes."
      },
      {
        "q": "Quelle commande montre le type de chaque variable d'un tableau ?",
        "choix": [
          "head",
          "str",
          "dim",
          "names"
        ],
        "bonne": 1,
        "explication": "str affiche la structure : type de chaque colonne et premières valeurs."
      },
      {
        "q": "Quel verbe de dplyr garde les lignes qui vérifient une condition ?",
        "choix": [
          "select",
          "mutate",
          "filter",
          "arrange"
        ],
        "bonne": 2,
        "explication": "filter garde des lignes ; select garde des colonnes."
      },
      {
        "q": "Dans group_by(parcours) puis summarise(n = n()), que compte n() ?",
        "choix": [
          "Le nombre de lignes de chaque groupe",
          "Le nombre de valeurs non manquantes",
          "Le nombre de groupes",
          "Le nombre de colonnes"
        ],
        "bonne": 0,
        "explication": "n() compte toutes les lignes du groupe, y compris celles qui ont des valeurs manquantes."
      },
      {
        "q": "Que fait na.omit(tab) ?",
        "choix": [
          "Remplace les valeurs manquantes par 0",
          "Remplace les valeurs manquantes par la moyenne",
          "Supprime les lignes qui contiennent au moins une valeur manquante",
          "Supprime les colonnes vides"
        ],
        "bonne": 2,
        "explication": "na.omit supprime toute ligne incomplète, ce qui réduit l'échantillon."
      },
      {
        "q": "Une variable « mention » (Passable, Assez bien, Bien, Très bien) doit être codée comme :",
        "choix": [
          "un vecteur numérique",
          "un vecteur logique",
          "un facteur ordonné",
          "une date"
        ],
        "bonne": 2,
        "explication": "Une variable qualitative dont les modalités ont un ordre est un facteur ordonné."
      },
      {
        "q": "Que renvoie as.numeric(\"12,5\") ?",
        "choix": [
          "12.5",
          "125",
          "NA, avec un avertissement",
          "12"
        ],
        "bonne": 2,
        "explication": "R attend un point décimal ; la chaîne avec virgule n'est pas convertible."
      },
      {
        "q": "Que garde left_join(etu, villes, by = \"ville\") ?",
        "choix": [
          "Toutes les lignes de etu, complétées par les colonnes de villes",
          "Seulement les lignes présentes dans les deux tables",
          "Toutes les lignes de villes",
          "Les lignes absentes de villes"
        ],
        "bonne": 0,
        "explication": "La jointure à gauche conserve toutes les lignes de la première table."
      },
      {
        "q": "Après etu |> mutate(rang = rank(note)), le tableau etu contient-il la nouvelle colonne ?",
        "choix": [
          "Oui, toujours",
          "Non, sauf si l'on affecte le résultat à etu",
          "Oui, mais seulement pour les notes non manquantes",
          "Non, mutate ne crée pas de colonne"
        ],
        "bonne": 1,
        "explication": "Le résultat est seulement affiché ; il faut écrire etu <- etu |> mutate(...)."
      }
    ]
  },
  "3": {
    "titre": "Statistiques descriptives et graphiques avec R",
    "description": "Moyenne, médiane, quantiles, écart-type et règle de Tukey avec R, tableaux de fréquences et croisés, histogramme, boîte à moustaches et ggplot2.",
    "resume": "## L'essentiel — Statistiques descriptives et graphiques avec R\n\n- `mean`, `median`, `sd`, `var`, `min`, `max`, `range`, `quantile`, `IQR`, `summary` (toujours `na.rm = TRUE` si des `NA`).\n- `sd()` et `var()` divisent par **n − 1** ; écart-type « par n » : $s \\times \\sqrt{(n-1)/n}$.\n- `quantile()` interpole (type 7) : rang $1 + (n-1)p$ dans la série triée.\n- Coefficient de variation : `sd(x) / mean(x)`.\n- Moyenne sensible aux valeurs extrêmes, **médiane robuste** ; moyenne > médiane → étalement à droite.\n- Règle de Tukey : atypique au-delà de $Q_3 + 1{,}5\\,IQR$ ou en deçà de $Q_1 - 1{,}5\\,IQR$ ; `boxplot.stats(x)[[\"out\"]]`.\n- Une valeur atypique se signale ; seule une valeur impossible se corrige.\n- Qualitatif : `table()` (effectifs), `prop.table()` (fréquences), `addmargins()` (totaux).\n- Tableau croisé : `prop.table(tab, margin = 1)` = % en ligne, `margin = 2` = % en colonne.\n- Graphiques : `hist`, `boxplot(y ~ groupe, data = )`, `barplot(table())`, `plot(x, y)`.\n- `ggplot2` : `ggplot(données, aes(x, y)) + geom_point()` (ou `geom_histogram`, `geom_boxplot`, `geom_bar`), `labs()` pour les titres.",
    "exercices": "### Exercice 2 — Les loyers de huit appartements à Rabat\n\nUn étudiant relève les loyers mensuels (en DH) de huit appartements de deux pièces à Rabat (données fictives) :\n\n```r\nloyer <- c(3500, 4200, 3800, 5000, 4500, 12000, 4000, 3900)\n```\n\n1. Calculez la moyenne et la médiane. Que remarquez-vous ?\n2. R donne `quantile(loyer, c(0.25, 0.75))` = 3875 et 4625. Retrouvez le premier quartile à la main.\n3. Appliquez la règle de Tukey.\n4. Écrivez la commande qui calcule la moyenne sans la valeur atypique, et donnez le résultat.\n5. Quel loyer « typique » annoncer dans un guide du logement étudiant ?\n\n<details><summary>Voir le corrigé</summary>\n\n1. `mean(loyer)` = $40\\,900 / 8$ = **5 112,5 DH** ; `median(loyer)` = moyenne des 4ᵉ et 5ᵉ valeurs triées (4 000 et 4 200) = **4 100 DH**. La moyenne dépasse nettement la médiane : une valeur très élevée tire la moyenne.\n2. Série triée : 3 500, 3 800, 3 900, 4 000, 4 200, 4 500, 5 000, 12 000. Rang $1 + 7 \\times 0{,}25 = 2{,}75$ : $3\\,800 + 0{,}75 \\times (3\\,900 - 3\\,800) = $ **3 875 DH**.\n3. $IQR = 4\\,625 - 3\\,875 = 750$ ; bornes : $3\\,875 - 1\\,125 = 2\\,750$ et $4\\,625 + 1\\,125 = 5\\,750$ DH. Seul le loyer de **12 000 DH** est atypique (sans doute un appartement de standing ou une erreur de saisie à vérifier).\n4. `mean(loyer[loyer < 12000])` = $28\\,900 / 7$ = **4 128,6 DH**.\n5. La médiane, **environ 4 100 DH** : une moitié des loyers relevés est en dessous, l'autre au-dessus, et la valeur extrême ne la déforme pas.\n\n</details>\n\n### Exercice 3 — Le mode de transport des étudiants\n\nUne enquête auprès de 200 étudiants de la FSJES de Rabat donne le vecteur `transport`. `table(transport)` affiche :\n\n```\n  a_pied      bus grand_taxi  tramway  voiture\n      24       86         30       48       12\n```\n\n1. Écrivez la commande qui donne les pourcentages arrondis à 1 décimale, et donnez-les.\n2. Quel graphique choisir ? Écrivez une commande qui trie les barres de la plus haute à la plus basse.\n3. On croise `transport` avec `sexe` dans `tab`. Quelle commande permet de comparer le mode de transport des filles et des garçons ? Justifiez l'argument `margin`.\n4. Un camarade trace `hist(transport)`. Que se passe-t-il ?\n\n<details><summary>Voir le corrigé</summary>\n\n1. `round(prop.table(table(transport)) * 100, 1)` → à pied **12 %**, bus **43 %**, grand taxi **15 %**, tramway **24 %**, voiture **6 %** (total 100 %).\n2. Un **diagramme en barres** (variable qualitative) : `barplot(sort(table(transport), decreasing = TRUE))`. Le bus arrive en tête, devant le tramway.\n3. Si `sexe` est en ligne : `prop.table(tab, margin = 1)`. On veut la répartition des modes **à l'intérieur** de chaque sexe : chaque ligne doit totaliser 100 %. Si `sexe` était en colonne, il faudrait `margin = 2`.\n4. `hist()` exige une variable numérique : R renvoie une erreur (« 'x' doit être numérique »). Un histogramme n'a pas de sens pour une variable qualitative.\n\n</details>",
    "qcm": [
      {
        "q": "Par quoi divise la fonction sd() de R ?",
        "choix": [
          "n",
          "n − 1",
          "n + 1",
          "n au carré"
        ],
        "bonne": 1,
        "explication": "sd() calcule l'écart-type corrigé, avec n − 1 au dénominateur."
      },
      {
        "q": "Quelle commande donne l'écart interquartile d'un vecteur x ?",
        "choix": [
          "range(x)",
          "IQR(x)",
          "sd(x)",
          "quantile(x)"
        ],
        "bonne": 1,
        "explication": "IQR(x) renvoie Q3 − Q1."
      },
      {
        "q": "La moyenne des salaires d'une entreprise est très supérieure à la médiane. Que peut-on en déduire ?",
        "choix": [
          "Quelques salaires très élevés tirent la moyenne vers le haut",
          "La distribution est symétrique",
          "La médiane est mal calculée",
          "Il y a des salaires négatifs"
        ],
        "bonne": 0,
        "explication": "Une moyenne supérieure à la médiane signale un étalement à droite, typique des revenus."
      },
      {
        "q": "Avec Q1 = 40, Q3 = 60, quelle est la borne haute de la règle de Tukey ?",
        "choix": [
          "70",
          "80",
          "90",
          "100"
        ],
        "bonne": 2,
        "explication": "60 + 1,5 × 20 = 90."
      },
      {
        "q": "Quel indicateur est le moins sensible aux valeurs extrêmes ?",
        "choix": [
          "La moyenne",
          "L'écart-type",
          "La médiane",
          "L'étendue"
        ],
        "bonne": 2,
        "explication": "La médiane ne dépend que du rang central, pas de la valeur des extrêmes."
      },
      {
        "q": "Que donne prop.table(table(x)) ?",
        "choix": [
          "Les effectifs",
          "Les fréquences, dont la somme vaut 1",
          "Les pourcentages cumulés",
          "Le mode"
        ],
        "bonne": 1,
        "explication": "prop.table divise chaque effectif par l'effectif total."
      },
      {
        "q": "Dans prop.table(tab, margin = 1), les pourcentages sont calculés :",
        "choix": [
          "par ligne",
          "par colonne",
          "sur l'effectif total",
          "sur la diagonale"
        ],
        "bonne": 0,
        "explication": "margin = 1 désigne les lignes, margin = 2 les colonnes."
      },
      {
        "q": "Quel graphique convient à une variable qualitative comme la ville ?",
        "choix": [
          "Un histogramme",
          "Un diagramme en barres",
          "Un nuage de points",
          "Une courbe"
        ],
        "bonne": 1,
        "explication": "barplot(table(ville)) ; l'histogramme est réservé aux variables quantitatives."
      },
      {
        "q": "Sur une boîte à moustaches, que représente le trait à l'intérieur de la boîte ?",
        "choix": [
          "La moyenne",
          "La médiane",
          "Le mode",
          "L'écart-type"
        ],
        "bonne": 1,
        "explication": "Le trait central est la médiane ; la boîte va de Q1 à Q3."
      },
      {
        "q": "Dans ggplot2, quelle fonction déclare quelle variable va sur chaque axe ?",
        "choix": [
          "geom_point",
          "aes",
          "labs",
          "theme"
        ],
        "bonne": 1,
        "explication": "aes() associe les variables aux axes et aux couleurs ; geom_ choisit la forme du tracé."
      }
    ]
  },
  "4": {
    "titre": "Les tests statistiques avec R",
    "description": "Tests statistiques avec R : p-value et décision, t.test à un et deux échantillons, test apparié, chisq.test, cor.test, normalité et tests non paramétriques.",
    "resume": "## L'essentiel — Les tests statistiques avec R\n\n- $H_0$ = pas d'effet ; **p-value** = probabilité d'un résultat au moins aussi extrême si $H_0$ est vraie.\n- p < 0,05 → on rejette $H_0$ ; p ≥ 0,05 → on ne la rejette pas (jamais « on l'accepte »).\n- `6.973e-07` = $6{,}973 \\times 10^{-7}$.\n- Une moyenne contre une valeur : `t.test(x, mu = 10)` ; unilatéral : `alternative = \"greater\"` ou `\"less\"`.\n- Deux groupes indépendants : `t.test(y ~ groupe, data = )` (Welch par défaut ; `var.equal = TRUE` pour Student).\n- Mêmes individus avant / après : `t.test(apres, avant, paired = TRUE)` (test sur les différences).\n- Deux qualitatives : `chisq.test(table(a, b))` ; $df = (l-1)(c-1)$ ; effectifs théoriques `[[\"expected\"]]` ≥ 5 ; sinon `fisher.test`.\n- Tableau 2 × 2 : correction de Yates par défaut (`correct = FALSE` pour l'enlever).\n- Deux quantitatives : `cor.test(x, y)` ; $t = r\\sqrt{(n-2)/(1-r^2)}$, $df = n - 2$ ; Spearman : `method = \"spearman\"`.\n- Normalité : `shapiro.test`, `qqnorm` + `qqline` ; non paramétrique : `wilcox.test`.\n- Conclure dans les mots du problème ; association ≠ causalité ; significatif ≠ important.",
    "exercices": "### Exercice 2 — Une campagne publicitaire dans six agences\n\nUne enseigne d'électroménager relève le chiffre d'affaires mensuel (milliers de DH) de six agences avant et après une campagne publicitaire :\n\n| Agence | Casablanca | Rabat | Tanger | Fès | Oujda | Agadir |\n|---|---|---|---|---|---|---|\n| avant | 120 | 95 | 140 | 110 | 85 | 130 |\n| apres | 128 | 97 | 151 | 112 | 90 | 141 |\n\n1. Pourquoi faut-il un test apparié ? Écrivez la commande.\n2. Calculez les différences, leur moyenne et retrouvez la statistique sachant que l'écart-type des différences vaut 4,135.\n3. R donne `p-value = 0.012` et l'intervalle `2.160 10.840`. Concluez.\n4. Un camarade lance `t.test(apres, avant)` et obtient `p-value = 0.6305`. Expliquez l'écart.\n\n<details><summary>Voir le corrigé</summary>\n\n1. Les deux mesures portent sur les **mêmes agences** : chaque agence est comparée à elle-même, ce qui élimine les écarts de taille entre agences. Commande : `t.test(apres, avant, paired = TRUE)`.\n2. Différences : 8, 2, 11, 2, 5, 11 ; moyenne $39 / 6 = 6{,}5$. $t = \\frac{6{,}5}{4{,}135 / \\sqrt{6}} = \\frac{6{,}5}{1{,}688} = 3{,}85$, avec $df = 5$.\n3. $p = 0{,}012 < 0{,}05$ : on rejette $H_0$ (« pas d'effet »). Le chiffre d'affaires a augmenté significativement, de 6 500 DH par agence en moyenne, avec un intervalle de confiance à 95 % de 2 160 à 10 840 DH. Reste à comparer ce gain au coût de la campagne, et à vérifier qu'aucun autre facteur (saison, promotions) n'explique la hausse.\n4. Le test pour groupes indépendants compare la différence des moyennes (6,5) à la **dispersion entre agences** (de 85 à 151), très grande : l'effet est noyé. Le test apparié ne regarde que les variations de chaque agence, faibles et toutes positives. Ignorer l'appariement fait perdre la puissance du test.\n\n</details>\n\n### Exercice 3 — Le délai de paiement dépasse-t-il 60 jours ?\n\nOn reprend les délais de paiement de 12 PME de Casablanca (chapitre 3) : moyenne 78,33 jours, écart-type 45,59 jours. On veut savoir si le délai moyen dépasse significativement 60 jours.\n\n1. Écrivez la commande du test bilatéral et calculez la statistique $t$.\n2. R donne `p-value = 0.1912` et l'intervalle `49.36 107.30`. Concluez.\n3. Le test unilatéral (`alternative = \"greater\"`) donne-t-il une conclusion différente ?\n4. La série contient une valeur atypique de 210 jours. Quelle précaution prendre ? Écrivez la commande.\n\n<details><summary>Voir le corrigé</summary>\n\n1. `t.test(delai, mu = 60)`. $t = \\frac{78{,}33 - 60}{45{,}59 / \\sqrt{12}} = \\frac{18{,}33}{13{,}16} = 1{,}39$ avec $df = 11$.\n2. $p = 0{,}19 > 0{,}05$ : on ne rejette pas $H_0$. L'intervalle [49,4 ; 107,3] contient 60. Malgré une moyenne de 78 jours, l'échantillon est trop petit et trop dispersé pour conclure que le délai moyen de la population dépasse 60 jours.\n3. La p-value unilatérale vaut environ $0{,}19 / 2 = 0{,}096$, encore supérieure à 0,05 : la conclusion ne change pas au seuil de 5 %.\n4. Avec 12 observations et une valeur atypique, la normalité est douteuse : on la vérifie (`shapiro.test(delai)`, `qqnorm(delai)`) et l'on confirme par un test sur la médiane, fondé sur les rangs : `wilcox.test(delai, mu = 60)`.\n\n</details>",
    "qcm": [
      {
        "q": "Une p-value de 0,003 au seuil de 5 % conduit à :",
        "choix": [
          "rejeter H0",
          "accepter H0",
          "ne pas rejeter H0",
          "refaire le test"
        ],
        "bonne": 0,
        "explication": "0,003 est inférieure à 0,05 : les données sont peu compatibles avec H0."
      },
      {
        "q": "Que signifie 2.4e-05 dans une sortie de R ?",
        "choix": [
          "2,4 puissance 5",
          "0,000024",
          "240 000",
          "2,405"
        ],
        "bonne": 1,
        "explication": "e-05 signifie multiplié par 10 puissance moins 5."
      },
      {
        "q": "Quel test compare la moyenne d'une variable à la valeur 10 ?",
        "choix": [
          "t.test(x, mu = 10)",
          "chisq.test(x, 10)",
          "cor.test(x, 10)",
          "t.test(x ~ 10)"
        ],
        "bonne": 0,
        "explication": "L'argument mu fixe la valeur de l'hypothèse nulle."
      },
      {
        "q": "Par défaut, t.test(y ~ groupe) réalise :",
        "choix": [
          "un test de Student à variances égales",
          "un test de Welch, qui n'exige pas l'égalité des variances",
          "un test apparié",
          "un test de Mann-Whitney"
        ],
        "bonne": 1,
        "explication": "Le test de Welch est le choix par défaut de R ; var.equal = TRUE donne Student."
      },
      {
        "q": "On mesure la tension de 20 patients avant et après un traitement. Quel test choisir ?",
        "choix": [
          "t.test(apres, avant)",
          "t.test(apres, avant, paired = TRUE)",
          "chisq.test(apres, avant)",
          "cor.test(apres, avant)"
        ],
        "bonne": 1,
        "explication": "Les deux mesures portent sur les mêmes individus : le test est apparié."
      },
      {
        "q": "Combien de degrés de liberté pour un khi-deux sur un tableau de 3 lignes et 4 colonnes ?",
        "choix": [
          "12",
          "7",
          "6",
          "5"
        ],
        "bonne": 2,
        "explication": "(3 − 1) × (4 − 1) = 6."
      },
      {
        "q": "Que faire si plusieurs effectifs théoriques d'un khi-deux sont inférieurs à 5 ?",
        "choix": [
          "Multiplier les effectifs par 10",
          "Regrouper des modalités ou utiliser le test exact de Fisher",
          "Passer à un test de Student",
          "Ignorer l'avertissement"
        ],
        "bonne": 1,
        "explication": "Le khi-deux n'est fiable qu'avec des effectifs théoriques suffisants."
      },
      {
        "q": "Pourquoi cor(x, y) renvoie-t-il NA alors que cor.test(x, y) donne un résultat ?",
        "choix": [
          "cor() ne retire pas les valeurs manquantes sans use = \"complete.obs\"",
          "cor() ne fonctionne qu'avec des facteurs",
          "cor.test() invente les valeurs manquantes",
          "Les deux fonctions calculent des choses différentes"
        ],
        "bonne": 0,
        "explication": "cor.test écarte les paires incomplètes ; cor demande l'argument use."
      },
      {
        "q": "Quel test non paramétrique remplace le test de Student pour deux groupes indépendants ?",
        "choix": [
          "shapiro.test",
          "wilcox.test",
          "fisher.test",
          "prop.test"
        ],
        "bonne": 1,
        "explication": "Le test de Wilcoxon-Mann-Whitney compare les rangs des deux groupes."
      },
      {
        "q": "Un test de corrélation très significatif entre la consommation de thé et la réussite prouve que :",
        "choix": [
          "le thé fait réussir",
          "la réussite fait boire du thé",
          "les deux variables sont associées, sans preuve de causalité",
          "il n'y a aucun lien"
        ],
        "bonne": 2,
        "explication": "Une corrélation significative établit une association ; la causalité demande un autre raisonnement."
      }
    ]
  },
  "5": {
    "titre": "La régression linéaire avec R",
    "description": "Régression linéaire avec R : lm et lecture de summary, tests de Student et de Fisher, R² ajusté, confint, predict, régression multiple, facteurs et résidus.",
    "resume": "## L'essentiel — La régression linéaire avec R\n\n- `mod <- lm(y ~ x)` ; multiple : `lm(y ~ x1 + x2)` ; la constante est ajoutée automatiquement.\n- `summary(mod)` : `Estimate` (coefficients), `Std. Error`, `t value` = estimation / erreur type, `Pr(>|t|)` (test de $\\beta_j = 0$).\n- Pente : variation moyenne de y pour une unité de x **toutes choses égales par ailleurs**.\n- `Residual standard error` = $\\hat{\\sigma}$, avec $n - k - 1$ degrés de liberté.\n- R² = part de variance expliquée ; **R² ajusté** pour comparer des modèles de tailles différentes.\n- Test de Fisher : nullité de toutes les pentes ; en simple, $F = t^2$.\n- La droite passe par le point moyen : $\\bar{y} = \\hat{\\beta}_0 + \\hat{\\beta}_1\\bar{x}$.\n- `confint(mod)` : $\\hat{\\beta} \\pm t_{0,975;\\,n-k-1} \\times$ erreur type.\n- `predict(mod, newdata = data.frame(x = ...), interval = \"prediction\")` (une observation) ou `\"confidence\"` (moyenne) ; attention à l'extrapolation.\n- Facteur : indicatrices pour chaque modalité sauf la **référence** (`relevel`).\n- `log(y) ~ log(x)` : élasticité ; multicolinéarité : corrélations, `car::vif` ; diagnostics : `plot(mod)`, `shapiro.test(residuals(mod))`, `lmtest::bptest`.",
    "exercices": "### Exercice 2 — Retrouver à la main les coefficients de R\n\nCinq supérettes d'une chaîne de Tanger ont une surface de vente $x$ (centaines de m²) et un chiffre d'affaires annuel $y$ (millions de DH) :\n\n| x | 2 | 4 | 5 | 7 | 8 |\n|---|---|---|---|---|---|\n| y | 30 | 38 | 44 | 50 | 58 |\n\n1. Calculez $\\bar{x}$, $\\bar{y}$, $S_{xy} = \\sum (x_i - \\bar{x})(y_i - \\bar{y})$ et $S_{xx} = \\sum (x_i - \\bar{x})^2$.\n2. Déduisez-en $\\hat{\\beta}_1$ et $\\hat{\\beta}_0$, que R affiche dans `coef(lm(y ~ x))`.\n3. R donne `Multiple R-squared: 0.9834` et, pour la pente, `Std. Error 0.3352`, `Pr(>|t|) 0.000909`. Retrouvez la valeur de t et concluez.\n4. Quel chiffre d'affaires prévoir pour une supérette de 600 m² ?\n\n<details><summary>Voir le corrigé</summary>\n\n1. $\\bar{x} = 26 / 5 = 5{,}2$ ; $\\bar{y} = 220 / 5 = 44$. Écarts de x : −3,2 ; −1,2 ; −0,2 ; 1,8 ; 2,8. Écarts de y : −14 ; −6 ; 0 ; 6 ; 14. $S_{xy} = 44{,}8 + 7{,}2 + 0 + 10{,}8 + 39{,}2 = 102$ ; $S_{xx} = 10{,}24 + 1{,}44 + 0{,}04 + 3{,}24 + 7{,}84 = 22{,}8$.\n2. $\\hat{\\beta}_1 = 102 / 22{,}8 = 4{,}474$ ; $\\hat{\\beta}_0 = 44 - 4{,}474 \\times 5{,}2 = 20{,}74$. Cent mètres carrés de plus sont associés à 4,47 millions de DH de chiffre d'affaires supplémentaire.\n3. $t = 4{,}474 / 0{,}3352 = 13{,}35$ avec $5 - 2 = 3$ degrés de liberté ; $p = 0{,}0009 < 0{,}05$ : la surface a un effet significatif. La surface explique 98,3 % de la variance du chiffre d'affaires.\n4. 600 m² = 6 centaines : $20{,}74 + 4{,}474 \\times 6 = 47{,}58$ millions de DH. Commande : `predict(mod, newdata = data.frame(x = 6))`.\n\n</details>\n\n### Exercice 3 — Salaire, expérience et diplôme\n\nUn cabinet de recrutement de Casablanca estime, sur 150 cadres, le modèle `lm(salaire ~ experience + diplome)` (salaire mensuel net en DH, expérience en années, diplôme à trois modalités, référence fixée à « Licence » avec `relevel`). On fournit la sortie suivante (données fictives) :\n\n```\n                Estimate Std. Error t value Pr(>|t|)\n(Intercept)      5200.0      410.0   12.68  < 2e-16 ***\nexperience        310.0       35.0    8.86 2.6e-15 ***\ndiplomeMaster    1800.0      380.0    4.74 5.0e-06 ***\ndiplomeDoctorat  3500.0     1250.0    2.80  0.00580 **\nAdjusted R-squared:  0.48\n```\n\n1. Combien de variables indicatrices R a-t-il créées ? Pourquoi pas trois ?\n2. Interprétez le coefficient `diplomeMaster`.\n3. Calculez le salaire prévu d'un titulaire d'un master ayant 6 ans d'expérience, puis d'un licencié ayant la même expérience.\n4. Le coefficient du doctorat est-il significatif au seuil de 5 % ? Au seuil de 1 % ? Pourquoi son erreur type est-elle si grande ?\n5. Que signifie un R² ajusté de 0,48 ?\n\n<details><summary>Voir le corrigé</summary>\n\n1. **Deux** : Master et Doctorat. La Licence est la référence ; avec trois indicatrices plus la constante, leur somme vaudrait toujours 1 (colinéarité parfaite) et le modèle ne serait pas estimable.\n2. À expérience égale, un titulaire d'un master gagne en moyenne **1 800 DH de plus** par mois qu'un licencié. L'effet est très significatif (p = 0,000005).\n3. Master, 6 ans : $5\\,200 + 310 \\times 6 + 1\\,800 = 8\\,860$ DH. Licence, 6 ans : $5\\,200 + 1\\,860 = 7\\,060$ DH. L'écart est bien de 1 800 DH.\n4. p = 0,0058 : significatif à 5 % **et** à 1 % (0,0058 < 0,01). L'erreur type élevée (1 250 DH) vient sans doute du faible nombre de docteurs dans l'échantillon et de salaires très dispersés parmi eux.\n5. L'expérience et le diplôme expliquent 48 % de la variance des salaires : d'autres facteurs comptent (secteur, ville, taille de l'entreprise, poste). Le modèle est utile mais incomplet.\n\n</details>",
    "qcm": [
      {
        "q": "Dans lm(ventes ~ pub), quelle est la variable expliquée ?",
        "choix": [
          "ventes",
          "pub",
          "les deux",
          "la constante"
        ],
        "bonne": 0,
        "explication": "La variable expliquée est à gauche du tilde."
      },
      {
        "q": "Comment R calcule-t-il la colonne t value d'un coefficient ?",
        "choix": [
          "Estimate multiplié par Std. Error",
          "Estimate divisé par Std. Error",
          "Std. Error divisé par Estimate",
          "Estimate au carré"
        ],
        "bonne": 1,
        "explication": "La statistique de Student est le rapport entre l'estimation et son erreur type."
      },
      {
        "q": "Une pente de 4,08 dans lm(ventes ~ pub), les deux variables en milliers de DH, signifie :",
        "choix": [
          "1 000 DH de publicité de plus sont associés en moyenne à 4 080 DH de ventes en plus",
          "les ventes valent 4,08 fois la publicité",
          "4,08 % des ventes viennent de la publicité",
          "la publicité augmente de 4,08 quand les ventes augmentent de 1"
        ],
        "bonne": 0,
        "explication": "La pente se lit dans les unités des variables."
      },
      {
        "q": "En régression simple, quelle relation lie F et le t de la pente ?",
        "choix": [
          "F = 2t",
          "F = t au carré",
          "F = racine de t",
          "Aucune"
        ],
        "bonne": 1,
        "explication": "Avec une seule variable explicative, le test de Fisher et le test de Student sont équivalents."
      },
      {
        "q": "Pour comparer un modèle à 2 variables et un modèle à 5 variables, on utilise :",
        "choix": [
          "le R² simple",
          "le R² ajusté",
          "la constante",
          "le nombre d'étoiles"
        ],
        "bonne": 1,
        "explication": "Le R² simple augmente toujours quand on ajoute des variables ; le R² ajusté pénalise leur nombre."
      },
      {
        "q": "Quelle commande donne les intervalles de confiance des coefficients ?",
        "choix": [
          "summary(mod)",
          "confint(mod)",
          "predict(mod)",
          "anova(mod)"
        ],
        "bonne": 1,
        "explication": "confint renvoie par défaut les intervalles à 95 %."
      },
      {
        "q": "L'intervalle de prévision d'une observation est, par rapport à l'intervalle de confiance de la moyenne :",
        "choix": [
          "plus étroit",
          "plus large",
          "identique",
          "toujours centré sur zéro"
        ],
        "bonne": 1,
        "explication": "Il ajoute la variabilité individuelle autour de la droite."
      },
      {
        "q": "Une variable diplome à 4 modalités entre dans lm. Combien de coefficients R estime-t-il pour elle ?",
        "choix": [
          "4",
          "3",
          "1",
          "2"
        ],
        "bonne": 1,
        "explication": "Une indicatrice par modalité sauf la référence."
      },
      {
        "q": "Deux variables explicatives corrélées à 0,95 posent un problème de :",
        "choix": [
          "hétéroscédasticité",
          "multicolinéarité",
          "autocorrélation",
          "normalité"
        ],
        "bonne": 1,
        "explication": "La multicolinéarité gonfle les erreurs types et rend les effets séparés imprécis."
      },
      {
        "q": "Sur le graphique des résidus contre les valeurs ajustées, un nuage en forme d'entonnoir suggère :",
        "choix": [
          "une bonne spécification",
          "une hétéroscédasticité",
          "une multicolinéarité",
          "une erreur de saisie"
        ],
        "bonne": 1,
        "explication": "Une dispersion des résidus qui croît avec les valeurs ajustées signale une variance non constante."
      }
    ]
  },
  "6": {
    "titre": "Analyse multidimensionnelle : ACP et classification",
    "description": "ACP normée avec prcomp et FactoMineR, choix des axes, cercle des corrélations, CAH de Ward avec hclust et cutree, k-means et lecture des sorties de R.",
    "resume": "## L'essentiel — ACP et classification avec R\n\n- Variables d'unités différentes → **ACP normée** : `prcomp(X, scale. = TRUE)` ou `FactoMineR::PCA(X, scale.unit = TRUE)`.\n- `summary(acp)` : `Standard deviation` = $\\sqrt{\\lambda}$ ; part d'inertie = $\\lambda_k / p$ ; somme des valeurs propres = p.\n- Nombre d'axes : Kaiser ($\\lambda > 1$), coude (`screeplot`), inertie cumulée (70 à 80 %).\n- Corrélation variable-axe = coordonnée du vecteur propre × $\\sqrt{\\lambda}$ ; $\\lambda_k$ = somme des carrés des corrélations avec l'axe k.\n- Le **signe** d'un axe est arbitraire : on interprète les oppositions.\n- Qualité de représentation (cos²) = somme des corrélations au carré sur les axes retenus ; proche de 1 = bien représenté.\n- Individus : `acp[[\"x\"]]`, `biplot(acp)` ; FactoMineR : `res[[\"eig\"]]`, `res[[\"var\"]][[\"cor\"]]`, `res[[\"ind\"]][[\"contrib\"]]`, `res[[\"ind\"]][[\"cos2\"]]`.\n- CAH : `hclust(dist(scale(X)), method = \"ward.D2\")`, `plot()`, `cah[[\"height\"]]` ; couper au plus grand saut : `cutree(cah, k)`.\n- Décrire les classes : `aggregate(X, by = list(classe), FUN = mean)`.\n- k-means : `set.seed()` puis `kmeans(scale(X), centers = k, nstart = 25)` ; qualité = between_SS / total_SS.\n- Sur données réduites, inertie totale = $(n-1) \\times p$.",
    "exercices": "### Exercice 2 — Choisir le nombre d'axes\n\nUne ACP normée sur 7 indicateurs financiers de 40 entreprises cotées à la Bourse de Casablanca (données fictives) donne :\n\n```\n                          PC1    PC2    PC3    PC4    PC5    PC6    PC7\nStandard deviation     1.9621 1.2124 0.8832 0.6481 0.5000 0.3873 0.2828\n```\n\n1. Calculez les valeurs propres et vérifiez leur somme.\n2. Calculez la part d'inertie des deux premiers axes et l'inertie cumulée du premier plan.\n3. Combien d'axes retenir selon Kaiser ? Selon le seuil de 80 % d'inertie cumulée ?\n4. Quelle commande trace le diagramme des valeurs propres ?\n\n<details><summary>Voir le corrigé</summary>\n\n1. On élève au carré : 3,85 ; 1,47 ; 0,78 ; 0,42 ; 0,25 ; 0,15 ; 0,08. Somme : **7**, le nombre de variables.\n2. Axe 1 : $3{,}85 / 7 = 55{,}0 \\%$ ; axe 2 : $1{,}47 / 7 = 21{,}0 \\%$ ; premier plan : **76,0 %**.\n3. Kaiser : **deux axes** (3,85 et 1,47 dépassent 1 ; 0,78 non). Seuil de 80 % : il faut **trois axes** ($76{,}0 + 11{,}1 = 87{,}1 \\%$). Les critères divergent : on retient souvent deux axes pour l'interprétation graphique, en vérifiant ce que l'axe 3 apporte.\n4. `screeplot(acp, type = \"lines\")` (ou `plot(acp)`), ou `factoextra::fviz_eig(res)` avec FactoMineR.\n\n</details>\n\n### Exercice 3 — Faire tourner les k-means à la main\n\nOn veut classer six entreprises selon leur taux de marge (%) : 2, 3, 4, 10, 11, 13. On lance les k-means avec k = 2 et les centres de départ 2 et 3.\n\n1. Affectez chaque entreprise au centre le plus proche et recalculez les centres.\n2. Recommencez jusqu'à stabilité. Quelles sont les classes finales ?\n3. Calculez l'inertie intra-classe, l'inertie totale et le rapport between_SS / total_SS.\n4. Pourquoi R conseille-t-il `nstart = 25` ?\n\n<details><summary>Voir le corrigé</summary>\n\n1. Centres 2 et 3 : 2 va au centre 2 ; 3, 4, 10, 11 et 13 sont plus proches du centre 3. Nouveaux centres : 2 et $(3 + 4 + 10 + 11 + 13) / 5 = 8{,}2$.\n2. Avec 2 et 8,2 : 2, 3 et 4 vont au premier centre (3 est à 1 de 2 et à 5,2 de 8,2 ; 4 est à 2 et à 4,2) ; 10, 11 et 13 au second. Centres : 3 et 11,33. Une nouvelle affectation ne change rien : classes finales **{2, 3, 4}** et **{10, 11, 13}**.\n3. Intra : $(1 + 0 + 1) + (1{,}78 + 0{,}11 + 2{,}78) = 2 + 4{,}67 = 6{,}67$. Moyenne générale $43 / 6 = 7{,}17$ ; inertie totale $= 26{,}69 + 17{,}36 + 10{,}03 + 8{,}03 + 14{,}69 + 34{,}03 = 110{,}83$. Rapport : $(110{,}83 - 6{,}67) / 110{,}83 = $ **94,0 %**.\n4. Le résultat dépend des centres de départ (ici, un mauvais départ a demandé deux itérations, et sur des données plus complexes il peut conduire à une partition moins bonne). `nstart = 25` lance l'algorithme avec 25 départs aléatoires et garde la meilleure partition (inertie intra-classe minimale).\n\n</details>",
    "qcm": [
      {
        "q": "Pourquoi utilise-t-on une ACP normée sur des variables en DH, en % et en années ?",
        "choix": [
          "Pour que les unités et les ordres de grandeur ne pèsent pas sur le résultat",
          "Pour augmenter le nombre d'axes",
          "Parce que R l'impose",
          "Pour supprimer les valeurs extrêmes"
        ],
        "bonne": 0,
        "explication": "La réduction donne à chaque variable une variance égale à 1."
      },
      {
        "q": "Dans une ACP normée à 6 variables, combien vaut la somme des valeurs propres ?",
        "choix": [
          "1",
          "100",
          "6",
          "36"
        ],
        "bonne": 2,
        "explication": "Chaque variable réduite apporte une inertie de 1."
      },
      {
        "q": "summary(prcomp) affiche Standard deviation = 2 pour PC1. Quelle est la valeur propre ?",
        "choix": [
          "2",
          "4",
          "1,41",
          "0,5"
        ],
        "bonne": 1,
        "explication": "La valeur propre est le carré de l'écart-type de la composante."
      },
      {
        "q": "Selon le critère de Kaiser, on retient les axes dont la valeur propre est :",
        "choix": [
          "supérieure à 0,5",
          "supérieure à 1",
          "supérieure à 10 %",
          "la plus faible"
        ],
        "bonne": 1,
        "explication": "Un axe retenu doit résumer plus qu'une variable d'origine."
      },
      {
        "q": "Une variable placée très près du centre du cercle des corrélations est :",
        "choix": [
          "très importante pour les deux axes",
          "mal représentée sur ce plan",
          "corrélée à toutes les autres",
          "une erreur de calcul"
        ],
        "bonne": 1,
        "explication": "Sa qualité de représentation sur le plan est faible : on ne l'interprète pas."
      },
      {
        "q": "Deux exécutions de la même ACP donnent des signes opposés pour l'axe 1. Que faut-il en conclure ?",
        "choix": [
          "L'une des deux est fausse",
          "Rien : le signe d'un axe est arbitraire",
          "Les données ont changé",
          "Il faut garder la valeur positive"
        ],
        "bonne": 1,
        "explication": "Seules les oppositions entre variables et individus ont un sens."
      },
      {
        "q": "Quelle méthode de hclust correspond au critère de Ward sur des distances euclidiennes ?",
        "choix": [
          "method = \"single\"",
          "method = \"average\"",
          "method = \"ward.D2\"",
          "method = \"kmeans\""
        ],
        "bonne": 2,
        "explication": "ward.D2 applique le critère de Ward aux distances euclidiennes."
      },
      {
        "q": "Où coupe-t-on un dendrogramme ?",
        "choix": [
          "Au niveau du plus grand saut de hauteur entre deux fusions",
          "Toujours en deux classes",
          "Au niveau de la première fusion",
          "Au milieu de l'arbre"
        ],
        "bonne": 0,
        "explication": "Un grand saut signale la fusion de groupes très différents."
      },
      {
        "q": "Pourquoi écrire set.seed(123) avant kmeans ?",
        "choix": [
          "Pour accélérer le calcul",
          "Pour que le tirage des centres de départ soit reproductible",
          "Pour fixer le nombre de classes",
          "Pour réduire les variables"
        ],
        "bonne": 1,
        "explication": "Les centres initiaux sont tirés au hasard ; la graine rend le résultat reproductible."
      },
      {
        "q": "Dans la sortie de kmeans, between_SS / total_SS = 85 % signifie :",
        "choix": [
          "85 % des individus sont bien classés",
          "la partition explique 85 % de l'inertie totale",
          "il y a 85 classes",
          "15 % des individus sont atypiques"
        ],
        "bonne": 1,
        "explication": "C'est la part de l'inertie totale portée par les différences entre classes."
      }
    ]
  }
};

export default chapitres;
