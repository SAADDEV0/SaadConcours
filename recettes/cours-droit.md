<!-- Partie de la banque de prompts. Sommaire et règles communes (§1) : ../BANQUE_PROMPTS.md (à lire d'abord). -->
> K5. Cours de Droit (FR et arabe). Lire aussi `recettes/controle-cours.md` (§1.9) ; renvoie parfois à K1/K2 (`recettes/cours-fsjes.md`).
> Sommaire, règles communes (§1) et publication (P1) : [`BANQUE_PROMPTS.md`](../BANQUE_PROMPTS.md).

### K5 — Cours de Droit (FSJES)
> **Avant d'écrire** : check programme marocain, check comptabilité marocaine, check SEO et minimums
> d'exercices et de détails du [§1.9 0)](controle-cours.md#19-contrôle-dun-cours-avant-publication--seo--système-marocain-2026-12-06) (règle du 2026-12-07).

Espace Droit (`lib/espaces.js`, clé `droit`, couleur violet), créé le 2026-10-15 : pages `/droit`,
`/droit/<id>`, `/droit/<id>/<chapitre>`, console Contenu › Cours Droit. **Lancé le 2026-10-17**
(`DROIT_LANCE = true`, `lib/contenusPublies.mjs`, avec le S1 rédigé en français et en arabe) : un
module publié est en ligne au déploiement suivant (pages, sitemap, recherche, accueil). Le titre et
le H1 de `/droit` se calculent sur les semestres publiés (« Cours de Droit FSJES S1 à S4 (FR et
arabe) ») : rien à retoucher quand un semestre s'ajoute. Une page de module ou de chapitre en arabe a
son titre et sa description en arabe. Relire en `npm run dev` avant de committer, puis contrôle
[§1.9](controle-cours.md#19-contrôle-dun-cours-avant-publication--seo--système-marocain-2026-12-06) sur le module
**et** sur son équivalent dans l'autre langue (`node scripts/controle-cours.mjs <id-fr> <id-ar>`) :
textes marocains (DOC, Moudawana, Code de commerce, Constitution de 2011…), jamais le droit français
présenté comme règle marocaine.
- **Noms des facultés** (2026-10-18, Saad n'a pas aimé la séparation FEG / FSJP) : partout
  **« FSJES »** — « Licence FSJES » (`/cours`), « Licence de Droit (FSJES) » (`/droit`). Pas de
  « FEG », « FSJP », « ex-FSJES » ni « Éco-Gestion » dans les textes du site. Les concours et news
  gardent le nom de l'établissement qui les a organisés (FEG Taza, FSJP Safi… : pas de renommage).
- **Droit = onglet de la Licence** (2026-10-18, Saad n'a pas aimé la séparation Licence / Droit) :
  plus d'espace `droit` dans `lib/espaces.js`. L'espace `licence` (« Licence FSJES », teal) a les
  onglets « Économie et gestion » (`/cours`), « Droit » (`/droit`) et « QCM par module » ; sur
  l'accueil, une seule carte et une seule section Licence (chiffres additionnés, sous-titres
  « Économie et gestion » puis « Droit »). Ne jamais recréer d'entrée « Droit » dans le menu.
- **Présentation de `/droit`** (2026-10-18) : comme `/cours`, **une section par semestre**
  (« Semestre 1 »…) ; la filière ou le tronc commun s'affiche sur la carte, la langue et la filière
  sont des filtres. Jamais de sections « Tronc commun · S1 », « Droit privé · S1 », par langue ou
  par parcours. Sur l'accueil : un lien par semestre, pas par semestre et langue.
- **Structure** (`lib/droitTaxonomy.js`) : d'abord le **tronc commun** (`filiere: ""`), puis la
  filière et son parcours. Deux langues, chacune ses filières :
  français — Droit privé (Droit financier et des affaires ; Métiers du droit et de la justice),
  Droit public (Études politiques et internationales ; Science politique et droit
  constitutionnel ; Géopolitique et veille stratégique) ; arabe — القانون الخاص (العلوم الجنائية
  والأمنية ; المهن القانونية والقضائية ; قانون المال والأعمال), القانون العام (المنازعات العمومية
  والتدقيق المالي والهندسة الضريبية ; الإدارة والتنمية). Intitulés de la FSJES Aïn Chock.
- **Schéma** (`droit.json`) : `id` (`<module-en-tirets>-s<N>`, fixe l'URL), `module`, `title`,
  `description` (120-160 caractères), `langue` (`fr`/`ar`), `semestre` (`S1`…`S6`), `filiere`
  (`""`, `prive`, `public`, `prive-ar`, `public-ar`), `parcours` (`""` = commun à la filière, sinon
  un code de la taxonomie), `content`, `available`.
- **Markdown** : convention FSJES et norme « cours détaillé » (section K), `## ⚡ RÉSUMÉ` possible,
  QCM et exercices en plus dans `lib/droitContenu/<id>.js` (format K2), déclaré dans `SUPPLEMENTS`.
  Un cours en arabe garde les marqueurs français (`# CHAPITRE N — <titre arabe>`, `## ✏️ EXERCICE`,
  `## ✅ CORRECTION`) : la page passe en RTL ; l'adresse d'un chapitre au titre arabe est
  `chapitre-N`.
- **Programme déjà saisi** (2026-10-16, noms seuls : `available: false`, `content` vide), S1 → S4
  en français. Un module au même intitulé en droit privé et en droit public est au **tronc commun**
  (`filiere: ""`, un seul cours) ; seuls les autres portent leur filière. Langues, soft skills,
  digital skills et culture & art skills ne sont pas saisis (demande du 2026-10-16).
  - Tronc commun — S1 : Introduction à l'étude du droit (renvoi), Introduction à l'étude du droit
    musulman, Théorie générale du droit constitutionnel, Introduction à la science politique.
    S2 : Théorie générale des obligations (en droit public : « Théorie des obligations et des
    contrats », le cours couvre les deux), Droit pénal général, Introduction aux relations
    internationales, L'organisation administrative. S3 : Droit de la famille, Droit social,
    Finances publiques, L'action administrative. S4 : Organisation judiciaire, Droit foncier,
    Contentieux administratif (en droit public : « … et financier », le cours traite aussi le
    contentieux financier), Droits de l'homme et libertés publiques.
  - Droit privé : Sociologie du droit (S1), Droit commercial fondamental (S2, renvoi), Droit pénal
    spécial (S3), Droit des sociétés (S4, renvoi).
  - Droit public : Introduction à l'économie et à la gestion (S1, renvoi), Les grands systèmes
    constitutionnels (S2), Droit international public (S3), Histoire des idées politiques (S4).
  - En arabe (`langue: "ar"`, id `<module-en-français>-ar-s<N>`), saisi le 2026-10-16 sans
    langues ni مهارات. Même règle : intitulé commun aux deux filières = tronc commun arabe
    (`filiere: ""`). Tronc commun — S1 مدخل لدراسة القانون، مدخل لدراسة الشريعة، النظرية العامة
    للقانون الدستوري، مدخل إلى علم السياسة ؛ S2 النظرية العامة للالتزامات والعقود، القانون الجنائي
    العام، مدخل للعلاقات الدولية، مدخل إلى القانون الإداري والتنظيم الإداري ؛ S3 قانون الأسرة،
    القانون الاجتماعي، المالية العامة، النشاط الإداري ؛ S4 التنظيم القضائي، المنازعات الإدارية، حقوق
    الإنسان والحريات العامة (« حقوق الإنسان والحريات » en droit public).
    القانون الخاص (`prive-ar`) : علم الاجتماع القانوني (S1)، القانون التجاري الأساسي (S2)، القانون
    الجنائي الخاص (S3)، قانون الشركات والقانون العقاري (S4).
    القانون العام (`public-ar`) : مدخل لدراسة الاقتصاد والتدبير (S1)، الأنظمة الدستورية الكبرى (S2)،
    القانون الدولي العام (S3)، تاريخ الفكر السياسي وقانون المساطر (S4).
    Pas de renvoi vers la Licence FSJES (cours en arabe, pas un doublon de texte).
  « ajoute le cours X » remplit la fiche existante (même `id`) au lieu d'en créer une.
- **Rédigés** (2026-10-17, « ajoute les cours S1 de droit privé ») : tout le S1 de droit privé en
  français. Théorie générale du droit constitutionnel, Introduction à la science politique,
  Introduction à l'étude du droit musulman (tronc commun) et Sociologie du droit (`prive`), 7 chapitres
  chacun avec compléments (résumé, exercices 2 et 3, 10 QCM). Un module qui relève du tronc commun sert
  aux deux filières : le S1 de droit public est donc aussi complet depuis l'activation, le même jour,
  du renvoi Introduction à l'économie et à la gestion → `introeco_cours`. Pour un autre semestre, ne
  rédiger que les modules propres à la filière demandée et ceux du tronc commun encore vides. Procédure : celle de la norme
  « cours détaillé » (scratchpad `k/<id>/head.md`, `cNN.md`, `sNN.js`, `annexe.md`), assemblée par un
  script qui écrit `content`, `description`, `available`, le fichier `lib/droitContenu/<id>.js` et sa
  ligne dans `index.js`, puis contrôle chapitres, mots, exercices, QCM et descriptions. Les chiffres
  d'enquête sans source publique vérifiée sont présentés comme « données fictives ».
- **Rédigés en arabe** (2026-10-17, « ajoute les cours de القانون الخاص s1 ») : tout le S1 de
  القانون الخاص — مدخل لدراسة القانون، مدخل لدراسة الشريعة، النظرية العامة للقانون الدستوري، مدخل إلى
  علم السياسة (tronc commun arabe) et علم الاجتماع القانوني (`prive-ar`). Le S1 de القانون العام ne
  demande plus que مدخل لدراسة الاقتصاد والتدبير (cours en arabe à rédiger : pas de renvoi possible).
  Règles pour l'arabe : rédiger directement en arabe (plan et cas pratiques propres, pas une traduction
  du cours français) ; marqueurs du Markdown en français (`# CHAPITRE N — <titre arabe>`,
  `## ✏️ EXERCICE`, `### Exercice N` dans les compléments, `Voir le corrigé` dans `<details>`) ;
  chiffres occidentaux ; « الأسدس » pour le semestre, « الفصل » pour le chapitre. Seuil de longueur :
  **1 000 mots arabes** par chapitre (l'arabe compte environ 20 % de mots de moins que le français pour
  le même contenu) ; viser 1 100 dès le premier jet, sinon il faut rallonger chaque chapitre.
- **Programme arabe complet** (2026-10-18, « continue les cours de droit ») : S3 (القانون الدولي العام)
  et tout le S4 arabe rédigés — التنظيم القضائي، المنازعات الإدارية، حقوق الإنسان والحريات العامة (tronc
  commun), قانون الشركات et القانون العقاري (`prive-ar`), تاريخ الفكر السياسي et قانون المساطر
  (`public-ar`). Toutes les fiches de `droit.json` (S1 → S4, FR et AR) sont `available`. « قانون
  المساطر » est traité comme les **deux** procédures (civile puis pénale, chapitres 1-4 et 5-7).
  Méthode qui marche : un dossier scratchpad par cours (`head.md`, `c01.md`…`c07.md`, `annexe.md`),
  le fichier `lib/droitContenu/<id>.js` écrit à la main, puis un script d'assemblage qui remplit la
  fiche, ajoute l'import et la ligne `SUPPLEMENTS`, et contrôle mots/exercices/QCM/descriptions.
  `next dev` ne voit une nouvelle page `/droit/<id>/<chapitre>` qu'après **redémarrage** du serveur
  (`dynamicParams = false`). Étape suivante possible : S5-S6 (programme à saisir d'abord).
  Quand un semestre s'ajoute, mettre à jour la ligne Droit de `public/llms.txt` (faite le 2026-10-18 pour S1 → S4).
- **Un seul cours par matière** (règle 1.6) : une matière qui a déjà un cours dans `cours.json` ne
  se rédige pas une 2ᵉ fois. La fiche porte `renvoi` (id du cours FSJES), `content` vide,
  `available: true` et une description qui le dit ; sa carte sur `/droit` (et la recherche) mène au
  cours FSJES, sans page `/droit/<id>` (`droitRenvois`, `lib/droit.js`). En place
  depuis le 2026-10-16 : Introduction à l'étude du droit → `introdroit_cours`, Droit commercial
  fondamental → `droitaffaires_cours`, Droit des sociétés → `droitsocietes_cours`. `renvoi` accepte plusieurs
  ids séparés par une virgule (`/droit` affiche alors une carte par cours, la recherche une entrée par cours) :
  une fiche en renvoi doit mener à **tous** les cours FSJES qui couvrent la matière.
  **Exception décidée par Saad le 2026-11-19** : « Introduction à l'économie et à la gestion » (Droit public S1) est un
  **module à part**, rédigé (`introduction-economie-gestion-s1`, 7 chapitres) : « pour filière gestion : intro aux
  sciences de gestion ; pour filière économie : intro aux sciences économiques ; pour droit : intro à l'économie et
  gestion (1 module qui combine les deux, donc sépare les 3 modules) ». Il était d'abord en renvoi vers `introeco_cours`
  seul. Angle propre au Droit, pour éviter le doublon : deux parties (économie ch. 1-5, gestion ch. 6-7), une section
  « Le regard du juriste » par chapitre (Constitution art. 8, 29, 31, 35, 36, 39, 75, 77, 147, 166 vérifiés sur le texte
  d'adala ; Code de commerce art. 6 et 58 ; DOC art. 982 ; loi 114-13 art. 1-3), exemples et chiffres propres. Suites de
  10 mots communes avec `introeco`, `introgestion`, `histpensee`, `ecoentreprise`, `droitsocietes` (cours + compléments) :
  63 au premier jet, 12 après réécriture (définition de Robbins, titres d'ouvrages, intitulés de lois, art. 982 du DOC,
  seuils de la SA). L'en-tête renvoie aux deux cours FSJES pour approfondir ; `MOTIFS_DROIT` : droit économique,
  droit de la concurrence, économie générale. Point à corriger dans la version arabe (`introduction-economie-gestion-ar-s1`,
  ch. 6) : la SAS y est rattachée à la loi 17.95, alors qu'elle est dans la loi 5-96 (loi 19-20). Organisation
  judiciaire (S4) reste à rédiger : `introdroit_cours` n'en a qu'un chapitre. Un cours en arabe
  sur la même matière n'est pas un doublon de texte.
- **Module hors maquette nationale** (2026-11-20, « LA VIE POLITIQUE CONTEMPORAINE ajoute ce cours s1 droit prive ») :
  `vie-politique-contemporaine-s1` (S1, `filiere: "prive"`, 7 chapitres + compléments). Le module n'est pas dans
  `tcn_droit-prive_fr.pdf` (UMI, mars 2026 : 7 modules au S1, tous déjà sur le site) ; il vient du plan d'une faculté.
  On l'ajoute quand même, en fiche nouvelle à la fin de `droit.json`, avec un angle qui ne recopie ni la science
  politique ni le droit constitutionnel du S1 : **histoire politique du Maroc de 1956 à aujourd'hui** (1956-1965,
  1965-1990, 1990-1999, 1999-2010, 2011-2021, 2021-2026), théorie renvoyée à `introduction-science-politique-s1`.
  Actualité vérifiée le jour même (presse marocaine, plusieurs sources) : législatives du 23 septembre 2026,
  participation **définitive 38,02 %** (38,08 % = provisoire), 15,8 millions d'inscrits, PAM 97, RNI 66, Istiqlal 65,
  PJD 54, MP 29, USFP 26, PPS 19, UC 17 ; Fatima Ezzahra El Mansouri (PAM) nommée cheffe du gouvernement le
  29 septembre 2026 (première femme) ; coalition PAM-Istiqlal-USFP-PPS (207 sièges), gouvernement de 32 membres
  nommé le 16 octobre 2026. Loi organique 53-25 (fin 2025) : listes de moins de 35 ans remboursées jusqu'à 75 % de
  leurs dépenses de campagne à partir de 2 % des voix. GenZ 212 : manifestations à partir du 27 septembre 2025.
  Un titre de chapitre de plus de 65 caractères sans « : » a été raccourci avant publication (ch. 4).
  `MOTIFS_DROIT` : vie politique, système politique marocain, histoire politique, science politique.
- **Module arabe sans équivalent français** (2026-11-25, « علم الإجرام » tapé seul après l'état des lieux de la maquette
  fsjesm.ma/12367-2/) : un intitulé seul = « ajoute ce cours ». `criminologie-ar-s4` (S4, `prive-ar`, `parcours: ""`,
  7 chapitres + compléments), fiche **nouvelle** en fin de `droit.json` (pas de fiche FR « Criminologie » : à créer à
  part si demandé). Plan : objet et méthodes, statistiques et chiffre noir, écoles (Beccaria → défense sociale), théories
  individuelles, théories sociologiques, facteurs, formes modernes et prévention. Pas de LaTeX autour de mots arabes
  (formules écrites en texte, en citation). Loi 43.22 vérifiée (dahir 1.24.32 du 24 juillet 2024, BO du 22 août 2024,
  en vigueur le 22 août 2025 ; délits jusqu'à 5 ans ferme, 4 peines, exclusions, pas en récidive). `MOTIFS_DROIT_AR` :
  criminologie, victimologie, sciences criminelles, politique criminelle. Premier jet du ch. 6 à 907 mots : ajouter une
  section suffit (facteurs situationnels et rôle de la victime).
- **Fiche absente de `droit.json`** (2026-12-03, « ajoute 2 cours left … le contenu dois etre marocaine non francais ») :
  `responsabilite-civile-s3` (`prive`) et `droit-environnement-s3` (`public`), cochés dans « courses titles left.md »,
  ajoutés en fin de `droit.json` (nouvelles fiches, `parcours: ""`). **Droit marocain seulement** : jamais le Code civil
  ni le Code de l'environnement français. **La traduction française du DOC (adala.justice.gov.ma) a des erreurs** :
  art. 106 (version de la loi 04-19 : 5 ans / 15 ans pour les mines / 20 ans, la traduction dit 3 / 15) et art. 769
  (10 ans + 30 jours) ; vérifier sur le **texte arabe** du BO et le signaler dans le cours. Textes vérifiés sur leur PDF
  officiel : DOC 77-106 ; dahir du 2 octobre 1984 réformé par la loi 70-24 (calculs refaits par `node`) ; loi 11-03
  art. 63-79 (art. 63 = dommages **corporels ou matériels** seulement ; transaction **après** jugement définitif) ;
  loi-cadre 99-12 ; loi 49-17 (en vigueur avec ses textes d'application, art. 32 ; amendes art. 26-30) ; décret
  2-14-782 modifié par le 2-25-432 (BO 7480 du 5 février 2026). `MOTIFS_DROIT` : responsabilité civile ou délictuelle,
  accidents de la circulation, indemnisation ; droit / protection de l'environnement, développement durable (au
  2026-12-03, aucun sujet de Master Droit n'a ces épreuves : liens prêts pour les prochains).
- **Deuxième « ajoute 2 cours left »** (2026-12-03) : `droit-transactions-electroniques-s2` (S2, `prive`) et
  `criminologie-s4` (S4, `prive`). Une fiche FR dont l'id suit le motif de `droitIdArabe` (`criminologie-s4` ↔
  `criminologie-ar-s4`) devient l'équivalent de la fiche arabe : retirer alors sa ligne de `MOTIFS_DROIT_AR` et mettre
  le motif dans `MOTIFS_DROIT` (le sujet arabe passe par `droitIdArabe`). Textes vérifiés : lois 53-05 (DOC 2-1, 65-1 à
  65-7, 417 à 417-3, 425, 426, 440, 443), 43-20 (BO 6970 du 18 mars 2021 ; décret 2-22-687 ; DGSSI), 31-08 (art. 25-44),
  09-08, 05-20, Code pénal 607-3 à 607-11 (loi 07-03), 132-141 et 154-159 (récidive ; art. 158 = délits assimilés).
  **Piège** : la version française consolidée de la loi 53-05 n'intègre pas la loi 43-20 (dit encore signature
  « sécurisée » ; art. 76-77 de la 43-20 : « qualifiée », signature qualifiée + horodatage qualifié = date certaine) :
  enseigner la version modifiée et le dire dans le cours. Ne pas citer de barème de l'article 155 ni l'article 611 sans
  les avoir relus. Outil de contrôle des fiches : `assemble.mjs` (mots ≥ 1 100 avant l'exercice, 10 QCM, 2 exercices,
  description 100-160, résumé 8-10 puces, liens existants, tableaux convertis).
- **Troisième « ajoute cours left »** (2026-12-03) : `histoire-faits-institutions-sociales-s1` (S1, `public`, dernier module S1-S4
  français de la liste) et `droit-transactions-electroniques-ar-s2` (S2, `prive-ar`, équivalent arabe automatique par `droitIdArabe` :
  rien à ajouter dans `MOTIFS_DROIT_AR`). Histoire : angle **institutions**, pas idées (renvoi à `histoire-idees-politiques-s4`), arrêt
  en 1956 (renvoi à `vie-politique-contemporaine-s1`), centré sur le Maroc : Antiquité (Maurétanie, Tingitane, Volubilis), État musulman
  classique (bay'a, cadi, mazalim → Médiateur, hisba → loi 02-82, fiscalité), dynasties et Makhzen (comparaison avec la féodalité),
  institutions sociales (jmaâ, azref, agadir, terres collectives → lois 62-17 à 64-17, habous → code de 2010, al-kadd wa al-si'aya →
  article 49 du Code de la famille), XIXᵉ siècle (1844, 1856, 1860, 1863, 1880, tertib 1901, Algésiras 1906, bay'a conditionnelle de 1908),
  Protectorat (traité de Fès, dahirs du 12 août 1913, dahir du 16 mai 1930, étapes jusqu'au 2 mars 1956). Cours arabe rédigé directement
  en arabe avec ses propres nazilas, sur les textes déjà vérifiés pour la version française (lois 53-05, 43-20, 31-08, 09-08, 07-03,
  05-20). Premier jet arabe souvent sous 1 000 mots : ajouter une section (méthode, pratique) plutôt que délayer. `index.js` de
  `lib/droitContenu` est lu en CRLF : l'assemblage doit normaliser les fins de ligne avant de chercher l'ancre d'import.
  `MOTIFS_DROIT` : histoire des institutions, faits / institutions sociales, histoire du Maroc (aucun sujet lié au 2026-12-03).
- **Quatrième « ajoute 1 cours left check SEO »** (2026-12-03) : les modules Économie restants sans ↔ avaient tous été écartés pour
  recoupement par les passes du 29 novembre (la liste ne le disait pas : ↔ ajoutés). Choix : l'équivalent arabe d'un cours français
  publié, sans nouveau semestre à ouvrir → `droit-environnement-ar-s3` « قانون البيئة » (S3, `public-ar`, `parcours: ""`, 7 فصول : مفهوم
  وتطور من ظهير 1914 إلى 49.17، المصادر، المبادئ، الفاعلون، المنشآت المصنفة والتقييم البيئي، الأوساط، المسؤولية والزجر). Faits repris
  des textes déjà vérifiés pour la version française (lois 11-03, 99-12, 49-17, 36-15, 81-12, 28-00, 77-15, décret 2-14-782), cas
  pratiques propres (dates recalculées : jours ouvrables, 30 jours, validité 5 ans). Ne pas citer de numéro de Bulletin officiel en arabe
  quand seul celui de l'édition française est connu (il diffère). Lien FR ↔ AR automatique, motifs déjà dans `MOTIFS_DROIT`. Les
  pages S5-S6 de Droit n'existent pas encore : un module S5-S6 demandera d'abord de saisir le programme du semestre.
- **Cinquième « ajoute 2 cours left check SEO »** (2026-12-04) : premiers modules S5-S6 de Droit, ajoutés sans saisir tout le
  programme du semestre (la taxonomie couvre déjà S1-S6 ; les autres modules S5-S6 restent dans « courses titles left.md »).
  `contrats-speciaux-s6` (S6, `prive`, parcours `droit-financier-affaires`) : vente, VEFA (618-1 à 618-20), réserve de propriété,
  réméré, échange, bail (DOC + lois 67-12, 07-03, renvoi à `droitaffaires_cours` pour le bail commercial), entreprise, dépôt, prêt,
  mandat, cautionnement, transaction. `droit-international-prive-s5` (S5, `prive`, parcours `metiers-droit-justice`) : nationalité
  (Code de 1958, lois 62-06 et 08-23), étrangers, théorie des conflits, statut personnel (Code de la famille art. 2, 14, 15, 39, 128,
  149, 179, 277, 280, 332 ; DCC du 12 août 1913 art. 1-20), biens / contrats / délits, compétence et exequatur. **Le nouveau Code de
  procédure civile est la loi 58-25** (projet 02-23 ; BO n° 7485 du 23 février 2026 ; en vigueur le 24 août 2026) : compétence
  internationale art. 72-75, exequatur art. 451-456 ; texte officiel non relu article par article (lu via le commentaire publié sur
  conflictoflaws.net, 2026) : le dire dans le cours. L'article 128 du Code de la famille renvoie encore aux anciens art. 430-432.
  Pièges : action en reconnaissance de mariage (art. 16) close ; art. 769 du DOC (10 ans en arabe) ; loi 67-12 en arabe non
  extractible (police) : pas de numéro d'article cité. Textes relus sur PDF : DOC, DCC, Code de la nationalité, Code de la famille,
  loi 95-17 (art. 71-82), loi 39-08 (art. 4), Code du travail (516-518). `MOTIFS_DROIT` ajoutés (DIP, conflits de lois, exequatur ;
  contrats spéciaux, bail, cautionnement) : aucun sujet de Master Droit lié au 2026-12-04. `llms.txt` : Droit « du S1 au S6 ».
- **Sixième « ajoute 2 cours left »** (2026-12-05) : deux modules de Droit privé — Droit des affaires (`prive`, parcours
  `droit-financier-affaires`). **Procédure civile écartée** : le nouveau Code (loi 58-25) n'avait pas pu être relu article par article (possible depuis le 2026-12-22 : PDF officiel d'adala.justice.gov.ma + `pdftotext`) ;
  « Entreprises en difficulté » et « Instruments de paiement » marqués ↔ `droitaffaires_cours` (ch. 9-10 et 6-7).
  `droit-concurrence-consommation-s5` (S5, 7 ch.) : fondements, pratiques anticoncurrentielles et restrictives, concentrations, Conseil
  de la concurrence, consommateur et clauses abusives, pratiques commerciales, garanties / crédit / action (lois 104-12 et 40-21,
  20-13, 31-08 avec le décret 2-12-503 ; délais francs de l'article 203 de la loi 31-08 : dernier jour utile J+N+1).
  `droit-propriete-intellectuelle-s6` (S6, 7 ch.) : notion et institutions, brevet (conditions, puis procédure et exploitation),
  dessins et modèles + indications géographiques + concurrence déloyale, marques, droit d'auteur et droits voisins, contrefaçon
  et peines. Sources : loi 17-97 consolidée publiée par l'OMPIC (le site de l'OMPI et celui de l'OMPIC refusent curl : passer par
  le navigateur intégré pour obtenir le lien signé du PDF ; `pdftotext -enc UTF-8` **sans** `-layout`, qui mélange les deux colonnes),
  loi 2-00 consolidée après la loi 66-19 (numéros d'article collés aux renvois de bas de page : « Article 6135 » = art. 61, note 35).
  Pièges : la liste de saisine de l'article 5 de la loi 20-13 n'a pas pu être vérifiée (formulation générale) ; pas de marque réelle
  dans les cas pratiques (noms inventés) ; un titre de chapitre de plus de 65 caractères sans « : » raccourci (PI, ch. 4) ; réponses
  des QCM réparties par rotation à l'assemblage (le premier jet mettait presque toujours la bonne réponse au même rang).
  `MOTIFS_DROIT` ajoutés : concurrence / consommation (7 sujets de Master liés), propriété intellectuelle (aucun sujet lié au
  2026-12-05). `llms.txt` : les deux modules ajoutés à la liste Droit.
- **Septième « ajoute 2 cours left check seo et qui il suit le system marocaine »** (2026-12-06) :
  `marches-publics-s5` (S5, `public`, parcours `""` : le parcours « Études juridiques, administratives et
  financières » de la maquette n'est pas dans `droitTaxonomy.js`) : décret 2-22-431 (version consolidée
  Adala au 2 mars 2026, arabe ; seuils de 40 jours révisés par l'arrêté 441-26 : non cités), CCAG-T
  (décret 2-14-394, arabe), décret 2-16-344. `modes-alternatifs-reglement-conflits-s6` (S6, `prive`,
  `metiers-droit-justice`) : loi 95-17 relue en entier (traduction BO 7480 du 5 février 2026), transaction
  (DOC 1098-1112), Code de la famille 81-82 et 94-97, Code du travail 41 et 549 s., conciliation pénale
  (loi 03-23 : seuil de peine de l'article 41-1 contradictoire selon les sources, non cité). « Droits
  réels » marqué ↔ `droit-foncier-s4`. Délais de la loi 95-17 francs (article 102 → 512 CPC) : dernier
  jour utile J+N+1, reporté si férié. Inline LaTeX `$E$` admis (accents dans `\text{}`).
- **Huitième « ajoute 1 cours left »** (2026-12-07) : modules FR restants sans ↔ tous lourds à vérifier (procédure pénale
  réformée par la loi 03-23, droit fiscal ; successions déjà en partie dans `droit-famille-s3` ch. 7) : choix de l'équivalent arabe
  d'un cours S5-S6 publié → `contrats-speciaux-ar-s6` « العقود الخاصة » (`prive-ar`, parcours `droit-finances-affaires`, 7 فصول :
  التكييف، البيع والتبعة، التسليم والضمان، البيع في طور الإنجاز والثنيا والمقايضة، الكراء و67.12/07.03، المقاولة والوديعة والعارية،
  الوكالة والكفالة والصلح). Articles du DOC repris de la version française déjà vérifiée, نوازل et chiffres propres (recalculés).
  Vocabulaire : مكرر / مكرر مرتين / مكرر ثلاث مرات = bis / ter / quater ; عقد التخصيص، العقد الابتدائي، التقييد الاحتياطي ; بيع الثنيا ;
  الدفع بالتجريد ; mois marocains (ماي، يوليوز، غشت، شتنبر، نونبر، دجنبر). Lien FR ↔ AR et motifs automatiques (`droitIdArabe`) :
  le ℹ️ « absent de MOTIFS_DROIT » du contrôle §1.9 est alors normal. Bonnes réponses des QCM réparties par rotation à
  l'assemblage (rang = (3 × n° de question + n° de chapitre) mod 4).
- **Neuvième « ajoute 1 cours left »** (2026-12-08) : même logique → `droit-concurrence-consommation-ar-s5` « قانون الاستهلاك
  والمنافسة » (`prive-ar`, `droit-finances-affaires`, 7 فصول calqués sur la version française). Textes arabes lus en entier :
  104.12 consolidée par 40.21 (SGG, 29 nov. 2023) et 31.08 modifiée par 78.20 (Adala, 21 déc. 2020) ; aucun polycopié marocain
  en ligne (résultats algériens écartés). Nouveauté par rapport à la version française : depuis 78.20, l'article 202 donne
  compétence **exclusive au tribunal de première instance** (plus de tribunal de commerce face à un consommateur). Délais de
  31.08 « آجال كاملة » (art. 203) → J+N+1 ; délais de 104.12 en simple date + N : **recalculer chaque date avec node**
  (une erreur 24 mars + 7 → « 31 mars » au lieu du 1er avril a été rattrapée ainsi). Vocabulaire : الأعمال المدبرة، الاستغلال
  التعسفي لوضع مهيمن، حالة تبعية اقتصادية، التصدي، الإتاوة، الصلح، الإعفاء من العقوبات، المقرر العام، مندوب الحكومة،
  الاختلال الكبير، البيع خارج المحلات التجارية، البيع بالتخفيض، السعر الفعلي الإجمالي، دعوى التمثيل المشترك. Si `next dev`
  tourne déjà sur le port 3000, l'arrêter avant de relancer (sinon la nouvelle page reste en 404, `dynamicParams = false`).
  Le contrôle de la version française (passée en argument pour vérifier l'unicité des titres) a montré qu'elle était sous les
  minimums §1.9 (3 exercices, 10 QCM) : complétée le 2026-12-09 avec les exercices 4 à 6 traduits des نوازل arabes déjà vérifiées
  + 2 QCM par chapitre, et l'article 202 (loi 78-20) ajouté au cours. Réflexe : un cours FR ancien sous les minimums se complète
  à partir de son équivalent arabe quand il existe.
- **Dixième « ajoute 1 cours left »** (2026-12-09) : même logique → `droit-propriete-intellectuelle-ar-s6` « قانون الملكية
  الفكرية » (`prive-ar`, `droit-finances-affaires`, 7 فصول calqués sur la version française). Textes arabes lus en entier
  sur Adala : 17.97 (modifiée par 31.05 et 23.13) et 2.00 (modifiée par 34.05, 79.12 et 66.19). Les liens « new_ar_pdf »
  d'Adala et les PDF de l'OMPI renvoient du HTML à curl : prendre l'URL `/api/uploads/...` (encodeURI), qui sert le vrai PDF.
  Aucun polycopié marocain en ligne (résultats algériens écartés). À ne pas oublier : l'exception d'exposition (art. 186-187
  de 17.97, protection provisoire de 6 mois, شهادة ضمان), le délai d'opposition de 2 mois en matière de marques, la retenue
  douanière. Vocabulaire : رجل المهنة، الملاحظ الخبير، النشاط الابتكاري، القابلية للتطبيق الصناعي، الترخيص الإجباري، التعرض،
  التزييف، المصنفات المشتقة، الحقوق المجاورة. Ne pas prendre un nom de produit générique marocain comme marque (« أملو » est
  générique : il sert d'exemple de signe non distinctif). **Recalculer chaque date avec node** et repousser toute échéance
  tombant un week-end ou un jour férié. Next 16 refuse un second `next dev` dans le même dossier (« Another next dev server
  is already running ») : quand le port 3000 est tenu par une autre conversation, attendre quelques minutes que ce serveur
  serve les nouvelles pages et lancer le contrôle dessus, sans l'arrêter. La version française (5 déc.) était sous les
  minimums §1.9 (3 exercices, 10 QCM par chapitre) : complétée le même jour avec les exercices 4 à 6 traduits de l'arabe
  (en retirant les questions qui doublaient ses exercices 2-3) + 2 QCM par chapitre. Oubli rattrapé : `npm run dates:contenu`
  n'avait pas été lancé avant le commit du cours arabe ; le lancer à chaque ajout ou complément de cours.
- **Onzième « ajoute 1 cours »** (2026-12-09) : même logique → `droit-international-prive-ar-s5` « القانون الدولي الخاص »
  (`prive-ar`, parcours `metiers-juridiques-judiciaires`, 7 فصول calqués sur la version française : المفهوم والمصادر والمناهج،
  الجنسية الأصلية والمكتسبة، الفقدان والتجريد والإثبات ومركز الأجانب، النظرية العامة لتنازع القوانين، الأحوال الشخصية الدولية،
  الأموال والعقود والمسؤولية، الاختصاص القضائي الدولي والتذييل). Textes lus : Code de la nationalité en arabe (Adala, version
  à jour au 27 février 2023) et DCC de 1913 ; articles de la loi 58-25 (72-75, 451-456) repris du cours français avec la même
  réserve « à vérifier au BO ». Aucun polycopié marocain de DIP en ligne (résultats algériens et irakiens écartés). Correction
  faite au cours français : la loi 08-23 est le dahir n° 1-23-19 du 10 février 2023 (BO n° 7173 du 27 février 2023), et non
  « BO du 16 mai 2024 ». La version française était sous les minimums §1.9 (3 exercices, 10 QCM ; chapitres 1, 3 et 4 sous
  1 500 mots) : complétée (exercices 4 à 6 + 2 QCM par chapitre, sections 1.6, 3.6 et 4.7 traduites de l'arabe). Les deux ⚠️
  « Code civil espagnol » du chapitre 6 sont voulus (loi étrangère citée dans un exercice). Serveur local d'une autre
  conversation : `lib/store.js` garde `droit.json` en mémoire (`memoryFallback`) ; après une modification du JSON, faire
  `touch lib/store.js` pour que `next dev` le relise, au lieu d'arrêter le serveur. Vocabulaire : ضابط الإسناد، الإحالة،
  التكييف، التنازع المتحرك، الغش نحو القانون، قوانين البوليس، الأداء المميز، الحالة الظاهرة، التجريد، التذييل بالصيغة التنفيذية.
- **Douzième « ajoute 1 cours left »** (2026-12-11) : même logique → `modes-alternatifs-reglement-conflits-ar-s6`
  « الوسائل البديلة لتسوية المنازعات » (`prive-ar`, S6, parcours `metiers-juridiques-judiciaires`, 7 فصول calqués sur la version
  française : المفهوم والأنواع والمصادر، التفاوض وعقد الصلح، الوساطة الاتفاقية، اتفاق التحكيم والقابلية للتحكيم، الهيئة التحكيمية
  والمسطرة، الحكم التحكيمي والطعن والتحكيم الدولي، الصلح الأسري والاجتماعي والزجري). Textes lus : loi 95-17 en arabe (Adala,
  dahir 1-22-34, BO 7099 du 13 juin 2022, en vigueur le 14 juin 2022) et DOC en arabe (articles 1098 à 1116). Aucun polycopié
  marocain en ligne (résultats algériens écartés). Pièges : le **dol** est à l'article **1111** du DOC (l'article 1112 dit
  seulement : pas de recours pour erreur de droit, ni pour lésion sauf dol) ; les délais de la loi 95-17 sont **francs**
  (article 102 → article 512 CPC : ni le jour de départ ni celui de l'échéance ne comptent, report au jour ouvrable suivant) ;
  article 63 alinéa 2 (la cour ne juge le fond après annulation que sur accord préalable ou demande des parties) ; éviter
  l'Aïd al-Adha (~27-28 mai 2026) dans les dates d'exercice ; un titre d'exercice contenant « تصحيح » est compté comme corrigé
  par `controle-cours.mjs` (dire « الخطأ المادي »). Cours français corrigé et complété (§1.9) : dol 1111, quatre dates
  recalculées en délai franc (30 mars, 4 mai/3 août, 11 mai/11 août, 2 septembre, 16 juillet), article 63 al. 2 ajouté,
  sections 1.6 et 2.5 traduites de l'arabe, définitions de l'article 1er en 4.1, exercices 4 à 6 + 2 QCM par chapitre.
  `TaskStop` sur `npm run dev` laisse `next dev` tourner : arrêter aussi son PID avant de relancer. Vocabulaire : عقد الوساطة،
  شرط الوساطة، وثيقة الصلح، وثيقة عدم وقوع الصلح، عقد التحكيم، شرط التحكيم، الهيئة التحكيمية، التجريح، الصيغة التنفيذية،
  الطعن بالبطلان، إعادة النظر، وسيط بالتراضي، توصيل تصفية كل حساب، الغرامة الصلحية.
- **Treizième « ajoute 1 cours left »** (2026-12-11) : même logique → `marches-publics-ar-s5` « قانون الصفقات العمومية »
  (S5, `prive-ar`, `parcours: ""` : la maquette arabe le range en droit privé, parcours « المستشار القانوني للمقاولة », absent
  de `droitTaxonomy.js` ; la version française reste en `public`). 7 فصول calqués sur le français (المفهوم والمصادر والمبادئ،
  التحضير، طرق الإبرام والإشهار، فحص العروض والثمن المرجعي، المسطرة التفاوضية وسندات الطلب، الأفضلية الوطنية والشكايات
  والتجمعات، تنفيذ صفقات الأشغال وأداؤها). Textes lus : décret 2-22-431 consolidé en arabe (Adala, version au 2 mars 2026 ; le
  `pdftotext` sort une police brouillée : lire les articles utiles dans le visualiseur) ; article de L. Elmoutaouakil, مجلة
  القرار، n° 11, novembre 2024 (types de marchés, modes de passation). Polycopié fdc.ma (S6 droit public arabe) introuvable :
  le domaine ne se résout plus (curl et navigateur). Points vérifiés : article 170 (procédures **lancées** avant le
  1er septembre 2023 → décret 2-12-349 ; critère = date de l'avis, pas de l'approbation) ; article 91 : en cas d'égalité de
  devis, préférence au concurrent du lieu d'exécution (commune, puis province ou préfecture, puis région, puis tirage au sort)
  et affichage du résultat 3 jours — règle ajoutée au cours français (5.4). Ne pas recopier les chiffres français dans les
  exemples arabes (nouveaux cas : Berkane, Tinghir, Midelt, Essaouira…). Cours français complété (§1.9) : exercices 4 à 6
  (adaptés de l'arabe) + 2 QCM par chapitre. Vocabulaire : صاحب المشروع، السلطة المختصة، نائل الصفقة، صاحب الصفقة، الثمن
  المرجعي، العرض الأقرب بتفريط، الضمان المؤقت/النهائي، الاقتطاع الضامن، سندات الطلب، الصفقة الإطار، الصفقة بأقساط اشتراطية،
  الحوار التنافسي، العرض التلقائي، الشكاية، التعاقد من الباطن، التسلم المؤقت/النهائي، فوائد التأخير.
- **Quatorzième « ajoute 1 cours left »** (2026-12-12) : tous les cours français S5-S6 de Droit ont leur version arabe ; on
  prend donc l'équivalent arabe d'un cours **FSJES** (`droitbancaire_cours`, TBA S5, rédigé le 2026-12-03) →
  `droit-bancaire-ar-s6` « القانون البنكي » (S6, `prive-ar`, `droit-finances-affaires`). Pas de fiche française
  `droit-bancaire-s6` dans droit.json (sa page n'existerait pas) : le lien vers les concours passe par un motif dans
  `MOTIFS_DROIT_AR` (`lib/concoursParModule.js`), et le contrôle affiche un ℹ️ « pas d'équivalent français », accepté.
  7 فصول (المفهوم والمصادر والاحتكار، البنوك التشاركية، الاعتماد والمراقبة، الحساب البنكي، السر وغسل الأموال، حماية العملاء
  ومسؤولية البنك، الصعوبات وضمان الودائع والتصفية). Textes lus : loi 103.12 en arabe (Adala, version consolidée au
  29 juillet 2021, articles découpés par script), Code de commerce en arabe (Adala, version au 29 janvier 2026, art. 5,
  487-507, 524-526), texte français de 103.12 ; exposé de Master « الحساب البنكي في التشريع المغربي » (maroclaw) pour le plan
  قيام/حياة/نهاية du compte. Aucun polycopié marocain de professeur trouvé (résultats algériens). Pièges : le numéro de la loi
  de 2021 (dahir 1.21.77) diffère entre l'en-tête Adala (51.20) et ses notes (50.21) → citer le dahir, pas le numéro ;
  déclaration à 5 % = **art. 93** (l'art. 92 est l'opposition à la nomination d'un dirigeant) ; art. 503 : un an à compter de
  la **dernière opération créditrice** sur un compte débiteur ; art. 11 après la loi 44.20 = établissements de paiement,
  microfinance, **banques libres**, compagnies financières, CDG, **Tamwilcom** (plus de « banques offshore » ni de « CCG ») ;
  art. 34 : décision sous **4 mois** ; plafond de garantie des dépôts fixé par BAM (80 000 DH seulement en hypothèse
  d'exercice) ; loi 87.21 (dahir 1.26.65 du 28 juillet 2026) connue par la presse seulement → réserve dans le cours. Cours
  français corrigé sur ces quatre points (cours.json + `lib/fsjesContenu/droitbancaire.js`). Vocabulaire : تلقي الأموال من
  الجمهور، الائتمان بالتوقيع، الاحتكار البنكي، النافذة التشاركية، المرابحة، الوديعة الاستثمارية، الحساب بالاطلاع، الأثر
  التجديدي، القيد العكسي، الحسابات الخاملة، فتح الاعتماد، القطع التعسفي، الدعم التعسفي، المدير المؤقت، الخطر الشمولي.
- **Quinzième « ajoute 1 cours left »** (2026-12-13) : même logique que la 14ᵉ → équivalent arabe du cours FSJES
  `droitassurances_cours` (TBA S5, rédigé le 2026-12-03) : `droit-assurances-ar-s5` « قانون التأمين » (S5, `prive-ar`,
  `droit-finances-affaires` ; la maquette de Mohammedia le place au S5 du parcours قانون الأعمال). Lien concours par
  `MOTIFS_DROIT_AR` (aucun concours d'assurance en Droit pour l'instant), ℹ️ « pas d'équivalent français » accepté.
  7 فصول (المفهوم والمصادر والتكافلي، الإبرام والمدة، القسط وحياة العقد، التصريح والبطلان والتقادم، تأمينات الأضرار،
  تأمينات الأشخاص، التأمينات الإجبارية والمقاولات والوسطاء). Texte lu : مدونة التأمينات en arabe (Adala, version consolidée
  au 22 août 2024, après la loi 43.24), aplatie en texte et lue article par article. Aucun polycopié marocain de professeur
  trouvé (résultats algériens, articles maroclaw). Pièges : les numéros de note d'Adala collent aux numéros d'article
  (« المادة 46 » = art. 6 + note 4) → chercher les phrases, pas les numéros ; le compteur `wc -w` sous-compte l'arabe → compter
  avec node ; **délais francs** (art. 331) : ni le jour de départ ni celui d'échéance, chaque date recalculée avec node (mise
  en demeure → suspension au 21ᵉ jour, résiliation à la fin du 30ᵉ, 41ᵉ/50ᵉ à l'étranger) ; règle proportionnelle de
  **capitaux** (art. 43, rapport des sommes) ≠ réduction de l'art. 31 (rapport des **primes**) ; EVCAT : 60 jours (loi
  43.24) et plafonds 2 Md/4 Md et 300/600 M DH ; pas de LaTeX autour des mots arabes, les formules s'écrivent en texte
  (« التعويض = الضرر × … ÷ … »). L'onglet Cours compte sans l'exercice 1 et sa correction : viser 1 800 mots hors exercice.
  Vocabulaire : المكتتب، المستفيد، مذكرة التغطية، الملحق، الحروف الجد بارزة، الامتداد الضمني، الإنذار، توقيف الضمان، تفاقم
  الخطر، الكتمان العمدي، القاعدة النسبية، الإعفاء الجزئي، الإحلال، الاحتياطي الحسابي، التخفيض، الاسترداد، التسبيق، صندوق
  ضمان حوادث السير، الوقائع الكارثية، ساعي التأمين.
- **Seizième « ajoute 1 cours left »** (2026-12-13) : même logique → équivalent arabe du cours FSJES `finlocales_cours`
  (S5, orienté économie) : `finances-locales-ar-s5` « المالية المحلية » (S5, `public-ar`, `parcours: ""` : le parcours de
  Mohammedia « الدراسات القانونية والإدارية والمالية » n'existe pas dans `droitTaxonomy.js`). Premier module S5 de `public-ar`.
  Approche **juridique**, pas de doublon avec le cours français (ratios) ni avec المالية العامة S3 (finances de l'État).
  Lien concours par `MOTIFS_DROIT_AR` (motif repris de `finlocales_cours`), ℹ️ « pas d'équivalent français » accepté.
  7 فصول (المفهوم والإطار، الميزانية ومبادئها، الإعداد والتصويت والتأشير، التنفيذ والتعديل والحصر، الموارد الذاتية،
  الموارد المحولة والاقتراض، الرقابة). Textes lus (texte aplati, lu article par article) : LO 113.14 arabe (Adala), LO 111.14
  **à jour au 10 août 2026** (LO **031.26**, BO 7533 : art. 188 nouveau = 5 % IS + 5 % IR + 20 % taxe sur les contrats
  d'assurance, ≥ 12 Md DH/an dès 2027), décret 2.17.451 (comptabilité des communes), loi 62.99 (à jour 2025), loi 15.97.
  Aucun polycopié marocain de professeur trouvé (résultats algériens). Pièges : la **région** a ses propres dates (budget
  adopté le 5 novembre, art. 198 ; visa du ministère de l'Intérieur au 20 novembre, art. 202 ; après refus avant le
  20 décembre, visa au 30 décembre, art. 204 de la LO 111.14) ≠ commune (15 novembre, gouverneur) ; **art. 196** = ordonnateur
  et **art. 198** = mise en demeure (7 jours puis art. 76), l'art. 202 de la LO 113.14 ne parle pas de reports mais du
  rétablissement de crédits après restitution ; **réquisition** (art. 81 du décret) refusée pour 4 motifs seulement
  (crédits, fonds, visa préalable, caractère libératoire) ; part de TVA 30 % → **au moins 32 %** (LF 2025, loi 60.24) ; éviter
  les exemples datés un jour férié (6 et 18 novembre, 11 et 14 janvier) quand on compte des jours ouvrables.
  Vocabulaire : الآمر بالصرف، القابض، التأشير، التعرض، الحلول، الإعذار، التسخير، الصفة الإبرائية، المحاسب بحكم الواقع،
  الاعتمادات المرحلة، فائض السنة السابقة، الباقي استخلاصه، الادخار الخام، مدة القدرة على السداد، صندوق التجهيز الجماعي.
- **Dix-septième « ajoute 1 cours left »** (2026-12-13) : même logique → équivalent arabe du cours FSJES `mgtpublic_cours`
  (S6, orienté management) : `gouvernance-territoriale-ar-s5` « الحكامة الترابية » (S5, `public-ar`, `parcours: ""`, même
  parcours absent de `droitTaxonomy.js`). Approche **juridique et institutionnelle** pour ne doublonner ni le cours français
  (NPM, pilotage) ni `finances-locales-ar-s5` (budget, visa budgétaire, fiscalité : on y renvoie par lien). 7 فصول (المفهوم
  والأسس الدستورية، المجالس وقواعد التداول، الرئيس والنظام الأساسي للمنتخب، توزيع الاختصاصات، التخطيط والديمقراطية
  التشاركية، التعاون وأدوات التنفيذ، المراقبة الإدارية والمنازعات وقواعد الحكامة واللاتمركز). Lien concours par
  `MOTIFS_DROIT_AR` (gouvernance territoriale, régionalisation, décentralisation, déconcentration, collectivités
  territoriales). Textes lus article par article : LO 113.14 (Adala, texte aplati et nettoyé des marques bidi), LO 112.14,
  LO 111.14 **à jour au 10 août 2026** (LO 031.26 : art. 82 = développement économique, **développement numérique**, routes
  non classées entre provinces, coopération internationale ; PDR en **18 mois** (art. 83) ; AREP → **« الشركة الجهوية لتنفيذ
  المشاريع »**, SA à majorité régionale, sans actionnaire privé (art. 128-135) ; SDR art. 145-146), décret 2.17.618 (charte
  de déconcentration, art. 30-33). Aucun polycopié marocain trouvé. Pièges : l'**art. 43** (majorité des membres en
  exercice) vise 5 décisions dont **pas le budget** ; l'**art. 65** couvre conjoint, ascendants, descendants et associations
  dont l'élu est membre, **pas les frères** ; l'autorisation d'occupation du domaine public est un acte du **président**
  (pas une délibération) ; l'**art. 140** dissout un EPCI de plein droit après **un an sans aucune activité depuis sa
  création** (pas « un an d'inactivité ») ; l'**art. 5** de la charte = la région **et le rôle pivot du wali** (pas la
  province) ; région : notification en **10 jours ouvrables** (art. 113), visa et saisine du juge par le **ministère de
  l'Intérieur** (art. 114-115). Le contrôle signale « aucun repère marocain » si un chapitre ne cite que « القانون التنظيمي
  رقم » : il faut un mot de `REPERES_MA` (المغرب/المغربي, درهم…).
  Vocabulaire : التدبير الحر، التفريع، الأعضاء المزاولون، الدورة الاستثنائية، ملتمس الاستقالة، التجريد، تنازع المصالح،
  النيابة المؤقتة، الاختصاصات الذاتية والمشتركة والمنقولة، العرائض، مؤسسة التعاون بين الجماعات، مجموعة الجماعات الترابية،
  شركة التنمية المحلية، التعرض، التأشير، الحلول، اللجنة الخاصة، المذكرة القبلية، الوكيل القضائي للجماعات الترابية،
  اللجنة الجهوية للتنسيق.
- **Dix-huitième « ajoute 2 cours left »** (2026-12-21) : module FR sans ↔ → `successions-droits-patrimoniaux-s6` « Successions et
  droits patrimoniaux » (S6, `prive`, parcours `metiers-droit-justice`), 7 ch. : ouverture, fardh, taâsib et éviction, âoul et
  radd, aïeul et cas nommés, testament / tanzil / legs obligatoire, liquidation et partage. Sources : Code de la famille
  (art. 49, 277 à 400) avec le **guide pratique du ministère de la Justice**, loi 39-08 (art. 273 à 334), CGI (droits
  d'enregistrement). Parts calculées par un moteur en fractions exactes contrôlé sur les exemples du guide. À retenir : au
  Maroc le **radd profite aussi au conjoint** (art. 349) ; six héritiers jamais totalement évincés (art. 357) ; résultats algériens et
  français écartés. `droit-famille-s3` ch. 7 corrigé au passage (révocation du testament : art. **286**, pas 284 ; forme : art. 296) et
  relié au nouveau cours. `MOTIFS_DROIT` : 4 sujets « Successions ». Version arabe : voir la note suivante.
- **Dix-neuvième « ajoute 2 cours left »** (2026-12-24) : plus aucune case Économie-Gestion sans ↔, donc deux cours de Droit.
  (1) `procedure-civile-s5` « Procédure civile » (S5, `prive`, parcours `droit-financier-affaires`), 7 ch. : sources et principes,
  action, compétence, instance, preuve et incidents, voies de recours, procédures rapides et exécution. Écarté le 2026-12-05
  faute de texte ; la **loi 58-25** a été lue article par article dans `docs/_textes/adm-58-25.txt`. (2)
  `successions-droits-patrimoniaux-ar-s6` « المواريث والحقوق المالية » (S6, `prive-ar`, `metiers-juridiques-judiciaires`), 7 ch.,
  équivalent arabe du cours français (lien et motifs automatiques), noms et montants différents, termes repris de la مدونة.
  Aucun polycopié, TD ni examen marocain en ligne pour les deux (résultats français, algériens et irakiens écartés).
  À retenir (58-25) : délais **francs** (art. 602 : notification + durée + 1, report au jour ouvrable) ; opposition 15 j, appel 30 j ;
  la cour qui annule **juge le fond** (art. 221) ; cassation fermée jusqu'à 30 000 DH et pour les loyers (art. 375) ; petites affaires
  commerciales au tribunal de première instance **seulement s'il n'y a pas de tribunal de commerce dans le ressort** (art. 31 ; Meknès
  n'en a plus) ; justice de proximité : **moins de** 5 000 DH ; inventaire de succession dans l'année (art. 300) ; partage devant le
  tribunal du lieu d'ouverture de la succession (art. 302). Successions : la gharrawayn ne joue pas avec l'aïeul ; dans le
  legs obligatoire, compter la mère et le conjoint de l'enfant prédécédé avant d'isoler la part de ses enfants. Un titre d'exercice arabe
  ne doit pas contenir « تصحيح » : `controle-cours.mjs` le prend pour un corrigé.
- **Vingtième « ajoute 2 cours left »** (2026-12-24) : (1) `procedure-penale-s6` « Procédure pénale » (S6, `prive`, parcours
  `metiers-droit-justice`), 7 ch. : sources et acteurs, action publique et civile, enquête et garde à vue, instruction et
  détention, compétence et preuve, jugement, recours et exécution. (2) `procedure-penale-ar-s6` « المسطرة الجنائية » (S6,
  `prive-ar`, `metiers-juridiques-judiciaires` ; la maquette la met en S5 dans قانون الأعمال), équivalent arabe, noms, dates et
  montants différents. Texte lu article par article : CPP consolidé au 8 septembre 2025 (Adala). Aucun polycopié marocain en ligne.
  À retenir (loi 03-23, en vigueur le 8 décembre 2025) : garde à vue 48 h + 24 h, six motifs (66-1), avocat dès la première heure ;
  instruction **facultative** pour les crimes (83) ; détention pendant l'instruction : délit 1 + 1 mois (176), crime 2 + 2 + 2 mois
  (177) ; conciliation sans homologation (41-1) ; délais **francs** (750) ; appel et cassation 10 j, procureur général 60 j (402) ;
  jonction obligatoire pour l'indivisibilité, facultative pour la connexité (255) ; contrainte par corps dès 8 000 DH, exclue à 60 ans.
  L'ancien régime enseigné dans `droit-procedures-ar-s4` et l'instruction dite obligatoire dans quatre autres cours ont été
  corrigés le même jour (note suivante). Avant d'écrire, et de nouveau avant d'installer, vérifier
  `git log` : deux sessions avaient choisi Procédure civile le même jour.
- **Vingt et unième « ajoute 2 cours left »** (2026-12-25) : (1) `procedure-civile-ar-s5` « المسطرة المدنية » (S5, `prive-ar`, parcours
  `metiers-juridiques-judiciaires`), équivalent arabe de `procedure-civile-s5` (lien et concours automatiques par `droitIdArabe`) ;
  (2) `droit-preuve-authentification-s5` « Droit de la preuve et authentification » (S5, `prive`, `metiers-droit-justice`, ligne dans
  `MOTIFS_DROIT`). 7 chapitres, 42 exercices et 91 QCM chacun. Écarté : الحقوق العينية (déjà dans `droit-foncier-ar-s4`, ch. 4-7, case ↔).
  Aucun polycopié ni TD marocain accessible en ligne sur ces deux modules : plan bâti sur la maquette de Mohammedia et les textes.
  Textes à retenir : **loi 051-26** sur les adouls (dahir 1-26-58, BO 7533 du 10 août 2026, en vigueur le **9 novembre 2026**), qui
  **abroge la 16-03** : lafif d'au moins 12 témoins (art. 66 et 67), khitab en 3 jours, sans lequel l'acte n'est pas authentique
  (art. 77 et 78) ; loi 43-20 : signature **qualifiée**, plus « sécurisée » ; loi 32-09 : acte notarié authentique à la date de la
  signature du **notaire** (art. 44). Loi 58-25, **art. 389** : pourvoi en cassation réduit à **15 jours** pour la famille, la
  nationalité, les élections et les affaires sociales.
  **Corrigé le jour même** : la **loi 041-25** (dahir 1-26-30, BO 7526 du 16 juillet 2026) a réécrit l'article 4 de la loi 39-08 : vente
  d'immeuble, droits réels, promesse de vente et procuration par **acte authentique** seulement ; l'acte à date certaine de l'avocat
  agréé ne suffit plus (de même loi 18-00 art. 12, DOC art. 618-3, loi 51-00 art. 4). Le bail commercial reste à date certaine
  (loi 49-16, art. 3). Leçon : avant de citer un article, chercher dans le BO s'il a été **modifié**, pas seulement si la loi est abrogée.
  **Étendu à tout le site le 2026-12-25** : 14 cours, 4 corrigés de concours et un article de blog. Une **promesse de vente** ou une
  **procuration** non authentique est nulle elle aussi : un écrit nul comme vente ne « vaut » donc plus promesse. Le contrat de
  réservation d'une VEFA (art. 618-3 ter) n'a pas été touché : acte authentique ou à date certaine.
- **Vingt-deuxième « ajoute 2 cours left »** (2026-12-25) : (1) `conflits-travail-ar-s6` « منازعات الشغل » (S6, `prive-ar`, parcours
  `""` : la maquette le met dans المستشار القانوني للمقاولة et العلاقات المهنية ومناخ الأعمال) ; (2)
  `droit-organisations-internationales-ar-s5` « قانون المنظمات الدولية » (S5, `public-ar`, parcours `""`). 7 chapitres, 42 exercices et
  91 QCM chacun, deux lignes dans `MOTIFS_DROIT_AR`, pas d'équivalent français. Supports : polycopié de la FSJES de Fès (نادية الهواس,
  S6, 2013-2014) pour le (2) ; aucun polycopié marocain trouvé pour le (1), bâti sur le Code du travail, la loi 58-25 et la loi
  organique 97-15 (grève, en vigueur le 24 septembre 2025). Loi 58-25 en matière sociale : dernier ressort jusqu'à 10 000 DH (art. 34),
  convocation 8 jours avant l'audience (312), conciliation préliminaire entamée = tribunal seulement après sa fin (313), appel 30 jours
  (323), pourvoi 15 jours et au-dessus de 30 000 DH (389 et 375).
  À **réviser** dans le (2), car l'actualité bouge : Secrétaire général de l'ONU (intérim recommandé le 21 décembre 2026, ch. 4),
  MINURSO (mandat expiré le 31 octobre 2026, ch. 4), retrait américain de l'OMS (ch. 3).
  Mots : `controle-cours.mjs` compte 3 à 16 mots de moins qu'un comptage du source ; viser 1 530. Gras : `بـ**«…»**` collé à une
  lettre ne se rend pas, écrire « باسم **«…»** ».
- **Vingt-troisième « ajoute un cours left »** (2026-12-25) : `droit-entreprises-difficulte-ar-s5` « قانون صعوبات المقاولة » (S5, `prive-ar`,
  parcours قانون الأعمال), 7 chapitres, 42 exercices, 91 QCM, une ligne dans `MOTIFS_DROIT_AR`. Aucun polycopié marocain trouvé : bâti
  sur le livre V du Code de commerce lu en entier (loi 73-17, art. 545 à 798) et le décret 2.23.716 sur le syndic (18 septembre 2025).
  Pas de cours français équivalent : seuls les chapitres 9 et 10 de `droitaffaires_cours` en parlent. Ils ont été **corrigés** le même
  jour, et les mêmes erreurs peuvent revenir ailleurs :
  assemblée dans les 15 jours après une alerte sans résultat, pas « la prochaine assemblée » (547) ; conciliation de 3 mois
  prorogeable **une fois**, pas « 3 mois + 1 mois » (553) ; plan de sauvegarde de **5 ans** au plus (571) ; le **syndic** surveille le
  plan, pas de « commissaire à l'exécution » (673) ; intérêts arrêtés **sans exception** (692) ; assemblée des créanciers propre au
  redressement (606) ; déclaration des créances en 2 mois depuis l'**avis du syndic** pour les créanciers connus, depuis le BO pour
  les autres (720) ; nullité facultative sans condition de connaissance (715) ; champ limité au commerçant et à la société
  commerciale, pas à tout artisan (546).
- **Vingt-quatrième « ajoute 2 cours left »** (2026-12-28) : (1) `droit-penal-affaires-ar-s6` « القانون الجنائي للأعمال » (S6, `prive-ar`,
  parcours `""`, pas d'équivalent français) ; (2) `deontologie-professions-juridiques-s6` « Déontologie des professions juridiques et
  judiciaires » (S6, `prive`, Métiers du droit et de la justice). 7 chapitres, 42 exercices et 91 QCM chacun, une ligne dans
  `MOTIFS_DROIT_AR` et une dans `MOTIFS_DROIT`. « وسائل الأداء والائتمان » écarté : déjà dans `droit-commercial-fondamental-ar-s2` (ch. 6-7).
  Aucun polycopié marocain trouvé pour le (2), bâti sur les textes : LO 106-13, Code de déontologie judiciaire (CSPJ, 2021), lois 66-23,
  32-09, 051-26, 46-21, 01-24, 43-05. Pièges : la parenté interdite à l'adoul (3e degré, art. 40) se compte aussi depuis son conjoint, ses
  ascendants et ses descendants, donc un cousin germain est exclu ; suspension maximale 3 ans (avocat), 1 an (notaire), 6 mois
  (adoul, commissaire judiciaire, expert) ; prescription 3, 5 et 4 ans. À **réviser** : loi 32-09 si le projet 058-24 est publié, ouverture de
  l'institut des avocats, codes de conduite des adouls et des commissaires judiciaires.
  Mots : en français, `controle-cours.mjs` compte environ 120 mots de moins qu'un comptage du source ; viser 1 650. Nom de module trop
  long pour un titre Google avec le semestre : `NOM_COURT` dans `app/droit/[id]/page.js`.
- **Vingt-cinquième « ajoute 2 cours left »** (2026-12-29) : (1) `deontologie-professions-juridiques-ar-s6` « أخلاقيات المهن القانونية
  والقضائية » (S6, `prive-ar`, équivalent arabe automatique du cours français, cas pratiques différents) ; (2) `droit-diplomatique-consulaire-ar-s5`
  « القانون الدبلوماسي والقنصلي » (S5, `public-ar`, parcours `""`, pas d'équivalent français, une ligne dans `MOTIFS_DROIT_AR`). 7 chapitres,
  42 exercices et 91 QCM chacun. Aucun polycopié marocain trouvé ; module confirmé par la maquette de la FSJES Tanger (M28). Textes du (2) :
  conventions de Vienne de 1961 (le Maroc écarte l'art. 37 § 2) et de 1963 (il écarte les art. 62 et 65), dahir 421-66, décrets 2-66-646,
  2-70-646 et 2-04-534 (statut du personnel diplomatique), Constitution art. 16, 49 et 55. Pièges : un accident de voiture ne lève pas
  l'immunité d'un diplomate (1961) mais lève celle d'un consul au civil (1963, art. 43) ; pas d'exception d'incendie pour l'ambassade ; rompre
  les relations diplomatiques ne ferme pas les consulats. À **réviser** si l'actualité bouge : relations avec l'Algérie (rompues le 24 août 2021)
  et l'Iran (1er mai 2018), nombre de consulats à Laâyoune et Dakhla (29 en août 2024), décret 2-04-534.
  Mots : en arabe, un premier jet « complet » fait 1 250 à 1 400 mots ; viser 1 600 au compteur dès l'écriture.
- **Vingt-sixième « ajoute 2 cours left »** (2026-12-29) : (1) `accidents-travail-maladies-professionnelles-ar-s6` « حوادث الشغل والأمراض المهنية »
  (S6, `prive-ar`, parcours `""`) ; (2) `justice-constitutionnelle-ar-s6` « القضاء الدستوري » (S6, `public-ar`, parcours `""`). Pas d'équivalent français :
  une ligne chacun dans `MOTIFS_DROIT_AR`. 7 chapitres, 42 exercices et 91 QCM chacun. Aucun polycopié marocain trouvé (seulement des
  algériens, écartés). Textes du (1) : loi 18-12 dans sa version à jour de la loi 27-23 (dahir du 20 février 2025). Textes du (2) :
  Constitution, loi organique 066-13 modifiée, loi organique 35-24 (exception d'inconstitutionnalité, en vigueur en juillet 2028) et une quinzaine de
  décisions ; le site cour-constitutionnelle.ma publie aussi un recueil PDF 2019-2023, à lire avec `pdftotext -layout` (`-raw` inverse l'arabe).
  Pièges : le filtre de la Cour de cassation n'a que **deux** conditions (lien avec un droit garanti, pas de décision antérieure de
  conformité), jamais le « caractère sérieux » (corrigé dans les deux cours de droit constitutionnel S1) ; un parti n'a pas qualité pour contester
  une élection (décision 168/2022) ; art. 79 = pendant le débat, art. 73 = après. À **réviser** si l'actualité bouge : décrets et barèmes de
  la loi 18-12, nouvelles décisions de la Cour, entrée en vigueur de la loi organique 35-24.
  Contrôle : après une modification de `droit.json`, le serveur `npm run dev` garde l'ancien contenu ; le relancer avant `controle-cours.mjs`.
- **Vingt-septième « ajoute 2 cours left »** (2026-12-29) : (1) `droit-parlementaire-ar-s5` « القانون البرلماني » (S5, `public-ar`, parcours `""`,
  pas d'équivalent français : une ligne dans `MOTIFS_DROIT_AR`) ; (2) `comptabilite-publique-s6` « Comptabilité publique » (S6, `public`, parcours `""`,
  une ligne dans `MOTIFS_DROIT`). 7 chapitres, 42 exercices et 91 QCM chacun. Aucun polycopié marocain trouvé pour ces deux modules.
  Textes du (1) : Constitution, règlement intérieur de la Chambre des représentants (2025), lois organiques 085-13 et 27-11.
  Textes du (2) : décret royal 330-66, décrets 2-07-1235 et 2-16-344, lois 61-99, 62-99 (à jour de la 55-24), 15-97 et 56-03, loi organique 130-13.
  Pièges : l'année d'interdiction après une motion de censure ne suit que la motion **adoptée** (art. 105) ; à la confiance, ce sont les opposants
  qui cherchent 198 voix ; passer outre (visa) ≠ réquisition (paiement) ; l'État a un « compte de résultat » (l'alerte CPC du contrôle est
  normale). À **réviser** si l'actualité bouge : règlement intérieur de la nouvelle législature, seuils du décret 2-07-1235, nouveau
  règlement général de comptabilité publique.
- **Vingt-huitième « ajoute 2 cours left »** (2026-12-30) : (1) `comptabilite-publique-ar-s6` « قانون المحاسبة العمومية » (S6, `public-ar`, parcours `""`),
  équivalent arabe de `comptabilite-publique-s6` : cas et montants différents, motifs de concours repris du français ; (2) `protection-sociale-ar-s5`
  « أنظمة الحماية الاجتماعية » (S5, `prive-ar`, parcours `""`, pas d'équivalent français : une ligne dans `MOTIFS_DROIT_AR`). 7 chapitres,
  42 exercices et 91 QCM chacun. Aucun polycopié marocain trouvé pour ces deux modules.
  Textes du (2) : dahir 1-72-184 (à jour de la 02-24), loi-cadre 09-21, lois 65-00, 98-15, 99-15, 60-22, 58-23, 54-23, 41-26, 011-71, 43-95,
  décrets 2-25-265, 2-23-1067, 2-23-690, 2-22-923, 2-23-715 et 2-26-838.
  Pièges : 600 à 1 000 DH est un **minimum** de pension, pas un forfait (Pn = 50 % × jours/3 240 × salaire moyen) ; le 4e enfant vaut 100 DH à la
  CNSS mais 36 DH en aide directe ; deux seuils différents (9,3264284 Tadamon, 9,743001 aide directe) ; pas de plafond pour l'AMO ;
  fasl 93 du décret royal 330-66 (réquisition) abrogé : citer le décret 2-07-1235. À **réviser** : pensions au 1er janvier 2027 (lois issues des
  projets 067-26, 069-26 et 070-26, votées le 23 décembre 2026, publication au BO non vue), aide directe minimale à 600 DH au 1er janvier 2027,
  passage de l'AMO publique à la CNSS au 1er février 2027, SMIG et taux CNSS chaque année.
  Titre du résumé final : `# 🧾 ملخص نهائي` (un autre émoji crée un 2e H1 au dernier chapitre).
- **Vingt-neuvième « ajoute 2 cours left »** (2026-12-30) : (1) `droit-urbanisme-environnement-s5` « Droit de l'urbanisme et de l'environnement »
  (S5, `public`, parcours `""`, une ligne dans `MOTIFS_DROIT`, `NOM_COURT` « Droit de l'urbanisme ») ; (2) `droit-urbanisme-environnement-ar-s5`
  « قانون التعمير والبيئة » (S5, `public-ar`), équivalent arabe avec ses propres cas, villes et montants. 7 chapitres, 42 exercices et 91 QCM
  chacun. Aucun polycopié marocain trouvé. L'eau, les déchets et le pollueur restent dans `droit-environnement-s3` et `-ar-s3` : ici, seulement
  le lien entre bâtir et nature (littoral, risques, patrimoine, bâtiments en ruine).
  Textes (dans `docs/_textes/`) : loi 12-90 consolidée (ar, fr), lois 34-21 et 64-23 (BO 7533), 81-12, 94-12, décrets 2-18-577 et 2-18-475, dahir 1-60-063.
  Le PDF français de la 12-90 est **antérieur à la 66-12** pour une partie des articles : prendre l'arabe consolidé pour les sanctions (64 à 80-1).
  Pièges : durée d'un lotissement de 3 à 15 ans selon la surface (plus « 3 ans » pour tous) ; réception provisoire en 30 jours (plus 45) ;
  étage ajouté = prison d'un à trois mois **et/ou** amende ; ordre de démolition par l'autorité locale (12-90) mais par le président du conseil
  communal pour un bâtiment en ruine (94-12) ; les agences urbaines restent compétentes tant que l'agence régionale n'a pas démarré (64-23, art. 24) ;
  permis d'habiter non délivré en un mois : gouverneur, après l'article 76 de la LO 113-14. Compteur : `controle-cours.mjs` compte « l'urbanisme »
  pour un mot, viser 1 750 mots avec un compteur simple. À **réviser** : textes d'application de la 34-21 (attendus d'ici août 2027), démarrage des
  agences régionales, révision de la 12-90 annoncée pour 2027, nouvelle fenêtre de régularisation, entrée en vigueur de la 49-17.
- **Trente-troisième « ajoute 2 cours left »** (2027-01-01) : (1) `audit-controle-finances-publiques-s6` « Audit et contrôle des finances publiques » (S6, `public`, parcours `""`) ;
  (2) `audit-controle-finances-publiques-ar-s6` « تدقيق ومراقبة المالية العامة » (S6, `public-ar`, parcours `""`), équivalent automatique par `droitIdArabe`
  (une seule ligne, dans `MOTIFS_DROIT`). 7 chapitres chacun, cas et chiffres propres à chaque langue. Aucun polycopié de ce module précis
  trouvé en ligne ; plan construit sur « L'audit général » (M. Abou El Jaouad, S6, Aïn Chock, fdc.ma), la norme ISSAI 100, les lois 69-00 et 62-99,
  les décrets 2-11-112, 2-22-580, 2-22-381 et 2-22-431 (art. 159), l'arrêté 740-18 et le rapport de la Cour des comptes 2025-2026.
  Textes dans `docs/_textes/audit-*`. Le décret 2-22-381 (contrôle interne des ministères, 23 juillet 2026) est un scan : `pdftotext` ne donne rien
  d'utilisable, rendre les pages en images avec pymupdf et les lire.
  Angle : l'**audit** ; visa, débet, réquisition et gestion de fait restent dans `comptabilite-publique-*`.
  À revoir chaque année : chiffres du rapport de la Cour (recommandations, certification des comptes de l'État), projet de loi sur la gouvernance
  et le contrôle financier des entreprises publiques (il touchera la loi 69-00).
  Un chapitre arabe écrit sur le plan du français donne environ 1 200 mots : prévoir dès le départ une section et un exemple chiffré de plus.
- **Trente-deuxième « ajoute 2 cours left »** (2027-01-01) : (1) `gestion-biens-publics-s6` « Gestion des biens publics » (S6, `public`, parcours `""`) ;
  (2) `gestion-biens-publics-ar-s6` « تدبير الممتلكات العامة » (S6, `public-ar`, parcours `""`), équivalent automatique par `droitIdArabe`
  (une seule ligne, dans `MOTIFS_DROIT`). 7 chapitres chacun, cas et chiffres propres à chaque langue. Aucun polycopié, TD ou sujet marocain
  trouvé en ligne pour ce module : plan construit sur les textes (dahirs de 1914, 1916 et 1918, décret 2-22-150, décret royal 330-66, lois 7-81,
  39-08, 81-12, 57-19), les rapports de la Direction des domaines et du PLF, la mission 2015 de la Cour des comptes. Textes dans `docs/_textes/biens-*.txt`.
  Ne pas confondre : occupation sans titre = triple redevance (État, 1918) mais cinq fois (collectivités, loi 57-19, art. 27).
  À revoir chaque année : code domanial (encore en projet fin 2026), loi qui doit remplacer le dahir de 1918, chiffres de la Direction des domaines.
  Deux sessions dans le même dossier : `git commit -- public/data/droit.json` prend aussi les fiches de l'autre ; commiter vite après l'installation.
- **Trente et unième « ajoute 2 cours left »** (2026-12-31) : (1) `gouvernance-services-publics-s5` « Gouvernance des services publics » (S5, `public`, parcours `""`) ;
  (2) `gouvernance-services-publics-ar-s5` « حكامة المرافق العمومية » (S5, `public-ar`, parcours `""`), équivalent automatique par `droitIdArabe`
  (une seule ligne, dans `MOTIFS_DROIT`). 7 chapitres chacun, cas et chiffres propres à chaque langue. Plan tiré du support « GSP2 »
  (Droit public S5, Scribd) et des textes : 54-19, 55-19, 31-13, décret 2-17-265, 54-05, 86-12, loi-cadre 50-21, 83-21, 14-16, 46-19.
  Le cours renvoie à `action-administrative` pour la théorie du service public et les modes de gestion : ne pas la réécrire ici.
  À revoir chaque année : chiffres du Médiateur, de l'INPPLC et de l'IPC, nombre d'EEP (rapport du PLF), Observatoire national (art. 35 de
  la 54-19, pas encore en fonction fin 2026), révision de la 31-13. Un chapitre arabe rédigé comme le français sort 15 à 25 % plus court
  au compteur : prévoir un ou deux blocs de plus.
- **Trentième « ajoute 2 cours left »** (2026-12-31) : (1) `droit-fiscal-ar-s5` « القانون الضريبي » (S5, `public-ar`, parcours `""`) ;
  (2) `theories-relations-internationales-ar-s5` « نظريات العلاقات الدولية » (S5, `public-ar`, parcours `""`). 7 chapitres, 42 exercices et 91 QCM
  chacun, une ligne chacun dans `MOTIFS_DROIT_AR`. Le premier traite surtout les règles et les garanties (contrôle, rectification, contentieux,
  recouvrement) ; les calculs détaillés restent dans `fiscalite_cours` et `fiscalite2_cours`. Le second va plus loin que le chapitre 3 de
  `introduction-relations-internationales-ar-s2` et n'a pas de polycopié marocain S5 : la partie théorique d'un cours de S2 (FSJES Kelâa) a servi de base.
  Sources du premier : deux cours de Aïn Chock (fdc.ma), CGI, loi-cadre 69-19 (BO 7007), loi 15-97, LF 2026 et 2027 (loi 60-26).
  Pièges : مكررة = bis, مكررة مرتين = ter, ثلاث مرات = quater ; le droit de communication ne cède pas devant le secret professionnel des
  administrations, seul le dossier global des professions juridiques, fiscales et comptables est exclu (art. 214) ; un nouveau contrôle de la même période
  est possible mais ne change plus les bases (art. 212) ; projet de résolution sur le Sahara rejeté par veto russe le 30/10/2026, MINURSO échue le 31/10/2026.
  Une page neuve répond 404 tant que le serveur local n'est pas **redémarré** (`touch lib/store.js` ne suffit pas) : borner toute boucle d'attente.
  À **réviser** : taux et procédures à chaque loi de finances (les articles de procédure viennent du CGI 2023, sauf changements 2026-2027 repérés),
  suite du dossier du Sahara au Conseil de sécurité.
- **قانون المساطر S4 refait** (2026-12-24) : `droit-procedures-ar-s4`, toujours 7 chapitres (adresses `chapitre-N` gardées),
  42 exercices et 84 QCM ; ch. 1 à 4 sur la loi 58-25, ch. 5 à 7 sur la loi 22-01 modifiée par la 03-23. C'est un cours
  d'**initiation** pour le droit public : renvoyer à `procedure-civile-s5` et `procedure-penale-ar-s6` sans les recopier. Aucun
  polycopié, TD ni examen marocain en ligne pour ce module. Instruction **facultative** corrigée aussi dans `droit-penal-general-s2`,
  `droit-penal-general-ar-s2`, `droit-penal-special-ar-s3` et `organisation-judiciaire-s4`. Le CPP consolidé garde à l'art. 73 un
  renvoi aux crimes où l'instruction serait obligatoire : l'art. 83 n'en prévoit plus.
  **Piège d'adresse** : un titre arabe de chapitre (`titre` du complément) ne doit contenir **ni chiffre ni lettre latine** ; « 03.23 »
  avait transformé `/chapitre-5` en `/03-23`. `controle-cours.mjs` ne le signale pas : relire les adresses sur la page du module.
- **Premier « refais le cours » de Droit** (2026-12-12, « refais le cours Théorie générale du droit constitutionnel (S1) ») :
  réécriture complète de `theorie-generale-droit-constitutionnel-s1` (K3 + §1.9). Plan fixé sur le descriptif national
  (`tcn_droit-prive_fr.pdf`, UMI : I. définition de l'État … VII. révision) : les 7 chapitres publiés gardent leur titre
  (URL) et un **chapitre 4 nouveau** « Les fonctions de l'État et l'État de droit » (point IV de la maquette, absent avant)
  décale les suivants. Supports de professeurs : fdc.ma ne se résout plus, mais la **Wayback Machine** garde ses fichiers
  (`archive.org/wayback/available?url=…`, puis l'URL `web.archive.org/web/<date>id_/<url>`) : El Fatine (Aïn Chock, TGDC),
  Darwich (UMI, Moodle `fad.umi.ac.ma`, PDF arabe à police brouillée), Rahmouni (État de droit). Texte **français** officiel de
  la Constitution : `adala.justice.gov.ma/api/uploads/2024/02/28/costitution-1709118294788.pdf` (celui du SGG est scanné) ;
  articles découpés par script pour vérifier chaque citation. Pièges relevés : saisine sur une loi = **un cinquième** des
  représentants (79) ou 40 conseillers (art. 132), sur un traité = un sixième (66) ou un quart (30) (art. 55) ; art. 175 =
  quatre limites. Exception d'inconstitutionnalité (art. 133) : décisions 70/18 (6 mars 2018) et 207/23 (février 2023), puis
  **loi organique 35-24** publiée au BO le 6 juillet 2026, en vigueur **24 mois** après (juillet 2028) ; filtrage par la Cour de
  cassation (15 jours), Cour constitutionnelle (90 jours). Quotient électoral sur les **inscrits** depuis 2021 (305 sièges
  locaux + 90 régionaux). Le cours arabe (`…-ar-s1`, 7 فصول) reste sous les minimums §1.9 : à refaire à part.
- **« refaire le cours La vie politique contemporaine »** (2026-12-18) : module hors maquette nationale, **aucun
  polycopié, TD ni examen de professeur en ligne** (FR et AR ; résultats français, algériens et irakiens écartés). Le cours
  bâti le 2026-11-20 était solide mais sous les minimums §1.9 (1 130-1 450 mots, 3 exercices, 10 QCM) : **enrichi**
  chapitre par chapitre (méthode K3 « bonne base »), sections insérées avant la Méthode, exercices 4-6 + 2 QCM + 1 puce de
  résumé par chapitre. Sources de chercheurs marocains ou spécialistes du Maroc lues sur OpenEdition (navigateur intégré :
  curl reçoit du HTML) : A. Saaf, « Changement et continuité dans le système politique marocain » (CJB, *Le Maroc au
  présent*) → grilles de lecture (Waterbury, Leveau, Tozy, transition) ; R. Leveau, « Retour sur l'expérience électorale
  fondatrice : 1960-1963 » (IREMAM, *Scènes et coulisses de l'élection au Maroc*) → communales du 29 mai 1960, référendum
  sans constituante. Actualité 2026 revérifiée (le360, Telquel, Hespress) : PAM 97… participation 38,02 % ; coalition =
  Istiqlal + USFP + PPS (« la Koutla monte sur le tracteur ») ; ministère de l'IA et de la transformation numérique. Piège
  vérifié : répartition par parti de 1963 et de 1997 contradictoire selon les sources → seuls totaux cités (144 sièges,
  325) ; Chambres de 1977 (264) et 1993 (333) : sièges directs / indirects **calculés** (2/3, 1/3). Le script
  d'assemblage modifie le fichier de compléments en place : avant de le relancer, `git checkout` ce fichier (sinon tout est
  ajouté deux fois).
- Droit marocain : textes en vigueur (Constitution 2011, DOC, Code de commerce et réformes, Code
  pénal, procédure civile et pénale, lois organiques) ; vérifier chaque article cité.
- **Fait au lancement** (2026-10-17) : `RESUME` + `SECTIONS` de l'accueil (un lien par semestre,
  quatre premiers modules), chapitres et QCM de Droit dans les chiffres de l'accueil, `/a-propos`,
  `/faq`, titre et description du site, manifeste, image de partage, `llms.txt`.
  Quand un semestre s'ajoute : mettre à jour la liste des modules dans `public/llms.txt` (règle 1.8).
  Concours de droit : entrés dans la base le 2026-10-22 (recette C11) ; une fiche `master_droit` mène aux
  cours de Droit de ses matières (`MOTIFS_DROIT`, `lib/concoursParModule.js`), dans la langue du sujet.
- **Troisième « refais le cours » de Droit** (2026-12-22, « refaire les 2 cours les plus visités et non encore refaits ») :
  `introduction-etude-droit-ar-s1` (premier en vues, chiffres de l'admin croisés avec la Search Console), **enrichi** : 3-4 sections
  par chapitre avant « المنهجية », exercices 4-6, 2-3 QCM, et un **chapitre 8 ajouté à la fin** (التنظيم القضائي والدعوى وتنفيذ
  الأحكام : points II et IV du programme national ; en arabe l'adresse est `chapitre-N`, donc jamais d'insertion au milieu).
  Textes relus article par article : **loi 58-25** (procédure civile ; dahir 1-26-07, BO 7485 du 23 février 2026, en vigueur le
  24 août 2026) et **loi 36-21** (état civil, abroge la 37-99). À retenir : art. 11 (capacité, qualité, intérêt), 30 (dernier
  ressort jusqu'à 10 000 DH), 331 (proximité sous 5 000 DH), 375 (pas de cassation jusqu'à 30 000 DH), 204 et 380 (appel et
  cassation 30 jours), 200 (opposition 15 jours), 47 (annulation 60 jours), 449 (exécution 30 ans). L'art. 644 **abroge** le CPC de
  1974, les lois 53-95, 41-90 et 80-03 et les règles de procédure de la 42-10 : ne plus les citer comme droit en vigueur. DOC
  art. 106 : 5 ans / 20 ans (texte arabe officiel ; le fichier français de `docs/_textes` porte une ancienne version).
  **Piège QCM** : les réponses des anciens cours sont presque toutes en 2ᵉ position → les répartir par permutation des choix.
- **القانون الدولي العام S3 refait** (2026-12-23, « refais le cours القانون الدولي العام si non encore refaits et fais cahier de
  preparation ») : `droit-international-public-ar-s3`, 7 → 9 chapitres, 54 exercices, 108 QCM. Plan bâti sur les supports trouvés en
  ligne (FSJES Aïn Chock, FSJES Tanger) et la maquette de la FSJES Mohammedia ; aucun sujet d'examen marocain en ligne. Articles relus
  sur les textes officiels, gardés dans `docs/_textes/` : `vienne-1969.txt`, `vienne-1961.txt`, `vienne-1978.txt`,
  `charte-onu-ar.txt`, `statut-cij-ar.txt`, `montego-bay-ar.txt`, `resp-etat-2001.txt` ; Maroc : Constitution (art. 55 et 92),
  lois 37-17 et 38-17 (BO 6870). Les reprendre pour le cours français et le droit international privé.
- **النشاط الإداري S3 et المالية العامة S3 refaits** (2026-12-24, « refais 2 cours non encore refaits avec leur cahier ») :
  `action-administrative-ar-s3` et `finances-publiques-ar-s3`, toujours 7 chapitres (adresses gardées), sections ajoutées, 42 exercices et
  91 QCM chacun. Textes relus : loi organique 130-13 (`docs/_textes/lof-130-13.txt`), décret royal 330-66, loi 62-99, décret 2-22-431,
  loi organique 113-14, loi 58-25. **À mettre à jour chaque année** dans المالية العامة : barème de l'IR (celui de 2027), taux de l'IS,
  montants de la loi de finances (2026 : n° 50-25 ; 2027 : n° 60-26). **Erreurs fréquentes des polycopiés** : **5** catégories de comptes
  spéciaux du Trésor, pas 6 (art. 27) ; pas de virement entre chapitres (art. 45) ; la réquisition du comptable n'est refusée que dans
  **3** cas (décret royal 330-66, fasl 93) ; bons de commande jusqu'à **500 000 DH** TTC par an.
- **Droit pénal général S2 refait** (2026-12-27, « refaire Droit pénal général ») : `droit-penal-general-s2`, 7 chapitres, titres et
  adresses gardés, 42 exercices et 98 QCM (réponses réparties par script). Sources : cours de la Pr N. Azddou (Aïn Chock, S2, 2019-2020,
  fdc.ma, de nouveau accessible), `docs/_textes/code-penal.txt` (articles 1 à 162 lus), `cp-ar-articles.json` (loi 43-22, tout le chapitre
  est dans la clé « 35 »), Code de procédure pénale (version de 2019 et projet 03-23). Programme UMI inaccessible, aucun TD ni examen
  marocain trouvé. **Erreurs corrigées, sans doute aussi dans `droit-penal-general-ar-s2`** : loi 43-22, seuil de 5 ans sur la peine
  **prononcée** (35-1) ; récidive de délit, minimum = double de la peine précédente (157) ; prescription de la peine criminelle
  **15 ans**, pas 20 (art. 649 CPP) ; art. 19 à 23 abrogés ; pas de double incrimination pour l'art. 708 CPP ; mineurs, peine
  possible après 14 ans (crime) ou 16 ans (délit) (482) ; le Code dit peines « accessoires », pas « additionnelles » (36) ; délit de
  police = maximum de 2 ans (111) ; loi temporaire (7) ; auteur médiat (131). Art. 710 CPP (extension aux délits) :
  confirmé au BO 7437. **À revoir** : art. 14 (trois catégories de peines depuis la loi 43-22, le cours n'en cite que deux) ; minimum de
  l'art. 157, absent du texte arabe (note suivante) ; tout le cours si le nouveau Code pénal est adopté ; nombre de peines alternatives
  (ch. 6, 5 300 en décembre 2026). Pièges du script : un titre d'exercice qui contient « correction(nel) » n'est pas compté, et
  « en préparation » est refusé.
- **القانون الجنائي العام S2 refait** (2026-12-27, « refaire le cours arabe droit-penal-general-ar-s2 ») :
  `droit-penal-general-ar-s2`, 7 chapitres, titres et adresses gardés, 42 exercices et 98 QCM (réponses réparties par script), villes,
  noms, dates et montants différents du cours français. Textes relus en arabe : Code pénal d'août 2024 (`docs/_textes/code-penal-ar.txt` ;
  dans `cp-ar-articles.json`, les clés 1 à 24 sont décalées par les notes de bas de page) et de 1963 (legal-tools.org), CPP consolidé de
  2019 (Adala), loi 03.23 au BO 7437 du 8/9/2025 (sgg.gov.ma) ; `cpp-ar-articles.json` est presque vide. Aucun TD ni examen marocain
  trouvé en arabe (surtout des cours algériens et irakiens, écartés). **Erreurs corrigées** : prescription de la peine criminelle
  **15 ans** (649) ; exécution capitale : art. 602 CPP, plus le fasl 19 ; récidive criminelle = échelon supérieur, pas doublement (155) ;
  pas de double incrimination (708) ; 14 et 16 ans (482) ; **trois** catégories de peines (fasl 14) ; réhabilitation judiciaire prononcée
  par le **juge de l'application des peines** (690) et nouveaux délais (688 et 692) ; libération conditionnelle : moitié ou deux tiers (622),
  pas « primaire ou récidiviste ». **Fasl 157, attention** : le texte arabe ne fixe que le plafond (double du maximum) ; le minimum (double
  de la peine précédente) n'existe que dans la version française. Le cours arabe enseigne le plafond et signale l'écart. « العقوبات
  الإضافية » est le terme officiel : ne pas le changer.
- **Introduction à l'économie et à la gestion S1 refait** (2026-12-27, « refais Introduction à l'économie et à la gestion ») :
  `introduction-economie-gestion-s1` (Droit public), 7 chapitres, titres et adresses gardés, 22 sections ajoutées avant « Le regard du
  juriste », 42 exercices et 98 QCM (réponses réparties par script). Sources : support du Pr M. Abdellaoui (FSJES Fès, archive.org), TD de
  Management II d'Aïn Chock (Benhida), plans d'étudiants de Souissi et d'Agadir. Programmes en PDF **inaccessibles** ce jour-là : UMI (403),
  Agadir (la faculté est scindée, l'adresse renvoie une annonce). Erreurs corrigées : les niveaux stratégique / administratif / opérationnel
  de la décision sont d'**Ansoff** (1965), pas de Simon ; la loi 39-89 est promulguée en **1990**. **À mettre à jour chaque année** : taux
  directeur (ch. 5, 2,25 % au 15 décembre 2026), inflation et chômage (ch. 3 et 5), PIB et RNB du HCP (ch. 3), auto-entrepreneur et
  loi de finances (ch. 5 et 6), seuils de notification des concentrations (ch. 4). Le cahier suit encore l'ancien cours : ne pas reprendre ses cas.
- **مدخل لدراسة الشريعة et مدخل إلى علم السياسة S1 refaits** (2026-12-30, « refais 2 cours » : les deux cours de Droit les plus vus
  sur 30 jours et pas encore refaits) : `introduction-etude-charia-ar-s1` et `introduction-science-politique-ar-s1`, 7 → **8 chapitres**
  (adresses `chapitre-1` à `chapitre-7` gardées, le nouveau est à la fin : « الجنايات والعقوبات والعلاقات الدولية في الفقه » et
  « الدولة والمؤسسات السياسية »). Vérifié pour **science politique** : législatives du 23 septembre 2026 (PAM 97, RNI 66, Istiqlal 65,
  PJD 54, MP 29, USFP 26, PPS 19, UC 17 ; participation 38,02 % ; coalition de 207 sièges) ; loi organique **97-15** sur la grève
  promulguée le 18 mars 2025 ; pétition nationale **4 000** signatures et motion législative **20 000** (seuils baissés en 2021) ; sondages
  électoraux interdits dès le 15e jour avant la campagne (loi 57-11, art. 115) ; loi des partis 29-11 modifiée par la 54-25 (2026).
  Pour la **charia** : terres mortes = domaine de l'État (loi 39-08, art. 222), autorisation de mise en valeur (223).
  À reprendre à chaque élection : ch. 4 (sièges, nombre effectif de partis), ch. 6 (participation, volatilité), ch. 7.
- **قانون الأسرة S3 refait** (2027-01-01, « refaits 2 cours avec cahier ») : `droit-famille-ar-s3`, 7 chapitres et titres gardés, 2 à 3 sections
  ajoutées par chapitre, 42 exercices, au moins 12 QCM par chapitre. Articles relus un par un sur `docs/_textes/moudawana-ar-articles.json` (399 articles du
  texte officiel ; le 248 manque, ne pas le citer). Erreurs corrigées : effets du mariage vicié (64), succession (321 et 323),
  remariage de la mère (175), pension (102, 190, 191), legs obligatoire (369 à 372 : la part du petit-enfant **dans** la part de son
  parent, pas toute la part). Droit en vigueur = loi 70.03 : les propositions du 24 décembre 2024 ne sont pas une loi (encore vrai le
  31 décembre 2026, à revoir). Cassation n° 433 du 21 septembre 2010 : pas de متعة quand l'épouse demande le شقاق. Arrêt du
  29 septembre 2020 sur l'ADN : citer la date, pas le numéro (les sources se contredisent). Le cours français `droit-famille-s3` n'est pas refait :
  son legs obligatoire et sa règle du voyage à l'étranger (179) sont trop rapides.
- **Introduction à l'étude du droit musulman S1 refait** (2027-01-01, « refais 2 cours avec cahier ») : 7 → 8 chapitres (nouveau : infractions,
  sanctions et règles internationales, demandé par le programme UMI), 48 exercices, 104 QCM. Programme : descriptif de la licence de droit privé
  en français de l'UMI (umi.ac.ma, `tcn_droit-prive_fr.pdf`, 9 parties) ; aucun polycopié de professeur trouvé pour ce module.
  Code des habous lu sur la version consolidée d'adala : `docs/_textes/code-habous-2026.txt`. Toujours séparer « dans le fiqh classique »
  et « en droit marocain actuel », surtout pour les peines.
- **Textes abrogés corrigés dans 30 cours** (2026-12-22, corrections ponctuelles, titres et adresses inchangés) : loi 58-25 à la
  place du CPC de 1974, des lois 53-95, 41-90, 80-03 et de la procédure de la 42-10 ; loi 36-21 à la place de la 37-99. Attention,
  changer le numéro ne suffit pas, **des règles ont changé** : tribunal de commerce au-delà de **80 000 DH** (art. 35, avant 20 000) ;
  silence de l'administration **30 jours** et nouveau délai de **30 jours** après le rejet du recours gracieux (art. 47, avant 60) ;
  recours direct devant la Cour de cassation **30 jours** (art. 382) ; recours parallèle : renvoi et régularisation, plus d'irrecevabilité
  (art. 47) ; personnes nommées par dahir : tribunal administratif de leur domicile (art. 38 et 71), Rabat hors ressort (art. 39) ;
  opposition **15 jours** et seulement si le jugement n'est pas susceptible d'appel (art. 200) ; évocation **obligatoire** (art. 221) ;
  plus de curateur : adresse de la carte nationale (art. 86) ; surenchère immobilière du **tiers** sous 10 jours (art. 563, avant le sixième) ;
  tierce opposition sous un an (art. 346 et 403) ; astreinte par le juge de l'exécution (art. 470) ; délais francs (art. 602) ; prise à
  partie (art. 418 et suivants) ; rétractation (art. 429). Les exercices datés avant le 24 août 2026 gardent l'ancien délai (art. 643).
  Déclaration tardive de naissance : autorisation de l'autorité centrale, tribunal en cas de refus (loi 36-21, art. 21).
- **Adouls (051-26) et experts judiciaires (01-24) corrigés dans 6 cours** (2026-12-25, corrections ponctuelles, titres et adresses
  inchangés) : `sociologie-droit-s1`, `sociologie-juridique-ar-s1`, `organisation-judiciaire-s4` et `-ar-s4`, `introduction-etude-droit-ar-s1`,
  `introdroit_cours`. Les deux lois sont au BO 7533 du 10 août 2026 et en vigueur 90 jours plus tard, le **9 novembre 2026** : la 051-26
  (dahir 1-26-58) abroge la 16-03, la **01-24** (dahir 1-26-59) abroge la **45-00**. Texte arabe : `docs/_textes/lois-051-26-adouls-01-24-experts.txt`
  (les deux colonnes du BO sont parfois mêlées : lire autour de l'article). À retenir, **051-26** : deux adouls ensemble, séparément sur
  autorisation du juge (50) ; mariage et divorce dans le ressort du tribunal de première instance, immeuble immatriculé sans limite de
  ressort (47) ; immeuble non immatriculé ou succession : cour d'appel du lieu de l'immeuble ou du domicile du défunt (48) ; lafif de
  12 témoins au moins (67) ; khitab en 3 jours (77), sans lequel l'acte n'est pas authentique (78). **01-24** : avis technique, jamais
  juridique, qui ne lie pas le juge (3) ; tableau de chaque cour d'appel et tableau national (4) ; l'expert se récuse d'office (45).
  Le corrigé du concours `2014_Oujda_FSJES_Oujda_DCI` garde la 16-03, en vigueur à la date du sujet. Le même jour, `procedure-civile-s5`
  a reçu l'article 389 de la loi 58-25 (pourvoi en 15 jours : famille, nationalité, élections, affaires sociales, et décisions
  rendues au fond selon la procédure de référé).
- **Avocats (66-23) corrigés dans 6 cours** (2026-12-25, corrections ponctuelles, titres et adresses inchangés) : les mêmes six cours que la note
  précédente. La **loi 66-23** (dahir 1-26-75 du 18 août 2026, BO arabe 7536) est en vigueur le jour de sa publication, le **20 août 2026**, et
  abroge la **28-08** (art. 146). Texte arabe : `docs/_textes/loi-66-23-avocats-ar.txt` (colonnes du BO parfois mêlées : lire autour de l'article ;
  l'édition française du même numéro ne contient pas la loi). À retenir : accès par concours, master, 21 à 45 ans (5), un an d'institut (6), **stage de
  24 mois** dont 20 en cabinet (7) ; monopole (33) et exceptions (38 : procédure orale, délits et contraventions, partie juge ou avocat) ;
  cassation : 10 ans de tableau et formation spéciale (39) ; un barreau par cour d'appel (116) ; bâtonnier élu 3 ans non renouvelables (130) ;
  honoraires liés au résultat nuls (69), litige tranché par le bâtonnier en un mois (58) ; sanctions (92), recours en 15 jours devant la chambre du
  conseil (103) ; assistance judiciaire (51 et 53). **Transitoire (146)** : tant que l'institut ne fonctionne pas, candidature et examen
  d'aptitude suivent la 28-08 (licence) ; stage de 3 ans pour les certificats obtenus avant le 20 août 2026 ; les art. 12, 39 et 121 (point 11)
  attendent leurs textes réglementaires. **À revoir** quand l'institut ouvre ou que le texte de l'art. 39 paraît. Le numéro 28-08 ne
  reste que comme loi remplacée ou comme mauvaise réponse de QCM.
- **Chèque (71-24) et droit pénal spécial français corrigés** (2027-01-01, corrections ponctuelles, titres et adresses inchangés ; les deux
  cours restent à refaire à la nouvelle méthode) : `droit-commercial-fondamental-ar-s2` et `droit-penal-special-s3`. Chèque (71-24, dahir 1-26-03,
  BO 7478 du 29 janvier **2026**) : prescription 1 an / 1 an / 2 ans (art. 295), interdiction 5 ans (313), amende 0,5 / 1 / 1,5 % (314), mise en
  demeure de 30 jours prolongeable **avec l'accord du bénéficiaire** et amende de 2 % (325, qui ne couvre **pas** l'opposition irrégulière) ;
  étranger majeur à **18 ans** (art. 15). Code pénal, erreurs fréquentes : rançon = **437** (438 = tortures) ; détournement de moins de
  100 000 DH = **241 al. 2** (242 = destruction de documents) ; corruption du salarié privé = **249** ; objet trouvé = **527** et énergie = **521**,
  délits distincts du vol ; vol avec arme = perpétuité (**507**), même pour le coauteur qui l'ignorait (**130**) ; fils qui vole son père =
  plainte (**535**), immunité pour l'époux et l'ascendant (**534**) ; extorsion = signature ou écrit (**537**) ; faux public = 10 à 20 ans (352 à 354).
  Le texte français du disque (2021) est parfois en retard : comparer avec `cp-ar-articles.json` (amendes des art. 248 et 249).
