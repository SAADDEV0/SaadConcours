<!-- Partie de la banque de prompts. Sommaire et règles communes (§1) : ../BANQUE_PROMPTS.md (à lire d'abord). -->
> Concours particuliers : C9 (licence d'excellence), C11 (master droit), C13 (CNAEM). **Lire aussi `recettes/concours.md`** (schéma, formats, scans et contrôles de C1, auxquels ces recettes renvoient).
> Sommaire, règles communes (§1) et publication (P1) : [`BANQUE_PROMPTS.md`](../BANQUE_PROMPTS.md).

### C9 — Concours de licence d'excellence
Licences d'excellence (parcours sélectifs, accès en **S5 après le DEUG**) : même fichier
`concours.json`, même schéma, avec `"niveau": "licence_excellence"`. Le site les affiche sur
`/concours/licence-excellence` (et plus sur `/concours`, réservé au Master). Depuis le 2026-10-10
c'est un **espace à part** (`lib/espaces.js`, clé `excellence`, couleur or) : entrée du header,
de « Je prépare… », sa section sur l'accueil (derniers sujets) et sa colonne de pied de page.
1. Même déroulé que C1, avec ces spécificités :
   - **Source principale** : forum semistre.com, section « Concours d'accès aux licences d'excellences »
     (`https://semistre.com/forums/concours-dacces-aux-licences-dexcellences.31/page-N`). Chaque fil
     a des pièces jointes `/attachments/…-jpg.N/` et souvent un PDF dont les pages sont des JPEG
     **compressés en Flate** (`/FlateDecode /DCTDecode`) : extraire le flux puis `zlib.inflateSync`.
     fsjesmaster.com n'a **aucun** sujet de LE (vérifié en septembre 2026).
     **semistre est épuisé depuis le 2026-10-10** : ses 13 fils sont en base ou écartés (le fil
     « Information et Communication » n'a pas de faculté identifiable ; le fil `.162` renvoie vers
     les fils `.161` et `.166`). Ses « quiz » LE Finance Agdal sont des ressaisies sans année.
   - **Sources suivantes : Studocu, puis Scribd** (précédent : 10 sujets 2023-2024 ajoutés le
     2026-10-10). Recherche dans le navigateur intégré : `studocu.com/row/search/<mots>` (requêtes
     utiles : « licence d'excellence concours », « councour d'excellence ») et
     `scribd.com/search?query=…`, puis lire les `a[href*="/document/"]`.
     - Studocu : les pages sont des images `doc-assets.studocu.com/<hash>/html/bgN.png?Policy=…` ;
       l'URL signée de `bg1.png` vaut pour toutes les pages du document (`bg2.png`, `bg3.png`… avec
       la même requête), même celles affichées floutées. Elles sont entourées de bandes blanches
       (les rogner) et d'un filet noir en bas.
     - Scribd : `curl` de la page `scribd.com/document/<id>/x` donne les `…/pages/N-xxx.jsonp`
       (gzip) ; chacun contient l'URL `html.scribd.com/…/images/N-xxx.jpg` (remplacer l'hôte par
       `html.scribdassets.com`, en-tête `Referer: https://www.scribd.com/`). Beaucoup de documents
       Scribd sont des annonces, des listes de candidats ou des « sujets types » inventés : à écarter.
     - Toujours vérifier la faculté par l'en-tête ou, à défaut, par la liste officielle des
       licences d'excellence de la faculté (précédent : Meknès, archive Wayback de
       `fsjes-umi.ac.ma/wp-content/uploads/2024/08/Licence-PE-Master.pdf`). Un titre Studocu se
       trompe souvent d'école (« ENCG Tanger » pour un sujet de la FSJES Meknès).
     - Même faculté, même session, plusieurs licences : une fiche par licence. Sujet recyclé d'une
       année sur l'autre (CCA Souissi 2023 et 2024, 38 questions sur 40 identiques) : deux fiches,
       qui renvoient l'une à l'autre.
   - Marques à effacer sur ces photos : texte rouge « Pr … / rejoindre groupe whatsapp » posé sur
     le sujet, encart blanc « Le petit économiste », pied « Scanné avec CamScanner ». Le rouge
     s'efface par couleur (r > 140, r − g > 70, r − b > 60, plus le liseré rose et le halo cyan
     de la compression JPEG), remplacé par le papier voisin (60e centile par bloc de 12 px, lissé),
     **pas** par diffusion depuis les bords (elle étale le noir du texte voisin). Les mots du sujet
     masqués par le rouge se recomposent en Times New Roman (même méthode que `recomposer-scan.mjs`).
     Ne pas effacer les pastilles vertes ou coches d'un candidat quand elles touchent les lettres.
   - `filiere` : la sous-filière de `lib/taxonomy.js` la plus proche de la licence (LE CCA →
     CCA ; Ingénierie comptable, fiscale et financière → Fiscalité & Gestion Financière ; Marketing
     digital → Marketing Digital & E-Commerce ; Entrepreneuriat / management de projet →
     Entrepreneuriat & Management de Projets). `master_reel` porte l'**intitulé exact de la licence**.
   - `id` : `<annee>_<Ville>_<Etab>_LE_<Licence abrégée>` (ex. `2024_Agadir_FSJES_AitMelloul_LE_CCA`).
   - Les scans portent souvent les coches d'un candidat, fréquemment fausses : ne jamais les reprendre,
     le dire dans le bandeau du corrigé.
   - Faculté absente de l'en-tête : la déduire de l'intitulé exact + de l'année (appels à candidature),
     et l'écrire dans `notions_cles` et le bandeau du corrigé (précédent : FP Safi 2024).
   - Sujet seulement ressaisi (pas de scan) : `images: []` et le signaler (précédent : Commerce
     International Souissi 2023).
