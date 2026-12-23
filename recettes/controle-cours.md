<!-- Partie de la banque de prompts. Sommaire et règles communes (§1) : ../BANQUE_PROMPTS.md (à lire d'abord). -->
> Contrôle d'un cours avant publication (§1.9) — à lire pour toute recette de cours : K1, K2, K3, K5, K7, B1, C13.
> Sommaire, règles communes (§1) et publication (P1) : [`BANQUE_PROMPTS.md`](../BANQUE_PROMPTS.md).

### 1.9 Contrôle d'un cours avant publication : SEO + système marocain (2026-12-06)
**Obligatoire** pour toute recette qui ajoute ou modifie un cours (K1, K2, K3, K5, K7, B1, cours de
prépa de C13). Trois temps : **0) avant d'écrire**, puis a) et b) avant le commit.

**0) Avant d'écrire la première ligne (règle de Saad, 2026-12-07)** — le compte rendu le reprend :
0. **Chercher les vrais documents des professeurs (règle de Saad, 2026-12-08)** — pour tout cours
   ajouté ou refait (« ajoute le cours X », « refais le cours X ») : avant de rédiger, chercher sur
   Google (FR et AR) les **polycopiés de professeurs marocains, supports de cours, séries de TD,
   examens corrigés** du module : requêtes du type `"<module>" S<n> FSJES polycopié pdf`,
   `"<module>" cours pdf professeur fsjes`, `"<module>" TD corrigé fsjes`, `"<module>" examen
   corrigé fsjes`, `site:scribd.com "<module>" fsjes`, `محاضرات <module> pdf`. Sources à fouiller :
   **Scribd**, les sites de partage marocains (fsjes-cours, cours-fsjes, e-tahero, tifawt,
   fsjesmaroc, coursuniversitaire, economie-gestion…), les sites et Moodle des facultés (FSJES Agdal,
   Aïn Chock, Settat, Fès, Marrakech, Agadir, Tanger, Oujda, Mohammedia…), Academia, Doc-Developpement.
   Lire au moins **2 ou 3 documents** (cours + TD ou examen) quand ils sont accessibles (`pdftotext`
   pour un PDF ; page Scribd lue par `get_page_text`), puis **bâtir le cours sur ces documents** :
   plan, ordre des notions, notations, vocabulaire, types d'exercices et de questions d'examen
   qu'on y trouve. Rien n'est recopié : on reformule, on refait les calculs (Node) et on remplace les
   chiffres par des exemples marocains en DH. Les documents lus (titre, faculté, professeur si connu,
   lien) sont listés dans le compte rendu. Aucun document trouvé : le dire et passer au point 1.
   Précédent : `refais le cours de microeconomie s1` (2026-12-08) → la meilleure source marocaine est
   **fdc.ma** (FSJES Aïn Chock, Casablanca), dossier `fdc.ma/FDC/coursdistant/supportsprof/<professeur>/`
   (chercher `fdc.ma supportsprof <module>`) : polycopiés et séries de TD corrigées téléchargeables en
   PDF, lus par `curl` + `pdftotext -layout`. Scribd n'a rien donné d'exploitable pour ce module (pages
   peu nombreuses, souvent sans faculté ni semestre). Les résultats algériens (Béjaïa) et français
   remontent en premier : ne pas les prendre comme programme. Ces documents ont fixé le plan
   (marché et élasticités, puis préférences, équilibre, demande, ensemble de consommation et cas
   particuliers) et les types de questions (axiomes, courbes qui ne se coupent pas, TMS en un point,
   tableau des Um/P, méthode directe et Lagrange, Slutsky et Hicks).
1. **Check programme marocain** : trouver le descriptif officiel du module (maquette FSJES / tcn_*.pdf,
   descriptif de faculté, programme du ministère pour le Bac, programme CPGE) et fixer le plan des
   chapitres **dessus**, dans l'ordre enseigné. Pas de source officielle : le dire et prendre le plan
   commun de deux facultés marocaines.
2. **Check comptabilité marocaine** (tout module avec des chiffres : compta, analytique, fiscalité,
   finance, gestion, Bac compta) : CGNC / PCGE uniquement (classes 1 à 8, comptes à 4 chiffres et plus),
   états de synthèse marocains (bilan, CPC, ESG, TF, ETIC), TVA, IS, IR, CNSS et SMIG **de l'année en
   cours** vérifiés sur DGI / CNSS / BAM avant d'écrire les exercices. Aucun compte ni état français.
3. **Check SEO** : les mots que tapent les étudiants (« <module> S<n> cours PDF exercices corrigés »,
   variantes FR / AR), vérifier qu'aucune page du site ne couvre déjà le sujet (pas de doublon ni de
   cannibalisation), choisir titre du module, titres de chapitres parlants, descriptions, et les
   concours (`MOTIFS`) et le cahier à lier.
