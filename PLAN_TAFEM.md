# Plan : section Post-bac, TAFEM d'abord

Établi le 2026-12-22. **Construit le même jour** à la demande de Saad (« ajoute tout ce qui est nécessaire de A à Z et
aussi le générateur ») : guide, 4 pages de méthode (33 types), sujets 2023, 2022 et 2018, générateur.
Tous les autres sujets retrouvés (2024, 2021, 2019 et 2017 à 2007) ajoutés ensuite, le même jour. Mode d'emploi :
recette X2 (`recettes/site.md`). Les sections 6 et 7 gardent le plan d'origine ; l'état réel est ci-dessous.

| Fait | Reste à faire |
|---|---|
| `/tafem`, `/tafem/<épreuve>` (4), `/tafem/sujets/<année>` : 18 sujets, 2007 à 2019, 2021 à 2025 ; `/tafem/generateur` ; commentaires et image de partage sur chaque page | Sujet 2026 (introuvable) ; mémorisation de 2025 (questions 1 à 20) ; questions 31 à 34 de 2019 et 94 à 100 de 2011 |
| 1 769 questions réelles expliquées, 209 inédites, 6 textes de mémorisation inventés et 34 textes à lire pour 17 vrais sujets, 34 modèles de problèmes | Plus d'inédites sur les types courts : problèmes, institutions, expressions |
| Calculateurs de score et de présélection | Points de la section 8, cahier TAFEM, vidéos, calendrier 2027 |

Écarts avec le plan : pas de niveau `post_bac` ni de drapeau `TAFEM_LANCE` (la section s'ouvre quand
`public/data/tafem/banque.json` existe) ; `/tafem/francais` s'appelle `/tafem/linguistique` (nom de l'épreuve) et
`/tafem/entrainement` s'appelle `/tafem/generateur`.

**Niveau de preuve** de chaque information :
- **[O]** officiel : document d'une ENCG, ou livret d'un vrai sujet lu page par page ;
- **[T]** site tiers, à confirmer avant de l'écrire sur le site ;
- **[H]** hypothèse ou calcul de notre part.

---

## 1. L'essentiel

1. **But** : quand un élève tape « TAFEM », « sujet TAFEM corrigé » ou « comment réussir le TAFEM », SaadConcours
   lui donne la méthode, les vrais sujets **expliqués** et un entraînement chronométré avec le vrai barème.