2. Le texte de `/concours/licence-excellence` (nombre de sujets, plage de questions, modules les plus
   fréquents, liste des établissements) est calculé depuis les données : rien à retoucher à la main.

### C11 — Concours de Master en droit
Section créée le 2026-10-22 (« add section pour droit concours et ajoute 10 concours de fsjes ») :
même fichier `concours.json`, même schéma et même déroulé que C1/C2, avec `"niveau": "master_droit"`
(`lib/concoursNiveaux.js`). Ces fiches ne sont pas sur `/concours` (Master économie-gestion) mais sur
`/concours/droit`, onglet « Masters de droit » de l'espace Master (`lib/espaces.js`, ouvert par le
contenu `concours-droit` de `lib/contenusPublies.mjs`). Les derniers sujets s'affichent aussi en bas de
`/droit` (« Après la licence ») et dans la section Master de l'accueil. Textes de la page calculés sur les
sujets en base (formats, langues, matières, facultés) : rien à retoucher quand un sujet s'ajoute.
1. **Champs propres** : `categorie: "DRT"` et `filiere` = une sous-filière DRT de `lib/taxonomy.js`
   (affaires et entreprise ; contentieux, justice et modes alternatifs ; civil, famille et immobilier ;
   droit public et science politique). `id` : `<annee>_<Ville>_<Etab>_<Master abrégé>` comme en C1.
   `etablissement` : le nom de la faculté qui a organisé l'épreuve (« FSJP Ait Melloul (Ibn Zohr) » pour
   une faculté de droit issue de la FSJES : pas de renommage). **Sujet en arabe : `master_reel` en arabe**
   (à ma demande, 2026-10-24), sans « ماستر » devant (la fiche l'ajoute), et le nom français dans
   `master_fr`, placé juste après. La fiche titre en arabe (H1 et `<title>` « ماستر … — FSJES … 2024 :
   الموضوع والتصحيح », `concoursSeo.js`), la carte isole l'arabe dans un `<bdi>`, `master_fr` sert à la
   description, à la recherche et à l'image de partage (satori ne sait pas dessiner l'arabe : le build
   plante). Sujet en français : `master_reel` en français, pas de `master_fr`. `modules` en **français** : ils
   relient la fiche aux cours de Droit (`MOTIFS_DROIT`, `lib/concoursParModule.js`) et aux cours FSJES.
   Sujet en français qui cite de l'arabe (épreuve bilingue, traduction) : pas de `langue`, la fiche passe
   ses blocs commençant par l'arabe en `dir="rtl"` (`marquerBlocsArabes`) et le PDF prend la police arabe.