4. **Beaucoup d'exercices et de détails** — minimums par chapitre, qui remplacent les anciens
   (3 exercices, 1 100 mots) dans K1, K2, K3, K5, B1 et C13 :
   - onglet Cours **≥ 1 500 mots** (1 200 pour les modules très formalisés : maths, stats), chaque
     notion expliquée en phrases **+ un exemple chiffré marocain juste après** (DH, entreprise, ville) ;
   - **≥ 6 exercices corrigés** : l'exercice type examen du Markdown + 5 en compléments, en difficulté
     croissante (2 d'application directe, 2 intermédiaires, 1 cas de synthèse / sujet d'examen) ;
   - corrections **détaillées pas à pas** : formule, calcul posé, résultat avec unité, phrase
     d'interprétation ; en compta, écritures au journal avec les numéros CGNC, puis le tableau
     ou l'état de synthèse concerné ;
   - **≥ 12 QCM** par chapitre avec explication, et un résumé de 8 à 12 puces avec les formules.
   Un cours trop court pour ces minimums n'est pas publié : on complète d'abord.

**a) Le script** (serveur local lancé : `npm run dev`, ou `--base http://localhost:<port>`) :
```
node scripts/controle-cours.mjs <id du module>            # cours.json, droit.json, prepa.json, master.json
node scripts/controle-cours.mjs /bac/2bac/<matière>       # Bac : chemin de la matière
```
Il lit les **pages rendues** (module + tous ses chapitres, compléments `lib/*Contenu` compris) :
- **SEO** : `<title>` ≤ 70 et unique, meta description 70-155 et unique, une seule H1, canonical
  juste, pas de `noindex`, image de partage, JSON-LD (`BreadcrumbList`, `Course`), ≥ 120 mots par
  chapitre (sinon refus AdSense) et au moins 2 H2, aucun « bientôt / en préparation », titre du
  module avec le semestre ou « FSJES », module présent dans `MOTIFS`, équivalent FR ↔ AR en droit.
- **Richesse** (minimums du 0, depuis le 2026-12-07) : par chapitre, mots de l'onglet Cours
  (≥ 1 500, ≥ 1 200 en maths / stats / informatique), exercices (≥ 6, titres « Exercice N »),
  un corrigé par exercice, QCM (≥ 12), puces du résumé (≥ 8). Un manque = ❌. Pour une retouche
  ponctuelle d'un **ancien** cours (K3 : coquille, chiffre), `--souple` les passe en ⚠️, à
  justifier dans le compte rendu ; un exercice sans corrigé reste ❌ même en `--souple`.
- **Système marocain** : chaque chapitre a au moins un repère marocain (DH, CGNC/PCGE, loi n°,
  dahir, BAM, DGI, CNSS, HCP, AMMC, ville ou entreprise marocaine) ; aucun marqueur d'un autre
  système non justifié (PCG, « compte de résultat », SIG, comptes 401/411/512/607/707, montants en
  euros, SMIC, URSSAF, INSEE, Banque de France, AMF, CAC 40, Code civil, Conseil d'État, Constitution
  de 1958, TVA à 5,5/19,6 %, IRPP, CFE…) ; toute « loi de finances 20xx », « CGI 20xx », « barème 20xx »
  antérieure à l'année dernière est signalée.

❌ = corriger puis relancer (le commit attend un passage sans ❌). ⚠️ = corriger, ou garder en le
justifiant en une ligne dans le compte rendu (ex. « euros : chapitre sur le change, voulu »). Une
comparaison assumée (« en France… alors qu'au Maroc… ») ne compte pas comme erreur.

**b) La checklist à la main** (ce que le script ne peut pas juger) :
1. **Programme** : les chapitres suivent le descriptif national du module au Maroc (maquette FSJES,
   source citée dans `courses titles left.md` ; programme officiel du ministère pour le Bac ; programme
   CPGE pour la prépa), dans l'ordre où il est enseigné, avec le vocabulaire des examens marocains.
2. **Chiffres et taux en vigueur cette année**, vérifiés sur une source officielle datée : CGI et
   loi de finances de l'année (DGI), taux directeur (Bank Al-Maghrib), SMIG/SMAG et cotisations CNSS/AMO,
   données HCP. Un chiffre non vérifié n'est pas écrit (comme dans K1) ; un chiffre ancien est présenté
   comme historique (« en 2023, … »).
3. **Textes juridiques marocains** : loi avec numéro et dahir de promulgation (ex. loi 15-95, Code de
   commerce ; DOC ; Code du travail, loi 65-99 ; Moudawana ; Constitution de 2011), articles cités
   exacts. Pas d'article du droit français présenté comme règle marocaine.
4. **Comptabilité** : CGNC / PCGE seulement (comptes à 4 chiffres et plus : 3421, 4411, 5141, 6111,
   7111, 3455, 4455…), états de synthèse marocains (bilan, CPC, ESG, TF, ETIC).
5. **Exemples** : entreprises, villes et montants en DH du Maroc (une SARL de Fès, l'OCP, une
   coopérative du Souss…),
   pas d'exemples français recopiés.
6. **Cours en arabe** : terminologie des facultés marocaines (ex. « مدونة الأسرة », « ظهير الالتزامات
   والعقود », « القانون رقم … »), pas celle d'un autre pays arabe.
7. **SEO éditorial** : le nom du module tel que les étudiants le tapent (titre + premier paragraphe),
   titres de chapitre parlants (« Tête : détails » au-delà de 65 caractères, §1.7), liens vers les
   concours du module (`MOTIFS`), le cahier s'il existe, et le module cité dans `public/llms.txt`.

Le compte rendu de la recette donne le résultat du script (erreurs / points vérifiés) et une ligne
« Système marocain : programme <source>, chiffres <année / source> ».

---