2. **La place à prendre** : les sujets circulent partout en PDF scannés. Nous n'avons trouvé aucun corrigé en ligne
   après 2018, et plusieurs sites donnent un format faux (durées, « 75 % de certitude », anglais dans l'épreuve).
3. **Date à viser** : tout en ligne **fin avril 2027**. Le TAFEM a eu lieu le lundi 21 juillet 2025 et le lundi
   20 juillet 2026 [O pour 2026] ; le prochain tomberait donc vers le **lundi 19 juillet 2027 [H]**.
4. **Décision qui change** : l'espace ENCG avait été supprimé le 2026-10-29 (recette X2 : « ne pas recréer »).
   On rouvre **le concours seulement**, sans cours ENCG (un seul cours par matière, règle §1.6).

---

## 2. Le TAFEM : ce qui est sûr

**Nom officiel sur les livrets** : « Test d'Admission à la Formation en Management » [O]. ENCG Casablanca et Meknès
écrivent « Test d'Admissibilité à la Formation en Management » [O] : citer les deux.

**Format** [O, livrets 2018 et 2023, instructions 2024] : QCM de 100 questions, 4 choix, une seule bonne réponse,
le même sujet pour tout le réseau. Calculatrice et téléphone interdits. Pas de feuille de brouillon, mais on peut
écrire dans le livret. On ne revient jamais à un sous-test terminé.

**Barème** [O] : **+3** réponse juste, **−1** réponse fausse ou plusieurs cases cochées, **0** sans réponse. Maximum : 300.

**Durées** [O] : elles changent d'une année à l'autre, il faut donc lire les consignes du jour.

| Sous-test | Questions | 2018 | 2019 | 2021 | 2022 | 2023 | 2024 |
|---|---:|---:|---:|---:|---:|---:|---:|
| 1. Mémorisation : lecture des 2 textes | | 20 min | 20 min | 20 min | 20 min | 20 min | **15 min** |
| 1. Mémorisation : réponses | 20 | 15 min | 15 min | 15 min | 15 min | 15 min | 15 min |
| 2. Résolution de problèmes | 20 | 45 min | 45 min | 60 min | 60 min | 60 min | **50 min** |
| 3. Connaissances générales | 30 | 20 min | 20 min | 20 min | 20 min | 20 min | 20 min |
| 4. Linguistique (français) | 30 | 20 min | 20 min | 20 min | 20 min | 20 min | 20 min |
| **Total** | **100** | **2 h** | **2 h** | **2 h 15** | **2 h 15** | **2 h 15** | **2 h** |

De 2007 à 2017, les durées de chaque livret sont dans `DUREES` (`lib/tafem.js`) : de 2 h à 2 h 35.
Pour 2025 et 2026, aucune durée officielle retrouvée. Référence d'entraînement : **2024**, la plus serrée.

**Admission** :
- Inscription sur cursussup.gov.ma ; en 2026 du 19 juin au 10 juillet, présélection le 14, test le 20 [O pour le test,
  T pour le reste], résultats le 23 juillet [T].
- Note de présélection = 75 % national + 25 % régional [T, plusieurs sites concordants].
- Seuils 2025 cités : 12 (Éco-gestion, Sciences maths), 14 (PC, SVT) [T]. Un autre site donne 12,5 à 13,5 et plus de 14,5.
- Places 2026 : 5 100 selon Tawjihnet, qui cite la circulaire 04/1362 du 18 juin 2026 ; 4 850 selon Cap Mission [T].
- 12 ENCG, dont Al Hoceima, nouvelle en 2026 [T].

---

## 3. Ce que montrent les vrais sujets

Lecture des sujets 2018 (partielle), 2022 (complète) et 2023 (questions 1 à 78). C'est le cœur de notre avantage.

### Sous-test 1 : mémorisation
- **Les textes sont des articles de presse récents** [O] : Maroc Hebdo du 29 mars 2022, Le Matin du 23 mai 2022,
  Le Matin du 22 mars 2023, ActuIA du 16 mai 2023. Soit **mars à mai de l'année du concours**.
- **Thèmes** : inflation et Bank Al-Maghrib, eau et dessalement (2022 **et** 2023), emploi et IA, dette mondiale, dirham.
- **Environ 16 questions sur 20 demandent un chiffre, une date ou une période** (2022 comme 2023). Le reste : ville,
  sigle, classement.
- **Le piège** : les mauvais choix sont souvent d'autres chiffres du même texte.

### Sous-test 2 : problèmes
- Niveau collège et tronc commun, pas le programme de 2e Bac. La difficulté vient du temps, sans calculatrice.
- Types vus : ensembles (« ni l'un ni l'autre »), pourcentages successifs, fractions et partages, âges, moyennes,
  PPCM, vitesse et durée, travail en commun, divisibilité, équations simples, suites et nombre manquant,
  négation et réciproque, **« ces informations suffisent-elles ? »** (2022 et 2023).
- L'ordre n'est pas celui de la difficulté [O] : la dernière question peut être la plus facile.

### Sous-test 3 : connaissances générales
- Environ **11 à 12 questions sur 30 portent sur le Maroc** : institutions, histoire, sport, culture, économie.
- Le reste : géographie, organisations et sigles, littérature, sciences, actualité de l'année.
- **Des questions reviennent** : la tour Hassan et les Almohades (2022 et 2023), le sigle CEDEAO (2018 et 2022),
  la Coupe du monde 2026 (2022 et 2023).

### Sous-test 4 : français
- Uniquement du français dans les pages lues. Orthographe, grammaire, conjugaison, lexique [O].
- Points qui reviennent : participe passé, pluriels et nombres en lettres, subjonctif, voix active et passive,
  homophones, paronymes, genre des noms, synonymes et antonymes, proverbes et expressions.

---

## 4. Comment réussir : les méthodes à enseigner

### Le barème d'abord
| Situation | Gain moyen par question [H, calcul] |
|---|---:|
| Aucune idée (1 chance sur 4) | 0 |
| 1 choix éliminé (1 sur 3) | +0,33 |
| 2 choix éliminés (1 sur 2) | +1 |
| Certain | +3 |

**Règle : dès qu'un choix est éliminé avec certitude, on répond.** Le conseil « réponds seulement si tu es sûr
à 75 % » fait perdre des points. Sans aucune idée, laisser vide : on n'y gagne rien en moyenne, et on perd du temps.

### Mémorisation (7 min 30 par texte, 45 s par question)
1. Première lecture rapide : le sujet et le plan du texte.
2. Deuxième lecture : relier **chaque chiffre à une étiquette** (qui, quoi, quand), jamais un chiffre seul.
3. Fermer les yeux et réciter les paires ; relire uniquement ce qui manque.
4. Repérer les chiffres voisins (prévu / réel, 2021 / 2022) : ce sont les pièges.
5. Répondre d'abord aux questions du texte le mieux retenu.

### Problèmes (2 min 30 par question)
1. Trois passages : faciles tout de suite, moyens ensuite, longs à la fin.
2. Partir des réponses : tester les choix, souvent plus rapide que poser l'équation.
3. Écarter par l'ordre de grandeur, la parité, le dernier chiffre.
4. Connaître 12 modèles types par cœur, pas 200 exercices différents.

### Connaissances générales (40 s par question)
1. Un socle fixe : Maroc, sigles, capitales, dates, auteurs, unités.
2. Un carnet d'actualité tenu de septembre à juillet, avec un effort sur mars à juin.
3. Ne jamais bloquer : on sait, on élimine, ou on passe.

### Français (40 s par question)
1. Vingt règles suffisent pour l'essentiel ; les travailler par erreur, pas par chapitre.
2. Tenir une liste personnelle de fautes et la relire chaque semaine.
3. Lire un article par jour : cela prépare aussi les sous-tests 1 et 3.

### Programme de l'élève
| Période | Travail |
|---|---|
| Janvier à mai | Le Bac reste prioritaire (c'est la présélection). 20 à 30 min par jour : 1 article, 5 problèmes, 10 questions |
| Après le national | Intensif : 1 sous-test chronométré par jour, 1 sujet complet par semaine |
| 2 dernières semaines | 1 sujet complet tous les 2 à 3 jours, reprise des erreurs, actualité |
| Veille et jour J | Pas de nouveau contenu. CIN, convocation, stylo à bille bleu ou noir ; aucun blanco |

---

## 5. Sources et liens

### Officielles (à consulter avant chaque publication)
| Source | Usage |
|---|---|
| [cursussup.gov.ma](https://www.cursussup.gov.ma/) | Inscription, présélection, résultats |
| [Instructions TAFEM 2024, ENCG Tanger](https://encgt.ma/wp-content/uploads/2024/07/Instructions-relatives-au-deroulement-du-test_TAFEM-2024.pdf) | Barème, durées, consignes |
| [Avis TAFEM 2026, ENCG Casablanca](https://encgcasa.ma/documents/516/avis_aux_candidats_TAFEM_2026.pdf) | Date et centres 2026 |
| [Convoqués 2026, ENCG Meknès](https://www.encg.umi.ac.ma/actualites/liste-des-candidats-convoques-au-tafem-2026-encg-meknes) | Consignes du jour J |

`tafem.ma` **n'est pas officiel** : c'est un blog Blogger avec publicité. Le dire aux élèves.

### Annales (liens testés le 2026-12-22)
| Source | Contenu | État |
|---|---|---|
| [tawjih.pro](https://tawjih.pro/fr/anciens-concours-encg) | 16 sujets : 2007 à 2019, 2021, 2022, 2023, sans corrigé | Tous les PDF répondent ; 2019 : page 14 du livret absente (questions 31 à 34), même scan chez Tawjihnet et dreamjob.ma |
| [groupe-reussite.fr](https://groupe-reussite.fr/ressources/annales-concours-maroc-encg/) | Sujets et corrigés annoncés de 2007 à 2018 | Serveur instable ; 2012 et 2015 jamais ouverts |
| [Forum Tawjihnet](https://www.tawjihnet.net/vb/t16747) | Sujets 2007 à 2019, 2021, 2023 (Drive, archive.org) | Liens non testés |
| [dreamjob.ma](https://www.dreamjob.ma/orientation/exemple-concours-encg/) | Sujets et corrigés | Refuse la lecture automatique, à ouvrir à la main |

**2019 et 2011 sont incomplets partout** : les questions 31 à 34 de 2019 et 94 à 100 de 2011 (dernière page) sont à demander
aux abonnés, livret en main.

**2024 retrouvé (2026-12-22)** : [concoursmedecine.ma](https://concoursmedecine.ma/concours-encg-tafem-2024-2025/tafem-encg-resolution-de-problemes/epreuve), 14 pages, 100 questions, livret **ressaisi** et non scanné. Durées identiques aux instructions officielles 2024 ; textes : Le Figaro du 28 mai 2024 et L'Opinion du 1er juin 2024 (article retrouvé). Leur 2023 correspond à notre livret sur les questions 21 à 39. Questions 35 et 40 douteuses : à comparer au PDF de [prepaenpoche](https://prepaenpoche.com/concoursencg/), réservé aux inscrits. Ne pas copier leurs corrigés.

**2025 retrouvé en partie (2026-12-23)** : questions 21 à 100 dans un [post Instagram public](https://www.instagram.com/p/DZXzeJrDR_d/) (texte ressaisi, quelques fautes de saisie), recoupées avec l'[aperçu gratuit de PrepMyTAFEM](https://prepmytafem.ma/annales/2025), qui réserve le livret complet à ses abonnés payants. Les deux versions diffèrent aux questions 22, 68, 71, 84 (réserve ou neutralisation). Corrigés rédigés par nous.

**2020 n'existe pas** : concours supprimé à cause du Covid, admission sur les notes du Bac ([Le360, 10 mai 2020](https://fr.le360.ma/societe/covid-19-encg-ensaconcours-supprimes-et-admission-sur-dossier-pour-quatre-grandes-ecoles-214996)).

**Introuvables : 2026 et la mémorisation de 2025.** À demander aux abonnés (chaîne WhatsApp, Instagram). Le premier site qui
publie 2024 à 2026 avec corrigé prend un avantage net.

### Culture générale et textes d'entraînement
Le Matin, Maroc Hebdo, Médias24, L'Économiste ; Bank Al-Maghrib, HCP, Office des Changes, CESE, Cour des comptes.

### Concurrents
| Site | Ce qu'il fait | Notre réponse |
|---|---|---|
| [Tawjihnet](https://www.tawjihnet.net/bac-concours-encg-tafem-cursussup-2026-2027/) | Très rapide sur l'actualité | Ne pas courir après les annonces, faire la préparation |
| [Cap Mission](https://www.capmission.ma/concours-encg-corrige-pdf) | 4 PDF de simulation, cours payants | Entraînement interactif gratuit |
| [ConcoursPrêt](https://concourspret.com/blog/preparation-tafem-encg) | Entraînement avec inscription ; épreuves mal décrites | Sans compte, format officiel |
| [OpenExamPrep](https://open-exam-prep.com/practice/ma-tafem-encg) | QCM en anglais, annonce du français et de l'anglais | En français, fidèle au livret |

---

## 6. Ce qu'on construit

Espace **« Post-bac »** entre Bac et Prépa dans `lib/espaces.js`. Page d'entrée `/tafem`.

| Page | Contenu | Priorité |
|---|---|---|
| `/tafem` | Guide complet : format, barème, durées par année, calendrier, programme de l'élève, liste des sujets | 1 |
| `/tafem/memorisation` | Méthode + textes **originaux** chronométrés avec questions | 1 |
| `/tafem/resolution-de-problemes` | Les 12 modèles types, méthode, exercices corrigés | 1 |
| `/tafem/culture-generale` | Fiches Maroc, sigles, monde, sciences, actualité datée | 1 |
| `/tafem/francais` | Les 20 règles, pièges, exercices | 1 |
| Fiches des sujets | 2023, 2022, 2021, 2019, 2018 d'abord, puis 2017 à 2007 ; chaque réponse expliquée | 1 puis 2 |
| `/tafem/entrainement` | Séries courtes et concours blanc complet : chronomètre par sous-test, +3 / −1 / 0, bilan par type d'erreur | 2 |
| Calculateurs (dans `/tafem`) | Note de présélection ; score selon justes, fausses et vides | 2 |
| Cahier TAFEM (boutique) | 5 concours blancs inédits. Exercices exclusifs, jamais repris du gratuit | 3 |

**À réutiliser** : niveau de concours (`lib/concoursNiveaux.js`, modèle CNAEM), générateur d'examen blanc
(`ExamenClient.js`), format de `quiz.json`, ancien niveau `post_bac` et page `/concours/post-bac` dans Git (`dc8224b`).

**Règles à respecter**
- Drapeau `TAFEM_LANCE = false` jusqu'à ce que les 5 pages de priorité 1 et 3 sujets soient prêts (§1.6, et un examen
  Ezoic est en cours) : aucune page vide, aucun « bientôt ».
- Tout est statique : chronomètre et score dans le navigateur, aucune invocation du Worker (§1.4).
- **Ne pas reproduire les articles de presse des livrets** (droits du Matin, de Maroc Hebdo) : donner la référence, les
  données utiles aux réponses, et nos propres textes pour s'entraîner.
- Ne pas remettre en ligne les PDF des autres sites ni copier leurs corrigés : transcrire et corriger nous-mêmes.
- Une réponse d'actualité porte sa date (« en juillet 2022 »).
- Aucune information **[T]** affichée comme officielle.
- Supprimer la redirection `/concours/post-bac` seulement si cette adresse est réutilisée.

---

## 7. Étapes

| Étape | Quand | Livrable | Terminé quand |
|---|---|---|---|
| 0. Socle | Début janvier | Espace caché, niveau `post_bac`, recette X2 réécrite | `npm run check` passe, rien de visible en ligne |
| 1. Trois sujets | Janvier | 2023, 2022, 2021 transcrits et corrigés | 300 questions expliquées, calculs vérifiés |
| 2. Méthodes | Février | Les 4 pages de méthode et le guide `/tafem` | Chaque page cite de vrais exemples de sujets |
| 3. Lancement | Début mars | Ouverture, liens depuis `/bac/2bac`, sitemap, IndexNow | Pages demandées à l'indexation |
| 4. Entraînement | Mars et avril | Concours blanc et séries, 300 questions inédites | Un sujet complet faisable sur téléphone |
| 5. Annales | Avril et mai | 2019 et 2018, puis 2017 à 2007 | 5 sujets fin avril, le reste ensuite |
| 6. Cahier et vidéos | Mai | Cahier TAFEM, 4 à 6 vidéos (une par sous-test, barème, erreurs) | En boutique avant le national |
| 7. Saison | Juin et juillet | Calendrier, seuils et actualité mis à jour ; appel aux sujets 2027 | Sujet 2027 corrigé dans la semaine |

**Après le TAFEM** : ISCAE, EST, BTS, FST, ENSA… Conditions et épreuves à vérifier une par une ; on n'ouvre une page que
si la demande Search Console la justifie.

**À mesurer** : impressions et clics sur « tafem » et « encg », nombre de concours blancs terminés, ventes du cahier.

---

## 8. À vérifier avant de publier

1. Durées officielles 2025 et 2026.
2. Seuils et places, sur cursussup.gov.ma ou dans la circulaire.
3. Poids exact du national et du régional, et règle régionale de choix des écoles (citée depuis 2025).
4. Sujets 2024, 2025 et 2026 : appel aux abonnés.
5. Volume de recherche « tafem » dans Search Console (site) et saisonnalité.