2. **Sujet en arabe** : `"langue": "ar"`. La fiche passe l'énoncé et le corrigé en `dir="rtl"`, les blocs
   sans lettre arabe repassent en écriture latine (`marquerBlocsLatins`, `concoursFormat.js`) ; le PDF
   charge la police arabe (`concoursPdf.js`). Énoncé transcrit en arabe, options `A)` `B)`… une par ligne,
   questions en `**1)**`, `**1-**` ou `**Question 1 -**` comme sur le sujet. **Corrigé rédigé en arabe**
   (langue de la copie attendue), précédé du bandeau en français puis d'une ligne en arabe, séparés par
   une ligne `>` vide (sinon le bandeau prend la direction de l'arabe). Pas d'arabe dans la phrase du
   bandeau français. Sujet en français : pas de champ `langue`.
3. **Sources** (précédent du 2026-10-22) : `wadifa-info.com/fr/modeles-concours/acces-master-doctorat`
   (tableau par année, scans `content/modeles/<n>/page_NN.jpg`), puis fsjesmaster (articles « نموذج امتحان
   القبول في ماستر… » et « Exemple Concours Master Droit… »). Bandeau vert « wadifa-info.com » en bas de
   chaque scan : le couper (première ligne verte détectée), puis effacer « Scanné avec CamScanner »,
   « Scanned with » et les marques de profs (« Cours de français Ali Lmghari ») avant `filigrane-scans.mjs`.
   Logo CamScanner posé sur le texte : blanchir seulement le gris clair du logo (180-220) loin de l'encre,
   jamais par seuil global (les lettres floues partent). fsjesmaster récent : la ligne noire
   « www.fsjesmaster.com » n'est pas reconnue par `nettoyer-scans.mjs` → `effacer` + `seuil: 200` dans
   les exceptions. Écarté : scans trop flous pour être transcrits sans deviner (FSJP Aït Melloul, gestion
   publique territoriale et professions juridiques 2026), facultés hors FSJES quand on demande « FSJES »
   (FP Taza, faculté de Charia de Fès).
   **Se fier à l'en-tête du sujet, pas au titre wadifa** (précédent du 2026-10-23) : la page « Gouvernance »
   de Kelâa des Sraghna porte le sujet du master Contentieux civil et immobilier, et celle « FSJES Salé » du
   master Droit civil économique est un sujet de Souissi. Annotations d'un candidat (coche, cercle, cadre,
   chiffres) **de la même couleur que l'encre** (`encre: true` ne les voit pas) : effacer par zones les seuls
   pixels plus sombres que le fond local (médiane 21 px), en protégeant les lignes du sujet, puis comparer
   à la photo ; un aplat blanc laisse un rectangle visible sur une photo grise.
   Coches et lettres entourées restées sur un scan publié (audit du 2026-10-28) : scan fsjesmaster
   repris par `nettoyer-scans.mjs` → re-télécharger la photo et ajouter chaque coche aux zones `effacer`
   des exceptions (Meknès, Famille et droit 2024). Scan sans procédé reproductible (wadifa, Settat DRA
   2023) → sur le webp publié : pixels plus sombres que le papier de la zone remis à la couleur du papier,
   puis la lettre (« b- », « a. ») redessinée avec une lettre intacte de la même page, placée par
   corrélation sur la lettre d'origine. Relever les zones sur une grille fine (×3, repère tous les 20 px) :
   lues sur une bande réduite, elles tombent sur la mauvaise ligne. Planche avant/après de chaque zone
   avant d'écrire, et mettre à jour le bandeau du corrigé (« effacées du scan », plus « visibles »).
