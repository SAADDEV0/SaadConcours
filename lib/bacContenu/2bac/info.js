// Informatique de gestion — 2ème Bac : tableur Excel et logiciel comptable SAARI (Sage).
const md = String.raw;

export default {
  "prise-en-main-et-mise-en-forme": {
    cours: md`
## Introduction

Hajar aide son oncle, qui tient une quincaillerie à Berrechid. Le stock est noté dans un cahier : 180 articles, des ratures, des prix changés au stylo rouge. Pour savoir combien vaut le stock, il faut une après-midi de calculatrice. Dans un **tableur**, le même travail prend une seconde, et il se refait tout seul quand un prix change.

Un tableur (Microsoft Excel, LibreOffice Calc, Google Sheets) organise des données en tableaux, calcule et trace des graphiques. Ce premier chapitre apprend à saisir proprement et à présenter un tableau. Cela paraît simple ; pourtant, la plupart des erreurs de calcul viennent d'une mauvaise **saisie**.

## I. L'espace de travail

| Élément | À quoi il sert |
|---|---|
| **Classeur** | C'est le fichier, d'extension .xlsx ; il contient une ou plusieurs feuilles |
| **Feuille de calcul** | Une grille ; son nom apparaît sur un onglet en bas de l'écran |
| **Colonne** | Désignée par une lettre : A, B, C… puis AA, AB… |
| **Ligne** | Désignée par un numéro |
| **Cellule** | Croisement d'une colonne et d'une ligne |
| **Zone Nom** | À gauche, elle affiche la référence de la cellule active |
| **Barre de formule** | Elle montre le **contenu réel** de la cellule |
| **Ruban** | Les commandes, rangées par onglets : Accueil, Insertion, Mise en page, Formules, Données… |

La **référence** d'une cellule se lit colonne puis ligne : B4, jamais 4B. Une **plage** est un bloc de cellules voisines, noté avec deux-points : A1:D10 va de A1, en haut à gauche, à D10, en bas à droite. Elle compte 4 colonnes et 10 lignes, soit 40 cellules.

## II. Saisir sans se tromper

Une cellule reçoit l'un de ces contenus :

- un **texte**, aligné à gauche par défaut ;
- un **nombre**, une **date** ou une heure, alignés à droite ;
- une **formule**, qui commence toujours par le signe =.

L'alignement par défaut est un excellent détecteur d'erreurs. Si un montant se colle à **gauche**, le tableur l'a pris pour du texte et ne le comptera pas dans les totaux.

### Quatre pièges de saisie

1. **L'unité tapée avec le nombre.** « 250 DH » est un texte. Tapez 250, puis appliquez un format monétaire.
2. **Le point à la place de la virgule.** Avec un ordinateur réglé en français, 12.5 peut devenir une date ou un texte. Il faut taper 12,5.
3. **Le zéro qui disparaît.** Un numéro de téléphone comme 0612345678 perd son premier zéro, car le tableur y voit un nombre. Il en va de même pour l'**ICE** d'une entreprise, qui compte quinze chiffres et commence souvent par des zéros. Il faut d'abord mettre la colonne au format **Texte**.
4. **La date mal écrite.** 15/03/2026 est reconnu ; « 15 mars de cette année » ne l'est pas.

### Les touches utiles

| Touche | Effet |
|---|---|
| Entrée | Valide et descend d'une ligne |
| Tab | Valide et passe à la colonne suivante |
| Échap | Annule la saisie en cours |
| F2 | Modifie le contenu de la cellule |
| Ctrl + Z | Annule la dernière action |
| Ctrl + S | Enregistre |
| Ctrl + ; | Inscrit la date du jour |

### La poignée de recopie

Le petit carré situé en bas à droite de la cellule active s'appelle la **poignée de recopie**. On la fait glisser pour recopier un contenu ou prolonger une série : « janvier » donne février, mars, avril ; 10 et 20 sélectionnés ensemble donnent 30, 40, 50. Un double-clic sur la poignée recopie d'un coup jusqu'au bas du tableau.

## III. La mise en forme

Un tableau bien présenté se comprend sans explication. Les outils se trouvent dans l'onglet **Accueil**.

| Besoin | Outil |
|---|---|
| Distinguer les titres | Gras, couleur de remplissage |
| Placer un titre sur tout le tableau | Fusionner et centrer |
| Faire tenir un texte long | Renvoyer à la ligne automatiquement |
| Lire les montants | Format Nombre avec séparateur de milliers, ou Monétaire |
| Afficher un taux | Format Pourcentage |
| Séparer les cases | Bordures |
| Ajuster une colonne | Double-clic sur la limite entre deux lettres |

### Le format change l'affichage, pas la valeur

C'est l'idée la plus importante du chapitre. Tapez 12,3456 et choisissez deux décimales : la cellule affiche 12,35, mais la barre de formule montre toujours 12,3456. Les calculs utilisent la **vraie** valeur. De même, 20 % est le nombre 0,2 habillé autrement, et une date est un nombre de jours.

Voilà pourquoi une facture peut afficher 10,33 + 10,33 = 20,67. Les deux montants valent 10,334 ; leur somme, 20,668, s'arrondit à 20,67. Le tableur ne se trompe pas : il affiche des arrondis. Nous verrons au chapitre suivant la fonction qui arrondit vraiment.

### La mise en forme conditionnelle

Elle colore les cellules selon une **règle** : stock inférieur à 10 en rouge, facture en retard en orange. La couleur change toute seule avec la valeur. Dans la quincaillerie, Hajar voit d'un regard les articles à commander.

## IV. Organiser les feuilles et les lignes

- **Renommer** une feuille : double-clic sur l'onglet. « Stock mars » vaut mieux que « Feuil3 ».
- **Insérer** une ligne : clic droit sur le numéro de la ligne, puis Insertion. La nouvelle ligne se place **au-dessus**.
- **Figer les volets** (onglet Affichage) : les titres restent visibles quand on fait défiler un long tableau.
- **Déplacer ou copier** une feuille : clic droit sur l'onglet. Pratique pour refaire chaque mois le même modèle.

Attention à la différence entre **effacer** et **supprimer**. La touche Suppr vide le contenu de la cellule, mais garde son format. La commande Supprimer retire la cellule elle-même et décale ses voisines.

## V. Imprimer un tableau lisible

1. Choisir l'**orientation** : paysage pour un tableau large.
2. Définir la **zone d'impression**, pour ne pas imprimer les brouillons.
3. **Ajuster** à une page en largeur.
4. Répéter la **ligne de titres** sur chaque page.
5. Ajouter un **en-tête** ou un pied de page : nom de l'entreprise, numéro de page, date.
6. Vérifier avec l'**aperçu**, puis imprimer ou enregistrer en **PDF**.

Le PDF est la bonne solution pour envoyer un document à un client : la mise en page ne bouge pas et les formules ne sont pas modifiables.

## VI. Le tableau de Hajar, étape par étape

| | A | B | C | D |
|---|---|---|---|---|
| **1** | Stock au 31 mars | | | |
| **3** | Référence | Article | Quantité | Prix d'achat |
| **4** | 0012 | Marteau | 24 | 45,00 |
| **5** | 0013 | Tournevis | 8 | 18,50 |
| **6** | 0014 | Mètre ruban | 31 | 22,00 |

- Colonne A en format **Texte**, avant la saisie, pour garder les zéros.
- Titre fusionné et centré sur A1:D1, en gras.
- Ligne 3 en gras avec un fond clair ; volets figés sous cette ligne.
- Colonne D au format Nombre, deux décimales.
- Règle conditionnelle sur C4:C6 : rouge si la valeur est inférieure à 10. Le tournevis se colore.

En dix minutes, le cahier est devenu un outil. Il reste à lui apprendre à calculer.

## VII. Les bonnes habitudes

- Une information par cellule : le prénom et le nom dans **deux** colonnes.
- Une seule ligne de titres, sans ligne vide au milieu des données : les tris et les filtres en dépendent.
- Pas de cellules fusionnées à l'intérieur du tableau.
- Un nom de fichier parlant, comme stock-2026-03.xlsx, et une copie ailleurs que sur l'ordinateur.

## VIII. Questions que l'on se pose au début

**Pourquoi ma date affiche-t-elle 46 096 ?** Parce que le tableur enregistre les dates sous forme de nombres de jours. Le contenu est bon ; seul le format est mauvais. Choisissez le format Date et la date réapparaît. Cette façon de compter a un avantage : on peut soustraire deux dates pour obtenir un nombre de jours, par exemple le retard d'une facture.

**J'ai deux feuilles identiques à remplir. Faut-il tout taper deux fois ?** Non. Cliquez sur le premier onglet, maintenez Ctrl et cliquez sur le second : les deux feuilles forment un groupe, et ce que vous tapez dans l'une s'écrit dans l'autre. N'oubliez pas de dissocier le groupe ensuite, sinon vous modifierez les deux sans le voir.

**Comment recopier seulement l'apparence d'un tableau ?** Avec le pinceau « Reproduire la mise en forme », dans l'onglet Accueil. Il copie les couleurs, les bordures et les formats de nombre, sans toucher aux contenus.

**Comment éviter qu'un collègue efface mes formules ?** L'onglet Révision permet de protéger la feuille. Seules les cellules que vous avez déverrouillées restent modifiables.
`,
    exercices: md`
### Exercice 1 — Références

1. Quelle est la référence de la cellule située à l'intersection de la colonne D et de la ligne 7 ?
2. Combien de cellules contient la plage B2:D5 ?
3. Que doit-on taper en premier pour saisir une formule ?

<details><summary>Voir le corrigé</summary>

1. **D7**.
2. 3 colonnes (B, C, D) × 4 lignes (2 à 5) = **12 cellules**.
3. Le signe **=**.

</details>

### Exercice 2 — Mise en forme d'une facture

Vous saisissez une facture dans Excel. Indiquez l'outil à utiliser pour : a) centrer le titre « FACTURE » sur les colonnes A à E ; b) afficher les montants avec 2 décimales et « DH » ; c) afficher le taux de TVA sous la forme 20 % ; d) encadrer le tableau.

<details><summary>Voir le corrigé</summary>

a) **Fusionner et centrer** ; b) format **Monétaire** (ou Nombre avec 2 décimales et le symbole DH) ; c) format **Pourcentage** ; d) **Bordures** (toutes les bordures).

</details>

### Exercice 3 — Repérer les erreurs de saisie

Dans la colonne « Montant », on lit : 1250 (à droite) ; 300 DH (à gauche) ; 45.50 (à gauche) ; 980 (à droite). Le total affiché en bas est 2 230.

1. Pourquoi le total est-il faux ?
2. Quel est le bon total ? Que faut-il corriger ?

<details><summary>Voir le corrigé</summary>

1. Les contenus alignés à gauche sont des **textes** ; ils n'ont pas été additionnés. Le tableur a calculé 1 250 + 980 = 2 230.
2. Il faut taper 300 (et afficher DH avec un format monétaire) et 45,50 avec une virgule. Total : 1 250 + 300 + 45,50 + 980 = **2 575,50 DH**.

</details>

### Exercice 4 — Valeur et affichage

La cellule B2 contient 7,456 et B3 contient 2,546. Les deux sont affichées avec une décimale.

1. Que voit-on dans B2 et dans B3 ?
2. B4 calcule la somme, avec le même format. Que voit-on ? Expliquez l'écart.

<details><summary>Voir le corrigé</summary>

1. 7,5 et 2,5.
2. La somme réelle est 10,002, affichée **10,0** : ici, elle correspond aux nombres affichés. Mais si B2 valait 7,44 et B3 2,54, on lirait 7,4 et 2,5, et la somme 9,98 s'afficherait 10,0 au lieu de 9,9. Le format arrondit seulement l'**affichage** ; le calcul garde toutes les décimales.

</details>

### Exercice 5 — Plages et séries

1. Combien de cellules contient la plage C3:F12 ?
2. On sélectionne A1 (qui contient 5) et A2 (qui contient 10), puis on tire la poignée jusqu'en A6. Que contient A6 ?
3. On tape « lundi » en B1 et on tire jusqu'en B4. Que lit-on en B4 ?

<details><summary>Voir le corrigé</summary>

1. Colonnes C, D, E, F : 4. Lignes 3 à 12 : 10. Total : **40** cellules.
2. La série avance de 5 en 5 : 5, 10, 15, 20, 25, **30**.
3. **jeudi**.

</details>

### Exercice 6 — Préparer un fichier clients

Un magasin de Tétouan veut un fichier : nom, prénom, téléphone, ICE, ville, date du premier achat, crédit accordé. Proposez les colonnes, le format de chacune et trois réglages qui facilitent la lecture et l'impression.

<details><summary>Voir le corrigé</summary>

- **Colonnes** : Nom, Prénom, Ville (Standard ou Texte) ; Téléphone et ICE (**Texte**, pour garder les zéros) ; Date du premier achat (**Date**) ; Crédit accordé (**Nombre** ou Monétaire, deux décimales).
- **Lecture** : volets figés sous la ligne de titres ; règle conditionnelle colorant les crédits supérieurs à un plafond.
- **Impression** : orientation paysage, ligne de titres répétée sur chaque page.

</details>
`,
    resume: md`
## L'essentiel — Prise en main et mise en forme

- **Classeur** (.xlsx), **feuilles**, **cellules** ; référence : colonne puis ligne (B4).
- **Plage** : A1:D10, du coin supérieur gauche au coin inférieur droit.
- Texte à **gauche**, nombres et dates à **droite** : un bon test de saisie.
- Une **formule** commence par le signe =.
- Téléphone et ICE : format **Texte** avant la saisie.
- **Poignée de recopie** : recopie et séries.
- Le **format** change l'affichage, pas la valeur.
- **Mise en forme conditionnelle** : couleur selon une règle.
- **Figer les volets** : garder les titres visibles.
- **Impression** : orientation, zone d'impression, ajustement, aperçu, PDF.
`,
    qcm: [
      { q: "La cellule située colonne C, ligne 8, s'appelle :", choix: ["8C", "C8", "C:8", "C-8"], bonne: 1, explication: "Colonne d'abord, ligne ensuite." },
      { q: "Par défaut, un nombre s'aligne :", choix: ["à gauche", "au centre", "en haut", "à droite"], bonne: 3, explication: "Un nombre aligné à gauche a sans doute été lu comme du texte." },
      { q: "Quel signe commence une formule ?", choix: ["=", "+ obligatoirement", "#", ":"], bonne: 0, explication: "Sans le signe =, le tableur lit un texte." },
      { q: "Pour garder le zéro initial d'un numéro de téléphone, on choisit le format :", choix: ["Nombre", "Monétaire", "Texte", "Pourcentage"], bonne: 2, explication: "Un nombre ne garde pas les zéros placés devant." },
      { q: "La plage B2:C5 contient :", choix: ["4 cellules", "8 cellules", "7 cellules", "10 cellules"], bonne: 1, explication: "2 colonnes × 4 lignes." },
      { q: "On affiche 3,14159 avec deux décimales. La valeur utilisée dans les calculs est :", choix: ["3,14159", "3,14", "3", "3,2"], bonne: 0, explication: "Le format ne change que l'affichage." },
      { q: "Pour colorer en rouge les stocks faibles automatiquement, on utilise :", choix: ["les bordures", "la fusion", "le tri", "la mise en forme conditionnelle"], bonne: 3, explication: "La couleur suit une règle." },
      { q: "La touche F2 sert à :", choix: ["enregistrer", "imprimer", "modifier le contenu de la cellule", "fermer le fichier"], bonne: 2, explication: "Elle ouvre la cellule en modification." },
      { q: "Pour garder les titres visibles en faisant défiler, on :", choix: ["fige les volets", "fusionne les cellules", "protège la feuille", "imprime en paysage"], bonne: 0, explication: "Commande de l'onglet Affichage." },
      { q: "Une série de cellules contient 3 et 6. Recopiée, elle continue par :", choix: ["6, 6", "9, 12", "3, 6", "7, 8"], bonne: 1, explication: "Le pas est de 3." },
      { q: "Quel format convient pour envoyer un tableau à un client sans risque de modification ?", choix: [".xlsx", ".txt", ".csv", "PDF"], bonne: 3, explication: "La présentation est figée." },
      { q: "La touche Suppr appliquée à une cellule :", choix: ["supprime la ligne", "supprime la feuille", "efface le contenu et garde le format", "efface seulement le format"], bonne: 2, explication: "La cellule reste en place." },
    ],
  },

  "formules-et-fonctions-de-calcul": {
    cours: md`
## Introduction

Le prix du ciment augmente de 4 %. Un entrepreneur de Settat a trente devis en cours. S'il a tapé les résultats à la main, il doit tout refaire. S'il a écrit des **formules**, il change une seule cellule et les trente devis se recalculent. Toute la puissance du tableur tient dans cette différence.

La règle d'or est donc : **on ne tape jamais un résultat que le tableur peut calculer**.

## I. Écrire une formule

Une formule commence par = et combine des références, des nombres et des opérateurs.

| Opérateur | Rôle | Exemple |
|---|---|---|
| + et − | Additionner, soustraire | <code>=B2+C2</code> |
| \* | Multiplier | <code>=B2\*C2</code> |
| / | Diviser | <code>=B2/C2</code> |
| ^ | Élever à une puissance | <code>=B2^2</code> |
| & | Coller deux textes | <code>=A2&amp;" "&amp;B2</code> |

Les **priorités** sont celles des mathématiques : puissances, puis multiplications et divisions, enfin additions et soustractions. <code>=10+2\*5</code> donne 20 ; <code>=(10+2)\*5</code> donne 60. En cas de doute, ajoutez des parenthèses.

Pour écrire une référence, **cliquez** sur la cellule au lieu de la taper : vous éviterez les fautes de frappe.

## II. Recopier : références relatives et absolues

### La référence relative

B2 signifie en réalité « la cellule située à telle distance de moi ». Quand on recopie la formule vers le bas, la référence **suit** : <code>=B2\*C2</code> devient <code>=B3\*C3</code>, puis <code>=B4\*C4</code>. C'est ce que l'on veut dans presque tous les cas.

### La référence absolue

Quand une valeur unique, comme un taux, se trouve dans une seule cellule, il faut l'empêcher de bouger. On ajoute un dollar devant la lettre et devant le numéro : <code>&#36;F&#36;1</code>. La touche **F4** place les dollars automatiquement.

| Écriture | Recopiée vers le bas | Recopiée vers la droite |
|---|---|---|
| <code>B2</code> | <code>B3</code> | <code>C2</code> |
| <code>&#36;B&#36;2</code> | <code>&#36;B&#36;2</code> | <code>&#36;B&#36;2</code> |
| <code>&#36;B2</code> | <code>&#36;B3</code> | <code>&#36;B2</code> |
| <code>B&#36;2</code> | <code>B&#36;2</code> | <code>C&#36;2</code> |

Les deux dernières lignes sont des références **mixtes** : le dollar bloque ce qui se trouve juste **après** lui.

### Comment voir qu'il manque un dollar ?

La première ligne est juste et les suivantes affichent 0 ou des valeurs étranges. C'est le signe typique : la formule de la deuxième ligne regarde la cellule F2, vide, au lieu de F1.

## III. Les fonctions

Une **fonction** est un calcul prêt à l'emploi : <code>=NOM(arguments)</code>. Dans la version française, le **point-virgule** sépare les arguments et les **deux-points** désignent une plage.

| Fonction | Résultat |
|---|---|
| <code>=SOMME(B2:B10)</code> | Total de la plage |
| <code>=MOYENNE(C2:C20)</code> | Moyenne |
| <code>=MAX(D2:D30)</code> et <code>=MIN(D2:D30)</code> | Plus grande et plus petite valeur |
| <code>=NB(B2:B50)</code> | Nombre de cellules contenant un **nombre** |
| <code>=NBVAL(A2:A50)</code> | Nombre de cellules **non vides** |
| <code>=ARRONDI(E2;2)</code> | Valeur arrondie à deux décimales |
| <code>=ABS(B2)</code> | Valeur sans son signe |
| <code>=AUJOURDHUI()</code> | Date du jour |

**Deux-points ou point-virgule ?** <code>=SOMME(B2:B10)</code> additionne neuf cellules ; <code>=SOMME(B2;B10)</code> n'en additionne que deux. Un seul caractère change tout le résultat.

**Cellule vide ou zéro ?** MOYENNE ignore les cellules vides mais compte les zéros. Pour un élève absent, laissez la cellule vide ; si vous tapez 0, la moyenne de la classe baisse.

**Arrondir pour de vrai.** ARRONDI modifie la valeur, contrairement au format d'affichage. On l'utilise pour les montants de TVA, afin que le total imprimé soit égal à la somme des lignes imprimées.

## IV. Comprendre les messages d'erreur

| Message | Signification | Que faire ? |
|---|---|---|
| #DIV/0! | Division par zéro ou par une cellule vide | Vérifier le diviseur |
| #NOM? | Nom de fonction inconnu | Corriger l'orthographe : SOMME, pas SOME |
| #VALEUR! | Texte dans un calcul | Chercher un « 250 DH » tapé à la main |
| #REF! | La cellule utilisée a été supprimée | Annuler, ou refaire la formule |
| ###### | La colonne est trop étroite | L'élargir : il n'y a **pas** d'erreur |

La **référence circulaire** est un cas à part : la formule de D7 utilise D7 elle-même. Cela arrive quand on écrit le total **dans** la plage additionnée. Le tableur affiche un avertissement.

Un message d'erreur est une bonne nouvelle : il prévient. Le vrai danger est le résultat faux qui s'affiche sans message. Faites donc toujours un calcul de contrôle, de tête, sur une ligne.

## V. Trois tableaux de gestion

### 1. La facture

Le taux de TVA est en F1.

| Colonne | Formule en ligne 4 |
|---|---|
| Montant HT | <code>=B4\*C4</code> |
| TVA | <code>=ARRONDI(D4\*&#36;F&#36;1;2)</code> |
| Montant TTC | <code>=D4+E4</code> |

### 2. Les parts en pourcentage

Trois magasins ont vendu pour 120 000, 200 000 et 80 000 DH (B2 à B4). Le total est en B5 : <code>=SOMME(B2:B4)</code>. La part du premier magasin s'écrit en C2 : <code>=B2/&#36;B&#36;5</code>, au format Pourcentage. On recopie : 30 %, 50 %, 20 %. Contrôle : la somme des parts fait 100 %.

### 3. Le tableau d'amortissement

Une machine coûte 120 000 DH (B1) et s'amortit en 5 ans (B2). Le tableau commence en ligne 5, avec l'année en colonne A.

| Colonne | Première ligne (5) | Ligne suivante (6), à recopier |
|---|---|---|
| Annuité (B) | <code>=&#36;B&#36;1/&#36;B&#36;2</code> | <code>=&#36;B&#36;1/&#36;B&#36;2</code> |
| Cumul (C) | <code>=B5</code> | <code>=C5+B6</code> |
| Valeur nette (D) | <code>=&#36;B&#36;1-C5</code> | <code>=&#36;B&#36;1-C6</code> |

L'annuité vaut 24 000 DH. La valeur nette passe de 96 000 à 72 000, 48 000, 24 000, puis 0. Un résultat nul la dernière année prouve que le tableau est juste. Changez la durée en B2 et tout se recalcule.

## VI. Évolutions et pourcentages

- **Taux de variation** de B2 à C2 : <code>=(C2-B2)/B2</code>, au format Pourcentage. Sans les parenthèses, le tableur calculerait C2 moins 1.
- **Augmenter** un prix de 4 % : <code>=B2\*(1+4%)</code>.
- **Retrouver le HT** à partir d'un TTC avec une TVA de 20 % : <code>=D2/(1+20%)</code>. Enlever 20 % du TTC serait faux : pour 1 200 DH TTC, on obtiendrait 960 au lieu de 1 000.

## VII. Construire un tableau solide

1. Placez les **données** (taux, prix, durées) dans des cellules à part, avec leur nom.
2. N'écrivez aucun nombre « caché » dans les formules : préférez une référence à un taux écrit en dur.
3. Écrivez **une** formule juste, puis recopiez-la.
4. Testez avec un exemple facile, dont vous connaissez la réponse.
5. Vérifiez la dernière ligne : c'est souvent là que la plage de la SOMME s'arrête trop tôt.

## VIII. Un devis complet, calculé de deux façons

L'entrepreneur de Settat prépare un devis pour un mur de clôture. La hausse du ciment est placée en F1 (4 %) et la TVA en F2 (20 %).

| | A | B (Quantité) | C (Ancien prix) | D (Nouveau prix) | E (Montant HT) |
|---|---|---|---|---|---|
| **4** | Ciment (sac) | 60 | 75,00 | 78,00 | 4 680,00 |
| **5** | Sable (m³) | 8 | 180,00 | 180,00 | 1 440,00 |
| **6** | Briques (unité) | 900 | 2,50 | 2,50 | 2 250,00 |
| **7** | Total HT | | | | 8 370,00 |

- D4 : <code>=C4\*(1+&#36;F&#36;1)</code> donne 78 DH. Pour le sable et les briques, le prix ne change pas : D5 contient <code>=C5</code>.
- E4 : <code>=B4\*D4</code>, recopiée jusqu'en E6.
- E7 : <code>=SOMME(E4:E6)</code>.
- TVA : <code>=ARRONDI(E7\*&#36;F&#36;2;2)</code>, soit 1 674 DH. Total TTC : 10 044 DH.

Le lendemain, le fournisseur annonce 6 % au lieu de 4 %. L'entrepreneur tape 6 % en F1. Le sac passe à 79,50 DH, le total HT à 8 460 DH et le TTC à 10 152 DH. Il n'a touché qu'à **une** cellule.

Avec la seconde façon, celle du débutant, il aurait tapé 78 dans la colonne des prix et 4 680 dans celle des montants. Le devis aurait le même aspect à l'écran et à l'impression. Mais, le lendemain, il aurait fallu corriger cinq nombres à la main, avec le risque d'en oublier un.

Pour reconnaître un tableau bien construit, cliquez sur un résultat et regardez la **barre de formule**. Si vous y voyez un nombre, le tableau est mort ; si vous y voyez une formule, il est vivant.
`,
    exercices: md`
### Exercice 1 — Facture

| | A | B | C | D | E | F |
|---|---|---|---|---|---|---|
| 1 | | | | | Taux TVA | 20 % |
| 3 | Article | Quantité | Prix unitaire | Montant HT | TVA | TTC |
| 4 | Chaises | 10 | 450 | | | |
| 5 | Tables | 4 | 1 200 | | | |
| 7 | Total | | | | | |

Écrivez les formules des cellules D4, E4, F4 (recopiables vers le bas) et D7.

<details><summary>Voir le corrigé</summary>

- **D4** : =B4\*C4
- **E4** : <code>=D4\*&#36;F&#36;1</code> (référence absolue au taux)
- **F4** : =D4+E4
- **D7** : =SOMME(D4:D5)

Résultats : D4 = 4 500 ; E4 = 900 ; F4 = 5 400 ; D5 = 4 800 ; D7 = 9 300.

</details>

### Exercice 2 — Statistiques d'une classe

Les notes de 30 élèves sont en C2:C31. Écrivez les formules pour obtenir : la moyenne, la note la plus haute, la note la plus basse, le nombre de notes saisies, la moyenne arrondie à 2 décimales.

<details><summary>Voir le corrigé</summary>

=MOYENNE(C2:C31) ; =MAX(C2:C31) ; =MIN(C2:C31) ; =NB(C2:C31) ; =ARRONDI(MOYENNE(C2:C31);2).

</details>

### Exercice 3 — Prévoir le résultat

A1 contient 6, A2 contient 4, A3 est vide, A4 contient le texte « stock ». Que donnent : (a) <code>=A1+A2\*2</code> ; (b) <code>=MOYENNE(A1:A3)</code> ; (c) <code>=NB(A1:A4)</code> ; (d) <code>=NBVAL(A1:A4)</code> ; (e) <code>=A1/A3</code> ; (f) <code>=A1+A4</code> ?

<details><summary>Voir le corrigé</summary>

(a) 6 + 8 = **14**. (b) La cellule vide est ignorée : (6 + 4)/2 = **5**. (c) **2** nombres. (d) **3** cellules non vides. (e) **#DIV/0!**, une cellule vide valant zéro. (f) **#VALEUR!**, car A4 est un texte.

</details>

### Exercice 4 — Recopier

La cellule D2 contient <code>=B2\*&#36;C&#36;1+B&#36;1</code>. Quelle formule obtient-on : (a) en D3 ; (b) en E2 ; (c) en E3 ?

<details><summary>Voir le corrigé</summary>

(a) En D3 (une ligne plus bas) : <code>=B3\*&#36;C&#36;1+B&#36;1</code>.

(b) En E2 (une colonne à droite) : <code>=C2\*&#36;C&#36;1+C&#36;1</code>.

(c) En E3 : <code>=C3\*&#36;C&#36;1+C&#36;1</code>.

</details>

### Exercice 5 — Corriger un collègue

Un tableau contient les prix HT en B2:B4 (100, 250, 400) et le taux de TVA, 20 %, en E1. En C2, votre collègue a écrit <code>=B2\*E1</code>, puis a recopié. Il obtient 20, 0 et 0.

1. Expliquez l'erreur.
2. Écrivez la bonne formule et donnez les trois résultats.
3. Écrivez en D2 la formule du prix TTC.

<details><summary>Voir le corrigé</summary>

1. E1 est une référence **relative** : en C3, la formule devient <code>=B3\*E2</code>, et E2 est vide.
2. <code>=B2\*&#36;E&#36;1</code> : 20, **50** et **80** DH.
3. <code>=B2+C2</code> : 120, 300 et 480 DH.

</details>

### Exercice 6 — Budget d'un club

Un club de lycée note ses recettes (B2:B5 : 1 500, 800, 450, 250) et ses dépenses (C2:C6 : 900, 400, 350, 200, 150).

1. Écrivez les formules du total des recettes (B8), du total des dépenses (C8) et du solde (B9).
2. Écrivez en D2 la part de la première dépense dans le total, recopiable vers le bas.
3. Donnez les valeurs affichées.

<details><summary>Voir le corrigé</summary>

1. <code>=SOMME(B2:B5)</code> ; <code>=SOMME(C2:C6)</code> ; <code>=B8-C8</code>.
2. <code>=C2/&#36;C&#36;8</code>, au format Pourcentage.
3. Recettes : **3 000** DH ; dépenses : **2 000** DH ; solde : **1 000** DH. Parts : 45 %, 20 %, 17,5 %, 10 %, 7,5 %, soit 100 % au total.

</details>
`,
    resume: md`
## L'essentiel — Formules et fonctions de calcul

- Ne jamais **taper** un résultat que le tableur peut calculer.
- **Priorités** : puissance, puis × et ÷, puis + et − ; parenthèses en cas de doute.
- **Relative** (<code>B2</code>) : elle suit la recopie.
- **Absolue** (<code>&#36;B&#36;2</code>) : elle reste fixe ; touche **F4**.
- **Mixte** : le dollar bloque ce qui le suit.
- **Fonctions** : SOMME, MOYENNE, MAX, MIN, NB, NBVAL, ARRONDI, AUJOURDHUI.
- Deux-points : **plage** ; point-virgule : **séparateur**.
- MOYENNE ignore les cellules vides, mais compte les zéros.
- Erreurs : #DIV/0!, #NOM?, #VALEUR!, #REF! ; ###### signifie colonne trop étroite.
- **Variation** : <code>=(C2-B2)/B2</code> ; **HT** : TTC divisé par 1 + taux.
`,
    qcm: [
      { q: "=4+6*2 affiche :", choix: ["20", "16", "12", "48"], bonne: 1, explication: "La multiplication passe avant l'addition." },
      { q: "=B2*C2 écrite en D2 et recopiée en D3 devient :", choix: ["=B2*C2", "=C2*D2", "=B3*C3", "=B2*C3"], bonne: 2, explication: "Les références relatives descendent d'une ligne." },
      { q: "Pour figer complètement la cellule F1 dans une formule recopiée, il faut un dollar :", choix: ["devant la lettre et devant le chiffre", "devant la lettre seulement", "après le chiffre", "au début de la formule"], bonne: 0, explication: "La référence devient absolue." },
      { q: "La touche qui fait passer d'une référence relative à une référence absolue est :", choix: ["F1", "F2", "F12", "F4"], bonne: 3, explication: "Plusieurs appuis font défiler les quatre écritures." },
      { q: "=SOMME(A1;A5) additionne :", choix: ["cinq cellules", "deux cellules", "quatre cellules", "une colonne entière"], bonne: 1, explication: "Le point-virgule sépare deux arguments." },
      { q: "Le message #NOM? indique :", choix: ["une division par zéro", "une colonne étroite", "une cellule supprimée", "un nom de fonction mal écrit"], bonne: 3, explication: "Par exemple SOME au lieu de SOMME." },
      { q: "Une cellule affiche ######. Il faut :", choix: ["élargir la colonne", "refaire la formule", "supprimer la ligne", "changer de feuille"], bonne: 0, explication: "La valeur est juste, mais elle ne tient pas dans la colonne." },
      { q: "NBVAL compte :", choix: ["les nombres seulement", "les cellules vides", "les cellules non vides", "les textes seulement"], bonne: 2, explication: "NB, lui, ne compte que les nombres." },
      { q: "Le montant HT d'un prix de 600 DH TTC, avec une TVA de 20 %, est :", choix: ["500 DH", "480 DH", "580 DH", "720 DH"], bonne: 0, explication: "600 / 1,20 = 500." },
      { q: "Quelle formule donne le taux de variation de B2 à C2 ?", choix: ["=C2-B2/B2", "=(C2-B2)/C2", "=C2/B2", "=(C2-B2)/B2"], bonne: 3, explication: "On divise l'écart par la valeur de départ." },
      { q: "Les notes 10, 14 et une cellule vide ont pour MOYENNE :", choix: ["8", "12", "24", "une erreur"], bonne: 1, explication: "La cellule vide est ignorée." },
      { q: "On écrit =SOMME(D2:D7) dans la cellule D7. On obtient :", choix: ["le bon total", "#DIV/0!", "une référence circulaire", "#NOM?"], bonne: 2, explication: "La cellule D7 s'utilise elle-même." },
    ],
  },

  "fonctions-logiques-et-de-recherche": {
    cours: md`
## Introduction

Chaque fin de mois, Nabil calcule les primes de quarante vendeurs à Tanger. La règle est simple : 1 000 DH si l'objectif est atteint, rien sinon. Il lit chaque ligne, décide, tape. Au vingtième vendeur, il se trompe. Or une règle que l'on peut **énoncer** est une règle que le tableur peut **appliquer**, quarante fois ou quarante mille, sans fatigue.

Les fonctions logiques prennent des décisions ; les fonctions de recherche vont chercher une information dans un autre tableau. Ensemble, elles couvrent l'essentiel du travail de bureau.

## I. La fonction SI

<code>=SI(condition;valeur si vrai;valeur si faux)</code>

La **condition** est une comparaison à laquelle on répond par vrai ou faux.

| Signe | Sens |
|---|---|
| = | égal à |
| <code>&lt;&gt;</code> | différent de |
| <code>&gt;</code> et <code>&lt;</code> | strictement supérieur, strictement inférieur |
| <code>&gt;=</code> et <code>&lt;=</code> | supérieur ou égal, inférieur ou égal |

**Exemples.**

- <code>=SI(C2&gt;=10;"Admis";"Ajourné")</code>
- <code>=SI(D2&gt;10000;D2\*5%;0)</code> : remise de 5 % au-delà de 10 000 DH.
- <code>=SI(B2="";"";B2\*C2)</code> : si B2 est vide, on n'affiche rien, au lieu d'un zéro inutile.

Un **texte** se met entre guillemets. Un **nombre**, jamais : <code>"500"</code> serait un texte et ne s'additionnerait pas.

### Le mot de l'énoncé décide du signe

« **Au moins** 10 000 » s'écrit <code>&gt;=10000</code>. « **Plus de** 10 000 » s'écrit <code>&gt;10000</code>. Pour savoir si vous avez choisi le bon signe, testez la valeur **limite** : que doit-il se passer exactement à 10 000 ?

## II. Plus de deux cas : les SI imbriqués

Mention au baccalauréat, avec la moyenne en C2 :

<code>=SI(C2&gt;=16;"Très bien";SI(C2&gt;=14;"Bien";SI(C2&gt;=12;"Assez bien";SI(C2&gt;=10;"Passable";"Ajourné"))))</code>

Le tableur lit de gauche à droite et **s'arrête à la première condition vraie**. Avec 14,5 : la première est fausse, la deuxième est vraie, donc « Bien ». C'est pourquoi il est inutile d'écrire « et inférieur à 16 ».

L'**ordre** est capital. Si l'on commençait par <code>C2&gt;=10</code>, un élève ayant 17 recevrait « Passable ». Règle pratique : du plus **grand** seuil au plus petit avec <code>&gt;=</code>, ou du plus petit au plus grand avec <code>&lt;</code>. Comptez aussi les parenthèses : autant de fermantes à la fin que de SI.

## III. Combiner des conditions : ET, OU

- **ET** est vrai si **toutes** les conditions sont vraies.
- **OU** est vrai si **au moins une** l'est.

Prime de 500 DH pour les salariés qui ont au moins 5 ans d'ancienneté (B) **et** une note d'au moins 3 (C) :

<code>=SI(ET(B2&gt;=5;C2&gt;=3);500;0)</code>

Livraison gratuite si le client habite Casablanca **ou** si la commande dépasse 1 000 DH :

<code>=SI(OU(B2="Casablanca";C2&gt;1000);0;50)</code>

L'erreur classique consiste à écrire <code>10&lt;=C2&lt;=20</code>. Le tableur ne comprend pas l'encadrement ; il faut <code>ET(C2&gt;=10;C2&lt;=20)</code>.

## IV. Compter et additionner sous condition

Prenons les ventes de la semaine.

| | A (Vendeur) | B (Ville) | C (Montant) |
|---|---|---|---|
| **2** | Amine | Rabat | 4 000 |
| **3** | Sara | Fès | 6 500 |
| **4** | Amine | Fès | 3 000 |
| **5** | Khalid | Rabat | 2 500 |
| **6** | Sara | Rabat | 5 000 |

| Question | Formule | Résultat |
|---|---|---|
| Combien de ventes à Rabat ? | <code>=NB.SI(B2:B6;"Rabat")</code> | 3 |
| Total des ventes à Rabat ? | <code>=SOMME.SI(B2:B6;"Rabat";C2:C6)</code> | 11 500 |
| Moyenne des ventes de Sara ? | <code>=MOYENNE.SI(A2:A6;"Sara";C2:C6)</code> | 5 750 |
| Combien de ventes d'au moins 4 000 DH ? | <code>=NB.SI(C2:C6;"&gt;=4000")</code> | 3 |

Dans SOMME.SI, la première plage est celle où l'on **teste**, la seconde celle que l'on **additionne**. Les deux doivent avoir la même hauteur. Le critère avec un signe se met entre guillemets. Pour utiliser un seuil placé en E1, on colle les deux morceaux : <code>=NB.SI(C2:C6;"&gt;="&amp;E1)</code>.

## V. RECHERCHEV : consulter un catalogue

<code>=RECHERCHEV(valeur cherchée;table;numéro de colonne;FAUX)</code>

Imaginez que vous cherchez un numéro dans un répertoire : vous descendez la colonne des noms, vous trouvez la ligne, vous vous déplacez vers la droite. La fonction fait exactement cela.

| | H (Code) | I (Désignation) | J (Prix) |
|---|---|---|---|
| **2** | P10 | Clavier | 120 |
| **3** | P20 | Souris | 80 |
| **4** | P30 | Écran | 1 450 |

Le code commandé est en A2. Le prix s'obtient par <code>=RECHERCHEV(A2;&#36;H&#36;2:&#36;J&#36;4;3;FAUX)</code>. Si A2 contient P20, le résultat est 80.

**Quatre règles.**

1. La valeur cherchée doit se trouver dans la **première** colonne de la table.
2. Le numéro de colonne se compte **dans la table** : J est la troisième colonne, pas la dixième.
3. La table est en référence **absolue**, sinon elle glisse à la recopie.
4. **FAUX** demande une correspondance exacte : c'est ce qu'il faut pour un code.

Si le code n'existe pas, le tableur affiche #N/A. On peut écrire un message plus clair : <code>=SIERREUR(RECHERCHEV(A2;&#36;H&#36;2:&#36;J&#36;4;3;FAUX);"Code inconnu")</code>.

## VI. RECHERCHEV avec un barème

Avec **VRAI**, la fonction cherche la **tranche** : elle retient la plus grande valeur inférieure ou égale à celle que l'on cherche. La première colonne doit être triée en ordre croissant.

| Chiffre d'affaires à partir de | Taux de commission |
|---|---|
| 0 | 2 % |
| 50 000 | 3 % |
| 100 000 | 5 % |

Pour 72 000 DH, la fonction s'arrête à 50 000 et renvoie 3 %. Cette solution est plus claire que trois SI imbriqués, et le barème peut changer sans que l'on touche aux formules. Les versions récentes proposent aussi **RECHERCHEX**, qui n'oblige plus à placer la valeur cherchée dans la première colonne.

## VII. La facture automatique

| Colonne | Formule en ligne 2 |
|---|---|
| A — Code | saisi à la main |
| B — Quantité | saisie à la main |
| C — Désignation | <code>=SI(A2="";"";RECHERCHEV(A2;&#36;H&#36;2:&#36;J&#36;4;2;FAUX))</code> |
| D — Prix | <code>=SI(A2="";0;RECHERCHEV(A2;&#36;H&#36;2:&#36;J&#36;4;3;FAUX))</code> |
| E — Montant | <code>=B2\*D2</code> |
| F — Remise | <code>=SI(E2&gt;=1000;E2\*5%;0)</code> |

L'employé ne tape plus que deux informations. Pour P30 et une quantité de 2 : désignation « Écran », prix 1 450, montant 2 900, remise 145, net 2 755 DH.

## VIII. Quand le résultat surprend

- **#N/A** : code absent, ou espace invisible après le code.
- **Un prix faux mais plausible** : FAUX a été oublié ; la fonction a pris une valeur approchée.
- **Toujours la même réponse** : une condition trop large est placée en premier dans les SI.
- **#NOM?** : guillemets oubliés autour d'un texte, comme dans <code>=SI(A2&gt;5;Oui;Non)</code>.

## IX. Traduire une règle en formule : la méthode

Un cinéma de Marrakech applique ces tarifs : 30 DH pour les moins de 12 ans, 40 DH pour les étudiants, 60 DH pour les autres. Le mercredi, tout le monde paie 35 DH, sauf les enfants, qui gardent leur tarif. L'âge est en A2, le statut en B2, le jour en C2.

**1. Reformuler avec « si… sinon ».** Si l'âge est inférieur à 12, alors 30. Sinon, si c'est mercredi, alors 35. Sinon, si le statut est « étudiant », alors 40. Sinon, 60.

**2. Vérifier l'ordre.** L'enfant passe en premier, puisque son tarif ne change jamais. Le mercredi vient avant le statut étudiant, puisqu'il s'applique aussi aux étudiants.

**3. Écrire.**

<code>=SI(A2&lt;12;30;SI(C2="mercredi";35;SI(B2="étudiant";40;60)))</code>

**4. Tester les cas limites.**

| Âge | Statut | Jour | Résultat attendu |
|---|---|---|---|
| 11 | élève | mercredi | 30 |
| 12 | élève | lundi | 60 |
| 20 | étudiant | mercredi | 35 |
| 20 | étudiant | jeudi | 40 |

La deuxième ligne pose une vraie question : est-il normal qu'un élève de 12 ans paie 60 DH ? La formule respecte la règle ; c'est peut-être la règle qu'il faut revoir. Traduire une consigne pour une machine oblige à voir ce qu'elle avait d'imprécis, et c'est souvent l'étape la plus utile du travail.

**5. Penser à la suite.** Si les prix changent chaque année, placez 30, 35, 40 et 60 dans quatre cellules et utilisez leurs références.
`,
    exercices: md`
### Exercice 1 — Commission des vendeurs

Le CA de chaque vendeur est en colonne C (à partir de C2). La commission est de 3 % si le CA est inférieur à 100 000 DH, de 5 % sinon.

1. Écrivez la formule de la commission en D2.
2. Écrivez la formule qui compte les vendeurs ayant dépassé 100 000 DH (plage C2:C21).

<details><summary>Voir le corrigé</summary>

1. =SI(C2<100000;C2\*3%;C2\*5%)
2. =NB.SI(C2:C21;">100000")

</details>

### Exercice 2 — RECHERCHEV et barème

Un barème de remise est placé en H2:I5 : 0 → 0 % ; 5 000 → 2 % ; 20 000 → 5 % ; 50 000 → 8 %. Le montant de la commande est en B2.

1. Écrivez la formule qui donne le taux de remise.
2. Quel taux obtient une commande de 27 500 DH ?

<details><summary>Voir le corrigé</summary>

1. <code>=RECHERCHEV(B2;&#36;H&#36;2:&#36;I&#36;5;2;VRAI)</code> (recherche par tranches, première colonne triée).
2. 27 500 est compris entre 20 000 et 50 000 → **5 %**.

</details>

### Exercice 3 — Lire une formule

D2 contient <code>=SI(ET(B2&gt;=18;C2="oui");"Accepté";"Refusé")</code>. Donnez le résultat pour : (a) B2 = 20 et C2 = oui ; (b) B2 = 18 et C2 = non ; (c) B2 = 17 et C2 = oui. Que deviennent les résultats si l'on remplace ET par OU ?

<details><summary>Voir le corrigé</summary>

Avec **ET** : (a) Accepté ; (b) Refusé ; (c) Refusé.

Avec **OU** : une condition suffit. (a) Accepté ; (b) Accepté, car 18 est au moins égal à 18 ; (c) Accepté, car C2 vaut « oui ».

</details>

### Exercice 4 — Trouver l'erreur

Le barème est : moins de 5 000 DH, 0 % ; de 5 000 à moins de 20 000, 3 % ; à partir de 20 000, 6 %. Un stagiaire écrit <code>=SI(B2&gt;=5000;3%;SI(B2&gt;=20000;6%;0%))</code>.

1. Quel taux obtient une commande de 30 000 DH ? Pourquoi ?
2. Corrigez la formule.

<details><summary>Voir le corrigé</summary>

1. **3 %** : la première condition est déjà vraie, donc la seconde n'est jamais lue.
2. <code>=SI(B2&gt;=20000;6%;SI(B2&gt;=5000;3%;0%))</code>. Pour 30 000 DH, on obtient bien 6 %.

</details>

### Exercice 5 — Interroger un tableau

Un tableau de 200 factures contient le client (A2:A201), la ville (B2:B201), le montant (C2:C201) et l'état « payée » ou « impayée » (D2:D201). Écrivez les formules qui donnent : (a) le nombre de factures impayées ; (b) le montant total impayé ; (c) la part de l'impayé dans le total ; (d) le montant moyen des factures d'Agadir.

<details><summary>Voir le corrigé</summary>

(a) <code>=NB.SI(D2:D201;"impayée")</code>

(b) <code>=SOMME.SI(D2:D201;"impayée";C2:C201)</code>

(c) <code>=SOMME.SI(D2:D201;"impayée";C2:C201)/SOMME(C2:C201)</code>, au format Pourcentage.

(d) <code>=MOYENNE.SI(B2:B201;"Agadir";C2:C201)</code>

</details>

### Exercice 6 — La paie des vendeurs

Le salaire fixe est de 4 000 DH. La commission dépend du chiffre d'affaires, en C2, selon le barème placé en H2:I4 (0 : 2 % ; 50 000 : 3 % ; 100 000 : 5 %). Une prime de 600 DH est versée si le chiffre d'affaires dépasse 80 000 DH **et** si le vendeur n'a aucune absence (D2).

1. Écrivez les formules du taux (E2), de la commission (F2), de la prime (G2) et du salaire brut, à placer en K2.
2. Calculez le salaire d'un vendeur ayant réalisé 90 000 DH sans absence.

<details><summary>Voir le corrigé</summary>

1. E2 : <code>=RECHERCHEV(C2;&#36;H&#36;2:&#36;I&#36;4;2;VRAI)</code>. F2 : <code>=C2\*E2</code>. G2 : <code>=SI(ET(C2&gt;80000;D2=0);600;0)</code>. K2 : <code>=4000+F2+G2</code> ; mieux encore, placer le fixe dans une cellule et y faire référence.
2. Taux 3 %, commission 2 700 DH, prime 600 DH : 4 000 + 2 700 + 600 = **7 300 DH**.

</details>
`,
    resume: md`
## L'essentiel — Fonctions logiques et de recherche

- **SI** : condition, valeur si vrai, valeur si faux.
- **Texte** entre guillemets ; nombre sans guillemets.
- « Au moins » : <code>&gt;=</code> ; « plus de » : <code>&gt;</code> ; tester la valeur limite.
- **SI imbriqués** : le tableur s'arrête à la première condition vraie ; l'ordre compte.
- **ET** : toutes les conditions ; **OU** : au moins une.
- **NB.SI** compte ; **SOMME.SI** additionne ; **MOYENNE.SI** fait la moyenne.
- **RECHERCHEV** : valeur, table, numéro de colonne, FAUX ou VRAI.
- **FAUX** : correspondance exacte ; **VRAI** : tranches, première colonne triée.
- La table se met en référence **absolue**.
- **#N/A** : valeur introuvable ; SIERREUR affiche un message clair.
`,
    qcm: [
      { q: "=SI(8>=10;\"A\";\"B\") affiche :", choix: ["A", "8", "B", "VRAI"], bonne: 2, explication: "La condition est fausse." },
      { q: "« Au moins 500 » s'écrit :", choix: [">=500", ">500", "<=500", "=500"], bonne: 0, explication: "La valeur 500 est acceptée." },
      { q: "ET(3>1;2>5) est :", choix: ["vrai", "3", "une erreur", "faux"], bonne: 3, explication: "La seconde condition est fausse." },
      { q: "OU(3>1;2>5) est :", choix: ["faux", "vrai", "2", "une erreur"], bonne: 1, explication: "Une condition vraie suffit." },
      { q: "Pour compter les clients de Meknès, on utilise :", choix: ["SOMME", "NBVAL", "NB.SI", "RECHERCHEV"], bonne: 2, explication: "On compte selon un critère." },
      { q: "Dans RECHERCHEV, la valeur cherchée doit être :", choix: ["dans la première colonne de la table", "dans la dernière colonne", "n'importe où", "dans une autre feuille"], bonne: 0, explication: "La fonction descend la première colonne." },
      { q: "Pour chercher un code article exact, le dernier argument est :", choix: ["VRAI", "FAUX", "1", "vide"], bonne: 1, explication: "FAUX impose une correspondance exacte." },
      { q: "RECHERCHEV affiche #N/A. Cela signifie :", choix: ["division par zéro", "colonne trop étroite", "formule mal orthographiée", "valeur introuvable"], bonne: 3, explication: "Le code n'est pas dans la première colonne." },
      { q: "Barème : 0 → 1 % ; 10 000 → 2 % ; 30 000 → 4 %. Avec VRAI, 25 000 donne :", choix: ["2 %", "4 %", "1 %", "#N/A"], bonne: 0, explication: "La plus grande valeur inférieure ou égale à 25 000 est 10 000." },
      { q: "Pour tester si C2 est compris entre 5 et 9, on écrit :", choix: ["5<=C2<=9", "OU(C2>=5;C2<=9)", "ET(C2>=5;C2<=9)", "SI(5;9)"], bonne: 2, explication: "Les deux conditions doivent être vraies." },
      { q: "Dans SOMME.SI, la dernière plage est celle que l'on :", choix: ["teste", "additionne", "trie", "compte"], bonne: 1, explication: "La première plage est celle du critère." },
      { q: "=SI(A1>5;Oui;Non) affiche #NOM? parce que :", choix: ["A1 est vide", "5 est trop petit", "il manque une parenthèse", "les textes ne sont pas entre guillemets"], bonne: 3, explication: "Sans guillemets, le tableur cherche un nom défini." },
    ],
  },

  "graphiques-et-tableaux-de-synthese": {
    cours: md`
## Introduction

Voici les ventes mensuelles d'une librairie d'Oujda, en milliers de DH : 42, 38, 40, 36, 30, 28, 25, 34, 95, 60, 44, 48. Que remarquez-vous ? Il faut relire la liste pour répondre. Sur un graphique, la réponse saute aux yeux : un pic énorme en septembre, à la rentrée. Le bon graphique montre en deux secondes ce qu'un tableau cache.

Le second outil de ce chapitre, le **tableau croisé dynamique**, répond à une autre difficulté : résumer des centaines de lignes en un petit tableau lisible.

## I. Choisir le graphique d'après la question

On ne choisit pas un graphique parce qu'il est joli. On part de la **question** posée.

| Question | Graphique |
|---|---|
| Qui vend le plus ? (comparer) | **Histogramme** (colonnes) |
| Même question, avec des noms longs | **Barres** horizontales |
| Comment les ventes évoluent-elles ? (temps) | **Courbe** |
| Quelle part chaque charge représente-t-elle ? (total) | **Secteurs** |
| La publicité fait-elle vendre ? (lien entre deux grandeurs) | **Nuage de points** |

### Les limites du camembert

Le graphique en secteurs ne fonctionne que si les valeurs forment un **tout**. Quatre catégories se lisent bien ; douze deviennent illisibles. Et il ne peut pas montrer une évolution. Quand deux parts sont proches, comme 24 % et 26 %, l'œil ne les distingue pas : préférez l'histogramme.

## II. Créer un graphique

1. **Sélectionnez** les données, titres compris. Pour deux colonnes éloignées, maintenez la touche Ctrl.
2. Onglet **Insertion**, puis type de graphique.
3. Donnez un **titre** qui dit ce que l'on regarde : « Ventes mensuelles 2025, en milliers de DH », et non « Graphique 1 ».
4. Ajoutez les titres des **axes** et l'unité.
5. Gardez la **légende** s'il y a plusieurs séries ; supprimez-la s'il n'y en a qu'une.
6. Placez-le près du tableau, ou sur sa propre feuille.

Le graphique reste **lié** aux données : si une valeur change, il se redessine.

### Les parties d'un graphique

| Élément | Rôle |
|---|---|
| Titre | Annoncer le sujet |
| Axe des abscisses | Porter les catégories ou le temps |
| Axe des ordonnées | Porter les valeurs, avec l'unité |
| Série | L'ensemble des valeurs d'une même couleur |
| Légende | Associer chaque couleur à une série |
| Étiquettes de données | Afficher les valeurs sur les colonnes ou les parts |

## III. Un graphique peut tromper

Deux magasins vendent pour 98 000 et 102 000 DH. Si l'axe vertical commence à **0**, les colonnes se ressemblent : l'écart est d'environ 4 %. S'il commence à **97 000**, la seconde colonne paraît cinq fois plus haute que la première. Les chiffres sont exacts, l'impression est fausse.

Devant un graphique, dans un journal comme dans un rapport, prenez trois habitudes :

- regarder où **commence** l'axe ;
- lire l'**unité** (DH, milliers, millions) ;
- vérifier la **période** : une courbe qui ne montre que les bons mois raconte une autre histoire.

Quand vous présentez un travail, faites donc partir l'axe de zéro pour un histogramme.

## IV. Trier et filtrer

Prenons une liste propre : une ligne de titres, une vente par ligne, aucune ligne vide.

**Trier**, c'est changer l'**ordre** des lignes : du plus grand montant au plus petit, ou par ville puis par date. Toutes les lignes restent visibles. Cliquez **une** cellule du tableau avant de trier ; si vous sélectionnez une seule colonne, vous risquez de séparer les noms de leurs montants.

**Filtrer**, c'est **cacher** les lignes qui ne répondent pas au critère. Onglet Données, Filtrer, puis la flèche de la colonne. Les lignes masquées existent toujours : la fonction SOMME continue de les additionner. La fonction <code>=SOUS.TOTAL(9;D2:D200)</code> ne prend en compte que les lignes que le filtre laisse visibles.

**Sous-totaux** : après un tri par ville, la commande Sous-total insère un total à chaque changement de ville. Sans tri préalable, le résultat est inutilisable.

## V. Le tableau croisé dynamique

Un **TCD** résume une longue liste en croisant deux critères ou plus. Partons de ces huit ventes.

| Vendeur | Ville | Produit | Montant |
|---|---|---|---|
| Imane | Rabat | Livres | 500 |
| Imane | Rabat | Cahiers | 200 |
| Anas | Fès | Livres | 700 |
| Anas | Fès | Cahiers | 300 |
| Imane | Fès | Livres | 400 |
| Anas | Rabat | Livres | 600 |
| Imane | Rabat | Livres | 300 |
| Anas | Rabat | Cahiers | 100 |

### Création

1. Cliquez dans la liste.
2. **Insertion**, puis **Tableau croisé dynamique**, sur une nouvelle feuille.
3. Faites glisser chaque champ dans une **zone**.

| Zone | Ce que l'on y place | Ici |
|---|---|---|
| Lignes | Le critère présenté verticalement | Vendeur |
| Colonnes | Le critère présenté horizontalement | Produit |
| Valeurs | Le champ à calculer | Montant (somme) |
| Filtres | Un critère général | Ville |

### Résultat

| Somme de Montant | Cahiers | Livres | Total |
|---|---|---|---|
| Anas | 400 | 1 300 | 1 700 |
| Imane | 200 | 1 200 | 1 400 |
| **Total** | **600** | **2 500** | **3 100** |

Aucune formule n'a été écrite. Contrôle : la somme des huit montants est bien 3 100.

En choisissant « Rabat » dans le filtre, on obtient 700 pour Anas et 1 000 pour Imane. Le classement s'inverse ! Anas vend plus au total, mais Imane domine à Rabat. Voilà le genre d'information qu'une simple liste ne montre pas.

### Trois réglages utiles

- **Changer le calcul** : somme, **nombre** ou moyenne. Si le TCD affiche des 1, 2, 3 au lieu de montants, il compte les lignes au lieu de les additionner, souvent parce que la colonne contient du texte.
- **Afficher en pourcentage** du total : Anas réalise 54,8 % des ventes.
- **Regrouper les dates** par mois ou par trimestre.

Un TCD ne se met **pas** à jour tout seul quand la liste change : il faut cliquer sur **Actualiser**. C'est sa grande différence avec un graphique ou une formule.

## VI. Du fichier à la décision

La librairie d'Oujda possède 900 lignes de ventes. Sa gérante veut décider combien de personnes recruter pour la rentrée.

1. **Nettoyer** la liste : dates reconnues, villes écrites toujours de la même façon. « Oujda » et « oujda centre » formeraient deux lignes différentes dans le TCD.
2. **Résumer** avec un TCD : mois en lignes, montant en valeurs.
3. **Représenter** avec une courbe : la saison apparaît.
4. **Conclure** en une phrase : « Septembre réalise 18 % des ventes de l'année ; je recrute deux personnes du 25 août au 30 septembre. »

Le calcul se vérifie avec les chiffres de l'introduction : le total annuel est de 520, et 95 divisé par 520 donne 18,3 %.

La quatrième étape est la plus importante. Un tableau ou un graphique sans phrase de conclusion laisse le lecteur faire le travail à votre place.

## VII. Trois présentations du même résultat

Reprenons les huit ventes et imaginons trois diapositives.

**Première diapositive** : la liste complète, en petits caractères. Le public lit, additionne, se perd. Il n'écoute plus.

**Deuxième diapositive** : le TCD, avec les totaux. L'information est exacte et complète. Elle convient à un rapport écrit que l'on consulte à son rythme.

**Troisième diapositive** : un histogramme à deux colonnes par vendeur, une pour Rabat et une pour Fès, avec ce titre : « Anas vend plus à Fès, Imane à Rabat ». Le message passe en trois secondes.

Aucune de ces présentations n'est mauvaise en soi ; chacune répond à un usage différent. La liste sert à **vérifier**, le tableau à **étudier**, le graphique à **convaincre**. Dans un exposé, montrez le graphique et gardez le tableau pour répondre aux questions.

## VIII. Le graphique croisé dynamique

En cliquant dans un TCD puis sur **Graphique croisé dynamique**, on obtient un graphique relié au tableau. Changez le filtre de « Rabat » à « Fès » : le tableau et le graphique changent ensemble. C'est très pratique en réunion, quand quelqu'un demande : « Et si l'on regarde seulement les cahiers ? »

## IX. Vérifier avant de montrer

- Le total du TCD est-il égal à la SOMME de la liste d'origine ? Sinon, une ligne ajoutée en bas n'est pas comprise dans la plage.
- Les villes et les produits apparaissent-ils une seule fois chacun ? Un doublon révèle une faute de frappe.
- L'unité et la période sont-elles écrites ?
- Un camarade qui n'a pas vu les données comprend-il le graphique sans votre aide ?
`,
    exercices: md`
### Exercice 1 — Choisir le graphique

Quel type de graphique choisir pour représenter : a) l'évolution du CA mensuel d'une entreprise sur 12 mois ; b) la répartition des charges (personnel 45 %, achats 35 %, autres 20 %) ; c) la comparaison des ventes de 5 vendeurs ?

<details><summary>Voir le corrigé</summary>

a) **Courbe** ; b) **Secteurs** ; c) **Histogramme**.

</details>

### Exercice 2 — Tableau croisé dynamique

Une liste de ventes comporte les colonnes : Date, Vendeur, Ville, Produit, Montant. On veut obtenir le total des ventes par vendeur (en lignes) et par produit (en colonnes), avec la possibilité de choisir la ville.

Indiquez où placer chaque champ du TCD.

<details><summary>Voir le corrigé</summary>

- **Lignes** : Vendeur ;
- **Colonnes** : Produit ;
- **Valeurs** : Somme de Montant ;
- **Filtres** : Ville.

</details>

### Exercice 3 — Refuser un mauvais graphique

Un élève représente par des secteurs la température moyenne des douze mois de l'année à Ifrane.

1. Pourquoi ce choix est-il mauvais ?
2. Quel graphique proposez-vous, et que mettez-vous sur chaque axe ?

<details><summary>Voir le corrigé</summary>

1. Les secteurs montrent les **parts d'un total**. Additionner des températures n'a aucun sens, et douze parts seraient illisibles.
2. Une **courbe** : les mois en abscisses, la température en degrés en ordonnées, avec le titre « Température moyenne mensuelle à Ifrane ».

</details>

### Exercice 4 — Trier ou filtrer ?

Indiquez l'outil adapté : (a) afficher seulement les factures impayées ; (b) voir les dix plus grosses ventes en haut de la liste ; (c) obtenir le total des ventes de chaque ville à la suite des lignes de cette ville ; (d) ranger les élèves par ordre alphabétique.

<details><summary>Voir le corrigé</summary>

(a) **Filtre** sur la colonne État. (b) **Tri** décroissant sur le montant. (c) Tri par ville, puis **Sous-total**. (d) **Tri** croissant (de A à Z) sur le nom.

</details>

### Exercice 5 — Construire le TCD à la main

À partir des huit ventes du cours, dressez le tableau croisé qui donne la somme des montants par **ville** (lignes) et par **vendeur** (colonnes), avec les totaux. Quelle ville vend le plus ?

<details><summary>Voir le corrigé</summary>

| Somme de Montant | Anas | Imane | Total |
|---|---|---|---|
| Fès | 1 000 | 400 | 1 400 |
| Rabat | 700 | 1 000 | 1 700 |
| **Total** | **1 700** | **1 400** | **3 100** |

**Rabat** vend le plus, avec 1 700 DH, soit 54,8 % du total.

</details>

### Exercice 6 — Lire avec esprit critique

Un graphique annonce : « Nos ventes explosent ! » Les colonnes montrent 2024 et 2025. L'axe vertical commence à 480 000 DH ; la colonne de 2024 atteint 490 000 et celle de 2025 atteint 510 000.

1. Calculez la hausse réelle en pourcentage.
2. Combien de fois la seconde colonne paraît-elle plus haute ?
3. Que conseillez-vous ?

<details><summary>Voir le corrigé</summary>

1. (510 000 − 490 000) / 490 000 = **4,1 %** environ.
2. Hauteurs visibles : 10 000 et 30 000. La seconde paraît **trois fois** plus haute.
3. Faire commencer l'axe à **zéro**, ou écrire le taux de 4,1 % sur le graphique, et choisir un titre neutre : « Ventes annuelles, en DH ».

</details>
`,
    resume: md`
## L'essentiel — Graphiques et tableaux de synthèse

- Partir de la **question** : comparer, suivre dans le temps, répartir, relier.
- **Histogramme** : comparer ; **courbe** : évolution ; **secteurs** : parts d'un total ; **nuage de points** : lien entre deux grandeurs.
- Un graphique complet a un titre, des axes nommés, une unité.
- Vérifier où **commence** l'axe vertical.
- **Trier** : changer l'ordre ; **filtrer** : cacher des lignes.
- SOMME additionne aussi les lignes masquées ; SOUS.TOTAL suit le filtre.
- **Sous-totaux** : trier d'abord.
- **TCD** : zones Lignes, Colonnes, Valeurs, Filtres.
- **Actualiser** le TCD après chaque modification de la liste.
- Toujours terminer par une **phrase de conclusion**.
`,
    qcm: [
      { q: "Pour montrer l'évolution des ventes sur 12 mois, on choisit :", choix: ["des secteurs", "une courbe", "un nuage de points", "un filtre"], bonne: 1, explication: "Elle relie les valeurs dans le temps." },
      { q: "Le graphique en secteurs convient pour :", choix: ["la répartition d'un total", "une évolution", "un lien entre deux grandeurs", "vingt catégories"], bonne: 0, explication: "Les parts doivent former un tout." },
      { q: "Filtrer une liste, c'est :", choix: ["la trier", "supprimer des lignes", "la copier", "masquer les lignes hors critère"], bonne: 3, explication: "Les lignes masquées ne sont pas supprimées." },
      { q: "Avant d'utiliser la commande Sous-total, il faut :", choix: ["filtrer", "fusionner", "trier la liste", "créer un graphique"], bonne: 2, explication: "Les lignes d'un même groupe doivent se suivre." },
      { q: "Dans un TCD, le montant à additionner se place dans la zone :", choix: ["Valeurs", "Lignes", "Colonnes", "Filtres"], bonne: 0, explication: "C'est la zone des calculs." },
      { q: "Les données d'un TCD ont changé. Il faut :", choix: ["le refaire entièrement", "Actualiser", "fermer le fichier", "ne rien faire"], bonne: 1, explication: "La mise à jour n'est pas automatique." },
      { q: "Un axe vertical qui ne commence pas à zéro :", choix: ["est interdit", "rend les chiffres faux", "réduit les écarts", "peut exagérer les écarts"], bonne: 3, explication: "L'impression visuelle est déformée." },
      { q: "Pour comparer le CA de six vendeurs, le plus lisible est :", choix: ["une courbe", "un nuage de points", "un histogramme", "un TCD vide"], bonne: 2, explication: "On compare des hauteurs." },
      { q: "Un TCD affiche 1, 2, 3 au lieu de montants. Probablement, il :", choix: ["compte les lignes", "est protégé", "trie les données", "affiche des pourcentages"], bonne: 0, explication: "Il faut choisir « Somme » dans la zone Valeurs." },
      { q: "La légende est utile surtout quand il y a :", choix: ["une seule série", "un titre", "plusieurs séries", "peu de données"], bonne: 2, explication: "Elle associe chaque couleur à une série." },
      { q: "Pour étudier le lien entre publicité et ventes, on choisit :", choix: ["des secteurs", "un nuage de points", "des sous-totaux", "un tri"], bonne: 1, explication: "Chaque point réunit deux grandeurs." },
      { q: "Les villes « Fès » et « Fes » dans une liste :", choix: ["sont réunies par le TCD", "provoquent #REF!", "empêchent le tri", "donnent deux lignes dans le TCD"], bonne: 3, explication: "Il faut écrire chaque nom toujours de la même façon." },
    ],
  },

  "creation-et-parametrage-d-un-dossier": {
    cours: md`
## Introduction

Un comptable de Kénitra enregistre à la main une facture d'achat. Il l'écrit au journal, puis reporte chaque montant au grand livre, puis additionne les comptes pour la balance. Trois copies de la même information, donc trois occasions de se tromper. Avec un **logiciel de comptabilité**, il saisit la facture **une seule fois** ; le reste se fait tout seul.

Le programme prend pour exemple **Sage SAARI Comptabilité**, devenu Sage 100 Comptabilité, très répandu dans les entreprises et les fiduciaires marocaines. Les noms des menus varient un peu d'une version à l'autre. La démarche, elle, reste la même dans tous les logiciels.

## I. Ce que fait le logiciel, et ce qu'il ne fait pas

| Le logiciel fait | Le comptable fait |
|---|---|
| Les reports au grand livre | Choisir les bons comptes |
| Les totaux et les soldes | Vérifier que la facture est réelle et correcte |
| Le contrôle débit = crédit | Décider du traitement d'un cas particulier |
| La balance et les états de synthèse | Analyser les résultats |
| La recherche d'une écriture | Classer et conserver les pièces |

Le contrôle d'équilibre ne détecte pas tout. Si l'on enregistre une facture d'électricité dans le compte des fournitures de bureau, l'écriture est équilibrée, donc acceptée, et pourtant fausse. Le logiciel garantit l'**arithmétique**, pas le **raisonnement**.

## II. Les menus

| Menu | On y va pour… |
|---|---|
| **Fichier** | Créer ou ouvrir un dossier, sauvegarder, modifier les paramètres de la société |
| **Édition** | Copier, coller, rechercher |
| **Structure** | Préparer : plan comptable, plan tiers, codes journaux, taux de taxes, banques |
| **Traitement** | Travailler : saisie, lettrage, rapprochement, clôture |
| **État** | Obtenir : journaux, grand livre, balance, bilan, CPC |

Un moyen simple de retenir l'ordre : on **structure**, on **traite**, on **édite** les **états**. Si vous hésitez entre deux menus, demandez-vous si vous préparez, si vous travaillez ou si vous consultez.

## III. Réunir les informations avant de créer

Le dossier est la « maison comptable » de l'entreprise : un dossier par société. Avant d'ouvrir l'assistant, rassemblez les renseignements suivants.

| Information | Où la trouver ? |
|---|---|
| Raison sociale et forme juridique | Statuts |
| Adresse, activité | Registre du commerce |
| Numéro du registre du commerce (RC) | Extrait du registre |
| Identifiant fiscal (IF) et taxe professionnelle | Documents de l'administration fiscale |
| **ICE** (15 chiffres) | Attestation, factures |
| Numéro d'affiliation à la CNSS | Documents de la CNSS |
| Dates de l'exercice | Statuts ou choix de l'entreprise |

L'**ICE**, identifiant commun de l'entreprise, est le même pour toutes les administrations et figure sur les factures. Une erreur d'un seul chiffre se retrouverait sur tous les documents.

## IV. Créer le dossier : l'assistant pas à pas

**Fichier → Nouveau** lance un assistant.

1. **Le fichier.** On choisit son nom et son emplacement. Un nom clair évite les confusions : ATLAS_MEUBLES plutôt que TEST2.
2. **La société.** On saisit les coordonnées et les identifiants. Ils seront imprimés en tête des états.
3. **L'exercice.** On indique la date de début et la date de fin. Pour la plupart des entreprises marocaines, il va du 1ᵉʳ janvier au 31 décembre. Une société créée en cours d'année a un premier exercice plus court : du 15 mai au 31 décembre, par exemple.
4. **La longueur des comptes.** On choisit le nombre de chiffres des comptes généraux. Avec 8 caractères, le compte 5141 devient 51410000.
5. **La monnaie.** On choisit le dirham (MAD), avec deux décimales.
6. **Le plan comptable.** On part d'un plan existant, conforme au CGNC, ou l'on commence avec un plan vide.

### Deux choix difficiles à corriger

La **longueur des comptes** et les **dates de l'exercice** engagent tout le dossier. Avec une longueur de 4, impossible de distinguer deux banques : 51410001 pour l'une, 51410002 pour l'autre. Avec un exercice qui commence à la mauvaise date, le logiciel refusera des écritures valables. Relisez ces deux écrans avant de valider.

## V. Régler les paramètres

Après la création, les paramètres de la société (menu Fichier) permettent de compléter ou de modifier :

- l'**identification** : un changement d'adresse, par exemple ;
- les **exercices** : l'ajout du suivant à la fin de l'année ;
- les **options de saisie** : numérotation des pièces, contrôle des dates ;
- les **formats** des montants et des quantités ;
- les **utilisateurs** : chacun son mot de passe et ses droits.

### À chacun ses droits

Dans une entreprise, tout le monde ne doit pas pouvoir tout faire. L'aide-comptable saisit ; le chef comptable modifie et clôture ; le directeur consulte. Cette séparation protège l'entreprise contre les erreurs et contre la fraude. Elle protège aussi l'employé : son nom reste attaché aux seules écritures qu'il a passées.

## VI. Sauvegarder

Un disque dur peut tomber en panne, un ordinateur peut être volé. Un dossier perdu en novembre représente onze mois de travail.

La règle des professionnels est facile à retenir : **trois** copies, sur **deux** supports différents, dont **une** hors des locaux.

| Fréquence | Copie | Support |
|---|---|---|
| Chaque soir | Dossier du jour | Disque externe |
| Chaque semaine | Dossier de la semaine | Espace en ligne sécurisé |
| Chaque clôture | Dossier définitif | Disque rangé dans un autre lieu |

Une sauvegarde que l'on n'a jamais essayé de **restaurer** n'est qu'un espoir. Faites un essai une fois par trimestre. La loi marocaine impose d'ailleurs de conserver les documents comptables et les pièces justificatives pendant **dix ans**.

## VII. Un cas complet : la coopérative Argan Souss

La coopérative est créée le 1ᵉʳ avril 2026 à Taroudant. Elle produit de l'huile d'argan. Elle a deux comptes bancaires.

| Écran | Saisie | Raison |
|---|---|---|
| Fichier | ARGAN_SOUSS | Nom court et reconnaissable |
| Forme juridique | Coopérative | Figure dans les statuts |
| Exercice | 01/04/2026 au 31/12/2026 | Premier exercice de neuf mois |
| Longueur des comptes | 8 | Deux banques à distinguer |
| Monnaie | MAD | Tenue en dirhams |

La présidente aura un accès en consultation ; la comptable, un accès complet. Première sauvegarde : le jour même, avant toute saisie. Le dossier est prêt, mais encore vide de comptes et de journaux. C'est l'objet du chapitre suivant.

## VIII. Les erreurs du débutant

- Créer un nouveau dossier **chaque année**. Un même dossier contient plusieurs exercices ; on ajoute simplement le suivant.
- Mélanger deux sociétés dans un dossier, parce qu'elles ont le même propriétaire.
- Travailler avec le mot de passe d'un collègue.
- Enregistrer la sauvegarde sur le **même** disque que le dossier.

## IX. Passer du papier au logiciel : une transition préparée

Une menuiserie de Khémisset tient ses comptes sur papier depuis douze ans. Le patron achète un logiciel et veut l'utiliser dès demain. Sa comptable lui propose plutôt un calendrier.

**Première semaine.** Elle crée le dossier, règle les paramètres et prépare la liste des comptes vraiment utilisés : sur les 400 du plan officiel, l'entreprise en emploie 60.

**Deuxième semaine.** Elle saisit un **mois déjà terminé**, dont elle connaît les résultats. Elle compare la balance du logiciel avec celle du cahier. Une différence de 900 DH apparaît : une facture avait été oubliée sur le cahier.

**Pendant deux mois**, elle tient les deux systèmes en parallèle. C'est un travail double, mais limité dans le temps. Quand les deux balances concordent deux fois de suite, le cahier est rangé aux archives.

Pourquoi tant de prudence ? Parce qu'une erreur de paramétrage découverte en décembre oblige à reprendre toute l'année. Découverte en janvier, elle coûte une heure.

Le meilleur moment pour changer est le **premier jour d'un exercice** : les comptes de charges et de produits sont vides, et il suffit de reprendre les soldes du bilan.

## X. Logiciel installé ou logiciel en ligne ?

| | Installé sur l'ordinateur | En ligne |
|---|---|---|
| Accès | Depuis le poste de travail | Depuis tout appareil connecté |
| Connexion internet | Pas nécessaire | Indispensable |
| Sauvegarde | À la charge de l'entreprise | Assurée par le fournisseur, à vérifier dans le contrat |
| Paiement | Licence, puis mises à jour | Abonnement mensuel |

Aucune solution n'est meilleure pour tout le monde. Un commerce situé dans une zone mal couverte préférera un logiciel installé ; un cabinet dont les clients sont dispersés choisira souvent un logiciel en ligne. Dans les deux cas, l'entreprise reste **responsable** de ses comptes et de leur conservation.
`,
    exercices: md`
### Exercice 1 — Informations de création

L'entreprise « Atlas Meubles SARL », Casablanca, commence son exercice le 1ᵉʳ janvier 2026. Listez les informations à saisir lors de la création du dossier.

<details><summary>Voir le corrigé</summary>

Nom du fichier (ex. ATLASMEUBLES) ; raison sociale : Atlas Meubles ; forme juridique : SARL ; adresse à Casablanca ; activité : fabrication et vente de meubles ; identifiants (IF, ICE, RC, CNSS) ; exercice du 01/01/2026 au 31/12/2026 ; longueur des comptes ; monnaie : dirham.

</details>

### Exercice 2 — Menus

Dans quel menu trouve-t-on : a) la création d'un compte fournisseur ; b) la saisie des factures d'achat ; c) l'impression de la balance ; d) la sauvegarde ?

<details><summary>Voir le corrigé</summary>

a) **Structure** (plan tiers) ; b) **Traitement** (saisie par pièce ou des journaux) ; c) **État** ; d) **Fichier**.

</details>

### Exercice 3 — Le logiciel accepte-t-il ?

Pour chaque cas, dites si le logiciel bloque la saisie et si l'écriture est correcte : (a) débit 1 200, crédit 1 000 ; (b) une facture de carburant enregistrée dans le compte des loyers, débit et crédit égaux ; (c) une facture datée de mars 2025, alors que l'exercice ouvert commence en janvier 2026.

<details><summary>Voir le corrigé</summary>

(a) **Bloquée** : l'écriture est déséquilibrée. (b) **Acceptée**, mais **fausse** : seul le comptable peut voir l'erreur de compte. (c) **Bloquée** : la date est hors de l'exercice.

</details>

### Exercice 4 — Fixer l'exercice et les comptes

La société « Rif Transport SARL », de Nador, commence son activité le 10 juin 2026 et clôture chaque année le 31 décembre. Elle a trois comptes bancaires.

1. Quelles dates saisir pour le premier et le deuxième exercice ?
2. Une longueur de 4 chiffres suffit-elle ? Proposez trois numéros de compte.

<details><summary>Voir le corrigé</summary>

1. Premier exercice : du **10/06/2026 au 31/12/2026**. Deuxième : du **01/01/2027 au 31/12/2027**.
2. Non : les trois banques auraient le même numéro, 5141. Avec 8 chiffres : **51410001**, **51410002** et **51410003**.

</details>

### Exercice 5 — Un plan de sauvegarde

Une fiduciaire de Fès copie chaque vendredi ses dossiers sur le même ordinateur, dans un dossier nommé « copie ». Le jeudi, l'ordinateur tombe en panne.

1. Que perd-elle ?
2. Proposez une meilleure organisation.

<details><summary>Voir le corrigé</summary>

1. **Tout** : les dossiers et leur copie étaient sur le même disque. Même si la copie avait été récupérable, le travail fait depuis vendredi serait perdu.
2. Une copie **chaque soir** sur un disque externe, une copie **chaque semaine** dans un espace en ligne sécurisé, un disque conservé ailleurs, et un essai de **restauration** tous les trois mois.

</details>

### Exercice 6 — Répartir les droits

Une PME emploie une aide-comptable, un chef comptable et un directeur. Attribuez à chacun les droits adaptés parmi : saisir, modifier une écriture, clôturer un mois, consulter les états, créer un utilisateur. Justifiez en une phrase.

<details><summary>Voir le corrigé</summary>

- **Aide-comptable** : saisir et consulter.
- **Chef comptable** : saisir, modifier, clôturer, consulter ; créer un utilisateur si l'entreprise n'a pas de service informatique.
- **Directeur** : consulter les états.

Celui qui saisit n'est pas celui qui clôture : chaque travail est ainsi contrôlé par une **autre** personne.

</details>
`,
    resume: md`
## L'essentiel — Création et paramétrage d'un dossier

- On saisit **une fois** ; le logiciel fait les reports, les totaux et les états.
- Il contrôle l'**équilibre**, pas le choix du compte.
- **Structure** : préparer ; **Traitement** : saisir ; **État** : éditer ; **Fichier** : créer et sauvegarder.
- **Un dossier par société**, avec plusieurs exercices.
- **Création** : nom du fichier, société, exercice, longueur des comptes, monnaie, plan comptable.
- Identifiants : RC, IF, **ICE** (15 chiffres), CNSS.
- Premier exercice **plus court** si la société naît en cours d'année.
- Longueur des comptes : assez grande pour distinguer deux banques.
- **Droits** différents pour celui qui saisit et celui qui clôture.
- **Sauvegarde** : trois copies, deux supports, une hors des locaux ; conservation dix ans.
`,
    qcm: [
      { q: "Dans un logiciel comptable, une facture se saisit :", choix: ["trois fois", "une seule fois", "au journal puis au grand livre", "dans la balance"], bonne: 1, explication: "Les reports sont automatiques." },
      { q: "Le menu Structure sert à :", choix: ["créer les comptes et les journaux", "imprimer la balance", "saisir les factures", "sauvegarder"], bonne: 0, explication: "On y prépare le dossier." },
      { q: "Le menu État sert à :", choix: ["créer un tiers", "saisir une pièce", "clôturer un mois", "obtenir les journaux et la balance"], bonne: 3, explication: "On y édite les documents." },
      { q: "L'ICE compte :", choix: ["8 chiffres", "10 chiffres", "15 chiffres", "20 chiffres"], bonne: 2, explication: "C'est l'identifiant commun de l'entreprise." },
      { q: "Deux sociétés appartiennent à la même personne. Il faut :", choix: ["un seul dossier", "deux dossiers", "un dossier par mois", "un seul journal"], bonne: 1, explication: "Un dossier par société." },
      { q: "Le logiciel refuse une écriture quand :", choix: ["le débit est différent du crédit", "le libellé est court", "le client est nouveau", "le montant est élevé"], bonne: 0, explication: "Une écriture doit être équilibrée." },
      { q: "Une société est créée le 1er septembre et clôture le 31 décembre. Son premier exercice dure :", choix: ["12 mois", "8 mois", "3 mois", "4 mois"], bonne: 3, explication: "De septembre à décembre." },
      { q: "Avec une longueur de 8, le compte 5161 devient :", choix: ["00005161", "5161", "51610000", "51615161"], bonne: 2, explication: "On complète à droite avec des zéros." },
      { q: "Où faut-il garder la sauvegarde ?", choix: ["sur un autre support", "sur le même disque", "dans la corbeille", "dans la barre de formule"], bonne: 0, explication: "Une panne détruirait à la fois le dossier et sa copie." },
      { q: "Les documents comptables se conservent au Maroc pendant :", choix: ["1 an", "3 ans", "5 ans", "10 ans"], bonne: 3, explication: "C'est la durée légale de conservation." },
      { q: "Au début d'une nouvelle année, dans le même dossier, on :", choix: ["efface tout", "ajoute un nouvel exercice", "change l'ICE", "crée une nouvelle société"], bonne: 1, explication: "Un dossier contient plusieurs exercices." },
      { q: "Une facture est saisie dans le mauvais compte de charge, avec débit = crédit. Le logiciel :", choix: ["la refuse", "corrige le compte", "l'accepte", "efface la pièce"], bonne: 2, explication: "Il ne contrôle pas le choix du compte." },
    ],
  },

  "plan-comptable-journaux-et-tiers": {
    cours: md`
## Introduction

Vous venez d'emménager dans un appartement vide. Avant de ranger quoi que ce soit, il faut des armoires, des tiroirs et des étiquettes. Le dossier comptable créé au chapitre précédent est cet appartement vide. Le **plan comptable** fournit les tiroirs, les **codes journaux** fournissent les cahiers, et le **plan tiers** indique qui est qui.

Ces trois éléments se trouvent dans le menu **Structure**. Bien construits au départ, ils font gagner du temps à chaque saisie. Mal construits, ils obligent à corriger des centaines d'écritures.

## I. Le plan comptable

### Le numéro parle

Le CGNC range les comptes en classes. Le premier chiffre indique la famille.

| Classe | Contenu | Exemple |
|---|---|---|
| 1 | Financement permanent | 1111 Capital social |
| 2 | Actif immobilisé | 2340 Matériel de transport |
| 3 | Actif circulant | 3421 Clients |
| 4 | Passif circulant | 4411 Fournisseurs |
| 5 | Trésorerie | 5141 Banques |
| 6 | Charges | 6111 Achats de marchandises |
| 7 | Produits | 7111 Ventes de marchandises au Maroc |

Avec une longueur de 8 caractères, on complète par des zéros : 61110000. Les derniers chiffres servent à **détailler** : 61110001 pour les achats de tissu, 61110002 pour les achats de fil.

### La fiche d'un compte

**Structure → Plan comptable**, puis Ajouter.

| Zone | Rôle | Pour les fournisseurs |
|---|---|---|
| Numéro | Identifie le compte | 44110000 |
| Intitulé | Nom imprimé sur les états | Fournisseurs |
| Type | **Détail** : reçoit des écritures ; **Total** : regroupe | Détail |
| Nature | Charge, produit, client, fournisseur, banque… | Fournisseur |
| Lettrage | Permet de relier facture et règlement | Oui |
| Code taxe | TVA proposée à la saisie | Aucun |

Un compte de type **Total** ne se saisit jamais : il additionne les comptes de détail qu'il regroupe. Essayer d'y passer une écriture provoque un refus.

### Combien de comptes créer ?

Ni trop, ni trop peu. Un compte par marque de stylo rend la balance illisible. Un seul compte pour toutes les charges empêche de comprendre où part l'argent. Posez-vous la question : *aurai-je besoin de connaître ce montant à la fin du mois ?* Si oui, créez le compte.

## II. Les codes journaux

Un **journal** regroupe les opérations de même nature. Au lieu d'un énorme cahier, l'entreprise en a plusieurs, plus faciles à contrôler.

| Code | Intitulé | Type | On y enregistre |
|---|---|---|---|
| AC | Achats | Achats | Factures **reçues** des fournisseurs |
| VT | Ventes | Ventes | Factures **envoyées** aux clients |
| BQ | Banque | Trésorerie | Chèques, virements, frais bancaires |
| CA | Caisse | Trésorerie | Opérations en espèces |
| OD | Opérations diverses | Général | Paie, amortissements, régularisations |
| AN | À-nouveaux | Situation | Soldes repris au début de l'exercice |

### Le journal de trésorerie et sa contrepartie

Pour BQ et CA, on indique dans la fiche le **compte de trésorerie** : 5141 ou 5161. Quand on saisit le règlement d'un client, on ne tape que la ligne du client ; le logiciel propose la ligne de banque. Une entreprise qui a deux banques crée donc **deux** journaux, BQ1 et BQ2, chacun lié à son compte. Le rapprochement avec le relevé de chaque banque devient alors possible.

### Dans quel journal ?

Une question suffit : **quelle pièce ai-je en main ?** Une facture reçue va dans AC. Un avis de débit de la banque va dans BQ. Un bulletin de paie va dans OD. Attention au piège classique : un achat payé **comptant par chèque** donne deux pièces, donc deux écritures, la facture en AC et le chèque en BQ. Cette méthode permet de retrouver tous les achats au même endroit.

## III. Le plan tiers

Un **tiers** est une personne avec laquelle l'entreprise a une dette ou une créance : client, fournisseur, salarié.

### Un compte collectif, des comptes individuels

L'entreprise a 300 clients. Si elle créait 300 comptes dans son plan comptable, la balance ferait dix pages. Elle procède autrement :

- la comptabilité **générale** contient un seul compte **collectif**, 3421 Clients ;
- la comptabilité **auxiliaire** contient une fiche par client, reliée à ce compte.

| Compte tiers | Solde |
|---|---|
| CLBENNANI | 12 000 |
| CLHOTELATLAS | 35 500 |
| CLOMAR | 4 500 |
| **Compte collectif 3421** | **52 000** |

La somme des soldes individuels est toujours égale au solde du compte collectif. C'est un excellent contrôle.

### La fiche d'un tiers

**Structure → Plan tiers**. On y trouve :

- le **numéro**, avec un préfixe qui aide à s'y retrouver : CL pour les clients, FR pour les fournisseurs ;
- l'**intitulé**, le type et le **compte collectif** ;
- l'adresse, le téléphone, l'**ICE** et l'identifiant fiscal ;
- les **conditions de règlement** : trente jours, soixante jours, comptant ;
- un **plafond de crédit**, au-delà duquel le logiciel peut avertir.

Grâce aux conditions de règlement, le logiciel calcule la **date d'échéance** et prépare la liste des clients à relancer.

## IV. Les taux de taxes

**Structure → Taux de taxes** relie chaque taux de TVA à son compte.

| Code | Taux | Compte |
|---|---|---|
| TVA facturée | 20 % ou 10 % | 4455 État, TVA facturée |
| TVA sur charges | 20 % ou 10 % | 34552 État, TVA récupérable sur les charges |
| TVA sur immobilisations | 20 % | 34551 État, TVA récupérable sur les immobilisations |

À la saisie, on tape le montant HT ; le logiciel propose la TVA et le TTC. Il faut tout de même comparer avec la facture : certaines contiennent deux taux, ou une ligne exonérée.

## V. La reprise des soldes

Une entreprise qui quitte son cahier pour le logiciel n'arrive pas les mains vides. Elle doit saisir, dans le journal **AN**, les soldes du dernier bilan : capital, immobilisations, stocks, créances, dettes, banque. Cette écriture est équilibrée, puisqu'un bilan l'est toujours. Les comptes des classes 6 et 7 n'y figurent pas : charges et produits repartent de zéro à chaque exercice.

Pour les clients et les fournisseurs, on reprend le détail par tiers, et si possible facture par facture. Sinon, il sera impossible de savoir quelles factures anciennes restent à payer.

## VI. Exemple : l'atelier Zellige de Fès

L'atelier achète de l'argile chez Terres du Nord, vend des carreaux de zellige qu'il fabrique, et travaille avec deux banques.

- **Comptes** : 6121 Achats de matières premières (et non 6111, puisque l'argile est **transformée**), 7121 Ventes de biens produits au Maroc, 3421, 4411, 34552, 4455, 51410001, 51410002, 5161.
- **Journaux** : AC, VT, BQ1, BQ2, CA, OD, AN.
- **Tiers** : FRTERRESNORD, relié à 4411 ; un compte CL par client, relié à 3421.

Le choix entre 6111 et 6121 montre que le logiciel ne remplace pas les connaissances. Un commerçant revend en l'état ; un atelier transforme.

## VII. Suivre une facture à travers la structure

Pour comprendre à quoi sert chaque élément, suivons une facture. Le 9 mars, l'atelier Zellige vend des carreaux à l'hôtel Riad Salam pour 30 000 DH HT, TVA 20 %, payables à soixante jours.

1. **Le code journal VT** dit au logiciel qu'il s'agit d'une vente. Il propose le prochain numéro de pièce.
2. **Le compte tiers CLRIADSALAM** suffit : grâce à la fiche, le logiciel ajoute seul le compte collectif 3421.
3. **Les conditions de règlement** de la fiche donnent l'échéance : le 8 mai.
4. **Le compte 7121** porte un code taxe : le logiciel propose 6 000 DH de TVA et choisit le compte 4455.
5. **Le lettrage**, activé sur le compte 3421, permettra de relier le paiement à la facture.

L'employé a tapé quatre informations : la date, le client, le compte de vente et le montant HT. Tout le reste vient de la structure. Si la fiche du client indique trente jours au lieu de soixante, le logiciel relancera un client qui n'est pas en retard : voilà ce que coûte une fiche mal remplie.

## VIII. Garder un plan propre dans le temps

- **Un même client, une seule fiche.** « CLRIAD » et « CLRIADSALAM » pour le même hôtel, c'est une dette coupée en deux et une relance fausse. Cherchez toujours par l'ICE avant de créer une fiche.
- **Ne pas supprimer, mettre en sommeil.** Un compte qui a servi ne peut pas être supprimé : ses écritures seraient perdues. On le désactive, et il n'est plus proposé à la saisie.
- **Une règle écrite pour les codes.** Par exemple : CL ou FR, puis le nom sans espace, dix caractères au plus. Celui qui remplacera la comptable pendant ses congés saura quoi faire.
- **Une révision annuelle**, avant l'ouverture de l'exercice : comptes inutiles, coordonnées changées, conditions renégociées.
`,
    exercices: md`
### Exercice 1 — Créer la structure

L'entreprise vend des marchandises au client « Bennani » et achète auprès du fournisseur « Sotex ». Elle règle par banque et par caisse.

Indiquez : les comptes généraux à créer, les codes journaux et les comptes tiers.

<details><summary>Voir le corrigé</summary>

- **Comptes généraux** : 61110000 Achats de marchandises ; 71110000 Ventes de marchandises au Maroc ; 34210000 Clients ; 44110000 Fournisseurs ; 34552000 TVA récupérable sur charges ; 44550000 TVA facturée ; 51410000 Banques ; 51610000 Caisse.
- **Codes journaux** : AC (achats), VT (ventes), BQ (banque, compte 5141), CA (caisse, compte 5161), OD.
- **Tiers** : CLBENNANI (client, collectif 3421) ; FRSOTEX (fournisseur, collectif 4411).

</details>

### Exercice 2 — Compte collectif

Pourquoi utilise-t-on un compte collectif 3421 et un plan tiers au lieu de créer un compte général par client ?

<details><summary>Voir le corrigé</summary>

Pour garder un **plan comptable général court et lisible** (un seul compte Clients au bilan) tout en suivant le **détail** de chaque client dans la comptabilité auxiliaire : solde de chaque client, relances, lettrage des factures et des règlements.

</details>

### Exercice 3 — Dans quel journal ?

Indiquez le code journal : (a) facture reçue pour des marchandises ; (b) virement reçu d'un client ; (c) achat de timbres payé en espèces ; (d) facture envoyée à un hôtel ; (e) dotation aux amortissements ; (f) reprise des soldes au 1ᵉʳ janvier.

<details><summary>Voir le corrigé</summary>

(a) **AC** ; (b) **BQ** ; (c) **CA** ; (d) **VT** ; (e) **OD** ; (f) **AN**.

</details>

### Exercice 4 — Contrôler le compte collectif

Le compte 3421 présente un solde débiteur de 86 400 DH. Les fiches donnent : CLRAMI 24 000 ; CLSALMA 18 500 ; CLNORD 31 900.

1. Calculez le total des fiches et l'écart.
2. Citez une cause possible.

<details><summary>Voir le corrigé</summary>

1. 24 000 + 18 500 + 31 900 = **74 400**. Écart : 86 400 − 74 400 = **12 000 DH**.
2. Une écriture de 12 000 DH a été passée au compte 3421 **sans** préciser le compte tiers, ou une fiche client a été oubliée dans la liste.

</details>

### Exercice 5 — Corriger une structure

Dans le dossier d'un grossiste, on trouve : un compte général pour chacun de ses 150 clients ; un seul journal « TR » pour la caisse et deux banques ; le compte 6111 de type Total ; aucune fiche fournisseur. Relevez les quatre problèmes et proposez une correction.

<details><summary>Voir le corrigé</summary>

1. 150 comptes généraux : garder un compte **collectif** 3421 et créer 150 fiches **tiers**.
2. Un journal unique : créer **CA**, **BQ1** et **BQ2**, chacun lié à son compte de trésorerie.
3. 6111 de type Total : le passer en **Détail**, sinon aucune facture d'achat ne pourra y être saisie.
4. Pas de fournisseurs : créer les fiches **FR…**, reliées au compte 4411, pour suivre les dettes et les échéances.

</details>

### Exercice 6 — Écriture de reprise

Au 1ᵉʳ janvier 2026, une entreprise reprend : matériel de transport 180 000 ; marchandises 60 000 ; clients 45 000 ; banque 35 000 ; fournisseurs 70 000. Le capital est à déterminer (pas d'autre élément).

1. Calculez le capital.
2. Présentez l'écriture dans le journal AN.

<details><summary>Voir le corrigé</summary>

1. Total de l'actif : 180 000 + 60 000 + 45 000 + 35 000 = 320 000. Capital : 320 000 − 70 000 = **250 000 DH**.

2.

| Compte | Intitulé | Débit | Crédit |
|---|---|---|---|
| 23400000 | Matériel de transport | 180 000 | |
| 31110000 | Marchandises | 60 000 | |
| 34210000 | Clients (détail par tiers) | 45 000 | |
| 51410000 | Banques | 35 000 | |
| 11110000 | Capital social | | 250 000 |
| 44110000 | Fournisseurs (détail par tiers) | | 70 000 |
| | **Total** | **320 000** | **320 000** |

</details>
`,
    resume: md`
## L'essentiel — Plan comptable, journaux et tiers

- Tout se crée dans le menu **Structure**.
- **Compte général** : numéro du CGNC, intitulé, type, nature, lettrage.
- Type **Détail** : reçoit des écritures ; type **Total** : regroupe.
- **Journaux** : AC, VT, BQ, CA, OD, AN.
- **Choix du journal** : regarder la pièce que l'on a en main.
- **Trésorerie** : un journal par banque, lié à son compte, avec contrepartie automatique.
- **Compte collectif** : 3421 Clients, 4411 Fournisseurs.
- Somme des soldes des tiers = solde du compte collectif.
- **TVA** : 4455 facturée ; 34552 sur charges ; 34551 sur immobilisations.
- **AN** : reprise des soldes du bilan, jamais des charges ni des produits.
`,
    qcm: [
      { q: "Le compte 5141 appartient à la classe :", choix: ["1", "3", "5", "7"], bonne: 2, explication: "Le premier chiffre donne la classe : trésorerie." },
      { q: "Un compte de type Total :", choix: ["regroupe d'autres comptes", "reçoit les factures", "est réservé aux clients", "est toujours créditeur"], bonne: 0, explication: "On ne saisit rien directement dans ce compte." },
      { q: "Une facture reçue d'un fournisseur s'enregistre dans le journal :", choix: ["VT", "BQ", "AN", "AC"], bonne: 3, explication: "Journal des achats." },
      { q: "Une entreprise a deux banques. Il est conseillé de créer :", choix: ["un seul journal", "deux journaux de banque", "un journal par chèque", "un journal de ventes"], bonne: 1, explication: "Chaque journal est lié à son compte bancaire." },
      { q: "Le compte collectif des clients est :", choix: ["3421", "4411", "5141", "7111"], bonne: 0, explication: "Les fiches clients y sont rattachées." },
      { q: "Le compte collectif des fournisseurs est :", choix: ["3421", "6111", "4411", "4455"], bonne: 2, explication: "Classe 4 : passif circulant." },
      { q: "Les à-nouveaux reprennent :", choix: ["les charges", "les soldes du bilan", "les produits", "les brouillons"], bonne: 1, explication: "Les classes 6 et 7 repartent de zéro." },
      { q: "La TVA facturée aux clients va au compte :", choix: ["34552", "34551", "6111", "4455"], bonne: 3, explication: "C'est une dette envers l'État." },
      { q: "Un menuisier achète du bois qu'il transforme. Le compte est :", choix: ["6111", "6121", "7111", "3421"], bonne: 1, explication: "Achats de matières premières." },
      { q: "Les conditions de règlement de la fiche client servent à :", choix: ["calculer la date d'échéance", "choisir la TVA", "clôturer l'exercice", "numéroter les journaux"], bonne: 0, explication: "Le logiciel prépare ensuite les relances." },
      { q: "Les fiches clients totalisent 40 000 et le compte 3421 affiche 43 000. Cela signifie :", choix: ["que tout est normal", "que la TVA manque", "qu'une écriture est sans compte tiers ou qu'une fiche manque", "que l'exercice est clôturé"], bonne: 2, explication: "Les deux montants devraient être égaux." },
      { q: "La dotation aux amortissements s'enregistre dans le journal :", choix: ["AC", "CA", "VT", "OD"], bonne: 3, explication: "Opérations diverses." },
    ],
  },

  "saisie-des-ecritures-comptables": {
    cours: md`
## Introduction

Sur le bureau de Loubna, comptable à Agadir, une pile de papiers : trois factures d'achat, deux factures de vente, un avis de virement, un ticket de carburant. Dans une heure, tout cela sera devenu des lignes dans le logiciel. La saisie est la partie la plus fréquente du métier, et la seule où l'on introduit vraiment de l'information : tout le reste en découle. Une erreur faite ici se retrouve dans le grand livre, la balance, le bilan et la déclaration de TVA.

## I. Avant de toucher au clavier

Une pièce se prépare en quatre gestes.

1. **Vérifier** : la facture est-elle au nom de l'entreprise ? Les calculs sont-ils justes ? L'ICE du fournisseur est-il indiqué ?
2. **Classer** : achats, ventes, banque, caisse, divers.
3. **Numéroter** : le numéro écrit sur la pièce sera saisi dans le logiciel. Il permettra de la retrouver dans un an.
4. **Imputer** : noter les comptes à utiliser, au crayon ou sur une fiche.

Pas de pièce, pas d'écriture : cette règle protège l'entreprise en cas de contrôle.

## II. Deux façons de saisir

| | Saisie par pièce | Saisie des journaux |
|---|---|---|
| On choisit | Le journal pour chaque pièce | Un journal **et** un mois |
| Avantage | Souple pour des pièces variées | Rapide pour une série |
| Exemple | Sept pièces mélangées un lundi matin | Cinquante factures de vente de mars |

Les deux se trouvent dans le menu **Traitement** et produisent exactement les mêmes écritures.

## III. Les zones d'une ligne

| Zone | Contenu | Attention à |
|---|---|---|
| Jour | Date de la **pièce** | Ne pas mettre la date du jour de saisie |
| N° de pièce | Numéro de facture ou de chèque | Le même pour toutes les lignes de la pièce |
| Compte général | Compte du CGNC | Compte de type Détail |
| Compte tiers | CL… ou FR… | Obligatoire avec 3421 et 4411 |
| Libellé | Texte court | Nom + numéro : « Fact. F215 Sotex » |
| Échéance | Date de paiement prévue | Proposée d'après la fiche tiers |
| Débit ou Crédit | Montant | Un seul des deux par ligne |

En bas de l'écran, le logiciel affiche le **solde** de la pièce. Tant qu'il n'est pas nul, on ne peut pas passer à la suivante.

## IV. Les écritures les plus courantes

### 1. Facture d'achat de marchandises

Facture F215 de Sotex : 20 000 DH HT, TVA 20 %. Journal **AC**.

| Compte | Tiers | Débit | Crédit |
|---|---|---|---|
| 61110000 Achats de marchandises | | 20 000 | |
| 34552000 TVA récupérable sur les charges | | 4 000 | |
| 44110000 Fournisseurs | FRSOTEX | | 24 000 |

### 2. Facture de vente avec remise

Facture V120 à l'hôtel Atlas : 50 000 DH brut, remise 10 %, TVA 20 %. Journal **VT**. Net commercial : 45 000 DH ; TVA : 9 000 DH ; TTC : 54 000 DH.

| Compte | Tiers | Débit | Crédit |
|---|---|---|---|
| 34210000 Clients | CLHOTELATLAS | 54 000 | |
| 71110000 Ventes de marchandises au Maroc | | | 45 000 |
| 44550000 TVA facturée | | | 9 000 |

La remise ne donne lieu à aucune ligne : on enregistre directement le **net**.

### 3. Avoir pour un retour de marchandises

L'hôtel Atlas renvoie des articles pour 5 000 DH HT. L'avoir n° 7 s'enregistre dans **VT**, à l'envers de la facture : débit 7111, 5 000 ; débit 4455, 1 000 ; crédit 3421 (CLHOTELATLAS), 6 000. Le client ne doit plus que 48 000 DH.

### 4. Règlement par la banque

L'hôtel Atlas vire 48 000 DH. Journal **BQ**. On saisit la ligne du client au crédit de 3421 ; le logiciel propose la contrepartie au débit de 5141.

### 5. Frais bancaires

L'avis de la banque indique 100 DH de frais et 10 DH de TVA. Journal **BQ** : débit 6147 Services bancaires, 100 ; débit 34552, 10 ; crédit 5141, 110.

## V. Gagner du temps

- **Modèle de saisie** : pour le loyer mensuel, on enregistre un modèle ; chaque mois, il ne reste que la date à indiquer.
- **Touche d'équilibrage** : le logiciel calcule le dernier montant.
- **Libellé recopié** d'une ligne à l'autre.
- **Recherche** d'un compte par son nom, quand on a oublié le numéro.

Prudence avec l'équilibrage automatique. Si vous avez tapé 2 000 au lieu de 20 000, le logiciel équilibrera l'écriture sans rien dire. Comparez toujours le TTC affiché au TTC **imprimé** sur la facture.

## VI. Corriger une erreur

| Situation | Solution |
|---|---|
| La période est ouverte | Modifier ou supprimer l'écriture |
| La période est **clôturée** | Passer une écriture inverse (**extourne**), puis l'écriture juste |

Une extourne laisse une trace : on voit l'erreur, sa correction et leur date. C'est exactement ce que veut un contrôleur. Une comptabilité que l'on pourrait effacer sans trace n'aurait aucune valeur de preuve.

**Exemple.** Un achat de 3 000 DH de fournitures de bureau (6125) a été passé en 6111, sur un mois clôturé. Le mois suivant : débit 6125, crédit 6111, 3 000 DH. Le compte de fournisseur, lui, était juste ; on n'y touche pas.

## VII. Le lettrage

Voici le compte de l'hôtel Atlas.

| Date | Libellé | Débit | Crédit | Lettre |
|---|---|---|---|---|
| 05/03 | Fact. V120 | 54 000 | | A |
| 18/03 | Fact. V131 | 22 000 | | |
| 02/04 | Avoir 7 | | 6 000 | A |
| 10/04 | Virement | | 48 000 | A |

**Lettrer**, c'est donner la même lettre aux lignes qui se compensent : 54 000 au débit, 6 000 + 48 000 au crédit. Ce qui reste sans lettre est encore dû : la facture V131, soit 22 000 DH.

Sans lettrage, on connaît seulement le solde. Avec le lettrage, on sait **quelle** facture relancer. C'est ce qui permet d'appeler le client avec un argument précis.

## VIII. Le rapprochement bancaire

Au 31 mars, le compte 5141 affiche 41 500 DH et le relevé de la banque 44 390 DH. Qui a raison ? Souvent les deux, à des dates différentes.

| | Compte 5141 | Relevé de la banque |
|---|---|---|
| Solde | 41 500 | 44 390 |
| Chèque n° 88 remis au fournisseur, pas encore encaissé | | − 3 000 |
| Frais bancaires, pas encore enregistrés | − 110 | |
| **Solde rapproché** | **41 390** | **41 390** |

Les deux soldes corrigés sont égaux : le rapprochement est juste. Il reste une écriture à passer, celle des frais. Le chèque, lui, est déjà enregistré ; il suffit d'attendre.

## IX. Le contrôle de fin de journée

1. Nombre de pièces saisies = nombre de pièces de la pile ?
2. Le total du journal des achats est-il cohérent avec les factures ?
3. Toutes les lignes 3421 et 4411 ont-elles un compte tiers ?
4. La sauvegarde est-elle faite ?

## X. La pile de Loubna, pièce par pièce

Revenons au bureau d'Agadir. Loubna traite sa pile dans cet ordre, qui n'est pas dû au hasard.

**Les trois factures d'achat.** Elle les compare aux bons de livraison. Sur la deuxième, le fournisseur a facturé 12 cartons, alors que l'entreprise en a reçu 10. Elle n'enregistre pas encore : elle appelle le fournisseur et demande un avoir. Saisir vite une facture fausse n'aurait rien fait gagner.

**Les deux factures de vente.** Elle vérifie que les numéros se suivent : V130, V131. Un numéro manquant signifierait une facture perdue, et l'administration fiscale poserait la question.

**L'avis de virement.** Le montant est de 21 990 DH pour une facture de 22 000. La banque du client a gardé 10 DH. Loubna enregistre ce qui a été **réellement** reçu, puis demande à son responsable comment traiter la différence.

**Le ticket de carburant.** Il ne porte ni le nom de l'entreprise ni son ICE. Elle l'enregistre en charge pour le montant total, sans TVA récupérable, et note au dos la plaque du véhicule et le nom du conducteur.

Sept pièces, trois questions, une heure. On voit que la saisie n'est pas un simple travail de frappe : c'est un **contrôle**.

## XI. Ordre de grandeur et bon sens

Quelques réflexes repèrent la plupart des fautes de frappe.

- La TVA à 20 % est égale au **sixième** du TTC : pour 24 000 DH, on attend 4 000 DH.
- Un écart divisible par 9 entre deux totaux vient souvent de deux chiffres **inversés** : 5 400 au lieu de 4 500 donne un écart de 900.
- Un écart égal au **double** d'un montant connu signale une ligne passée du mauvais côté.
- Un montant dix fois trop grand trahit un zéro de trop.
`,
    exercices: md`
### Exercice 1 — Saisie d'une vente (TVA 20 %)

Le 12/03/2026, facture de vente n° V089 au client Bennani : marchandises 35 000 DH HT, remise 5 %. Présentez la saisie dans le journal VT.

<details><summary>Voir le corrigé</summary>

Net HT $= 35\,000 \times 95\% = 33\,250$ DH ; TVA $= 6\,650$ DH ; TTC $= 39\,900$ DH.

| Compte | Tiers | Libellé | Débit | Crédit |
|---|---|---|---|---|
| 34210000 | CLBENNANI | Fact. V089 Bennani | 39 900 | |
| 71110000 | | Fact. V089 Bennani | | 33 250 |
| 44550000 | | Fact. V089 Bennani | | 6 650 |

(La remise figurant sur la facture de vente est directement déduite ; on enregistre le net commercial.)

</details>

### Exercice 2 — Lettrage

Le compte du client Bennani présente : facture V089 de 39 900 DH (débit), facture V102 de 12 000 DH (débit), règlement de 39 900 DH (crédit).

1. Quelles lignes lettrer ?
2. Quel est le solde non lettré ?

<details><summary>Voir le corrigé</summary>

1. La facture **V089** et le **règlement de 39 900 DH** (même lettre A).
2. Reste non lettré : la facture **V102**, soit **12 000 DH** encore dus par le client.

</details>

### Exercice 3 — Enregistrer un achat et son règlement

Le 4 avril 2026, facture F88 de Papeterie Nour : fournitures de bureau, 1 500 DH HT, TVA 20 %. Le 20 avril, chèque n° 451 en règlement.

1. Dans quels journaux enregistrer ces deux pièces ?
2. Présentez les deux écritures (6125 Achats non stockés de matières et de fournitures).
3. Quelles lignes faut-il lettrer ?

<details><summary>Voir le corrigé</summary>

1. La facture dans **AC**, le chèque dans **BQ**.

2.

| Journal | Compte | Tiers | Débit | Crédit |
|---|---|---|---|---|
| AC | 61250000 | | 1 500 | |
| AC | 34552000 | | 300 | |
| AC | 44110000 | FRNOUR | | 1 800 |
| BQ | 44110000 | FRNOUR | 1 800 | |
| BQ | 51410000 | | | 1 800 |

3. Les deux lignes du compte 4411 (FRNOUR) : 1 800 au crédit et 1 800 au débit.

</details>

### Exercice 4 — Trouver les erreurs

Une facture de vente de marchandises au client Rami, 8 000 DH HT, TVA 20 %, a été saisie ainsi, dans le journal AC : débit 34210000, sans tiers, 9 600 ; crédit 61110000, 8 000 ; crédit 34552000, 1 600.

Relevez les quatre erreurs et donnez l'écriture correcte.

<details><summary>Voir le corrigé</summary>

1. Mauvais journal : une vente va dans **VT**.
2. Compte **tiers** absent (CLRAMI).
3. 6111 est un compte d'achat : il faut **7111**.
4. 34552 est la TVA récupérable : il faut **4455** TVA facturée.

Écriture correcte, journal VT : débit 34210000 / CLRAMI 9 600 ; crédit 71110000 8 000 ; crédit 44550000 1 600. L'écriture fausse était pourtant **équilibrée** : le logiciel l'avait acceptée.

</details>

### Exercice 5 — Rapprochement bancaire

Au 30 avril, le compte 5141 présente un solde débiteur de 28 700 DH ; le relevé indique 33 445 DH en faveur de l'entreprise. On constate : un chèque de 5 200 DH, remis à un fournisseur, n'est pas encore encaissé ; un virement de 600 DH reçu d'un client n'est pas enregistré ; des frais de 55 DH, TVA comprise, ne sont pas enregistrés ; une remise d'espèces de 1 000 DH, faite le 30 avril, n'apparaît pas encore sur le relevé.

1. Établissez le rapprochement.
2. Quelles écritures l'entreprise doit-elle passer ?

<details><summary>Voir le corrigé</summary>

1. Compte 5141 corrigé : 28 700 + 600 − 55 = **29 245**. Relevé corrigé : 33 445 − 5 200 + 1 000 = **29 245**. Les deux soldes sont égaux.
2. Le **virement** du client (débit 5141, crédit 3421 : 600) et les **frais** (débit 6147 : 50 ; débit 34552 : 5 ; crédit 5141 : 55, avec une TVA de 10 %). Le chèque et la remise d'espèces sont déjà enregistrés.

</details>

### Exercice 6 — Une journée de saisie

L'entreprise Souss Déco reçoit ou émet, le 6 mai 2026 : une facture d'achat de marchandises F12 de Brahim, 10 000 DH HT avec une remise de 5 % ; une facture de vente V60 au client Oasis, 14 000 DH HT ; un ticket de carburant de 330 DH, payé en espèces, sans TVA récupérable (6122). TVA de 20 % sur les factures.

Présentez les écritures avec leurs journaux.

<details><summary>Voir le corrigé</summary>

Achat : net 9 500 ; TVA 1 900 ; TTC 11 400. Vente : TVA 2 800 ; TTC 16 800.

| Journal | Compte | Tiers | Débit | Crédit |
|---|---|---|---|---|
| AC | 61110000 | | 9 500 | |
| AC | 34552000 | | 1 900 | |
| AC | 44110000 | FRBRAHIM | | 11 400 |
| VT | 34210000 | CLOASIS | 16 800 | |
| VT | 71110000 | | | 14 000 |
| VT | 44550000 | | | 2 800 |
| CA | 61220000 | | 330 | |
| CA | 51610000 | | | 330 |

Contrôle : total des débits = total des crédits = **28 530 DH**.

</details>
`,
    resume: md`
## L'essentiel — Saisie des écritures

- **Avant** : vérifier, classer, numéroter, imputer.
- **Saisie par pièce** : pièces variées ; **saisie des journaux** : une série dans un même mois.
- **Date** de la pièce, pas celle de la saisie.
- Compte **tiers** obligatoire avec 3421 et 4411.
- Écriture équilibrée : condition nécessaire, mais pas suffisante.
- **Remise sur facture** : enregistrer le net commercial.
- **Trésorerie** : la contrepartie est proposée par le logiciel.
- Période clôturée : corriger par **extourne**.
- **Lettrage** : relier factures, avoirs et règlements ; le reste est dû.
- **Rapprochement** : comparer le compte 5141 et le relevé, puis enregistrer ce qui manque.
`,
    qcm: [
      { q: "La date à saisir est celle :", choix: ["du jour de saisie", "de la pièce", "de la clôture", "du paiement prévu"], bonne: 1, explication: "La date de saisie peut être bien plus tardive." },
      { q: "Pour saisir soixante factures de vente de mars, le plus rapide est :", choix: ["la saisie des journaux", "la balance", "le lettrage", "le rapprochement"], bonne: 0, explication: "On choisit le journal VT et le mois de mars." },
      { q: "Une facture d'achat de 10 000 DH HT, TVA 20 %. On crédite le compte 4411 de :", choix: ["10 000", "2 000", "8 000", "12 000"], bonne: 3, explication: "La dette est égale au montant TTC." },
      { q: "Une remise figurant sur la facture de vente :", choix: ["se met au débit de 6111", "se met en banque", "se déduit : on enregistre le net", "annule la TVA"], bonne: 2, explication: "Seul le net commercial est comptabilisé." },
      { q: "Le mois est clôturé et une écriture est fausse. On :", choix: ["passe une écriture inverse, puis la bonne", "efface l'écriture", "change la date", "ne fait rien"], bonne: 0, explication: "C'est l'extourne ; la trace est conservée." },
      { q: "Lettrer un compte client, c'est :", choix: ["lui écrire", "relier factures et règlements", "changer son numéro", "calculer la TVA"], bonne: 1, explication: "Les lignes sans lettre restent dues." },
      { q: "Avec le compte 3421, la zone tiers est :", choix: ["inutile", "réservée à la TVA", "réservée à la caisse", "obligatoire"], bonne: 3, explication: "Il faut savoir de quel client il s'agit." },
      { q: "Les services bancaires s'enregistrent au compte :", choix: ["5141", "4455", "6147", "7111"], bonne: 2, explication: "C'est une charge, saisie dans le journal BQ." },
      { q: "Un chèque émis n'est pas encore encaissé. Dans le rapprochement, on :", choix: ["le retire du solde du relevé", "l'ajoute au compte 5141", "repasse l'écriture", "l'annule"], bonne: 0, explication: "Il est déjà enregistré dans l'entreprise." },
      { q: "Des frais bancaires figurent sur le relevé mais pas en comptabilité. Il faut :", choix: ["attendre", "téléphoner au client", "les enregistrer", "lettrer la caisse"], bonne: 2, explication: "Une écriture manque dans les comptes de l'entreprise." },
      { q: "Le numéro de pièce sert surtout à :", choix: ["calculer la TVA", "retrouver le document", "équilibrer l'écriture", "choisir le journal"], bonne: 1, explication: "Il relie l'écriture au papier classé." },
      { q: "Facture de 5 000 au débit, règlement de 3 000 au crédit. Le client doit encore :", choix: ["8 000", "5 000", "3 000", "2 000"], bonne: 3, explication: "5 000 − 3 000." },
    ],
  },

  "editions-grand-livre-et-balance": {
    cours: md`
## Introduction

Le directeur d'une entreprise de Laâyoune entre dans le bureau de la comptable avec quatre questions. « Combien avons-nous vendu en mars ? Que s'est-il passé sur le compte de la banque ? Qui nous doit encore de l'argent ? Est-ce que nos comptes sont justes ? » Quatre questions, quatre documents. Aucun ne demande un nouveau calcul : tout a été saisi, il reste à **éditer**.

Ce chapitre apprend à choisir le bon état, à le lire, et surtout à y repérer ce qui ne va pas.

## I. Quel document pour quelle question ?

| Question | État | Classement |
|---|---|---|
| Qu'a-t-on enregistré, et dans quel ordre ? | **Journal** | Par date |
| Que s'est-il passé sur ce compte ? | **Grand livre** | Par compte, puis par date |
| Où en sont tous les comptes ? | **Balance** | Par numéro de compte |
| Quelle est la situation de l'entreprise ? | **Bilan et CPC** | Par masse et par rubrique |

Ces documents contiennent la **même** information, de plus en plus résumée. Le journal est un film complet, le grand livre une série de portraits, la balance une photo de groupe.

## II. Les journaux

**État → Journaux.** On choisit le journal et la période. Extrait du journal des ventes de mars :

| Jour | Pièce | Compte | Tiers | Libellé | Débit | Crédit |
|---|---|---|---|---|---|---|
| 5 | V120 | 34210000 | CLATLAS | Fact. V120 | 54 000 | |
| 5 | V120 | 71110000 | | Fact. V120 | | 45 000 |
| 5 | V120 | 44550000 | | Fact. V120 | | 9 000 |

Le **journal centralisateur** donne, sur une page, les totaux de tous les journaux du mois. Un journal vide ou un total anormal s'y remarque tout de suite. Le livre-journal et le grand livre font partie des documents que la loi oblige chaque commerçant à tenir.

## III. Le grand livre

**État → Grand livre.** Il reprend chaque compte, avec tous ses mouvements et un solde **progressif**. Compte 5141 en avril :

| Date | Journal | Libellé | Débit | Crédit | Solde |
|---|---|---|---|---|---|
| 01/04 | | Solde antérieur | | | 41 390 |
| 08/04 | BQ | Chèque 90, loyer | | 6 000 | 35 390 |
| 10/04 | BQ | Virement Atlas | 48 000 | | 83 390 |
| 25/04 | BQ | Salaires | | 52 000 | 31 390 |

On voit d'un coup d'œil que le virement du 10 avril a permis de payer les salaires. S'il était arrivé le 27, le compte serait passé à découvert de 16 610 DH. Le grand livre ne donne pas seulement un solde ; il raconte **comment** on y est arrivé.

- **Grand livre général** : tous les comptes du plan comptable.
- **Grand livre des tiers** : une page par client ou fournisseur. On l'envoie parfois au client en cas de désaccord.

## IV. La balance

**État → Balance.** Une ligne par compte, des totaux et des soldes. Exemple au 30 avril, la TVA étant laissée de côté pour simplifier :

| Compte | Total débit | Total crédit | Solde débiteur | Solde créditeur |
|---|---|---|---|---|
| 1111 Capital social | | 100 000 | | 100 000 |
| 2340 Matériel de transport | 80 000 | | 80 000 | |
| 3421 Clients | 96 000 | 74 000 | 22 000 | |
| 4411 Fournisseurs | 40 000 | 64 000 | | 24 000 |
| 5141 Banques | 174 000 | 142 610 | 31 390 | |
| 6111 Achats de marchandises | 53 000 | | 53 000 | |
| 6171 Rémunérations du personnel | 52 000 | | 52 000 | |
| 7111 Ventes de marchandises | | 114 390 | | 114 390 |
| **Total** | **495 000** | **495 000** | **238 390** | **238 390** |

### La double égalité

1. Total des **débits** = total des **crédits**.
2. Total des **soldes débiteurs** = total des **soldes créditeurs**.

Avec un logiciel, ces égalités sont toujours vérifiées, puisqu'une écriture déséquilibrée est refusée. La balance sert donc à chercher **autre chose**.

### Lire une balance comme un professionnel

Chaque famille de comptes a un sens **normal**.

| Compte | Solde normal | S'il est inversé, chercher… |
|---|---|---|
| Clients 3421 | Débiteur | Un règlement enregistré deux fois, une facture oubliée |
| Fournisseurs 4411 | Créditeur | Un paiement sans facture |
| Caisse 5161 | Débiteur, **toujours** | Une recette non saisie : une caisse ne peut pas contenir moins que zéro |
| Charges (classe 6) | Débiteur | Une inversion débit et crédit |
| Produits (classe 7) | Créditeur | Une inversion débit et crédit |

On compare ensuite avec le mois précédent. Un loyer de 6 000 DH chaque mois et de 12 000 DH en avril signale sans doute une facture saisie deux fois ; un montant nul, une facture oubliée.

### Ce que la balance ne montre pas

- une facture **jamais saisie** ;
- une facture saisie **deux fois** ;
- un montant faux au débit **et** au crédit ;
- un **mauvais compte** de la même famille.

La balance peut être parfaitement équilibrée et la comptabilité, fausse.

## V. La balance âgée

Elle classe les créances des clients selon leur retard.

| Client | Non échu | 1 à 30 jours | 31 à 60 jours | Plus de 60 jours | Total |
|---|---|---|---|---|---|
| Atlas | 10 000 | | | | 10 000 |
| Oasis | | 5 000 | | | 5 000 |
| Rami | | | | 7 000 | 7 000 |
| **Total** | **10 000** | **5 000** | | **7 000** | **22 000** |

Le total est bien celui du compte 3421. Mais l'information est bien plus riche : c'est Rami qu'il faut appeler aujourd'hui, alors qu'Atlas, le plus gros débiteur, n'a aucun retard. Un état bien choisi change une décision.

Cette balance n'est exacte que si le **lettrage** est à jour.

## VI. Les options d'édition

Avant d'imprimer, on règle la **période**, l'intervalle de **comptes** (de 3421 à 3421 pour les clients seuls), le niveau de **détail** et la **sortie** : aperçu, imprimante, PDF ou tableur. Exporter vers le tableur permet de trier, de filtrer ou de tracer un graphique avec les outils des premiers chapitres. Utilisez l'**aperçu** : un grand livre annuel peut dépasser cinq cents pages.

## VII. La clôture

**Clôture mensuelle.** Après contrôle, on verrouille le mois. Plus personne ne peut modifier une écriture de mars, et la déclaration de TVA correspond pour toujours aux comptes.

**Clôture annuelle.** L'ordre compte :

1. Saisir toutes les pièces de l'exercice.
2. Faire les rapprochements bancaires et le lettrage.
3. Passer les écritures d'**inventaire** : amortissements, variations de stocks, provisions, régularisations.
4. Éditer la balance après inventaire, puis le bilan et le CPC.
5. **Sauvegarder**.
6. Clôturer : le logiciel solde les classes 6 et 7, dégage le **résultat** et reporte les soldes du bilan dans le journal **AN** de l'exercice suivant.

La sauvegarde vient **avant** la clôture, car cette opération ne s'annule pas.

## VIII. Réponses aux quatre questions du directeur

- Les ventes de mars : **journal des ventes**.
- Les mouvements de la banque : **grand livre** du compte 5141.
- Les clients en retard : **balance âgée**.
- La justesse des comptes : la **balance générale** pour commencer, puis les rapprochements et la vérification des pièces. À cette question, aucun document ne répond seul.

## IX. Enquête : retrouver une erreur de 2 700 DH

Fin mai, le compte d'un fournisseur, Terres du Nord, présente un solde créditeur de 15 300 DH. Le fournisseur envoie son relevé : il réclame 12 600 DH. Écart : 2 700 DH.

**Premier indice.** 2 700 est divisible par 9. Il peut s'agir d'une inversion de chiffres.

**Deuxième étape : le grand livre des tiers.** La comptable édite la page FRTERRESNORD du mois.

| Date | Libellé | Débit | Crédit | Solde créditeur |
|---|---|---|---|---|
| 01/05 | Solde antérieur | | | 4 800 |
| 06/05 | Fact. T41 | | 7 800 | 12 600 |
| 15/05 | Chèque 97 | 4 800 | | 7 800 |
| 23/05 | Fact. T58 | | 7 500 | 15 300 |

**Troisième étape : les pièces.** Elle reprend les factures. T41 : 7 800, correct. T58 : la facture porte 4 800 DH et non 7 500.

**L'explication.** 7 500 − 4 800 = 2 700. Le montant d'une autre facture, posée juste à côté, a été recopié. L'écart divisible par 9 n'était qu'une coïncidence : un indice oriente la recherche, seule la **pièce** apporte la preuve.

**La correction.** Le mois de mai est encore ouvert : elle modifie l'écriture, y compris la charge et la TVA, puis réédite la page. Le solde est de 12 600 DH, comme sur le relevé du fournisseur.

Retenez le chemin : balance, grand livre, pièce. On part du plus résumé pour aller au plus détaillé. Vouloir relire toutes les factures dès le départ prendrait une journée ; cette méthode a pris dix minutes.
`,
    exercices: md`
### Exercice 1 — Lire une balance (données fictives)

| Compte | Total débit | Total crédit |
|---|---|---|
| 3421 Clients | 180 000 | 132 000 |
| 4411 Fournisseurs | 90 000 | 126 000 |
| 5141 Banques | 210 000 | 150 000 |
| 6111 Achats de marchandises | 105 000 | 0 |
| 7111 Ventes de marchandises | 0 | 177 000 |

Calculez le solde de chaque compte et vérifiez l'égalité des soldes.

<details><summary>Voir le corrigé</summary>

| Compte | Solde débiteur | Solde créditeur |
|---|---|---|
| 3421 | 48 000 | |
| 4411 | | 36 000 |
| 5141 | 60 000 | |
| 6111 | 105 000 | |
| 7111 | | 177 000 |
| **Total** | **213 000** | **213 000** |

Totaux des mouvements : débit $= 585\,000$ ; crédit $= 585\,000$. Les égalités sont vérifiées.

</details>

### Exercice 2 — Quel document ?

Quel état consulter pour : a) voir toutes les opérations du compte Banque en mars ; b) vérifier l'équilibre de la comptabilité ; c) connaître les factures d'un client non payées depuis plus de 90 jours ; d) voir toutes les ventes du mois dans l'ordre chronologique ?

<details><summary>Voir le corrigé</summary>

a) **Grand livre** (compte 5141) ; b) **Balance générale** ; c) **Balance âgée** des clients ; d) **Journal des ventes**.

</details>

### Exercice 3 — Compléter un grand livre

Le compte 5161 Caisse a un solde de 2 400 DH au 1ᵉʳ mai. Mouvements : le 3, recette de 1 800 ; le 7, achat de fournitures 650 ; le 12, versement en banque de 3 000 ; le 20, recette de 950 ; le 28, frais de transport 1 700.

1. Présentez le compte avec son solde progressif.
2. Quelle anomalie apparaît ? Donnez une explication possible.

<details><summary>Voir le corrigé</summary>

1.

| Date | Libellé | Débit | Crédit | Solde |
|---|---|---|---|---|
| 01/05 | Solde antérieur | | | 2 400 |
| 03/05 | Recette | 1 800 | | 4 200 |
| 07/05 | Fournitures | | 650 | 3 550 |
| 12/05 | Versement en banque | | 3 000 | 550 |
| 20/05 | Recette | 950 | | 1 500 |
| 28/05 | Transport | | 1 700 | **− 200** |

2. La caisse est **négative**, ce qui est impossible : on ne peut pas sortir plus que ce qu'elle contient. Une **recette** n'a pas été saisie, ou le montant du 28 mai est faux.

</details>

### Exercice 4 — Repérer les soldes anormaux

Balance au 31 mai (soldes) : 3421 Clients, **créditeur** 4 000 ; 4411 Fournisseurs, créditeur 30 000 ; 5141 Banques, débiteur 25 000 ; 6131 Locations, débiteur 24 000, alors que le loyer est de 4 000 DH par mois depuis janvier ; 7111 Ventes, créditeur 190 000.

Relevez les deux anomalies et proposez une recherche.

<details><summary>Voir le corrigé</summary>

- **3421 créditeur** : normalement débiteur. Chercher un règlement saisi deux fois, une facture de vente oubliée ou une avance classée ici par erreur. Document : grand livre des tiers.
- **6131 à 24 000** : cinq mois à 4 000 font 20 000. Il y a **4 000 DH** de trop : un loyer saisi deux fois ou une facture de juin enregistrée trop tôt. Document : grand livre du compte 6131.

</details>

### Exercice 5 — Bâtir une balance âgée

Au 30 juin, trois factures sont impayées : Salma, 9 000 DH, échéance 15 juillet ; Nord, 6 500 DH, échéance 10 juin ; Karim, 3 200 DH, échéance 5 avril.

1. Classez-les : non échu, 1 à 30 jours, 31 à 60 jours, plus de 60 jours.
2. Quel client relancer en premier ?

<details><summary>Voir le corrigé</summary>

1. **Salma** : non échu, 9 000. **Nord** : 20 jours de retard, colonne 1 à 30 jours, 6 500. **Karim** : du 5 avril au 30 juin, 86 jours, colonne plus de 60 jours, 3 200. Total : 18 700 DH.
2. **Karim** : c'est la plus petite somme, mais le plus grand retard, donc le plus grand risque de non-paiement.

</details>

### Exercice 6 — De la balance au résultat

À partir de la balance du cours (30 avril), calculez : (a) le total des charges ; (b) le total des produits ; (c) le résultat provisoire ; (d) vérifiez-le avec les comptes du bilan. Quelles écritures manquent avant de parler de résultat définitif ?

<details><summary>Voir le corrigé</summary>

(a) 53 000 + 52 000 = **105 000**. (b) **114 390**. (c) 114 390 − 105 000 = **9 390 DH** de bénéfice provisoire.

(d) Actif : 80 000 + 22 000 + 31 390 = 133 390. Passif hors résultat : 100 000 + 24 000 = 124 000. Différence : **9 390**. Les deux calculs concordent.

Il manque les écritures d'**inventaire** : amortissement du matériel de transport, variation des stocks, provisions et régularisations, ainsi que l'impôt.

</details>
`,
    resume: md`
## L'essentiel — Éditions, grand livre et balance

- **Journal** : par date ; **grand livre** : par compte ; **balance** : tous les comptes résumés.
- **Solde progressif** : l'histoire du compte, ligne après ligne.
- **Double égalité** : débits = crédits, soldes débiteurs = soldes créditeurs.
- Une balance équilibrée peut cacher des erreurs : oubli, doublon, mauvais compte.
- **Soldes normaux** : 3421 débiteur, 4411 créditeur, 5161 jamais créditeur.
- **Balance âgée** : créances classées selon le retard ; lettrage à jour nécessaire.
- **Options** : période, comptes, détail, sortie ; toujours un aperçu.
- **Clôture mensuelle** : elle verrouille les écritures.
- **Clôture annuelle** : inventaire, états, sauvegarde, puis clôture.
- **À-nouveaux** : reprise des soldes du bilan dans l'exercice suivant.
`,
    qcm: [
      { q: "Pour voir tous les mouvements du compte Banque, on édite :", choix: ["le bilan", "la balance", "le grand livre", "le CPC"], bonne: 2, explication: "Il présente les écritures compte par compte." },
      { q: "Le journal classe les écritures :", choix: ["par compte", "par date", "par client", "par montant"], bonne: 1, explication: "C'est un ordre chronologique." },
      { q: "Dans une balance, le total des soldes débiteurs est égal :", choix: ["au total des soldes créditeurs", "au résultat", "au capital", "à la TVA"], bonne: 0, explication: "C'est la seconde égalité de contrôle." },
      { q: "Le compte Caisse présente un solde créditeur. C'est :", choix: ["normal en fin de mois", "un bénéfice", "une dette fiscale", "une anomalie"], bonne: 3, explication: "Une caisse ne peut pas contenir moins que zéro." },
      { q: "Quelle erreur la balance ne montre-t-elle pas ?", choix: ["une écriture déséquilibrée", "un total faux", "une facture jamais saisie", "un solde négatif"], bonne: 2, explication: "Rien n'a été enregistré : l'équilibre est conservé." },
      { q: "La balance âgée sert à :", choix: ["suivre les retards de paiement", "calculer l'âge de l'entreprise", "classer les salariés", "amortir le matériel"], bonne: 0, explication: "Elle classe les créances selon leur ancienneté." },
      { q: "Le solde normal du compte Fournisseurs est :", choix: ["débiteur", "créditeur", "nul", "variable selon le mois"], bonne: 1, explication: "C'est une dette de l'entreprise." },
      { q: "La clôture mensuelle :", choix: ["efface le mois", "calcule l'impôt", "crée un nouveau dossier", "interdit de modifier les écritures du mois"], bonne: 3, explication: "Les écritures sont verrouillées." },
      { q: "Juste avant la clôture annuelle, il faut :", choix: ["effacer les tiers", "sauvegarder le dossier", "changer l'ICE", "vider le journal AN"], bonne: 1, explication: "La clôture ne s'annule pas." },
      { q: "Après la clôture annuelle, les comptes de charges :", choix: ["gardent leur solde", "passent au passif", "repartent de zéro", "deviennent des produits"], bonne: 2, explication: "Seuls les soldes du bilan sont repris." },
      { q: "Produits 80 000, charges 72 000. Le résultat provisoire est :", choix: ["un bénéfice de 8 000", "une perte de 8 000", "152 000", "nul"], bonne: 0, explication: "80 000 − 72 000." },
      { q: "Les écritures d'amortissement se passent :", choix: ["après la clôture", "au début de l'exercice suivant", "jamais dans un logiciel", "avant l'édition des états de synthèse"], bonne: 3, explication: "Elles font partie des travaux d'inventaire." },
    ],
  },
};
