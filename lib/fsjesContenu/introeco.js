// Introduction aux sciences économiques (S1) — compléments par chapitre : description SEO, résumé, exercices 2 à 6, QCM.
const md = String.raw;

const chapitres = {
  1: {
    titre: "La science économique : objet et méthodes",
    description: "Science économique S1 : définitions de Smith et Robbins, micro et macroéconomie, analyse positive et normative, modèles et raisonnement ceteris paribus.",
    resume: md`
## L'essentiel — La science économique : objet et méthodes

- Étymologie : *oikos* + *nomos*, l'administration de la maison ; « économie politique » chez Montchrestien (1615).
- Trois sens : l'économie réelle (l'activité), la science économique (la discipline), l'épargne au sens courant.
- **Smith** (1776) : science de la richesse des nations ; **Say** (1803) : production, répartition, consommation des richesses.
- **Robbins** (1932) : relation entre des fins et des moyens rares à usages alternatifs, donc science des choix.
- **Marx**, **Polanyi** : l'économie étudie des rapports sociaux et reste encastrée dans la société.
- **Microéconomie** : agents et marchés ; **macroéconomie** : agrégats (PIB, chômage, inflation) ; sophisme de composition et paradoxe de l'épargne.
- **Positif** : ce qui est, testable ; **normatif** : ce qui devrait être, jugement de valeur (« il faut », « devrait »).
- **Modèle** : représentation simplifiée fondée sur des hypothèses ; variables exogènes (causes données) et endogènes (expliquées).
- **Ceteris paribus** : une seule cause varie, les autres sont supposées constantes ; à lever en conclusion.
- Démarches déductive et inductive, économétrie, expériences randomisées (Nobel 2019) ; l'économie est une science sociale.
- Trois familles de définitions : la **richesse** (Smith, Say), l'**échange marchand**, le **choix** (Robbins) ; la **méso-économie** étudie une filière, un secteur ou une région.
- Démarche **hypothético-déductive** : observer, supposer, déduire, vérifier ; une proposition scientifique est **réfutable** (Popper) ; corrélation n'est pas causalité ; un **stock** se mesure à une date, un **flux** pendant une période.
`,
    exercices: md`
### Exercice 2 — Le sophisme de composition

Un commerçant de Tanger explique : « Si j'épargne 10 % de plus de mon revenu, je serai plus riche à la fin de l'année. Donc, si tous les Marocains épargnent 10 % de plus, le pays sera plus riche. » 1) Le raisonnement est-il valable au niveau individuel ? 2) Pourquoi peut-il être faux au niveau national à court terme ? 3) Comment s'appelle ce phénomène et quel auteur l'a mis en avant ?

<details><summary>Voir le corrigé</summary>

1) Oui : pour un ménage isolé, son épargne n'a pas d'effet sur son revenu, qui dépend de son travail ; il accumule donc un patrimoine.

2) Si tous les ménages épargnent plus en même temps, la consommation baisse, les entreprises vendent moins, réduisent leur production et leurs effectifs : les revenus distribués diminuent. L'épargne totale, qui dépend du revenu, peut finalement stagner ou baisser. Ce qui est vrai pour une partie n'est pas forcément vrai pour le tout.

3) C'est le paradoxe de l'épargne (ou paradoxe de la frugalité), mis en avant par Keynes dans la Théorie générale (1936). Il illustre le sophisme de composition. À long terme, l'épargne peut toutefois financer l'investissement et la croissance : la conclusion dépend de l'horizon retenu.

</details>

### Exercice 3 — Construire un petit modèle

On veut expliquer la production de céréales au Maroc. 1) Citez deux variables exogènes et une variable endogène. 2) Écrivez une relation simple entre elles. 3) Donnez une limite de ce modèle.

<details><summary>Voir le corrigé</summary>

1) Variables exogènes : la pluviométrie de la campagne (en mm), la surface semée (en hectares) ; on peut ajouter le prix des engrais. Variable endogène : la production de céréales (en quintaux).

2) Exemple : production = surface semée × rendement, avec un rendement qui augmente avec la pluviométrie : rendement = a + b × pluie, où a et b sont des paramètres positifs à estimer sur les campagnes passées.

3) Le modèle oublie la répartition des pluies dans l'année (une pluie tardive est moins utile), l'irrigation, la qualité des semences, les maladies et le prix de vente qui influence les surfaces semées. Il simplifie, mais il permet déjà de prévoir l'ordre de grandeur de la récolte en fonction de la pluviométrie.

</details>

### Exercice 4 — Stock ou flux ?

1. Classez en **stock** ou en **flux** : a) la dette du Trésor au 31 décembre ; b) les recettes touristiques de l'année ; c) la population active en juin ; d) les embauches du trimestre ; e) le parc de camions d'une société de transport ; f) l'épargne mise de côté par un ménage en mars.
2. Une étudiante de Tétouan a 4 200 DH sur son compte le 1<sup>er</sup> octobre. Pendant le mois, elle reçoit 1 900 DH et dépense 2 350 DH. Quel est son avoir le 31 octobre ? Identifiez les stocks et les flux.

<details><summary>Voir le corrigé</summary>

**1)** Stocks (mesurés à une date) : **a, c, e**. Flux (mesurés pendant une période) : **b, d, f**.

**2)** Stock final = stock initial + entrées − sorties : $4\,200 + 1\,900 - 2\,350 = \mathbf{3\,750}$ DH. Les stocks sont les avoirs du 1<sup>er</sup> et du 31 octobre ; les flux sont les 1 900 DH reçus et les 2 350 DH dépensés. Son épargne du mois est un flux **négatif** : $1\,900 - 2\,350 = -450$ DH.

</details>

### Exercice 5 — Tester une hypothèse : l'huile d'olive

Une épicerie de Fès relève ses ventes mensuelles moyennes d'huile d'olive :

| Année | Prix du litre (DH) | Litres vendus | Revenu moyen des clients (DH) |
|:--:|--:|--:|--:|
| 1 | 60 | 1 000 | 5 000 |
| 2 | 90 | 800 | 5 000 |
| 3 | 90 | 880 | 5 600 |

1. Formulez une hypothèse reliant le prix et la quantité.
2. Calculez la variation du prix et celle de la quantité entre les années 1 et 2. L'hypothèse est-elle contredite ?
3. Entre les années 2 et 3, le prix ne change pas mais la quantité augmente. Est-ce une réfutation ? Expliquez avec le raisonnement *ceteris paribus*.
4. Donnez la variable endogène et les variables exogènes.

<details><summary>Voir le corrigé</summary>

**1)** Hypothèse : toutes choses égales par ailleurs, quand le prix de l'huile d'olive augmente, la quantité achetée diminue.

**2)** Prix : $\frac{90 - 60}{60} = \mathbf{+50\ \%}$. Quantité : $\frac{800 - 1\,000}{1\,000} = \mathbf{-20\ \%}$. Le revenu n'a pas changé : on compare bien deux situations identiques au prix près. L'hypothèse n'est **pas contredite**.

**3)** Non. La quantité augmente de $\frac{80}{800} = 10\ \%$ alors que le prix est stable, mais le **revenu** a augmenté de $\frac{600}{5\,000} = 12\ \%$. La condition « toutes choses égales par ailleurs » n'est plus respectée entre les années 2 et 3. Cette observation suggère une **seconde** hypothèse : la quantité achetée augmente avec le revenu.

**4)** Variable **endogène** (expliquée) : la quantité vendue. Variables **exogènes** (explicatives, données) : le prix du litre et le revenu des clients.

</details>

### Exercice 6 — L'économie est-elle une science ? (sujet d'examen)

**Partie A (6 points).** Pour chaque affirmation, dites si elle est vraie ou fausse et **justifiez en une phrase**.
a) Pour Robbins, l'économie étudie seulement l'argent.
b) La méso-économie étudie une filière ou une région.
c) Un énoncé qui contient un chiffre est toujours positif.
d) Un modèle doit reproduire tous les détails de la réalité.

**Partie B (14 points).** Dissertation : « La science économique est-elle une science comme les autres ? » Rédigez l'introduction et le plan détaillé.

<details><summary>Voir le corrigé</summary>

**Partie A.** a) **Faux** : il étudie les choix entre des fins avec des moyens rares, monétaires ou non (le temps, la terre). b) **Vrai** : c'est le niveau intermédiaire entre l'agent et la nation. c) **Faux** : « le SMIG devrait augmenter de 10 % » contient un chiffre mais exprime un jugement de valeur. d) **Faux** : un modèle est une simplification volontaire, jugée sur son utilité.

**Partie B.** *Introduction* : la science économique étudie la manière dont les sociétés emploient des ressources rares pour satisfaire des besoins multiples (Robbins, 1932). Elle utilise des modèles, des statistiques et un prix Nobel la récompense depuis 1969 ; pourtant, les économistes se contredisent souvent. Possède-t-elle la rigueur d'une science, ou son objet, l'homme en société, lui impose-t-il des limites particulières ?

*I. Une démarche scientifique.* A) Des concepts et des modèles : hypothèses, variables, raisonnement *ceteris paribus*. B) Une confrontation aux faits : statistiques, économétrie, essais randomisés ; propositions réfutables (Popper).

*II. Un objet humain qui en limite la portée.* A) Des lois moins stables que celles de la physique : les agents changent de comportement et réagissent aux annonces, l'expérience de laboratoire est rare. B) Le poids des valeurs : analyse normative, écoles de pensée, choix politiques.

*Conclusion* : l'économie est une science **sociale** : rigoureuse par sa méthode, prudente dans ses prévisions. Barème indicatif : introduction 4 points, plan 4 points, contenu et exemples marocains 5 points, conclusion 1 point.

</details>
`,
    qcm: [
      { q: "La définition de l'économie comme relation entre des fins et des moyens rares à usages alternatifs est due à :", choix: ["Lionel Robbins", "Adam Smith", "Karl Marx", "John Maynard Keynes"], bonne: 0, explication: "Robbins, Essai sur la nature et la signification de la science économique, 1932." },
      { q: "L'expression « économie politique » apparaît en 1615 chez :", choix: ["Walras", "Quesnay", "Ricardo", "Montchrestien"], bonne: 3, explication: "Traité de l'économie politique, 1615." },
      { q: "Lequel de ces énoncés est normatif ?", choix: ["Le chômage des jeunes a augmenté l'an dernier", "Une hausse des taux réduit le crédit", "L'État devrait réduire la TVA sur les produits de base", "Le PIB a progressé de 3 %"], bonne: 2, explication: "Le verbe « devrait » exprime un jugement de valeur." },
      { q: "L'étude du prix des tomates sur un marché de gros relève de :", choix: ["La microéconomie", "La macroéconomie", "La comptabilité nationale", "La politique monétaire"], bonne: 0, explication: "Un marché particulier et le comportement de ses acteurs." },
      { q: "Le raisonnement ceteris paribus consiste à :", choix: ["Faire varier toutes les variables à la fois", "Faire varier une seule variable en supposant les autres constantes", "Supprimer les hypothèses", "Utiliser uniquement des statistiques"], bonne: 1, explication: "Toutes choses égales par ailleurs." },
      { q: "Dans un modèle, une variable exogène est :", choix: ["Expliquée par le modèle", "Toujours constante dans le temps", "Toujours monétaire", "Donnée de l'extérieur du modèle"], bonne: 3, explication: "Par exemple la pluviométrie dans un modèle de production agricole." },
      { q: "Le paradoxe de l'épargne illustre :", choix: ["La rareté", "La loi des débouchés", "Le sophisme de composition", "L'avantage comparatif"], bonne: 2, explication: "Ce qui est vrai pour un ménage ne l'est pas forcément pour tous." },
      { q: "Le prix Nobel 2019 a récompensé Banerjee, Duflo et Kremer pour :", choix: ["Les expériences randomisées contre la pauvreté", "La théorie des jeux", "La comptabilité nationale", "Le monétarisme"], bonne: 0, explication: "Méthode expérimentale appliquée au développement." },
      { q: "Le mot « économie » vient du grec oikos qui signifie :", choix: ["La règle", "La maison", "Le marché", "La monnaie"], bonne: 1, explication: "Nomos signifie la règle." },
      { q: "Une démarche inductive part :", choix: ["D'hypothèses générales", "De l'observation des faits pour dégager des régularités", "D'un jugement de valeur", "D'une loi votée"], bonne: 1, explication: "La démarche déductive part au contraire d'hypothèses." },
      { q: "La méso-économie étudie :", choix: ["Une filière, un secteur ou une région", "Le comportement d'un seul ménage", "Le PIB mondial", "Les seules administrations publiques"], bonne: 0, explication: "C'est le niveau intermédiaire entre la micro et la macroéconomie." },
      { q: "Laquelle de ces grandeurs est un stock ?", choix: ["Le PIB de l'année", "Les exportations du trimestre", "Le salaire du mois", "La dette publique au 31 décembre"], bonne: 3, explication: "Un stock se mesure à une date, un flux pendant une période." },
      { q: "Selon Karl Popper, une proposition est scientifique si elle est :", choix: ["Approuvée par la majorité", "Écrite en équations", "Réfutable par les faits", "Toujours vraie"], bonne: 2, explication: "On doit pouvoir imaginer une observation qui la contredirait." },
    ],
  },

  2: {
    titre: "Besoins, biens et rareté : le problème économique",
    description: "Besoins et pyramide de Maslow, biens libres et économiques, classification des biens, rareté, coût d'opportunité et frontière des possibilités de production.",
    resume: md`
## L'essentiel — Besoins, biens et rareté

- **Besoin** : sentiment de manque que l'on cherche à satisfaire ; primaires / secondaires, individuels / collectifs.
- Caractéristiques des besoins : illimités, saturables, substituables, évolutifs ; **Maslow** (1943) : physiologiques, sécurité, appartenance, estime, accomplissement.
- **Bien économique** : rare, exige un effort, a un prix ; **bien libre** : illimité et gratuit (l'air). L'eau au Maroc est devenue un bien économique.
- Classifications : biens / services, consommation / production, durables / non durables, capital fixe / consommations intermédiaires, complémentaires / substituables, privés / collectifs.
- **Bien collectif pur** : non rival et non excluable, d'où le passager clandestin et le financement par l'impôt.
- **Rareté** relative : besoins illimités face à des facteurs limités (travail, terre, capital, savoir).
- **Coût d'opportunité** = valeur de la meilleure option sacrifiée (inclut le revenu auquel on renonce).
- **FPP** : combinaisons maximales de deux biens ; sur la courbe = efficace, dessous = gaspillage, dessus = inaccessible.
- Coût d'opportunité unitaire = perte sur un bien ÷ gain sur l'autre ; croissant, donc FPP concave.
- Trois questions : que produire, comment, pour qui ; les réponses définissent le système économique.
- **Choisir à la marge** : continuer tant que le bénéfice de la dernière unité dépasse son coût ; ne jamais décider sur la moyenne.
- **Rendements décroissants** (Turgot, Ricardo) : avec un facteur fixe et une technique donnée, la production marginale finit par baisser, même si la production totale augmente encore.
`,
    exercices: md`
### Exercice 2 — Classer les biens

Classez chaque bien selon au moins deux critères : 1) le gaz butane acheté par un ménage ; 2) le gaz butane acheté par un boulanger pour son four ; 3) un camion frigorifique d'un exportateur d'Agadir ; 4) le réseau d'éclairage public de Rabat ; 5) un abonnement à internet et le smartphone qui l'utilise.

<details><summary>Voir le corrigé</summary>

1) Bien matériel, de consommation, non durable (détruit à l'usage). 2) Le même bien devient une consommation intermédiaire du boulanger : c'est l'usage qui compte, non la nature du bien. 3) Bien de production durable : capital fixe utilisé sur plusieurs cycles. 4) Bien collectif : non rival et difficilement excluable, financé par la commune. 5) L'abonnement est un service ; il est complémentaire du smartphone (bien durable) : l'un ne sert à rien sans l'autre.

</details>

### Exercice 3 — Coût d'opportunité constant

Un atelier de Fès peut fabriquer, en une semaine, soit 60 tapis, soit 240 poufs, ou toute combinaison intermédiaire, chaque tapis exigeant le même temps que 4 poufs. 1) Calculez le coût d'opportunité d'un tapis. 2) Quelle est la forme de la FPP ? 3) La combinaison (40 tapis ; 100 poufs) est-elle efficace ?

<details><summary>Voir le corrigé</summary>

1) Produire un tapis de plus oblige à renoncer à 240 ÷ 60 = 4 poufs ; le coût d'opportunité est constant.

2) La FPP est une droite d'équation poufs = 240 − 4 × tapis, car les ressources (artisans, laine) sont supposées également adaptées aux deux productions.

3) Pour 40 tapis, la frontière permet 240 − 4 × 40 = 80 poufs. Or on propose 100 poufs : le point est au-dessus de la FPP, donc inaccessible en une semaine.

</details>

### Exercice 4 — Le vrai coût d'une boutique

Salma quitte un emploi payé 5 500 DH par mois pour ouvrir une boutique à Tétouan dans un local qui lui appartient et qu'elle pourrait louer 4 000 DH par mois. Elle y place 120 000 DH d'épargne, qui rapportaient 3 % par an. La première année, la boutique encaisse 310 000 DH et dépense 165 000 DH (marchandises, électricité, taxes).
1. Calculez le résultat au sens courant (recettes moins dépenses).
2. Calculez le coût d'opportunité annuel de sa décision.
3. Salma a-t-elle fait un bon choix sur le plan financier ? Que deviendrait la réponse si le local pouvait être loué 7 000 DH par mois ?

<details><summary>Voir le corrigé</summary>

**1)** $310\,000 - 165\,000 = \mathbf{145\,000}$ DH.

**2)** Salaire sacrifié : $5\,500 \times 12 = 66\,000$ DH. Loyer sacrifié : $4\,000 \times 12 = 48\,000$ DH. Intérêts sacrifiés : $120\,000 \times 3\ \% = 3\,600$ DH. Total : $66\,000 + 48\,000 + 3\,600 = \mathbf{117\,600}$ DH.

**3)** Gain net du coût d'opportunité : $145\,000 - 117\,600 = \mathbf{+27\,400}$ DH : le choix est bon. Avec un loyer possible de 7 000 DH, le loyer sacrifié devient 84 000 DH et le coût d'opportunité 153 600 DH ; le gain net serait de $145\,000 - 153\,600 = \mathbf{-8\,600}$ DH : il vaudrait mieux louer le local et garder son emploi, même si la boutique est « bénéficiaire ». Le goût de l'indépendance peut toutefois justifier un autre choix.

</details>

### Exercice 5 — Combien d'ouvriers dans la serre ?

Dans une serre de fraises près de Moulay Bousselham, la récolte journalière dépend du nombre d'ouvriers :

| Ouvriers | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
|---|--:|--:|--:|--:|--:|--:|--:|
| Caisses par jour | 20 | 50 | 84 | 110 | 128 | 138 | 140 |

Une caisse est vendue 15 DH et un ouvrier coûte 120 DH par jour.
1. Calculez la production marginale et la production moyenne.
2. À partir de quel ouvrier les rendements deviennent-ils décroissants ?
3. Combien d'ouvriers faut-il embaucher ? Vérifiez en calculant le gain total pour 5, 6 et 7 ouvriers.

<details><summary>Voir le corrigé</summary>

**1)**

| Ouvriers | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
|---|--:|--:|--:|--:|--:|--:|--:|
| Production marginale | 20 | 30 | 34 | 26 | 18 | 10 | 2 |
| Production moyenne | 20 | 25 | 28 | 27,5 | 25,6 | 23 | 20 |

**2)** La production marginale augmente jusqu'au 3<sup>e</sup> ouvrier (34), puis baisse : les rendements sont décroissants **à partir du 4<sup>e</sup>**.

**3)** On embauche tant que ce que rapporte le dernier ouvrier (production marginale × 15 DH) dépasse 120 DH. Le 6<sup>e</sup> rapporte $10 \times 15 = 150 > 120$ ; le 7<sup>e</sup> rapporte $2 \times 15 = 30 < 120$. Il faut donc **6 ouvriers**. Vérification : 5 ouvriers : $128 \times 15 - 600 = 1\,320$ DH ; 6 ouvriers : $138 \times 15 - 720 = \mathbf{1\,350}$ DH ; 7 ouvriers : $140 \times 15 - 840 = 1\,260$ DH.

</details>

### Exercice 6 — Blé ou fourrage dans les Doukkala (sujet d'examen)

Une zone irriguée peut produire du fourrage et du blé (en milliers de tonnes) selon les combinaisons maximales suivantes :

| Point | A | B | C | D | E | F |
|---|--:|--:|--:|--:|--:|--:|
| Fourrage | 0 | 40 | 80 | 120 | 160 | 200 |
| Blé | 300 | 290 | 260 | 210 | 130 | 0 |

1. Définissez la FPP et rappelez ses deux hypothèses.
2. Calculez le coût d'opportunité d'une tonne de fourrage pour chaque intervalle. Quelle est la forme de la courbe ?
3. Situez les productions (80 ; 220) et (120 ; 240).
4. Une sécheresse réduit de 30 % toutes les possibilités. Donnez les nouvelles coordonnées de A, C et F. La combinaison D reste-t-elle possible ?
5. Quelles réponses à la rareté de l'eau conseillez-vous ? Donnez-en deux avec leur coût d'opportunité.

<details><summary>Voir le corrigé</summary>

**1)** La FPP représente les combinaisons **maximales** de deux biens qu'une économie peut produire avec des ressources **pleinement employées** et une **technique donnée**.

**2)** Coût d'une tonne de fourrage en tonnes de blé : A-B : $10 / 40 = \mathbf{0{,}25}$ ; B-C : $30 / 40 = \mathbf{0{,}75}$ ; C-D : $50 / 40 = \mathbf{1{,}25}$ ; D-E : $80 / 40 = \mathbf{2}$ ; E-F : $130 / 40 = \mathbf{3{,}25}$. Il est **croissant** : la courbe est **concave**.

**3)** Pour 80 de fourrage, le maximum de blé est 260 : (80 ; 220) est **sous** la frontière, possible mais inefficace. Pour 120 de fourrage, le maximum est 210 : (120 ; 240) est **au-dessus**, donc inaccessible.

**4)** On multiplie par 0,7 : A' (0 ; **210**), C' (**56** ; **182**), F' (**140** ; 0). D (120 ; 210) n'est plus possible : même sans fourrage, la zone ne produit plus que 210 de blé.

**5)** Exemples : le **goutte-à-goutte** (moins de gaspillage), dont le coût d'opportunité est l'investissement qui n'ira pas à d'autres équipements ; la réduction du fourrage au profit d'achats extérieurs (échange), dont le coût est la dépendance envers le fournisseur. Barème indicatif : 3 + 5 + 4 + 4 + 4 points.

</details>
`,
    qcm: [
      { q: "Selon Maslow, le niveau le plus élevé de la pyramide des besoins est :", choix: ["La sécurité", "L'estime", "L'appartenance", "L'accomplissement de soi"], bonne: 3, explication: "Le sommet de la pyramide (1943)." },
      { q: "Un bien économique se caractérise par :", choix: ["Sa gratuité", "Son caractère immatériel", "Sa rareté et l'effort nécessaire pour l'obtenir", "Le fait qu'il est produit par l'État"], bonne: 2, explication: "Il a donc un prix ou un coût." },
      { q: "Un bien non rival et non excluable est :", choix: ["Un bien collectif pur", "Un bien privé", "Un bien intermédiaire", "Un bien de luxe"], bonne: 0, explication: "Exemple : la défense nationale." },
      { q: "Le coût d'opportunité d'un choix est :", choix: ["Son prix d'achat", "La valeur de la meilleure option sacrifiée", "Le coût moyen de production", "Le coût fixe"], bonne: 1, explication: "Il inclut les revenus auxquels on renonce." },
      { q: "Un point situé à l'intérieur de la FPP traduit :", choix: ["Une production impossible", "Une production efficace", "Un progrès technique", "Une sous-utilisation des ressources"], bonne: 3, explication: "Chômage, terres inutilisées…" },
      { q: "Une FPP concave signifie que le coût d'opportunité est :", choix: ["Nul", "Constant", "Croissant", "Négatif"], bonne: 2, explication: "Les ressources ne sont pas également adaptées aux deux productions." },
      { q: "Le progrès technique dans les deux productions :", choix: ["Déplace la FPP vers l'extérieur", "Déplace la FPP vers l'intérieur", "Fait se déplacer le long de la FPP", "Ne change rien"], bonne: 0, explication: "Il élargit l'ensemble des productions possibles." },
      { q: "Le carburant et la voiture sont des biens :", choix: ["Substituables", "Complémentaires", "Libres", "Collectifs"], bonne: 1, explication: "Ils sont consommés ensemble." },
      { q: "L'acier transformé en carrosserie dans une usine automobile est :", choix: ["Un capital fixe", "Une consommation intermédiaire", "Un bien de consommation finale", "Un bien libre"], bonne: 1, explication: "Il est incorporé au produit en un seul cycle." },
      { q: "La question « pour qui produire ? » porte sur :", choix: ["La répartition de la production", "Le choix des techniques", "Le choix des biens à produire", "Le commerce extérieur"], bonne: 0, explication: "Répartition entre les ménages selon le travail, la propriété ou les besoins." },
      { q: "Raisonner à la marge, c'est comparer :", choix: ["Le gain et le coût d'une unité supplémentaire", "Le total des recettes et le total des coûts", "Le prix moyen et le salaire moyen", "Le passé et le présent"], bonne: 0, explication: "On continue tant que le bénéfice marginal dépasse le coût marginal." },
      { q: "La production totale passe de 30 à 36 tonnes quand on ajoute un quatrième ouvrier. Sa production marginale est de :", choix: ["36 tonnes", "9 tonnes", "30 tonnes", "6 tonnes"], bonne: 3, explication: "Production marginale = 36 − 30 = 6 tonnes ; 9 tonnes est la production moyenne." },
      { q: "La loi des rendements décroissants suppose :", choix: ["Que tous les facteurs augmentent ensemble", "Un progrès technique continu", "Au moins un facteur fixe et une technique donnée", "Que la production totale baisse dès le deuxième ouvrier"], bonne: 2, explication: "Si la technique ou le facteur fixe change, tout le tableau se déplace." },
    ],
  },

  3: {
    titre: "Les agents économiques et le circuit économique",
    description: "Agents économiques et secteurs institutionnels (SNF, SF, APU, ménages, ISBLSM, reste du monde), opérations, circuit simplifié et élargi, fuites et injections.",
    resume: md`
## L'essentiel — Agents et circuit économique

- **Agent économique** : centre de décision autonome ; regroupés en **secteurs institutionnels** selon la fonction principale et les ressources (HCP, SCN 2008).
- **SNF** : produire des biens et services marchands (ventes) ; **SF** : financer et assurer (intérêts, primes).
- **APU** : services non marchands et redistribution (impôts, cotisations) ; État, collectivités territoriales, CNSS.
- **Ménages** : consommer ; les entrepreneurs individuels y sont classés (revenu mixte). **ISBLSM** : associations, ONG.
- **Reste du monde** : non-résidents (critère de résidence, pas de nationalité) ; transferts des MRE.
- Opérations : sur biens et services, de répartition (primaire, redistribution), financières ; chaque flux réel a une contrepartie monétaire.
- Circuit simplifié (Quesnay, 1758) : production = revenu = dépense.
- Fuites : $S$, $T$, $M$ ; injections : $I$, $G$, $X$ ; équilibre : $S + T + M = I + G + X$.
- Identité : $(S - I) = (G - T) + (X - M)$.
- Capacité de financement (épargne > investissement) ou besoin de financement ; intermédiation bancaire.
- Dans un circuit complet, chaque agent vérifie : ressources = emplois + épargne ; la **somme des épargnes** (ménages, entreprises, administrations, reste du monde) est égale à l'**investissement**.
- Le circuit montre l'interdépendance des agents mais ignore les prix, les inégalités internes à chaque groupe, le travail domestique et l'environnement.
`,
    exercices: md`
### Exercice 2 — Quel secteur institutionnel ?

Classez : 1) Maroc Telecom ; 2) une association de soutien scolaire à Salé ; 3) la commune de Marrakech ; 4) un pharmacien installé en nom propre ; 5) Wafa Assurance ; 6) un touriste allemand en vacances à Essaouira ; 7) la CNSS ; 8) Bank Al-Maghrib.

<details><summary>Voir le corrigé</summary>

1) Société non financière. 2) ISBLSM. 3) Administration publique (collectivité territoriale). 4) Ménage (entrepreneur individuel, revenu mixte). 5) Société financière (assurance). 6) Reste du monde (non-résident). 7) Administration publique (administration de sécurité sociale). 8) Société financière (banque centrale).

</details>

### Exercice 3 — Ressources et emplois d'un ménage

Un ménage de Kénitra perçoit 9 000 DH de salaires par mois, 1 500 DH de transferts envoyés par un fils installé en Italie et 400 DH d'allocations familiales. Il paie 900 DH d'impôts et cotisations, consomme 8 200 DH et épargne le reste. 1) Calculez son épargne. 2) Classez ses ressources (répartition primaire, redistribution, reste du monde). 3) Le ménage est-il à capacité ou à besoin de financement s'il n'investit pas ce mois-ci ?

<details><summary>Voir le corrigé</summary>

1) Ressources : 9 000 + 1 500 + 400 = 10 900 DH. Épargne = 10 900 − 900 − 8 200 = 1 800 DH.

2) Salaires : répartition primaire (rémunération du travail). Allocations familiales : redistribution (prestation sociale). Transferts du fils : flux venant du reste du monde (le fils est non-résident).

3) Épargne 1 800 > investissement 0 : le ménage dégage une capacité de financement de 1 800 DH, qu'il peut placer à la banque.

</details>

### Exercice 4 — Flux réels et flux monétaires

Pour chaque opération, nommez les deux agents, le type d'opération (biens et services, répartition, financière) et le sens du flux **monétaire** :
a) une famille de Beni Mellal achète un lave-linge ;
b) la CNSS verse une pension à un retraité ;
c) une société d'Agadir exporte des sardines en conserve ;
d) une PME obtient un crédit de sa banque ;
e) une usine verse les salaires du mois ;
f) un salarié paie l'impôt sur le revenu.

<details><summary>Voir le corrigé</summary>

| Opération | Type | Sens du flux monétaire |
|---|---|---|
| a) Lave-linge | Biens et services (consommation) | Ménage → société non financière |
| b) Pension | Répartition (redistribution) | Administration publique → ménage |
| c) Exportation | Biens et services | Reste du monde → société non financière |
| d) Crédit | Financière | Société financière → société non financière |
| e) Salaires | Répartition primaire | Société non financière → ménages |
| f) Impôt sur le revenu | Répartition (redistribution) | Ménage → administration publique |

Dans les cas a), c) et e), un flux **réel** (bien ou travail) circule en sens inverse. Dans les cas b) et f), il n'y a **pas de contrepartie directe** : ce sont des transferts. En d), la contrepartie est une **dette** de la PME.

</details>

### Exercice 5 — Compléter le circuit de Zenata

Dans une économie (milliards de DH), les ménages reçoivent 540 des entreprises, 80 de salaires publics et 50 de prestations sociales. Ils consomment 480 et paient 90 d'impôts. Les entreprises vendent aussi 70 à l'État, 150 de biens d'investissement et 200 à l'étranger ; elles importent 230 et paient 60 d'impôts.
1. Calculez l'épargne des ménages, puis celle des entreprises.
2. Calculez le solde des administrations.
3. Calculez l'épargne apportée par le reste du monde.
4. Vérifiez que la somme des épargnes est égale à l'investissement. Quelle part de l'investissement est financée par l'extérieur ?

<details><summary>Voir le corrigé</summary>

**1)** Ménages : ressources $540 + 80 + 50 = 670$ ; épargne $670 - 480 - 90 = \mathbf{100}$. Entreprises : ventes $480 + 70 + 150 + 200 = 900$ ; emplois $230 + 540 + 60 = 830$ ; épargne $900 - 830 = \mathbf{70}$.

**2)** Recettes : $90 + 60 = 150$. Dépenses : $70 + 80 + 50 = 200$. Solde : $\mathbf{-50}$ (déficit).

**3)** Le pays achète 230 à l'étranger et lui vend 200 : le reste du monde apporte $230 - 200 = \mathbf{30}$.

**4)** $100 + 70 - 50 + 30 = 150 = I$ : le circuit est équilibré. L'extérieur finance $\frac{30}{150} = \mathbf{20\ \%}$ de l'investissement.

</details>

### Exercice 6 — Agents, fuites et injections (sujet d'examen)

1. Définissez : agent économique, secteur institutionnel, production non marchande.
2. Classez dans leur secteur institutionnel : a) une compagnie d'assurance ; b) la commune de Taroudant ; c) un menuisier à son compte ; d) une association d'aide aux orphelins ; e) une société anonyme de textile ; f) un touriste espagnol.
3. Dans une économie (milliards de DH) : épargne privée 95, impôts nets 160, importations 210, dépenses publiques 185, exportations 170. Calculez l'investissement qui équilibre le circuit.
4. Vérifiez l'identité $(S - I) = (G - T) + (X - M)$ et interprétez les trois soldes.
5. Les exportations baissent de 20. Le circuit est-il encore équilibré ? Que va-t-il se passer ?

<details><summary>Voir le corrigé</summary>

**1)** *Agent économique* : centre de décision autonome qui exerce une fonction économique. *Secteur institutionnel* : regroupement d'agents ayant la même fonction principale et le même type de ressources. *Production non marchande* : services fournis gratuitement ou à un prix très inférieur à leur coût.

**2)** a) Sociétés financières ; b) administrations publiques ; c) ménages (entrepreneur individuel) ; d) ISBLSM ; e) sociétés non financières ; f) reste du monde.

**3)** Fuites : $95 + 160 + 210 = 465$. Injections : $I + 185 + 170 = I + 355$. Donc $I = 465 - 355 = \mathbf{110}$.

**4)** $S - I = 95 - 110 = \mathbf{-15}$ ; $G - T = 185 - 160 = \mathbf{+25}$ (déficit public) ; $X - M = 170 - 210 = \mathbf{-40}$ (déficit extérieur). On a bien $25 - 40 = -15$. L'épargne privée ne couvre ni tout l'investissement ni le déficit public : le pays emprunte 40 à l'extérieur.

**5)** Injections : $110 + 185 + 150 = 445 < 465$. Les fuites dépassent les injections : les entreprises ont des invendus, réduisent leur production et les revenus distribués. L'épargne, les impôts et les importations baissent alors, jusqu'au retour à l'égalité. Barème indicatif : 3 + 3 + 4 + 6 + 4 points.

</details>
`,
    qcm: [
      { q: "Au Maroc, les comptes nationaux sont établis par :", choix: ["Bank Al-Maghrib", "La DGI", "Le HCP", "L'Office des changes"], bonne: 2, explication: "Haut-Commissariat au Plan, selon le SCN 2008." },
      { q: "Un agriculteur exploitant en nom propre est classé dans :", choix: ["Les ménages", "Les SNF", "Les APU", "Les ISBLSM"], bonne: 0, explication: "Entrepreneur individuel, revenu mixte." },
      { q: "La ressource principale des administrations publiques est :", choix: ["Les ventes", "Les impôts et cotisations sociales", "Les intérêts", "Les dons"], bonne: 1, explication: "Elles produisent des services non marchands." },
      { q: "Le critère d'appartenance au reste du monde est :", choix: ["La nationalité", "La monnaie utilisée", "La langue", "La résidence"], bonne: 3, explication: "Un MRE installé à l'étranger est non-résident." },
      { q: "Le Tableau économique (1758) est l'œuvre de :", choix: ["Adam Smith", "Karl Marx", "François Quesnay", "Léon Walras"], bonne: 2, explication: "Première représentation du circuit." },
      { q: "Parmi les éléments suivants, lequel est une fuite du circuit ?", choix: ["Les importations", "Les exportations", "L'investissement", "Les dépenses publiques"], bonne: 0, explication: "Une partie du revenu sort vers le reste du monde." },
      { q: "À l'équilibre du circuit :", choix: ["S + I = G + X", "S + T + M = I + G + X", "C = S", "X = M toujours"], bonne: 1, explication: "Fuites égales aux injections." },
      { q: "Si S − I = 30 et X − M = 10, alors G − T vaut :", choix: ["40", "20", "−20", "10"], bonne: 1, explication: "(S − I) = (G − T) + (X − M), donc 30 = (G − T) + 10." },
      { q: "Les allocations familiales relèvent :", choix: ["De la redistribution", "De la répartition primaire", "Des opérations financières", "De la production"], bonne: 0, explication: "Ce sont des prestations sociales." },
      { q: "Un agent dont l'épargne dépasse l'investissement a :", choix: ["Un besoin de financement", "Un revenu mixte", "Un déficit", "Une capacité de financement"], bonne: 3, explication: "Il peut prêter le surplus." },
      { q: "Dans un circuit complet, la somme des épargnes de tous les agents, reste du monde compris, est égale :", choix: ["À la consommation", "Aux impôts", "À l'investissement", "Au PIB"], bonne: 2, explication: "C'est la règle de cohérence du circuit : l'épargne finance l'investissement." },
      { q: "Une administration reçoit 250 et dépense 270. Elle présente :", choix: ["Un besoin de financement de 20", "Une capacité de financement de 20", "Un équilibre", "Un besoin de financement de 520"], bonne: 0, explication: "Ressources − emplois = 250 − 270 = −20 : c'est un déficit." },
      { q: "Laquelle de ces activités le circuit économique ignore-t-il le plus souvent ?", choix: ["Les exportations de phosphates", "Le versement des salaires", "L'achat d'une voiture", "Le travail domestique non payé"], bonne: 3, explication: "Il ne donne lieu à aucun paiement, donc à aucun flux monétaire." },
    ],
  },

  4: {
    titre: "Production, revenus, consommation et épargne",
    description: "Facteurs de production, valeur ajoutée, productivité, PIB nominal et réel, répartition des revenus, propensions à consommer et à épargner, investissement.",
    resume: md`
## L'essentiel — Production, revenus, consommation, épargne

- **Production** marchande ou non marchande ; facteurs : travail (capital humain), capital fixe et circulant, ressources naturelles.
- **Combinaison productive** : facteurs substituables ou complémentaires ; choix selon le prix relatif des facteurs.
- $\text{VA} = \text{Production} - \text{CI}$ ; additionner les chiffres d'affaires crée des doubles comptes.
- Productivité apparente du travail = production (ou VA) ÷ travailleurs ou heures.
- **PIB** = somme des VA + impôts sur les produits − subventions ; trois optiques : production, revenus, dépenses.
- PIB réel = PIB nominal ÷ indice des prix (base 1) ; la croissance se mesure en volume ; PIB non agricole au Maroc.
- **Répartition primaire** de la VA : salaires, impôts, intérêts, dividendes, autofinancement ; **redistribution** : impôts, cotisations, prestations (loi-cadre 09-21).
- $S = R_d - C$ ; PMC $= C / R_d$ ; propension marginale $c = \Delta C / \Delta R_d$ ; $s = 1 - c$.
- Loi psychologique de Keynes : $0 < c < 1$ et PMC décroissante ; loi d'Engel : part de l'alimentation décroissante avec le revenu.
- Investissement (FBCF) de remplacement, capacité, productivité ; matériel ou immatériel ; dépend de la demande anticipée, de la rentabilité et du taux d'intérêt.
- **TES** : pour chaque produit, production + importations = CI + consommation + FBCF + exportations ; en ligne la destination, en colonne la recette de la branche. PIB → **RNB** (± revenus avec l'étranger) → **RNBD** (+ transferts, dont les MRE) → **épargne nationale** ; au Maroc en 2025 : PIB 1 720,2 et RNBD 1 831 milliards de DH (HCP).
- **Coefficient budgétaire** = part d'un poste dans la dépense ; **élasticité-revenu** entre 0 et 1 : première nécessité ; au-dessus de 1 : bien supérieur ; négative : bien inférieur.
`,
    exercices: md`
### Exercice 2 — Répartition de la valeur ajoutée

Une SARL de confection de Tanger réalise une production de 9 000 000 DH et consomme 5 400 000 DH de tissus, fils, énergie et transport. Elle verse 2 300 000 DH de salaires et cotisations, 250 000 DH d'impôts sur la production, 150 000 DH d'intérêts et 400 000 DH de dividendes. 1) Calculez la VA. 2) Calculez l'autofinancement (ce qui reste à l'entreprise). 3) Calculez la part de chaque bénéficiaire en pourcentage de la VA.

<details><summary>Voir le corrigé</summary>

1) VA = 9 000 000 − 5 400 000 = 3 600 000 DH.

2) Autofinancement = 3 600 000 − 2 300 000 − 250 000 − 150 000 − 400 000 = 500 000 DH.

3) Salariés : 2 300 000 / 3 600 000 ≈ 63,9 % ; État : 250 000 / 3 600 000 ≈ 6,9 % ; prêteurs : 150 000 / 3 600 000 ≈ 4,2 % ; associés : 400 000 / 3 600 000 ≈ 11,1 % ; entreprise : 500 000 / 3 600 000 ≈ 13,9 %. Total : 100 %. La part des salariés est élevée, ce qui est typique d'une activité intensive en travail comme la confection.

</details>

### Exercice 3 — Propensions et loi d'Engel

Deux ménages : A (revenu disponible 5 000 DH, consommation 4 900 DH dont 2 200 DH d'alimentation) et B (revenu 20 000 DH, consommation 15 000 DH dont 3 600 DH d'alimentation). 1) Calculez la PMC et la PMS de chaque ménage. 2) Calculez la part de l'alimentation dans la consommation. 3) Ces résultats confirment-ils Keynes et Engel ?

<details><summary>Voir le corrigé</summary>

1) A : PMC = 4 900 / 5 000 = 0,98 ; PMS = 0,02. B : PMC = 15 000 / 20 000 = 0,75 ; PMS = 0,25.

2) A : 2 200 / 4 900 ≈ 44,9 % ; B : 3 600 / 15 000 = 24 %.

3) Oui : le ménage le plus aisé consomme une part plus faible de son revenu (Keynes : PMC décroissante avec le revenu) et consacre une part plus faible de sa consommation à l'alimentation (loi d'Engel), même s'il dépense davantage en valeur absolue (3 600 DH contre 2 200 DH).

</details>

### Exercice 4 — Le budget d'un ménage de Safi

Le revenu mensuel d'un ménage passe de 6 000 à 7 500 DH. Ses dépenses évoluent ainsi (DH) :

| Poste | Avant | Après |
|---|--:|--:|
| Alimentation | 2 700 | 3 000 |
| Logement | 1 500 | 1 875 |
| Transport et loisirs | 600 | 1 050 |

1. Calculez la dépense totale et l'épargne avant et après.
2. Calculez les coefficients budgétaires avant et après.
3. Calculez l'élasticité-revenu de chaque poste et classez les biens.

<details><summary>Voir le corrigé</summary>

**1)** Avant : dépense $2\,700 + 1\,500 + 600 = 4\,800$ DH, épargne $6\,000 - 4\,800 = \mathbf{1\,200}$ DH. Après : dépense $3\,000 + 1\,875 + 1\,050 = 5\,925$ DH, épargne $7\,500 - 5\,925 = \mathbf{1\,575}$ DH.

**2)** Avant : alimentation $\frac{2\,700}{4\,800} = 56{,}25\ \%$ ; logement $31{,}25\ \%$ ; transport et loisirs $12{,}5\ \%$. Après : alimentation $\frac{3\,000}{5\,925} \approx 50{,}6\ \%$ ; logement $\approx 31{,}6\ \%$ ; transport et loisirs $\approx 17{,}7\ \%$ (total 100 % aux arrondis près).

**3)** Le revenu augmente de $\frac{1\,500}{6\,000} = 25\ \%$. Alimentation : $+11{,}1\ \%$, $e_R = \frac{11{,}1}{25} \approx \mathbf{0{,}44}$ : première nécessité. Logement : $+25\ \%$, $e_R = \mathbf{1}$ : dépense proportionnelle au revenu. Transport et loisirs : $+75\ \%$, $e_R = \mathbf{3}$ : biens supérieurs. La part de l'alimentation baisse : la loi d'Engel est vérifiée.

</details>

### Exercice 5 — Compléter un tableau entrées-sorties

Une économie a deux branches, l'agroalimentaire (A) et les services (B). En milliards de DH :
- A consomme 40 de produit A et 50 de produit B ; B consomme 30 de produit A et 90 de produit B ;
- productions : A = 250, B = 400 ; importations : A = 20, B = 110 ;
- consommation finale de A = 150 ; FBCF : A = 0, B = 100 ; exportations de B = 60.

1. Calculez la valeur ajoutée de chaque branche et le PIB.
2. Trouvez les exportations de A et la consommation finale de B.
3. Vérifiez le PIB par la dépense.

<details><summary>Voir le corrigé</summary>

**1)** CI de la branche A : $40 + 50 = 90$ ; VA $= 250 - 90 = \mathbf{160}$. CI de la branche B : $30 + 90 = 120$ ; VA $= 400 - 120 = \mathbf{280}$. PIB $= 160 + 280 = \mathbf{440}$.

**2)** Produit A : ressources $250 + 20 = 270$ ; CI de produit A $= 40 + 30 = 70$ ; donc $270 = 70 + 150 + 0 + X_A$ et $X_A = \mathbf{50}$. Produit B : ressources $400 + 110 = 510$ ; CI de produit B $= 50 + 90 = 140$ ; donc $510 = 140 + C_B + 100 + 60$ et $C_B = \mathbf{210}$.

**3)** PIB $= C + \text{FBCF} + X - M = (150 + 210) + 100 + (50 + 60) - (20 + 110) = 360 + 100 + 110 - 130 = \mathbf{440}$.

</details>

### Exercice 6 — Le PIB par trois chemins (sujet d'examen)

Comptes d'un pays pour l'année N (milliards de DH) :
- valeurs ajoutées : primaire 110, secondaire 240, tertiaire 510 ; impôts nets de subventions sur les produits 90 ;
- consommation des ménages 560, des administrations 180 ; FBCF 270 ; variation des stocks +10 ; exportations 380 ; importations 450 ;
- rémunération des salariés 330 ; impôts nets sur la production et les importations 120 ;
- revenus reçus de l'étranger 15, versés 35 ; transferts courants nets reçus +85.

1. Calculez le PIB par la production, puis par la dépense.
2. Déduisez l'excédent brut d'exploitation et revenu mixte par l'optique des revenus.
3. Calculez le RNB, le RNBD et l'épargne nationale brute.
4. La nation a-t-elle une capacité ou un besoin de financement ? (On néglige les transferts en capital.)
5. Le PIB de l'année N−1 était de 900 et les prix ont augmenté de 2 %. Calculez la croissance nominale et la croissance réelle.

<details><summary>Voir le corrigé</summary>

**1)** Production : $110 + 240 + 510 + 90 = \mathbf{950}$. Dépense : $560 + 180 + 270 + 10 + 380 - 450 = \mathbf{950}$.

**2)** $950 = 330 + \text{EBE et revenu mixte} + 120$, donc EBE et revenu mixte $= \mathbf{500}$.

**3)** RNB $= 950 + 15 - 35 = \mathbf{930}$. RNBD $= 930 + 85 = \mathbf{1\,015}$. Épargne $= 1\,015 - (560 + 180) = \mathbf{275}$.

**4)** Investissement total : $270 + 10 = 280$. Solde : $275 - 280 = \mathbf{-5}$ : la nation a un **besoin de financement** de 5, couvert par l'extérieur.

**5)** Croissance nominale : $\frac{950}{900} - 1 \approx \mathbf{5{,}56\ \%}$. PIB réel aux prix de N−1 : $\frac{950}{1{,}02} \approx 931{,}4$ ; croissance réelle : $\frac{931{,}4}{900} - 1 \approx \mathbf{3{,}49\ \%}$. Barème indicatif : 5 + 3 + 5 + 3 + 4 points.

</details>
`,
    qcm: [
      { q: "La valeur ajoutée est égale à :", choix: ["Production − consommations intermédiaires", "Chiffre d'affaires − salaires", "Production + stocks", "Bénéfice + impôts"], bonne: 0, explication: "Elle mesure la richesse réellement créée." },
      { q: "Additionner les chiffres d'affaires d'une filière conduit à :", choix: ["Mesurer exactement le PIB", "Des doubles comptes", "Sous-estimer la production", "Mesurer la productivité"], bonne: 1, explication: "Les biens intermédiaires sont comptés plusieurs fois." },
      { q: "Le PIB réel s'obtient en :", choix: ["Ajoutant l'inflation au PIB nominal", "Retirant les impôts", "Multipliant le PIB par la population", "Divisant le PIB nominal par l'indice des prix"], bonne: 3, explication: "On neutralise la hausse des prix." },
      { q: "La loi psychologique fondamentale de Keynes affirme que la propension marginale à consommer est :", choix: ["Supérieure à 1", "Négative", "Comprise entre 0 et 1", "Égale à la propension moyenne"], bonne: 2, explication: "La consommation augmente moins que le revenu." },
      { q: "Le revenu passe de 8 000 à 10 000 DH et la consommation de 7 000 à 8 600 DH. La propension marginale à consommer vaut :", choix: ["0,8", "0,86", "0,875", "1,6"], bonne: 0, explication: "1 600 / 2 000 = 0,8." },
      { q: "Selon la loi d'Engel, quand le revenu augmente, la part de l'alimentation dans le budget :", choix: ["Augmente", "Diminue", "Reste constante", "Devient nulle"], bonne: 1, explication: "Engel, 1857." },
      { q: "L'achat d'une machine pour produire davantage est un investissement de :", choix: ["Remplacement", "Capacité", "Productivité", "Consommation"], bonne: 1, explication: "Il augmente les capacités de production." },
      { q: "En comptabilité nationale, l'investissement est mesuré par :", choix: ["La FBCF", "La VA", "L'EBE", "Le revenu disponible"], bonne: 0, explication: "Formation brute de capital fixe." },
      { q: "La productivité apparente du travail rapporte la production :", choix: ["Au capital", "Au chiffre d'affaires", "Aux salaires", "Au nombre de travailleurs ou d'heures"], bonne: 3, explication: "Elle est apparente car le capital y contribue aussi." },
      { q: "Les intérêts versés par une entreprise rémunèrent :", choix: ["Les salariés", "Les associés", "Les prêteurs", "L'État"], bonne: 2, explication: "Répartition de la valeur ajoutée." },
      { q: "Dans un tableau entrées-sorties, une colonne de consommations intermédiaires montre :", choix: ["Ce qu'une branche utilise pour produire", "Les exportations d'un produit", "La consommation des ménages", "Les impôts payés par la branche"], bonne: 0, explication: "En colonne, on lit la « recette » de la branche ; en ligne, la destination du produit." },
      { q: "On passe du revenu national brut au revenu national brut disponible en ajoutant :", choix: ["L'investissement", "Les importations", "Les transferts courants nets reçus de l'étranger", "L'amortissement"], bonne: 2, explication: "Au Maroc, ce sont surtout les envois des Marocains résidant à l'étranger." },
      { q: "Le revenu augmente de 20 % et la dépense de loisirs de 40 %. L'élasticité-revenu des loisirs vaut :", choix: ["0,5", "20", "0,2", "2"], bonne: 3, explication: "40 ÷ 20 = 2 : supérieure à 1, c'est un bien supérieur." },
    ],
  },

  5: {
    titre: "La monnaie et le financement de l'économie",
    description: "Monnaie S1 : limites du troc, fonctions et formes de la monnaie, agrégats M1 à M3, création monétaire, Bank Al-Maghrib, inflation et financement de l'économie.",
    resume: md`
## L'essentiel — Monnaie et financement

- Troc : double coïncidence des besoins, $n(n-1)/2$ prix relatifs, indivisibilité ; la monnaie devient un équivalent général.
- Trois fonctions (Aristote) : unité de compte, intermédiaire des échanges, réserve de valeur.
- Formes : marchandise, métallique, fiduciaire (cours légal, confiance), scripturale (comptes à vue), électronique ; chèque et carte = instruments de paiement.
- Agrégats de Bank Al-Maghrib : **M1** (fiduciaire + scripturale) ⊂ **M2** (+ comptes sur carnets) ⊂ **M3** (+ dépôts à terme, OPCVM monétaires…).
- **Les crédits font les dépôts** : les banques commerciales créent la monnaie en prêtant, la détruisent au remboursement ; multiplicateur $\Delta B / r$.
- Contreparties : créances sur l'économie, créances nettes sur l'administration centrale, avoirs extérieurs nets.
- **Bank Al-Maghrib** (loi 40-17) : stabilité des prix, émission, taux directeur, réserve obligatoire, supervision, change (panier euro 60 % / dollar 40 %, bande ±5 % depuis 2020).
- **Inflation** : hausse générale et durable des prix, mesurée par l'IPC du HCP ; par la demande, par les coûts, monétaire.
- Théorie quantitative : $MV = PT$ (Fisher, 1911) ; Friedman : phénomène monétaire.
- Financement : autofinancement, indirect (banques), direct (marchés financiers) ; économie d'endettement contre économie de marchés financiers (Hicks).
- **Taux d'intérêt réel** $= \frac{1 + \text{taux nominal}}{1 + \text{inflation}} - 1$ : négatif, il appauvrit l'épargnant et avantage l'emprunteur ; taux directeur de Bank Al-Maghrib : **2,25 %** depuis mars 2025 ; inflation 2025 : 0,8 % (HCP).
`,
    exercices: md`
### Exercice 2 — Classer dans les agrégats

Un ménage de Rabat détient : 3 000 DH en billets, 12 000 DH sur son compte courant, 20 000 DH sur un compte sur carnet, 50 000 DH en dépôt à terme d'un an, 30 000 DH en actions cotées à la Bourse de Casablanca. 1) Calculez sa contribution à M1, M2 et M3. 2) Les actions font-elles partie de la masse monétaire ?

<details><summary>Voir le corrigé</summary>

1) M1 = 3 000 + 12 000 = 15 000 DH. M2 = 15 000 + 20 000 = 35 000 DH. M3 = 35 000 + 50 000 = 85 000 DH.

2) Non : les actions ne sont pas un moyen de paiement et leur valeur fluctue ; il faut les vendre (avec un risque de perte) pour obtenir de la monnaie. Ce sont des placements financiers, pas de la monnaie.

</details>

### Exercice 3 — Création et destruction de monnaie

1) La banque B accorde un crédit de 400 000 DH à un transporteur d'Agadir qui achète un camion. Décrivez l'écriture et son effet sur la masse monétaire. 2) Un an plus tard, le transporteur rembourse 100 000 DH. Quel est l'effet ? 3) Un MRE convertit 5 000 euros en dirhams. Quelle contrepartie de la masse monétaire augmente ?

<details><summary>Voir le corrigé</summary>

1) La banque inscrit 400 000 DH à l'actif (créance sur le client) et 400 000 DH au passif (dépôt à vue du client) : de la monnaie scripturale nouvelle est créée, M1 augmente de 400 000 DH. Le paiement du camion déplace ensuite ce dépôt vers le vendeur sans le détruire.

2) Le remboursement débite le compte du transporteur et réduit la créance de la banque : 100 000 DH de monnaie sont détruits.

3) La conversion de devises augmente les avoirs extérieurs nets du système bancaire ; en contrepartie, des dirhams sont créés et crédités sur le compte du bénéficiaire.

</details>

### Exercice 4 — Épargner fait-il gagner du pouvoir d'achat ?

Un ménage de Larache place 40 000 DH sur un compte rémunéré à 3 % par an. On étudie trois scénarios d'inflation : 1 %, 3 % et 5 %.
1. Calculez le montant disponible au bout d'un an.
2. Calculez le taux d'intérêt réel dans chaque scénario.
3. Pour une inflation de 5 %, exprimez le capital final en pouvoir d'achat de départ. Qui gagne dans ce cas ?

<details><summary>Voir le corrigé</summary>

**1)** $40\,000 \times 1{,}03 = \mathbf{41\,200}$ DH.

**2)** Inflation de 1 % : $\frac{1{,}03}{1{,}01} - 1 \approx \mathbf{+1{,}98\ \%}$. Inflation de 3 % : $\frac{1{,}03}{1{,}03} - 1 = \mathbf{0\ \%}$. Inflation de 5 % : $\frac{1{,}03}{1{,}05} - 1 \approx \mathbf{-1{,}90\ \%}$.

**3)** $\frac{41\,200}{1{,}05} \approx \mathbf{39\,238}$ DH de pouvoir d'achat, moins que les 40 000 DH de départ : l'épargnant **perd** environ 762 DH de pouvoir d'achat. Les **emprunteurs** à taux fixe gagnent : ils remboursent avec une monnaie qui vaut moins.

</details>

### Exercice 5 — Les vagues de crédit

Un client dépose 50 000 DH en billets dans une banque. Le taux de réserve est de 10 %. On suppose que chaque crédit est entièrement redéposé dans une banque.
1. Calculez les dépôts et les crédits des quatre premières vagues.
2. Calculez le total théorique des dépôts, puis celui des crédits accordés.
3. Que devient le total des dépôts si le taux de réserve passe à 20 % ?
4. Pourquoi la création réelle est-elle plus faible que le total théorique ?

<details><summary>Voir le corrigé</summary>

**1)**

| Vague | Dépôt (DH) | Réserve 10 % | Crédit (DH) |
|:--:|--:|--:|--:|
| 1 | 50 000 | 5 000 | 45 000 |
| 2 | 45 000 | 4 500 | 40 500 |
| 3 | 40 500 | 4 050 | 36 450 |
| 4 | 36 450 | 3 645 | 32 805 |

Après quatre vagues, les dépôts cumulés atteignent 171 950 DH et les crédits 154 755 DH.

**2)** Total des dépôts : $\frac{50\,000}{0{,}1} = \mathbf{500\,000}$ DH. Crédits accordés, donc monnaie créée : $500\,000 - 50\,000 = \mathbf{450\,000}$ DH.

**3)** $\frac{50\,000}{0{,}2} = \mathbf{250\,000}$ DH : en doublant le taux de réserve, on divise le total par deux.

**4)** Les clients gardent une partie de l'argent en **billets**, les banques conservent des réserves au-delà du minimum, et il faut des emprunteurs **solvables** et désireux d'emprunter. Le multiplicateur donne un maximum, pas une prévision.

</details>

### Exercice 6 — Monnaie, prix et pouvoir d'achat (sujet d'examen)

Dans un pays, on relève (milliards) : monnaie fiduciaire 420 ; dépôts à vue 880 ; comptes sur carnets 190 ; dépôts à terme 140 ; titres d'OPCVM monétaires 70 ; bons du Trésor détenus par les ménages 160. Le PIB nominal est de 1 530.
1. Calculez M1, M2 et M3. Quel élément n'entre pas dans la masse monétaire ?
2. Quelle est la part des billets et pièces dans M3 ? Commentez.
3. Calculez la vitesse de circulation $V = \dfrac{\text{PIB nominal}}{M3}$.
4. L'année suivante, M3 augmente de 6 %, V reste stable et la production en volume augmente de 3 %. Quelle hausse des prix prévoit la théorie quantitative ?
5. Un institut calcule l'inflation avec quatre postes : alimentation (poids 40 %, hausse 5 %), logement (25 %, 2 %), transport (15 %, 8 %), autres (20 %, 1 %). Calculez l'inflation. Un salarié augmenté de 3 % gagne-t-il en pouvoir d'achat ?

<details><summary>Voir le corrigé</summary>

**1)** M1 $= 420 + 880 = \mathbf{1\,300}$. M2 $= 1\,300 + 190 = \mathbf{1\,490}$. M3 $= 1\,490 + 140 + 70 = \mathbf{1\,700}$. Les **bons du Trésor** (160) sont un placement liquide, hors masse monétaire.

**2)** $\frac{420}{1\,700} \approx \mathbf{24{,}7\ \%}$ : près d'un quart de la monnaie est en espèces, signe d'une économie où les paiements en liquide restent fréquents.

**3)** $V = \frac{1\,530}{1\,700} = \mathbf{0{,}9}$ : une unité de M3 finance en moyenne 0,9 unité de production dans l'année.

**4)** $M V = P Y$, avec $V$ constant : $\frac{1{,}06}{1{,}03} - 1 \approx \mathbf{2{,}9\ \%}$. La monnaie augmente plus vite que la production : l'écart se retrouve dans les prix.

**5)** Inflation : $0{,}40 \times 5 + 0{,}25 \times 2 + 0{,}15 \times 8 + 0{,}20 \times 1 = 2 + 0{,}5 + 1{,}2 + 0{,}2 = \mathbf{3{,}9\ \%}$. Pouvoir d'achat du salarié : $\frac{1{,}03}{1{,}039} - 1 \approx \mathbf{-0{,}9\ \%}$ : il **baisse**, malgré l'augmentation. L'écart entre 2,9 % et 3,9 % rappelle que l'inflation a aussi des causes non monétaires (énergie, sécheresse). Barème indicatif : 5 + 3 + 3 + 4 + 5 points.

</details>
`,
    qcm: [
      { q: "La double coïncidence des besoins est une limite :", choix: ["De la monnaie scripturale", "Du troc", "Du crédit", "De l'inflation"], bonne: 1, explication: "Il faut trouver un partenaire qui veut exactement ce que l'on offre." },
      { q: "Afficher tous les prix en dirhams correspond à la fonction :", choix: ["De crédit", "De réserve de valeur", "D'intermédiaire des échanges", "D'unité de compte"], bonne: 3, explication: "On mesure toutes les valeurs dans la même unité." },
      { q: "La monnaie scripturale est constituée :", choix: ["Des billets", "Des pièces", "Des soldes des comptes à vue", "Des actions"], bonne: 2, explication: "Elle circule par écriture." },
      { q: "Le chèque est :", choix: ["Un instrument de paiement", "Une forme de monnaie fiduciaire", "Un agrégat monétaire", "Une monnaie électronique"], bonne: 0, explication: "Il fait circuler la monnaie scripturale." },
      { q: "L'agrégat M1 comprend :", choix: ["Les dépôts à terme", "La monnaie fiduciaire et les dépôts à vue", "Les actions", "Les bons du Trésor"], bonne: 1, explication: "Ce sont les moyens de paiement immédiats." },
      { q: "L'essentiel de la monnaie est créé par :", choix: ["Le Trésor public", "Les banques commerciales en accordant des crédits", "Les ménages", "La Bourse"], bonne: 1, explication: "Les crédits font les dépôts." },
      { q: "Avec un taux de réserve de 25 %, une injection de 8 000 DH de monnaie centrale peut créer au maximum :", choix: ["32 000 DH", "10 000 DH", "2 000 DH", "200 000 DH"], bonne: 0, explication: "8 000 / 0,25 = 32 000 DH." },
      { q: "L'objectif principal de Bank Al-Maghrib selon la loi 40-17 est :", choix: ["Le plein-emploi", "La hausse des exportations", "L'équilibre budgétaire", "La stabilité des prix"], bonne: 3, explication: "Stabilité des prix, en appui à la politique économique." },
      { q: "Dans l'équation MV = PT, si V et T sont constants et M augmente de 5 %, P :", choix: ["Baisse de 5 %", "Reste stable", "Augmente de 5 %", "Double"], bonne: 2, explication: "Théorie quantitative de la monnaie." },
      { q: "L'inflation favorise :", choix: ["Les emprunteurs", "Les titulaires de revenus fixes", "Les épargnants", "Les exportateurs"], bonne: 0, explication: "La valeur réelle de leur dette diminue." },
      { q: "Un placement rapporte 5 % et les prix augmentent de 7 %. Le taux d'intérêt réel est :", choix: ["Négatif, d'environ −1,9 %", "Positif, de 5 %", "Positif, de 12 %", "Nul"], bonne: 0, explication: "1,05 ÷ 1,07 − 1 ≈ −1,9 % : l'épargnant perd du pouvoir d'achat." },
      { q: "Quand Bank Al-Maghrib relève son taux directeur, elle cherche d'abord à :", choix: ["Augmenter les importations", "Supprimer les impôts", "Fixer le prix du pain", "Freiner le crédit et la hausse des prix"], bonne: 3, explication: "Le refinancement devient plus cher, le crédit ralentit et la demande se modère." },
      { q: "Dans la mourabaha, la banque participative :", choix: ["Prête une somme avec un intérêt variable", "Émet des billets", "Achète le bien puis le revend au client avec une marge connue", "Garantit un gain en Bourse"], bonne: 2, explication: "Elle finance sans intérêt, par une vente avec marge ; cadre : loi 103-12." },
    ],
  },

  6: {
    titre: "Le marché, les prix et le rôle de l'État",
    description: "Formation des prix par l'offre et la demande, structures de marché, défaillances du marché, fonctions de l'État selon Musgrave et carré magique de Kaldor.",
    resume: md`
## L'essentiel — Marché, prix et État

- **Marché** : rencontre de l'offre (croissante avec le prix) et de la demande (décroissante) ; équilibre $Q_d(P^*) = Q_o(P^*)$.
- Au-dessus de l'équilibre : excédent ; en dessous : pénurie ; ajustement par les prix (tâtonnement de Walras, main invisible de Smith).
- Le prix informe, incite et répartit ; un choc sur un déterminant autre que le prix **déplace** la courbe.
- Structures : concurrence pure et parfaite (atomicité, homogénéité, libre entrée, transparence, mobilité), concurrence monopolistique, oligopole, monopole.
- Maroc : loi 104-12 (liberté des prix, Conseil de la concurrence) ; prix réglementés (butane, farine, sucre, médicaments) ; carburants libres depuis 2015.
- **Défaillances** : externalités (taxe pigouvienne, subvention), biens collectifs, asymétries d'information (Akerlof, 1970), monopoles naturels.
- **Musgrave** (1959) : allocation, redistribution, stabilisation.
- État gendarme (régalien) → État providence (après 1945) → État régulateur et stratège (depuis 1980).
- Politiques conjoncturelles (budgétaire, monétaire) et structurelles.
- **Carré magique de Kaldor** (1971) : croissance, plein-emploi, stabilité des prix, équilibre extérieur ; objectifs difficiles à concilier.
- **Élasticité-prix** = variation en % de la quantité ÷ variation en % du prix ; demande inélastique (entre −1 et 0) : une hausse de prix augmente la recette ; élastique (sous −1) : elle la réduit.
- **Stackelberg** (1934) croise vendeurs et acheteurs : monopole, oligopole, **oligopsone**, **monopsone** ; pour aider les ménages, l'État agit sur les **prix** (compensation) ou sur les **revenus** (aides directes).
`,
    exercices: md`
### Exercice 2 — Identifier la défaillance

Pour chaque situation, nommez la défaillance du marché et proposez une réponse publique : 1) une tannerie de Fès rejette ses eaux usées dans l'oued ; 2) un vendeur de voitures d'occasion connaît les défauts cachés du véhicule, l'acheteur non ; 3) aucun habitant d'un quartier n'accepte de financer seul l'éclairage de la rue ; 4) une seule entreprise peut rentablement installer le réseau de tramway d'une ville.

<details><summary>Voir le corrigé</summary>

1) Externalité négative : les riverains et agriculteurs en aval subissent un coût non compensé. Réponses : norme de rejet, taxe sur la pollution, station de traitement mutualisée.

2) Asymétrie d'information (Akerlof) : la méfiance des acheteurs fait baisser les prix et décourage les vendeurs de bons véhicules. Réponses : garantie légale, contrôle technique, obligation d'information.

3) Bien collectif : non rival, non excluable, d'où le passager clandestin. Réponse : la commune finance l'éclairage par l'impôt.

4) Monopole naturel : dupliquer le réseau serait un gaspillage. Réponses : gestion publique ou concession à une entreprise avec des tarifs réglementés.

</details>

### Exercice 3 — Arbitrages du carré magique

Un gouvernement augmente fortement les dépenses publiques pour relancer l'activité. 1) Quels objectifs du carré magique peuvent s'améliorer ? 2) Lesquels risquent de se dégrader ? Expliquez les mécanismes. 3) Quelle fonction de Musgrave est mobilisée ?

<details><summary>Voir le corrigé</summary>

1) La croissance (hausse de la demande) et l'emploi (les entreprises embauchent pour produire davantage).

2) La stabilité des prix (si la demande dépasse les capacités de production, les prix montent) et l'équilibre extérieur (une partie des revenus distribués achète des biens importés, le déficit commercial se creuse). S'y ajoute le déficit public, qu'il faudra financer.

3) La fonction de stabilisation de l'activité.

</details>

### Exercice 4 — Quelle structure de marché ?

Pour chaque situation, donnez la structure de marché et justifiez en une phrase :
a) trois opérateurs vendent des forfaits mobiles à des millions de clients ;
b) une seule entreprise distribue l'eau potable dans une ville ;
c) des centaines de cafés se distinguent par leur décor et leur emplacement ;
d) deux conserveries achètent la production de six cents pêcheurs ;
e) l'armée est seule acheteuse d'un équipement fabriqué par un seul fournisseur ;
f) des milliers de producteurs vendent une orge identique à de nombreux meuniers.

<details><summary>Voir le corrigé</summary>

a) **Oligopole** : quelques vendeurs, beaucoup d'acheteurs. b) **Monopole** (naturel) : un seul vendeur, coûts de réseau très élevés. c) **Concurrence monopolistique** : beaucoup de vendeurs, produit différencié. d) **Oligopsone** : beaucoup de vendeurs, quelques acheteurs qui pèsent sur le prix. e) **Monopole bilatéral** : un vendeur face à un acheteur, le prix dépend de la négociation. f) Situation proche de la **concurrence pure et parfaite** : nombreux vendeurs et acheteurs, produit homogène.

</details>

### Exercice 5 — Bus et cinéma à Agadir

Une société de bus porte le ticket de 4 à 5 DH : le nombre de voyageurs passe de 50 000 à 45 000 par jour. Un cinéma porte l'entrée de 50 à 60 DH : le nombre d'entrées hebdomadaires passe de 1 200 à 840.
1. Calculez l'élasticité-prix dans chaque cas et qualifiez la demande.
2. Calculez les recettes avant et après. Les deux hausses étaient-elles une bonne idée ?
3. Expliquez la différence entre les deux élasticités.
4. L'État veut une taxe qui rapporte des recettes stables. Sur quel type de bien doit-il la placer ? Quelle objection sociale peut-on lui faire ?

<details><summary>Voir le corrigé</summary>

**1)** Bus : prix $+25\ \%$, quantité $-10\ \%$ : $e_P = \frac{-10}{25} = \mathbf{-0{,}4}$ : demande **inélastique**. Cinéma : prix $+20\ \%$, quantité $\frac{840 - 1\,200}{1\,200} = -30\ \%$ : $e_P = \frac{-30}{20} = \mathbf{-1{,}5}$ : demande **élastique**.

**2)** Bus : de $4 \times 50\,000 = 200\,000$ à $5 \times 45\,000 = \mathbf{225\,000}$ DH : la recette augmente. Cinéma : de $50 \times 1\,200 = 60\,000$ à $60 \times 840 = \mathbf{50\,400}$ DH : elle baisse. La hausse n'était rentable que pour le bus (du point de vue de la recette seule).

**3)** Le bus est **nécessaire** pour aller travailler et a peu de substituts bon marché ; le cinéma est un **loisir** avec de nombreux substituts (télévision, plateformes, café).

**4)** Sur un bien à demande **inélastique**, car la quantité vendue baisse peu. Objection : ces biens sont souvent de première nécessité ; la taxe pèse donc plus lourd dans le budget des ménages modestes (chapitre 4, loi d'Engel).

</details>

### Exercice 6 — Sécheresse et marché de l'orge (sujet d'examen)

Sur un marché régional, $Q_d = 480 - 4P$ et $Q_o = 2P - 60$ (Q en milliers de sacs, P en DH par sac).
1. Énoncez la loi de l'offre et la loi de la demande, puis calculez l'équilibre.
2. Une sécheresse transforme l'offre en $Q_o = 2P - 120$. Calculez le nouvel équilibre et la recette totale avant et après.
3. Les autorités importent alors 60 milliers de sacs, vendus au prix du marché. Quel est le nouvel équilibre ?
4. Au lieu d'importer, elles auraient pu bloquer le prix à 90 après la sécheresse. Calculez la pénurie.
5. Les agriculteurs pompent davantage dans la nappe. De quelle défaillance s'agit-il ? Citez deux instruments pour la corriger et la fonction de l'État concernée (Musgrave).

<details><summary>Voir le corrigé</summary>

**1)** Demande : la quantité demandée varie en sens **inverse** du prix ; offre : la quantité offerte varie dans le **même** sens. Équilibre : $480 - 4P = 2P - 60 \Rightarrow 6P = 540 \Rightarrow P = \mathbf{90}$ DH ; $Q = 480 - 360 = \mathbf{120}$ milliers de sacs (vérification : $180 - 60 = 120$).

**2)** $480 - 4P = 2P - 120 \Rightarrow 6P = 600 \Rightarrow P = \mathbf{100}$ DH ; $Q = \mathbf{80}$ milliers de sacs. Le prix monte et la quantité baisse. Recette : de $90 \times 120 = 10\,800$ à $100 \times 80 = 8\,000$ milliers de DH, soit une baisse d'environ 26 %.

**3)** Offre totale : $2P - 120 + 60 = 2P - 60$ : on retrouve l'équilibre initial, $P = \mathbf{90}$ et $Q = \mathbf{120}$ milliers de sacs, dont 60 produits localement.

**4)** À $P = 90$ : $Q_d = 120$ ; $Q_o = 180 - 120 = 60$. Pénurie : $\mathbf{60}$ milliers de sacs, exactement la quantité qu'il fallait importer.

**5)** C'est une **externalité négative** : chaque agriculteur ne paie pas le coût imposé aux autres par la baisse de la nappe. Instruments : quotas de pompage et compteurs, redevance sur l'eau, tours d'eau. Il s'agit de la fonction d'**allocation**. Barème indicatif : 5 + 5 + 3 + 3 + 4 points.

</details>
`,
    qcm: [
      { q: "Si Qd = 200 − 2P et Qo = 3P − 50, le prix d'équilibre est :", choix: ["40", "100", "60", "50"], bonne: 3, explication: "200 − 2P = 3P − 50, donc 5P = 250." },
      { q: "Un prix plafond fixé en dessous du prix d'équilibre provoque :", choix: ["Un excédent", "Aucun effet", "Une pénurie", "Une hausse de l'offre"], bonne: 2, explication: "La demande dépasse l'offre." },
      { q: "L'atomicité est une hypothèse :", choix: ["De la concurrence pure et parfaite", "Du monopole", "De l'oligopole", "De la planification"], bonne: 0, explication: "Aucun agent ne peut influencer le prix." },
      { q: "Un marché dominé par quelques entreprises interdépendantes est :", choix: ["Un monopole", "Un oligopole", "En concurrence monopolistique", "En concurrence parfaite"], bonne: 1, explication: "Exemple : les télécommunications." },
      { q: "La pollution d'une usine qui nuit aux riverains est :", choix: ["Une externalité positive", "Une externalité négative", "Un bien collectif", "Un monopole naturel"], bonne: 1, explication: "Un coût imposé à des tiers sans compensation." },
      { q: "L'analyse du marché des voitures d'occasion (1970) est due à :", choix: ["Akerlof", "Pigou", "Musgrave", "Kaldor"], bonne: 0, explication: "The Market for Lemons : asymétrie d'information." },
      { q: "Selon Musgrave, la lutte contre le chômage relève de la fonction :", choix: ["D'allocation", "De redistribution", "Régalienne", "De stabilisation"], bonne: 3, explication: "Stabiliser l'activité et l'emploi." },
      { q: "Les fonctions régaliennes de l'État comprennent :", choix: ["Les allocations familiales", "La production d'automobiles", "La défense, la police et la justice", "La publicité"], bonne: 2, explication: "C'est le périmètre de l'État gendarme." },
      { q: "Le carré magique de Kaldor ne comprend pas :", choix: ["L'équilibre budgétaire", "Le plein-emploi", "La croissance", "L'équilibre extérieur"], bonne: 0, explication: "Les quatre objectifs : croissance, emploi, prix, équilibre extérieur." },
      { q: "Au Maroc, les ententes et les abus de position dominante sont sanctionnés par :", choix: ["Bank Al-Maghrib", "Le Conseil de la concurrence", "Le HCP", "L'Office des changes"], bonne: 1, explication: "Loi 104-12 sur la liberté des prix et de la concurrence." },
      { q: "Le prix augmente de 10 % et la quantité demandée baisse de 4 %. La demande est :", choix: ["Inélastique", "Élastique", "Unitaire", "Parfaitement élastique"], bonne: 0, explication: "L'élasticité vaut −0,4 : la quantité réagit moins que le prix." },
      { q: "Un marché avec de nombreux vendeurs et quelques acheteurs seulement est :", choix: ["Un monopole", "Un oligopole", "Un oligopsone", "Une concurrence pure et parfaite"], bonne: 2, explication: "Dans l'oligopsone, ce sont les acheteurs, peu nombreux, qui pèsent sur le prix." },
      { q: "Quand la demande est inélastique, une récolte exceptionnelle :", choix: ["Augmente toujours le revenu des agriculteurs", "Ne change pas le prix", "Supprime la demande", "Peut réduire la recette des agriculteurs"], bonne: 3, explication: "Le prix chute plus fortement que la quantité n'augmente." },
    ],
  },

  7: {
    titre: "Les systèmes économiques",
    description: "Systèmes économiques : capitalisme et ses variétés, socialisme planifié et ses limites, transitions, économie mixte et trajectoire de l'économie marocaine.",
    resume: md`
## L'essentiel — Les systèmes économiques

- **Système économique** : institutions et règles qui répondent aux trois questions ; critères : propriété, coordination (marché ou plan), mobile (profit ou besoins). Système ≠ régime.
- **Capitalisme** : propriété privée, liberté d'entreprendre, marché et concurrence, salariat, profit ; main invisible (Smith), destruction créatrice (Schumpeter), esprit du capitalisme (Weber, 1905).
- Étapes : marchand, industriel, managérial, financier et mondialisé.
- Variétés : anglo-saxon contre rhénan (Albert, 1991), modèle nordique.
- **Socialisme planifié** : propriété collective, plan impératif (Gosplan), URSS dès 1917 ; industrialisation rapide mais pénuries.
- Critiques : information des prix (Hayek, Mises), économie de pénurie et contrainte budgétaire molle (Kornai, 1980).
- Transitions : gradualisme chinois (1978), thérapie de choc en Europe de l'Est (après 1989-1991).
- **Économie mixte** : marché + intervention publique ; planification indicative ; économie sociale et solidaire.
- Maroc : plans quinquennaux indicatifs, marocanisation (1973), PAS (1983), privatisations (loi 39-89), libre-échange, État stratège, NMD (2021).
- Constitution de 2011, article 35 : propriété, liberté d'entreprendre, libre concurrence ; le Maroc est une économie mixte à dominante de marché.
- Comparer marché et plan sur trois problèmes : **informer**, **inciter**, **répartir** ; courants et idées clés : mercantilistes (excédent), physiocrates (produit net), classiques (main invisible, loi de Say), Marx (plus-value), néoclassiques (utilité marginale), Keynes (demande effective), Friedman (monnaie).
- **Économie sociale et solidaire** : coopératives (loi 112-12, ODCO), mutuelles, associations ; un membre = une voix, excédents partagés de façon limitée.
`,
    exercices: md`
### Exercice 2 — Planification impérative ou indicative ?

Classez chaque mesure : 1) le Gosplan ordonne à une usine de produire 50 000 paires de chaussures ; 2) un plan national fixe un objectif de 3 millions d'hectares irrigués et propose des subventions aux agriculteurs qui investissent dans le goutte-à-goutte ; 3) l'État fixe les prix de tous les biens de consommation ; 4) une stratégie industrielle propose des terrains équipés et des primes aux constructeurs automobiles qui s'installent dans une zone franche.

<details><summary>Voir le corrigé</summary>

1) Planification impérative : ordre obligatoire donné à une entreprise d'État.

2) Planification indicative : un objectif national et des incitations, les agriculteurs restant libres de leurs décisions.

3) Planification impérative : les prix ne résultent plus du marché mais d'une décision centrale.

4) Politique incitative d'un État stratège : les entreprises restent libres de venir ou non ; c'est compatible avec l'économie de marché.

</details>

### Exercice 3 — Schumpeter et la destruction créatrice

Les plateformes de VTC et les applications de livraison se développent dans les grandes villes marocaines, en concurrence avec les petits taxis et certains commerces. 1) Expliquez ce phénomène avec la notion de destruction créatrice. 2) Qui gagne, qui perd ? 3) Quel rôle peut jouer l'État ?

<details><summary>Voir le corrigé</summary>

1) Une innovation (application mobile, géolocalisation, paiement en ligne) crée de nouvelles activités et de nouveaux emplois, et menace des activités existantes : pour Schumpeter, ce mouvement est le moteur du capitalisme.

2) Gagnants : les consommateurs (service plus pratique, parfois moins cher), les entreprises innovantes et leurs chauffeurs ou livreurs. Perdants : les activités anciennes (titulaires d'agréments de taxi, commerces moins adaptés), au moins à court terme.

3) L'État peut adapter la réglementation (conditions d'exercice, assurance, fiscalité), protéger les travailleurs des plateformes (couverture sociale) et accompagner la reconversion des perdants, sans bloquer l'innovation.

</details>

### Exercice 4 — Qui défend cette idée ?

Attribuez chaque phrase à un courant ou à un auteur, puis dites quelle place elle donne à l'État (forte, limitée, minimale) :
a) « Un pays s'enrichit quand il vend à l'étranger plus qu'il n'achète. »
b) « Chacun suit son intérêt et la société y gagne sans l'avoir voulu. »
c) « Quand les ménages et les entreprises dépensent trop peu, le budget public doit prendre le relais. »
d) « Le profit vient du travail que l'ouvrier fournit sans être payé. »
e) « Si la quantité de monnaie augmente trop vite, les prix suivent. »
f) « Seule l'agriculture crée une richesse nette. »

<details><summary>Voir le corrigé</summary>

a) **Mercantilistes** : État fort (protection, réglementation). b) **Adam Smith** et les classiques (main invisible) : État limité aux fonctions régaliennes et à quelques travaux publics. c) **Keynes** : intervention forte en période de crise. d) **Marx** (plus-value) : critique du capitalisme, appropriation collective des moyens de production. e) **Friedman** et les monétaristes : État limité, règle monétaire. f) **Physiocrates** (Quesnay) : État minimal, « laisser faire ».

</details>

### Exercice 5 — Le prix fixé par le plan

Dans une économie planifiée, le prix d'un kilo de sucre est fixé à 20 unités. La demande est $Q_d = 500 - 10P$ et l'offre des usines $Q_o = 80 + 5P$ (en tonnes).
1. Calculez la demande, l'offre et la pénurie au prix du plan.
2. Pour la quantité réellement produite, quel prix les acheteurs seraient-ils prêts à payer ? Que risque-t-il d'apparaître ?
3. Une réforme libère le prix. Calculez le nouvel équilibre.
4. Qui gagne et qui perd à la réforme ? Proposez une mesure d'accompagnement.

<details><summary>Voir le corrigé</summary>

**1)** $Q_d = 500 - 200 = \mathbf{300}$ t ; $Q_o = 80 + 100 = \mathbf{180}$ t ; pénurie de $\mathbf{120}$ t.

**2)** Pour 180 t : $500 - 10P = 180 \Rightarrow P = \mathbf{32}$. L'écart entre 20 et 32 crée un **marché noir** : ceux qui obtiennent du sucre au prix officiel peuvent le revendre plus cher. Les autres paient en temps, dans les files d'attente.

**3)** $500 - 10P = 80 + 5P \Rightarrow 15P = 420 \Rightarrow P = \mathbf{28}$ ; $Q = 500 - 280 = \mathbf{220}$ t. La production augmente de 40 t et la pénurie disparaît.

**4)** Gagnent : les producteurs et les acheteurs qui ne trouvaient pas de sucre. Perdent : ceux qui étaient servis à 20, surtout les ménages modestes, et les revendeurs du marché noir. Mesure : une **aide directe** aux ménages modestes, financée par exemple par l'économie de subventions aux usines.

</details>

### Exercice 6 — Situer une économie entre marché et plan (sujet d'examen)

| Indicateur | Pays X | Pays Y | Pays Z |
|---|--:|--:|--:|
| Valeur ajoutée totale (milliards) | 900 | 600 | 750 |
| dont entreprises publiques | 90 | 480 | 225 |
| Prix fixés par l'État, sur 100 produits | 5 | 85 | 20 |
| Plan | Aucun | Impératif | Indicatif |

1. Rappelez les trois critères d'un système économique et la différence entre système et régime.
2. Calculez la part du secteur public dans la valeur ajoutée de chaque pays et caractérisez chaque économie.
3. Lequel ressemble le plus au Maroc ? Donnez trois arguments.
4. Question de réflexion : « L'économie mixte réunit-elle les avantages du marché et ceux du plan ? » Donnez un plan détaillé en deux parties.

<details><summary>Voir le corrigé</summary>

**1)** Régime de **propriété**, mode de **coordination** (marché ou plan), **mobile** de l'activité. Le système est un modèle abstrait ; le régime est la forme concrète qu'il prend dans un pays à une époque.

**2)** X : $\frac{90}{900} = \mathbf{10\ \%}$ : économie de marché libérale. Y : $\frac{480}{600} = \mathbf{80\ \%}$, plan impératif, 85 % des prix fixés : économie **planifiée**. Z : $\frac{225}{750} = \mathbf{30\ \%}$, plan indicatif, 20 % des prix fixés : économie **mixte**.

**3)** Le pays **Z** : au Maroc, le secteur privé domine mais de grandes entreprises et établissements publics existent ; les prix sont libres sauf une liste limitée (loi 104-12) ; les plans ont été indicatifs. On ajoute l'article 35 de la Constitution de 2011.

**4)** *I. Une combinaison qui corrige les défauts de chaque système* : A) le marché informe et incite ; B) l'État produit les biens collectifs, redistribue et stabilise (Musgrave). *II. Une combinaison qui a ses propres difficultés* : A) coût budgétaire, risque de capture et de mauvaise gestion ; B) frontière à redéfinir sans cesse (privatisations, protection sociale, urgence climatique). *Conclusion* : l'économie mixte est un dosage, pas une recette ; sa réussite dépend de la qualité des institutions. Barème indicatif : 4 + 6 + 4 + 6 points.

</details>
`,
    qcm: [
      { q: "Le critère qui ne sert pas à caractériser un système économique est :", choix: ["Le régime de propriété", "Le mode de coordination", "La langue officielle", "Le mobile de l'activité"], bonne: 2, explication: "Les trois critères : propriété, coordination, mobile." },
      { q: "La destruction créatrice est une notion de :", choix: ["Schumpeter", "Marx", "Keynes", "Weber"], bonne: 0, explication: "L'innovation remplace les activités anciennes." },
      { q: "L'Éthique protestante et l'esprit du capitalisme (1905) est l'œuvre de :", choix: ["Adam Smith", "Max Weber", "Michel Albert", "Karl Marx"], bonne: 1, explication: "Rôle des valeurs culturelles dans l'essor du capitalisme." },
      { q: "En URSS, l'organisme chargé de la planification était :", choix: ["Le Comecon", "Le Gosplan", "Le Politburo économique", "La Banque d'État"], bonne: 1, explication: "Il fixait quantités, moyens et prix." },
      { q: "L'expression « économie de pénurie » est due à :", choix: ["Kornai", "Hayek", "Albert", "Deng Xiaoping"], bonne: 0, explication: "János Kornai, 1980." },
      { q: "Michel Albert oppose le capitalisme anglo-saxon au capitalisme :", choix: ["Chinois", "Soviétique", "Marchand", "Rhénan"], bonne: 3, explication: "Capitalisme contre capitalisme, 1991." },
      { q: "La Chine engage ses réformes vers le marché à partir de :", choix: ["1949", "1991", "1978", "2001"], bonne: 2, explication: "Réformes graduelles de Deng Xiaoping." },
      { q: "La planification indicative :", choix: ["Fixe des orientations sans contraindre les entreprises", "Impose des quotas aux entreprises", "Supprime le marché", "Fixe tous les prix"], bonne: 0, explication: "Exemple : la France après 1946, les plans marocains." },
      { q: "La marocanisation date de :", choix: ["1956", "1973", "1983", "1989"], bonne: 1, explication: "Participation marocaine majoritaire imposée dans certaines entreprises." },
      { q: "L'article de la Constitution de 2011 qui garantit la liberté d'entreprendre est l'article :", choix: ["6", "120", "77", "35"], bonne: 3, explication: "Il garantit aussi le droit de propriété et la libre concurrence." },
      { q: "Dans une coopérative, le pouvoir de vote est en principe :", choix: ["Proportionnel au capital", "Réservé au fondateur", "D'une voix par membre", "Confié à l'État"], bonne: 2, explication: "La gestion démocratique distingue la coopérative de la société commerciale." },
      { q: "« Seule l'agriculture donne un produit net » est l'idée centrale :", choix: ["Des physiocrates", "Des mercantilistes", "Des monétaristes", "Des keynésiens"], bonne: 0, explication: "Quesnay en fait le point de départ de son Tableau économique (1758)." },
      { q: "Un prix fixé par le plan nettement sous le prix d'équilibre provoque surtout :", choix: ["Des invendus", "Une baisse de la demande", "Une hausse de la production", "Une pénurie et un marché noir"], bonne: 3, explication: "La demande dépasse l'offre, et ceux qui obtiennent le bien peuvent le revendre plus cher." },
    ],
  },


  8: {
    titre: "Croissance, développement et fluctuations",
    description: "Croissance économique et sa mesure, taux annuel moyen, sources de la croissance, développement et IDH, développement durable, cycles et crises économiques.",
    resume: md`
## L'essentiel — Croissance, développement, fluctuations

- **Croissance** : hausse durable du PIB réel (Perroux) ; taux $= (\text{PIB}_t - \text{PIB}_{t-1}) / \text{PIB}_{t-1}$.
- Taux annuel moyen $= (\text{PIB}_{\text{fin}} / \text{PIB}_{\text{début}})^{1/n} - 1$ ; temps de doublement ≈ $70 / g$.
- PIB par habitant, PPA ; limites du PIB : informel, travail domestique, répartition, environnement.
- Croissance extensive (plus de facteurs) ou intensive (productivité) ; **Solow** (1956) : progrès technique exogène, rendements décroissants du capital.
- **Croissance endogène** (Romer) : recherche, capital humain, infrastructures, externalités ; institutions (North, Acemoglu).
- Maroc : investissement élevé, productivité modeste ; NMD (2021) : doubler le PIB par habitant d'ici 2035.
- **Développement** : transformation qualitative des structures (Perroux, 1961) ; **IDH** du PNUD (1990, Sen) = moyenne géométrique santé, éducation, revenu.
- Rostow (1960) : cinq étapes, dont le décollage ; critique du schéma linéaire.
- **Développement durable** (Brundtland, 1987) : trois piliers ; Noor Ouarzazate, COP22 (2016), stress hydrique.
- Cycle : expansion, retournement, récession ou dépression, reprise ; Kitchin (3-4 ans), Juglar (8-10 ans), Kondratiev (40-60 ans) ; crises de 1929, 1973, 2008, 2020.
- **Déflateur** = PIB nominal ÷ PIB réel × 100 ; PIB réel = quantités de l'année × prix de l'année de base ; croissance par habitant = (1 + croissance du PIB) ÷ (1 + croissance de la population) − 1.
- Indice de **Gini** (0 = égalité parfaite) et croissance **inclusive** ; politiques **contracycliques** : soutenir en récession, freiner en surchauffe.
`,
    exercices: md`
### Exercice 2 — Croissance ou récession ?

PIB réel trimestriel d'un pays (indice) : T1 : 100 ; T2 : 101,2 ; T3 : 101,5 ; T4 : 100,9 ; T5 : 100,1 ; T6 : 100,6. 1) Calculez la variation de chaque trimestre. 2) Le pays a-t-il connu une récession ? Si oui, quand ? 3) Situez les phases du cycle.

<details><summary>Voir le corrigé</summary>

1) T2 : +1,2 % ; T3 : 101,5 / 101,2 − 1 ≈ +0,30 % ; T4 : 100,9 / 101,5 − 1 ≈ −0,59 % ; T5 : 100,1 / 100,9 − 1 ≈ −0,79 % ; T6 : 100,6 / 100,1 − 1 ≈ +0,50 %.

2) Oui : le PIB recule pendant deux trimestres consécutifs (T4 et T5), ce qui correspond à la définition usuelle de la récession.

3) Expansion en T2 et T3 (avec un ralentissement en T3), retournement après T3, récession en T4 et T5, reprise en T6.

</details>

### Exercice 3 — Croissance et développement

Un pays exportateur de pétrole affiche un PIB par habitant élevé et une croissance de 6 % par an, mais l'espérance de vie y reste de 62 ans, un adulte sur trois est analphabète et la richesse est concentrée dans une petite élite. 1) Peut-on parler de croissance ? de développement ? 2) Quel indicateur permettrait de mieux mesurer sa situation ? 3) Que recommanderiez-vous pour transformer la croissance en développement ?

<details><summary>Voir le corrigé</summary>

1) Il y a croissance (hausse durable du PIB réel), mais peu de développement : les structures sociales et le bien-être de la majorité ne progressent pas ; c'est une croissance sans développement, fréquente dans les économies de rente.

2) L'IDH, qui combine santé, éducation et revenu : les faibles indices de santé et d'éducation le tireraient nettement vers le bas par rapport au classement selon le seul PIB par habitant. On peut y ajouter un indicateur d'inégalités (coefficient de Gini) ou de pauvreté.

3) Utiliser la rente pour investir dans l'éducation et la santé (capital humain), diversifier l'économie (industrie, services) pour réduire la dépendance au pétrole, redistribuer par la fiscalité et la protection sociale, et renforcer les institutions (transparence, lutte contre la corruption).

</details>

### Exercice 4 — Croissance du PIB et niveau de vie

Le PIB réel d'un pays passe de 500 à 520 milliards de DH et sa population de 20 à 20,3 millions d'habitants.
1. Calculez le taux de croissance du PIB et celui de la population.
2. Calculez le PIB par habitant des deux années et son taux de croissance.
3. À ce rythme, en combien d'années le niveau de vie moyen doublerait-il (règle de 70) ?
4. Peut-on affirmer que tous les habitants vivent mieux ?

<details><summary>Voir le corrigé</summary>

**1)** PIB : $\frac{520}{500} - 1 = \mathbf{4\ \%}$. Population : $\frac{20{,}3}{20} - 1 = \mathbf{1{,}5\ \%}$.

**2)** Année 1 : $\frac{500 \times 10^9}{20 \times 10^6} = \mathbf{25\,000}$ DH. Année 2 : $\frac{520 \times 10^9}{20{,}3 \times 10^6} \approx \mathbf{25\,616}$ DH. Croissance : $\frac{1{,}04}{1{,}015} - 1 \approx \mathbf{2{,}46\ \%}$.

**3)** $\frac{70}{2{,}46} \approx \mathbf{28}$ ans.

**4)** Non : c'est une **moyenne**. Si les revenus supplémentaires vont à une minorité, la majorité peut ne rien gagner. Il faut regarder aussi l'indice de Gini, le taux de pauvreté, l'emploi et l'accès aux services.

</details>

### Exercice 5 — Une croissance en trompe-l'œil

Une région produit du blé et du tissu :

| | Quantité N | Prix N (DH) | Quantité N+1 | Prix N+1 (DH) |
|---|--:|--:|--:|--:|
| Blé (quintaux) | 400 | 300 | 380 | 330 |
| Tissu (mètres) | 1 000 | 50 | 1 100 | 52 |

1. Calculez le PIB nominal des deux années et sa variation.
2. Calculez le PIB réel de N+1 aux prix de N et la croissance réelle.
3. Calculez le déflateur et la hausse des prix.
4. Le journal local titre : « Notre région en plein essor : +7 % ». Que répondez-vous ?

<details><summary>Voir le corrigé</summary>

**1)** N : $400 \times 300 + 1\,000 \times 50 = 120\,000 + 50\,000 = \mathbf{170\,000}$ DH. N+1 : $380 \times 330 + 1\,100 \times 52 = 125\,400 + 57\,200 = \mathbf{182\,600}$ DH. Variation : $\mathbf{+7{,}4\ \%}$.

**2)** PIB réel N+1 : $380 \times 300 + 1\,100 \times 50 = 114\,000 + 55\,000 = \mathbf{169\,000}$ DH. Croissance réelle : $\frac{169\,000}{170\,000} - 1 \approx \mathbf{-0{,}6\ \%}$.

**3)** Déflateur : $\frac{182\,600}{169\,000} \times 100 \approx \mathbf{108{,}0}$ : les prix ont augmenté d'environ 8 %.

**4)** Le chiffre de 7 % est **nominal** : il vient uniquement des prix. En volume, la production a légèrement **reculé**, car la baisse de la récolte de blé n'a pas été compensée par le tissu.

</details>

### Exercice 6 — Croissance, cycle et développement (sujet d'examen)

1. Définissez croissance, expansion et développement.
2. Le PIB réel trimestriel d'un pays est de 250, 247, 245 puis 248 milliards. Calculez les taux de variation. Y a-t-il eu récession ? À quel trimestre commence la reprise ?
3. Sur dix ans, le PIB réel annuel est passé de 640 à 860 milliards. Calculez le taux de croissance annuel moyen.
4. Deux pays ont les indices suivants (santé, éducation, revenu) : P (0,85 ; 0,55 ; 0,65) et Q (0,72 ; 0,70 ; 0,68). Calculez leurs IDH et comparez-les aux moyennes arithmétiques.
5. Le gouvernement du pays P veut améliorer son IDH et sortir de la récession. Proposez une mesure de court terme et une mesure de long terme.

<details><summary>Voir le corrigé</summary>

**1)** *Croissance* : hausse durable du PIB réel. *Expansion* : hausse de courte durée, phase d'un cycle. *Développement* : transformation des structures économiques et sociales qui améliore durablement le bien-être.

**2)** $\frac{247}{250} - 1 = \mathbf{-1{,}2\ \%}$ ; $\frac{245}{247} - 1 \approx \mathbf{-0{,}8\ \%}$ ; $\frac{248}{245} - 1 \approx \mathbf{+1{,}2\ \%}$. Deux trimestres de baisse consécutifs : il y a eu **récession** aux 2<sup>e</sup> et 3<sup>e</sup> trimestres ; la reprise commence au 4<sup>e</sup>. Le niveau de 250 n'est pas encore retrouvé.

**3)** $\left(\frac{860}{640}\right)^{1/10} - 1 = 1{,}34375^{0{,}1} - 1 \approx \mathbf{3{,}0\ \%}$ par an.

**4)** P : $\sqrt[3]{0{,}85 \times 0{,}55 \times 0{,}65} = \sqrt[3]{0{,}303875} \approx \mathbf{0{,}672}$ (moyenne arithmétique 0,683). Q : $\sqrt[3]{0{,}72 \times 0{,}70 \times 0{,}68} = \sqrt[3]{0{,}34272} \approx \mathbf{0{,}700}$ (moyenne arithmétique 0,700). Le pays P est plus pénalisé, car ses trois dimensions sont **déséquilibrées**.

**5)** Court terme : une **relance** (travaux publics, aide aux ménages modestes, baisse du taux directeur). Long terme : investir dans l'**éducation**, sa dimension la plus faible (0,55), ce qui augmente aussi la productivité. Barème indicatif : 3 + 5 + 3 + 5 + 4 points.

</details>
`,
    qcm: [
      { q: "La croissance économique se mesure par l'évolution :", choix: ["Du PIB réel", "Du PIB nominal", "De la masse monétaire", "De l'IDH"], bonne: 0, explication: "On neutralise la hausse des prix." },
      { q: "Le PIB réel passe de 800 à 836. Le taux de croissance est :", choix: ["3,6 %", "4,5 %", "36 %", "4,3 %"], bonne: 1, explication: "836 / 800 − 1 = 4,5 %." },
      { q: "À 5 % de croissance par an, le PIB double en environ :", choix: ["5 ans", "14 ans", "20 ans", "50 ans"], bonne: 1, explication: "Règle de 70 : 70 / 5 = 14 ans." },
      { q: "Dans le modèle de Solow (1956), la croissance durable du niveau de vie vient :", choix: ["Du progrès technique", "De l'accumulation du capital seule", "De la hausse des prix", "Des exportations"], bonne: 0, explication: "Le capital a des rendements décroissants." },
      { q: "Les théories de la croissance endogène sont associées à :", choix: ["Clément Juglar", "Walt Rostow", "François Quesnay", "Paul Romer"], bonne: 3, explication: "Recherche, capital humain, externalités." },
      { q: "L'IDH ne prend pas en compte :", choix: ["L'espérance de vie", "L'éducation", "Les émissions de CO2", "Le revenu par habitant"], bonne: 2, explication: "Ses trois dimensions : santé, éducation, niveau de vie." },
      { q: "Depuis 2010, l'IDH est calculé comme une moyenne :", choix: ["Géométrique", "Arithmétique", "Pondérée par la population", "Harmonique"], bonne: 0, explication: "Elle pénalise les déséquilibres entre dimensions." },
      { q: "La définition du développement durable vient du rapport :", choix: ["Meadows (1972)", "Brundtland (1987)", "Beveridge (1942)", "Stiglitz (2009)"], bonne: 1, explication: "Répondre aux besoins du présent sans compromettre ceux des générations futures." },
      { q: "Le cycle Juglar dure en moyenne :", choix: ["3 à 4 ans", "1 an", "40 à 60 ans", "8 à 10 ans"], bonne: 3, explication: "Cycle des affaires lié à l'investissement et au crédit." },
      { q: "On parle couramment de récession quand le PIB réel :", choix: ["Ralentit", "Croît de moins de 2 %", "Recule pendant au moins deux trimestres consécutifs", "Stagne un mois"], bonne: 2, explication: "Un ralentissement n'est pas une récession." },
      { q: "Le PIB nominal est de 330 et le PIB réel de 300. Le déflateur vaut :", choix: ["90,9", "130", "110", "30"], bonne: 2, explication: "330 ÷ 300 × 100 = 110 : les prix ont augmenté de 10 % depuis l'année de base." },
      { q: "Le PIB réel augmente de 2 % et la population de 2 %. Le PIB réel par habitant :", choix: ["Reste stable", "Augmente de 4 %", "Augmente de 2 %", "Diminue de 2 %"], bonne: 0, explication: "1,02 ÷ 1,02 = 1 : la production par personne n'a pas changé." },
      { q: "Un indice de Gini proche de 0 signifie :", choix: ["Un pays très pauvre", "Une forte croissance", "Une inégalité maximale", "Une répartition très égalitaire des revenus"], bonne: 3, explication: "0 correspond à l'égalité parfaite, 1 à la concentration totale." },
    ],
  },
};

export default chapitres;