4. Depuis la décision ministérielle de juillet 2025, beaucoup de masters sélectionnent sur dossier : peu
   de sujets 2025 existent. Les plus récents en base sont ceux de la session 2026-2027 (Aïn Chock, Aït Melloul).
   Au 2026-10-23, wadifa-info n'a plus de sujet de droit en arabe daté de 2025 ou 2026 hors de la base, à part
   ceux écartés ci-dessus. **Sources épuisées au 2026-10-23** (après trois passes, 60 sujets de droit en
   base) : wadifa-info (`acces-master-doctorat`, 196 modèles) et fsjesmaster n'ont plus de sujet de master
   de droit hors base (constat revu le 2026-10-30, voir plus bas), en arabe comme en français ; restent seulement des concours de recrutement (ANCFCC),
   des doctorats, la Faculté de Charia de Fès et un master de la FP de l'Université Moulay Ismaïl (ville
   non indiquée). Recherche élargie du 2026-10-23 (3 sujets en français trouvés) : **Studocu** n'a aucun
   sujet de master de droit marocain (le recueil « FSJES-Meknès 2008-2017 » est verrouillé après 6 pages
   et porte sur l'économie) ; **mesconcours.ma** (47 sessions de droit) n'a que des sujets en arabe
   ressaisis sans scan, et son contenu est protégé : ne rien en reprendre ; almaster.ma, economie-gestion.com,
   9rayti, orientation-chabab : annonces seulement ; concoursmaster.blogspot.com : listes de questions sans
   faculté ni année. Ce qui a servi : archive.org de **fsjesmaroc.info** (CDX
   `web.archive.org/cdx/search/cdx?url=fsjesmaroc.info*`, images encore servies par blogspot), un ancien
   modèle wadifa hors filtre « droit » (Gouvernance publique 2014) et un article fsjesmaster classé en
   science politique (Communication politique 2022). Pour aller plus loin : demander des sujets.
   **Nouvelle source du 2026-10-30 (30 sujets ajoutés, 90 en base) : fsjesouissi.com**, blog de droit en
   arabe : flux `feeds/posts/default?alt=json&max-results=150&start-index=N` (≈ 1 050 articles), filtrer
   « ماستر » + « نماذج / امتحان ». Photos de 480-600 px datées surtout de 2016 à 2020, avec cadres, ellipses
   et titres rouges, jaunes ou bleus ajoutés par le blog ; une même page mélange des facultés : se fier à
   l'en-tête du scan, pas au titre (la page « مكناس » contient Mohammedia). Elle est épuisée pour les sujets
   datés et lisibles ; restent des listes de questions sans faculté ni année, 2016 et avant (Nador,
   Tétouan, Meknès) et un QCM de 10 pages à l'en-tête non identifié. Autres ajouts possibles dans la
   sélection : fsjesmaster classé en science politique ou en affaires (Études diplomatiques,
   Études internationales, Affaires internationales). Faculté de Charia de Fès acceptée quand la commande
   dit « droit » sans dire « FSJES ». Toujours écartés : Aït Melloul 2026 (flou confirmé au zoom), Aïn Chock
   réf. 3282 (scan détruit).
   Nettoyage de ces photos teintées : ne pas utiliser `nettoyer-photo.mjs`, dont la détection du stylo
   bleu efface aussi l'encre sur une photo bleutée. D'abord une balance des blancs par canal (division
   par le fond de chaque canal), puis canal max et courbe noir → blanc ; les titres et cadres de couleur
   disparaissent. Titre coloré qui laisse un fantôme : masque de saturation (max − min > 60 après balance),
   jamais sur un sujet manuscrit à l'encre bleue. Titre jaune à ombre noire : rectangle. Marque fsjesmaster
   en diagonale sur photo sombre : seuil blanc 178, à vérifier page par page ; sur un sujet manuscrit,
   elle reste visible → texte seul, `images: []`.
   Anciens scans wadifa (2017-2023, ≈ 350 px de large) : filigrane « wadifa-info.com » gris en diagonale.
   `nettoyer-scans.mjs` les blanchit (Meknès 2023, Famille et droit, illisible) : égaliser le fond à la place
   (niveaux de gris, fond = médiane 25 px puis flou, rapport pixel/fond ramené entre 0,50 et 0,86, agrandi
   ×2), puis `filigrane-scans.mjs`. Avec le canal max au lieu du gris, la même méthode efface aussi le
   surligneur jaune et le filigrane rose de fsjesmaster ; la ligne noire « www.fsjesmaster.com » se
   blanchit par un rectangle. Une photo de moins de 500 px trop dégradée : texte seul, `images: []`.
5. **Texte abrogé depuis l'épreuve** (2026-12-23, loi 58-25 sur la procédure civile) : l'énoncé ne change jamais. Le corrigé
   d'une épreuve passée garde le droit de sa date et reçoit, en dernier paragraphe du bandeau, une note
   « **القانون الجاري به العمل اليوم :** … » (« **Droit en vigueur aujourd'hui :** … » en français) avec les articles actuels et
   les règles qui ont changé. Un sujet de la session 2026-2027 se corrige avec la loi 58-25 : à la faculté de Charia de Fès
   2026, la question 33 devient A et B (article 76 : requête écrite ou voie électronique ; la déclaration orale ne vaut plus
   que devant le juge de proximité, article 332). Correspondances vérifiées, ancien CPC → loi 58-25 : 1 → 11, 16 → 27 et 28,
   27 → 66, 28 → 67, 31 → 76, 37 → 83, 50 → 109, 55 → 117, 71 → 135, 111 → 181, 143 → 219, 212 → 274, 303 → 346, 335 → 358,
   359 → 381, 379 → 402, 402 → 429, 448 → 470. Un numéro voisin ne suffit pas : la 274 change la règle du tribunal compétent.
6. Contrôles et fin de recette comme C1 (`audit-qcm.mjs`, miroirs, rendu, `npm run check`).
   Commit : « Ajoute N concours de Masters de droit … ».

### C13 — Sujets du CNAEM (classes prépa ECT / ECS)
Espace **« Prépa ECT / ECS »** (`lib/espaces.js`, clé `prepa`, couleur sky), créé le 2026-11-15 (« on va
commencer à travailler sur classe prépa ECS et ECT », ECT d'abord). Niveau de concours `cnaem`
(`lib/concoursNiveaux.js`, `isCnaem`, `optionCnaem`), liste `/concours/cnaem` (`app/concours/cnaem/page.js`,
avec le tableau des épreuves et coefficients de la notice CNAEM 2026), onglet ouvert au premier sujet publié
(`concours-cnaem`, `lib/contenusPublies.mjs`). Le CNAEM ouvre les 12 ENCG, l'ESCA et Rabat Business School
(1 240 places en 2026) ; l'ISCAE n'y est plus. Précédent : 10 sujets ECT (2026-11-15) — économie-droit 2017
à 2020, maths 2014, 2015, 2017 et 2019, gestion-management-informatique 2019 et 2020 ; puis 6 sujets ECS (2026-12-21) — maths 2014,
2017 et 2020, entreprise 2019 et 2020, HGGMC 2019 ; puis 6 sujets (2026-12-22) — ECS entreprise 2015, 2017 et 2018, ECT gestion 2017 et 2018,
ECT économie-droit 2015.
1. **Fiche** (`concours.json`, schéma de la section C avec ces valeurs) : `id` `<annee>_CNAEM_<ECT|ECS>_<EcoDroit|Maths|Gestion>`,
   `ville: ""` (concours national : aucun hub de ville), `etablissement: "CNAEM"`, `filiere`
   `"Option technologique (ECT)"` ou `"Option scientifique (ECS)"`, `categorie: "CPGE"` (`lib/taxonomy.js`),
   `niveau: "cnaem"`, champ propre **`epreuve`** (« Économie-droit », « Mathématiques », « Gestion, management et
   informatique », pour l'ECS « Mathématiques et informatique », « L'entreprise et son environnement », « Histoire,
   géographie et géopolitique du monde contemporain »), `master_reel` = `<épreuve> — option ECT` (c'est le H1).
   Titres SEO calculés par la branche CNAEM de `app/_shared/concoursSeo.js` (« CNAEM 2019 ECT Économie-droit :
   sujet et corrigé »). `modules` : libellés reconnus par `MOTIFS` (`lib/concoursParModule.js`) pour lier
   les cours FSJES (« Économie générale », « Économie du Maroc », « Commerce international », « Droit du travail »,
   « Droit des affaires », « Algèbre linéaire », « Analyse mathématique », « Probabilités », « Analyse financière »,
   « Comptabilité analytique »…).
   **Cours de prépa : séparés de la Licence, et l'ECT séparée de l'ECS** (décision de Saad, 2026-11-21 :
   « courses are completely separated, don't mix stuff, not the same link for everything »). Un cours de
   prépa ne va jamais dans `cours.json` et n'ajoute aucun chapitre « prépa » ou « CNAEM » à un cours FSJES :
   il va dans `public/data/prepa.json` (`{ id: "<cours>-<option>", option: "ect" | "ecs", module, title,
   description, available, content }`, même convention de Markdown), ses compléments dans
   `lib/prepaContenu/<id>.js` déclarés dans `lib/prepaContenu/index.js`, le code dans `lib/prepa.js`. Avant
   le commit : contrôle [§1.9](controle-cours.md#19-contrôle-dun-cours-avant-publication--seo--système-marocain-2026-12-06)
   (`node scripts/controle-cours.mjs <id>`, programme officiel des CPGE marocaines). Pages
   `/prepa/<option>` (liste), `/prepa/<option>/<cours>` (l'id sans le suffixe d'option) et
   `/prepa/<option>/<cours>/<chapitre>` ; onglets « Cours ECT » et « Cours ECS » de l'espace Prépa, ouverts au
   premier cours publié de l'option (`prepa-cours-<option>`, `lib/contenusPublies.mjs`). Liens : une fiche
   CNAEM ne mène qu'aux cours de prépa de son option (`MOTIFS_PREPA`, `lib/concoursParModule.js`) et un
   cours FSJES ne liste aucun sujet du CNAEM. En-tête, exemples et renvois propres à la prépa (pas de
   « voir le cours de Microéconomie du S2 »). Règle 1.6 : rédiger chaque cours à partir du programme et des
   sujets de la prépa, avec son propre plan et ses propres exemples, jamais en copiant un cours FSJES.
   Les pages `/prepa/ecs` et `/prepa/ect` portent un guide (`lib/guidesHubs.js`) : y ajouter chaque nouveau cours
   ou sujet, et revoir les coefficients à chaque notice du CNAEM.
   Précédent (2026-11-21) : `analyse-ect` (Mathématiques : Analyse, 4 chapitres : intégrales, deux
   variables, intégrales généralisées et suites d'intégrales, suites récurrentes et séries) et
   `informatique-gestion-ect` (8 chapitres : SI, Merise, relationnel, 3 chapitres SQL, tableur,
   Scilab/Python ; base fil rouge Atlas Distribution, chaque requête exécutée dans `node:sqlite`). D'abord
   publiés par erreur dans la Licence (chapitres 9 à 12 de `maths_cours`, `infogestion_cours`), retirés le
   même jour avec des 301 vers `/prepa/ect/…` (`public/_redirects`). Dans les gabarits md`…` de compléments,
   aucun backtick : code en blocs `~~~`, formules de tableur en `<code>`, références absolues de tableur
   décrites en phrase (« touche F4 »), jamais avec `$`. Ajoutés le 2026-12-21 : `probabilites-ect` (5 chapitres) et
   `algebre-ecs` (4 chapitres, premier cours ECS) ; le 2026-12-22 : `algebre-ect` (4 chapitres) et `gestion-ect` (11 chapitres : stratégie, comptabilité CGNC, ESG et CAF, équilibre financier, coûts, investissement, marketing, RH ; fil rouge fictif Boughaz Céramique ; aucun programme ECT marocain en ligne, donc plan tiré des sujets 2012 à 2020) et `economie-ect` (12 chapitres, le 12e pour la méthode : note de synthèse de 500 mots et réflexion argumentée ; chiffres du Maroc de 2025, à actualiser chaque année avec les comptes du HCP, l'Office des changes, BAM et la loi de finances : tableau « Le Maroc en vingt chiffres » du mémo, puis chapitres). Chaque nouveau cours reçoit son motif dans `MOTIFS_PREPA`.
   Programme officiel : Python (plus Scilab), et pas de fonctions de plusieurs variables en maths ECT (le chapitre 2
   d'`analyse-ect` le signale). Restent à faire, en cours de prépa : droit, épreuves
   communes (culture générale, résumé, anglais, arabe), puis, en ECS, analyse, probabilités, informatique, entreprise
   et HGGMC. Les chapitres « prépa » d'`algebre_cours`
   (FSJES S2, chapitres 8 et 9, ajoutés le 2026-11-16) mélangent encore les deux : à traiter sur décision de Saad.
2. **Source** : groupe-reussite.fr, page « annales concours Maroc CNAEM »
   (`/ressources/annales-concours-maroc-cnaem/`, PDF `…/Annales/concours-maroc/cnaem/cnaem-<epreuve>-ect-<annee>.pdf` ;
   épreuves `eco-droit`, `gest-mana-info`, `maths`, `entreprise-et-enviro-ecs`…). Des PDF arrivent tronqués :
   vérifier `%PDF-` et refaire le `curl` avec `--retry 3` si `pdftotext` échoue. `maths-ect-2018` est un scan
   (pas de texte) ; `maths-ect-2013` est presque vide. Sur ce poste, `pdftotext` (xpdf) n'a ni `-bbox` ni
   `pdftoppm` : les fractions et matrices se reconstituent avec `pdftotext -raw` (ordre des glyphes) et se
   vérifient par le calcul (produits de matrices, totaux d'un bilan qui doivent boucler).
   Tableaux brouillés par `pdftotext` : rendre la page en image avec `Windows.Data.Pdf` (PowerShell 5.1, sans
   rien installer) et lire les chiffres dessus. **Lire l'en-tête de chaque PDF** : `eco-droit-ect-2016` est un
   sujet français (cas Colette Albé, INPI), pas le CNAEM, et son corrigé porte sur un autre sujet : **écarté**.
   Les corrigés de la source servent de piste, jamais de référence (erreurs trouvées : variation du fonds de
   roulement et délai fournisseurs en gestion 2017, compte 6331 au lieu de 6311 en ECS 2018, transaction de
   fin de contrat jugée valable en éco-droit 2015 alors que l'article 73 du Code du travail l'annule).
3. **Droits d'auteur** : les articles de presse et extraits d'ouvrages des dossiers documentaires (note de
   synthèse, annexes de gestion) ne sont **pas recopiés** : référence complète + résumé « ce que dit
   l'article (résumé SaadConcours) » avec ses idées et chiffres, dans l'ordre du texte. Le cas de droit, les
   questions et les tableaux de données sont transcrits (reformulés légèrement). Le dire dans `notions_cles`.
4. **Maths** : écrire les sous-questions `**1.a)**`, `**1.b)**`… et jamais `a)` en début de ligne, sinon
   `formatQCM` les prend pour des options de QCM (cases) dès 5 séries. Pas de `$` hors formule, même dans du
   code (`protectMath` le prend pour du LaTeX) : formules de tableur sans références `$A$1`, expliquées en
   phrase. Chaque résultat recalculé en Node ; signaler toute erreur d'énoncé (précédent : 3ᵉ ligne de $A^k$
   fausse en maths 2017 ; colonnes 2007 et 2011 inversées en gestion 2013 ; résultat non courant faux en gestion
   2012). Les corrigés de la source contiennent des erreurs de calcul : ne jamais les recopier.
5. **Corrigés** : note de synthèse = problématique, introduction rédigée, plan à deux parties avec renvois
   « (doc. N) », conclusion de 2-3 lignes, sans connaissance extérieure ; réflexion argumentée = plan détaillé avec
   auteurs et exemples marocains ; droit = faits, problème, règles avec articles vérifiés sur le texte officiel
   (Code du travail, DOC, lois 17-97, 104-12, 15-95…), application, conclusion. Textes officiels en PDF lisible :
   adala.justice.gov.ma. Procédure civile : le code de 1974 est remplacé depuis août 2026 par la loi 58-25 ; citer
   le texte applicable à la date du sujet et le signaler. Gestion : tableaux de calcul,
   écritures au CGNC avec les comptes du sujet.
6. Écriture par script (fiches en fin de tableau + miroirs `extraits/` et `corriges/`), contrôles de C1
   (rendu `marked`, `$` appariés, `formatQCM` sans `<!--c-->`, `git diff --numstat` = ajouts seuls), puis
   `npm run check`. Mettre à jour la ligne CNAEM de `public/llms.txt` (sessions et épreuves couvertes).
   Sujets relevés à la source (éco-droit, gestion, maths, entreprise, anglais) : tous en ligne au 2026-12-22, sauf
   l'éco-droit 2016 (écarté), les maths ECT 2013 (PDF presque vide) et l'anglais 2018 (scan, non lu).
   **Épreuve commune ECT et ECS** (anglais 2014, 2015, 2019 ; id `<année>_CNAEM_Anglais`) : filière « Options ECT et
   ECS (épreuve commune) », reconnue par `optionCnaem` ; la fiche n'est liée à aucun cours d'une option. Article
   résumé, jamais recopié ni traduit en entier : vocabulaire, pièges, puis un texte d'entraînement rédigé par
   nous et traduit ; réponses de compréhension et essai rédigés. Contrôle : aucune suite de 5 mots de l'article.
